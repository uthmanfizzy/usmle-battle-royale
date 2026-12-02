#!/usr/bin/env python3
"""
MedRx: turns the "USMLE Step 1 Practice Questions" PDF into question JSON.

    pip install pymupdf
    python3 tools/medrx/parse.py path/to/USMLE_Step1_QA.pdf          # Part 1
    python3 tools/medrx/parse.py path/to/USMLE_Step1_QA_Part2.pdf 2  # Part 2

Writes (local only, gitignored: the repo is public):
    tools/medrx/work/questions.json   one entry per question (Part 2: questions-p2.json)
    tools/medrx/work/images/          the figures, re-encoded as JPEG

Each entry: { n, stem, choices[], answer, pct, explanation, stem_images[],
expl_images[{file, pos}] }. The explanation keeps the PDF's structure as the
explanation renderer reads it: one paragraph per line, the step headings in
**bold**, and the "other choices" bullets as "• ..." lines. `pos` is the line
a figure follows (0 = above the first), which is what the exam skin's
explanation_images[].pos means.

Then: node tools/medrx/build.js (subjects + the importable pack).
"""
import json, os, re, sys
import pymupdf

ROOT = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(ROOT, 'work')
IMG_DIR = os.path.join(WORK, 'images')
MAX_W = 1000  # px; figures are re-encoded no wider than this
# Per part: pages holding only blank gradient placeholders, not figures.
# Part 1: pages 170-174 (after Question 123). Part 5: 444-446 (Question 370).
SKIP_FIG_PAGES_BY_PART = {1: {170, 171, 172, 173, 174}, 2: set(), 3: set(), 4: set(), 5: {444, 445, 446}}
SKIP_FIG_PAGES = set()
PART = 1

Q_RE = re.compile(r'^Question (\d+)$')
OPT_RE = re.compile(r"^([A-J])\.(?:\s+(.*))?$")
ANS_RE = re.compile(r'^Answer:\s*([A-J?])\s*(?:\((\d+)%[^)]*\))?')
# "© ...", "Copyright © ...", "Image copyright © ...", "Image © copyright ..."
# Also "Images copyright © ..." and "... courtesy of X. Copyright © ...".
COPYRIGHT_RE = re.compile(r'^(Images?\s+)?(©|copyright\b)|copyright\s*©', re.I)
CREDIT_RE = re.compile(r'^(Image )?[Cc]ourtesy of\b|^Image (source|from)\b|^Source:', re.I)


# The PDF's text layer prints some spaces as a capital I ("hasIlead
# poisoning"), and in a handful of places a real I as a space ("EL SA").
STRAY_I = re.compile(r'(?<=[a-z,.)\]:;’”%0-9])I(?=[A-Za-z(“])')
LOST_I = [('Sc–o‘arRx', 'ScholarRx'), (' -cell', ' I-cell'), ('(EL SA)', '(ELISA)'), ('imperfecta (O )', 'imperfecta (OI)'), ('disease (A )', 'disease (AD)')]


def clean(t):
    t = STRAY_I.sub(' ', t)
    for a, b in LOST_I:
        t = t.replace(a, b)
    return re.sub(r'[ \t]{2,}', ' ', t)


def line_text(line, keep_bold):
    out = ''
    for s in line['spans']:
        t = s['text']
        bold = 'Bold' in s['font'] or (s['flags'] & 16)
        if keep_bold and bold and t.strip():
            lead = t[:len(t) - len(t.lstrip())]
            trail = t[len(t.rstrip()):]
            out += f"{lead}**{t.strip()}**{trail}"
        else:
            out += t
    return out.replace('**  **', ' ').replace('****', '')


def all_bold(line):
    spans = [s for s in line['spans'] if s['text'].strip()]
    return bool(spans) and all('Bold' in s['font'] for s in spans)


