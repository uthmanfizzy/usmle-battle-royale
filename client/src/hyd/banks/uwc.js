import { UWC_NEPHRO_CASES, UWC_NEPHRO_BY_ID, UWC_NEPHRO_CHAPTERS } from '../uwc/nephro.js';
import { UWC_ENDO_CASES, UWC_ENDO_BY_ID, UWC_ENDO_CHAPTERS } from '../uwc/endo.js';
import { UWC_PULM_CASES, UWC_PULM_BY_ID, UWC_PULM_CHAPTERS } from '../uwc/pulm.js';
import { UWC_REPRO_CASES, UWC_REPRO_BY_ID, UWC_REPRO_CHAPTERS } from '../uwc/repro.js';
import { UWC_IMMUNO_CASES, UWC_IMMUNO_BY_ID, UWC_IMMUNO_CHAPTERS } from '../uwc/immuno.js';
import { UWC_CARDIO_CASES, UWC_CARDIO_BY_ID, UWC_CARDIO_CHAPTERS } from '../uwc/cardio.js';
import { UWC_HEMONC_CASES, UWC_HEMONC_BY_ID, UWC_HEMONC_CHAPTERS } from '../uwc/hemonc.js';
import { UWC_MICRO_CASES, UWC_MICRO_BY_ID, UWC_MICRO_CHAPTERS } from '../uwc/micro.js';
import { UWC_PSYCH_CASES, UWC_PSYCH_BY_ID, UWC_PSYCH_CHAPTERS } from '../uwc/psych.js';
import { UWC_NEURO_CASES, UWC_NEURO_BY_ID, UWC_NEURO_CHAPTERS } from '../uwc/neuro.js';
import { UWC_GASTRO_CASES, UWC_GASTRO_BY_ID, UWC_GASTRO_CHAPTERS } from '../uwc/gastro.js';
import { UWC_MSK_CASES, UWC_MSK_BY_ID, UWC_MSK_CHAPTERS } from '../uwc/msk.js';
import { labsFor as uwcLabsFor, ALL_LABS as UWC_ALL_LABS } from '../uwc/labs.js';

import { withFollowUps } from '../uwc/followUps.js';

const DATA = {
  nephro: { cases: UWC_NEPHRO_CASES, chapters: UWC_NEPHRO_CHAPTERS },
  endo: { cases: UWC_ENDO_CASES, chapters: UWC_ENDO_CHAPTERS },
  pulm: { cases: UWC_PULM_CASES, chapters: UWC_PULM_CHAPTERS },
  repro: { cases: UWC_REPRO_CASES, chapters: UWC_REPRO_CHAPTERS },
  immuno: { cases: UWC_IMMUNO_CASES, chapters: UWC_IMMUNO_CHAPTERS },
  cardio: { cases: UWC_CARDIO_CASES, chapters: UWC_CARDIO_CHAPTERS },
  hemonc: { cases: UWC_HEMONC_CASES, chapters: UWC_HEMONC_CHAPTERS },
  micro: { cases: UWC_MICRO_CASES, chapters: UWC_MICRO_CHAPTERS },
  psych: { cases: UWC_PSYCH_CASES, chapters: UWC_PSYCH_CHAPTERS },
  neuro: { cases: UWC_NEURO_CASES, chapters: UWC_NEURO_CHAPTERS },
  gastro: { cases: UWC_GASTRO_CASES, chapters: UWC_GASTRO_CHAPTERS },
  msk: { cases: UWC_MSK_CASES, chapters: UWC_MSK_CHAPTERS },
};

const byId = { ...UWC_NEPHRO_BY_ID, ...UWC_ENDO_BY_ID, ...UWC_PULM_BY_ID, ...UWC_REPRO_BY_ID, ...UWC_IMMUNO_BY_ID, ...UWC_CARDIO_BY_ID, ...UWC_HEMONC_BY_ID, ...UWC_MICRO_BY_ID, ...UWC_PSYCH_BY_ID, ...UWC_NEURO_BY_ID, ...UWC_GASTRO_BY_ID, ...UWC_MSK_BY_ID };
for (const subject of Object.values(DATA)) {
  subject.cases = subject.cases.map(c => {
    const item = withFollowUps(c);
    byId[c.id] = { ...byId[c.id], ...item };
    return item;
  });
}

