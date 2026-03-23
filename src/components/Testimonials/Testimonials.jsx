import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './Testimonials.module.css';

// ── Review data ────────────────────────────────────────────────────────────
const REVIEWS = [
  { stars:5, flag:'🇬🇧', quote:"As the train curved through the tea-covered hills, the morning mist parted to reveal the Nine Arches Bridge below us. I've travelled forty countries — this was the most beautiful thing I've ever seen.", tour:'Ancient Heritage · 10 Days', name:'Sarah K.', place:'London, UK · Jan 2026', ini:'SK', col:'#0e7a8a', pi:'fab fa-tripadvisor', pc:'#34e0a1' },
  { stars:5, flag:'🇩🇪', quote:"We saw a leopard on the second morning at Yala. Our guide found elephant tracks at dawn. Then 200 elephants came to the water at sunset. I cried. Nothing can prepare you for it.", tour:'Wildlife Safari · 6 Days', name:'Markus & Lena K.', place:'Munich, Germany · Mar 2025', ini:'MK', col:'#0e7a8a', pi:'fab fa-tripadvisor', pc:'#34e0a1' },
  { stars:5, flag:'🇦🇺', quote:'The tea factory, the train through the mist, Nine Arches at golden hour — and a guide who felt like a friend by day two. Pixel Ceylon did absolutely everything perfectly.', tour:'Hill Country Train · 4 Days', name:'James T.', place:'Sydney, Australia · Jan 2026', ini:'JT', col:'#0e7a8a', pi:'fab fa-tripadvisor', pc:'#34e0a1' },
  { stars:5, flag:'🇬🇧', quote:"Sigiriya at 6 AM with nobody else at the summit — a guide who knew every stone, every story — was the single most memorable travel moment of my entire life.", tour:'Ancient Heritage · 10 Days', name:'Emma R.', place:'Edinburgh, UK · May 2025', ini:'ER', col:'#0e7a8a', pi:'fab fa-tripadvisor', pc:'#34e0a1' },
  { stars:5, flag:'🇺🇸', quote:'The cooking class in a family home was the highlight of our whole trip. We learned recipes we still make today. An absolutely priceless, irreplaceable experience.', tour:'Cultural Triangle · 7 Days', name:'Rebecca & Tom L.', place:'New York, USA · Nov 2025', ini:'RL', col:'#c96a2a', pi:'fas fa-certificate', pc:'#f5a623' },
  { stars:5, flag:'🇨🇭', quote:"We saw three blue whales within 20 minutes of leaving Mirissa harbour. Our guide's knowledge was incredible. An experience completely impossible to replicate anywhere else on Earth.", tour:'Coast & Whales · 5 Days', name:'Philippe H.', place:'Geneva, Switzerland · Feb 2026', ini:'PH', col:'#207a5c', pi:'fab fa-google', pc:'#4285f4' },
  { stars:5, flag:'🇮🇳', quote:'We are well-travelled but Sri Lanka felt completely different — no rush, no crowds, just meaningful moments. Dambulla caves by early morning light was spiritually moving beyond words.', tour:'Heritage Circuit · 8 Days', name:'Rahul & Priya S.', place:'Mumbai, India · Dec 2025', ini:'RS', col:'#1a3560', pi:'fab fa-tripadvisor', pc:'#34e0a1' },
  { stars:5, flag:'🇳🇱', quote:'The highland train from Ella to Kandy with mist rolling through the valleys — that image will never leave me. Pixel Ceylon upgraded our seats without being asked. Thoughtful, personal, perfect.', tour:'Tea Country & Highlands · 5 Days', name:'Sophie R.', place:'Amsterdam, Netherlands · Feb 2026', ini:'SR', col:'#2a4a7a', pi:'fab fa-google', pc:'#4285f4' },
  { stars:5, flag:'🇨🇦', quote:'Booked just three weeks ahead and the team pulled together an incredible itinerary in 48 hours. Mirissa, Arugam Bay, sea turtles — every piece connected perfectly. Flawless from first email to farewell.', tour:'South Coast & Whales · 5 Days', name:'Charlotte & Tom B.', place:'Toronto, Canada · Jan 2026', ini:'CB', col:'#0e9aaa', pi:'fas fa-certificate', pc:'#f5a623' },
  { stars:5, flag:'🇯🇵', quote:'The Ceylon tea tasting in Nuwara Eliya and the three-hour whale watch were pure magic. The team communicated with us so beautifully. We cried at the airport leaving. We will absolutely return.', tour:'Tea Country & Wildlife · 7 Days', name:'Yuki & Hana T.', place:'Tokyo, Japan · Jan 2026', ini:'YT', col:'#7a3d5a', pi:'fab fa-tripadvisor', pc:'#34e0a1' },
];

