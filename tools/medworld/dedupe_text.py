"""work/<code>/raw.json -> work/<code>/questions.json: drop the export's viewport
captures (fixed 1000x419 frames, marked 'view:') that only repeat a figure,
zoomed and cut off, or that show the exam's timer bar. usage: dedupe_text.py CODE"""
import base64, io, json, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter
from numpy.lib.stride_tricks import sliding_window_view as swv

WORK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work', sys.argv[1].lower())

def pic(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',', 1)[1]))).convert('RGB')

def zoomed_in(A, B, W=200):
    A, B = A.convert('L'), B.convert('L')
    k = W / B.width
    Bv = np.asarray(B.resize((W, max(8, int(B.height * k)))).filter(ImageFilter.GaussianBlur(0.8))).astype(float)
    best = -1
    for f in np.arange(0.15, 1.001, 0.025):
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
    a = np.asarray(im).astype(int)
    blue = (a[..., 2] - a[..., 0] > 60) & (a[..., 2] > 100)
    return (blue.mean(axis=1) > 0.5).sum() >= 4

def one(q):
    urls = q['stem_images'] + [e['image'] for e in q['explanation_images']]
    pics = [pic(u) for u in urls]
    views = [u.startswith('view:') for u in urls]
    drop = set()
    for i, A in enumerate(pics):
        if not views[i]: continue
        if timer_bar(A): drop.add(i); continue
        tA = trim(A)
        if tA is None or tA.height < 30: drop.add(i); continue
        for j, B in enumerate(pics):
            if j == i or j in drop: continue
            if not views[j] and zoomed_in(tA, trim(B) or B) >= 0.85:
                drop.add(i); break
            if views[j] and j < i and zoomed_in(tA, trim(B) or B) >= 0.95:   # the same capture twice
                drop.add(i); break
    ns = len(q['stem_images'])
    strip = lambda u: u.split(':', 1)[1] if u.startswith('view:') else u
    q['stem_images'] = [strip(u) for k, u in enumerate(q['stem_images']) if k not in drop]
    q['explanation_images'] = [dict(e, image=strip(e['image'])) for k, e in enumerate(q['explanation_images']) if k + ns not in drop]
    q['dropped'] = len(drop)
    return q

if __name__ == '__main__':
    items = json.load(open(f'{WORK}/raw.json'))
    with Pool(4) as p: items = p.map(one, items, chunksize=1)
    json.dump(items, open(f'{WORK}/questions.json', 'w'))
    print('dropped', sum(q['dropped'] for q in items), 'kept', sum(len(q['stem_images']) + len(q['explanation_images']) for q in items))
