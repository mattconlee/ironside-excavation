import { company as C } from '../data/company.mjs';
import { icon } from '../lib/icons.mjs';
import { img, btn, esc } from '../lib/html.mjs';
import { layout, crumbsSchema, faqSchema } from '../templates/layout.mjs';
import { pageHero, calculator, materials, ctaBand, faqList } from '../templates/components.mjs';
import credits from '../data/credits.mjs';

const calcFaqs = [
  { q: 'How thick should my gravel driveway be?', a: 'For a typical home driveway: 6–8 inches of compacted crusher run as the base, plus 2–3 inches of #57 or similar top stone. Soft or clay soils, steep grades and heavy trucks call for more depth and geotextile fabric.' },
  { q: 'Why do you add a compaction allowance?', a: 'Loose stone and soil settle when they are rolled and driven on. Crusher run can lose 15% or more of its volume when compacted, so ordering the exact geometric volume leaves you short.' },
  { q: 'How much does a dump truck hold?', a: 'Our tandem dump trucks carry about 15 tons; tri-axles carry about 20. One tandem load covers roughly a 12 × 100 ft driveway at 2 inches of top stone.' },
  { q: 'Can you deliver and spread it?', a: 'Yes. We deliver from local quarries and spread and compact with a skid steer and roller, which is much faster than spreading by hand — and the result lasts longer.' },
];

export function calculatorPage() {
  const b = '';
  const body = `
${pageHero({
    b, image: 'hauling', cls: 'is-short end-mist', crumbs: [['Home', 'index.html'], ['Material calculator', 'calculator.html']],
    kicker: 'Free tool', title: 'Gravel, dirt &amp; stone calculator.',
    lead: 'Know how much to order before you call. Enter your dimensions and get cubic yards, tons and truckloads — with a compaction allowance built in.',
  })}
<section class="band band-mist" data-layer="Topsoil">
  <div class="wrap">${calculator(b)}</div>
</section>
<section class="band" data-layer="Clay">
  <div class="wrap calc-info">
    <div>
      <p class="kicker">Reference</p>
      <h2 class="h-lg">Material weights we use</h2>
      <div class="scroll"><table class="data"><thead><tr><th scope="col">Material</th><th scope="col" class="num">Tons per CY</th><th scope="col" class="num">Compaction</th></tr></thead>
      <tbody>${materials.map((m) => `<tr><th scope="row">${m.label}</th><td class="num">${m.t.toFixed(2)}</td><td class="num">${m.c > 1 ? `+${Math.round((m.c - 1) * 100)}%` : '—'}</td></tr>`).join('')}</tbody></table></div>
      <p class="fine">Typical values for Middle Tennessee quarry products. Actual weight varies with moisture and gradation.</p>
    </div>
    <div>
      <p class="kicker">Rule of thumb</p>
      <h2 class="h-lg">Recommended depths</h2>
      <div class="scroll"><table class="data"><thead><tr><th scope="col">Use</th><th scope="col">Base</th><th scope="col">Top layer</th></tr></thead>
      <tbody>
        <tr><th scope="row">Home driveway</th><td>6–8 in crusher run</td><td>2–3 in #57</td></tr>
        <tr><th scope="row">Farm / truck road</th><td>8–12 in + fabric</td><td>3 in crusher run</td></tr>
        <tr><th scope="row">Shed or building pad</th><td>4–6 in crusher run</td><td>—</td></tr>
        <tr><th scope="row">French drain</th><td>Fabric-wrapped #57</td><td>Topsoil or stone</td></tr>
        <tr><th scope="row">New lawn</th><td>Graded subsoil</td><td>3–4 in topsoil</td></tr>
      </tbody></table></div>
    </div>
  </div>
</section>
<section class="band band-mist" data-layer="Gravel">
  <div class="wrap faq-grid">
    <div class="faq-intro"><p class="kicker">FAQ</p><h2 class="h-xl">Ordering material, explained.</h2><p class="sec-lead">Need help with a bigger project? We will measure it for free.</p>
    <div class="help-card">${icon('phone')}<div><p>Talk to an estimator</p><a href="${C.phoneHref}">${C.phone}</a></div></div></div>
    ${faqList(calcFaqs)}
  </div>
</section>
${ctaBand(b, { title: 'Want it delivered and spread?', text: 'We haul from local quarries and spread, grade and compact it for you. Most driveway deliveries happen within a week.' })}`;
  return layout({
    title: 'Gravel & Dirt Calculator', path: 'calculator.html', b, body, current: 'calculator',
    desc: 'Free gravel, crusher run, fill dirt and topsoil calculator. Get cubic yards, tons and truckloads for driveways, pads and drains.',
    schema: [faqSchema(calcFaqs), crumbsSchema([['Home', ''], ['Material calculator', 'calculator.html']])],
  });
}

