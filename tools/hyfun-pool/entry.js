// Bundled by tools/hyfun-pool/build.mjs (esbuild, because the case files use
// Vite-style imports without extensions). Mirrors the data and the answer
// choices of client/src/components/HydQbank.jsx (BANKS, choicesOf, cardOf).
import { BIO_CASES, BIO_BY_ID } from '../../client/src/hyd/bioCases';
import QB from '../../client/src/hyd/qbank/bioQbank';
import { IMMUNO_CASES, IMMUNO_BY_ID } from '../../client/src/hyd/immuno/immunoCases';
import { HEME_CASES, HEME_BY_ID } from '../../client/src/hyd/heme/hemeCases';
import { REPRO_CASES, REPRO_BY_ID } from '../../client/src/hyd/repro/reproCases';
import { MICRO_CASES, MICRO_BY_ID } from '../../client/src/hyd/micro/microCases';
import { RENAL_CASES, RENAL_BY_ID } from '../../client/src/hyd/renal/renalCases';
import { RESP_CASES, RESP_BY_ID } from '../../client/src/hyd/resp/respCases';
import { ENDO_CASES, ENDO_BY_ID } from '../../client/src/hyd/endo/endoCases';
import { GI_CASES, GI_BY_ID } from '../../client/src/hyd/gi/giCases';
import { PSYCH_CASES, PSYCH_BY_ID } from '../../client/src/hyd/psych/psychCases';
import { PATHO_CASES, PATHO_BY_ID } from '../../client/src/hyd/patho/pathoCases';
import { BP_CASES, BP_BY_ID } from '../../client/src/hyd/patho/biochem';
import { PE_CASES, PE_BY_ID } from '../../client/src/hyd/patho/endo';
import { PR_CASES, PR_BY_ID } from '../../client/src/hyd/patho/repro';
import { PH_CASES, PH_BY_ID } from '../../client/src/hyd/patho/heme';
import { PI_CASES, PI_BY_ID } from '../../client/src/hyd/patho/immuno';
import { PP_CASES, PP_BY_ID } from '../../client/src/hyd/patho/psych';
import { PN_CASES, PN_BY_ID } from '../../client/src/hyd/patho/renal';
import { RP_CASES, RP_BY_ID } from '../../client/src/hyd/pharm/psych';
import { strongLookalikes } from '../../client/src/hyd/strongOptions';

const BY_ID = { ...BIO_BY_ID, ...IMMUNO_BY_ID, ...HEME_BY_ID, ...REPRO_BY_ID, ...MICRO_BY_ID, ...RENAL_BY_ID, ...RESP_BY_ID, ...ENDO_BY_ID, ...GI_BY_ID, ...PATHO_BY_ID, ...BP_BY_ID, ...PE_BY_ID, ...PR_BY_ID, ...PH_BY_ID, ...PI_BY_ID, ...PSYCH_BY_ID, ...PP_BY_ID, ...RP_BY_ID, ...PN_BY_ID };

// subject: the Medathon subject key (server MEDATHON_SYSTEMS aliases).
export const BANKS = [
  { source: 'hy_diseases', ask: 'What is the most likely diagnosis?', parts: [
    ['biochemistry', BIO_CASES], ['immunology', IMMUNO_CASES], ['hematology_oncology', HEME_CASES],
    ['reproductive', REPRO_CASES], ['microbiology', MICRO_CASES], ['renal', RENAL_CASES],
    ['respiratory', RESP_CASES], ['endocrine', ENDO_CASES], ['gastrointestinal', GI_CASES], ['psychiatry', PSYCH_CASES],
  ] },
  { source: 'hy_pathology', ask: 'Which process best explains this?', parts: [
    ['pathology', PATHO_CASES], ['biochemistry', BP_CASES], ['endocrine', PE_CASES], ['reproductive', PR_CASES],
    ['hematology_oncology', PH_CASES], ['immunology', PI_CASES], ['psychiatry', PP_CASES], ['renal', PN_CASES],
  ] },
  { source: 'hy_pharmacology', ask: 'Which drug?', parts: [['psychiatry', RP_CASES]] },
];

export const cardOf = (c) => QB[c.id] || c;

/** { correct, options } exactly as the Qbank offers them (before shuffling). */
export function choicesOf(c) {
  if (c.a) return { correct: c.a, options: [c.a, ...Object.keys(c.wrong || {})] };
  const look = strongLookalikes(c) || {};
  const ids = [c.id, ...Object.keys(look)].filter(id => BY_ID[id]);
  return { correct: BY_ID[c.id]?.name, options: ids.map(id => BY_ID[id].name) };
}
