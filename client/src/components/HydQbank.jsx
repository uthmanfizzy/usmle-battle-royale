import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BIO_CASES, BIO_BY_ID, BIO_CHAPTERS, INHERIT_LABEL } from '../hyd/bioCases';
import QB from '../hyd/qbank/bioQbank';
import { IMMUNO_CASES, IMMUNO_BY_ID, IMMUNO_CHAPTERS } from '../hyd/immuno/immunoCases';
import { hydSfx } from '../hydSfx';
import { uwcSfx, setUwcSound } from '../uwcSfx';
// Sounds: MW Concise has its own set (uwcSfx, set from its settings); the HY
// banks keep hydSfx. HydQbank picks the active set for the bank it shows.
let activeSfx = hydSfx;
const S = new Proxy({}, { get: (_, k) => activeSfx[k] || hydSfx[k] || (() => {}) });
import { createHydMusic, hydMusicPref, setHydMusicPref } from '../hydMusic';
import { HEME_CASES, HEME_BY_ID, HEME_CHAPTERS } from '../hyd/heme/hemeCases';
import { REPRO_CASES, REPRO_BY_ID, REPRO_CHAPTERS } from '../hyd/repro/reproCases';
import { MICRO_CASES, MICRO_BY_ID, MICRO_CHAPTERS } from '../hyd/micro/microCases';
import { RENAL_CASES, RENAL_BY_ID, RENAL_CHAPTERS } from '../hyd/renal/renalCases';
import { RESP_CASES, RESP_BY_ID, RESP_CHAPTERS } from '../hyd/resp/respCases';
import { ENDO_CASES, ENDO_BY_ID, ENDO_CHAPTERS } from '../hyd/endo/endoCases';
import { GI_CASES, GI_BY_ID, GI_CHAPTERS } from '../hyd/gi/giCases';
import { PSYCH_CASES, PSYCH_BY_ID, PSYCH_CHAPTERS } from '../hyd/psych/psychCases';
import { PP_CASES, PP_BY_ID, PP_CHAPTERS } from '../hyd/patho/psych';
import { RP_CASES, RP_BY_ID, RP_CHAPTERS } from '../hyd/pharm/psych';
import { PN_CASES, PN_BY_ID, PN_CHAPTERS } from '../hyd/patho/renal';
import { UWC_NEPHRO_CASES, UWC_NEPHRO_BY_ID, UWC_NEPHRO_CHAPTERS } from '../hyd/uwc/nephro';
import { UWC_ENDO_CASES, UWC_ENDO_BY_ID, UWC_ENDO_CHAPTERS } from '../hyd/uwc/endo';
import { UWC_PULM_CASES, UWC_PULM_BY_ID, UWC_PULM_CHAPTERS } from '../hyd/uwc/pulm';
import { UWC_REPRO_CASES, UWC_REPRO_BY_ID, UWC_REPRO_CHAPTERS } from '../hyd/uwc/repro';
import { UWC_IMMUNO_CASES, UWC_IMMUNO_BY_ID, UWC_IMMUNO_CHAPTERS } from '../hyd/uwc/immuno';
import { UWC_CARDIO_CASES, UWC_CARDIO_BY_ID, UWC_CARDIO_CHAPTERS } from '../hyd/uwc/cardio';
import { UWC_HEMONC_CASES, UWC_HEMONC_BY_ID, UWC_HEMONC_CHAPTERS } from '../hyd/uwc/hemonc';
import { UWC_MICRO_CASES, UWC_MICRO_BY_ID, UWC_MICRO_CHAPTERS } from '../hyd/uwc/micro';
import { BIGOTRY_SUBJECTS, BIGOTRY_DATA, BIGOTRY_BY_ID, BIGOTRY_CHAPTERS } from '../hyd/bigotry/bigotryCases';
import { RISK_SUBJECTS, RISK_DATA, RISK_BY_ID, RISK_CHAPTERS } from '../hyd/risk/riskCases';
import { ANAT_SUBJECTS, ANAT_DATA, ANAT_BY_ID, ANAT_CHAPTERS } from '../hyd/anatomy/anatomyCases';
import { SCREEN_SUBJECTS, SCREEN_DATA, SCREEN_BY_ID, SCREEN_CHAPTERS } from '../hyd/screening/screeningCases';
import { PROG_SUBJECTS, PROG_DATA, PROG_BY_ID, PROG_CHAPTERS } from '../hyd/prognosis/prognosisCases';
import { PU_SUBJECTS, PU_DATA, PU_BY_ID, PU_CHAPTERS } from '../hyd/pastusmle/pastUsmleCases';
import { NS_SUBJECTS, NS_DATA, NS_BY_ID, NS_CHAPTERS } from '../hyd/nextstep/nextStepCases';
import { labsFor as uwcLabsFor, ALL_LABS as UWC_ALL_LABS } from '../hyd/uwc/labs';
import { labsFromStem } from '../hyd/stemLabs';
import { recallCardsOf } from '../hyd/recallCards';
import { strongLookalikes } from '../hyd/strongOptions';
import { PATHO_CASES, PATHO_BY_ID, PATHO_CHAPTERS } from '../hyd/patho/pathoCases';
import { BP_CASES, BP_BY_ID, BP_CHAPTERS } from '../hyd/patho/biochem';
import { PE_CASES, PE_BY_ID, PE_CHAPTERS } from '../hyd/patho/endo';
import { PR_CASES, PR_BY_ID, PR_CHAPTERS } from '../hyd/patho/repro';
import { PH_CASES, PH_BY_ID, PH_CHAPTERS } from '../hyd/patho/heme';
import { PI_CASES, PI_BY_ID, PI_CHAPTERS } from '../hyd/patho/immuno';
import { useFaRatings, useMyFaRatings, useMwOriginalRatings, FA_RATING_GROUPS, FA_RATINGS, FA_RATING_FILTERS } from './FARatings';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import './HydQbank.css';
import './MwSetup.css';
import './BigotrySetup.css';
import { ReportIssueDialog, QuestionIssuesBadge } from './QuestionIssues';
import { useMwOriginalFlags, OriginalFlagButton, OriginalFlagToast } from './MwOriginalFlags';
import { useUwcPrefs, uwcScreenProps, UwcSettings, UwcOriginal, withOriginalOptions, UwcFigures, UwcLabTable } from './UwcExtras';

/**
 * HY Fun Qbank, Buzz Fun style. One machine, several banks (BANKS below):
 * HY Diseases (/hy-diseases) and HY Pathology (/hy-pathology), each with its
 * own subjects, wording and colours. Story Mode's "HY Fun" card opens the
 * hub (/hy-fun), which links to each bank's setup page.
 *
 * Setup: subject (Biochemistry open, the rest coming), wards (chapters), how
 * many questions this cycle, and whether to skip the ones done today.
 * Run: a condensed HY vignette, 40 s to tap a diagnosis (tapping IS the
 * answer), then the explanation, which stays until the student moves on:
 * tapping a self-rating saves it AND moves on, or Submit moves on unrated.
 * Nothing moves on by itself.
 * After answering, the highlighted clues in the stem open a small pop-up
 * saying why each one happens. Pause freezes both clocks.
 *
 * Content: hyd/qbank/bioQbank.js, keyed by the case ids in hyd/bioCases.js,
 * whose lookalikes are the wrong options; hyd/patho/pathoCases.js for
 * Pathology.
 *
 * Ratings: under each explanation, the same six self-ratings as the FA modes
 * (Knowledge Gap … Long-term Memory), saved per bank in fa_question_ratings
 * (hy-fun-ratings-migration.sql). Setup can then filter the pool by rating.
 */

const SIZES = [5, 10, 20, 40];

// Subjects. Only Biochemistry has cases so far; the rest show as "soon".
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
  { id: 'neuro', name: 'Neurology', icon: '🧠' },
  { id: 'cardio', name: 'Cardiology', icon: '🫀' },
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
};
const BY_ID = { ...BIO_BY_ID, ...IMMUNO_BY_ID, ...HEME_BY_ID, ...REPRO_BY_ID, ...MICRO_BY_ID, ...RENAL_BY_ID, ...RESP_BY_ID, ...ENDO_BY_ID, ...GI_BY_ID, ...PATHO_BY_ID, ...BP_BY_ID, ...PE_BY_ID, ...PR_BY_ID, ...PH_BY_ID, ...PI_BY_ID, ...PSYCH_BY_ID, ...PP_BY_ID, ...RP_BY_ID, ...PN_BY_ID, ...UWC_NEPHRO_BY_ID, ...UWC_ENDO_BY_ID, ...UWC_PULM_BY_ID, ...UWC_REPRO_BY_ID, ...UWC_IMMUNO_BY_ID, ...UWC_CARDIO_BY_ID, ...UWC_HEMONC_BY_ID, ...UWC_MICRO_BY_ID, ...BIGOTRY_BY_ID, ...RISK_BY_ID, ...ANAT_BY_ID, ...SCREEN_BY_ID, ...PROG_BY_ID, ...PU_BY_ID, ...NS_BY_ID };
const CHAPTERS = [...BIO_CHAPTERS, ...IMMUNO_CHAPTERS, ...HEME_CHAPTERS, ...REPRO_CHAPTERS, ...MICRO_CHAPTERS, ...RENAL_CHAPTERS, ...RESP_CHAPTERS, ...ENDO_CHAPTERS, ...GI_CHAPTERS, ...PATHO_CHAPTERS, ...BP_CHAPTERS, ...PE_CHAPTERS, ...PR_CHAPTERS, ...PH_CHAPTERS, ...PI_CHAPTERS, ...PSYCH_CHAPTERS, ...PP_CHAPTERS, ...RP_CHAPTERS, ...PN_CHAPTERS, ...UWC_NEPHRO_CHAPTERS, ...UWC_ENDO_CHAPTERS, ...UWC_PULM_CHAPTERS, ...UWC_REPRO_CHAPTERS, ...UWC_IMMUNO_CHAPTERS, ...UWC_CARDIO_CHAPTERS, ...UWC_HEMONC_CHAPTERS, ...UWC_MICRO_CHAPTERS, ...BIGOTRY_CHAPTERS, ...RISK_CHAPTERS, ...ANAT_CHAPTERS, ...SCREEN_CHAPTERS, ...PROG_CHAPTERS, ...PU_CHAPTERS, ...NS_CHAPTERS];
// The subject name sent to Daily Activity and shown on study presence.
const SUBJECT_NAME = { biochem: 'Biochemistry', immuno: 'Immunology', heme: 'Haematology & Oncology', repro: 'Reproductive', micro: 'Microbiology', renal: 'Renal', resp: 'Respiratory', endo: 'Endocrinology', gi: 'Gastrointestinal', psych: 'Psychiatry', general: 'General Pathology', nephro: 'Nephrology', ancestry: 'Ancestry', place: 'Place & travel', exposure: 'Exposure & job', ...Object.fromEntries(RISK_SUBJECTS.map(x => [x.id, x.name])), ...Object.fromEntries(ANAT_SUBJECTS.map(x => [x.id, x.name])), ...Object.fromEntries(SCREEN_SUBJECTS.map(x => [x.id, x.name])), ...Object.fromEntries(PROG_SUBJECTS.map(x => [x.id, x.name])), ...Object.fromEntries(PU_SUBJECTS.map(x => [x.id, x.name])), ...Object.fromEntries(NS_SUBJECTS.map(x => [x.id, x.name])) };

/**
 * The banks. `mode` is the key for Daily Activity / Study Time and for the
 * ratings table; `theme` is an extra class on .hq-screen that swaps the
 * colour tokens (HydQbank.css). Storage keys stay as they were for Diseases
 * so nobody loses today's "done" list or their setup.
 */
// HY Fun banks (Diseases, Pathology, Pharmacology): the MW Concise toolkit
// (UwcExtras): the Settings sheet (look, colours, font, size, spacing, width,
// layout, timing, sound, animation), the explanation one sentence per line
// with "Lock it in" recall cards, and a lab table built from the labs the
// stem states (stemLabs.js). Their own settings, kept apart from MW Concise's.
const HYF = {
  extras: true, hyf: true,
  prefsKey: 'mv_hyf_prefs_v1',
  // HY Fun's old feel: clues highlighted from the start, the explanation waits.
  prefDefaults: { hintsDefault: true, readS: 0, confidence: false },
  labs: (_id, c) => labsFromStem(cardOf(c)), allLabs: UWC_ALL_LABS,
};

