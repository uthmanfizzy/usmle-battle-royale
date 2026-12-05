"""Second pass over work/questions-<code>.json: drop the PDF's truncated
viewport copies of explanation figures, rule-line strips and screenshots of
the answer form. Writes work/clean-<code>.json."""
import base64, io, json, re, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter
from numpy.lib.stride_tricks import sliding_window_view as swv

WORK = __file__.rsplit('/', 1)[0] + '/work'
CODE = sys.argv[1].lower()

def load(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')

def trim(im):
    a = np.asarray(im).astype(int)
    ink = (a.min(axis=2) < 215) & ~(a[..., 2] - a[..., 0] > 40)
    ink[ink.mean(axis=1) > 0.5, :] = False
    ink[:, ink.mean(axis=0) > 0.5] = False
    if ink.sum() < 150: return None
    ys, xs = np.where(ink)
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))

_ocr = {}
def words(u):
    if u not in _ocr:
        buf = io.BytesIO(); im = load(u); im.resize((im.width * 2, im.height * 2)).save(buf, 'PNG')
        out = subprocess.run(['tesseract', 'stdin', 'stdout', '--psm', '3'], input=buf.getvalue(),
                             capture_output=True).stdout.decode('utf8', 'ignore')
        _ocr[u] = [w.lower() for w in re.findall(r'[A-Za-z]{3,}', out)]
    return _ocr[u]

def ncc(A, B, W=140):
    A, B = A.convert('L'), B.convert('L')
    k = W / B.width
    B = np.asarray(B.resize((W, max(8, int(B.height * k)))).filter(ImageFilter.GaussianBlur(1))).astype(float)
    best = -1
    for f in np.arange(0.45, 1.01, 0.05):
        w = int(W * f); h = int(A.height * w / A.width)
        if h < 10 or h > B.shape[0] or w > B.shape[1]: continue
        T = np.asarray(A.resize((w, h)).filter(ImageFilter.GaussianBlur(1))).astype(float)
        if T.std() < 12: continue
        T -= T.mean(); V = swv(B, (h, w))[::2, ::2]; Vm = V - V.mean(axis=(2, 3), keepdims=True)
        c = ((Vm * T).sum(axis=(2, 3)) / (np.sqrt((Vm * Vm).sum(axis=(2, 3))) * np.sqrt((T * T).sum()) + 1e-9)).max()
        best = max(best, c)
    return best

def is_copy(u, others):
    """u is a truncated copy of one of `others`."""
    wu = words(u)
    if len(wu) >= 3:
        for o in others:
            wo = set(words(o))
            if sum(w in wo for w in wu) >= 0.75 * len(wu) and len(words(o)) > len(wu) * 0.9:
                return True
        return False
    tu = trim(load(u))
    return any(ncc(tu, trim(load(o))) >= 0.85 for o in others if trim(load(o)))

items = json.load(open(f'{WORK}/questions-{CODE}.json'))
dropped = 0
for q in items:
    st = []
    for u in q['stem_images']:
        t = trim(load(u))
        if t is None or t.height < 25 or 'submit' in words(u): dropped += 1; continue
        st.append(u)
    q['stem_images'] = st
    ex = [e for e in q['explanation_images'] if (lambda t: t is not None and t.height >= 25)(trim(load(e['image'])))]
    dropped += len(q['explanation_images']) - len(ex)
    keep = []
    for i, e in enumerate(ex):
        later = [o['image'] for o in ex[i + 1:]] + ([] if i else st)
        if e['pos'] <= 1 and later and is_copy(e['image'], later):
            dropped += 1; continue
        keep.append(e)
    q['explanation_images'] = keep
json.dump(items, open(f'{WORK}/clean-{CODE}.json', 'w'))
print('dropped', dropped, 'kept', sum(len(q['stem_images']) + len(q['explanation_images']) for q in items))
