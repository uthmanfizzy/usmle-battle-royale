/**
 * Past USMLE · Qbank — recalled questions from past USMLE Step 1 exams, as
 * fast HY Fun cards.
 *
 * Each row (pastUsmleRows*.js): [key, subject, stem, answer, distractors, note]
 *   key          '<source>-<n>': the source collection and the recall's number
 *                in it. It makes the question id (pu_<source>_<n>), so ids stay
 *                the same when rows are added or moved.
 *   stem         the question, key words in **bold** (the first bold phrase
 *                gets the note's first sentence as its tap-to-explain line)
 *   distractors  three wrong choices; "Name|why" gives a why-not line
 *   note         the explanation
 *
 * Built like HY Prognosis. Subjects are the Step 1 disciplines; wards are the
 * recall collections (SOURCES), so each new file adds its own wards.
 */
import { ROWS as ROWS_1 } from './pastUsmleRows1.js';

const ROWS = [...ROWS_1];

export const PU_SUBJECTS = [
  { id: 'panat', name: 'Anatomy & Embryology', icon: '🦴' },
  { id: 'pphys', name: 'Physiology', icon: '🫀' },
  { id: 'pbio', name: 'Biochemistry & Genetics', icon: '🧬' },
  { id: 'pmicro', name: 'Microbiology', icon: '🦠' },
  { id: 'pimm', name: 'Immunology', icon: '🛡️' },
  { id: 'ppath', name: 'Pathology', icon: '🔬' },
  { id: 'ppharm', name: 'Pharmacology', icon: '💊' },
  { id: 'pbeh', name: 'Behavioral, Ethics & Biostats', icon: '🗣️' },
].map(s => ({ ...s, open: ROWS.some(r => r[1] === s.id) }));

// The recall collections, in the order they were added.
const SOURCES = {
  m14: { name: '2014 recalls · Set A', icon: '📜', tint: '96, 165, 250' },
};

const plain = (s) => s.replace(/\*\*/g, '');
const firstBold = (s) => (s.match(/\*\*(.+?)\*\*/) || [])[1];
function recallKey(s) {
  const q = plain(s).replace(/\?$/, '').replace(/:/g, ' —');
  return q.length <= 70 ? q : (firstBold(s) || q.slice(0, 60)).replace(/:/g, ' —');
}

const ANSWER_OF = new Map();
ROWS.forEach(([, , s, a]) => { if (!ANSWER_OF.has(a)) ANSWER_OF.set(a, plain(s)); });
function whyNot(name, row) {
  const elsewhere = ANSWER_OF.get(name);
  // Short answers repeat across cards: no cross-reference for those.
  if (elsewhere && elsewhere !== plain(row[2]) && name.length > 12) return `That is the answer for: ${elsewhere}`;
  return null;
}

export const PU_CASES = ROWS.map((row) => {
  const [key, subj, s, a, ds, note] = row;
  const [src, n] = key.split('-');
  const wrong = Object.fromEntries(ds.map((d) => {
    const [name, why] = d.split('|');
    return [name, why || whyNot(name, row)];
  }));
  const bold = firstBold(s);
  return {
    id: `pu_${src}_${n}`,
    chapter: `pu-${subj}-${src}`,
    tag: SOURCES[src].name,
    ask: 'Best answer?',
    s,
    w: bold ? { [bold]: note.split('. ')[0].replace(/\.?$/, '.') } : {},
    a,
    wrong,
    x: note,
    hy: [`${recallKey(s)}: ${a}`],
  };
});

const SUBJ_OF = Object.fromEntries(PU_SUBJECTS.map(s => [s.id, s]));

export const PU_DATA = Object.fromEntries(PU_SUBJECTS.map(({ id: subj }) => {
  const cases = PU_CASES.filter(c => c.chapter.startsWith(`pu-${subj}-`));
  const srcs = Object.keys(SOURCES).filter(k => cases.some(c => c.chapter === `pu-${subj}-${k}`));
  return [subj, {
    cases,
    chapters: srcs.map(k => ({ id: `pu-${subj}-${k}`, name: SOURCES[k].name, icon: SOURCES[k].icon, tint: SOURCES[k].tint, blurb: `${SUBJ_OF[subj].name}: ${SOURCES[k].name}` })),
  }];
}));

export const PU_BY_ID = Object.fromEntries(PU_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const PU_CHAPTERS = Object.values(PU_DATA).flatMap(d => d.chapters);
