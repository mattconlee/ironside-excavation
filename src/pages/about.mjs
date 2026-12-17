import { company as C } from '../data/company.mjs';
import { icon } from '../lib/icons.mjs';
import { img, btn, initials } from '../lib/html.mjs';
import { layout, crumbsSchema } from '../templates/layout.mjs';
import { pageHero, ctaBand } from '../templates/components.mjs';

const timeline = [
  { y: '2006', t: 'One backhoe, one truck', d: 'Dale Harmon leaves the Navy and starts digging basements around Mt. Juliet with a used backhoe and a borrowed trailer.' },
  { y: '2009', t: 'First subdivision', d: 'A local builder hands us the grading and utilities for 22 lots. We finish early and keep the relationship to this day.' },
  { y: '2013', t: 'A real yard', d: 'We move into our Cedar Ridge yard and shop, where every machine is now serviced in-house.' },
  { y: '2016', t: 'GPS machine control', d: 'First dozer with 3D grade control. Today every grading machine in the fleet runs it.' },
  { y: '2019', t: 'Utilities division', d: 'Dedicated pipe crews with trench boxes, lasers and a vacuum excavator for water, sewer and storm work.' },
  { y: '2023', t: 'Veterans Hire program', d: 'A paid operator apprenticeship for transitioning service members — 14 graduates and counting.' },
  { y: '2026', t: '20 years in the dirt', d: '38 people, 42 machines and more than 2,400 completed projects across Middle Tennessee.' },
];
const team = [
  { n: 'Dale Harmon', r: 'Founder & President', d: 'Former Navy Seabee equipment operator. Still walks most job sites before they are bid.' },
  { n: 'Maria Castillo', r: 'Operations Manager', d: 'Runs scheduling for 9 crews and keeps every builder’s dig date honest.' },
  { n: 'Tyler Brooks', r: 'Chief Estimator', d: '15 years estimating site work. Built our line-item, fixed-price bid format.' },
  { n: 'Andre Wallace', r: 'Safety Director', d: 'OSHA 500 authorized trainer. Leads every crew’s trench and equipment safety program.' },
];
const fleet = [
  { k: 'Excavators', n: 14, d: '1.7 to 36 ton, hammers & thumbs' },
  { k: 'Dozers', n: 6, d: 'D5 & D6 with 3D GPS' },
  { k: 'Track loaders', n: 8, d: 'Mulching, grading & loading' },
  { k: 'Dump trucks', n: 6, d: 'Tandem & tri-axle' },
  { k: 'Rollers', n: 4, d: 'Smooth drum & padfoot' },
  { k: 'Motor graders', n: 2, d: 'Roads, pads & finish grade' },
  { k: 'Forestry mulcher', n: 1, d: 'Clearing without burn piles' },
  { k: 'Water truck', n: 1, d: 'Dust control & compaction' },
];
const jobs = [
  { t: 'Equipment Operator', p: '$26–$36 / hr', d: 'Excavator or dozer experience. GPS training provided.' },
  { t: 'CDL Dump Truck Driver', p: '$24–$30 / hr', d: 'Class A or B, clean MVR, home every night.' },
  { t: 'Pipe Layer', p: '$22–$30 / hr', d: 'Water, sewer and storm. Trench-safety certified or willing to learn.' },
  { t: 'Laborer — Veterans Hire track', p: '$19–$23 / hr', d: 'No experience needed. Paid path to operator in 18 months.' },
];

