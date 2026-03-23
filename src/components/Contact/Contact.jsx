import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { buildContactStaffHtml } from '../../utils/tripEmail';
import './contact.css';

/* ── Pixel cluster helper ── */
const PALETTE = ['#12c8d8', '#0e9aaa', '#f5a623', 'transparent', '#0e9aaa', 'transparent', '#12c8d8'];
function PixelCluster({ style, cols, rows }) {
  const cells = Array.from({ length: cols * rows }, (_, i) => i);
  return (
    <div className="pct-px-cluster" style={{ ...style, gridTemplateColumns: `repeat(${cols}, 8px)`, gridTemplateRows: `repeat(${rows}, 8px)` }}>
      {cells.map(i => <span key={i} style={{ width: 8, height: 8, background: PALETTE[i % PALETTE.length] }} />)}
    </div>
  );
}

/* ── Trip types ── */
const TRIP_TYPES = [
  { type: 'bespoke',    icon: 'fa-map',     label: 'Bespoke Trip' },
  { type: 'experience', icon: 'fa-compass', label: 'Day Experience' },
  { type: 'honeymoon',  icon: 'fa-heart',   label: 'Honeymoon' },
  { type: 'family',     icon: 'fa-users',   label: 'Family Tour' },
  { type: 'wildlife',   icon: 'fa-paw',     label: 'Wildlife Safari' },
  { type: 'wellness',   icon: 'fa-spa',     label: 'Wellness' },
];

/* ── Info rows ── */
const INFO_ROWS = [
  { icon: 'fab fa-whatsapp', label: 'WhatsApp (Fastest)', value: <a href="https://wa.me/94777273794" target="_blank" rel="noopener noreferrer">+94 77 727 3794</a> },
  { icon: 'fas fa-envelope',     label: 'Email',            value: <a href="mailto:info@pixelceylontours.com">info@pixelceylontours.com</a> },
  { icon: 'fas fa-map-marker-alt', label: 'Based In',       value: 'Colombo, Sri Lanka 🇱🇰' },
  { icon: 'fas fa-clock',          label: 'Operating Hours', value: 'Mon – Sun · 8:00 AM – 9:00 PM IST' },
];

/* ── Validation ── */
function validate(fields) {
  const errors = {};
  if (!fields.name || fields.name.trim().length < 2)          errors.name = true;
  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = true;
  if (!fields.message || fields.message.trim().length < 10)  errors.message = true;
  return errors;
}

// Rate-limit: minimum ms between form submissions
const SUBMIT_COOLDOWN_MS = 60_000;

