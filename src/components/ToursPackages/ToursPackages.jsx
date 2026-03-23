import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import styles from './ToursPackages.module.css';

/* ═══════════════════════════════════════════
   Tour card data
═══════════════════════════════════════════ */
const SL_TOURS = [
  {
    id:'sl1', delay:'d1', cats:['cultural','wildlife','highland'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp',
    alt:'Ancient Heritage',
    badge:{ cls:'hero', icon:'fa-star', text:'Most Popular' },
    dur:'10 Days / 9 Nights',
    pillCats:[{ icon:'fa-award', col:'#e8b455', text:'5 UNESCO' },{ icon:'fa-bicycle', col:'#5ec46e', text:'Village Cycling' }],
    region:'Island-Wide · Ancient Cities to South Coast',
    name:'Ancient Heritage', nameSub:'& Hill Country',
    desc:'5 UNESCO sites, Pinnawala elephants, village cycling, scenic train, Kandy puja ceremony and Mirissa beach finale.',
    hls:['Sigiriya Rock','Anuradhapura','Polonnaruwa','Scenic Train','Kandy Temple','Mirissa Beach'],
    rating:'5.0', reviews:'84',
    priv:{ icon:'fa-user-shield', text:'100% Private' },
    price:'$1,850', pricePer:'/ person', priceNote:'All-inclusive · Private guide',
    href:'https://pixelceylontours.com/ancient-heritage-hill-country/',
  },
  {
    id:'sl2', delay:'d2', cats:['cultural','wildlife','highland','beach'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp',
    alt:'First Time Sri Lanka',
    badge:{ cls:'sig', icon:'fa-globe-asia', text:'First Timer' },
    dur:'8 Days / 7 Nights',
    pillCats:[{ icon:'fa-award', col:'#e8b455', text:'UNESCO' },{ icon:'fa-paw', col:'#16a34a', text:'Wildlife' }],
    region:'Island-Wide · All Highlights',
    name:'First Time', nameSub:'in Sri Lanka',
    desc:'The perfect introduction — 3 UNESCO sites, Yala leopard safari, scenic highland train, whale watching and golden beaches.',
    hls:['Galle Fort','Yala Safari','Scenic Train','Whale Watching','Mirissa Beach','Kandy'],
    rating:'4.9', reviews:'72',
    priv:{ icon:'fa-user-shield', text:'100% Private' },
    price:'$1,390', pricePer:'/ person', priceNote:'All-inclusive · Private guide',
    href:'https://pixelceylontours.com/first-time-in-sri-lanka/',
  },
  {
    id:'sl3', delay:'d3', cats:['cultural','wildlife','beach'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/02/50e9e8f5-f1ca-4a08-9b7f-18b15c011582.webp',
    alt:'Heritage Wildlife Beaches',
    badge:{ cls:'wild', icon:'fa-paw', text:'Heritage + Wild' },
    dur:'10 Days / 9 Nights',
    pillCats:[{ icon:'fa-award', col:'#e8b455', text:'UNESCO' },{ icon:'fa-paw', col:'#16a34a', text:'Wildlife' }],
    region:'Cultural Triangle · Hill Country · South Coast',
    name:'Heritage, Wildlife', nameSub:'& Sunset Beaches',
    desc:'Ancient citadels, Yala leopards, emerald tea estates, scenic train and Mirissa — the complete Sri Lanka in one seamless tour.',
    hls:['Sigiriya','Yala Leopards','Nine Arches','Scenic Train','Whale Watching','Galle Fort'],
    rating:'5.0', reviews:'61',
    priv:{ icon:'fa-user-shield', text:'100% Private' },
    price:'$1,690', pricePer:'/ person', priceNote:'All-inclusive · Private guide',
    href:'https://pixelceylontours.com/heritage-wildlife-sunset-beaches/',
  },
  {
    id:'sl4', delay:'d4', cats:['highland','beach','wildlife'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/rafting.webp',
    alt:'Adventure Explorer',
    badge:{ cls:'pop', icon:'fa-bolt', text:'Adventure' },
    dur:'8 Days / 7 Nights',
    pillCats:[{ icon:'fa-water', col:'#0dd4e8', text:'Rafting' },{ icon:'fa-mountain', col:'#5ec46e', text:'Highlands' }],
    region:'Kitulgala · Ella · Sigiriya · Mirissa',
    name:'Sri Lanka', nameSub:'Adventure Explorer',
    desc:'White water rafting, tea estate cycling, Sigiriya Rock climb, scenic train, whale watching and a dramatic south coast finale.',
    hls:['Grade 3 Rafting','Sigiriya Rock','Scenic Train','Nine Arches','Whale Watching','Mirissa'],
    rating:'4.9', reviews:'55',
    priv:{ icon:'fa-user-shield', text:'100% Private' },
    price:'$1,390', pricePer:'/ person', priceNote:'All-inclusive · Private guide',
    href:'https://pixelceylontours.com/sri-lanka-adventure-explorer/',
  },
  {
    id:'sl5', delay:'d5', cats:['beach','highland'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/serf13.webp',
    alt:'Coastal Surf Tour',
    badge:{ cls:'sig', icon:'fa-water', text:'Coastal & Surf' },
    dur:'10 Days / 9 Nights',
    pillCats:[{ icon:'fa-water', col:'#0dd4e8', text:'Surfing' },{ icon:'fa-umbrella-beach', col:'#5ec46e', text:'6 Beaches' }],
    region:'Mirissa · Galle · Hikkaduwa · Arugam Bay · Pasikudah',
    name:'Sri Lanka', nameSub:'Coastal & Surf Tour',
    desc:'6 stunning beaches, world-class surfing at Arugam Bay, Galle Fort UNESCO, whale watching and Colombo nightlife.',
    hls:['Arugam Bay Surf','Galle Fort UNESCO','Hikkaduwa Reef','Whale Watching','Pasikudah Lagoon','Colombo'],
    rating:'4.9', reviews:'38',
    priv:{ icon:'fa-user-shield', text:'100% Private' },
    price:'$1,490', pricePer:'/ person', priceNote:'All-inclusive · Private guide',
    href:'https://pixelceylontours.com/sri-lanka-coastal-surf-map/',
  },
  {
    id:'sl6', delay:'d6', cats:['wildlife','beach'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp',
    alt:'Wildlife Safari',
    badge:{ cls:'wild', icon:'fa-paw', text:'Wildlife' },
    dur:'6 Days / 5 Nights',
    pillCats:[{ icon:'fa-paw', col:'#16a34a', text:'Leopards' },{ icon:'fa-fish', col:'#0dd4e8', text:'Whales' }],
    region:'Wilpattu · Udawalawe · Mirissa',
    name:'Wildlife', nameSub:'Safari Adventure',
    desc:"Sri Lanka's ultimate wildlife trio — spot leopards at Wilpattu, elephant herds at Udawalawe, and blue whales off Mirissa.",
    hls:['Wilpattu Leopards','Blue Whales','Udawalawe','Mirissa Beach','Jeep Safaris','Pinnawala'],
    rating:'4.9', reviews:'52',
    priv:{ icon:'fa-user-shield', text:'100% Private' },
    price:'$1,190', pricePer:'/ person', priceNote:'All-inclusive · Private guide',
    href:'https://pixelceylontours.com/wildlife-safari-adventure/',
  },
];

const BIZ_TOURS = [
  {
    id:'biz1', delay:'d1', cats:['business'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/phase-04.webp',
    alt:'Canton Fair Yiwu',
    badge:{ cls:'biz', icon:'fa-briefcase', text:'Business Tour' },
    dur:'12 Days / 11 Nights',
    pillCats:[{ icon:'fa-building', col:'#e8b455', text:'Canton Fair' },{ icon:'fa-store', col:'#0dd4e8', text:'Yiwu Markets' }],
    region:'Guangzhou · Yiwu · China',
    name:'Canton Fair', nameSub:'& Yiwu Business Tour',
    desc:'4 days at Canton Fair Phase 1 + 5 days sourcing all 5 Yiwu districts. 75,000+ suppliers. Specially arranged for Sri Lankan importers.',
    hls:['Canton Fair Phase 1','Yiwu All 5 Districts','75,000+ Shops','High-Speed Rail','FOB / CIF Options','🇱🇰 SL Special'],
    rating:'4.9', reviews:'48',
    priv:{ icon:'fa-users', text:'Group Tour' },
    priceLabel:'Pricing', price:'Custom', pricePer:'/ group', priceNote:'Quote based on group size',
    href:'https://pixelceylontours.com/canton-fair-yiwu-business-tour/',
  },
  {
    id:'biz2', delay:'d2', cats:['business'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Trade-city-08.webp',
    alt:'Yiwu Shanghai',
    badge:{ cls:'pop', icon:'fa-train', text:'Business + Leisure' },
    dur:'12 Days / 11 Nights',
    pillCats:[{ icon:'fa-store', col:'#e8b455', text:'75K+ Shops' },{ icon:'fa-city', col:'#0dd4e8', text:'2 Cities' }],
    region:'Yiwu · Shanghai · China',
    name:'Yiwu &', nameSub:'Shanghai Business Tour',
    desc:'3 days across all 5 Yiwu districts + 6 days of Shanghai — The Bund, Zhujiajiao, Shanghai Tower and optional Disneyland.',
    hls:['All 5 Yiwu Districts','75,000+ Shops','Bullet Train','The Bund Night','Shanghai Tower','50% Leisure'],
    rating:'4.9', reviews:'42',
    priv:{ icon:'fa-users', text:'Group Tour' },
    priceLabel:'Pricing', price:'Custom', pricePer:'/ group', priceNote:'Year-round availability',
    href:'https://pixelceylontours.com/yiwu-shanghai-business-tour/',
  },
  {
    id:'biz3', delay:'d3', cats:['business'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/cantoon-fair.webp',
    alt:'Canton Fair Phase 1',
    badge:{ cls:'sig', icon:'fa-flag', text:'🇱🇰 SL Special' },
    dur:'8 Days / 7 Nights',
    pillCats:[{ icon:'fa-building', col:'#e8b455', text:'4 Fair Days' },{ icon:'fa-fish', col:'#0dd4e8', text:'Aquarium Night' }],
    region:'Guangzhou · China',
    name:'Canton Fair', nameSub:'Phase 1 Business Tour',
    desc:'4 full days at Canton Fair Phase 1 + wholesale shopping day + Ocean Aquarium night. Specially arranged for Sri Lankan guests.',
    hls:['4 Fair Days','Electronics & Hardware','Shopping Day','Ocean Aquarium Night','Sinhala Leader Option','Badge Registration'],
    rating:'4.9', reviews:'35',
    priv:{ icon:'fa-users', text:'Group Tour' },
    priceLabel:'Pricing', price:'Custom', pricePer:'/ group', priceNote:'April & October · Canton Fair',
    href:'https://pixelceylontours.com/canton-fair-phase-1-business-tour/',
  },
];

const ASIA_TOURS = [
  {
    id:'asia1', delay:'d1', cats:['family','beach'],
    img:'https://pixelceylontours.com/wp-content/uploads/2026/03/city-night.webp',
    alt:'Malaysia Family Tour',
    badge:{ cls:'gold', icon:'fa-child', text:'Kids Friendly' },
    dur:'5 Days / 4 Nights',
    pillCats:[{ icon:'fa-hat-wizard', col:'#e8b455', text:'3+ Theme Parks' },{ icon:'fa-mountain', col:'#5ec46e', text:'Genting 1,800m' }],
    region:'Kuala Lumpur · Genting Highlands · Malaysia',
    name:'Kuala Lumpur', nameSub:'& Genting Family Tour',
    desc:'Petronas Towers, Aquaria KLCC, Batu Caves, Genting Highlands SkyWay cable car and Sunway Lagoon — 6 attractions in 5 days.',
    hls:['Petronas Towers','Aquaria KLCC','Batu Caves','Genting SkyWay','Sunway Lagoon','Jalan Alor Food'],
    rating:'4.9', reviews:'38',
    priv:{ icon:'fa-user-friends', text:'Family Package' },
    priceLabel:'Pricing', price:'Custom', pricePer:'/ family', priceNote:'2 Adults + Children · Year-round',
    href:'https://pixelceylontours.com/kuala-lumpur-genting-family-tour/',
  },
];

/* ── Reusable Card ── */
function TourCard({ t, show }) {
  const isCustomPrice = !!t.priceLabel;
  return (
    <div
      className={`${styles.card} ${styles[t.delay]} ${show ? styles.in : ''}`}
      data-cat={t.cats.join(' ')}
    >
      <div className={styles.cardImg}>
        <img src={t.img} alt={t.alt} loading="lazy" />
        <div className={styles.imgOv2} />
        <div className={styles.imgOv} />
        <span className={`${styles.badge} ${styles[t.badge.cls]}`}>
          <i className={`fas ${t.badge.icon}`} /> {t.badge.text}
        </span>
        <span className={styles.dur}>
          <i className="fas fa-moon" /> {t.dur}
        </span>
        <div className={styles.cats}>
          {t.pillCats.map((c,ci) => (
            <span key={ci} className={styles.cat}>
              <i className={`fas ${c.icon}`} style={{ color:c.col }} /> {c.text}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.region}><i className="fas fa-map-marker-alt" /> {t.region}</div>
        <h3 className={styles.cardName}>{t.name}<br /><strong>{t.nameSub}</strong></h3>
        <p className={styles.cardDesc}>{t.desc}</p>
        <div className={styles.highlights}>
          {t.hls.map((h,hi) => (
            <span key={hi} className={styles.hl}><i className="fas fa-check" /> {h}</span>
          ))}
        </div>
        <div className={styles.meta}>
          <div className={styles.stars}>
            {[...Array(5)].map((_,si) => <i key={si} className="fas fa-star" />)}
          </div>
          <span className={styles.rv}>{t.rating}</span>
          <span className={styles.rc}>({t.reviews} reviews)</span>
          <div className={styles.dot} />
          <span className={styles.priv}><i className={`fas ${t.priv.icon}`} /> {t.priv.text}</span>
        </div>
      </div>

      <div className={styles.foot}>
        <div>
          <div className={styles.priceFrom}>{isCustomPrice ? t.priceLabel : 'From'}</div>
          <div className={`${styles.price} ${isCustomPrice ? styles.custom : ''}`}>
            {t.price} {t.pricePer && <span>{t.pricePer}</span>}
          </div>
          <div className={styles.priceNote}>{t.priceNote}</div>
        </div>
        <a href={t.href} className={styles.bookBtn} target="_blank" rel="noopener noreferrer">
          <i className="fas fa-arrow-right" /> View Tour
        </a>
      </div>
    </div>
  );
}

/* ── Coming-soon placeholder card ── */
function ComingSoonCard() {
  return (
    <div className={styles.card} style={{ borderStyle:'dashed', opacity:.55, pointerEvents:'none' }}>
      <div className={styles.cardImg} style={{ background:'linear-gradient(135deg,#0d1e30,#0f2540)', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:'.75rem' }}>
        <i className="fas fa-plus-circle" style={{ fontSize:'2.2rem', color:'rgba(255,255,255,.16)' }} />
        <span style={{ fontFamily:'monospace', fontSize:'.52rem', letterSpacing:'.16em', textTransform:'uppercase', color:'rgba(255,255,255,.2)' }}>Coming Soon</span>
      </div>
      <div className={styles.body}>
        <div className={styles.region}><i className="fas fa-globe-asia" /> Asia · New Destinations</div>
        <h3 className={styles.cardName} style={{ color:'#9ca3af' }}>More Asian Tours<br /><strong>In the Pipeline</strong></h3>
        <p className={styles.cardDesc}>Thailand, Bali, Singapore and beyond. Contact us for a fully bespoke Asian family or leisure itinerary.</p>
        <div className={styles.highlights}>
          {['Thailand','Bali','Singapore','Maldives'].map(h => (
            <span key={h} className={styles.hl}><i className="fas fa-check" /> {h}</span>
          ))}
        </div>
      </div>
      <div className={styles.foot} style={{ background:'#f7f8fb' }}>
        <div>
          <div className={styles.priceFrom}>Enquire</div>
          <div className={`${styles.price} ${styles.custom}`} style={{ color:'#6b7280' }}>Bespoke</div>
          <div className={styles.priceNote}>Custom Asian journeys</div>
        </div>
        <a href="https://wa.me/94777273794" className={styles.bookBtn} style={{ pointerEvents:'all', opacity:1 }} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-whatsapp" /> Chat
        </a>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main component
═══════════════════════════════════════════ */
const ALL_FILTERS = ['all','cultural','wildlife','beach','highland','business','family'];

export default function ToursPackages() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCards, setVisibleCards] = useState(new Set());
  const sectionRef = useRef(null);

  /* IntersectionObserver for scroll-reveal */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Reveal general elements
    const revealEls = section.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add(styles.in);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));

    // Reveal cards
    const io2 = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setVisibleCards(prev => new Set([...prev, e.target.dataset.id]));
          io2.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });
    section.querySelectorAll('[data-cardid]').forEach(el => io2.observe(el));

    return () => { io.disconnect(); io2.disconnect(); };
  }, []);

  const isVisible = useCallback((id) => visibleCards.has(id), [visibleCards]);

  /* Filter logic */
  function getVisible(tours) {
    if (activeFilter === 'all') return tours;
    return tours.filter(t => t.cats.includes(activeFilter));
  }

  const visibleSL   = getVisible(SL_TOURS);
  const visibleBiz  = getVisible(BIZ_TOURS);
  const visibleAsia = getVisible(ASIA_TOURS);
  const total = visibleSL.length + visibleBiz.length + visibleAsia.length;

  return (
    <section className={styles.sec} id="packages" ref={sectionRef}>
      <div className={styles.dots} aria-hidden="true" />
      <div className={styles.wrap}>

        {/* ── Section header ── */}
        <div className={`${styles.head} ${styles.reveal}`} data-reveal="">
          <div className={styles.headLhs}>
            <div className={styles.kicker}>Curated Packages</div>
            <h2 className={styles.title}>
              <span className={styles.titleSub}>Our Signature</span>
              <span className={styles.titleAccent}>Journeys</span>
            </h2>
            <p className={styles.sub}>
              Sri Lanka sightseeing tours, China business sourcing tours and Malaysia family holidays — all private, all-inclusive and fully customisable.
            </p>
          </div>
          <Link to="/trip-planner" className={`${styles.viewAll} ${styles.reveal} ${styles.d1}`} data-reveal="">
            <i className="fas fa-paper-plane" /> Build a Custom Tour
          </Link>
        </div>

        {/* ── Filter tabs ── */}
        <div className={`${styles.filters} ${styles.reveal} ${styles.d2}`} data-reveal="">
          {[
            { f:'all',      icon:'fa-globe',           label:'All Tours'  },
            { f:'cultural', icon:'fa-award',            label:'Cultural'   },
            { f:'wildlife', icon:'fa-paw',              label:'Wildlife'   },
            { f:'beach',    icon:'fa-umbrella-beach',   label:'Beach'      },
            { f:'highland', icon:'fa-mountain',         label:'Highlands'  },
            { f:'business', icon:'fa-briefcase',        label:'Business'   },
            { f:'family',   icon:'fa-child',            label:'Family'     },
          ].map(({ f, icon, label }) => (
            <button
              key={f}
              className={`${styles.tf} ${activeFilter === f ? styles.on : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              <i className={`fas ${icon}`} /> {label}
            </button>
          ))}
        </div>

        {/* ── Sri Lanka grid ── */}
        {visibleSL.length > 0 && (
          <>
            <div className={`${styles.catDivider} ${styles.in}`}>
              <div className={styles.divLine} />
              <div className={`${styles.divLabel} ${styles.sl}`}><i className="fas fa-map-marker-alt" />&ensp;Sri Lanka Tours</div>
              <div className={styles.divLine} />
            </div>
            <div className={styles.grid}>
              {visibleSL.map(t => (
                <div key={t.id} data-cardid={t.id}>
                  <TourCard t={t} show={isVisible(t.id)} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Business grid ── */}
        {visibleBiz.length > 0 && (
          <>
            <div className={`${styles.catDivider} ${styles.in}`}>
              <div className={styles.divLine} />
              <div className={`${styles.divLabel} ${styles.biz}`}><i className="fas fa-briefcase" />&ensp;Business Sourcing Tours — China</div>
              <div className={styles.divLine} />
            </div>
            <div className={styles.grid}>
              {visibleBiz.map(t => (
                <div key={t.id} data-cardid={t.id}>
                  <TourCard t={t} show={isVisible(t.id)} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Asian tours grid ── */}
        {visibleAsia.length > 0 && (
          <>
            <div className={`${styles.catDivider} ${styles.in}`}>
              <div className={styles.divLine} />
              <div className={`${styles.divLabel} ${styles.asia}`}><i className="fas fa-globe-asia" />&ensp;Asian Family &amp; Leisure Tours</div>
              <div className={styles.divLine} />
            </div>
            <div className={styles.grid}>
              {visibleAsia.map(t => (
                <div key={t.id} data-cardid={t.id}>
                  <TourCard t={t} show={isVisible(t.id)} />
                </div>
              ))}
              {/* Coming-soon placeholder only when showing all or family */}
              {(activeFilter === 'all' || activeFilter === 'family') && <ComingSoonCard />}
            </div>
          </>
        )}

        {/* Empty state */}
        {total === 0 && (
          <div className={styles.empty} style={{ display:'flex' }}>
            <div className={styles.emptyIco}><i className="fas fa-compass" /></div>
            <p>No tours match this filter. Try another category or <a href="https://wa.me/94777273794">build a custom trip on WhatsApp</a>.</p>
          </div>
        )}

        {/* ── Trust strip ── */}
        <div className={`${styles.trust} ${styles.reveal}`} data-reveal="" style={{ marginTop:'3rem' }}>
          <div className={styles.ttItem}><div className={`${styles.ttIco} ${styles.tl}`}><i className="fas fa-user-tie" /></div><div><div className={styles.ttTtl}>Expert Local Guides</div><div className={styles.ttSub}>English-speaking, licensed &amp; vetted</div></div></div>
          <div className={styles.ttItem}><div className={`${styles.ttIco} ${styles.og}`}><i className="fas fa-edit" /></div><div><div className={styles.ttTtl}>Fully Customisable</div><div className={styles.ttSub}>Every detail adjusted to you</div></div></div>
          <div className={styles.ttItem}><div className={`${styles.ttIco} ${styles.gr}`}><i className="fas fa-shield-alt" /></div><div><div className={styles.ttTtl}>Free Cancellation</div><div className={styles.ttSub}>Cancel up to 7 days — no charge</div></div></div>
          <div className={styles.ttItem}><div className={`${styles.ttIco} ${styles.gd}`}><i className="fas fa-headset" /></div><div><div className={styles.ttTtl}>24/7 On-Tour Support</div><div className={styles.ttSub}>Always reachable on the road</div></div></div>
        </div>

        {/* ── CTA Banner ── */}
        <div className={`${styles.cta} ${styles.reveal}`} data-reveal="">
          <div className={styles.ctaLhs}>
            <div className={styles.ctaEye}>Not sure which tour?</div>
            <h3 className={styles.ctaH}>Build Your <strong>Own Itinerary</strong></h3>
            <p className={styles.ctaP}>
              Tell us your travel dates, interests and budget — our local team will craft a fully bespoke Sri Lanka or Asia journey just for you, at no extra cost.
            </p>
          </div>
          <div className={styles.ctaBtns}>
            <a href="/trip-planner" className={styles.ctaBtnPri} target="_blank" rel="noopener noreferrer">
              <i className="fas fa-calendar-check" /> Start Planning — Free
            </a>
            <a href="https://wa.me/94777273794" className={styles.ctaBtnSec} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp" /> Chat on WhatsApp
            </a>
          </div>
        </div>

      </div>{/* /wrap */}
    </section>
  );
}
