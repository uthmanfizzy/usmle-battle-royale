import { giPharm as gi } from '../giFun/index.js';
import { immunoPharm as immuno } from '../immunoFun/index.js';
import { reproPharm as repro } from '../reproFun/index.js';
import { endoPharm as endo } from '../endoFun/index.js';
import { renalPharm as renal } from '../renalFun/index.js';
import pulm from '../pulmonary/pharm.js';
import { RP_CASES, RP_BY_ID, RP_CHAPTERS } from '../pharm/psych';
import { RC_CASES, RC_BY_ID, RC_CHAPTERS } from '../pharm/cardio';
import { RB_CASES, RB_BY_ID, RB_CHAPTERS } from '../pharm/biochem';
import { RM_CASES, RM_BY_ID, RM_CHAPTERS } from '../pharm/micro';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_pharmacology', label: 'HY Pharmacology', theme: 'hq-screen--pharm hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyph_qb_seen', setupKey: 'mv_hyph_qb_setup',
  subjects: [
    { id: 'psych', name: 'Psychiatry', icon: '🛋️', open: true },
    { id: 'cardio', name: 'Cardiology', icon: '🫀', open: true },
    { id: 'biochem', name: 'Biochemistry', icon: '⚗️', open: true },
    { id: 'micro', name: 'Microbiology', icon: '🦠', open: true },
    { id: 'pulm', name: 'Pulmonology', icon: '🫁', open: true },
    { id: 'renal', name: 'Renal', icon: '🫘', open: true },
    { id: 'endo', name: 'Endocrinology', icon: '🦋', open: true },
    { id: 'repro', name: 'Reproductive', icon: '🌸', open: true },
    { id: 'immuno', name: 'Immunology', icon: '🛡️', open: true },
    { id: 'gi', name: 'Gastroenterology', icon: '🍽️', open: true },
  ],
  data: {
    gi: { cases: gi.cases, chapters: gi.chapters },
    immuno: { cases: immuno.cases, chapters: immuno.chapters },
    repro: { cases: repro.cases, chapters: repro.chapters },
    endo: { cases: endo.cases, chapters: endo.chapters },
    renal: { cases: renal.cases, chapters: renal.chapters },
    pulm: { cases: pulm.cases, chapters: pulm.chapters },
    psych: { cases: RP_CASES, chapters: RP_CHAPTERS },
    cardio: { cases: RC_CASES, chapters: RC_CHAPTERS },
    biochem: { cases: RB_CASES, chapters: RB_CHAPTERS },
    micro: { cases: RM_CASES, chapters: RM_CHAPTERS },
  },
  byId: { ...gi.byId, ...immuno.byId, ...repro.byId, ...endo.byId, ...renal.byId, ...pulm.byId, ...RP_BY_ID, ...RC_BY_ID, ...RB_BY_ID, ...RM_BY_ID },
  chapters: [...immuno.chapters, ...repro.chapters, ...endo.chapters, ...renal.chapters, ...pulm.chapters, ...RP_CHAPTERS, ...RC_CHAPTERS, ...RB_CHAPTERS, ...RM_CHAPTERS, ...gi.chapters],
  kicker: 'HY Pharmacology · Qbank', h1: ['Name the ', 'drug', '.'],
  blurb: 'Uses, mechanisms, side effects, interactions and antidotes, against the clock. Tap the drug, then tap the clues to see why.',
  ask: 'Which drug?',
};
