import { company as C, towns } from '../data/company.mjs';
import { services } from '../data/services.mjs';
import { projectCats } from '../data/projects.mjs';
import { icon } from '../lib/icons.mjs';
import { esc, img, imgSrcset, hasImg, stars, btn, fmtDate, initials } from '../lib/html.mjs';

export const svcBy = Object.fromEntries(services.map((s) => [s.slug, s]));
const catLabel = Object.fromEntries(projectCats.map((c) => [c.id, c.label]));

/* ---------- Interior page hero ---------- */
export function pageHero({ b, image, crumbs = [], kicker, title, lead, actions = '', facts = [], cls = '' }) {
  return `<section class="phero ${cls}" data-layer="Surface">
  <div class="phero-media">${hasImg(image + '-m')
    // Portrait phones get a tall crop cut from the full-resolution original, so the photo stays sharp
    ? `<picture><source media="(orientation: portrait) and (max-width: 760px)" srcset="${imgSrcset(image + '-m', b)}" sizes="100vw">${img(image, { b, eager: true, sizes: '(max-width: 760px) 250vw, 100vw' })}</picture>`
    : img(image, { b, eager: true, sizes: '(max-width: 760px) 250vw, 100vw' })}</div>
  <div class="phero-shade"></div><div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap phero-in">
    ${crumbs.length ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([l, h], i) => (i < crumbs.length - 1 ? `<li><a href="${h}">${l}</a></li>` : `<li aria-current="page">${l}</li>`)).join('')}</ol></nav>` : ''}
    ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
    <h1 class="phero-h">${title}</h1>
    ${lead ? `<p class="phero-lead">${lead}</p>` : ''}
    ${actions ? `<div class="actions">${actions}</div>` : ''}
    ${facts.length ? `<dl class="facts">${facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}</dd></div>`).join('')}</dl>` : ''}
  </div>
  ${strata()}
</section>`;
}

/* Soil strata edge used at the bottom of heroes */
export const strata = (cls = '') => `<svg class="strata ${cls}" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
  <path class="s1" d="M0 34C160 20 300 44 470 36S800 14 980 26s300 22 460 10V90H0z"/>
  <path class="s2" d="M0 52c180-12 330 10 520 4s340-22 520-10 260 16 400 8V90H0z"/>
  <path class="s3" d="M0 70c210-8 380 6 560 2s360-14 540-6 230 8 340 4V90H0z"/>
</svg>`;

/* ---------- Cards ---------- */
export const serviceCard = (s, b, i = 0) => `<article class="svc-card" data-aud="${s.audiences.join(' ')}" style="--i:${i}">
  <a href="${b}services/${s.slug}.html" class="svc-link" aria-label="${esc(s.name)}"></a>
  <div class="svc-media">${img(s.img, { b, sizes: '(max-width: 760px) 100vw, (max-width: 1180px) 50vw, 25vw' })}</div>
  <div class="svc-body">
    <span class="svc-ico">${icon(s.icon)}</span>
    <h3>${s.name}</h3>
    <p>${s.short}</p>
    <ul class="svc-list">${s.includes.slice(0, 3).map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul>
    <span class="link-arrow">Explore service ${icon('arrow')}</span>
  </div>
</article>`;

export const projectCard = (p, b, { big = false } = {}) => `<article class="proj-card${big ? ' is-big' : ''}" data-cat="${p.cat}" data-id="${p.id}">
  <button class="proj-open" type="button" data-project="${p.id}" aria-label="View project details: ${esc(p.title)}"></button>
  <div class="proj-media">${img(p.img, { b, sizes: big ? '(max-width: 760px) 160vw, (max-width: 1040px) 100vw, 66vw' : '(max-width: 760px) 100vw, (max-width: 1040px) 50vw, 33vw' })}</div>
  <div class="proj-body">
    <p class="proj-meta"><span>${catLabel[p.cat]}</span>${icon('pin')}${p.town}, TN</p>
    <h3>${p.title}</h3>
    ${big ? `<p class="proj-sum">${p.summary}</p>` : ''}
    <dl class="proj-stats">${p.stats.slice(0, big ? 3 : 2).map((s) => `<div><dt>${s.k}</dt><dd>${s.v}</dd></div>`).join('')}</dl>
  </div>
</article>`;

