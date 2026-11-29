/**
 * HY Pathology · Renal: the mechanism behind each renal presentation (the
 * failed step in development, the Starling force or arteriole, the broken
 * transporter, the acid-base process, the glomerular deposit, the cause of
 * injury, or the gene or secretion behind a cyst or tumour). HY Diseases ·
 * Renal asks for the disease. Ids start pn_; ward ids start pn- so they
 * never clash with other subjects.
 */
import physiology from './pnPhysiology';
import glomerular from './pnGlomerular';
import masses from './pnMasses';

export const PN_CHAPTERS = [
  { id: 'pn-dev', name: 'Development & anatomy', icon: '🌱', blurb: 'Potter, horseshoe, bud defects, valves', tint: '167, 139, 250' },
  { id: 'pn-filtration', name: 'Filtration & blood flow', icon: '💧', blurb: 'GFR, RPF, FF, clearance, autoregulation', tint: '96, 165, 250' },
  { id: 'pn-tubule', name: 'Tubular defects', icon: '🧪', blurb: 'Fanconi, Bartter, Gitelman, Liddle, SAME', tint: '45, 212, 191' },
  { id: 'pn-acidbase', name: 'Acid-base & potassium', icon: '⚖️', blurb: 'RTAs, anion gap, alkalosis, K+ shifts', tint: '251, 191, 36' },
  { id: 'pn-glomerular', name: 'Nephritic & nephrotic', icon: '🔬', blurb: 'Deposits, antibodies and podocytes', tint: '244, 114, 182' },
  { id: 'pn-aki', name: 'Acute kidney injury', icon: '⚡', blurb: 'Prerenal, ATN, AIN, necrosis, obstruction', tint: '248, 113, 113' },
  { id: 'pn-stones', name: 'Stones, infection & bladder', icon: '🪨', blurb: 'Stones, UTI, pyelonephritis, incontinence', tint: '251, 146, 60' },
  { id: 'pn-ckd', name: 'CKD, cysts & tumours', icon: '🎗️', blurb: 'Osteodystrophy, PKD, RAS, RCC, Wilms', tint: '134, 239, 172' },
];

export const PN_CASES = [...physiology, ...glomerular, ...masses];
export const PN_BY_ID = Object.fromEntries(PN_CASES.map(c => [c.id, c]));
