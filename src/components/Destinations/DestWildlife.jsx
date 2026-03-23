import { Sdiv, Si, Badge, When, Cta, Svp, Svc, ImmCard } from './DestPrimitives';

const CW = 'var(--cw)';

function YalaImmersive({ onOpen }) {
  return (
    <ImmCard id="yala" onOpen={onOpen}
      bg="https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp"
      color={CW} eyeLabel="Southern Province · Sri Lanka's No.1 Safari"
      title="Yala National Park"
      desc="The highest leopard density per km² anywhere on Earth — a raw 979km² wilderness where leopards lounge on boulders at dawn, wild elephant herds move through riverine forest and the first light over coastal lagoons is unlike anywhere in Asia."
      chips={['Leopard Safaris','Wild Elephant Herds','Sloth Bears','215+ Bird Species']}
      num="01" rtag="Best: Feb–Jul · Dawn &amp; Dusk" />
  );
}

function YalaSvp() {
  const items = [
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/WILPATTU.webp', num:'Leopard Country', name:'Leopard Territory — Block 1', typeLabel:'World\'s Highest Leopard Density', desc:'Block 1 of Yala contains the highest concentration of leopards of any habitat on Earth. These magnificent cats lounge on flat boulders in morning light with extraordinary confidence. A dawn drive near-guarantees a sighting.', facts:[{icon:'fa-paw',v:'World #1',l:'density'},{icon:'fa-sun',v:'5:30 AM',l:'best time'}], best:'Dawn drives in rocky boulder zones — near-guaranteed sightings', planLabel:'Book Safari' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/02/Sri_Lankan_Wildlife.webp', num:'Elephant Herds', name:'Wild Elephant Herds', typeLabel:'300+ Wild Elephants', desc:'Over 300 wild elephants roam Yala\'s forests and lagoon margins — seen wading through coastal lagoons at golden hour or standing at water\'s edge at dusk. Herds with young calves create moments of remarkable tenderness.', facts:[{icon:'fa-paw',v:'300+',l:'elephants'},{icon:'fa-water',v:'Lagoon',l:'at dusk'}], best:'Dusk drives along Yala\'s coastal lagoons — extraordinary golden scenes', planLabel:'Book Safari' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted-6.webp', num:'Sloth Bears', name:'Sloth Bears & Coastal Lagoons', typeLabel:'Rare Elusive Encounters', desc:'The Sri Lankan sloth bear — shambling, shaggy and magnificently unpredictable — is the holy grail of Yala safaris. Most active at dusk, shuffling through scrub near termite mounds.', facts:[{icon:'fa-moon',v:'Dusk',l:'active time'},{icon:'fa-water',v:'Lagoon',l:'birdlife'}], best:'Afternoon drives — sloth bears emerge near termite mounds at ~4 PM', planLabel:'Book Safari' },
  ];
  return (
    <Svp icon="fa-paw" iconStyle={{ background:'rgba(45,184,125,.1)', color:'#2db87d' }} title="Safari Highlights Within Yala" sub="Three most electrifying wildlife encounters in Sri Lanka's greatest park" count="3 zones">
      {items.map(d => <Svc key={d.name} {...d} typeColor={CW} />)}
    </Svp>
  );
}

