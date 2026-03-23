import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import styles from './HowItWorks.module.css';

/* ── Step data ────────────────────────────────────────────────────────────── */
const STEPS = [
  {
    label: ['Tell Us','Your Dream'],
    tag: { icon:'fa-paper-plane', text:'Step 01 of 05' },
    heading: ['Tell Us', 'Your ', 'Dream'],
    desc: "Every journey begins with a conversation. Reach out via WhatsApp, email or our contact form — tell us your travel dates, where you're coming from, <strong>what excites you</strong>, and anything else on your mind. There are no wrong answers.",
    feats: [
      { icon:'fab fa-whatsapp', title:'Chat with us on WhatsApp',   sub:'We reply within a few hours — usually much faster'    },
      { icon:'fas fa-envelope', title:'Drop us an email',            sub:'Full brief? Use email — we love detail'               },
      { icon:'fas fa-comment-dots', title:'Fill in our quick form',  sub:'Takes 3 minutes, helps us craft a better plan'       },
    ],
    time1:{ icon:'fa-clock',   text:'Takes just 5 minutes'   },
    time2:{ icon:'fa-lock',    text:'No commitment, no payment' },
    cta:  { icon:'fa-paper-plane', text:'Start the Conversation', href:'/contact-us' },
    img:  'https://pixelceylontours.com/wp-content/uploads/2026/03/Hikkaduwa_processed.webp',
    imgFallback:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=720&auto=format&fit=crop&q=80',
    imgAlt:'Starting your Sri Lanka journey',
    badge:'Step 01', badgeStyle:{}, stepStyle:{},
    visTitle:'Your Story Begins Here',
    vis:[{ icon:'fa-globe', text:'Worldwide travellers welcome' },{ icon:'fa-shield-alt', text:'100% Free consultation' }],
    pw:'20%', pwStyle:{},
    progLabel:'Step 1 / 5',
    float:{ type:'dots', icoClass:'fab fa-whatsapp', label:"We're replying…", text:'Avg. response time: <strong style="color:#0e9aaa">under 2 hours</strong>' },
  },
  {
    label: ['We Build','Your Plan'],
    tag: { icon:'fa-pencil-ruler', text:'Step 02 of 05' },
    heading: ['We Build', 'Your ', 'Plan'],
    desc: "Within 48 hours, our team crafts a <strong>fully personalised day-by-day itinerary</strong> — hand-picked hotels, private guide, vehicle, routes and experiences tailored exactly to your travel style. Delivered to your inbox. Completely free.",
    feats: [
      { icon:'fas fa-calendar-alt', title:'Full day-by-day itinerary',      sub:'Every morning through evening, thoughtfully planned' },
      { icon:'fas fa-hotel',        title:'Curated hotel recommendations',   sub:'Budget to luxury — matched to your preference'      },
      { icon:'fas fa-file-invoice-dollar', title:'Transparent pricing breakdown', sub:'No hidden fees — you see exactly what you pay for' },
    ],
    time1:{ icon:'fa-clock', text:'Ready in 48 hours'         },
    time2:{ icon:'fa-gift',  text:'Completely free of charge' },
    cta:  { icon:'fa-calendar-check', text:'Get My Free Itinerary', href:'/contact-us' },
    img:  'https://pixelceylontours.com/wp-content/uploads/2026/03/Central-Highlands-of-Sri-Lanka_processed.webp',
    imgFallback:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=720&auto=format&fit=crop&q=80',
    imgAlt:'Planning your Sri Lanka tour',
    badge:'Step 02', badgeStyle:{}, stepStyle:{},
    visTitle:'Your Itinerary, Crafted With Care',
    vis:[{ icon:'fa-pencil-ruler', text:'Fully bespoke plan' },{ icon:'fa-clock', text:'Delivered in 48h' }],
    pw:'40%', pwStyle:{},
    progLabel:'Step 2 / 5',
    float:{ type:'text', icoClass:'fas fa-file-alt', label:'Itinerary ready!', text:'10-day custom plan · 4 regions · <strong style="color:#0e9aaa">Sent to inbox ✓</strong>' },
  },
  {
    label: ['Refine','& Confirm'],
    tag: { icon:'fa-sync-alt', text:'Step 03 of 05' },
    heading: ['Refine', '& ', 'Confirm'],
    desc: "Your plan is a <strong>living document</strong>, not a take-it-or-leave-it offer. Swap hotels, adjust pacing, add a cooking class or remove a long drive — unlimited revisions until everything feels exactly right. Only then do you confirm and pay a deposit.",
    feats: [
      { icon:'fas fa-infinity',   title:'Unlimited free revisions', sub:'Change anything, anytime — no questions asked'   },
      { icon:'fas fa-handshake',  title:"Confirm when you're ready", sub:'Secure deposit only after you\'re 100% happy'    },
      { icon:'fas fa-undo',       title:'Free cancellation policy',  sub:'Plans change — we understand completely'          },
    ],
    time1:{ icon:'fa-sync-alt', text:'No revision limits'      },
    time2:{ icon:'fa-undo',     text:'Free 7-day cancellation' },
    cta:  { icon:'fa-check-circle', text:"I'm Ready to Confirm", href:'/contact-us' },
    img:  'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya-village-cyling_processed.webp',
    imgFallback:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=720&auto=format&fit=crop&q=80',
    imgAlt:'Confirming your tour',
    badge:'Step 03', badgeStyle:{}, stepStyle:{},
    visTitle:'Perfected Together',
    vis:[{ icon:'fa-infinity', text:'Unlimited revisions' },{ icon:'fa-lock', text:'Secure deposit' }],
    pw:'60%', pwStyle:{},
    progLabel:'Step 3 / 5',
    float:{ type:'text', icoClass:'fas fa-check-circle', label:'Tour confirmed!', text:'Booking secured · <strong style="color:#0e9aaa">All set ✓</strong>' },
  },
  {
    label: ['Arrive','& Explore'],
    tag: { icon:'fa-plane-arrival', text:'Step 04 of 05' },
    heading: ['Arrive &', '', 'Explore'],
    desc: "Your private guide meets you at the airport with a name board and a smile. From that moment, <strong>your only job is to be present.</strong> Every transfer, every booking, every early morning entrance ticket — handled. You just show up and experience.",
    feats: [
      { icon:'fas fa-user-tie', title:'Airport meet & greet',          sub:'Your guide is waiting from the first second you land'    },
      { icon:'fas fa-car',      title:'Private A/C vehicle throughout', sub:'Never share a vehicle or a guide with strangers'          },
      { icon:'fas fa-headset',  title:'24/7 support on-tour',          sub:'Real person, real answers — any hour, any situation'      },
    ],
    time1:{ icon:'fa-plane-arrival', text:'From airport to last day' },
    time2:{ icon:'fa-headset',       text:'24/7 support included'    },
    cta:  { icon:'fa-map-marked-alt', text:'Explore Destinations', href:'/destinations' },
    img:  'https://pixelceylontours.com/wp-content/uploads/2026/03/minneriya-national-park_processed.webp',
    imgFallback:'https://images.unsplash.com/photo-1594652634010-275456c808d0?w=720&auto=format&fit=crop&q=80',
    imgAlt:'Exploring Sri Lanka',
    badge:'Step 04', badgeStyle:{}, stepStyle:{},
    visTitle:'Sri Lanka Awaits You',
    vis:[{ icon:'fa-user-shield', text:'100% Private tour' },{ icon:'fa-map-marker-alt', text:'60+ destinations' }],
    pw:'80%', pwStyle:{},
    progLabel:'Step 4 / 5',
    float:{ type:'text', icoClass:'fas fa-map-marker-alt', label:"You're in Sri Lanka!", text:'Guide & vehicle ready · <strong style="color:#0e9aaa">Day 1 underway ✓</strong>' },
  },
  {
    label: ['Memories','Forever'],
    tag: { icon:'fa-star', text:'Step 05 of 05' },
    heading: ['Memories', '', 'Forever'],
    desc: "The tour ends but the relationship doesn't. We follow up to hear about your experience, <strong>welcome your honest review</strong>, and stay ready to help you plan your next chapter — whether that's returning to Sri Lanka or exploring somewhere new.",
    feats: [
      { icon:'fas fa-star',  title:'Share your story',    sub:'Your honest review helps future travellers find us'     },
      { icon:'fas fa-heart', title:'Join our travel family', sub:'Return guests get priority booking & exclusive deals' },
      { icon:'fas fa-globe', title:'Refer a friend',      sub:'Loved your trip? Share Pixel Ceylon — we\'ll thank you' },
    ],
    time1:{ icon:'fa-star',  text:'4.9★ average rating'  },
    time2:{ icon:'fa-users', text:'200+ happy travellers' },
    cta:  { icon:'fa-calendar-check', text:'Plan My Sri Lanka Trip', href:'/trip-planner' },
    img:  'https://pixelceylontours.com/wp-content/uploads/2026/03/pinnawala_processed.webp',
    imgFallback:'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=720&auto=format&fit=crop&q=80',
    imgAlt:'Memories from Sri Lanka',
    badge:'Complete ✓',
    badgeStyle:{},
    stepStyle:{ background:'rgba(245,166,35,.2)', borderColor:'rgba(245,166,35,.3)', color:'#f5a623' },
    visTitle:'Journey Complete — Memories Last Forever',
    vis:[{ icon:'fa-star', text:'Leave your review', iconStyle:{ color:'#f5a623' } },{ icon:'fa-redo', text:'Come back again' }],
    pw:'100%', pwStyle:{ background:'linear-gradient(90deg,#f5a623,#d9870c)' },
    progLabel:'Complete!',
    float:{ type:'text', icoClass:'fas fa-star', icoStyle:{ background:'rgba(245,166,35,.1)' }, icoIconStyle:{ color:'#f5a623' }, label:'Sarah left a review!', text:'"Absolutely unforgettable." · <strong style="color:#f5a623">5 stars ★★★★★</strong>' },
  },
];

