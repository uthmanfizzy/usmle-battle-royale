"""Build a Medworld Original import pack from parse_text.py output
(work/<code>/questions.json + work/<code>/overrides.json, both local only).

usage: python3 build_text.py RH "Rheumatology, Orthopedics & Sports" rheumatology"""
import base64, collections, io, json, os, re, subprocess, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
CODE, NAME, CATEGORY = sys.argv[1], sys.argv[2], sys.argv[3]
WORK = f'{ROOT}/work/{CODE.lower()}'
items = json.load(open(f'{WORK}/questions.json'))
ov = json.load(open(f'{WORK}/overrides.json')) if os.path.exists(f'{WORK}/overrides.json') else {}
L = 'ABCDEFGHIJ'
EXHIBIT = re.compile(r'exhibit|shown (?:below|in the|here)|(?:image|photograph|x-ray|radiograph|MRI|CT scan|specimen|figure) (?:is )?(?:shown|below)|depicted|labeled|marked|shown in the image', re.I)

FIXES = [(r'(?<=\w)--(?=\w)', '–'), (r'\b(phase|[Tt]ype|[Cc]lass|[Gg]rade|[Ss]tage) ll\b', r'\1 II'),
         (r'\b(phase|[Tt]ype|[Cc]lass|[Gg]rade|[Ss]tage) Ill\b', r'\1 III'), (r'\bCD([48])- (?=[Tt][ -]|cells)', r'CD\1+ '),
         (r'\bll\b', 'II'), (r'\b(phase|[Tt]ype) l\b', r'\1 I'), (r'\bh t e\b', 'the'), (r'\bRAis\b', 'RA is'), (r'\btransfer ed\b', 'transferred'), (r'\bmetabolical y\b', 'metabolically'),
         (r'\bpolydac t yly\b', 'polydactyly'), (r'\bpulsa t ile\b', 'pulsatile'),
         # OCR'd exports: a brace for a parenthesis, broken organism names, UTls
         (r'\{(?=[^{}]*\))', '('), (r'\bClostndi', 'Clostridi'), (r'\bC/ostridi', 'Clostridi'), (r'\bUTls\b', 'UTIs'), (r'\bUTl\b', 'UTI'),
         (r'(?<=[a-z] )1s\b', 'is'), (r'\blg([MGAED])\b', r'Ig\1'), (r'\bAntigenie\b', 'Antigenic'), (r'\bCyst0scopy\b', 'Cystoscopy'),
         (r'\blsoniazid\b', 'Isoniazid'), (r' +([,.;:])', r'\1'), (r'\s{2,}', ' ')]
# "**(Choice** A)" / "**(Choices** A **and** C)" -> "**(Choice A)**", as the other packs read
CHOICE_HEAD = re.compile(r'^(?:\*\*)?\((Choices?\b(?:[^()]|\*\*)*?)\)(?:\*\*)?')
def choice_head(l):
    return CHOICE_HEAD.sub(lambda m: '**(' + re.sub(r'\s+', ' ', m.group(1).replace('**', '')).strip() + ')**', l)
# "Subject: Microbiology · System: … · Topic: …" closes each question; anything after it is stray
try:
    DICT = {w.strip().lower() for w in open('/usr/share/dict/words')}
except OSError:
    DICT = set()
# Words the bank spells out intact, for repairing the PDF's broken ones.
VOCAB = collections.Counter(w.lower() for q in items for w in re.findall(r'[A-Za-z]+', q['question'] + ' ' + q['explanation'] + ' ' + ' '.join(q['choices'])))

def good(w):
    w = w.lower()
    return VOCAB[w] >= 2 or (len(w) >= 6 and w in DICT)

def broken(tok):
    return (len(tok) == 1 and tok.islower() and tok != 'a') or (len(tok) > 1 and tok.lower() not in DICT and VOCAB[tok.lower()] <= 1)

def repair(t):
    """The PDF's text layer splits words and drops a letter at a ligature:
    "cel s", "typical y", "Pa t ients", "wit h". Rejoin 2-4 fragments when the
    result is a word the bank uses intact and a fragment is not a word."""
    parts = re.split(r'(\s+)', t)
    words = parts[::2]
    i, out = 0, []
    while i < len(words):
        done = False
        for k in (4, 3, 2):
            frag = words[i:i + k]
            if len(frag) < k or not all(re.fullmatch(r'[A-Za-z]+', f) for f in frag) or not any(broken(f) for f in frag):
                continue
            if any(len(f) == 1 and f.isupper() for f in frag):     # a label (vitamin D, Choice B)
                continue
            joined = ''.join(frag)
            cands = [joined]
            # a lost letter sits at a break: a doubled one (cel s -> cells), or,
            # where a longer fragment is itself broken, an l/i/r/t
            loose = any(len(f) > 1 and broken(f) for f in frag)
            p = 0
            for f in frag[:-1]:
                p += len(f)
                for c in {joined[p - 1], joined[p]} | (set('lirt') if loose else set()):
                    cands.append(joined[:p] + c + joined[p:])
            hit = next((c for c in cands if len(c) >= 4 and good(c)), None)
            if hit:
                out.append(hit); i += k; done = True; break
        if not done:
            out.append(words[i]); i += 1
    return ' '.join(w for w in out if w)