export const BANKS = {
  diseases: {
    ...HYF,
    mode: 'hy_diseases', label: 'HY Diseases', theme: 'hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hyd_qb_seen', setupKey: 'mv_hyd_qb_setup',
    subjects: SUBJECTS, data: DATA,
    kicker: 'HY Diseases · Qbank', h1: ['Name the ', 'disease', '.'],
    blurb: 'Short, high-yield cases against the clock. Tap a diagnosis to lock it in, then tap the highlighted clues to see why they happen.',
    ask: 'Most likely diagnosis?',
  },
  patho: {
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
    ],
    data: {
      general: { cases: PATHO_CASES, chapters: PATHO_CHAPTERS },
      biochem: { cases: BP_CASES, chapters: BP_CHAPTERS },
      endo: { cases: PE_CASES, chapters: PE_CHAPTERS },
      repro: { cases: PR_CASES, chapters: PR_CHAPTERS },
      heme: { cases: PH_CASES, chapters: PH_CHAPTERS },
      immuno: { cases: PI_CASES, chapters: PI_CHAPTERS },
      psych: { cases: PP_CASES, chapters: PP_CHAPTERS },
      renal: { cases: PN_CASES, chapters: PN_CHAPTERS },
    },
    kicker: 'HY Pathology · Qbank', h1: ['Read the ', 'slide', '.'],
    blurb: 'The mechanism behind the disease: what broke, and why it shows up the way it does. Tap an answer, then tap the clues to see why.',
    ask: 'Which process best explains this?',
  },
  pharm: {
    ...HYF,
    mode: 'hy_pharmacology', label: 'HY Pharmacology', theme: 'hq-screen--pharm hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hyph_qb_seen', setupKey: 'mv_hyph_qb_setup',
    subjects: [
      { id: 'psych', name: 'Psychiatry', icon: '🛋️', open: true },
    ],
    data: {
      psych: { cases: RP_CASES, chapters: RP_CHAPTERS },
    },
    kicker: 'HY Pharmacology · Qbank', h1: ['Name the ', 'drug', '.'],
    blurb: 'Uses, mechanisms, side effects, interactions and antidotes, against the clock. Tap the drug, then tap the clues to see why.',
    ask: 'Which drug?',
  },
  // HY Bigotry: who walks in with what. The patient's ancestry, place or
  // exposure is the key clue (hyd/bigotry/bigotryCases.js). Shows the ward
  // list with progress and a per-question list with each rating.
  bigotry: {
    ...HYF,
    mode: 'hy_bigotry', label: 'HY Bigotry', theme: 'hq-screen--bigotry hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hyb_qb_seen', setupKey: 'mv_hyb_qb_setup',
    sqlFile: 'hy-bigotry-ratings-migration.sql',
    // Its own opener (BigotrySetup), no wards and no Settings sheet: fixed
    // display prefs under their own key so HY Fun's settings never reach it.
    caseFiles: true, noSettings: true, prefsKey: 'mv_hyb_prefs_v1', prefDefaults: { ...HYF.prefDefaults, look: 'arcade', split: 'stacked' },
    subjects: BIGOTRY_SUBJECTS, data: BIGOTRY_DATA,
    kicker: 'HY Bigotry · Qbank', h1: ['Who walks ', 'in', '?'],
    blurb: 'Every vignette tells you who the patient is before what is wrong: ancestry, where they live or travelled, what they do. Name the classic diagnosis, then tap the bold clue to see why it matters. These raise the odds; they never settle the diagnosis.',
    ask: 'Most likely diagnosis?',
  },
  // HY Risk Factors: the "#1 risk factor / most common cause / most serious
  // complication" list as quick cards (hyd/risk/riskCases.js). Subjects are
  // systems; wards are the kind of fact.
  risk: {
    ...HYF,
    mode: 'hy_risk', label: 'Risk Factors', theme: 'hq-screen--risk hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hyr_qb_seen', setupKey: 'mv_hyr_qb_setup',
    sqlFile: 'hy-risk-ratings-migration.sql',
    // One-line facts: no lab table, and each card's recall line is already
    // "question: answer", so it is shown as written (not split into clozes).
    labs: null, allLabs: null, plainRecall: true,
    subjects: RISK_SUBJECTS, data: RISK_DATA,
    kicker: 'Risk Factors · Qbank', h1: ['Number ', 'one', '?'],
    blurb: 'The #1 risk factor, the most common cause, the most serious complication: the one-liners the boards love, system by system. Tap an answer, then tap the bold clue to see why.',
    ask: 'Best answer?',
  },
  // HY Anatomy: the "100 most important D&GA conceptions" notes as quick
  // cards (hyd/anatomy/anatomyCases.js). Subjects are regions; wards are the
  // kind of fact (development, clinical, landmarks, nerves, bones, vessels).
  anatomy: {
    ...HYF,
    mode: 'hy_anatomy', label: 'HY Anatomy', theme: 'hq-screen--anat hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hya_qb_seen', setupKey: 'mv_hya_qb_setup',
    sqlFile: 'hy-anatomy-ratings-migration.sql',
    labs: null, allLabs: null, plainRecall: true,
    subjects: ANAT_SUBJECTS, data: ANAT_DATA,
    kicker: 'HY Anatomy · Qbank', h1: ['Know your ', 'anatomy', '.'],
    blurb: 'The 100 anatomy and embryology concepts the boards keep testing: nerve injuries, landmarks, vessels, hernias, clefts and cysts, region by region. Tap an answer, then tap the bold clue to see why.',
    ask: 'Best answer?',
  },
  // HY Screening: the USPSTF screening recommendations (Grade A & B, plus
  // the C / D / I and newborn lists) as quick cards
  // (hyd/screening/screeningCases.js). Subjects are areas of practice; wards
  // are the kind of fact (who and when, test and interval, grade, do not screen).
  screening: {
    ...HYF,
    mode: 'hy_screening', label: 'HY Screening', theme: 'hq-screen--scr hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hys_qb_seen', setupKey: 'mv_hys_qb_setup',
    sqlFile: 'hy-screening-ratings-migration.sql',
    labs: null, allLabs: null, plainRecall: true,
    subjects: SCREEN_SUBJECTS, data: SCREEN_DATA,
    kicker: 'HY Screening · Qbank', h1: ['Who gets ', 'screened', '?'],
    blurb: 'The USPSTF screening recommendations the boards test: who, at what age, with which test, how often, and what not to screen. Tap an answer, then tap the bold clue to see why.',
    ask: 'Best answer?',
  },
  // HY Prognosis: the board prognosis points (natural course, prognostic
  // factors, long-term risk, counselling) as quick cards
  // (hyd/prognosis/prognosisCases.js). Subjects are systems.
  prognosis: {
    ...HYF,
    mode: 'hy_prognosis', label: 'HY Prognosis', theme: 'hq-screen--prog hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hypg_qb_seen', setupKey: 'mv_hypg_qb_setup',
    sqlFile: 'hy-prognosis-ratings-migration.sql',
    labs: null, allLabs: null, plainRecall: true,
    subjects: PROG_SUBJECTS, data: PROG_DATA,
    kicker: 'HY Prognosis · Qbank', h1: ['What happens ', 'next', '?'],
    blurb: 'The prognosis questions the boards love: how a disease runs, what predicts a good or bad outcome, the long-term risks and what to tell the patient. Tap an answer, then tap the bold clue to see why.',
    ask: 'Best answer?',
  },
  // Past USMLE: recalled questions from past USMLE Step 1 exams as quick
  // cards (hyd/pastusmle/pastUsmleCases.js). Subjects are the disciplines,
  // wards are the recall collections.
  pastusmle: {
    ...HYF,
    mode: 'past_usmle', label: 'Past USMLE', theme: 'hq-screen--pastu hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hypu_qb_seen', setupKey: 'mv_hypu_qb_setup',
    sqlFile: 'past-usmle-ratings-migration.sql',
    labs: null, allLabs: null, plainRecall: true,
    subjects: PU_SUBJECTS, data: PU_DATA,
    kicker: 'Past USMLE · Step 1', h1: ['What did the exam ', 'ask', '?'],
    blurb: 'Questions recalled by students who sat USMLE Step 1, rebuilt as quick cards: the fact the exam asked, the answer and why. Tap an answer, then tap the bold clue to see why.',
    ask: 'Best answer?',
  },
  // Best Next Step (Step 2 CK HY Fun): every disease in the Step 2 CK GI
  // chapter as its best initial test, most accurate test, next step or
  // treatment (hyd/nextstep/nextStepCases.js), with the chapter's figures.
  nextstep: {
    ...HYF,
    mode: 'hy_next_step', label: 'Best Next Step', theme: 'hq-screen--nstep hq-screen--uwc hq-screen--hyf',
    seenKey: 'mv_hyns_qb_seen', setupKey: 'mv_hyns_qb_setup',
    sqlFile: 'hy-next-step-ratings-migration.sql',
    labs: null, allLabs: null, plainRecall: true,
    subjects: NS_SUBJECTS, data: NS_DATA,
    kicker: 'Best Next Step · Step 2 CK', h1: ['What do you do ', 'next', '?'],
    blurb: 'Step 2 CK, one vignette at a time: the best initial test, the most accurate test, the next step in management or the treatment. The GI chapter in full, plus every card from your Anki deck (marked 🃏 Also in your Anki). Tap an answer, then tap the bold clue to see why.',
    ask: 'Best next step?',
  },
  // MW Concise: original short cases on the concepts the MW nephrology (and
  // later other) questions test. Each case carries its own answer choices
  // (a + wrong), 40 s to answer and 45 s to read, and each system has its
  // own colours (subjectTheme).
  uwc: {
    mode: 'uw_concise', label: 'MW Concise', theme: 'hq-screen--uwc',
    reportBank: 'mw_concise', // "Report & skip" on a faulty case (QuestionIssues)
    extras: true, // display settings + the MW Original side panel (UwcExtras)
    // Setup can pick cases by the rating their MW Original question got in
    // Medworld (medworld_question_ratings, matched on each case's `src`).
    origRatings: true,
    subjectTheme: { nephro: 'hq-screen--uwc hq-screen--uwc-nephro', endo: 'hq-screen--uwc hq-screen--uwc-endo', pulm: 'hq-screen--uwc hq-screen--uwc-pulm', repro: 'hq-screen--uwc hq-screen--uwc-repro', immuno: 'hq-screen--uwc hq-screen--uwc-immuno', cardio: 'hq-screen--uwc hq-screen--uwc-cardio', hemonc: 'hq-screen--uwc hq-screen--uwc-hemonc', micro: 'hq-screen--uwc hq-screen--uwc-micro' },
    seenKey: 'mv_uwc_qb_seen', setupKey: 'mv_uwc_qb_setup',
    answerS: 40, readS: 45, sqlFile: 'uw-concise-ratings-migration.sql',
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
    ],
    data: {
      nephro: { cases: UWC_NEPHRO_CASES, chapters: UWC_NEPHRO_CHAPTERS },
      endo: { cases: UWC_ENDO_CASES, chapters: UWC_ENDO_CHAPTERS },
      pulm: { cases: UWC_PULM_CASES, chapters: UWC_PULM_CHAPTERS },
      repro: { cases: UWC_REPRO_CASES, chapters: UWC_REPRO_CHAPTERS },
      immuno: { cases: UWC_IMMUNO_CASES, chapters: UWC_IMMUNO_CHAPTERS },
      cardio: { cases: UWC_CARDIO_CASES, chapters: UWC_CARDIO_CHAPTERS },
      hemonc: { cases: UWC_HEMONC_CASES, chapters: UWC_HEMONC_CHAPTERS },
      micro: { cases: UWC_MICRO_CASES, chapters: UWC_MICRO_CHAPTERS },
    },
    kicker: 'MW Concise · Qbank', h1: ['Medworld, ', 'concise', '.'],
    wordmark: ['Medworld', 'Concise'], // a plain title only: no kicker, blurb or stats
    blurb: 'The concepts from the MW bank as short cases: 40 s to answer, 45 s to read. After you answer, tap the highlighted clues to see why they happen, and tap any other choice to see why it is ruled out.',
    ask: 'Best answer?',
  },
};
const answerSOf = (bank) => bank.answerS || 40;
// Admin list of reported MW Concise cases: "Nephrology · Acid–base" beside an id.
let caseLabels = null;
function describeCase(id) {
  if (!caseLabels) {
    caseLabels = new Map();
    const b = BANKS.uwc;
    for (const subj of b.subjects) {
      for (const c of b.data[subj.id]?.cases || []) {
        const ch = CHAPTERS.find(x => x.id === c.chapter);
        caseLabels.set(String(c.id), [subj.name, ch?.name].filter(Boolean).join(' · '));
      }
    }
  }
  return caseLabels.get(String(id)) || null;
}
// The setup blurb with the student's own clock lengths (MW Concise settings).
function timedBlurb(text, answerS, readS) {
  let t = String(text || '');
  if (answerS != null) t = t.replace(/\d+ s to answer/, answerS ? `${answerS} s to answer` : 'no answer clock');
  if (readS != null) t = t.replace(/\d+ s to read/, readS ? `${readS} s to read` : 'read at your own pace');
  return t;
}
const themeOf = (bank, subject) => bank.subjectTheme?.[subject] || bank.theme;
// The choices on a card: HY cases offer their look-alike cases; MW Concise
// cases carry their own (a = the answer, wrong = { choice: why it is ruled out }).
const LETTERS = 'ABCDEFGHIJ';
function choicesOf(c) {
  // MW Concise case with its MW Original question's options loaded (c.orig):
  // those options, in their order, with the original correct letter. A
  // Concise why-not note still shows where the option text matches.
  if (c.orig) {
    const opts = c.orig.options;
    // `ow` holds a why-not note per MW Original choice letter ({ B: '...' });
    // `ok`, per letter too, the scenario in which that choice WOULD be right.
    return { correct: opts[LETTERS.indexOf(c.orig.correct)], items: opts.map((o, i) => ({ key: o, label: o, why: c.ow?.[LETTERS[i]] || c.wrong?.[o] || null, when: c.ok?.[LETTERS[i]] || null })) };
  }
  if (c.a) {
    return { correct: c.a, items: [{ key: c.a, label: c.a, why: c.why || null }, ...Object.entries(c.wrong).map(([k, v]) => ({ key: k, label: k, why: v }))] };
  }
  const look = strongLookalikes(c); // stronger differentials where the case's own were weak
  return { correct: c.id, items: [c.id, ...Object.keys(look)].map(id => ({ key: id, label: BY_ID[id].name, why: id === c.id ? null : look[id] })) };
}
const nameOf = (id) => BY_ID[id]?.name || BY_ID[id]?.a || id;
// Table questions (MW Concise "up or down" choices): the case has `cols`, and
// each choice is its cells joined with ' | ' (eg '↓ | ↑ | ↑').
const cellsOf = (key) => String(key).split(' | ');
const tableText = (c, key) => c.cols.map((h, i) => `${h} ${cellsOf(key)[i] ?? ''}`).join(' · ');
const UP_WORD = /^(?:(?:slightly|markedly|very) )?(?:high|raised|increased?|up|rises|elevated)$/i;
const DOWN_WORD = /^(?:(?:slightly|markedly|very) )?(?:low|decreased?|reduced|down|falls)$/i;
const cellTone = (v) => (/↑/.test(v) || UP_WORD.test(v) ? ' is-up' : /↓/.test(v) || DOWN_WORD.test(v) ? ' is-down' : '');
// A value word in a list answer ('high', 'slightly low', 'no change') or a number.
const VALUE_RE = /^(?:(?:(?:slightly|markedly|very|near) )?(?:high|low|normal|raised|up|down|unchanged|increased?|decreased?|reduced|rises|falls|elevated)|no change|-?\d+(?:\.\d+)?%?)$/i;
function splitCell(cell) {
  if (VALUE_RE.test(cell)) return { label: '', v: cell };
  const w = cell.split(' ');
  for (let k = Math.min(3, w.length - 1); k >= 1; k--) {   // longest value first: 'slightly low'
    if (VALUE_RE.test(w.slice(-k).join(' '))) return { label: w.slice(0, -k).join(' '), v: w.slice(-k).join(' ') };
    if (VALUE_RE.test(w.slice(0, k).join(' '))) return { label: w.slice(k).join(' '), v: w.slice(0, k).join(' ') };
  }
  return null;
}
// Capitalise 'high' or 'serum sodium', but leave 'pH' alone.
const cap = (s) => (/^[a-z][A-Z]/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1));
// MW Original list answers ('High, low, high, normal, low' or 'Renin high,
// AT I low, ...') as a table: { cols, cells: { option: [values] } }, or null
// when the options are not a clean list. Headers come from the labels in the
// options, else from the Concise case's own `cols`.
function origTable(c) {
  const opts = c.orig?.options || [];
  const split = opts.map(o => o.split(/,\s+/));
  const n = split[0]?.length || 0;
  if (n < 2 || split.some(s => s.length !== n)) return null;
  const cols = [];
  const vals = split.map(() => []);
  for (let j = 0; j < n; j++) {
    const parts = split.map(s => splitCell(s[j]));
    if (parts.some(p => !p)) return null;
    const label = parts[0].label.toLowerCase();
    if (parts.some(p => p.label.toLowerCase() !== label)) return null;
    const head = label ? cap(parts[0].label) : (c.cols?.length === n ? c.cols[j] : null);
    if (!head) return null;
    cols.push(head);
    parts.forEach((p, i) => vals[i].push(p.v));
  }
  return { cols, cells: Object.fromEntries(opts.map((o, i) => [o, vals[i]])) };
}
// A table cell as shown: '↑ High', '↓ Low', 'Normal', '7.49'.
const showCell = (v) => {
  if (/[↑↓—]/.test(v) || /^-?\d/.test(v)) return v;
  return `${UP_WORD.test(v) ? '↑ ' : DOWN_WORD.test(v) ? '↓ ' : ''}${cap(v)}`;
};
// An "arrow" question: its choices are a table of ↑ / ↓ (or high / low)
// cells, eg Ghrelin ↓ | Leptin ↑ | Insulin ↑. MW Concise can skip these.
function isArrowCase(c) {
  const t = c.orig ? origTable(c) : c.cols ? { cols: c.cols, cells: null } : null;
  if (!t) return false;
  return choicesOf(c).items.some(o => (t.cells ? t.cells[o.key] : cellsOf(o.key))?.some(v => cellTone(String(v))));
}
const bankOf = (b) => (typeof b === 'object' && b) || BANKS[b] || BANKS.diseases;
const dataFor = (bank, subject) => bank.data[subject] || bank.data[bank.subjects[0].id];
// The Qbank card: Biochemistry keeps its cards in bioQbank.js (its cases also
// drive the Clinic); Immunology cases carry the card fields themselves.
const cardOf = (c) => QB[c.id] || c;
// vs is [id, text] (Biochemistry) or just an id whose why-not line is the text.
function contrastOf(c, q) {
  if (Array.isArray(q?.vs)) return q.vs;
  const look = strongLookalikes(c);
  return q?.vs && look[q.vs] ? [q.vs, look[q.vs]] : [];
}

const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function readSeen(bank) {
  try {
    const v = JSON.parse(localStorage.getItem(bank.seenKey) || 'null');
    if (v && v.day === today() && Array.isArray(v.ids)) return new Set(v.ids);
  } catch { /* storage blocked */ }
  return new Set();
}
function markSeen(bank, id) {
  const s = readSeen(bank); s.add(id);
  try { localStorage.setItem(bank.seenKey, JSON.stringify({ day: today(), ids: [...s] })); } catch { /* not remembered */ }
}
function readSetup(bank) {
  const base = { subject: bank.subjects[0].id, size: 10, skip: true, chapters: [], ratings: [], orig: [] };
  let v = base;
  try { v = { ...base, ...JSON.parse(localStorage.getItem(bank.setupKey) || '{}') }; } catch { /* defaults */ }
  if (!bank.data[v.subject]) v = { ...v, subject: base.subject, chapters: [] };
  if (!Array.isArray(v.ratings)) v = { ...v, ratings: [] };
  if (!Array.isArray(v.orig) || !bank.origRatings) v = { ...v, orig: [] };
  return v;
}
// `mine` is { caseId: rating } for this bank; a rating filter keeps only the
// cases rated one of those (or never rated, for 'unrated'). `origMine` is
// { 'NP-101': rating } from MW Original: the `orig` filter keeps only cases
// whose original question (c.src) was rated one of those. Both filters stack.
function poolFor(bank, { subject, skip, chapters, ratings = [], orig = [] }, mine = {}, origMine = {}) {
  const seen = readSeen(bank);
  const { cases } = dataFor(bank, subject);
  const inWards = cases.filter(c => !chapters.length || chapters.includes(c.chapter));
  const byOrig = orig.length ? inWards.filter(c => c.src && orig.includes(origMine[c.src])) : inWards;
  const rated = ratings.length ? byOrig.filter(c => ratings.includes(mine[c.id] || 'unrated')) : byOrig;
  return { inWards, rated, pool: skip ? rated.filter(c => !seen.has(c.id)) : rated, seen };
}
// The app scrolls inside #root, not the window, so scroll the page's own
// top into view (works whichever element is the scroller).
const toTop = (smooth = false) => {
  const el = document.querySelector('.hq-screen');
  if (el) el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
};
const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

// Ambient background: drifting glows, floating cells, an ECG trace.
export function Backdrop({ flash }) {
  return (
    <div className={`hq-bg${flash ? ` is-${flash}` : ''}`} aria-hidden="true">
      <span className="hq-glow hq-glow--a" />
      <span className="hq-glow hq-glow--b" />
      <span className="hq-glow hq-glow--c" />
      {Array.from({ length: 14 }).map((_, i) => <i key={i} className="hq-cell" style={{ '--k': i }} />)}
      <div className="hq-ecg">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d={Array.from({ length: 6 }).map((_, i) => {
            const x = i * 200;
            return `${i ? 'L' : 'M'}${x},30 L${x + 70},30 L${x + 80},24 L${x + 90},30 L${x + 100},30 L${x + 106},6 L${x + 114},52 L${x + 120},30 L${x + 140},30 L${x + 155},22 L${x + 170},30 L${x + 200},30`;
          }).join(' ')} />
        </svg>
      </div>
    </div>
  );
}

function Burst({ k }) {
  return (
    <span className="hq-burst" key={k} aria-hidden="true">
      {Array.from({ length: 16 }).map((_, i) => <i key={i} style={{ '--a': `${i * 22.5}deg`, '--d': `${60 + (i % 3) * 22}px` }} />)}
    </span>
  );
}

function MusicButton({ on, onToggle }) {
  return (
    <button type="button" className={`hq-music${on ? ' is-on' : ''}`} onClick={onToggle} aria-pressed={on} title={on ? 'Music on' : 'Music off'}>
      <span aria-hidden="true">♫</span><span className="hq-music-t">{on ? 'Music' : 'Off'}</span>
    </button>
  );
}

/** Countdown ring: fills down from full; turns gold then red near the end. */
function Clock({ left, total, label }) {
  const frac = Math.max(0, left / total);
  const r = 17, circ = 2 * Math.PI * r;
  const tone = left <= 5 ? ' is-red' : left <= 12 ? ' is-gold' : '';
  return (
    <span className={`hq-clock${tone}`} title={label} aria-label={`${Math.ceil(left)} seconds left`}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r={r} className="hq-clock-bg" />
        <circle cx="20" cy="20" r={r} className="hq-clock-fg" strokeDasharray={circ} strokeDashoffset={circ * (1 - frac)} />
      </svg>
      <b>{Math.ceil(left)}</b>
    </span>
  );
}

