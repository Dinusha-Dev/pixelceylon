import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AboutHero.module.css';

// ── Review data ────────────────────────────────────────────────────────────
const REVIEWS = [
  {
    text: <>Honestly the <strong>best travel experience I've had in Asia.</strong> Chamara knew exactly which temples to visit at sunrise — no crowds, just pure magic.</>,
    name: 'Sarah M.', flag: '🇩🇪', origin: 'Munich, Germany',
    avStyle: { background: 'linear-gradient(135deg,#1a3347,#0f2d47)' }, ini: 'S',
    source: 'Google Review',
  },
  {
    text: <>We wanted <strong>off the beaten path</strong>, and Pixel Ceylon delivered beyond expectations. The tea country route was <strong>breathtaking — completely tailored</strong> to our pace.</>,
    name: 'James & Priya T.', flag: '🇬🇧', origin: 'London, UK',
    avStyle: { background: 'linear-gradient(135deg,#0b2035,#071929)' }, ini: 'J',
    source: 'TripAdvisor',
  },
  {
    text: <>As a solo traveller, <strong>genuine local connection</strong> mattered most. This team felt like friends by day two. The Mirissa coastal drive alone was worth every cent.</>,
    name: 'Aiko N.', flag: '🇯🇵', origin: 'Tokyo, Japan',
    avStyle: { background: 'linear-gradient(135deg,#1a3347,#0b2035)' }, ini: 'A',
    source: 'Airbnb Experiences',
  },
  {
    text: <>We had 10 days and <strong>zero idea where to start.</strong> The itinerary built in 48h was perfect — cultural, adventurous, never rushed. <strong>Already planning our return.</strong></>,
    name: 'René & Claire D.', flag: '🇫🇷', origin: 'Paris, France',
    avStyle: { background: 'linear-gradient(135deg,#0f2d47,#071929)' }, ini: 'R',
    source: 'Google Review',
  },
];

const REVIEW_DURATION = 5000;

