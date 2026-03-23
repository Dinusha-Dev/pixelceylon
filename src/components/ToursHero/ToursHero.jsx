import styles from './ToursHero.module.css';

export default function ToursHero() {
  return (
    <section className={styles.hero}>
      {/* Sliding BG images */}
      <div className={styles.heroBg}>
        <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya_processed.webp"              alt="Sigiriya Rock" />
        <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Mirissa-Beach_processed.webp"         alt="Mirissa Beach" />
        <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp"    alt="Yala National Park" />
        <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp" alt="Nine Arches Bridge Ella" />
        <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/serf13.webp"                          alt="Surf" />
      </div>

      <div className={styles.heroGlow}  aria-hidden="true" />
      <div className={styles.heroGlow2} aria-hidden="true" />
      <div className={styles.heroDeco}  aria-hidden="true" />

      <div className={styles.heroInner}>
        {/* ── LHS ── */}
        <div>
          <div className={styles.kicker}>
            <span className={styles.kickerDot} />
            10 Private Journeys &middot; Sri Lanka &middot; China &middot; Asia
          </div>

          <h1 className={styles.heroTitle}>
            <span className={styles.line1}>Discover Sri Lanka &amp; Beyond</span>
            <span className={styles.line2}>Private Tours</span>
            <span className={styles.line3}>Built For You</span>
          </h1>

          <p className={styles.heroDesc}>
            No group buses, no compromises. Every itinerary is crafted around your pace,
            interests and travel style — fully private, fully yours. Sri Lanka sightseeing tours,
            China business sourcing tours, and Asian family holidays.
          </p>

          <div className={styles.heroCtas}>
            <a href="#packages" className={styles.btnPri}>
              <i className="fas fa-compass" /> Browse All Tours
            </a>
            <a
              href="https://wa.me/94777273794"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSec}
            >
              <i className="fab fa-whatsapp" /> Plan a Custom Trip
            </a>
          </div>

          <div className={styles.statRow}>
            <div className={styles.statItem}>
              <div className={styles.statN}>4.9<span>&#9733;</span></div>
              <div className={styles.statL}>Rating</div>
            </div>
            <div className={styles.statSep} />
            <div className={styles.statItem}>
              <div className={styles.statN}>280<span>+</span></div>
              <div className={styles.statL}>Travellers</div>
            </div>
            <div className={styles.statSep} />
            <div className={styles.statItem}>
              <div className={styles.statN}>10<span>+</span></div>
              <div className={styles.statL}>Packages</div>
            </div>
            <div className={styles.statSep} />
            <div className={styles.statItem}>
              <div className={styles.statN}>100<span>%</span></div>
              <div className={styles.statL}>Private</div>
            </div>
          </div>
        </div>

        {/* ── RHS float cards ── */}
        <div className={styles.heroRhs}>
          <div className={styles.floatCards}>
            <div className={styles.fCard}>
              <div className={`${styles.fIco} ${styles.tl}`}><i className="fas fa-user-shield" /></div>
              <div>
                <div className={styles.fCardN}>100% Private Tours</div>
                <div className={styles.fCardS}>Your own driver-guide</div>
              </div>
            </div>
            <div className={styles.fCard}>
              <div className={`${styles.fIco} ${styles.og}`}><i className="fas fa-sliders-h" /></div>
              <div>
                <div className={styles.fCardN}>Fully Customisable</div>
                <div className={styles.fCardS}>Built around your pace</div>
              </div>
            </div>
            <div className={styles.fCard}>
              <div className={`${styles.fIco} ${styles.gr}`}><i className="fas fa-shield-alt" /></div>
              <div>
                <div className={styles.fCardN}>Free Cancellation</div>
                <div className={styles.fCardS}>Up to 7 days before</div>
              </div>
            </div>
          </div>
          <div className={styles.scrollCue}>
            <div className={styles.scrollLine} />
            <span>Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
