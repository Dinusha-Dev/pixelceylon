import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './AboutWelcome.module.css';

// ── Ticker items ───────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { icon:'fa-star',           text:'4.9 Rated on Google'        },
  { icon:'fa-user-shield',    text:'100% Private Tours'         },
  { icon:'fa-leaf',           text:'Responsible Travel'         },
  { icon:'fa-map-marked-alt', text:'Expert Local Guides'        },
  { icon:'fa-clock',          text:'Free Itinerary in 48h'      },
  { icon:'fa-lock',           text:'No Group Tours — Ever'      },
  { icon:'fa-headset',        text:'24/7 On-Tour Support'       },
  { icon:'fa-flag',           text:'Sri Lankan Owned & Run'      },
  { icon:'fa-undo',           text:'Free 7-Day Cancellation'    },
  { icon:'fa-globe',          text:'32+ Countries Served'       },
];

// ── Why cards data ─────────────────────────────────────────────────────────
const WHY_CARDS = [
  { num:'01', barColor:'#0e9aaa', ico:'fa-user-shield', icoBg:'#e6f7f9', icoCol:'#0e9aaa', title:'100% Private & Bespoke', desc:'No group tours, ever. Every itinerary built from scratch for you alone — your pace, your passions, your Sri Lanka.', feats:['Your own private guide','Your own vehicle & driver'] },
  { num:'02', barColor:'#f5a623', ico:'fa-map-marked-alt', icoBg:'#fef6e7', icoCol:'#f5a623', title:'Expert Sri Lankan Guides', desc:'Born here, raised here — fluent in the hidden roads, secret viewpoints and monsoon shortcuts only locals ever find.', feats:['Licensed & vetted guides','Multi-language fluent'] },
  { num:'03', barColor:'#1eb577', ico:'fa-pencil-ruler', icoBg:'rgba(30,181,119,.1)', icoCol:'#1eb577', title:'Itinerary in 48 Hours', desc:'Full day-by-day plan, hand-picked hotels and clear pricing — beautifully prepared, in your inbox within 48 hours. Free.', feats:['No payment required','Unlimited revisions'] },
  { num:'04', barColor:'#b48cf5', ico:'fa-headset', icoBg:'rgba(155,114,232,.11)', icoCol:'#b48cf5', title:'24/7 On-Tour Support', desc:'Always reachable — from the moment you land to your farewell at the airport. A real person, any hour, any situation.', feats:['Airport meet & greet','WhatsApp direct line'] },
  { num:'05', barColor:'#e87a9c', ico:'fa-leaf', icoBg:'rgba(232,122,156,.1)', icoCol:'#e87a9c', title:'Responsible & Local', desc:'Locally owned stays, community experiences and ethical wildlife — every decision returns benefit directly to Sri Lanka.', feats:['No elephant riding','Family-owned partners only'] },
];