// ── Wards, as a vertical list with how the student is doing in each (MW Concise) ──
// Per case: the student's rating if they gave one, else whether they got it
// right the last time. A ward's strength is the average over the cases they
// have met; its bar shows every case, coloured by rating.
const WARD_RATING_SCORE = {
  knowledge_gap: 10, lucky_guess: 30, careless_miss: 45,
  somewhat_know: 60, fully_understood: 85, long_term_memory: 100,
};
const WARD_SEGMENTS = [
  { key: 'knowledge_gap', label: 'Knowledge Gap' },
  { key: 'careless_miss', label: 'Careless Miss' },
  { key: 'lucky_guess', label: 'Lucky Guess' },
  { key: 'somewhat_know', label: 'Somewhat Know' },
  { key: 'fully_understood', label: 'Fully Understood' },
  { key: 'long_term_memory', label: 'Long-term Memory' },
  { key: 'answered', label: 'Answered, not rated' },
];
function strengthOf(score) {
  if (score == null) return { id: 'new', label: 'New' };
  if (score >= 80) return { id: 'strong', label: 'Strong' };
  if (score >= 60) return { id: 'solid', label: 'Solid' };
  if (score >= 40) return { id: 'shaky', label: 'Shaky' };
  return { id: 'weak', label: 'Weak' };
}
function wardStats(list, progress, stats, ratings) {
  const seg = Object.fromEntries(WARD_SEGMENTS.map(x => [x.key, 0]));
  let seen = 0, tries = 0, right = 0, scoreSum = 0, scored = 0;
  for (const c of list) {
    const st = stats[c.id];
    const best = progress[c.id];
    const r = ratings[c.id];
    const met = !!(st || best || (r && r !== 'unrated'));
    if (!met) continue;
    seen += 1;
    // Attempts: the full record when there is one; older history only kept
    // the best result, so that counts as one attempt.
    if (st) { tries += st.a; right += st.c; } else if (best) { tries += 1; right += best >= 3 ? 1 : 0; }
    const lastRight = st ? !!st.l : best >= 3;
    if (r && WARD_RATING_SCORE[r] != null) { seg[r] += 1; scoreSum += WARD_RATING_SCORE[r]; }
    else { seg.answered += 1; scoreSum += lastRight ? 70 : 20; }
    scored += 1;
  }
  return { total: list.length, seen, tries, right, seg, score: scored ? Math.round(scoreSum / scored) : null };
}
function WardBar({ w }) {
  return (
    <span className="hq-ward-bar" aria-hidden="true">
      {WARD_SEGMENTS.map(x => (w.seg[x.key] ? <i key={x.key} className={`is-${x.key}`} style={{ flexGrow: w.seg[x.key] }} /> : null))}
      {w.total - w.seen > 0 && <i className="is-unseen" style={{ flexGrow: w.total - w.seen }} />}
    </span>
  );
}
function WardRow({ icon, name, tint, w, on, onClick, all = false }) {
  const s = strengthOf(w.score);
  const pct = w.tries ? Math.round((w.right / w.tries) * 100) : null;
  const tip = WARD_SEGMENTS.filter(x => w.seg[x.key]).map(x => `${x.label}: ${w.seg[x.key]}`)
    .concat(w.total - w.seen ? [`Not seen yet: ${w.total - w.seen}`] : []).join(' · ');
  return (
    <button type="button" className={`hq-ward${on ? ' is-on' : ''}${all ? ' is-all' : ''}`} style={tint ? { '--t': tint } : undefined}
      onClick={onClick} aria-pressed={on} title={tip}>
      <span className="hq-ward-check" aria-hidden="true">{on ? '✓' : ''}</span>
      <span className="hq-ward-icon" aria-hidden="true">{icon}</span>
      <span className="hq-ward-main">
        <span className="hq-ward-line">
        <span className="hq-ward-name">{name}</span>
        <span className="hq-ward-meta">
          <b>{w.seen}</b>/{w.total} seen
          {pct != null && <> · <b className={pct >= 70 ? 'is-good' : pct < 50 ? 'is-bad' : ''}>{pct}%</b> right</>}
        </span>
        </span>
        <WardBar w={w} />
      </span>
      <span className={`hq-ward-strength is-${s.id}`}>
        <b>{w.score == null ? '—' : w.score}</b>
        <small>{s.label}</small>
      </span>
    </button>
  );
}
function WardList({ cases, chapters, picked, onAll, onToggle, progress, stats, ratings, signedIn }) {
  const [order, setOrder] = useState('book');   // book | weakest
  const all = wardStats(cases, progress, stats, ratings);
  const rows = chapters.map(ch => ({ ch, w: wardStats(cases.filter(c => c.chapter === ch.id), progress, stats, ratings) }));
  if (order === 'weakest') {
    // Weakest first; wards not started yet go last.
    rows.sort((a, b) => (a.w.score ?? 999) - (b.w.score ?? 999));
  }
  return (
    <section className="hq-panel hq-wards-panel">
      <div className="hq-wards-head">
        <h2><span>2</span> Wards</h2>
        <div className="hq-wards-sort" role="group" aria-label="Order">
          <button type="button" className={order === 'book' ? 'is-on' : ''} onClick={() => setOrder('book')}>In order</button>
          <button type="button" className={order === 'weakest' ? 'is-on' : ''} onClick={() => setOrder('weakest')}>Weakest first</button>
        </div>
      </div>
      <div className="hq-wards">
        <WardRow all icon="✨" name="All wards" w={all} on={!picked.length} onClick={onAll} />
        {rows.map(({ ch, w }) => (
          <WardRow key={ch.id} icon={ch.icon} name={ch.name} tint={ch.tint} w={w}
            on={picked.includes(ch.id)} onClick={() => onToggle(ch.id)} />
        ))}
      </div>
      <div className="hq-wards-legend" aria-label="Bar colours">
        {WARD_SEGMENTS.map(x => <span key={x.key}><i className={`is-${x.key}`} />{x.label}</span>)}
        <span><i className="is-unseen" />Not seen</span>
      </div>
      <p className="hq-wards-note">
        Strength (0–100) averages the cases you have met: your rating where you gave one
        {signedIn ? '' : ' (sign in to rate)'}, otherwise whether you got it right last time.
      </p>
    </section>
  );
}

// ── MW Concise opener ─────────────────────────────────────────────────────
// A calmer layout than the HY Fun opener: an overview of the whole bank,
// subjects with how near each is to done, one ward per line, and the session
// options beside them with the Start button always in reach.
function Ring({ pct, size = 54, stroke = 6, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="mws-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} className="mws-ring-track" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} className="mws-ring-fill" strokeWidth={stroke}
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, pct / 100))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <span className="mws-ring-in">{children}</span>
    </span>
  );
}

const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function MwWardRow({ ch, w, on, picking, onClick }) {
  const s = strengthOf(w.score);
  const right = w.tries ? Math.round((w.right / w.tries) * 100) : null;
  const seenPct = pctOf(w.seen, w.total);
  const tip = WARD_SEGMENTS.filter(x => w.seg[x.key]).map(x => `${x.label}: ${w.seg[x.key]}`)
    .concat(w.total - w.seen ? [`Not seen yet: ${w.total - w.seen}`] : []).join(' · ');
  return (
    <button type="button" className={`mws-ward${on ? ' is-on' : ''}${picking ? ' is-picking' : ''}`} onClick={onClick}
      aria-pressed={picking ? on : undefined} title={tip} style={ch.tint ? { '--t': ch.tint } : undefined}>
      {picking && <span className="mws-check" aria-hidden="true">{on ? '✓' : ''}</span>}
      <span className="mws-ward-icon" aria-hidden="true">{ch.icon}</span>
      <span className="mws-ward-main">
        <span className="mws-ward-name">{ch.name}</span>
        <span className="mws-ward-sub">
          {w.seen}/{w.total} seen
          {right != null && <> · <b className={right >= 70 ? 'is-good' : right < 50 ? 'is-bad' : ''}>{right}%</b> right</>}
        </span>
      </span>
      <span className="mws-ward-prog" aria-label={`${seenPct}% seen`}>
        <span className="mws-bar"><i style={{ width: `${seenPct}%` }} className={seenPct === 100 ? 'is-full' : ''} /></span>
        <small>{seenPct}%</small>
      </span>
      <span className={`mws-pill is-${s.id}`} title="Strength (0–100)">
        {w.score == null ? 'New' : <><b>{w.score}</b> {s.label}</>}
      </span>
    </button>
  );
}

