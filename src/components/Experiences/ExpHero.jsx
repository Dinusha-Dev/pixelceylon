import { useEffect, useState } from 'react';
import s from './ExpHero.module.css';
import { Link } from 'react-router-dom';

const SLIDES = [
  { src: 'https://pixelceylontours.com/wp-content/uploads/2026/02/elephant.webp', alt: 'Sri Lanka elephants' },
  { src: 'https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp', alt: 'Sigiriya Rock Fortress' },
  { src: 'https://pixelceylontours.com/wp-content/uploads/2026/02/Nine-Arch.webp', alt: 'Nine Arch Bridge Ella' },
  { src: 'https://pixelceylontours.com/wp-content/uploads/2026/02/mirissa-beach-sri-lanka-1.webp', alt: 'Mirissa Beach' },
  { src: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp', alt: 'Yala National Park' },
];

const TICKER_ITEMS = [
  { icon: 'fa-star', text: '4.9★ Rated on Google' },
  { icon: 'fa-user-shield', text: '100% Private Tours' },
  { icon: 'fa-paw', text: 'Yala Leopard Safari' },
  { icon: 'fa-train', text: 'Scenic Train Journey' },
  { icon: 'fa-umbrella-beach', text: 'South Coast Beaches' },
  { icon: 'fa-spa', text: 'Ayurvedic Wellness' },
  { icon: 'fa-mountain', text: 'Ella Rock Sunrise' },
  { icon: 'fa-water', text: 'Blue Whale Watching' },
  { icon: 'fa-utensils', text: 'Cooking Classes' },
  { icon: 'fa-clock', text: 'Free Itinerary in 48h' },
];

export default function ExpHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  // duplicate ticker for seamless loop
  const tickerItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      {/* ─── Hero ─── */}
      <section className={s.hero}>
        {/* Background slideshow */}
        <div className={s.bg}>
          {SLIDES.map((sl, i) => (
            <div key={i} className={`${s.slide}${i === current ? ' ' + s.active : ''}`}>
              <img src={sl.src} alt={sl.alt} />
            </div>
          ))}
        </div>

        <div className={s.overlay} />
        <div className={s.grid} />

        {/* Stats card */}
        <div className={s.stats} aria-label="Quick stats">
          <div className={s.statsGrid}>
            <div><div className={s.statNum}>22+</div><div className={s.statLabel}>Experiences</div></div>
            <div><div className={s.statNum}>4.9★</div><div className={s.statLabel}>Avg Rating</div></div>
            <div className={s.statsDivider} />
            <div><div className={s.statNum}>100%</div><div className={s.statLabel}>Private</div></div>
            <div><div className={s.statNum}>32+</div><div className={s.statLabel}>Countries</div></div>
          </div>
        </div>

        {/* Content */}
        <div className={s.content}>
          <div className={s.eyebrow}>
            <div className={s.eyebrowLine} />
            <div className={s.eyebrowText}>Things To Do In Sri Lanka</div>
            <div className={s.eyebrowPip} />
          </div>
          <h1 className={s.heading}>
            Live Sri Lanka.<br />
            <span>Don't Just <span className={s.accent}>Visit</span> It.</span>
          </h1>
          <p className={s.sub}>22 handpicked, deeply private experiences — from leopard safaris at dawn to cooking beside a village family.</p>
          <div className={s.actions}>
            <a href="#experiences" className={s.btnPrimary}>
              <i className="fas fa-compass" /> Explore All Experiences
            </a>
            <Link to="/trip-planner" className={s.btnGhost}>
              <i className="fas fa-calendar-check" /> Build My Custom Trip
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Ticker ─── */}
      <div className="xp-page xp-ticker" aria-hidden="true">
        <div className="xp-ticker__track">
          {tickerItems.map((item, i) => (
            <span key={i} className="xp-ticker__item">
              <i className={`fas ${item.icon}`} />{item.text}
              {i < tickerItems.length - 1 && <span className="xp-ticker__dot" />}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
