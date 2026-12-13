import { ANAT_SUBJECTS, ANAT_DATA, ANAT_BY_ID, ANAT_CHAPTERS } from '../anatomy/anatomyCases';
import { HYF } from './hyDefaults';

export default {
  ...HYF,
  mode: 'hy_anatomy', label: 'HY Anatomy', theme: 'hq-screen--anat hq-screen--uwc hq-screen--hyf',
  seenKey: 'mv_hya_qb_seen', setupKey: 'mv_hya_qb_setup',
  sqlFile: 'hy-anatomy-ratings-migration.sql',
  labs: null, allLabs: null, plainRecall: true,
  subjects: ANAT_SUBJECTS, data: ANAT_DATA,
  byId: ANAT_BY_ID,
  chapters: ANAT_CHAPTERS,
  kicker: 'HY Anatomy · Qbank', h1: ['Know your ', 'anatomy', '.'],
  blurb: 'The 100 anatomy and embryology concepts the boards keep testing: nerve injuries, landmarks, vessels, hernias, clefts and cysts, region by region. Tap an answer, then tap the bold clue to see why.',
  ask: 'Best answer?',
};
