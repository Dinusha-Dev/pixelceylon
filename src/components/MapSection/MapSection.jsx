import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import styles from './MapSection.module.css';

// ── Constants ──────────────────────────────────────────────────────────────
const CAT_COLOR = {
  unesco: '#f5a623', wildlife: '#2db87d', beach: '#12c8d8',
  hills: '#5ec46e', culture: '#9b7fe8', experience: '#e17055',
};
const CAT_ICON = {
  unesco: 'fa-award', wildlife: 'fa-paw', beach: 'fa-umbrella-beach',
  hills: 'fa-mountain', culture: 'fa-city', experience: 'fa-star',
};
const CAT_NAMES = {
  unesco: 'UNESCO Heritage', wildlife: 'Wildlife & Safari',
  beach: 'Beaches & Coast', hills: 'Hill Country', culture: 'Culture & Cities',
};

const FILTER_CATS = [
  { id: 'all',      label: 'All',      icon: 'fa-globe',          bg: 'rgba(14,154,170,.2)',   color: '#12c8d8', accentColor: '#0e9aaa' },
  { id: 'unesco',   label: 'UNESCO',   icon: 'fa-award',          bg: 'rgba(245,166,35,.18)',  color: '#f5a623', accentColor: '#f5a623' },
  { id: 'wildlife', label: 'Wildlife', icon: 'fa-paw',            bg: 'rgba(45,184,125,.18)',  color: '#2db87d', accentColor: '#2db87d' },
  { id: 'beach',    label: 'Beaches',  icon: 'fa-umbrella-beach', bg: 'rgba(18,200,216,.18)',  color: '#12c8d8', accentColor: '#12c8d8' },
  { id: 'hills',    label: 'Hills',    icon: 'fa-mountain',       bg: 'rgba(94,196,110,.18)',  color: '#5ec46e', accentColor: '#5ec46e' },
  { id: 'culture',  label: 'Culture',  icon: 'fa-city',           bg: 'rgba(155,127,232,.18)', color: '#9b7fe8', accentColor: '#9b7fe8' },
];

