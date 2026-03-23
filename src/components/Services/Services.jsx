import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Services.module.css';

// ── Data ───────────────────────────────────────────────────────────────────
const BOTTOM_STATS = [
  { icon:'fa-route',          n:'9+',  l:'Services Offered'  },
  { icon:'fa-map-marked-alt', n:'60+', l:'Destinations'       },
  { icon:'fa-ticket-alt',     n:'15+', l:'Tickets We Book'    },
  { icon:'fa-headset',        n:'24/7',l:'Support'            },
];

const GRID_CARDS = [
  {
    bar:'#f5a623', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/air-ticket-service.webp',
    fallback:'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=600&auto=format&fit=crop&q=75',
    alt:'Air Ticketing Services', cat:'fa-plane', catLabel:'Air Ticketing',
    price:'Best Fares', priceStyle:{ background:'#f5a623', color:'#071527' },
    title:<>Flight Ticket<br />Booking</>, desc:'We search and secure the best available airfares for your journey to Sri Lanka — international and domestic — so you don\'t have to.',
    feats:['International & domestic flights','Multi-airline fare comparison','Seat selection & special meals'],
    linkColor:'#f5a623', linkLabel:'Get Best Fare', tagIcon:'fa-bolt', tagIconColor:'#f5a623', tagLabel:'Fast booking',
  },
  {
    bar:'#12c8d8', img:'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&auto=format&fit=crop&q=75',
    fallback:'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&auto=format&fit=crop&q=75',
    alt:'Airport Transfer Sri Lanka', cat:'fa-plane-arrival', catLabel:'Transfers',
    price:null,
    title:'Airport Transfers', desc:'Seamless door-to-door transport between Bandaranaike International Airport and any hotel, villa or resort islandwide.',
    feats:['Meet & greet with name board','Private A/C vehicle, all sizes','Flight monitoring — no wait charges'],
    linkColor:'#12c8d8', linkLabel:'Book Transfer', tagIcon:'fa-clock', tagIconColor:'#f5a623', tagLabel:'24/7 available',
  },
  {
    bar:'#1eb577', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp',
    fallback:'https://images.unsplash.com/photo-1559628233-100c798642c5?w=600&auto=format&fit=crop&q=75',
    alt:'Day Excursions Sri Lanka', cat:'fa-binoculars', catLabel:'Excursions',
    price:null,
    title:'Day Excursions', desc:'Single-day private journeys to Sri Lanka\'s most iconic sites — Sigiriya, Ella, Kandy, Mirissa and beyond.',
    feats:['Certified guide included','Flexible departure time','Entrance fees arranged'],
    linkColor:'#1eb577', linkLabel:'Book Day Trip', tagIcon:'fa-star', tagIconColor:'#f5a623', tagLabel:'Highly rated',
  },
  {
    bar:'#b48cf5', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/cataraman-sunset.webp',
    fallback:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&auto=format&fit=crop&q=75',
    alt:'Sunrise Photography Tour', cat:'fa-camera', catLabel:'Photography',
    price:null,
    title:<>Sunrise &amp; Photography Tours</>, desc:'Chase the perfect light at Sigiriya at dawn, Ella Rock at sunrise or Galle Fort at golden hour — guided for the best shots.',
    feats:['Photography-timed routing','Hidden viewpoints included','Early access arrangements'],
    linkColor:'#b48cf5', linkLabel:'Book Tour', tagIcon:'fa-heart', tagIconColor:'#f5a623', tagLabel:"Guest favourite",
  },
];

const TICKET_FEATS = [
  'Sigiriya Rock & Pidurangala','Yala & Wilpattu Safari Permits','Ella / Kandy Scenic Train',
  'Tooth Relic Temple, Kandy','Whale Watching, Mirissa','Cultural Perahera Events',
  'National Park Entry Permits','All UNESCO World Heritage Sites',
];

