/**
 * UW Concise · Endocrinology.
 *
 * Short, original cases on the concepts the UW Original endocrinology
 * questions test, for a faster revision pass. Nothing is copied from UWorld:
 * each case is written fresh around the concept in our own Buzz Fun
 * endocrinology card (server/buzzfun/uworld/endocrinology.js), whose EN id
 * it keeps as `src`. Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import thyroid from './endoThyroid.js';
import pitAdrenal from './endoPitAdrenal.js';
import diabetes from './endoDiabetes.js';
import boneRepro from './endoBoneRepro.js';

export const UWC_ENDO_CHAPTERS = [
  { id: 'uwc-en-thyfx', name: 'Thyroid tests & hypothyroidism', icon: '🦋', blurb: 'TSH, TBG, Hashimoto, congenital', tint: '196, 167, 255' },
  { id: 'uwc-en-hyper', name: 'Hyperthyroidism & thyroiditis', icon: '🔥', blurb: 'Graves, drugs, thyroiditis', tint: '255, 138, 199' },
  { id: 'uwc-en-thyca', name: 'Thyroid cancer, MEN & pheo', icon: '🎗️', blurb: 'Papillary, medullary, MEN 1/2', tint: '248, 113, 113' },
  { id: 'uwc-en-pit', name: 'Pituitary & hypothalamus', icon: '🧠', blurb: 'Prolactin, GH, Sheehan, ADH', tint: '129, 140, 248' },
  { id: 'uwc-en-adr', name: 'Adrenal & CAH', icon: '⛰️', blurb: 'Addison, Cushing, Conn, CAH', tint: '251, 191, 36' },
  { id: 'uwc-en-dm', name: 'Diabetes & complications', icon: '🩸', blurb: 'Type 1/2, MODY, DKA, neuropathy', tint: '244, 114, 182' },
  { id: 'uwc-en-dmrx', name: 'Insulin & diabetes drugs', icon: '💉', blurb: 'Insulins, metformin, SGLT2, GLP-1', tint: '45, 212, 191' },
  { id: 'uwc-en-gluc', name: 'Glucose & hypoglycaemia', icon: '🍬', blurb: 'C-peptide, glucagon, GLUT4', tint: '253, 186, 116' },
  { id: 'uwc-en-ca', name: 'Calcium & bone', icon: '🦴', blurb: 'PTH, vitamin D, osteoporosis', tint: '226, 232, 240' },
  { id: 'uwc-en-repro', name: 'Sex hormones', icon: '⚧️', blurb: 'GnRH, androgens, SERMs, puberty', tint: '167, 139, 250' },
  { id: 'uwc-en-lip', name: 'Lipids & metabolism', icon: '🧈', blurb: 'Lipid drugs, fasting, storage diseases', tint: '134, 239, 172' },
];

export const UWC_ENDO_CASES = [...thyroid, ...pitAdrenal, ...diabetes, ...boneRepro];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_ENDO_BY_ID = Object.fromEntries(UWC_ENDO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
