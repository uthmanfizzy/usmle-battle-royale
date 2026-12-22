/**
 * HY Prognosis · Qbank — the "Prognosis" notes (86 Medworld / MTB / NBME
 * prognosis points) as fast HY Fun cards.
 *
 * Each row (prognosisRows.js): [subject, kind, stem, answer, distractors, note, followUp]
 *   stem         the question, key words in **bold** (the first bold phrase
 *                gets the note as its tap-to-explain line)
 *   distractors  three wrong choices; "Name|why" gives a why-not line
 *   note         the explanation
 *   followUp     related question and answer separated by "? "
 *
 * Built like HY Screening. Subjects are systems; wards are the kind of fact
 * (natural course, prognostic factors, long-term risk, counsel and manage).
 */
import { ROWS } from './prognosisRows.js';

export const PROG_SUBJECTS = [
  { id: 'pcardio', name: 'Cardiovascular', icon: '🫀', open: true },
  { id: 'ppulm', name: 'Pulmonary & ENT', icon: '🫁', open: true },
  { id: 'pneuro', name: 'Neurology', icon: '🧠', open: true },
  { id: 'ppsych', name: 'Psychiatry', icon: '🗣️', open: true },
  { id: 'ppeds', name: 'Pediatrics & Newborn', icon: '🧸', open: true },
  { id: 'pinfect', name: 'Infectious Disease', icon: '🦠', open: true },
  { id: 'prheum', name: 'Rheum, Derm & MSK', icon: '🦴', open: true },
  { id: 'pgi', name: 'GI, Renal & Endocrine', icon: '🫘', open: true },
  { id: 'ponc', name: 'Oncology & Hematology', icon: '🎗️', open: true },
  { id: 'pob', name: 'Pregnancy & Women\'s Health', icon: '🤰', open: true },
];

const KINDS = {
  course: { name: 'Natural course', icon: '⏳', tint: '96, 165, 250' },
  factors: { name: 'Prognostic factors', icon: '⚖️', tint: '251, 191, 36' },
  risk: { name: 'Long-term risk & death', icon: '⚠️', tint: '248, 113, 113' },
  counsel: { name: 'Counsel & manage', icon: '💬', tint: '52, 211, 153' },
};

const plain = (s) => s.replace(/\*\*/g, '');
const firstBold = (s) => (s.match(/\*\*(.+?)\*\*/) || [])[1];
function recallKey(s, kind) {
  const q = plain(s).replace(/\?$/, '').replace(/:/g, ' —');
  return q.length <= 70 ? q : `${KINDS[kind].name} · ${(firstBold(s) || q.slice(0, 50)).replace(/:/g, ' —')}`;
}

const ANSWER_OF = new Map();
ROWS.forEach(([, , s, a]) => { if (!ANSWER_OF.has(a)) ANSWER_OF.set(a, plain(s)); });
function whyNot(name, row) {
  const elsewhere = ANSWER_OF.get(name);
  // Short or interval answers repeat across cards: no cross-reference for those.
  if (elsewhere && elsewhere !== plain(row[2]) && name.length > 12 && !/^Every /.test(name)) return `That is the answer for: ${elsewhere}`;
  return null;
}

const SUBJ_OF = Object.fromEntries(PROG_SUBJECTS.map(s => [s.id, s]));
const counters = {};

export const PROG_CASES = ROWS.map((row) => {
  const [subj, kind, s, a, ds, note, followUp] = row;
  counters[subj] = (counters[subj] || 0) + 1;
  const id = `pg_${subj.slice(1)}_${counters[subj]}`;
  const wrong = Object.fromEntries(ds.map((d) => {
    const [name, why] = d.split('|');
    return [name, why || whyNot(name, row)];
  }));
  const key = firstBold(s);
  return {
    id,
    chapter: `pg-${subj}-${kind}`,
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

export const PROG_DATA = Object.fromEntries(PROG_SUBJECTS.map(({ id: subj }) => {
  const cases = PROG_CASES.filter(c => c.chapter.startsWith(`pg-${subj}-`));
  const kinds = Object.keys(KINDS).filter(k => cases.some(c => c.chapter === `pg-${subj}-${k}`));
  return [subj, {
    cases,
    chapters: kinds.map(k => ({ id: `pg-${subj}-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `${SUBJ_OF[subj].name}: ${KINDS[k].name.toLowerCase()}` })),
  }];
}));

// "All systems · mixed": every card in one shuffled pool across all systems. Its wards are
// the kinds of fact across every system (copies of the cards filed under
// pg-all-<kind>; ids unchanged, so progress and ratings are shared with the
// system-by-system view). Added after PROG_DATA is built so it is not a system itself.
{
  const kindOf = (c) => Object.keys(KINDS).find(k => c.chapter.endsWith(`-${k}`));
  const kinds = Object.keys(KINDS).filter(k => PROG_CASES.some(c => kindOf(c) === k));
  PROG_DATA.all = {
    cases: PROG_CASES.map(c => ({ ...c, chapter: `pg-all-${kindOf(c)}` })),
    chapters: kinds.map(k => ({ id: `pg-all-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `All systems · mixed: ${KINDS[k].name.toLowerCase()}` })),
  };
  PROG_SUBJECTS.unshift({ id: 'all', name: 'All systems · mixed', icon: '🎲', open: true });
}


export const PROG_BY_ID = Object.fromEntries(PROG_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const PROG_CHAPTERS = Object.values(PROG_DATA).flatMap(d => d.chapters);
