import { company as C } from '../data/company.mjs';
import { projects, projectCats } from '../data/projects.mjs';
import { icon } from '../lib/icons.mjs';
import { img, btn, json } from '../lib/html.mjs';
import { layout, crumbsSchema } from '../templates/layout.mjs';
import { pageHero, projectCard, ctaBand, svcBy } from '../templates/components.mjs';

export default function projectsPage() {
  const b = '';
  const cs = projects.find((p) => p.id === 'maple-ridge');
  const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.cat === id).length);
  const body = `
${pageHero({
    b, image: 'subdivision', crumbs: [['Home', 'index.html'], ['Projects', 'projects.html']],
    kicker: 'Completed projects', title: 'The proof is in the dirt.',
    lead: 'A sample of recent work across Middle Tennessee — from single basements to full subdivisions. Tap any project for the challenge, our approach and the numbers.',
    facts: [{ k: 'Projects completed', v: '2,400+' }, { k: 'Earth moved in 2025', v: '410,000 CY' }, { k: 'Pipe installed in 2025', v: '38,000 LF' }],
  })}
<section class="band" data-layer="Topsoil">
  <div class="wrap">
    <article class="case">
      <div class="case-media">${img(cs.img, { b, sizes: '(max-width: 1040px) 100vw, 55vw' })}<span class="case-tag">Case study</span></div>
      <div class="case-body">
        <p class="kicker">${icon('pin')} ${cs.town}, TN · ${cs.year}</p>
        <h2 class="h-xl">${cs.title}</h2>
        <p class="sec-lead">${cs.summary}</p>
        <dl class="case-stats">${cs.stats.map((s) => `<div><dt>${s.k}</dt><dd>${s.v}</dd></div>`).join('')}</dl>
        <div class="case-cols">
          <div><h3>The challenge</h3><p>${cs.challenge}</p></div>
          <div><h3>Our approach</h3><p>${cs.approach}</p></div>
          <div><h3>The result</h3><p>${cs.result}</p></div>
        </div>
        <p class="case-svcs">${cs.services.map((s) => `<a href="services/${s}.html">${icon(svcBy[s].icon)}${svcBy[s].nav}</a>`).join('')}</p>
      </div>
    </article>
  </div>
</section>
<section class="band band-mist" data-layer="Clay" id="all">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Portfolio</p><h2 class="h-xl">Browse by project type</h2></div>
      <p class="sec-lead" aria-live="polite" data-proj-count>Showing all ${projects.length} projects</p></div>
    <div class="filters" role="toolbar" aria-label="Filter projects">
      ${projectCats.map((c, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-filter="${c.id}" aria-pressed="${i === 0}">${c.label}<em>${count(c.id)}</em></button>`).join('')}
    </div>
    <div class="proj-grid masonry" data-proj-grid>${projects.map((p) => projectCard(p, b)).join('')}</div>
  </div>
</section>
${ctaBand(b, { title: 'Your project could be next.', text: 'Send us your plans or a few photos of the site. We will tell you how we would approach it — and what it will cost — before you commit to anything.' })}
<script type="application/json" id="projects-data">${json(projects)}</script>`;
  return layout({
    title: 'Projects', path: 'projects.html', b, body, current: 'projects',
    desc: `Completed excavation, grading, utility, drainage and demolition projects across ${C.region} by ${C.name}.`,
    schema: [crumbsSchema([['Home', ''], ['Projects', 'projects.html']])],
  });
}
