"""Scan src/assets/img and write src/data/images.json (dimensions + variants + alt text)."""
import os, json, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, '..', 'src', 'assets', 'img')
ALT = {
  'hero': 'Excavator raising a full bucket of earth against a deep blue sky',
  'hero-m': 'Excavator raising a full bucket of earth against a deep blue sky',
  'cta-dusk': 'Two excavators silhouetted on a job site at dusk',
  'clearing': 'Tracked loader pushing red clay while clearing a wooded homesite',
  'clearing-2': 'Compact track loader parked on fresh gravel at the edge of autumn woods',
  'grading': 'Motor grader and excavator shaping a residential development',
  'grading-2': 'Dozer working across a dusty site at sunrise',
  'loading': 'Excavator loading an articulated dump truck at a subdivision',
  'foundation': 'Excavator digging a deep foundation beside retaining walls',
  'framing': 'New home framing standing on a freshly graded lot',
  'utilities': 'Blue water main with gate valves installed in an open trench',
  'trench-aerial': 'Aerial view of an excavator trenching beside long spoil piles',
  'trench-mini': 'Mini excavator digging a narrow utility trench',
  'septic': 'Compact excavator with coils of drain pipe in a grassy field',
  'septic-2': 'Mini excavator digging on the edge of a green farm field',
  'demolition': 'Excavator demolishing a multi-story building while a supervisor watches',
  'french-drain': 'Freshly dug French drain trench crossing a green lawn',
  'pond': 'White barn reflected in a calm farm pond',
  'pond-aerial': 'Aerial view of a pond between farm fields',
  'culvert': 'Creek flowing through a culvert under a rural road',
  'gravel-road': 'Curving gravel road between white board fences',
  'driveway': 'Gravel driveway running beside a wooden fence and trees',
  'road-sunset': 'Gravel country road through fields at sunset',
  'hauling': 'Articulated dump truck hauling dirt across a site',
  'crew': 'Construction crew in hard hats working with shovels',
  'supervision': 'Two supervisors in hard hats reviewing a foundation site',
  'subdivision': 'New subdivision lots and roads carved into green hills',
  'landscape': 'Aerial view of rolling farmland and homes at golden hour',
  'home-finished': 'Finished brick home with a two-car garage and landscaped lawn',
  'rock': 'Two excavators breaking and loading rock in a cut',
  'excavator-gravel': 'Excavator bucket resting on crushed stone with mountains behind',
  'excavator-trench': 'Operator digging a trench with a tracked excavator',
  'backhoe': 'Backhoe loader digging at the edge of a field',
  'excavator-sky': 'Excavator lifting a bucket of dirt against a bright sky',
  'yard-excavator': 'Excavator working in a residential front yard',
}
data = {}
for f in sorted(os.listdir(IMG)):
    m = re.match(r'^(.+?)(?:-(\d{3,4}))?\.webp$', f)
    if not m: continue
    name, w = m.group(1), m.group(2)
    im = Image.open(os.path.join(IMG, f))
    d = data.setdefault(name, {'variants': [], 'alt': ALT.get(name) or ALT.get(name[:-2] if name.endswith('-m') else '', '')})
    d['variants'].append({'file': f, 'w': im.width, 'h': im.height})
    if w is None: d['w'], d['h'] = im.width, im.height
for d in data.values(): d['variants'].sort(key=lambda v: v['w'])
missing = [k for k, v in data.items() if not v['alt']]
json.dump(data, open(os.path.join(HERE, '..', 'src', 'data', 'images.json'), 'w'), indent=1)
print(len(data), 'images; missing alt:', missing)
