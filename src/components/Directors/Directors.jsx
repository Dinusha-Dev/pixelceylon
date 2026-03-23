import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Directors.module.css';

/* ── Data ─────────────────────────────────────────────────────────────────── */
const TICKER_ITEMS = [
  { icon:'fa-map-marked-alt', text:'Authentic Experiences' },
  { icon:'fa-heart',          text:'Genuine Hospitality'   },
  { icon:'fa-leaf',           text:'Responsible Tourism'   },
  { icon:'fa-shield-alt',     text:'Your Safety First'     },
  { icon:'fa-star',           text:'No Compromises'        },
  { icon:'fa-language',       text:'6 Languages Spoken'    },
  { icon:'fa-users',          text:'800+ Happy Guests'     },
  { icon:'fa-award',          text:'Certified Guides'       },
  { icon:'fa-route',          text:'Private Tours Only'    },
  { icon:'fa-clock',          text:'Est. 2019'             },
];

const DIRECTORS = [
  {
    accent:'#12c8d8', accentD:'#0e7d8c', glow:'rgba(18,200,216,.35)',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/photo_converted.webp',
    fallback:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700',
    alt:'Sisira Perera', wm:'01', badge:'Founder',
    name:'Sisira Perera',
    role:<>Founder &amp; Managing Director<br />Pixel Holding (Pvt) Ltd<br />Founder · Pixel Hair Studio<br />Founder · Pixel Ceylon Tours<br />MBA, Cardiff Metropolitan, UK | NDSM, SLIM</>,
    tags:[{icon:'fa-map-marked-alt',label:'Founder'},{icon:'fa-language',label:'Pixel Ceylon'}],
    num:'01',
  },
  {
    accent:'#f5a623', accentD:'#c97f0a', glow:'rgba(245,166,35,.35)',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Photo-1_converted.webp',
    fallback:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700',
    alt:'Deshapriya Wanninayake', wm:'02', badge:'Director',
    name:'Deshapriya Wanninayake',
    role:<>Founder / Managing Director<br />Duminda Auto Parts (Pvt) Ltd<br />Bachelor of Science in Engineering<br />Mechanical Engineer</>,
    tags:[{icon:'fa-cogs',label:'Director'},{icon:'fa-language',label:'Pixel Ceylon'}],
    num:'02',
  },
  {
    accent:'#0e9aaa', accentD:'#0a6070', glow:'rgba(14,125,140,.35)',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Photo-2_converted.webp',
    fallback:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=700',
    alt:'Asanka Herath', wm:'03', badge:'Director',
    name:'Asanka Herath',
    role:<>Founder / Managing Director<br />A D Gaming Solution (Pvt) Ltd<br />Bachelor of Science in Engineering<br />Ruhunu University, Sri Lanka</>,
    tags:[{icon:'fa-leaf',label:'Director'},{icon:'fa-handshake',label:'Pixel Ceylon'}],
    num:'03',
  },
];

const MINI_LIST = [
  { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/photo_converted.webp',   fallback:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120',   name:'Sisira Perera',           role:'Founder & Managing Director', n:'01', mc:'#12c8d8' },
  { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Photo-1_converted.webp', fallback:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120', name:'Deshapriya Wanninayake',   role:'Managing Director',           n:'02', mc:'#f5a623' },
  { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Photo-2_converted.webp', fallback:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120',  name:'Asanka Herath',            role:'Managing Director',           n:'03', mc:'#0e9aaa' },
];

const STATS = [
  { n:'6+',   l:'Years Experience',  col:'#12c8d8', textCol:'#12c8d8' },
  { n:'500+', l:'Guests Guided',     col:'#f5a623', textCol:'#f5a623' },
  { n:'98%',  l:'Satisfaction Rate', col:'#0ec4d4', textCol:'#0ec4d4' },
  { n:'32+',  l:'Destinations',      col:'#fac96d', textCol:'#faf7f2' },
];

const CHIPS = [
  { icon:'fa-heart',         label:'Genuine Hospitality'  },
  { icon:'fa-map-marked-alt',label:'Local Knowledge'      },
  { icon:'fa-leaf',          label:'Responsible Tourism'  },
  { icon:'fa-shield-alt',    label:'Safety First'         },
];

