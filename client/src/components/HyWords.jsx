import MwRapid from './MwRapid';
import { HY_WORDS_SYSTEMS, hyWordsItems } from '../hyd/words';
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
  systems: HY_WORDS_SYSTEMS,
  itemsFor: hyWordsItems,
  defaultSystem: 'heme',
  mode: 'hy_words',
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

export default function HyWords({ onExit }) {
  return <MwRapid onExit={onExit} config={HY_WORDS_CONFIG} />;
}
