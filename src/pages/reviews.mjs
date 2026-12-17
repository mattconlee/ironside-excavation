import { company as C } from '../data/company.mjs';
import { services } from '../data/services.mjs';
import { reviews, reviewTags } from '../data/reviews.mjs';
import { icon } from '../lib/icons.mjs';
import { stars, btn } from '../lib/html.mjs';
import { layout, crumbsSchema } from '../templates/layout.mjs';
import { pageHero, reviewCard, ctaBand } from '../templates/components.mjs';

export default function reviewsPage() {
  const b = '';
  const { avg, count, dist } = C.rating;
  const tagCount = (id) => reviews.filter((r) => r.tags.includes(id)).length;
  const sorted = [...reviews].sort((a, b2) => b2.date.localeCompare(a.date));
  const body = `
${pageHero({
    b, image: 'driveway', crumbs: [['Home', 'index.html'], ['Reviews', 'reviews.html']],
    kicker: 'Customer reviews', title: `Rated ${avg} by the people we dig for.`,
    lead: 'Homeowners, builders, engineers and farmers — in their own words. We read every review and reply to the ones that teach us something.',
  })}
<section class="band" data-layer="Topsoil">
  <div class="wrap rev-summary">
    <div class="rs-score">
      <p class="score-n">${avg}</p>
      ${stars(5, 'lg')}
      <p>Based on <strong>${count}</strong> reviews</p>
    </div>
    <div class="rs-bars" role="group" aria-label="Filter by star rating">
      ${dist.map((n, i) => { const s = 5 - i; const pct = Math.round((n / count) * 100); return `<button type="button" class="bar-row" data-star="${s}" aria-pressed="false"><span>${s} ${icon('star')}</span><span class="bar-track"><i style="width:${Math.max(pct, 1)}%"></i></span><span class="bar-n">${n}</span></button>`; }).join('')}
    </div>
    <ul class="rs-facts">
      <li><strong>98%</strong><span>would hire us again</span></li>
      <li><strong>41%</strong><span>are repeat customers</span></li>
      <li><strong>Same day</strong><span>typical owner reply</span></li>
    </ul>
  </div>
</section>
<section class="band band-mist" data-layer="Clay">
  <div class="wrap">
    <div class="rev-tools">
      <div class="filters" role="toolbar" aria-label="What customers mention">
        <span class="filters-k">Customers mention</span>
        ${reviewTags.map((t) => `<button type="button" class="chip" data-tag="${t.id}" aria-pressed="false">${t.label}<em>${tagCount(t.id)}</em></button>`).join('')}
      </div>
      <div class="rev-controls">
        <label class="field search"><span class="sr">Search reviews</span>${icon('search')}<input type="search" placeholder="Search reviews (e.g. “rock”, “pond”)" data-rev-search></label>
        <label class="field"><span class="sr">Service</span><select data-rev-service><option value="">All services</option>${services.map((s) => `<option value="${s.slug}">${s.nav}</option>`).join('')}</select></label>
        <label class="field"><span class="sr">Sort</span><select data-rev-sort><option value="new">Newest first</option><option value="high">Highest rated</option><option value="low">Lowest rated</option></select></label>
      </div>
    </div>
    <p class="rev-count" aria-live="polite" data-rev-count></p>
    <h2 class="sr">All customer reviews</h2>
    <div class="rev-grid masonry-rev" data-rev-grid>${sorted.map((r) => reviewCard(r, { full: true })).join('')}</div>
    <div class="rev-empty" data-rev-empty hidden>${icon('search')}<p>No reviews match those filters.</p><button type="button" class="btn btn-navy btn-sm" data-rev-reset><span>Clear filters</span></button></div>
    <div class="center-row"><button type="button" class="btn btn-navy" data-rev-more><span>Show more reviews</span>${icon('chevron')}</button></div>
    <p class="sample-note center">Showing ${reviews.length} recent reviews. Reviews on this concept site are sample content.</p>
  </div>
</section>
<section class="band" data-layer="Gravel" id="write">
  <div class="wrap write-grid">
    <div><p class="kicker">Worked with us?</p><h2 class="h-xl">Tell your neighbors how it went.</h2>
      <p class="sec-lead">Good, bad or somewhere in between, every review is read by our owner. Honest feedback is how we got better at this.</p>
      <ul class="ticks"><li>${icon('check')}Takes about two minutes</li><li>${icon('check')}We reply to every review under four stars personally</li></ul></div>
    <form class="write-form" data-review-form novalidate>
      <fieldset class="star-input"><legend>Your rating</legend><div class="star-row">
        ${[5, 4, 3, 2, 1].map((n) => `<input type="radio" id="st${n}" name="rating" value="${n}"${n === 5 ? ' checked' : ''}><label for="st${n}" title="${n} stars">${icon('star')}<span class="sr">${n} stars</span></label>`).join('')}
      </div></fieldset>
      <div class="form-grid">
        <label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label>
        <label class="field"><span>Town</span><input name="town" autocomplete="address-level2"></label>
        <label class="field field-wide"><span>Service</span><select name="service">${services.map((s) => `<option value="${s.slug}">${s.nav}</option>`).join('')}</select></label>
        <label class="field field-wide"><span>Your review</span><textarea name="text" rows="4" required placeholder="What did we do, and how did it turn out?"></textarea></label>
      </div>
      <button class="btn btn-red" type="submit"><span>Submit review</span>${icon('arrow')}</button>
    </form>
  </div>
</section>
${ctaBand(b)}`;
  return layout({
    title: 'Customer Reviews', path: 'reviews.html', b, body, current: 'reviews',
    desc: `Read customer reviews of ${C.name}: excavation, grading, septic, drainage and driveway projects across ${C.region}.`,
    schema: [crumbsSchema([['Home', ''], ['Reviews', 'reviews.html']])],
  });
}
