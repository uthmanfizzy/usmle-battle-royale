import { RP_CASES, RP_BY_ID, RP_CHAPTERS } from '../pharm/psych';
import { RC_CASES, RC_BY_ID, RC_CHAPTERS } from '../pharm/cardio';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_pharmacology', label: 'HY Pharmacology', theme: 'hq-screen--pharm hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyph_qb_seen', setupKey: 'mv_hyph_qb_setup',
  subjects: [
    { id: 'psych', name: 'Psychiatry', icon: '🛋️', open: true },
    { id: 'cardio', name: 'Cardiology', icon: '🫀', open: true },
  ],
  data: {
    psych: { cases: RP_CASES, chapters: RP_CHAPTERS },
    cardio: { cases: RC_CASES, chapters: RC_CHAPTERS },
  },
  byId: { ...RP_BY_ID, ...RC_BY_ID },
  chapters: [...RP_CHAPTERS, ...RC_CHAPTERS],
  kicker: 'HY Pharmacology · Qbank', h1: ['Name the ', 'drug', '.'],
  blurb: 'Uses, mechanisms, side effects, interactions and antidotes, against the clock. Tap the drug, then tap the clues to see why.',
  ask: 'Which drug?',
};