/* Light wildlife section (first) */
export function DestWildlifeLight({ onOpen }) {
  const parks = [
    { id:'udawalawe', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Udawalawe-National-Park_processed.webp', h:'h210', region:'Sabaragamuwa / Uva Province', name:'Udawalawe', tagline:'400+ wild elephants in open grasslands — the most reliable elephant safari in Asia. The Elephant Transit Home rehabilitates orphaned baby elephants.', chips:['Elephant Herds','Transit Home','Reservoir Views'], when:"<strong>Year-round</strong> · Guaranteed elephant sightings every day" },
    { id:'minneriya', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/minneriya-national-park_processed.webp', h:'h210', region:'North Central Province', name:'Minneriya', tagline:"'The Gathering' — 300+ wild elephants converge on the receding Minneriya tank each dry season in one extraordinary spectacle.", chips:["'The Gathering'",'Sambar Deer','Painted Stork'], when:"<strong>Jun – Oct</strong> · 300+ elephants — one of Earth's greatest spectacles" },
    { id:'wilpattu', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp', h:'h210', region:'North Western Province', name:'Wilpattu', tagline:"Sri Lanka's largest and most hauntingly beautiful park — natural villu lakes, leopards in long grass and near-total absence of crowds.", chips:['Leopards','Sloth Bears','Villu Lakes'], when:"<strong>Feb – Oct</strong> · Far fewer tourists — most authentic safari experience" },
  ];
  return (
    <section className="sec light">
      <div className="pw">
        <Sdiv icon="fa-paw" />
        <Si color={CW} tag="Wildlife & Safari"
          title='Leopards, <em>Elephants</em><br>&amp; <span class="a">Wild Wonders</span>'
          sub="Six national parks of extraordinary richness — from the world's highest leopard density to the greatest elephant gathering on Earth."
          count="6" countLabel="Safari Parks" />
        <YalaImmersive onOpen={onOpen} />
        <YalaSvp />
        <div className="g3 anim mt">
          {parks.map(d => (
            <div key={d.id} className="lc" onClick={() => onOpen(d.id)}>
              <div className={`dc-img ${d.h}`}><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CW} label="Wildlife" /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-chips">{d.chips.map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <When text={d.when} />
                <div className="dc-cta"><span className="dc-more" style={{color:'var(--teal)'}}>Explore <i className="fas fa-arrow-right" /></span><button className="dc-plan" onClick={e=>e.stopPropagation()}><i className="fas fa-paper-plane" /> Plan Trip</button></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Dark wildlife section (second — featured Yala + Minneriya immersive + 4-grid) */
export function DestWildlifeDark({ onOpen }) {
  const parks4 = [
    { id:'udawalawe', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Udawalawe-National-Park_processed.webp', label:'Safari', region:'Uva & Southern Province', name:'Udawalawe', tagline:'Guaranteed elephant sightings in open savannah — herds of up to 50 roam freely around the vast reservoir. The most reliable elephant safari in Asia.', chips:['Elephant Herds','Open Savannah'] },
    { id:'wilpattu', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/willpattu.webp', label:'Safari', region:'North Western Province', name:'Wilpattu', tagline:"Sri Lanka's largest and wildest national park — ancient natural lakes called villus dot 1,317km² of dense jungle where leopard and sloth bear roam undisturbed.", chips:['Natural Lakes','Sloth Bear'] },
    { id:'bundala', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/bundala.webp', label:'Ramsar Wetland', region:'Southern Province', name:'Bundala', tagline:"A UNESCO Ramsar wetland and Sri Lanka's premier birdwatching sanctuary — 200+ species including thousands of migratory flamingos in coastal lagoons.", chips:['Flamingos','200+ Birds'] },
    { id:'pinnawala', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/pinnawala_processed.webp', label:'Sanctuary', region:'Sabaragamuwa Province', name:'Pinnawala Elephant Orphanage', tagline:'The world\'s largest herd of captive elephants — 100+ rescued orphans live freely, bathing twice daily in the Maha Oya river.', chips:['100+ Elephants','River Bathing'] },
  ];
  return (
    <section className="sec dark">
      <div className="pw">
        <Sdiv icon="fa-paw" />
        <Si color={CW} tag="Wildlife & Safari"
          title='Leopards, <em>Elephants</em><br>&amp; <span class="a">Wild Ceylon</span>'
          sub="Six extraordinary national parks — from the world's highest density of wild leopards to the greatest elephant gathering on Earth."
          count="6" countLabel="Safari Parks" />

        {/* Featured Yala */}
        <div className="fc anim" onClick={() => onOpen('yala')}>
          <div className="fc-bg" style={{ backgroundImage: "url('https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp')" }} />
          <div className="fc-ov" />
          <div className="fc-tag"><div className="fc-tag-dot" style={{ background: CW }} /><span className="fc-tag-lbl" style={{ color: CW }}>Sri Lanka's #1 Safari · Leopard Capital</span></div>
          <div className="fc-body">
            <div className="fc-region"><i className="fas fa-map-marker-alt" />Southern Province · Yala National Park · 979 km²</div>
            <h2 className="fc-title">Yala<br />National Park</h2>
            <p className="fc-tagline">Home to the world's highest density of wild leopards — one every 5km² — Yala is the finest leopard-watching destination on Earth. Four distinct ecosystems: dry scrub jungle, lagoons, rocky outcrops and golden beach.</p>
            <div className="fc-facts">
              <div className="fc-f"><i className="fas fa-paw" /><span className="fc-f-v">Highest</span><span className="fc-f-l">&nbsp;leopard density</span></div>
              <div className="fc-f"><i className="fas fa-map" /><span className="fc-f-v">979 km²</span><span className="fc-f-l">&nbsp;park area</span></div>
              <div className="fc-f"><i className="fas fa-feather" /><span className="fc-f-v">200+</span><span className="fc-f-l">&nbsp;bird species</span></div>
              <div className="fc-f"><i className="fas fa-clock" /><span className="fc-f-v">Feb–Jul</span><span className="fc-f-l">&nbsp;best season</span></div>
            </div>
            <div className="fc-chips">{['Wild Leopard','Elephant Herds','Sloth Bear','Crocodile','Coastal Lagoons'].map(c=><div key={c} className="fc-chip">{c}</div>)}</div>
            <div className="fc-btns"><div className="fc-btn-p"><i className="fas fa-eye" /> Explore Yala</div><div className="fc-btn-s"><i className="fas fa-paper-plane" /> Plan Safari</div></div>
          </div>
          <div className="fc-num">01</div>
        </div>

        <ImmCard id="minneriya" onOpen={onOpen}
          bg="https://pixelceylontours.com/wp-content/uploads/2026/03/minneriya-national-park_processed.webp"
          color={CW} eyeLabel="Elephant Gathering · UNESCO Adjacent"
          title="Minneriya<br />National Park"
          desc="The greatest elephant gathering on Earth — each dry season, 300+ wild elephants converge on the ancient Minneriya tank as its waters recede, creating one of nature's most spectacular wildlife spectacles."
          chips={['300+ Elephants','The Gathering','Ancient Tank','Painted Storks']}
          num="02" rtag="North Central Province" />

        <div className="g4 anim mt">
          {parks4.map(d => (
            <div key={d.id} className="dc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h180"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CW} label={d.label} /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-chips">{d.chips.map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <div className="dc-cta"><span className="dc-more">Explore <i className="fas fa-arrow-right" /></span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