const GAP = 24;

// ── Google G SVG (inline) ─────────────────────────────────────────────────
const GoogleSvg = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const TripSvg = () => (
  <svg width="22" height="22" viewBox="0 -96 512.2 512.2" xmlns="http://www.w3.org/2000/svg">
    <path fill="#08808a" d="M128.2 127.9C92.7 127.9 64 156.6 64 192c0 35.4 28.7 64.1 64.1 64.1 35.4 0 64.1-28.7 64.1-64.1.1-35.4-28.6-64.1-64-64.1zm0 110c-25.3 0-45.9-20.5-45.9-45.9s20.5-45.9 45.9-45.9S174 166.7 174 192s-20.5 45.9-45.8 45.9z"/>
    <circle fill="#08808a" cx="128.4" cy="191.9" r="31.9"/>
    <path fill="#08808a" d="M384.2 127.9c-35.4 0-64.1 28.7-64.1 64.1 0 35.4 28.7 64.1 64.1 64.1 35.4 0 64.1-28.7 64.1-64.1 0-35.4-28.7-64.1-64.1-64.1zm0 110c-25.3 0-45.9-20.5-45.9-45.9s20.5-45.9 45.9-45.9S430 166.7 430 192s-20.5 45.9-45.8 45.9z"/>
    <circle fill="#08808a" cx="384.4" cy="191.9" r="31.9"/>
    <path fill="#08808a" d="M474.4 101.2l37.7-37.4h-76.4C392.9 29 321.8 0 255.9 0c-66 0-136.5 29-179.3 63.8H0l37.7 37.4C14.4 124.4 0 156.5 0 192c0 70.8 57.4 128.2 128.2 128.2 32.5 0 62.2-12.1 84.8-32.1l43.4 31.9 42.9-31.2-.5-1.2c22.7 20.2 52.5 32.5 85.3 32.5 70.8 0 128.2-57.4 128.2-128.2-.1-35.4-14.6-67.5-37.9-90.7zM368 64.8c-60.7 7.6-108.3 57.6-111.9 119.5-3.7-62-51.4-112.1-112.3-119.5 30.6-22 69.6-32.8 112.1-32.8S337.4 42.8 368 64.8zM128.2 288.2C75 288.2 32 245.1 32 192s43.1-96.2 96.2-96.2 96.2 43.1 96.2 96.2c-.1 53.1-43.1 96.2-96.2 96.2zm256 0c-53.1 0-96.2-43.1-96.2-96.2s43.1-96.2 96.2-96.2 96.2 43.1 96.2 96.2c-.1 53.1-43.1 96.2-96.2 96.2z"/>
  </svg>
);

const AirbnbSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" aria-label="Airbnb" viewBox="0 0 512 512" width="22" height="22">
    <rect width="512" height="512" rx="15%" fill="#ff5a5f"/>
    <path fill="none" stroke="#ffffff" strokeWidth="23" d="M255 84c-29 0-41 24-41 24-36 66-68 133-101 203 0 0-26 51 15 84 57 45 110-22 127-39s48-56 48-100c0 0-1-44-48-44s-49 44-49 44c0 41 32 83 49 100 17 18 71 85 129 39 36-29 13-84 13-84-31-68-67-143-100-203 0 0-10-24-42-24z"/>
  </svg>
);

