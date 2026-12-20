/**
 * HY Words: see the word, think the disease. One buzzword or phrase per item
 * (as it would appear in a question stem); the answer is the disease it
 * should make you think of. Played on the Medworld Rapid engine
 * (components/HyWords.jsx). Systems with `soon: true` show as locked tiles.
 *
 * Item: { id, ch, q (the word), a (disease), n[3] (look-alikes), k (why the
 * word points there), w { distractor: that disease's own buzzword } }.
 * Run `node tools/hy-words-check.mjs` after edits.
 */
import heme from './hemeLessons.js';
import micro from './microLessons.js';
import gastro from './gastroLessons.js';
import neuro from './neuroLessons.js';
import msk from './mskLessons.js';
import neuroStep2 from './neuroStep2Lessons.js';
import { CARDIO_LESSONS as cardio } from './cardioBuzz.js';
import CARDIO_1 from './cardio1.js';
import CARDIO_2 from './cardio2.js';
import { BIOCHEM_LESSONS as biochem } from './biochemBuzz.js';
import BIOCHEM_1 from './biochem1.js';
import BIOCHEM_2 from './biochem2.js';
import HEME_1 from './heme1.js';
import HEME_2 from './heme2.js';
import MICRO_1 from './micro1.js';
import MICRO_2 from './micro2.js';
import GASTRO_1 from './gastro1.js';
import GASTRO_2 from './gastro2.js';
import NEURO_1 from './neuro1.js';
import NEURO_2 from './neuro2.js';
import MSK_1 from './msk1.js';
import MSK_2 from './msk2.js';
import NEURO_S2_A from './neuroS2a.js';
import NEURO_S2_B from './neuroS2b.js';
import NEURO_S2_C from './neuroS2c.js';
import NEURO_S2_D from './neuroS2d.js';

const HEME_CHAPTERS = [
  { id: 'hw-smear', name: 'Smear findings', icon: '🔍', tint: '125, 211, 252' },
  { id: 'hw-anaemia', name: 'Anaemias', icon: '🔻', tint: '248, 113, 113' },
  { id: 'hw-hemolysis', name: 'Haemolysis', icon: '🔴', tint: '244, 114, 182' },
  { id: 'hw-bleed', name: 'Bleeding & clotting', icon: '🩹', tint: '251, 146, 60' },
  { id: 'hw-leuk', name: 'Leukaemias', icon: '🧫', tint: '253, 224, 71' },
  { id: 'hw-lymph', name: 'Lymphomas', icon: '🫘', tint: '74, 222, 128' },
  { id: 'hw-plasma', name: 'Plasma cells & histiocytes', icon: '🧪', tint: '45, 212, 191' },
  { id: 'hw-mpn', name: 'Myeloproliferative', icon: '📈', tint: '253, 164, 175' },
  { id: 'hw-tx', name: 'Transfusion & emergencies', icon: '🚨', tint: '220, 38, 38' },
  { id: 'hw-onc', name: 'Tumour markers & paraneoplastic', icon: '🎗️', tint: '167, 139, 250' },
];

const MICRO_CHAPTERS = [
  { id: 'hm-lab', name: 'Lab, stains & culture', icon: '🧫', tint: '125, 211, 252' },
  { id: 'hm-gpc', name: 'Gram-positive cocci', icon: '🟣', tint: '167, 139, 250' },
  { id: 'hm-gpr', name: 'Gram-positive rods & mycobacteria', icon: '🦯', tint: '96, 165, 250' },
  { id: 'hm-gn', name: 'Gram-negatives', icon: '🔴', tint: '248, 113, 113' },
  { id: 'hm-zoo', name: 'Spirochetes, zoonoses & atypicals', icon: '🐾', tint: '251, 146, 60' },
  { id: 'hm-fungi', name: 'Fungi', icon: '🍄', tint: '253, 224, 71' },
  { id: 'hm-para', name: 'Parasites', icon: '🪱', tint: '74, 222, 128' },
  { id: 'hm-dna', name: 'DNA viruses', icon: '🧬', tint: '45, 212, 191' },
  { id: 'hm-rna', name: 'RNA viruses', icon: '🦠', tint: '244, 114, 182' },
  { id: 'hm-hiv', name: 'HIV & opportunists', icon: '🎗️', tint: '220, 38, 38' },
  { id: 'hm-drug', name: 'Antimicrobial words', icon: '💊', tint: '253, 186, 116' },
];

