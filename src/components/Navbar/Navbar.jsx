import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';

/* ── Data ── */
const TOUR_CARDS = [
  { href: '/tours', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/polonnaruwa_processed.webp', alt: 'Heritage', pill: 'Signature', pillStyle: { background: 'rgba(11,165,184,.15)', color: '#0dd4e8' }, name: 'Ancient Heritage & Hill Country', nights: '10 Nights', price: '$1,850' },
  { href: '/tours', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp', alt: 'Wildlife', pill: 'Wildlife', pillStyle: { background: 'rgba(232,148,58,.15)', color: '#e8b455' }, name: 'Leopards, Elephants & Whales', nights: '6 Nights', price: '$1,190' },
  { href: '/tours', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/alla-hike.webp', alt: 'Highlands', pill: 'Highlands', pillStyle: { background: 'rgba(26,158,104,.15)', color: '#1eb577' }, name: 'Tea Country & Scenic Train', nights: '4 Nights', price: '$750' },
  { href: '/tours', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Nuwara-Eliya_processed.webp', alt: 'Odyssey', pill: 'Complete', pillStyle: { background: 'rgba(11,165,184,.15)', color: '#0dd4e8' }, name: 'Complete Sri Lanka Odyssey', nights: '14 Nights', price: '$2,850' },
];

const DEST_CARDS = [
  { href: '/destinations', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya_processed.webp', alt: 'Sigiriya', tag: 'UNESCO', tagColor: 'rgba(11,165,184,.85)', name: 'Sigiriya' },
  { href: '/destinations', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/temple-of-tooth_processed.webp', alt: 'Kandy', tag: 'UNESCO', tagColor: 'rgba(224,92,122,.85)', name: 'Kandy' },
  { href: '/destinations', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp', alt: 'Ella', tag: 'Highlands', tagColor: 'rgba(26,158,104,.85)', name: 'Ella' },
  { href: '/destinations', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Mirissa-Beach_processed.webp', alt: 'Mirissa', tag: 'Coast', tagColor: 'rgba(155,114,232,.85)', name: 'Mirissa' },
  { href: '/destinations', img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp', alt: 'Yala', tag: 'Wildlife', tagColor: 'rgba(232,148,58,.85)', name: 'Yala NP' },
];

const EXP_DROPS = [
  { href: '/experiences', icon: 'fa-award',       label: 'UNESCO Heritage Sites' },
  { href: '/experiences', icon: 'fa-paw',          label: 'Wildlife & Safaris' },
  { href: '/experiences', icon: 'fa-leaf',          label: 'Tea Country & Highlands' },
  { href: '/experiences', icon: 'fa-water',         label: 'Coastal & Ocean' },
  { href: '/experiences', icon: 'fa-torii-gate',    label: 'Culture & Temples' },
];
const EXP_BUCKET = [
  { href: '/experiences', icon: 'fa-train',    label: 'Scenic Highland Train' },
  { href: '/experiences', icon: 'fa-fish',     label: 'Blue Whale Watching' },
  { href: '/experiences', icon: 'fa-mountain', label: 'Sigiriya Sunrise Climb' },
];

const MOB_TOURS = [
  { href: '/tours', icon: 'fa-award',      label: 'Ancient Heritage — 10N · From $1,850' },
  { href: '/tours', icon: 'fa-paw',        label: 'Wildlife Safari — 6N · From $1,190' },
  { href: '/tours', icon: 'fa-leaf',       label: 'Tea Country & Train — 4N · From $750' },
  { href: '/tours', icon: 'fa-water',      label: 'Coast & Whales — 5N · From $580' },
  { href: '/tours', icon: 'fa-globe-asia', label: 'Complete Odyssey — 14N · From $2,850' },
];
const MOB_EXP = [
  { href: '/experiences', icon: 'fa-chess-rook',  label: 'UNESCO Heritage Sites' },
  { href: '/experiences', icon: 'fa-binoculars',  label: 'Wildlife & Safari' },
  { href: '/experiences', icon: 'fa-train',       label: 'Scenic Highland Train' },
  { href: '/experiences', icon: 'fa-fish',        label: 'Blue Whale Watching' },
  { href: '/experiences', icon: 'fa-torii-gate',  label: 'Culture & Temples' },
];


export default function Navbar() {
  const navRef   = useRef();
  const progRef  = useRef();
  const [navState, setNavState] = useState('transparent'); // transparent | scrolled | light
  const [mobOpen, setMobOpen]   = useState(false);
  const [mobAcc, setMobAcc]     = useState('');              // 'mt' | 'me' | ''
  const location = useLocation();

  /* ── Scroll / state detection ── */
  useEffect(() => {
    let ticking = false;

    const tick = () => {
      const y   = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progRef.current && max > 0) {
        progRef.current.style.width = (y / max * 100) + '%';
      }
      let next;
      if (y < 55) {
        next = 'transparent';
      } else {
        const navH = navRef.current?.offsetHeight || 78;
        const el   = document.elementFromPoint(window.innerWidth / 2, navH + 28);
        let isLight = false;
        if (el) {
          let node = el;
          while (node && node !== document.body) {
            const bg = getComputedStyle(node).backgroundColor;
            if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
              const m = bg.match(/\d+/g);
              if (m && (+m[0] * 299 + +m[1] * 587 + +m[2] * 114) / 1000 > 170) isLight = true;
              break;
            }
            node = node.parentElement;
          }
        }
        next = isLight ? 'light' : 'scrolled';
      }
      setNavState(next);
      ticking = false;
    };

    const onScroll = () => { if (!ticking) { requestAnimationFrame(tick); ticking = true; } };
    window.addEventListener('scroll', onScroll, { passive: true });
    tick();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close mobile nav on route change ── */
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMobOpen(false); setMobAcc(''); }, [location.pathname]);

  /* ── Body scroll lock ── */
  useEffect(() => {
    document.documentElement.style.overflow = mobOpen ? 'hidden' : '';
    document.body.style.overflow            = mobOpen ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; document.body.style.overflow = ''; };
  }, [mobOpen]);

  /* ── Keyboard: close on Escape ── */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMobOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const toggleAcc = (key) => setMobAcc(a => a === key ? '' : key);

  /* ── Active link helper ── */
  const isActive = (path) =>
    location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <>
      {/* ── Progress bar ── */}
      <div id="nprog" aria-hidden="true"><div id="nprog-fill" ref={progRef} /></div>

      {/* ── Nav ── */}
      <nav id="nav" ref={navRef} className={navState} aria-label="Primary navigation">
        <div className="ni">

          {/* Logo */}
          <Link to="/" className="nlogo" aria-label="Pixel Ceylon Tours — home">
            <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/5-scaled.png"
                 alt="Pixel Ceylon Tours" className="nlogo-img nlogo-dark" />
            <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Logo-v2-scaled.png"
                 alt="Pixel Ceylon Tours" className="nlogo-img nlogo-light" />
          </Link>

          {/* Desktop links */}
          <ul className="nlinks" role="list">

            {/* Home */}
            <li className={`nitem${isActive('/') && location.pathname === '/' ? ' active' : ''}`}>
              <Link to="/" className="nlink">Home</Link>
            </li>

            {/* About */}
            <li className={`nitem${isActive('/about') ? ' active' : ''}`}>
              <Link to="/about" className="nlink">About Us</Link>
            </li>

            {/* Tours — mega */}
            <li className={`nitem${isActive('/tours') ? ' active' : ''}`}>
              <Link to="/tours" className="nlink-btn">
                Tours <i className="fas fa-chevron-down nch" />
              </Link>
              <div className="nmega" role="region" aria-label="Tours">
                <div className="nmega-in" style={{ gridTemplateColumns: '220px 1fr' }}>
                  <div className="nmega-side">
                    <div className="nmega-eye"><span>Packages</span></div>
                    <div className="nmega-h">Our<br /><strong>Tour Packages</strong></div>
                    <p className="nmega-p">10+ private, bespoke journeys crafted around your interests and pace.</p>
                    <Link to="/tours" className="nbtn"><i className="fas fa-compass" /> Browse All Tours</Link>
                    <div className="nmega-stat"><i className="fas fa-star" /> 4.9 avg · 128 verified reviews</div>
                  </div>
                  <div className="ng4">
                    {TOUR_CARDS.map((tc, i) => (
                      <Link to={tc.href} key={i} className="ntc">
                        <div className="ntc-img">
                          <img src={tc.img} alt={tc.alt} />
                          <div className="ntc-img-ov" />
                          <span className="ntc-pill" style={tc.pillStyle}>{tc.pill}</span>
                        </div>
                        <div className="ntc-body">
                          <div className="ntc-name">{tc.name}</div>
                          <div className="ntc-row">
                            <span className="ntc-nights"><i className="fas fa-moon" /> {tc.nights}</span>
                            <span className="ntc-price">{tc.price}</span>
                          </div>
                          <span className="ntc-btn"><i className="fas fa-arrow-right" /> View Tour</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {/* Destinations — mega */}
            <li className={`nitem${isActive('/destinations') ? ' active' : ''}`}>
              <Link to="/destinations" className="nlink-btn">
                Destinations <i className="fas fa-chevron-down nch" />
              </Link>
              <div className="nmega" role="region" aria-label="Destinations">
                <div className="nmega-in" style={{ gridTemplateColumns: '210px 1fr' }}>
                  <div className="nmega-side">
                    <div className="nmega-eye"><span>Explore</span></div>
                    <div className="nmega-h">Discover<br /><strong>Sri Lanka</strong></div>
                    <p className="nmega-p">22 handpicked destinations — ancient UNESCO citadels to golden southern shores.</p>
                    <Link to="/destinations" className="nbtn"><i className="fas fa-map-marked-alt" /> View All Destinations</Link>
                    <div className="nmega-stat"><i className="fas fa-award" /> 5 UNESCO · 4 Parks · 5 Coasts</div>
                  </div>
                  <div className="ng5">
                    {DEST_CARDS.map((dc, i) => (
                      <Link to={dc.href} key={i} className="ndc">
                        <img src={dc.img} alt={dc.alt} />
                        <div className="ndc-ov" />
                        <div className="ndc-body">
                          <span className="ndc-tag" style={{ color: dc.tagColor }}>{dc.tag}</span>
                          <div className="ndc-name">{dc.name}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {/* Experiences — dropdown */}
            <li className={`nitem${isActive('/experiences') ? ' active' : ''}`}>
              <Link to="/experiences" className="nlink-btn">
                Experiences <i className="fas fa-chevron-down nch" />
              </Link>
              <div className="ndrop">
                <div className="ndrop-panel">
                  <span className="ndrop-sec">By Category</span>
                  {EXP_DROPS.map((d, i) => (
                    <Link to={d.href} key={i} className="ndrop-row">
                      <div className="nic"><i className={`fas ${d.icon}`} /></div>{d.label}
                    </Link>
                  ))}
                  <div className="ndrop-sep" />
                  <span className="ndrop-sec">Bucket List</span>
                  {EXP_BUCKET.map((d, i) => (
                    <Link to={d.href} key={i} className="ndrop-row">
                      <div className="nic"><i className={`fas ${d.icon}`} /></div>{d.label}
                    </Link>
                  ))}
                  <div className="ndrop-sep" />
                  <Link to="/experiences" className="nbtn" style={{ width: 'calc(100% - .88rem)', margin: '.36rem .44rem .32rem', fontSize: '.68rem', padding: '8px 12px' }}>
                    <i className="fas fa-compass" /> All Experiences
                  </Link>
                </div>
              </div>
            </li>

            {/* Contact */}
            <li className={`nitem${isActive('/contact') ? ' active' : ''}`}>
              <Link to="/contact" className="nlink">Contact</Link>
            </li>

          </ul>

          {/* Right cluster */}
          <div className="nright">
            <a href="https://wa.me/94777273794" className="nwa" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us">
              <i className="fab fa-whatsapp" /> WhatsApp
            </a>
            <Link to="/trip-planner" className="nbook">
              <i className="fas fa-calendar-check" /> Plan My Trip
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className={`nham${mobOpen ? ' open' : ''}`}
            aria-label={mobOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobOpen}
            onClick={() => setMobOpen(o => !o)}
          >
            <span className="nham-l" />
            <span className="nham-l" />
            <span className="nham-l" />
          </button>
        </div>
      </nav>

      {/* ── Mobile overlay ── */}
      <div className={`nmob${mobOpen ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Site navigation">
        <div className="nmob-top">
          <div className="nmob-brand">
            <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/5-scaled.png"
                 alt="Pixel Ceylon Tours" className="nmob-logo-img" />
          </div>
          <button className="nmob-close" type="button" aria-label="Close menu" onClick={() => setMobOpen(false)}>
            <i className="fas fa-times" />
          </button>
        </div>

        <div className="nmob-body">
          <div className="nmob-sec-wrap ns2">
            <div className="nmob-sec-lbl">Navigate</div>

            <Link to="/" className="nmob-row">Home <i className="fas fa-chevron-right" /></Link>
            <Link to="/about" className="nmob-row">About Us <i className="fas fa-chevron-right" /></Link>

            {/* Tours accordion */}
            <button type="button" className={`nmob-row${mobAcc === 'mt' ? ' open-acc' : ''}`} onClick={() => toggleAcc('mt')}>
              <span>Tour Packages</span><i className="fas fa-chevron-down" />
            </button>
            <div className={`nmob-sub${mobAcc === 'mt' ? ' open' : ''}`}>
              {MOB_TOURS.map((t, i) => (
                <Link to={t.href} key={i} className="nmob-sub-row"><i className={`fas ${t.icon}`} /> {t.label}</Link>
              ))}
              <Link to="/tours" className="nmob-sub-row" style={{ color: 'rgba(232,148,58,.75)' }}>
                <i className="fas fa-arrow-right" style={{ color: 'var(--orange)' }} /> View all tours
              </Link>
            </div>

            {/* Experiences accordion */}
            <button type="button" className={`nmob-row${mobAcc === 'me' ? ' open-acc' : ''}`} onClick={() => toggleAcc('me')}>
              <span>Experiences</span><i className="fas fa-chevron-down" />
            </button>
            <div className={`nmob-sub${mobAcc === 'me' ? ' open' : ''}`}>
              {MOB_EXP.map((e, i) => (
                <Link to={e.href} key={i} className="nmob-sub-row"><i className={`fas ${e.icon}`} /> {e.label}</Link>
              ))}
            </div>

            <Link to="/destinations" className="nmob-row">Destinations <i className="fas fa-chevron-right" /></Link>
            <Link to="/contact" className="nmob-row">Contact <i className="fas fa-chevron-right" /></Link>
          </div>

          <div className="nmob-sec-wrap ns3">
            <div className="nmob-sec-lbl">Why Travel With Us</div>
            <div className="nmob-trust">
              <span>15+ custom itineraries crafted</span><span className="dot">•</span>
              <span>Private, driver‑guided tours</span><span className="dot">•</span>
              <span>Local Sri Lankan team</span>
            </div>
          </div>
        </div>

        <div className="nmob-ctas">
          <Link to="/trip-planner" className="nmob-pri"><i className="fas fa-calendar-check" /> Plan My Trip — Free Itinerary</Link>
          <a href="https://wa.me/94777273794" className="nmob-sec" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
