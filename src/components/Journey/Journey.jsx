import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './Journey.module.css';

// ── Step data ──────────────────────────────────────────────────────────────
const STEPS = [
  {
    img:       'https://images.unsplash.com/photo-1583245177184-4ab342f14f0e?w=900&auto=format&fit=crop&q=80',
    badgeBg:   'rgba(14,154,170,.2)', badgeCol: '#12c8d8', badgeBdr: 'rgba(14,154,170,.28)',
    badgeIcon: 'fa-comment-dots', badgeLabel: 'The First Step',
    tickBg:    '#0e9aaa', tickIcon: 'fa-check',
    tag:       'The First Step', heading: 'Tell Us Your Dream',
    desc:      'A quick conversation by message or call. No forms, no commitments — just tell us what excites you.',
    wm:        '01', progress: 25,
    panelTitle:'Tell Us\nYour Dream',
    panelDesc: 'Share your interests, travel style, dates and rough budget. A quick, friendly conversation — no forms, no pressure, no commitment.',
    feats: [
      { bg:'rgba(14,154,170,.18)', col:'#0e9aaa', icon:'fa-comment',    txt:'Message or call us'   },
      { bg:'rgba(245,166,35,.18)', col:'#f5a623', icon:'fa-clock',      txt:'Reply within 4 hours' },
      { bg:'rgba(30,181,119,.18)', col:'#1eb577', icon:'fa-lock-open',  txt:'No commitment at all' },
      { bg:'rgba(180,140,245,.18)',col:'#b48cf5', icon:'fa-globe-asia', txt:'Any travel dates'     },
    ],
    ctaHref: '/contact', ctaLabel: 'Start Your Enquiry',
  },
  {
    img:       'https://images.unsplash.com/photo-1580834894427-7d4b0f02f0a0?w=900&auto=format&fit=crop&q=80',
    badgeBg:   'rgba(245,166,35,.2)', badgeCol: '#f5a623', badgeBdr: 'rgba(245,166,35,.28)',
    badgeIcon: 'fa-pencil-ruler', badgeLabel: 'Within 48 Hours',
    tickBg:    '#f5a623', tickIcon: 'fa-pencil-alt',
    tag:       'Within 48 Hours', heading: 'We Craft Your Itinerary',
    desc:      'A bespoke day-by-day plan with hand-picked hotels, experiences and clear pricing — delivered free.',
    wm:        '02', progress: 50,
    panelTitle:'We Craft\nYour Itinerary',
    panelDesc: 'A bespoke day-by-day plan with hand-picked hotels, private experiences, transfers and clear all-inclusive pricing. Delivered free.',
    feats: [
      { bg:'rgba(245,166,35,.18)', col:'#f5a623', icon:'fa-calendar-alt',txt:'Full day-by-day plan' },
      { bg:'rgba(14,154,170,.18)', col:'#0e9aaa', icon:'fa-hotel',       txt:'Hand-picked hotels'  },
      { bg:'rgba(30,181,119,.18)', col:'#1eb577', icon:'fa-tag',         txt:'All-inclusive pricing'},
      { bg:'rgba(180,140,245,.18)',col:'#b48cf5', icon:'fa-infinity',    txt:'Unlimited revisions' },
    ],
    ctaHref: '/tours', ctaLabel: 'See Our Packages',
  },
  {
    img:       'https://images.unsplash.com/photo-1608407695474-67e44efbc7ba?w=900&auto=format&fit=crop&q=80',
    badgeBg:   'rgba(30,181,119,.2)', badgeCol: '#1eb577', badgeBdr: 'rgba(30,181,119,.28)',
    badgeIcon: 'fa-check-double', badgeLabel: 'Make It Perfect',
    tickBg:    '#1eb577', tickIcon: 'fa-check-double',
    tag:       'Make It Perfect', heading: 'Refine & Confirm',
    desc:      'Adjust any element until it\'s exactly right. A small deposit secures everything — free changes always.',
    wm:        '03', progress: 75,
    panelTitle:'Refine\n& Confirm',
    panelDesc: 'Adjust any element until it feels exactly right. Swap hotels, change experiences, shift dates — all free. Confirm with a small deposit.',
    feats: [
      { bg:'rgba(30,181,119,.18)', col:'#1eb577', icon:'fa-edit',         txt:'Change anything freely'},
      { bg:'rgba(14,154,170,.18)', col:'#0e9aaa', icon:'fa-shield-alt',   txt:'Small deposit only'   },
      { bg:'rgba(245,166,35,.18)', col:'#f5a623', icon:'fa-undo',         txt:'Free cancellation'    },
      { bg:'rgba(180,140,245,.18)',col:'#b48cf5', icon:'fa-file-contract',txt:'Full booking docs'    },
    ],
    ctaHref: '/contact', ctaLabel: 'Start Planning',
  },
  {
    img:       'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&auto=format&fit=crop&q=80',
    badgeBg:   'rgba(180,140,245,.2)', badgeCol: '#b48cf5', badgeBdr: 'rgba(180,140,245,.28)',
    badgeIcon: 'fa-star', badgeLabel: 'The Journey Begins',
    tickBg:    '#b48cf5', tickIcon: 'fa-star',
    tag:       'The Journey Begins', heading: 'Travel & Be Amazed',
    desc:      'Your private guide meets you at the airport. 24/7 support throughout. All you carry is curiosity.',
    wm:        '04', progress: 100,
    panelTitle:'Travel\n& Be Amazed',
    panelDesc: 'Your private guide meets you on arrival. Every transfer, activity and check-in is handled. 24/7 support throughout. All you carry is wonder.',
    feats: [
      { bg:'rgba(180,140,245,.18)',col:'#b48cf5', icon:'fa-user-tie',  txt:'Private guide meets you'},
      { bg:'rgba(14,154,170,.18)', col:'#0e9aaa', icon:'fa-headset',   txt:'24/7 on-tour support'  },
      { bg:'rgba(30,181,119,.18)', col:'#1eb577', icon:'fa-car',       txt:'All transfers handled' },
      { bg:'rgba(245,166,35,.18)', col:'#f5a623', icon:'fa-camera',    txt:'Photographer tips'     },
    ],
    ctaHref: '/contact', ctaLabel: 'Book Your Journey',
  },
];

