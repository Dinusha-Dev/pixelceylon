import { Sdiv, Si, Badge, CtaLight, ExpCard } from './DestPrimitives';

const CX = 'var(--cx)';
const CB = 'var(--cb)';
const CW = 'var(--cw)';
const CH = 'var(--ch)';

/* Sand section — 6 signature experiences + Adam's Peak/Knuckles + more beaches */
export function DestExperiencesSand({ onOpen }) {
  const exps = [
    { id:'scetrain', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Central-Highlands-of-Sri-Lanka_processed.webp', catIcon:'fa-train', catColor:CX, catLabel:'Rail Journey', name:'Kandy to Ella Scenic Train', desc:"The world's most beautiful train journey — seven hours of misty tea estates, soaring viaducts and jungle gorges as the blue train climbs from 500m to 1,868m.", best:'Book Class 1 observation car' },
    { id:'whalewatch', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/whale-watching.webp', catIcon:'fa-water', catColor:CX, catLabel:'Ocean Experience', name:'Blue Whale Watching', desc:'Board at 6:30 AM from Mirissa to find blue whales — the largest animals ever to have lived — surfacing within metres of the boat off Sri Lanka\'s southern coast.', best:'Nov – Apr, book the night before' },
    { id:'sigiriyadawn', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya_processed.webp', catIcon:'fa-sun', catColor:CX, catLabel:'Dawn Experience', name:'Sigiriya at Sunrise', desc:'Climb Sigiriya in darkness, reach the 200m summit as the first light ignites the jungle in every direction. Cloud wisps drift below you. The silence is absolute.', best:'Gates open 6 AM — arrive 5:45' },
    { id:'teafactory', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/tea-factory.webp', catIcon:'fa-leaf', catColor:CX, catLabel:'Plantation Tour', name:'Ceylon Tea Factory Tour', desc:"Walk the misty tea terraces of Nuwara Eliya, pluck fresh leaves with pickers and follow the whole process inside a Victorian factory — finishing with a tasting of the world's finest Ceylon tea.", best:'Pedro or Mackwoods Estate' },
    { id:'leopardsafari', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/leaport-tour.webp', catIcon:'fa-paw', catColor:CX, catLabel:'Safari Experience', name:'Yala Leopard Dawn Safari', desc:'Enter Yala at 5:30 AM as the gate opens — golden hour gives the best chance of spotting a wild Sri Lankan leopard on an outcrop at dawn. Near-daily sightings in Block 1.', best:'Feb – Jul, 95% leopard sighting rate' },
    { id:'gathering', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp', catIcon:'fa-drumstick-bite', catColor:CX, catLabel:'Wildlife Spectacle', name:'The Elephant Gathering', desc:'Minneriya\'s dry season spectacle — 200 to 400 wild elephants gather at the ancient tank as the grasses emerge from receding water. The largest temporary elephant congregation anywhere on Earth.', best:'Jul – Oct, afternoon safaris' },
  ];
  const hills2 = [
    { id:'adamspeak', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Adams-Peak_processed.webp', label:'Sacred Summit', region:"Sabaragamuwa Province · 2,243m", name:"Adam's Peak — Sri Pada", tagline:'A sacred pilgrimage to 2,243m in darkness — climb through the night by lanterns to witness the world\'s most extraordinary triangular shadow cast across clouds at dawn, worshipped for 2,000 years by four religions simultaneously.', chips:['Summit Shadow','4-Religion Pilgrimage','Night Climb'], when:"<strong>Dec – May</strong> · Full moon nights are transcendent — thousands of lanterns ascending" },
    { id:'knuckles', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Knuckles-Mountain_processed.webp', label:'UNESCO Buffer', region:"Central Province · 1,906m", name:"Knuckles Mountain Range", tagline:"Sri Lanka's most dramatic highland wilderness — jagged peaks rising from cloud forest, hidden waterfalls, endemic species and trail systems through pristine jungle. The adventurer's alternative to Ella.", chips:['Trekking Trails','Cloud Forest','Hidden Waterfalls'], when:"<strong>Jan – Apr</strong> · Overnight trek to Knuckles Peak rewards with utterly private summit views" },
  ];
  const moreBeaches = [
    { id:'tangalle', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Tangalle_processed.webp', label:'Beach', region:'Southern Province', name:'Tangalle', tagline:"The south coast's most serene destination — wild empty beaches, sea turtle nesting coves, boutique eco-lodges and the most dramatic coastal headlands in Sri Lanka.", chips:['Sea Turtles','Empty Beaches','Coastal Headlands'] },
    { id:'hikkaduwa', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Hikkaduwa_processed.webp', label:'Reef & Surf', region:'Southern Province', name:'Hikkaduwa', tagline:"Sri Lanka's original beach escape — a National Marine Sanctuary with snorkelling reefs of hard coral and sea turtles, beginner surf breaks and a vibrant beachside dining scene.", chips:['Coral Reefs','Sea Turtles','Surf Lessons'] },
    { id:'negombo', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/negambo-beach_processed.webp', label:'Beach', region:'Western Province · Near Airport', name:'Negombo', tagline:'A charming coastal town minutes from the airport — Dutch canal, a thriving fish market that opens at dawn, colonial churches and a long sandy beach.', chips:['Fish Market','Dutch Canal','Airport Access'] },
  ];
  return (
    <section className="sec sand">
      <div className="pw">
        <Sdiv icon="fa-star" />
        <Si color={CX} tag="Signature Experiences"
          title='Unmissable <em>Moments</em><br>Only in <span class="a">Sri Lanka</span>'
          sub="Six once-in-a-lifetime experiences that no itinerary should be without — from watching blue whales at dawn to riding the world's most scenic train through clouds above the tea highlands."
          count="6" countLabel="Signature Experiences" />

        <div className="exp-grid anim">
          {exps.map(d => <ExpCard key={d.id} {...d} onOpen={onOpen} />)}
        </div>

        {/* More Hill */}
        <div className="sdiv anim" style={{ marginTop:'3.5rem' }}><i className="fas fa-mountain" /></div>
        <p className="anim" style={{ fontSize:'.72rem', color:'var(--lt-m)', marginBottom:'1.5rem', fontWeight:300 }}>More Hill Country Destinations</p>
        <div className="g2 anim">
          {hills2.map(d => (
            <div key={d.id} className="lc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h240"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CH} label={d.label} /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-chips">{d.chips.map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <div className="dc-when"><i className="fas fa-sun" /><span dangerouslySetInnerHTML={{__html: d.when}} /></div>
                <CtaLight />
              </div>
            </div>
          ))}
        </div>

        {/* More Beaches */}
        <div className="sdiv anim" style={{ marginTop:'3.5rem' }}><i className="fas fa-umbrella-beach" /></div>
        <p className="anim" style={{ fontSize:'.72rem', color:'var(--lt-m)', marginBottom:'1.5rem', fontWeight:300 }}>More Coastal Destinations</p>
        <div className="g3 anim">
          {moreBeaches.map(d => (
            <div key={d.id} className="lc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h210"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CB} label={d.label} /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-chips">{d.chips.map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <div className="dc-cta"><span className="dc-more" style={{color:'var(--teal)'}}>Explore <i className="fas fa-arrow-right" /></span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Light experiences section — 3 niche exp cards */
export function DestExperiencesLight({ onOpen }) {
  const exps = [
    { id:'pigeon-island', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/pigeon-island_processed.webp', catIcon:'fa-fish', catColor:CB, catLabel:'Marine Experience', name:'Pigeon Island Marine Park', desc:"Sri Lanka's finest marine park — vibrant coral gardens, blacktip reef sharks, hawksbill turtles and 300+ tropical fish species in waters of extraordinary clarity off Nilaveli.", best:'May – Sep' },
    { id:'village-cycling', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya-village-cyling_processed.webp', catIcon:'fa-bicycle', catColor:CW, catLabel:'Village Experience', name:'Sigiriya Village Cycling', desc:'An immersive half-day cycling journey through paddy fields, ancient irrigation tanks and farming villages — tasting buffalo curd, weaving through working farmsteads untouched by mass tourism.', best:'Year-round · 6 AM' },
    { id:'liptons-seat', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Haputale-Liptons-Seat_processed.webp', catIcon:'fa-mountain', catColor:CH, catLabel:'Tea Estate Trek', name:"Lipton's Seat, Haputale", desc:"Trek through Dambatenne estate at dawn to Lipton's Seat — where Thomas Lipton declared the finest view in the world across 200km of rolling tea highlands.", best:'Dec – Apr before 9 AM' },
  ];
  return (
    <section className="sec light">
      <div className="pw">
        <Sdiv icon="fa-star" />
        <Si color={CX} tag="Unique Experiences"
          title='Moments That<br><em>Stay</em> <span class="a">Forever</span>'
          sub="Three curated immersive experiences — a marine park of sharks and turtles, paddy field village cycling and the legendary tea estate panorama."
          count="3" countLabel="Unique Exp." />
        <div className="exp-grid anim">
          {exps.map(d => <ExpCard key={d.id} {...d} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  );
}
