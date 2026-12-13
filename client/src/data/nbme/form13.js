import { NBME13_BLOCK1 } from './nbme13Block1';
import { NBME13_BLOCK2 } from './nbme13Block2';
import { NBME13_BLOCK3 } from './nbme13Block3';
import { NBME13_BLOCK4 } from './nbme13Block4';
import { NBME13_INSIGHTS } from './nbme13Insights';
import { blocksOf, withInsights } from './blocks';

export default blocksOf([NBME13_BLOCK1, NBME13_BLOCK2, NBME13_BLOCK3, NBME13_BLOCK4].flatMap(b => withInsights(b, NBME13_INSIGHTS)));
