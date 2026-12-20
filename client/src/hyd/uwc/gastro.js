/**
 * MW Concise · Gastroenterology.
 *
 * A shorter version of each MW Original gastro question (its MWGI id is
 * `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, a why-not note for every MW Original choice in `ow`
 * (by letter), a plain explanation `x` and recall-style `hy` points.
 * Case format: see ./nephro.js. Run tools/uwc-check.mjs after editing.
 */
import { gastroFacts } from './gastroFacts.js';
import a from './gastroA.js';
import b from './gastroB.js';
import c from './gastroC.js';
import d from './gastroD.js';
import e from './gastroE.js';
import f from './gastroF.js';
import g from './gastroG.js';
import h from './gastroH.js';
import i from './gastroI.js';
import j from './gastroJ.js';
import TESTED from './gastroTested.js';

export const UWC_GASTRO_CHAPTERS = [
  { id: 'uwc-gi-eso', name: 'Esophagus', icon: '🥢', blurb: 'Motility, reflux, varices, cancer', tint: '125, 211, 252' },
  { id: 'uwc-gi-stom', name: 'Stomach & duodenum', icon: '🫙', blurb: 'Ulcers, gastritis, H pylori, tumors', tint: '251, 146, 60' },
  { id: 'uwc-gi-bowel', name: 'Small bowel & malabsorption', icon: '🌾', blurb: 'Celiac, absorption, ischemia, obstruction', tint: '253, 224, 71' },
  { id: 'uwc-gi-colon', name: 'Colon, IBD & polyps', icon: '🩸', blurb: 'Crohn, UC, polyps, colorectal cancer', tint: '248, 113, 113' },
  { id: 'uwc-gi-inf', name: 'GI infections', icon: '🦠', blurb: 'Diarrhea, parasites, viral hepatitis serology', tint: '134, 239, 172' },
  { id: 'uwc-gi-liver', name: 'Liver & hepatitis', icon: '🟤', blurb: 'Cirrhosis, hepatitis, storage, tumors', tint: '217, 119, 6' },
  { id: 'uwc-gi-bili', name: 'Gallbladder & bile', icon: '🟢', blurb: 'Stones, bilirubin, cholangitis', tint: '74, 222, 128' },
  { id: 'uwc-gi-panc', name: 'Pancreas', icon: '🍃', blurb: 'Pancreatitis, cancer, exocrine function', tint: '196, 181, 253' },
  { id: 'uwc-gi-anat', name: 'Anatomy, vessels & hernias', icon: '🦴', blurb: 'Arteries, portal system, hernias', tint: '226, 232, 240' },
  { id: 'uwc-gi-dev', name: 'Development & pediatrics', icon: '👶', blurb: 'Embryology, congenital and childhood GI', tint: '249, 168, 212' },
  { id: 'uwc-gi-phys', name: 'Physiology & hormones', icon: '⚙️', blurb: 'Secretion, motility, GI hormones', tint: '94, 234, 212' },
  { id: 'uwc-gi-rx', name: 'GI pharmacology', icon: '💊', blurb: 'Acid, motility, IBD and liver drugs', tint: '165, 180, 252' },
  { id: 'uwc-gi-nutr', name: 'Nutrition & vitamins', icon: '🥗', blurb: 'Vitamins, minerals, deficiency states', tint: '163, 230, 53' },
];

// extraFact (./gastroFacts.js) and tested (./gastroTested.js) feed the
// "What other things the USMLE can test by this topic?" section.
export const UWC_GASTRO_CASES = [...a, ...b, ...c, ...d, ...e, ...f, ...g, ...h, ...i, ...j]
  .map(c => ({ ...c, extraFact: gastroFacts[c.src], ...(TESTED[c.id] ? { tested: TESTED[c.id] } : {}) }));
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_GASTRO_BY_ID = Object.fromEntries(UWC_GASTRO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
