import { Sdiv, Si, Badge, When, Cta, Svp, Svc, ImmCard } from './DestPrimitives';

const CU = 'var(--cu)';

function FeaturedSigiriya({ onOpen }) {
  return (
    <div className="fc anim" onClick={() => onOpen('sigiriya')}>
      <div className="fc-bg" style={{ backgroundImage: "url('https://pixelceylontours.com/wp-content/uploads/2026/02/sigirija1.webp')" }} />
      <div className="fc-ov" />
      <div className="fc-tag"><div className="fc-tag-dot" style={{ background: CU }} /><span className="fc-tag-lbl" style={{ color: CU }}>UNESCO World Heritage · No.1 Must-See</span></div>
      <div className="fc-body">
        <div className="fc-region"><i className="fas fa-map-marker-alt" />Cultural Triangle · Central Province · 200m Above the Jungle</div>
        <h2 className="fc-title">Sigiriya<br />Rock Fortress</h2>
        <p className="fc-tagline">A 5th-century royal sky-palace carved from a single volcanic monolith rising 200 metres above the jungle. Climb past ancient frescoes, walk mirror water gardens and pass through the Lion Paw Gate to a summit that once held an entire kingdom.</p>
        <div className="fc-facts">
          <div className="fc-f"><i className="fas fa-mountain" /><span className="fc-f-v">200m</span><span className="fc-f-l">&nbsp;above jungle</span></div>
          <div className="fc-f"><i className="fas fa-calendar" /><span className="fc-f-v">5th c. AD</span><span className="fc-f-l">&nbsp;royal citadel</span></div>
          <div className="fc-f"><i className="fas fa-users" /><span className="fc-f-v">1.2M+</span><span className="fc-f-l">&nbsp;visitors/yr</span></div>
          <div className="fc-f"><i className="fas fa-clock" /><span className="fc-f-v">Nov–May</span><span className="fc-f-l">&nbsp;best time</span></div>
        </div>
        <div className="fc-chips">{['Ancient Frescoes','Lion Paw Gate','Mirror Water Gardens','Summit Panorama','Boulder Gardens'].map(c=><div key={c} className="fc-chip">{c}</div>)}</div>
        <div className="fc-btns">
          <div className="fc-btn-p"><i className="fas fa-eye" /> Explore Sigiriya</div>
          <div className="fc-btn-s"><i className="fas fa-paper-plane" /> Plan This Trip</div>
        </div>
      </div>
      <div className="fc-num">01</div>
    </div>
  );
}

function SigiriyaSvp() {
  const items = [
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya1.webp', num:'Cloud Maiden Frescoes', name:'Cloud Maiden Frescoes', typeLabel:'5th Century Cave Murals', desc:'Sheltered 90m up the rock face, 22 extraordinary frescoes of celestial maidens remain luminous after 1,500 years — among the finest ancient art in all of Asia.', facts:[{icon:'fa-paint-brush',v:'22 of 500',l:'originals remain'},{icon:'fa-mountain',v:'90m',l:'up the rock'}], best:'Morning light makes the ochre pigments glow deepest' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted-1-scaled.webp', num:'Lion Paw Gate', name:'Lion Paw Gate', typeLabel:'Royal Entrance · 1,500 Years Old', desc:'Two enormous carved granite lion paws — each the size of a car — flank the final staircase. Once a full 14m lion formed this gateway; only the feet remain, yet they are among the most dramatic architectural fragments from the ancient world.', facts:[{icon:'fa-ruler',v:'14m',l:'original lion'},{icon:'fa-calendar',v:'5th c. AD',l:'carved'}], best:'Dawn — lion paw shadows are extraordinarily atmospheric' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted.webp', num:'Mirror Wall & Water Gardens', name:'Mirror Wall & Water Gardens', typeLabel:'Royal Landscaped Gardens', desc:'Symmetrical water gardens with marble-edged reflecting pools fed by gravity, and a polished lime-plaster wall once so perfect it reflected the king. Ancient graffiti poems form one of the world\'s oldest collections of public writing.', facts:[{icon:'fa-water',v:'1,500 yrs',l:'engineering'},{icon:'fa-pen',v:'Oldest',l:'public writings'}], best:'Early morning — pools mirror the entire rock in perfect stillness' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted-2.webp', num:'The Royal Summit', name:'The Royal Summit Platform', typeLabel:'Sky Palace · 360° Panorama', desc:'A full 1.6 hectares at 200m — where the entire royal palace once stood — commands a 360° panorama over jungle stretching to every horizon. To stand here at sunrise with cloud wisps drifting below is profound.', facts:[{icon:'fa-mountain',v:'200m',l:'elevation'},{icon:'fa-map',v:'1.6 ha',l:'summit'}], best:'Climb at 6 AM — reach summit at sunrise, utterly transformative' },
  ];
  return (
    <Svp icon="fa-layer-group" title="Key Sites Within Sigiriya" sub="Four unmissable highlights — each extraordinary in its own right" count="4 sites">
      {items.map(d => <Svc key={d.name} {...d} typeColor={CU} />)}
    </Svp>
  );
}