export default function Contact() {
  const [tripType, setTripType] = useState('bespoke');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const nameRef    = useRef();
  const emailRef   = useRef();
  const phoneRef   = useRef();
  const paxRef     = useRef();
  const arriveRef  = useRef();
  const durRef     = useRef();
  const messageRef = useRef();
  const lastSubmitRef = useRef(0);

  /* Set min date to today */
  useEffect(() => {
    if (arriveRef.current) {
      arriveRef.current.min = new Date().toISOString().split('T')[0];
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Rate limiting
    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      const remaining = Math.ceil((SUBMIT_COOLDOWN_MS - (now - lastSubmitRef.current)) / 1000);
      alert(`Please wait ${remaining} seconds before submitting again.`);
      return;
    }

    const fields = {
      name:    nameRef.current?.value,
      email:   emailRef.current?.value,
      message: messageRef.current?.value,
    };
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errs).length) return;

    setSubmitting(true);

    const d       = new Date();
    const dateStr = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const refYear = d.getFullYear();

    const data = {
      name:        nameRef.current.value.trim(),
      email:       emailRef.current.value.trim(),
      phone:       phoneRef.current?.value.trim() || '',
      pax:         paxRef.current?.value           || '',
      arrivalDate: arriveRef.current?.value        || '',
      duration:    durRef.current?.value           || '',
      tripType,
      message:     messageRef.current.value.trim(),
      dateStr,
      refYear,
    };

    const EJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const EJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const EJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    try {
      await emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID, {
        to_email:  'info@pixelceylontours.com',
        subject:   `New Contact Enquiry — ${data.name} · ${data.tripType}`,
        html_body: buildContactStaffHtml(data),
        from_name: data.name,
        reply_to:  data.email,
      }, { publicKey: EJS_PUBLIC_KEY });

      lastSubmitRef.current = Date.now();
      setSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setSubmitting(false);
      alert('There was an error sending your message. Please email us directly at info@pixelceylontours.com');
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setTouched({});
    setTripType('bespoke');
    [nameRef, emailRef, phoneRef, paxRef, arriveRef, durRef, messageRef].forEach(r => {
      if (r.current) r.current.value = '';
    });
  };

  const fieldCls = (key) => `pct-fi${errors[key] && touched[key] ? ' pct-err' : ''}`;
  const fgCls    = (key) => `pct-fg${errors[key] && touched[key] ? ' pct-has-err' : ''}`;
  const touch    = (key) => () => setTouched(t => ({ ...t, [key]: true }));

  return (
    <section className="pct-contact-wrap">

      {/* Background */}
      <div className="pct-bg">
        <div className="pct-bg-grid" />
        <div className="pct-bg-scan" />
        <PixelCluster style={{ top: '8%', left: '2%' }}   cols={4} rows={4} />
        <PixelCluster style={{ bottom: '12%', right: '3%' }} cols={5} rows={5} />
        <PixelCluster style={{ top: '45%', left: '.5%' }}  cols={3} rows={6} />
      </div>

      {/* Page */}
      <div className="pct-page">

        {/* Eyebrow */}
        <div className="pct-eyebrow">
          <div className="pct-eyebrow-line" />
          <div className="pct-eyebrow-txt">Get In Touch</div>
          <div className="pct-eyebrow-pip" />
        </div>

        {/* Hero text */}
        <div className="pct-hero-txt">
          <h1>Let&apos;s Build Your<br /><span className="pct-amber">Sri Lanka</span> <span className="pct-amber">Story.</span></h1>
          <p>Tell us your dream — a private safari at dawn, a cooking class with a village family, or a full 14-day bespoke itinerary. We respond within 48 hours, completely free.</p>
        </div>

        {/* Quick pills */}
        <div className="pct-qpills">
          <a href="https://wa.me/94777273794" className="pct-qpill pct-amber-pill" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp" /> Chat on WhatsApp
          </a>
          <a href="mailto:info@pixelceylontours.com" className="pct-qpill">
            <i className="fas fa-envelope" /> Send an Email
          </a>
          <a href="tel:+94777273794" className="pct-qpill">
            <i className="fas fa-phone" /> Call Us
          </a>
          <div className="pct-qpill" style={{ cursor: 'default' }}>
            <i className="fas fa-clock" /><span>Mon–Sun · 8 AM – 9 PM IST</span>
          </div>
        </div>

        {/* Main grid */}
        <div className="pct-grid">

          {/* ── LEFT ── */}
          <div className="pct-left">

            <div className="pct-info-card">
              <div className="pct-info-tagline">Private. Bespoke.<br /><span>Unforgettable.</span></div>
              <p className="pct-info-sub">Every experience we offer is fully private — no groups, no strangers. Just you, expert local guides, and the real Sri Lanka.</p>
              <div className="pct-info-rows">
                {INFO_ROWS.map((row, i) => (
                  <div key={i} className="pct-info-row">
                    <div className="pct-row-icon"><i className={row.icon} /></div>
                    <div className="pct-row-txt">
                      <span className="pct-row-lbl">{row.label}</span>
                      <span className="pct-row-val">{row.value}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pct-avail">
                <div className="pct-avail-dot" />
                <div className="pct-avail-txt">We&apos;re <strong>online now</strong> and ready to help plan your trip</div>
              </div>
            </div>

            <div className="pct-promise">
              <div className="pct-promise-icon"><i className="fas fa-bolt" /></div>
              <div className="pct-promise-txt">
                <strong>48-Hour Itinerary Promise</strong>
                <span>Send us your ideas and we&apos;ll build a full, personalised Sri Lanka itinerary within 48 hours — completely free, zero obligation.</span>
              </div>
            </div>

            <div className="pct-social-strip">
              <div className="pct-social-lbl">Follow our journey</div>
              <div className="pct-social-icons">
                {/* Update these hrefs with your real social profile URLs */}
                <a href="https://www.instagram.com/pixelceylontours" className="pct-soc" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
                <a href="https://www.facebook.com/pixelceylontours" className="pct-soc" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" /></a>
                <a href="https://wa.me/94777273794" className="pct-soc pct-wa" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" /></a>
                <a href="https://www.tripadvisor.com/pixelceylontours" className="pct-soc" aria-label="TripAdvisor" target="_blank" rel="noopener noreferrer"><i className="fab fa-tripadvisor" /></a>
              </div>
            </div>

          </div>

          {/* ── RIGHT ── */}
          <div className="pct-form-card">

            {/* Success overlay */}
            <div className={`pct-success-overlay${submitted ? ' show' : ''}`}>
              <div className="pct-success-icon"><i className="fas fa-paper-plane" /></div>
              <h2 className="pct-success-h">Message Sent!</h2>
              <p className="pct-success-p">We&apos;ve received your enquiry and will get back to you within 48 hours with a personalised itinerary. Check your email too!</p>
              <button className="pct-btn-reset" onClick={handleReset}>
                <i className="fas fa-arrow-left" /> Send Another
              </button>
            </div>

            <div className="pct-form-head">
              <div className="pct-kicker">Plan Your Trip</div>
              <h2>Start Your<br />Enquiry</h2>
              <p>Fill in a few details and we&apos;ll craft something extraordinary for you.</p>
            </div>

            {/* Trip type selector */}
            <div className="pct-trip-types">
              {TRIP_TYPES.map(tt => (
                <div
                  key={tt.type}
                  className={`pct-tt${tripType === tt.type ? ' on' : ''}`}
                  onClick={() => setTripType(tt.type)}
                >
                  <i className={`fas ${tt.icon}`} />{tt.label}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate>

              <div className="pct-frow">
                <div className={fgCls('name')}>
                  <label>Full Name <span>*</span></label>
                  <input ref={nameRef} className={fieldCls('name')} type="text" placeholder="e.g. Sarah & James" onBlur={touch('name')} />
                  <span className="pct-err-msg">Please enter your name</span>
                </div>
                <div className={fgCls('email')}>
                  <label>Email Address <span>*</span></label>
                  <input ref={emailRef} className={fieldCls('email')} type="email" placeholder="you@example.com" onBlur={touch('email')} />
                  <span className="pct-err-msg">Please enter a valid email</span>
                </div>
              </div>

              <div className="pct-frow">
                <div className="pct-fg">
                  <label>WhatsApp / Phone</label>
                  <input ref={phoneRef} className="pct-fi" type="tel" placeholder="+1 234 567 8900" />
                </div>
                <div className="pct-fg">
                  <label>Number of Travellers</label>
                  <select ref={paxRef} className="pct-fsel">
                    <option value="">Select…</option>
                    <option>1 (Solo)</option>
                    <option>2 (Couple)</option>
                    <option>3–4</option>
                    <option>5–8</option>
                    <option>9+ (Group)</option>
                  </select>
                </div>
              </div>

              <div className="pct-frow">
                <div className="pct-fg">
                  <label>Arrival Date</label>
                  <div className="pct-date-wrap">
                    <input ref={arriveRef} className="pct-fi" type="date" />
                    <i className="fas fa-calendar-alt" />
                  </div>
                </div>
                <div className="pct-fg">
                  <label>Trip Duration</label>
                  <select ref={durRef} className="pct-fsel">
                    <option value="">Select…</option>
                    <option>1–3 days</option>
                    <option>4–7 days</option>
                    <option>8–10 days</option>
                    <option>11–14 days</option>
                    <option>14+ days</option>
                  </select>
                </div>
              </div>

              <div className="pct-frow pct-solo">
                <div className={fgCls('message')}>
                  <label>Tell Us Your Dream <span>*</span></label>
                  <textarea ref={messageRef} className={`pct-fta${errors.message && touched.message ? ' pct-err' : ''}`}
                    placeholder="e.g. We'd love a mix of wildlife and beaches, preferably staying in boutique jungle villas. We're celebrating our 10th anniversary and want something truly special…"
                    onBlur={touch('message')}
                  />
                  <span className="pct-err-msg">Please tell us a bit about your dream trip</span>
                </div>
              </div>

              <div className="pct-form-footer">
                <div className="pct-form-note"><i className="fas fa-lock" />Your details are kept private and never shared. No spam, ever.</div>
                <button type="submit" className="pct-btn-submit" disabled={submitting}>
                  {submitting
                    ? <><i className="fas fa-spinner fa-spin" /> Sending…</>
                    : <><i className="fas fa-paper-plane" /> Send My Enquiry</>
                  }
                </button>
              </div>

            </form>

            <a href="https://wa.me/94777273794" className="pct-wa-bar" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp pct-wa-icon" />
              <div className="pct-wa-txt">
                <strong>Prefer WhatsApp?</strong>
                <span>Chat with us directly — we reply within minutes</span>
              </div>
              <i className="fas fa-arrow-right pct-wa-arrow" />
            </a>

          </div>
        </div>

        {/* Stats bar */}
        <div className="pct-stats-bar">
          {[['22+', 'Curated Experiences'], ['4.9★', 'Google Rating'], ['100%', 'Private Tours'], ['32+', 'Countries Served']].map(([n, l]) => {
            const num    = n.replace(/[^0-9.]/g, '');
            const suffix = n.replace(/[0-9.]/g, '');
            return (
              <div key={l} className="pct-stat">
                <div className="pct-stat-n">{num}<span>{suffix}</span></div>
                <div className="pct-stat-l">{l}</div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