const palette = [
  { n: 'Ironside Navy', hex: '#0B2545', rgb: '11 37 69', use: 'Primary brand color. Headers, footer, headlines and large fields.' },
  { n: 'Deep Navy', hex: '#061529', rgb: '6 21 41', use: 'Darkest ground for overlays, the footer and night-time sections.' },
  { n: 'Harbor Blue', hex: '#13315C', rgb: '19 49 92', use: 'Supporting navy for cards on dark backgrounds and hover states.' },
  { n: 'Signal Red', hex: '#C8102E', rgb: '200 16 46', use: 'Calls to action, stars and the stripes. Use sparingly: one per view.' },
  { n: 'Survey White', hex: '#FFFFFF', rgb: '255 255 255', use: 'Primary background and text on navy.' },
  { n: 'Mist', hex: '#EEF2F7', rgb: '238 242 247', use: 'Alternate section background and quiet surfaces.' },
  { n: 'Steel', hex: '#55657E', rgb: '85 101 126', use: 'Secondary text and captions on light backgrounds.' },
];
const logos = [
  { f: 'ironside-logo.svg', t: 'Primary horizontal', bg: 'light' },
  { f: 'ironside-logo-reverse.svg', t: 'Reverse (on navy)', bg: 'dark' },
  { f: 'ironside-logo-stacked.svg', t: 'Stacked', bg: 'light' },
  { f: 'ironside-logo-stacked-reverse.svg', t: 'Stacked reverse', bg: 'dark' },
  { f: 'ironside-logo-upright.svg', t: 'Upright alternate', bg: 'mist' },
  { f: 'ironside-logo-mono.svg', t: 'One-color', bg: 'light' },
];

