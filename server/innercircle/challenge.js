'use strict';

/**
 * Inner Circle · Challenge — the hardest of the three Inner Circle tracks
 * (Rapid Recall · Clinical Application · Challenge). Each question is a 5–8
 * line Step 2 CK vignette (up to 10 with labs) that makes the student
 * INTEGRATE several findings, interpret investigations and make a difficult
 * next-best-step decision, often where the obvious answer is the trap.
 *
 * Banks are CODE in challenge/<system>/<section>.js; run
 * `node server/innercircle/check.js` after editing. Row shape is Clinical
 * Application's (see ./clinical.js) plus two teaching fields:
 *
 *   {
 *     c, topic, page, stem, options: [correct, wrong x4],
 *     why: [why wrong 1..4],     // why it is wrong here AND when it would be right
 *     steps: [...],              // the reasoning chain, one finding at a time
 *     reason, clue,              // clinical reasoning; the decisive finding
 *     trap,                      // the tempting mistake this question is built on
 *     take, verify?,
 *   }
 *
 * Question ids are icch_<system>-<hash>; ratings and study time are tracked
 * apart under mode 'inner_circle_ch'.
 */

const path = require('path');
const { makeTrack } = require('./vignetteTrack');

const sec = (name, file) => [name, path.join(__dirname, 'challenge', file)];

