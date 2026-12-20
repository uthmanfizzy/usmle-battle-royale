/**
 * HY Fun Rapid: rapid-fire versions of HY Diseases, HY Pathology and HY
 * Pharmacology, on the Medworld Rapid engine (components/MwRapid.jsx via
 * components/HyRapid.jsx). Each bank lists its systems; a system with
 * `soon: true` shows as a locked tile until its items are written.
 *
 * Items stand alone: { id, ch, q, a, n[3], k, w{distractor: why} }, with `ch`
 * one of the system's chapter ids. HY Pathology Heme & Onc uses the full
 * bank's case ids (ph_*) and ward ids (ph-*). A system's `notes` map holds
 * the longer explanation per item id: { hy: [full-sentence points],
 * when: { distractor: the scenario where it WOULD be right } }; items may
 * instead carry hy/when inline (HY Pharmacology Heme & Onc). Run `node tools/hy-rapid-check.mjs`.
 */
import { psychDiseases, psychPatho, psychPharm } from "../psychFun/index.js";
import { giPatho, giPharm } from '../giFun/index.js';
import { immunoDiseases, immunoPatho, immunoPharm } from '../immunoFun/index.js';
import { reproDiseases, reproPatho, reproPharm } from '../reproFun/index.js';
import { endoDiseases, endoPatho, endoPharm } from '../endoFun/index.js';
import { renalDiseases, renalPatho, renalPharm } from '../renalFun/index.js';
import pulmDiseases from '../pulmonary/diseases.js';
import pulmPatho from '../pulmonary/patho.js';
import pulmPharm from '../pulmonary/pharm.js';
import PATHO_HEME_1 from './patho/heme1.js';
import PATHO_HEME_2 from './patho/heme2.js';
import PATHO_HEME_3 from './patho/heme3.js';
import PATHO_HEME_NOTES_1 from './patho/hemeNotes1.js';
import PATHO_HEME_NOTES_2 from './patho/hemeNotes2.js';
import PATHO_HEME_NOTES_3 from './patho/hemeNotes3.js';
import PHARM_HEME_1 from './pharm/heme1.js';
import PHARM_HEME_2 from './pharm/heme2.js';
import PHARM_NEURO_1 from './pharm/neuro1.js';
import PHARM_NEURO_2 from './pharm/neuro2.js';
import { PHARM_CARDIO, RC_CHAPTERS } from './pharm/cardio.js';
import PATHO_NEURO_1 from './patho/neuro1.js';
import PATHO_NEURO_2 from './patho/neuro2.js';
import PATHO_NEURO_3 from './patho/neuro3.js';
import { PATHO_CARDIO, PC_CHAPTERS } from './patho/cardio.js';
import { gastro } from './diseases/gastro.js';
import { cardio } from './diseases/cardio.js';
import { biochem } from './diseases/biochem.js';
import { micro } from './diseases/micro.js';
import { PATHO_BIOCHEM, BP_CHAPTERS } from './patho/biochem.js';
import { PATHO_MICRO, PM_CHAPTERS } from './patho/micro.js';
import { PHARM_BIOCHEM, RB_CHAPTERS } from './pharm/biochem.js';
import { PHARM_MICRO, RM_CHAPTERS } from './pharm/micro.js';
import NEURO_1 from './diseases/neuro1.js';
import NEURO_2 from './diseases/neuro2.js';
import NEURO_3 from './diseases/neuro3.js';
import NEURO_4 from './diseases/neuro4.js';

// The HY Pathology heme wards (same ids as hyd/patho/heme/index.js).
const PH_CHAPTERS = [
  { id: 'ph-smear', name: 'Blood cells & smear', icon: '🔍', tint: '125, 211, 252' },
  { id: 'ph-micro', name: 'Microcytic anaemias', icon: '🔻', tint: '248, 113, 113' },
  { id: 'ph-macro', name: 'Macrocytic anaemias', icon: '🔺', tint: '96, 165, 250' },
  { id: 'ph-marrow', name: 'Marrow & chronic disease', icon: '🦴', tint: '251, 191, 36' },
  { id: 'ph-intrinsic', name: 'Haemolysis: inside the cell', icon: '🔴', tint: '244, 114, 182' },
  { id: 'ph-extrinsic', name: 'Haemolysis: outside the cell', icon: '🛡️', tint: '232, 121, 249' },
  { id: 'ph-porph', name: 'Porphyrias & iron', icon: '🧲', tint: '167, 139, 250' },
  { id: 'ph-coag', name: 'Clotting factors', icon: '🧵', tint: '251, 146, 60' },
  { id: 'ph-platelet', name: 'Platelets & microangiopathy', icon: '🩹', tint: '253, 186, 116' },
  { id: 'ph-thrombo', name: 'Thrombophilia & transfusion', icon: '🩸', tint: '220, 38, 38' },
  { id: 'ph-lymphoma', name: 'Lymphomas', icon: '🫘', tint: '74, 222, 128' },
  { id: 'ph-plasma', name: 'Plasma cells', icon: '🧪', tint: '45, 212, 191' },
  { id: 'ph-leuk', name: 'Leukaemias', icon: '🧫', tint: '253, 224, 71' },
  { id: 'ph-mpn', name: 'Myeloproliferative & polycythaemia', icon: '📈', tint: '253, 164, 175' },
  { id: 'ph-other', name: 'MDS, histiocytes & emergencies', icon: '🚨', tint: '148, 163, 184' },
];

