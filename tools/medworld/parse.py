#!/usr/bin/env python3
"""
Medworld Original: turns a screenshot-style "Questions with Answers and
Explanations" PDF (one page image per page) into a question-bank pack.

    pdfimages -j SOURCE.pdf tools/medworld/work/pages/pg     # page images
    python3 tools/medworld/ocr.py                            # word boxes
    python3 tools/medworld/parse.py SOURCE.pdf gastroenterology GI "Gastrointestinal & Nutrition"

Everything under work/ and out/ is gitignored: the questions are third-party
and the repo is public. Writes out/medworld-<code>-pack.json, a
"question-bank-pack" for Admin → Games → Medworld → 📦 Import pack, plus
work/report.txt (low-confidence words, questions that need a look).

Per question: the stem (lab lines kept on their own lines), the choices with
the PDF's answer percentages stripped, the correct letter (the green tick next
to a choice, checked against the "Correct answer" box), and the explanation as
the exam skin reads it: one paragraph per line, "(Choice X)" and
"Educational objective:" in bold. Figures and tables are cropped out of the
page image: stem figures become stem images, explanation figures become
explanation images at the paragraph they follow.
"""
import base64, collections, io, json, os, re, sys
import numpy as np
import pymupdf
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(ROOT, 'work')
OUT = os.path.join(ROOT, 'out')
REPO = os.path.dirname(os.path.dirname(ROOT))

SRC, CATEGORY, CODE, NAME = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
TAG = 'uworld_adventure'

# ── OCR words ──────────────────────────────────────────────────────────────
def load_words(page):
    rows = []
    if not os.path.exists(f'{WORK}/tsv/pg-{page:03d}.tsv'):
        return rows
    with open(f'{WORK}/tsv/pg-{page:03d}.tsv') as f:
        next(f)
        for ln in f:
            c = ln.rstrip('\n').split('\t')
            if len(c) < 12 or c[0] != '5' or not c[11].strip():
                continue
            l, t, w, h = (int(c[i]) / 2 for i in (6, 7, 8, 9))
            rows.append(dict(block=int(c[2]), par=int(c[3]), line=int(c[4]), x0=l, y0=t, x1=l + w, y1=t + h,
                             conf=float(c[10]), text=c[11]))
    return rows

def group_lines(words):
    by = collections.OrderedDict()
    for w in words:
        by.setdefault((w['block'], w['par'], w['line']), []).append(w)
    lines = []
    for key, ws in by.items():
        ws.sort(key=lambda w: w['x0'])
        lines.append(dict(key=key, words=ws, x0=min(w['x0'] for w in ws), x1=max(w['x1'] for w in ws),
                          y0=min(w['y0'] for w in ws), y1=max(w['y1'] for w in ws),
                          text=' '.join(w['text'] for w in ws)))
    lines.sort(key=lambda l: (round(l['y0'] / 4), l['x0']))
    return lines

