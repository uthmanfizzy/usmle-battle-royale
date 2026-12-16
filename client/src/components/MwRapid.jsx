import { RAPID_SYSTEMS, rapidItems } from '../hyd/rapid';
import RapidGame from './RapidGame';

/**
 * Medworld Rapid: the MW Concise cases cut to one concept each — a one-line
 * stem, four short choices, then the takeaway. Built for volume: a run of 20
 * takes a few minutes. Per-item stats stay in this browser; each run reports
 * its questions and active time to Daily Activity (mode "mw_rapid").
 *
 * After each answer the explanation shows for READ_S seconds, then hides and
 * only the six MW Concise ratings (Knowledge Gap … Long-term Memory) remain.
 * A rating can be picked at any time; it saves (mode "mw_rapid",
 * fa_question_ratings) and moves on. A "Didn't have it" rating counts as weak for "Weakest first".
 *
 * The look is the NBME game mode's (nbmeShell.jsx + Nbme.css): the same
 * colour themes, text size, sound and music, picked in either mode.
 */
/**
 * What makes this Medworld Rapid. MedRx Rapid (MedRxRapid.jsx) passes its
 * own config with the same keys: its systems, ratings mode, storage keys
 * and wording.
 */
export const MW_RAPID_CONFIG = {
  systems: RAPID_SYSTEMS,
  itemsFor: rapidItems,
  defaultSystem: 'immuno',
  mode: 'mw_rapid',
  studyCards: true,
  activityLabel: 'Medworld Rapid',
  statsKey: 'mv_mwr_stats_v1',
  prefsKey: 'mv_mwr_prefs_v1',
  backLabel: 'Medworld',
  eyebrow: 'Medworld · Rapid fire',
  title: 'Medworld',
  badge: '⚡',
  tagline: 'One concept per question. See why the answer fits and what to remember.',
  migration: 'mw-rapid-ratings-migration.sql',
  rootClass: '',
};

export default function MwRapid({ onExit }) {
  return <RapidGame onExit={onExit} config={MW_RAPID_CONFIG} />;
}
