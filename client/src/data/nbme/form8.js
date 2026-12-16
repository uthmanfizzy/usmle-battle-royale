import { BLOCK1_A } from './nbme8Block1a';
import { BLOCK1_B } from './nbme8Block1b';
import { NBME8_CONCEPTS } from './nbme8Concepts';
import { NBME8_Q29_54 } from './nbme8Block2';
import { NBME8_Q55_80 } from './nbme8Block3';
import { NBME8_Q81_106 } from './nbme8Block4';
import { NBME8_Q107_132 } from './nbme8Block5';
import { NBME8_Q133_158 } from './nbme8Block6';
import { NBME8_Q159_184 } from './nbme8Block7';
import { blocksOf, withInsights } from './blocks';

/** Questions whose concept and clues are written on the question itself. */
const NBME8_REST = [NBME8_Q29_54, NBME8_Q55_80, NBME8_Q81_106, NBME8_Q107_132, NBME8_Q133_158, NBME8_Q159_184].flat();
const ownInsights = qs => Object.fromEntries(qs.map(q => [q.id, { concept: q.concept, clues: q.clues, labClue: q.labClue, imageClue: q.imageClue }]));

export default blocksOf([...withInsights([...BLOCK1_A, ...BLOCK1_B], NBME8_CONCEPTS), ...withInsights(NBME8_REST, ownInsights(NBME8_REST))]);