export const reviewCard = (r, { full = false } = {}) => `<article class="rev-card" data-service="${r.service}" data-rating="${r.rating}" data-tags="${r.tags.join(' ')}" data-date="${r.date}">
  <header class="rev-head">
    <span class="avatar" aria-hidden="true">${initials(r.name)}</span>
    <div><p class="rev-name">${esc(r.name)}</p><p class="rev-town">${esc(r.town)}, TN · ${svcBy[r.service].nav}</p></div>
  </header>
  ${stars(r.rating)}
  <h3 class="rev-title">${esc(r.title)}</h3>
  <p class="rev-text">${esc(r.text)}</p>
  ${full && r.reply ? `<div class="rev-reply"><p class="rev-reply-k">${icon('quote')}Response from the owner</p><p>${esc(r.reply)}</p></div>` : ''}
  <footer class="rev-foot"><time datetime="${r.date}">${fmtDate(r.date)}</time><span class="verified">${icon('shield')}Verified job</span></footer>
</article>`;

/* ---------- FAQ accordion ---------- */
export const faqList = (faqs) => `<div class="faq">${faqs
  .map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span><i aria-hidden="true">${icon('plus')}</i></summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`)
  .join('')}</div>`;

/* ---------- Big CTA band ---------- */
export const ctaBand = (b, { title = 'Ready to break ground?', text = 'Tell us about your project. You’ll get a fixed-price, line-item bid — usually within 48 hours of the site visit.' } = {}) => `<section class="cta-band" data-layer="Bedrock">
  <div class="cta-media">${img('cta-dusk', { b, sizes: '(max-width: 760px) 240vw, 100vw' })}</div>
  <div class="cta-shade"></div>
  <div class="wrap cta-in">
    <h2 class="h-xl">${title}</h2>
    <p>${text}</p>
    <div class="actions">${btn('Get my free estimate', `${b}contact.html`)}<a class="btn btn-ghost" href="${C.phoneHref}">${icon('phone')}<span>${C.phone}</span></a></div>
    <ul class="cta-trust"><li>${icon('check')}Free on-site visit</li><li>${icon('check')}Fixed-price bids</li><li>${icon('check')}No-pressure advice</li></ul>
  </div>
</section>`;

/* ---------- Service-area radar ---------- */
export function radar() {
  const W = 640, cx = 320, cy = 320, ppm = 5.6;
  const lat0 = C.geo.lat, lng0 = C.geo.lng;
  const side = { Hendersonville: 'r', Goodlettsville: 'l', Smyrna: 'r', 'La Vergne': 'l', Gallatin: 'r', Hartsville: 'r', Lebanon: 'r', Brentwood: 'l', Nashville: 'l' };
  const pts = towns.map((t) => {
    const x = cx + (t.lng - lng0) * 55.8 * ppm, y = cy - (t.lat - lat0) * 69 * ppm;
    const s = side[t.n] || (x < cx ? 'l' : 'r');
    const miles = Math.round(Math.hypot((t.lng - lng0) * 55.8, (t.lat - lat0) * 69));
    return { ...t, x, y, s, miles };
  });
  const rings = [15, 30, 45].map((m) => `<circle cx="${cx}" cy="${cy}" r="${m * ppm}" class="ring"/><text x="${cx + 6}" y="${cy - m * ppm - 6}" class="ring-l">${m} mi</text>`).join('');
  const dots = pts.map((p) => `<g class="town${p.big ? ' big' : ''}" tabindex="0"><title>${p.n} — about ${p.miles} miles from our yard</title><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.big ? 6 : 4.5}"/><text x="${(p.x + (p.s === 'l' ? -10 : 10)).toFixed(1)}" y="${(p.y + 4.5).toFixed(1)}" text-anchor="${p.s === 'l' ? 'end' : 'start'}">${p.n}</text></g>`).join('');
  return `<figure class="radar"><div class="radar-sweep" aria-hidden="true"></div>
  <svg viewBox="0 0 ${W} ${W}" role="img" aria-labelledby="radar-t"><title id="radar-t">Service area map: towns within about 50 miles of our Mt. Juliet yard</title>
    <defs><radialGradient id="rg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#C8102E" stop-opacity=".22"/><stop offset="1" stop-color="#C8102E" stop-opacity="0"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${48 * ppm}" fill="url(#rg)"/>
    ${rings}
    <path d="M${cx} 24V${W - 24}M24 ${cy}H${W - 24}" class="axis"/>
    <text x="${cx}" y="18" class="compass" text-anchor="middle">N</text>
    ${dots}
    <g class="hq"><circle cx="${cx}" cy="${cy}" r="15" class="hq-ring"/><path transform="translate(${cx} ${cy}) scale(1.25)" d="M0,-6 1.76,-1.9 6,-1.9 2.6,.9 3.7,5.1 0,2.6 -3.7,5.1 -2.6,.9 -6,-1.9 -1.76,-1.9Z"/><text x="${cx}" y="${cy + 34}" text-anchor="middle">Mt. Juliet yard</text></g>
  </svg><figcaption class="radar-cap" aria-hidden="true">Tap a dot to see the town</figcaption></figure>`;
}

