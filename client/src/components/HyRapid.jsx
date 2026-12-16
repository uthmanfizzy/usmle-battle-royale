import RapidGame from './RapidGame';
import { HY_RAPID_BANKS, hyRapidItems } from '../hyd/rapid/hyfun';
import './HyRapid.css';

/**
 * HY Fun Rapid: rapid-fire versions of HY Diseases, HY Pathology and HY
 * Pharmacology (one line, four choices, a takeaway, why-not notes), on the
 * Medworld Rapid engine. Opened from the small ⚡ Rapid button beside each
 * bank's tile on the HY Fun hub. Ratings save under each bank's own mode
 * (needs hy-rapid-ratings-migration.sql). Bank: client/src/hyd/rapid/hyfun.js.
 */
const BANKS = {
  diseases: { mode: 'hy_diseases_rapid', title: 'HY Diseases', badge: '🩺', tagline: 'Name the disease from one line. Fast cases, system by system.' },
  patho: { mode: 'hy_pathology_rapid', title: 'HY Pathology', badge: '🔬', tagline: 'Name the mechanism from one line: the broken gene, enzyme, antibody or cell.' },
  pharm: { mode: 'hy_pharmacology_rapid', title: 'HY Pharmacology', badge: '💊', tagline: 'Name the drug from one line: use, mechanism, side effect or antidote.' },
};

export const HY_RAPID_CONFIGS = Object.fromEntries(Object.entries(BANKS).map(([bank, b]) => [bank, {
  systems: HY_RAPID_BANKS[bank],
  itemsFor: (systemId) => hyRapidItems(bank, systemId),
  defaultSystem: (HY_RAPID_BANKS[bank].find(s => !s.soon) || HY_RAPID_BANKS[bank][0]).id,
  mode: b.mode,
  activityLabel: `${b.title} Rapid`,
  statsKey: `mv_hyr_${bank}_stats_v1`,
  prefsKey: `mv_hyr_${bank}_prefs_v1`,
  backLabel: 'HY Fun',
  eyebrow: `HY Fun · ${b.title} · Rapid fire`,
  title: b.title,
  badge: b.badge,
  tagline: b.tagline,
  migration: 'hy-rapid-ratings-migration.sql',
  rootClass: `hyr hyr--${bank}`,
}]));

export default function HyRapid({ bank, onExit }) {
  return <RapidGame key={bank} onExit={onExit} config={HY_RAPID_CONFIGS[bank]} />;
}
