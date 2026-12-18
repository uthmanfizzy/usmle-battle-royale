import { BIO_CASES, BIO_BY_ID, BIO_CHAPTERS, INHERIT_LABEL } from '../bioCases';
import QB from '../qbank/bioQbank';
import { IMMUNO_CASES, IMMUNO_BY_ID, IMMUNO_CHAPTERS } from '../immuno/immunoCases';
import { HEME_CASES, HEME_BY_ID, HEME_CHAPTERS } from '../heme/hemeCases';
import { REPRO_CASES, REPRO_BY_ID, REPRO_CHAPTERS } from '../repro/reproCases';
import { MICRO_CASES, MICRO_BY_ID, MICRO_CHAPTERS } from '../micro/microCases';
import { RENAL_CASES, RENAL_BY_ID, RENAL_CHAPTERS } from '../renal/renalCases';
import { RESP_CASES, RESP_BY_ID, RESP_CHAPTERS } from '../resp/respCases';
import { ENDO_CASES, ENDO_BY_ID, ENDO_CHAPTERS } from '../endo/endoCases';
import { GI_CASES, GI_BY_ID, GI_CHAPTERS } from '../gi/giCases';
import { PSYCH_CASES, PSYCH_BY_ID, PSYCH_CHAPTERS } from '../psych/psychCases';
import { CARDIO_CASES, CARDIO_BY_ID, CARDIO_CHAPTERS } from '../cardio/cardioCases';
import { HYF } from './hyDefaults';

const SUBJECTS = [
  { id: 'biochem', name: 'Biochemistry', icon: '⚗️', open: true },
  { id: 'immuno', name: 'Immunology', icon: '🛡️', open: true },
  { id: 'heme', name: 'Heme & Onc', icon: '🩸', open: true },
  { id: 'repro', name: 'Reproductive', icon: '🤰', open: true },
  { id: 'micro', name: 'Microbiology', icon: '🦠', open: true },
  { id: 'renal', name: 'Renal', icon: '🫘', open: true },
  { id: 'resp', name: 'Respiratory', icon: '🫁', open: true },
  { id: 'endo', name: 'Endocrinology', icon: '🦋', open: true },
  { id: 'gi', name: 'Gastrointestinal', icon: '🍽️', open: true },
  { id: 'psych', name: 'Psychiatry', icon: '🛋️', open: true },
  { id: 'cardio', name: 'Cardiology', icon: '🫀', open: true },
  { id: 'neuro', name: 'Neurology', icon: '🧠' },
];

// Each open subject's cases and wards. Ids are unique across subjects (the
// Immunology ones start im_), so one lookup serves every subject.
const DATA = {
  biochem: { cases: BIO_CASES, chapters: BIO_CHAPTERS },
  immuno: { cases: IMMUNO_CASES, chapters: IMMUNO_CHAPTERS },
  heme: { cases: HEME_CASES, chapters: HEME_CHAPTERS },
  repro: { cases: REPRO_CASES, chapters: REPRO_CHAPTERS },
  micro: { cases: MICRO_CASES, chapters: MICRO_CHAPTERS },
  renal: { cases: RENAL_CASES, chapters: RENAL_CHAPTERS },
  resp: { cases: RESP_CASES, chapters: RESP_CHAPTERS },
  endo: { cases: ENDO_CASES, chapters: ENDO_CHAPTERS },
  gi: { cases: GI_CASES, chapters: GI_CHAPTERS },
  psych: { cases: PSYCH_CASES, chapters: PSYCH_CHAPTERS },
  cardio: { cases: CARDIO_CASES, chapters: CARDIO_CHAPTERS },
};

export default {
  ...HYF,
  mode: 'hy_diseases', label: 'HY Diseases', theme: 'hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyd_qb_seen', setupKey: 'mv_hyd_qb_setup',
  subjects: SUBJECTS, data: DATA,
  byId: {
    // One differential in strongOptions references Pathology. Only its label is needed.
    pa_lems: { name: 'Lambert-Eaton myasthenic syndrome' },
    ...BIO_BY_ID, ...IMMUNO_BY_ID, ...HEME_BY_ID, ...REPRO_BY_ID, ...MICRO_BY_ID, ...RENAL_BY_ID, ...RESP_BY_ID, ...ENDO_BY_ID, ...GI_BY_ID, ...PSYCH_BY_ID, ...CARDIO_BY_ID,
  },
  chapters: Object.values(DATA).flatMap(d => d.chapters),
  cards: QB, inheritLabel: INHERIT_LABEL,
  kicker: 'HY Diseases · Qbank', h1: ['Name the ', 'disease', '.'],
  blurb: 'Short, high-yield cases against the clock. Tap a diagnosis to lock it in, then tap the highlighted clues to see why they happen.',
  ask: 'Most likely diagnosis?',
};