// HY Pharmacology Heme & Onc drug groups (items carry hy/when inline).
const XH_CHAPTERS = [
  { id: 'xh-anticoag', name: 'Heparins & warfarin', icon: '💉', tint: '251, 146, 60' },
  { id: 'xh-doac', name: 'Direct inhibitors & reversal', icon: '🎯', tint: '253, 186, 116' },
  { id: 'xh-antiplat', name: 'Antiplatelets & thrombolytics', icon: '🩹', tint: '244, 114, 182' },
  { id: 'xh-antimet', name: 'Antimetabolites', icon: '🧬', tint: '96, 165, 250' },
  { id: 'xh-abx', name: 'Antitumor antibiotics', icon: '💊', tint: '248, 113, 113' },
  { id: 'xh-alkyl', name: 'Alkylators & platinum', icon: '⛓️', tint: '167, 139, 250' },
  { id: 'xh-mitosis', name: 'Microtubule & topoisomerase', icon: '🌀', tint: '45, 212, 191' },
  { id: 'xh-target', name: 'Hormonal & targeted therapy', icon: '🎗️', tint: '74, 222, 128' },
  { id: 'xh-support', name: 'Supportive & rescue drugs', icon: '🛟', tint: '253, 224, 71' },
];

// HY Diseases Neurology chapters (items carry hy/when inline, built by diseases/row.js).
const ND_CHAPTERS = [
  { id: 'nd-dev', name: 'Development & malformations', icon: '🧬', tint: '196, 181, 253' },
  { id: 'nd-stroke', name: 'Stroke syndromes', icon: '🧠', tint: '96, 165, 250' },
  { id: 'nd-bleed', name: 'Bleeds, trauma & herniation', icon: '🩸', tint: '248, 113, 113' },
  { id: 'nd-cortex', name: 'Lesion syndromes & aphasia', icon: '🗣️', tint: '251, 191, 36' },
  { id: 'nd-ictal', name: 'Seizures, headache & CSF', icon: '⚡', tint: '253, 224, 71' },
  { id: 'nd-neurodeg', name: 'Movement disorders & dementia', icon: '🌀', tint: '244, 114, 182' },
  { id: 'nd-demy', name: 'Demyelination & nerves', icon: '🧵', tint: '251, 146, 60' },
  { id: 'nd-tumor', name: 'Tumors & neurocutaneous', icon: '🎗️', tint: '74, 222, 128' },
  { id: 'nd-cord', name: 'Spinal cord & motor neuron', icon: '🦴', tint: '226, 232, 240' },
  { id: 'nd-ear', name: 'Ear & vertigo', icon: '👂', tint: '45, 212, 191' },
  { id: 'nd-eye-front', name: 'Eye: lids, lens & pressure', icon: '👁️', tint: '125, 211, 252' },
  { id: 'nd-eye-back', name: 'Retina, pupils & eye movements', icon: '🔭', tint: '167, 139, 250' },
];

// HY Pharmacology Neurology drug groups (hy/when inline via diseases/row.js).
const XN_CHAPTERS = [
  { id: 'xn-seizure', name: 'Anticonvulsants', icon: '⚡', tint: '253, 224, 71' },
  { id: 'xn-sedative', name: 'Sedatives & sleep drugs', icon: '😴', tint: '167, 139, 250' },
  { id: 'xn-headache', name: 'Migraine & headache', icon: '🤕', tint: '248, 113, 113' },
  { id: 'xn-parkinson', name: 'Parkinson & neurodegeneration', icon: '🌀', tint: '244, 114, 182' },
  { id: 'xn-anesth', name: 'Local & general anesthetics', icon: '💉', tint: '125, 211, 252' },
  { id: 'xn-nmb', name: 'Neuromuscular blockers & relaxants', icon: '💪', tint: '251, 146, 60' },
  { id: 'xn-opioid', name: 'Opioids & pain', icon: '💊', tint: '74, 222, 128' },
  { id: 'xn-glaucoma', name: 'Glaucoma drugs', icon: '👁️', tint: '45, 212, 191' },
];

