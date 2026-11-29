/**
 * HY Diseases · Renal — Qbank-only cases (no animated Clinic), following the
 * First Aid renal chapter. Ids start rn_. Case format: see
 * hyd/immuno/immunoCases.js. Run tools/hyd-check.mjs after edits.
 */
import development from './development.js';
import tubular from './tubular.js';
import glomerular from './glomerular.js';
import injury from './injury.js';
import urinaryTumours from './urinaryTumours.js';

export const RENAL_CHAPTERS = [
  { id: 'cong', name: 'Congenital & cystic', icon: '🧬', blurb: 'Potter, horseshoe, PUV, polycystic', tint: '167, 139, 250' },
  { id: 'tubule', name: 'Tubules & acid-base', icon: '⚖️', blurb: 'Fanconi, Bartter, Liddle, RTAs', tint: '45, 212, 191' },
  { id: 'nephritic', name: 'Nephritic', icon: '🩸', blurb: 'PSGN, IgA, Goodpasture, Alport', tint: '248, 113, 113' },
  { id: 'nephrotic', name: 'Nephrotic', icon: '🫧', blurb: 'Minimal change, FSGS, membranous', tint: '96, 165, 250' },
  { id: 'aki', name: 'Kidney injury & CKD', icon: '⚠️', blurb: 'Prerenal, ATN, AIN, uraemia, RAS', tint: '251, 191, 36' },
  { id: 'uro', name: 'Stones, infection & bladder', icon: '💎', blurb: 'Stones, UTI, incontinence', tint: '251, 146, 60' },
  { id: 'tumour', name: 'Tumours', icon: '🎗️', blurb: 'RCC, Wilms, bladder cancers', tint: '244, 114, 182' },
];

export const RENAL_CASES = [...development, ...tubular, ...glomerular, ...injury, ...urinaryTumours];
export const RENAL_BY_ID = Object.fromEntries(RENAL_CASES.map(c => [c.id, c]));
