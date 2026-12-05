"""work/<code>/raw.json -> work/<code>/questions.json. The export holds each figure
twice: whole, as a fixed 1000x419 capture (marked 'view:'), and as zoomed,
cut-off strips of it inline. Drop the strips, rule-thin slivers and captures of
the exam's timer bar. usage: dedupe_text.py CODE"""
import base64, io, json, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter
from numpy.lib.stride_tricks import sliding_window_view as swv

WORK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work', sys.argv[1].lower())

def pic(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',', 1)[1]))).convert('RGB')

def zoomed_in(A, B, W=200, fmin=0.12):
    A, B = A.convert('L'), B.convert('L')
    k = W / B.width
    Bv = np.asarray(B.resize((W, max(8, int(B.height * k)))).filter(ImageFilter.GaussianBlur(0.8))).astype(float)
    best = -1
    for f in np.arange(fmin, 1.001, 0.04):
        w = int(W * f); h = int(A.height * w / A.width)
        if h < 10 or w < 10 or h > Bv.shape[0] or w > Bv.shape[1]: continue
        T = np.asarray(A.resize((w, h)).filter(ImageFilter.GaussianBlur(0.8))).astype(float)
        if T.std() < 10: continue
        T -= T.mean(); V = swv(Bv, (h, w))[::2, ::2]; Vm = V - V.mean(axis=(2, 3), keepdims=True)
        c = ((Vm * T).sum(axis=(2, 3)) / (np.sqrt((Vm * Vm).sum(axis=(2, 3))) * np.sqrt((T * T).sum()) + 1e-9)).max()
        best = max(best, c)
    return best

def trim(im):
    a = np.asarray(im.convert('L'))
    ys, xs = np.where(a < 235)
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)) if len(ys) > 50 else None

def timer_bar(im):
    """The exam's blue "Block Time Elapsed" bar: a band of solid blue rows (a
    photo with a blue background has far more blue rows than a bar)."""
    a = np.asarray(im).astype(int)
    blue = (a[..., 2] - a[..., 0] > 60) & (a[..., 2] > 100)
    rows = (blue.mean(axis=1) > 0.3).sum()
    return 4 <= rows <= 40

def stitch(a_url, b_url):
    A, B = pic(a_url.split(':', 1)[1] if a_url.startswith('view:') else a_url), pic(b_url)
    W = max(A.width, B.width)
    out = Image.new('RGB', (W, A.height + B.height), 'white')
    out.paste(A, (0, 0)); out.paste(B, (0, A.height))
    buf = io.BytesIO(); out.save(buf, 'JPEG', quality=84, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

def one(q):
    # A table running over a page break arrives as two inline pieces in a row.
    ex = []
    for e in q['explanation_images']:
        if ex and ex[-1]['pos'] == e['pos'] and not ex[-1]['image'].startswith('view:') and not e['image'].startswith('view:'):
            a, b = pic(ex[-1]['image']), pic(e['image'])
            if abs(a.width - b.width) <= 0.04 * max(a.width, b.width) and min(a.width, b.width) > 600:
                ex[-1] = dict(ex[-1], image=stitch(ex[-1]['image'], e['image'])); continue
        ex.append(e)
    q['explanation_images'] = ex
    urls = q['stem_images'] + [e['image'] for e in q['explanation_images']]
    pics = [pic(u) for u in urls]
    views = [u.startswith('view:') for u in urls]
    drop = set()
    for i, A in enumerate(pics):
        if timer_bar(A): drop.add(i); continue
        tA = trim(A)
        if tA is None or (tA.height < 70 and tA.width / tA.height > 5): drop.add(i); continue
        # a zoomed, cut-off piece of another picture in the question: keep the
        # fuller one (for an inline strip, only a capture counts as fuller)
        for j, B in enumerate(pics):
            if j == i or j in drop or (not views[i] and not views[j]): continue
            tB = trim(B) or B
            both = views[i] and views[j]     # two captures: a real zoom, judged strictly
            if zoomed_in(tA, tB, fmin=0.35 if both else 0.12) >= (0.9 if both else 0.8 if tA.height < 150 else 0.85):
                if views[i] and zoomed_in(tB, tA, fmin=0.35) >= 0.9 and j > i:
                    continue          # the same picture twice: the later copy goes
                drop.add(i); break
    ns = len(q['stem_images'])
    strip = lambda u: u.split(':', 1)[1] if u.startswith('view:') else u
    q['stem_images'] = [strip(u) for k, u in enumerate(q['stem_images']) if k not in drop]
    q['explanation_images'] = [dict(e, image=strip(e['image']), view=e['image'].startswith('view:'))
                               for k, e in enumerate(q['explanation_images']) if k + ns not in drop]
    q['dropped'] = len(drop)
    return q

if __name__ == '__main__':
    items = json.load(open(f'{WORK}/raw.json'))
    with Pool(4) as p: items = p.map(one, items, chunksize=1)
    json.dump(items, open(f'{WORK}/questions.json', 'w'))
    print('dropped', sum(q['dropped'] for q in items), 'kept', sum(len(q['stem_images']) + len(q['explanation_images']) for q in items))
