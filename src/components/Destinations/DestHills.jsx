import { Sdiv, Si, Badge, When, Svp, Svc, CtaLight } from './DestPrimitives';

const CH = 'var(--ch)';

function EllaSvp() {
  return (
    <Svp icon="fa-train" iconStyle={{ background:'rgba(94,196,110,.1)', color:CH }} title="Highlights Within & Around Ella" sub="Three iconic experiences that make Ella Sri Lanka's most unforgettable hill station" count="3 highlights">
      <Svc img="https://pixelceylontours.com/wp-content/uploads/2026/03/Nine-Archd.webp" num="Nine Arch Bridge" name="Nine Arch Bridge" typeColor={CH} typeLabel="Colonial Railway · 1921"
        desc="Sri Lanka's most photographed landmark — nine stone arches spanning a jungle gorge, built entirely without steel during WWI. The blue Badulla train crosses at 8:07 AM. To stand in the jungle below as it inches across those arches through morning mist is a moment of pure magic."
        facts={[{icon:'fa-train',v:'8:07 AM',l:'crossing'},{icon:'fa-calendar',v:'1921',l:'built'}]} best="Be in position by 7:50 AM — the train appears through morning mist" />
      <Svc img="https://pixelceylontours.com/wp-content/uploads/2026/03/alla-hike.webp" num="Ella Rock" name="Ella Rock Hike" typeColor={CH} typeLabel="Mountain Hike · 1,041m"
        desc="The finest hike in the Sri Lankan highlands — a two-hour ascent through tea estates and jungle to a summit commanding one of the most spectacular panoramas in Sri Lanka: the entire Ella Valley, the Nine Arch Bridge below, and the lowland plains stretching to the Indian Ocean."
        facts={[{icon:'fa-mountain',v:'1,041m',l:'summit'},{icon:'fa-walking',v:'2 hrs',l:'each way'}]} best="Start at 6 AM for mist-filled valley views at sunrise from the summit" planLabel="Plan Hike" />
      <Svc img="https://pixelceylontours.com/wp-content/uploads/2026/03/little-adams-peak.webp" num="Little Adam's Peak" name="Little Adam's Peak" typeColor={CH} typeLabel="Easy Summit · 1,141m"
        desc="The most accessible sunrise hike in the highlands — a gentle 45-minute walk through tea estates to a summit that perfectly frames Ella Gap and the Nine Arch Bridge far below."
        facts={[{icon:'fa-mountain',v:'1,141m',l:'summit'},{icon:'fa-walking',v:'45 min',l:'easy'}]} best="Sunrise from the summit — the whole Ella valley turns gold below you" planLabel="Plan Hike" />
    </Svp>
  );
}

export default function DestHills({ onOpen }) {
  const grid3a = [
    { id:'ella', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp', region:"Uva Province · Most Photogenic Village", name:"Ella & Nine Arch Bridge", tagline:"Sri Lanka's most beloved hill station — the iconic Nine Arch Bridge in morning mist and the world's most scenic train.", chips:['Nine Arch Bridge','Ella Rock Hike','Tea Plantations','Scenic Train'], when:"<strong>Year-round</strong> · Nine Arch Bridge at 8 AM — the blue train through morning mist" },
    { id:'nuwaraeliya', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/nuwarad-eliya-scaled.webp', region:"'Little England' · 1,868m", name:"Nuwara Eliya", tagline:"Endless rolling tea estates, colonial bungalows, cool misty mornings and the finest Ceylon tea factory tours at 1,868 metres.", chips:['Tea Factory Tours','Gregory Lake','Colonial Bungalows'], when:"<strong>Year-round</strong> · Pedro Tea Estate — taste fresh high-grown Ceylon tea on the hillside" },
    { id:'hortonplains', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Horton-Plains_processed.webp', region:"Central Province · 2,100m", name:"Horton Plains & World's End", tagline:"A silent high-altitude plateau at 2,100m — walk misty dawn trails to World's End, where the earth falls 870m into valleys far below.", chips:["World's End 870m","Baker's Falls",'Cloud Forest'], when:"<strong>Jan – Mar</strong> · Arrive before 9 AM — clouds obscure the view by 10" },
  ];
  const grid3b = [
    { id:'adamspeak', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Adams-Peak_processed.webp', label:'Sacred Pilgrimage', region:"Sabaragamuwa · 2,243m", name:"Adam's Peak (Sri Pada)", tagline:"Sri Lanka's most sacred mountain — climb 5,500+ steps by torchlight among pilgrims to witness the extraordinary triangular shadow the peak casts across clouds at dawn.", chips:['Night Pilgrimage','Summit Sunrise','4 Religions'], when:"<strong>Dec – May</strong> · Begin at midnight to reach summit at dawn for the shadow" },
    { id:'haputale', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/haputhale.webp', label:'Hill Country', region:"Uva Province · 1,431m", name:"Haputale & Lipton's Seat", tagline:"Trek through Dambatenne tea estate to Lipton's Seat, where Thomas Lipton declared the finest view in the world across 200km of tea country.", chips:["Lipton's Seat",'Tea Estate Walk','360° Panorama'], when:"<strong>Year-round</strong> · Arrive by 9 AM — panorama disappears behind cloud by mid-morning" },
    { id:'knuckles', img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Knuckles-Mountain_processed.webp', label:'UNESCO Buffer', region:"Central Province", name:"Knuckles Mountain Range", tagline:"Sri Lanka's finest trekking wilderness — mist-draped cloud forest, hidden waterfalls and village homestays where you fall asleep to the rainforest.", chips:['Cloud Forest Trek','Village Homestays','Corbetts Gap'], when:"<strong>Jan – Apr</strong> · Village-to-village multi-day treks with local homestays" },
  ];
  return (
    <section className="sec sand">
      <div className="pw">
        <Sdiv icon="fa-mountain" />
        <Si color={CH} tag="Hill Country"
          title='Misty <em>Peaks</em> &amp;<br><span class="a">Tea Highlands</span>'
          sub="Six captivating highland destinations — rolling colonial tea estates, the world's most scenic railway, sacred summits and cliff-top escarpments shrouded in cool mountain mist."
          count="6" countLabel="Highland Gems" />

        <div className="g3 anim">
          {grid3a.map(d => (
            <div key={d.id} className="lc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h300"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CH} label="Hill Country" /></div>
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

        <EllaSvp />

        <div className="g3 anim mt">
          {grid3b.map(d => (
            <div key={d.id} className="lc" onClick={() => onOpen(d.id)}>
              <div className="dc-img h210"><img src={d.img} alt={d.name} /><div className="dc-img-ov" /><Badge color={CH} label={d.label} /></div>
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