// ── Component ──────────────────────────────────────────────────────────────
export default function Testimonials() {
  const trackRef   = useRef(null);
  const outerRef   = useRef(null);
  const autoRef    = useRef(null);
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(3);

  const total = REVIEWS.length;

  const getPerView = () => {
    const w = window.innerWidth;
    if (w <= 640)  return 1;
    if (w <= 1020) return 2;
    return 3;
  };

  const getSizes = useCallback(() => {
    const pv     = getPerView();
    const outerW = outerRef.current?.clientWidth || 0;
    const cardW  = (outerW - GAP * (pv - 1)) / pv;
    const stepW  = cardW + GAP;
    const maxIdx = Math.max(0, total - pv);
    const maxPages = Math.ceil(total / pv);
    return { pv, cardW, stepW, maxIdx, maxPages };
  }, [total]);

  const applyTransform = useCallback((idx, animate = true) => {
    if (!trackRef.current || !outerRef.current) return;
    const { cardW, stepW, maxIdx } = getSizes();
    const safeIdx = Math.min(Math.max(0, idx), maxIdx);

    // Update slide widths
    trackRef.current.querySelectorAll(`.${styles.slide}`).forEach(s => {
      s.style.width = cardW + 'px';
    });
    trackRef.current.style.transition = animate ? 'transform .52s cubic-bezier(.4,0,.2,1)' : 'none';
    trackRef.current.style.transform  = `translateX(-${safeIdx * stepW}px)`;
    return safeIdx;
  }, [getSizes]);

  const goTo = useCallback((idx, animate = true) => {
    const { maxIdx } = getSizes();
    const safeIdx = Math.min(Math.max(0, idx), maxIdx);
    setCurrent(safeIdx);
    applyTransform(safeIdx, animate);
  }, [getSizes, applyTransform]);

  const next = useCallback(() => {
    const { pv, maxIdx } = getSizes();
    setCurrent(prev => {
      const next = prev + pv > maxIdx ? 0 : prev + pv;
      applyTransform(next);
      return next;
    });
  }, [getSizes, applyTransform]);

  const prev = useCallback(() => {
    const { pv, maxIdx } = getSizes();
    setCurrent(prev => {
      const next = prev - pv < 0 ? maxIdx : prev - pv;
      applyTransform(next);
      return next;
    });
  }, [getSizes, applyTransform]);

  const stopAuto  = useCallback(() => clearInterval(autoRef.current), []);
  const startAuto = useCallback(() => { autoRef.current = setInterval(next, 5500); }, [next]);
  const resetAuto = useCallback(() => { stopAuto(); startAuto(); }, [stopAuto, startAuto]);

  // Init widths + auto
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    goTo(0, false);
    setPerView(getPerView());
    startAuto();

    let rsz;
    const onResize = () => {
      clearTimeout(rsz);
      rsz = setTimeout(() => {
        setPerView(getPerView());
        goTo(0, false);
      }, 100);
    };
    window.addEventListener('resize', onResize);
    return () => { stopAuto(); window.removeEventListener('resize', onResize); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Touch swipe
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    let tx = 0;
    const onTouchStart = (e) => { tx = e.touches[0].clientX; };
    const onTouchEnd   = (e) => {
      const dx = tx - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 48) { dx > 0 ? next() : prev(); resetAuto(); }
    };
    outer.addEventListener('touchstart', onTouchStart, { passive: true });
    outer.addEventListener('touchend',   onTouchEnd);
    return () => {
      outer.removeEventListener('touchstart', onTouchStart);
      outer.removeEventListener('touchend',   onTouchEnd);
    };
  }, [next, prev, resetAuto]);

  // Safe render-time values — computed from state only (no refs)
  const maxPages   = Math.ceil(total / Math.max(perView, 1));
  const activePage = Math.min(Math.floor(current / Math.max(perView, 1)), maxPages - 1);

  return (
    <section className={styles.sec} id="testimonials">
      <div className={styles.secGlow2} aria-hidden="true" />
      <div className={styles.wrap}>

        {/* ── HEAD ── */}
        <div className={styles.head}>
          <div className={styles.kicker}>
            <span className={styles.kickerGem} /> Traveller Reviews
          </div>
          <h2 className={styles.title}>
            What Our Guests <span className={styles.titleTeal}>Say</span><br />
            About Their Journey
          </h2>
          <div className={styles.rule}>
            <div className={styles.ruleLine} />
            <div className={styles.ruleDot} />
            <div className={styles.ruleDiamond} />
            <div className={styles.ruleDot} />
            <div className={`${styles.ruleLine} ${styles.ruleLineR}`} />
          </div>
          <p className={styles.sub}>Every word is real. Verified reviews from travellers who trusted us with their Sri Lanka adventure.</p>
          <div className={styles.headBadges}>
            {[
              { color: '#f5a623', label: '128 Verified Reviews' },
              { color: '#0e9aaa', label: '100% Recommend'       },
              { color: '#2db87d', label: '4.9 Average Score'    },
            ].map(({ color, label }) => (
              <div key={label} className={styles.headBadge}>
                <div className={styles.headBadgeDot} style={{ background: color }} />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* ── SCORE BAR ── */}
        <div className={styles.scoreBar}>
          <div className={styles.sbMain}>
            <div className={styles.sbNum}>4.9</div>
            <div className={styles.sbOut}>out of 5.0</div>
            <div className={styles.sbStars}>
              {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
            </div>
            <div className={styles.sbCt}>128 verified reviews</div>
          </div>

          <div className={styles.sbSep} />

          <div className={styles.sbBars}>
            {[
              { lbl:'5★', fill:87, ct:111 }, { lbl:'4★', fill:10, ct:13 },
              { lbl:'3★', fill:3,  ct:4  }, { lbl:'2★', fill:0,  ct:0  },
              { lbl:'1★', fill:0,  ct:0  },
            ].map(({ lbl, fill, ct }) => (
              <div key={lbl} className={styles.sbRow}>
                <span className={styles.sbLbl}>{lbl}</span>
                <div className={styles.sbTrack}>
                  <div
                    className={`${styles.sbFill} ${fill < 10 ? styles.sbFillLow : ''}`}
                    style={{ width: `${fill}%` }}
                  />
                </div>
                <span className={styles.sbCt2}>{ct}</span>
              </div>
            ))}
          </div>

          <div className={styles.sbSep} />

          <div className={styles.sbStats}>
            {[
              { n:'100%', l:'Would recommend\nto a friend'        },
              { n:'98%',  l:'Booked again or\nreferred someone'   },
              { n:'4.9',  l:'Average private\nguide rating'       },
            ].map(({ n, l }) => (
              <div key={n} className={styles.sbSv}>
                <div className={styles.sbSvN}>{n}</div>
                <div className={styles.sbSvL}>{l.split('\n').map((line, i) => <span key={i}>{line}{i === 0 && <br/>}</span>)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PLATFORM TRUST BLOCK ── */}
        <div className={styles.trustBlock}>
          {/* Side label */}
          <div className={styles.trustLabel}>
            <div className={styles.trustLabelDots}>
              <div className={styles.trustLabelDot} style={{ background: '#4285f4' }} />
              <div className={styles.trustLabelDot} style={{ background: '#34e0a1' }} />
              <div className={styles.trustLabelDot} style={{ background: '#f5a623' }} />
            </div>
            <span className={styles.trustLabelTxt}>Verified on</span>
          </div>

          {/* Google */}
          <div className={styles.trustCard}>
            <div className={styles.trustLogo} style={{ background: '#fff4f4' }}><GoogleSvg /></div>
            <div className={styles.trustInfo}>
              <div className={styles.trustName}>
                Google Reviews
                <span className={styles.trustVerified}><i className="fas fa-check" /> Verified</span>
              </div>
              <div className={styles.trustStars}>{[...Array(5)].map((_,i) => <i key={i} className="fas fa-star" />)}</div>
              <div className={styles.trustBottom}>
                <span className={styles.trustScore}>4.9</span>
                <span className={styles.trustCount}>Based on<br />64 reviews</span>
              </div>
            </div>
          </div>

          <div className={styles.trustSep} />

          {/* TripAdvisor */}
          <div className={styles.trustCard}>
            <div className={styles.trustLogo} style={{ background: '#f0fdf8' }}><TripSvg /></div>
            <div className={styles.trustInfo}>
              <div className={styles.trustName}>
                TripAdvisor
                <span className={styles.trustVerified} style={{ background: '#34e0a1', color: '#071527' }}><i className="fas fa-check" /> Verified</span>
              </div>
              <div className={styles.trustStars}>{[...Array(5)].map((_,i) => <i key={i} className="fas fa-star" />)}</div>
              <div className={styles.trustBottom}>
                <span className={styles.trustScore}>5.0</span>
                <span className={styles.trustCount}>Based on<br />48 reviews</span>
              </div>
            </div>
          </div>

          <div className={styles.trustSep} />

          {/* Airbnb */}
          <div className={styles.trustCard}>
            <div className={styles.trustLogo} style={{ background: '#fff5f2' }}><AirbnbSvg /></div>
            <div className={styles.trustInfo}>
              <div className={styles.trustName}>
                Airbnb Experiences
                <span className={styles.trustVerified} style={{ background: '#FF5A5F' }}><i className="fas fa-check" /> Verified</span>
              </div>
              <div className={styles.trustStars}>
                {[...Array(4)].map((_,i) => <i key={i} className="fas fa-star" />)}
                <i className="fas fa-star-half-alt" />
              </div>
              <div className={styles.trustBottom}>
                <span className={styles.trustScore}>4.98</span>
                <span className={styles.trustCount}>Based on<br />16 reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── CAROUSEL ── */}
        <div
          className={styles.carouselOuter}
          ref={outerRef}
          onMouseEnter={stopAuto}
          onMouseLeave={startAuto}
        >
          <div className={styles.track} ref={trackRef}>
            {REVIEWS.map((r, idx) => (
              <div key={idx} className={styles.slide}>
                <div className={styles.card}>
                  <div className={styles.cardWm}>&ldquo;</div>
                  <div className={styles.cardTop}>
                    <div className={styles.stars}>
                      {[...Array(r.stars)].map((_,i) => <i key={i} className="fas fa-star" />)}
                    </div>
                    <span className={styles.flag}>{r.flag}</span>
                  </div>
                  <div className={styles.quote}>
                    <span className={styles.quoteMark}>&ldquo;</span>
                    {r.quote}
                  </div>
                  <div className={styles.tourTag}>
                    <i className="fas fa-route" /> {r.tour}
                  </div>
                  <div className={styles.divider} />
                  <div className={styles.author}>
                    <div className={styles.avIc} style={{ background: r.col }}>
                      {r.ini}
                    </div>
                    <div>
                      <div className={styles.authorName}>{r.name}</div>
                      <div className={styles.authorMeta}>
                        <i className={r.pi} style={{ color: r.pc }} /> {r.place}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── NAV ── */}
        <div className={styles.nav}>
          <button
            className={styles.arr}
            aria-label="Previous"
            onClick={() => { prev(); resetAuto(); }}
          >
            <i className="fas fa-arrow-left" />
          </button>

          <div className={styles.dots}>
            {Array.from({ length: maxPages }).map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === activePage ? styles.dotActive : ''}`}
                style={{ width: i === activePage ? '20px' : '7px' }}
                aria-label={`Page ${i + 1}`}
                onClick={() => { goTo(i * perView); resetAuto(); }}
              />
            ))}
          </div>

          <button
            className={styles.arr}
            aria-label="Next"
            onClick={() => { next(); resetAuto(); }}
          >
            <i className="fas fa-arrow-right" />
          </button>
        </div>

      </div>
    </section>
  );
}