export default function aboutPage() {
  const b = '';
  const body = `
${pageHero({
    b, image: 'supervision', crumbs: [['Home', 'index.html'], ['About', 'about.html']],
    kicker: 'About Ironside', title: 'Built by a Seabee. Run like one.',
    lead: 'Twenty years ago it was one man and a used backhoe. Today it is 38 people and 42 machines — and the same promise: show up, dig it right, leave it better.',
  })}
<section class="band" data-layer="Topsoil">
  <div class="wrap story">
    <div class="story-copy">
      <p class="kicker">Our story</p>
      <h2 class="h-xl">Every mission starts with the ground under it.</h2>
      <p class="prose">Dale Harmon spent eight years as a Navy Seabee equipment operator, building airstrips, roads and base camps where the ground was never easy and the deadline never moved. When he came home to Middle Tennessee in 2006, he bought a used backhoe and started digging basements for local builders.</p>
      <p class="prose">The work was simple: show up when you say, dig exactly what is on the plan, and do not leave a mess for the next trade. Builders noticed. One basement became a subdivision, one backhoe became a fleet, and the crew grew with people who held the same standard.</p>
      <p class="prose">Today Ironside handles every phase of site work for homeowners, builders, businesses and municipalities across the region — still family-run, still veteran-owned, and still answering the phone ourselves.</p>
      <p class="sig">Dale Harmon<span>Founder &amp; President</span></p>
    </div>
    <div class="story-media">${img('excavator-sky', { b, sizes: '(max-width: 560px) 100vw, (max-width: 1040px) 520px, 40vw' })}<div class="story-badge">${icon('flag')}<strong>Veteran-owned</strong><span>since ${C.founded}</span></div></div>
  </div>
</section>
<section class="band band-navy" data-layer="Subsoil">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">What we stand on</p><h2 class="h-xl">Four rules every crew lives by.</h2></div></div>
    <div class="values">
      <article>${icon('calendar')}<h3>Do what you said</h3><p>If we commit to a date, we plan the whole week around keeping it. If weather moves it, you hear from us first.</p></article>
      <article>${icon('ruler')}<h3>Measure twice, dig once</h3><p>Locates, potholes and grade checks before every cut. Rework is expensive for everyone.</p></article>
      <article>${icon('leaf')}<h3>Leave it better</h3><p>Clean roads, protected trees and topsoil saved for reuse. The site is our business card.</p></article>
      <article>${icon('hardhat')}<h3>Safety is the schedule</h3><p>No job is ever so urgent that it cannot be done safely. Every trench, every lift, every time.</p></article>
    </div>
  </div>
</section>
<section class="band" data-layer="Clay">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Milestones</p><h2 class="h-xl">Twenty years, one layer at a time.</h2></div></div>
    <div class="tl-wrap">
      <ol class="timeline">${timeline.map((t) => `<li><p class="tl-y">${t.y}</p><div><h3>${t.t}</h3><p>${t.d}</p></div></li>`).join('')}</ol>
      <figure class="tl-fig">${img('backhoe', { b, sizes: '(max-width: 680px) 160vw, (max-width: 1040px) 980px, 720px' })}<figcaption><strong>Where it started</strong>One used backhoe, one borrowed trailer and a lot of basements.</figcaption></figure>
    </div>
  </div>
</section>
<section class="band band-mist" data-layer="Gravel">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Leadership</p><h2 class="h-xl">The people who answer your call.</h2></div></div>
    <div class="team">${team.map((t) => `<article class="person"><span class="person-av" aria-hidden="true">${initials(t.n)}</span><h3>${t.n}</h3><p class="person-r">${t.r}</p><p>${t.d}</p></article>`).join('')}</div>
  </div>
</section>
<section class="band" data-layer="Shale">
  <div class="wrap fleet-grid">
    <div><p class="kicker">Our fleet</p><h2 class="h-xl">42 machines. All ours.</h2>
      <p class="sec-lead">Owning our equipment means no waiting on rentals and no surprises. Every machine is serviced in our own shop on a 250-hour schedule.</p>
      <div class="safety">
        <div><strong>0.71</strong><span>Experience modification rate — well below the 1.0 industry baseline</span></div>
        <div><strong>${C.stats[3].n.toLocaleString('en-US')}</strong><span>Days without a lost-time injury</span></div>
        <div><strong>100%</strong><span>Of field staff OSHA 10 trained; every foreman OSHA 30</span></div>
      </div>
    </div>
    <table class="fleet"><caption class="sr">Equipment fleet</caption><thead><tr><th scope="col">Equipment</th><th scope="col">Details</th><th scope="col">Qty</th></tr></thead>
      <tbody>${fleet.map((f) => `<tr><th scope="row">${f.k}</th><td>${f.d}</td><td>${f.n}</td></tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row">Total</th><td></td><td>${fleet.reduce((a, f) => a + f.n, 0)}</td></tr></tfoot></table>
  </div>
</section>
<section class="band band-deep careers" id="careers" data-layer="Limestone">
  <div class="topo-bg" aria-hidden="true"></div>
  <div class="wrap careers-grid">
    <div><p class="kicker">Careers</p><h2 class="h-xl">Run good iron with good people.</h2>
      <p class="sec-lead">Year-round work, home every night, and a crew that has your back. Veterans and new operators welcome.</p>
      <ul class="ticks light"><li>${icon('check')}Health, dental &amp; vision — 80% company paid</li><li>${icon('check')}401(k) with 4% match</li><li>${icon('check')}Paid holidays, PTO &amp; boot allowance</li><li>${icon('check')}Paid GPS &amp; equipment training</li></ul>
      <p class="apply">Apply in two minutes: call <a href="${C.phoneHref}">${C.phone}</a> or email <a href="mailto:${C.email}">${C.email}</a></p></div>
    <ul class="jobs">${jobs.map((j) => `<li><div><h3>${j.t}</h3><p>${j.d}</p></div><p class="pay">${j.p}</p></li>`).join('')}</ul>
  </div>
</section>
${ctaBand(b)}`;
  return layout({
    title: 'About Us', path: 'about.html', b, body, current: 'about',
    desc: `Veteran-owned since ${C.founded}. Meet the people, fleet and values behind ${C.name}.`,
    schema: [crumbsSchema([['Home', ''], ['About', 'about.html']])],
  });
}
