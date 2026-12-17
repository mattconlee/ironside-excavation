// Static site builder — no dependencies. Usage: node build.mjs
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company as C } from './src/data/company.mjs';
import { services } from './src/data/services.mjs';
import home from './src/pages/home.mjs';
import { servicesIndex, servicePage } from './src/pages/services.mjs';
import projectsPage from './src/pages/projects.mjs';
import reviewsPage from './src/pages/reviews.mjs';
import aboutPage from './src/pages/about.mjs';
import contactPage from './src/pages/contact.mjs';
import { calculatorPage, brandPage, notFoundPage, legalPage } from './src/pages/misc.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, process.env.OUT_DIR || 'site');

/* ---------- Procedural topographic contours ---------- */
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function smoothClosed(pts) {
  const n = pts.length, f = (v) => Math.round(v);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}
function topo(seed = 7) {
  const rnd = mulberry32(seed);
  const hills = [
    { x: 1210, y: 360, n: 15, s: 30 },
    { x: 230, y: 860, n: 11, s: 34 },
    { x: 1540, y: 1010, n: 9, s: 38 },
    { x: 560, y: 90, n: 7, s: 34 },
    { x: 820, y: 640, n: 5, s: 30 },
  ];
  const paths = [];
  hills.forEach((h, hi) => {
    const a = [0.05 + rnd() * 0.08, 0.03 + rnd() * 0.06, 0.01 + rnd() * 0.03];
    const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
    for (let k = 1; k <= h.n; k++) {
      const r = k * h.s + rnd() * 6;
      const g = 0.5 + 0.5 * (k / h.n);
      const pts = [];
      for (let i = 0; i < 36; i++) {
        const t = (i / 36) * Math.PI * 2;
        const rr = r * (1 + g * (a[0] * Math.sin(2 * t + ph[0] + k * 0.06) + a[1] * Math.sin(3 * t + ph[1] - k * 0.04) + a[2] * Math.sin(5 * t + ph[2])));
        pts.push([h.x + rr * Math.cos(t), h.y + rr * Math.sin(t) * 0.8]);
      }
      paths.push({ d: smoothClosed(pts), major: k % 5 === 0, delay: (hi * 0.15 + k * 0.06).toFixed(2) });
    }
  });
  const inline = paths.map((p) => `<path pathLength="1" d="${p.d}" class="${p.major ? 'mj' : ''}" style="--d:${p.delay}s"/>`).join('');
  const file = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff">${paths.map((p) => `<path d="${p.d}" stroke-width="${p.major ? 1.6 : 0.9}" stroke-opacity="${p.major ? 0.9 : 0.55}"/>`).join('')}</g></svg>`;
  return { inline, file };
}

/* ---------- Build ---------- */
const t0 = Date.now();
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
const tp = topo();
writeFileSync(join(OUT, 'assets/img/topo.svg'), tp.file);

const pages = {
  'index.html': home({ topo: tp }),
  'services.html': servicesIndex(),
  'projects.html': projectsPage(),
  'reviews.html': reviewsPage(),
  'about.html': aboutPage(),
  'contact.html': contactPage(),
  'calculator.html': calculatorPage(),
  'brand.html': brandPage(),
  'legal.html': legalPage(),
  '404.html': notFoundPage(),
};
for (const s of services) pages[`services/${s.slug}.html`] = servicePage(s);

for (const [path, html] of Object.entries(pages)) {
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const urls = Object.keys(pages).filter((p) => p !== '404.html');
if (C.siteUrl) writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${C.siteUrl}/${u === 'index.html' ? '' : u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n${C.siteUrl && !C.noindex ? `Sitemap: ${C.siteUrl}/sitemap.xml\n` : ''}`);

console.log(`Built ${Object.keys(pages).length} pages → ${process.env.OUT_DIR || 'site'}/ in ${Date.now() - t0} ms`);