const GASTRO_CHAPTERS = [
  { id: 'hg-eso', name: 'Mouth & esophagus', icon: '👄', tint: '251, 146, 60' },
  { id: 'hg-stom', name: 'Stomach', icon: '🫃', tint: '248, 113, 113' },
  { id: 'hg-malab', name: 'Malabsorption', icon: '🌾', tint: '253, 224, 71' },
  { id: 'hg-bowel', name: 'Bowel & IBD', icon: '🌀', tint: '167, 139, 250' },
  { id: 'hg-polyp', name: 'Polyps & colorectal cancer', icon: '🎗️', tint: '244, 114, 182' },
  { id: 'hg-liver', name: 'Liver', icon: '🟤', tint: '180, 83, 9' },
  { id: 'hg-bili', name: 'Bilirubin & biliary tree', icon: '🟡', tint: '74, 222, 128' },
  { id: 'hg-panc', name: 'Pancreas', icon: '🧪', tint: '96, 165, 250' },
];

const NEURO_CHAPTERS = [
  { id: 'hn-dev', name: 'Development & malformations', icon: '🧬', tint: '125, 211, 252' },
  { id: 'hn-brain', name: 'Brain lesions & strokes', icon: '🧠', tint: '248, 113, 113' },
  { id: 'hn-bleed', name: 'Bleeds, herniation & newborn', icon: '🩸', tint: '220, 38, 38' },
  { id: 'hn-move', name: 'Movement disorders', icon: '🫨', tint: '251, 146, 60' },
  { id: 'hn-dem', name: 'Dementia & CSF', icon: '🧓', tint: '167, 139, 250' },
  { id: 'hn-demy', name: 'Demyelination & nerves', icon: '🔌', tint: '96, 165, 250' },
  { id: 'hn-cord', name: 'Spinal cord & cranial nerves', icon: '🦴', tint: '148, 163, 184' },
  { id: 'hn-tumor', name: 'Tumours & neurocutaneous', icon: '🎗️', tint: '244, 114, 182' },
  { id: 'hn-seiz', name: 'Seizures, headache & heat', icon: '⚡', tint: '253, 224, 71' },
  { id: 'hn-eye', name: 'Eye', icon: '👁️', tint: '45, 212, 191' },
  { id: 'hn-ear', name: 'Ear', icon: '👂', tint: '74, 222, 128' },
];

const MSK_CHAPTERS = [
  { id: 'hk-arm', name: 'Upper limb nerves & injuries', icon: '💪', tint: '125, 211, 252' },
  { id: 'hk-leg', name: 'Lower limb, knee & back', icon: '🦵', tint: '96, 165, 250' },
  { id: 'hk-peds', name: 'Childhood & fractures', icon: '🧸', tint: '251, 146, 60' },
  { id: 'hk-bone', name: 'Bone disorders & tumours', icon: '🦴', tint: '226, 232, 240' },
  { id: 'hk-joint', name: 'Arthritis & crystals', icon: '🦿', tint: '248, 113, 113' },
  { id: 'hk-auto', name: 'Autoimmune & muscle', icon: '🛡️', tint: '167, 139, 250' },
  { id: 'hk-vasc', name: 'Vasculitis', icon: '🩸', tint: '220, 38, 38' },
  { id: 'hk-skin', name: 'Skin terms & common rashes', icon: '🧴', tint: '253, 224, 71' },
  { id: 'hk-blister', name: 'Blisters & drug reactions', icon: '🫧', tint: '244, 114, 182' },
  { id: 'hk-onc', name: 'Skin infections & tumours', icon: '🎗️', tint: '74, 222, 128' },
  { id: 'hk-drug', name: 'MSK & skin drugs', icon: '💊', tint: '45, 212, 191' },
];

