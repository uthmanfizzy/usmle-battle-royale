import { BLOCK1_A } from './nbme8Block1a';
import { BLOCK1_B } from './nbme8Block1b';
import { NBME13_BLOCK1 } from './nbme13Block1';
import { NBME13_BLOCK2 } from './nbme13Block2';
import { NBME13_BLOCK3 } from './nbme13Block3';
import { NBME13_BLOCK4 } from './nbme13Block4';

/**
 * NBME self-assessments for Story Mode → Step 2 CK → NBME.
 *
 * Timing follows the real Step 2 CK: 60 minutes for a block of up to 40
 * questions, i.e. 90 seconds a question. A block's exam clock is its number of
 * questions × SECONDS_PER_QUESTION.
 */
export const SECONDS_PER_QUESTION = 90;

export const NBME_FORMS = [
  {
    id: 'nbme8',
    name: 'NBME 8',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 8.',
    blocks: [
      { id: 'b1', name: 'Block 1', questions: [...BLOCK1_A, ...BLOCK1_B] },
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
      { id: 'b1', name: 'Block 1', questions: NBME13_BLOCK1 },
      { id: 'b2', name: 'Block 2', questions: NBME13_BLOCK2 },
      { id: 'b3', name: 'Block 3', questions: NBME13_BLOCK3 },
      { id: 'b4', name: 'Block 4', questions: NBME13_BLOCK4 },
    ],
  },
  ...[6, 7, 9, 10, 11, 12, 14, 15].map(n => ({ id: `nbme${n}`, name: `NBME ${n}`, blurb: 'Coming soon.', blocks: null })),
].sort((a, b) => Number(a.id.slice(4)) - Number(b.id.slice(4)));