// ── Component ──────────────────────────────────────────────────────────────
export default function AboutHero() {
  const [cur, setCur] = useState(0);
  const autoRef = useRef(null);
  const fillRef = useRef(null);

  function kickProgress() {
    const el = fillRef.current;
    if (!el) return;
    el.style.transition = 'none';
    el.style.width = '0%';
    el.getBoundingClientRect();
    requestAnimationFrame(() => {
      el.style.transition = `width ${REVIEW_DURATION}ms linear`;
      el.style.width = '100%';
    });
  }

  const goTo = (idx) => {
    setCur(idx);
    kickProgress();
  };

  const startAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCur(prev => {
        const next = (prev + 1) % REVIEWS.length;
        kickProgress();
        return next;
      });
    }, REVIEW_DURATION);
  };

  useEffect(() => {
    kickProgress();
    startAuto();
    return () => clearInterval(autoRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className={styles.hero} aria-label="About Pixel Ceylon Tours">
      <div className={styles.bg}         aria-hidden="true" />
      <div className={styles.grain}      aria-hidden="true" />
      <div className={styles.gradient}   aria-hidden="true" />
      <div className={styles.glow}       aria-hidden="true" />
      <div className={styles.grid}       aria-hidden="true" />
      <div className={styles.bottomFade} aria-hidden="true" />

      <div className={styles.inner}>

        {/* ════ LEFT ════ */}
        <div className={styles.left}>

          <div className={styles.badge}>
            <div className={styles.badgeDot} />
            <span className={styles.badgeText}>Est. 2019 · Colombo, Sri Lanka 🇱🇰</span>
          </div>

          <div className={styles.eyebrow}>Our Story</div>

          <h1 className={styles.h1}>
            We Are<br />
            <span className={styles.h1Amber}>Pixel</span>{' '}
            <span className={styles.h1Amber}>Ceylon</span>
          </h1>

          <p className={styles.lead}>
            A passionate Sri Lankan team crafting{' '}
            <strong>private, unhurried journeys</strong> — deeply
            connected to the true heart of this{' '}
            <strong>extraordinary island.</strong>
          </p>

          <div className={styles.pills}>
            {[
              { icon:'fa-lock',   cls:styles.teal,  label:'100% Private'     },
              { icon:'fa-leaf',   cls:styles.green, label:'Responsible'       },
              { icon:'fa-clock',  cls:styles.amber, label:'48h Turnaround'    },
              { icon:'fa-globe',  cls:styles.teal,  label:'32+ Countries'     },
            ].map(p => (
              <span key={p.label} className={styles.pill}>
                <i className={`fas ${p.icon} ${p.cls}`} /> {p.label}
              </span>
            ))}
          </div>

          <div className={styles.btns}>
            <Link to="/tours" className={styles.btnPrimary}>
              <i className="fas fa-compass" /> Tour Packages
            </Link>
            <Link to="/contact" className={styles.btnSecondary}>
              <i className="fas fa-phone" /> Contact Us
            </Link>
          </div>
        </div>

        {/* ════ RIGHT ════ */}
        <div className={styles.right}>

          {/* ─── Card A: Rating + review rotator ─── */}
          <div className={`${styles.statCard} ${styles.cardRating}`}>
            <div className={styles.ratingHeader}>
              <div className={styles.ratingLhs}>
                <div className={styles.ratingLabelRow}>
                  <div className={`${styles.cardIcon} ${styles.iconAmber}`}>
                    <i className="fas fa-star" />
                  </div>
                  <div className={styles.cardTitle}>Traveller Rating</div>
                </div>
                <div className={styles.stars}>
                  {[...Array(5)].map((_,i) => <i key={i} className="fas fa-star" />)}
                  <span>4.9</span><small>&nbsp;· Exceptional</small>
                </div>
              </div>
              <div className={styles.ratingRhs}>
                <div className={styles.ratingScore}>4.9<sub>&thinsp;/5</sub></div>
                <div className={styles.ratingCount}>128 verified reviews</div>
              </div>
            </div>

            <div className={styles.platformRow}>
              {['Google','TripAdvisor','Airbnb Experiences'].map(p => (
                <span key={p} className={styles.platformTag}>{p}</span>
              ))}
            </div>

            <div className={styles.cardDivider} />

            {/* Review rotator */}
            <div className={styles.reviewLiveBadge}>
              <span className={styles.liveDot} /> What travellers say
            </div>

            <div
              className={styles.reviewStage}
              onMouseEnter={() => clearInterval(autoRef.current)}
              onMouseLeave={startAuto}
            >
              {REVIEWS.map((r, idx) => (
                <div
                  key={idx}
                  className={`${styles.reviewSlide} ${cur === idx ? styles.reviewSlideActive : ''}`}
                >
                  <span className={styles.reviewQM}>&ldquo;</span>
                  <p className={styles.reviewText}>{r.text}</p>
                  <div className={styles.reviewMeta}>
                    <div className={styles.reviewerId}>
                      <div className={styles.reviewerAv} style={r.avStyle}>{r.ini}</div>
                      <div>
                        <div className={styles.reviewerName}>{r.name}</div>
                        <div className={styles.reviewerSub}>
                          <span className={styles.reviewerFlag}>{r.flag}</span>
                          <span className={styles.reviewerOrigin}>{r.origin}</span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.reviewRhs}>
                      <span className={styles.verifiedBadge}>
                        <i className="fas fa-circle-check" /> Verified
                      </span>
                      <span className={styles.reviewSource}>
                        <i className="fas fa-star" /> {r.source}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.reviewProgress}>
              <div className={styles.progressTrack}>
                <div ref={fillRef} className={styles.progressFill} />
              </div>
              <div className={styles.reviewDots}>
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    className={`${styles.reviewDot} ${cur === idx ? styles.reviewDotActive : ''}`}
                    onClick={() => { goTo(idx); startAuto(); }}
                    aria-label={`Review ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ─── Card B: Stats 2×2 ─── */}
          <div className={`${styles.statCard} ${styles.cardStats}`}>
            <div className={styles.statsGrid}>
              {[
                { n:'200', unit:<span className={styles.unitFaint}>+</span>, lbl:'Happy Travellers' },
                { n:'32',  unit:<span className={styles.unitFaint}>+</span>, lbl:'Countries Served' },
                { n:'100', unit:<span className={styles.unitAmber}>%</span>, lbl:'Private Tours'     },
                { n:'48',  unit:<span className={styles.unitTeal}>h</span>,  lbl:'Itinerary Turnaround' },
              ].map(({ n, unit, lbl }) => (
                <div key={lbl} className={styles.statCell}>
                  <div className={styles.statNum}>{n}{unit}</div>
                  <div className={styles.statLbl}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Card C: Trust bar ─── */}
          <div className={`${styles.statCard} ${styles.cardTrust}`}>
            <span className={styles.trustText}>No group tours — ever.</span>
            <div className={styles.trustPills}>
              {[
                { icon:'fa-lock',          col:'#12c8d8', label:'Private'     },
                { icon:'fa-leaf',          col:'#5ec46e', label:'Responsible' },
                { icon:'fa-shield-halved', col:'#f5a623', label:'Trusted'     },
              ].map(t => (
                <span key={t.label} className={styles.trustPill}>
                  <i className={`fas ${t.icon}`} style={{ color: t.col }} /> {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollLabel}>Scroll</span>
        <div className={styles.scrollTrack} />
      </div>
    </section>
  );
}