def clusters(page):
    """Image blocks that touch or nearly touch are one figure (some figures
    are stored as tiles). Returns the merged rectangles."""
    rects = [pymupdf.Rect(b['bbox']) for b in page.get_text('dict')['blocks']
             if b['type'] == 1 and (b['bbox'][2] - b['bbox'][0]) * (b['bbox'][3] - b['bbox'][1]) > 4]
    merged = True
    while merged:
        merged = False
        for i in range(len(rects)):
            for j in range(i + 1, len(rects)):
                if (rects[i] + (-8, -8, 8, 8)).intersects(rects[j]):
                    rects[i] |= rects[j]
                    del rects[j]
                    merged = True
                    break
            if merged:
                break
    return rects


def stream(doc):
    """Every text line and figure in reading order, page numbers dropped.
    Text lying on a figure (its labels) belongs to the figure, not the text."""
    for pn, page in enumerate(doc):
        figs = [] if pn + 1 in SKIP_FIG_PAGES else clusters(page)
        items = [{'k': 'img', 'y': r.y0, 'x': r.x0, 'page': pn, 'rect': r} for r in figs]
        for b in page.get_text('dict')['blocks']:
            if b['type'] == 1:
                continue
            for l in b['lines']:
                raw = ''.join(s['text'] for s in l['spans'])
                if not raw.strip():
                    continue
                lr = pymupdf.Rect(l['bbox'])
                if any(r.contains(pymupdf.Point((lr.x0 + lr.x1) / 2, (lr.y0 + lr.y1) / 2)) for r in figs):
                    continue  # a label drawn on a figure
                y = l['bbox'][1]
                if y > 740 and re.fullmatch(r'\s*\d+\s*', raw):
                    continue  # page number
                items.append({'k': 'txt', 'y': y, 'x': l['bbox'][0], 'raw': raw.strip(),
                              'bold': all_bold(l), 'rich': line_text(l, True).strip(),
                              'italic': all('Italic' in s['font'] for s in l['spans'] if s['text'].strip()),
                              'h': l['bbox'][3] - l['bbox'][1], 'page': pn})
        items.sort(key=lambda it: (it['y'], it['x']))
        yield from items


def save_image(doc, it, name):
    """The figure's region of the page, rendered: tiles, labels and all."""
    r = it['rect']
    dpi = min(170, max(110, int(MAX_W * 72 / max(1, r.width))))
    pix = doc[it['page']].get_pixmap(clip=r, dpi=dpi, alpha=False)
    if pix.width > MAX_W:
        pix = pymupdf.Pixmap(pix, MAX_W, int(pix.height * MAX_W / pix.width))
    pix.save(os.path.join(IMG_DIR, name), jpg_quality=82)
    return name


