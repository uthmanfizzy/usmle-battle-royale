#!/usr/bin/env python3
"""Medworld Original from a text-layer "Questions with Answers and Explanations"
PDF (real text, embedded images; unlike the screenshot exports parse.py reads).

    python3 tools/medworld/parse_text.py SOURCE.pdf CODE

Writes work/<code>/questions.json: per question the stem, choices, correct
letter, % correct, explanation (one paragraph per line, **bold** kept from the
PDF fonts) and its images (JPEG data URLs) with the paragraph gap they sit at.
Content stays in the gitignored work/ folder."""
import base64, io, json, os, re, sys
import numpy as np
import pymupdf
from PIL import Image

SRC, CODE = sys.argv[1], sys.argv[2].lower()
WORK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work', CODE)
os.makedirs(WORK, exist_ok=True)
doc = pymupdf.open(SRC)

def enc(raw):
    im = Image.open(io.BytesIO(raw))
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
    im = im.convert('RGB')
    if im.width > 1000:
        im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=84, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode(), im

def line_text(l):
    """Text of one PDF line with bold spans wrapped in ** (merged across spans)."""
    out = ''
    for s in l['spans']:
        t = s['text']
        if not t: continue
        bold = 'Bold' in s['font'] or (s['flags'] & 16)
        if bold and t.strip():
            lead = t[:len(t) - len(t.lstrip())]; trail = t[len(t.rstrip()):]
            if out.endswith('**') and not out.endswith('\\**'):
                out = out[:-2] + lead + t.strip() + '**' + trail if not lead else out + lead + '**' + t.strip() + '**' + trail
            else:
                out += lead + '**' + t.strip() + '**' + trail
        else:
            out += t
    out = re.sub(r'\*\*(\s*)\*\*', r'\1', out)
    return out

# Flatten the document into a stream of ('text', lines, page, bbox) / ('img', picture, page, bbox).
# Figures are often stored as several tiles with their labels as separate text,
# so touching image boxes are merged and the region is rendered from the page.
def edge_ink(page, box, which):
    """Ink fraction of the first/last pixel rows of a region (a cut figure has ink at the cut)."""
    r = pymupdf.Rect(box)
    r = pymupdf.Rect(r.x0, r.y1 - 1.2, r.x1, r.y1) if which == 'bottom' else pymupdf.Rect(r.x0, r.y0, r.x1, r.y0 + 1.2)
    pix = page.get_pixmap(clip=r, dpi=150, colorspace=pymupdf.csGRAY)
    a = np.frombuffer(pix.samples, dtype=np.uint8)
    return (a < 200).mean() if a.size else 0

def merge(boxes, gap=6):
    """boxes: [x0,y0,x1,y1,kind]. Inline figures ('fig') come cut into row strips
    6pt apart: rejoin stacked strips. Anything overlapping or side by side joins too.
    Viewport captures ('view', fixed 1000x419) stay whole and separate."""
    boxes = sorted([list(b) for b in boxes], key=lambda b: b[1])
    changed = True
    while changed:
        changed = False
        for i in range(len(boxes)):
            for j in range(len(boxes)):
                if i == j: continue
                a, b = boxes[i], boxes[j]
                xo = a[0] < b[2] and b[0] < a[2]; yo = a[1] < b[3] and b[1] < a[3]
                same = a[4] == b[4]
                side = same and yo and a[0] - gap <= b[2] and b[0] - gap <= a[2]
                stack = a[4] == b[4] == 'fig' and xo and 0 <= b[1] - a[3] <= 10
                if side or stack or (xo and yo and same):
                    boxes[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]), a[4]]
                    del boxes[j]; changed = True; break
            if changed: break
    return boxes

def inside(t, f):
    ix = max(0, min(t[2], f[2]) - max(t[0], f[0])); iy = max(0, min(t[3], f[3]) - max(t[1], f[1]))
    area = (t[2] - t[0]) * (t[3] - t[1]) or 1
    return ix * iy / area > 0.6

