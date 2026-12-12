/**
 * HY Best Next Step · Qbank (Step 2 CK) — every disease in the First Aid Step 2
 * CK Gastrointestinal chapter, asked as the step the exam wants next: the
 * best initial test, the most accurate test, the next step in management, or
 * the treatment.
 *
 * Each row (nextStepRows.js): [subject, kind, disease, stem, answer,
 *   distractors, note, image(s)?]
 *   stem         a short vignette, key clues in **bold** (the first bold
 *                phrase gets the note as its tap-to-explain line)
 *   distractors  three wrong choices; "Name|why" gives a why-not line
 *   note         the explanation
 *   image(s)     the chapter's figure(s), in public/hy-next-step/
 *
 * Built like HY Screening and HY Prognosis. Subjects are parts of the GI
 * tract; wards are the kind of step.
 */
import { ROWS } from './nextStepRows.js';
import { ANKI_ROWS, ANKI_ALSO } from './nextStepAnkiRows.js';

export const NS_SUBJECTS = [
  { id: 'nesoph', name: 'Mouth & Esophagus', icon: '👄', open: true },
  { id: 'nbleed', name: 'GI Bleeding', icon: '🩸', open: true },
  { id: 'nstomach', name: 'Stomach & Duodenum', icon: '🫃', open: true },
  { id: 'nsmall', name: 'Small Bowel & Acute Abdomen', icon: '🚨', open: true },
  { id: 'ncolon', name: 'Colon, Rectum & IBD', icon: '🔭', open: true },
  { id: 'nbiliary', name: 'Gallbladder & Bile Ducts', icon: '🟢', open: true },
  { id: 'nliver', name: 'Liver', icon: '🍷', open: true },
  { id: 'npanc', name: 'Pancreas', icon: '🧪', open: true },
  // From the student's Anki deck "STEP 2: NEXT BEST STEP" (nextStepAnkiRows.js).
  { id: 'ncardio', name: 'Heart & Vessels', icon: '🫀', open: true },
  { id: 'npulm', name: 'Lungs & Critical Care', icon: '🫁', open: true },
  { id: 'nneuro', name: 'Brain & Nerves', icon: '🧠', open: true },
  { id: 'npsych', name: 'Psychiatry', icon: '🧩', open: true },
  { id: 'nob', name: 'Pregnancy & Delivery', icon: '🤰', open: true },
  { id: 'ngyn', name: 'Gynecology & Breast', icon: '🌸', open: true },
  { id: 'npeds', name: 'Pediatrics', icon: '🧸', open: true },
  { id: 'nid', name: 'Infections', icon: '🦠', open: true },
  { id: 'nendo', name: 'Hormones, Kidneys & Electrolytes', icon: '🦋', open: true },
  { id: 'nmsk', name: 'Bones, Joints & Rheum', icon: '🦴', open: true },
  { id: 'nsurg', name: 'Trauma, Surgery & Emergencies', icon: '🚑', open: true },
  { id: 'nsense', name: 'Eyes, Ears, Nose & Skin', icon: '👁️', open: true },
];

const KINDS = {
  test: { name: 'Best initial test', icon: '🔎', tint: '96, 165, 250' },
  accurate: { name: 'Most accurate test', icon: '🎯', tint: '167, 139, 250' },
  next: { name: 'Next step in management', icon: '➡️', tint: '251, 191, 36' },
  tx: { name: 'Treatment', icon: '💊', tint: '52, 211, 153' },
};

const ASK = {
  test: 'Best initial test?',
  accurate: 'Most accurate test?',
  next: 'Best next step?',
  tx: 'Best treatment?',
};
const SHORT = { test: '1st test', accurate: 'confirm', next: 'next', tx: 'Tx' };

const plain = (s) => s.replace(/\*\*/g, '');
const firstBold = (s) => (s.match(/\*\*(.+?)\*\*/) || [])[1];
const imgUrl = (f) => `/hy-next-step/${f}.jpg`;

const ANSWER_OF = new Map();
[...ROWS, ...ANKI_ROWS].forEach(([, , dz, , a]) => { if (!ANSWER_OF.has(a)) ANSWER_OF.set(a, dz); });
function whyNot(name, row) {
  const elsewhere = ANSWER_OF.get(name);
  if (elsewhere && elsewhere !== row[2] && name.length > 10) return `That is the answer for ${elsewhere}.`;
  return null;
}

const SUBJ_OF = Object.fromEntries(NS_SUBJECTS.map(s => [s.id, s]));
const counters = {};
const ankiCounters = {};
const alsoInAnki = (subj, s) => ANKI_ALSO.some(([sj, bit]) => sj === subj && s.includes(bit));

// First Aid rows keep their ids (ns_<subject>_<n>); Anki rows count apart
// (ns_<subject>_a<n>) so new First Aid rows never shift them.
const ALL_ROWS = [...ROWS.map(r => [r, false]), ...ANKI_ROWS.map(r => [r, true])];

export const NS_CASES = ALL_ROWS.map(([row, fromAnki]) => {
  const [subj, kind, dz, s, a, ds, note, img] = row;
  const ctr = fromAnki ? ankiCounters : counters;
  ctr[subj] = (ctr[subj] || 0) + 1;
  const id = `ns_${subj.slice(1)}_${fromAnki ? 'a' : ''}${ctr[subj]}`;
  const wrong = Object.fromEntries(ds.map((d) => {
    const [name, why] = d.split('|');
    return [name, why || whyNot(name, row)];
  }));
  const key = firstBold(s);
  const imgs = img ? (Array.isArray(img) ? img : [img]).map(imgUrl) : undefined;
  return {
    id,
    chapter: `ns-${subj}-${kind}`,
    tag: dz,
    ask: ASK[kind],
    s,
    w: key ? { [key]: note.split('. ')[0].replace(/\.?$/, '.') } : {},
    a,
    wrong,
    x: note,
    imgs,
    hy: [`${dz} — ${SHORT[kind]}: ${a}`],
    // "Also in your Anki" badge (HydQbank shows it above the question).
    ...(fromAnki || alsoInAnki(subj, s) ? { anki: true } : {}),
  };
});

export const NS_DATA = Object.fromEntries(NS_SUBJECTS.map(({ id: subj }) => {
  const cases = NS_CASES.filter(c => c.chapter.startsWith(`ns-${subj}-`));
  const kinds = Object.keys(KINDS).filter(k => cases.some(c => c.chapter === `ns-${subj}-${k}`));
  return [subj, {
    cases,
    chapters: kinds.map(k => ({ id: `ns-${subj}-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `${SUBJ_OF[subj].name}: ${KINDS[k].name.toLowerCase()}` })),
  }];
}));

export const NS_BY_ID = Object.fromEntries(NS_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const NS_CHAPTERS = Object.values(NS_DATA).flatMap(d => d.chapters);