export function brandPage() {
  const b = '';
  const body = `
<section class="brand-hero" data-layer="Surface">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap brand-hero-in">
    <div><nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li aria-current="page">Brand kit</li></ol></nav>
      <p class="kicker">Brand identity</p><h1 class="phero-h">The Ironside brand kit.</h1>
      <p class="phero-lead">A complete identity system built for a heavy-civil company: a mark that reads at 16 pixels and on the side of a dump truck, a committed three-color palette, and type with highway-sign DNA.</p></div>
    <img class="brand-hero-mark" src="assets/brand/ironside-emblem.svg" width="320" height="373" alt="Ironside shield emblem">
  </div>
</section>
<section class="band" data-layer="Topsoil">
  <div class="wrap concept">
    <div class="concept-art"><img src="assets/brand/ironside-emblem.svg" width="420" height="490" alt="Ironside emblem, annotated">
      <span class="callout c1">Three stars: integrity, precision, service</span><span class="callout c2">Excavator breaking ground</span><span class="callout c3">Stripes that double as soil strata</span></div>
    <div><p class="kicker">The idea</p><h2 class="h-xl">Stars and stripes, read as soil.</h2>
      <p class="prose">The shield signals protection and veteran heritage. Inside it, the red-and-white stripes do double duty: they are the flag, and they are the layers of earth the company digs through every day. The excavator sits right on that line, bucket biting into the top stripe — the exact moment of breaking ground.</p>
      <p class="prose">The wordmark is set in a heavy, forward-leaning condensed face with the stance of highway signage and equipment decals. A red rule ties it to the stripes and locks up the descriptor.</p></div>
  </div>
</section>
<section class="band band-mist" data-layer="Subsoil">
  <div class="wrap"><div class="sec-head"><div><p class="kicker">Logo suite</p><h2 class="h-xl">Six lockups for every surface.</h2></div><p class="sec-lead">Vector SVG files with lettering converted to outlines — they render identically everywhere, from a favicon to a 40-foot banner.</p></div>
  <div class="logo-grid">${logos.map((l) => `<figure class="logo-tile ${l.bg}"><div><img src="assets/brand/${l.f}" alt="${l.t} logo" loading="lazy"></div><figcaption><span>${l.t}</span><a href="assets/brand/${l.f}" download>${icon('upload')}SVG</a></figcaption></figure>`).join('')}</div>
  <div class="clear-grid">
    <figure class="logo-tile light"><div class="favs">${[64, 32, 16].map((s) => `<img src="assets/brand/favicon.svg" width="${s}" height="${Math.round(s * 1.17)}" alt="">`).join('')}</div><figcaption><span>Favicon &amp; app icon</span><a href="assets/brand/favicon.svg" download>${icon('upload')}SVG</a></figcaption></figure>
    <div class="rules"><h3 class="h-md">Usage rules</h3><ul class="checks"><li>${icon('check')}Keep clear space equal to the height of one star around the logo.</li><li>${icon('check')}Minimum size: 120 px wide on screen, 1.25 in printed.</li><li>${icon('check')}On photos, place the reverse logo on a navy overlay of at least 60%.</li><li>${icon('close')}Never recolor the stripes, stretch the shield or set the wordmark in another font.</li></ul></div>
  </div></div>
</section>
<section class="band" data-layer="Clay">
  <div class="wrap"><div class="sec-head"><div><p class="kicker">Color</p><h2 class="h-xl">Navy leads. Red signals.</h2></div><p class="sec-lead">Navy carries roughly 60% of any layout, white 30% and red 10% — red is reserved for the one thing we want people to do next.</p></div>
  <div class="swatches">${palette.map((p) => `<article class="swatch"><div class="sw" style="background:${p.hex}"></div><div class="sw-body"><h3>${p.n}</h3><p class="sw-codes"><button type="button" class="copy" data-copy="${p.hex}">${p.hex}${icon('copy')}</button><span>RGB ${p.rgb}</span></p><p>${p.use}</p></div></article>`).join('')}</div>
  <div class="ratio" aria-hidden="true"><span style="flex:6;background:#0B2545">Navy 60</span><span style="flex:3;background:#fff;color:#0B2545">White 30</span><span style="flex:1;background:#C8102E">Red 10</span></div></div>
</section>
<section class="band band-navy" data-layer="Gravel"><div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap type-grid">
    <div><p class="kicker">Typography</p><h2 class="h-xl">Highway-sign DNA.</h2><p class="sec-lead">Barlow was drawn from the lettering on California highway signs — the same no-nonsense, readable-at-speed quality you want from a heavy-civil brand. The condensed cut handles headlines; the regular cut carries body copy.</p></div>
    <div class="type-spec">
      <p class="ts-a">Aa</p>
      <p class="ts-name">Barlow Condensed — 800 / 900 italic</p>
      <p class="ts-big">Groundwork you can build on.</p>
      <p class="ts-name">Barlow — 400 / 600</p>
      <p class="ts-body">Excavation, grading, utilities and site development for builders, businesses and landowners across Middle Tennessee. 0123456789</p>
      <ul class="ts-scale"><li><span>Display</span>clamp 48–104 px</li><li><span>Heading XL</span>36–58 px</li><li><span>Heading L</span>30–42 px</li><li><span>Body</span>17 px / 1.6</li></ul>
    </div>
  </div>
</section>
<section class="band" data-layer="Shale">
  <div class="wrap voice">
    <div><p class="kicker">Voice</p><h2 class="h-xl">Plain-spoken. Specific. Confident.</h2><p class="sec-lead">We write like a good foreman talks: short sentences, real numbers, no hype.</p></div>
    <div class="voice-pairs">
      <div class="vp yes"><p class="vp-k">${icon('check')} Say</p><p>“We will dig your basement Tuesday and Wednesday. If we hit rock, it is $185 a yard and we will show you the count each day.”</p></div>
      <div class="vp no"><p class="vp-k">${icon('close')} Not</p><p>“We provide best-in-class, world-class excavation solutions tailored to your unique needs.”</p></div>
    </div>
  </div>
</section>
<section class="band band-mist" data-layer="Limestone">
  <div class="wrap"><div class="sec-head"><div><p class="kicker">Interface</p><h2 class="h-xl">Components</h2></div></div>
    <div class="ui-demo">
      <div>${btn('Primary action', '#')}${btn('Secondary', '#', { cls: 'btn-navy' })}<a class="btn btn-line" href="#"><span>Tertiary</span></a></div>
      <div class="chips"><button type="button" class="chip is-on" aria-pressed="true">Selected chip<em>12</em></button><button type="button" class="chip" aria-pressed="false">Chip<em>4</em></button></div>
      <label class="field"><span>Form field</span><input placeholder="Placeholder text"></label>
    </div>
  </div>
</section>
<section class="band" data-layer="Bedrock">
  <div class="wrap credits"><p class="kicker">Photography</p><h2 class="h-lg">Photo credits</h2>
  <p class="fine">All photographs are used under the <a href="https://unsplash.com/license">Unsplash License</a>. With thanks to: ${credits.map((c) => esc(c)).join(', ')}.</p></div>
</section>`;
  return layout({
    title: 'Brand Kit', path: 'brand.html', b, body, current: 'brand',
    desc: 'The Ironside Excavation brand kit: logo suite, color palette, typography, voice and interface components.',
  });
}