# ── figures ────────────────────────────────────────────────────────────────
def find_figures(img, words, zones, diagram_from=None):
    """Boxes of ink that OCR did not read as body text: figures and tables.
    `zones` are y-ranges where figures may sit (stem, explanation)."""
    a = np.asarray(img).astype(int)
    gray = a.mean(axis=2)
    sat = a.max(axis=2) - a.min(axis=2)
    ink = (gray < 215) | (sat > 40)
    H, W = ink.shape
    text = np.zeros_like(ink)
    for w in words:
        if 5 <= (w['y1'] - w['y0']) <= 26 and (w['conf'] >= 30 or re.search(r'[A-Za-z0-9]{3}', w['text'])) and re.search(r'[A-Za-z0-9]', w['text']):
            text[max(0, int(w['y0']) - 2):int(w['y1']) + 3, max(0, int(w['x0']) - 2):int(w['x1']) + 3] = True
    rest = ink & ~text
    grown = ndimage.binary_dilation(rest, iterations=7)
    lab, n = ndimage.label(grown)
    boxes = []
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        if sl is None:
            continue
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        cnt = int((rest[sl] & (lab[sl] == i)).sum())
        if (x1 - x0) >= 70 and (y1 - y0) >= 45 and cnt >= 400:
            boxes.append([x0, y0, x1, y1])
    # merge boxes that touch or nearly touch
    merged = True
    while merged:
        merged = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                A, B = boxes[i], boxes[j]
                if A[0] - 6 < B[2] and B[0] - 6 < A[2] and A[1] - 6 < B[3] and B[1] - 6 < A[3]:
                    boxes[i] = [min(A[0], B[0]), min(A[1], B[1]), max(A[2], B[2]), max(A[3], B[3])]
                    boxes.pop(j); merged = True; break
            if merged:
                break
    # rows of words by height on the page (bold words can split Tesseract's lines)
    rows = []
    for w in sorted(words, key=lambda w: (w['y0'] + w['y1']) / 2):
        cy = (w['y0'] + w['y1']) / 2
        if rows and abs(rows[-1]['cy'] - cy) <= 5:
            r = rows[-1]; r['w'].append(w); r['cy'] = (r['cy'] * (len(r['w']) - 1) + cy) / len(r['w'])
        else:
            rows.append(dict(cy=cy, w=[w]))
    # In the explanation, prose starts at the left margin (bullets a little in).
    # Rows that start well inside it are a diagram's labels or a figure's
    # title: a run of them, with the ink beside them, is a figure.
    if diagram_from is not None:
        def lead(r):
            return min(w['x0'] for w in r['w'])
        run, runs = [], []
        for r in rows:
            if r['cy'] < diagram_from:
                continue
            if lead(r) > 75 and not (len(r['w']) == 1 and re.fullmatch(r'\d{1,4}', r['w'][0]['text'])):
                if run and r['cy'] - run[-1]['cy'] > 45:
                    runs.append(run); run = []
                run.append(r)
            else:
                if run:
                    runs.append(run); run = []
        if run:
            runs.append(run)
        for run in runs:
            y0 = min(w['y0'] for r in run for w in r['w']) - 3
            y1 = max(w['y1'] for r in run for w in r['w']) + 3
            x0 = min(w['x0'] for r in run for w in r['w']) - 3
            x1 = max(w['x1'] for r in run for w in r['w']) + 3
            near = [bx for bx in boxes if bx[1] < y1 + 30 and bx[3] > y0 - 30]
            if len(run) < 2 and not near:
                continue
            bx = [int(x0), int(y0), int(x1), int(y1)]
            for n_ in near:
                bx = [min(bx[0], n_[0]), min(bx[1], n_[1]), max(bx[2], n_[2]), max(bx[3], n_[3])]
            boxes.append(bx)
    # merge again: diagram regions swallow the ink boxes inside them
    merged = True
    while merged:
        merged = False
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                A, B = boxes[i], boxes[j]
                if A[0] < B[2] and B[0] < A[2] and A[1] < B[3] and B[1] < A[3]:
                    boxes[i] = [min(A[0], B[0]), min(A[1], B[1]), max(A[2], B[2]), max(A[3], B[3])]
                    boxes.pop(j); merged = True; break
            if merged:
                break
    out = []
    for b in boxes:
        cy = (b[1] + b[3]) / 2
        if not any(z0 <= cy <= z1 for z0, z1 in zones):
            continue
        # body-text rows crossing the box: plain text with no ink beside it
        # (a table row has its cell borders either side) splits the box
        cuts = []
        for r in rows:
            ws = r['w']
            y0, y1 = min(w['y0'] for w in ws), max(w['y1'] for w in ws)
            if y1 < b[1] - 2 or y0 > b[3] + 2:
                continue
            inside = [w for w in ws if b[0] - 4 <= (w['x0'] + w['x1']) / 2 <= b[2] + 4]
            if len(inside) < 4 or sum(w['conf'] for w in inside) / len(inside) < 70:
                continue
            x0, x1 = min(w['x0'] for w in inside), max(w['x1'] for w in inside)
            if x1 - x0 < 0.4 * (b[2] - b[0]) and x1 - x0 < 250:
                continue
            if x0 > 45:
                continue   # prose starts at the margin; an indented row is the figure's own
            band = rest[int(y0):int(y1) + 1]
            beside = int(band[:, max(0, b[0]):max(0, int(x0) - 3)].sum() + band[:, int(x1) + 3:b[2]].sum())
            if beside <= 12:
                cuts.append((int(y0) - 5, int(y1) + 5))
        segs, top = [], b[1]
        for c0, c1 in sorted(cuts):
            if c0 > top:
                segs.append([b[0], top, b[2], c0])
            top = max(top, c1)
        if top < b[3]:
            segs.append([b[0], top, b[2], b[3]])
        for sb in segs:
            if sb[3] - sb[1] < 30 or int(rest[sb[1]:sb[3], sb[0]:sb[2]].sum()) < 300:
                continue
            # tighten to the ink, then take in the figure's own labels
            ys, xs = np.nonzero(ink[sb[1]:sb[3], sb[0]:sb[2]])
            if not len(ys):
                continue
            sb = [sb[0] + int(xs.min()), sb[1] + int(ys.min()), sb[0] + int(xs.max()) + 1, sb[1] + int(ys.max()) + 1]
            out.append(sb)
    return out

