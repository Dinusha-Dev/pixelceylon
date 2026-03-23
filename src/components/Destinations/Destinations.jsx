import { useEffect, useRef, useState } from 'react';
import './destinations.css';

import DestUNESCO from './DestUNESCO';
import { DestWildlifeLight, DestWildlifeDark } from './DestWildlife';
import DestBeaches from './DestBeaches';
import DestHills from './DestHills';
import { DestCultureLight, DestCultureDark } from './DestCulture';
import { DestExperiencesSand, DestExperiencesLight } from './DestExperiences';

/* ── Modal data ── */
const MODALS = {
  sigiriya: { badge: { color: '#f0a500', label: 'UNESCO World Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp', name: 'Sigiriya Rock Fortress', tl: "A 5th-century royal sky-palace carved from a single volcanic monolith rising 200m above the jungle — one of the most extraordinary places on Earth.", facts: [{ icon: 'fa-mountain', v: '200m', l: 'above jungle' }, { icon: 'fa-calendar', v: '5th c. AD', l: 'royal citadel' }, { icon: 'fa-clock', v: 'Nov–May', l: 'best time' }], when: '<strong>Nov – May</strong> · Climb at dawn — reach the summit at sunrise', chips: ['Ancient Frescoes', 'Lion Paw Gate', 'Mirror Water Gardens', 'Summit Panorama'] },
  anuradhapura: { badge: { color: '#f0a500', label: 'UNESCO Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Anuradhapura_processed.webp', name: 'Anuradhapura', tl: "Sri Lanka's most ancient capital — 3rd century BC royal city with colossal stupas, the world's oldest documented planted tree and vast sacred complexes.", facts: [{ icon: 'fa-calendar', v: '3rd c. BC', l: 'founded' }, { icon: 'fa-map', v: '100 km²', l: 'sacred area' }], when: '<strong>Year-round</strong> · Cycling the park at dawn reveals hidden stupas', chips: ['Sri Maha Bodhi', 'Ruwanwelisaya', 'Abhayagiri', 'Mihintale'] },
  polonnaruwa: { badge: { color: '#f0a500', label: 'UNESCO Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/polonnaruwa_processed.webp', name: 'Polonnaruwa', tl: "Sri Lanka's breathtaking medieval capital — royal palaces, moonstone carvings and the serene Gal Vihara rock sculptures that have stood for 800 years.", facts: [{ icon: 'fa-calendar', v: '12th c.', l: 'golden age' }, { icon: 'fa-monument', v: 'UNESCO', l: 'since 1982' }], when: '<strong>Year-round</strong> · Early morning — ruins emerge from dawn mist', chips: ['Gal Vihara', 'Royal Palace', 'Vatadage', 'Shiva Devale'] },
  dambulla: { badge: { color: '#f0a500', label: 'UNESCO Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/dambulla-cave-temple_processed.webp', name: 'Dambulla Cave Temple', tl: "Five sacred caves harbouring 80 gilded Buddhas and 2,100m² of extraordinary ceiling paintings — Asia's most magnificent cave temple complex.", facts: [{ icon: 'fa-mountain', v: '5 caves', l: 'sacred' }, { icon: 'fa-star', v: '80', l: 'Buddhas' }], when: '<strong>Year-round</strong> · Early morning for cooler temperatures and fewer crowds', chips: ['80 Buddhas', 'Cave Murals', 'Rock Summit', 'Golden Temple Museum'] },
  kandy: { badge: { color: '#f0a500', label: 'UNESCO Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/kandy_processed.webp', name: 'Temple of the Sacred Tooth', tl: "Sri Lanka's most revered Buddhist shrine — the sacred tooth relic of the Buddha, enshrined in a lakeside palace in the last royal capital.", facts: [{ icon: 'fa-pray', v: 'UNESCO', l: 'sacred city' }, { icon: 'fa-calendar', v: '2,000 yrs', l: 'royal capital' }], when: '<strong>Year-round</strong> · 6:30 PM candlelit puja — arrive 30 min early', chips: ['Puja Ceremony', 'Kandy Lake Walk', 'Esala Perahera', 'Botanical Gardens'] },
  galle: { badge: { color: '#f0a500', label: 'UNESCO Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-City_processed.webp', name: 'Galle Dutch Fort', tl: "A living colonial city enclosed within 17th-century Dutch ramparts — the finest European fortress in Asia, fully inhabited and perfectly preserved.", facts: [{ icon: 'fa-calendar', v: '1663', l: 'built' }, { icon: 'fa-anchor', v: 'Ocean', l: 'fortress' }], when: '<strong>Nov – Apr</strong> · Sunset walk on the ramparts — ocean on both sides', chips: ['Ramparts Sunset', 'Lighthouse', 'Colonial Streets', 'Boutique Galleries'] },
  sinharaja: { badge: { color: '#5ec46e', label: 'UNESCO Biosphere' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Sinharaja-Forest_processed.webp', name: 'Sinharaja Rainforest', tl: "Sri Lanka's last great primary rainforest — a UNESCO Biosphere Reserve where 60% of trees exist nowhere else on Earth and 147 extraordinary bird species fill the ancient canopy.", facts: [{ icon: 'fa-tree', v: '60%', l: 'endemic trees' }, { icon: 'fa-bird', v: '147+', l: 'bird species' }], when: '<strong>Jan–Apr & Aug–Sep</strong> · Dawn birding walk — rare species found nowhere else', chips: ['147 Endemic Birds', 'Dawn Trek', 'Forest Waterfalls', 'Giant Squirrel'] },
  highlands: { badge: { color: '#f0a500', label: 'UNESCO Natural Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Knuckles-Mountain_processed.webp', name: "Central Highlands of Sri Lanka", tl: "A trilogy of primordial montane rainforests — Peak Wilderness, Horton Plains and the Knuckles — protecting 56,844 ha of cloud forest where leopards roam.", facts: [{ icon: 'fa-mountain', v: '2,524m', l: 'highest peak' }, { icon: 'fa-map', v: '56,844 ha', l: 'protected' }], when: '<strong>Jan – Apr</strong> · World\'s End at dawn — arrive before 9 AM before cloud rolls in', chips: ["World's End 870m", "Adam's Peak", "Knuckles Trek", "Sri Lanka Leopard"] },
  yala: { badge: { color: '#2db87d', label: "Sri Lanka's #1 Safari" }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp', name: 'Yala National Park', tl: "Highest leopard density per km² on Earth — a 979km² wilderness of scrub jungle, lagoons and golden beach. Elephants, sloth bears, crocodile and 200+ bird species.", facts: [{ icon: 'fa-paw', v: 'Highest', l: 'leopard density' }, { icon: 'fa-map', v: '979 km²', l: 'park area' }, { icon: 'fa-clock', v: 'Feb–Jul', l: 'best season' }], when: '<strong>Feb – Jul</strong> · Dawn drives at 5:30 AM — near-guaranteed leopard sightings', chips: ['Wild Leopard', 'Elephant Herds', 'Sloth Bear', 'Coastal Lagoons'] },
  udawalawe: { badge: { color: '#2db87d', label: 'Wildlife Reserve' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Udawalawe-National-Park_processed.webp', name: 'Udawalawe National Park', tl: "Sri Lanka's single greatest wildlife guarantee — herds of 400+ wild elephants in open grasslands. The Elephant Transit Home rehabilitates orphaned baby elephants.", facts: [{ icon: 'fa-paw', v: '400+', l: 'wild elephants' }, { icon: 'fa-map', v: '308 km²', l: 'park area' }], when: '<strong>Year-round</strong> · Guaranteed elephant sightings every single day', chips: ['Elephant Herds', 'Transit Home', 'Reservoir Views', 'Open Savannah'] },
  minneriya: { badge: { color: '#2db87d', label: 'National Park' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/minneriya-national-park_processed.webp', name: 'Minneriya National Park', tl: "'The Gathering' — one of Earth's greatest wildlife spectacles. Each dry season, 300+ wild elephants converge in extraordinary congregation upon the receding Minneriya tank.", facts: [{ icon: 'fa-paw', v: '300+', l: 'elephants' }, { icon: 'fa-calendar', v: 'Jun–Oct', l: 'gathering' }], when: '<strong>Jun – Oct</strong> · 300+ elephants — one of Earth\'s greatest spectacles', chips: ["'The Gathering'", 'Sambar Deer', 'Painted Stork', 'Ancient Tank'] },
  wilpattu: { badge: { color: '#2db87d', label: 'National Park' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp', name: 'Wilpattu National Park', tl: "Sri Lanka's largest and most hauntingly beautiful park — natural villu lakes, leopards in long grass and near-total absence of crowds makes this the most authentic safari.", facts: [{ icon: 'fa-map', v: '1,317 km²', l: 'largest park' }, { icon: 'fa-water', v: 'Villu', l: 'natural lakes' }], when: '<strong>Feb – Oct</strong> · Far fewer tourists — the most authentic safari experience', chips: ['Leopards', 'Sloth Bears', 'Villu Lakes', 'Ancient Forest'] },
  mirissa: { badge: { color: '#12c8d8', label: 'Beach & Whale Watching' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Mirissa-Beach_processed.webp', name: 'Mirissa Beach', tl: "The world's premier blue whale watching destination — a crescent of golden sand where blue whales surface just offshore, plus legendary surf and starlit nights.", facts: [{ icon: 'fa-water', v: 'Blue Whale', l: 'watching' }, { icon: 'fa-clock', v: 'Nov–Apr', l: 'whale season' }], when: '<strong>Nov – Apr</strong> · Whale boats depart 6:30 AM — book the evening before', chips: ['Blue Whale Watching', 'Parrot Rock Sunset', 'Surf Breaks', 'Spinner Dolphins'] },
  ella: { badge: { color: '#5ec46e', label: 'Hill Country' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp', name: 'Ella & Nine Arch Bridge', tl: "Sri Lanka's most beloved hill station — the iconic Nine Arch Bridge in morning mist and the endpoint of the world's most scenic train journey.", facts: [{ icon: 'fa-train', v: '8:07 AM', l: 'train crossing' }, { icon: 'fa-mountain', v: '1,041m', l: 'Ella Rock' }], when: '<strong>Year-round</strong> · Nine Arch Bridge at 8 AM — blue train through morning mist', chips: ['Nine Arch Bridge', 'Ella Rock Hike', 'Scenic Train', 'Tea Plantations'] },
  nuwaraeliya: { badge: { color: '#5ec46e', label: 'Hill Country' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/nuwarad-eliya-scaled.webp', name: 'Nuwara Eliya', tl: "Sri Lanka's highest and most charming city — endless rolling tea estates, colonial bungalows, cool misty mornings and the finest Ceylon tea factory tours at 1,868m.", facts: [{ icon: 'fa-mountain', v: '1,868m', l: 'elevation' }, { icon: 'fa-leaf', v: 'Ceylon', l: 'finest tea' }], when: '<strong>Year-round</strong> · Pedro Tea Estate — taste fresh high-grown Ceylon tea on the hillside', chips: ['Tea Factory Tours', 'Gregory Lake', 'Colonial Bungalows', 'Horton Plains'] },
  hortonplains: { badge: { color: '#5ec46e', label: 'UNESCO Buffer' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Horton-Plains_processed.webp', name: "Horton Plains & World's End", tl: "A silent high-altitude plateau of cloud forest at 2,100m — walk misty dawn trails to World's End, where the earth falls 870m into valleys of mist far below.", facts: [{ icon: 'fa-mountain', v: '2,100m', l: 'elevation' }, { icon: 'fa-ruler-vertical', v: '870m', l: "World's End drop" }], when: "<strong>Jan – Mar</strong> · Arrive before 9 AM — clouds obscure the view by 10", chips: ["World's End 870m", "Baker's Falls", 'Cloud Forest', 'Endemic Species'] },
  adamspeak: { badge: { color: '#5ec46e', label: 'Sacred Summit' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Adams-Peak_processed.webp', name: "Adam's Peak (Sri Pada)", tl: "Sri Lanka's most sacred summit — climb 5,500+ steps by torchlight to witness the extraordinary triangular shadow the peak casts at dawn, sacred to four religions for 2,000 years.", facts: [{ icon: 'fa-mountain', v: '2,243m', l: 'summit' }, { icon: 'fa-stairs', v: '5,500+', l: 'steps' }], when: '<strong>Dec – May</strong> · Begin at midnight to reach summit at dawn for the shadow', chips: ['Summit Shadow', '4-Religion Pilgrimage', 'Night Climb', 'Waterfall Pools'] },
  colombo: { badge: { color: '#9b7fe8', label: 'Capital City' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/colombo_processed.webp', name: 'Colombo', tl: "Sri Lanka's vibrant capital — colonial Dutch and British architecture beside gleaming skyscrapers, the buzzing Pettah market, rooftop bars and the National Museum's priceless treasures.", facts: [{ icon: 'fa-city', v: 'Capital', l: 'city' }, { icon: 'fa-users', v: '2.3M', l: 'population' }], when: '<strong>Year-round</strong> · Evening at Galle Face Green — street food and ocean breeze', chips: ['Pettah Market', 'Gangaramaya Temple', 'Galle Face Green', 'National Museum'] },
  jaffna: { badge: { color: '#9b7fe8', label: 'Tamil Heritage' }, img: 'https://pixelceylontours.com/wp-content/uploads/2026/03/Jaffna_processed.webp', name: 'Jaffna', tl: "Sri Lanka's proud Tamil cultural capital — majestic Hindu kovils with soaring gopuram towers, a 17th-century Portuguese fort and the most distinctive cuisine in the country.", facts: [{ icon: 'fa-place-of-worship', v: 'Tamil', l: 'capital' }, { icon: 'fa-road', v: '1,000km', l: 'from Colombo' }], when: '<strong>Jan – Sep</strong> · Nallur Festival (August) — one of Asia\'s most extraordinary Hindu celebrations', chips: ['Nallur Kovil', 'Jaffna Fort', 'Casuarina Beach', 'Nainativu Island'] },
};

function Modal({ id, onClose }) {
  const d = MODALS[id];
  if (!d) return null;
  return (
    <div className="modal-ov open" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        <div className="modal-img">
          <img src={d.img} alt={d.name} />
          <div className="modal-img-ov" />
          <div className="modal-badge"><div className="modal-badge-dot" style={{ background: d.badge.color }} /><span className="modal-badge-lbl">{d.badge.label}</span></div>
        </div>
        <div className="modal-body">
          <div className="modal-name">{d.name}</div>
          <div className="modal-tl">{d.tl}</div>
          <div className="modal-facts">
            {d.facts.map((f, i) => <div key={i} className="modal-fact"><i className={`fas ${f.icon}`} /><strong>{f.v}</strong>&nbsp;{f.l}</div>)}
          </div>
          <div className="modal-when"><i className="fas fa-calendar-alt" /><div className="modal-when-t" dangerouslySetInnerHTML={{ __html: d.when }} /></div>
          <div className="modal-chips">{d.chips.map(c => <span key={c} className="modal-chip">{c}</span>)}</div>
          <div className="modal-divider" />
          <div className="modal-cta">
            <div className="modal-btn-p"><i className="fas fa-paper-plane" /> Start Planning — Free</div>
            <div className="modal-btn-s"><i className="fas fa-heart" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Best Time Data ── */
const MONTHS = [
  { abbr: 'Jan', icon: '☀️', peak: ['west', 'hills', 'cultural'], good: ['east'], label: 'Peak West', temp: 28, range: '24–31°C', desc: 'Ideal for west/south coast beaches, Cultural Triangle and highland tea estates. East coast off-season.', regions: [{ n: 'West & South', r: 95 }, { n: 'Hill Country', r: 88 }, { n: 'Cultural Triangle', r: 90 }, { n: 'East Coast', r: 30 }], acts: ['Whale watching Mirissa', 'Galle Fort exploration', 'Sigiriya dawn climb', 'Yala leopard safari'] },
  { abbr: 'Feb', icon: '☀️', peak: ['west', 'hills', 'cultural', 'wildlife'], good: [], label: 'Peak Season', temp: 29, range: '24–32°C', desc: 'Best month island-wide for west/south. Peak Yala leopard season begins. Ideal weather everywhere except east.', regions: [{ n: 'West & South', r: 98 }, { n: 'Hill Country', r: 85 }, { n: 'Cultural Triangle', r: 92 }, { n: 'East Coast', r: 25 }], acts: ['Yala leopard safari', 'Blue whale watching', 'Nine Arch Bridge', 'Horton Plains'] },
  { abbr: 'Mar', icon: '☀️', peak: ['west', 'wildlife'], good: ['hills', 'cultural'], label: 'Peak Wildlife', temp: 30, range: '25–33°C', desc: 'Hot and dry on west/south. Yala at its absolute peak. East coast conditions improving.', regions: [{ n: 'West & South', r: 88 }, { n: 'Hill Country', r: 78 }, { n: 'Cultural Triangle', r: 80 }, { n: 'East Coast', r: 45 }], acts: ['Yala peak leopard season', 'Udawalawe elephants', 'Mirissa whale watching', 'Sigiriya'] },
  { abbr: 'Apr', icon: '🌤️', peak: ['east'], good: ['west', 'cultural'], label: 'Transition', temp: 31, range: '26–34°C', desc: 'Inter-monsoon rains begin on west coast. East coast emerges beautifully. Sinhala New Year celebrations.', regions: [{ n: 'West & South', r: 65 }, { n: 'Hill Country', r: 70 }, { n: 'Cultural Triangle', r: 72 }, { n: 'East Coast', r: 82 }], acts: ['Arugam Bay surf', 'Trincomalee beaches', 'Sinhala New Year', 'East coast exploration'] },
  { abbr: 'May', icon: '🌦️', peak: ['east'], good: [], label: 'East Season', temp: 30, range: '25–33°C', desc: 'South-west monsoon arrives. East coast at its best. Minneriya elephant gathering begins.', regions: [{ n: 'West & South', r: 40 }, { n: 'Hill Country', r: 55 }, { n: 'Cultural Triangle', r: 58 }, { n: 'East Coast', r: 90 }], acts: ['Arugam Bay surfing', 'Trincomalee diving', 'Minneriya elephants', 'Vesak Festival'] },
  { abbr: 'Jun', icon: '🌧️', peak: ['east'], good: [], label: 'East Peak', temp: 28, range: '24–31°C', desc: 'Full south-west monsoon. East coast absolutely perfect — calm seas, clear skies.', regions: [{ n: 'West & South', r: 35 }, { n: 'Hill Country', r: 50 }, { n: 'Cultural Triangle', r: 55 }, { n: 'East Coast', r: 95 }], acts: ['Pigeon Island snorkelling', 'East coast beaches', 'Minneriya gathering', 'Poson festival'] },
  { abbr: 'Jul', icon: '🌧️', peak: ['east', 'wildlife'], good: [], label: 'Gathering!', temp: 27, range: '23–30°C', desc: "The Elephant Gathering at Minneriya peaks. East coast ideal. West coast monsoon continues.", regions: [{ n: 'West & South', r: 38 }, { n: 'Hill Country', r: 52 }, { n: 'Cultural Triangle', r: 60 }, { n: 'East Coast', r: 92 }], acts: ['Minneriya Gathering', 'Arugam Bay surf', 'Kandy Esala Perahera', 'East coast'] },
  { abbr: 'Aug', icon: '🌤️', peak: ['east', 'cultural'], good: ['wildlife'], label: 'Perahera', temp: 28, range: '23–31°C', desc: "Kandy Esala Perahera — Asia's most spectacular festival. East coast still excellent.", regions: [{ n: 'West & South', r: 48 }, { n: 'Hill Country', r: 62 }, { n: 'Cultural Triangle', r: 85 }, { n: 'East Coast', r: 88 }], acts: ['Kandy Esala Perahera', 'Nallur-Jaffna Festival', 'Arugam Bay', 'Yala safaris'] },
  { abbr: 'Sep', icon: '🌤️', peak: [], good: ['west', 'east', 'hills'], label: 'Shoulder', temp: 28, range: '24–31°C', desc: 'Inter-monsoon transition — good conditions across much of the island. Fewer crowds, better value.', regions: [{ n: 'West & South', r: 62 }, { n: 'Hill Country', r: 70 }, { n: 'Cultural Triangle', r: 75 }, { n: 'East Coast', r: 72 }], acts: ['Sigiriya', 'Ella & Nine Arch Bridge', 'Horton Plains', 'Wildlife safaris'] },
  { abbr: 'Oct', icon: '🌦️', peak: [], good: ['hills'], label: 'Shoulder', temp: 27, range: '23–30°C', desc: 'North-east monsoon starts. Hill country rewarding. Cultural Triangle good.', regions: [{ n: 'West & South', r: 50 }, { n: 'Hill Country', r: 75 }, { n: 'Cultural Triangle', r: 65 }, { n: 'East Coast', r: 45 }], acts: ['Ella hiking', 'Hill country trains', 'Kandy', 'Nuwara Eliya tea'] },
  { abbr: 'Nov', icon: '☀️', peak: ['west', 'cultural'], good: ['hills'], label: 'Season Starts', temp: 27, range: '23–31°C', desc: 'West coast season begins. Whale watching returns. North-east monsoon on east.', regions: [{ n: 'West & South', r: 80 }, { n: 'Hill Country', r: 78 }, { n: 'Cultural Triangle', r: 82 }, { n: 'East Coast', r: 35 }], acts: ['Mirissa whale watching', 'Galle Fort', 'Sigiriya', 'Yala safari'] },
  { abbr: 'Dec', icon: '☀️', peak: ['west', 'cultural', 'wildlife'], good: ['hills'], label: 'Peak West', temp: 27, range: '23–31°C', desc: 'Best of the west/south coast season. Excellent wildlife. Festive atmosphere island-wide.', regions: [{ n: 'West & South', r: 90 }, { n: 'Hill Country', r: 80 }, { n: 'Cultural Triangle', r: 88 }, { n: 'East Coast', r: 30 }], acts: ['Blue whale watching', 'Yala leopards', 'Galle Fort', 'Sigiriya & Polonnaruwa'] },
];

function BestTimeWidget() {
  const [active, setActive] = useState(0);
  const [region, setRegion] = useState('all');
  const m = MONTHS[active];

  const getH = (mo) => {
    const rel = region === 'all' ? 'west' : region;
    if (mo.peak.includes(rel)) return 90;
    if (mo.good.includes(rel)) return 55;
    return 18;
  };

  return (
    <div className="btw">
      <div className="btw-inner">
        <div className="btw-head">
          <div>
            <div className="btw-eyebrow"><i className="fas fa-compass" /><span>When to Explore</span></div>
            <h2 className="btw-h">Best Time to Visit <em>Sri Lanka</em></h2>
            <p className="btw-sub">Click any month to explore conditions across Sri Lanka's four distinct climatic zones.</p>
          </div>
          <div className="btw-tabs">
            {[['all', 'fa-globe', 'All Regions'], ['west', 'fa-umbrella-beach', 'West & South'], ['east', 'fa-water', 'East Coast'], ['hills', 'fa-mountain', 'Hill Country'], ['cultural', 'fa-award', 'Cultural Triangle']].map(([r, ic, lbl]) => (
              <div key={r} className={`btw-tab${region === r ? ' on' : ''}`} onClick={() => setRegion(r)}>
                <i className={`fas ${ic}`} /> {lbl}
              </div>
            ))}
          </div>
        </div>

        <div className="btw-months">
          {MONTHS.map((mo, i) => {
            const h = getH(mo);
            const c = h > 70 ? '#f0a500' : h > 40 ? '#0e9aaa' : 'rgba(240,237,232,.18)';
            return (
              <div key={i} className={`btw-month${active === i ? ' active' : ''}`} onClick={() => setActive(i)}>
                <div className="btw-bar">
                  <div className="btw-bar-fill" style={{ height: `${h}%`, background: c }} />
                  <span className="btw-m-icon">{mo.icon}</span>
                </div>
                <span className="btw-m-abbr">{mo.abbr}</span>
                <span className="btw-m-label" style={{ color: c, opacity: .8 }}>{mo.label}</span>
              </div>
            );
          })}
        </div>

        <div className="btw-detail" style={{ '--active-c': m.peak.length ? '#f0a500' : m.good.length ? '#0e9aaa' : 'rgba(240,237,232,.2)' }}>
          <div className="btw-detail-inner">
            <div>
              <div className="btw-d-month-name">{m.abbr}</div>
              <div className="btw-d-status" style={{ background: m.peak.length ? 'rgba(240,165,0,.12)' : 'rgba(14,154,170,.1)', color: m.peak.length ? '#f0a500' : '#12c8d8' }}>{m.label}</div>
              <p className="btw-d-desc">{m.desc}</p>
            </div>
            <div className="btw-d-section">
              <h4>Region Conditions</h4>
              {m.regions.map(r => (
                <div key={r.n} className="btw-region-row">
                  <span className="btw-region-name">{r.n}</span>
                  <div className="btw-region-bar"><div className="btw-region-fill" style={{ width: `${r.r}%`, background: r.r > 75 ? '#f0a500' : r.r > 50 ? '#0e9aaa' : 'rgba(240,237,232,.18)' }} /></div>
                  <span className="btw-region-rating">{r.r}%</span>
                </div>
              ))}
            </div>
            <div className="btw-d-activities">
              <h4>What to Do</h4>
              <div className="btw-acts">
                {m.acts.map((a, i) => <div key={i} className="btw-act"><i className="fas fa-check" />{a}</div>)}
              </div>
            </div>
            <div className="btw-d-temp">
              <div className="btw-temp-n">{m.temp}°</div>
              <div className="btw-temp-l">Average</div>
              <div className="btw-temp-range">{m.range}</div>
            </div>
          </div>
        </div>

        <div className="btw-legend">
          <div className="btw-leg"><div className="btw-leg-dot" style={{ background: '#f0a500' }} /> Peak season — perfect conditions</div>
          <div className="btw-leg"><div className="btw-leg-dot" style={{ background: '#0e9aaa' }} /> Good season — great value</div>
          <div className="btw-leg"><div className="btw-leg-dot" style={{ background: 'rgba(240,237,232,.2)' }} /> Off season — possible rain</div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Composition ── */
export default function Destinations() {
  const ref = useRef(null);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.06 });
    ref.current?.querySelectorAll('.anim').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const open = (id) => setModal(id);
  const close = () => setModal(null);

  return (
    <div className="dst" ref={ref} id="explore">
      <DestUNESCO onOpen={open} />
      <DestWildlifeLight onOpen={open} />
      <DestBeaches onOpen={open} />
      <DestWildlifeDark onOpen={open} />
      <DestCultureLight onOpen={open} />
      <DestExperiencesSand onOpen={open} />
      <BestTimeWidget />
      <DestHills onOpen={open} />
      <DestCultureDark onOpen={open} />
      <DestExperiencesLight onOpen={open} />


      {modal && <Modal id={modal} onClose={close} />}
    </div>
  );
}
