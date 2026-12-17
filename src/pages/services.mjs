import { company as C } from '../data/company.mjs';
import { services, specialty } from '../data/services.mjs';
import { projects } from '../data/projects.mjs';
import { reviews } from '../data/reviews.mjs';
import { icon } from '../lib/icons.mjs';
import { img, btn, json, esc } from '../lib/html.mjs';
import { layout, faqSchema, crumbsSchema } from '../templates/layout.mjs';
import { pageHero, projectCard, reviewCard, faqList, ctaBand } from '../templates/components.mjs';

const audienceTiles = [
  { icon: 'home', t: 'Homeowners', d: 'New homes, drainage fixes, septic, driveways and ponds — explained in plain English and priced up front.', s: ['foundations', 'drainage', 'driveways'] },
  { icon: 'hardhat', t: 'Builders & GCs', d: 'Reliable dig dates, daily photo reports and a crew that shows up when the schedule says.', s: ['foundations', 'utilities', 'site-preparation'] },
  { icon: 'building', t: 'Commercial & municipal', d: 'Plan-based bids, GPS machine control, SWPPP compliance and accurate as-builts.', s: ['excavation-grading', 'utilities', 'demolition'] },
  { icon: 'tractor', t: 'Farm & land', d: 'Ponds, roads, culverts and clearing that respect the land and stand up to real use.', s: ['drainage', 'driveways', 'site-preparation'] },
];

