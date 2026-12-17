/**
 * MW Concise · Musculoskeletal & Rheumatology.
 *
 * A shorter version of each MW Original musculoskeletal question (its MWRH id
 * is `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, a why-not note for every MW Original choice in `ow`
 * (by letter), a plain explanation `x` and recall-style `hy` points.
 * Case format: see ./nephro.js. Run tools/uwc-check.mjs after editing.
 */
import a from './mskA.js';
import b from './mskB.js';
import c from './mskC.js';
import d from './mskD.js';
import e from './mskE.js';
import f from './mskF.js';

export const UWC_MSK_CHAPTERS = [
  { id: 'uwc-rh-arth', name: 'Arthritis & crystals', icon: '🦴', blurb: 'RA, osteoarthritis, gout, pseudogout', tint: '251, 146, 60' },
  { id: 'uwc-rh-spa', name: 'Spondyloarthritis', icon: '🧍', blurb: 'Ankylosing, reactive, psoriatic arthritis', tint: '253, 224, 71' },
  { id: 'uwc-rh-ctd', name: 'Lupus & connective tissue disease', icon: '🦋', blurb: 'SLE, scleroderma, Sjogren, myositis', tint: '244, 114, 182' },
  { id: 'uwc-rh-vasc', name: 'Vasculitis', icon: '🩸', blurb: 'Giant cell arteritis, ANCA, small vessel', tint: '248, 113, 113' },
  { id: 'uwc-rh-bone', name: 'Metabolic bone disease', icon: '🦷', blurb: 'Osteoporosis, Paget, osteomalacia', tint: '226, 232, 240' },
  { id: 'uwc-rh-gen', name: 'Genetic & developmental', icon: '🧬', blurb: 'Collagen, fibrillin, skeletal dysplasias', tint: '196, 181, 253' },
  { id: 'uwc-rh-inf', name: 'Bone & joint infection', icon: '🦠', blurb: 'Osteomyelitis, septic and Lyme arthritis', tint: '134, 239, 172' },
  { id: 'uwc-rh-tumor', name: 'Bone & soft tissue tumors', icon: '🎯', blurb: 'Benign and malignant bone and soft tissue masses', tint: '217, 119, 6' },
  { id: 'uwc-rh-ul', name: 'Upper limb', icon: '💪', blurb: 'Shoulder, elbow, wrist and hand injuries and nerves', tint: '125, 211, 252' },
  { id: 'uwc-rh-ll', name: 'Lower limb, hip & spine', icon: '🦵', blurb: 'Knee, hip, back and leg injuries and nerves', tint: '94, 234, 212' },
  { id: 'uwc-rh-musc', name: 'Muscle & neuromuscular', icon: '⚡', blurb: 'Contraction, myopathies, dystrophies', tint: '165, 180, 252' },
  { id: 'uwc-rh-rx', name: 'MSK pharmacology', icon: '💊', blurb: 'NSAIDs, DMARDs, gout and bone drugs', tint: '74, 222, 128' },
];

export const UWC_MSK_CASES = [...a, ...b, ...c, ...d, ...e, ...f];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_MSK_BY_ID = Object.fromEntries(UWC_MSK_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