function AnuradhapuraSvp() {
  const items = [
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted-4.webp', num:'Sri Maha Bodhi', name:'Sri Maha Bodhi', typeLabel:'Sacred Tree · 288 BC', desc:'The most sacred tree on Earth — a branch of the very Bodhi tree under which the Buddha attained enlightenment, planted in 288 BC. The oldest historically documented tree in the world, worshipped for 2,250 years.', facts:[{icon:'fa-tree',v:'2,250+',l:'years old'},{icon:'fa-calendar',v:'288 BC',l:'planted'}], best:'Dawn puja at 6 AM — oil lamps, lotus flowers, profound devotion' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Anuradhapura_processed.webp', num:'Ruwanwelisaya', name:'Ruwanwelisaya Stupa', typeLabel:'Great Dagoba · 103m · 140 BC', desc:'A dazzling white hemisphere of 103 metres built in 140 BC, said to enshrine relics of the Buddha. A procession of life-size stone elephants surrounds its base.', facts:[{icon:'fa-ruler-vertical',v:'103m',l:'height'},{icon:'fa-calendar',v:'140 BC',l:'built'}], best:'Dusk — the great white stupa glows pure gold at sunset' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted-3.webp', num:'Abhayagiri', name:'Abhayagiri Monastery', typeLabel:'Monastery · 75m Stupa', desc:'Once the largest monastery in Asia — 5,000 monks, a 75m stupa and an ancient centre of Buddhism that welcomed Chinese and Indian pilgrims for centuries.', facts:[{icon:'fa-ruler-vertical',v:'75m',l:'stupa'},{icon:'fa-users',v:'5,000',l:'monks'}], best:'Best explored by bicycle — vast grounds, deeply rewarding' },
    { img:'https://pixelceylontours.com/wp-content/uploads/2026/03/image_converted-5.webp', num:'Mihintale', name:'Mihintale Sacred Mountain', typeLabel:'Birthplace of Buddhism · Sri Lanka', desc:'The holy mountain where Buddhism arrived in Sri Lanka in 247 BC. Climb 1,840 ancient stone steps to the summit stupa above a sea of forest.', facts:[{icon:'fa-stairs',v:'1,840',l:'steps'},{icon:'fa-moon',v:'Poson',l:'festival'}], best:'Poson full moon (June) — pilgrims climb by torchlight at midnight' },
  ];
  return (
    <Svp icon="fa-layer-group" title="Iconic Sites Within Anuradhapura" sub="The 4 most extraordinary monuments of the ancient sacred city" count="4 sites">
      {items.map(d => <Svc key={d.name} {...d} typeColor={CU} />)}
    </Svp>
  );
}