const AUTO_DELAY = 4500; // ms

// ── Component ──────────────────────────────────────────────────────────────
export default function Journey() {
  const [cur, setCur]       = useState(0);
  const [imgSrc, setImgSrc] = useState(STEPS[0].img);
  const [imgVis, setImgVis] = useState(true);
  const [bodyVis, setBodyVis] = useState(true);

  const autoRef   = useRef(null);
  const hovering  = useRef(false);
  const timerRef  = useRef(null); // DOM ref for timer fill element

  // content shown in panel (can lag cur by one render for crossfade)
  const [panelIdx, setPanelIdx] = useState(0);
  const step = STEPS[panelIdx];

  // ── Timer bar ─────────────────────────────────────────────────────────
  function kickTimer() {
    const el = timerRef.current;
    if (!el) return;
    el.style.transition = 'none';
    el.style.width = '0%';
    el.getBoundingClientRect(); // force reflow
    requestAnimationFrame(() => {
      el.style.transition = `width ${AUTO_DELAY}ms linear`;
      el.style.width = '100%';
    });
  }

  // ── Auto-advance ─────────────────────────────────────────────────────
  const resetAuto = useCallback((fromIdx) => {
    if (autoRef.current) clearTimeout(autoRef.current);
    function loop(i) {
      autoRef.current = setTimeout(() => {
        if (hovering.current) { loop(i); return; }
        const next = (i + 1) % STEPS.length;
        setCur(next);
        setBodyVis(false);
        setImgVis(false);
        setTimeout(() => { setImgSrc(STEPS[next].img); setImgVis(true); }, 220);
        setTimeout(() => { setPanelIdx(next); setBodyVis(true); }, 280);
        kickTimer();
        loop(next);
      }, AUTO_DELAY);
    }
    loop(fromIdx ?? 0);
  }, []);

  // ── Navigate to a step ────────────────────────────────────────────────
  const goTo = useCallback((idx) => {
    setCur(prev => {
      if (idx === prev) return prev;
      resetAuto(idx);

      // 1 — fade out panel body
      setBodyVis(false);

      // 2 — crossfade image
      setImgVis(false);
      setTimeout(() => {
        setImgSrc(STEPS[idx].img);
        setImgVis(true);
      }, 220);

      // 3 — swap content then fade back in
      setTimeout(() => {
        setPanelIdx(idx);
        setBodyVis(true);
      }, 280);

      // 4 — kick timer
      kickTimer();
      return idx;
    });
  }, [resetAuto]);

  // ── Bootstrap ─────────────────────────────────────────────────────────
  useEffect(() => {
    kickTimer();
    resetAuto(0);
    return () => { if (autoRef.current) clearTimeout(autoRef.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pauseAuto  = () => { hovering.current = true;  };
  const resumeAuto = () => {
    hovering.current = false;
  };

  // ── Scroll reveal ─────────────────────────────────────────────────────
  useEffect(() => {
    const els = document.querySelectorAll(`.${styles.reveal}`);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add(styles.vis); obs.unobserve(e.target); } });
    }, { threshold: 0.06 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <section className={styles.section} id="journey">
      <div className={styles.glowA}  aria-hidden="true" />
      <div className={styles.glowB}  aria-hidden="true" />
      <div className={styles.dotsBg} aria-hidden="true" />

      <div className={styles.wrap}>

        {/* ── HEADER ── */}
        <div className={`${styles.head} ${styles.reveal}`}>
          <div className={styles.kicker}>
            <div className={styles.kickerGem} /> Your Journey With Us
          </div>
          <h2 className={styles.title}>
            <span className={styles.titleTop}>From first message to farewell,</span>
            <span className={styles.titleMain}>
              Every Detail <span className={styles.titleAccent}>Handled</span>
              <span className={styles.titleAmp}> &amp;</span><br />
              Every Moment <span className={styles.titleAccent}>Crafted</span>
            </span>
          </h2>
          <p className={styles.subtitle}>
            We take care of every detail — from the very first message to your farewell at the airport.
            You just bring the sense of wonder.
          </p>
        </div>

        {/* ── LAYOUT ── */}
        <div className={`${styles.layout} ${styles.reveal} ${styles.d1}`}>

          {/* LEFT — Step list */}
          <div
            className={styles.stepList}
            onMouseEnter={pauseAuto}
            onMouseLeave={resumeAuto}
          >
            {STEPS.map((s, idx) => (
              <div
                key={s.wm}
                className={`${styles.step} ${cur === idx ? styles.stepActive : ''}`}
                onClick={() => goTo(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && goTo(idx)}
              >
                <div className={styles.stepLhs}>
                  <div className={styles.stepCircle}>
                    <span className={styles.stepNum}>{s.wm}</span>
                    <div className={styles.stepTick} style={{ background: s.tickBg }}>
                      <i className={`fas ${s.tickIcon}`} />
                    </div>
                  </div>
                  {idx < STEPS.length - 1 && <div className={styles.stepLine} />}
                </div>
                <div className={styles.stepRhs}>
                  <div className={styles.stepTag}>{s.tag}</div>
                  <h3 className={styles.stepH}>{s.heading}</h3>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — Visual panel */}
          <div
            className={styles.panelWrap}
            onMouseEnter={pauseAuto}
            onMouseLeave={resumeAuto}
          >
            <div className={styles.panel}>

              {/* Progress bar */}
              <div className={styles.progBar}>
                <div className={styles.progFill} style={{ width: `${STEPS[cur].progress}%` }} />
              </div>

              {/* Navigation dots */}
              <div className={styles.panelDots}>
                {STEPS.map((s, idx) => (
                  <div
                    key={s.wm}
                    className={`${styles.pdot} ${cur === idx ? styles.pdotActive : ''}`}
                    onClick={() => goTo(idx)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Go to step ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Background image (crossfade via opacity) */}
              <div className={styles.panelImg} style={{ opacity: imgVis ? 1 : 0, transition: 'opacity .5s' }}>
                <img src={imgSrc} alt="" />
                <div className={styles.panelOv} />
              </div>

              {/* Watermark number */}
              <div className={styles.wm}>{step.wm}</div>

              {/* Panel body */}
              <div
                className={`${styles.panelBody} ${!bodyVis ? styles.panelBodyHide : ''}`}
              >
                {/* Badge */}
                <span
                  className={styles.badge}
                  style={{ background: step.badgeBg, color: step.badgeCol, borderColor: step.badgeBdr }}
                >
                  <i className={`fas ${step.badgeIcon}`} /> {step.badgeLabel}
                </span>

                {/* Title — split on \n for linebreak */}
                <h3 className={styles.panelTitle}>
                  {step.panelTitle.split('\n').map((line, i, arr) => (
                    <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
                  ))}
                </h3>

                <p className={styles.panelDesc}>{step.panelDesc}</p>

                {/* Feature grid */}
                <div className={styles.feats}>
                  {step.feats.map((f, i) => (
                    <div key={i} className={styles.feat}>
                      <div className={styles.featIc} style={{ background: f.bg, color: f.col }}>
                        <i className={`fas ${f.icon}`} />
                      </div>
                      <span className={styles.featTxt}>{f.txt}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className={styles.ctas}>
                  <a href={step.ctaHref} className={styles.ctaPri}>
                    <i className="fas fa-paper-plane" /> {step.ctaLabel}
                  </a>
                  <span className={styles.ctaSec}>
                    <i className="fas fa-info-circle" /> 100% free to enquire
                  </span>
                </div>
              </div>

              {/* Timer bar */}
              <div className={styles.timerBar}>
                <div ref={timerRef} className={styles.timerFill} />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