const bank = {
  mode: 'uw_concise', label: 'MW Concise', theme: 'hq-screen--uwc',
  reportBank: 'mw_concise', // "Report & skip" on a faulty case (QuestionIssues)
  extras: true, // display settings + the MW Original side panel (UwcExtras)
  // Setup can pick cases by the rating their MW Original question got in
  // Medworld (medworld_question_ratings, matched on each case's `src`).
  origRatings: true,
  subjectTheme: { nephro: 'hq-screen--uwc hq-screen--uwc-nephro', endo: 'hq-screen--uwc hq-screen--uwc-endo', pulm: 'hq-screen--uwc hq-screen--uwc-pulm', repro: 'hq-screen--uwc hq-screen--uwc-repro', immuno: 'hq-screen--uwc hq-screen--uwc-immuno', cardio: 'hq-screen--uwc hq-screen--uwc-cardio', hemonc: 'hq-screen--uwc hq-screen--uwc-hemonc', micro: 'hq-screen--uwc hq-screen--uwc-micro', psych: 'hq-screen--uwc hq-screen--uwc-psych', neuro: 'hq-screen--uwc hq-screen--uwc-neuro', gastro: 'hq-screen--uwc hq-screen--uwc-gastro', msk: 'hq-screen--uwc hq-screen--uwc-msk' },
  seenKey: 'mv_uwc_qb_seen', setupKey: 'mv_uwc_qb_setup',
  answerS: 40, readS: 55, sqlFile: 'uw-concise-ratings-migration.sql',
  labs: uwcLabsFor, allLabs: UWC_ALL_LABS, // the Labs panel (LabsPanel): mini-game + reference sheet
  subjects: [
    { id: 'nephro', name: 'Nephrology', icon: '🫘', open: true },
    { id: 'endo', name: 'Endocrinology', icon: '🦋', open: true },
    { id: 'pulm', name: 'Pulmonology', icon: '🫁', open: true },
    { id: 'repro', name: 'Reproductive', icon: '🤰', open: true },
    { id: 'immuno', name: 'Immunology', icon: '🛡️', open: true },
    { id: 'cardio', name: 'Cardiology', icon: '🫀', open: true },
    { id: 'hemonc', name: 'Hematology & Oncology', icon: '🩸', open: true },
    { id: 'micro', name: 'Microbiology', icon: '🦠', open: true },
    { id: 'psych', name: 'Psychiatry', icon: '💭', open: true },
    { id: 'neuro', name: 'Neurology', icon: '🧠', open: true },
    { id: 'gastro', name: 'Gastroenterology', icon: '🫃', open: true },
    { id: 'msk', name: 'Musculoskeletal', icon: '🦴', open: true },
  ],
  data: DATA,
  byId,
  chapters: Object.values(DATA).flatMap(d => d.chapters),
  describeCase,
  kicker: 'MW Concise · Qbank', h1: ['Medworld, ', 'concise', '.'],
  wordmark: ['Medworld', 'Concise'], // a plain title only: no kicker, blurb or stats
  blurb: 'The concepts from the MW bank as short cases: 40 s to answer, 55 s to read. After you answer, tap the highlighted clues to see why they happen, and tap any other choice to see why it is ruled out.',
  ask: 'Best answer?',
};

// Admin list of reported MW Concise cases: "Nephrology · Acid–base" beside an id.
let caseLabels = null;
function describeCase(id) {
  if (!caseLabels) {
    caseLabels = new Map();
    for (const subj of bank.subjects) {
      for (const c of bank.data[subj.id]?.cases || []) {
        const ch = bank.chapters.find(x => x.id === c.chapter);
        caseLabels.set(String(c.id), [subj.name, ch?.name].filter(Boolean).join(' · '));
      }
    }
  }
  return caseLabels.get(String(id)) || null;
}

export default bank;
