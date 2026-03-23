import { Fragment, useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './TripPlanner.css';

import { SPOTS, CAT, FILTER_TABS } from '../data/tripSpots';
import { haversineDist, totalDist } from '../utils/tripGeo';
import { buildStaffHtml, buildCustHtml } from '../utils/tripEmail';

// ── Leaflet marker icon factory ────────────────────────────────────────────
// Icons are cached by a key of `${spotId}:${num ?? 'x'}:${inItin}` to avoid
// creating new L.divIcon objects on every state change (35 markers × each update).
const iconCache = new Map();

function createMarkerIcon(spot, num, inItin) {
  const cacheKey = `${spot.id}:${num ?? 'x'}:${inItin}`;
  if (iconCache.has(cacheKey)) return iconCache.get(cacheKey);

  const c = CAT[spot.cat];
  const inner = num != null
    ? `<div class="slm-body num">${num}</div>`
    : `<div class="slm-body"><i class="fas ${c.icon}"></i></div>`;
  const size = 32;
  const icon = L.divIcon({
    html: `<div class="slm${inItin ? ' in-itin' : ''}" style="width:${size}px;height:${size}px;--mc:${c.color}"><div class="slm-ring"></div>${inner}</div>`,
    className: '', iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2],
  });
  iconCache.set(cacheKey, icon);
  return icon;
}

// Rate-limit: minimum ms between form submissions
const SUBMIT_COOLDOWN_MS = 60_000;