// ── Component ──────────────────────────────────────────────────────────────
export default function AboutWelcome() {
  const sectionRef = useRef(null);

  // ── Scroll-reveal via IntersectionObserver ─────────────────────────────
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(
      `.${styles.reveal},.${styles.revealUp},.${styles.revealRight}`
    ) || [];

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || '0s';
          e.target.style.animationDelay = delay;
          e.target.classList.add(styles.vis);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ── Parallax on main image ─────────────────────────────────────────────
  useEffect(() => {
    const frame = sectionRef.current?.querySelector(`.${styles.frame}`);
    if (!frame || window.innerWidth <= 768) return;
    const img = frame.querySelector('img');
    const onScroll = () => {
      const rect = frame.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = 1 - (rect.top + rect.height / 2) / window.innerHeight;
        const y = Math.max(-15, Math.min(15, progress * 20));
        img.style.transform = `scale(1.07) translateY(${y}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Doubled ticker items for seamless loop
  const tickerAll = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div ref={sectionRef}>
      {/* ── TICKER ── */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {tickerAll.map((item, i) => (
            <span key={i} className={styles.tickerItem}>
              <i className={`fas ${item.icon}`} /> {item.text}
              <span className={styles.tickerSep} />
            </span>
          ))}
        </div>
      </div>

      {/* ── OUR STORY SECTION ── */}
      <section className={styles.sec} id="our-story">
        <div className={styles.bgMesh}   aria-hidden="true" />
        <div className={styles.bgGlow}   aria-hidden="true" />
        <div className={styles.bgAmber}  aria-hidden="true" />
        {/* dot grid — 96 dots */}
        <div className={styles.dotsGrid} aria-hidden="true">
          {[...Array(96)].map((_, i) => <span key={i} />)}
        </div>

        <div className={styles.inner}>

          {/* ════ LEFT ════ */}
          <div className={styles.left}>

            <div className={`${styles.badge} ${styles.revealUp}`} data-delay=".04s">
              <div className={styles.badgeDot} />
              <span className={styles.badgeEn}>Ayubowan</span>
              <div className={styles.badgeSep} />
              <span className={styles.badgeSi}>ආයුබෝවන්</span>
            </div>

            <div className={`${styles.kicker} ${styles.revealUp}`} data-delay=".1s">
              Our Story <div className={styles.kickerPip} />
            </div>

            <div className={`${styles.hWrap} ${styles.revealUp}`} data-delay=".18s">
              <span className={styles.hLine1}>Welcome to</span>
              <span className={styles.hMain}>Pixel Ceylon</span>
              <span className={styles.hTeal}>Tours</span>
              <span className={styles.hDetail}>
                Private, bespoke journeys through<br />the world's most extraordinary island.
              </span>
            </div>

            <div className={`${styles.rule} ${styles.revealUp}`} data-delay=".26s">
              <div className={styles.ruleDia} />
              <div className={styles.ruleLine} />
              <div className={styles.ruleDot} />
            </div>

            <div className={`${styles.textBlock} ${styles.revealUp}`} data-delay=".32s">
              <p className={styles.p}>Pixel Ceylon was born in 2019 from a simple, unwavering belief — that travellers visiting Sri Lanka deserved <strong>something far better than crowded buses, rushed itineraries and generic experiences</strong> designed for the masses.</p>
              <p className={styles.p}>We had grown up on this island. Walked its hidden trails, eaten at tables most tourists never find, and watched dawn break over ancient citadels in complete silence. We knew its <em>real soul</em> — and we wanted to share it.</p>
            </div>

            <div className={`${styles.pullQuote} ${styles.revealUp}`} data-delay=".38s">
              <p><strong>'Pixel' — precision, detail, the building blocks of a beautiful image.</strong> 'Ceylon' — the old, romantic name for an island that has always been extraordinary. Together, that's exactly what we do: <strong>craft every pixel of your journey</strong> until the full picture is something truly unforgettable.</p>
            </div>

            <div className={`${styles.textBlock} ${styles.revealUp}`} data-delay=".43s">
              <p className={styles.p}>Today, our small team of passionate Sri Lankan guides crafts <strong>completely private, deeply personal journeys</strong> for travellers who want to experience the island not as it is sold — but as it truly is.</p>
            </div>

            <div className={`${styles.chips} ${styles.revealUp}`} data-delay=".48s">
              {[
                { icon:'fa-flag',           label:'Sri Lankan Owned'   },
                { icon:'fa-calendar-alt',   label:'Est. 2019, Colombo' },
                { icon:'fa-lock',           label:'100% Private'       },
                { icon:'fa-map-marker-alt', label:'Locally Rooted'     },
                { icon:'fa-leaf',           label:'Responsible Travel' },
                { icon:'fa-star',           label:'4.9★ Rated'         },
              ].map(c => (
                <span key={c.label} className={styles.chip}>
                  <i className={`fas ${c.icon}`} /> {c.label}
                </span>
              ))}
            </div>

            {/* Stats strip */}
            <div className={`${styles.stats} ${styles.revealUp}`} data-delay=".53s">
              {[
                { n:'200', sfx:<span className={styles.acTeal}>+</span>,  lbl:'Travellers',     color:'#0e9aaa' },
                { n:'4.9', sfx:<span className={styles.acAmber}>★</span>, lbl:'Rating',         color:'#f5a623' },
                { n:'32',  sfx:<span className={styles.acTeal}>+</span>,  lbl:'Countries',      color:'#5ec46e' },
                { n:'100', sfx:<span className={styles.acAmber}>%</span>, lbl:'Private',        color:'#12c8d8' },
                { n:'48',  sfx:<span className={styles.acTeal}>h</span>,  lbl:'Free Itinerary', color:'#b48cf5' },
              ].map(({ n, sfx, lbl, color }) => (
                <div key={lbl} className={styles.stat} style={{ '--st-color': color }}>
                  <span className={styles.statNum}>{n}{sfx}</span>
                  <span className={styles.statLbl}>{lbl}</span>
                </div>
              ))}
            </div>

            <div className={`${styles.ctas} ${styles.revealUp}`} data-delay=".58s">
              <Link to="/trip-planner" className={styles.btnP}>
                <i className="fas fa-calendar-check" /> Plan My Trip — Free
              </Link>
              <Link to="/destinations" className={styles.btnS}>
                <i className="fas fa-map-marked-alt" /> Explore Destinations
              </Link>
            </div>

            <div className={`${styles.trustRow} ${styles.revealUp}`} data-delay=".63s">
              {[
                { icon:'fa-shield-alt', label:'No group tours, ever'  },
                { icon:'fa-clock',      label:'Free itinerary in 48h' },
                { icon:'fa-headset',    label:'24/7 on-tour support'  },
                { icon:'fa-undo',       label:'Free cancellation'      },
              ].map((t, i, arr) => (
                <span key={t.label}>
                  <span className={styles.ti}><i className={`fas ${t.icon}`} />{t.label}</span>
                  {i < arr.length - 1 && <span className={styles.tsep} />}
                </span>
              ))}
            </div>
          </div>

          {/* ════ RIGHT — images ════ */}
          <div className={`${styles.right} ${styles.revealRight}`} data-delay=".16s">

            <div className={styles.frame}>
              <img
                src="https://pixelceylontours.com/wp-content/uploads/2026/03/pixel-model_converted-e1773651487174.webp"
                alt="Sigiriya Lion Rock Fortress — Sri Lanka"
                loading="eager"
                onError={e => { e.target.src='https://images.unsplash.com/photo-1594652634010-275456c808d0?w=900&auto=format&fit=crop&q=80'; }}
              />
              <div className={styles.frameGrad} />
              <div className={styles.frameCap}>
                <div>
                  <div className={styles.capName}>Sigiriya Lion Rock</div>
                  <div className={styles.capLoc}><i className="fas fa-map-marker-alt" /> Cultural Triangle · Central Province</div>
                </div>
              </div>
            </div>

            {/* Floating secondary image */}
            <div className={styles.imgB}>
              <img
                src="https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp"
                alt="Nine Arches Bridge, Ella"
                loading="lazy"
                onError={e => { e.target.src='https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=400&auto=format&fit=crop&q=80'; }}
              />
            </div>

            <div className={styles.imgCount}><i className="fas fa-camera" /> Explore 60+ destinations</div>

            {/* Floating review card */}
            <div className={styles.revCard}>
              <div className={styles.revTop}>
                <div className={styles.revAv}>S</div>
                <div>
                  <div className={styles.revName}>Sarah K.</div>
                  <div className={styles.revFrom}>🇬🇧 London, United Kingdom</div>
                </div>
              </div>
              <div className={styles.revStars}>
                {[...Array(5)].map((_,i) => <i key={i} className="fas fa-star" />)}
              </div>
              <div className={styles.revQ}>"The most beautiful thing I've ever seen in forty countries of travel."</div>
              <div className={styles.revTour}><i className="fas fa-route" style={{ fontSize:'.5rem' }} /> Classic Sri Lanka · 10 Days</div>
            </div>

            {/* Floating rating pill */}
            <div className={styles.ratingPill}>
              <div className={styles.pillN}>4.9★</div>
              <div className={styles.pillStars}>
                {[...Array(5)].map((_,i) => <i key={i} className="fas fa-star" />)}
              </div>
              <div className={styles.pillL}>128 Verified Reviews</div>
              <div className={styles.pillBar}><div className={styles.pillFill} /></div>
            </div>

          </div>
        </div>

        {/* ── PLATFORM STRIP ── */}
        <div className={styles.stripOuter}>
          <div className={styles.strip}>
            <span className={styles.stripLbl}>Trusted &amp; Reviewed On</span>
            <div className={styles.stripDiv} />
            <div className={styles.pillSm}><i className="fab fa-google" style={{ color:'#4285F4' }} /> Google<span className={styles.pillScore}>4.9</span></div>
            <div className={styles.pillSm}><i className="fab fa-tripadvisor" style={{ color:'#34e0a1' }} /> TripAdvisor<span className={styles.pillScore}>5.0</span></div>
            <div className={styles.pillSm}><i className="fab fa-airbnb" style={{ color:'#ff5a5f' }} /> Airbnb<span className={styles.pillScore}>4.98</span></div>
            <div className={styles.pillSm}><i className="fab fa-whatsapp" style={{ color:'#25d366' }} /> WhatsApp Verified</div>
            <div className={styles.stripSpacer} />
            <a href="https://wa.me/94777273794" className={styles.stripCta} target="_blank" rel="noreferrer">
              <i className="fab fa-whatsapp" /> Chat with us now <i className="fas fa-arrow-right" style={{ fontSize:'.52rem' }} />
            </a>
          </div>
        </div>

        {/* ── WHY DIVIDER ── */}
        <div className={styles.divRow}>
          <div className={styles.divLine} />
          <div className={styles.divTxt}>
            <div className={styles.divDia} /> Why Choose Pixel Ceylon Tours <div className={styles.divDia} />
          </div>
          <div className={styles.divLine} />
        </div>

        {/* ── WHY CARDS ── */}
        <div className={styles.why}>
          {WHY_CARDS.map(c => (
            <div key={c.num} className={styles.wc} style={{ '--wc-bar': c.barColor }}>
              <div className={styles.wcNum}>{c.num}</div>
              <div className={styles.wcIco} style={{ background: c.icoBg, color: c.icoCol }}>
                <i className={`fas ${c.ico}`} />
              </div>
              <div className={styles.wcTitle}>{c.title}</div>
              <p className={styles.wcDesc}>{c.desc}</p>
              <div className={styles.wcFeats}>
                {c.feats.map(f => (
                  <div key={f} className={styles.wcFeat}><i className="fas fa-check" /> {f}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </section>
    </div>
  );
}
