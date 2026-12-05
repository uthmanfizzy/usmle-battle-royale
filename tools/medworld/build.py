"""Build a Medworld Original import pack from work/clean-<code>.json
(parse.py -> figclean.py -> build.py). Per-pack corrections live in
work/overrides-<code>.json; both stay local (third-party content).

usage: python3 build.py GI "Gastrointestinal & Nutrition" gastroenterology"""
import base64, collections, io, json, re, sys
import numpy as np
from PIL import Image

WORK = __file__.rsplit('/', 1)[0] + '/work'
OUT = __file__.rsplit('/', 1)[0] + '/out'
CODE, NAME, CATEGORY = sys.argv[1], sys.argv[2], sys.argv[3]
code = CODE.lower()
items = json.load(open(f'{WORK}/clean-{code}.json'))
ov = json.load(open(f'{WORK}/overrides-{code}.json'))
L = 'ABCDEFGHIJ'

# ── text ──
WORDS = lambda s: re.findall(r"[A-Za-z]{3,}", s)
CORPUS = collections.Counter(w for q in items for w in WORDS(q['question'] + ' ' + q['explanation']))
LOW = collections.Counter()
for w, n in CORPUS.items(): LOW[w.lower()] += n
SWAPS = [('!', 'l'), ('1', 'l'), ('i', 'l'), ('l', 'i'), ('c', 'e'), ('e', 'c'), ('o', 'a'), ('a', 'o'), ('n', 'h'),
         ('h', 'n'), ('u', 'n'), ('n', 'u'), ('rn', 'm'), ('m', 'rn'), ('t', 'f'), ('f', 't'), ('I', 'l'), ('l', 'I'),
         ('cl', 'd'), ('ii', 'u'), ('s', 'e'), ('e', 's'), ('y', 'g')]

try:
    DICT = {w.strip().lower() for w in open('/usr/share/dict/words')}
except OSError:
    DICT = set()

def fix_word(m):
    w = m.group(0)
    if LOW[w.lower()] > 2 or len(w) < 4 or w.lower() in DICT or re.search(r'[a-z][A-Z]', w):
        return w
    best, bn = w, 0
    for a, b in SWAPS:
        for i in [k for k in range(len(w)) if w.startswith(a, k)]:
            c = w[:i] + b + w[i + len(a):]
            n = LOW[c.lower()]
            if n >= 4 and n > bn:
                best, bn = c, n
    return best

FOOTER = re.compile(r'^\W*\w+\s+Gastr\w*\s*&\s*Nut\w*', re.I)
JUNK = re.compile(r'B[il1]ock Time|Time E[lt]apsed|Answered co|Time Spe|Collecting Statistics|^Submit$', re.I)
FIXES = [(r'\bB[,.:;]{1,2}[,:]?(?=[\s,])', 'B12'), (r'\bCD([48])[*:]', r'CD\1+'), (r'\bA(\d+-)', r'A \1'), (r'\btendemess', 'tenderness'), (r'kg/m[?*2]', 'kg/m²'),
         (r'/mm ?[?*3]', '/mm³'), (r'\b(\d+) pm[®3]', r'\1 µm³'), (r'\s+([,.;:])', r'\1'),
         (r'The following vignette applies to the next \d+ items\. The items in the set must be answered in sequential order\.\s*', '')]

def garbled(l):
    ws = WORDS(l)
    return len(ws) >= 4 and sum(LOW[w.lower()] <= 2 for w in ws) / len(ws) >= 0.6

def clean_text(t, keep_bold=True):
    out = []
    for l in t.split('\n'):
        if JUNK.search(l) or FOOTER.match(l) or garbled(l):
            out.append(None); continue
        l = re.sub(r"(?<![\w*])[A-Za-z!1][A-Za-z!1]{3,}", fix_word, l)
        for a, b in FIXES: l = re.sub(a, b, l)
        out.append(l.strip())
    return out   # None marks a dropped line, so figure positions can follow

