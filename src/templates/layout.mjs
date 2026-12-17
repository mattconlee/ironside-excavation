import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { company as C, nav } from '../data/company.mjs';
import { services } from '../data/services.mjs';
import { iconSprite, icon } from '../lib/icons.mjs';
import { esc, json } from '../lib/html.mjs';

const vb = (f) => readFileSync(new URL(`../assets/brand/${f}`, import.meta.url), 'utf8').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const [LW, LH] = vb('ironside-logo-reverse.svg');
const logo = (b, h = 52) => `<img src="${b}assets/brand/ironside-logo-reverse.svg" width="${Math.round((LW / LH) * h)}" height="${h}" alt="${esc(C.name)}">`;

const ver = (f) => createHash('md5').update(readFileSync(new URL(`../assets/${f}`, import.meta.url))).digest('hex').slice(0, 8);
const V = { css: ver('css/styles.css'), js: ver('js/main.js') };
const abs = (p) => (C.siteUrl ? `${C.siteUrl}/${p}` : `/${p}`);

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': abs('#business'),
  name: C.name,
  ...(C.siteUrl ? { url: C.siteUrl } : {}),
  telephone: C.phone,
  email: C.email,
  foundingDate: String(C.founded),
  logo: abs('assets/brand/ironside-logo.svg'),
  image: abs('assets/img/hero.webp'),
  slogan: C.tagline,
  address: { '@type': 'PostalAddress', streetAddress: C.address.street, addressLocality: C.address.city, addressRegion: C.address.state, postalCode: C.address.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: C.geo.lat, longitude: C.geo.lng },
  areaServed: C.counties.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, TN` })),
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '06:30', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '12:00' },
  ],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Excavation services', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(`services/${s.slug}.html`) } })) },
};

function header(b, current) {
  const mega = services
    .map((s) => `<a class="mega-item" href="${b}services/${s.slug}.html">${icon(s.icon)}<span><strong>${s.nav}</strong><small>${s.short}</small></span></a>`)
    .join('');
  const links = nav
    .map((n) =>
      n.mega
        ? `<li class="has-mega"><a class="nav-link${current === 'services' ? ' is-current' : ''}" href="${b}${n.href}">${n.label}</a><button class="mega-toggle" aria-expanded="false" aria-controls="mega" aria-label="Show services menu">${icon('chevron')}</button>
          <div class="mega" id="mega"><div class="mega-grid">${mega}</div>
            <aside class="mega-side"><p class="mega-k">Not sure what you need?</p><p>Tell us about the project and an estimator will point you in the right direction — usually same day.</p>
            <a class="mega-phone" href="${C.phoneHref}">${icon('phone')}${C.phone}</a><a class="link-arrow" href="${b}services.html">All services ${icon('arrow')}</a></aside></div></li>`
        : `<li><a class="nav-link${current === n.href.replace('.html', '') ? ' is-current' : ''}" href="${b}${n.href}">${n.label}</a></li>`
    )
    .join('');
  return `
<a class="skip" href="#main">Skip to content</a>
${C.demoNotice ? `<aside class="demo" data-demo aria-label="About this concept site"><p><span class="demo-long">${esc(C.demoNotice)}</span><span class="demo-short">${esc(C.demoNoticeShort)}</span> <a href="${b}brand.html">Brand kit</a></p><button type="button" data-demo-close aria-label="Dismiss notice">${icon('close')}</button><button type="button" class="demo-chip" data-demo-open aria-expanded="true" aria-label="About this concept site">${icon('info')}<span>Concept site</span></button></aside>` : ''}
<header class="hdr" data-hdr>
  <div class="util"><div class="wrap util-in">
    <p>${icon('flag')} Veteran-owned &amp; operated · Serving ${C.region} since ${C.founded}</p>
    <p><span>${icon('clock')} Mon–Fri 6:30a–6p</span><a href="${C.emergencyHref}">${icon('alert')} 24/7 emergency <strong>${C.emergency}</strong></a></p>
  </div></div>
  <div class="wrap bar">
    <a class="brand" href="${b}index.html" aria-label="${esc(C.short)} home">${logo(b)}</a>
    <nav class="nav" aria-label="Main"><ul>${links}</ul></nav>
    <a class="hdr-phone" href="${C.phoneHref}">${icon('phone')}<span><small>Call an estimator</small>${C.phone}</span></a>
    <a class="btn btn-red btn-sm hdr-cta" href="${b}contact.html"><span>Free estimate</span>${icon('arrow')}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="mnav" id="mnav" hidden>
  <nav aria-label="Mobile">
    <details class="mnav-svc"><summary>Services ${icon('chevron')}</summary>
      <ul>${services.map((s) => `<li><a href="${b}services/${s.slug}.html">${icon(s.icon)}${s.nav}</a></li>`).join('')}<li><a href="${b}services.html">${icon('grid')}All services</a></li></ul>
    </details>
    ${nav.filter((n) => !n.mega).map((n) => `<a class="mnav-link" href="${b}${n.href}">${n.label}</a>`).join('')}
    <a class="mnav-link" href="${b}contact.html">Contact</a>
  </nav>
  <div class="mnav-foot">
    <a class="btn btn-red" href="${b}contact.html"><span>Get a free estimate</span>${icon('arrow')}</a>
    <a class="btn btn-ghost" href="${C.phoneHref}">${icon('phone')}<span>${C.phone}</span></a>
    <p>${icon('alert')} 24/7 emergency: <a href="${C.emergencyHref}">${C.emergency}</a></p>
  </div>
