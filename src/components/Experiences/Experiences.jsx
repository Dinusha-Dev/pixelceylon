import { useState } from 'react';
import './experiences.css';

/* ── Data ── */
const GRID1 = [
  { cat:'wildlife', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp', alt:'Yala Safari', catColor:'rgba(30,181,119,.88)', catIcon:'fa-paw', catLabel:'Wildlife', duration:'4–5 hrs', title:'Yala Leopard Safari', desc:'The world\'s highest density of wild leopards. Track big cats, elephants, sloth bears and crocodiles in a private 4×4 with a specialist wildlife guide.', region:'Southern Province', meta2Icon:'fa-car-side', meta2:'Private jeep', linkColor:'var(--wildlife)', badge:'Top rated', badgeIcon:'fa-star', stripeColor:'var(--wildlife)' },
  { cat:'culture', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/kandyan-dance.webp', alt:'Kandyan Dance', catColor:'rgba(180,140,245,.88)', catIcon:'fa-music', catLabel:'Culture', duration:'1.5 hrs', title:'Kandyan Cultural Dance Show', desc:'Fire-walkers, acrobats and swirling dancers perform an electrifying evening show — one of Sri Lanka\'s most celebrated living traditions.', region:'Kandy', meta2Icon:'fa-moon', meta2:'Every evening', linkColor:'var(--culture)', badge:'Must-see', badgeIcon:'fa-star', stripeColor:'var(--culture)' },
  { cat:'wildlife', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/whale-watching.webp', alt:'Blue Whale', catColor:'rgba(14,154,170,.9)', catIcon:'fa-water', catLabel:'Wildlife', duration:'6–7 hrs', title:'Blue Whale Watching', desc:'Mirissa is one of the world\'s best spots for blue whales. Pre-dawn catamaran with high encounter rates — the largest creature on Earth.', region:'Mirissa, South', meta2Icon:'fa-calendar-alt', meta2:'Nov–Apr', linkColor:'var(--beach)', badge:'Bucket list', badgeIcon:'fa-heart', stripeColor:'var(--beach)' },
  { cat:'adventure', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp', alt:'Ella Rock Hike', catColor:'rgba(245,166,35,.92)', catIcon:'fa-mountain', catLabel:'Adventure', duration:'5–6 hrs', title:'Ella Rock Sunrise Hike', desc:'Set off before 4 AM and reach the summit as gold light floods the hill country — Nine Arches Bridge, mist-wrapped peaks and blue sky to the horizon.', region:'Ella, Uva', meta2Icon:'fa-sun', meta2:'Depart 4:30 AM', linkColor:'var(--adventure)', badge:'Challenging', badgeIcon:'fa-fire', stripeColor:'var(--adventure)' },
  { cat:'scenic', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/nuwarad-eliya-scaled.webp', alt:'Tea Plantation', catColor:'rgba(14,154,170,.9)', catIcon:'fa-leaf', catLabel:'Scenic', duration:'3–4 hrs', title:'Tea Plantation Walk & Factory Tour', desc:'Walk emerald hillsides with a working tea picker, learn the full leaf-to-cup process, and finish with a multi-variety tasting in a historic factory.', region:'Nuwara Eliya', meta2Icon:'fa-mountain', meta2:'1,800m elev.', linkColor:'var(--scenic)', badge:'Popular', badgeIcon:'fa-star', stripeColor:'var(--scenic)' },
  { cat:'food', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/cooking-class.webp', alt:'Cooking Class', catColor:'rgba(232,120,77,.92)', catIcon:'fa-utensils', catLabel:'Food', duration:'3 hrs', title:'Sri Lankan Cooking Class', desc:'Cook a full spread beside a local family — coconut milk curries, tempering spices, string hoppers — and eat everything you make for lunch.', region:'Colombo / Kandy', meta2Icon:'fa-users', meta2:'Max 8 guests', linkColor:'var(--food)', badge:'Fan fave', badgeIcon:'fa-star', stripeColor:'var(--food)' },
  { cat:'heritage', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-Dutch-Fort_processed.webp', alt:'Galle Fort', catColor:'rgba(201,162,39,.92)', catIcon:'fa-scroll', catLabel:'Heritage', duration:'2–3 hrs', title:'Galle Fort Heritage Walk', desc:'Walk the 17th-century Dutch ramparts, explore cobbled colonial lanes, hidden boutiques and the lighthouse as the Indian Ocean glows gold at sunset.', region:'Galle, South', meta2Icon:'fa-scroll', meta2:'UNESCO Site', linkColor:'var(--heritage)', badge:'Iconic', badgeIcon:'fa-star', stripeColor:'var(--heritage)' },
  { cat:'scenic', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp', alt:'Nine Arches Bridge', catColor:'rgba(14,154,170,.9)', catIcon:'fa-camera', catLabel:'Scenic', duration:'2 hrs', title:'Nine Arches Bridge at Dawn', desc:'Sri Lanka\'s most photographed bridge emerging from mountain mist as the blue toy train crosses — perfectly timed with our local schedule knowledge.', region:'Ella, Uva', meta2Icon:'fa-train', meta2:'Train-timed', linkColor:'var(--scenic)', badge:'Insta-iconic', badgeIcon:'fa-camera', stripeColor:'var(--scenic)' },
  { cat:'wellness', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/ayurweda.webp', alt:'Ayurveda', catColor:'rgba(139,191,60,.92)', catIcon:'fa-spa', catLabel:'Wellness', duration:'Half day', title:'Ayurvedic Wellness Experience', desc:'A registered Ayurvedic physician consults, then an hour of warm herbal oil treatment in a rural retreat — deeply restoring, completely authentic.', region:'Hill Country', meta2Icon:'fa-certificate', meta2:'Certified docs', linkColor:'var(--wellness)', badge:'Rejuvenating', badgeIcon:'fa-heart', stripeColor:'var(--wellness)' },
  { cat:'scenic', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Central-Highlands-of-Sri-Lanka_processed.webp', alt:'Scenic Train', catColor:'rgba(14,154,170,.9)', catIcon:'fa-train', catLabel:'Scenic', duration:'7 hrs', title:'Kandy–Ella Scenic Train', desc:'Voted one of the world\'s most beautiful rail journeys. Sit in an open door as the train winds through waterfalls, tea estates and misty mountain tunnels.', region:'Central Province', meta2Icon:'fa-ticket-alt', meta2:'Pre-booked', linkColor:'var(--scenic)', badge:'World-class', badgeIcon:'fa-globe', stripeColor:'var(--scenic)' },
  { cat:'adventure', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/rafting.webp', alt:'Rafting', catColor:'rgba(245,166,35,.92)', catIcon:'fa-water', catLabel:'Adventure', duration:'3 hrs', title:'White-Water Rafting, Kithulgala', desc:'Crash through Grade 3–4 rapids on the Kelani River — the filming location of The Bridge on the River Kwai — surrounded by dense jungle and adrenaline.', region:'Kithulgala', meta2Icon:'fa-bolt', meta2:'Thrilling', linkColor:'var(--adventure)', badge:'Adrenaline', badgeIcon:'fa-bolt', stripeColor:'var(--adventure)' },
  { cat:'food', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/street-food.webp', alt:'Street Food Tour', catColor:'rgba(232,120,77,.92)', catIcon:'fa-utensils', catLabel:'Food', duration:'4 hrs', title:'Colombo Street Food & Tuk-Tuk Tour', desc:'Zip through Pettah Market, eat hoppers at a famous local stall, spot street art in Colombo 7 and end with sunset cocktails on a rooftop terrace.', region:'Colombo City', meta2Icon:'fa-clock', meta2:'Afternoon + eve', linkColor:'var(--food)', badge:'City fave', badgeIcon:'fa-star', stripeColor:'var(--food)' },
];

const GRID2 = [
  { cat:'wildlife', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Sinharaja-Forest_processed.webp', alt:'Sinharaja', catColor:'rgba(30,181,119,.88)', catIcon:'fa-tree', catLabel:'Wildlife', duration:'Full day', title:'Sinharaja Rainforest Trek', desc:'Sri Lanka\'s last primary rainforest — endemic birds found nowhere on Earth. Trek triple canopy with specialist birding guides in a UNESCO biosphere reserve.', region:'Sabaragamuwa', meta2Icon:'fa-binoculars', meta2:'Birding paradise', linkColor:'var(--wildlife)', badge:'UNESCO', badgeIcon:'fa-scroll', stripeColor:'var(--wildlife)' },
  { cat:'beach', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/negambo-beach_processed.webp', alt:'Beach Hopping', catColor:'rgba(14,154,170,.9)', catIcon:'fa-umbrella-beach', catLabel:'Beach', duration:'Full day', title:'South Coast Beach Hopping', desc:'Rope-swings at Dalawella, jungle-fringed Jungle Beach, sea turtles at Rekawa — a full private day along the most beautiful coastline in the island.', region:'Unawatuna–Tangalle', meta2Icon:'fa-car', meta2:'Private vehicle', linkColor:'var(--beach)', badge:'Sun & sea', badgeIcon:'fa-water', stripeColor:'var(--beach)' },
  { cat:'heritage', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/dambulla-cave-temple_processed.webp', alt:'Dambulla Cave', catColor:'rgba(201,162,39,.92)', catIcon:'fa-dharmachakra', catLabel:'Heritage', duration:'2–3 hrs', title:'Dambulla Cave Temple', desc:'Five cave temples carved with 153 gilded Buddhas and 2,100 sq metres of ancient murals — a UNESCO site best experienced in rare silence.', region:'Cultural Triangle', meta2Icon:'fa-scroll', meta2:'UNESCO Site', linkColor:'var(--heritage)', badge:'Sacred', badgeIcon:'fa-pray', stripeColor:'var(--heritage)' },
  { cat:'beach', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/cataraman-sunset.webp', alt:'Catamaran Sunset', catColor:'rgba(14,154,170,.9)', catIcon:'fa-ship', catLabel:'Beach', duration:'2–3 hrs', title:'Private Sunset Catamaran Cruise', desc:'Chartered for you alone — sundowners, dolphins playing at the bow and Sri Lanka\'s legendary Indian Ocean sunset turning sky amber, pink and violet.', region:'Mirissa / Tangalle', meta2Icon:'fa-user-shield', meta2:'Fully private', linkColor:'var(--beach)', badge:'Romantic', badgeIcon:'fa-heart', stripeColor:'var(--beach)' },
  { cat:'culture', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/temple-of-tooth_processed.webp', alt:'Temple of the Tooth', catColor:'rgba(180,140,245,.88)', catIcon:'fa-place-of-worship', catLabel:'Culture', duration:'2 hrs', title:'Temple of the Tooth Relic', desc:'Sri Lanka\'s most sacred Buddhist temple holds a relic of the Buddha himself. Visit during the puja ceremony as bells, drums and incense fill the gilded halls.', region:'Kandy', meta2Icon:'fa-scroll', meta2:'UNESCO Site', linkColor:'var(--culture)', badge:'Sacred', badgeIcon:'fa-pray', stripeColor:'var(--culture)' },
  { cat:'culture', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya-village-cyling_processed.webp', alt:'Village Cycling', catColor:'rgba(180,140,245,.88)', catIcon:'fa-bicycle', catLabel:'Culture', duration:'4 hrs', title:'Village Life Cycling Tour', desc:'Pedal past paddy fields, meet a toddy tapper, share tea with a village family and visit a batik workshop — unhurried and deeply real Sri Lanka.', region:'Kandy surrounds', meta2Icon:'fa-bicycle', meta2:'Flat, easy', linkColor:'var(--culture)', badge:'Authentic', badgeIcon:'fa-leaf', stripeColor:'var(--culture)' },
  { cat:'adventure', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/piduruthalagala_converted-scaled.webp', alt:'Pidurangala', catColor:'rgba(245,166,35,.92)', catIcon:'fa-mountain', catLabel:'Adventure', duration:'3 hrs', title:'Pidurangala Rock Climb', desc:'The secret alternative to Sigiriya — boulder scramble through a cave monastery to a summit with Lion Rock filling your entire field of view. No queues.', region:'Sigiriya Area', meta2Icon:'fa-exclamation-circle', meta2:'Moderate', linkColor:'var(--adventure)', badge:'Hidden gem', badgeIcon:'fa-gem', stripeColor:'var(--adventure)' },
  { cat:'scenic', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/botnical-garden.webp', alt:'Botanical Garden', catColor:'rgba(14,154,170,.9)', catIcon:'fa-seedling', catLabel:'Scenic', duration:'2–3 hrs', title:'Peradeniya Botanical Garden', desc:'147 acres of living wonder — 4,000+ plant species including a Java fig older than the British Empire, rare orchids, spices and a towering avenue of royal palms.', region:'Kandy', meta2Icon:'fa-leaf', meta2:'4,000+ species', linkColor:'var(--scenic)', badge:'Peaceful', badgeIcon:'fa-tree', stripeColor:'var(--scenic)' },
  { cat:'wellness', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/meditatuion.webp', alt:'Meditation', catColor:'rgba(139,191,60,.92)', catIcon:'fa-om', catLabel:'Wellness', duration:'Full day', title:'Mindfulness & Meditation Retreat', desc:'A full-day guided retreat at a forest monastery — morning meditation, mindful walking, vegetarian lunch with monks, and a silent evening sitting by candlelight.', region:'Kandy / Hill Country', meta2Icon:'fa-moon', meta2:'Full day', linkColor:'var(--wellness)', badge:'Soulful', badgeIcon:'fa-peace', stripeColor:'var(--wellness)' },
  { cat:'wildlife', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp', alt:'Wilpattu Safari', catColor:'rgba(30,181,119,.88)', catIcon:'fa-paw', catLabel:'Wildlife', duration:'Full day', title:'Wilpattu Safari Experience', desc:'Sri Lanka\'s largest and least-crowded national park — wild elephants, leopards, 200+ birds in pristine, rarely-visited wilderness with no tourist rush.', region:'Wilpattu, North', meta2Icon:'fa-leaf', meta2:'Eco-responsible', linkColor:'var(--wildlife)', badge:'Off-path', badgeIcon:'fa-tree', stripeColor:'var(--wildlife)' },
  { cat:'food', img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=80', alt:'Fine Dining', catColor:'rgba(232,120,77,.92)', catIcon:'fa-wine-glass-alt', catLabel:'Food', duration:'Eve only', title:'Private Chef Dinner Experience', desc:'A renowned local chef prepares a multi-course private dinner at a cliffside villa — pairing Sri Lankan fusion flavours with sunset views over the Indian Ocean.', region:'Galle / Mirissa', meta2Icon:'fa-star', meta2:"Chef's table", linkColor:'var(--food)', badge:'Luxury', badgeIcon:'fa-heart', stripeColor:'var(--food)' },
  { cat:'heritage', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/polonnaruwa_processed.webp', alt:'Polonnaruwa', catColor:'rgba(201,162,39,.92)', catIcon:'fa-monument', catLabel:'Heritage', duration:'Full day', title:'Polonnaruwa Ancient City by Bicycle', desc:'Cycle through the 12th-century royal capital — giant Buddha statues, moonstone staircases, royal bathhouses and a 1,000-year-old irrigation tank.', region:'Cultural Triangle', meta2Icon:'fa-scroll', meta2:'UNESCO Site', linkColor:'var(--heritage)', badge:'Active', badgeIcon:'fa-bicycle', stripeColor:'var(--heritage)' },
];

const FILTERS = [
  { cat:'all', icon:'fa-globe', label:'All' },
  { cat:'wildlife', icon:'fa-paw', label:'Wildlife' },
  { cat:'culture', icon:'fa-music', label:'Culture' },
  { cat:'beach', icon:'fa-umbrella-beach', label:'Beach & Sea' },
  { cat:'adventure', icon:'fa-mountain', label:'Adventure' },
  { cat:'food', icon:'fa-utensils', label:'Food & Drink' },
  { cat:'wellness', icon:'fa-spa', label:'Wellness' },
  { cat:'scenic', icon:'fa-train', label:'Scenic' },
  { cat:'heritage', icon:'fa-scroll', label:'Heritage' },
];

function XpCard({ card, hidden }) {
  const [saved, setSaved] = useState(false);
  const [popping, setPopping] = useState(false);

  const toggleSave = (e) => {
    e.stopPropagation();
    setSaved(s => !s);
    setPopping(true);
    setTimeout(() => setPopping(false), 350);
  };

  const cls = ['xp-card', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');

  return (
    <div className={cls} data-cat={card.cat}>
      <div className="xp-card__image">
        <img src={card.img} alt={card.alt} />
        <div className="xp-card__gradient" />
        <div className="xp-card__cat-tag" style={{ background: card.catColor }}>
          <i className={`fas ${card.catIcon}`} />{card.catLabel}
        </div>
        <div className="xp-card__duration">{card.duration}</div>
        <button
          className={`xp-card__save${saved ? ' is-saved' : ''}${popping ? ' pop' : ''}`}
          aria-label="Save experience"
          onClick={toggleSave}
        >
          <i className="fas fa-heart" />
        </button>
      </div>
      <div className="xp-card__body">
        <div className="xp-card__stripe" style={{ background: card.stripeColor }} />
        <h3 className="xp-card__title">{card.title}</h3>
        <p className="xp-card__desc">{card.desc}</p>
        <div className="xp-card__meta">
          <div className="xp-card__meta-item"><i className="fas fa-map-marker-alt" />{card.region}</div>
          <div className="xp-card__meta-item"><i className={`fas ${card.meta2Icon}`} />{card.meta2}</div>
        </div>
        <div className="xp-card__footer">
          <a href="#contact" className="xp-card__link" style={{ color: card.linkColor }}>
            Book Now <i className="fas fa-arrow-right" />
          </a>
          <div className="xp-card__badge">
            <i className={`fas ${card.badgeIcon}`} />{card.badge}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experiences() {
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');
  const allCards = [...GRID1, ...GRID2];
  const visibleCount = allCards.filter(c => {
    const catOk = activeCat === 'all' || c.cat === activeCat;
    const s = search.toLowerCase();
    const srOk = !s || c.title.toLowerCase().includes(s) || c.desc.toLowerCase().includes(s);
    return catOk && srOk;
  }).length;

  return (
    <div className="xp-page" id="experiences">

      {/* ── Section header ── */}
      <div className="xp-container">
        <div className="xp-section-header">
          <div>
            <div className="xp-kicker">Curated Experiences</div>
            <h2 className="xp-section-heading">Journey Beyond<br /><span className="accent">Boundaries</span></h2>
            <p className="xp-section-desc">Each experience is available privately — no groups, no strangers. Just you, the island, and our expert local guides.</p>
          </div>
          <div className="xp-count-badge">
            <div className="xp-count-badge__num">{visibleCount}</div>
            <div className="xp-count-badge__label">Curated<br />Experiences</div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="xp-filter-bar">
          <div className="xp-filter-bar__inner">
            {FILTERS.map(f => (
              <button
                key={f.cat}
                className={`xp-filter-btn${activeCat === f.cat ? ' is-active' : ''}`}
                onClick={() => setActiveCat(f.cat)}
              >
                <i className={`fas ${f.icon}`} />{f.label}
              </button>
            ))}
          </div>
          <div className="xp-filter-search">
            <i className="fas fa-search" />
            <input
              type="text" placeholder="Search experiences…"
              value={search} onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ── Featured card ── */}
      <div className="xp-container">
        <div className="xp-featured-wrap">
          <div className="xp-featured-card">
            <div className="xp-featured-card__image">
              <img src="https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp" alt="Sigiriya Lion Rock at sunrise" />
              <div className="xp-featured-card__fade" />
              <div className="xp-featured-card__crown"><i className="fas fa-crown" /> Editor's Pick</div>
              <div className="xp-featured-card__region"><i className="fas fa-map-marker-alt" /> Cultural Triangle · UNESCO World Heritage</div>
            </div>
            <div className="xp-featured-card__body">
              <div className="xp-featured-card__cat"><i className="fas fa-sun" /> Scenic · Heritage</div>
              <h3 className="xp-featured-card__title">Sigiriya Lion Rock<br />at Sunrise</h3>
              <p className="xp-featured-card__desc">Climb the 5th-century rock fortress before the crowds arrive. Watch golden light flood across the plains from 200 metres above.</p>
              <div className="xp-pill-group">
                <div className="xp-pill"><i className="fas fa-clock" /> Half-day · 5–10 AM</div>
                <div className="xp-pill"><i className="fas fa-user-shield" /> 100% Private</div>
                <div className="xp-pill"><i className="fas fa-ticket-alt" /> Tickets arranged</div>
                <div className="xp-pill"><i className="fas fa-binoculars" /> Expert guide</div>
              </div>
              <a href="#contact" className="xp-btn xp-btn--primary" style={{ width: 'fit-content' }}>
                <i className="fas fa-calendar-check" /> Add to My Itinerary <i className="fas fa-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Grid 1 ── */}
      <div className="xp-grid-wrap">
        <div className="xp-grid">
          {GRID1.map((card, i) => {
            const catOk = activeCat === 'all' || card.cat === activeCat;
            const s = search.toLowerCase();
            const srOk = !s || card.title.toLowerCase().includes(s) || card.desc.toLowerCase().includes(s);
            return <XpCard key={i} card={card} hidden={!(catOk && srOk)} />;
          })}
        </div>
      </div>

      {/* ── Mid banner ── */}
      <div className="xp-mid-banner">
        <img className="xp-mid-banner__bg" src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=80" alt="Sri Lanka south coast" />
        <div className="xp-mid-banner__overlay" />
        <div className="xp-mid-banner__content">
          <div className="xp-mid-banner__kicker">100% Private · Zero Groups · Your Pace</div>
          <h2 className="xp-mid-banner__heading">Every Experience.<br /><span>Just You &amp; Sri Lanka.</span></h2>
          <a href="#contact" className="xp-btn xp-btn--amber"><i className="fas fa-paper-plane" /> Build My Bespoke Itinerary</a>
        </div>
      </div>

      {/* ── Grid 2 ── */}
      <div className="xp-grid-wrap">
        <div className="xp-grid">
          {GRID2.map((card, i) => {
            const catOk = activeCat === 'all' || card.cat === activeCat;
            const s = search.toLowerCase();
            const srOk = !s || card.title.toLowerCase().includes(s) || card.desc.toLowerCase().includes(s);
            return <XpCard key={i} card={card} hidden={!(catOk && srOk)} />;
          })}
        </div>
      </div>

      {/* ── Wide cards ── */}
      <div className="xp-container">
        <div className="xp-wide-grid">
          <div className="xp-wide-card">
            <div className="xp-wide-card__image">
              <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Adams-Peak_processed.webp" alt="Adam's Peak" />
              <div className="xp-wide-card__fade" />
            </div>
            <div className="xp-wide-card__body">
              <div className="xp-wide-card__stripe" style={{ background: 'var(--amber)' }} />
              <div className="xp-wide-card__cat" style={{ color: 'var(--amber)' }}><i className="fas fa-moon" /> Sacred Adventure</div>
              <div className="xp-wide-card__title">Adam's Peak Night Pilgrimage</div>
              <p className="xp-wide-card__desc">Climb 5,500 steps by lantern light alongside Buddhist, Hindu and Muslim pilgrims — and reach the sacred summit as sunrise casts the perfect triangular shadow across the mist below.</p>
              <a href="#contact" className="xp-wide-card__link" style={{ color: 'var(--amber)' }}>Add to Trip <i className="fas fa-arrow-right" /></a>
            </div>
          </div>
          <div className="xp-wide-card">
            <div className="xp-wide-card__image">
              <img src="https://pixelceylontours.com/wp-content/uploads/2026/03/sewa-turtle.webp" alt="Sea Turtle" />
              <div className="xp-wide-card__fade" />
            </div>
            <div className="xp-wide-card__body">
              <div className="xp-wide-card__stripe" style={{ background: 'var(--wildlife)' }} />
              <div className="xp-wide-card__cat" style={{ color: 'var(--wildlife)' }}><i className="fas fa-paw" /> Wildlife &amp; Conservation</div>
              <div className="xp-wide-card__title">Sea Turtle Nesting Night Watch</div>
              <p className="xp-wide-card__desc">Sit silently on Rekawa Beach with marine biologists as endangered leatherback and green turtles come ashore under the stars — ethical, intimate, life-changing.</p>
              <a href="#contact" className="xp-wide-card__link" style={{ color: 'var(--wildlife)' }}>Add to Trip <i className="fas fa-arrow-right" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="xp-container">
        <div className="xp-cta-section" id="contact">
          <div className="xp-cta-box">
            <div className="xp-cta-glow" />
            <div className="xp-cta-text">
              <h2 className="xp-cta-text__heading">Mix. Match. <span>Make It Yours.</span></h2>
              <p className="xp-cta-text__desc">Combine any experiences above into a fully private, day-by-day Sri Lanka itinerary. Tell us your dream — we build it in 48 hours, completely free.</p>
            </div>
            <div className="xp-cta-actions">
              <a href="https://wa.me/94777273794" className="xp-btn xp-btn--amber"><i className="fab fa-whatsapp" /> Start on WhatsApp</a>
              <a href="mailto:info@pixelceylontours.com" className="xp-btn xp-btn--outline-light"><i className="fas fa-envelope" /> Send an Email Instead</a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