# ── images ──
def load(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
def enc(im):
    b = io.BytesIO(); im.save(b, 'JPEG', quality=82, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
def tidy(u):
    im = load(u); a = np.asarray(im).astype(int)
    blue = (a[..., 2] - a[..., 0] > 60) & (a[..., 2] > 120)
    ink = (a.min(axis=2) < 225) & ~blue
    rows = np.where(blue.mean(axis=1) > 0.6)[0]
    ink[rows, :] = False; ink[:, blue.mean(axis=0) > 0.6] = False
    ys, xs = np.where(ink)
    if len(ys) < 150: return None
    box = (max(0, xs.min() - 4), max(0, ys.min() - 4), min(im.width, xs.max() + 5), min(im.height, ys.max() + 5))
    im = im.crop(box)
    if im.height < 40 and im.width / max(1, im.height) > 6: return None
    if (blue[box[1]:box[3], box[0]:box[2]].mean() > 0.03 and im.height < 260): return None   # answer form / timer bar
    return im

images, out, skipped = {}, [], []
for q in items:
    n = str(q['n'])
    rc = ov['replace_choices'].get(n)
    choices, correct, pct = list(q['choices']), q['correct'], q['pct']
    if rc:
        choices, correct, pct = rc['choices'], rc['correct'], rc.get('pct', pct)
    if len(choices) < ov['exclude_min_choices'] or ('no correct answer found' in q['problems'] and not rc):
        skipped.append(q['n']); continue
    fx = ov['choice_fix'].get(n, {})
    for k, v in fx.items():
        if k == '*':
            for a, b in zip(v[::2], v[1::2]): choices = [c.replace(a, b) for c in choices]
        else:
            choices[L.index(k)] = v
    stem = [l for l in clean_text(q['question']) if l]
    if rc and rc.get('columns'):
        last = max(i for i, l in enumerate(stem) if l.rstrip().endswith('?'))
        stem = stem[:last + 1] + ['Columns: ' + rc['columns']]
    ex_lines = clean_text(q['explanation'])
    # map old paragraph gaps to new ones (dropped lines shift the figures up)
    newpos, k = [], 0
    for l in ex_lines:
        newpos.append(k)
        if l: k += 1
    newpos.append(k)
    expl = [l for l in ex_lines if l]
    qid = f'MW{CODE}-{int(n):03d}'
    stem_keys = []
    crop = ov.get('stem_image_crop', {}).get(n)
    srcs = [enc(Image.open(f"{WORK}/pages/pg-{crop['page']:03d}.jpg").convert('RGB').crop(tuple(crop['box'])))] if crop else q['stem_images']
    for u in srcs:
        im = load(u) if crop else tidy(u)
        if im is None: continue
        key = f'{qid}-s{len(stem_keys) + 1}'; images[key] = enc(im); stem_keys.append(key)
    ex_imgs = []
    for e in q['explanation_images']:
        im = tidy(e['image'])
        if im is None: continue
        key = f'{qid}-e{len(ex_imgs) + 1}'; images[key] = enc(im)
        ex_imgs.append({'image': key, 'pos': newpos[min(e['pos'], len(newpos) - 1)]})
    it = {'question_id': qid, 'question': '\n'.join(stem), 'choices': choices, 'correct': correct,
          'category': CATEGORY, 'difficulty': 'hard' if pct is not None and pct < 45 else 'easy',
          'explanation': '\n'.join(expl), 'game_modes': ['uworld_adventure']}
    if stem_keys: it['image'] = stem_keys[0]
    if len(stem_keys) > 1: it['stem_images'] = stem_keys
    if ex_imgs: it['explanation_images'] = ex_imgs
    out.append(it)

import os; os.makedirs(OUT, exist_ok=True)
pack = {'format': 'question-bank-pack', 'tag': 'uworld_adventure', 'name': f'Medworld — {NAME}', 'images': images, 'items': out}
path = f'{OUT}/medworld-{code}-pack.json'
json.dump(pack, open(path, 'w'), ensure_ascii=False)
print(f'{len(out)} questions, {len(images)} images, skipped {skipped}, {os.path.getsize(path) / 1e6:.1f} MB -> {path}')
