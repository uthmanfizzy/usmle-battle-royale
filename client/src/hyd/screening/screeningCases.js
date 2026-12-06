/**
 * HY Screening · Qbank — "High-Yield Screening Recommendations (USPSTF Grade
 * A & B)" plus its Grade C / D / I and newborn sections, as fast HY Fun cards.
 *
 * Each row (screeningRows.js): [subject, kind, stem, answer, distractors, note]
 *   stem         the question, key words in **bold** (the first bold phrase
 *                gets the note as its tap-to-explain line)
 *   distractors  three wrong choices; "Name|why" gives a why-not line
 *   note         the explanation
 *
 * Built like HY Anatomy. Subjects are areas of practice; wards are the kind
 * of fact (who and when, test and interval, grade, do not screen).
 */
import { ROWS } from './screeningRows.js';

export const SCREEN_SUBJECTS = [
  { id: 'scancer', name: 'Cancer', icon: '🎗️', open: true },
  { id: 'scardio', name: 'Cardiovascular & Metabolic', icon: '🫀', open: true },
  { id: 'sinfect', name: 'Infections & STIs', icon: '🦠', open: true },
  { id: 'spreg', name: 'Pregnancy', icon: '🤰', open: true },
  { id: 'sbehav', name: 'Mental Health & Substance Use', icon: '🧠', open: true },
  { id: 'speds', name: 'Children & Newborns', icon: '🧸', open: true },
  { id: 'sother', name: 'Older Adults, Bone & Grades', icon: '🦴', open: true },
];

const KINDS = {
  who: { name: 'Who & when', icon: '👥', tint: '96, 165, 250' },
  test: { name: 'Test & interval', icon: '🧪', tint: '52, 211, 153' },
  grade: { name: 'USPSTF grade', icon: '🏷️', tint: '251, 191, 36' },
  not: { name: 'Do not screen', icon: '🚫', tint: '248, 113, 113' },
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
  // Grade letters, "Do not screen" and intervals answer many cards: no cross-reference for those.
  if (elsewhere && elsewhere !== plain(row[2]) && name.length > 12 && !/^Every /.test(name)) return `That is the answer for: ${elsewhere}`;
  return null;
}

const SUBJ_OF = Object.fromEntries(SCREEN_SUBJECTS.map(s => [s.id, s]));
const counters = {};

export const SCREEN_CASES = ROWS.map((row) => {
  const [subj, kind, s, a, ds, note] = row;
  counters[subj] = (counters[subj] || 0) + 1;
  const id = `sc_${subj.slice(1)}_${counters[subj]}`;
  const wrong = Object.fromEntries(ds.map((d) => {
    const [name, why] = d.split('|');
    return [name, why || whyNot(name, row)];
  }));
  const key = firstBold(s);
  return {
    id,
    chapter: `sc-${subj}-${kind}`,
    tag: KINDS[kind].name,
    ask: 'Best answer?',
    s,
    w: key ? { [key]: note.split('. ')[0].replace(/\.?$/, '.') } : {},
    a,
    wrong,
    x: note,
    hy: [`${recallKey(s, kind)}: ${a}`],
  };
});

export const SCREEN_DATA = Object.fromEntries(SCREEN_SUBJECTS.map(({ id: subj }) => {
  const cases = SCREEN_CASES.filter(c => c.chapter.startsWith(`sc-${subj}-`));
  const kinds = Object.keys(KINDS).filter(k => cases.some(c => c.chapter === `sc-${subj}-${k}`));
  return [subj, {
    cases,
    chapters: kinds.map(k => ({ id: `sc-${subj}-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `${SUBJ_OF[subj].name}: ${KINDS[k].name.toLowerCase()}` })),
  }];
}));

export const SCREEN_BY_ID = Object.fromEntries(SCREEN_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const SCREEN_CHAPTERS = Object.values(SCREEN_DATA).flatMap(d => d.chapters);
