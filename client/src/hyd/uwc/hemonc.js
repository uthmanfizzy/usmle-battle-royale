/**
 * UW Concise · Hematology & Oncology.
 *
 * A shorter version of each MW Original Hem/Onc question (its HO id is
 * `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, lab values in `labs` (not the stem), a why-not note
 * for every MW Original choice in `ow` (by letter), a plain explanation `x`,
 * four recall-style `hy` points ('Prompt: answer.') and optional deep dives
 * in `more` (condensed from the MW Original explanation).
 * Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import a from './hemoncA.js';
import b from './hemoncB.js';
import c from './hemoncC.js';
import d from './hemoncD.js';
import e from './hemoncE.js';
import f from './hemoncF.js';
import g from './hemoncG.js';

export const UWC_HEMONC_CHAPTERS = [
  { id: 'uwc-ho-micro', name: 'Microcytic anemia & iron', icon: '🧲', blurb: 'Iron, chronic disease, thalassemia, lead', tint: '251, 146, 60' },
  { id: 'uwc-ho-macro', name: 'Macrocytic anemia', icon: '🥬', blurb: 'B12, folate, DNA synthesis', tint: '134, 239, 172' },
  { id: 'uwc-ho-hemol', name: 'Hemolytic anemia', icon: '💥', blurb: 'Spherocytosis, G6PD, PNH, immune, MAHA', tint: '248, 113, 113' },
  { id: 'uwc-ho-hb', name: 'Hemoglobin, sickle & heme', icon: '🩸', blurb: 'Sickle, HbF, O2 curve, CO, porphyria', tint: '244, 63, 94' },
  { id: 'uwc-ho-marrow', name: 'Marrow & blood counts', icon: '🦴', blurb: 'Aplasia, MDS, EPO, reactive counts', tint: '226, 232, 240' },
  { id: 'uwc-ho-bleed', name: 'Bleeding & platelets', icon: '🩹', blurb: 'vWD, hemophilia, ITP, TTP, DIC', tint: '252, 211, 77' },
  { id: 'uwc-ho-clot', name: 'Thrombosis & anticoagulants', icon: '💉', blurb: 'Heparin, HIT, warfarin, DOACs, Leiden', tint: '125, 211, 252' },
  { id: 'uwc-ho-trans', name: 'Transfusion & transplant', icon: '🩺', blurb: 'Reactions, Rh, GVHD, stem cells', tint: '196, 181, 253' },
  { id: 'uwc-ho-leuk', name: 'Leukemia', icon: '🧫', blurb: 'AML, APL, ALL, CML, CLL, hairy cell', tint: '232, 121, 249' },
  { id: 'uwc-ho-lymph', name: 'Lymphoma & myeloma', icon: '🎗️', blurb: 'Hodgkin, follicular, Burkitt, myeloma', tint: '165, 180, 252' },
  { id: 'uwc-ho-mpn', name: 'Myeloproliferative', icon: '📈', blurb: 'PV, myelofibrosis, thrombocytosis', tint: '94, 234, 212' },
  { id: 'uwc-ho-chemo', name: 'Cancer drugs', icon: '💊', blurb: 'Chemo, targeted and supportive drugs', tint: '253, 224, 71' },
  { id: 'uwc-ho-onc', name: 'Oncology principles', icon: '🔬', blurb: 'Tumour biology, spread, epidemiology', tint: '249, 168, 212' },
];

export const UWC_HEMONC_CASES = [...a, ...b, ...c, ...d, ...e, ...f, ...g];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_HEMONC_BY_ID = Object.fromEntries(UWC_HEMONC_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
