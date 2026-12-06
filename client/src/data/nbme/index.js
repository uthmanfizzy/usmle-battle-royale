import { BLOCK1_A } from './nbme8Block1a';
import { BLOCK1_B } from './nbme8Block1b';
import { NBME13_BLOCK1 } from './nbme13Block1';
import { NBME13_BLOCK2 } from './nbme13Block2';
import { NBME13_BLOCK3 } from './nbme13Block3';
import { NBME13_BLOCK4 } from './nbme13Block4';
import { NBME13_INSIGHTS } from './nbme13Insights';
import { NBME8_CONCEPTS } from './nbme8Concepts';
import { NBME8_Q29_54 } from './nbme8Block2';
import { NBME8_Q55_80 } from './nbme8Block3';
import { NBME8_Q81_106 } from './nbme8Block4';
import { NBME8_Q107_132 } from './nbme8Block5';
import { NBME8_Q133_158 } from './nbme8Block6';
import { NBME8_Q159_184 } from './nbme8Block7';

/** Questions whose concept and clues are written on the question itself. */
const NBME8_REST = [NBME8_Q29_54, NBME8_Q55_80, NBME8_Q81_106, NBME8_Q107_132, NBME8_Q133_158, NBME8_Q159_184].flat();
const ownInsights = qs => Object.fromEntries(qs.map(q => [q.id, { concept: q.concept, clues: q.clues, labClue: q.labClue, imageClue: q.imageClue }]));

/**
 * NBME self-assessments for Story Mode → Step 2 CK → NBME.
 *
 * Timing follows the real Step 2 CK: 60 minutes for a block of up to 40
 * questions, i.e. 90 seconds a question. A block's exam clock is its number of
 * questions × SECONDS_PER_QUESTION.
 */
export const SECONDS_PER_QUESTION = 90;

/**
 * Review insights kept apart from the question text: `concept` (the idea the
 * question tests, shown above the explanation), `clues` ([phrase, note]: the
 * first exact match of the phrase in the vignette becomes a tappable clue,
 * the note says what to think when you see it), `labClue` and `imageClue`.
 */
function insideClue(text, i) {
  const before = text.slice(0, i);
  return (before.match(/\{\{/g) || []).length > (before.match(/\}\}/g) || []).length;
}
function wrapClue(text, phrase, note) {
  if (!text) return null;
  let i = text.indexOf(phrase);
  while (i >= 0 && insideClue(text, i)) i = text.indexOf(phrase, i + 1);
  if (i < 0) return null;
  return `${text.slice(0, i)}{{${phrase}||${note}}}${text.slice(i + phrase.length)}`;
}
export function withInsights(questions, insights) {
  return questions.map((q) => {
    const m = insights[q.id];
    if (!m) return q;
    let { stem, stem2 } = q;
    for (const [phrase, note] of m.clues || []) {
      const a = wrapClue(stem, phrase, note);
      if (a) { stem = a; continue; }
      const b = wrapClue(stem2, phrase, note);
      if (b) stem2 = b;
    }
    return {
      ...q, stem, stem2,
      concept: m.concept ?? q.concept,
      labClue: m.labClue ?? q.labClue,
      imageClue: m.imageClue ?? q.imageClue,
    };
  });
}

/**
 * Blocks of 20, as the current NBME self-assessments are laid out. A form's
 * questions run in their original order (Block 1 of the old 4 × 50 layout is
 * questions 1–50, and so on), cut into blocks of BLOCK_SIZE. Blocks past the
 * questions written so far are listed as coming soon.
 *
 * Block ids are s1, s2, … (the old 50-question blocks were b1–b4), so a run or
 * score saved under the old layout is not mistaken for one of the new blocks.
 */
export const BLOCK_SIZE = 20;
function blocksOf(questions, formSize) {
  return Array.from({ length: Math.ceil(formSize / BLOCK_SIZE) }, (_, i) => {
    const qs = questions.slice(i * BLOCK_SIZE, (i + 1) * BLOCK_SIZE);
    return { id: `s${i + 1}`, name: `Block ${i + 1}`, questions: qs.length ? qs : null };
  });
}

export const NBME_FORMS = [
  {
    id: 'nbme8',
    name: 'NBME 8',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 8: 184 questions in ten blocks.',
    blocks: blocksOf([...withInsights([...BLOCK1_A, ...BLOCK1_B], NBME8_CONCEPTS), ...withInsights(NBME8_REST, ownInsights(NBME8_REST))], 184),
  },
  {
    id: 'nbme13',
    name: 'NBME 13',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 13: 200 questions in ten blocks of 20, with the official explanations.',
    blocks: blocksOf([NBME13_BLOCK1, NBME13_BLOCK2, NBME13_BLOCK3, NBME13_BLOCK4].flatMap(b => withInsights(b, NBME13_INSIGHTS)), 200),
  },
  ...[6, 7, 9, 10, 11, 12, 14, 15].map(n => ({ id: `nbme${n}`, name: `NBME ${n}`, blurb: 'Coming soon.', blocks: null })),
].sort((a, b) => Number(a.id.slice(4)) - Number(b.id.slice(4)));
