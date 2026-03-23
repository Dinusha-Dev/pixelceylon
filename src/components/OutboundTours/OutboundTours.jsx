import { useEffect, useRef } from 'react';
import styles from './OutboundTours.module.css';

/* ── Data ─────────────────────────────────────────────────────────────────── */
const WP_NUMBER = '94777273794';

const TICKER_ITEMS = [
  { flag:'🇨🇳', name:'China',    dest:'Great Wall · Beijing · Shanghai · Guilin'          },
  { flag:'🇹🇭', name:'Thailand', dest:'Bangkok · Chiang Mai · Phuket · Krabi'             },
  { flag:'🇲🇾', name:'Malaysia', dest:'Kuala Lumpur · Borneo · Langkawi · Penang'         },
  { flag:'🇮🇳', name:'India',    dest:'Taj Mahal · Rajasthan · Kerala · Varanasi'         },
];

const DESTINATIONS = [
  {
    id:'china', flag:'🇨🇳', label:'China | Business Tours',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/china.webp',
    barStyle:'linear-gradient(90deg,#de2910,#de2910,#ffde00)',
    country:'China', tagline:'Ancient dynasties, imperial wonders and neon-lit skylines — a civilisation that never ceases to astonish.',
    highlights:[{icon:'fa-landmark',label:'Great Wall'},{icon:'fa-city',label:'Shanghai'},{icon:'fa-mountain',label:'Zhangjiajie'},{icon:'fa-spa',label:'Guilin'}],
    stats:[{v:'8',s:'+',l:'Days'},{v:'100',s:'%',l:'Private'},{v:'48',s:'h',l:'Quote'}],
    showNew:true, showArrow:false,
  },
  {
    id:'thailand', flag:'🇹🇭', label:'Thailand',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/thailand-scaled.webp',
    barStyle:'linear-gradient(90deg,#a51931,#f5f5f5,#2d2a4a)',
    country:'Thailand', tagline:'Golden temples, verdant jungles, turquoise bays — the Land of Smiles rewards every sense.',
    highlights:[{icon:'fa-place-of-worship',label:'Chiang Mai'},{icon:'fa-umbrella-beach',label:'Phuket'},{icon:'fa-city',label:'Bangkok'},{icon:'fa-water',label:'Krabi'}],
    stats:[{v:'7',s:'+',l:'Days'},{v:'100',s:'%',l:'Private'},{v:'48',s:'h',l:'Quote'}],
    showNew:false, showArrow:true,
  },
  {
    id:'malaysia', flag:'🇲🇾', label:'Malaysia',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/malayasia.webp',
    barStyle:'linear-gradient(90deg,#cc0001,#cc0001,#f7c91b)',
    country:'Malaysia', tagline:'A glittering fusion of Malay, Chinese and Indian cultures — rainforest wildlife, colonial heritage and world-class cuisine.',
    highlights:[{icon:'fa-city',label:'Kuala Lumpur'},{icon:'fa-tree',label:'Borneo'},{icon:'fa-umbrella-beach',label:'Langkawi'},{icon:'fa-mountain',label:'Cameron'}],
    stats:[{v:'7',s:'+',l:'Days'},{v:'100',s:'%',l:'Private'},{v:'48',s:'h',l:'Quote'}],
    showNew:false, showArrow:true,
  },
  {
    id:'india', flag:'🇮🇳', label:'India',
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/india.webp',
    barStyle:'linear-gradient(90deg,#ff9933,#ffffff,#138808)',
    country:'India', tagline:'An entire universe in a single country — marble mausoleums, ancient temples, Himalayan peaks and spice-scented bazaars.',
    highlights:[{icon:'fa-monument',label:'Taj Mahal'},{icon:'fa-crown',label:'Rajasthan'},{icon:'fa-leaf',label:'Kerala'},{icon:'fa-mountain',label:'Himalaya'}],
    stats:[{v:'10',s:'+',l:'Days'},{v:'100',s:'%',l:'Private'},{v:'48',s:'h',l:'Quote'}],
    showNew:true, showArrow:false,
  },
];

const WHY_ITEMS = [
  { color:'#0e9aaa', icoBg:'rgba(14,154,170,.1)',  icoColor:'#0e9aaa', icon:'fa-user-shield',   title:'100% Private',   desc:"Your group only — no strangers, no compromises, no shared coaches. Every trip is yours alone." },
  { color:'#d9870c', icoBg:'rgba(217,135,12,.1)',  icoColor:'#d9870c', icon:'fa-concierge-bell',title:'Fully Managed',  desc:"Flights, visa guidance, hotels, transfers, guides — we handle every single detail so you don't have to." },
  { color:'#3a9e50', icoBg:'rgba(58,158,80,.1)',   icoColor:'#3a9e50', icon:'fa-pencil-ruler',   title:'Truly Bespoke',  desc:"Built around you — your pace, your passions, your budget. No off-the-shelf packages, ever." },
  { color:'#7c5cbf', icoBg:'rgba(124,92,191,.1)',  icoColor:'#7c5cbf', icon:'fa-headset',        title:'24/7 Support',   desc:"One dedicated contact from first enquiry to safe return — always available, always responsive." },
];