export function notFoundPage() {
  // Served by the web server at whatever URL missed (e.g. /services/nope), so links must be root-relative there.
  const b = C.target === 'web' ? '/' : '';
  const body = `<section class="nf" data-layer="Bedrock">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap nf-in">
    <p class="nf-code">404</p>
    <h1 class="h-xl">You dug in the wrong spot.</h1>
    <p class="sec-lead">That page isn’t here — but we can still find what you are looking for.</p>
    <div class="actions">${btn('Back to home', `${b}index.html`)}${btn('Browse services', `${b}services.html`, { cls: 'btn-ghost', ico: '' })}</div>
    <p class="nf-call">Or call us: <a href="${C.phoneHref}">${C.phone}</a></p>
  </div>
</section>`;
  return layout({ title: 'Page not found', path: '404.html', b, body, desc: 'Page not found.', bodyClass: 'is-404' });
}

export function legalPage() {
  const b = '';
  const sec = (id, h, items) => `<section class="legal-sec" id="${id}"><h2 class="h-md">${h}</h2>${items.map(([t, p]) => `<h3>${t}</h3><p>${p}</p>`).join('')}</section>`;
  const body = `
${pageHero({ b, image: 'gravel-road', cls: 'is-short', crumbs: [['Home', 'index.html'], ['Privacy & terms', 'legal.html']], kicker: 'The fine print', title: 'Privacy &amp; terms.', lead: 'Plain-language policies, like our bids: what we collect, why, and what you can expect from us.' })}
<section class="band" data-layer="Topsoil">
  <div class="wrap legal">
    <nav class="legal-nav" aria-label="On this page"><a href="#privacy">Privacy</a><a href="#terms">Terms of use</a><a href="#estimates">Estimates</a></nav>
    <div class="legal-body">
      <p class="sample-note">Sample policy text for a concept site. A real business should have its own reviewed by an attorney.</p>
      ${sec('privacy', 'Privacy', [
        ['What we collect', 'When you request an estimate we collect your name, phone, email, project address and anything you choose to tell us or upload about the job. Our site also stores your estimate draft and calculator inputs in your own browser so you do not lose your place.'],
        ['How we use it', 'Only to schedule your site visit, prepare your bid and do the work. We do not sell, rent or share your details with marketers. Subcontracted trades (for example a septic designer) see only what they need for your job.'],
        ['How long we keep it', 'Job records are kept for seven years for warranty, tax and permitting purposes. Estimate requests that do not become jobs are deleted after 24 months, or sooner if you ask.'],
        ['Your choices', `Ask us at any time to see, correct or delete your information: email ${esc(C.email)} or call ${C.phone}.`],
      ])}
      ${sec('terms', 'Terms of use', [
        ['Site content', 'Photos, project write-ups and tools on this site are for general information. Calculator results are estimates only and do not replace a site visit or an engineer’s quantities.'],
        ['Reviews', 'Reviews reflect the opinions of the customers who wrote them. We respond to every review and never edit a customer’s words.'],
      ])}
      ${sec('estimates', 'Estimates &amp; bids', [
        ['Fixed-price bids', 'Bids are fixed-price for the scope described, valid for 30 days, and list rock, haul-off, permits and allowances as separate line items.'],
        ['Changes in the field', 'If conditions differ from the bid (for example unmarked utilities or buried debris), we stop, show you, and price the change in writing before continuing.'],
      ])}
    </div>
  </div>
</section>`;
  return layout({ title: 'Privacy & Terms', path: 'legal.html', b, body, desc: `Privacy policy, terms of use and estimate terms for ${C.name}.`, schema: [crumbsSchema([['Home', ''], ['Privacy & terms', 'legal.html']])] });
}