// HY Pathology Neurology chapters (mechanism items, hy/when inline via diseases/row.js).
const PN_CHAPTERS = [
  { id: 'pn-cells', name: 'Neurons, glia & injury', icon: '🔬', tint: '125, 211, 252' },
  { id: 'pn-dev', name: 'Development & malformations', icon: '🧬', tint: '196, 181, 253' },
  { id: 'pn-vasc', name: 'Stroke, edema & bleeding', icon: '🩸', tint: '248, 113, 113' },
  { id: 'pn-circuit', name: 'Circuits, hypothalamus & sleep', icon: '🔀', tint: '251, 191, 36' },
  { id: 'pn-degen', name: 'Neurodegeneration & dementia', icon: '🌀', tint: '244, 114, 182' },
  { id: 'pn-demy', name: 'Demyelination & neuropathy', icon: '🧵', tint: '251, 146, 60' },
  { id: 'pn-tumor', name: 'Tumors & neurocutaneous genes', icon: '🎗️', tint: '74, 222, 128' },
  { id: 'pn-cord', name: 'Spinal cord & motor neuron', icon: '🦴', tint: '226, 232, 240' },
  { id: 'pn-ictal', name: 'Seizures, headache & CSF', icon: '⚡', tint: '253, 224, 71' },
  { id: 'pn-sense', name: 'Ear & eye', icon: '👁️', tint: '45, 212, 191' },
];

const soon = (id, name, icon) => ({ id, name, icon, soon: true, items: [], chapters: [] });

export const HY_RAPID_BANKS = {
  diseases: [
    biochem,
    immunoDiseases,
    soon('heme', 'Heme & Onc', '🩸'),
    reproDiseases,
    micro,
    { id: 'neuro', name: 'Neurology', icon: '🧠', items: [...NEURO_1, ...NEURO_2, ...NEURO_3, ...NEURO_4], chapters: ND_CHAPTERS },
    gastro,
    cardio,
    pulmDiseases,
    renalDiseases,
    endoDiseases,
    psychDiseases,
  ],
  patho: [
    { id: 'heme', name: 'Heme & Onc', icon: '🩸', items: [...PATHO_HEME_1, ...PATHO_HEME_2, ...PATHO_HEME_3], chapters: PH_CHAPTERS,
      notes: { ...PATHO_HEME_NOTES_1, ...PATHO_HEME_NOTES_2, ...PATHO_HEME_NOTES_3 } },
    { id: 'neuro', name: 'Neurology', icon: '🧠', items: [...PATHO_NEURO_1, ...PATHO_NEURO_2, ...PATHO_NEURO_3], chapters: PN_CHAPTERS },
    { id: 'cardio', name: 'Cardiology', icon: '🫀', items: PATHO_CARDIO, chapters: PC_CHAPTERS },
    soon('general', 'General Pathology', '🔬'),
    { id: 'biochem', name: 'Biochemistry', icon: '🧪', items: PATHO_BIOCHEM, chapters: BP_CHAPTERS },
    { id: 'micro', name: 'Microbiology', icon: '🦠', items: PATHO_MICRO, chapters: PM_CHAPTERS },
    pulmPatho,
    renalPatho,
    endoPatho,
    reproPatho,
    immunoPatho,
    giPatho,
    psychPatho,
  ],
  pharm: [
    { id: 'heme', name: 'Heme & Onc', icon: '🩸', items: [...PHARM_HEME_1, ...PHARM_HEME_2], chapters: XH_CHAPTERS },
    { id: 'neuro', name: 'Neurology', icon: '🧠', items: [...PHARM_NEURO_1, ...PHARM_NEURO_2], chapters: XN_CHAPTERS },
    { id: 'cardio', name: 'Cardiology', icon: '🫀', items: PHARM_CARDIO, chapters: RC_CHAPTERS },
    { id: 'biochem', name: 'Biochemistry', icon: '🧪', items: PHARM_BIOCHEM, chapters: RB_CHAPTERS },
    { id: 'micro', name: 'Microbiology', icon: '🦠', items: PHARM_MICRO, chapters: RM_CHAPTERS },
    pulmPharm,
    renalPharm,
    endoPharm,
    reproPharm,
    immunoPharm,
    giPharm,
    psychPharm,
  ],
};

/** Ready-to-play items of one bank's system, in MwRapid's item shape. */
export function hyRapidItems(bank, systemId) {
  const sys = (HY_RAPID_BANKS[bank] || []).find(s => s.id === systemId);
  if (!sys || sys.soon) return [];
  return sys.items.map(r => ({
    id: `hyr_${bank}_${r.id}`,
    from: r.id,
    system: sys.id,
    chapter: r.ch,
    tag: null,
    q: r.q,
    a: r.a,
    choices: [r.a, ...r.n],
    why: Object.fromEntries(r.n.map(o => [o, r.w?.[o] || null])),
    when: Object.fromEntries(r.n.map(o => [o, sys.notes?.[r.id]?.when?.[o] || r.when?.[o] || null])),
    k: r.k,
    x: r.x || '',
    hy: sys.notes?.[r.id]?.hy || r.hy || [],
  }));
}
