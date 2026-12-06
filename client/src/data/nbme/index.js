import { BLOCK1_A } from './nbme8Block1a';
import { BLOCK1_B } from './nbme8Block1b';
import { NBME13_BLOCK1 } from './nbme13Block1';
import { NBME13_BLOCK2 } from './nbme13Block2';
import { NBME13_BLOCK3 } from './nbme13Block3';
import { NBME13_BLOCK4 } from './nbme13Block4';
import { NBME13_INSIGHTS } from './nbme13Insights';
import { NBME8_CONCEPTS } from './nbme8Concepts';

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

export const NBME_FORMS = [
  {
    id: 'nbme8',
    name: 'NBME 8',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 8.',
    blocks: [
      { id: 'b1', name: 'Block 1', questions: withInsights([...BLOCK1_A, ...BLOCK1_B], NBME8_CONCEPTS) },
      { id: 'b2', name: 'Block 2', questions: null },
      { id: 'b3', name: 'Block 3', questions: null },
      { id: 'b4', name: 'Block 4', questions: null },
    ],
  },
  {
    id: 'nbme13',
    name: 'NBME 13',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 13: four blocks of 50 questions with the official explanations.',
    blocks: [
      { id: 'b1', name: 'Block 1', questions: withInsights(NBME13_BLOCK1, NBME13_INSIGHTS) },
      { id: 'b2', name: 'Block 2', questions: withInsights(NBME13_BLOCK2, NBME13_INSIGHTS) },
      { id: 'b3', name: 'Block 3', questions: withInsights(NBME13_BLOCK3, NBME13_INSIGHTS) },
      { id: 'b4', name: 'Block 4', questions: withInsights(NBME13_BLOCK4, NBME13_INSIGHTS) },
    ],
  },
  ...[6, 7, 9, 10, 11, 12, 14, 15].map(n => ({ id: `nbme${n}`, name: `NBME ${n}`, blurb: 'Coming soon.', blocks: null })),
].sort((a, b) => Number(a.id.slice(4)) - Number(b.id.slice(4)));
