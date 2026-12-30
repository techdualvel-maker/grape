// Generates the HTML pages. Edit the content below, then run:  node tools/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const out = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(out, 'projects'), { recursive: true });

const tel = '<a class="tel" href="tel:+919003221164">90032 21164</a>';
const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Cisons Complex, Egmore, Chennai 600008');
const address = 'Shop no 6, Cisons Complex,<br>Egmore, Chennai,<br>Tamil Nadu 600008';

const img = (n, alt, sizes = '100vw', eager = false, b = '') =>
  `<img src="${b}assets/img/${n}-2000.webp" srcset="${b}assets/img/${n}-900.webp 900w, ${b}assets/img/${n}-2000.webp 2000w" sizes="${sizes}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
const link = (href, t) => `<a class="link" href="${href}"><span>${t}</span><i></i></a>`;
const rings = `<svg class="rings" viewBox="-1.02 -1.02 2.04 2.04" aria-hidden="true"><g stroke-width=".004"><circle r="1"/><circle cx="-.121" cy=".128" r=".784"/><circle cx="-.233" cy=".239" r=".662"/></g></svg>`;

const projects = [
  { id: 'neem-house', name: 'Neem House', kind: 'Homes', type: 'Private residence', cover: 'neem-dusk', alt: 'Two-storey house at dusk wrapped around a large tree',
    lead: 'A two-storey home that bends around the old tree already standing on the plot.',
    text: 'The tree came first. The living spaces wrap it on two sides and open to the lawn through full-height glass, while the bedrooms sit above behind a dark timber screen that filters the evening sun.',
    shots: [['neem-day', 'The house by day from the garden'], ['neem-screen', 'Timber screen over the upper floor'], ['neem-living', 'Living room opening to the garden']] },
  { id: 'ember-room', name: 'The Ember Room', kind: 'Restaurants and hotels', type: 'Restaurant', cover: 'ember-room', alt: 'Dark timber restaurant with a long bar and round tables',
    lead: 'A restaurant that slows people down from the moment they walk in.',
    text: 'Dark timber wraps the bar and the ceiling, so the light falls on the tables and the faces around them. Long banquettes hold the edges, and loose tables in the middle can be moved as the evening fills up.',
    shots: [] },
  { id: 'mill-cafe', name: 'The Mill', kind: 'Adaptive reuse', type: 'Adaptive reuse', cover: 'mill-cafe', alt: 'Cafe inside a tall steel-framed industrial hall with a mezzanine stair',
    lead: 'An old industrial hall, given a second life as a cafe.',
    text: 'The steel frame and the full height of the hall are kept exactly as they were. A light new stair leads up to a mezzanine, and tall windows bring daylight to a floor that was once closed off.',
    shots: [] },
  { id: 'palm-court', name: 'Palm Court', kind: 'Restaurants and hotels', type: 'Hotel', cover: 'palm-court', alt: 'White hotel walls and palms reflected in a pool at dusk',
    lead: 'A low, quiet hotel gathered around water and palms.',
    text: 'White walls and deep shade frame a still pool at the centre. Guest rooms look inward to the court rather than out to the road, so every stay begins with water, planting and sky.',
    shots: [['palm-room', 'Guest room opening to the garden through timber doors']] },
  { id: 'grove-court', name: 'Grove Court', kind: 'Apartments', type: 'Apartments', cover: 'grove-court', alt: 'Terraced apartment buildings around planted gardens',
    lead: 'Apartments stepped back floor by floor, so every home has a terrace.',
    text: 'Low blocks gather around shared gardens instead of a car park. Each floor steps back from the one below, which gives upper homes planted terraces and brings daylight to the ground.',
    shots: [] },
  { id: 'long-room', name: 'The Long Room', kind: 'Commercial', type: 'Commercial building', cover: 'work-table', alt: 'Meeting table in a glazed office with raw concrete ceiling',
    lead: 'An office that leaves the building’s bones on show.',
    text: 'The concrete ceiling stays bare and the partitions are glass, so daylight travels deep into the plan. Meeting rooms line one side and the opposite edge is left free for people to gather.',
    shots: [['work-glass', 'Glazed meeting rooms along a corridor'], ['work-hall', 'Dark joinery wall and polished floor']] },
  { id: 'lantern-house', name: 'Lantern House', kind: 'Homes', type: 'Private residence', cover: 'lantern-night', alt: 'Timber house glowing at night under a floating roof',
    lead: 'Quiet and closed to the street by day. Lit from within after dark.',
    text: 'A screen of slim timber battens gives privacy without shutting out the breeze. The roof lifts clear of the walls, so hot air escapes and the upper rooms borrow light from every side.',
    shots: [['lantern-day', 'Street front in daylight'], ['lantern-bed', 'Bedroom with full-height shutters']] },
  { id: 'slate-house', name: 'Slate House', kind: 'Homes', type: 'Home renovation', cover: 'slate-dining', alt: 'Dining space with a dark table beside a concrete wall and stair',
    lead: 'An existing house, opened up and given a clear new order.',
    text: 'The existing concrete stays and dark timber is added around it. Storage disappears into the walls, the stair is kept light, and the table sits where the house meets the garden.',
    shots: [['slate-living', 'Living room with timber-lined wall'], ['slate-bath', 'Grey bathroom with a high window']] },
];

const services = [
  { id: 'homes', name: 'Homes and apartments', img: 'neem-screen', alt: 'Dark timber house facade', short: 'Places to live, planned around how you use them.',
    text: 'We begin by listening to how you live and what each space needs to achieve. The design grows from that, and from the site itself.', list: ['Individual homes', 'Apartment buildings', 'Site selection and feasibility study'] },
  { id: 'commercial', name: 'Commercial buildings', img: 'work-glass', alt: 'Glazed commercial interior', short: 'Buildings with a clear purpose, defined before design begins.',
    text: 'Every commercial project starts with a question: what does this building need to do? We define that purpose with you first, then design for the people who will use it every day.', list: ['Defining the project’s purpose', 'Feasibility study', 'Sustainable design'] },
  { id: 'hospitality', name: 'Restaurants and hotels', img: 'ember-room', alt: 'Dark timber restaurant interior', short: 'Spaces that give guests a reason to stay longer.',
    text: 'Guests feel a space before they notice it. We look at how people arrive, sit, move and rest, and how the building meets the nature around it.', list: ['Restaurants', 'Hotels', 'New buildings and conversions'] },
  { id: 'renovation', name: 'Renovation and adaptive reuse', img: 'mill-cafe', alt: 'Cafe inside a former industrial hall', short: 'Old buildings, given new life and meaning.',
    text: 'This is one of our specialities. We renovate and repurpose old buildings, keeping what is worth keeping and finding the new use that suits them.', list: ['Renovation', 'Repurposing old buildings', 'Adaptive-reuse projects'] },
  { id: 'delivery', name: 'Integrated project delivery', img: 'drawing', alt: 'Architect marking up a drawing', short: 'One firm guiding you from conception to completion.',
    text: 'You are guided through the entire process by the same architects. We bring in the relevant consultants and contractors and guide the work through to final execution.', list: ['Site selection with feasibility study', 'Assigning consultants and contractors', 'Guidance through final execution'] },
];

const steps = [
  ['Listen', 'We begin by understanding how the space is used and what it needs to achieve.'],
  ['Define', 'We help select the site, study its feasibility and define the purpose of the project.'],
  ['Design', 'We design with sustainability, creating meaning for the user and the surrounding nature.'],
  ['Deliver', 'We assign the relevant consultants and contractors and guide the project to completion.']];

const card = (p, sizes, b = '') => `<a class="work" data-k="${p.kind}" href="${b}projects/${p.id}.html"><div class="f">${img(p.cover, p.alt, sizes, false, b)}</div><div class="t"><h3>${p.name}</h3><p>${p.type}</p></div></a>`;
const note = '<p class="note">Sample projects with stock photography, shown for this presentation. Grape’s own work will take their place.</p>';
const stepsHtml = `<ol class="steps">${steps.map(([a, t]) => `<li><h3>${a}</h3><p>${t}</p></li>`).join('')}</ol>`;
const call = `<section class="band sand call"><h2>Have a site, an idea or an old building in mind?</h2><a class="btn" href="BASEcontact.html">Start a<br>conversation</a></section>`;

function page(file, title, desc, body, b = '') {
  const here = file.split('/')[0].replace('.html', '');
  const nav = [['projects', 'Projects'], ['services', 'Services'], ['about', 'About'], ['contact', 'Contact']]
    .map(([f, t]) => `<a href="${b}${f}.html"${here === f ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  writeFileSync(join(out, file), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="claude:search" content="${desc} A page of the Grape Architecture website, a presentation version with sample projects and stock photography, in plum and sand colours with circular motifs from the logo.">
<meta name="description" content="${desc}">
<meta name="theme-color" content="#352839">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<link rel="icon" href="${b}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${b}assets/fonts/jost.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${b}assets/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
<a class="logo" href="${b}index.html"><img src="${b}assets/logo.svg" width="336" height="102" alt="Grape Architecture, home"></a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav}</nav>
</header>
<main id="main">
${body.replaceAll('BASE', b)}
</main>
<footer>
<div class="foot">
<a class="logo" href="${b}index.html"><img src="${b}assets/logo.svg" width="336" height="102" alt="Grape Architecture" loading="lazy"></a>
<div>${tel}<address>${address}</address>${link(map, 'Get directions')}</div>
<ul><li><a href="${b}projects.html">Projects</a></li><li><a href="${b}services.html">Services</a></li><li><a href="${b}about.html">About</a></li><li><a href="${b}contact.html">Contact</a></li></ul>
</div>
<div class="base"><span>© ${new Date().getFullYear()} Grape Architecture <span class="dev">Developed by <a href="https://dualvel.com/" target="_blank" rel="noopener">Dualvel</a></span></span><span>Egmore, Chennai</span></div>
</footer>
<script src="${b}assets/site.js"></script>
</body>
</html>
`);
}

const person = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" fill="#dfc7a7" stroke="none"><circle cy="-54" r="6"/><path d="M-7-45q7-4 14 0l2 24-4 1-1 20h-8l-1-20-4-1z"/></g>`;
const section = `<svg viewBox="30 20 1090 500" role="img" aria-label="Section through a courtyard house with the sun moving from east to west">
<defs><clipPath id="court"><path d="M430 222H470V212L680 292V302H720V470H430Z"/></clipPath></defs>
<path d="M75 455A500 395 0 0 1 1075 455" fill="none" stroke="#dfc7a7" stroke-dasharray="2 9" opacity=".6"/>
<path d="M430 222H470V212L680 292V302H720V470H430Z" fill="#352839"/>
<g fill="#4b3850"><path d="M150 222H430V470H150Z"/><path d="M720 302H1010V470H720Z"/></g>
<g clip-path="url(#court)"><polygon id="beam" fill="#dfc7a7" opacity=".62"/></g>
<g fill="none" stroke="#dfc7a7" stroke-width="2">
<path d="M150 222V470M430 222V260M430 330V346M720 302V340M1010 302V470M150 342H430"/>
<path d="M430 346V372M430 372V470M720 340V470" stroke-width="1" stroke-dasharray="4 5"/>
<path d="M430 260V330" stroke-width="1"/>
<path d="M290 222V342M860 302V470" stroke-width="1"/>
<path d="M170 470V342M190 470l0-16h16v-16h16v-16h16v-16h16v-16h16v-16h16v-16h16v-16" stroke-width="1"/>
</g>
<path d="M120 212H470V222H120ZM680 292H1045V302H680Z" fill="#dfc7a7"/>
<path d="M60 470H1120" stroke="#dfc7a7" stroke-width="3"/>
<line id="lit" y1="470" y2="470" stroke="#fff3df" stroke-width="8"/>
<g fill="none" stroke="#dfc7a7" stroke-width="1.6"><path d="M590 470V356M590 410l-22-26M590 396l20-22"/><circle cx="590" cy="330" r="54" fill="#352839" fill-opacity=".55"/><circle cx="583" cy="337" r="42" stroke-width="1"/><circle cx="577" cy="343" r="33" stroke-width="1"/></g>
${person(486, 468)}${person(360, 341)}${person(800, 469)}
<g fill="none" stroke="#dfc7a7" stroke-width="1.6"><path d="M905 470v-34h70v34M905 440h70M895 470v-46"/></g>
<g id="sun"><circle r="24" fill="#dfc7a7"/><circle r="34" fill="none" stroke="#dfc7a7"/></g>
<g fill="#dfc7a7" font-size="18"><text x="150" y="506">West wing</text><text x="575" y="506" text-anchor="middle">Court</text><text x="1010" y="506" text-anchor="end">East wing</text></g>
</svg>`;

/* ---------- pages ---------- */
page('index.html', 'Grape Architecture | Architects in Egmore, Chennai', 'GRAPE is an architecture firm in Egmore, Chennai, guiding clients from conception to completion.', `
<section class="hero"><div class="stage">
<div class="pic">${img('neem-dusk', 'Two-storey house at dusk wrapped around a large tree', '100vw', true)}</div>
<div class="pic">${img('arches', '', '40vw', true)}</div>
<svg aria-hidden="true"></svg>
<div class="hero-text"><h1>Architecture for people and environment.</h1><p>GRAPE is an architecture firm in Chennai, guiding you from conception to completion.</p>${link('projects.html', 'See the projects')}</div>
<div class="hero-cap"><h2>Creating meaning for the user and the surrounding nature.</h2>${link('projects/neem-house.html', 'Neem House')}</div>
</div></section>

<section class="band state"><h2>In any construction project, we the architects are the first person to meet and the last person to leave.</h2><div><p>From selecting a site to guiding the final execution, one firm stays with you through the entire process.</p>${link('about.html', 'About GRAPE')}</div></section>

<section class="band mist"><div class="top"><h2>Selected projects</h2>${link('projects.html', 'All projects')}</div>
<div class="works home">${projects.slice(0, 4).map((p, i) => card(p, i % 3 ? '(max-width:860px) 100vw, 55vw' : '(max-width:860px) 100vw, 66vw')).join('')}</div>${note}</section>

<section class="band sand serve"><div><h2>What we do</h2><ul>${services.map((s, i) => `<li><a href="services.html#${s.id}"${i ? '' : ' class="on"'}><h3>${s.name}</h3><p>${s.short}</p></a></li>`).join('')}</ul></div>
<div class="lens">${services.map((s, i) => img(s.img, '', '(max-width:860px) 80vw, 40vw').replace('<img', `<img${i ? '' : ' class="on"'}`)).join('')}
<svg viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true"><g stroke-width=".005"><circle r="1.06"/></g><g stroke="#dfc7a7" stroke-width=".004"><circle cx="-.121" cy=".128" r=".784"/><circle cx="-.233" cy=".239" r=".662"/></g></svg></div></section>

<section class="band deep sun"><div class="top"><h2>Follow the sun through a courtyard</h2><p>Drag the hour. Designing with sustainability starts with where the light and shade fall.</p></div>
<div>${section}</div>
<div class="sunbar"><output id="clock" for="hour">9:30 am</output><input id="hour" type="range" min="6.5" max="17.5" step=".25" value="9.5" aria-label="Hour of the day"><p id="say" aria-live="polite"></p></div></section>

<section class="band mist"><h2>From conception to completion</h2>${stepsHtml}</section>
${call}`);

page('projects.html', 'Projects | Grape Architecture', 'Homes, apartments, commercial buildings, restaurants, hotels and adaptive reuse by Grape Architecture, Chennai.', `
<section class="page">${rings}<h1>Projects</h1></section>
<section class="band mist"><div class="top"><div class="filter" role="group" aria-label="Filter projects">${['All', 'Homes', 'Apartments', 'Commercial', 'Restaurants and hotels', 'Adaptive reuse'].map((k, i) => `<button data-k="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div></div>
<div class="works all">${projects.map(p => card(p, '(max-width:860px) 100vw, 46vw')).join('')}</div>${note}</section>${call}`);

projects.forEach((p, i) => {
  const n = projects[(i + 1) % projects.length], b = '../';
  page(`projects/${p.id}.html`, `${p.name} | Grape Architecture`, p.lead, `
<section class="page">${rings}<h1>${p.name}</h1><p>${p.lead}</p></section>
<div class="wide drift">${img(p.cover, p.alt, '100vw', true, b)}</div>
<section class="band mist"><div class="facts"><dl><div><dt>Type</dt><dd>${p.type}</dd></div><div><dt>Status</dt><dd>Sample project</dd></div></dl><div><p class="lead">${p.text}</p></div></div></section>
${p.shots.length ? `<section class="mist" style="padding:0 var(--gap) clamp(80px,11vw,184px)"><div class="shots">${p.shots.map(s => img(s[0], s[1], '(max-width:520px) 100vw, 60vw', false, b)).join('')}</div>${note}</section>` : `<section class="mist" style="padding:0 var(--gap) 80px">${note}</section>`}
<section class="band"><a class="next" href="${n.id}.html">Next project<h2>${n.name}</h2></a></section>`, b);
});

page('services.html', 'Services | Grape Architecture', 'Homes, apartments, commercial buildings, restaurants, hotels, renovation and adaptive reuse, with integrated project delivery.', `
<section class="page">${rings}<h1>One firm, from conception to completion.</h1></section>
<section class="band mist">${services.map(s => `<article class="svc" id="${s.id}"><div class="round">${img(s.img, s.alt, '(max-width:860px) 90vw, 42vw')}</div><div><h2>${s.name}</h2><p>${s.text}</p><ul>${s.list.map(x => `<li>${x}</li>`).join('')}</ul></div></article>`).join('')}</section>${call}`);

page('about.html', 'About | Grape Architecture', 'GRAPE stands for Genuine Realization of Architecture for People and Environment. An architecture firm in Egmore, Chennai.', `
<section class="page name">${rings}<h1 aria-label="GRAPE: Genuine Realization of Architecture for People and Environment"><span aria-hidden="true"><b>G</b>enuine</span><span aria-hidden="true"><b>R</b>ealization of</span><span aria-hidden="true"><b>A</b>rchitecture for</span><span aria-hidden="true"><b>P</b>eople and</span><span aria-hidden="true"><b>E</b>nvironment</span></h1></section>
<div class="wide drift">${img('neem-day', 'House and garden wrapped around a large tree', '100vw', true)}</div>
<section class="band mist"><div class="split top-align"><h2>One firm, through the entire process.</h2><div><p>We are an architecture firm with an integrated project delivery method, guiding clients seamlessly through the entire process, from conception to completion.</p><p>This includes selecting a site with a feasibility study, defining the purpose of the project, designing with sustainability, and guiding the final execution by assigning the relevant consultants and contractors.</p></div></div></section>
<section class="band sand"><div class="split"><div class="round">${img('drawing', 'Architect marking up a drawing at a desk', '(max-width:860px) 90vw, 45vw')}</div><div><h2>It begins with listening</h2><p>Our design process begins with listening and understanding how spaces are used and what they need to achieve, creating meaning for both the user and the surrounding nature.</p></div></div></section>
<section class="band"><blockquote>In any construction project, we the architects are the first person to meet and the last person to leave.</blockquote></section>
<section class="band mist"><h2>How we work</h2>${stepsHtml}</section>
<section class="band deep"><div class="split"><div><h2>What we design</h2><p>We design homes, apartments, commercial buildings, restaurants, hotels and adaptive-reuse projects.</p><p>We also specialize in renovation and repurposing old buildings with new life and meaning.</p>${link('services.html', 'See our services')}</div><div class="round">${img('mill-cafe', 'Cafe inside a former industrial hall', '(max-width:860px) 90vw, 45vw')}</div></div></section>
<section class="band mist"><div class="who"><img src="assets/img/hashim.webp" width="360" height="400" alt="Hashim Shaik Meera Mohideen in a grey suit and red tie" loading="lazy"><div><p>The architect</p><h2>Hashim Shaik Meera Mohideen</h2><p>Architect, GRAPE</p></div></div></section>${call}`);

page('contact.html', 'Contact | Grape Architecture', 'Call 90032 21164 or visit Shop no 6, Cisons Complex, Egmore, Chennai 600008.', `
<section class="page">${rings}<h1>Tell us about your project.</h1></section>
<section class="band mist"><div class="contact"><div>${tel}<address style="font-style:normal;font-size:1.25rem">${address}</address>${link(map, 'Get directions')}</div>
<form><label>Your name<input name="name" id="name" autocomplete="name" required></label>
<label>Phone number<input name="phone" id="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
<label>What are you planning?<select name="type" id="type"><option>Home</option><option>Apartments</option><option>Commercial building</option><option>Restaurant or hotel</option><option>Renovation or adaptive reuse</option><option>Something else</option></select></label>
<label>A few details<textarea name="message" id="message" placeholder="Location, size, and what the space needs to achieve" required></textarea></label>
<a class="send" href="https://wa.me/919003221164" target="_blank" rel="noopener">Send on WhatsApp</a></form></div></section>`);
console.log('built');
