import { Link } from 'react-router-dom';
import './footer.css';

/* ── TripAdvisor — uses FA4 class (fa fa-tripadvisor) loaded via CDN ── */
function TaIcon({ style }) {
  return <i className="fa fa-tripadvisor" style={style} />;
}

/* ── Ticker destinations ── */
const TICKS = [
  { n: 'Sigiriya Lion Rock',           p: 'Central Province' },
  { n: 'Yala National Park',           p: 'Southern Province' },
  { n: 'Nine Arches Bridge',           p: 'Ella · Uva Province' },
  { n: 'Galle Dutch Fort',             p: 'Southern Province' },
  { n: 'Temple of the Tooth',          p: 'Kandy · Hill Capital' },
  { n: 'Mirissa Beach',                p: 'Southern Province' },
  { n: 'Nuwara Eliya Tea Country',     p: 'Central Province' },
  { n: 'Dambulla Cave Temple',         p: 'Central Province' },
  { n: 'Arugam Bay',                   p: 'Eastern Province' },
  { n: 'Anuradhapura',                 p: 'North Central Province' },
  { n: 'Minneriya Elephant Gathering', p: 'North Central Province' },
  { n: "Horton Plains & World's End",  p: 'Central Province' },
];

/* ── Nav columns ── */
const EXPLORE = [
  { to: '/destinations', label: 'Destinations' },
  { to: '/tours',        label: 'Tour Packages' },
  { to: '/experiences',  label: 'Experiences' },
  { to: '/experiences',  label: 'Food & Culture' },
  { to: '/about',        label: 'How It Works' },
  { to: '/about',        label: 'Reviews' },
  { to: '/contact',      label: 'Plan My Trip' },
];
const DESTS = [
  'Sigiriya & Cultural Triangle',
  'Kandy & Highlands',
  'Ella & Nine Arches',
  'Yala Safari',
  'Mirissa & South Coast',
  'Galle Fort',
  'Nuwara Eliya Tea Country',
  'Arugam Bay',
];
const PLAN = [
  'Best Time to Visit',
  'Visa & Entry',
  'Climate Guide',
  'Packing Tips',
  'Budget Guide',
  'Travel Insurance',
  'FAQ',
  'Blog',
];

const TICKS_DOUBLED = [...TICKS, ...TICKS];

