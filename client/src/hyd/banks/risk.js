import { RISK_SUBJECTS, RISK_DATA, RISK_BY_ID, RISK_CHAPTERS } from '../risk/riskCases';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_risk', label: 'Risk Factors', theme: 'hq-screen--risk hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyr_qb_seen', setupKey: 'mv_hyr_qb_setup',
  sqlFile: 'hy-risk-ratings-migration.sql',
  // One-line facts: no lab table, and each card's recall line is already
  // "question: answer", so it is shown as written (not split into clozes).
  labs: null, allLabs: null, plainRecall: true,
  subjects: RISK_SUBJECTS, data: RISK_DATA,
  byId: RISK_BY_ID,
  chapters: RISK_CHAPTERS,
  kicker: 'Risk Factors · Qbank', h1: ['Number ', 'one', '?'],
  blurb: 'The #1 risk factor, the most common cause, the most serious complication: the one-liners the boards love, system by system. Tap an answer, then tap the bold clue to see why.',
  ask: 'Best answer?',
};
