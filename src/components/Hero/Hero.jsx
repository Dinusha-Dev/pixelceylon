import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

// ── Slide data ─────────────────────────────────────────────────────────────
const SLIDES = [
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp',
    hl: '<em>Timeless</em><strong>Island.</strong><span class="o">Infinite</span> Stories.',
    sub: 'From ancient rock fortresses to emerald tea highlands, wild elephant plains to sun-drenched beaches — Pixel Ceylon crafts private journeys that go beyond the ordinary.',
    name: 'Sigiriya — The Lion Rock',
    loc: '<i class="fas fa-map-pin"></i> Cultural Triangle &nbsp;·&nbsp; <i class="fas fa-star" style="color:var(--amber);font-size:.56rem"></i> UNESCO',
    chips: ['Rock Fortress', 'Ancient Frescoes', '200m Panorama', { label: 'UNESCO', accent: true }],
    tab: 'Sigiriya', badge: 'UNESCO', pip: '#0e9aaa',
  },
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/Sri_Lankan_Wildlife.webp',
    hl: '<strong>Wild</strong><em>Elephants</em><span class="o"> &amp; Jungle</span> Safari.',
    sub: 'Watch a hundred elephants bathe at Pinnawala, track leopards through Yala, and experience the Great Elephant Gathering at Minneriya — wildlife like nowhere on Earth.',
    name: 'Pinnawala &amp; Minneriya',
    loc: '<i class="fas fa-map-pin"></i> Central &nbsp;·&nbsp; <i class="fas fa-paw" style="color:var(--tealb);font-size:.56rem"></i> Wildlife Sanctuary',
    chips: ['River Bathing', 'Minneriya Safari', 'Yala Leopards', { label: 'Wildlife', accent: true }],
    tab: 'Elephants', badge: 'Wildlife', pip: '#f5a623',
  },
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/Nuwara-Eliya-—-Te-Country.webp',
    hl: '<em>Misty</em><strong>Highlands</strong><span class="o"> &amp; Golden</span> Tea.',
    sub: "Breathe cool mountain air across Nuwara Eliya's emerald tea estates, tour a working Ceylon factory, taste freshly plucked single-origin tea, and ride the legendary hill train.",
    name: 'Nuwara Eliya — Tea Country',
    loc: '<i class="fas fa-map-pin"></i> Central Highlands &nbsp;·&nbsp; 1,868m <i class="fas fa-leaf" style="color:var(--tealb);font-size:.56rem"></i>',
    chips: ['Tea Estate Tour', 'Tea Tasting', 'Gregory Lake', { label: '1,868m', accent: true }],
    tab: 'Tea Country', badge: 'Highlands', pip: '#00b8a9',
  },
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/visit-sri-lanka.webp',
    hl: '<strong>Shores</strong> of <em>Paradise</em><span class="o"> &amp; Ocean</span> Giants.',
    sub: "Sink into Mirissa's crescent sands, where blue whale tails break the horizon at sunrise and fresh seafood and golden sunsets make the perfect journey's end.",
    name: 'Mirissa — South Coast Paradise',
    loc: '<i class="fas fa-map-pin"></i> Southern Coast &nbsp;·&nbsp; <i class="fas fa-water" style="color:var(--tealb);font-size:.56rem"></i> Blue Whale Season',
    chips: ['Blue Whales', 'Crescent Beach', 'Sunset Seafood', { label: 'Nov–Apr', accent: true }],
    tab: 'Mirissa', badge: 'Beach', pip: '#f5a623',
  },
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/Temple-of-tooth.webp',
    hl: '<em>Sacred</em><strong>Kandy</strong><span class="o">&amp; Living</span> Culture.',
    sub: 'Stand inside the Temple of the Sacred Tooth Relic as drums echo through candlelit halls. Witness the evening puja, Kandyan dancing, and the cultural heartbeat of Sri Lanka.',
    name: 'Kandy — Cultural Capital',
    loc: '<i class="fas fa-map-pin"></i> Central Province &nbsp;·&nbsp; <i class="fas fa-star" style="color:var(--amber);font-size:.56rem"></i> UNESCO',
    chips: ['Tooth Temple', 'Evening Puja', 'Kandyan Dance', { label: 'UNESCO', accent: true }],
    tab: 'Kandy', badge: 'UNESCO', pip: '#0e9aaa',
  },
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/Nine-Arch.webp',
    hl: '<strong>Ella</strong><em>Nine Arches</em><span class="o"> &amp; Train</span> Dreams.',
    sub: "Photograph the iconic Nine Arches Bridge as a vintage train curves through jungle. Hike Little Adam's Peak for sweeping valley views, then sip coffee at a cliff-edge café.",
    name: 'Ella — Highlands Gateway',
    loc: '<i class="fas fa-map-pin"></i> Uva Province &nbsp;·&nbsp; <i class="fas fa-train" style="color:var(--tealb);font-size:.56rem"></i> Scenic Railway',
    chips: ['Nine Arches Bridge', 'Scenic Train', "Little Adam's Peak", { label: 'Highlands', accent: true }],
    tab: 'Ella', badge: 'Train', pip: '#00b8a9',
  },
  {
    thumb: 'https://pixelceylontours.com/wp-content/uploads/2026/02/50e9e8f5-f1ca-4a08-9b7f-18b15c011582.webp',
    hl: '<em>Yala</em><strong>Wilderness</strong><span class="o">&amp; Wild</span> Encounters.',
    sub: "Sri Lanka's premier national park holds the world's highest density of wild leopards. Golden-hour jeep drives through dry monsoon forest deliver encounters you'll never forget.",
    name: 'Yala — Leopard Territory',
    loc: '<i class="fas fa-map-pin"></i> Southern Province &nbsp;·&nbsp; <i class="fas fa-paw" style="color:var(--tealb);font-size:.56rem"></i> World\'s Top Leopard Density',
    chips: ['Wild Leopards', 'Jeep Safari', 'Crocodiles', { label: 'Golden Hour', accent: true }],
    tab: 'Yala Safari', badge: 'Safari', pip: '#f5a623',
  },
];

