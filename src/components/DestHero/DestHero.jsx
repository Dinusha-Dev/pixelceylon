import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './DestHero.module.css';

const SLIDES = [
  "https://pixelceylontours.com/wp-content/uploads/2026/02/Nine-Arch.webp",
  "https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp",
  "https://pixelceylontours.com/wp-content/uploads/2026/02/Sri_Lankan_Wildlife.webp",
  "https://pixelceylontours.com/wp-content/uploads/2026/02/mirissa-beach-sri-lanka-1.webp",
  "https://pixelceylontours.com/wp-content/uploads/2026/03/kandy_processed.webp",
];

export default function DestHero() {
  const slidesRef = useRef([]);

  useEffect(() => {
    let cur = 0;
    const els = slidesRef.current;
    if (!els.length) return;
    els[0].classList.add(styles.active);
    const id = setInterval(() => {
      els[cur].classList.remove(styles.active);
      cur = (cur + 1) % els.length;
      els[cur].classList.add(styles.active);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        {SLIDES.map((src, i) => (
          <div
            key={i}
            ref={el => slidesRef.current[i] = el}
            className={styles.slide}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>
      <div className={styles.ov} />
      <div className={styles.vig} />
      <div className={styles.glowT} />
      <div className={styles.glowA} />
      <div className={styles.grid} />

      <div className={styles.inner}>
        <div className={styles.pill}>
          <div className={styles.dot} />
          <span className={styles.pillTxt}>37 Handpicked Destinations · Sri Lanka</span>
        </div>
        <h1 className={styles.h1}>
          Every Corner of a{' '}
          <span className={styles.amber}>Timeless Island</span>
        </h1>
        <p className={styles.sub}>
          From ancient UNESCO citadels carved into volcanic rock to leopard-rich savannahs, mist-wrapped tea highlands and sun-drenched Indian Ocean shores — Sri Lanka, explored the way it was meant to be.
        </p>
        <div className={styles.stats}>
          {[
            ['37','Destinations'],
            ['8','UNESCO Sites'],
            ['6','Safari Parks'],
            ['1,340km','Coastline'],
            ['100%','Private Tours'],
          ].map(([n, l]) => (
            <div key={l} className={styles.stat}>
              <span className={styles.statN}>{n}</span>
              <span className={styles.statL}>{l}</span>
            </div>
          ))}
        </div>
        <div className={styles.btns}>
          <a href="#explore" className={styles.btnP}>
            <i className="fas fa-compass" /> Explore All Destinations
          </a>
          <Link to="/trip-planner" className={styles.btnS}>
            <i className="fas fa-paper-plane" /> Plan My Trip Free
          </Link>
        </div>
      </div>
    </section>
  );
}
