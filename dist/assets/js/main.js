/* Ironside Excavation — site interactions. No dependencies. */
{
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ls = (() => { try { return localStorage; } catch { return null; } })();
  const store = {
    get(k, s = ls) { try { return JSON.parse(s.getItem(k)); } catch { return null; } },
    set(k, v, s = ls) { try { s.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
    del(k, s = ls) { try { s.removeItem(k); } catch { /* noop */ } },
  };
  const ss = (() => { try { return sessionStorage; } catch { return null; } })();
  const fmt = (n, dp = 0) => n.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const icon = (n) => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.warn(`[${name}]`, e); } };
  const PREFILL = 'ix-prefill';
  const setPrefill = (o) => { if (ss) store.set(PREFILL, { ...(store.get(PREFILL, ss) || {}), ...o }, ss); };

  /* ---------- Header, menus, notice ---------- */
  safe('header', () => {
    const hdr = $('[data-hdr]');
    const onScroll = () => hdr.classList.toggle('is-solid', scrollY > 30);
    onScroll(); addEventListener('scroll', onScroll, { passive: true });

    const li = $('.has-mega'), tog = $('.mega-toggle');
    if (tog) {
      const set = (open) => { li.classList.toggle('is-open', open); tog.setAttribute('aria-expanded', open); };
      tog.addEventListener('click', (e) => { e.stopPropagation(); set(!li.classList.contains('is-open')); });
      d.addEventListener('click', (e) => { if (!li.contains(e.target)) set(false); });
      d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && li.classList.contains('is-open')) { set(false); tog.focus(); } });
    }

    const burger = $('.burger'), mnav = $('#mnav');
    const setNav = (open) => {
      burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mnav.hidden = !open; d.body.classList.toggle('is-locked', open); hdr.classList.toggle('is-solid', open || scrollY > 30);
    };
    burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
    mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.hidden) { setNav(false); burger.focus(); } });
    addEventListener('resize', () => { if (innerWidth > 1040 && !mnav.hidden) setNav(false); });

    // Concept-site notice: shown in full on arrival, then folds into a small chip (once per visit) so it
    // never sits on top of the content being presented. The chip re-opens it; the close button removes it for good.
    const demo = $('[data-demo]');
    if (demo) {
      if (store.get('ix-demo-dismissed')) demo.remove();
      else {
        const chip = $('[data-demo-open]', demo);
        let ss = null; try { ss = sessionStorage; } catch {}
        const mini = (on) => { demo.classList.toggle('is-mini', on); chip.setAttribute('aria-expanded', String(!on)); if (on) try { ss && ss.setItem('ix-demo-mini', '1'); } catch {} };
        let armed = true, t;
        const arm = () => { armed = true; const y0 = scrollY; const onScroll = () => { if (armed && Math.abs(scrollY - y0) > 420) { armed = false; mini(true); removeEventListener('scroll', onScroll); } }; addEventListener('scroll', onScroll, { passive: true }); clearTimeout(t); t = setTimeout(() => { if (armed) { armed = false; mini(true); } }, 9000); };
        if (ss && ss.getItem('ix-demo-mini')) mini(true); else arm();
        chip.addEventListener('click', () => { mini(false); arm(); });
        $('[data-demo-close]', demo).addEventListener('click', () => { demo.remove(); store.set('ix-demo-dismissed', true); });
      }
    }
  });

  /* ---------- Depth gauge ---------- */
  safe('depth', () => {
    const g = $('[data-depth]'); if (!g) return;
    const track = $('.depth-track', g), val = $('.depth-v strong', g), lay = $('.depth-layer', g);
    const layers = $$('[data-layer]');
    let tick = false;
    const update = () => {
      tick = false;
      const max = d.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      track.style.setProperty('--p', p.toFixed(4));
      val.textContent = (p * 42).toFixed(1);
      const mid = innerHeight * 0.45;
      const cur = layers.find((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
      if (cur) lay.textContent = cur.dataset.layer;
      g.classList.toggle('is-on', scrollY > 160);
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  });

  /* ---------- Count-up stats ---------- */
  safe('counters', () => {
    const els = $$('[data-count]'); if (!els.length) return;
    const run = (el) => {
      const n = +el.dataset.count; if (reduced) { el.textContent = fmt(n); return; }
      const t0 = performance.now(), dur = 1700;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; el.textContent = fmt(Math.round(n * e)); if (k < 1) requestAnimationFrame(step); };
      el.textContent = '0'; requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
  });

  /* ---------- Reveal on scroll ---------- */
  safe('reveal', () => {
    if (reduced || !('IntersectionObserver' in window)) return;
    const sel = '.svc-card, .proj-grid .proj-card, .rev-grid:not(.masonry-rev) .rev-card, .stakes li, .why-list li, .values article, .person, .aud-tile, .svc-row, .timeline li, .swatch, .logo-tile, .case, .creds-list li, .spec-list li, .jobs li, .other-svcs a, .counties li, .sec-head';
    const els = $$(sel);
    els.forEach((el) => { el.setAttribute('data-reveal', ''); el.style.setProperty('--i', Math.min([...el.parentElement.children].indexOf(el), 8)); });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  });

  /* ---------- Hero parallax ---------- */
  safe('parallax', () => {
    const img = $('[data-parallax]'); if (!img || reduced) return;
    let tick = false;
    addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { tick = false; if (scrollY < innerHeight * 1.2) img.style.transform = `translate3d(0, ${scrollY * 0.22}px, 0)`; });
    }, { passive: true });
  });

  /* ---------- Audience switch (home) ---------- */
  safe('audience', () => {
    const btns = $$('.aud-btn'); if (!btns.length) return;
    const cards = $$('[data-svc-grid] .svc-card');
    const pick = (b, focus) => {
      btns.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
      const a = b.dataset.aud;
      cards.forEach((c) => c.classList.toggle('is-dim', a !== 'all' && !c.dataset.aud.split(' ').includes(a)));
      if (focus) b.focus();
    };
    btns.forEach((b, i) => {
      b.tabIndex = i ? -1 : 0;
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', (e) => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); pick(btns[(i + k + btns.length) % btns.length], true); }
      });
    });
  });

  /* ---------- Horizontal scrollers ---------- */
  safe('scrollers', () => {
    $$('[data-scroll-prev], [data-scroll-next]').forEach((b) => {
      const el = d.getElementById(b.dataset.scrollPrev || b.dataset.scrollNext);
      const dir = b.dataset.scrollPrev ? -1 : 1;
      b.addEventListener('click', () => { const c = el.firstElementChild; el.scrollBy({ left: dir * (c.offsetWidth + 24), behavior: reduced ? 'auto' : 'smooth' }); });
    });
  });

  /* ---------- Hero quick quote ---------- */
  safe('quickquote', () => {
    const f = $('[data-qq]'); if (!f) return;
    $$('.qq-opt', f).forEach((o) => o.addEventListener('click', () => o.setAttribute('aria-pressed', o.getAttribute('aria-pressed') !== 'true')));
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const services = $$('.qq-opt[aria-pressed="true"]', f).map((o) => o.dataset.svc);
      const zip = f.zip.value.trim();
      if (!services.length) { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); $('.qq-opt', f).focus(); return; }
      if (zip && !/^\d{5}$/.test(zip)) { f.zip.classList.add('is-invalid'); f.zip.focus(); return; }
      setPrefill({ services, zip });
      location.href = f.getAttribute('action');
    });
    f.zip.addEventListener('input', () => f.zip.classList.remove('is-invalid'));
  });
  safe('prefill-links', () => {
    $$('[data-svc-pre]').forEach((a) => a.addEventListener('click', () => setPrefill({ services: [a.dataset.svcPre] })));
  });

  /* ---------- Material calculator ---------- */
  safe('calculator', () => {
    $$('[data-calc]').forEach((c) => {
      const f = $('form', c), out = (k) => $(`[data-out="${k}"]`, c);
      const saved = store.get('ix-calc');
      // Light up the preset that matches the current values (if any), e.g. after restoring a saved calculation.
      const syncPresets = () => $$('[data-preset]', c).forEach((p) => { const v = JSON.parse(p.dataset.preset); const on = +f.l.value === v.l && +f.w.value === v.w && +f.d.value === v.d && f.m.value === v.m; p.classList.toggle('is-on', on); p.setAttribute('aria-pressed', String(on)); });
      if (saved) ['l', 'w', 'd', 'm'].forEach((k) => { if (saved[k] != null) f[k].value = saved[k]; });
      syncPresets();
      let last = {};
      const calc = () => {
        const l = Math.max(0, +f.l.value || 0), w = Math.max(0, +f.w.value || 0), dp = Math.max(0, +f.d.value || 0);
        const opt = f.m.selectedOptions[0], t = +opt.dataset.t, comp = +opt.dataset.c;
        const area = l * w, cy = (area * (dp / 12)) / 27 * comp, tons = cy * t, loads = Math.ceil(tons / 15 - 1e-9);
        out('tons').textContent = tons >= 100 ? fmt(Math.round(tons)) : fmt(tons, 1);
        out('cy').textContent = fmt(cy, 1);
        out('area').innerHTML = `${fmt(Math.round(area))} <small>sq ft</small>`;
        out('loads').textContent = fmt(loads);
        const shown = Math.min(loads, 12);
        out('trucks').innerHTML = Array.from({ length: shown }, () => icon('truck')).join('') + (loads > shown ? `<em>+${loads - shown}</em>` : '');
        last = { l, w, d: dp, m: opt.textContent, mid: opt.value, tons, cy };
        store.set('ix-calc', { l: f.l.value, w: f.w.value, d: f.d.value, m: f.m.value });
      };
      f.addEventListener('input', () => { syncPresets(); calc(); });
      f.addEventListener('submit', (e) => e.preventDefault());
      $$('[data-preset]', c).forEach((p) => p.addEventListener('click', () => {
        const v = JSON.parse(p.dataset.preset);
        f.l.value = v.l; f.w.value = v.w; f.d.value = v.d; f.m.value = v.m;
        $$('[data-preset]', c).forEach((x) => { x.classList.toggle('is-on', x === p); x.setAttribute('aria-pressed', x === p); });
        calc();
      }));
      // Pre-select the service that matches the material on the estimate form.
      const svcFor = { crusher: 'driveways', g57: 'drainage', fill: 'excavation-grading', topsoil: 'excavation-grading', sand: 'site-preparation', riprap: 'drainage' };
      $('[data-calc-cta]', c).addEventListener('click', () => setPrefill({ services: [svcFor[last.mid] || 'driveways'], details: `Material delivery: about ${fmt(last.tons, 1)} tons of ${last.m} (${last.l} × ${last.w} ft at ${last.d} in deep).` }));
      calc();
    });
  });

  /* ---------- Project modal + filters ---------- */
  safe('projects', () => {
    const data = $('#projects-data'); if (!data) return;
    const projects = JSON.parse(data.textContent);
    const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
    const svcNames = Object.fromEntries($$('.mega-item').map((a) => [a.getAttribute('href').split('/').pop().replace('.html', ''), a.querySelector('strong').textContent]));
    const base = location.pathname.includes('/services/') ? '../' : '';
    const imgMap = new Map($$('.proj-card').map((c) => [c.dataset.id, $('img', c)]));
    let modal, lastFocus, list = [];

    const render = (p) => {
      const im = imgMap.get(p.id);
      const i = list.indexOf(p.id);
      modal.innerHTML = `<div class="pm-box" role="document">
        <button class="pm-close" type="button" aria-label="Close">${icon('close')}</button>
        <div class="pm-media">${im ? `<img src="${im.currentSrc || im.src}" alt="${esc(im.alt)}">` : ''}</div>
        <div class="pm-body">
          <p class="proj-meta"><span>${esc(p.year)}</span>${icon('pin')}${esc(p.town)}, TN</p>
          <h2 class="h-lg" id="pm-title">${esc(p.title)}</h2>
          <p class="pm-sum">${esc(p.summary)}</p>
          <dl class="pm-stats">${p.stats.map((s) => `<div><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`).join('')}</dl>
          <div class="pm-sec"><h3>The challenge</h3><p>${esc(p.challenge)}</p></div>
          <div class="pm-sec"><h3>Our approach</h3><p>${esc(p.approach)}</p></div>
          <div class="pm-sec"><h3>The result</h3><p>${esc(p.result)}</p></div>
          <p class="pm-svcs">${p.services.map((s) => `<a href="${base}services/${s}.html">${esc(svcNames[s] || s)}</a>`).join('')}</p>
          ${list.length > 1 ? `<div class="pm-nav"><button class="round-btn" type="button" data-pm="-1" aria-label="Previous project">${icon('arrow-left')}</button><button class="round-btn" type="button" data-pm="1" aria-label="Next project">${icon('arrow')}</button><span class="fine">${i + 1} of ${list.length}</span></div>` : ''}
        </div></div>`;
      $('.pm-close', modal).focus();
      try { history.replaceState(null, '', '#' + p.id); } catch (e) {}
    };
    const close = () => { if (!modal) return; modal.remove(); modal = null; d.body.classList.remove('is-locked'); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} lastFocus && lastFocus.focus(); };
    const open = (id) => {
      const p = byId[id]; if (!p) return;
      list = $$('.proj-card').filter((c) => !c.classList.contains('is-hidden') && c.offsetParent !== null).map((c) => c.dataset.id).filter((v, i, a) => a.indexOf(v) === i);
      if (!list.includes(id)) list.unshift(id);
      lastFocus = d.activeElement;
      if (!modal) {
        modal = d.createElement('div'); modal.className = 'pm'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'pm-title');
        modal.addEventListener('click', (e) => {
          if (e.target === modal || e.target.closest('.pm-close')) close();
          const nav = e.target.closest('[data-pm]');
          if (nav) { const i = list.indexOf(modal.dataset.id); const n = list[(i + +nav.dataset.pm + list.length) % list.length]; modal.dataset.id = n; render(byId[n]); }
        });
        modal.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') close();
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const b = $(`[data-pm="${e.key === 'ArrowRight' ? 1 : -1}"]`, modal); b && b.click(); }
          if (e.key === 'Tab') { const f = $$('button, a', modal); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); } }
        });
        d.body.append(modal); d.body.classList.add('is-locked');
      }
      modal.dataset.id = id; render(p);
    };
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-project]'); if (b) open(b.dataset.project); });

    const grid = $('[data-proj-grid]');
    if (grid) {
      const count = $('[data-proj-count]');
      $$('[data-filter]').forEach((ch) => ch.addEventListener('click', () => {
        const f = ch.dataset.filter;
        $$('[data-filter]').forEach((x) => { x.classList.toggle('is-on', x === ch); x.setAttribute('aria-pressed', x === ch); });
        let n = 0;
        $$('.proj-card', grid).forEach((c) => {
          const show = f === 'all' || c.dataset.cat === f;
          c.classList.toggle('is-hidden', !show); c.classList.remove('pop');
          if (show) { n++; void c.offsetWidth; c.classList.add('pop'); c.classList.add('is-in'); }
        });
        count.textContent = f === 'all' ? `Showing all ${n} projects` : `Showing ${n} ${ch.firstChild.textContent.trim().toLowerCase()} project${n === 1 ? '' : 's'}`;
      }));
      const h = location.hash.slice(1); if (byId[h]) open(h);
    }
  });

  /* ---------- Reviews: filter, search, sort, paginate ---------- */
  safe('reviews', () => {
    const grid = $('[data-rev-grid]'); if (!grid) return;
    const cards = $$('.rev-card', grid);
    cards.forEach((c) => { const t = $('.rev-text', c); t.dataset.raw = t.textContent; });
    const st = { tags: new Set(), star: null, svc: '', sort: 'new', q: '', limit: 9 };
    const search = $('[data-rev-search]'), svc = $('[data-rev-service]'), sort = $('[data-rev-sort]'), more = $('[data-rev-more]');
    const countEl = $('[data-rev-count]'), empty = $('[data-rev-empty]');
    const apply = () => {
      const q = st.q.toLowerCase();
      let list = cards.filter((c) => {
        if (st.star && +c.dataset.rating !== st.star) return false;
        if (st.svc && c.dataset.service !== st.svc) return false;
        if (st.tags.size && ![...st.tags].every((t) => c.dataset.tags.split(' ').includes(t))) return false;
        if (q && !c.textContent.toLowerCase().includes(q)) return false;
        return true;
      });
      const cmp = { new: (a, b) => b.dataset.date.localeCompare(a.dataset.date), high: (a, b) => b.dataset.rating - a.dataset.rating || b.dataset.date.localeCompare(a.dataset.date), low: (a, b) => a.dataset.rating - b.dataset.rating || b.dataset.date.localeCompare(a.dataset.date) }[st.sort];
      list.sort(cmp);
      cards.forEach((c) => { c.hidden = true; });
      list.forEach((c, i) => { grid.append(c); c.hidden = i >= st.limit; });
      cards.forEach((c) => {
        const t = $('.rev-text', c), raw = t.dataset.raw;
        if (!q) { t.textContent = raw; return; }
        const i = raw.toLowerCase().indexOf(q);
        t.innerHTML = i < 0 ? esc(raw) : `${esc(raw.slice(0, i))}<mark>${esc(raw.slice(i, i + q.length))}</mark>${esc(raw.slice(i + q.length))}`;
      });
      const shown = Math.min(list.length, st.limit);
      countEl.textContent = list.length ? `Showing ${shown} of ${list.length} matching review${list.length === 1 ? '' : 's'}` : '';
      empty.hidden = list.length > 0;
      more.hidden = list.length <= st.limit;
    };
    const reset = () => { st.limit = 9; apply(); };
    $$('[data-tag]').forEach((b) => b.addEventListener('click', () => { const t = b.dataset.tag; st.tags.has(t) ? st.tags.delete(t) : st.tags.add(t); b.setAttribute('aria-pressed', st.tags.has(t)); reset(); }));
    $$('[data-star]').forEach((b) => b.addEventListener('click', () => { const s = +b.dataset.star; st.star = st.star === s ? null : s; $$('[data-star]').forEach((x) => x.setAttribute('aria-pressed', +x.dataset.star === st.star)); reset(); }));
    let tm; search.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { st.q = search.value.trim(); reset(); }, 180); });
    svc.addEventListener('change', () => { st.svc = svc.value; reset(); });
    sort.addEventListener('change', () => { st.sort = sort.value; reset(); });
    more.addEventListener('click', () => { st.limit += 9; apply(); });
    $('[data-rev-reset]').addEventListener('click', () => {
      st.tags.clear(); st.star = null; st.svc = ''; st.q = ''; search.value = ''; svc.value = '';
      $$('[data-tag], [data-star]').forEach((x) => x.setAttribute('aria-pressed', 'false')); reset();
    });
    apply();
  });

  /* ---------- Simple forms (review, service sidebar) ---------- */
  const validate = (form) => {
    let ok = true;
    $$('[required]', form).forEach((el) => {
      const bad = el.type === 'checkbox' ? !el.checked : el.type === 'email' ? !/^\S+@\S+\.\S+$/.test(el.value) : !el.value.trim();
      el.classList.toggle('is-invalid', bad); if (bad && ok) { el.focus(); ok = false; }
    });
    return ok;
  };
  safe('forms', () => {
    $$('[data-review-form]').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault(); if (!validate(f)) return;
      f.innerHTML = `<div class="form-ok" tabindex="-1">${icon('check')}<div><strong>Thank you, ${esc(f.name.value.split(' ')[0])}!</strong><p>Your review has been received and will appear after a quick check. (Concept site — nothing was actually sent.)</p></div></div>`;
      $('.form-ok', f).focus();
    }));
    $$('[data-mini-form]').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault(); if (!validate(f)) return;
      const name = esc(f.name.value.split(' ')[0]);
      f.innerHTML = `<div class="side-done" tabindex="-1"><span class="done-ico">${icon('check')}</span><h3>Got it, ${name}.</h3><p>An estimator will call you within one business day to set up a free site visit.</p><p class="side-note">Concept site — nothing was actually sent.</p></div>`;
      $('.side-done', f).focus();
    }));
    d.addEventListener('input', (e) => { if (e.target.classList.contains('is-invalid')) e.target.classList.remove('is-invalid'); });
  });

  /* ---------- Multi-step estimate ---------- */
  safe('estimate', () => {
    const f = $('[data-estimate]'); if (!f) return;
    const steps = $$('.est-step', f), marks = $$('.est-steps li', f), bar = $('.est-bar i', f);
    const prev = $('[data-prev]', f), next = $('[data-next]', f), submit = $('[data-submit]', f), saved = $('[data-saved]', f);
    const DRAFT = 'ix-estimate-draft';
    let cur = 1, files = [];

    const values = () => {
      const o = {};
      for (const el of f.elements) {
        if (!el.name || el.type === 'file') continue;
        if (el.type === 'checkbox') { if (el.name === 'services') { (o.services ||= []); if (el.checked) o.services.push(el.value); } else o[el.name] = el.checked; }
        else if (el.type === 'radio') { if (el.checked) o[el.name] = el.value; }
        else o[el.name] = el.value;
      }
      return o;
    };
    const fill = (o) => {
      for (const el of f.elements) {
        if (!el.name || el.type === 'file' || !(el.name in o)) continue;
        if (el.type === 'checkbox') el.checked = el.name === 'services' ? (o.services || []).includes(el.value) : !!o[el.name];
        else if (el.type === 'radio') el.checked = o[el.name] === el.value;
        else el.value = o[el.name] ?? '';
      }
    };
    const draft = store.get(DRAFT); if (draft) fill(draft);
    const pre = ss && store.get(PREFILL, ss);
    if (pre) {
      const o = values();
      o.services = [...new Set([...(o.services || []), ...(pre.services || [])])];
      if (pre.zip) o.zip = pre.zip;
      if (pre.details && !o.details) o.details = pre.details;
      fill(o); store.del(PREFILL, ss);
    }
    let st; f.addEventListener('input', () => { store.set(DRAFT, values()); saved.classList.add('is-on'); clearTimeout(st); st = setTimeout(() => saved.classList.remove('is-on'), 1800); });

    const checkStep = (n) => {
      const o = values(); let ok = true;
      if (n === 1) ok = (o.services || []).length > 0;
      if (n === 2) ok = !!o.property && !!o.timeline;
      if (n === 3) {
        const req = [['zip', /^\d{5}$/], ['name', /\S/], ['phone', /\d{7,}/], ['email', /^\S+@\S+\.\S+$/]];
        ok = true;
        req.forEach(([k, re]) => { const el = f.elements[k]; const bad = !re.test(k === 'phone' ? el.value.replace(/\D/g, '') : el.value.trim()); el.classList.toggle('is-invalid', bad); if (bad && ok) { el.focus(); ok = false; } });
      }
      if (n === 4) ok = f.consent.checked;
      $(`[data-err="${n}"]`, f).hidden = ok;
      return ok;
    };
    const labels = { services: 'Services', property: 'Property type', size: 'Size', budget: 'Budget', timeline: 'Start', details: 'Description', address: 'Address', city: 'City', zip: 'ZIP', name: 'Name', phone: 'Phone', email: 'Email', contact: 'Contact by' };
    const stepOf = { services: 1, property: 2, size: 2, budget: 2, timeline: 2, details: 2, address: 3, city: 3, zip: 3, name: 3, phone: 3, email: 3, contact: 3 };
    const review = () => {
      const o = values();
      const svcName = (v) => { const el = $(`input[name="services"][value="${v}"]`, f); return el ? $('strong', el.parentElement).textContent : v; };
      const rows = Object.keys(labels).map((k) => {
        let v = k === 'services' ? (o.services || []).map(svcName).join(', ') : o[k];
        if (k === 'details' && files.length) v = `${v || ''}${v ? '\n' : ''}${files.length} file${files.length > 1 ? 's' : ''} attached`;
        if (!v) return '';
        return `<div><dt>${labels[k]}</dt><dd>${esc(v)}</dd><button type="button" data-goto="${stepOf[k]}">Edit</button></div>`;
      });
      $('[data-review]', f).innerHTML = rows.join('');
    };
    const go = (n, focus = true) => {
      cur = n;
      steps.forEach((s) => s.classList.toggle('is-on', +s.dataset.step === n));
      marks.forEach((m, i) => { m.classList.toggle('is-on', i + 1 === n); m.classList.toggle('is-done', i + 1 < n); });
      bar.style.width = `${n * 25}%`;
      prev.hidden = n === 1; next.hidden = n === 4; submit.hidden = n !== 4;
      if (n === 4) review();
      if (focus) { const lg = $('.est-step.is-on .est-h', f); lg.setAttribute('tabindex', '-1'); lg.focus({ preventScroll: true }); f.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
    };
    next.addEventListener('click', () => { if (checkStep(cur)) go(cur + 1); });
    prev.addEventListener('click', () => go(cur - 1));
    f.addEventListener('click', (e) => { const g = e.target.closest('[data-goto]'); if (g) go(+g.dataset.goto); });
    f.addEventListener('change', (e) => { if (e.target.name === 'services' || e.target.type === 'radio') $(`[data-err="${cur}"]`, f).hidden = true; });
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < 4) { e.preventDefault(); next.click(); } });

    const input = $('[data-files]', f), thumbs = $('[data-thumbs]', f), drop = input.closest('.drop');
    const draw = () => {
      thumbs.innerHTML = '';
      files.forEach((file, i) => {
        const li = d.createElement('li');
        if (file.type.startsWith('image/')) { li.style.backgroundImage = `url(${file.url})`; li.setAttribute('aria-label', file.name); }
        else li.textContent = file.name.length > 22 ? `${file.name.slice(0, 19)}…` : file.name;
        const rm = d.createElement('button'); rm.type = 'button'; rm.innerHTML = icon('close'); rm.setAttribute('aria-label', `Remove ${file.name}`);
        rm.addEventListener('click', () => { URL.revokeObjectURL(file.url); files.splice(i, 1); draw(); });
        li.append(rm); thumbs.append(li);
      });
    };
    const add = (list) => { [...list].slice(0, 12 - files.length).forEach((file) => files.push({ name: file.name, type: file.type, url: URL.createObjectURL(file) })); draw(); };
    input.addEventListener('change', () => { add(input.files); input.value = ''; });
    ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
    drop.addEventListener('drop', (e) => add(e.dataTransfer.files));

    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (!checkStep(4)) return;
      const now = new Date(), p = (n) => String(n).padStart(2, '0');
      $('[data-ref]', f).textContent = `IRX-${String(now.getFullYear()).slice(2)}${p(now.getMonth() + 1)}${p(now.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
      [...f.children].forEach((ch) => { if (!ch.matches('[data-done]')) ch.hidden = true; });
      const done = $('[data-done]', f); done.hidden = false; done.focus();
      marks.forEach((m) => { m.classList.remove('is-on'); m.classList.add('is-done'); });
      store.del(DRAFT);
      f.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
    $('[data-restart]', f).addEventListener('click', () => {
      f.reset(); files = []; draw();
      [...f.children].forEach((ch) => { ch.hidden = ch.matches('[data-done], [data-err]'); });
      $$('.est-err', f).forEach((x) => { x.hidden = true; });
      go(1);
    });
    go(1, false);
  });

  /* ---------- Copy buttons (brand kit) ---------- */
  safe('copy', () => {
    $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
      const label = b.firstChild.textContent;
      try { await navigator.clipboard.writeText(b.dataset.copy); b.firstChild.textContent = 'Copied'; }
      catch { b.firstChild.textContent = b.dataset.copy; }
      b.classList.add('is-copied');
      setTimeout(() => { b.firstChild.textContent = label; b.classList.remove('is-copied'); }, 1400);
    }));
  });
}