// Decorative floating particles data
const PARTICLES = [
  { s:7,  x:'6%',  y:'14%', c:'#0e9aaa', op:.26, d:7.5, dl:0   },
  { s:4,  x:'10%', y:'45%', c:'#f5a623', op:.14, d:9,   dl:1.4 },
  { s:9,  x:'4%',  y:'71%', c:'#0e7a8a', op:.14, d:8,   dl:.7  },
  { s:5,  x:'91%', y:'11%', c:'#00b8a9', op:.14, d:11,  dl:2   },
  { s:8,  x:'94%', y:'37%', c:'#f5a623', op:.14, d:7,   dl:.4  },
  { s:4,  x:'88%', y:'63%', c:'#0e9aaa', op:.14, d:10,  dl:1.1 },
  { s:6,  x:'81%', y:'80%', c:'#0e7a8a', op:.14, d:9,   dl:2.2 },
  { s:4,  x:'52%', y:'6%',  c:'#00b8a9', op:.14, d:12,  dl:.9  },
  { s:5,  x:'34%', y:'91%', c:'#0e9aaa', op:.14, d:8.5, dl:.5  },
  { s:7,  x:'70%', y:'20%', c:'#f5a623', op:.26, d:6.5, dl:1.7 },
  { s:3,  x:'25%', y:'9%',  c:'#0e7a8a', op:.14, d:9.5, dl:3   },
  { s:5,  x:'62%', y:'86%', c:'#0e9aaa', op:.14, d:7.8, dl:.3  },
];

const AV_INITIALS = ['JT', 'MK', 'SP', 'RL', 'AW'];
const AV_COLORS   = ['#0e7a8a', '#1a3560', '#d98d0f', '#0e9aaa', '#2a4a7a'];
const INTERVAL_MS = 6500;