def in_box(w, b):
    cx, cy = (w['x0'] + w['x1']) / 2, (w['y0'] + w['y1']) / 2
    return b[0] - 2 <= cx <= b[2] + 2 and b[1] - 2 <= cy <= b[3] + 2

def crop(img, b, pad=2):
    W, H = img.size
    c = img.crop((max(0, b[0] - pad), max(0, b[1] - pad), min(W, b[2] + pad), min(H, b[3] + pad)))
    # the exam timer bar the screen capture laid over the page
    arr = np.asarray(c).astype(int)
    bar = ((arr[..., 2] > 120) & (arr[..., 2] - arr[..., 0] > 70)).mean(axis=1) > 0.6
    if bar.any() and not bar.all():
        c = Image.fromarray(arr[~bar].astype('uint8'))
    buf = io.BytesIO()
    c.save(buf, 'JPEG', quality=86)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

# ── text clean-up ──────────────────────────────────────────────────────────
PCT_END = re.compile(r'[\(\[]\s*(\d{1,3})\s*%\s*[\)\]]?\s*$')
PCT_ANY = re.compile(r'[\(\[]\s*([\dBOSIl]{1,3})\s*%\s*[\)\]]?|\s(\d{1,3})\s*%\s*[\)\]]')
CHOICE_START = re.compile(r'^.{0,10}?(?<![A-Za-z])([A-J])\s?[.,]\s+(.*)$')
JUNK_LINE = re.compile(r'^\s*(\W{0,3}|\d{1,4}|.*\bUWorld\b.*|.*[Cc]opyright.*|Submit|.*Block Time Elapsed.*)\s*$')
UNIT_FIX = [(r'\b(m?g|mEq|mmol|U|IU|ng|pg|µg|ug|mg|mL)/d[bIl1]\b', r'\1/dL'), (r'\b(m?g|mEq|mmol|U|IU|ng|pg|mg|µg|ug)/[bI1]\b', r'\1/L')]

def fix_text(s):
    s = s.replace('—', '-').replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"').replace('|', 'I')
    for a, b in UNIT_FIX:
        s = re.sub(a, b, s)
    s = re.sub(r'\b(is|to|of|in|and|a|an|the|takes|no|with|for|as)[.:;](?=[a-z])', r'\1 ', s)
    s = re.sub(r'(?<=[a-z])[:;](?=(a|an|the|no|to|is|of|in|and|with)\b)', ' ', s)
    s = re.sub(r'\bcalls\b(?! for)', 'cells', s)
    s = re.sub(r'\s+([,.;:)])', r'\1', s)
    s = re.sub(r'([(])\s+', r'\1', s)
    s = re.sub(r'\s{2,}', ' ', s)
    return s.strip()

def _gray(url, scale=0.5):
    im = Image.open(io.BytesIO(base64.b64decode(url.split(',', 1)[1]))).convert('L')
    return np.asarray(im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))))).astype(float)

def covered(small, big):
    """True when picture `small` reappears inside `big` (the PDF's truncated
    first copy of a figure or table, before the full one)."""
    A, B = _gray(small), _gray(big)
    scaled = abs(A.shape[1] - B.shape[1]) > 3 and A.shape[1] > 0.6 * B.shape[1]
    if scaled:
        f = B.shape[1] / A.shape[1]
        A = np.asarray(Image.fromarray(A.astype('uint8')).resize((B.shape[1], max(1, int(A.shape[0] * f))))).astype(float)
    if A.shape[0] > B.shape[0] + 3 or A.shape[1] > B.shape[1] + 3 or A.shape[0] < 8:
        return False
    A = A[:min(A.shape[0], B.shape[0]), :min(A.shape[1], B.shape[1])]
    h, w = A.shape
    best = 1e9
    for dy in range(0, B.shape[0] - h + 1, 2):
        for dx in range(0, B.shape[1] - w + 1, 2):
            d = np.abs(B[dy:dy + h, dx:dx + w] - A).mean()
            if d < best:
                best = d
        if best < 6:
            break
    return best < (18 if scaled else 13)