// Computed once at module load — never changes within a session
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <div className="footer-root">

      {/* ── HERO CTA ── */}
      <section className="pf">
        <div className="pf-wm" aria-hidden="true">Ceylon</div>
        <div className="wrap">
          <div className="pf-inner">

            <div className="pf-left">
              <div className="pf-ey">
                <div className="pf-ey-line" />
                <span className="pf-ey-txt">Begin Your Journey</span>
                <div className="pf-ey-dot" />
              </div>
              <h2 className="pf-h">
                Ready to Discover<br /><em>Sri Lanka's</em><br />Best-Kept Secrets?
              </h2>
              <p className="pf-sub">
                Tell us your dates and dreams — we'll craft a bespoke, fully private itinerary and send it to your inbox within 48 hours. No commitment. Completely free.
              </p>
              <div className="pf-stats">
                {[
                  ['4.9', '★', 'Rated on\nTripAdvisor'],
                  ['200', '+', 'Happy\nTravellers'],
                  ['48',  'h', 'Itinerary\nTurnaround'],
                  ['100', '%', 'Fully\nPrivate'],
                ].map(([n, u, l]) => (
                  <div className="pf-stat" key={l}>
                    <div className="pf-stat-n">{n}<span>{u}</span></div>
                    <div className="pf-stat-l">{l.split('\n').map((t, i) => <span key={i}>{t}{i === 0 && <br />}</span>)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pf-btns">
              <Link to="/contact" className="pf-btn">
                <i className="fas fa-calendar-check" /> Plan My Trip — Free
              </Link>
              <Link to="/tours" className="pf-ghost">
                <i className="fas fa-compass" /> Browse All Tours
              </Link>
              <div className="pf-trust">
                <div className="pf-tr"><i className="fas fa-check-circle" />Free itinerary</div>
                <div className="pf-tr"><i className="fas fa-check-circle" />No payment needed</div>
                <div className="pf-tr"><i className="fas fa-check-circle" />24 h reply</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── MAIN FOOTER ── */}
      <footer className="ft">
        <div className="ft-glow-a" aria-hidden="true" />
        <div className="ft-glow-b" aria-hidden="true" />

        {/* Ticker */}
        <div className="ft-ticker-wrap" aria-hidden="true">
          <div className="ft-ticker">
            {TICKS_DOUBLED.map((x, i) => (
              <span key={i} className="ft-ti">
                <i className="fas fa-map-marker-alt" />
                <span className="ft-ti-n">{x.n}</span>
                <span className="ft-ti-p">{x.p}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="wrap">
          <div className="ft-body">

            {/* COL 1 — Brand */}
            <div className="ft-col">
              <div className="ft-ch">Company</div>
              <img
                src="https://pixelceylontours.com/wp-content/uploads/2026/03/5-scaled.png"
                alt="Pixel Ceylon Tours"
                className="ft-logo-img"
              />
              <p className="ft-desc">
                A small, passionate team of Sri Lankans crafting private, unhurried journeys for the most extraordinary island on Earth.
              </p>
              <div className="ft-cts">
                <div className="ft-ct">
                  <div className="ft-ct-ic"><i className="fas fa-map-marker-alt" /></div>
                  <div>
                    <div className="ft-ct-l">Based in</div>
                    <div className="ft-ct-v">Colombo, Sri Lanka 🇱🇰</div>
                  </div>
                </div>
                <a href="mailto:info@pixelceylontours.com" className="ft-ct">
                  <div className="ft-ct-ic"><i className="fas fa-envelope" /></div>
                  <div>
                    <div className="ft-ct-l">Email</div>
                    <div className="ft-ct-v">info@pixelceylontours.com</div>
                  </div>
                </a>
                <a href="https://wa.me/94777273794" className="ft-ct" target="_blank" rel="noopener noreferrer">
                  <div className="ft-ct-ic"><i className="fab fa-whatsapp" /></div>
                  <div>
                    <div className="ft-ct-l">WhatsApp</div>
                    <div className="ft-ct-v">+94 77 727 3794</div>
                  </div>
                </a>
                <div className="ft-ct">
                  <div className="ft-ct-ic"><i className="fas fa-clock" /></div>
                  <div>
                    <div className="ft-ct-l">Response Time</div>
                    <div className="ft-ct-v">Within 24 h · 7 days a week</div>
                  </div>
                </div>
              </div>
              <div className="ft-socs">
                <a href="#" className="ft-soc fb" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                <a href="#" className="ft-soc ig" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="https://wa.me/94777273794" className="ft-soc wa" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" /></a>
                <a href="#" className="ft-soc yt" aria-label="YouTube"><i className="fab fa-youtube" /></a>
                <a href="#" className="ft-soc ta" aria-label="TripAdvisor"><TaIcon /></a>
              </div>
            </div>

            {/* COL 2 — Explore */}
            <div className="ft-col">
              <div className="ft-ch">Explore</div>
              <ul className="ft-nav">
                {EXPLORE.map((item, i) => (
                  <li key={i}><Link to={item.to}>{item.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* COL 3 — Destinations */}
            <div className="ft-col">
              <div className="ft-ch">Destinations</div>
              <ul className="ft-nav">
                {DESTS.map((d, i) => (
                  <li key={i}><Link to="/destinations">{d}</Link></li>
                ))}
              </ul>
            </div>

            {/* COL 4 — Plan */}
            <div className="ft-col">
              <div className="ft-ch">Plan &amp; Info</div>
              <ul className="ft-nav">
                {PLAN.map((p, i) => (
                  <li key={i}><a href="#">{p}</a></li>
                ))}
              </ul>
            </div>

            {/* COL 5 — Ratings */}
            <div className="ft-col">
              <div className="ft-ch">Our Promise</div>
              <div className="ft-ratings">

                {/* TripAdvisor */}
                <div className="ft-rcard ta">
                  <div className="ft-ric" style={{ background: 'rgba(52,224,161,.1)', color: '#34e0a1' }}>
                    <TaIcon />
                  </div>
                  <div>
                    <div className="ft-rnum">5.0</div>
                    <div className="ft-rstars">{[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}</div>
                    <div className="ft-rtxt">Certificate of Excellence</div>
                  </div>
                </div>

                {/* Google */}
                <div className="ft-rcard go">
                  <div className="ft-ric" style={{ background: 'rgba(66,133,244,.1)' }}>
                    <i className="fab fa-google" style={{ color: '#4285f4' }} />
                  </div>
                  <div>
                    <div className="ft-rnum">4.9</div>
                    <div className="ft-rstars">
                      {[...Array(4)].map((_, i) => <i key={i} className="fas fa-star" />)}
                      <i className="fas fa-star-half-alt" />
                    </div>
                    <div className="ft-rtxt">128 verified reviews</div>
                  </div>
                </div>

                {/* Eco */}
                <div className="ft-rcard ec">
                  <div className="ft-ric" style={{ background: 'rgba(45,184,122,.1)' }}>
                    <i className="fas fa-leaf" style={{ color: '#2db87a' }} />
                  </div>
                  <div>
                    <div className="ft-rnum">100%</div>
                    <div className="ft-rtxt">Responsible &amp; sustainable travel</div>
                  </div>
                </div>

                {/* Badge */}
                <div className="ft-badge">
                  <div className="ft-badge-ic"><i className="fas fa-user-shield" /></div>
                  <div>
                    <div className="ft-badge-n">Always Private &amp; Bespoke</div>
                    <div className="ft-badge-s">No shared groups, ever. Just you.</div>
                  </div>
                </div>

              </div>
            </div>

          </div>{/* /.ft-body */}

          {/* Stats bar */}
          <div className="ft-stats">
            <div className="ft-stats-inner">
              {[
                { n: '4.9', u: '★', l: 'Average across all platforms',      src: <><TaIcon /> TripAdvisor · <i className="fab fa-google" /> Google</> },
                { n: '200', u: '+', l: 'Happy travellers · 32 countries',    src: <><i className="fas fa-globe" /> Since 2019</> },
                { n: '48',  u: 'h', l: 'Bespoke itinerary in your inbox',    src: <><i className="fas fa-bolt" /> Free, no commitment</> },
                { n: '100', u: '%', l: 'Private tours — no groups, ever',    src: <><i className="fas fa-user-shield" /> Always bespoke</> },
              ].map((s, i) => (
                <div className="ft-stat2" key={i}>
                  <div className="ft-snum">{s.n}<span className="u">{s.u}</span></div>
                  <div>
                    <div className="ft-slbl">{s.l}</div>
                    <div className="ft-ssrc">{s.src}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="ft-bot">
            <div className="ft-bot-inner">
              <div className="ft-bot-logo">
                <div className="ft-bot-logo-mark"><i className="fas fa-compass" /></div>
                <span className="ft-bot-logo-name">Pixel <span>Ceylon</span> Tours</span>
              </div>
              <div className="ft-copy">
                © {CURRENT_YEAR}&nbsp;
                <a href="https://www.facebook.com/profile.php?id=61567913782607&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">Codewave Innovations</a>
                &nbsp;·&nbsp; All rights reserved.
              </div>
              <div className="ft-legal">
                <a href="#">Privacy Policy</a>
                <div className="ft-legal-sep" />
                <a href="#">Terms of Service</a>
                <div className="ft-legal-sep" />
                <a href="#">Cancellation Policy</a>
                <div className="ft-legal-sep" />
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>

        </div>{/* /.wrap */}
      </footer>
    </div>
  );
}