/* ---------- Material calculator ---------- */
export const materials = [
  { id: 'crusher', label: 'Crusher run (base)', t: 1.5, c: 1.15 },
  { id: 'g57', label: '#57 gravel (drainage)', t: 1.4, c: 1.0 },
  { id: 'fill', label: 'Fill dirt', t: 1.2, c: 1.2 },
  { id: 'topsoil', label: 'Screened topsoil', t: 1.1, c: 1.1 },
  { id: 'sand', label: 'Mason sand', t: 1.35, c: 1.05 },
  { id: 'riprap', label: 'Rip-rap (erosion)', t: 1.5, c: 1.0 },
];
export const presets = [
  { id: 'drive', label: 'Driveway', l: 100, w: 12, d: 6, m: 'crusher' },
  { id: 'pad', label: 'Shed pad', l: 16, w: 20, d: 4, m: 'g57' },
  { id: 'yard', label: 'Yard topsoil', l: 50, w: 40, d: 3, m: 'topsoil' },
  { id: 'trench', label: 'French drain', l: 120, w: 1.5, d: 18, m: 'g57' },
];
export function calculator(b, { compact = false } = {}) {
  return `<div class="calc${compact ? ' is-compact' : ''}" data-calc>
  <form class="calc-form" novalidate>
    <fieldset class="calc-presets"><legend>Start from a preset</legend>
      <div class="chips">${presets.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-preset='${JSON.stringify(p)}' aria-pressed="${i === 0}">${p.label}</button>`).join('')}</div>
    </fieldset>
    <div class="calc-grid">
      <label class="field"><span>Length</span><span class="unit"><input type="number" inputmode="decimal" min="0" step="any" name="l" value="100"><em>ft</em></span></label>
      <label class="field"><span>Width</span><span class="unit"><input type="number" inputmode="decimal" min="0" step="any" name="w" value="12"><em>ft</em></span></label>
      <label class="field"><span>Depth</span><span class="unit"><input type="number" inputmode="decimal" min="0" step="any" name="d" value="6"><em>in</em></span></label>
      <label class="field field-wide"><span>Material</span><select name="m">${materials.map((m) => `<option value="${m.id}" data-t="${m.t}" data-c="${m.c}">${m.label}</option>`).join('')}</select></label>
    </div>
  </form>
  <output class="calc-out" aria-live="polite">
    <div class="calc-main"><span class="calc-k">You’ll need about</span><strong data-out="tons">0</strong><span class="calc-u">tons</span></div>
    <dl class="calc-sub">
      <div><dt>Cubic yards</dt><dd data-out="cy">0</dd></div>
      <div><dt>Area covered</dt><dd data-out="area">0</dd></div>
      <div><dt>Truckloads</dt><dd data-out="loads">0</dd></div>
    </dl>
    <div class="calc-trucks" data-out="trucks" aria-hidden="true"></div>
    <p class="calc-note">Includes a compaction allowance. Truckloads assume a 15-ton tandem dump. Estimates only — we’ll confirm on site.</p>
    <a class="btn btn-red" href="${b}contact.html" data-calc-cta><span>Have it delivered &amp; spread</span>${icon('arrow')}</a>
  </output>
</div>`;
}

/* ---------- Hero quick-quote ---------- */
export function quickQuote(b) {
  const opts = services.map((s) => `<button type="button" class="qq-opt" data-svc="${s.slug}" aria-pressed="false">${icon(s.icon)}<span>${s.nav.replace(' & ', ' &amp; ')}</span></button>`).join('');
  return `<form class="qq" data-qq action="${b}contact.html" novalidate>
  <div class="qq-head"><p class="qq-k">Free estimate</p><p class="qq-t">What are we digging into?</p></div>
  <div class="qq-opts" role="group" aria-label="Choose a service">${opts}</div>
  <div class="qq-row">
    <label class="field"><span>Project ZIP code</span><input name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="37122" pattern="[0-9]{5}"></label>
    <button class="btn btn-red" type="submit"><span>Continue</span>${icon('arrow')}</button>
  </div>
  <p class="qq-foot">${icon('clock')} Takes 60 seconds · Bids in 48 hours</p>
</form>`;
}

export { catLabel };