stream = []
for pno, page in enumerate(doc):
    H = page.rect.height
    blocks = page.get_text('dict')['blocks']
    parts = []
    for b in blocks:
        if b['type'] != 1 or b['bbox'][1] > H - 40: continue
        w = b['bbox'][2] - b['bbox'][0]
        view = (b['width'], b['height']) in ((1000, 419), (1000, 420)) or b['width'] / max(w, 1) > 1.9
        parts.append(list(b['bbox']) + ['view' if view else 'fig'])
    figs = merge(parts, gap=10)
    figs = [f for f in figs if f[2] - f[0] >= 25 and f[3] - f[1] >= 15]
    els = []
    for f in figs:
        r = pymupdf.Rect(f[:4]) & page.rect
        pix = page.get_pixmap(clip=r, dpi=200)
        els.append((f[1], 'img', (pix.tobytes('png'), f[4]), f[:4]))
    for b in blocks:
        if b['type'] == 1 or b['bbox'][1] > H - 40: continue
        if any(inside(b['bbox'], f[:4]) for f in figs): continue      # a label drawn on a figure
        lines = [line_text(l) for l in b['lines']]
        plain = [''.join(sp['text'] for sp in l['spans']) for l in b['lines']]
        els.append((b['bbox'][1], 'text', list(zip(lines, plain)), b['bbox']))
    for y, kind, data, bbox in sorted(els, key=lambda e: e[0]):
        stream.append((kind, data, pno, bbox))

def strip_bold(t): return t.replace('**', '')

items, cur = [], None
for kind, data, pno, bbox in stream:
    if kind == 'text':
        first = data[0][1].strip()
        m = re.fullmatch(r'Question (\d+)', first)
        if m:
            cur = dict(n=int(m.group(1)), stem=[], choices=[], correct=None, pct=None, expl=[], imgs=[], stem_imgs=[], state='stem', page=pno)
            items.append(cur); data = data[1:]
            if not data: continue
        if cur is None: continue
        for rich, plain in data:
            p = plain.strip()
            if not p: continue
            st = cur['state']
            cm = re.match(r'^([A-J])\.\s+(.*?)\s*(?:\((\d+)%\))?\s*(✔|✓)?\s*$', p)
            if st == 'choices' and p == 'Explanation':
                cur['state'] = 'expl'; cur['newpara'] = True; continue
            if st in ('stem', 'choices') and re.match(r'^[A-J]\.\s', p):
                cur['state'] = 'choices'
                if cm:
                    cur['choices'].append(cm.group(2))
                    if cm.group(4): cur['tick'] = cm.group(1)
                else:
                    cur['choices'].append(re.sub(r'^[A-J]\.\s+', '', p))
                continue
            if st == 'choices' and cur['choices'] and not p.startswith('Correct answer'):
                # wrapped choice line
                mm = re.match(r'^(.*?)\s*(?:\((\d+)%\))?\s*(✔|✓)\s*$', p) or re.match(r'^(.*?)\s*\((\d+)%\)\s*()$', p)
                if mm:
                    cur['choices'][-1] += ' ' + mm.group(1)
                    if mm.group(3): cur['tick'] = 'ABCDEFGHIJ'[len(cur['choices']) - 1]
                else:
                    cur['choices'][-1] += ' ' + p
                continue
            ca = re.match(r'^Correct answer:\s*([A-J])\s*\((\d+)% answered', p)
            if ca:
                if st == 'stem' and cur['stem_imgs']: cur['choice_img'] = cur['stem_imgs'].pop()
                cur['correct'], cur['pct'], cur['state'] = ca.group(1), int(ca.group(2)), 'post'; continue
            if p == 'Explanation' and st in ('post', 'choices', 'stem'):
                cur['state'] = 'expl'; cur['newpara'] = True; continue
            if re.fullmatch(r'References?', p):
                cur['state'] = 'refs'; continue
            if st == 'refs': continue
            if st == 'stem':
                if re.match(r'^Correct answer:\s*([A-J])\s*$', p):
                    cur['correct'] = p[-1]; cur['state'] = 'post'
                    if cur['stem_imgs']: cur['choice_img'] = cur['stem_imgs'].pop()
                    continue
                cur['stem'].append(p); continue
            if st == 'expl':
                if cur.get('newpara') or re.match(r'^(•|\(Choices?\s+[A-J]|Educational objective)', p) or not cur['expl']:
                    cur['expl'].append(rich.strip()); cur['newpara'] = False
                else:
                    cur['expl'][-1] = cur['expl'][-1] + ' ' + rich.strip()
        if cur and cur['state'] == 'expl':
            last = cur['expl'][-1] if cur['expl'] else ''
            # a block ending a page mid-sentence continues on the next page
            cur['newpara'] = not (bbox[3] > doc[pno].rect.height - 90 and not re.search(r'[.:?)]\**$', last))
    else:
        if cur is None: continue
        url, im = enc(data[0])
        if data[1] == 'view':
            url = 'view:' + url
        if cur['state'] in ('stem', 'choices'):
            cur['stem_imgs'].append(url)
        elif cur['state'] == 'expl':
            cur['imgs'].append({'image': url, 'pos': len(cur['expl']), 'w': im.width, 'h': im.height}); cur['newpara'] = True