const SYSTEMS = [
  {
    id: 'gi', name: 'Gastroenterology', icon: '🍽️', pages: [467, 581],
    sections: [
      sec('Salivary Glands & Esophagus', 'gi/esophagus'),
      sec('Stomach & Dyspepsia', 'gi/stomach'),
      sec('Diarrhea & Constipation', 'gi/diarrhea'),
      sec('Liver', 'gi/liver'),
      sec('Gallbladder & Bile Ducts', 'gi/biliary'),
      sec('Pancreas & Spleen', 'gi/pancreas'),
      sec('Small Bowel, IBS & IBD', 'gi/smallbowel'),
      sec('Colon & Lower GI Bleeding', 'gi/colon'),
      sec('Anorectal, Peritoneum & Hernia', 'gi/anorectal'),
      sec('GI Tumors & Miscellaneous', 'gi/tumors'),
      sec('Pediatric GI', 'gi/peds'),
      sec('Surgery, Trauma & GI Bleeding', 'gi/surgery'),
    ],
  },
  {
    id: 'endo', name: 'Endocrinology', icon: '🦋', pages: [276, 319],
    sections: [
      sec('Pituitary', 'endo/pituitary'),
      sec('Thyroid', 'endo/thyroid'),
      sec('Parathyroid', 'endo/parathyroid'),
      sec('Adrenal', 'endo/adrenal'),
      sec('Pancreas & Diabetes', 'endo/diabetes'),
      sec('Endocrine Tumors', 'endo/tumors'),
      sec('Endocrine Drugs', 'endo/drugs'),
      sec('Miscellaneous', 'endo/misc'),
      sec('Pediatric Endocrine', 'endo/peds'),
    ],
  },
  {
    id: 'renal', name: 'Nephrology', icon: '💧', pages: [7, 62],
    sections: [
      sec('Acid-Base', 'renal/acidbase'),
      sec('Electrolytes', 'renal/electrolytes'),
      sec('Cysts & Renovascular', 'renal/vascular'),
      sec('AKI, Dialysis & CKD', 'renal/aki'),
      sec('Stones & Urinary Infection', 'renal/stones'),
      sec('Glomerular & Interstitial', 'renal/glomerular'),
      sec('Urinary Incontinence', 'renal/bladder'),
      sec('Hematuria, Cancer & Drugs', 'renal/hematuria'),
      sec('Pediatric Renal', 'renal/peds'),
      sec('GU Trauma & Surgery', 'renal/trauma'),
    ],
  },
  {
    id: 'pulm', name: 'Pulmonology', icon: '🫁', pages: [63, 161],
    sections: [
      sec('Physiology & Toxic Gases', 'pulm/physiology'),
      sec('Head, Neck & Nose', 'pulm/ent'),
      sec('Obstructive Disease', 'pulm/obstructive'),
      sec('Restrictive & Pulmonary Vascular', 'pulm/restrictive'),
      sec('Pneumonia & Pleura', 'pulm/pneumonia'),
      sec('Embolism & ARDS', 'pulm/embolism'),
      sec('Lung & Head-Neck Cancer', 'pulm/cancer'),
      sec('Pediatric Pulmonology', 'pulm/peds'),
      sec('Chest Surgery & Trauma', 'pulm/surgery'),
    ],
  },
  {
    id: 'msk', name: 'Rheumatology & MSK', icon: '🦴', pages: [622, 722],
    sections: [
      sec('Arthritis & Spondyloarthritis', 'msk/arthritis'),
      sec('Gout & Bursitis', 'msk/gout'),
      sec('Lupus & Connective Tissue', 'msk/connective'),
      sec('Jaw & Upper Limb', 'msk/upperlimb'),
      sec('Hip, Knee, Ankle & Foot', 'msk/lowerlimb'),
      sec('Spine & Back Pain', 'msk/spine'),
      sec('Bone Disease & Osteomyelitis', 'msk/bone'),
      sec('Fractures', 'msk/fracture'),
      sec('Vasculitis', 'msk/vasculitis'),
      sec('Myopathy, Myasthenia & Raynaud', 'msk/muscle'),
      sec('Bone Drugs & Tumors', 'msk/drugs_tumors'),
      sec('Miscellaneous', 'msk/misc'),
      sec('Pediatric MSK', 'msk/peds'),
    ],
  },
  {
    id: 'neuro', name: 'Neurology', icon: '🧠', pages: [788, 933],
    sections: [
      sec('Headache & Intracranial Pressure', 'neuro/headache'),
      sec('Seizures & Consciousness', 'neuro/seizures'),
      sec('Movement & Gait', 'neuro/movement'),
      sec('Stroke & Hemorrhage', 'neuro/stroke'),
      sec('Spinal Cord & Motor Neuron', 'neuro/spine'),
      sec('Demyelinating & Neuropathy', 'neuro/demyelinating'),
      sec('Dementia & Neurodegeneration', 'neuro/dementia'),
      sec('Tumors & Neurocutaneous', 'neuro/tumors'),
      sec('CNS Infection', 'neuro/infection'),
      sec('Trauma & Neurocritical Care', 'neuro/trauma'),
      sec('Neuro Drugs & Anesthesia', 'neuro/anesthesia'),
      sec('Pediatric Neurology', 'neuro/pediatric'),
      sec('Eye', 'neuro/eye'),
      sec('Ear', 'neuro/ear'),
    ],
  },
  {
    id: 'cardio', name: 'Cardiology', icon: '🫀', pages: [163, 275],
    sections: [
      sec('Hypertension & Lipids', 'cardio/htn'),
      sec('Endocarditis & Rheumatic Fever', 'cardio/endocarditis'),
      sec('Aorta & Carotids', 'cardio/aorta'),
      sec('Coronary Disease', 'cardio/coronary'),
      sec('Murmurs & Valves', 'cardio/valves'),
      sec('Arrhythmias & Arrest', 'cardio/arrhythmia'),
      sec('Heart Failure & Pericardium', 'cardio/heartfailure'),
      sec('Vascular, Shock & Drugs', 'cardio/vascular'),
      sec('Pediatric, Surgery & Trauma', 'cardio/peds_surgery'),
    ],
  },
  {
    id: 'heme', name: 'Hematology & Oncology', icon: '🩸', pages: [582, 621],
    sections: [
      ['Microcytic & Macrocytic Anemia', path.join(__dirname, 'challenge/heme/anemia')],
      ['Hemolytic Anemia, PNH & Porphyria', path.join(__dirname, 'challenge/heme/hemolysis')],
      ['Sickle Cell Disease', path.join(__dirname, 'challenge/heme/sickle')],
      ['Leukemia, Lymphoma & Myeloma', path.join(__dirname, 'challenge/heme/leukemia')],
      ['Platelets & Bleeding Disorders', path.join(__dirname, 'challenge/heme/bleeding')],
      ['Anticoagulants & Reversal', path.join(__dirname, 'challenge/heme/anticoag')],
      ['Oncology & Tumor Lysis', path.join(__dirname, 'challenge/heme/oncology')],
      ['Blood Transfusion', path.join(__dirname, 'challenge/heme/transfusion')],
      ['Pediatric Hematology', path.join(__dirname, 'challenge/heme/peds')],
    ],
  },
  require('./micro/system')('challenge'),
  require('./psych/system')('challenge'),
  require('./ob/system')('challenge'),
  require('./gyn/system')('challenge'),
  require('./derm/system')('challenge'),
];

// Ids of questions retired by the NBME-level rewrite (Dec 2026), with the audit
// flags that retired them; their ratings follow the concept to the new question.
const legacy = require('./challenge/legacy.json');

module.exports = makeTrack({ track: 'challenge', prefix: 'icch', systems: SYSTEMS, legacy });