/* ── Component ────────────────────────────────────────────────────────────── */
export default function Directors() {
  const sectionRef = useRef(null);

  /* Scroll-reveal */
  useEffect(() => {
    const classes = [styles.reveal, styles.revealL, styles.revealR, styles.revealSc];
    const selector = classes.map(c => `.${c}`).join(',');
    const els = sectionRef.current?.querySelectorAll(selector) || [];
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.animationDelay = e.target.dataset.delay || '0s';
          e.target.classList.add(styles.vis);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.07 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const tickerAll = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section ref={sectionRef} className={styles.sec} id="directors">
      {/* BG */}
      <div className={styles.space}      aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orb1}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orb2}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orb3}`} aria-hidden="true" />
      <div className={styles.gridBg}    aria-hidden="true" />
      {/* Pixel dots — 70 spans */}
      <div className={styles.pixelDots} aria-hidden="true">
        {[...Array(70)].map((_,i)=><span key={i}/>)}
      </div>

      {/* ── HERO ── */}
      <div className={styles.hero}>
        <div className={styles.heroL}>
          <div className={styles.eyebrow}>
            <div className={styles.eyebrowBar} />
            The People Behind Pixel Ceylon
            <div className={styles.eyebrowPix} />
          </div>
          <h2 className={styles.h2}>
            Three<br/>
            <em className={styles.wTeal}>Visionaries,</em><br/>
            One <em className={styles.wAmber}>Island</em><br/>
            Story.
          </h2>
          <p className={styles.heroDesc}>
            Meet the directors who built Pixel Ceylon Tours from the ground up — driven by a genuine love for Sri Lanka and a commitment to experiences that go far beyond the ordinary.
          </p>
        </div>

        <div className={styles.heroR}>
          {MINI_LIST.map(m => (
            <div key={m.n} className={styles.mini} style={{ '--mc': m.mc }}>
              <div className={styles.miniAv}>
                <img src={m.img} alt={m.name} onError={e => { e.target.src = m.fallback; }} />
              </div>
              <div>
                <div className={styles.miniName}>{m.name}</div>
                <div className={styles.miniRole}>{m.role}</div>
              </div>
              <div className={styles.miniN}>{m.n}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}><div className={styles.dividerLine}/></div>

      {/* ── CARDS ── */}
      <div className={styles.cardsWrap}>
        <div className={`${styles.cardsHeader} ${styles.reveal}`} data-delay=".05s">
          <span className={styles.cardsHeaderTxt}>Our Directors</span>
          <div className={styles.cardsHeaderLine}/>
          <span className={styles.cardsHeaderCount}>03 Members</span>
        </div>

        <div className={styles.cards}>
          {DIRECTORS.map((d, i) => (
            <div
              key={d.num}
              className={`${styles.card} ${styles.revealSc}`}
              style={{
                '--ca': d.accent,
                '--cb': d.accentD,
                '--cg': d.glow,
              }}
              data-delay={`${0.08 + i * 0.12}s`}
            >
              <div className={styles.topbar} />
              <div className={styles.photo}>
                <img
                  src={d.img} alt={d.alt} loading="lazy"
                  onError={e => { e.target.src = d.fallback; }}
                />
                <div className={styles.photoOv} />
                <div className={styles.photoGlow} />
                <div className={styles.scanLine} />
                <div className={styles.wm}>{d.wm}</div>
                <div className={styles.badge}>
                  <div className={styles.badgePip} /> {d.badge}
                </div>
                <div className={styles.cap}>
                  <div className={styles.capRule}>
                    <div className={styles.capLine} />
                    <div className={styles.capDot} />
                  </div>
                  <div className={styles.capName}>{d.name}</div>
                  <div className={styles.capRole}>{d.role}</div>
                </div>
              </div>
              <div className={styles.cardFoot}>
                <div className={styles.tags}>
                  {d.tags.map(t => (
                    <div key={t.label} className={styles.tag}>
                      <i className={`fas ${t.icon}`} /> {t.label}
                    </div>
                  ))}
                </div>
                <div className={styles.footNum}>{d.num}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TICKER ── */}
      <div className={styles.tickerWrap} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {tickerAll.map((item, i) => (
            <span
              key={i}
              className={`${styles.tickerItem} ${i % 2 === 1 ? styles.tickerItemAlt : ''}`}
            >
              <i className={`fas ${item.icon}`} /> {item.text}
              <span className={styles.tickerSep}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── BOTTOM ── */}
      <div className={styles.bottom}>
        {/* Stats col */}
        <div className={`${styles.statsCol} ${styles.reveal}`} data-delay=".08s">
          <div className={styles.statsEyebrow}>Team at a Glance</div>
          <div className={styles.statsGrid}>
            {STATS.map((s,i) => (
              <div
                key={s.l}
                className={styles.stat}
                style={{
                  '--sc': s.col,
                  '--sb': i===0?'1px solid rgba(18,200,216,.1)':undefined,
                  '--sr': (i===0||i===2)?'1px solid rgba(18,200,216,.1)':undefined,
                }}
              >
                <div className={styles.statN} style={{ color:s.textCol }}>{s.n}</div>
                <div className={styles.statL}>{s.l}</div>
              </div>
            ))}
          </div>

          <div className={styles.avatars}>
            {[
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80&facepad=4',
              'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&auto=format&fit=crop&q=80&facepad=4',
              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80&facepad=4',
            ].map((src,i) => (
              <div key={i} className={styles.av}><img src={src} alt={`Team member ${i+1}`} /></div>
            ))}
            <div className={styles.avMore}>+4</div>
            <div className={styles.avText}>Our <strong>full team</strong> of local experts</div>
          </div>
        </div>

        {/* CTA col */}
        <div className={`${styles.ctaCol} ${styles.revealR}`} data-delay=".15s">
          <div className={styles.ctaKicker}><i className="fas fa-paper-plane" /> Start Your Journey</div>
          <div className={styles.ctaH}>
            Your <span className={styles.wTeal}>Dream</span> Trip<br/>
            Starts With a<br/>
            <span className={styles.wAmber}>Conversation.</span>
          </div>
          <div className={styles.ctaQuote}>
            <p>"We didn't build Pixel Ceylon to be the biggest — we built it to be the most honest. Every journey carries a piece of us inside it."</p>
            <div className={styles.ctaQuoteAttr}><span>Sisira, Deshapriya &amp; Asanka</span> · Co-Directors, Pixel Ceylon Tours</div>
          </div>
          <p className={styles.ctaP}>
            Reach out directly — travel planning should be a <strong>personal conversation</strong>, not a booking form. Tell us your dream and we'll start building it today.
          </p>
          <div className={styles.chips}>
            {CHIPS.map((c,i) => (
              <div key={c.label} className={styles.chip}>
                <i className={`fas ${c.icon}`} style={{ color: i%2===0?'#12c8d8':'#f5a623' }} /> {c.label}
              </div>
            ))}
          </div>
          <div className={styles.btns}>
            <Link to="/contact" className={styles.btnPri}>
              <i className="fas fa-paper-plane" /> Get in Touch
            </Link>
            <Link to="/tours" className={styles.btnSec}>
              <i className="fas fa-suitcase" /> Browse Tours <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