const CARDIO_CHAPTERS = [
  { id: 'hc-cong', name: 'Congenital heart disease', icon: '🧬', tint: '196, 181, 253' },
  { id: 'hc-vessel', name: 'Aorta & vessels', icon: '🩸', tint: '248, 113, 113' },
  { id: 'hc-isch', name: 'Angina & MI', icon: '💔', tint: '244, 114, 182' },
  { id: 'hc-rhythm', name: 'Rhythm, ECG & syncope', icon: '⚡', tint: '253, 224, 71' },
  { id: 'hc-valve', name: 'Murmurs & valves', icon: '🎧', tint: '45, 212, 191' },
  { id: 'hc-sign', name: 'Pulses, JVP & heart sounds', icon: '🩺', tint: '125, 211, 252' },
  { id: 'hc-endo', name: 'Endocarditis & rheumatic fever', icon: '🦠', tint: '74, 222, 128' },
  { id: 'hc-myo', name: 'Cardiomyopathy & heart failure', icon: '🫀', tint: '251, 146, 60' },
  { id: 'hc-peri', name: 'Pericardium, shock & tumours', icon: '🛡️', tint: '167, 139, 250' },
];

const BIOCHEM_CHAPTERS = [
  { id: 'hb-molec', name: 'DNA repair & nucleotides', icon: '🧬', tint: '96, 165, 250' },
  { id: 'hb-cell', name: 'Organelles & collagen', icon: '🏭', tint: '45, 212, 191' },
  { id: 'hb-gene', name: 'Genetic syndromes', icon: '🧩', tint: '167, 139, 250' },
  { id: 'hb-vit', name: 'Vitamins & nutrition', icon: '🥕', tint: '251, 191, 36' },
  { id: 'hb-sugar', name: 'Sugars, energy & toxins', icon: '🍬', tint: '248, 113, 113' },
  { id: 'hb-amino', name: 'Amino acids & urea cycle', icon: '🥩', tint: '232, 121, 249' },
  { id: 'hb-store', name: 'Storage diseases', icon: '🗑️', tint: '244, 114, 182' },
  { id: 'hb-lipid', name: 'Lipids & fat oxidation', icon: '🧈', tint: '253, 224, 71' },
];

const soon = (id, name, icon) => ({ id, name, icon, soon: true, items: [], chapters: [] });

export const HY_WORDS_SYSTEMS = [
  { id: 'biochem', name: 'Biochemistry', icon: '⚗️', items: [...BIOCHEM_1, ...BIOCHEM_2], chapters: BIOCHEM_CHAPTERS },
  { id: 'heme', name: 'Heme & Onc', icon: '🩸', items: [...HEME_1, ...HEME_2], chapters: HEME_CHAPTERS },
  { id: 'micro', name: 'Microbiology', icon: '🦠', items: [...MICRO_1, ...MICRO_2], chapters: MICRO_CHAPTERS },
  { id: 'cardio', name: 'Cardiology', icon: '🫀', items: [...CARDIO_1, ...CARDIO_2], chapters: CARDIO_CHAPTERS },
  pulm,
  { id: 'gi', name: 'Gastroenterology', icon: '🍽️', items: [...GASTRO_1, ...GASTRO_2], chapters: GASTRO_CHAPTERS },
  renalWords,
  endoWords,
  reproWords,
  immunoWords,
  psychWords,
  { id: 'neuro', name: 'Neurology', icon: '🧠', items: [...NEURO_1, ...NEURO_2], chapters: NEURO_CHAPTERS },
  { id: 'msk', name: 'MSK, Skin & Connective Tissue', icon: '🦴', items: [...MSK_1, ...MSK_2], chapters: MSK_CHAPTERS },
];

