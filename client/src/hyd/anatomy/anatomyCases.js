/**
 * HY Anatomy · Qbank — the "100 most important D&GA conceptions" notes
 * (development and gross anatomy) as fast HY Fun cards.
 *
 * Each row: [subject, kind, stem, answer, distractors, note, followUp]
 *   stem         the question, with the key words in **bold** (the first
 *                bold phrase gets the note as its tap-to-explain line)
 *   distractors  three wrong choices. "Name|why" gives a why-not line; a bare
 *                name that is the answer to another card says so, otherwise
 *                it has no line.
 *   note         plain-language explanation, one idea per sentence
 *   followUp     related practice question and answer separated by "? "
 *
 * Built the same way as the Risk Factors cards. Subjects are regions; wards
 * are the kind of fact (development, clinical, landmarks, nerves, bones,
 * vessels).
 */
import { ROWS_1 } from './anatomyRows1.js';
import { ROWS_2 } from './anatomyRows2.js';
import { ROWS_3 } from './anatomyRows3.js';

export const ANAT_SUBJECTS = [
  { id: 'aembryo', name: 'Embryology', icon: '🧬', open: true },
  { id: 'aback', name: 'Back & Spine', icon: '🦴', open: true },
  { id: 'aupper', name: 'Upper Limb', icon: '💪', open: true },
  { id: 'alower', name: 'Lower Limb', icon: '🦵', open: true },
  { id: 'athorax', name: 'Thorax', icon: '🫁', open: true },
  { id: 'aheart', name: 'Heart', icon: '🫀', open: true },
  { id: 'aabdo', name: 'Abdomen', icon: '🍽️', open: true },
  { id: 'apelvis', name: 'Pelvis & Perineum', icon: '🎗️', open: true },
  { id: 'ahead', name: 'Head & Face', icon: '💀', open: true },
  { id: 'aneuro', name: 'Cranial Nerves, Eye & Ear', icon: '👁️', open: true },
  { id: 'aneck', name: 'Neck', icon: '🦒', open: true },
];

const KINDS = {
  dev: { name: 'Development', icon: '🧬', tint: '167, 139, 250' },
  clin: { name: 'Clinical', icon: '🩺', tint: '255, 122, 89' },
  land: { name: 'Landmarks & relations', icon: '📍', tint: '96, 165, 250' },
  nerve: { name: 'Nerves', icon: '⚡', tint: '251, 191, 36' },
  bone: { name: 'Bones & joints', icon: '🦴', tint: '226, 232, 240' },
  vessel: { name: 'Vessels & lymph', icon: '🩸', tint: '244, 114, 182' },
};

const ROWS = [...ROWS_1, ...ROWS_2, ...ROWS_3];

// A stable number per string: the same card always gets the same order.
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const plain = (s) => s.replace(/\*\*/g, '');
const firstBold = (s) => (s.match(/\*\*(.+?)\*\*/) || [])[1];
// The recall card's prompt (shown before the answer is tapped): the question
// itself when it is short, else the kind of fact and its key words.
function recallKey(s, kind) {
  const q = plain(s).replace(/\?$/, '').replace(/:/g, ' —');
  return q.length <= 70 ? q : `${KINDS[kind].name} · ${firstBold(s).replace(/:/g, ' —')}`;
}

// The first card whose answer is a given name (for "That is the classic answer for: …").
const ANSWER_OF = new Map();
ROWS.forEach(([, , s, a]) => { if (!ANSWER_OF.has(a)) ANSWER_OF.set(a, plain(s)); });

function whyNot(name, row) {
  const [, , s] = row;
  const elsewhere = ANSWER_OF.get(name);
  if (elsewhere && elsewhere !== plain(s)) return `That is the classic answer for: ${elsewhere}`;
  return null; // no filler line: the verdict already shows the answer
}

const SUBJ_OF = Object.fromEntries(ANAT_SUBJECTS.map(s => [s.id, s]));
const counters = {};

export const ANAT_CASES = ROWS.map((row) => {
  const [subj, kind, s, a, ds, note, followUp] = row;
  counters[subj] = (counters[subj] || 0) + 1;
  const id = `an_${subj.slice(1)}_${counters[subj]}`;
  const wrong = Object.fromEntries(ds.map((d) => {
    const [name, why] = d.split('|');
    return [name, why || whyNot(name, row)];
  }));
  const key = firstBold(s);
  return {
    id,
    chapter: `an-${subj}-${kind}`,
    tag: KINDS[kind].name,
    ask: 'Best answer?',
    s,
    w: key ? { [key]: note.split('. ')[0].replace(/\.?$/, '.') } : {},
    a,
    wrong,
    x: note,
    extraFact: followUp,
    hy: [`${recallKey(s, kind)}: ${a}`],
  };
});

/** Per subject: its cards and wards (the kinds of fact it has). */
export const ANAT_DATA = Object.fromEntries(ANAT_SUBJECTS.map(({ id: subj }) => {
  const cases = ANAT_CASES.filter(c => c.chapter.startsWith(`an-${subj}-`));
  const kinds = Object.keys(KINDS).filter(k => cases.some(c => c.chapter === `an-${subj}-${k}`));
  return [subj, {
    cases,
    chapters: kinds.map(k => ({ id: `an-${subj}-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `${SUBJ_OF[subj].name}: ${KINDS[k].name.toLowerCase()}` })),
  }];
}));

// "All regions · mixed": every card in one shuffled pool across all regions. Its wards are
// the kinds of fact across every region (copies of the cards filed under
// an-all-<kind>; ids unchanged, so progress and ratings are shared with the
// region-by-region view). Added after ANAT_DATA is built so it is not a region itself.
{
  const kindOf = (c) => Object.keys(KINDS).find(k => c.chapter.endsWith(`-${k}`));
  const kinds = Object.keys(KINDS).filter(k => ANAT_CASES.some(c => kindOf(c) === k));
  ANAT_DATA.all = {
    cases: ANAT_CASES.map(c => ({ ...c, chapter: `an-all-${kindOf(c)}` })),
    chapters: kinds.map(k => ({ id: `an-all-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `All regions · mixed: ${KINDS[k].name.toLowerCase()}` })),
  };
  ANAT_SUBJECTS.unshift({ id: 'all', name: 'All regions · mixed', icon: '🎲', open: true });
}


export const ANAT_BY_ID = Object.fromEntries(ANAT_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const ANAT_CHAPTERS = Object.values(ANAT_DATA).flatMap(d => d.chapters);
