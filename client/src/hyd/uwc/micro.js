/**
 * UW Concise · Microbiology.
 *
 * A shorter version of each MW Original microbiology question (its MWMI id is
 * `src`, the question_id of tools/medworld's Microbiology pack), same rules as
 * the other converted systems: facts as the original gives them, filler cut,
 * a why-not note for every MW Original choice in `ow` (by letter), a plain
 * explanation `x` and four recall-style `hy` points ('Prompt: answer.').
 * Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import a from './microA.js';
import b from './microB.js';
import c from './microC.js';
import d from './microD.js';
import e from './microE.js';
import f from './microF.js';
import g from './microG.js';
import h from './microH.js';

export const UWC_MICRO_CHAPTERS = [
  { id: 'uwc-mi-basic', name: 'Bacterial basics & toxins', icon: '🧬', blurb: 'Structure, genetics, culture, toxins', tint: '94, 234, 212' },
  { id: 'uwc-mi-gpos', name: 'Gram-positive bacteria', icon: '🟣', blurb: 'Staph, strep, clostridia, Listeria', tint: '196, 181, 253' },
  { id: 'uwc-mi-gneg', name: 'Gram-negative bacteria', icon: '🔴', blurb: 'Enterics, Neisseria, Pseudomonas', tint: '248, 113, 113' },
  { id: 'uwc-mi-atyp', name: 'Mycobacteria, spirochetes & atypicals', icon: '🌀', blurb: 'TB, syphilis, Lyme, rickettsiae', tint: '253, 186, 116' },
  { id: 'uwc-mi-virus', name: 'Viruses', icon: '🦠', blurb: 'Herpes, flu, measles, polio, rabies', tint: '125, 211, 252' },
  { id: 'uwc-mi-hep', name: 'Hepatitis & HIV', icon: '🧪', blurb: 'Serology, replication, ART', tint: '252, 211, 77' },
  { id: 'uwc-mi-fungi', name: 'Fungi', icon: '🍄', blurb: 'Candida, molds, dimorphics, PCP', tint: '190, 242, 100' },
  { id: 'uwc-mi-para', name: 'Parasites', icon: '🪱', blurb: 'Malaria, protozoa, helminths', tint: '244, 114, 182' },
  { id: 'uwc-mi-abx', name: 'Antimicrobials', icon: '💊', blurb: 'Mechanisms, resistance, toxicity', tint: '165, 180, 252' },
  { id: 'uwc-mi-clin', name: 'Infections, immunity & vaccines', icon: '🩺', blurb: 'Syndromes, host defence, vaccines', tint: '226, 232, 240' },
];

export const UWC_MICRO_CASES = [...a, ...b, ...c, ...d, ...e, ...f, ...g, ...h];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_MICRO_BY_ID = Object.fromEntries(UWC_MICRO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
