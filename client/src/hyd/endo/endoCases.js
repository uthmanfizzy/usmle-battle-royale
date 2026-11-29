/**
 * HY Diseases · Endocrine — Qbank-only cases (no animated Clinic), following
 * the First Aid endocrine chapter. Ids start en_. Case format: see
 * hyd/immuno/immunoCases.js. Run tools/hyd-check.mjs after edits.
 */
import pituitaryThyroid from './pituitaryThyroid.js';
import calciumGlucose from './calciumGlucose.js';
import adrenalTumours from './adrenalTumours.js';

export const ENDO_CHAPTERS = [
  { id: 'pit', name: 'Pituitary & water', icon: '💧', blurb: 'DI, Sheehan, prolactinoma, acromegaly', tint: '96, 165, 250' },
  { id: 'thyroid', name: 'Thyroid function', icon: '🦋', blurb: 'Hashimoto, thyroiditis, Graves, storm', tint: '167, 139, 250' },
  { id: 'thyca', name: 'Thyroid nodules & cancer', icon: '🎗️', blurb: 'Adenoma, papillary, follicular, medullary', tint: '244, 114, 182' },
  { id: 'calcium', name: 'Parathyroid & calcium', icon: '🦴', blurb: 'Hyper- and hypoparathyroidism, FHH', tint: '251, 191, 36' },
  { id: 'glucose', name: 'Diabetes & glucose', icon: '🍬', blurb: 'Type 1 & 2, DKA, HHS, hypoglycaemia', tint: '45, 212, 191' },
  { id: 'adrenal', name: 'Adrenal cortex', icon: '⚖️', blurb: 'Cushing, Addison, CAH', tint: '251, 146, 60' },
  { id: 'net', name: 'Neuroendocrine & MEN', icon: '🧬', blurb: 'Pheo, neuroblastoma, MEN, islet tumours', tint: '248, 113, 113' },
];

export const ENDO_CASES = [...pituitaryThyroid, ...calciumGlucose, ...adrenalTumours];
export const ENDO_BY_ID = Object.fromEntries(ENDO_CASES.map(c => [c.id, c]));