def split_repeat(img, b):
    """A crop holding a truncated copy of a table above the whole table: keep the whole one."""
    a = np.asarray(img.convert('L').crop(tuple(b))).astype(int)
    white = (a < 225).sum(axis=1) == 0
    ys = [y for y in range(3, len(white) - 3) if white[y] and white[y - 1] and white[y + 1]]
    for y in reversed(ys):
        top, bot = [b[0], b[1], b[2], b[1] + y], [b[0], b[1] + y, b[2], b[3]]
        if top[3] - top[1] < 20 or bot[3] - bot[1] < 20:
            continue
        if covered(crop(img, top, 0), crop(img, bot, 0)):
            return bot
    return b

from PIL import ImageFilter
from numpy.lib.stride_tricks import sliding_window_view as swv
def load_url(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('L')
def ms_cover(a, b, W=140):
    """Best normalized correlation of picture a (any zoom, cropped) inside b."""
    A, B = load_url(a) if isinstance(a,str) else a, load_url(b) if isinstance(b,str) else b
    k = W / B.width
    B = np.asarray(B.resize((W, max(8,int(B.height*k))), Image.BILINEAR).filter(ImageFilter.GaussianBlur(1))).astype(float)
    best=(-1,0)
    for f in np.arange(0.3, 1.01, 0.05):
        w = int(W*f); h = int(A.height * w / A.width)
        if h < 10 or h > B.shape[0] or w > B.shape[1]: continue
        T = np.asarray(A.resize((w,h), Image.BILINEAR).filter(ImageFilter.GaussianBlur(1))).astype(float)
        T = T - T.mean(); tn = np.sqrt((T*T).sum())
        if tn < 1e-6 * T.size or T.std() < 12: continue
        V = swv(B,(h,w))[::2, ::2]
        Vm = V - V.mean(axis=(2,3), keepdims=True)
        num = (Vm*T).sum(axis=(2,3)); den = np.sqrt((Vm*Vm).sum(axis=(2,3)))*tn + 1e-9
        c = (num/den).max()
        if c > best[0]: best=(c,f)
    return best

def drop_zoomed_copies(expl, stems):
    """The PDF opens each explanation with a zoomed, truncated copy of its first
    figure, and sometimes repeats the stem image unlabelled: keep the real one."""
    out = []
    for i, e in enumerate(expl):
        g = np.asarray(load_url(e['image']))
        if (g < 200).mean() < 0.01:
            continue
        others = [o['image'] for j, o in enumerate(expl) if j != i] + stems
        if any(ms_cover(e['image'], o)[0] >= 0.8 and (o in stems or ms_cover(o, e['image'])[0] < 0.8 or len(o) > len(e['image']))
               for o in others):
            continue
        out.append(e)
    return out

def dedupe_figs(urls):
    keep = []
    for i, u in enumerate(urls):
        if any(j != i and covered(u, v) and (len(v) > len(u) or j > i) for j, v in enumerate(urls)):
            continue
        keep.append(u)
    return keep

def pnum(m):
    v = (m.group(1) or m.group(2) or '').translate(str.maketrans('BOSIl', '80511'))
    return int(v) if v.isdigit() else None

def join_lines(texts, known):
    t = ''
    for x in texts:
        if t.endswith('-') and re.match(r'[a-z]', x):
            head = re.search(r'([A-Za-z]+)-$', t)
            tail = re.match(r'([a-z]+)', x)
            whole = (head.group(1) + tail.group(1)).lower() if head and tail else ''
            t = t[:-1] + x if whole and known[whole] > known.get(f'{head.group(1).lower()}-{tail.group(1)}', 0) and known[whole] >= 2 else t + x
        else:
            t = (t + ' ' + x) if t else x
    return t

# ── per question ───────────────────────────────────────────────────────────
doc = pymupdf.open(SRC)
pm = json.load(open(f'{WORK}/pagemap.json'))
page_q = {int(k): v for k, v in pm['page_q'].items()}
by_q = collections.defaultdict(list)
for p, q in sorted(page_q.items()):
    if q:
        by_q[q].append(p)

# Every OCR word of the bank, for de-hyphenation and the report.
known = collections.Counter()
for p in page_q:
    for w in load_words(p):
        for tok in re.findall(r"[A-Za-z][A-Za-z'-]*[A-Za-z]", w['text']):
            known[tok.lower()] += 1

def page_events(p, first=False):
    """One page -> [(kind, ...)] top to bottom: text lines and figures."""
    img = Image.open(f'{WORK}/pages/pg-{p:03d}.jpg').convert('RGB')
    W, H = img.size
    words = load_words(p)
    lines = group_lines(words)
    y_pct = next((l['y0'] for l in lines if CHOICE_START.match(l['text']) and PCT_END.search(l['text'])), None)
    y_expl = next((l['y1'] for l in lines if re.match(r'^\W*Explanation\W*$', l['text'])), None)
    if y_pct is not None:
        zones = [(0, y_pct)] + ([(y_expl, H)] if y_expl is not None else [])
    elif y_expl is not None:
        zones = [(y_expl, H)]
    else:
        zones = [(0, H)]
    figs = []
    dfrom = y_expl if y_expl is not None else (None if (first or y_pct is not None) else 0)
    for b in find_figures(img, words, zones, dfrom):
        inside = [l for l in lines if in_box(dict(x0=l['x0'], x1=l['x1'], y0=l['y0'], y1=l['y1']), b)]
        if sum(1 for l in inside if CHOICE_START.match(l['text'])) >= 2:
            continue   # the bordered box around unanswered choices
        if any(re.search(r'Answered correctly|Time Spent|Correct answer', l['text']) for l in inside):
            continue
        figs.append(b)
    right_edge = max([l['x1'] for l in lines] or [W])
    body = [w for w in words if not any(in_box(w, b) for b in figs)]
    a = np.asarray(img).astype(int)
    # green ticks sit in the left margin, beside the right answer
    strip = a[:, 6:52]
    gm = (strip[..., 1] - strip[..., 0] > 5) & (strip[..., 1] - strip[..., 2] > 5) & (strip.sum(axis=2) < 720)
    glab, gn = ndimage.label(ndimage.binary_dilation(gm, iterations=2))
    ticks = []
    for i, sl in enumerate(ndimage.find_objects(glab), 1):
        n = int((gm[sl] & (glab[sl] == i)).sum())
        if n >= 10:
            ticks.append(((sl[0].start + sl[0].stop) / 2, n))
    ev = []
    for l in group_lines(body):
        if JUNK_LINE.match(l['text']):
            continue
        green = 0
        if PCT_ANY.search(l['text']):
            cy_ = (l['y0'] + l['y1']) / 2
            green = sum(n for y, n in ticks if abs(y - cy_) <= 13)
        ev.append(dict(kind='line', y=l['y0'], l=l, green=green, right=right_edge))
    for b in figs:
        b = split_repeat(img, b)
        ev.append(dict(kind='fig', y=b[1], data=crop(img, b), top=b[1] < 25, bottom=b[3] > H - 25, x0=b[0], x1=b[2]))
    ev.sort(key=lambda e: e['y'])
    return ev

def paragraphs(lines):
    """Lines -> paragraph strings. A line reaching the right margin runs on; a
    short one (lab values, a paragraph's end) ends its paragraph."""
    out, cur, prev = [], [], None
    for e in lines:
        l = e['l']
        if prev is not None:
            pl = prev['l']
            gap = l['y0'] - pl['y1'] if l['y0'] > pl['y0'] else 99
            lh = max(8, pl['y1'] - pl['y0'])
            if gap > lh * 0.9 or pl['x1'] < prev['right'] * 0.85:
                out.append(cur); cur = []
        cur.append(e)
        prev = e
    if cur:
        out.append(cur)
    return [join_lines([e['l']['text'] for e in p], known) for p in out]

items, report = [], []
QMAX = int(os.environ.get('QMAX', '0'))
for qn in sorted(by_q):
    if QMAX and qn > QMAX:
        break
    pages = by_q[qn]
    events = []
    for p in pages:
        ev = page_events(p, p == pages[0])
        prev = events[-1] if events else None
        first = ev[0] if ev else None
        if prev and first and prev['kind'] == 'fig' and first['kind'] == 'fig' and prev['bottom'] and first['top'] \
                and abs(prev['x0'] - first['x0']) < 40:
            A = Image.open(io.BytesIO(base64.b64decode(prev['data'].split(',', 1)[1])))
            B = Image.open(io.BytesIO(base64.b64decode(first['data'].split(',', 1)[1])))
            x0 = min(prev['x0'], first['x0'])
            C = Image.new('RGB', (max(prev['x1'], first['x1']) - x0 + 4, A.height + B.height), 'white')
            C.paste(A, (prev['x0'] - x0, 0)); C.paste(B, (first['x0'] - x0, A.height))
            prev['x1'] = max(prev['x1'], first['x1']); prev['x0'] = x0
            buf = io.BytesIO(); C.save(buf, 'JPEG', quality=86)
            prev['data'] = 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()
            prev['bottom'] = first['bottom']
            ev = ev[1:]
        events += ev
    state = 'pre'
    stem_seq, expl_seq, choices = [], [], []
    pending = []
    def flush(target):
        if pending:
            for t in paragraphs(pending):
                target.append(('p', t))
            pending.clear()
    skipping_unanswered = False
    stats_pct = []
    stats_seen = False
    for i, e in enumerate(events):
        if e['kind'] == 'fig':
            if state == 'pre':
                flush(stem_seq); stem_seq.append(('fig', e['data'])); skipping_unanswered = False
            elif state == 'expl':
                flush(expl_seq); expl_seq.append(('fig', e['data']))
            continue
        t = e['l']['text']
        if state == 'pre':
            m = CHOICE_START.match(t) or (PCT_ANY.search(t) and re.match(r'^\W{0,6}\w?\W{0,3}[A-J]?\W', t))
            if m:
                # an answered choice ends with its percentage (maybe on a wrapped line)
                pct_here = PCT_ANY.search(t)
                if not pct_here:
                    for f in events[i + 1:i + 4]:
                        if f['kind'] != 'line' or CHOICE_START.match(f['l']['text']):
                            break
                        if PCT_ANY.search(f['l']['text']):
                            pct_here = True; break
                if pct_here:
                    flush(stem_seq); state = 'choices'
                    # fall through: this line is the first answered choice
                else:
                    flush(stem_seq); skipping_unanswered = True
                    continue
            elif skipping_unanswered and len(t) < 90 and not re.search(r'[.?:]$', t):
                continue
            else:
                skipping_unanswered = False
                pending.append(e)
                continue
        if state == 'choices':
            if re.match(r'^\W*Exp[a-z]{0,3}nat[a-z]{0,4}\W*$', t) or (len(t) < 25 and re.search(r'Explanat', t)):
                state = 'expl'; continue
            mm = re.search(r'Answered correctly', t)
            sp = re.search(r'(\d{1,3})\s*%', t)
            if not re.search(r'\(\s*[\dBOSIl]{1,3}\s*%\s*\)', t) and (mm or re.search(r'^\W*(In)?correct\W*$|Correct answer|Time Spent|\bsecs\b|Version|[Aa]nswered|corr?ectly', t)):
                stats_seen = True
                if sp and not stats_pct:
                    stats_pct.append(int(sp.group(1)))
                continue
            if (stats_seen or len(choices) >= 3) and len(t) > 70 and not PCT_ANY.search(t):
                # prose after the answer box: the explanation has begun (its heading was lost)
                state = 'expl'
                pending.append(e)
                continue
            if stats_seen:
                continue
            pm_ = PCT_ANY.search(t)
            if pm_ and len(choices) < 10:
                body_ = t[:pm_.start()]
                m = CHOICE_START.match(body_ + ' ')
                if m:
                    body_ = m.group(2)
                else:
                    body_ = re.sub(r'^[^A-Za-z0-9]*(?:[A-Za-z©@]\W{0,2}\s)?', '', body_)
                if choices and not choices[-1]['done']:
                    choices[-1]['text'] += ' ' + body_
                    choices[-1]['last'] = e['l']
                    choices[-1].update(pct=pnum(pm_), done=True, green=max(choices[-1]['green'], e['green']))
                else:
                    choices.append(dict(text=body_.strip(), pct=pnum(pm_), green=e['green'], done=True, last=e['l']))
                continue
            if CHOICE_START.match(t) and (not choices or choices[-1]['done']):
                choices.append(dict(text=CHOICE_START.match(t).group(2), green=e['green'], done=False, last=e['l']))
                continue
            prev_l = choices[-1]['last'] if choices else None
            if prev_l and len(t) < 70 and not re.search(r'\d+\s*%', t) and 0 <= e['l']['y0'] - prev_l['y1'] < 10 and e['l']['x0'] > 50:
                c = choices[-1]   # a wrapped choice
                c['text'] += ' ' + t
                c['last'] = e['l']
            continue
        if state == 'expl':
            if re.match(r'^\W*Explanation\W*$', t):
                continue
            if re.match(r'^\W*References\W*$', t) or re.search(r'Subject\W+System\W+Topic', t):
                state = 'done'; continue
            pending.append(e)
    flush(expl_seq if state in ('expl', 'done') else stem_seq)

    probs = []
    for i, c in enumerate(choices):
        c['letter'] = chr(65 + i)
        c['text'] = re.sub(r'\s+', ' ', c['text']).strip()
        if len(re.sub(r'[^A-Za-z0-9]', '', c['text'])) <= 2:
            c['text'] = c['letter']   # picture labels: the choice is the letter itself
    if len(choices) < 3:
        probs.append(f'only {len(choices)} choices')
    if any(not c['done'] for c in choices):
        probs.append('a choice has no percentage')
    ranked = sorted(choices, key=lambda c: -c['green'])
    correct = None
    if ranked and ranked[0]['green'] >= 8 and (len(ranked) < 2 or ranked[0]['green'] >= 1.5 * ranked[1]['green']):
        correct = ranked[0]['letter']
    by_pct = [c['letter'] for c in choices if stats_pct and c.get('pct') == stats_pct[0]]
    if not correct and len(by_pct) == 1:
        correct = by_pct[0]
        probs.append('answer from the answered-correctly %, no tick seen')
    if not correct:
        probs.append('no correct answer found')
    pct = next((c.get('pct') for c in choices if c['letter'] == correct), None)
    stem, stem_imgs, seen = [], [], {}
    for kind, v in stem_seq:
        if kind == 'fig':
            stem_imgs.append(v); continue
        t = fix_text(v)
        k = re.sub(r'\W+', '', t.lower())
        if len(k) < 3:
            continue
        if k in seen:
            continue   # the question line repeats under an exhibit
        seen[k] = 1
        stem.append(t)
    expl, expl_imgs, seen = [], [], {}
    restarted = False
    for kind, v in expl_seq:
        if kind == 'fig':
            expl_imgs.append({'image': v, 'pos': len(expl), 'late': restarted}); continue
        t = fix_text(v)
        k = re.sub(r'\W+', '', t.lower())
        if len(k) < 3:
            continue
        if k in seen:
            expl[seen[k]] = t   # the summary box repeats its paragraph; the plain copy reads better
            if not restarted:
                # everything shown so far was the PDF's truncated first copy:
                # its figures come again, whole, in the full copy
                restarted = True
                expl_imgs = [e for e in expl_imgs if e.get('late')]
                for e in expl_imgs: pass
            continue
        t = re.sub(r'^\W{0,2}\(?(Choices?\s+[A-J](?:(?:,\s*|\s+and\s+|\s*&\s*)[A-J])*)\)\s*', lambda m: f'**({m.group(1)})** ', t)
        mm = re.match(r'^Educational objective\W*(.*)$', t, re.I)
        if mm:
            seen[k] = len(expl); expl.append('**Educational objective:**')
            if mm.group(1):
                expl.append(mm.group(1))
            continue
        seen[k] = len(expl)
        expl.append(t)
    keep = set(dedupe_figs([e['image'] for e in expl_imgs]))
    expl_imgs = [{'image': e['image'], 'pos': e['pos']} for e in expl_imgs if e['image'] in keep]
    stem_imgs = dedupe_figs(stem_imgs)
    if len(stem) == 0 or sum(len(x) for x in stem) < 60:
        probs.append('short stem')
    if len(expl) < 2:
        probs.append('short explanation')
    if probs:
        report.append(f'Q{qn} (pages {pages[0] + 1}-{pages[-1] + 1}): ' + '; '.join(probs))
    items.append(dict(
        n=qn, question='\n'.join(stem), choices=[fix_text(c['text']) for c in choices], correct=correct or 'A', pct=pct,
        explanation='\n'.join(expl), stem_images=stem_imgs, explanation_images=expl_imgs, problems=probs,
    ))

json.dump(items, open(f'{WORK}/questions-{CODE.lower()}.json', 'w'))
print(f'{len(items)} questions, {sum(len(i["stem_images"]) for i in items)} stem figures, '
      f'{sum(len(i["explanation_images"]) for i in items)} explanation figures, {len(report)} flagged')
open(f'{WORK}/report-{CODE.lower()}.txt', 'w').write('\n'.join(report))
print('\n'.join(report[:40]))
