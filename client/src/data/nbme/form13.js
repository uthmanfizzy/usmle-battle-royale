import { NBME13_BLOCK1 } from './nbme13Block1.js';
import { NBME13_BLOCK2 } from './nbme13Block2.js';
import { NBME13_BLOCK3 } from './nbme13Block3.js';
import { NBME13_BLOCK4 } from './nbme13Block4.js';
import { NBME13_INSIGHTS } from './nbme13Insights.js';
import { blocksOf, withInsights } from './blocks.js';
import heights from './step2Form13Scans.js';

const questions = [NBME13_BLOCK1, NBME13_BLOCK2, NBME13_BLOCK3, NBME13_BLOCK4].flatMap(b => withInsights(b, NBME13_INSIGHTS));

// Keep the interactive questions and their IDs. Source scans supplement the
// text, so they should not trigger the scan-only question layout.
export default blocksOf(questions.map((q, i) => {
  const [questionHeight, answerHeight] = heights[i];
  const page = { step: 2, form: 13, n: i + 1, width: 1480 };
  return {
    ...q,
    sourceScans: {
      question: { ...page, height: questionHeight },
      answer: { ...page, height: answerHeight, answer: true },
    },
  };
}));
