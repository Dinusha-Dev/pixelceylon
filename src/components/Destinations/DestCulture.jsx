import { Sdiv, Si, Badge, When, CtaLight } from './DestPrimitives';

const CC = 'var(--cc)';

/* Light culture section */
export function DestCultureLight({ onOpen }) {
  const grid3 = [
    { id:'galle', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-Dutch-Fort_processed.webp', label:'UNESCO Heritage', region:'Southern Province · 1663', name:'Galle Fort', tagline:"A perfectly preserved 17th-century Dutch colonial walled city — cobbled streets, lighthouse, boutique galleries and rampart sunsets over the Indian Ocean. The most charming town in Sri Lanka.", chips:['Dutch Ramparts','Lighthouse','Boutique Stays'], when:"<strong>Nov – Apr</strong> · Sunset walk along the ramparts is unmissable every evening" },
    { id:'colombo', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/colombo_processed.webp', label:'Capital City', region:'Western Province · Commercial Capital', name:'Colombo', tagline:"A vibrant capital — colonial architecture beside gleaming skyscrapers, buzzing Pettah market, rooftop bars over the Indian Ocean and the National Museum's priceless treasures.", chips:['Pettah Market','Gangaramaya Temple','Galle Face Green'], when:"<strong>Year-round</strong> · Evening at Galle Face Green — street food and ocean breeze" },
    { id:'jaffna', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Jaffna_processed.webp', label:'Culture', region:"Northern Province · Tamil Heritage", name:'Jaffna', tagline:"Sri Lanka's proud Tamil cultural capital — majestic Hindu kovils with soaring gopuram towers, a 17th-century Portuguese fort and the most distinctive cuisine in the country.", chips:['Nallur Kovil','Jaffna Fort','Casuarina Beach'], when:"<strong>Jan – Sep</strong> · Nallur Festival (August) — one of Asia's most extraordinary Hindu celebrations" },
  ];
  return (
    <section className="sec light">
      <div className="pw">
        <Sdiv icon="fa-city" />
        <Si color={CC} tag="Culture & Heritage Cities"
          title='Sacred <em>Temples</em>,<br>Colonial <span class="a">Forts</span> &amp; Living Cities'
          sub="Five cities where Sri Lanka's living culture pulses strongest — from the sacred Tooth Relic in the hills of Kandy to the ramparts of a 17th-century Dutch fort."
          count="5" countLabel="Culture Cities" />

        {/* Featured kandy */}
        <div className="fc anim" onClick={() => onOpen('kandy')}>
          <div className="fc-bg" style={{ backgroundImage:"url('https://pixelceylontours.com/wp-content/uploads/2026/03/temple-of-tooth_processed.webp')" }} />
          <div className="fc-ov" />
          <div className="fc-tag"><div className="fc-tag-dot" style={{ background: CC }} /><span className="fc-tag-lbl" style={{ color: CC }}>UNESCO Heritage · Sri Lanka's Cultural Capital</span></div>
          <div className="fc-body">
            <div className="fc-region"><i className="fas fa-map-marker-alt" />Central Province · Hill Country Gateway · 500m</div>
            <h2 className="fc-title">Kandy &amp;<br />The Sacred Tooth</h2>
            <p className="fc-tagline">Sri Lanka's last royal capital and spiritual heart — home to the Temple of the Tooth Relic where the Buddha's tooth has been enshrined for 2,000 years. Perched around a serene lake ringed by forested hills, gateway to the Esala Perahera — the most spectacular procession in Asia.</p>
            <div className="fc-facts">
              <div className="fc-f"><i className="fas fa-pray" /><span className="fc-f-v">UNESCO</span><span className="fc-f-l">&nbsp;sacred city</span></div>
              <div className="fc-f"><i className="fas fa-calendar" /><span className="fc-f-v">2,000 years</span><span className="fc-f-l">&nbsp;royal capital</span></div>
              <div className="fc-f"><i className="fas fa-star" /><span className="fc-f-v">Esala Perahera</span><span className="fc-f-l">&nbsp;July–August</span></div>
              <div className="fc-f"><i className="fas fa-mountain" /><span className="fc-f-v">500m</span><span className="fc-f-l">&nbsp;elevation</span></div>
            </div>
            <div className="fc-chips">{['Temple of the Tooth','Kandy Lake','Royal Botanical Gardens','Perahera Procession','Kandyan Dance'].map(c=><div key={c} className="fc-chip">{c}</div>)}</div>
            <div className="fc-btns"><div className="fc-btn-p"><i className="fas fa-eye" /> Explore Kandy</div><div className="fc-btn-s"><i className="fas fa-paper-plane" /> Plan This Trip</div></div>
          </div>
          <div className="fc-num">01</div>
        </div>

        <div className="g3 anim mt">
          {grid3.map(d => (
            <div key={d.id} className="lc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h300"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CC} label={d.label} /></div>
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
      </div>
    </section>
  );
}

/* Dark culture section — IC grid + DC grid */
export function DestCultureDark({ onOpen }) {
  const ic3 = [
    { id:'colombo', bg:'https://pixelceylontours.com/wp-content/uploads/2026/03/colombo_processed.webp', eye:'Capital City · Western Province', title:'Colombo', desc:'A cosmopolitan port city of extraordinary energy — colonial forts, buzzing markets, world-class dining and a vibrant street art scene along the Indian Ocean promenade.', icon:'fa-city' },
    { id:'kandy-city', bg:'https://pixelceylontours.com/wp-content/uploads/2026/03/kandy_processed.webp', eye:'Hill Capital · Central Province', title:'Kandy', desc:'Sri Lanka\'s cultural soul — the last royal capital set around a shimmering lake, alive with traditional Kandyan dance, the world\'s most spectacular Buddhist festival and botanical gardens.', icon:'fa-theater-masks' },
    { id:'jaffna', bg:'https://pixelceylontours.com/wp-content/uploads/2026/03/Jaffna_processed.webp', eye:'Northern Province · Tamil Heart', title:'Jaffna', desc:"Sri Lanka's fascinating Tamil capital — ancient Nainativu temple rising from the lagoon, the island's most fiery and distinctive cuisine and a warm, resilient community with an extraordinary story.", icon:'fa-place-of-worship' },
  ];
  const dc3 = [
    { id:'galle-city', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-City_processed.webp', label:'Culture', region:'Southern Province', name:'Galle City', tagline:'Beyond the fort walls — pre-dawn fish auctions, independent coffee roasters and the deeply unhurried, sun-soaked rhythm of the real deep south.', chips:['Fish Market','Local Cafes','Colonial Architecture'] },
    { id:'negombo', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/negombo-city.webp', label:'Culture', region:'Western Province', name:'Negombo', tagline:'A centuries-old Catholic fishing community — Dutch-built canals, the extraordinary dawn fish auction and white-washed St Mary\'s church.', chips:['Fish Market','Dutch Canals','St. Mary\'s Church'] },
    { id:'mannar', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/mannar-island.webp', label:'Remote Island', region:'Northern Province', name:'Mannar Island', tagline:'One of Sri Lanka\'s most hauntingly beautiful destinations — ancient baobab trees planted by Arab traders 1,000 years ago and vast flamingo flocks at dusk.', chips:['Ancient Baobabs','Flamingo Flocks',"Adam's Bridge"] },
  ];
  return (
    <section className="sec dark">
      <div className="pw">
        <Sdiv icon="fa-city" />
        <Si color={CC} tag="Culture & Cities"
          title='Vibrant <em>Cities</em> &amp;<br><span class="a">Living Heritage</span>'
          sub="Six culturally extraordinary destinations — from the cosmopolitan capital to the Tamil heartland, and a remote island of flamingos and ancient baobab trees."
          count="6" countLabel="Cities & Culture" />

        <div className="g3c anim">
          {ic3.map(d => (
            <div key={d.id} className="ic" style={{ height:'300px', marginBottom:0, cursor:'pointer' }} onClick={() => onOpen(d.id)}>
              <div className="ic-bg" style={{ backgroundImage:`url('${d.bg}')` }} />
              <div className="ic-ov" />
              <div className="ic-body" style={{ maxWidth:'480px' }}>
                <div className="ic-eye"><div className="ic-eye-dot" style={{ background: CC }} /><span className="ic-eye-lbl" style={{ color: CC }}>{d.eye}</span></div>
                <h3 className="ic-title" style={{ fontSize:'2.1rem' }}>{d.title}</h3>
                <p className="ic-desc" style={{ fontSize:'.74rem' }}>{d.desc}</p>
                <div className="ic-btns"><div className="ic-btn p" style={{ fontSize:'.7rem', padding:'.45rem .9rem' }}><i className={`fas ${d.icon}`} /> Explore</div></div>
              </div>
            </div>
          ))}
        </div>

        <div className="g3 anim mt">
          {dc3.map(d => (
            <div key={d.id} className="dc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h210"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CC} label={d.label} /></div>
              <div className="dc-body">
                <div className="dc-region"><i className="fas fa-map-marker-alt" />{d.region}</div>
                <div className="dc-name">{d.name}</div>
                <div className="dc-tagline">{d.tagline}</div>
                <div className="dc-chips">{d.chips.map(c=><div key={c} className="dc-chip">{c}</div>)}</div>
                <div className="dc-cta"><span className="dc-more">Explore <i className="fas fa-arrow-right" /></span><button className="dc-plan" onClick={e=>e.stopPropagation()}><i className="fas fa-paper-plane" /> Plan</button></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
