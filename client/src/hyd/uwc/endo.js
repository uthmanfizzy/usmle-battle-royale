/**
 * UW Concise · Endocrinology.
 *
 * A shorter version of each MW Original endocrinology question (its EN id is
 * `src`), same rules as nephrology, pulmonology and immunology: facts as the
 * original gives them, filler cut, lab values in `labs` (not the stem), a
 * why-not note for every MW Original choice in `ow` (by letter), a plain
 * explanation `x`, and four recall-style `hy` points ('Prompt: answer.').
 * Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import thyroid from './endoThyroid.js';
import pitAdrenal from './endoPitAdrenal.js';
import diabetes from './endoDiabetes.js';
import boneRepro from './endoBoneRepro.js';
// `ok`: per wrong MW Original choice letter, when that choice WOULD be right.
import okThyroid from './endoOkThyroid.js';
import okPitAdrenal from './endoOkPitAdrenal.js';
import okDiabetes from './endoOkDiabetes.js';
import okBoneRepro from './endoOkBoneRepro.js';
const OK = { ...okThyroid, ...okPitAdrenal, ...okDiabetes, ...okBoneRepro };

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

export const UWC_ENDO_CASES = [...thyroid, ...pitAdrenal, ...diabetes, ...boneRepro].map(c => (OK[c.id] ? { ...c, ok: OK[c.id] } : c));
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_ENDO_BY_ID = Object.fromEntries(UWC_ENDO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
