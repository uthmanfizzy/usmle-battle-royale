import { NS_SUBJECTS, NS_DATA, NS_BY_ID, NS_CHAPTERS } from '../nextstep/nextStepCases';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_next_step', label: 'Best Next Step', theme: 'hq-screen--nstep hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyns_qb_seen', setupKey: 'mv_hyns_qb_setup',
  sqlFile: 'hy-next-step-ratings-migration.sql',
  labs: null, allLabs: null, plainRecall: true,
  subjects: NS_SUBJECTS, data: NS_DATA,
  byId: NS_BY_ID,
  chapters: NS_CHAPTERS,
  kicker: 'Best Next Step · Step 2 CK', h1: ['What do you do ', 'next', '?'],
  blurb: 'Step 2 CK, one vignette at a time: the best initial test, the most accurate test, the next step in management or the treatment. The GI chapter in full, plus every card from your Anki deck (marked 🃏 Also in your Anki). Tap an answer, then tap the bold clue to see why.',
  ask: 'Best next step?',
};
