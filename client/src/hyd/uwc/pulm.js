/**
 * UW Concise · Pulmonology.
 *
 * A shorter version of each MW Original pulmonology question (its PL id is
 * `src`), same rules as nephrology: facts as the original gives them, filler
 * cut, lab values in `labs` (not the stem), a why-not note for every MW
 * Original choice in `ow` (by letter), a plain explanation `x`, and four
 * recall-style `hy` points ('Prompt: answer.'). Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import gasMech from './pulmGasMech.js';
import obsRx from './pulmObsRx.js';
import ildVascCa from './pulmIldVascCa.js';
import infect from './pulmInfect.js';

export const UWC_PULM_CHAPTERS = [
  { id: 'uwc-pl-gas', name: 'Gas exchange & acid-base', icon: '🫧', blurb: 'A-a gradient, V/Q, ABGs, altitude', tint: '125, 211, 252' },
  { id: 'uwc-pl-mech', name: 'Mechanics & structure', icon: '📐', blurb: 'Pressures, volumes, anatomy, cells', tint: '165, 180, 252' },
  { id: 'uwc-pl-obs', name: 'Asthma & COPD', icon: '🌬️', blurb: 'PFTs, emphysema, bronchitis, ABPA', tint: '94, 234, 212' },
  { id: 'uwc-pl-rx', name: 'Pharmacology & allergy', icon: '💊', blurb: 'Inhalers, biologics, anaphylaxis', tint: '134, 239, 172' },
  { id: 'uwc-pl-cf', name: 'Cystic fibrosis & newborn lung', icon: '🧬', blurb: 'CFTR, RDS, CDH, BPD', tint: '253, 224, 71' },
  { id: 'uwc-pl-ild', name: 'Interstitial lung disease', icon: '🕸️', blurb: 'IPF, sarcoid, HP, transplant', tint: '251, 191, 36' },
  { id: 'uwc-pl-vasc', name: 'Pulmonary vascular', icon: '🩸', blurb: 'PE, PAH, oedema, HHT', tint: '248, 113, 113' },
  { id: 'uwc-pl-pna', name: 'Pneumonia', icon: '🦠', blurb: 'Bugs, signs, aspiration, croup', tint: '244, 114, 182' },
  { id: 'uwc-pl-tb', name: 'TB & fungi', icon: '🍄', blurb: 'Granulomas, dimorphic fungi', tint: '196, 181, 253' },
  { id: 'uwc-pl-ca', name: 'Lung cancer & pleura', icon: '🎗️', blurb: 'Tumours, asbestos, effusions', tint: '251, 146, 60' },
  { id: 'uwc-pl-crit', name: 'ARDS, sleep & shock', icon: '🛏️', blurb: 'ARDS, PEEP, OSA, sepsis', tint: '148, 163, 184' },
];

export const UWC_PULM_CASES = [...gasMech, ...obsRx, ...ildVascCa, ...infect];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_PULM_BY_ID = Object.fromEntries(UWC_PULM_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
