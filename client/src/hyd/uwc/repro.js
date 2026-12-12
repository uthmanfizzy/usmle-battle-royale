/**
 * MW Concise · Reproductive.
 *
 * A shorter version of each MW Original reproductive question (its OB id is
 * `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, lab values in `labs` (not the stem), a why-not note
 * for every MW Original choice in `ow` (by letter), a plain explanation `x`,
 * and four recall-style `hy` points ('Prompt: answer.').
 * Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import gyn from './reproGyn.js';
import breastUterus from './reproBreastUterus.js';
import preg from './reproPreg.js';
import male from './reproMale.js';

export const UWC_REPRO_CHAPTERS = [
  { id: 'uwc-rp-cx', name: 'Cervix & genital infections', icon: '🦠', blurb: 'HPV, CIN, vaginitis, STIs, UTI', tint: '244, 114, 182' },
  { id: 'uwc-rp-sex', name: 'Sexual health', icon: '💬', blurb: 'ED, priapism, dysfunction, vasectomy', tint: '251, 146, 60' },
  { id: 'uwc-rp-cyc', name: 'Cycle, fertility & contraception', icon: '🌙', blurb: 'Cycle, PCOS, ovulation, drugs', tint: '196, 181, 253' },
  { id: 'uwc-rp-anat', name: 'Pelvic anatomy', icon: '🦴', blurb: 'Vessels, nerves, floor, nodes', tint: '226, 232, 240' },
  { id: 'uwc-rp-breast', name: 'Breast & ovary', icon: '🎀', blurb: 'Breast lesions, ovarian tumours', tint: '251, 113, 133' },
  { id: 'uwc-rp-uterus', name: 'Uterus', icon: '🌸', blurb: 'Fibroids, endometriosis, cancer', tint: '249, 168, 212' },
  { id: 'uwc-rp-dsd', name: 'Sex development & embryology', icon: '🧬', blurb: 'Turner, Mullerian, fertilisation', tint: '134, 239, 172' },
  { id: 'uwc-rp-preg', name: 'Pregnancy complications', icon: '⚠️', blurb: 'Ectopic, moles, preeclampsia, placenta', tint: '248, 113, 113' },
  { id: 'uwc-rp-phys', name: 'Pregnancy physiology', icon: '🤰', blurb: 'Changes in blood, heart, lungs, kidney', tint: '253, 224, 71' },
  { id: 'uwc-rp-terat', name: 'Teratogens & newborn', icon: '👶', blurb: 'TORCH, drugs, screening', tint: '125, 211, 252' },
  { id: 'uwc-rp-male', name: 'Male hormones & development', icon: '♂️', blurb: 'Klinefelter, AIS, AMH, inhibin', tint: '94, 234, 212' },
  { id: 'uwc-rp-pros', name: 'Prostate', icon: '🌰', blurb: 'BPH, cancer, prostatitis, drugs', tint: '165, 180, 252' },
  { id: 'uwc-rp-testis', name: 'Testis & scrotum', icon: '🥚', blurb: 'Torsion, tumours, hydrocele', tint: '252, 211, 77' },
];

export const UWC_REPRO_CASES = [...gyn, ...breastUterus, ...preg, ...male];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_REPRO_BY_ID = Object.fromEntries(UWC_REPRO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
