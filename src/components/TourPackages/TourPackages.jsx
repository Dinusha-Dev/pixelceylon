import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import styles from './TourPackages.module.css';

// ── Package data ───────────────────────────────────────────────────────────
const PACKAGES = [
  {
    id: 'ancient-heritage',
    cat: ['cultural', 'wildlife', 'highland'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp',
    imgAlt: 'Ancient Heritage',
    badge: { type: 'feat', icon: 'fa-star', label: 'Most Popular' },
    duration: '10 Days / 9 Nights',
    catDots: [
      { icon: 'fa-award', color: '#f4a100', label: '5 UNESCO' },
      { icon: 'fa-bicycle', color: '#2db87a', label: 'Village Cycling' },
    ],
    region: 'Island-Wide · Ancient Cities to South Coast',
    name: 'Ancient Heritage & Hill Country',
    desc: '5 UNESCO sites, Pinnawala elephants, village cycling, scenic train, Kandy puja ceremony and Mirissa beach finale.',
    highlights: ['Sigiriya Rock', 'Anuradhapura', 'Scenic Train', 'Mirissa Beach'],
    rating: '5.0', reviews: '84', groupTag: { icon: 'fa-user-shield', label: '100% Private' },
    priceFrom: 'From', price: '$1,850', priceUnit: '/ person', priceNote: 'All-inclusive · Private guide',
    href: 'https://pixelceylontours.com/ancient-heritage-hill-country/',
  },
  {
    id: 'first-time',
    cat: ['cultural', 'wildlife', 'highland', 'beach'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp',
    imgAlt: 'First Time Sri Lanka',
    badge: { type: 'new', icon: 'fa-globe-asia', label: 'First Timer' },
    duration: '8 Days / 7 Nights',
    catDots: [
      { icon: 'fa-award', color: '#f4a100', label: 'UNESCO' },
      { icon: 'fa-paw', color: '#2db87a', label: 'Wildlife' },
    ],
    region: 'Island-Wide · All Highlights',
    name: 'First Time in Sri Lanka',
    desc: 'The perfect introduction — 3 UNESCO sites, Yala leopard safari, scenic highland train, whale watching and golden beaches.',
    highlights: ['Galle Fort', 'Yala Safari', 'Scenic Train', 'Whale Watching'],
    rating: '4.9', reviews: '72', groupTag: { icon: 'fa-user-shield', label: '100% Private' },
    priceFrom: 'From', price: '$1,390', priceUnit: '/ person', priceNote: 'All-inclusive · Private guide',
    href: 'https://pixelceylontours.com/first-time-in-sri-lanka/',
  },
  {
    id: 'heritage-wildlife',
    cat: ['cultural', 'wildlife', 'beach'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/02/50e9e8f5-f1ca-4a08-9b7f-18b15c011582.webp',
    imgAlt: 'Heritage Wildlife',
    badge: { type: 'popular', icon: 'fa-paw', label: 'Heritage + Wild' },
    duration: '10 Days / 9 Nights',
    catDots: [
      { icon: 'fa-award', color: '#f4a100', label: 'UNESCO' },
      { icon: 'fa-paw', color: '#2db87a', label: 'Wildlife' },
    ],
    region: 'Cultural Triangle · Hill Country · South Coast',
    name: 'Heritage, Wildlife & Sunset Beaches',
    desc: 'Ancient citadels, Yala leopards, emerald tea estates, scenic train and Mirissa — the complete Sri Lanka in one seamless tour.',
    highlights: ['Sigiriya', 'Yala Leopards', 'Nine Arches', 'Galle Fort'],
    rating: '5.0', reviews: '61', groupTag: { icon: 'fa-user-shield', label: '100% Private' },
    priceFrom: 'From', price: '$1,690', priceUnit: '/ person', priceNote: 'All-inclusive · Private guide',
    href: 'https://pixelceylontours.com/heritage-wildlife-sunset-beaches/',
  },
  {
    id: 'adventure',
    cat: ['highland', 'beach', 'wildlife'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/rafting.webp',
    imgAlt: 'Adventure',
    badge: { type: 'popular', icon: 'fa-bolt', label: 'Adventure' },
    duration: '8 Days / 7 Nights',
    catDots: [
      { icon: 'fa-water', color: '#5ee8e2', label: 'Rafting' },
      { icon: 'fa-mountain', color: '#5ec46e', label: 'Highlands' },
    ],
    region: 'Kitulgala · Ella · Sigiriya · Mirissa',
    name: 'Sri Lanka Adventure Explorer',
    desc: 'White water rafting, tea estate cycling, Sigiriya Rock climb, scenic train, whale watching and a dramatic south coast finale.',
    highlights: ['Grade 3 Rafting', 'Sigiriya Rock', 'Scenic Train', 'Whale Watching'],
    rating: '4.9', reviews: '55', groupTag: { icon: 'fa-user-shield', label: '100% Private' },
    priceFrom: 'From', price: '$1,390', priceUnit: '/ person', priceNote: 'All-inclusive · Private guide',
    href: 'https://pixelceylontours.com/sri-lanka-adventure-explorer/',
  },
  {
    id: 'coastal-surf',
    cat: ['beach', 'highland'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/serf13.webp',
    imgAlt: 'Coastal Surf',
    badge: { type: 'new', icon: 'fa-water', label: 'Coastal & Surf' },
    duration: '10 Days / 9 Nights',
    catDots: [
      { icon: 'fa-water', color: '#5ee8e2', label: 'Surfing' },
      { icon: 'fa-umbrella-beach', color: '#2db87a', label: '6 Beaches' },
    ],
    region: 'Mirissa · Galle · Hikkaduwa · Arugam Bay',
    name: 'Sri Lanka Coastal & Surf Tour',
    desc: '6 stunning beaches, world-class surfing at Arugam Bay, Galle Fort UNESCO, whale watching and Colombo nightlife.',
    highlights: ['Arugam Bay Surf', 'Galle Fort', 'Hikkaduwa Reef', 'Pasikudah Lagoon'],
    rating: '4.9', reviews: '38', groupTag: { icon: 'fa-user-shield', label: '100% Private' },
    priceFrom: 'From', price: '$1,490', priceUnit: '/ person', priceNote: 'All-inclusive · Private guide',
    href: 'https://pixelceylontours.com/sri-lanka-coastal-surf-map/',
  },
  {
    id: 'wildlife-safari',
    cat: ['wildlife', 'beach'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp',
    imgAlt: 'Wildlife Safari',
    badge: { type: 'new', icon: 'fa-paw', label: 'Wildlife' },
    duration: '6 Days / 5 Nights',
    catDots: [
      { icon: 'fa-paw', color: '#2db87a', label: 'Leopards' },
      { icon: 'fa-fish', color: '#5ee8e2', label: 'Whales' },
    ],
    region: 'Wilpattu · Udawalawe · Mirissa',
    name: 'Wildlife Safari Adventure',
    desc: "Sri Lanka's ultimate wildlife trio — spot leopards at Wilpattu, elephant herds at Udawalawe, and blue whales off Mirissa.",
    highlights: ['Wilpattu Leopards', 'Blue Whales', 'Udawalawe', 'Mirissa Beach'],
    rating: '4.9', reviews: '52', groupTag: { icon: 'fa-user-shield', label: '100% Private' },
    priceFrom: 'From', price: '$1,190', priceUnit: '/ person', priceNote: 'All-inclusive · Private guide',
    href: 'https://pixelceylontours.com/wildlife-safari-adventure/',
  },
  {
    id: 'canton-fair',
    cat: ['business'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/phase-04.webp',
    imgAlt: 'Canton Fair Yiwu',
    badge: { type: 'biz', icon: 'fa-briefcase', label: 'Business Tour' },
    duration: '12 Days / 11 Nights',
    catDots: [
      { icon: 'fa-building', color: '#f4a100', label: 'Canton Fair' },
      { icon: 'fa-store', color: '#5ee8e2', label: 'Yiwu Markets' },
    ],
    region: 'Guangzhou · Yiwu · China',
    name: 'Canton Fair & Yiwu Business Tour',
    desc: '4 days at Canton Fair Phase 1 + 5 days across all 5 Yiwu districts. 75,000+ suppliers for Sri Lankan importers.',
    highlights: ['Canton Fair Phase 1', 'Yiwu 5 Districts', '75K+ Shops', '🇱🇰 SL Special'],
    rating: '4.9', reviews: '48', groupTag: { icon: 'fa-users', label: 'Group Tour' },
    priceFrom: 'Pricing', price: 'Custom', priceUnit: '/ group', priceNote: 'Quote based on group size', isCustom: true,
    href: 'https://pixelceylontours.com/canton-fair-yiwu-business-tour/',
  },
  {
    id: 'kl-genting',
    cat: ['family', 'beach'],
    img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/city-night.webp',
    imgAlt: 'Malaysia Family Tour',
    badge: { type: 'fam', icon: 'fa-child', label: 'Kids Friendly' },
    duration: '5 Days / 4 Nights',
    catDots: [
      { icon: 'fa-hat-wizard', color: '#f4a100', label: '3+ Parks' },
      { icon: 'fa-mountain', color: '#5ec46e', label: 'Genting 1,800m' },
    ],
    region: 'Kuala Lumpur · Genting Highlands · Malaysia',
    name: 'Kuala Lumpur & Genting Family Tour',
    desc: 'Petronas Towers, Aquaria KLCC, Batu Caves, Genting SkyWay cable car and Sunway Lagoon — 6 attractions in 5 days.',
    highlights: ['Petronas Towers', 'Genting SkyWay', 'Sunway Lagoon', 'Aquaria KLCC'],
    rating: '4.9', reviews: '38', groupTag: { icon: 'fa-user-friends', label: 'Family Package' },
    priceFrom: 'Pricing', price: 'Custom', priceUnit: '/ family', priceNote: '2 Adults + Children · Year-round', isCustom: true,
    href: 'https://pixelceylontours.com/kuala-lumpur-genting-family-tour/',
  },
];

const FILTERS = [
  { id: 'all',      icon: 'fa-th-large',        label: 'All Tours'    },
  { id: 'cultural', icon: 'fa-award',            label: 'UNESCO & Heritage' },
  { id: 'wildlife', icon: 'fa-paw',              label: 'Wildlife'     },
  { id: 'beach',    icon: 'fa-umbrella-beach',   label: 'Beaches'      },
  { id: 'highland', icon: 'fa-mountain',         label: 'Highlands'    },
  { id: 'business', icon: 'fa-briefcase',        label: 'Business'     },
  { id: 'family',   icon: 'fa-user-friends',     label: 'Family'       },
];

const BADGE_CLASS = {
  popular: styles.badgePopular,
  new:     styles.badgeNew,
  feat:    styles.badgeFeat,
  private: styles.badgePrivate,
  biz:     styles.badgeBiz,
  fam:     styles.badgeFam,
};

// ── Helper: get translateX from live animation ─────────────────────────────
function getLiveX(el) {
  const st  = window.getComputedStyle(el);
  const mat = new (window.WebKitCSSMatrix || window.CSSMatrix || window.DOMMatrix)(st.transform);
  return mat.m41 || 0;
}

// ── Component ──────────────────────────────────────────────────────────────
export default function TourPackages() {
  const [activeFilter, setActiveFilter] = useState('all');
  const trackRef  = useRef(null);
  const outerRef  = useRef(null);

  // refs for drag state (imperative—no re-renders needed)
  const frozenX    = useRef(0);
  const frozen     = useRef(false);
  const dragging   = useRef(false);
  const dragStartX = useRef(0);
  const dragBaseX  = useRef(0);
  const touching   = useRef(false);
  const touchStart = useRef(0);
  const touchBase  = useRef(0);
  const resumeTimer = useRef(null);

  const filteredPackages = activeFilter === 'all'
    ? PACKAGES
    : PACKAGES.filter(p => p.cat.includes(activeFilter));

  // Doubled for seamless loop
  const displayPackages = [...filteredPackages, ...filteredPackages];

  const freeze = useCallback(() => {
    if (frozen.current || !trackRef.current) return;
    frozenX.current = getLiveX(trackRef.current);
    trackRef.current.style.animation  = 'none';
    trackRef.current.style.transition = 'none';
    trackRef.current.style.transform  = `translateX(${frozenX.current}px)`;
    frozen.current = true;
  }, []);

  const thaw = useCallback(() => {
    if (!trackRef.current) return;
    frozen.current = false;
    trackRef.current.style.transform  = '';
    trackRef.current.style.transition = '';
    trackRef.current.style.animation  = '';
  }, []);

  const scheduleThaw = useCallback(() => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(thaw, 2800);
  }, [thaw]);

  // Card-width helper
  const cardW = useCallback(() => {
    const c = trackRef.current?.querySelector(`.${styles.card}`);
    return c ? c.offsetWidth + 21 : 300;
  }, []);

  const nudge = useCallback((dir) => {
    freeze();
    frozenX.current -= dir * cardW();
    if (trackRef.current) trackRef.current.style.transform = `translateX(${frozenX.current}px)`;
    scheduleThaw();
  }, [freeze, cardW, scheduleThaw]);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    // reset position when filter changes
    if (trackRef.current) {
      trackRef.current.style.transform  = '';
      trackRef.current.style.animation  = '';
      frozen.current = false;
    }

    const onMouseEnter = () => freeze();
    const onMouseLeave = () => { if (!dragging.current) thaw(); };

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      freeze();
      dragging.current   = true;
      dragStartX.current = e.clientX;
      dragBaseX.current  = frozenX.current;
      outer.style.cursor = 'grabbing';
      e.preventDefault();
    };
    const onMouseMove = (e) => {
      if (!dragging.current || !trackRef.current) return;
      const dx = e.clientX - dragStartX.current;
      frozenX.current = dragBaseX.current + dx;
      trackRef.current.style.transform = `translateX(${frozenX.current}px)`;
    };
    const onMouseUp = () => {
      if (!dragging.current) return;
      dragging.current   = false;
      outer.style.cursor = 'grab';
      scheduleThaw();
    };
    const onClick = (e) => {
      if (Math.abs(frozenX.current - dragBaseX.current) > 6) e.preventDefault();
    };

    const onTouchStart = (e) => {
      freeze();
      touching.current    = true;
      touchStart.current  = e.touches[0].clientX;
      touchBase.current   = frozenX.current;
    };
    const onTouchMove = (e) => {
      if (!touching.current || !trackRef.current) return;
      const dx = e.touches[0].clientX - touchStart.current;
      frozenX.current = touchBase.current + dx;
      trackRef.current.style.transform = `translateX(${frozenX.current}px)`;
    };
    const onTouchEnd = () => { touching.current = false; scheduleThaw(); };

    outer.addEventListener('mouseenter',  onMouseEnter);
    outer.addEventListener('mouseleave',  onMouseLeave);
    outer.addEventListener('mousedown',   onMouseDown);
    outer.addEventListener('click',       onClick, true);
    outer.addEventListener('touchstart',  onTouchStart, { passive: true });
    outer.addEventListener('touchmove',   onTouchMove,  { passive: true });
    outer.addEventListener('touchend',    onTouchEnd,   { passive: true });
    window.addEventListener('mousemove',  onMouseMove);
    window.addEventListener('mouseup',    onMouseUp);

    return () => {
      outer.removeEventListener('mouseenter',  onMouseEnter);
      outer.removeEventListener('mouseleave',  onMouseLeave);
      outer.removeEventListener('mousedown',   onMouseDown);
      outer.removeEventListener('click',       onClick, true);
      outer.removeEventListener('touchstart',  onTouchStart);
      outer.removeEventListener('touchmove',   onTouchMove);
      outer.removeEventListener('touchend',    onTouchEnd);
      window.removeEventListener('mousemove',  onMouseMove);
      window.removeEventListener('mouseup',    onMouseUp);
      clearTimeout(resumeTimer.current);
    };
  }, [activeFilter, freeze, thaw, scheduleThaw]);

  // Scroll reveal — must use the hashed CSS Module class, not bare 'vis'
  useEffect(() => {
    const els = document.querySelectorAll(`.${styles.reveal}`);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add(styles.vis); obs.unobserve(e.target); } });
    }, { threshold: 0.07 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.pkg} id="packages">
      <div className={styles.blobA} aria-hidden="true" />
      <div className={styles.blobB} aria-hidden="true" />
      <div className={styles.dots}  aria-hidden="true" />

      <div className={styles.wrap}>

        {/* ── Header ── */}
        <div className={`${styles.head} ${styles.reveal}`}>
          <div className={styles.headLhs}>
            <div className={styles.kicker}>
              <div className={styles.kickerGem} />
              Curated Tour Packages
            </div>
            <h2 className={styles.title}>
              Private Journeys<br />Crafted for <span className={styles.titleEm}>You</span>
            </h2>
            <p className={styles.subtitle}>
              Every itinerary is built around your pace, preferences and travel style — no group tours,
              no compromises. Sri Lanka, China &amp; Malaysia.
            </p>
          </div>
          <Link to="/tours" className={styles.viewAll}>
            <i className="fas fa-compass" /> View All Packages
          </Link>
        </div>

        {/* ── Filter tabs ── */}
        <div className={`${styles.filters} ${styles.reveal} ${styles.d1}`}>
          {FILTERS.map(f => (
            <button
              key={f.id}
              className={`${styles.filterBtn} ${activeFilter === f.id ? styles.active : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              <i className={`fas ${f.icon}`} /> {f.label}
            </button>
          ))}
        </div>

        {/* ── Carousel ── */}
        <div className={`${styles.reveal} ${styles.d2} ${styles.sliderWrap}`}>
          <button className={`${styles.arrow} ${styles.arrowPrev}`} onClick={() => nudge(-1)} aria-label="Previous">
            <i className="fas fa-chevron-left" />
          </button>
          <button className={`${styles.arrow} ${styles.arrowNext}`} onClick={() => nudge(1)} aria-label="Next">
            <i className="fas fa-chevron-right" />
          </button>

          <div className={styles.scrollShell}>
            <div className={styles.trackOuter} ref={outerRef}>
              <div className={styles.track} ref={trackRef}>
                {displayPackages.map((pkg, idx) => (
                  <div
                    key={`${pkg.id}-${idx}`}
                    className={styles.card}
                    aria-hidden={idx >= filteredPackages.length ? 'true' : undefined}
                  >
                    {/* Image */}
                    <div className={styles.cardImg}>
                      <img src={pkg.img} alt={pkg.imgAlt} loading="lazy" />
                      <div className={styles.imgOv} />
                      <span className={`${styles.badge} ${BADGE_CLASS[pkg.badge.type]}`}>
                        <i className={`fas ${pkg.badge.icon}`} /> {pkg.badge.label}
                      </span>
                      <span className={styles.dur}>
                        <i className="fas fa-moon" /> {pkg.duration}
                      </span>
                      <div className={styles.catsRow}>
                        {pkg.catDots.map((d, i) => (
                          <span key={i} className={styles.catDot}>
                            <i className={`fas ${d.icon}`} style={{ color: d.color }} /> {d.label}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Body */}
                    <div className={styles.body}>
                      <div className={styles.region}>
                        <i className="fas fa-map-marker-alt" /> {pkg.region}
                      </div>
                      <h3 className={styles.name}>{pkg.name}</h3>
                      <p className={styles.desc}>{pkg.desc}</p>
                      <div className={styles.highlights}>
                        {pkg.highlights.map(hl => (
                          <span key={hl} className={styles.hl}>
                            <i className="fas fa-check" /> {hl}
                          </span>
                        ))}
                      </div>
                      <div className={styles.meta}>
                        <div className={styles.stars}>
                          {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
                        </div>
                        <span className={styles.ratingVal}>{pkg.rating}</span>
                        <span className={styles.ratingCt}>({pkg.reviews} reviews)</span>
                        <div className={styles.metaSep} />
                        <span className={styles.groupTag}>
                          <i className={`fas ${pkg.groupTag.icon}`} /> {pkg.groupTag.label}
                        </span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className={styles.foot}>
                      <div className={styles.priceRow}>
                        <div className={styles.priceWrap}>
                          <div className={styles.priceFrom}>{pkg.priceFrom}</div>
                          <div className={`${styles.price} ${pkg.isCustom ? styles.priceCustom : ''}`}>
                            {pkg.price} <span>{pkg.priceUnit}</span>
                          </div>
                          <div className={styles.priceNote}>{pkg.priceNote}</div>
                        </div>
                      </div>
                      <a href={pkg.href} className={styles.bookBtn}>
                        <i className="fas fa-arrow-right" /> View Tour
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── View More ── */}
        <div className={`${styles.moreRow} ${styles.reveal} ${styles.d3}`}>
          <Link to="/tours" className={`${styles.bookBtn} ${styles.ghost}`}>
            <i className="fas fa-compass" /> View All Packages
          </Link>
        </div>

        {/* ── Trust Strip ── */}
        <div className={`${styles.trust} ${styles.reveal} ${styles.d3}`}>
          {[
            { ic: styles.trustIcT, icon: 'fa-user-tie',  ttl: 'Expert Local Guides',    sub: 'English-speaking, licensed & vetted' },
            { ic: styles.trustIcO, icon: 'fa-edit',       ttl: 'Fully Customisable',     sub: 'Every detail adjusted to your wishes' },
            { ic: styles.trustIcG, icon: 'fa-shield-alt', ttl: 'Free Cancellation',      sub: 'Cancel up to 7 days — no charge'    },
            { ic: styles.trustIcN, icon: 'fa-headset',    ttl: '24/7 On-Tour Support',   sub: 'Always reachable, anywhere on the island' },
          ].map(({ ic, icon, ttl, sub }, i, arr) => (
            <div key={ttl} style={{ display: 'contents' }}>
              <div className={styles.trustItem}>
                <div className={`${styles.trustIc} ${ic}`}><i className={`fas ${icon}`} /></div>
                <div>
                  <div className={styles.trustTtl}>{ttl}</div>
                  <div className={styles.trustSub}>{sub}</div>
                </div>
              </div>
              {i < arr.length - 1 && <div className={styles.trustSep} />}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
