import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Welcome.module.css';

// ── "Why Choose Us" card data ──────────────────────────────────────────────
const WHY_CARDS = [
  {
    num: '01',
    icon: 'fas fa-user-shield',
    iconBg: '#e6f7f9', iconColor: '#0e9aaa',
    title: '100% Private & Bespoke',
    desc: 'No group tours, ever. Every itinerary is built from scratch for you alone — your pace, your passions, your way of travelling.',
  },
  {
    num: '02',
    icon: 'fas fa-map-marked-alt',
    iconBg: '#fef6e7', iconColor: '#f5a623',
    title: 'Expert Sri Lankan Guides',
    desc: 'Born and raised on this island — fluent in its hidden roads, dawn rhythms and the monsoon secrets only locals know.',
  },
  {
    num: '03',
    icon: 'fas fa-pencil-ruler',
    iconBg: 'rgba(26,158,104,.12)', iconColor: '#1eb577',
    title: 'Itinerary Ready in 48 Hours',
    desc: 'Full day-by-day plan, hand-picked hotels and clear pricing — beautifully prepared and in your inbox within two days.',
  },
  {
    num: '04',
    icon: 'fas fa-headset',
    iconBg: 'rgba(155,114,232,.11)', iconColor: '#b48cf5',
    title: '24/7 On-Tour Support',
    desc: 'Always reachable — from the moment you land to your airport farewell. Any hour, any situation, we are always there.',
  },
  {
    num: '05',
    icon: 'fas fa-leaf',
    iconBg: 'rgba(224,92,122,.1)', iconColor: '#e87a9c',
    title: 'Responsible & Local',
    desc: 'We partner exclusively with locally owned stays and community experiences that benefit Sri Lankan families directly.',
  },
];

// Dot-grid dots (6 rows × 8 columns = 48)
const DOTS = Array.from({ length: 48 });