export default function DestUNESCO({ onOpen }) {
  return (
    <section className="sec dark">
      <div className="pw">
        <Sdiv icon="fa-award" />
        <Si color={CU} tag="UNESCO World Heritage"
          title='Ancient <em>Kingdoms</em> &amp;<br>Sacred <span class="a">Wonders</span>'
          sub="Eight of humanity's most extraordinary sites — royal citadels, cave temples, primeval rainforests and cloud-draped montane wildernesses inscribed for their universal outstanding value."
          count="8" countLabel="UNESCO Sites" />

        <FeaturedSigiriya onOpen={onOpen} />
        <SigiriyaSvp />

        {/* Anuradhapura + Polonnaruwa / Dambulla */}
        <div className="g-h anim mt">
          <div className="dc" onClick={() => onOpen('anuradhapura')}>
            <div className="dc-img h380"><img src="https://pixelceylontours.com/wp-content/uploads/2026/03/Anuradhapura_processed.webp" alt="Anuradhapura" /><div className="dc-img-ov" /><Badge color={CU} label="UNESCO Heritage" /></div>
            <div className="dc-body">
              <div className="dc-region"><i className="fas fa-map-marker-alt" />North Central Province · 3rd Century BC</div>
              <div className="dc-name">Anuradhapura</div>
              <div className="dc-tagline">Sri Lanka's most ancient capital — colossal stupas, the world's oldest planted tree and vast sacred complexes across 100 km². The oldest continuously occupied city in Asia and the cradle of Theravada Buddhism.</div>
              <div className="dc-chips">{['Sri Maha Bodhi','Ruwanwelisaya','Abhayagiri','Mihintale'].map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
              <When text="<strong>Year-round</strong> · Cycling the park at dawn reveals hidden stupas deep in the forest" />
              <Cta />
            </div>
          </div>
          <div className="g-hr">
            <div className="dc" onClick={() => onOpen('polonnaruwa')}>
              <div className="dc-img h240"><img src="https://pixelceylontours.com/wp-content/uploads/2026/03/polonnaruwa_processed.webp" alt="Polonnaruwa" /><div className="dc-img-ov" /><Badge color={CU} label="UNESCO" /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />North Central Province</div>
                <div className="dc-name">Polonnaruwa</div>
                <div className="dc-tagline">Sri Lanka's medieval capital — royal palaces, moonstone carvings and the serene Gal Vihara rock sculptures that have stood for 800 years.</div>
                <div className="dc-chips">{['Gal Vihara','Royal Palace','Vatadage'].map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <Cta />
              </div>
            </div>
            <div className="dc" onClick={() => onOpen('dambulla')}>
              <div className="dc-img h240"><img src="https://pixelceylontours.com/wp-content/uploads/2026/03/dambulla-cave-temple_processed.webp" alt="Dambulla" /><div className="dc-img-ov" /><Badge color={CU} label="UNESCO" /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />Central Province</div>
                <div className="dc-name">Dambulla Cave Temple</div>
                <div className="dc-tagline">Five sacred caves harbouring 80 gilded Buddhas and 2,100m² of extraordinary ceiling paintings — Asia's most magnificent cave temple.</div>
                <div className="dc-chips">{['80 Buddhas','Cave Murals','Rock Summit'].map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <Cta />
              </div>
            </div>
          </div>
        </div>

        <AnuradhapuraSvp />

        {/* Kandy + Galle + Sinharaja */}
        <div className="g3 anim mt">
          {[
            { id:'kandy', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/kandy_processed.webp', region:"Hill Capital · 500m", name:"Temple of the Sacred Tooth", tagline:"Sri Lanka's most revered Buddhist shrine — the sacred tooth relic in a lakeside palace. Three times each day drums fill the air in extraordinary devotion.", chips:['Puja Ceremony','Kandy Lake Walk','Esala Perahera'], when:"<strong>Year-round</strong> · 6:30 PM candlelit puja — arrive 30 min early" },
            { id:'galle', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-City_processed.webp', region:"Southern Province · Ocean Fortress", name:"Galle Dutch Fort", tagline:"A living colonial city enclosed within 17th-century Dutch ramparts — the finest European fortress in Asia, fully inhabited and perfectly preserved.", chips:['Ramparts Sunset Walk','Lighthouse','Colonial Streets'], when:"<strong>Nov – Apr</strong> · Sunset walk on the ramparts — ocean on both sides" },
            { id:'sinharaja', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Sinharaja-Forest_processed.webp', region:"Sabaragamuwa / Southern Province", name:"Sinharaja Rainforest", tagline:"Sri Lanka's last great primary rainforest — a UNESCO Biosphere Reserve where 60% of trees exist nowhere else on Earth and 147 extraordinary bird species fill the ancient canopy with song.", chips:['147 Endemic Birds','Dawn Trek','Forest Waterfalls'], when:"<strong>Jan – Apr &amp; Aug – Sep</strong> · Dawn birding — rare species found nowhere else" },
          ].map(d => (
            <div key={d.id} className="dc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h240"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CU} label="UNESCO" /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-chips">{d.chips.map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <When text={d.when} />
                <Cta />
              </div>
            </div>
          ))}
        </div>

        <ImmCard id="highlands" onOpen={onOpen}
          bg="https://pixelceylontours.com/wp-content/uploads/2026/03/Knuckles-Mountain_processed.webp"
          color={CU} eyeLabel="UNESCO Natural Heritage · Inscribed 2010"
          title="Central Highlands<br />of Sri Lanka"
          desc="A trilogy of primordial montane rainforests — Peak Wilderness, Horton Plains and the Knuckles Forest — protecting 56,844 ha of cloud forest where leopards roam and World's End drops 870m into perpetual mist."
          chips={["World's End 870m","Adam's Peak","Knuckles Trek","Sri Lanka Leopard"]}
          num="08" rtag="Central & Sabaragamuwa · 2,524m" />
      </div>
    </section>
  );
}