/* ── Component ────────────────────────────────────────────────────────────── */
export default function OutboundTours() {
  const sectionRef = useRef(null);

  /* Scroll-reveal */
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(`.${styles.reveal}`) || [];
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.animationDelay = e.target.dataset.delay || '0s';
          e.target.classList.add(styles.vis);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin:'0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* WhatsApp click handler */
  const openWhatsApp = (msg) => {
    const url = `https://wa.me/${WP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  /* Doubled ticker items for seamless loop */
  const tickerAll = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div ref={sectionRef}>
      {/* ── Ticker strip ── */}
      <div className={styles.tickerWrap} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {tickerAll.map((item, i) => (
            <span key={i} className={styles.tickerItem}>
              {item.flag} <strong>{item.name}</strong> <span>{item.dest}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Section ── */}
      <section className={styles.sec} id="outbound-tours">
        {/* BG decor */}
        <div className={styles.bgMesh} aria-hidden="true" />
        <div className={styles.blob1}  aria-hidden="true" />
        <div className={styles.blob2}  aria-hidden="true" />
        <div className={styles.blob3}  aria-hidden="true" />

        <div className={styles.inner}>

          {/* ── Header ── */}
          <div className={`${styles.header} ${styles.reveal}`} data-delay=".05s">
            <div className={styles.eyebrow}>
              <div className={styles.eyebrowDot} />
              <span className={styles.eyebrowTxt}>Beyond Sri Lanka · Outbound Tours</span>
            </div>
            <div className={styles.titleWrap}>
              <span className={styles.title}>Explore <em className={styles.titleEm}>Asia</em></span>
              <span className={styles.title}>with Pixel Ceylon</span>
            </div>
            <p className={styles.titleSub}>The same uncompromising private experience you love — now extended across Asia's most captivating destinations. Let us plan your next great adventure.</p>
            <div className={styles.rule}>
              <div className={styles.ruleDia} />
              <div className={styles.ruleLine} />
              <div className={styles.ruleDia} />
            </div>
          </div>

          {/* ── Destination Cards ── */}
          <div className={styles.grid}>
            {DESTINATIONS.map((d, i) => (
              <div
                key={d.id}
                className={`${styles.card} ${styles.reveal}`}
                data-delay={`${0.12 + i * 0.08}s`}
                tabIndex={0}
                role="article"
                aria-label={`${d.country} Tours`}
              >
                {/* BG image */}
                <div className={styles.cardBg} style={{ backgroundImage:`url('${d.img}')` }} />
                {/* Top colour bar */}
                <div className={styles.cardBar} style={{ background: d.barStyle }} />
                {/* Gradient overlay */}
                <div className={styles.cardGrad} />
                {/* Badge */}
                <div className={styles.cardBadge}>
                  <span className={styles.cardFlag}>{d.flag}</span>{d.label}
                </div>
                {/* New badge or arrow */}
                {d.showNew && <div className={styles.cardNew}>Coming 2025</div>}
                {d.showArrow && (
                  <div className={styles.cardArrow}><i className="fas fa-arrow-right" /></div>
                )}
                {/* Body */}
                <div className={styles.cardBody}>
                  <div className={styles.cardCountry}>{d.country}</div>
                  <div className={styles.cardTagline}>{d.tagline}</div>
                  <div className={styles.cardHls}>
                    {d.highlights.map(h => (
                      <span key={h.label} className={styles.hl}>
                        <i className={`fas ${h.icon}`} /> {h.label}
                      </span>
                    ))}
                  </div>
                  <div className={styles.cardStats}>
                    {d.stats.map(s => (
                      <div key={s.l} className={styles.cs}>
                        <span className={styles.csV}>{s.v}<span>{s.s}</span></span>
                        <span className={styles.csL}>{s.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Why Outbound Strip ── */}
          <div className={`${styles.whyStrip} ${styles.reveal}`} data-delay=".44s">
            {WHY_ITEMS.map(w => (
              <div
                key={w.title}
                className={styles.whyItem}
                style={{ '--wi-color': w.color }}
              >
                <div className={styles.wiIco} style={{ background: w.icoBg, color: w.icoColor }}>
                  <i className={`fas ${w.icon}`} />
                </div>
                <div className={styles.wiN}>{w.title}</div>
                <p className={styles.wiD}>{w.desc}</p>
              </div>
            ))}
          </div>

          {/* ── CTA Row ── */}
          <div className={`${styles.reveal}`} data-delay=".52s">
            <div className={styles.ctaRow}>
              <button
                className={styles.btnP}
                onClick={() => openWhatsApp("Hi! I would like to book Asian tour? Can I get more info")}
              >
                <i className="fas fa-globe-asia" /> Plan an Asia Tour — Free Quote
              </button>
              <button
                className={styles.btnS}
                onClick={() => openWhatsApp("Hi! Can I get more info on Asian tours")}
              >
                <i className="fab fa-whatsapp" /> Chat on WhatsApp
              </button>
            </div>

            <div className={styles.trustRow}>
              <div className={styles.ti}><i className="fas fa-shield-alt" /> No payment to get a quote</div>
              <div className={styles.tsep} />
              <div className={styles.ti}><i className="fas fa-clock" /> Full itinerary in 48 hours</div>
              <div className={styles.tsep} />
              <div className={styles.ti}><i className="fas fa-undo" /> Free cancellation</div>
              <div className={styles.tsep} />
              <div className={styles.ti}><i className="fas fa-star" /> 4.9★ rated service</div>
            </div>
          </div>

        </div>{/* /inner */}
      </section>
    </div>
  );
}
