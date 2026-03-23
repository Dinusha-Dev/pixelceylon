import { Sdiv, Si, Badge, When, Cta } from './DestPrimitives';

const CB = 'var(--cb)';

export default function DestBeaches({ onOpen }) {
  const grid4 = [
    { id:'unawatuna', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Unawatuna-Beach_processed.webp', label:'Beach', region:'Southern Province', name:'Unawatuna', tagline:'A sheltered horseshoe bay of calm turquoise water — coral reefs, sea turtles and the most swimmable waters on the south coast.' },
    { id:'bentota', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Bentota.webp', label:'Beach', region:'Western Province', name:'Bentota & Beruwala', tagline:"Sri Lanka's water sports capital — turtle hatcheries, ayurveda spas and the magical Madu River mangrove safari." },
    { id:'hikkaduwa', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Hikkaduwa_processed.webp', label:'Beach', region:'Southern Province', name:'Hikkaduwa', tagline:"Sri Lanka's most accessible coral reef — snorkel with resident sea turtles metres from shore on beginner-friendly breaks." },
    { id:'tangalle', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Tangalle_processed.webp', label:'Beach', region:'Southern Province · Far South', name:'Tangalle', tagline:"Sri Lanka's most beautifully secluded coastline — ancient sea turtles nest at night under the stars on completely undeveloped bays." },
  ];
  return (
    <section className="sec dark">
      <div className="pw">
        <Sdiv icon="fa-umbrella-beach" />
        <Si color={CB} tag="Beaches & Coast"
          title='Golden Shores &amp;<br><em>Ocean</em> <span class="a">Wonders</span>'
          sub="Eight extraordinary coastal destinations — blue whale watching bays, world-class surf breaks, pristine coral reefs and 1,340km of Indian Ocean coastline."
          count="8" countLabel="Coastal Gems" />

        <div className="g-h anim">
          {/* Mirissa featured */}
          <div className="dc" onClick={() => onOpen('mirissa')}>
            <div className="dc-img h380"><img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Mirissa-Beach_processed.webp" alt="Mirissa" /><div className="dc-img-ov" /><Badge color={CB} label="Beach & Whale Watching" /></div>
            <div className="dc-body">
              <div className="dc-region"><i className="fas fa-map-marker-alt" />Southern Province · Whale Watching Capital</div>
              <div className="dc-name">Mirissa Beach</div>
              <div className="dc-tagline">A crescent of golden sand where blue whales — the largest creatures on Earth — surface just offshore. The world's premier blue whale watching destination and a legendary surf break.</div>
              <div className="dc-chips">{['Blue Whale Watching','Parrot Rock Sunset','Surf Breaks','Spinner Dolphins'].map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
              <When text="<strong>Nov – Apr</strong> · Whale boats depart 6:30 AM — book evening before" />
              <Cta />
            </div>
          </div>
          <div className="g-hr">
            <div className="dc" onClick={() => onOpen('trinco')}>
              <div className="dc-img h240"><img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Trincomalee_processed.webp" alt="Trinco" /><div className="dc-img-ov" /><Badge color={CB} label="Beach" /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />Eastern Province</div>
                <div className="dc-name">Trincomalee & Nilaveli</div>
                <div className="dc-tagline">Sri Lanka's east coast crown jewel — powder-white beaches, Pigeon Island marine park with blacktip reef sharks in one of Asia's finest natural harbours.</div>
                <div className="dc-chips">{['Pigeon Island','Dolphins','Fort Frederick'].map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <Cta />
              </div>
            </div>
            <div className="dc" onClick={() => onOpen('arugambay')}>
              <div className="dc-img h240"><img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Arugam-Bay_processed.webp" alt="Arugam Bay" /><div className="dc-img-ov" /><Badge color={CB} label="Surf" /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />Eastern Province · Surf Capital</div>
                <div className="dc-name">Arugam Bay</div>
                <div className="dc-tagline">Asia's iconic surf destination — a legendary right-hander, a laid-back lagoon village and wild elephants roaming the nearby jungle at dusk.</div>
                <div className="dc-chips">{['World-class Surfing','Pottuvil Lagoon','Elephant Rock'].map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <Cta />
              </div>
            </div>
          </div>
        </div>

        <div className="g4 anim mt">
          {grid4.map(d => (
            <div key={d.id} className="dc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h180"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CB} label={d.label} /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-cta"><span className="dc-more">Explore <i className="fas fa-arrow-right" /></span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