export function servicesIndex() {
  const b = '';
  const by = Object.fromEntries(services.map((s) => [s.slug, s]));
  const body = `
${pageHero({
    b, image: 'loading', crumbs: [['Home', 'index.html'], ['Services', 'services.html']],
    kicker: 'Services', title: 'Site work, start to finish.',
    lead: 'Eight core services, one crew, one point of contact. Whether it is a single basement or a 46-lot subdivision, the same people who bid your job run the machines.',
    actions: `${btn('Get a free estimate', 'contact.html')}<a class="btn btn-ghost" href="${C.phoneHref}">${icon('phone')}<span>${C.phone}</span></a>`,
  })}
<section class="band" data-layer="Topsoil">
  <div class="wrap">
    <nav class="jump" aria-label="Jump to a service">${services.map((s) => `<a href="#${s.slug}">${icon(s.icon)}${s.nav}</a>`).join('')}</nav>
    <div class="svc-rows">
      ${services.map((s, i) => `<article class="svc-row${i % 2 ? ' flip' : ''}" id="${s.slug}">
        <a class="svc-row-media" href="services/${s.slug}.html" tabindex="-1" aria-hidden="true">${img(s.img, { b, sizes: '(max-width: 1040px) 100vw, 50vw' })}</a>
        <div class="svc-row-body">
          <p class="svc-row-k">${icon(s.icon)}${s.nav}</p>
          <h2 class="h-lg">${s.headline}</h2>
          <p>${s.short} ${s.intro[0]}</p>
          <ul class="checks two">${s.includes.slice(0, 6).map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul>
          <dl class="mini-facts">${s.facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}</dd></div>`).join('')}</dl>
          ${btn(`Explore ${s.nav.toLowerCase()}`, `services/${s.slug}.html`, { cls: 'btn-navy' })}
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>
<section class="band band-navy" data-layer="Clay">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Who we work with</p><h2 class="h-xl">Different projects. Same standard.</h2></div></div>
    <div class="aud-tiles">${audienceTiles.map((a) => `<article class="aud-tile">${icon(a.icon)}<h3>${a.t}</h3><p>${a.d}</p><ul>${a.s.map((sl) => `<li><a href="services/${sl}.html">${by[sl].nav}${icon('chevron-right')}</a></li>`).join('')}</ul></article>`).join('')}</div>
  </div>
</section>
<section class="band band-mist" data-layer="Gravel">
  <div class="wrap spec">
    <div><p class="kicker">Also on call</p><h2 class="h-lg">Specialty &amp; emergency work</h2><p class="sec-lead">Water main break at 2 a.m.? Storm washout across your only driveway? Our emergency line reaches a real person, around the clock.</p>
    <a class="emerg" href="${C.emergencyHref}">${icon('alert')}<span><small>24/7 emergency line</small>${C.emergency}</span></a></div>
    <ul class="spec-list">${specialty.map((s) => `<li>${icon('check')}${s}</li>`).join('')}</ul>
  </div>
</section>
${ctaBand(b)}`;
  return layout({
    title: 'Excavation Services', path: 'services.html', b, body, current: 'services',
    desc: `Excavation services in ${C.region}: site prep and clearing, grading, basements, utilities, septic, demolition, drainage and ponds, driveways and private roads.`,
    schema: [crumbsSchema([['Home', ''], ['Services', 'services.html']])],
  });
}

export function servicePage(s) {
  const b = '../';
  // Always show a full row of three: the service's own projects first, topped up with featured work.
  const direct = projects.filter((p) => p.services.includes(s.slug));
  const related = [...direct, ...projects.filter((p) => !direct.includes(p) && p.featured), ...projects.filter((p) => !direct.includes(p) && !p.featured)].slice(0, 3);
  const revs = reviews.filter((r) => r.service === s.slug && r.rating === 5).slice(0, 2);
  const others = services.filter((o) => o.slug !== s.slug);
  const body = `
${pageHero({
    b, image: s.img, crumbs: [['Home', `${b}index.html`], ['Services', `${b}services.html`], [s.nav, '']],
    kicker: `${icon(s.icon)}${s.name}`, title: s.headline, lead: s.short,
    actions: `${btn('Get a fixed-price bid', `${b}contact.html`, { attrs: `data-svc-pre="${s.slug}"` })}<a class="btn btn-ghost" href="${C.phoneHref}">${icon('phone')}<span>${C.phone}</span></a>`,
    facts: s.facts,
  })}
<section class="band" data-layer="Topsoil">
  <div class="wrap svc-detail">
    <div class="svc-main">
      <p class="kicker">Overview</p>
      <h2 class="h-lg">${s.nav}, the Ironside way</h2>
      ${s.intro.map((p) => `<p class="prose">${p}</p>`).join('')}
      <h3 class="h-md">What’s included</h3>
      <ul class="checks two boxed">${s.includes.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul>
      <div class="gallery">${[s.img, ...s.gallery].slice(1).map((g, i) => `<figure class="g${i}">${img(g, { b, sizes: i === 0 ? '(max-width: 760px) 100vw, (max-width: 1040px) 60vw, 30vw' : '(max-width: 760px) 50vw, (max-width: 1040px) 40vw, 22vw' })}</figure>`).join('')}</div>
      <h3 class="h-md">On site, you’ll see</h3>
      <ul class="equip">${s.equipment.map((e) => `<li>${icon('excavator')}${e}</li>`).join('')}</ul>
    </div>
    <aside class="svc-side">
      <form class="side-form" data-mini-form novalidate>
        <p class="side-k">Fixed-price bid</p>
        <h3>Get a price for ${s.nav.toLowerCase()}</h3>
        <label class="field"><span>Name</span><input name="name" autocomplete="name" required></label>
        <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required></label>
        <label class="field"><span>Project ZIP</span><input name="zip" inputmode="numeric" maxlength="5" autocomplete="postal-code"></label>
        <label class="field"><span>Tell us a little about it</span><textarea name="msg" rows="3"></textarea></label>
        <input type="hidden" name="service" value="${s.slug}">
        <button class="btn btn-red btn-block" type="submit"><span>Request my bid</span>${icon('arrow')}</button>
        <p class="side-note">${icon('clock')} An estimator replies within one business day.</p>
      </form>
      <div class="side-call"><p>Rather talk it through?</p><a href="${C.phoneHref}">${icon('phone')}${C.phone}</a></div>
    </aside>
  </div>
</section>
<section class="band band-mist" data-layer="Subsoil">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Our process</p><h2 class="h-xl">How we handle ${s.nav.toLowerCase()}</h2></div></div>
    <ol class="stakes four">${s.process.map((p, i) => `<li><span class="stake" aria-hidden="true"></span><p class="stake-when">Step ${i + 1}</p><h3>${p.t}</h3><p>${p.d}</p></li>`).join('')}</ol>
  </div>
</section>
${related.length ? `<section class="band" data-layer="Clay">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Recent work</p><h2 class="h-xl">${direct.length >= 3 ? `${s.nav} projects` : 'Recent projects'}</h2></div>${btn('All projects', `${b}projects.html`, { cls: 'btn-navy' })}</div>
    <div class="proj-grid">${related.map((p) => projectCard(p, b)).join('')}</div>
  </div>
</section>` : ''}
${revs.length ? `<section class="band band-navy" data-layer="Gravel"><div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap"><div class="sec-head"><div><p class="kicker">From our customers</p><h2 class="h-xl">In their words</h2></div><a class="link-arrow light" href="${b}reviews.html">Read all ${C.rating.count} reviews ${icon('arrow')}</a></div>
  <div class="rev-grid two">${revs.map((r) => reviewCard(r)).join('')}</div><p class="sample-note light">Sample reviews written for this concept site.</p></div></section>` : ''}
<section class="band" data-layer="Limestone">
  <div class="wrap faq-grid">
    <div class="faq-intro"><p class="kicker">FAQ</p><h2 class="h-xl">${s.nav} questions, answered</h2>
      <p class="sec-lead">Still wondering about something? Ask an estimator — there is no such thing as a dumb dirt question.</p>
      <div class="help-card">${icon('phone')}<div><p>Talk to an estimator</p><a href="${C.phoneHref}">${C.phone}</a></div></div></div>
    ${faqList(s.faqs)}
  </div>
</section>
<section class="band band-mist tight" data-layer="Bedrock">
  <div class="wrap"><h2 class="h-md center">More ways we can help</h2>
  <nav class="other-svcs" aria-label="Other services">${others.map((o) => `<a href="${o.slug}.html">${icon(o.icon)}<span>${o.nav}</span>${icon('arrow')}</a>`).join('')}</nav></div>
</section>
${ctaBand(b, { title: `Let’s talk about your ${s.nav.toLowerCase().replace('&', 'and')} project.` })}
<script type="application/json" id="projects-data">${json(projects)}</script>`;
  return layout({
    title: s.name, path: `services/${s.slug}.html`, b, body, current: 'services', desc: s.meta,
    schema: [
      { '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.meta, provider: { '@id': C.siteUrl ? `${C.siteUrl}/#business` : '/#business' }, areaServed: C.region },
      faqSchema(s.faqs),
      crumbsSchema([['Home', ''], ['Services', 'services.html'], [s.name, `services/${s.slug}.html`]]),
    ],
  });
}