/* ── Component ────────────────────────────────────────────────────────────── */
export default function HowItWorks() {
  const [current, setCurrent] = useState(0);
  const [progressKey, setProgressKey] = useState(0); // incremented to force progress bar re-mount
  const sectionRef  = useRef(null);
  const pausedRef   = useRef(false);
  const timerRef    = useRef(null);

  const goTo = useCallback((idx) => {
    setCurrent(prev => {
      if (idx === prev) return prev;
      setProgressKey(k => k + 1);
      return idx;
    });
  }, []);

  /* Auto-advance with IntersectionObserver */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const startAuto = () => {
      timerRef.current = setInterval(() => {
        if (!pausedRef.current) {
          setCurrent(prev => {
            setProgressKey(k => k + 1);
            return (prev + 1) % STEPS.length;
          });
        }
      }, 4000);
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !timerRef.current) startAuto();
        if (!e.isIntersecting && timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      });
    }, { threshold: 0.2 });

    io.observe(section);
    return () => { io.disconnect(); clearInterval(timerRef.current); };
  }, []);

  /* Pause on hover */
  const onEnter = () => { pausedRef.current = true;  };
  const onLeave = () => { pausedRef.current = false; };

  /* Keyboard navigation */
  useEffect(() => {
    const handler = e => {
      if (!sectionRef.current?.matches(':hover')) return;
      if (e.key === 'ArrowRight') goTo(Math.min(current + 1, STEPS.length - 1));
      if (e.key === 'ArrowLeft')  goTo(Math.max(current - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [current, goTo]);

  const step = STEPS[current];

  return (
    <section
      ref={sectionRef}
      className={styles.sec}
      id="how-it-works"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* BG */}
      <div className={styles.bgDots}  aria-hidden="true" />
      <div className={styles.bgTeal}  aria-hidden="true" />
      <div className={styles.bgAmber} aria-hidden="true" />

      {/* ── Header ── */}
      <div className={styles.head}>
        <div>
          <div className={styles.kicker}>
            How It Works <span className={styles.kickerPip} />
          </div>
          <h2 className={styles.h2}>
            Your Journey<br />Starts <span className={styles.h2Span}>Here</span>
          </h2>
          <p className={styles.sub}>
            From your very first message to your last day on the island — five simple steps, zero stress, total peace of mind.
          </p>
        </div>
        <div className={styles.timeBadge}>
          <div className={styles.timeIco}><i className="fas fa-clock" /></div>
          <div>
            <div className={styles.timeN}>48h</div>
            <div className={styles.timeL}>Free itinerary turnaround</div>
          </div>
        </div>
      </div>

      {/* ── Step progress track ── */}
      <div className={styles.track}>
        <div className={styles.trackBar}>
          {STEPS.map((s, i) => (
            <React.Fragment key={i}>
              <button
                className={`${styles.stepBtn} ${current === i ? styles.active : ''} ${i < current ? styles.done : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Step ${i+1}: ${s.label.join(' ')}`}
              >
                <div className={styles.stepCircle}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <i className={`fas fa-check ${styles.checkIcon}`} />
                </div>
                <div className={styles.stepLabel} dangerouslySetInnerHTML={{ __html: s.label.join('<br/>') }} />
              </button>
              {i < STEPS.length - 1 && (
                <div className={styles.connector}>
                  <div className={`${styles.connFill} ${i < current ? styles.active : ''}`} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Content panel ── */}
      <div className={styles.panels}>
        <div className={`${styles.panel} ${styles.visible}`}>
          {/* Panel left */}
          <div>
            <div className={styles.stepTag}>
              <i className={`fas ${step.tag.icon}`} /> {step.tag.text}
            </div>
            <h3 className={styles.panelH}>
              {step.heading[0]}<br />
              {step.heading[1]}<em className={styles.panelHem}>{step.heading[2]}</em>
            </h3>
            <p
              className={styles.panelDesc}
              dangerouslySetInnerHTML={{ __html: step.desc }}
            />
            <div className={styles.feats}>
              {step.feats.map((f, fi) => (
                <div key={fi} className={styles.feat}>
                  <div className={styles.featIco}><i className={f.icon} /></div>
                  <div>
                    <div className={styles.featTitle}>{f.title}</div>
                    <div className={styles.featSub}>{f.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.timeRow}>
              <div className={styles.timeTag}><i className={`fas ${step.time1.icon}`} /> {step.time1.text}</div>
              <div className={styles.timeTag2}><i className={`fas ${step.time2.icon}`} /> {step.time2.text}</div>
            </div>
            <a href={step.cta.href} className={styles.panelCta}>
              <i className={`fas ${step.cta.icon}`} /> {step.cta.text} <i className="fas fa-arrow-right" />
            </a>
          </div>

          {/* Panel right — visual card */}
          <div className={styles.panelRight}>
            <div className={styles.visCard}>
              <div className={styles.visImg}>
                <img
                  key={current}
                  src={step.img}
                  alt={step.imgAlt}
                  loading="lazy"
                  onError={e => { e.target.src = step.imgFallback; }}
                />
              </div>
              <div className={styles.visGrad} />
              <div className={styles.visBadge} style={step.badgeStyle}>{step.badge}</div>
              <div className={styles.visStepNum} style={step.stepStyle}>{current + 1}</div>
              <div className={styles.visBody}>
                <div className={styles.visTitle}>{step.visTitle}</div>
                <div className={styles.visMeta}>
                  {step.vis.map((v, vi) => (
                    <React.Fragment key={vi}>
                      <div className={styles.visMetaItem}>
                        <i className={`fas ${v.icon}`} style={v.iconStyle} /> {v.text}
                      </div>
                      {vi < step.vis.length - 1 && <div className={styles.visMetaSep} />}
                    </React.Fragment>
                  ))}
                </div>
                <div>
                  <div className={styles.visProgLabel}>
                    <span>Journey progress</span><span>{step.progLabel}</span>
                  </div>
                  <div className={styles.visProgTrack}>
                    <div
                      key={`prog-${current}-${progressKey}`}
                      className={styles.visProgFill}
                      style={{ '--pw': step.pw, ...step.pwStyle }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating mini card */}
            <div key={`float-${current}`} className={styles.floatCard}>
              <div className={styles.floatTop}>
                <div className={styles.floatIco} style={step.float.icoStyle}>
                  <i className={step.float.icoClass} style={step.float.icoIconStyle} />
                </div>
                <div className={styles.floatLabel}>{step.float.label}</div>
              </div>
              {step.float.type === 'dots' && (
                <div className={styles.floatDots}>
                  <span/><span/><span/>
                </div>
              )}
              <div
                className={styles.floatText}
                style={{ marginTop: step.float.type === 'dots' ? '.4rem' : 0 }}
                dangerouslySetInnerHTML={{ __html: step.float.text }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom trust strip ── */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <div className={styles.trustItems}>
            {[
              { icon:'fa-shield-alt', text:"No payment until you're happy" },
              { icon:'fa-clock',      text:'Itinerary in 48 hours'         },
              { icon:'fa-undo',       text:'Free cancellation'              },
              { icon:'fa-headset',    text:'24/7 on-tour support'           },
              { icon:'fa-star',       text:'4.9★ rated on Google'           },
            ].map((t, i, arr) => (
              <React.Fragment key={i}>
                <div className={styles.trustItem}>
                  <i className={`fas ${t.icon}`} />
                  <span className={styles.trustLabel}>{t.text}</span>
                </div>
                {i < arr.length - 1 && <div className={styles.trustSep} />}
              </React.Fragment>
            ))}
          </div>
          <Link to="/trip-planner" className={styles.startBtn}>
            <i className="fas fa-paper-plane" /> Start My Journey — It's Free <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
