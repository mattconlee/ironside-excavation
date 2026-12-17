import { company as C } from '../data/company.mjs';
import { services } from '../data/services.mjs';
import { icon } from '../lib/icons.mjs';
import { layout, crumbsSchema } from '../templates/layout.mjs';
import { pageHero } from '../templates/components.mjs';

const radio = (name, opts) => `<div class="chips">${opts.map((o, i) => `<label class="chip-in"><input type="radio" name="${name}" value="${o}"${i === 0 ? ' required' : ''}><span>${o}</span></label>`).join('')}</div>`;

export default function contactPage() {
  const b = '';
  const body = `
${pageHero({
    b, image: 'excavator-trench', cls: 'is-short end-mist', crumbs: [['Home', 'index.html'], ['Free estimate', 'contact.html']],
    kicker: 'Free estimate', title: 'Get your fixed-price estimate.',
    lead: 'Four quick steps. An estimator calls within one business day to schedule a free site visit — and you get a line-item bid within 48 hours of it.',
  })}
<section class="band band-mist est-band" data-layer="Topsoil">
  <div class="wrap est-grid">
    <form class="est" data-estimate novalidate>
      <ol class="est-steps" aria-label="Progress">
        <li class="is-on"><span>1</span>Project</li><li><span>2</span>Details</li><li><span>3</span>Contact</li><li><span>4</span>Review</li>
      </ol>
      <div class="est-bar"><i></i></div>

      <fieldset class="est-step is-on" data-step="1">
        <legend class="est-h">What do you need done?</legend>
        <p class="est-sub">Pick everything that applies — many projects need more than one.</p>
        <div class="svc-pick">${services.map((s) => `<label class="pick"><input type="checkbox" name="services" value="${s.slug}"><span>${icon(s.icon)}<strong>${s.nav}</strong><small>${s.short}</small></span></label>`).join('')}
          <label class="pick"><input type="checkbox" name="services" value="other"><span>${icon('plus')}<strong>Something else</strong><small>Hauling, rock breaking, emergency repair or not sure yet.</small></span></label></div>
        <p class="est-err" data-err="1" hidden>Choose at least one service to continue.</p>
      </fieldset>

      <fieldset class="est-step" data-step="2">
        <legend class="est-h">Tell us about the project</legend>
        <div class="form-grid">
          <div class="field field-wide"><span>Property type</span>${radio('property', ['Residential', 'Commercial', 'Farm / land', 'Municipal'])}</div>
          <label class="field"><span>Approximate size</span><select name="size"><option>Under ¼ acre</option><option>¼ – 1 acre</option><option>1 – 5 acres</option><option>5+ acres</option><option>Not sure</option></select></label>
          <label class="field"><span>Budget range <em>(optional)</em></span><select name="budget"><option value="">Prefer not to say</option><option>Under $5,000</option><option>$5,000 – $15,000</option><option>$15,000 – $50,000</option><option>$50,000 – $150,000</option><option>$150,000+</option></select></label>
          <div class="field field-wide"><span>When do you want to start?</span>${radio('timeline', ['Emergency', 'Within a month', '1–3 months', 'Just planning'])}</div>
          <label class="field field-wide"><span>Describe the work</span><textarea name="details" rows="4" placeholder="e.g. Clear about an acre, dig a full basement and run water and sewer to the street. Builder wants to start framing in April."></textarea></label>
          <div class="field field-wide"><span>Site photos or plans <em>(optional)</em></span>
            <label class="drop">${icon('upload')}<span><strong>Add photos or PDFs</strong> or drag them here</span><input type="file" name="files" accept="image/*,.pdf" multiple data-files></label>
            <ul class="thumbs" data-thumbs></ul></div>
        </div>
        <p class="est-err" data-err="2" hidden>Please choose a property type and a start time.</p>
      </fieldset>

      <fieldset class="est-step" data-step="3">
        <legend class="est-h">Where is it, and how do we reach you?</legend>
        <div class="form-grid">
          <label class="field field-wide"><span>Project address</span><input name="address" autocomplete="street-address" placeholder="Street address or nearest road"></label>
          <label class="field"><span>City</span><input name="city" autocomplete="address-level2"></label>
          <label class="field"><span>ZIP code</span><input name="zip" inputmode="numeric" maxlength="5" autocomplete="postal-code" required pattern="[0-9]{5}"></label>
          <label class="field"><span>Full name</span><input name="name" autocomplete="name" required></label>
          <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required></label>
          <label class="field field-wide"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
          <div class="field field-wide"><span>Best way to reach you</span>${radio('contact', ['Call', 'Text', 'Email'])}</div>
        </div>
        <p class="est-err" data-err="3" hidden>Please fill in your ZIP, name, phone and a valid email.</p>
      </fieldset>

      <fieldset class="est-step" data-step="4">
        <legend class="est-h">Look good?</legend>
        <p class="est-sub">Check the details below. You can jump back to any step to make changes.</p>
        <dl class="est-review" data-review></dl>
        <label class="check"><input type="checkbox" name="consent" required><span>It’s OK to contact me about this estimate by phone, text or email.</span></label>
        <p class="est-err" data-err="4" hidden>Please confirm we can contact you.</p>
      </fieldset>

      <div class="est-nav">
        <button type="button" class="btn btn-line" data-prev hidden>${icon('arrow-left')}<span>Back</span></button>
        <p class="est-save" data-saved>${icon('check')} Progress saved on this device</p>
        <button type="button" class="btn btn-red" data-next><span>Continue</span>${icon('arrow')}</button>
        <button type="submit" class="btn btn-red" data-submit hidden><span>Send my request</span>${icon('arrow')}</button>
      </div>

      <div class="est-done" data-done hidden tabindex="-1">
        <span class="done-ico">${icon('check')}</span>
        <h2 class="h-lg">Request received.</h2>
        <p>Your reference number is <strong data-ref></strong>. Here is what happens next:</p>
        <ol class="next"><li><strong>Today</strong> An estimator reviews your project and photos.</li><li><strong>Within 1 business day</strong> We call or text to schedule a free site visit.</li><li><strong>Within 48 hours of the visit</strong> You get a fixed-price, line-item bid.</li></ol>
        <p class="sample-note">This is a concept site: nothing was actually sent.</p>
        <button type="button" class="btn btn-navy" data-restart><span>Start another request</span></button>
      </div>
    </form>

    <aside class="est-side">
      <div class="side-box call">${icon('phone')}<div><p>Prefer to talk?</p><a href="${C.phoneHref}">${C.phone}</a><span>Mon–Fri 6:30a–6p · Sat 7a–12p</span></div></div>
      <div class="side-box emerg-box">${icon('alert')}<div><p>Emergency? Water main break, washout or sewer backup</p><a href="${C.emergencyHref}">${C.emergency}</a><span>A real person answers, 24/7</span></div></div>
      <div class="side-box">${icon('mail')}<div><p>Email plans or bid invitations</p><a href="mailto:${C.email}">${C.email}</a></div></div>
      <div class="side-box">${icon('pin')}<div><p>Shop &amp; yard</p><span>${C.address.street}<br>${C.address.city}, ${C.address.state} ${C.address.zip}</span></div></div>
      <div class="promise"><p class="kicker">Our promise</p><ul class="ticks"><li>${icon('check')}A real estimator — not a call center</li><li>${icon('check')}Free on-site visit &amp; advice</li><li>${icon('check')}Fixed-price bid with no hidden allowances</li><li>${icon('check')}Your details are never sold or shared</li></ul></div>
    </aside>
  </div>
</section>`;
  return layout({
    title: 'Free Estimate', path: 'contact.html', b, body, current: 'contact',
    desc: `Request a free, fixed-price excavation estimate from ${C.name}. Site visit within one business day; bid within 48 hours.`,
    schema: [crumbsSchema([['Home', ''], ['Free estimate', 'contact.html']])],
  });
}