// Step 2 CK HY Words: the card is the clue, the answer is the NEXT STEP
// (test or treatment); the takeaway names the disease. Own page
// (/hy-words-step2), same rating mode with 'hyw2_' ids.
const NEURO_S2_CHAPTERS = [
  { id: 's2-stroke', name: 'Stroke & bleeds', icon: '🧠', tint: '248, 113, 113' },
  { id: 's2-head', name: 'Headache & pressure', icon: '🤕', tint: '251, 146, 60' },
  { id: 's2-seiz', name: 'Seizures & coma', icon: '⚡', tint: '253, 224, 71' },
  { id: 's2-ams', name: 'Confusion & encephalopathy', icon: '🌀', tint: '251, 191, 36' },
  { id: 's2-cord', name: 'Spinal cord', icon: '🦴', tint: '148, 163, 184' },
  { id: 's2-demy', name: 'Demyelinating & NMJ', icon: '🔌', tint: '96, 165, 250' },
  { id: 's2-nerve', name: 'Muscle & nerve', icon: '💪', tint: '52, 211, 153' },
  { id: 's2-degen', name: 'Dementia & movement', icon: '🧓', tint: '167, 139, 250' },
  { id: 's2-infx', name: 'CNS infections', icon: '🦠', tint: '74, 222, 128' },
  { id: 's2-onc', name: 'Tumours & neurocutaneous', icon: '🎗️', tint: '244, 114, 182' },
  { id: 's2-eye', name: 'Eye', icon: '👁️', tint: '45, 212, 191' },
  { id: 's2-ear', name: 'Ear & vertigo', icon: '👂', tint: '125, 211, 252' },
];

export const HY_WORDS_STEP2_SYSTEMS = [
  { id: 'neuro', name: 'Neurology', icon: '🧠', items: [...NEURO_S2_A, ...NEURO_S2_B, ...NEURO_S2_C, ...NEURO_S2_D], chapters: NEURO_S2_CHAPTERS },
  soon('cardio', 'Cardiology', '🫀'),
  soon('pulm', 'Pulmonology', '🫁'),
  soon('gi', 'Gastroenterology', '🍽️'),
  soon('obgyn', 'Obstetrics & Gynecology', '🤰'),
  soon('peds', 'Pediatrics', '🧸'),
];

import { psychWords } from "../psychFun/index.js";
import { immunoWords } from '../immunoFun/index.js';
import { reproWords } from '../reproFun/index.js';
import { endoWords } from '../endoFun/index.js';
import { renalWords } from '../renalFun/index.js';
import pulm from '../pulmonary/words.js';
const lessons = {
  ...Object.fromEntries([...psychWords.items, ...immunoWords.items, ...reproWords.items, ...endoWords.items, ...renalWords.items, ...pulm.items].map(r => [r.id, r.hy])),
  ...heme, ...micro, ...gastro, ...neuro, ...msk, ...cardio, ...biochem, ...neuroStep2,
};

// Pair each Step 1 rationale with one or two distinguishing recall cues.
// Step 2 options are management choices, so only use their written rationale.
function teachingPoints(row) {
  const lines = lessons[row.id] || [row.k];
  if (row.id.startsWith('hs')) return lines;
  const comparisons = row.n.filter(option => row.w[option].startsWith('Word: '))
    .slice(0, Math.max(0, 3 - lines.length))
    .map(option => {
      const clue = row.w[option].slice(6).replace(/\.$/, '');
      return `The clue “${clue}” points to ${option}.`;
    });
  return [...lines, ...comparisons];
}

function toItems(sys, prefix) {
  if (!sys || sys.soon) return [];
  return sys.items.map(r => ({
    id: `${prefix}${r.id}`,
    from: r.id,
    system: sys.id,
    chapter: r.ch,
    tag: null,
    q: r.q,
    a: r.a,
    choices: [r.a, ...r.n],
    why: Object.fromEntries(r.n.map(o => [o, r.w?.[o] || null])),
    when: Object.fromEntries(r.n.map(o => [o, null])),
    k: lessons[r.id]?.[0] || r.k,
    x: '',
    hy: teachingPoints(r),
    rationaleLines: 1,
  }));
}

/** Ready-to-play items of one system, in MwRapid's item shape. */
export const hyWordsItems = (systemId) => toItems(HY_WORDS_SYSTEMS.find(s => s.id === systemId), 'hyw_');
/** Step 2 CK: the same, ids 'hyw2_'. */
export const hyWordsStep2Items = (systemId) => toItems(HY_WORDS_STEP2_SYSTEMS.find(s => s.id === systemId), 'hyw2_');
