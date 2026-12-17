// Renders raster brand assets (OG image, PNG favicons) from the SVG logo + hero photo.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const os = require('os');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ix-'));
const go = async (p, html) => { const f = path.join(TMP, 'r.html'); fs.writeFileSync(f, html); await p.goto('file://' + f, { waitUntil: 'load' }); };
const A = path.resolve(__dirname, '../src/assets');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const font = (f) => `url(file://${A}/fonts/${f})`;
  await go(p, `<html><head><style>
    @font-face{font-family:BC;src:${font('barlowcondensed-900i.woff2')}}
    @font-face{font-family:B;src:${font('barlow-600.woff2')}}
    body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#061529;font-family:B}
    .bg{position:absolute;inset:0;background:url(file://${A}/img/hero-1200.webp) 70% 40%/cover}
    .sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,21,41,.97) 0%,rgba(6,21,41,.85) 45%,rgba(6,21,41,.2) 100%)}
    .topo{position:absolute;inset:0;background:url(file://${path.resolve(__dirname,'../site/assets/img/topo.svg')}) center/cover;opacity:.1}
    .c{position:absolute;left:70px;top:64px;right:70px;color:#fff}
    img{height:86px}
    h1{font:900 italic 104px/.86 BC;text-transform:uppercase;margin:46px 0 0;letter-spacing:-.005em}
    .r{width:120px;height:8px;background:#C8102E;margin:26px 0}
    p{font-size:26px;color:rgba(255,255,255,.85);margin:0}
    .s{position:absolute;left:0;right:0;bottom:0;height:22px;background:linear-gradient(180deg,#13315C 0 30%,#C8102E 30% 65%,#fff 65%)}
  </style></head><body><div class="bg"></div><div class="sh"></div><div class="topo"></div>
  <div class="c"><img src="file://${A}/brand/ironside-logo-reverse.svg"><h1>Groundwork<br>you can build on.</h1><div class="r"></div><p>Excavation · Grading · Utilities · Site development — Middle Tennessee</p></div><div class="s"></div></body></html>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: `${A}/brand/og.jpg`, type: 'jpeg', quality: 86 });
  for (const [size, name, pad, bg] of [[32, 'favicon-32.png', 1, 'transparent'], [180, 'apple-touch-icon.png', 22, '#0B2545'], [512, 'icon-512.png', 60, '#0B2545']]) {
    await p.setViewportSize({ width: size, height: size });
    await go(p, `<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg}"><img src="file://${A}/brand/${bg === 'transparent' ? 'favicon' : 'ironside-emblem'}.svg" style="height:${size - pad * 2}px"></body></html>`);
    await p.screenshot({ path: `${A}/brand/${name}`, omitBackground: bg === 'transparent' });
  }
  await b.close();
  console.log('rendered og.jpg, favicon-32.png, apple-touch-icon.png, icon-512.png');
})();
