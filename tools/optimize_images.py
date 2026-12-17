"""Re-encode photos in src/assets/img for the web: a capped full-size image plus 800w and 1200w variants.
Usage: python3 tools/optimize_images.py   (then python3 tools/make_image_manifest.py)"""
import os, re, io
from PIL import Image
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'img')
MAX_LONG = 1800   # cap the long edge of full-size images
# Portrait crops for phones ("<name>-m"): cut from the full-resolution originals (hero-m at 1400w + 760w,
# page-hero crops at 1200w + 760w), so leave them alone. The -2400 variants of the home and page-hero photos are also
# taken from the originals (for retina laptops, big monitors and tablets); this script does not touch them.
SKIP_SUFFIX = '-m'
def enc(im, q):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); return b.getvalue()
before = after = 0
for f in sorted(os.listdir(IMG)):
    if not f.endswith('.webp') or re.search(r'-\d{3,4}\.webp$', f): continue
    name = f[:-5]; path = os.path.join(IMG, f)
    if name.endswith(SKIP_SUFFIX): continue
    im = Image.open(path).convert('RGB'); before += os.path.getsize(path)
    for v in os.listdir(IMG):
        if re.fullmatch(re.escape(name) + r'-\d{3,4}\.webp', v): before += os.path.getsize(os.path.join(IMG, v))
    if max(im.size) > MAX_LONG:
        s = MAX_LONG / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    full = enc(im, 66)
    if len(full) < os.path.getsize(path) or max(Image.open(path).size) > MAX_LONG: open(path, 'wb').write(full)
    for w, q in ((560, 60), (800, 58), (1200, 60)):
        if im.width <= w * 1.15: continue
        v = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        open(os.path.join(IMG, f'{name}-{w}.webp'), 'wb').write(enc(v, q))
    old1400 = os.path.join(IMG, f'{name}-1400.webp')
    if os.path.exists(old1400): os.remove(old1400)
for f in os.listdir(IMG): after += os.path.getsize(os.path.join(IMG, f))
print(f'{before // 1024} KB -> {after // 1024} KB')
