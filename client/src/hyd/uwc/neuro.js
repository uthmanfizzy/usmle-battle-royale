/**
 * MW Concise · Neurology.
 *
 * A shorter version of each MW Original neurology question (its MWNE id is
 * `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, a why-not note for every MW Original choice in `ow`
 * (by letter), a plain explanation `x` and recall-style `hy` points.
 * Case format: see ./nephro.js. Run tools/uwc-check.mjs after editing.
 */
import a from './neuroA.js';
import b from './neuroB.js';
import c from './neuroC.js';
import d from './neuroD.js';
import e from './neuroE.js';
import f from './neuroF.js';
import g from './neuroG.js';
import h from './neuroH.js';
import i from './neuroI.js';
import j from './neuroJ.js';
import k from './neuroK.js';
import l from './neuroL.js';
import m from './neuroM.js';
import { neuroTested } from './neuroTested.js';

export const UWC_NEURO_CHAPTERS = [
  { id: 'uwc-ne-cell', name: 'Neurons, glia & neurophysiology', icon: '🔬', blurb: 'Channels, transport, myelin, transmitters', tint: '125, 211, 252' },
  { id: 'uwc-ne-anat', name: 'Neuroanatomy & brainstem', icon: '🧭', blurb: 'Tracts, nuclei, cranial nerves, lesions', tint: '196, 181, 253' },
  { id: 'uwc-ne-vasc', name: 'Stroke & hemorrhage', icon: '🩸', blurb: 'Infarcts, SAH, ICH, vascular territories', tint: '248, 113, 113' },
  { id: 'uwc-ne-trauma', name: 'Trauma, ICP & spinal cord', icon: '🚑', blurb: 'Head injury, herniation, cord lesions, roots', tint: '253, 186, 116' },
  { id: 'uwc-ne-seiz', name: 'Seizures, headache & sleep', icon: '⚡', blurb: 'Epilepsy, migraine, consciousness', tint: '252, 211, 77' },
  { id: 'uwc-ne-degen', name: 'Movement disorders & dementia', icon: '🧠', blurb: 'Parkinson, Huntington, Alzheimer, ataxia', tint: '165, 180, 252' },
  { id: 'uwc-ne-nm', name: 'Neuromuscular & peripheral nerve', icon: '🦵', blurb: 'Neuropathy, NMJ, myopathy, motor neuron', tint: '134, 239, 172' },
  { id: 'uwc-ne-demy', name: 'Demyelination & neuroimmunology', icon: '🧵', blurb: 'MS, GBS, ADEM, autoimmune', tint: '94, 234, 212' },
  { id: 'uwc-ne-inf', name: 'CNS infection', icon: '🦠', blurb: 'Meningitis, encephalitis, abscess, prion', tint: '163, 230, 53' },
  { id: 'uwc-ne-onc', name: 'Tumors & neurocutaneous', icon: '🎗️', blurb: 'Gliomas, meningioma, phakomatoses', tint: '244, 114, 182' },
  { id: 'uwc-ne-dev', name: 'Development & genetics', icon: '🧬', blurb: 'Neural tube, congenital, inherited disease', tint: '251, 191, 36' },
  { id: 'uwc-ne-rx', name: 'Neuropharmacology & anesthesia', icon: '💊', blurb: 'Antiseizure, anesthetics, analgesics', tint: '216, 180, 254' },
  { id: 'uwc-ne-eye', name: 'Eye, ear & special senses', icon: '👁️', blurb: 'Visual pathway, pupils, hearing, vertigo', tint: '226, 232, 240' },
];

export const UWC_NEURO_CASES = [...a, ...b, ...c, ...d, ...e, ...f, ...g, ...h, ...i, ...j, ...k, ...l, ...m]
  .map(c => ({ ...c, tested: neuroTested(c.src) }));
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_NEURO_BY_ID = Object.fromEntries(UWC_NEURO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