</div>`;
}

function footer(b) {
  const year = 2026;
  return `
<footer class="ftr">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap ftr-grid">
    <div class="ftr-brand">
      <a href="${b}index.html" aria-label="${esc(C.short)} home">${logo(b, 64)}</a>
      <p>Excavation, grading, utilities and site development for builders, businesses and landowners across ${C.region}. Founded by a Navy Seabee in ${C.founded}.</p>
      <ul class="ftr-badges"><li>${icon('flag')}Veteran-owned</li><li>${icon('shield')}Licensed &amp; insured</li><li>${icon('hardhat')}OSHA-trained crews</li></ul>
      <div class="social">${C.social.map((s) => `<a href="${s.href}" aria-label="${s.name}">${icon(s.icon)}</a>`).join('')}</div>
    </div>
    <div><h2 class="ftr-h">Services</h2><ul class="ftr-links">${services.map((s) => `<li><a href="${b}services/${s.slug}.html">${s.nav}</a></li>`).join('')}</ul></div>
    <div><h2 class="ftr-h">Company</h2><ul class="ftr-links">
      <li><a href="${b}about.html">About us</a></li><li><a href="${b}projects.html">Projects</a></li><li><a href="${b}reviews.html">Reviews</a></li>
      <li><a href="${b}about.html#careers">Careers <em class="pill">Hiring</em></a></li><li><a href="${b}calculator.html">Material calculator</a></li><li><a href="${b}contact.html">Free estimate</a></li><li><a href="${b}brand.html">Brand kit</a></li></ul></div>
    <div class="ftr-contact"><h2 class="ftr-h">Get in touch</h2>
      <a class="ftr-phone" href="${C.phoneHref}">${C.phone}</a>
      <p><a href="mailto:${C.email}">${C.email}</a></p>
      <p>${icon('pin')}<span>${C.address.street}<br>${C.address.city}, ${C.address.state} ${C.address.zip}</span></p>
      <dl class="hours">${C.hours.map((h) => `<div><dt>${h.d}</dt><dd>${h.h}</dd></div>`).join('')}</dl>
    </div>
  </div>
  <div class="wrap ftr-word" aria-hidden="true">IRONSIDE</div>
  <div class="wrap ftr-bottom">
    <p>© ${year} ${esc(C.legal)}. Licensed &amp; insured in Tennessee. Always call 811 before you dig.</p>
    <p><a href="${b}legal.html#privacy">Privacy</a><a href="${b}legal.html#terms">Terms</a>${C.siteUrl ? `<a href="${b}sitemap.xml">Sitemap</a>` : ''}</p>
  </div>
</footer>
<nav class="mcta" aria-label="Quick contact">
  <a href="${C.phoneHref}">${icon('phone')}<span>Call now</span></a>
  <a href="${b}contact.html" class="mcta-red">${icon('receipt')}<span>Free estimate</span></a>
</nav>
<div class="depth" aria-hidden="true" data-depth>
  <span class="depth-k">Depth</span>
  <div class="depth-track"><i></i><b></b></div>
  <span class="depth-v"><strong>0.0</strong> ft</span>
  <span class="depth-layer">Surface</span>
</div>`;
}

export function layout({ title, desc, path, body, b = '', current = '', schema = [], preload = '', bodyClass = '', ogImage = 'og.jpg' }) {
  const url = C.siteUrl ? `${C.siteUrl}/${path === 'index.html' ? '' : path}` : '';
  const fullTitle = path === 'index.html' ? `${C.name} | ${C.region} Excavation Contractor` : `${title} | ${C.short} Excavation`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
${C.target === 'artifact' ? `<meta name="claude:search" content="A multi-page concept website for a fictional excavation and site-work contractor in Middle Tennessee, with a navy, white and red brand, service pages, a filterable project portfolio, a reviews page, a material calculator and a multi-step estimate form. It resembles a polished contractor marketing site.">` : ''}
${C.noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<meta name="description" content="${esc(desc)}">
${url ? `<link rel="canonical" href="${url}">\n` : ''}<meta name="theme-color" content="#0B2545">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(C.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
${url ? `<meta property="og:url" content="${url}">\n` : ''}<meta property="og:image" content="${abs(`assets/brand/${ogImage}`)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${b}assets/brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${b}assets/brand/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${b}assets/brand/apple-touch-icon.png">
${C.target === 'artifact' ? `<link rel="artifact-thumbnail" href="${b}assets/brand/og.jpg">\n` : ''}<link rel="preload" href="${b}assets/fonts/barlowcondensed-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${b}assets/fonts/barlow-400.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="${b}assets/css/styles.css?v=${V.css}">
<script type="application/ld+json">${json(orgSchema)}</script>
${schema.map((s) => `<script type="application/ld+json">${json(s)}</script>`).join('\n')}
</head>
<body class="${bodyClass}">
${iconSprite()}
${header(b, current)}
<main id="main">
${body}
</main>
${footer(b)}
<script src="${b}assets/js/main.js?v=${V.js}" defer></script>
</body>
</html>
`;
}

export const crumbsSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
