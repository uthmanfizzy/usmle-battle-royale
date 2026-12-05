"""Build a Medworld Original import pack from parse_text.py output
(work/<code>/questions.json + work/<code>/overrides.json, both local only).

usage: python3 build_text.py RH "Rheumatology, Orthopedics & Sports" rheumatology"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
CODE, NAME, CATEGORY = sys.argv[1], sys.argv[2], sys.argv[3]
WORK = f'{ROOT}/work/{CODE.lower()}'
items = json.load(open(f'{WORK}/questions.json'))
ov = json.load(open(f'{WORK}/overrides.json')) if os.path.exists(f'{WORK}/overrides.json') else {}
L = 'ABCDEFGHIJ'
EXHIBIT = re.compile(r'exhibit|shown (?:below|in the|here)|(?:image|photograph|x-ray|radiograph|MRI|CT scan|specimen|figure) (?:is )?(?:shown|below)|depicted|labeled|marked|shown in the image', re.I)

FIXES = [(r'(?<=\w)--(?=\w)', '–'), (r'\b(phase|[Tt]ype|[Cc]lass|[Gg]rade|[Ss]tage) ll\b', r'\1 II'),
         (r'\b(phase|[Tt]ype|[Cc]lass|[Gg]rade|[Ss]tage) Ill\b', r'\1 III'), (r'\bCD([48])- (?=[Tt][ -]|cells)', r'CD\1+ '),
         (r'\bll\b', 'II'), (r' +([,.;:])', r'\1'), (r'\s{2,}', ' ')]
def fix(t):
    t = t.replace('\xa0', ' ')
    for a, b in FIXES: t = re.sub(a, b, t)
    return t.strip()

images, out, skipped = {}, [], []
for q in items:
    n = str(q['n'])
    rc = ov.get('replace_choices', {}).get(n)
    choices, correct, pct = q['choices'], q['correct'], q['pct']
    if rc: choices, correct, pct = rc['choices'], rc['correct'], rc.get('pct', pct)
    for k, v in ov.get('choice_fix', {}).get(n, {}).items(): choices[L.index(k)] = v
    choices = [fix(c) for c in choices]
    if len(choices) < 3 or not correct or L.index(correct) >= len(choices) or not q['explanation']:
        skipped.append(q['n']); continue
    stem = [fix(l) for l in q['question'].split('\n') if l.strip()]
    qs = [i for i, l in enumerate(stem) if l.rstrip().endswith('?')]
    if qs: stem = stem[:qs[-1] + 1]          # drop stray text the export leaves after the question
    # rejoin hard-wrapped stem lines (a wrapped line runs near the full width); lab rows stay separate
    joined, prev = [], 0
    for l in stem:
        if joined and prev >= 80:
            joined[-1] += ' ' + l
        else:
            joined.append(l)
        prev = len(l)
    stem = joined
    if rc and rc.get('columns'): stem.append('Columns: ' + rc['columns'])
    # The export files a stem's exhibit under the explanation. When the stem
    # points at a picture and has none, its first capture there is the exhibit.
    ex_imgs = list(q['explanation_images'])
    stem_imgs = list(q['stem_images'])
    if not stem_imgs and EXHIBIT.search(' '.join(stem)):
        first = next((e for e in ex_imgs if e.get('view') and e['pos'] == 0), None)
        if first:
            stem_imgs.append(first['image']); ex_imgs.remove(first)
    qid = f'MW{CODE}-{int(n):03d}'
    skeys = []
    for u in stem_imgs:
        k = f'{qid}-s{len(skeys) + 1}'; images[k] = u; skeys.append(k)
    eimgs = []
    for e in ex_imgs:
        k = f'{qid}-e{len(eimgs) + 1}'; images[k] = e['image']; eimgs.append({'image': k, 'pos': e['pos']})
    it = {'question_id': qid, 'question': '\n'.join(stem), 'choices': choices, 'correct': correct,
          'category': CATEGORY, 'difficulty': 'hard' if pct is not None and pct < 45 else 'easy',
          'explanation': '\n'.join(fix(l) for l in q['explanation'].split('\n')), 'game_modes': ['uworld_adventure']}
    if skeys: it['image'] = skeys[0]
    if len(skeys) > 1: it['stem_images'] = skeys
    if eimgs: it['explanation_images'] = eimgs
    out.append(it)

os.makedirs(f'{ROOT}/out', exist_ok=True)
path = f'{ROOT}/out/medworld-{CODE.lower()}-pack.json'
json.dump({'format': 'question-bank-pack', 'tag': 'uworld_adventure', 'name': f'Medworld — {NAME}', 'images': images, 'items': out},
          open(path, 'w'), ensure_ascii=False)
print(f'{len(out)} questions, {len(images)} images, skipped {skipped}, {os.path.getsize(path) / 1e6:.1f} MB -> {path}')