from PIL import ImageFilter
from numpy.lib.stride_tricks import sliding_window_view as swv
def pic(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('L')

def zoomed_in(A, B, W=160):
    """Best correlation of picture A shrunk to any scale inside picture B."""
    k = W / B.width
    Bv = np.asarray(B.resize((W, max(8, int(B.height * k)))).filter(ImageFilter.GaussianBlur(0.8))).astype(float)
    best = -1
    for f in np.arange(0.12, 1.001, 0.04):
        w = int(W * f); h = int(A.height * w / A.width)
        if h < 8 or w < 8 or h > Bv.shape[0] or w > Bv.shape[1]: continue
        T = np.asarray(A.resize((w, h)).filter(ImageFilter.GaussianBlur(0.8))).astype(float)
        if T.std() < 10: continue
        T -= T.mean(); V = swv(Bv, (h, w)); Vm = V - V.mean(axis=(2, 3), keepdims=True)
        c = ((Vm * T).sum(axis=(2, 3)) / (np.sqrt((Vm * Vm).sum(axis=(2, 3))) * np.sqrt((T * T).sum()) + 1e-9)).max()
        best = max(best, c)
    return best

def drop_copies(urls):
    """The export shows zoomed, cut-off copies of a figure before the whole one."""
    pics = [pic(u) for u in urls]
    drop = set()
    for i, A in enumerate(pics):
        for j, B in enumerate(pics):
            if i == j or j in drop: continue
            if zoomed_in(A, B) >= 0.88 and not (zoomed_in(B, A) >= 0.88 and j > i):
                drop.add(i); break
    return drop

out = []
for q in items:
    allu = q['stem_imgs'] + [e['image'] for e in q['imgs']]
    drop = drop_copies(allu) if len(allu) > 1 and not os.environ.get('RAW') else set()
    ns = len(q['stem_imgs'])
    q['dropped'] = len(drop)
    q['stem_imgs'] = [u for k, u in enumerate(q['stem_imgs']) if k not in drop]
    q['imgs'] = [e for k, e in enumerate(q['imgs']) if k + ns not in drop]
    expl = []
    for t in q['expl']:
        t = re.sub(r'\s+', ' ', t).strip()
        t = re.sub(r'^\*\*\((Choices?[^)]*)\)\*\*', r'**(\1)**', t)
        t = re.sub(r'^\((Choices?\s+[A-J][^)]*)\)', r'**(\1)**', t)
        t = re.sub(r'^•\s*', '• ', t)
        if re.fullmatch(r'\**Educational objective:?\**', t): t = '**Educational objective:**'
        expl.append(t)
    stem = '\n'.join(q['stem'])
    out.append(dict(n=q['n'], question=stem, choices=q['choices'], correct=q['correct'], tick=q.get('tick'), pct=q['pct'],
                    explanation='\n'.join(expl), stem_images=q['stem_imgs'], explanation_images=q['imgs'], page=q['page'], choice_img=q.get('choice_img')))
for q in out:
    if not q['correct'] and q['tick']: q['correct'] = q['tick']
json.dump(out, open(f"{WORK}/{'raw' if os.environ.get('RAW') else 'questions'}.json", 'w'))
bad = [q['n'] for q in out if len(q['choices']) < 3 or not q['correct'] or (q['tick'] and q['tick'] != q['correct']) or not q['explanation']]
print(len(out), 'questions;', sum(len(q['explanation_images']) for q in out), 'expl images;',
      sum(len(q['stem_images']) for q in out), 'stem images; check:', bad)
