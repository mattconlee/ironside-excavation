import { company as C, homeFaqs } from '../data/company.mjs';
import { services, audiences, specialty } from '../data/services.mjs';
import { projects } from '../data/projects.mjs';
import { reviews } from '../data/reviews.mjs';
import { icon } from '../lib/icons.mjs';
import { img, imgSrcset, stars, btn, json } from '../lib/html.mjs';
import { layout, faqSchema } from '../templates/layout.mjs';
import { serviceCard, projectCard, reviewCard, faqList, ctaBand, radar, calculator, quickQuote, strata } from '../templates/components.mjs';

// Portrait phones/tablets (where the hero stacks) get a portrait crop: the landscape photo would be enlarged ~9x to fill the tall hero.
const HERO_M = '(orientation: portrait) and (max-width: 1040px)';

export default function home({ topo }) {
  const b = '';
  const featured = projects.filter((p) => p.featured);
  const topReviews = ['r1', 'r3', 'r2'].map((id) => reviews.find((r) => r.id === id));
  const total = C.rating.count;

  const body = `
<section class="hero" data-layer="Surface">
  <div class="hero-media"><picture><source media="${HERO_M}" srcset="${imgSrcset('hero-m', b)}" sizes="(max-width: 600px) 165vw, 110vw">${img('hero', { b, eager: true, sizes: '100vw', attrs: 'data-parallax' })}</picture></div>
  <div class="hero-shade"></div>
  <svg class="topo-draw" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${topo.inline}</svg>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="hero-badge">${icon('flag')}<span>Veteran-owned · Serving ${C.region} since ${C.founded}</span></p>
      <h1 class="hero-h"><span class="ln"><span>Groundwork</span></span><span class="ln"><span>you can</span></span><span class="ln"><span>build on.</span></span></h1>
      <p class="hero-lead">Excavation, grading, utilities and site development for builders, businesses and landowners — dug right, graded to the tenth of a foot and finished on the date we promise.</p>
      <div class="actions">${btn('Get a free estimate', 'contact.html')}<a class="btn btn-ghost" href="${C.phoneHref}">${icon('phone')}<span>${C.phone}</span></a></div>
      <ul class="hero-proof">
        <li>${stars(5)}<span><strong>${C.rating.avg}</strong> from ${total} reviews</span></li>
        <li>${icon('shield')}<span>Licensed, bonded &amp; insured</span></li>
        <li>${icon('alert')}<span>24/7 emergency crews</span></li>
      </ul>
    </div>
    <aside class="hero-card" aria-label="Start a free estimate">${quickQuote(b)}</aside>
  </div>
  <div class="wrap hero-stats" role="list">
    ${C.stats.map((s) => `<div class="stat" role="listitem"><strong><span data-count="${s.n}">${s.n.toLocaleString('en-US')}</span>${s.suffix}</strong><span>${s.label}</span></div>`).join('')}
  </div>
  ${strata()}
</section>

<section class="creds" aria-label="Credentials">
  <ul class="wrap creds-list">
    <li>${icon('flag')}<span><strong>Veteran-owned</strong>Founded by a Navy Seabee</span></li>
    <li>${icon('shield')}<span><strong>$5M insured</strong>COIs sent same day</span></li>
    <li>${icon('target')}<span><strong>GPS machine control</strong>Graded to ±0.1 ft</span></li>
    <li>${icon('hardhat')}<span><strong>OSHA-trained crews</strong>Competent person on site</span></li>
    <li>${icon('alert')}<span><strong>811 on every job</strong>Locates before we dig</span></li>
  </ul>
</section>

<section class="band" data-layer="Topsoil" id="services">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">What we do</p><h2 class="h-xl">Every phase of site work. One accountable crew.</h2></div>
      <p class="sec-lead">From the first tree to the final grade, our own operators and our own machines handle the dirt — so nothing falls between subcontractors.</p>
    </div>
    <div class="aud" role="radiogroup" aria-label="Show services for">
      ${audiences.map((a, i) => `<button type="button" role="radio" aria-checked="${i === 0}" class="aud-btn" data-aud="${a.id}">${icon(a.icon)}<span>${a.label}</span></button>`).join('')}
    </div>
    <div class="svc-grid" data-svc-grid>${services.map((s, i) => serviceCard(s, b, i)).join('')}</div>
    <div class="svc-more"><p><strong>Also on call:</strong> ${specialty.map((s) => `<span>${s}</span>`).join('')}</p>${btn('View all services', 'services.html', { cls: 'btn-navy' })}</div>
  </div>
</section>

<section class="band band-navy why" data-layer="Subsoil">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap why-grid">
    <div class="why-media">
      ${img('crew', { b, sizes: '(max-width: 680px) 160vw, (max-width: 1040px) 620px, 45vw' })}
      <figure class="why-quote"><blockquote>“In the Seabees we learned that every mission depends on the ground under it. Twenty years later, that is still how we run every job.”</blockquote><figcaption><strong>${C.founder}</strong> Founder · U.S. Navy Seabee veteran</figcaption></figure>
    </div>
    <div class="why-copy">
      <p class="kicker">Why Ironside</p>
      <h2 class="h-xl">Built different, from the ground down.</h2>
      <p class="sec-lead">Builders call us back because we do what we say: show up when promised, price it honestly and leave a site the next trade is happy to walk onto.</p>
      <ul class="why-list">
        <li>${icon('receipt')}<div><h3>Fixed-price, line-item bids</h3><p>Rock, haul-off and permits priced up front. No vague allowances waiting in the fine print.</p></div></li>
        <li>${icon('target')}<div><h3>GPS-guided precision</h3><p>Machine control loaded from your plans puts grades within a tenth of a foot — in fewer passes.</p></div></li>
        <li>${icon('excavator')}<div><h3>We own our fleet</h3><p>42 machines maintained in our own shop. No waiting on rentals, no sub-subcontractors.</p></div></li>
        <li>${icon('camera')}<div><h3>Daily photo reports</h3><p>Every afternoon you get photos and a short note on what got done and what’s next.</p></div></li>
      </ul>
    </div>
  </div>
</section>

<section class="band" data-layer="Clay" id="work">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Completed projects</p><h2 class="h-xl">The proof is in the dirt.</h2></div>
      <div class="sec-tools"><button class="round-btn" type="button" data-scroll-prev="feat" aria-label="Previous project">${icon('arrow-left')}</button><button class="round-btn" type="button" data-scroll-next="feat" aria-label="Next project">${icon('arrow')}</button></div>
    </div>
  </div>
  <div class="feat-scroller" id="feat" tabindex="0" aria-label="Featured projects">${featured.map((p) => projectCard(p, b, { big: true })).join('')}</div>
  <div class="wrap center-row">${btn('See all projects', 'projects.html', { cls: 'btn-navy' })}</div>
</section>

<section class="band band-mist process" data-layer="Gravel">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">How it works</p><h2 class="h-xl">From first call to final grade.</h2></div>
      <p class="sec-lead">No runaround and no guessing. Here’s exactly what happens after you reach out.</p>
    </div>
    <ol class="stakes">
      <li><span class="stake" aria-hidden="true"></span><p class="stake-when">Day 1</p><h3>Tell us about it</h3><p>Call, text or send the estimate form with photos. A real estimator follows up the same business day.</p></li>
      <li><span class="stake" aria-hidden="true"></span><p class="stake-when">Day 2–3</p><h3>Walk the site</h3><p>We meet you on site, look at access, soils and drainage, and answer every question.</p></li>
      <li><span class="stake" aria-hidden="true"></span><p class="stake-when">Within 48 hours</p><h3>Fixed-price bid</h3><p>A clear, line-item bid with schedule, rock pricing and exactly what’s included.</p></li>
      <li><span class="stake" aria-hidden="true"></span><p class="stake-when">Before we dig</p><h3>Locates &amp; permits</h3><p>Tennessee 811, permits and erosion control are handled before any machine starts.</p></li>
      <li><span class="stake" aria-hidden="true"></span><p class="stake-when">Job complete</p><h3>Final walkthrough</h3><p>We walk the finished work with you, clean up and hand off photos and as-builts.</p></li>
    </ol>
  </div>
</section>

<section class="band calc-band" data-layer="Shale">
  <div class="wrap calc-wrap">
    <div class="calc-intro">
      <p class="kicker">Free tool</p>
      <h2 class="h-xl">How much gravel do you actually need?</h2>
      <p class="sec-lead">Plug in your driveway, pad or drain and get cubic yards, tons and truckloads instantly — the same math our estimators use.</p>
      <ul class="ticks"><li>${icon('check')}Six common materials with real densities</li><li>${icon('check')}Compaction allowance built in</li><li>${icon('check')}One click to request delivery</li></ul>
      <a class="link-arrow" href="calculator.html">Open the full calculator ${icon('arrow')}</a>
    </div>
    ${calculator(b, { compact: true })}
  </div>
</section>

<section class="band band-mist reviews-band" data-layer="Limestone">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Reviews</p><h2 class="h-xl">Neighbors who’ve watched us work.</h2></div>
      <div class="score">
        <p class="score-n">${C.rating.avg}</p>
        <div>${stars(5, 'lg')}<p>Average of ${total} reviews · 98% would hire us again</p></div>
      </div>
    </div>
    <div class="rev-grid">${topReviews.map((r) => reviewCard(r)).join('')}</div>
    <div class="center-row"><p class="sample-note">Sample reviews written for this concept site.</p>${btn('Read all reviews', 'reviews.html', { cls: 'btn-navy' })}</div>
  </div>
</section>

<section class="band band-deep area" data-layer="Limestone" id="area">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap area-grid">
    <div>
      <p class="kicker">Service area</p>
      <h2 class="h-xl">Rooted in ${C.region}.</h2>
      <p class="sec-lead">Our yard sits in Mt. Juliet, so crews and equipment reach most of the region in under an hour — and emergencies even faster.</p>
      <ul class="counties">${C.counties.map((c) => `<li>${icon('pin')}${c} County</li>`).join('')}</ul>
      <p class="area-note">Outside the map? Larger commercial and municipal projects often are too. <a href="contact.html">Ask us.</a></p>
    </div>
    ${radar()}
  </div>
</section>

<section class="band" data-layer="Bedrock">
  <div class="wrap faq-grid">
    <div class="faq-intro">
      <p class="kicker">Good questions</p>
      <h2 class="h-xl">Straight answers before you sign anything.</h2>
      <p class="sec-lead">Don’t see your question? Our estimators answer the phone — not a call center.</p>
      <div class="help-card">${icon('phone')}<div><p>Talk to an estimator</p><a href="${C.phoneHref}">${C.phone}</a></div></div>
    </div>
    ${faqList(homeFaqs)}
  </div>
</section>

${ctaBand(b)}
<script type="application/json" id="projects-data">${json(projects)}</script>`;

  return layout({
    title: 'Home', path: 'index.html', b, body, current: 'home', bodyClass: 'is-home',
    desc: `Veteran-owned excavation contractor serving ${C.region} since ${C.founded}. Site prep, grading, utilities, septic, demolition, drainage and driveways. Fixed-price bids within 48 hours.`,
    // Landscape/desktop only: a media-split preload for the portrait crop can fire on landscape phones too (double download);
    // portrait devices find the <picture> early in the document, and it carries fetchpriority="high".
    preload: `<link rel="preload" as="image" media="(orientation: landscape), (min-width: 1041px)" imagesrcset="${imgSrcset('hero')}" imagesizes="100vw" fetchpriority="high">`,
    schema: [faqSchema(homeFaqs)],
  });
}