def fix(t):
    t = t.replace('\xa0', ' ')
    t = repair(t)
    for a, b in FIXES: t = re.sub(a, b, t)
    return t.strip()

def clean_ui(url):
    """Crop the exam viewer's chrome off a capture: blue title/timer bars, the
    side toolbar and scroll lines, then white margins."""
    im = Image.open(io.BytesIO(base64.b64decode(url.split(',', 1)[1]))).convert('RGB')
    a = np.asarray(im).astype(int)
    blue = (a[..., 2] - a[..., 0] > 60) & (a[..., 2] > 100)
    bar = blue.mean(axis=1) > 0.3
    if 0 < bar.sum() <= 150:
        # keep the tallest run of rows between bars
        best, start = (0, 0, a.shape[0]), None
        for y in range(a.shape[0] + 1):
            if y < a.shape[0] and not bar[y]:
                start = y if start is None else start
            elif start is not None:
                if y - start > best[0]: best = (y - start, start, y)
                start = None
        a = a[best[1]:best[2]]
    # the viewer's "Zoom In / Zoom Out / Reset" toolbar along the bottom
    h0 = int(a.shape[0] * 0.75)
    buf = io.BytesIO(); Image.fromarray(a[h0:].astype('uint8')).resize(((a.shape[1]) * 2, (a.shape[0] - h0) * 2)).save(buf, 'PNG')
    tsv = subprocess.run(['tesseract', 'stdin', 'stdout', '--psm', '11', 'tsv'], input=buf.getvalue(), capture_output=True).stdout.decode('utf8', 'ignore')
    tops = [int(r.split('\t')[7]) // 2 for r in tsv.splitlines()[1:]
            if len(r.split('\t')) == 12 and re.fullmatch(r'Zoom|Reset|Existing|Notes', r.split('\t')[11].strip())]
    if tops:
        a = a[:h0 + min(tops) - 4]
    ink = a.min(axis=2) < 200
    H, W = ink.shape
    x0, x1 = 0, W
    col = ink.mean(axis=0)
    for x in range(int(W * 0.08)):            # toolbar / scroll line at the left edge
        if col[x] > 0.5: x0 = x + 1
    for x in range(W - 1, int(W * 0.92), -1):
        if col[x] > 0.5: x1 = min(x1, x)
    a = a[:, x0:x1]
    ink = a.min(axis=2) < 230
    ys, xs = np.where(ink)
    if len(ys) < 100: return None
    a = a[max(0, ys.min() - 6):ys.max() + 7, max(0, xs.min() - 6):xs.max() + 7]
    out = Image.fromarray(a.astype('uint8'))
    if out.height < 40: return None
    buf = io.BytesIO(); out.save(buf, 'JPEG', quality=84, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

def footer(url):
    """The screenshot exports end with a "Subject / System / Topic · Copyright" strip."""
    im = Image.open(io.BytesIO(base64.b64decode(url.split(',', 1)[1]))).convert('L')
    if im.height >= 160 or im.width / im.height <= 3: return False
    buf = io.BytesIO(); im.resize((im.width * 2, im.height * 2)).save(buf, 'PNG')
    t = subprocess.run(['tesseract', 'stdin', 'stdout', '--psm', '6'], input=buf.getvalue(), capture_output=True).stdout.decode('utf8', 'ignore')
    return bool(re.search(r'Subject\s+System\s+Topic|Copyri', t))

def hide_answer(url, left, right):
    """A screenshot of picture choices shows the reviewer's tick/cross at the left
    and each choice's % at the right: paint those columns white."""
    im = Image.open(io.BytesIO(base64.b64decode(url.split(',', 1)[1]))).convert('RGB')
    a = np.asarray(im).copy(); W = a.shape[1]
    a[:, :int(W * left)] = 255; a[:, int(W * right):] = 255
    buf = io.BytesIO(); Image.fromarray(a).save(buf, 'JPEG', quality=84, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

images, out, skipped = {}, [], []
for q in items:
    n = str(q['n'])
    rc = ov.get('replace_choices', {}).get(n)
    choices, correct, pct = q['choices'], q['correct'], q['pct']
    if rc: choices, correct, pct = rc['choices'], rc['correct'], rc.get('pct', pct)
    for k, v in ov.get('choice_fix', {}).get(n, {}).items(): choices[L.index(k)] = v
    choices = [re.sub(r'\s*[({]\d+\s*%\)\s*$', '', fix(c)) for c in choices]   # a "(12%)" the parser missed
    if len(choices) < 3 or not correct or L.index(correct) >= len(choices) or not q['explanation']:
        skipped.append(q['n']); continue
    stem_text = ov.get('stem_replace', {}).get(n, q['question'])
    stem = [fix(l) for l in stem_text.split('\n') if l.strip()]
    stem = [l for i, l in enumerate(stem) if not (i and stem[i - 1].endswith(l))]   # a line the export printed twice
    qs = [i for i, l in enumerate(stem) if l.rstrip().endswith('?')]
    if qs: stem = stem[:qs[-1] + 1]          # drop stray text the export leaves after the question
    # rejoin hard-wrapped stem lines (a wrapped line runs near the full width); lab rows stay separate
    joined, prev = [], 0
    for l in stem:
        if joined and prev >= 80 and n not in ov.get('stem_replace', {}):   # a typed stem is already in paragraphs
            joined[-1] += ' ' + l
        else:
            joined.append(l)
        prev = len(l)
    stem = joined
    # stem text the export drew as a picture: {"after": paragraph index, "text": ...}
    for add in ov.get('stem_add', {}).get(n, []):
        stem.insert(add['after'] + 1, add['text'])
    if rc and rc.get('columns'): stem.append('Columns: ' + rc['columns'])
    # The export files a stem's exhibit under the explanation. When the stem
    # points at a picture and has none, its first capture there is the exhibit.
    ex_imgs = [e for k, e in enumerate(q['explanation_images']) if k not in ov.get('expl_drop_images', {}).get(n, [])]
    stem_imgs = [] if n in ov.get('drop_stem_images', []) else list(q['stem_images'])   # stem typed into stem_replace
    if n in ov.get('stem_images_to_expl', []):          # an explanation figure the export drew mid-stem
        ex_imgs = [{'image': u, 'pos': 0} for u in stem_imgs] + ex_imgs; stem_imgs = []
    if rc and rc.get('choice_image') and q.get('choice_img'):   # choices that are pictures (graphs)
        u = clean_ui(q['choice_img'])
        if u: stem_imgs.append(hide_answer(u, *rc.get('hide', (0.07, 0.86))))
    expl = q['explanation'].split('\n')
    cut = next((i for i, l in enumerate(expl) if re.match(r'^Subject:.*·', l)), None)
    if cut is not None: expl = expl[:cut]
    if n in ov.get('expl_replace_first', {}): expl[0] = ov['expl_replace_first'][n]
    ex_imgs = [dict(e, pos=min(e['pos'], len(expl))) for e in ex_imgs]
    if not stem_imgs and EXHIBIT.search(' '.join(stem)):
        first = next((e for e in ex_imgs if e.get('view') and e['pos'] == 0), None)
        if first:
            stem_imgs.append(first['image']); ex_imgs.remove(first)
    qid = f'MW{CODE}-{int(n):03d}'
    skeys = []
    for u in stem_imgs:
        u = clean_ui(u)
        if not u: continue
        k = f'{qid}-s{len(skeys) + 1}'; images[k] = u; skeys.append(k)
    eimgs = []
    for e in ex_imgs:
        u = clean_ui(e['image'])
        if not u or footer(u): continue
        k = f'{qid}-e{len(eimgs) + 1}'; images[k] = u; eimgs.append({'image': k, 'pos': e['pos']})
    it = {'question_id': qid, 'question': '\n'.join(stem), 'choices': choices, 'correct': correct,
          'category': CATEGORY, 'difficulty': 'hard' if pct is not None and pct < 45 else 'easy',
          'explanation': '\n'.join(choice_head(fix(l)) for l in expl), 'game_modes': ['uworld_adventure']}
    if skeys: it['image'] = skeys[0]
    if len(skeys) > 1: it['stem_images'] = skeys
    if eimgs: it['explanation_images'] = eimgs
    out.append(it)

os.makedirs(f'{ROOT}/out', exist_ok=True)
path = f'{ROOT}/out/medworld-{CODE.lower()}-pack.json'
json.dump({'format': 'question-bank-pack', 'tag': 'uworld_adventure', 'name': f'Medworld — {NAME}', 'images': images, 'items': out},
          open(path, 'w'), ensure_ascii=False)
print(f'{len(out)} questions, {len(images)} images, skipped {skipped}, {os.path.getsize(path) / 1e6:.1f} MB -> {path}')
