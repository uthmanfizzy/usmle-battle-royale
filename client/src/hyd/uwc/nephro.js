/**
 * MW Concise · Nephrology.
 *
 * Short, original cases on the concepts the MW Original nephrology questions
 * test, for a faster revision pass. Nothing is copied from Medworld: each case
 * is written fresh around the concept in our own Buzz Fun nephrology card
 * (server/buzzfun/medworld/nephrology.js), whose NP id it keeps as `src`.
 *
 * A case:
 *   id      uwc_np<nnn>          src   the NP id it covers
 *   chapter ward id (uwc-np-*)   tag   chip on the verdict
 *   ask     the question line under the stem
 *   s       stem with **highlighted clues**    w  { clue: why it happens }
 *   a       the correct choice                 wrong { choice: why it is ruled out } (4)
 *   x       one or two plain sentences         hy 1-5 Step 1 points
 *   cols    optional: column headers for an up/down table; then every
 *           choice is its cells joined with ' | ' (eg '↓ | ↑ | ↑')
 *
 * Run tools/uwc-check.mjs after editing.
 */
import glomerular from './nephroGlomerular.js';
import injury from './nephroInjury.js';
import acidWater from './nephroAcidWater.js';
import systems from './nephroSystems.js';
import more1 from './nephroMore1.js';
import more2 from './nephroMore2.js';
import more3 from './nephroMore3.js';

export const UWC_NEPHRO_CHAPTERS = [
  { id: 'uwc-np-glom', name: 'Glomerular disease', icon: '🔬', blurb: 'Nephritic, nephrotic, crescents', tint: '255, 181, 71' },
  { id: 'uwc-np-vasc', name: 'Diabetic, hypertensive & renovascular', icon: '🩸', blurb: 'Diabetes, RAS, TTP/HUS, emboli', tint: '255, 122, 89' },
  { id: 'uwc-np-aki', name: 'AKI & interstitial', icon: '⚡', blurb: 'Prerenal, ATN, AIN, toxins', tint: '255, 209, 102' },
  { id: 'uwc-np-stones', name: 'Stones & urinary tract', icon: '🪨', blurb: 'Stones, obstruction, incontinence', tint: '255, 159, 67' },
  { id: 'uwc-np-ab', name: 'Acid-base & electrolytes', icon: '⚖️', blurb: 'RTAs, gaps, alkalosis, K+', tint: '252, 211, 77' },
  { id: 'uwc-np-water', name: 'Water & sodium', icon: '💧', blurb: 'SIADH, DI, concentrating', tint: '125, 211, 252' },
  { id: 'uwc-np-phys', name: 'Physiology & drugs', icon: '🧪', blurb: 'GFR, clearance, diuretics, RAAS', tint: '134, 239, 172' },
  { id: 'uwc-np-ckd', name: 'CKD, calcium & phosphate', icon: '🦴', blurb: 'Mineral disorder, dialysis, EPO', tint: '244, 114, 182' },
  { id: 'uwc-np-dev', name: 'Congenital & cystic', icon: '🌱', blurb: 'Potter, horseshoe, urachus, PKD', tint: '167, 139, 250' },
  { id: 'uwc-np-tumour', name: 'Tumours', icon: '🎗️', blurb: 'RCC, bladder, myeloma', tint: '248, 113, 113' },
];

export const UWC_NEPHRO_CASES = [...glomerular, ...injury, ...acidWater, ...systems, ...more1, ...more2, ...more3];
// `name` is what the results list shows; the answer is the most useful label.
// Table questions read as 'Serum osm ↓ · Urine osm ↑ · Urine Na ↑'.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_NEPHRO_BY_ID = Object.fromEntries(UWC_NEPHRO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