const SPOTS = [
  {id:'sigiriya',name:'Sigiriya Rock Fortress',cat:'unesco',cLabel:'UNESCO Heritage',region:'Cultural Triangle · Central Province',lat:7.9570,lng:80.7603,tagline:"A 5th-century royal citadel carved from a 200-metre volcanic rock — ancient frescoes, mirror water gardens and sweeping jungle panoramas.",hint:'Lion Rock: 200m above the jungle since 5th century AD',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya_processed.webp',facts:[{i:'fa-mountain',l:'Height',v:'200 m'},{i:'fa-calendar',l:'Era',v:'5th century AD'},{i:'fa-users',l:'Visitors',v:'1.2M+'}],best:'Nov – May',note:'Climb at 6 AM to beat crowds and catch sunrise over the jungle',chips:['Ancient Frescoes','Lion Paw Gate','Water Gardens','Panoramic Summit']},
  {id:'anuradhapura',name:'Anuradhapura',cat:'unesco',cLabel:'UNESCO Heritage',region:'North Central Province',lat:8.3468,lng:80.3960,tagline:"One of the world's oldest continuously inhabited cities — home to the 2,250-year-old Sri Maha Bodhi, the most sacred tree on Earth.",hint:'Founded 3rd century BC — the 2,250-yr-old Bodhi Tree lives here',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Anuradhapura_processed.webp',facts:[{i:'fa-tree',l:'Sacred Tree',v:'2,250 yrs'},{i:'fa-calendar',l:'Founded',v:'3rd c. BC'},{i:'fa-bicycle',l:'Best Way',v:'Cycling'}],best:'Year-round',note:'Cycling the archaeological park reveals hidden stupas far from the main path',chips:['Sri Maha Bodhi','Ruwanwelisaya Stupa','Abhayagiri Temple','Cycling Tour']},
  {id:'polonnaruwa',name:'Polonnaruwa',cat:'unesco',cLabel:'UNESCO Heritage',region:'North Central Province',lat:7.9403,lng:81.0027,tagline:"Sri Lanka's breathtaking medieval capital — royal palaces, moonstone carvings and the serene Gal Vihara rock sculptures intact after 800 years.",hint:'Medieval capital with Gal Vihara rock sculptures',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/polonnaruwa_processed.webp',facts:[{i:'fa-crown',l:'Capital Era',v:'11th–13th c.'},{i:'fa-image',l:'Highlight',v:'Gal Vihara'},{i:'fa-award',l:'Status',v:'UNESCO WHS'}],best:'Nov – Apr',note:'Early morning light makes the ancient stone sculptures glow golden',chips:['Royal Palace','Gal Vihara','Vatadage Shrine','Moonstone Carvings']},
  {id:'dambulla',name:'Dambulla Cave Temple',cat:'unesco',cLabel:'UNESCO Heritage',region:'Central Province',lat:7.8599,lng:80.6487,tagline:"Five sacred caves shelter 80 gilded Buddha statues and 2,100 m² of ceiling paintings — Asia's finest cave temple complex.",hint:"80 gilded Buddhas inside 5 sacred caves — Asia's finest",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/dambulla-cave-temple_processed.webp',facts:[{i:'fa-place-of-worship',l:'Caves',v:'5 chambers'},{i:'fa-spa',l:'Statues',v:'80 Buddhas'},{i:'fa-award',l:'Status',v:'UNESCO WHS'}],best:'Nov – Apr',note:'Arrive at 7:30 AM opening before tour buses for meditative silence',chips:['Cave Paintings','2,100 m² Murals','Golden Temple','Rock Summit View']},
  {id:'kandy',name:'Temple of the Tooth',cat:'unesco',cLabel:'UNESCO Heritage',region:'Kandy · Hill Capital',lat:7.2942,lng:80.6418,tagline:"Sri Lanka's most sacred Buddhist shrine — housing a tooth relic of the Buddha. Three daily puja ceremonies fill candlelit halls with incense and drums.",hint:'Sacred tooth relic enshrined since 4th century AD',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/temple-of-tooth_processed.webp',facts:[{i:'fa-pray',l:'Puja',v:'3× daily'},{i:'fa-mountain',l:'Altitude',v:'500 m'},{i:'fa-award',l:'Status',v:'UNESCO WHS'}],best:'Year-round',note:'The 6:30 PM candlelit puja is the most atmospheric — arrive 30 min early',chips:['Puja Ceremony','Kandy Lake','Cultural Dance Show','Royal Museum']},
  {id:'galle',name:'Galle Dutch Fort',cat:'unesco',cLabel:'UNESCO Heritage',region:'Southern Province',lat:6.0270,lng:80.2168,tagline:"A living colonial fort city — Dutch ramparts, cobblestone lanes, boutique cafés and the finest preserved European fortification in Asia.",hint:'Best-preserved European fort in Asia — still lived in',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-Dutch-Fort_processed.webp',facts:[{i:'fa-fort-awesome-alt',l:'Built',v:'1663 Dutch'},{i:'fa-water',l:'Setting',v:'Ocean-front'},{i:'fa-award',l:'Status',v:'UNESCO WHS'}],best:'Nov – Apr',note:"Sunset walk along the fort ramparts is one of Sri Lanka's top experiences",chips:['Fort Ramparts Walk','Lighthouse','Colonial Streets','Boutique Shops']},
  {id:'sinharaja',name:'Sinharaja Forest',cat:'unesco',cLabel:'UNESCO Biosphere',region:'Sabaragamuwa / Southern Province',lat:6.3963,lng:80.4998,tagline:"Sri Lanka's last pristine primary rainforest — a UNESCO Biosphere Reserve with 60% endemic trees and 147 extraordinary bird species.",hint:"Last intact tropical rainforest — 60% endemic species",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Sinharaja-Forest_processed.webp',facts:[{i:'fa-tree',l:'Forest Area',v:'11,187 ha'},{i:'fa-dove',l:'Bird Species',v:'147'},{i:'fa-award',l:'Status',v:'UNESCO WHS'}],best:'Jan – Apr · Aug – Sep',note:'Dawn bird-watching with local guides reveals extremely rare endemic species',chips:['Endemic Birds','Guided Trek','Forest Waterfalls','Purple-faced Langur']},
  {id:'centralhighlands',name:'Central Highlands of Sri Lanka',cat:'unesco',cLabel:'UNESCO Natural Heritage',region:'Central & Sabaragamuwa Province',lat:6.8068,lng:80.6500,tagline:"Sri Lanka's newest UNESCO World Heritage Site (2010) — a trio of pristine montane rainforests: Peak Wilderness, Horton Plains and the Knuckles Conservation Forest.",hint:"Three montane rainforests inscribed UNESCO 2010 — leopard, langur & endemic flora",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Knuckles-Mountain_processed.webp',facts:[{i:'fa-mountain',l:'Highest Point',v:'2,524 m'},{i:'fa-tree',l:'Total Area',v:'56,844 ha'},{i:'fa-award',l:'Inscribed',v:'2010'}],best:'Dec – May',note:"Horton Plains dawn walk to World's End cliff drops 870 m into mist-filled valleys — arrive at 6 AM",chips:["World's End Cliff","Adam's Peak Pilgrimage","Knuckles Trek","Purple-faced Langur","Sri Lanka Leopard"]},
  {id:'yala',name:'Yala National Park',cat:'wildlife',cLabel:'Wildlife Safari',region:'Southern Province',lat:6.2808,lng:81.3225,tagline:"The highest leopard density per km² anywhere on Earth — plus wild elephants, sloth bears, mugger crocodiles and 215+ bird species.",hint:"World's highest leopard density — unforgettable jeep safaris",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Yala-National-Park_processed.webp',facts:[{i:'fa-paw',l:'Famous For',v:'Leopards'},{i:'fa-map',l:'Area',v:'979 km²'},{i:'fa-dove',l:'Birds',v:'215+'}],best:'Feb – Jul',note:'Dawn and dusk jeep drives offer the best leopard sightings near waterholes',chips:['Leopard Safaris','Wild Elephants','Sloth Bears','Coastal Lagoons']},
  {id:'udawalawe',name:'Udawalawe National Park',cat:'wildlife',cLabel:'Wildlife Safari',region:'Sabaragamuwa / Uva Province',lat:6.4782,lng:80.8924,tagline:"Sri Lanka's best park for guaranteed elephant sightings — herds of 200+ elephants roam open grasslands around a glittering reservoir.",hint:'Herds of 200+ elephants roam open plains daily',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Udawalawe-National-Park_processed.webp',facts:[{i:'fa-map',l:'Area',v:'308 km²'},{i:'fa-sun',l:'Best Drive',v:'6 AM / 3 PM'},{i:'fa-paw',l:'Elephants',v:'700+'}],best:'Year-round',note:'The Elephant Transit Home here rehabilitates orphaned baby elephants',chips:['Elephant Herds','Water Buffalo','Crocodiles','Reservoir Views']},
  {id:'minneriya',name:'Minneriya National Park',cat:'wildlife',cLabel:'Wildlife Safari',region:'North Central Province',lat:8.0296,lng:80.9076,tagline:"Home to 'The Gathering' — one of Earth's greatest wildlife spectacles as 300+ wild elephants converge on the ancient Minneriya tank each dry season.",hint:"'The Gathering' — 300+ elephants meet each dry season",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/minneriya-national-park_processed.webp',facts:[{i:'fa-map',l:'Area',v:'88.9 km²'},{i:'fa-calendar',l:'Best Season',v:'Jun – Oct'},{i:'fa-paw',l:'Peak',v:'300+ elephants'}],best:'Jun – Oct',note:'Combine with Kaudulla park for the widest chance of finding the elephant herd',chips:["'The Gathering'",'Sambar Deer','Painted Stork','Ancient Reservoir']},
  {id:'wilpattu',name:'Wilpattu National Park',cat:'wildlife',cLabel:'Wildlife Safari',region:'North Western Province',lat:8.4556,lng:80.0176,tagline:"Sri Lanka's largest national park — a hauntingly beautiful wilderness of natural lakes called villus, with secretive leopards and sloth bears.",hint:"Sri Lanka's largest park — natural lake wilderness",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/leaport-tour.webp',facts:[{i:'fa-map',l:'Area',v:'1,317 km²'},{i:'fa-water',l:'Feature',v:'Villu Lakes'},{i:'fa-paw',l:'Famous For',v:'Leopard & Bear'}],best:'Feb – Oct',note:'Far fewer tourists than Yala means more authentic wildlife encounters',chips:['Leopards','Sloth Bears','Flamingos','Villu Lakes']},
  {id:'pinnawala',name:'Pinnawala Elephant Orphanage',cat:'wildlife',cLabel:'Wildlife Safari',region:'Kegalle · Sabaragamuwa Province',lat:7.2760,lng:80.0700,tagline:"Watch 90+ rescued elephants being fed and bathing twice daily in the Maha Oya river — the world's largest captive elephant herd in a natural setting.",hint:'90+ rescued elephants · river bathing 10 AM & 2 PM · baby elephants',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/pinnawala_processed.webp',facts:[{i:'fa-paw',l:'Residents',v:'90+ elephants'},{i:'fa-water',l:'River Bath',v:'10 AM & 2 PM'},{i:'fa-camera',l:'Photos',v:'Get close'}],best:'Year-round',chips:['River Bathing','Baby Elephants','Feeding Session','Photography']},
  {id:'kumana',name:'Kumana National Park',cat:'wildlife',cLabel:'Wildlife Safari',region:'Eastern Province · Near Arugam Bay',lat:6.5800,lng:81.6833,tagline:"A remote, pristine park famous for spectacular bird migrations — thousands of painted storks, herons and pelicans nest around the ancient Kumana lagoon.",hint:'Remote wetland · 255 bird species · rarely visited gem',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Kumana-National-Park_processed.webp',facts:[{i:'fa-dove',l:'Birds',v:'255 species'},{i:'fa-map',l:'Area',v:'36,096 ha'},{i:'fa-water',l:'Feature',v:'Kumana Lagoon'}],best:'Apr – Jul',chips:['Bird Migration','Painted Stork','Wild Buffaloes','Mangrove Forest']},
  {id:'mirissa',name:'Mirissa Beach',cat:'beach',cLabel:'Beach & Coast',region:'Southern Province',lat:5.9483,lng:80.4716,tagline:"Golden crescent beach fringed by coconut palms — the world's premier blue whale watching destination and a legendary surf spot.",hint:'Blue whale capital of the world + crescent paradise beach',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Trincomalee_processed.webp',facts:[{i:'fa-fish',l:'Famous For',v:'Blue Whales'},{i:'fa-umbrella-beach',l:'Vibe',v:'Relaxed'},{i:'fa-water',l:'Surf',v:'Nov – Apr'}],best:'Nov – Apr',note:'Blue whale watching boats leave at 6:30 AM — book the night before',chips:['Blue Whale Watching','Parrot Rock Sunset','Surf Breaks','Coconut Tree Hill']},
  {id:'unawatuna',name:'Unawatuna Beach',cat:'beach',cLabel:'Beach & Coast',region:'Southern Province',lat:6.0106,lng:80.2494,tagline:"A sheltered horseshoe bay with calm turquoise waters — perfect for snorkelling coral reefs, lazy beach days, and fresh seafood at candlelit restaurants.",hint:'Sheltered horseshoe bay — top snorkelling & seafood',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Arugam-Bay_processed.webp',facts:[{i:'fa-water',l:'Swimming',v:'Calm year-round'},{i:'fa-fish',l:'Snorkelling',v:'Coral reef'},{i:'fa-utensils',l:'Food',v:'Excellent'}],best:'Nov – Apr',chips:['Snorkelling','Jungle Beach','Peace Pagoda','Sunset Dining']},
  {id:'trincomalee',name:'Trincomalee & Nilaveli',cat:'beach',cLabel:'Beach & Coast',region:'Eastern Province',lat:8.5674,lng:81.2330,tagline:"Sri Lanka's east coast gem — pristine white-sand beaches, spectacular snorkelling around Pigeon Island, and spinner dolphins in a natural harbour.",hint:'East coast paradise — Pigeon Island reef & spinner dolphins',img:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=600&auto=format&fit=crop&q=80',facts:[{i:'fa-umbrella-beach',l:'Beach',v:'Nilaveli'},{i:'fa-fish',l:'Snorkelling',v:'Pigeon Island'},{i:'fa-water',l:'Wildlife',v:'Spinner Dolphins'}],best:'May – Sep',chips:['Pigeon Island','Snorkelling','Whale Watching','Fort Frederick']},
  {id:'arugambay',name:'Arugam Bay',cat:'beach',cLabel:'Beach & Coast',region:'Eastern Province',lat:6.8399,lng:81.8354,tagline:"Asia's iconic surf spot — a laid-back lagoon village with world-class right-hander waves and abundant wildlife on the doorstep.",hint:"Asia's top surf spot — legendary right-hander waves",img:'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&auto=format&fit=crop&q=80',facts:[{i:'fa-water',l:'Surf Break',v:'World-class'},{i:'fa-paw',l:'Wildlife',v:'Elephants nearby'},{i:'fa-sun',l:'Season',v:'May – Oct'}],best:'May – Oct',chips:['Surfing','Pottuvil Lagoon','Elephant Rock','Baobab Tree']},
  {id:'bentota',name:'Bentota & Beruwala',cat:'beach',cLabel:'Beach & Coast',region:'Western Province',lat:6.4269,lng:80.0000,tagline:"The golden stretch of Sri Lanka's west coast — water sports, ayurveda resorts, sea turtle hatcheries, and the Madu River lagoon teeming with birds.",hint:'Water sports capital + turtle hatcheries & Madu River',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Bentota.webp',facts:[{i:'fa-water',l:'Activities',v:'Water Sports'},{i:'fa-leaf',l:'Wellness',v:'Ayurveda'},{i:'fa-fish',l:'Conservation',v:'Sea Turtles'}],best:'Nov – Apr',chips:['Water Sports','Turtle Hatchery','Madu River Safari','Ayurveda Spa']},
  {id:'hikkaduwa',name:'Hikkaduwa',cat:'beach',cLabel:'Beach & Coast',region:'Southern Province · West Coast',lat:6.1395,lng:80.1034,tagline:"Sri Lanka's most accessible coral reef sanctuary — snorkel with resident sea turtles just metres from shore, learn to surf and enjoy a lively beachfront.",hint:'Coral reef snorkelling · sea turtles · lively surf town',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Hikkaduwa_processed.webp',facts:[{i:'fa-fish',l:'Highlight',v:'Coral Reef'},{i:'fa-water',l:'Surf',v:'Beginner breaks'},{i:'fa-paw',l:'Wildlife',v:'Sea Turtles'}],best:'Nov – Apr',chips:['Coral Reef Snorkelling','Sea Turtle Sanctuary','Surf Lessons','Beach Nightlife']},
  {id:'tangalle',name:'Tangalle',cat:'beach',cLabel:'Beach & Coast',region:'Southern Province · Far South Coast',lat:6.0232,lng:80.7982,tagline:"Sri Lanka's most secluded south coast — wide undeveloped bays, ancient turtle nesting beaches and rocky headland coves far from the tourist trail.",hint:'Secluded unspoilt beaches · sea turtle nesting · peaceful far south',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Tangalle_processed.webp',facts:[{i:'fa-umbrella-beach',l:'Vibe',v:'Secluded & Wild'},{i:'fa-water',l:'Turtles',v:'Nesting beach'},{i:'fa-sun',l:'Coast',v:'Far South'}],best:'Nov – Apr',chips:['Turtle Nesting','Rekawa Lagoon','Remote Coves','Blow Hole']},
  {id:'negombo-beach',name:'Negombo Beach',cat:'beach',cLabel:'Beach & Coast',region:'Western Province · Near Airport',lat:7.1500,lng:79.8500,tagline:"Sri Lanka's gateway beach — a lively west coast strip with Dutch-built canals, dawn fish auctions, fresh seafood and easy access from the international airport.",hint:'Airport gateway · Dutch canals · dawn fish auction · beach strip',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/negambo-beach_processed.webp',facts:[{i:'fa-plane',l:'Transfer',v:'12 km · 20 min'},{i:'fa-fish',l:'Famous For',v:'Fresh Seafood'},{i:'fa-water',l:'Feature',v:'Dutch Canals'}],best:'Nov – Apr',chips:['Dutch Canals','Fish Market',"St. Mary's Church",'Lagoon Boat Rides']},
  {id:'ella',name:'Ella & Nine Arch Bridge',cat:'hills',cLabel:'Hill Country',region:'Uva Province',lat:6.8667,lng:81.0466,tagline:"Sri Lanka's most photogenic hill station — the iconic Nine Arch Bridge, misty peaks, Ella Rock hike, and the world's most scenic train journey.",hint:'Nine Arch Bridge + Ella Rock — hill country icon',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Ella-Nine-Arch-Bridge_processed.webp',facts:[{i:'fa-train',l:'Train',v:'Kandy–Ella line'},{i:'fa-mountain',l:'Hike',v:'Ella Rock'},{i:'fa-bridge',l:'Icon',v:'Nine Arch Bridge'}],best:'Year-round',note:'Stand at Nine Arch Bridge at 8 AM to catch the vintage blue train pass through',chips:['Nine Arch Bridge','Ella Rock Hike','Tea Plantations',"Little Adam's Peak"]},
  {id:'nuwaraeliya',name:'Nuwara Eliya',cat:'hills',cLabel:'Hill Country',region:'Central Province · 1,868 m',lat:6.9497,lng:80.7891,tagline:"'Little England' — Sri Lanka's highest city at 1,868 m, draped in rolling tea estates, colonial bungalows, cool mists and strawberry farms.",hint:"'Little England' at 1,868 m — Sri Lanka's tea capital",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Nuwara-Eliya_processed.webp',facts:[{i:'fa-mountain',l:'Altitude',v:'1,868 m'},{i:'fa-mug-hot',l:'Famous For',v:'Ceylon Tea'},{i:'fa-thermometer-half',l:'Climate',v:'Cool & misty'}],best:'Year-round',chips:['Tea Plantation Tours','Gregory Lake','Horton Plains','Victoria Park']},
  {id:'hortonplains',name:"Horton Plains & World's End",cat:'hills',cLabel:'Hill Country',region:'Central Province · 2,100 m',lat:6.8024,lng:80.8024,tagline:"A high-altitude cloud forest plateau at 2,100 m — dramatic mist-filled trails leading to World's End, an 870-metre sheer escarpment drop.",hint:"World's End — an 870m sheer drop from misty cloud forest",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Horton-Plains_processed.webp',facts:[{i:'fa-mountain',l:'Altitude',v:'2,100 m'},{i:'fa-wind',l:'Feature',v:"World's End"},{i:'fa-paw',l:'Wildlife',v:'Sambar Deer'}],best:'Jan – Mar',chips:["World's End","Baker's Falls",'Cloud Forest','Sambar Deer']},
  {id:'adamspeak',name:"Adam's Peak (Sri Pada)",cat:'hills',cLabel:'Hill Country',region:'Sabaragamuwa Province · 2,243 m',lat:6.8096,lng:80.4997,tagline:"Sri Lanka's most sacred pilgrimage peak at 2,243 m — climb 5,500+ steps by torchlight and witness the famous triangular shadow at sunrise from the summit.",hint:'Sacred pilgrimage mountain · night climb · iconic sunrise shadow',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Adams-Peak_processed.webp',facts:[{i:'fa-mountain',l:'Altitude',v:'2,243 m'},{i:'fa-stairs',l:'Steps',v:'5,500+'},{i:'fa-sun',l:'Highlight',v:'Summit Sunrise'}],best:'Dec – May',chips:['Night Pilgrimage','Summit Sunrise','Sacred Footprint','4 Religions']},
  {id:'haputale',name:"Haputale & Lipton's Seat",cat:'hills',cLabel:'Hill Country',region:'Uva Province · 1,431 m',lat:6.7688,lng:80.9542,tagline:"A hidden hilltop village on a dramatic ridge — trek through Dambatenne tea estate to Lipton's Seat for one of Sri Lanka's finest uninterrupted 360° panoramas.",hint:"Lipton's Seat · tea estate walks · dramatic ridge panorama",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Haputale-Liptons-Seat_processed.webp',facts:[{i:'fa-mountain',l:'Altitude',v:'1,431 m'},{i:'fa-mug-hot',l:'Legend',v:"Lipton's Seat"},{i:'fa-eye',l:'Views',v:'360° panorama'}],best:'Year-round',chips:["Lipton's Seat",'Dambatenne Tea Factory','Ridge Walk','Valley Views']},
  {id:'knuckles',name:'Knuckles Mountain Range',cat:'hills',cLabel:'Hill Country',region:'Central Province · UNESCO Buffer Zone',lat:7.4167,lng:80.7500,tagline:"Sri Lanka's finest trekking wilderness — mist-draped cloud forests, cascading waterfalls, dramatic peaks and authentic village homestay experiences.",hint:'Cloud-forest multi-day trekking · waterfalls · village homestays',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Knuckles-Mountain_processed.webp',facts:[{i:'fa-hiking',l:'Trekking',v:'Multi-day routes'},{i:'fa-mountain',l:'Peak',v:'1,906 m'},{i:'fa-award',l:'Status',v:'UNESCO Buffer'}],best:'Jan – Apr',chips:['Cloud Forest Trek','Corbetts Gap','Village Homestays','Endemic Wildlife']},
  {id:'colombo',name:'Colombo',cat:'culture',cLabel:'Culture & Cities',region:'Western Province · Capital',lat:6.9271,lng:79.8612,tagline:"A cosmopolitan port city blending Dutch colonial architecture, vibrant street art, world-class dining, buzzing Pettah market and a rapidly evolving skyline.",hint:'Vibrant capital — colonial forts, street art & Pettah market',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/colombo_processed.webp',facts:[{i:'fa-city',l:'Population',v:'752,000+'},{i:'fa-plane',l:'Gateway',v:"Int'l hub"},{i:'fa-utensils',l:'Food',v:'World-class'}],best:'Year-round',chips:['Galle Face Green','Pettah Market','Gangaramaya Temple','Dutch Hospital']},
  {id:'negombo',name:'Negombo',cat:'culture',cLabel:'Culture & Cities',region:'Western Province',lat:7.2092,lng:79.8380,tagline:"The gateway city to Sri Lanka — a vibrant fishing town with Dutch-built canals, lively Catholic churches, and the freshest seafood in the country.",hint:"Gateway city — Dutch canals, fish markets & Catholic heritage",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/negambo-beach_processed.webp',facts:[{i:'fa-fish',l:'Famous For',v:'Fresh seafood'},{i:'fa-water',l:'Feature',v:'Dutch canals'},{i:'fa-church',l:'Heritage',v:'Catholic churches'}],best:'Year-round',chips:['Fish Market','Dutch Canals',"St. Mary's Church",'Lagoon Boat Rides']},
  {id:'kandy-city',name:'Kandy',cat:'culture',cLabel:'Culture & Cities',region:'Central Province · Hill Capital · 500 m',lat:7.2906,lng:80.6337,tagline:"Sri Lanka's cultural heart and last royal capital — a lakeside hill city with the spectacular Esala Perahera festival, vibrant arts scene and botanical gardens.",hint:"Cultural capital · Esala Perahera festival · Royal Botanical Gardens",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/kandy_processed.webp',facts:[{i:'fa-water',l:'Feature',v:'Kandy Lake'},{i:'fa-theater-masks',l:'Festival',v:'Esala Perahera'},{i:'fa-leaf',l:'Gardens',v:'Royal Botanic'}],best:'Year-round',chips:['Kandy Lake Walk','Cultural Dance Show','Royal Botanical Gardens','Perahera Festival']},
  {id:'jaffna',name:'Jaffna',cat:'culture',cLabel:'Culture & Cities',region:'Northern Province',lat:9.6615,lng:80.0255,tagline:"Sri Lanka's vibrant Tamil cultural heart — ancient Nainativu temple, magnificent Jaffna Fort, fiery northern cuisine and a warm, resilient community.",hint:'Tamil cultural capital · ancient temples · Jaffna Fort · unique northern cuisine',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Jaffna_processed.webp',facts:[{i:'fa-place-of-worship',l:'Famous For',v:'Hindu Temples'},{i:'fa-utensils',l:'Cuisine',v:'Spicy Northern'},{i:'fa-fort-awesome',l:'Landmark',v:'Jaffna Fort'}],best:'May – Sep',chips:['Nainativu Temple','Jaffna Fort','Nagadeepa Island','Traditional Cuisine']},
  {id:'galle-city',name:'Galle City',cat:'culture',cLabel:'Culture & Cities',region:'Southern Province · Cultural Hub',lat:6.0535,lng:80.2210,tagline:"Beyond the famous fort walls lies a vibrant fishing town with fresh fish markets, colonial architecture, local cafés and the relaxed character of the south coast.",hint:'Beyond the fort · local fish markets · authentic southern culture',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Galle-City_processed.webp',facts:[{i:'fa-fish',l:'Market',v:'Fresh Fish'},{i:'fa-utensils',l:'Food',v:'Coastal Cuisine'},{i:'fa-city',l:'Character',v:'Relaxed South'}],best:'Nov – Apr',chips:['Fish Market','Local Cafes','Colonial Architecture','South Coast Vibe']},
  {id:'mannar',name:'Mannar Island',cat:'culture',cLabel:'Culture & Cities',region:'Northern Province · Causeway Island',lat:8.9781,lng:79.9045,tagline:"A remote, otherworldly island — ancient baobab trees brought by Arab traders, Adam's Bridge ruins stretching to India and spectacular flamingo flocks.",hint:'Remote island · ancient baobab trees · flamingos · Adams Bridge',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Mannar_processed.webp',facts:[{i:'fa-tree',l:'Famous For',v:'Baobab Trees'},{i:'fa-dove',l:'Wildlife',v:'Flamingos'},{i:'fa-water',l:'Feature',v:"Adam's Bridge"}],best:'May – Sep',chips:['Ancient Baobabs','Flamingo Flocks',"Adam's Bridge",'Mannar Fort']},
  {id:'sigiriya-village',name:'Sigiriya Village Cycling',cat:'experience',cLabel:'Local Experience',region:'Cultural Triangle · Village Life',lat:7.9500,lng:80.7450,tagline:"An immersive rural cycling experience through paddy fields, ancient irrigation canals and tiny villages — ending with a traditional home-cooked Sri Lankan lunch.",hint:'Paddy field cycling · catamaran ride · village lunch experience',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/sigiriya-village-cyling_processed.webp',facts:[{i:'fa-bicycle',l:'Activity',v:'Village Cycling'},{i:'fa-water',l:'Bonus',v:'Catamaran Ride'},{i:'fa-utensils',l:'Lunch',v:'Village Meal'}],best:'Year-round',chips:['Paddy Field Cycling','Catamaran Ride','Village Lunch','Irrigation Canals']},
  {id:'pigeon-island',name:'Pigeon Island Marine Park',cat:'experience',cLabel:'Marine Experience',region:'Eastern Province · Off Nilaveli Beach',lat:8.6200,lng:81.2400,tagline:"Sri Lanka's premier marine national park — vibrant coral gardens, blacktip reef sharks, hawksbill turtles and over 300 tropical fish species in crystal waters.",hint:'Marine park · blacktip reef sharks · hawksbill turtles · coral gardens',img:'https://pixelceylontours.com/wp-content/uploads/2026/03/pigeon-island_processed.webp',facts:[{i:'fa-fish',l:'Fish',v:'300+ species'},{i:'fa-water',l:'Highlight',v:'Blacktip Sharks'},{i:'fa-paw',l:'Turtles',v:'Hawksbill'}],best:'May – Sep',chips:['Reef Sharks','Coral Gardens','Sea Turtles','Snorkelling']},
  {id:'lipton-seat',name:"Lipton's Seat at Dambatenne",cat:'experience',cLabel:'Tea Country Experience',region:'Uva Province · Tea Country',lat:6.7900,lng:81.0300,tagline:"Hike through Dambatenne tea estate to the famous viewpoint where Sir Thomas Lipton surveyed his vast tea empire — uninterrupted views stretching across Uva.",hint:"Thomas Lipton's viewpoint · uninterrupted tea estate panoramas",img:'https://pixelceylontours.com/wp-content/uploads/2026/03/Liptons-Seat-at-Dambatenne_processed.webp',facts:[{i:'fa-mug-hot',l:'Legend',v:'Thomas Lipton'},{i:'fa-eye',l:'Views',v:'360° Panorama'},{i:'fa-hiking',l:'Hike',v:'Through Tea'}],best:'Year-round',chips:['Tea Estate Walk','Panoramic Views','Colonial History','Photography']},
];

// Build ticker items (doubled for seamless loop)
const TICKER_ITEMS = [...SPOTS, ...SPOTS];

// ── Helper: make a Leaflet divIcon ──────────────────────────────────────────
function makeIcon(spot, size = 34) {
  const color = CAT_COLOR[spot.cat] || '#0e9aaa';
  const icon  = CAT_ICON[spot.cat]  || 'fa-map-marker-alt';
  const half  = size / 2;
  return L.divIcon({
    html: `<div class="cml" style="width:${size}px;height:${size}px;">
      <div class="cml-ring" style="width:${size}px;height:${size}px;border:2px solid ${color};top:0;left:0;"></div>
      <div class="cml-body" style="width:${size}px;height:${size}px;background:${color};box-shadow:0 0 14px ${color}99;font-size:${Math.round(size * 0.36)}px;">
        <i class="fas ${icon}" style="color:#fff;pointer-events:none;"></i>
      </div></div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [half, half],
    popupAnchor: [0, -(half + 4)],
  });
}

// ── SpotDetail sub-component (kept outside MapSection so React can reconcile stably) ─
function SpotDetail({ spot, onClose, mobile }) {
  const color = CAT_COLOR[spot.cat] || '#0e9aaa';
  return (
    <div
      className={[
        styles.xdetail,
        styles.xdetailVis,
        mobile ? styles.xdetailMobile : '',
      ].join(' ')}
    >
      <button className={styles.xdClose} onClick={onClose}>
        <i className="fas fa-times" />
      </button>

      <div className={styles.xdImg}>
        <img src={spot.img} alt={spot.name} />
        <div className={styles.xdCbadge}>
          <div className={styles.xdCbadgeDot} style={{ background: color }} />
          <span style={{ color }}>{spot.cLabel || spot.cat}</span>
        </div>
        <div className={styles.xdRegion}>
          <i className="fas fa-map-marker-alt" /> {spot.region}
        </div>
      </div>

      <div className={styles.xdBody}>
        <div className={styles.xdName}>{spot.name}</div>
        <div className={styles.xdTagline}>{spot.tagline}</div>

        <div className={styles.xdFacts}>
          {spot.facts.map((f, i) => (
            <div key={i} className={styles.xdFact}>
              <i className={`fas ${f.i}`} />
              <strong>{f.v}</strong>
              <span>{f.l}</span>
            </div>
          ))}
        </div>

        {spot.best && (
          <div className={styles.xdWhen}>
            <i className="fas fa-calendar-alt" />
            <div className={styles.xdWhenTxt}>
              <strong>Best Time to Visit</strong>
              {spot.best}{spot.note ? ` — ${spot.note}` : ''}
            </div>
          </div>
        )}

        <div className={styles.xdChips}>
          {spot.chips.map((c, i) => (
            <div key={i} className={styles.xdChip}>{c}</div>
          ))}
        </div>

        <div className={styles.xdCta}>
          <Link to="/trip-planner" className={styles.xdMain}>
            <i className="fas fa-paper-plane" /> Plan This Trip
          </Link>
          <button className={styles.xdSave} title="Save">
            <i className="far fa-heart" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Component ───────────────────────────────────────────────────────────────
export default function MapSection() {
  const mapContainerRef = useRef(null); // the div Leaflet attaches to
  const mapRef          = useRef(null); // Leaflet map instance
  const markerMapRef    = useRef({});   // { [id]: { marker, spot } }

  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(SPOTS.length);
  const [selectedSpot, setSelectedSpot] = useState(null); // detail panel
  const [tooltipSpot, setTooltipSpot]   = useState(null); // spot shown in hover tooltip
  const [mobile, setMobile] = useState(false); // safe default; actual value set in useEffect below
  const tooltipElRef                    = useRef(null);   // direct DOM position updates

  // ── Close detail panel ──────────────────────────────────────────────────
  const closeDetail = useCallback(() => {
    setSelectedSpot(null);
    document.body.style.overflow = '';
  }, []);

  // ── Apply filter to markers ─────────────────────────────────────────────
  const applyFilter = useCallback((cat) => {
    const leafletMap = mapRef.current;
    if (!leafletMap) return;
    let count = 0;
    SPOTS.forEach((spot) => {
      const { marker } = markerMapRef.current[spot.id] || {};
      if (!marker) return;
      const show = cat === 'all' || spot.cat === cat;
      if (show) { if (!leafletMap.hasLayer(marker)) marker.addTo(leafletMap); count++; }
      else       { if (leafletMap.hasLayer(marker))  leafletMap.removeLayer(marker); }
    });
    setVisibleCount(count);
    // Close detail if selected spot is now hidden
    setSelectedSpot(prev => {
      if (prev && cat !== 'all' && prev.cat !== cat) {
        document.body.style.overflow = '';
        return null;
      }
      return prev;
    });
  }, []);

  const handleCatSelect = useCallback((cat) => {
    setActiveFilter(cat);
    applyFilter(cat);
  }, [applyFilter]);

  // ── Initialise Leaflet ──────────────────────────────────────────────────
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const leafletMap = L.map(mapContainerRef.current, {
      center: [7.8731, 80.7718],
      zoom: 7,
      zoomControl: true,
      scrollWheelZoom: false,
    });
    mapRef.current = leafletMap;

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap contributors',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(leafletMap);

    // Add markers
    SPOTS.forEach((spot) => {
      const marker = L.marker([spot.lat, spot.lng], {
        icon: makeIcon(spot),
        title: spot.name,
      });
      marker.on('mouseover', (e) => {
        if (window.innerWidth > 900) {
          setTooltipSpot(spot);
          if (tooltipElRef.current) {
            tooltipElRef.current.style.left = e.originalEvent.clientX + 'px';
            tooltipElRef.current.style.top  = e.originalEvent.clientY + 'px';
          }
        }
      });
      marker.on('mousemove', (e) => {
        if (tooltipElRef.current) {
          tooltipElRef.current.style.left = e.originalEvent.clientX + 'px';
          tooltipElRef.current.style.top  = e.originalEvent.clientY + 'px';
        }
      });
      marker.on('mouseout', () => setTooltipSpot(null));
      marker.on('click', () => {
        setTooltipSpot(null);
        setSelectedSpot(spot);
        if (window.innerWidth > 900) {
          leafletMap.panTo([spot.lat, spot.lng], { animate: true, duration: 0.6 });
        } else {
          document.body.style.overflow = 'hidden';
        }
      });
      marker.addTo(leafletMap);
      markerMapRef.current[spot.id] = { marker, spot };
    });

    // Scroll wheel: enable on click inside map, disable on mouse leave
    const container = mapContainerRef.current.parentElement; // .xmapFrame div
    const enableScroll  = () => leafletMap.scrollWheelZoom.enable();
    const disableScroll = () => leafletMap.scrollWheelZoom.disable();
    container.addEventListener('click',      enableScroll);
    container.addEventListener('mouseleave', disableScroll);

    // Keyboard
    const onKey = (e) => { if (e.key === 'Escape') { setSelectedSpot(null); document.body.style.overflow = ''; } };
    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = ''; // reset if unmounted while panel open
      container.removeEventListener('click',      enableScroll);
      container.removeEventListener('mouseleave', disableScroll);
      document.removeEventListener('keydown', onKey);
      leafletMap.remove();
      mapRef.current = null;
      markerMapRef.current = {};
    };
  }, []);

  // Reactive mobile breakpoint + close panel on resize to desktop
  useEffect(() => {
    // Set initial value safely (after mount, in browser context)
    setMobile(window.innerWidth <= 900);
    const onResize = () => {
      const m = window.innerWidth <= 900;
      setMobile(m);
      if (!m) { setSelectedSpot(null); document.body.style.overflow = ''; }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ── Legend data ────────────────────────────────────────────────────────
  const legendItems = Object.entries(CAT_NAMES).map(([cat, label]) => ({
    cat, label, color: CAT_COLOR[cat], count: SPOTS.filter(s => s.cat === cat).length,
  }));

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <>
      {/* Mobile overlay */}
      {selectedSpot && mobile && (
        <div
          className={`${styles.xoverlay} ${styles.xoverlayOn}`}
          onClick={closeDetail}
        />
      )}

      {/* Hover tooltip (desktop only) — position updated directly via ref */}
      {tooltipSpot && (
        <div
          ref={tooltipElRef}
          className={styles.xtooltip}
        >
          <div className={styles.xttCard}>
            <div className={styles.xttImg}>
              <img src={tooltipSpot.img} alt={tooltipSpot.name} />
            </div>
            <div className={styles.xttBody}>
              <div className={styles.xttCat}>
                <div className={styles.xttCd} style={{ background: CAT_COLOR[tooltipSpot.cat] }} />
                <span className={styles.xttCl} style={{ color: CAT_COLOR[tooltipSpot.cat] }}>
                  {tooltipSpot.cLabel}
                </span>
              </div>
              <div className={styles.xttName}>{tooltipSpot.name}</div>
              <div className={styles.xttHint}>{tooltipSpot.hint}</div>
            </div>
          </div>
          <div className={styles.xttArrow} />
        </div>
      )}

      <section className={styles.xsec} id="explore">
        <div className={styles.xblob + ' ' + styles.xblob1} aria-hidden="true" />
        <div className={styles.xblob + ' ' + styles.xblob2} aria-hidden="true" />
        <div className={styles.xgrain} aria-hidden="true" />

        <div className={styles.xinner}>

          {/* ── HEADER ── */}
          <div className={styles.xhead}>
            <div>
              <div className={styles.eyebrow}>
                <div className={styles.eyBar} />
                <span className={styles.eyTxt}>Interactive Destination Map</span>
                <div className={styles.eyGem} />
              </div>
              <h2 className={styles.xhTitle}>
                Discover Every Corner<br />
                of <span style={{ color: '#12c8d8' }}>Beautiful Sri Lanka</span>
              </h2>
              <p className={styles.xhDesc}>
                Explore {SPOTS.length} iconic destinations — from ancient UNESCO kingdoms and wild safari parks
                to misty hill stations and golden beaches. Click any glowing pin to reveal the full story.
              </p>
            </div>
            <div className={styles.xhBadges}>
              {[
                { color: '#f5a623', count: 8, label: 'UNESCO Heritage Sites'   },
                { color: '#2db87d', count: 6, label: 'Wildlife Safari Parks'   },
                { color: '#12c8d8', count: 8, label: 'Pristine Beaches'        },
                { color: '#5ec46e', count: 6, label: 'Highland Destinations'   },
              ].map(({ color, count, label }) => (
                <div key={label} className={styles.sb}>
                  <div className={styles.sbD} style={{ background: color }} />
                  <span className={styles.sbV}>{count}</span>
                  <span className={styles.sbL}>&nbsp;{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── MAP WRAPPER ── */}
          <div className={styles.xmapWrap}>

            {/* Vertical category strip */}
            <div className={styles.xcatStrip}>
              <div className={styles.xcatBar}>
                {FILTER_CATS.map((cat, idx) => (
                  <div key={cat.id}>
                    {idx === 1 && <div className={styles.xcatBarSep} />}
                    <div
                      className={[
                        styles.xcatSeg,
                        activeFilter === cat.id ? styles.xcatSegOn : '',
                      ].join(' ')}
                      style={{ borderColor: activeFilter === cat.id ? cat.accentColor : 'transparent' }}
                      onClick={() => handleCatSelect(cat.id)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className={styles.xcatSegIc} style={{ background: cat.bg }}>
                        <i className={`fas ${cat.icon}`} style={{ color: cat.color }} />
                      </div>
                      <span className={[
                        styles.xcatSegNm,
                        activeFilter === cat.id ? styles.xcatSegNmOn : '',
                      ].join(' ')}>
                        {cat.label}
                      </span>
                      <span className={[
                        styles.xcatSegCt,
                        activeFilter === cat.id ? styles.xcatSegCtOn : '',
                      ].join(' ')}>
                        {cat.id === 'all'
                          ? SPOTS.length
                          : SPOTS.filter(s => s.cat === cat.id).length}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map frame */}
            <div className={styles.xmapFrame}>
              {/* Leaflet attaches here */}
              <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />

              {/* Live count pill */}
              <div className={styles.xmapPill}>
                <div className={styles.xmpPulse} />
                <span className={styles.xmpNum}>{visibleCount}</span>
                <span className={styles.xmpLbl}>destinations shown</span>
              </div>

              {/* Detail panel — rendered inside map frame on desktop */}
              {selectedSpot && !mobile && (
                <SpotDetail spot={selectedSpot} onClose={closeDetail} mobile={false} />
              )}
            </div>
          </div>

          {/* Mobile detail panel — rendered outside map frame */}
          {selectedSpot && mobile && (
            <SpotDetail spot={selectedSpot} onClose={closeDetail} mobile={true} />
          )}

          {/* ── BELOW MAP ── */}
          <div className={styles.xbelow}>
            <div className={styles.xlegend}>
              {legendItems.map(({ cat, label, color, count }) => (
                <div
                  key={cat}
                  className={[styles.xlp, (activeFilter === 'all' || activeFilter === cat) ? styles.xlpOn : ''].join(' ')}
                  onClick={() => handleCatSelect(activeFilter === cat ? 'all' : cat)}
                  role="button"
                  tabIndex={0}
                >
                  <div className={styles.xlpD} style={{ background: color }} />
                  <span className={styles.xlpN}>{label}</span>
                  <span className={styles.xlpC}>{count}</span>
                </div>
              ))}
            </div>
            <div className={styles.xcountWrap}>
              <div className={styles.xcountNum}>{visibleCount}</div>
              <div className={styles.xcountLbl}>Iconic<br />Destinations</div>
            </div>
          </div>

          {/* ── TICKER ── */}
          <div className={styles.xtickerWrap}>
            <div className={styles.xticker}>
              {TICKER_ITEMS.map((s, i) => (
                <span key={`${s.id}-${i}`} className={styles.xti}>
                  <i className={`fas ${CAT_ICON[s.cat]}`} style={{ color: CAT_COLOR[s.cat] }} />
                  <strong>{s.name}</strong>
                  <span style={{ color: `${CAT_COLOR[s.cat]}88` }}>{s.region}</span>
                </span>
              ))}
            </div>
          </div>

          {/* ── STAT CARDS ── */}
          <div className={styles.xstats}>
            {[
              { ic: styles.xscIcT, icon: 'fa-award',    n: '8',     l: 'UNESCO World Heritage Sites on the island' },
              { ic: styles.xscIcA, icon: 'fa-paw',      n: '26',    l: 'National Parks & Wildlife Sanctuaries'     },
              { ic: styles.xscIcG, icon: 'fa-water',    n: '1,340', l: 'Of pristine Indian Ocean coastline', unit: 'km' },
              { ic: styles.xscIcV, icon: 'fa-mountain', n: '2,524', l: "Pidurutalagala — Sri Lanka's highest peak", unit: 'm' },
            ].map(({ ic, icon, n, l, unit }) => (
              <div key={l} className={styles.xsc}>
                <div className={`${styles.xscIc} ${ic}`}><i className={`fas ${icon}`} /></div>
                <div>
                  <div className={styles.xscN}>
                    {n}{unit && <span style={{ fontSize: '1.1rem' }}>{unit}</span>}
                  </div>
                  <div className={styles.xscL}>{l}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