// ── Component ──────────────────────────────────────────────────────────────
export default function Services() {
  const sectionRef = useRef(null);

  // scroll-reveal
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(`.${styles.reveal}`) || [];
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || '0s';
          e.target.style.animationDelay = delay;
          e.target.classList.add(styles.vis);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.07 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.sec} id="services">
      {/* BG decor */}
      <div className={styles.bgGrid}   aria-hidden="true" />
      <div className={styles.bgGlowL}  aria-hidden="true" />
      <div className={styles.bgGlowR}  aria-hidden="true" />
      {/* Pixel grid — 48 dots */}
      <div className={styles.pixel} aria-hidden="true">
        {[...Array(48)].map((_,i) => <span key={i} />)}
      </div>

      {/* ── Header ── */}
      <div className={`${styles.head} ${styles.reveal}`} data-delay=".0s">
        <div>
          <div className={styles.kicker}>
            Our Services <span className={styles.kickerPip} />
          </div>
          <h2 className={styles.h2}>What We<br /><span>Craft For You</span></h2>
          <p className={styles.sub}>Every experience, every transfer, every ticket — handled with precision so you can simply arrive and be present.</p>
        </div>
        <div className={styles.headRight}>
          <Link to="/contact" className={styles.btnAll}>
            View All Services <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>

      {/* ── Featured hero card ── */}
      <div className={`${styles.featured} ${styles.reveal}`} data-delay=".05s">
        <div className={styles.heroCard}>
          <div className={styles.hcImg}>
            <img
              src="https://pixelceylontours.com/wp-content/uploads/2026/03/pixel-model_converted-e1773651487174.webp"
              alt="Private Custom Tours Sri Lanka"
              loading="lazy"
              onError={e => { e.target.src='https://images.unsplash.com/photo-1594652634010-275456c808d0?w=900&auto=format&fit=crop&q=80'; }}
            />
            <div className={styles.hcImgOverlay} />
            <div className={styles.hcBadge}><i className="fas fa-crown" /> Most Popular</div>
          </div>
          <div className={styles.hcBody}>
            <div className={styles.hcCat}><i className="fas fa-route" /> Signature Service</div>
            <h3 className={styles.hcTitle}>Private Custom<br />Tours &amp; Itineraries</h3>
            <p className={styles.hcDesc}>Your Sri Lanka, entirely on your own terms. We design every day from scratch — from ancient temples and misty tea hills to hidden beaches and local family meals no guidebook will ever mention.</p>
            <div className={styles.hcFeats}>
              {[
                ['fa-user-shield','100% Private, No groups'],
                ['fa-pencil-ruler','Fully bespoke itinerary'],
                ['fa-car','Private A/C vehicle'],
                ['fa-clock','Free plan in 48h'],
                ['fa-hotel','Curated hotel options'],
                ['fa-undo','Free cancellation'],
              ].map(([icon,label]) => (
                <div key={label} className={styles.hcFeat}><i className={`fas ${icon}`} /> {label}</div>
              ))}
            </div>
            <a href="/trip-planner" className={styles.hcCta}>
              <i className="fas fa-calendar-check" /> Plan My Trip — It's Free <i className="fas fa-arrow-right" />
            </a>
          </div>
        </div>
      </div>

      {/* ── 4-col grid ── */}
      <div className={styles.grid}>
        {GRID_CARDS.map((c, i) => (
          <div
            key={i}
            className={`${styles.card} ${styles.reveal}`}
            style={{ '--sc-bar': c.bar }}
            data-delay={`${0.06 + i * 0.07}s`}
          >
            <div className={styles.cardImg}>
              <img
                src={c.img} alt={c.alt} loading="lazy"
                onError={e => { e.target.src = c.fallback; }}
              />
              <div className={styles.cardImgOverlay} />
              <div className={styles.cardCat}><i className={`fas ${c.cat}`} style={{ color:c.bar }} /> {c.catLabel}</div>
              {c.price && (
                <div className={styles.cardPrice} style={c.priceStyle}>{c.price}</div>
              )}
            </div>
            <div className={styles.cardBody}>
              <div className={styles.cardTitle}>{c.title}</div>
              <p className={styles.cardDesc}>{c.desc}</p>
              <div className={styles.cardFeats}>
                {c.feats.map(f => (
                  <div key={f} className={styles.cardFeat}>
                    <i className="fas fa-check" style={{ color:c.bar }} /> {f}
                  </div>
                ))}
              </div>
              <div className={styles.cardFoot}>
                <Link to="/contact" className={styles.cardLink} style={{ color:c.linkColor }}>
                  {c.linkLabel} <i className="fas fa-arrow-right" />
                </Link>
                <div className={styles.cardTag}>
                  <i className={`fas ${c.tagIcon}`} style={{ color:c.tagIconColor }} /> {c.tagLabel}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Ticket + Contact row ── */}
      <div className={`${styles.ticketRow} ${styles.reveal}`} data-delay=".32s">
        {/* Ticket card */}
        <div className={styles.ticket}>
          <div className={styles.ticketWm}>Tickets</div>
          <div className={styles.ticketTop}>
            <div className={styles.ticketIco}><i className="fas fa-ticket-alt" /></div>
            <div className={styles.ticketBadge}>New Service</div>
          </div>
          <div className={styles.ticketTitle}>Attraction Ticket<br />Booking &amp; Reservations</div>
          <p className={styles.ticketDesc}>Skip the queues and the uncertainty — we pre-book all entrance tickets, safari permits, train reservations and cultural event passes on your behalf, well in advance. From Sigiriya Rock to Yala National Park and the famous Ella train, we handle every booking so nothing is left to chance.</p>
          <div className={styles.ticketFeats}>
            {TICKET_FEATS.map(f => (
              <div key={f} className={styles.ticketFeat}><i className="fas fa-check-circle" /> {f}</div>
            ))}
          </div>
          <Link to="/contact" className={styles.ticketCta}>
            <i className="fas fa-ticket-alt" /> Request Ticket Booking <i className="fas fa-arrow-right" />
          </Link>
        </div>

        {/* Contact card */}
        <div className={styles.contact}>
          <div className={styles.contactWm}>Plan</div>
          <div className={styles.contactIco}><i className="fas fa-paper-plane" /></div>
          <div className={styles.contactTitle}>Can't Find<br />Your Service?</div>
          <p className={styles.contactDesc}>Have something specific in mind — a surprise proposal on a Sri Lankan clifftop, a private cooking class with a local family, a chartered catamaran to watch blue whales, or a wellness retreat in the hills? We'll make it happen. Just ask.</p>
          <div className={styles.channels}>
            {[
              { icon:'fab fa-whatsapp',  color:'#25d366', label:'WhatsApp'  },
              { icon:'fas fa-envelope',  color:'#12c8d8', label:'Email'     },
              { icon:'fas fa-phone',     color:'#f5a623', label:'Call Us'   },
              { icon:'fab fa-instagram', color:'#e1306c', label:'Instagram' },
            ].map(ch => (
              <div key={ch.label} className={styles.ch}>
                <i className={ch.icon} style={{ color:ch.color }} /> {ch.label}
              </div>
            ))}
          </div>
          <Link to="/contact" className={styles.contactCta}>
            <i className="fas fa-comment-dots" /> Send Us Your Idea <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>

      {/* ── Bottom stats + big CTA ── */}
      <div className={`${styles.bottom} ${styles.reveal}`} data-delay=".4s">
        <div className={styles.bottomLeft}>
          {BOTTOM_STATS.map(s => (
            <div key={s.l} className={styles.bStat}>
              <div className={styles.bStatIco}><i className={`fas ${s.icon}`} /></div>
              <div>
                <div className={styles.bStatN}>{s.n}</div>
                <div className={styles.bStatL}>{s.l}</div>
              </div>
            </div>
          ))}
        </div>
        <a href="/trip-planner" className={styles.ctaBig}>
          <i className="fas fa-calendar-check" /> Start Planning — Free Consultation <i className="fas fa-arrow-right" />
        </a>
      </div>
    </section>
  );
}
