import { SCREEN_SUBJECTS, SCREEN_DATA, SCREEN_BY_ID, SCREEN_CHAPTERS } from '../screening/screeningCases';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_screening', label: 'HY Screening', theme: 'hq-screen--scr hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hys_qb_seen', setupKey: 'mv_hys_qb_setup',
  sqlFile: 'hy-screening-ratings-migration.sql',
  labs: null, allLabs: null, plainRecall: true,
  subjects: SCREEN_SUBJECTS, data: SCREEN_DATA,
  byId: SCREEN_BY_ID,
  chapters: SCREEN_CHAPTERS,
  kicker: 'HY Screening · Qbank', h1: ['Who gets ', 'screened', '?'],
  blurb: 'The USPSTF screening recommendations the boards test: who, at what age, with which test, how often, and what not to screen. Tap an answer, then tap the bold clue to see why.',
  ask: 'Best answer?',
};
