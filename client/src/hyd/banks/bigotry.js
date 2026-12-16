import { BIGOTRY_SUBJECTS, BIGOTRY_DATA, BIGOTRY_BY_ID, BIGOTRY_CHAPTERS } from '../bigotry/bigotryCases';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_bigotry', label: 'HY Bigotry', theme: 'hq-screen--bigotry hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hyb_qb_seen', setupKey: 'mv_hyb_qb_setup',
  sqlFile: 'hy-bigotry-ratings-migration.sql',
  // Its own opener (BigotrySetup), no wards and no Settings sheet: fixed
  // display prefs under their own key so HY Fun's settings never reach it.
  caseFiles: true, noSettings: true, prefsKey: 'mv_hyb_prefs_v1', prefDefaults: { ...HYF.prefDefaults, look: 'arcade', split: 'stacked' },
  subjects: BIGOTRY_SUBJECTS, data: BIGOTRY_DATA,
  byId: BIGOTRY_BY_ID,
  chapters: BIGOTRY_CHAPTERS,
  kicker: 'HY Bigotry · Qbank', h1: ['Who walks ', 'in', '?'],
  blurb: 'Every vignette tells you who the patient is before what is wrong: ancestry, where they live or travelled, what they do. Name the classic diagnosis, then tap the bold clue to see why it matters. These raise the odds; they never settle the diagnosis.',
  ask: 'Most likely diagnosis?',
};