function MwSetup({ answerS = null, readS = null, skipArrows = null, onSkipArrows, bank, onStart, onExit, exitLabel, progress, stats = {}, musicOn, toggleMusic, mine, onSubject, onSettings }) {
  const [cfg, setCfg] = useState(() => readSetup(bank));
  const [custom, setCustom] = useState(SIZES.includes(cfg.size) || cfg.size === 0 ? '' : String(cfg.size));
  const [order, setOrder] = useState('book');
  const [picking, setPicking] = useState(cfg.chapters.length > 0);
  const [moreOpen, setMoreOpen] = useState(cfg.ratings.length > 0 || cfg.orig.length > 0);
  const save = (next) => { setCfg(next); try { localStorage.setItem(bank.setupKey, JSON.stringify(next)); } catch { /* fine */ } };

  const { cases, chapters } = dataFor(bank, cfg.subject);
  const ratingsMine = mine.ratings || {};
  const origMine = mine.orig?.ratings || {};
  const { inWards, rated, pool, seen } = poolFor(bank, cfg, ratingsMine, origMine);
  const showOrig = !!(bank.origRatings && mine.signedIn);
  const want = cfg.size === 0 ? pool.length : Math.min(cfg.size, pool.length);
  const doneToday = inWards.filter(c => seen.has(c.id)).length;

  // Every subject's progress, and the bank as a whole.
  const subjects = useMemo(() => bank.subjects.map(sub => {
    const list = dataFor(bank, sub.id).cases;
    return { sub, w: wardStats(list, progress, stats, ratingsMine) };
  }), [bank, progress, stats, ratingsMine]);
  const total = subjects.reduce((a, x) => ({ seen: a.seen + x.w.seen, total: a.total + x.w.total, tries: a.tries + x.w.tries, right: a.right + x.w.right }), { seen: 0, total: 0, tries: 0, right: 0 });

  const rows = chapters.map(ch => ({ ch, w: wardStats(cases.filter(c => c.chapter === ch.id), progress, stats, ratingsMine) }));
  if (order === 'weakest') rows.sort((a, b) => (a.w.score ?? 999) - (b.w.score ?? 999));
  const subjW = subjects.find(x => x.sub.id === cfg.subject)?.w;
  const subjName = bank.subjects.find(s => s.id === cfg.subject)?.name || '';

  const toggle = (key, list) => {
    const has = cfg[list].includes(key);
    save({ ...cfg, [list]: has ? cfg[list].filter(x => x !== key) : [...cfg[list], key] });
    S.tap();
  };
  const toggleWard = (id) => {
    if (!picking) return;
    const has = cfg.chapters.includes(id);
    const next = has ? cfg.chapters.filter(x => x !== id) : [...cfg.chapters, id];
    save({ ...cfg, chapters: next });
    S.tap();
  };
  const setMode = (pick) => {
    setPicking(pick);
    if (!pick) save({ ...cfg, chapters: [] });
    S.tap();
  };
  const ratedCount = (key) => inWards.filter(c => (ratingsMine[c.id] || 'unrated') === key).length;
  const origCount = (key) => inWards.filter(c => c.src && origMine[c.src] === key).length;
  const origAny = inWards.filter(c => c.src && origMine[c.src]).length;
  const filters = cfg.ratings.length + cfg.orig.length;
  const needWard = picking && !cfg.chapters.length;

  let blocked = '';
  if (needWard) blocked = 'Tick at least one ward.';
  else if (pool.length === 0) {
    blocked = rated.length === 0
      ? 'No questions here match those rating filters. Clear a filter to see more.'
      : 'You have done every question here today. 🎉 Turn off “Skip questions I did today” to go again.';
  }
  const wardLabel = !picking || !cfg.chapters.length ? 'all wards' : `${cfg.chapters.length} ward${cfg.chapters.length === 1 ? '' : 's'}`;

  return (
    <div className="hq-setup mws">
      <div className="hq-topbar">
        <button type="button" className="hq-back" onClick={onExit}>← {exitLabel}</button>
        {onSettings && <button type="button" className="uwc-gear" onClick={onSettings} aria-label="Display settings" title="Display settings">⚙</button>}
        <MusicButton on={musicOn} onToggle={toggleMusic} />
      </div>

      <header className="mws-hero">
        <h1 className="hq-wordmark">
          <span className="hq-wordmark-main">{bank.wordmark[0]}</span>
          <span className="hq-wordmark-sub">{bank.wordmark[1]}</span>
        </h1>
        <div className="mws-overview" aria-label="Your progress across the bank">
          <div className="mws-ov-main">
            <span className="mws-ov-big">{pctOf(total.seen, total.total)}%</span>
            <span className="mws-ov-label">of the bank seen<small>{total.seen.toLocaleString()} of {total.total.toLocaleString()} cases</small></span>
          </div>
          <span className="mws-bar mws-bar--lg"><i style={{ width: `${pctOf(total.seen, total.total)}%` }} /></span>
          <div className="mws-ov-stats">
            <span><b>{total.tries ? `${pctOf(total.right, total.tries)}%` : '—'}</b> answered right</span>
            <span><b>{seen.size}</b> done today</span>
            <span><b>{answerS === 0 ? 'No' : `${answerS ?? answerSOf(bank)}s`}</b> {answerS === 0 ? 'clock' : 'per question'}</span>
          </div>
        </div>
      </header>

      <div className="mws-cols">
        <div className="mws-main">
          <section className="hq-panel mws-panel">
            <div className="mws-head">
              <h2><span>1</span> Choose a subject</h2>
            </div>
            <div className="mws-subjects">
              {subjects.map(({ sub, w }) => {
                const p = pctOf(w.seen, w.total);
                const s = strengthOf(w.score);
                return (
                  <button key={sub.id} type="button" className={`mws-subject${cfg.subject === sub.id ? ' is-on' : ''}`}
                    aria-pressed={cfg.subject === sub.id} disabled={!sub.open}
                    onClick={() => { if (sub.id !== cfg.subject) { save({ ...cfg, subject: sub.id, chapters: [] }); setPicking(false); onSubject?.(sub.id); } S.tap(); }}>
                    <Ring pct={p}><span aria-hidden="true">{sub.icon}</span></Ring>
                    <span className="mws-subject-text">
                      <b>{sub.name}</b>
                      <small><strong>{p}%</strong> complete · {w.seen}/{w.total}</small>
                      <span className={`mws-pill mws-pill--sm is-${s.id}`}>{w.score == null ? 'Not started' : `${s.label} · ${w.score}`}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="hq-panel mws-panel">
            <div className="mws-head">
              <h2><span>2</span> {subjName} wards</h2>
              <div className="mws-seg" role="group" aria-label="Which wards">
                <button type="button" className={!picking ? 'is-on' : ''} onClick={() => setMode(false)}>All wards</button>
                <button type="button" className={picking ? 'is-on' : ''} onClick={() => setMode(true)}>Pick wards</button>
              </div>
            </div>
            <div className="mws-subbar">
              <span>
                {picking
                  ? (cfg.chapters.length ? <><b>{cfg.chapters.length}</b> of {chapters.length} picked · <button type="button" className="mws-link" onClick={() => { save({ ...cfg, chapters: [] }); S.tap(); }}>Clear</button></> : 'Tap the wards you want to study.')
                  : <>All <b>{chapters.length}</b> wards · {subjW ? `${subjW.seen}/${subjW.total} seen` : ''}</>}
              </span>
              <span className="mws-sort">
                Sort:
                <button type="button" className={order === 'book' ? 'is-on' : ''} onClick={() => setOrder('book')}>In order</button>
                <button type="button" className={order === 'weakest' ? 'is-on' : ''} onClick={() => setOrder('weakest')}>Weakest first</button>
              </span>
            </div>
            <div className="mws-wards">
              {rows.map(({ ch, w }) => (
                <MwWardRow key={ch.id} ch={ch} w={w} picking={picking}
                  on={picking ? cfg.chapters.includes(ch.id) : true} onClick={() => toggleWard(ch.id)} />
              ))}
            </div>
            <p className="mws-note">
              <b>Strength</b> (0–100) averages the cases you have met: your rating where you gave one{mine.signedIn ? '' : ' (sign in to rate)'}, otherwise whether you got it right last time. Hover a ward for its breakdown.
            </p>
          </section>
        </div>

        <aside className="mws-side">
          <section className="hq-panel mws-panel mws-session">
            <h2><span>3</span> Your session</h2>

            <div className="mws-group">
              <p className="mws-label">Questions</p>
              <div className="mws-sizes">
                {SIZES.map(n => (
                  <button key={n} type="button" className={`mws-size${cfg.size === n && !custom ? ' is-on' : ''}`} onClick={() => { setCustom(''); save({ ...cfg, size: n }); S.tap(); }}>{n}</button>
                ))}
                <button type="button" className={`mws-size${cfg.size === 0 ? ' is-on' : ''}`} onClick={() => { setCustom(''); save({ ...cfg, size: 0 }); S.tap(); }}>All</button>
                <input className={`mws-size mws-size-input${custom ? ' is-on' : ''}`} type="number" min="1" max={cases.length} inputMode="numeric"
                  placeholder="#" aria-label="Custom number of questions" value={custom}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, '').slice(0, 3);
                    setCustom(v);
                    const n = parseInt(v, 10);
                    if (n > 0) save({ ...cfg, size: Math.min(n, cases.length) });
                  }} />
              </div>
            </div>

            <div className="mws-group">
              <button type="button" className={`hq-switch mws-switch${cfg.skip ? ' is-on' : ''}`} role="switch" aria-checked={cfg.skip} onClick={() => { save({ ...cfg, skip: !cfg.skip }); S.tap(); }}>
                <span className="hq-switch-knob" aria-hidden="true" />
                <span><b>Skip what I did today</b><small>{doneToday} of {inWards.length} done today</small></span>
              </button>
              {skipArrows != null && (
                <button type="button" className={`hq-switch mws-switch${skipArrows ? ' is-on' : ''}`} role="switch" aria-checked={skipArrows} onClick={() => { onSkipArrows?.(!skipArrows); S.tap(); }}>
                  <span className="hq-switch-knob" aria-hidden="true" />
                  <span><b>Skip ↑/↓ table questions</b><small>Leave out the arrow-table answers</small></span>
                </button>
              )}
            </div>

            {mine.signedIn && (
              <div className="mws-group mws-more">
                <button type="button" className="mws-more-toggle" aria-expanded={moreOpen} onClick={() => setMoreOpen(v => !v)}>
                  <span>{moreOpen ? '▾' : '▸'} Filter by rating</span>
                  {filters > 0 && <span className="mws-badge">{filters} on</span>}
                </button>
                {moreOpen && (
                  <div className="mws-filters">
                    <p className="mws-label">Your Concise ratings</p>
                    <div className="mws-chips">
                      {FA_RATING_FILTERS.map(r => (
                        <button key={r.key} type="button" className={`mws-chip${cfg.ratings.includes(r.key) ? ' is-on' : ''}`} onClick={() => toggle(r.key, 'ratings')}>
                          {r.icon} {r.label} <small>{ratedCount(r.key)}</small>
                        </button>
                      ))}
                    </div>
                    {mine.problem === 'missing_table' && <p className="hq-rate-warn">Ratings are not saving yet: the ratings table needs creating in the database.</p>}
                    {showOrig && (
                      <>
                        <p className="mws-label">Your MW Original ratings <small>({origAny} rated here)</small></p>
                        <div className="mws-chips">
                          {FA_RATINGS.map(r => (
                            <button key={r.key} type="button" className={`mws-chip${cfg.orig.includes(r.key) ? ' is-on' : ''}`} onClick={() => toggle(r.key, 'orig')}>
                              {r.icon} {r.label} <small>{origCount(r.key)}</small>
                            </button>
                          ))}
                        </div>
                        {mine.orig?.problem === 'missing_table' && <p className="hq-rate-warn">Medworld ratings are not available: the ratings table needs creating in the database.</p>}
                        {mine.orig?.problem === 'failed' && <p className="hq-rate-warn">Could not load your Medworld ratings. Check your connection.</p>}
                      </>
                    )}
                    {filters > 0 && <button type="button" className="mws-link" onClick={() => { save({ ...cfg, ratings: [], orig: [] }); S.tap(); }}>Clear filters</button>}
                  </div>
                )}
              </div>
            )}

            <div className="mws-go">
              <p className="mws-go-sum">
                {blocked ? <span className="mws-blocked">{blocked}</span> : (
                  <><b>{want}</b> question{want === 1 ? '' : 's'} from {subjName} · {wardLabel}<small>{pool.length} available{filters ? ' with your filters' : ''}</small></>
                )}
              </p>
              <button type="button" className="hq-start mws-start" disabled={!!blocked}
                onClick={() => onStart(shuffle(pool), cfg.subject, want)}>
                Start <span aria-hidden="true">→</span>
              </button>
            </div>
          </section>
        </aside>
      </div>
      {bank.reportBank && <div className="qi-badge-row"><QuestionIssuesBadge bank={bank.reportBank} describe={describeCase} /></div>}
    </div>
  );
}

// ── HY Bigotry opener: a dark "case file" look of its own. No settings and no
// wards: pick a file (Ancestry, Place & travel, Exposure & job), set the
// session, and see every question's result and rating below.
const HB_FILE_NOTE = {
  ancestry: 'Who the patient is',
  place: 'Where they live or have been',
  exposure: 'What they do or touched',
  all: 'Every file, shuffled together',
};
function BigotrySetup({ bank, onStart, onExit, exitLabel, progress, stats = {}, musicOn, toggleMusic, mine, onSubject, answerS = null }) {
  const [cfg, setCfg] = useState(() => ({ ...readSetup(bank), chapters: [] }));
  const save = (next) => { setCfg(next); try { localStorage.setItem(bank.setupKey, JSON.stringify(next)); } catch { /* fine */ } };
  const ratingsMine = mine.ratings || {};
  const { inWards, rated, pool, seen } = poolFor(bank, cfg, ratingsMine, {});
  const want = cfg.size === 0 ? pool.length : Math.min(cfg.size, pool.length);
  const doneToday = inWards.filter(c => seen.has(c.id)).length;

  const files = bank.subjects.map(sub => ({ sub, w: wardStats(dataFor(bank, sub.id).cases, progress, stats, ratingsMine) }));
  // The header totals count each case once: "All files" repeats the others.
  const real = files.filter(({ sub }) => sub.id !== 'all');
  const all = real.reduce((a, { w }) => ({ seen: a.seen + w.seen, total: a.total + w.total, tries: a.tries + w.tries, right: a.right + w.right }), { seen: 0, total: 0, tries: 0, right: 0 });
  const ratedAll = real.reduce((n, { sub }) => n + dataFor(bank, sub.id).cases.filter(c => ratingsMine[c.id] && ratingsMine[c.id] !== 'unrated').length, 0);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const toggleRating = (key) => {
    const has = cfg.ratings.includes(key);
    save({ ...cfg, ratings: has ? cfg.ratings.filter(x => x !== key) : [...cfg.ratings, key] });
    S.tap();
  };
  const ratedCount = (key) => inWards.filter(c => (ratingsMine[c.id] || 'unrated') === key).length;
  const subjName = bank.subjects.find(s => s.id === cfg.subject)?.name || '';

  return (
    <div className="hq-setup hbs">
      <div className="hbs-top">
        <button type="button" className="hbs-back" onClick={onExit}>← {exitLabel}</button>
        <MusicButton on={musicOn} onToggle={toggleMusic} />
      </div>

      <header className="hbs-hero">
        <p className="hbs-kicker"><span className="hbs-dot" /> HY BIGOTRY · CASE FILES</p>
        <h1>Who walks <em>in</em>?</h1>
        <p className="hbs-lede">The vignette tells you who before it tells you what. Ancestry, place and exposure raise the odds; they never settle the diagnosis.</p>
        <dl className="hbs-stats">
          <div><dt>Seen</dt><dd>{all.seen}<small>/{all.total}</small></dd></div>
          <div><dt>Right</dt><dd>{all.tries ? `${pct(all.right, all.tries)}%` : '—'}</dd></div>
          <div><dt>Rated</dt><dd>{ratedAll}</dd></div>
          <div><dt>Today</dt><dd>{seen.size}</dd></div>
        </dl>
      </header>

      <section className="hbs-files" aria-label="Pick a file">
        {files.map(({ sub, w }, i) => {
          const on = cfg.subject === sub.id;
          const right = w.tries ? pct(w.right, w.tries) : null;
          return (
            <button key={sub.id} type="button" className={`hbs-file${on ? ' is-on' : ''}`} aria-pressed={on}
              onClick={() => { if (!on) { save({ ...cfg, subject: sub.id, chapters: [] }); onSubject?.(sub.id); } S.tap(); }}>
              <span className="hbs-file-tab">{sub.id === 'all' ? 'ALL FILES' : `FILE 0${files[0]?.sub.id === 'all' ? i : i + 1}`}</span>
              <span className="hbs-file-icon" aria-hidden="true">{sub.icon}</span>
              <b className="hbs-file-name">{sub.name}</b>
              <small className="hbs-file-note">{HB_FILE_NOTE[sub.id] || ''}</small>
              <span className="hbs-meter" aria-label={`${pct(w.seen, w.total)}% seen`}><i style={{ width: `${pct(w.seen, w.total)}%` }} /></span>
              <span className="hbs-file-nums">
                <span><b>{w.seen}</b>/{w.total} seen</span>
                <span>{right == null ? 'not started' : <><b>{right}%</b> right</>}</span>
              </span>
              {on && <span className="hbs-file-stamp" aria-hidden="true">OPEN</span>}
            </button>
          );
        })}
      </section>

      <section className="hbs-session" aria-label="Session">
        <div className="hbs-row">
          <span className="hbs-label">Questions</span>
          <div className="hbs-seg" role="group" aria-label="Questions">
            {[...SIZES, 0].map(n => (
              <button key={n} type="button" className={cfg.size === n ? 'is-on' : ''} onClick={() => { save({ ...cfg, size: n }); S.tap(); }}>{n || 'All'}</button>
            ))}
          </div>
          <button type="button" className={`hbs-toggle${cfg.skip ? ' is-on' : ''}`} role="switch" aria-checked={cfg.skip} onClick={() => { save({ ...cfg, skip: !cfg.skip }); S.tap(); }}>
            <span className="hbs-toggle-knob" aria-hidden="true" />
            Skip today's <small>({doneToday} done)</small>
          </button>
        </div>
        {mine.signedIn && (
          <div className="hbs-row hbs-row--wrap">
            <span className="hbs-label">By rating</span>
            <div className="hbs-chips">
              <button type="button" className={cfg.ratings.length ? '' : 'is-on'} onClick={() => { save({ ...cfg, ratings: [] }); S.tap(); }}>Any <small>{inWards.length}</small></button>
              {FA_RATING_FILTERS.map(r => (
                <button key={r.key} type="button" className={cfg.ratings.includes(r.key) ? 'is-on' : ''} onClick={() => toggleRating(r.key)}>
                  {r.icon} {r.label} <small>{ratedCount(r.key)}</small>
                </button>
              ))}
            </div>
            {mine.problem === 'missing_table' && <p className="hq-rate-warn">Ratings are not saving yet: run {bank.sqlFile} in Supabase.</p>}
          </div>
        )}
        <div className="hbs-go">
          <p>
            {pool.length === 0
              ? (rated.length === 0 ? 'No questions in this file carry that rating yet.' : 'You have done every question in this file today. Turn off “Skip today’s” to go again.')
              : <><b>{want}</b> from <b>{subjName}</b> · {answerS === 0 ? 'no clock' : `${answerS ?? answerSOf(bank)}s each`}</>}
          </p>
          <button type="button" className="hbs-start" disabled={pool.length === 0} onClick={() => onStart(shuffle(pool), cfg.subject, want)}>
            Open the case{want === 1 ? '' : 's'} →
          </button>
        </div>
      </section>

      <QuestionList cases={inWards} chapters={dataFor(bank, cfg.subject).chapters} progress={progress} stats={stats} ratings={ratingsMine} signedIn={mine.signedIn} />
    </div>
  );
}

function Setup(props) {
  if (props.bank.caseFiles) return <BigotrySetup {...props} />;
  return props.bank.wordmark ? <MwSetup {...props} /> : <ClassicSetup {...props} />;
}

// ── Every question in the picked wards, with how the student did and their
// rating (HY Bigotry). The answer stays hidden until the question is seen.
const QL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'Not seen' },
  { id: 'missed', label: 'Missed last time' },
  { id: 'unrated', label: 'Seen, not rated' },
  { id: 'weak', label: 'Weak ratings' },
  { id: 'strong', label: 'Strong ratings' },
];
const WEAK_R = ['knowledge_gap', 'careless_miss', 'lucky_guess'];
const STRONG_R = ['fully_understood', 'long_term_memory'];
function QuestionList({ cases, chapters, progress, stats, ratings = {}, signedIn }) {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(true);
  const rows = cases.map(c => {
    const st = stats[c.id];
    const best = progress[c.id];
    const r = ratings[c.id] && ratings[c.id] !== 'unrated' ? ratings[c.id] : null;
    const seen = !!(st || best || r);
    const lastRight = st ? !!st.l : best >= 3;
    return { c, st, seen, lastRight, r, tries: st ? st.a : best ? 1 : 0, right: st ? st.c : best >= 3 ? 1 : 0 };
  });
  const test = {
    all: () => true,
    new: (x) => !x.seen,
    missed: (x) => x.seen && !x.lastRight,
    unrated: (x) => x.seen && !x.r,
    weak: (x) => WEAK_R.includes(x.r),
    strong: (x) => STRONG_R.includes(x.r),
  };
  const shown = rows.filter(test[filter]);
  const ward = Object.fromEntries(chapters.map(ch => [ch.id, ch]));
  const seenN = rows.filter(x => x.seen).length;
  return (
    <section className="hq-panel hq-qlist">
      <button type="button" className="hq-qlist-head" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <h2><span>📋</span> Your questions</h2>
        <small>{seenN}/{rows.length} seen · {rows.filter(x => x.r).length} rated {open ? '▾' : '▸'}</small>
      </button>
      {open && (
        <>
          <div className="hq-qlist-filters" role="group" aria-label="Show">
            {QL_FILTERS.filter(f => signedIn || !['unrated', 'weak', 'strong'].includes(f.id)).map(f => (
              <button key={f.id} type="button" className={filter === f.id ? 'is-on' : ''} onClick={() => { setFilter(f.id); S.tap(); }}>
                {f.label} <small>{rows.filter(test[f.id]).length}</small>
              </button>
            ))}
          </div>
          {shown.length === 0 ? <p className="hq-qlist-empty">Nothing here yet.</p> : (
            <ol className="hq-qlist-rows">
              {shown.map(({ c, seen, lastRight, r, tries, right }) => {
                const rating = r && FA_RATINGS.find(x => x.key === r);
                const ch = ward[c.chapter];
                return (
                  <li key={c.id} className={`hq-qrow${seen ? (lastRight ? ' is-right' : ' is-wrong') : ' is-new'}`}>
                    <span className="hq-qrow-mark" aria-label={seen ? (lastRight ? 'Right last time' : 'Missed last time') : 'Not seen'}>{seen ? (lastRight ? '✓' : '✗') : '•'}</span>
                    <span className="hq-qrow-main">
                      <b>{seen ? (c.name || c.a) : 'Not seen yet'}</b>
                      <small>{ch?.icon} {c.tag || ch?.name}</small>
                    </span>
                    <span className="hq-qrow-tries">{tries ? `${right}/${tries} right` : ''}</span>
                    <span className={`hq-qrow-rating${rating ? ` is-${rating.key}` : ''}`}>
                      {rating ? <>{rating.icon} {rating.label}</> : seen ? (signedIn ? 'Not rated' : '—') : ''}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </>
      )}
    </section>
  );
}

function ClassicSetup({ answerS = null, readS = null, skipArrows = null, onSkipArrows, bank, onStart, onExit, exitLabel, clinic, onClinic, progress, stats = {}, musicOn, toggleMusic, mine, onSubject, onSettings }) {
  const [cfg, setCfg] = useState(() => readSetup(bank));
  const [custom, setCustom] = useState(SIZES.includes(cfg.size) || cfg.size === 0 ? '' : String(cfg.size));
  const save = (next) => { setCfg(next); try { localStorage.setItem(bank.setupKey, JSON.stringify(next)); } catch { /* fine */ } };

  const { cases, chapters } = dataFor(bank, cfg.subject);
  const origMine = mine.orig?.ratings || {};
  const { inWards, rated, pool, seen } = poolFor(bank, cfg, mine.ratings, origMine);
  const toggleRating = (key) => {
    const has = cfg.ratings.includes(key);
    save({ ...cfg, ratings: has ? cfg.ratings.filter(x => x !== key) : [...cfg.ratings, key] });
    S.tap();
  };
  const ratedCount = (key) => inWards.filter(c => (mine.ratings[c.id] || 'unrated') === key).length;
  // MW Original ratings: pick the concise version of what you rated there.
  const showOrig = !!(bank.origRatings && mine.signedIn);
  const toggleOrig = (key) => {
    const has = cfg.orig.includes(key);
    save({ ...cfg, orig: has ? cfg.orig.filter(x => x !== key) : [...cfg.orig, key] });
    S.tap();
  };
  const origCount = (key) => inWards.filter(c => c.src && origMine[c.src] === key).length;
  const origAny = inWards.filter(c => c.src && origMine[c.src]).length;
  const step = (n) => n + (showOrig ? 1 : 0);
  const want = cfg.size === 0 ? pool.length : Math.min(cfg.size, pool.length);
  const doneToday = inWards.filter(c => seen.has(c.id)).length;
  const learned = Object.keys(progress).length;

  const toggleWard = (id) => {
    const has = cfg.chapters.includes(id);
    save({ ...cfg, chapters: has ? cfg.chapters.filter(x => x !== id) : [...cfg.chapters, id] });
    S.tap();
  };

  return (
    <div className="hq-setup">
      <div className="hq-topbar">
        <button type="button" className="hq-back" onClick={onExit}>← {exitLabel}</button>
        {!bank.wordmark && <span className="hq-top-title">{bank.label}</span>}
        {onSettings && <button type="button" className="uwc-gear" onClick={onSettings} aria-label="Display settings" title="Display settings">⚙</button>}
        <MusicButton on={musicOn} onToggle={toggleMusic} />
      </div>

      {bank.wordmark ? (
        <header className="hq-hero hq-hero--wordmark">
          <h1 className="hq-wordmark">
            <span className="hq-wordmark-main">{bank.wordmark[0]}</span>
            <span className="hq-wordmark-sub">{bank.wordmark[1]}</span>
          </h1>
        </header>
      ) : (
      <header className="hq-hero">
        <span className="hq-kicker"><span className="hq-pulse-dot" /> {bank.kicker}</span>
        <h1>{bank.h1[0]}<em>{bank.h1[1]}</em>{bank.h1[2]}</h1>
        <p>{timedBlurb(bank.blurb, answerS, readS)}</p>
        <div className="hq-hero-stats">
          <span><b>{cases.length}</b> cases</span>
          <span><b>{learned}</b> seen ever</span>
          <span><b>{seen.size}</b> done today</span>
          <span>{answerS === 0 ? <><b>No</b> clock</> : <><b>{answerS ?? answerSOf(bank)}s</b> per question</>}</span>
        </div>
        {/* Admin only (renders nothing for anyone else): reported cases. */}
        {bank.reportBank && <div className="qi-badge-row"><QuestionIssuesBadge bank={bank.reportBank} describe={describeCase} /></div>}
      </header>
      )}

      {clinic && bank === BANKS.diseases && cfg.subject === 'biochem' && (
        <div className="hq-modes" role="radiogroup" aria-label="Style">
          <button type="button" role="radio" aria-checked="true" className="hq-mode is-on">
            <b>📝 Qbank</b><small>condensed HY vignettes</small>
          </button>
          <button type="button" role="radio" aria-checked="false" className="hq-mode" onClick={onClinic}>
            <b>🩺 Clinic</b><small>admin preview</small>
          </button>
        </div>
      )}

      <section className="hq-panel">
        <h2><span>1</span> Subject</h2>
        <div className="hq-subjects">
          {bank.subjects.map(sub => (
            <button
              key={sub.id}
              type="button"
              className={`hq-subject${cfg.subject === sub.id ? ' is-on' : ''}${sub.open ? '' : ' is-locked'}`}
              onClick={sub.open ? () => { if (sub.id !== cfg.subject) { save({ ...cfg, subject: sub.id, chapters: [] }); onSubject?.(sub.id); } S.tap(); } : undefined}
              disabled={!sub.open}
              aria-pressed={cfg.subject === sub.id}
            >
              <span className="hq-subject-icon" aria-hidden="true">{sub.icon}</span>
              <span className="hq-subject-name">{sub.name}</span>
              <small>{sub.open ? `${dataFor(bank, sub.id).cases.length} cases` : '🔒 Soon'}</small>
            </button>
          ))}
        </div>
      </section>

      {bank.extras && (!bank.hyf || bank.wardList) ? (
        <WardList cases={cases} chapters={chapters} picked={cfg.chapters}
          onAll={() => { save({ ...cfg, chapters: [] }); S.tap(); }} onToggle={toggleWard}
          progress={progress} stats={stats} ratings={mine.ratings} signedIn={mine.signedIn} />
      ) : null}
      {bank.questionList && (
        <QuestionList cases={inWards} chapters={chapters} progress={progress} stats={stats} ratings={mine.ratings} signedIn={mine.signedIn} />
      )}
      {bank.extras && (!bank.hyf || bank.wardList) ? null : (
      <section className="hq-panel">
        <h2><span>2</span> Wards</h2>
        <div className="hq-chips">
          <button type="button" className={`hq-chip${cfg.chapters.length ? '' : ' is-on'}`} onClick={() => { save({ ...cfg, chapters: [] }); S.tap(); }}>
            ✨ All <small>{cases.length}</small>
          </button>
          {chapters.map(ch => {
            const n = cases.filter(c => c.chapter === ch.id).length;
            return (
              <button key={ch.id} type="button" style={{ '--t': ch.tint }} className={`hq-chip${cfg.chapters.includes(ch.id) ? ' is-on' : ''}`} onClick={() => toggleWard(ch.id)}>
                {ch.icon} {ch.name} <small>{n}</small>
              </button>
            );
          })}
        </div>
      </section>
      )}

      <section className="hq-panel">
        <h2><span>3</span> Questions this cycle</h2>
        <div className="hq-chips">
          {SIZES.map(n => (
            <button key={n} type="button" className={`hq-chip hq-chip--num${cfg.size === n && !custom ? ' is-on' : ''}`} onClick={() => { setCustom(''); save({ ...cfg, size: n }); S.tap(); }}>{n}</button>
          ))}
          <button type="button" className={`hq-chip hq-chip--num${cfg.size === 0 ? ' is-on' : ''}`} onClick={() => { setCustom(''); save({ ...cfg, size: 0 }); S.tap(); }}>All</button>
          <label className={`hq-custom${custom ? ' is-on' : ''}`}>
            <span>Custom</span>
            <input
              type="number"
              min="1"
              max={cases.length}
              inputMode="numeric"
              placeholder="#"
              value={custom}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, '').slice(0, 3);
                setCustom(v);
                const n = parseInt(v, 10);
                if (n > 0) save({ ...cfg, size: Math.min(n, cases.length) });
              }}
            />
          </label>
        </div>
      </section>

      {showOrig && (
        <section className="hq-panel">
          <h2><span>4</span> Your MW Original ratings <small className="hq-h2-note">optional</small></h2>
          <p className="hq-panel-note">Play the concise version of the Medworld questions you rated. Counts are for the wards picked above.</p>
          <div className="hq-chips">
            <button type="button" className={`hq-chip${cfg.orig.length ? '' : ' is-on'}`} onClick={() => { save({ ...cfg, orig: [] }); S.tap(); }}>
              ✨ Off <small>{origAny} rated</small>
            </button>
            {FA_RATINGS.map(r => (
              <button key={r.key} type="button" className={`hq-chip${cfg.orig.includes(r.key) ? ' is-on' : ''}`} onClick={() => toggleOrig(r.key)}>
                {r.icon} {r.label} <small>{origCount(r.key)}</small>
              </button>
            ))}
          </div>
          {mine.orig?.problem === 'missing_table' && <p className="hq-rate-warn">Medworld ratings are not available: the ratings table needs creating in the database.</p>}
          {mine.orig?.problem === 'failed' && <p className="hq-rate-warn">Could not load your Medworld ratings. Check your connection.</p>}
        </section>
      )}

      {mine.signedIn && (
        <section className="hq-panel">
          <h2><span>{step(4)}</span> Study by your {showOrig ? 'Concise ' : ''}rating <small className="hq-h2-note">optional</small></h2>
          <div className="hq-chips">
            <button type="button" className={`hq-chip${cfg.ratings.length ? '' : ' is-on'}`} onClick={() => { save({ ...cfg, ratings: [] }); S.tap(); }}>
              ✨ Any <small>{inWards.length}</small>
            </button>
            {FA_RATING_FILTERS.map(r => (
              <button key={r.key} type="button" className={`hq-chip${cfg.ratings.includes(r.key) ? ' is-on' : ''}`} onClick={() => toggleRating(r.key)}>
                {r.icon} {r.label} <small>{ratedCount(r.key)}</small>
              </button>
            ))}
          </div>
          {mine.problem === 'missing_table' && <p className="hq-rate-warn">Ratings are not saving yet: the ratings table needs creating in the database.</p>}
        </section>
      )}

      <section className="hq-panel">
        <h2><span>{mine.signedIn ? step(5) : 4}</span> Today</h2>
        <button type="button" className={`hq-switch${cfg.skip ? ' is-on' : ''}`} role="switch" aria-checked={cfg.skip} onClick={() => { save({ ...cfg, skip: !cfg.skip }); S.tap(); }}>
          <span className="hq-switch-knob" aria-hidden="true" />
          <span>
            <b>Skip questions I did today</b>
            <small>{doneToday} of {inWards.length} in these wards done today</small>
          </span>
        </button>
        {/* MW Concise only: leave out the ↑ / ↓ table questions. */}
        {skipArrows != null && (
          <button type="button" className={`hq-switch${skipArrows ? ' is-on' : ''}`} role="switch" aria-checked={skipArrows} onClick={() => { onSkipArrows?.(!skipArrows); S.tap(); }}>
            <span className="hq-switch-knob" aria-hidden="true" />
            <span>
              <b>Skip arrow questions</b>
              <small>Leave out questions answered with a table of ↑ / ↓ changes</small>
            </span>
          </button>
        )}
      </section>

      <div className="hq-start-row">
        {pool.length === 0 ? (
          rated.length === 0
            ? <p className="hq-empty">{cfg.orig.length && !(cfg.ratings.length) ? 'None of these wards’ MW Original questions carry that rating yet. Pick another rating, or “Off”.' : 'No questions in these wards carry that rating yet. Pick another rating, or “Any”.'}</p>
            : <p className="hq-empty">You have done every question in these wards today. 🎉 Turn off “Skip questions I did today” to go again.</p>
        ) : (
          <button type="button" className="hq-start" onClick={() => onStart(shuffle(pool), cfg.subject, want)}>
            Start {want} question{want === 1 ? '' : 's'} <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
      {/* Admin only (renders nothing for anyone else): reported cases, kept
          out of the wordmark header. */}
      {bank.wordmark && bank.reportBank && <div className="qi-badge-row"><QuestionIssuesBadge bank={bank.reportBank} describe={describeCase} /></div>}
    </div>
  );
}

// ── Stem highlighter (MW Concise) ─────────────────────────────────────────
// Marks are stored as character offsets into the stem's text, so they survive
// the stem re-rendering (clues turn into buttons once answered), and painted
// with the CSS Custom Highlight API, which never touches the DOM.
const canHighlight = () => typeof CSS !== 'undefined' && !!CSS.highlights && typeof window.Highlight === 'function';
function textNodes(root) {
  const out = [];
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) out.push(n);
  return out;
}
function offsetOf(root, node, off) {
  let total = 0;
  for (const t of textNodes(root)) {
    if (t === node) return total + off;
    total += t.data.length;
  }
  // The boundary is an element: count the text before its off-th child.
  if (node.nodeType === 1 && root.contains(node)) {
    const r = document.createRange();
    r.setStart(root, 0);
    r.setEnd(node, off);
    return r.toString().length;
  }
  return null;
}
function rangeAt(root, s, e) {
  let total = 0, start = null, end = null;
  for (const t of textNodes(root)) {
    const len = t.data.length;
    if (start == null && s <= total + len) start = [t, s - total];
    if (end == null && e <= total + len) { end = [t, e - total]; break; }
    total += len;
  }
  if (!start || !end) return null;
  const r = document.createRange();
  r.setStart(...start); r.setEnd(...end);
  return r;
}
// Add [s, e) to the marks, merging anything it touches.
function addMark(marks, s, e) {
  let lo = s, hi = e;
  const keep = [];
  for (const m of marks) {
    if (m.e < lo || m.s > hi) keep.push(m);
    else { lo = Math.min(lo, m.s); hi = Math.max(hi, m.e); }
  }
  return [...keep, { s: lo, e: hi }].sort((a, b) => a.s - b.s);
}

/**
 * The stem. Before answering, highlighted clues are just bold. After, each
 * is a button that opens a small pop-up beside it saying why it happens.
 */
function Stem({ text, notes, live, open, setOpen, stemRef, marking = false, plain = false }) {
  const wrapRef = useRef(null);
  const btnRefs = useRef({});
  const popRef = useRef(null);
  const [pos, setPos] = useState(null);
  const parts = text.split(/\*\*(.+?)\*\*/g);

  useLayoutEffect(() => {
    if (open == null) { setPos(null); return; }
    const wrap = wrapRef.current, btn = btnRefs.current[open];
    if (!wrap || !btn) return;
    // A clue can wrap over two lines: anchor under its last line.
    const W = wrap.getBoundingClientRect();
    const rects = btn.getClientRects();
    const B = rects.length ? rects[rects.length - 1] : btn.getBoundingClientRect();
    const width = Math.min(320, W.width);
    const left = Math.max(0, Math.min(B.left - W.left, W.width - width));
    const arrow = Math.max(14, Math.min(B.left - W.left - left + Math.min(B.width, 120) / 2, width - 14));
    setPos({ top: B.bottom - W.top + 8, left, width, arrow });
  }, [open]);

  // The pop-up floats over whatever is below the clue (the stem sits above
  // the rest of the card): nothing on the page moves when it opens.

  // Outside tap or Escape closes it.
  useEffect(() => {
    if (open == null) return undefined;
    const close = (e) => { if (!e.target.closest?.('.hq-clue, .hq-pop')) setOpen(null); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('pointerdown', close);
    window.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); window.removeEventListener('keydown', esc); };
  }, [open, setOpen]);

  return (
    <div className="hq-stem-wrap" ref={wrapRef}>
      <p className={`hq-stem${live ? ' is-live' : ''}${marking ? ' is-marking' : ''}`} ref={stemRef}>
        {parts.map((p, i) => {
          if (i % 2 === 0) return p;
          if (plain && !live) return p;   // MW Concise: no bold clues until Hints
          if (!live || !notes?.[p]) return <strong key={i}>{p}</strong>;
          return (
            // A span, not a <button>: a button cannot wrap across lines.
            <span
              key={i}
              role="button"
              tabIndex={0}
              ref={(el) => { btnRefs.current[i] = el; }}
              className={`hq-clue${open === i ? ' is-open' : ''}`}
              onClick={() => { setOpen(open === i ? null : i); S.tap(); }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(open === i ? null : i); } }}
              aria-expanded={open === i}
            >
              {p}
            </span>
          );
        })}
      </p>
      {open != null && pos && (
        <div className="hq-pop" ref={popRef} role="dialog" aria-label="Why this happens" style={{ top: pos.top, left: pos.left, width: pos.width, '--arrow': `${pos.arrow}px` }}>
          <div className="hq-pop-head">
            <span>💡 Why it happens</span>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          </div>
          <Lines text={notes[parts[open]]} />
        </div>
      )}
    </div>
  );
}

/**
 * MW Concise explanation: the answer explained (one sentence per line), why
 * each other choice is out, and "Lock it in": the high-yield points as recall
 * cards. A point written "Key: detail" shows the key and hides the detail
 * until tapped, so the student tries to recall it first. The stem's own clues
 * are explained by tapping them in the question, not repeated here.
 */
const sentences = (t) => String(t || '').split(/(?<=[a-z0-9)%\]][.!?])\s+(?=[A-Z0-9"(])/).map(v => v.trim()).filter(Boolean);
// A sentence that is really a list ("One deletion is silent; two give …;
// three give …") reads as a wall of text on one bullet. Split it at its
// top-level semicolons (not inside brackets) into one line per part; a
// "Lead: a; b; c" sentence keeps its lead as the heading of the parts.
function splitTop(t, ch) {
  const out = []; let depth = 0, from = 0;
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    if (c === '(' || c === '[') depth += 1;
    else if ((c === ')' || c === ']') && depth > 0) depth -= 1;
    else if (c === ch && depth === 0) { out.push(t.slice(from, i)); from = i + 1; }
  }
  out.push(t.slice(from));
  return out.map(v => v.trim()).filter(Boolean);
}
const tidyPart = (v) => {
  const t = v.replace(/^(and|or|but)\s+/i, '').replace(/[.;]\s*$/, '');
  // Capitalise a plain lowercase first word ("two give…"), but leave labels
  // like "c wave", "aVL" or "hrHPV" alone.
  return /^[a-z]{2,}\b/.test(t) ? t[0].toUpperCase() + t.slice(1) : t;
};
function listOf(sentence) {
  const parts = splitTop(sentence, ';');
  if (parts.length < 3) return null;
  let lead = null;
  const first = splitTop(parts[0], ':');
  if (first.length === 2 && first[0].length <= 60) { lead = first[0]; parts[0] = first[1]; }
  return { lead, items: parts.map(tidyPart) };
}
/** Explanation sentences as list items; list-like sentences become sub-bullets. */
function ExpLines({ text }) {
  return sentences(text).flatMap((l, i) => {
    const list = listOf(l);
    if (!list) return [<li key={i}>{l}</li>];
    if (!list.lead) return list.items.map((v, j) => <li key={`${i}-${j}`}>{v}.</li>);
    return [(
      <li key={i} className="uwc-exp-li--list">
        {list.lead}:
        <ul className="uwc-exp-sub">{list.items.map((v, j) => <li key={j}>{v}</li>)}</ul>
      </li>
    )];
  });
}

// A case's name as a short title. HY Pathology names a case by its whole
// mechanism ("Three α-globin genes deleted, so excess β chains form
// tetramers"), which makes a clumsy heading; its tag names the disease.
const shortName = (c) => (c && c.name && c.name.length > 40 && c.tag ? c.tag : c?.name);

function recallOf(h) {
  const m = /^([^:]{3,70}):\s+(.+)$/.exec(h);
  return m ? { key: m[1], body: m[2][0].toUpperCase() + m[2].slice(1) } : { key: null, body: h };
}

/** Text as one sentence per line (pop-ups, why-not boxes, contrasts). */
function Lines({ text, className }) {
  const l = sentences(text);
  return <p className={`hq-lines${className ? ` ${className}` : ''}`}>{l.map((v, i) => <span key={i}>{v}</span>)}</p>;
}

// A short HY Fun card in MW Concise's shape: one bold question line and a
// short answer ("Central DI: ADH" → "Low"; "Central DI treatment" →
// "Desmopressin (DDAVP)"), the reason on its own line under it.
function mwCard({ key, prompt, answer, more }) {
  const topic = key.replace(/ · /g, ' ');
  let q;
  if (!prompt) q = topic;
  else if (prompt === 'Treatment?') q = `${topic} treatment`;
  else if (prompt === 'How is it diagnosed?') q = `${topic} diagnosis`;
  else if (prompt === 'Screening test?') q = `${topic} screening test`;
  else if (/: inheritance\?$/.test(prompt)) q = `${prompt.replace(/: inheritance\?$/, '')} inheritance`;
  else {
    let cue = prompt.replace(/^___\s*/, '').replace(/\s*(…|→)$/, '').replace(/:$/, '')
      .replace(/\s+(is|are|was|were)$/, '');
    const base = topic.replace(/\s*\(.*?\)/g, '').toLowerCase();
    const first = base.split(/[\s-]+/)[0];
    if (/^(it|this|they|these)\b/i.test(cue)) cue = cue.replace(/^(it|this|they|these)\b/i, topic);
    const lc = cue.toLowerCase();
    const low = /^[A-Z][a-z]/.test(cue) ? cue[0].toLowerCase() + cue.slice(1) : cue;
    // The cue stands alone when it already names the topic ("Thalassaemias
    // give …" under "HbH disease (α-thalassaemia)") or is a fact of its own
    // ("α-thal → gene deletions").
    const stem6 = (w) => w.toLowerCase().replace(/[^a-z]/g, '').slice(0, 6);
    const topicStems = topic.split(/[\s()/-]+/).map(stem6).filter(w => w.length === 6);
    const named = cue.split(/[\s()/-]+/).some(w => { const st = stem6(w); return st.length === 6 && topicStems.includes(st); });
    const several = /\s/.test(cue.trim()) && !/^___/.test(prompt);
    if (!several && !/^___/.test(prompt) && (lc.startsWith(first) || named)) q = topic; // "HbC" under "HbC disease"
    else q = lc.includes(base) || (several && (lc.startsWith(first) || named)) || cue.startsWith(topic) || /→$/.test(prompt) ? cue : `${topic}: ${low}`;
  }
  return { key: q, body: more ? `${answer}. ${more}.` : answer };
}

function StructuredExp({ x, hy, rows, pick, showLabel, recall = true, vs = null, title = null }) {
  // recall off (a setting): every point is shown open, nothing to tap.
  // title (HY Fun): a point with no "Key:" of its own is hidden too, behind
  // the answer's name, so every point has to be recalled before it shows.
  // HY Fun (title set): every point is split into short facts, one card each
  // (recallCards.js), so the answer checked is a word or a phrase.
  const cards = useMemo(() => (title
    ? hy.flatMap(h => recallCardsOf(h, title)).map(mwCard)
    : hy.map(recallOf)), [hy, title]);
  const hidden = recall ? cards.filter(cd => cd.key).length : 0;
  const [shown, setShown] = useState(() => new Set());
  const flip = (i) => { setShown(prev => { const n = new Set(prev); n.add(i); return n; }); S.flip(); };
  const revealAll = () => setShown(new Set(cards.map((_, i) => i)));
  const recalled = cards.filter((cd, i) => cd.key && shown.has(i)).length;
  return (
    <div className="uwc-exp">
      {x && (
        <section className="uwc-exp-sec uwc-exp-sec--bottom">
          <h4><span aria-hidden="true">◆</span> The answer, explained</h4>
          <ul className="uwc-exp-lines">
            <ExpLines text={x} />
          </ul>
        </section>
      )}
      {vs && (
        <section className="uwc-exp-sec uwc-exp-sec--vs">
          <h4><span aria-hidden="true">⚖</span> How it differs from {vs.name}</h4>
          <ul className="uwc-exp-lines">
            <ExpLines text={vs.text} />
          </ul>
        </section>
      )}
      {rows.length > 0 && (
        <section className="uwc-exp-sec">
          <h4><span aria-hidden="true">🚫</span> Why not the others</h4>
          <ul className="uwc-exp-nots">
            {rows.map(o => (
              <li key={o.key} className={o.key === pick ? 'is-pick' : ''}>
                <span className="uwc-exp-l">{o.letter}</span>
                <div>
                  <b>{showLabel(o)}{o.key === pick && <em> · your answer</em>}</b>
                  {sentences(o.why).map((l, i) => <span key={i}>{l}</span>)}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      {cards.length > 0 && (
        <section className="uwc-exp-sec uwc-exp-sec--hy">
          <h4>
            <span aria-hidden="true">🧠</span> Lock it in
            {hidden > 0 && <em className="uwc-recall-count">{recalled}/{hidden} recalled</em>}
            {hidden > 0 && recalled < hidden && <button type="button" className="uwc-recall-all" onClick={revealAll}>Show all</button>}
          </h4>
          {hidden > 0 && recalled === 0 && <p className="uwc-recall-tip">Say the answer to yourself, then tap to check.</p>}
          <ol className="uwc-recall">
            {cards.map((cd, i) => {
              const open = !recall || !cd.key || shown.has(i);
              const body = <span className="uwc-recall-body">{sentences(cd.body).map((l, j) => <span key={j}>{l}</span>)}</span>;
              if (!cd.key) return <li key={i} className="is-plain">{body}</li>;
              return (
                <li key={i} className={open ? 'is-open' : ''}>
                  <button type="button" className="uwc-recall-card" onClick={() => flip(i)} disabled={open} aria-expanded={open}>
                    <b>{cd.key}</b>
                    {open ? body : <span className="uwc-recall-hint">Tap to check yourself</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}

/**
 * Deep dives (MW Concise): optional sections from the longer MW Original
 * explanation, `c.more = [{ t: title, b: text with **bold** }]`. Each starts
 * shut; opening one pauses the read clock until it is shut again. Each can be
 * rated Weak / Okay / Strong, so a return visit shows what is unread,
 * unrated, weak or strong. Kept in this browser (localStorage).
 */
const DEEP_KEY = 'mv_uwc_deep';
const DEEP_RATES = [
  { key: 'weak', label: 'Weak', icon: '🔴' },
  { key: 'ok', label: 'Okay', icon: '🟡' },
  { key: 'strong', label: 'Strong', icon: '🟢' },
];
const deepLines = (t) => String(t || '').split(/(?<=[A-Za-z0-9)%\]*][.!?])\s+(?=[A-Z0-9"(*])/).map(v => v.trim()).filter(Boolean);
const deepSlug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function readDeep() {
  try { return JSON.parse(localStorage.getItem(DEEP_KEY)) || {}; } catch { return {}; }
}
function Bold({ text }) {
  return String(text).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
}
function DeepDives({ caseId, items, onOpenChange }) {
  const [store, setStore] = useState(() => readDeep()[caseId] || {});
  const [openSet, setOpenSet] = useState(() => new Set());
  useEffect(() => { onOpenChange?.(openSet.size > 0); }, [openSet, onOpenChange]);
  useEffect(() => () => onOpenChange?.(false), [onOpenChange]);
  const save = (slug, patch) => {
    setStore(prev => {
      const next = { ...prev, [slug]: { ...prev[slug], ...patch } };
      try { const all = readDeep(); all[caseId] = next; localStorage.setItem(DEEP_KEY, JSON.stringify(all)); } catch { /* storage full or off */ }
      return next;
    });
  };
  const toggle = (slug) => {
    setOpenSet(prev => { const n = new Set(prev); if (n.has(slug)) n.delete(slug); else n.add(slug); return n; });
    if (!store[slug]?.seen) save(slug, { seen: 1 });
    S.flip();
  };
  const rate = (slug, r) => { save(slug, { seen: 1, r: store[slug]?.r === r ? null : r }); S.tap(); };
  const slugs = items.map(it => deepSlug(it.t));
  const count = (f) => slugs.filter(s => f(store[s] || {})).length;
  const unread = count(v => !v.seen);
  const unrated = count(v => v.seen && !v.r);
  return (
    <section className="uwc-exp-sec uwc-deep">
      <h4>
        <span aria-hidden="true">🔎</span> Deep dives · optional
        <em className="uwc-deep-sum">
          {unread > 0 && <i className="is-new">{unread} unread</i>}
          {unrated > 0 && <i>{unrated} unrated</i>}
          {DEEP_RATES.map(r => { const n = count(v => v.r === r.key); return n ? <i key={r.key} className={`is-${r.key}`}>{r.icon} {n} {r.label.toLowerCase()}</i> : null; })}
        </em>
      </h4>
      <p className="uwc-deep-tip">High-yield extras from the MW Original explanation. Opening one pauses the clock.</p>
      <ul className="uwc-deep-list">
        {items.map((it, i) => {
          const slug = slugs[i];
          const st = store[slug] || {};
          const isOpen = openSet.has(slug);
          return (
            <li key={slug} className={`uwc-deep-item${isOpen ? ' is-open' : ''}${st.r ? ` is-${st.r}` : ''}`}>
              <div className="uwc-deep-row">
                <button type="button" className="uwc-deep-head" onClick={() => toggle(slug)} aria-expanded={isOpen}>
                  <span className="uwc-deep-chev" aria-hidden="true">{isOpen ? '▾' : '▸'}</span>
                  <b>{it.t}</b>
                  {!st.seen && <small className="uwc-deep-new">new</small>}
                </button>
                <div className="uwc-deep-rate" role="group" aria-label={`Your confidence: ${it.t}`}>
                  {DEEP_RATES.map(r => (
                    <button key={r.key} type="button" className={`uwc-deep-chip is-${r.key}${st.r === r.key ? ' is-on' : ''}`} onClick={() => rate(slug, r.key)} title={r.label} aria-pressed={st.r === r.key}>
                      <span aria-hidden="true">{r.icon}</span><span className="uwc-deep-chip-t">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              {isOpen && (
                <ul className="uwc-exp-lines uwc-deep-body">
                  {deepLines(it.b).map((l, j) => <li key={j}><Bold text={l} /></li>)}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/**
 * The six self-ratings under an explanation. Picking one saves it and moves
 * on to the next question: the rating is the submit button.
 */
function RatingBar({ current, onRate, problem, sqlFile = 'hy-fun-ratings-migration.sql' }) {
  return (
    <div className="hq-rate" role="group" aria-label="How well did you know this?">
      <span className="hq-rate-head">How well did you know it?</span>
      {FA_RATING_GROUPS.map(g => (
        <div key={g.label} className="hq-rate-group">
          <span className="hq-rate-label">{g.label}</span>
          <div className="hq-rate-row">
            {g.items.map(it => (
              <button key={it.key} type="button"
                className={`hq-rate-btn hq-rate-btn--${it.key}${current === it.key ? ' is-on' : ''}`}
                aria-pressed={current === it.key}
                onClick={() => { onRate(it.key); S.rate(); }}>
                <span aria-hidden="true">{it.icon}</span> {it.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      {problem === 'missing_table' && <span className="hq-rate-warn">Ratings are not saving yet: the ratings table needs creating in the database.</span>}
      {problem === 'missing_mode' && <span className="hq-rate-warn">Ratings are not saving yet: run {sqlFile} in Supabase.</span>}
      {problem === 'failed' && <span className="hq-rate-warn">That rating did not save. Check your connection.</span>}
    </div>
  );
}

// The Labs panel (MW Concise), with two tabs. "Guess": the mini-game, where
// each of the case's lab values is called low, normal or high before its
// range shows. "Lab values": the case's labs shown straight away at the top,
// then the whole reference sheet (searchable). The clock is frozen while it
// is open. Guesses live in the Question, so closing and reopening keeps them;
// the last tab used is remembered in this browser.
const FLAG = { low: { t: 'Low', a: '↓' }, normal: { t: 'Normal', a: '✓' }, high: { t: 'High', a: '↑' } };
const LABS_TAB_KEY = 'mv_uwc_labs_tab';
const readLabsTab = () => { try { return localStorage.getItem(LABS_TAB_KEY) === 'values' ? 'values' : 'guess'; } catch { return 'guess'; } };
const rangeLabel = (l) => `${l.ctx ? 'Ref' : 'Normal'} ${l.range}${l.unit ? ` ${l.unit}` : ''}`;

function LabResult({ l, g }) {
  const ok = g === l.flag;
  return (
    <div className="hq-lab-res">
      <span className={`hq-lab-flag is-${l.flag}`}>{FLAG[l.flag].a} {FLAG[l.flag].t}</span>
      <span className="hq-lab-range">{rangeLabel(l)}</span>
      {g && g !== 'shown' && <span className="hq-lab-mark" aria-label={ok ? 'You were right' : `You said ${FLAG[g].t}`}>{ok ? '✓' : `✕ you said ${FLAG[g].t.toLowerCase()}`}</span>}
      {l.note && <p className="hq-lab-note">{l.note}</p>}
    </div>
  );
}

function LabsPanel({ labs, all, guesses, onGuess, onRevealAll, onClose }) {
  const closeRef = useRef(null);
  const [tab, setTabState] = useState(() => (labs ? readLabsTab() : 'values'));
  const [query, setQuery] = useState('');
  useEffect(() => { closeRef.current?.focus(); }, []);
  function setTab(t) {
    setTabState(t);
    try { localStorage.setItem(LABS_TAB_KEY, t); } catch { /* not remembered */ }
  }
  const list = labs || [];
  const made = list.filter(l => guesses[l.name]);
  const guessed = made.filter(l => guesses[l.name] !== 'shown');
  const hits = guessed.filter(l => guesses[l.name] === l.flag).length;
  const inCase = new Set(list.map(l => l.name));
  const q = query.trim().toLowerCase();
  const sheet = (all || [])
    .map(g => ({ ...g, labs: g.labs.filter(l => !q || l.name.toLowerCase().includes(q) || g.group.toLowerCase().includes(q)) }))
    .filter(g => g.labs.length);

  return (
    <div className="hq-labs-back" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="hq-labs" role="dialog" aria-modal="true" aria-label="Lab values">
        <div className="hq-labs-head">
          <div>
            <b>🧪 Lab values</b>
            <small>❚❚ Clock paused{tab === 'guess' ? ' · is each one low, normal or high?' : ''}</small>
          </div>
          <button type="button" className="hq-labs-x" onClick={onClose} aria-label="Close labs">✕</button>
        </div>
        {labs && (
          <div className="hq-labs-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={tab === 'guess'} className={tab === 'guess' ? 'is-on' : ''} onClick={() => setTab('guess')}>🎯 Guess</button>
            <button type="button" role="tab" aria-selected={tab === 'values'} className={tab === 'values' ? 'is-on' : ''} onClick={() => setTab('values')}>📋 Lab values</button>
          </div>
        )}

        {tab === 'guess' ? (
          <ul className="hq-labs-list">
            {list.map((l) => {
              const g = guesses[l.name];
              return (
                <li key={l.name} className={`hq-lab${g ? (g === 'shown' ? ' is-shown' : g === l.flag ? ' is-hit' : ' is-miss') : ''}`}>
                  <div className="hq-lab-main">
                    <span className="hq-lab-name">{l.name}</span>
                    <span className="hq-lab-val">{l.value}{l.unit && <small> {l.unit}</small>}</span>
                  </div>
                  {!g ? (
                    <div className="hq-lab-guess" role="group" aria-label={`Is ${l.name} low, normal or high?`}>
                      {['low', 'normal', 'high'].map(f => (
                        <button key={f} type="button" className={`hq-lab-btn is-${f}`} onClick={() => onGuess(l, f)}>
                          <span aria-hidden="true">{FLAG[f].a}</span> {FLAG[f].t}
                        </button>
                      ))}
                    </div>
                  ) : <LabResult l={l} g={g} />}
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="hq-labs-list">
            {labs && !q && (
              <section className="hq-labs-case">
                <h3>This case</h3>
                <ul>
                  {list.map(l => (
                    <li key={l.name} className="hq-lab is-shown">
                      <div className="hq-lab-main">
                        <span className="hq-lab-name">{l.name}</span>
                        <span className="hq-lab-val">{l.value}{l.unit && <small> {l.unit}</small>}</span>
                      </div>
                      <LabResult l={l} g={null} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="hq-labs-sheet">
              <div className="hq-labs-sheet-top">
                <h3>All lab values</h3>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, eg sodium" aria-label="Search lab values" />
              </div>
              {sheet.map(g => (
                <section key={g.group}>
                  <h4>{g.group}</h4>
                  <dl>
                    {g.labs.map(l => (
                      <div key={l.name} className={inCase.has(l.name) ? 'is-case' : ''}>
                        <dt>{l.name}{inCase.has(l.name) && <em> · in this case</em>}</dt>
                        <dd>{l.range}{l.unit && <small> {l.unit}</small>}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
              {!sheet.length && <p className="hq-labs-none">No lab matches “{query}”.</p>}
            </div>
          </div>
        )}

        <div className="hq-labs-foot">
          {tab === 'guess' ? (
            <>
              <span className="hq-labs-score">{guessed.length ? <>Score <b>{hits}</b> / {guessed.length}{hits === list.length ? ' · perfect! 🎯' : ''}</> : 'Tap a guess for each value'}</span>
              {made.length < list.length && <button type="button" className="hq-labs-reveal" onClick={onRevealAll}>Reveal all</button>}
            </>
          ) : <span className="hq-labs-score">{labs ? 'This case’s labs first, then every range' : 'No labs for this case: reference ranges'}</span>}
          <button type="button" className="hq-labs-done" ref={closeRef} onClick={onClose}>Back to the case ▶</button>
        </div>
      </div>
    </div>
  );
}

function Question({ bank, c, index, total, streak, score, onAnswer, onNext, onQuit, musicOn, toggleMusic, paused, setPaused, rating, onRate, ratingProblem, canRate, onSettings, onLayout, layout, hold = false, tools = null, onReport, origFlag = null }) {
  const q = cardOf(c);
  const ANSWER = tools?.answerS != null ? tools.answerS : answerSOf(bank); // 0: no answer clock
  const READ = tools?.readS != null ? tools.readS : (bank.readS || 0);                  // 0: the explanation waits for the student
  const { correct, items } = useMemo(() => choicesOf(c), [c]);
  // MW Original options keep their order; Concise's own choices are shuffled.
  const choices = useMemo(() => (c.orig ? items : shuffle(items)), [items, c.orig]);
  // Table choices: Concise's own `cols` options, or MW Original list answers.
  const table = useMemo(() => (c.orig ? origTable(c) : c.cols ? { cols: c.cols, cells: null } : null), [c]);
  const cols = table?.cols || null;
  const cellsFor = (label) => (table?.cells ? table.cells[label] : cellsOf(label)) || [];
  const options = choices.map(o => o.key);
  const [pick, setPick] = useState(null);       // choice key, or 'timeout'
  const [open, setOpen] = useState(null);       // open clue index
  const [why, setWhy] = useState(null);         // choice key whose "why" pop-up is open
  // The "why not" box opens in the choice list, right under the clicked
  // choice's row: whyAfter is the last choice on that row (two choices share
  // a row in the grid layout), measured from where the buttons actually sit.
  const optRefs = useRef({});
  const [whyAfter, setWhyAfter] = useState(null);
  useLayoutEffect(() => {
    if (why == null) { setWhyAfter(null); return undefined; }
    const place = () => {
      const top = optRefs.current[why]?.offsetTop;
      let last = why;
      for (const o of choices) { const el = optRefs.current[o.key]; if (el && top != null && Math.abs(el.offsetTop - top) < 4) last = o.key; }
      setWhyAfter(last);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [why, choices]);
  const [left, setLeft] = useState(ANSWER);
  const labRows = useMemo(() => bank.labs?.(c.id, c) || null, [bank, c]);   // the case table (MW Concise)
  // The Labs mini-game needs a flag to guess; a row without one only shows in the table.
  // Values the stem gives in words (HY Fun: "C3 is low") are not guessed.
  const labs = useMemo(() => { const g = labRows?.filter(l => l.flag && !l.given); return g?.length ? g : null; }, [labRows]);
  const [labsOpen, setLabsOpen] = useState(false);
  const [origOpen, setOrigOpen] = useState(false); // MW Original side panel
  const [deepOpen, setDeepOpen] = useState(false); // a deep-dive section is open: clock paused
  const [expHidden, setExpHidden] = useState(false); // read time ran out before a rating
  const showOrig = !!(bank.extras && c.src);
  // Flagged by an admin as better done as the MW Original question: a note in
  // the bottom-right corner until dismissed (origFlag.note is '' when flagged
  // without a note, undefined when not flagged).
  const flaggedOrig = origFlag?.note !== undefined && origFlag?.note !== null;
  const [flagToast, setFlagToast] = useState(true);
  const [guesses, setGuesses] = useState({});   // lab name -> 'low' | 'normal' | 'high' | 'shown'
  const labHits = labs ? labs.filter(l => guesses[l.name] && guesses[l.name] === l.flag).length : 0;
  const labsMade = labs ? labs.filter(l => guesses[l.name]).length : 0;
  function guessLab(l, f) {
    setGuesses(g => (g[l.name] ? g : { ...g, [l.name]: f }));
    if (f === l.flag) S.correct(); else S.wrong();
  }
  const hasLabs = !!(labs || bank.allLabs);
  function openLabs() { if (!paused) { setLabsOpen(true); S.tap(); } }
  const remaining = useRef(ANSWER * 1000);
  const expRef = useRef(null);
  const moved = useRef(false);                  // one advance per question
  const done = pick !== null;
  const timedOut = pick === 'timeout';
  const right = pick === correct;
  const whyOf = (key) => items.find(o => o.key === key)?.why;
  const whenOf = (key) => items.find(o => o.key === key)?.when;
  const chapter = CHAPTERS.find(ch => ch.id === c.chapter);
  const [vsId, vsText] = contrastOf(c, q);

  // MW Concise study tools: cross out choices, mark the stem, and say how sure
  // you are before answering.
  const [struck, setStruck] = useState(() => new Set());
  const [conf, setConf] = useState(null);           // null | 'sure' | 'unsure'
  const askConf = !!tools?.confidence;
  const hlOk = !!tools && canHighlight();
  const [marking, setMarking] = useState(false);
  // MW Concise: the stem's bold clues stay plain until the student asks for hints.
  const hintsOk = !!bank.extras;
  const [hints, setHints] = useState(!!tools?.hintsDefault);
  const [marks, setMarks] = useState([]);           // [{ s, e }] offsets into the stem text
  const stemRef = useRef(null);
  const press = useRef({ t: null, fired: false });
  function toggleStrike(id) {
    if (!tools || done) return;
    setStruck(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
    S.cross();
  }
  // Long-press (touch) crosses out; the click that ends the press is ignored.
  const pressProps = (id) => (!tools || done ? {} : {
    onContextMenu: (e) => { e.preventDefault(); toggleStrike(id); },
    onPointerDown: (e) => {
      if (e.pointerType === 'mouse') return;
      press.current.fired = false;
      clearTimeout(press.current.t);
      press.current.t = setTimeout(() => { press.current.fired = true; toggleStrike(id); }, 480);
    },
    onPointerUp: () => clearTimeout(press.current.t),
    onPointerLeave: () => clearTimeout(press.current.t),
    onPointerCancel: () => clearTimeout(press.current.t),
  });

  // Paint the marks; repaint whenever the stem re-renders.
  useLayoutEffect(() => {
    if (!hlOk) return undefined;
    const root = stemRef.current;
    const ranges = root ? marks.map(m => rangeAt(root, m.s, m.e)).filter(Boolean) : [];
    if (ranges.length) CSS.highlights.set('uwc-mark', new window.Highlight(...ranges));
    else CSS.highlights.delete('uwc-mark');
    return undefined;
  });
  useEffect(() => () => { if (canHighlight()) CSS.highlights.delete('uwc-mark'); }, []);
  // While marking: a finished selection inside the stem becomes a mark; a tap
  // on a mark (no selection) removes it.
  useEffect(() => {
    if (!marking) return undefined;
    const take = (e) => {
      const root = stemRef.current;
      if (!root) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.rangeCount) {
        const r = sel.getRangeAt(0);
        if (!root.contains(r.commonAncestorContainer)) return;
        const s = offsetOf(root, r.startContainer, r.startOffset);
        const en = offsetOf(root, r.endContainer, r.endOffset);
        if (s != null && en != null && en > s) { setMarks(m => addMark(m, s, en)); S.mark(); }
        sel.removeAllRanges();
        return;
      }
      if (e && root.contains(e.target)) {
        const pos = document.caretPositionFromPoint?.(e.clientX, e.clientY);
        const node = pos ? pos.offsetNode : document.caretRangeFromPoint?.(e.clientX, e.clientY)?.startContainer;
        const off = pos ? pos.offset : document.caretRangeFromPoint?.(e.clientX, e.clientY)?.startOffset;
        const at = node != null ? offsetOf(root, node, off) : null;
        if (at != null) setMarks(m => m.filter(x => !(at >= x.s && at <= x.e)));
      }
    };
    const up = (e) => setTimeout(() => take(e), 30);
    document.addEventListener('pointerup', up);
    return () => document.removeEventListener('pointerup', up);
  }, [marking]);

  useEffect(() => { S.card(); }, []);

  function choose(id) {
    if (done || paused) return;
    if (press.current.fired) { press.current.fired = false; return; }   // that was a long-press
    setPick(id);
    setMarking(false);
    onAnswer(c.id, id === correct, conf);
  }

  // Moving on: Submit, Enter, or a rating. Never by itself.
  function advance() {
    if (!done || moved.current) return;
    moved.current = true;
    onNext();
  }
  function rateAndAdvance(r) {
    if (!done || moved.current) return;
    onRate(c.id, r);
    advance();
  }

  // One clock. It times the answer; then, in a bank with a read time (MW
  // Concise), it times the explanation and moves on at zero. Without one
  // (HY Fun), it stops once answered and the explanation waits. Frozen while
  // paused, and while a clue or a choice pop-up is open.
  const live = useRef({});
  live.current = { done, canRate, timeUp: () => setExpHidden(true), paused: paused || labsOpen || origOpen || hold, choose, advance, reading: open != null || why != null || deepOpen };
  useEffect(() => {
    let last = performance.now();
    let shown = Math.ceil(remaining.current / 1000);
    let phase = 'answer';
    const t = setInterval(() => {
      const now = performance.now();
      const dt = now - last; last = now;
      const L = live.current;
      if (L.done && phase === 'answer') {
        if (!READ) { clearInterval(t); return; }
        phase = 'read'; remaining.current = READ * 1000; shown = READ; setLeft(READ);
        return;
      }
      if (L.paused || (phase === 'read' && L.reading)) return;
      if (phase === 'answer' && !ANSWER) return; // no answer clock: wait for the student
      if (phase === 'read') {
        remaining.current = Math.max(0, remaining.current - dt);
        setLeft(remaining.current / 1000);
        if (remaining.current <= 0) {
          clearInterval(t);
          // Signed in: never skip past an unrated question; the explanation
          // folds away and the rating (or Submit) moves on.
          if (L.canRate) L.timeUp(); else L.advance();
        }
        return;
      }
      remaining.current = Math.max(0, remaining.current - dt);
      const s = Math.ceil(remaining.current / 1000);
      if (s !== shown) {
        shown = s;
        setLeft(remaining.current / 1000);
        if (!L.done && s <= 5 && s > 0) S.tick(s);
      } else {
        setLeft(remaining.current / 1000);
      }
      if (remaining.current <= 0) { clearInterval(t); S.timeUp(); L.choose('timeout'); }
    }, 100);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!done) return undefined;
    const t = setTimeout(() => expRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 450);
    return () => clearTimeout(t);
  }, [done]);

  // Keys: 1–4 or A–D answer; Enter / → moves on; P or Space pauses.
  useEffect(() => {
    const onKey = (e) => {
      if (origOpen || hold) return;       // a MW Concise panel is open
      if (e.target.closest?.('input, textarea, .hq-clue, .hq-pop')) return;
      const k = e.key.toLowerCase();
      if (labsOpen) {
        if (k === 'escape' || k === 'l') { e.preventDefault(); setLabsOpen(false); }
        return;
      }
      if (k === 'l' && hasLabs && !paused) { e.preventDefault(); openLabs(); return; }
      if (k === 'p' || k === ' ') { e.preventDefault(); setPaused(p => !p); return; }
      if (paused) return;
      if (k === 'm' && hlOk && !done) { e.preventDefault(); setMarking(v => !v); return; }
      if (askConf && !done && (k === 's' || k === 'u')) { e.preventDefault(); setConf(k === 's' ? 'sure' : 'unsure'); return; }
      const i = '123456789'.indexOf(k) >= 0 ? '123456789'.indexOf(k) : 'abcdefghi'.indexOf(k);
      if (!done && i >= 0 && options[i]) { e.preventDefault(); choose(options[i]); }
      else if (done && (e.key === 'Enter' || e.key === 'ArrowRight')) { e.preventDefault(); advance(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const pct = ((index + (done ? 1 : 0)) / total) * 100;

  return (
    <div className="hq-run">
      <div className="hq-hud">
        <button type="button" className="hq-back" onClick={onQuit}>✕ End</button>
        <div className="hq-hud-mid">
          <span className="hq-hud-count">Q <b>{index + 1}</b> / {total}{done ? <em> · reading</em> : null}</span>
          <span className="hq-bar"><i style={{ width: `${pct}%` }} /></span>
        </div>
        {(done ? (READ || ANSWER) : ANSWER) > 0 && <Clock left={left} total={done && READ ? READ : ANSWER} label={done ? (READ ? 'Time to read' : 'Answered') : 'Time to answer'} />}
        {tools?.showStreak !== false && <span className={`hq-streak${streak >= 2 ? ' is-hot' : ''}`} key={`s${streak}`} title="Streak">🔥 {streak}</span>}
        {tools?.showStreak !== false && <span className="hq-score" title="Correct">✓ {score}</span>}
        <button type="button" className={`hq-pause${paused ? ' is-on' : ''}`} onClick={() => setPaused(p => !p)} aria-pressed={paused} title="Pause (P)">
          {paused ? '▶' : '❚❚'}
        </button>
        {onLayout && (
          <button type="button" className="uwc-gear uwc-layout" onClick={onLayout} title="Explanation layout: stacked, question left, or explanation left">
            {layout === 'q-left' ? '◧ Q | Exp' : layout === 'exp-left' ? '◨ Exp | Q' : '☰ Stacked'}
          </button>
        )}
        {onSettings && <button type="button" className="uwc-gear" onClick={onSettings} aria-label="Display settings" title="Display settings">⚙</button>}
        <MusicButton on={musicOn} onToggle={toggleMusic} />
      </div>

      <div className={`hq-stage${done ? ' is-done' : ''}`}>
        <article className={`hq-card${done ? (right ? ' is-right' : ' is-wrong') : ''}`} key={c.id}>
          <div className="hq-card-tags">
            <span className="hq-tag" style={{ '--t': chapter?.tint }}>{chapter?.icon} {chapter?.name}</span>
            {hasLabs && (
              <button type="button" className="hq-labs-open" onClick={openLabs} disabled={paused} title="Lab values: pauses the clock (L)">
                🧪 Labs{!labs ? <em> · ranges</em> : labsMade ? <em> {labHits}/{labsMade}</em> : <em> · guess or view</em>}
              </button>
            )}
            {showOrig && (
              <button type="button" className="uwc-orig-open" onClick={() => { setOrigOpen(true); S.tap(); }} disabled={paused} title="Open the MW Original question this case is based on (pauses the clock)">
                📄 MW Original
              </button>
            )}
            {hlOk && !done && (
              <button type="button" className={`uwc-mark-btn${marking ? ' is-on' : ''}`} onClick={() => { setMarking(v => !v); S.tap(); }} aria-pressed={marking} title="Highlighter (M): select stem text to mark it; tap a mark to remove it">
                🖍 {marking ? 'Highlighting' : 'Highlight'}
              </button>
            )}
            {hintsOk && !done && (
              <button type="button" className={`uwc-mark-btn uwc-hints-btn${hints ? ' is-on' : ''}`} onClick={() => { const v = !hints; setHints(v); tools?.setPref?.({ hintsDefault: v }); S.tap(); }} aria-pressed={hints} title="Show the key clues in bold">
                💡 Hints
              </button>
            )}
            {hlOk && marks.length > 0 && (
              <button type="button" className="uwc-mark-clear" onClick={() => setMarks([])} title="Remove all your marks">Clear marks</button>
            )}
            {onReport && (
              <button type="button" className="qi-trigger is-dark" onClick={() => { onReport(done); S.tap(); }} disabled={paused}
                title={done ? 'Report a problem with this case' : 'Faulty case (missing image, cut-off text…)? Report it and skip it — not scored'}>
                ⚠ {done ? 'Report' : 'Report & skip'}
              </button>
            )}
            {origFlag?.admin && (
              <OriginalFlagButton flagged={flaggedOrig} disabled={paused} onToggle={(on, note) => origFlag.set(c.id, on, note)} />
            )}
          </div>
          {origFlag?.admin && origFlag.error && <p className="mwf-admin-err">{origFlag.error}</p>}
          <Stem text={q?.s || c.hint} notes={q?.w} live={done} open={open} setOpen={setOpen} stemRef={stemRef} marking={marking} plain={hintsOk && !hints} />
          {/* MW Concise: the case's own lab values, as a table. */}
          {tools && labRows && (Array.isArray(c.labs) || bank.hyf) && (
            <UwcLabTable rows={labRows} live={done} hints={hints}
              showFlags={!!tools.labFlags} showRanges={!!tools.labRanges}
              onFlags={() => { tools.setPref({ labFlags: !tools.labFlags }); S.tap(); }}
              onRanges={() => { tools.setPref({ labRanges: !tools.labRanges }); S.tap(); }} />
          )}
          {/* Nephrology: the linked MW Original question's figures, if it has any. */}
          {c.orig?.images?.length > 0 && /^uwc_(np|pl|im|en|ca|ob|ho)/.test(String(c.id)) && <UwcFigures images={c.orig.images} />}
          {/* Best Next Step: the chapter's own figures for this disease. */}
          {c.imgs?.length > 0 && <UwcFigures images={c.imgs} />}
          {/* Best Next Step: this card is also in the student's own Anki deck. */}
          {c.anki && (
            <span className="hq-anki-badge" title="This question is also a card in your Anki deck “STEP 2: NEXT BEST STEP”"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, margin: '0 0 8px', padding: '3px 10px', borderRadius: 999, fontSize: '0.78rem', fontWeight: 700, color: '#bfe3ff', background: 'rgba(56, 149, 255, 0.16)', border: '1px solid rgba(120, 190, 255, 0.45)' }}>
              <span aria-hidden="true">🃏</span> Also in your Anki
            </span>
          )}
          <p className="hq-ask">{c.ask || bank.ask}</p>
          {done && <p className="hq-clue-tip">💡 Tap a highlighted clue to see why it happens{(c.a || bank.hyf) ? ', or another choice to see why it is ruled out' : ''}</p>}
          {askConf && !done && (
            <div className="uwc-conf" role="radiogroup" aria-label="How sure are you?">
              <span>How sure?</span>
              <button type="button" role="radio" aria-checked={conf === 'sure'} className={`uwc-conf-btn is-sure${conf === 'sure' ? ' is-on' : ''}`} onClick={() => { setConf(conf === 'sure' ? null : 'sure'); S.tap(); }}>✓ Sure <kbd>S</kbd></button>
              <button type="button" role="radio" aria-checked={conf === 'unsure'} className={`uwc-conf-btn is-unsure${conf === 'unsure' ? ' is-on' : ''}`} onClick={() => { setConf(conf === 'unsure' ? null : 'unsure'); S.tap(); }}>? Unsure <kbd>U</kbd></button>
              {tools && <em className="uwc-conf-tip">Right-click or long-press a choice to cross it out</em>}
            </div>
          )}
          <div className={`hq-options${cols ? ' hq-options--table' : ''}`} style={cols ? { '--cols': cols.length } : undefined}>
            {cols && (
              <div className="hq-table-head" aria-hidden="true">
                <span />
                {cols.map(h => <span key={h}>{h}</span>)}
                <span />
              </div>
            )}
            {choices.map(({ key: id, label }, i) => {
              const state = !done ? '' : id === correct ? ' is-right' : id === pick ? ' is-wrong' : ' is-dim';
              const canWhy = done && id !== correct && !!whyOf(id);
              return (
                <Fragment key={id}>
                <button
                  type="button"
                  ref={(el) => { optRefs.current[id] = el; }}
                  className={`hq-opt${state}${canWhy ? ' can-why' : ''}${why === id ? ' is-why' : ''}${!done && struck.has(id) ? ' is-struck' : ''}`}
                  style={{ '--i': i }}
                  onClick={() => { if (!done) choose(id); else if (canWhy) { setWhy(why === id ? null : id); S.tap(); } }}
                  disabled={paused || (done && !canWhy)}
                  aria-expanded={canWhy ? why === id : undefined}
                  {...pressProps(id)}
                >
                  <span className="hq-opt-l">{LETTERS[i]}</span>
                  {!done && struck.has(id) && <span className="uwc-sr">crossed out:</span>}
                  {cols
                    ? cellsFor(label).map((v, j) => <span key={j} className={`hq-tcell${cellTone(v)}`} aria-label={`${cols[j]} ${v}`}>{showCell(v)}</span>)
                    : <span className="hq-opt-t">{label}</span>}
                  {done && id === correct && <span className="hq-opt-m" aria-hidden="true">✓</span>}
                  {done && id === pick && !right && <span className="hq-opt-m" aria-hidden="true">✕</span>}
                  {canWhy && id !== pick && <span className="hq-opt-q" aria-hidden="true">?</span>}
                  {done && id === correct && right && <Burst k={c.id} />}
                </button>
                {done && why != null && whyAfter === id && (
                  <div className="hq-why" role="dialog" aria-label="Why this choice is ruled out" key={why}>
                    <div className="hq-pop-head">
                      <span>🚫 Why not {cols ? `choice ${LETTERS[choices.findIndex(o => o.key === why)]}` : choices.find(o => o.key === why)?.label}</span>
                      <button type="button" onClick={() => setWhy(null)} aria-label="Close">✕</button>
                    </div>
                    <Lines text={whyOf(why)} />
                    {whenOf(why) && (
                      <p className="hq-why-when"><b>✅ When it would be right</b> {whenOf(why)}</p>
                    )}
                  </div>
                )}
                </Fragment>
              );
            })}
          </div>
          {done && right && <span className="hq-plus" aria-hidden="true">+1{streak >= 3 ? ` · ${streak} in a row!` : ''}</span>}
        </article>

        {done && (
          <section className={`hq-exp${right ? ' is-right' : ' is-wrong'}`} ref={expRef}>
            <div className="hq-verdict">
              <span className="hq-verdict-icon" aria-hidden="true">{right ? '✓' : timedOut ? '⏱' : '✕'}</span>
              <div>
                <small>{right ? 'Correct' : timedOut ? 'Time’s up: the answer is' : 'Not quite: the answer is'}</small>
                <strong>{c.orig ? correct : cols ? tableText(c, c.a) : (c.name || c.a)}</strong>
              </div>
              <span className="hq-tag hq-tag--dim hq-verdict-inherit">{INHERIT_LABEL[c.inherit] || c.inherit || c.tag}</span>
            </div>
            {conf && !timedOut && (
              <p className={`uwc-conf-read is-${conf}-${right ? 'right' : 'wrong'}`}>
                {conf === 'sure'
                  ? (right ? '✓ Sure and right: this one is yours.' : '⚠ Confident miss: you were sure, so this gap matters most. Read every section.')
                  : (right ? '🎲 Right, but you were unsure: check the reasoning below so it is not luck next time.' : '? Unsure and missed: work through why it fits, then why the others do not.')}
              </p>
            )}

            {expHidden ? (
              <button type="button" className="hq-exp-show" onClick={() => { setExpHidden(false); S.reveal(); }}>
                Read time is up · show explanation again
              </button>
            ) : tools ? (
              <StructuredExp
                x={q?.x || c.learn?.plain}
                recall={tools?.recallCards !== false}
                hy={q?.hy || c.learn?.key?.slice(0, 2) || []}
                vs={bank.hyf && vsId && vsText && !choices.some(o => o.key === vsId && whyOf(o.key)) ? { name: shortName(BY_ID[vsId]) || vsId, text: vsText } : null}
                rows={[] /* why-nots open by tapping a choice, not listed here */}
                title={bank.hyf && !bank.plainRecall ? (c.orig ? correct : cols ? null : (shortName(c) || c.a || null)) : null}
                pick={pick}
                showLabel={(o) => (cols ? cellsFor(o.label).map((v, j) => `${cols[j]} ${showCell(v)}`).join(' · ') : o.label)}
              />
            ) : null}
            {!expHidden && tools && Array.isArray(c.more) && c.more.length > 0 && (
              <DeepDives key={c.id} caseId={c.id} items={c.more} onOpenChange={setDeepOpen} />
            )}
            {expHidden || tools ? null : <>
            <p className="hq-x">{q?.x || c.learn.plain}</p>

            <div className="hq-hy">
              <span className="hq-hy-tag">★ Step 1 high-yield</span>
              <ul>
                {(q?.hy || c.learn.key.slice(0, 2)).map((h, i) => <li key={h} style={{ '--i': i }}>{h}</li>)}
              </ul>
            </div>

            {vsId && (
              <div className="hq-vs">
                <span className="hq-vs-tag">⚖ How it differs from {BY_ID[vsId]?.name}</span>
                <p>{vsText}</p>
              </div>
            )}
            {!right && !timedOut && pick !== vsId && whyOf(pick) && (
              <div className="hq-vs hq-vs--picked">
                <span className="hq-vs-tag">Why not {cols ? `choice ${LETTERS[choices.findIndex(o => o.key === pick)]} (your answer)` : choices.find(o => o.key === pick)?.label}</span>
                <p>{whyOf(pick)}</p>
              </div>
            )}
            </>}

            {canRate && <RatingBar current={rating} onRate={rateAndAdvance} problem={ratingProblem} sqlFile={bank.sqlFile} />}

            <button type="button" className="hq-next" onClick={advance}>
              <span>{index + 1 < total ? 'Submit · next question →' : 'Submit · see results ★'}</span>
              <small className="hq-next-in">{READ ? (expHidden ? 'tap a rating above to save it and move on' : (open != null || why != null || deepOpen) ? 'paused while reading' : canRate ? `explanation hides in ${Math.ceil(left)}s · rate to move on` : `auto in ${Math.ceil(left)}s`) : canRate ? 'or tap a rating above to save it and move on' : 'take your time: it waits for you'}</small>
            </button>
          </section>
        )}

        {labsOpen && hasLabs && (
          <LabsPanel
            labs={labs}
            all={bank.allLabs}
            guesses={guesses}
            onGuess={guessLab}
            onRevealAll={() => labs && setGuesses(g => Object.fromEntries(labs.map(l => [l.name, g[l.name] || 'shown'])))}
            onClose={() => setLabsOpen(false)}
          />
        )}

        {origOpen && <UwcOriginal srcId={c.src} onClose={() => setOrigOpen(false)} />}
        {flaggedOrig && flagToast && !origOpen && (
          <OriginalFlagToast note={origFlag.note} srcId={c.src}
            onOpen={showOrig ? () => { setFlagToast(false); setOrigOpen(true); S.tap(); } : null}
            onClose={() => { setFlagToast(false); S.tap(); }} />
        )}

        {paused && (
          <div className="hq-paused">
            <div>
              <b>Paused</b>
              <button type="button" className="hq-start" onClick={() => setPaused(false)}>Resume ▶</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RatingTally({ ids, ratings }) {
  const counts = FA_RATINGS.map(r => ({ ...r, n: ids.filter(id => ratings[id] === r.key).length })).filter(r => r.n);
  if (!counts.length) return null;
  return (
    <div className="hq-tally" aria-label="Your ratings this cycle">
      {counts.map(r => <span key={r.key} className="hq-tally-chip"><span aria-hidden="true">{r.icon}</span> {r.label} <b>{r.n}</b></span>)}
    </div>
  );
}

// Results by confidence (MW Concise): calibration at a glance, then the two
// lists worth reviewing first: confident misses and lucky guesses.
function ConfidenceReport({ log }) {
  const rated = log.filter(r => r.conf);
  if (!rated.length) return null;
  const n = (conf, right) => rated.filter(r => r.conf === conf && r.right === right);
  const cells = [
    { k: 'sr', label: 'Sure · right', list: n('sure', true), tone: 'good' },
    { k: 'sw', label: 'Sure · wrong', list: n('sure', false), tone: 'bad', note: 'Confident misses: review these first' },
    { k: 'ur', label: 'Unsure · right', list: n('unsure', true), tone: 'warn', note: 'Lucky guesses: make sure you know why' },
    { k: 'uw', label: 'Unsure · wrong', list: n('unsure', false), tone: 'dim' },
  ];
  const sure = rated.filter(r => r.conf === 'sure');
  const acc = sure.length ? Math.round((sure.filter(r => r.right).length / sure.length) * 100) : null;
  return (
    <section className="uwc-calib" aria-label="Results by confidence">
      <div className="uwc-calib-head">
        <b>Confidence</b>
        {acc != null && <small>When you were sure, you were right <strong>{acc}%</strong> of the time</small>}
      </div>
      <div className="uwc-calib-grid">
        {cells.map(cl => (
          <div key={cl.k} className={`uwc-calib-cell is-${cl.tone}`}>
            <strong>{cl.list.length}</strong>
            <span>{cl.label}</span>
          </div>
        ))}
      </div>
      {cells.filter(cl => cl.note && cl.list.length).map(cl => (
        <div key={cl.k} className={`uwc-calib-list is-${cl.tone}`}>
          <span>{cl.note}</span>
          <ul>{cl.list.map(r => <li key={r.id}>{nameOf(r.id)}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}

function Summary({ log, bestStreak, onAgain, onSetup, onExit, exitLabel, ratings }) {
  const got = log.filter(r => r.right).length;
  const pct = log.length ? Math.round((got / log.length) * 100) : 0;
  const msg = pct >= 90 ? 'Outstanding!' : pct >= 70 ? 'Great work!' : pct >= 50 ? 'Solid. Keep going.' : 'Every miss is a fact learned.';
  return (
    <div className="hq-summary">
      <div className="hq-ring" style={{ '--p': pct }}>
        <span><b>{pct}%</b><small>{got} / {log.length}</small></span>
      </div>
      <h2>{msg}</h2>
      <p className="hq-summary-sub">Best streak 🔥 {bestStreak}</p>
      <ConfidenceReport log={log} />
      <ul className="hq-summary-list">
        {log.map((r, i) => (
          <li key={r.id} className={r.right ? 'is-right' : 'is-wrong'} style={{ '--i': i }}>
            <span aria-hidden="true">{r.right ? '✓' : '✕'}</span>
            {nameOf(r.id)}
            {r.conf && <em className={`uwc-conf-tag is-${r.conf}`}>{r.conf === 'sure' ? 'sure' : 'unsure'}</em>}
          </li>
        ))}
      </ul>
      <RatingTally ids={log.map(r => r.id)} ratings={ratings} />
      <div className="hq-summary-actions">
        <button type="button" className="hq-start" onClick={onAgain}>Another cycle <span aria-hidden="true">→</span></button>
        <button type="button" className="hq-ghost" onClick={onSetup}>Change settings</button>
        <button type="button" className="hq-ghost" onClick={onExit}>Back to {exitLabel}</button>
      </div>
    </div>
  );
}

export default function HydQbank({ bank: bankKey = 'diseases', onExit, exitLabel = 'HY Fun', clinic, onClinic, progress, stats, onResult }) {
  const bank = bankOf(bankKey);
  const [phase, setPhase] = useState('setup');   // setup | run | summary
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [log, setLog] = useState([]);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [flash, setFlash] = useState(null);
  const [paused, setPaused] = useState(false);
  const [subject, setSubject] = useState(() => readSetup(bank).subject);
  const [musicOn, setMusicOn] = useState(hydMusicPref);
  const music = useRef(null);
  // MW Concise only: display preferences and the settings sheet.
  const extras = !!bank.extras;
  const origFlags = useMwOriginalFlags(extras && !bank.hyf);
  const [uwcPrefs, setUwcPref, resetUwcPrefs] = useUwcPrefs(bank.prefsKey, bank.prefDefaults);
  const [settingsOpen, setSettingsOpen] = useState(false);
  // "Report & skip": the case being reported while the dialog is open (holds
  // the clock), and a short note once it is sent.
  const [reportC, setReportC] = useState(null);   // { c, skipping }
  const [reportNote, setReportNote] = useState('');
  const openSettings = extras && !bank.noSettings ? () => { setSettingsOpen(true); S.tap(); } : undefined;
  const SPLIT_NEXT = { stacked: 'q-left', 'q-left': 'exp-left', 'exp-left': 'stacked' };
  const cycleLayout = extras && !bank.noSettings ? () => { setUwcPref({ split: SPLIT_NEXT[uwcPrefs.split] || 'q-left' }); S.tap(); } : undefined;
  const screenExtra = extras ? uwcScreenProps(uwcPrefs) : {};
  activeSfx = extras ? uwcSfx : hydSfx;
  if (extras) setUwcSound(uwcPrefs);

  // Daily Activity + Study Time: one session per cycle (questions answered,
  // correct, active seconds), sent when the results show or the page is left.
  // Active only while a question is on screen and not paused.
  const study = useStudySession({ mode: bank.mode, active: phase === 'run' && !paused, subject: SUBJECT_NAME[subject] || null });
  useStudyActivity(bank.label, SUBJECT_NAME[subject] || null, bank.mode);
  // Ratings: this cycle's (shown under each explanation), and every rating
  // in this bank (for the setup's "study by rating" filter; reloaded on setup).
  const runIds = useMemo(() => queue.map(c => c.id), [queue]);
  const { ratings, rate, problem: rateProblem, signedIn } = useFaRatings(bank.mode, runIds);
  const mineOwn = useMyFaRatings(bank.mode, phase === 'setup');
  const origRatings = useMwOriginalRatings(!!bank.origRatings && phase === 'setup');
  const mine = { ...mineOwn, orig: origRatings };
  if (!music.current) music.current = createHydMusic();

  useEffect(() => {
    if (phase === 'run' && musicOn && !paused) music.current.start();
    else music.current.stop();
  }, [phase, musicOn, paused]);
  useEffect(() => () => music.current.stop(), []);

  function toggleMusic() { const n = !musicOn; setMusicOn(n); setHydMusicPref(n); }

  // MW Concise loads its cases' MW Original options first (a moment's wait).
  const starting = useRef(false);
  // list: the whole shuffled pool; want: how many to run.
  function start(list, subj, want = list.length) {
    if (!extras || bank.hyf) return begin(list.slice(0, want), subj);
    if (starting.current) return;
    starting.current = true;
    pickCases(list, want, uwcPrefs.skipArrows).then(l => { starting.current = false; begin(l, subj); });
  }
  // MW Concise: load the MW Original options, and with "Skip arrow questions"
  // on, drop the ↑ / ↓ table questions and keep loading further cases from
  // the pool until the block is full (or the pool runs out).
  async function pickCases(list, want, skipArrows) {
    if (!skipArrows) return withOriginalOptions(list.slice(0, want));
    const pool = list.filter(c => !c.cols);   // Concise's own table questions are all arrows
    const out = [];
    for (let i = 0; i < pool.length && out.length < want;) {
      const chunk = pool.slice(i, i + Math.max(10, Math.ceil((want - out.length) * 1.3)));
      i += chunk.length;
      out.push(...(await withOriginalOptions(chunk)).filter(c => !isArrowCase(c)));
    }
    return out.slice(0, want);
  }
  function begin(list, subj) {
    study.flush();                       // anything left from a cycle ended early
    if (subj) setSubject(subj);
    setQueue(list); setIndex(0); setLog([]); setStreak(0); setBest(0); setPaused(false);
    setPhase('run');
    S.start();
    toTop();
  }

  function answer(id, right, conf = null) {
    study.count(right);
    markSeen(bank, id);
    onResult?.(id, right);
    setLog(l => [...l, { id, right, conf }]);
    const s = right ? streak + 1 : 0;
    setStreak(s);
    setBest(b => Math.max(b, s));
    if (right) { S.correct(s); if (s > 0 && s % 5 === 0) S.streak(); } else S.wrong();
    setFlash(right ? 'right' : 'wrong');
    setTimeout(() => setFlash(null), 900);
  }

  function next() {
    setPaused(false);
    if (index + 1 < queue.length) { setIndex(i => i + 1); S.next(); toTop(true); }
    else { setPhase('summary'); study.flush(); S.complete(); toTop(); }
  }

  function again() {
    const cfg = readSetup(bank);
    const { pool } = poolFor(bank, cfg, { ...mine.ratings, ...ratings }, mine.orig?.ratings);
    if (!pool.length) { setPhase('setup'); return; }
    start(shuffle(pool), cfg.subject, cfg.size === 0 ? pool.length : cfg.size);
  }

  const score = log.filter(r => r.right).length;

  return (
    // Any tap counts as activity (reading clue pop-ups, scrolling the explanation).
    <div className={`hq-screen${themeOf(bank, subject) ? ` ${themeOf(bank, subject)}` : ''}`} {...screenExtra} onPointerDown={study.touch} onKeyDown={study.touch}>
      <Backdrop flash={flash} />
      <div className="hq-wrap">
        {phase === 'setup' && (
          <Setup key={bank.mode} answerS={extras ? uwcPrefs.answerS : null} readS={extras ? uwcPrefs.readS : null} skipArrows={extras && !bank.hyf ? !!uwcPrefs.skipArrows : null} onSkipArrows={(v) => setUwcPref({ skipArrows: v })} bank={bank} onStart={start} onExit={onExit} exitLabel={exitLabel} clinic={clinic} onClinic={onClinic} progress={progress || {}} stats={stats || {}} musicOn={musicOn} toggleMusic={toggleMusic} mine={mine} onSubject={setSubject} onSettings={openSettings} />
        )}
        {phase === 'run' && queue[index] && (
          <Question
            key={queue[index].id}
            bank={bank}
            c={queue[index]}
            index={index}
            total={queue.length}
            streak={streak}
            score={score}
            onAnswer={answer}
            onNext={next}
            onQuit={() => { setPaused(false); study.flush(); setPhase(log.length ? 'summary' : 'setup'); }}
            musicOn={musicOn}
            toggleMusic={toggleMusic}
            paused={paused}
            setPaused={setPaused}
            canRate={signedIn}
            rating={ratings[queue[index].id]}
            onRate={rate}
            ratingProblem={rateProblem}
            onSettings={openSettings}
            onLayout={cycleLayout}
            layout={uwcPrefs.split}
            hold={settingsOpen || !!reportC}
            onReport={bank.reportBank ? (answered) => setReportC({ c: queue[index], skipping: !answered }) : undefined}
            origFlag={extras && !bank.hyf ? {
              note: origFlags.flags[queue[index].id], admin: origFlags.isAdmin, set: origFlags.setFlag, error: origFlags.error,
            } : null}
            tools={extras ? {
              confidence: uwcPrefs.confidence, labFlags: uwcPrefs.labFlags, labRanges: uwcPrefs.labRanges, setPref: setUwcPref,
              answerS: uwcPrefs.answerS, readS: uwcPrefs.readS, recallCards: uwcPrefs.recallCards,
              hintsDefault: uwcPrefs.hintsDefault, showStreak: uwcPrefs.showStreak,
            } : null}
          />
        )}
        {phase === 'summary' && <Summary log={log} bestStreak={best} onAgain={again} onSetup={() => setPhase('setup')} onExit={onExit} exitLabel={exitLabel} ratings={ratings} />}
      </div>
      {reportC && (
        <ReportIssueDialog
          bank={bank.reportBank}
          questionId={reportC.c.id}
          subject={SUBJECT_NAME[subject] || subject || null}
          snippet={cardOf(reportC.c)?.s || reportC.c.hint || ''}
          skipping={reportC.skipping}
          onCancel={() => setReportC(null)}
          onSent={() => {
            const { skipping } = reportC;
            setReportC(null);
            // Skipped, not answered: not scored, not marked seen, no streak change.
            if (skipping) next();
            setReportNote(skipping ? 'Reported — skipped, not scored' : 'Reported — thanks, an admin will review it');
            setTimeout(() => setReportNote(''), 2200);
          }}
        />
      )}
      {reportNote && <div className="qi-toast" role="status">⚠ {reportNote}</div>}
      {extras && settingsOpen && <UwcSettings prefs={uwcPrefs} setPref={setUwcPref} reset={resetUwcPrefs} onClose={() => setSettingsOpen(false)} variant={bank.hyf ? 'hyf' : 'uwc'} />}
    </div>
  );
}