def main(pdf):
    os.makedirs(IMG_DIR, exist_ok=True)
    doc = pymupdf.open(pdf)
    questions, cur = [], None
    for it in stream(doc):
        if it['k'] == 'txt':
            m = Q_RE.match(it['raw'])
            if m and it['bold']:
                cur = {'n': int(m.group(1)), 'phase': 'stem', 'stem': [], 'choices': [], 'answer': None, 'pct': None,
                       'expl': [], 'stem_images': [], 'expl_images': [], 'credits': [], 'last_y': None, 'last_page': None}
                questions.append(cur)
                continue
        if cur is None:
            continue
        if it['k'] == 'img':
            idx = len(cur['stem_images']) + len(cur['expl_images']) + 1
            name = f"medrx-{'' if PART == 1 else f'p{PART}-'}q{cur['n']:03d}-{idx}.jpg"
            save_image(doc, it, name)
            if cur['phase'] in ('stem', 'opts') and not cur['choices']:
                cur['stem_images'].append(name)
            else:
                cur['expl_images'].append({'file': name, 'pos': len(cur['expl'])})
            cur['last_y'] = None
            continue

        raw, ph = it['raw'], cur['phase']
        if (it['italic'] and CREDIT_RE.match(raw)) or COPYRIGHT_RE.search(raw):
            cur['credits'].append(raw)
            cur['last_y'] = None
            continue
        if ph in ('stem', 'opts'):
            am = ANS_RE.match(raw)
            if am and cur['choices']:
                cur['answer'], cur['pct'] = (None if am.group(1) == '?' else am.group(1)), (int(am.group(2)) if am.group(2) else None)
                cur['phase'] = 'answer'
                continue
            om = OPT_RE.match(raw)
            if om and it['x'] > 70 and (not cur['choices'] or ord(om.group(1)) == ord(cur['choices'][-1][0]) + 1 or om.group(1) == 'A'):
                if om.group(1) == 'A':
                    cur['choices'] = []
                cur['choices'].append([om.group(1), (om.group(2) or om.group(1)).strip()])
                cur['phase'] = 'opts'
                continue
            if ph == 'opts' and it['x'] > 80 and cur['choices']:
                cur['choices'][-1][1] += ' ' + raw  # a wrapped choice
                continue
            # stem text: a new paragraph on a visible gap, else a wrapped line
            gap = cur['last_y'] is not None and cur['last_page'] == it['page'] and it['y'] - cur['last_y'] < 15
            if cur['stem'] and gap:
                cur['stem'][-1] += ' ' + raw
            else:
                cur['stem'].append(raw)
            cur['last_y'], cur['last_page'] = it['y'], it['page']
            continue
        if ph == 'answer':
            if raw == 'Explanation' and it['bold']:
                cur['phase'] = 'expl'
                cur['last_y'] = None
            continue
        # explanation
        text = it['rich']
        bullet = raw.startswith('•')
        if bullet:
            text = '• ' + re.sub(r'^•\s*', '', text)
        cont = (not bullet and not it['bold'] and cur['expl'] and cur['last_y'] is not None
                and (cur['last_page'] != it['page'] or it['y'] - cur['last_y'] < 15)
                and not cur['expl'][-1].startswith('**') )
        # A wrapped bullet line is indented past the bullet itself.
        if not bullet and not it['bold'] and cur['expl'] and cur['expl'][-1].startswith('• ') and it['x'] > 88:
            cont = True
        if it['bold']:
            cur['expl'].append(f"**{raw}**")
        elif cont:
            cur['expl'][-1] += ' ' + text
        else:
            cur['expl'].append(text)
        cur['last_y'], cur['last_page'] = it['y'], it['page']

    out, problems = [], []
    for q in questions:
        letters = [c[0] for c in q['choices']]
        if not q['answer']:
            problems.append(f"Q{q['n']}: no answer")
        elif q['answer'] not in letters:
            problems.append(f"Q{q['n']}: answer {q['answer']} not among {letters}")
        if len(q['choices']) < 2:
            problems.append(f"Q{q['n']}: {len(q['choices'])} choices")
        expl = '\n'.join(q['expl'])
        q['stem'] = [clean(x) for x in q['stem']]
        q['choices'] = [[c[0], clean(c[1])] for c in q['choices']]
        if q['credits']:
            expl += '\n*' + ' · '.join(dict.fromkeys(q['credits'])) + '*'
        out.append({
            'n': q['n'], 'stem': '\n'.join(q['stem']).strip(),
            'choices': [c[1].strip() for c in q['choices']], 'answer': q['answer'], 'pct': q['pct'],
            'explanation': clean(expl).strip(), 'stem_images': q['stem_images'],
            'expl_images': [{'file': e['file'], 'pos': min(99, e['pos'])} for e in q['expl_images']],
        })
    nums = [q['n'] for q in out]
    missing = sorted(set(range(1, max(nums) + 1)) - set(nums)) if nums else []
    if missing:
        problems.append(f"missing question numbers: {missing[:20]}")
    json.dump(out, open(os.path.join(WORK, 'questions.json' if PART == 1 else f'questions-p{PART}.json'), 'w'), indent=1, ensure_ascii=False)
    print(f"{len(out)} questions, {sum(len(q['stem_images']) for q in out)} stem figures, "
          f"{sum(len(q['expl_images']) for q in out)} explanation figures")
    if problems:
        print('\n'.join(problems))


if __name__ == '__main__':
    PART = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    SKIP_FIG_PAGES = SKIP_FIG_PAGES_BY_PART.get(PART, set())
    main(sys.argv[1])
