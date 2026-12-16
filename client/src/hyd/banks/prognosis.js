import { PROG_SUBJECTS, PROG_DATA, PROG_BY_ID, PROG_CHAPTERS } from '../prognosis/prognosisCases';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_prognosis', label: 'HY Prognosis', theme: 'hq-screen--prog hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hypg_qb_seen', setupKey: 'mv_hypg_qb_setup',
  sqlFile: 'hy-prognosis-ratings-migration.sql',
  labs: null, allLabs: null, plainRecall: true,
  subjects: PROG_SUBJECTS, data: PROG_DATA,
  byId: PROG_BY_ID,
  chapters: PROG_CHAPTERS,
  kicker: 'HY Prognosis · Qbank', h1: ['What happens ', 'next', '?'],
  blurb: 'The prognosis questions the boards love: how a disease runs, what predicts a good or bad outcome, the long-term risks and what to tell the patient. Tap an answer, then tap the bold clue to see why.',
  ask: 'Best answer?',
};
