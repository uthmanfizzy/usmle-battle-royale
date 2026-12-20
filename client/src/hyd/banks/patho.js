import { giPatho as gi } from '../giFun/index.js';
import pulm from '../pulmonary/patho.js';
import { PP_CASES, PP_BY_ID, PP_CHAPTERS } from '../patho/psych';
import { PN_CASES, PN_BY_ID, PN_CHAPTERS } from '../patho/renal';
import { PC_CASES, PC_BY_ID, PC_CHAPTERS } from '../patho/cardio';
import { PM_CASES, PM_BY_ID, PM_CHAPTERS } from '../patho/micro';
import { PATHO_CASES, PATHO_BY_ID, PATHO_CHAPTERS } from '../patho/pathoCases';
import { BP_CASES, BP_BY_ID, BP_CHAPTERS } from '../patho/biochem';
import { PE_CASES, PE_BY_ID, PE_CHAPTERS } from '../patho/endo';
import { PR_CASES, PR_BY_ID, PR_CHAPTERS } from '../patho/repro';
import { PH_CASES, PH_BY_ID, PH_CHAPTERS } from '../patho/heme';
import { PI_CASES, PI_BY_ID, PI_CHAPTERS } from '../patho/immuno';
import { HYF } from './hyDefaults';

const DATA = {
  gi: { cases: gi.cases, chapters: gi.chapters },
  pulm: { cases: pulm.cases, chapters: pulm.chapters },
  general: { cases: PATHO_CASES, chapters: PATHO_CHAPTERS },
  biochem: { cases: BP_CASES, chapters: BP_CHAPTERS },
  endo: { cases: PE_CASES, chapters: PE_CHAPTERS },
  repro: { cases: PR_CASES, chapters: PR_CHAPTERS },
  heme: { cases: PH_CASES, chapters: PH_CHAPTERS },
  immuno: { cases: PI_CASES, chapters: PI_CHAPTERS },
  psych: { cases: PP_CASES, chapters: PP_CHAPTERS },
  renal: { cases: PN_CASES, chapters: PN_CHAPTERS },
  cardio: { cases: PC_CASES, chapters: PC_CHAPTERS },
  micro: { cases: PM_CASES, chapters: PM_CHAPTERS },
};

export default {
  ...HYF,
  mode: 'hy_pathology', label: 'HY Pathology', theme: 'hq-screen--patho hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyp_qb_seen', setupKey: 'mv_hyp_qb_setup',
  subjects: [
    { id: 'general', name: 'General Pathology', icon: '🔬', open: true },
    { id: 'biochem', name: 'Biochemistry', icon: '⚗️', open: true },
    { id: 'endo', name: 'Endocrinology', icon: '🦋', open: true },
    { id: 'repro', name: 'Reproductive', icon: '🤰', open: true },
    { id: 'heme', name: 'Heme & Onc', icon: '🩸', open: true },
    { id: 'immuno', name: 'Immunology', icon: '🛡️', open: true },
    { id: 'psych', name: 'Psychiatry', icon: '🛋️', open: true },
    { id: 'renal', name: 'Renal', icon: '🫘', open: true },
    { id: 'cardio', name: 'Cardiology', icon: '🫀', open: true },
    { id: 'micro', name: 'Microbiology', icon: '🦠', open: true },
    { id: 'pulm', name: 'Pulmonology', icon: '🫁', open: true },
    { id: 'gi', name: 'Gastroenterology', icon: '🍽️', open: true },
  ],
  data: DATA,
  byId: { ...gi.byId, ...pulm.byId, ...PP_BY_ID, ...PN_BY_ID, ...PATHO_BY_ID, ...BP_BY_ID, ...PE_BY_ID, ...PR_BY_ID, ...PH_BY_ID, ...PI_BY_ID, ...PC_BY_ID, ...PM_BY_ID },
  chapters: Object.values(DATA).flatMap(d => d.chapters),
  kicker: 'HY Pathology · Qbank', h1: ['Read the ', 'slide', '.'],
  blurb: 'The mechanism behind the disease: what broke, and why it shows up the way it does. Tap an answer, then tap the clues to see why.',
  ask: 'Which process best explains this?',
};
