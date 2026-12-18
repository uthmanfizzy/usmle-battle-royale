import RapidGame from './RapidGame';
import { HY_WORDS_SYSTEMS, hyWordsItems, HY_WORDS_STEP2_SYSTEMS, hyWordsStep2Items } from '../hyd/words';
import './HyWords.css';

/**
 * HY Words (/hy-words, a tile on the HY Fun hub): see the word, think the
 * disease. Each card is one buzzword or phrase as it would appear in a stem;
 * pick the disease it should make you think of. Wrong options show THAT
 * disease's own buzzword, so a miss teaches a second word. Runs on the
 * Medworld Rapid engine; ratings save under mode 'hy_words'
 * (needs hy-words-ratings-migration.sql). Bank: client/src/hyd/words.
 */
export const HY_WORDS_CONFIG = {
  step: 1,
  systems: HY_WORDS_SYSTEMS,
  itemsFor: hyWordsItems,
  defaultSystem: 'heme',
  mode: 'hy_words',
  studyCards: true,
  activityLabel: 'HY Words',
  statsKey: 'mv_hyw_stats_v1',
  prefsKey: 'mv_hyw_prefs_v1',
  backLabel: 'HY Fun',
  eyebrow: 'HY Fun · HY Words · See it, think it',
  title: 'HY',
  titleAccent: 'Words',  // the heading reads "HY Words", not "HY Words Rapid"
  badge: '💬',
  tagline: 'See the word, think the disease. Build the reflex so a buzzword in any stem points you straight to the answer.',
  migration: 'hy-words-ratings-migration.sql',
  rootClass: 'hyw',
};

/**
 * Step 2 CK (/hy-words-step2, a tile on HY Fun · Step 2 CK): the card is a
 * clue from a stem, the answer is the NEXT STEP (test or treatment), and
 * the takeaway names the disease. Same rating mode, ids 'hyw2_'.
 */
export const HY_WORDS_STEP2_CONFIG = {
  ...HY_WORDS_CONFIG,
  step: 2,
  systems: HY_WORDS_STEP2_SYSTEMS,
  itemsFor: hyWordsStep2Items,
  defaultSystem: 'neuro',
  statsKey: 'mv_hyw2_stats_v1',
  prefsKey: 'mv_hyw2_prefs_v1',
  backLabel: 'HY Fun · Step 2 CK',
  eyebrow: 'HY Fun · Step 2 CK · HY Words · See it, act on it',
  tagline: 'See the clue, know the next step. Each card is a phrase from a Step 2 CK stem; pick the test or treatment, and the explanation names the disease.',
  rootClass: 'hyw hyw--s2',
};

export default function HyWords({ onExit, step = 1 }) {
  return <RapidGame onExit={onExit} config={step === 2 ? HY_WORDS_STEP2_CONFIG : HY_WORDS_CONFIG} />;
}