export default function Hero() {
  const [cur, setCur]       = useState(0);
  // displayHl tracks the innerHTML so we can animate between slides
  const [displayHl, setDisplayHl]   = useState(SLIDES[0].hl);
  const [displaySub, setDisplaySub] = useState(SLIDES[0].sub);
  const [hlVisible, setHlVisible]   = useState(true);
  const [subVisible, setSubVisible] = useState(true);

  // Refs to DOM nodes that need imperative progress-fill animation
  const barFillRefs   = useRef([]);     // bottom-strip progress fills
  const dcBarFillRefs = useRef([]);     // right-panel bar fills
  const bsCardsEl     = useRef(null);
  const timerRef      = useRef(null);
  // Tracks current index without closure staleness in the interval callback
  const curRef        = useRef(0);

  // ── Progress fill animation ───────────────────────────────────────────────
  const resetFills = useCallback((activeIdx) => {
    barFillRefs.current.forEach((fill, i) => {
      if (!fill) return;
      fill.style.transition = 'none';
      fill.style.width = '0%';
      if (i === activeIdx) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          fill.style.transition = `width ${INTERVAL_MS}ms linear`;
          fill.style.width = '100%';
        }));
      }
    });
    dcBarFillRefs.current.forEach((fill, i) => {
      if (!fill) return;
      fill.style.transition = 'none';
      fill.style.width = '0%';
      if (i === activeIdx) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          fill.style.transition = `width ${INTERVAL_MS}ms linear`;
          fill.style.width = '100%';
        }));
      }
    });
  }, []);

  // ── Scroll bottom strip to keep active card visible ─────────────────────
  const scrollCard = useCallback((idx) => {
    const cardsEl = bsCardsEl.current;
    if (!cardsEl) return;
    const cards = cardsEl.querySelectorAll('[data-card]');
    const card = cards[idx];
    if (!card) return;
    const cl = cardsEl.scrollLeft, cw = cardsEl.clientWidth;
    const ol = card.offsetLeft, ow = card.offsetWidth;
    if (ol < cl) cardsEl.scrollLeft = ol - 8;
    else if (ol + ow > cl + cw) cardsEl.scrollLeft = ol + ow - cw + 8;
  }, []);

  // ── Main go() transition ─────────────────────────────────────────────────
  const go = useCallback((n) => {
    const next = ((n % SLIDES.length) + SLIDES.length) % SLIDES.length;
    // Animate headline / subtitle out then in
    setHlVisible(false);
    setSubVisible(false);
    setTimeout(() => {
      setCur(next);
      setDisplayHl(SLIDES[next].hl);
      setDisplaySub(SLIDES[next].sub);
      setHlVisible(true);
      setSubVisible(true);
    }, 180);
    // Restart interval
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => goRef.current(next + 1), INTERVAL_MS);
    scrollCard(next);
    // Deferred fill reset (next tick so `next` state has propagated to refs)
    setTimeout(() => resetFills(next), 0);
  }, [resetFills, scrollCard]);

  // Expose `go` via a stable ref so the interval callback always has latest
  const goRef = useRef(go);
  // eslint-disable-next-line react-hooks/immutability
  useEffect(() => { goRef.current = go; }, [go]);
  // Keep curRef in sync with cur state so the interval callback always reads fresh index
  useEffect(() => { curRef.current = cur; }, [cur]);

  // ── Initial timer & fills ─────────────────────────────────────────────────
  useEffect(() => {
    resetFills(0);
    timerRef.current = setInterval(() => goRef.current(curRef.current + 1), INTERVAL_MS);
    return () => clearInterval(timerRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const slide = SLIDES[cur];

  return (
    <section className={styles.herosection} id="hs-root">
      {/* ── Slideshow reel ── */}
      <div className={styles.hsReel}>
        {SLIDES.map((s, i) => (
          <div key={i} className={`${styles.hsRs}${i === cur ? ` ${styles.hsRsOn}` : ''}`}>
            <div className={styles.hsRsBg} style={{ backgroundImage: `url('${s.thumb}')` }} />
          </div>
        ))}
      </div>

      {/* ── Overlays ── */}
      <div className={`${styles.hsOv} ${styles.hsOvL}`} />
      <div className={`${styles.hsOv} ${styles.hsOvB}`} />
      <div className={styles.hsGrain} />

      {/* ── Particles ── */}
      <div className={styles.hsParticles}>
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={styles.hsPp}
            style={{
              left: p.x, top: p.y,
              width: p.s, height: p.s,
              background: p.c,
              '--op': p.op, opacity: p.op,
              '--d': `${p.d}s`, '--dl': `${p.dl}s`,
              borderRadius: '2px',
            }}
          />
        ))}
      </div>

      {/* ── Body ── */}
      <div className={styles.hsBody}>
        {/* LEFT */}
        <div className={styles.hsLeft}>
          <div className={styles.hsEyebrow}>
            <div className={styles.hsEyebrowLine} />
            <span className={styles.hsEyebrowTxt}>Discover Sri Lanka</span>
            <div className={styles.hsEyebrowPip} />
          </div>

          <h1
            className={styles.hsHl}
            style={{
              opacity:    hlVisible ? 1 : 0,
              transform:  hlVisible ? 'translateY(0)' : 'translateY(14px)',
              transition: 'opacity .65s, transform .65s',
            }}
            dangerouslySetInnerHTML={{ __html: displayHl }}
          />

          <p
            className={styles.hsSub}
            style={{
              opacity:    subVisible ? 1 : 0,
              transition: 'opacity .65s .1s',
            }}
          >
            {displaySub}
          </p>

          <div className={styles.hsStats}>
            {[
              { n: '15+', l: 'Tour Packages' },
              { n: '5',   l: 'UNESCO Sites' },
              { n: '200+',l: 'Happy Travellers' },
              { n: '100%',l: 'Private & Bespoke' },
            ].map((s, i) => (
              <div key={i} className={styles.hsStat}>
                <div className={styles.hsStatN}>{s.n}</div>
                <div className={styles.hsStatL}>{s.l}</div>
              </div>
            ))}
          </div>

          <div className={styles.hsCtas}>
            <Link to="/tours" className={styles.hsBtnP}>
              <i className="fas fa-compass" /> Explore All Tours
            </Link>
            <Link to="/trip-planner" className={styles.hsBtnG}>
              <i className="fas fa-phone" /> Plan My Trip
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.hsRight}>
          {/* Destination card */}
          <div className={styles.hsDestCard}>
            <div className={styles.hsDcEye}>Now Exploring</div>
            <div
              className={styles.hsDcName}
              dangerouslySetInnerHTML={{ __html: slide.name }}
            />
            <div
              className={styles.hsDcLoc}
              dangerouslySetInnerHTML={{ __html: slide.loc }}
            />
            {/* Progress bars */}
            <div className={styles.hsDcBars}>
              {SLIDES.map((_, i) => (
                <div
                  key={i}
                  className={`${styles.hsDcBar}${i === cur ? ` ${styles.hsDcBarOn}` : ''}`}
                  onClick={() => go(i)}
                >
                  <div
                    className={styles.hsDcBarFill}
                    ref={el => (dcBarFillRefs.current[i] = el)}
                  />
                </div>
              ))}
            </div>
            {/* Chips */}
            <div className={styles.hsDcChips}>
              {slide.chips.map((chip, i) =>
                typeof chip === 'string' ? (
                  <span key={i} className={styles.hsDcChip}>{chip}</span>
                ) : (
                  <span key={i} className={`${styles.hsDcChip} ${styles.hsDcChipO}`}>{chip.label}</span>
                )
              )}
            </div>
          </div>

          {/* Mosaic thumbnails (first 4) */}
          <div className={styles.hsMosaic}>
            {SLIDES.slice(0, 4).map((s, i) => (
              <div
                key={i}
                className={`${styles.hsMthumb}${i === cur ? ` ${styles.hsMthumbOn}` : ''}`}
                onClick={() => go(i)}
              >
                <img src={s.thumb} alt={s.tab} loading="lazy" />
                <div className={styles.hsMthumbOv} />
                <div className={styles.hsMthumbLbl}>{s.tab}</div>
              </div>
            ))}
          </div>

          {/* Trust row */}
          <div className={styles.hsTrustRow}>
            <div className={styles.hsTrAvs}>
              {AV_INITIALS.map((ini, i) => (
                <div key={i} className={styles.hsTrAv} style={{ background: AV_COLORS[i] }}>{ini}</div>
              ))}
            </div>
            <div className={styles.hsTrTxt}>
              <strong>200+ travellers</strong> loved Sri Lanka with us
              <div className={styles.hsTrStars}>
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
                <span>4.9 / 5.0</span>
              </div>
            </div>
            <div className={styles.hsTrPkgs}>10+<span>Packages</span></div>
          </div>
        </div>
      </div>

      {/* ── Bottom strip ── */}
      <div className={styles.hsBotStrip}>
        {/* Controls */}
        <div className={styles.hsBsCtrl}>
          <div className={styles.hsBsCounter}>
            <span className={styles.hsBsNumCur}>{String(cur + 1).padStart(2, '0')}</span>
            <span className={styles.hsBsNumSep}>/ {String(SLIDES.length).padStart(2, '0')}</span>
          </div>
          <div className={styles.hsBsVdiv} />
          <div className={styles.hsBsNav}>
            <button className={styles.hsBsBtn} onClick={() => go(cur - 1)} aria-label="Previous">
              <i className="fas fa-chevron-up" />
            </button>
            <button className={styles.hsBsBtn} onClick={() => go(cur + 1)} aria-label="Next">
              <i className="fas fa-chevron-down" />
            </button>
          </div>
        </div>

        {/* Slide cards */}
        <div className={styles.hsBsCards} ref={bsCardsEl}>
          {SLIDES.map((s, i) => (
            <div
              key={i}
              data-card
              className={`${styles.hsBsCard}${i === cur ? ` ${styles.hsBsCardOn}` : ''}`}
              onClick={() => go(i)}
            >
              <div className={styles.hsBsThumb}>
                <img src={s.thumb} alt={s.tab} loading="lazy" />
              </div>
              <div className={styles.hsBsInfo}>
                <div className={styles.hsBsIdx}>{String(i + 1).padStart(2, '0')}</div>
                <div className={styles.hsBsName}>{s.tab}</div>
                <div className={styles.hsBsTag}>
                  <div className={styles.hsBsPip} style={{ background: s.pip }} />
                  {s.badge}
                </div>
              </div>
              <div className={styles.hsBsProg}>
                <div
                  className={styles.hsBsProgFill}
                  ref={el => (barFillRefs.current[i] = el)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Map button */}
        <a
          className={styles.hsMapBtn}
          href="#map-section"
          onClick={e => {
            e.preventDefault();
            document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        >
          <div className={styles.hsMapInner}>
            <div className={styles.hsMapMarker}>
              <svg viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C7.58 2 4 5.58 4 10C4 15.25 12 26 12 26C12 26 20 15.25 20 10C20 5.58 16.42 2 12 2Z" fill="#0e9aaa" opacity=".9"/>
                <path d="M12 2C7.58 2 4 5.58 4 10C4 10 4 6 12 4C20 6 20 10 20 10C20 5.58 16.42 2 12 2Z" fill="white" opacity=".15"/>
                <circle cx="12" cy="10" r="3.5" fill="white" opacity=".95"/>
                <circle cx="12" cy="10" r="1.5" fill="#0e9aaa"/>
              </svg>
              <div className={styles.hsMapPulse} />
            </div>
            <div className={styles.hsMapTxt}>
              <span className={styles.hsMapLabel}>Explore on Live Map</span>
              <span className={styles.hsMapSub}>Interactive · All Destinations</span>
            </div>
            <i className={`fas fa-arrow-right ${styles.hsMapArr}`} />
          </div>
        </a>
      </div>
    </section>
  );
}
