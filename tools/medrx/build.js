#!/usr/bin/env node
'use strict';
/**
 * MedRx: builds the importable question pack from the parsed PDF.
 *
 *   python3 tools/medrx/parse.py path/to/USMLE_Step1_QA.pdf
 *   python3 tools/medrx/parse.py path/to/USMLE_Step1_QA_Part2.pdf 2
 *   python3 tools/medrx/parse.py path/to/USMLE_Step1_QA_Part3.pdf 3
 *   python3 tools/medrx/parse.py path/to/USMLE_Step1_QA_Part4.pdf 4
 *   python3 tools/medrx/parse.py path/to/USMLE_Step1_QA_Part5.pdf 5
 *   node tools/medrx/build.js
 *
 * Reads tools/medrx/work/ (gitignored: the questions are third-party and the
 * repo is public) and tools/medrx/subjects*.txt (committed: question number →
 * system code, no question content). Writes one "question-bank-pack" per part
 * for Admin → Games → MedRx → 📦 Import pack:
 *   out/medrx-pack.json        Part 1, MRX-001 … MRX-429
 *   out/medrx-pack-part2.json  Part 2, MRX-430 … MRX-884 (each PDF restarts
 *                              at Question 1, so the ids continue on)
 *   out/medrx-pack-part3.json  Part 3, MRX-885 … MRX-1316
 *   out/medrx-pack-part4.json  Part 4, MRX-1317 … MRX-1755
 *   out/medrx-pack-part5.json  Part 5, MRX-1756 … MRX-2280
 * A part whose work/ files are missing is skipped.
 *
 * Part 2's PDF renders nine biostatistics questions in a broken font (h and n
 * print alike, p as a, i as ’ ...). work/fixes-p2.json (gitignored, written by
 * hand) holds their corrected stem, choices and explanation by number.
 *
 * Difficulty comes from the PDF's "% of test-takers answered correctly": ≥70%
 * easy, 45–69% medium, <45% hard.
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const WORK = path.join(ROOT, 'work');
const OUT = path.join(ROOT, 'out');
const TAG = 'medrx';

// subjects.txt codes → the app's live subject ids (the same sixteen systems
// the other Step 1 banks file under).
const SYSTEM = {
  B: 'biochemistry', A: 'pathology', F: 'pharmacology', X: 'microbiology', I: 'immunology',
  H: 'haematology_oncology', C: 'cardiology', E: 'endocrinology', G: 'gastroenterology',
  M: 'musculoskeletal', N: 'neurology', Y: 'psychiatry', K: 'nephrology', R: 'reproductive',
  P: 'pulmonology', S: 'biostatistics',
};

// The PDF prints "Answer: ?" for Question 128 and no explanation, only stray
// figure labels. The answer follows from the stem: right arm, right face and
// right pleural fluid are exactly the right lymphatic duct's territory.
const OVERRIDES = {
  128: {
    answer: 'A',
    explanation: [
      '**Step 1: Disease Diagnosis**',
      'Swelling of the right arm and fingers, right-sided facial (periorbital) edema and a right pleural effusion after right axillary lymph node dissection and radiation point to obstructed lymphatic drainage on the right side of the upper body.',
      '**Step 2: Normal Structure/Function**',
      'The right lymphatic duct drains the right upper limb, the right side of the head and neck, and the right side of the thorax (including the right lung and pleura) into the junction of the right subclavian and right internal jugular veins. The thoracic duct drains everything else: both lower limbs, the abdomen, the left side of the thorax, the left upper limb and the left side of the head and neck.',
      '**The other choices are incorrect:**',
      '• Impaired drainage of the thoracic duct would cause edema on the left side and in the lower body, and a chylous (often left-sided) effusion, not right-sided arm and facial swelling.',
      '• A Pancoast tumor causes shoulder pain, Horner syndrome and lower brachial plexus symptoms, not lymphedema.',
      '• Superior vena cava syndrome causes bilateral facial and upper-limb swelling with distended neck and chest-wall veins.',
      '• A sympathetic chain ganglion mass would cause Horner syndrome, not lymphedema.',
      '*MedRx note: the source PDF has no answer or explanation for this question; this one was written for the bank.*',
    ].join('\n'),
  },
};

const PARTS = [
  { part: 1, questions: 'questions.json', subjects: 'subjects.txt', fixes: null, offset: 0, out: 'medrx-pack.json', overrides: OVERRIDES },
  { part: 2, questions: 'questions-p2.json', subjects: 'subjects-p2.txt', fixes: 'fixes-p2.json', offset: 429, out: 'medrx-pack-part2.json', overrides: {} },
  { part: 3, questions: 'questions-p3.json', subjects: 'subjects-p3.txt', fixes: null, offset: 884, out: 'medrx-pack-part3.json', overrides: {} },
  { part: 4, questions: 'questions-p4.json', subjects: 'subjects-p4.txt', fixes: null, offset: 1316, out: 'medrx-pack-part4.json', overrides: {} },
  { part: 5, questions: 'questions-p5.json', subjects: 'subjects-p5.txt', fixes: null, offset: 1755, out: 'medrx-pack-part5.json', overrides: {} },
];

const problems = [];
let built = 0;
for (const P of PARTS) {
const qFile = path.join(WORK, P.questions);
if (!fs.existsSync(qFile)) { console.log(`Part ${P.part}: ${P.questions} not found, skipped`); continue; }
const Q = JSON.parse(fs.readFileSync(qFile, 'utf8'));
const fixes = P.fixes && fs.existsSync(path.join(WORK, P.fixes)) ? JSON.parse(fs.readFileSync(path.join(WORK, P.fixes), 'utf8')) : {};
if (P.fixes && !Object.keys(fixes).length) problems.push(`Part ${P.part}: ${P.fixes} missing (the broken-font questions need it)`);
const sys = new Map();
for (const line of fs.readFileSync(path.join(ROOT, P.subjects), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*(\d+)\s+([A-Z])\s*$/);
  if (m) sys.set(Number(m[1]), m[2]);
}

const images = {};
const items = [];
const dataUrl = (file) => {
  const f = path.join(WORK, 'images', file);
  if (!fs.existsSync(f)) { problems.push(`figure missing: ${file}`); return null; }
  return 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
};
const key = (file) => file.replace(/\.jpg$/, '');

for (const q0 of Q) {
  const q = { ...q0, ...(fixes[q0.n] || {}), ...(P.overrides[q0.n] || {}) };
  const id = `MRX-${String(q.n + P.offset).padStart(3, '0')}`;
  // A broken-font question left uncorrected would reach students garbled.
  if (/\bt–e\b|[a-z]‘[a-z]/.test(`${q.stem} ${q.explanation} ${q.choices.join(' ')}`)) problems.push(`${id} (Part ${P.part} Q${q.n}): garbled text, add it to ${P.fixes || 'the fixes'}`);
  const category = SYSTEM[sys.get(q.n)];
  if (!category) problems.push(`${id}: no system in subjects.txt`);
  if (!q.answer || q.answer.charCodeAt(0) - 65 >= q.choices.length) problems.push(`${id}: bad answer ${q.answer}`);
  const stemKeys = [];
  for (const f of q.stem_images) { const u = dataUrl(f); if (u) { images[key(f)] = u; stemKeys.push(key(f)); } }
  const explImgs = [];
  for (const e of q.expl_images) { const u = dataUrl(e.file); if (u) { images[key(e.file)] = u; explImgs.push({ image: key(e.file), pos: e.pos }); } }
  items.push({
    question_id: id,
    question: q.stem,
    choices: q.choices,
    correct: q.answer,
    category,
    difficulty: q.pct == null ? 'medium' : q.pct >= 70 ? 'easy' : q.pct >= 45 ? 'medium' : 'hard',
    explanation: q.explanation,
    ...(stemKeys.length ? { image: stemKeys[0] } : {}),
    ...(stemKeys.length > 1 ? { stem_images: stemKeys } : {}),
    ...(explImgs.length ? { explanation_images: explImgs } : {}),
  });
}

if (problems.length) continue;
fs.mkdirSync(OUT, { recursive: true });
const pack = { format: 'question-bank-pack', tag: TAG, name: `MedRx · USMLE Step 1 · Part ${P.part} (${items.length} questions)`, images, items };
const file = path.join(OUT, P.out);
fs.writeFileSync(file, JSON.stringify(pack));
built += items.length;
const by = {};
for (const it of items) by[it.category] = (by[it.category] || 0) + 1;
console.log(`Part ${P.part}: ${items.length} questions (${items[0].question_id} … ${items[items.length - 1].question_id}), ${Object.keys(images).length} figures → ${path.relative(process.cwd(), file)} (${(fs.statSync(file).size / 1048576).toFixed(1)} MB)`);
console.log('  ' + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · '));
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${built} questions in all`);
