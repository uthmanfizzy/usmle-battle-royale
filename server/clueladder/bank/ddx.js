'use strict';
/**
 * Clue Ladder — the differential after each clue: which diagnoses are still
 * in the running, and which the latest clue ruled out.
 *
 * Built automatically from the bank, not written by hand:
 *   • The starting differential is the case's own topic (its bank group, eg
 *     "Pituitary & water balance") — diseases that genuinely compete.
 *   • Each clue carries signals: its highlighted findings (bank/why.js) and
 *     its distinctive words (ones found in only a few diseases' case files).
 *     A candidate drops out once the signals seen so far that appear nowhere
 *     in its own case files or study note add up to DROP_AT (a finding
 *     counts 1, a word WORD_WEIGHT).
 *   • The answer always stays (its own clues contain every finding).
 *   • Before the last clue, if fewer than two alternatives remain, the
 *     nearest ones are kept, so the list narrows step by step instead of
 *     jumping straight to the answer.
 *   • The list only ever shrinks.
 *
 * Because "not mentioned in its case files" stands in for "does not fit",
 * a disease can occasionally drop out a step early; the UI says the list is
 * a guide.
 */

// A candidate drops out once this many findings seen so far are missing from
// its case files: two, not one, because a single unmentioned finding is often
// just a detail its own cases happened not to describe.
const DROP_AT = 2;
// Tuned so lists narrow gradually: on average ~11 → 9 → 7 → 5 → 3.5 → 1.
const WORD_WEIGHT = 0.34;

// Words that never tell diseases apart (story, time, people, plain verbs).
const STOP = new Set(`about after again ages along also always another around asked baby because become becomes been before being below between brought cannot cause caused causes child children clinic comes common could daily days does doing doesn during early every exam family father feels first found friend given gives going grown happen having hours however infant large later least little looks lower mainly mother month months morning never newborn night normal notes notice noticed often other parents patient person point recent recently right seems seen shows since slowly small sometimes still taken takes tests their there these thing those three times today under until upper usual usually weeks where which while whole woman women years young`.split(/\s+/));
const stem = (w) => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '');

module.exports = function buildDdx({ cases, answers, notesFor, norm, CLUE_COUNT }) {
  // Signals a clue can carry: its highlighted findings (why.js titles) and
  // its distinctive words — words of 5+ letters that appear in the case
  // files of only a few diagnoses, so they actually separate one from another.
  const words = (text) => [...new Set(norm(text).split(' ').filter(w => w.length >= 5 && !STOP.has(w) && !/\d/.test(w)).map(stem))];
  const wordDf = new Map();
  const wordsOf = new Map([...answers.keys()].map(k => [k, new Set()]));
  for (const c of cases) for (const clue of c.clues) for (const w of words(clue)) wordsOf.get(c.answer).add(w);
  for (const a of answers.values()) if (a.brief) for (const t of [a.brief.what, ...a.brief.points]) for (const w of words(t)) wordsOf.get(a.key).add(w);
  for (const set of wordsOf.values()) for (const w of set) wordDf.set(w, (wordDf.get(w) || 0) + 1);
  const DISTINCT = 12; // a word shared by more diagnoses than this says little
  const signals = (clue, notes) => [
    ...notes.map(n => n.title),
    ...words(clue).filter(w => (wordDf.get(w) || 0) <= DISTINCT).map(w => `w:${w}`),
  ];

  // Signals each diagnosis is known for: everything in any of its cases'
  // clues or its study note.
  const profile = new Map([...answers.keys()].map(k => [k, new Set()]));
  for (const c of cases) for (const list of c.notes) for (const n of list) profile.get(c.answer).add(n.title);
  for (const a of answers.values()) {
    if (!a.brief) continue;
    for (const t of [a.brief.what, ...a.brief.points]) for (const n of notesFor(t, null)) profile.get(a.key).add(n.title);
  }
  for (const [k, set] of wordsOf) for (const w of set) profile.get(k).add(`w:${w}`);
  const groupsOf = new Map();
  for (const c of cases) {
    if (!groupsOf.has(c.answer)) groupsOf.set(c.answer, new Set());
    groupsOf.get(c.answer).add(c.group);
  }

  for (const c of cases) {
    let cands = [...answers.values()]
      .filter(a => a.system === c.system && groupsOf.get(a.key).has(c.group))
      .map(a => a.key);
    const seen = new Set();
    const levels = [];
    c.notes.forEach((list, i) => {
      for (const sig of signals(c.clues[i], list)) seen.add(sig);
      // A missing finding counts 1, a missing distinctive word WORD_WEIGHT:
      // a word is a weaker signal than a recognised clinical finding.
      const missing = (k) => [...seen].reduce((n, t) => n + (profile.get(k).has(t) ? 0 : (t.startsWith('w:') ? WORD_WEIGHT : 1)), 0);
      const shared = (k) => [...seen].filter(t => profile.get(k).has(t)).length;
      // Ties broken by how much of the whole picture a candidate shares
      // (every finding in ALL its case files, not just those seen so far).
      const overlap = (k) => [...profile.get(c.answer)].filter(t => profile.get(k).has(t)).length;
      const strict = cands.filter(k => k === c.answer || missing(k) < DROP_AT);
      let next = strict;
      const last = i === CLUE_COUNT - 1;
      if (!last && strict.filter(k => k !== c.answer).length < 2) {
        // The closest alternatives (fewest findings unexplained), however
        // many findings this clue brought at once.
        const near = cands
          .filter(k => k !== c.answer && !strict.includes(k))
          .sort((x, y) => shared(y) - shared(x) || overlap(y) - overlap(x));
        const keepN = Math.max(0, 2 - (strict.length - 1));
        const keep = new Set(near.slice(0, keepN));
        next = cands.filter(k => strict.includes(k) || keep.has(k));
      }
      const name = (k) => answers.get(k).name;
      levels.push({
        could: next.map(name).sort((x, y) => x.localeCompare(y)),
        out: cands.filter(k => !next.includes(k)).map(name).sort((x, y) => x.localeCompare(y)),
      });
      cands = next;
    });
    c.ddx = levels;
  }
};
