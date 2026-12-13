import RapidGame from './RapidGame';
import { MEDRX_RAPID_SYSTEMS, medrxRapidItems } from '../medrx/rapid';
import './MedRxRapid.css';

/**
 * MedRx Rapid: the MedRx (Step 1) vignettes cut to one concept each, on the
 * Medworld Rapid engine. Ratings save under mode 'medrx_rapid'
 * (medrx-rapid-ratings-migration.sql); Daily Activity under the same mode.
 * Bank: client/src/medrx/rapid (run tools/medrx-rapid-check.mjs).
 */
const MEDRX_RAPID_CONFIG = {
  systems: MEDRX_RAPID_SYSTEMS,
  itemsFor: medrxRapidItems,
  defaultSystem: 'hemonc',
  mode: 'medrx_rapid',
  activityLabel: 'MedRx Rapid',
  statsKey: 'mv_mrr_stats_v1',
  prefsKey: 'mv_mrr_prefs_v1',
  backLabel: 'MedRx',
  eyebrow: 'MedRx · Rapid fire',
  title: 'MedRx',
  badge: '℞',
  tagline: 'Every MedRx vignette cut to one line. Answer, see why the others are wrong, move on.',
  migration: 'medrx-rapid-ratings-migration.sql',
  rootClass: 'mrr',
};

export default function MedRxRapid({ onExit }) {
  return <RapidGame onExit={onExit} config={MEDRX_RAPID_CONFIG} />;
}
