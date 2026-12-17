"""Generates the Ironside Excavation logo suite as standalone SVGs (text converted to paths)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import os, sys, re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'src', 'assets', 'brand')
os.makedirs(OUT, exist_ok=True)
NAVY, RED, WHITE = '#0B2545', '#C8102E', '#FFFFFF'

_fonts = {}
def font(name):
    if name not in _fonts:
        _fonts[name] = TTFont(os.path.join(HERE, 'ttf', name + '.ttf'))
    return _fonts[name]

def text_path(fname, text, size, x=0, y=0, tracking=0.0):
    """Return (svg path d, advance width) for text with baseline at y. tracking in em."""
    f = font(fname); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
    s = size / upm; ds = []; cx = x
    for i, ch in enumerate(text):
        gname = cmap.get(ord(ch))
        if gname is None: continue
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (s, 0, 0, -s, cx, y))
        gs[gname].draw(tp)
        ds.append(re.sub(r'-?\d+\.\d+', lambda m: f"{float(m.group()):.1f}".rstrip('0').rstrip('.'), pen.getCommands()))
        cx += gs[gname].width * s + (tracking * size if i < len(text) - 1 else 0)
    return ' '.join(ds), cx - x

def cap_height(fname, size):
    f = font(fname); return f['OS/2'].sCapHeight * size / f['head'].unitsPerEm

STAR = 'M0,-5.6 1.65,-1.75 5.6,-1.75 2.45,0.8 3.5,4.75 0,2.45 -3.5,4.75 -2.45,0.8 -5.6,-1.75 -1.65,-1.75Z'

def emblem(fg=WHITE, shield=NAVY, accent=RED, keyline=True, ox=0, oy=0, sc=1.0, uid='a'):
    """Shield emblem in a 120x140 box."""
    g = f'<g transform="translate({ox} {oy}) scale({sc})">'
    g += f'<defs><clipPath id="ic-{uid}"><path d="M13 11H107V64C107 95 88 114 60 127C32 114 13 95 13 64Z"/></clipPath></defs>'
    g += f'<path d="M5 3H115V64C115 101 92 123 60 137C28 123 5 101 5 64Z" fill="{shield}"/>'
    g += f'<g clip-path="url(#ic-{uid})"><rect x="0" y="93" width="120" height="50" fill="{accent}"/>'
    g += f'<rect x="0" y="101" width="120" height="6" fill="{fg}"/><rect x="0" y="114" width="120" height="6" fill="{fg}"/></g>'
    if keyline:
        g += f'<path d="M13 11H107V64C107 95 88 114 60 127C32 114 13 95 13 64Z" fill="none" stroke="{fg}" stroke-width="2.4"/>'
    # stars
    for (sx, sy, k) in [(43, 25, 0.85), (60, 22, 1.0), (77, 25, 0.85)]:
        g += f'<path d="{STAR}" fill="{fg}" transform="translate({sx} {sy}) scale({k})"/>'
    # excavator (faces left, bucket breaking ground)
    g += f'<g fill="{fg}">'
    g += '<rect x="58" y="82" width="40" height="10" rx="5"/>'                       # tracks
    g += '<path d="M59 80V69H95.5Q100 69 100 73.5V80Z"/>'                          # house
    g += '<path d="M61 68V52.5H71.5L76 60V68Z"/>'                                  # cab
    g += '<path d="M61 72.5L67.5 66.8L54.2 43.2C51.2 38.6 47 36.2 41.8 35.8L36.6 35.9L35.8 41.6L41.4 41.8C44.9 42 47.6 43.6 49.6 47Z"/>'  # boom (curved)
    g += '<path d="M36.2 37L42.4 38.2L37.6 70.6L31.6 70.2Z"/>'                      # stick
    g += '<path d="M28.2 65.4L40.4 69.2L37.2 89.4L40.3 92.7L35.6 92.9L34.7 95.9L31.1 93.6L29.2 96.2L26.2 93C20 88.6 17.2 80.2 19.6 73.4C21.1 69.4 24.2 66.6 28.2 65.4Z"/>'  # bucket w/ teeth
    g += '</g>'
    g += f'<g fill="{shield}"><path d="M63.5 55.5H70.3L73.2 60.5V64H63.5Z"/>'
    for cx in (63, 70.5, 78, 85.5, 93):
        g += f'<circle cx="{cx}" cy="87" r="2.1"/>'
    g += '</g>'
    g += f'<path d="M65 66.5L51 49" stroke="{fg}" stroke-width="2.8" stroke-linecap="round"/>'  # cylinder
    g += f'<circle cx="34.6" cy="70.2" r="1.5" fill="{shield}"/>'
    g += f'<path d="M27.4 70.2C23.6 72.6 22.4 79.6 25.4 86.4" fill="none" stroke="{shield}" stroke-width="1.5" stroke-linecap="round"/>'
    g += '</g>'
    return g

def svg(w, h, body, title='Ironside Excavation &amp; Site Work'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} {h:.1f}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'

def wordmark(x, top, ink, accent, sub_ink, italic=True):
    """IRONSIDE / rule / EXCAVATION & SITE WORK. Returns (body, width, height)."""
    big = 'bc-900i' if italic else 'bc-900'
    size = 86
    ch = cap_height(big, size)
    base = top + ch
    d1, w1 = text_path(big, 'IRONSIDE', size, x, base, tracking=0.01)
    body = f'<path d="{d1}" fill="{ink}"/>'
    sub_size = 19.5
    sub_ch = cap_height('barlow-700', sub_size)
    # fit subline to wordmark width via tracking
    _, wn = text_path('barlow-700', 'EXCAVATION & SITE WORK', sub_size, 0, 0, 0)
    n = len('EXCAVATION & SITE WORK') - 1
    tr = max(0.0, (w1 - wn) / n / sub_size)
    rule_y = base + 11
    body += f'<rect x="{x}" y="{rule_y}" width="{w1:.1f}" height="5" fill="{accent}"/>'
    sb = rule_y + 5 + 10 + sub_ch
    d2, w2 = text_path('barlow-700', 'EXCAVATION & SITE WORK', sub_size, x, sb, tracking=tr)
    body += f'<path d="{d2}" fill="{sub_ink}"/>'
    return body, w1, sb - top

def lockup(variant='color', italic=True):
    if variant == 'color':
        ink, accent, sub, shield, fg = NAVY, RED, NAVY, NAVY, WHITE
    elif variant == 'reverse':
        ink, accent, sub, shield, fg = WHITE, RED, WHITE, NAVY, WHITE
    else:  # mono
        ink, accent, sub, shield, fg = NAVY, NAVY, NAVY, NAVY, WHITE
    em = emblem(fg=fg, shield=shield, accent=accent if variant != 'mono' else NAVY, uid=variant)
    if variant == 'reverse':
        em = emblem(fg=WHITE, shield=NAVY, accent=RED, uid=variant)
        em = f'<path d="M2 0H118V64C118 103 94 126 60 141C26 126 2 103 2 64Z" fill="{WHITE}"/>' + em  # white outline so it pops on navy
    wm, ww, wh = wordmark(150, 22, ink, accent, sub, italic)
    W = 150 + ww + 4
    return svg(W, 141, em + wm)

def stacked(variant='color'):
    ink, accent, sub = (NAVY, RED, NAVY) if variant == 'color' else (WHITE, RED, WHITE)
    em = emblem(uid='st' + variant, ox=0, oy=0, sc=1.0)
    wm, ww, wh = wordmark(0, 0, ink, accent, sub)
    W = max(ww, 120)
    body = f'<g transform="translate({(W-120)/2:.1f} 0)">' + (f'<path d="M2 0H118V64C118 103 94 126 60 141C26 126 2 103 2 64Z" fill="#fff"/>' if variant=='reverse' else '') + em + '</g>'
    body += f'<g transform="translate({(W-ww)/2:.1f} 162)">{wm}</g>'
    return svg(W, 162 + wh + 2, body)

if __name__ == '__main__':
    files = {
        'ironside-logo.svg': lockup('color'),
        'ironside-logo-reverse.svg': lockup('reverse'),
        'ironside-logo-upright.svg': lockup('color', italic=False),
        'ironside-logo-mono.svg': lockup('mono'),
        'ironside-logo-stacked.svg': stacked('color'),
        'ironside-logo-stacked-reverse.svg': stacked('reverse'),
        'ironside-emblem.svg': svg(120, 140, emblem(uid='em')),
        'favicon.svg': svg(120, 140, emblem(uid='fav', keyline=False)),
    }
    for name, content in files.items():
        open(os.path.join(OUT, name), 'w').write(content)
        print('wrote', name, len(content))