export default function Welcome() {
  const cardRefs = useRef([]);
  const whyRef   = useRef(null);

  // ── Scroll-reveal: staggered cards via IntersectionObserver ───────────────
  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.wlVis);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card, i) => {
      card.style.animationDelay = `${i * 0.1}s`;
      obs.observe(card);
    });

    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.wlSection} id="welcome">

      {/* ── Background decorations ── */}
      <div className={styles.wlArc}      aria-hidden="true" />
      <div className={styles.wlArcRing}  aria-hidden="true" />
      <div className={styles.wlArcRing2} aria-hidden="true" />
      <div className={styles.wlDots}     aria-hidden="true">
        {DOTS.map((_, i) => <span key={i} />)}
      </div>

      {/* ════════════════════════════════════
          MAIN GRID
          ════════════════════════════════════ */}
      <div className={styles.wlInner}>

        {/* ══ LEFT — COPY ══ */}
        <div className={styles.wlLeft}>

          {/* Ayubowan badge */}
          <div className={styles.wlBadge}>
            <div className={styles.wlBadgeDot} />
            <span className={styles.wlBadgeEn}>Ayubowan</span>
            <span className={styles.wlBadgeSi}>ආයුබෝවන්</span>
          </div>

          {/* Eyebrow kicker */}
          <div className={styles.wlKicker}>
            Welcome to <div className={styles.wlKickerPip} />
          </div>

          {/* Heading */}
          <h2 className={styles.wlHeading}>
            <span className={styles.wlHBrand}>Pixel Ceylon</span>
            <span className={styles.wlHTeal}>Tours</span>
            <span className={styles.wlHSub}>
              Private, bespoke journeys through<br />
              the world's most extraordinary island.
            </span>
          </h2>

          {/* Description */}
          <p className={styles.wlDesc}>
            We are a small, passionate team of Sri Lankans who believe travel should feel{' '}
            <strong>personal, unhurried</strong> and deeply connected to the places it visits.
            We craft private journeys that go far beyond the tourist trail — into the{' '}
            <strong>true heart of Sri Lanka.</strong>
          </p>

          {/* Stats */}
          <div className={styles.wlStats}>
            {[
              { num: '200', ac: '+', lbl: 'Happy Travellers' },
              { num: '4.9', ac: '★', lbl: 'Review Score'     },
              { num: '10',  ac: '+', lbl: 'Tour Packages'     },
              { num: '100', ac: '%', lbl: 'Private Tours'     },
            ].map(({ num, ac, lbl }) => (
              <div key={lbl} className={styles.wlStat}>
                <div className={styles.wlStatNum}>
                  {num}<span className="ac">{ac}</span>
                </div>
                <div className={styles.wlStatLbl}>{lbl}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className={styles.wlCtas}>
            <Link to="/trip-planner" className={styles.wlBtnPri}>
              <i className="fas fa-calendar-check" /> Plan My Trip
            </Link>
            <Link to="/destinations" className={styles.wlBtnSec}>
              <i className="fas fa-map-marked-alt" /> Explore Destinations
            </Link>
          </div>
        </div>

        {/* ══ RIGHT — VISUALS ══ */}
        <div className={styles.wlRight}>

          {/* Primary image */}
          <div className={styles.wlImgWrap}>
            <img
              src="https://pixelceylontours.com/wp-content/uploads/2026/03/pixel-model_converted-e1773651487174.webp"
              alt="Sigiriya Lion Rock Fortress, Sri Lanka"
              loading="eager"
            />
            <div className={styles.wlImgOv} />
            <div className={styles.wlImgCap}>
              <div>
                <div className={styles.wlCapName}>Sigiriya Lion Rock</div>
                <div className={styles.wlCapLoc}>
                  <i className="fas fa-map-marker-alt" /> Cultural Triangle · Central Province
                </div>
              </div>
            </div>
          </div>

          {/* Floating secondary image */}
          <div className={styles.wlImgB}>
            <img
              src="https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp"
              alt="Sigiriya aerial view"
              loading="lazy"
            />
          </div>

          {/* Floating review card */}
          <div className={styles.wlReviewCard}>
            <div className={styles.wlRcTop}>
              <div className={styles.wlRcAv}>S</div>
              <div>
                <div className={styles.wlRcName}>Sarah K.</div>
                <div className={styles.wlRcFrom}>🇬🇧 London, UK</div>
              </div>
            </div>
            <div className={styles.wlRcStars}>
              {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
            </div>
            <div className={styles.wlRcQuote}>
              "The most beautiful thing I've ever seen in forty countries of travel."
            </div>
          </div>

          {/* Floating rating pill */}
          <div className={styles.wlPill}>
            <div className={styles.wlPillNum}>4.9★</div>
            <div className={styles.wlPillLbl}>Avg. Rating</div>
            <div className={styles.wlPillBar}>
              <div className={styles.wlPillFill} />
            </div>
          </div>

        </div>
      </div>

      {/* ════════════════════════════════════
          WHY CHOOSE US LABEL
          ════════════════════════════════════ */}
      <div className={styles.wlLabelRow}>
        <div className={styles.wlLabelLine} />
        <div className={styles.wlLabelTxt}>
          <div className={styles.wlLabelDia} />
          Why Choose Us
          <div className={styles.wlLabelDia} />
        </div>
        <div className={styles.wlLabelLine} />
      </div>

      {/* ════════════════════════════════════
          WHY CARDS
          ════════════════════════════════════ */}
      <div className={styles.wlWhy} ref={whyRef}>
        {WHY_CARDS.map((card, i) => (
          <div
            key={card.num}
            className={styles.wlWhyCard}
            ref={el => (cardRefs.current[i] = el)}
          >
            <div className={styles.wlWnum}>{card.num}</div>
            <div
              className={styles.wlWico}
              style={{ background: card.iconBg, color: card.iconColor }}
            >
              <i className={card.icon} />
            </div>
            <div className={styles.wlWtitle}>{card.title}</div>
            <p className={styles.wlWdesc}>{card.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