export default function TripPlanner() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [itinerary, setItinerary]     = useState([]);
  const [filter, setFilter]           = useState('all');
  const [activeId, setActiveId]       = useState(null);
  const [routeMode, setRouteMode]     = useState(false);
  const [modalOpen, setModalOpen]     = useState(false);
  const [success, setSuccess]         = useState(false);
  const [sending, setSending]         = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tooltipSpot, setTooltipSpot] = useState(null);

  // ── Refs ───────────────────────────────────────────────────────────────────
  const mapContainerRef = useRef(null);
  const mapRef          = useRef(null);
  const markersRef      = useRef({});
  const routeLineRef    = useRef(null);
  const dragSrcIdxRef   = useRef(null);
  const formRef         = useRef(null);
  const tooltipRef      = useRef(null);
  const lastSubmitRef   = useRef(0); // timestamp of last successful submission

  // ── Derived values ─────────────────────────────────────────────────────────
  const days         = itinerary.reduce((s, sp) => s + sp.days, 0);
  const km           = itinerary.length > 1 ? totalDist(itinerary) : 0;
  const activeSpot   = activeId ? SPOTS.find(s => s.id === activeId) : null;
  const visibleCount = filter === 'all' ? SPOTS.length : SPOTS.filter(s => s.cat === filter).length;
  const isInItin     = id => itinerary.some(s => s.id === id);

  // ── Displayed days: whole number or 1 decimal ──────────────────────────────
  const daysDisplay = itinerary.length === 0
    ? '--'
    : Number.isInteger(days) ? days : days.toFixed(1);

  // ── Map initialisation (once) ──────────────────────────────────────────────
  useEffect(() => {
    const mapEl = mapContainerRef.current;
    if (!mapEl) return;
    // Reset Leaflet internal flag to survive StrictMode double-mount
    // NOTE: _leaflet_id is a Leaflet v1 internal — pin leaflet@1.9.4 in package.json
    if (mapEl._leaflet_id) mapEl._leaflet_id = null;

    const map = L.map(mapEl, { zoomControl: false, attributionControl: true, minZoom: 5 })
      .setView([7.8731, 80.7718], 7);
    mapRef.current = map;

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd', maxZoom: 19,
    }).addTo(map);

    // Create all markers
    SPOTS.forEach(spot => {
      const marker = L.marker([spot.lat, spot.lng], { icon: createMarkerIcon(spot, null, false) }).addTo(map);
      markersRef.current[spot.id] = marker;
      marker.on('click', () => setActiveId(spot.id));
      marker.on('add', () => {
        const el = marker.getElement();
        if (el) el.dataset.spotId = spot.id;
      });
    });

    // Shared map-level tooltip — position updated via direct DOM writes for performance
    let hoveredSpotId = null;
    map.on('mousemove', e => {
      const nativeEv = e.originalEvent;
      const target   = document.elementFromPoint(nativeEv.clientX, nativeEv.clientY);
      const markerEl = target?.closest('[data-spot-id]');
      const spotId   = markerEl?.dataset?.spotId;
      const ttEl     = tooltipRef.current;
      if (!ttEl) return;

      if (spotId) {
        if (spotId !== hoveredSpotId) {
          hoveredSpotId = spotId;
          const spot = SPOTS.find(s => s.id === spotId);
          if (spot) { setTooltipSpot(spot); ttEl.style.display = 'block'; }
        }
        // Clamp tooltip to viewport so it never clips off the edge
        const TT_W = 220, TT_H = 120, MARGIN = 12;
        const x = Math.min(nativeEv.clientX + 14, window.innerWidth  - TT_W - MARGIN);
        const y = Math.min(nativeEv.clientY - 10,  window.innerHeight - TT_H - MARGIN);
        ttEl.style.left = `${Math.max(MARGIN, x)}px`;
        ttEl.style.top  = `${Math.max(MARGIN, y)}px`;
      } else if (hoveredSpotId) {
        hoveredSpotId = null;
        ttEl.style.display = 'none';
      }
    });
    map.on('mouseout', () => {
      hoveredSpotId = null;
      if (tooltipRef.current) tooltipRef.current.style.display = 'none';
    });

    return () => {
      try { map.remove(); } catch { /* ignore — map may already be removed */ }
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // ── Refresh markers when itinerary / filter / routeMode changes ────────────
  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const spot  = SPOTS.find(s => s.id === id);
      if (!spot) return;
      const idx    = itinerary.findIndex(s => s.id === id);
      const inItin = idx !== -1;
      const num    = inItin ? idx + 1 : null;
      const hidden = routeMode
        ? !inItin
        : (filter !== 'all' && spot.cat !== filter);

      // createMarkerIcon is memoized — no new object unless the key changes
      marker.setIcon(createMarkerIcon(spot, num, inItin));
      const el = marker.getElement();
      if (el) {
        el.style.display       = hidden ? 'none' : '';
        el.style.opacity       = hidden ? '0'    : '1';
        el.style.pointerEvents = hidden ? 'none' : '';
      }
    });
  }, [itinerary, filter, routeMode]);

  // ── Draw / remove route polyline when itinerary changes ───────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (routeLineRef.current) { map.removeLayer(routeLineRef.current); routeLineRef.current = null; }
    if (itinerary.length < 2) return;
    routeLineRef.current = L.polyline(
      itinerary.map(s => [s.lat, s.lng]),
      { color: '#f5a100', weight: 3, opacity: 0.85, dashArray: '10,7' }
    ).addTo(map);
  }, [itinerary]);

  // ── ESC key closes modal / detail panel ───────────────────────────────────
  useEffect(() => {
    const handler = e => {
      if (e.key === 'Escape') { setModalOpen(false); setActiveId(null); }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  // ── Lock body scroll while modal is open ──────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modalOpen]);

  // ── Actions ───────────────────────────────────────────────────────────────
  const fitRoute = useCallback(() => {
    const map = mapRef.current;
    if (!map || itinerary.length === 0) return;
    map.fitBounds(L.latLngBounds(itinerary.map(s => [s.lat, s.lng])), { padding: [60, 80] });
  }, [itinerary]);

  const addStop = useCallback(id => {
    const spot = SPOTS.find(s => s.id === id);
    if (!spot) return;
    setItinerary(prev => prev.find(s => s.id === id) ? prev : [...prev, spot]);
  }, []);

  const removeStop = useCallback(id => {
    setItinerary(prev => prev.filter(s => s.id !== id));
    setActiveId(prev => prev === id ? null : prev);
  }, []);

  const optimize = useCallback(() => {
    setItinerary(prev => {
      if (prev.length < 3) return prev;
      const rem = [...prev];
      const opt = [rem.splice(0, 1)[0]];
      while (rem.length > 0) {
        const last = opt[opt.length - 1];
        let bestIdx = 0, bestDist = Infinity;
        rem.forEach((s, i) => { const d = haversineDist(last, s); if (d < bestDist) { bestDist = d; bestIdx = i; } });
        opt.push(rem.splice(bestIdx, 1)[0]);
      }
      return opt;
    });
  }, []);

  const clearAll = useCallback(() => {
    setItinerary([]);
    setActiveId(null);
    setRouteMode(false);
  }, []);

  const openModal  = () => setModalOpen(true);
  const closeModal = () => { setModalOpen(false); setTimeout(() => setSuccess(false), 320); };

  // ── Drag-and-drop handlers ─────────────────────────────────────────────────
  const handleDragStart = (e, idx) => {
    dragSrcIdxRef.current = idx;
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleDragOver = e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };
  const handleDrop = (e, idx) => {
    e.preventDefault();
    const src = dragSrcIdxRef.current;
    if (src === null || src === idx) return;
    setItinerary(prev => {
      const next = [...prev];
      const [moved] = next.splice(src, 1);
      next.splice(idx, 0, moved);
      return next;
    });
    dragSrcIdxRef.current = null;
  };

  // ── Form submit ───────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    // Rate limiting: enforce cooldown between submissions
    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      const remaining = Math.ceil((SUBMIT_COOLDOWN_MS - (now - lastSubmitRef.current)) / 1000);
      alert(`Please wait ${remaining} seconds before submitting again.`);
      return;
    }

    const form = formRef.current;
    if (!form) return;
    const els        = form.elements;
    const fname      = els['fname'].value.trim();
    const lname      = els['lname'].value.trim();
    const email      = els['email'].value.trim();
    const month      = els['month'].value;
    const travellers = els['travellers'].value;

    if (!fname || !lname || !email || !month || !travellers) {
      alert('Please fill in all required fields (First Name, Last Name, Email, Travel Month, No. of Travellers).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    setSending(true);
    const d       = new Date();
    const pad     = n => String(n).padStart(2, '0');
    const refYear = d.getFullYear();
    const refHours = pad(d.getHours());
    const refMins  = pad(d.getMinutes());
    // Unique reference: date + time-to-seconds + 4-char random suffix prevents minute-level collisions
    const rand      = Math.random().toString(36).slice(2, 6).toUpperCase();
    const refNumber = `PCT-${refYear}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${refHours}${refMins}${pad(d.getSeconds())}-${rand}`;
    const dateStr   = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    const data = {
      fname, lname, email,
      phone:      els['phone'].value.trim()   || 'Not provided',
      month,      travellers,
      budget:     els['budget'].value         || 'Not specified',
      duration:   els['duration'].value       || 'Not specified',
      message:    els['message'].value.trim() || 'No additional notes.',
      days, km,   itinerary,
      refNumber, refYear, refHours, refMins, dateStr,
    };

    // Credentials are loaded from env vars at build time.
    // IMPORTANT: Add your domain to the EmailJS "Allowed Origins" list in the
    // EmailJS dashboard to prevent unauthorised use of these credentials.
    const EJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const EJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const EJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    let staffSent = false;
    try {
      // Send staff notification
      await emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID, {
        to_email:  'info@pixelceylontours.com',
        subject:   `New Trip Enquiry — ${fname} ${lname} · Ref: ${refNumber}`,
        html_body: buildStaffHtml(data),
        from_name: `${fname} ${lname}`,
        reply_to:  email,
      }, { publicKey: EJS_PUBLIC_KEY });

      staffSent = true;

      // Send customer confirmation
      await emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID, {
        to_email:  email,
        subject:   `Your Sri Lanka Trip Enquiry Confirmed — Ref: ${refNumber}`,
        html_body: buildCustHtml(data),
        from_name: 'Pixel Ceylon Tours',
        reply_to:  'info@pixelceylontours.com',
      }, { publicKey: EJS_PUBLIC_KEY });

      lastSubmitRef.current = Date.now();
      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      if (staffSent) {
        // Enquiry reached staff — still show success; confirmation email failed silently
        console.warn('Customer confirmation email failed — enquiry was received by staff.');
        lastSubmitRef.current = Date.now();
        setSuccess(true);
        form.reset();
      } else {
        alert('There was an error sending your enquiry. Please email us directly at info@pixelceylontours.com');
      }
    } finally {
      setSending(false);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="pctp-wrap">
      <div className="pctp-app">

        {/* ── Sidebar ── */}
        <aside className={`pctp-sidebar${sidebarOpen ? ' open' : ''}`}>

          {/* Mobile toggle */}
          <div className="mob-toggle" onClick={() => setSidebarOpen(o => !o)}>
            <span className="mt-label"><i className="fas fa-route" />My Itinerary</span>
            <span className="mt-count">{itinerary.length} stop{itinerary.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Header */}
          <div className="sb-head">
            <Link className="sb-head-logo-link" to="/" aria-label="Go to homepage">
              <img className="sb-head-logo" src="https://pixelceylontours.com/wp-content/uploads/2026/03/5-scaled.png" alt="Pixel Ceylon Tours" />
            </Link>
            <div className="sb-head-actions">
              <Link className="sb-head-btn" to="/" aria-label="Home"><i className="fas fa-house" /><span>Home</span></Link>
              <a className="sb-head-btn" href="mailto:info@pixelceylontours.com" aria-label="Email us"><i className="fas fa-envelope" /><span>Email</span></a>
            </div>
            <div className="sb-head-divider" />
            <div className="sb-head-right">
              <div className="sb-head-tagline">Trip Planner</div>
              <div className="sb-head-dots">
                <span className="sb-hd t" /><span className="sb-hd o" /><span className="sb-hd d" />
                <span className="sb-hd d" /><span className="sb-hd d" />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="sb-stats">
            <div className="sbs">
              <div className="sbs-val stat-stops">{itinerary.length}</div>
              <div className="sbs-lbl">Stops<br />Added</div>
            </div>
            <div className="sbs">
              <div className={`sbs-val stat-days${itinerary.length === 0 ? ' dim' : ''}`}>
                {daysDisplay}
              </div>
              <div className="sbs-lbl">Est.<br />Days</div>
            </div>
            <div className="sbs">
              <div className={`sbs-val stat-km${km === 0 ? ' dim' : ''}`}>
                {km > 0 ? km : '--'}
              </div>
              <div className="sbs-lbl">Est.<br />km</div>
            </div>
          </div>

          {/* Itinerary header */}
          <div className="sb-itin-head">
            <div className="sb-itin-title"><i className="fas fa-map-marked-alt" />My Itinerary</div>
            <div className="sb-actions">
              <button className="sbtn primary btn-optimize" onClick={optimize}><i className="fas fa-magic" /> Optimize</button>
              <button className="sbtn danger btn-clear" onClick={clearAll}><i className="fas fa-trash-alt" /> Clear</button>
            </div>
          </div>

          {/* Scrollable itinerary list */}
          <div className="sb-scroll">
            <div className={`sb-empty${itinerary.length === 0 ? ' vis' : ''}`}>
              <div className="sb-empty-ic"><i className="fas fa-map-marked-alt" /></div>
              <div className="sb-empty-title">Your journey starts here</div>
              <div className="sb-empty-desc">Click any glowing pin on the map to explore destinations and build your personalised Sri Lanka route.</div>
              <div className="sb-empty-tip"><i className="fas fa-hand-pointer" />Click pins on the map to begin</div>
            </div>

            {itinerary.length > 0 && (
              <div className="itin-list">
                {itinerary.map((spot, idx) => {
                  const c = CAT[spot.cat];
                  return (
                    <Fragment key={spot.id}>
                      {idx > 0 && (
                        <div className="itin-conn">
                          <div className="itin-conn-line" />
                          <span>
                            <i className="fas fa-car" style={{ fontSize: '.48rem' }} />
                            {' '}~{Math.round(haversineDist(itinerary[idx - 1], spot))} km
                          </span>
                          <div className="itin-conn-line" />
                        </div>
                      )}
                      <div
                        className="itin-item"
                        draggable
                        onDragStart={e => { handleDragStart(e, idx); e.currentTarget.classList.add('dragging'); }}
                        onDragEnd={e => e.currentTarget.classList.remove('dragging')}
                        onDragOver={e => { handleDragOver(e); e.currentTarget.classList.add('drag-over'); }}
                        onDragLeave={e => e.currentTarget.classList.remove('drag-over')}
                        onDrop={e => { e.currentTarget.classList.remove('drag-over'); handleDrop(e, idx); }}
                        onClick={e => {
                          if (!e.target.closest('.itin-rm') && !e.target.closest('.itin-handle'))
                            setActiveId(spot.id);
                        }}
                      >
                        <div className="itin-handle"><span /><span /><span /></div>
                        <div className="itin-num">{idx + 1}</div>
                        <div className="itin-info">
                          <div className="itin-name">{spot.name}</div>
                          <div className="itin-meta">
                            <span className="itin-cat" style={{ color: c.color, borderColor: `${c.color}40`, background: `${c.color}18` }}>
                              {c.label}
                            </span>
                            <span className="itin-days">
                              <i className="fas fa-moon" /> {spot.days} day{spot.days !== 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                        <button
                          className="itin-rm"
                          aria-label="Remove"
                          onClick={e => { e.stopPropagation(); removeStop(spot.id); }}
                        >
                          <i className="fas fa-times" />
                        </button>
                      </div>
                    </Fragment>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom actions */}
          <div className="sb-bottom">
            {km > 0 && (
              <div className="sb-total">
                <span>Estimated route distance</span>
                <strong className="total-label">~{km} km</strong>
              </div>
            )}
            <div className="sb-ctas">
              <button
                className={`sb-cta teal btn-view-route${routeMode ? ' active' : ''}`}
                onClick={() => {
                  if (itinerary.length < 2) return;
                  const next = !routeMode;
                  setRouteMode(next);
                  if (next) fitRoute();
                }}
              >
                <i className="fas fa-route" /> View Route
              </button>
              <button className="sb-cta orange btn-enquire" onClick={openModal}>
                <i className="fas fa-paper-plane" /> Enquire Now
              </button>
            </div>
          </div>
        </aside>

        {/* ── Map area ── */}
        <main className="pctp-map-area">
          <div className="pctp-main-map" ref={mapContainerRef} />

          <div className="pctp-filter-bar">
            {FILTER_TABS.map(tab => (
              <button
                key={tab.key}
                className={`fb-btn${filter === tab.key ? ' on' : ''}`}
                data-cat={tab.key}
                style={{ '--fbc': tab.cssVar }}
                aria-label={`Filter by ${tab.label}`}
                onClick={() => setFilter(tab.key)}
              >
                <i className={`fas ${tab.icon}`} />{tab.label} <span className="ct">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="map-badge count-badge">
            <div className="cb-dot" />
            <span className="cb-num">{visibleCount}</span>
            <span className="cb-lbl">&ensp;destinations</span>
          </div>

          <div className="map-badge hint-badge">
            <i className="fas fa-hand-pointer" />Click a pin to explore &amp; add to route
          </div>

          <div className={`route-mode-badge${routeMode ? ' show' : ''}`}>
            <i className="fas fa-eye" />Showing route only &mdash; click{' '}
            <strong style={{ margin: '0 3px' }}>View Route</strong> again to show all
          </div>

          <button className={`btn-fit-map${routeMode ? ' show' : ''}`} onClick={fitRoute}>
            <i className="fas fa-compress-alt" />&ensp;Fit Route
          </button>

          {/* Detail panel */}
          {activeSpot && (() => {
            const c      = CAT[activeSpot.cat];
            const inItin = isInItin(activeSpot.id);
            return (
              <div className="detail-panel vis">
                <button className="dp-close" aria-label="Close" onClick={() => setActiveId(null)}>
                  <i className="fas fa-times" />
                </button>
                <div className="dp-img">
                  <img
                    src={activeSpot.img} alt={activeSpot.name}
                    loading="lazy" decoding="async"
                    onError={e => { e.currentTarget.style.opacity = '.25'; }}
                  />
                  <div className="dp-catbadge">
                    <div className="dp-catdot" style={{ background: c.color }} />
                    <span style={{ color: c.color }}>{c.label}</span>
                  </div>
                  <div className="dp-region"><i className="fas fa-map-marker-alt" />{activeSpot.region}</div>
                </div>
                <div className="dp-body">
                  <div className="dp-name">{activeSpot.name}</div>
                  <div className="dp-tagline">{activeSpot.tagline}</div>
                  <div className="dp-facts">
                    {activeSpot.facts.map(f => (
                      <div className="dp-fact" key={f.l}>
                        <i className={`fas ${f.i}`} /><strong>{f.v}</strong><span>{f.l}</span>
                      </div>
                    ))}
                  </div>
                  <div className="dp-best">
                    <i className="fas fa-sun" />
                    <div className="dp-best-txt"><strong>Best Time</strong>{activeSpot.bestTime}</div>
                  </div>
                  <div className="dp-chips">
                    {activeSpot.chips.map(ch => <div className="dp-chip" key={ch}>{ch}</div>)}
                  </div>
                  <div className="dp-cta">
                    <button
                      className={`dp-addbtn ${inItin ? 'remove' : 'add'}`}
                      onClick={() => inItin ? removeStop(activeSpot.id) : addStop(activeSpot.id)}
                    >
                      {inItin
                        ? <><i className="fas fa-times-circle" /> Remove from Itinerary</>
                        : <><i className="fas fa-plus-circle" /> Add to My Itinerary</>}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </main>
      </div>

      {/* Mobile overlay */}
      <div className={`mob-overlay${sidebarOpen ? ' show' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* Tooltip — position updated directly via DOM ref for performance */}
      <div className="tooltip" ref={tooltipRef} style={{ display: 'none' }}>
        {tooltipSpot && (
          <div className="tt-wrap">
            <div className="tt-img">
              <img
                className="tt-img-el"
                src={tooltipSpot.img}
                alt={tooltipSpot.name}
                onError={e => { e.currentTarget.style.opacity = '.25'; }}
              />
            </div>
            <div className="tt-body">
              <div className="tt-cat">
                <div className="tt-cd" style={{ background: CAT[tooltipSpot.cat].color }} />
                <span className="tt-cl" style={{ color: CAT[tooltipSpot.cat].color }}>
                  {CAT[tooltipSpot.cat].label}
                </span>
              </div>
              <div className="tt-name">{tooltipSpot.name}</div>
              <div className="tt-hint">{tooltipSpot.hint}</div>
              <div className="tt-days">
                <i className="fas fa-moon" /> {tooltipSpot.days} day{tooltipSpot.days !== 1 ? 's' : ''} recommended
              </div>
            </div>
          </div>
        )}
        <div className="tt-arrow" />
      </div>

      {/* Enquiry modal — aria-labelledby links the dialog to its visible title */}
      <div
        id="enquiry-modal-overlay"
        className={`modal-overlay${modalOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        onClick={e => { if (e.target === e.currentTarget) closeModal(); }}
      >
        <div className="enquiry-modal">

          {/* Main form view */}
          <div className="modal-main" style={{ display: success ? 'none' : '' }}>
            <div className="modal-head">
              <button className="modal-close" aria-label="Close" onClick={closeModal}>
                <i className="fas fa-times" />
              </button>
              <div className="modal-eyebrow">
                <div className="modal-eyeline" />
                <span className="modal-eyetxt">Trip Enquiry</span>
              </div>
              <div id="enquiry-modal-title" className="modal-title">Plan Your <span>Sri Lanka</span> Journey</div>
              <div className="modal-sub">
                Our travel specialists will craft a tailored itinerary based on your selected destinations and preferences.
              </div>
            </div>

            <div className="modal-summary">
              <div className="modal-sum-title">Your Selected Itinerary</div>
              <div className="modal-stops">
                {itinerary.length === 0
                  ? <span style={{ fontSize: '.65rem', color: 'var(--tx3)' }}>No stops added yet — close and add destinations from the map.</span>
                  : itinerary.map((spot, idx) => (
                    <div className="modal-stop" key={spot.id}>
                      <div className="modal-stop-num">{idx + 1}</div>
                      {spot.name}
                      <button className="modal-stop-rm" onClick={e => { e.stopPropagation(); removeStop(spot.id); }}>
                        <i className="fas fa-times" />
                      </button>
                    </div>
                  ))
                }
              </div>
              <div className="modal-sum-meta">
                <span><i className="fas fa-moon" />{daysDisplay} days estimated</span>
                {km > 0 && <span><i className="fas fa-route" />~{km} km</span>}
              </div>
            </div>

            <form id="enquiry-form" className="modal-form enquiry-form" noValidate ref={formRef} onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name <span>*</span></label>
                  <input className="form-input" type="text" name="fname" placeholder="John" required autoComplete="given-name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name <span>*</span></label>
                  <input className="form-input" type="text" name="lname" placeholder="Smith" required autoComplete="family-name" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email Address <span>*</span></label>
                  <input className="form-input" type="email" name="email" placeholder="john@example.com" required autoComplete="email" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone / WhatsApp</label>
                  <input className="form-input" type="tel" name="phone" placeholder="+1 234 567 8900" autoComplete="tel" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Travel Month <span>*</span></label>
                  <select className="form-select form-input" name="month" required defaultValue="">
                    <option value="" disabled>Select month</option>
                    <option>January</option><option>February</option><option>March</option>
                    <option>April</option><option>May</option><option>June</option>
                    <option>July</option><option>August</option><option>September</option>
                    <option>October</option><option>November</option><option>December</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">No. of Travellers <span>*</span></label>
                  <select className="form-select form-input" name="travellers" required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Solo traveller</option><option>2 travellers</option>
                    <option>3-4 travellers</option><option>5-8 travellers</option>
                    <option>9+ travellers</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Budget Range</label>
                  <select className="form-select form-input" name="budget" defaultValue="">
                    <option value="" disabled>Select budget</option>
                    <option>Budget (Under $80/night)</option>
                    <option>Mid-range ($80 - $150/night)</option>
                    <option>Luxury ($150 - $300/night)</option>
                    <option>Ultra-luxury ($300+/night)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Trip Duration</label>
                  <select className="form-select form-input" name="duration" defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>3-5 days</option><option>6-8 days</option>
                    <option>9-12 days</option><option>13-16 days</option>
                    <option>17+ days</option>
                  </select>
                </div>
              </div>
              <div className="form-group full">
                <label className="form-label">Special Requests or Questions</label>
                <textarea
                  className="form-textarea form-input"
                  name="message"
                  placeholder="Any dietary requirements, accessibility needs, special occasions, or questions about your itinerary..."
                />
              </div>
            </form>

            <div className="modal-submit-row">
              <button className="modal-submit submit-btn" type="submit" form="enquiry-form" disabled={sending}>
                {sending
                  ? <><i className="fas fa-spinner fa-spin" />&ensp;Sending...</>
                  : <><i className="fas fa-paper-plane" />&ensp;Send Enquiry</>}
              </button>
              <div className="modal-privacy">
                <i className="fas fa-lock" />
                Your details are private and will only be used to plan your trip.
              </div>
            </div>
          </div>

          {/* Success view */}
          <div className={`modal-success${success ? ' show' : ''}`}>
            <div className="success-icon"><i className="fas fa-check" /></div>
            <div className="success-title">Enquiry <em>Sent!</em></div>
            <div className="success-desc">
              Thank you! A Pixel Ceylon Tours specialist will contact you within 24 hours with a personalised itinerary proposal.
            </div>
            <button className="success-back" onClick={closeModal}>
              <i className="fas fa-arrow-left" style={{ marginRight: '6px' }} />Back to Planner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
