'use strict';

/**
 * Inner Circle · Clinical Application — the middle of the three Inner Circle
 * tracks (Rapid Recall · Clinical Application · Challenge). Each question is a
 * 3–5 line Step 2 CK vignette (up to 7 with labs) that makes the student APPLY
 * one Inner Circle concept: diagnosis, next step, best test, first-line
 * treatment, a threshold, a complication.
 *
 * Banks are CODE in clinical/<system>/<section>.js; run
 * `node server/innercircle/check.js` after editing. Row shape:
 *
 *   {
 *     c: 'concept-key',          // rows sharing c test the same concept in a
 *                                // different scenario ("Ask me again")
 *     topic, page,               // Inner Circle topic and notes page
 *     stem,                      // the vignette; '\n' starts a lab line
 *     options: [correct, wrong x4],
 *     why: [why wrong 1..4],     // aligned with options[1..4]: why it is wrong
 *                                // here AND when it would be right
 *     reason,                    // clinical reasoning, full sentences
 *     clue,                      // the decisive finding
 *     take,                      // Inner Circle takeaway (one line)
 *     verify?,                   // set when a point should be checked against
 *                                // current guidelines (shown as a flag)
 *   }
 */

const path = require('path');
const { makeTrack } = require('./vignetteTrack');

const SYSTEMS = [
  {
    id: 'endo', name: 'Endocrinology', icon: '🦋', pages: [276, 319],
    sections: [
      ['Pituitary and water balance', path.join(__dirname, 'clinical/endo/pituitary')],
      ['Causes of thyrotoxicosis', path.join(__dirname, 'clinical/endo/thyrotoxicosis')],
      ['Thyroid tests and replacement', path.join(__dirname, 'clinical/endo/thyroidlabs')],
      ['Calcium and parathyroid disorders', path.join(__dirname, 'clinical/endo/calcium')],
      ['Adrenal function and hypertension', path.join(__dirname, 'clinical/endo/adrenal')],
      ['Diabetes classification and glucose testing', path.join(__dirname, 'clinical/endo/diabetes')],
      ['Diabetic complications', path.join(__dirname, 'clinical/endo/complications')],
      ['Hypoglycemia', path.join(__dirname, 'clinical/endo/hypoglycemia')],
      ['Endocrine tumors and inherited syndromes', path.join(__dirname, 'clinical/endo/tumors')],
      ['Endocrine emergencies', path.join(__dirname, 'clinical/endo/emergencies')],
      ['Neonatal and pediatric endocrinology', path.join(__dirname, 'clinical/endo/peds')],
    ],
  },
  {
    id: 'gi', name: 'Gastroenterology', icon: '🍽️', pages: [467, 581],
    sections: [
      ['Salivary Glands & Esophagus', path.join(__dirname, 'clinical/gi/esophagus')],
      ['Stomach & Dyspepsia', path.join(__dirname, 'clinical/gi/stomach')],
      ['Diarrhea & Constipation', path.join(__dirname, 'clinical/gi/diarrhea')],
      ['Liver', path.join(__dirname, 'clinical/gi/liver')],
      ['Gallbladder & Bile Ducts', path.join(__dirname, 'clinical/gi/biliary')],
      ['Pancreas & Spleen', path.join(__dirname, 'clinical/gi/pancreas')],
      ['Small Bowel, IBS & IBD', path.join(__dirname, 'clinical/gi/smallbowel')],
      ['Colon & Lower GI Bleeding', path.join(__dirname, 'clinical/gi/colon')],
      ['Anorectal, Peritoneum & Hernia', path.join(__dirname, 'clinical/gi/anorectal')],
      ['GI Tumors & Miscellaneous', path.join(__dirname, 'clinical/gi/tumors')],
      ['Pediatric GI', path.join(__dirname, 'clinical/gi/peds')],
      ['Surgery, Trauma & GI Bleeding', path.join(__dirname, 'clinical/gi/surgery')],
    ],
  },
  {
    id: 'renal', name: 'Nephrology', icon: '💧', pages: [7, 62],
    sections: [
      ['Acid-Base', path.join(__dirname, 'clinical/renal/acidbase')],
      ['Electrolytes', path.join(__dirname, 'clinical/renal/electrolytes')],
      ['Cysts & Renovascular', path.join(__dirname, 'clinical/renal/vascular')],
      ['AKI, Dialysis & CKD', path.join(__dirname, 'clinical/renal/aki')],
      ['Stones & Urinary Infection', path.join(__dirname, 'clinical/renal/stones')],
      ['Glomerular & Interstitial', path.join(__dirname, 'clinical/renal/glomerular')],
      ['Urinary Incontinence', path.join(__dirname, 'clinical/renal/bladder')],
      ['Hematuria, Cancer & Drugs', path.join(__dirname, 'clinical/renal/hematuria')],
      ['Pediatric Renal', path.join(__dirname, 'clinical/renal/peds')],
      ['GU Trauma & Surgery', path.join(__dirname, 'clinical/renal/trauma')],
    ],
  },
  {
    id: 'pulm', name: 'Pulmonology', icon: '🫁', pages: [63, 161],
    sections: [
      ['Physiology & Toxic Gases', path.join(__dirname, 'clinical/pulm/physiology')],
      ['Head, Neck & Nose', path.join(__dirname, 'clinical/pulm/ent')],
      ['Obstructive Disease', path.join(__dirname, 'clinical/pulm/obstructive')],
      ['Restrictive & Pulmonary Vascular', path.join(__dirname, 'clinical/pulm/restrictive')],
      ['Pneumonia & Pleura', path.join(__dirname, 'clinical/pulm/pneumonia')],
      ['Embolism & ARDS', path.join(__dirname, 'clinical/pulm/embolism')],
      ['Lung & Head-Neck Cancer', path.join(__dirname, 'clinical/pulm/cancer')],
      ['Pediatric Pulmonology', path.join(__dirname, 'clinical/pulm/peds')],
      ['Chest Surgery & Trauma', path.join(__dirname, 'clinical/pulm/surgery')],
    ],
  },
  {
    id: 'msk', name: 'Rheumatology & MSK', icon: '🦴', pages: [622, 722],
    sections: [
      ['Arthritis & Spondyloarthritis', path.join(__dirname, 'clinical/msk/arthritis')],
      ['Gout & Bursitis', path.join(__dirname, 'clinical/msk/gout')],
      ['Lupus & Connective Tissue', path.join(__dirname, 'clinical/msk/connective')],
      ['Jaw & Upper Limb', path.join(__dirname, 'clinical/msk/upperlimb')],
      ['Hip, Knee, Ankle & Foot', path.join(__dirname, 'clinical/msk/lowerlimb')],
      ['Spine & Back Pain', path.join(__dirname, 'clinical/msk/spine')],
      ['Bone Disease & Osteomyelitis', path.join(__dirname, 'clinical/msk/bone')],
      ['Fractures', path.join(__dirname, 'clinical/msk/fracture')],
      ['Vasculitis', path.join(__dirname, 'clinical/msk/vasculitis')],
      ['Myopathy, Myasthenia & Raynaud', path.join(__dirname, 'clinical/msk/muscle')],
      ['Bone Drugs & Tumors', path.join(__dirname, 'clinical/msk/drugs_tumors')],
      ['Miscellaneous', path.join(__dirname, 'clinical/msk/misc')],
      ['Pediatric MSK', path.join(__dirname, 'clinical/msk/peds')],
    ],
  },
  {
    id: 'neuro', name: 'Neurology', icon: '🧠', pages: [788, 933],
    sections: [
      ['Headache & Intracranial Pressure', path.join(__dirname, 'clinical/neuro/headache')],
      ['Seizures & Consciousness', path.join(__dirname, 'clinical/neuro/seizures')],
      ['Movement & Gait', path.join(__dirname, 'clinical/neuro/movement')],
      ['Stroke & Hemorrhage', path.join(__dirname, 'clinical/neuro/stroke')],
      ['Spinal Cord & Motor Neuron', path.join(__dirname, 'clinical/neuro/spine')],
      ['Demyelinating & Neuropathy', path.join(__dirname, 'clinical/neuro/demyelinating')],
      ['Dementia & Neurodegeneration', path.join(__dirname, 'clinical/neuro/dementia')],
      ['Tumors & Neurocutaneous', path.join(__dirname, 'clinical/neuro/tumors')],
      ['CNS Infection', path.join(__dirname, 'clinical/neuro/infection')],
      ['Trauma & Neurocritical Care', path.join(__dirname, 'clinical/neuro/trauma')],
      ['Neuro Drugs & Anesthesia', path.join(__dirname, 'clinical/neuro/anesthesia')],
      ['Pediatric Neurology', path.join(__dirname, 'clinical/neuro/pediatric')],
      ['Eye', path.join(__dirname, 'clinical/neuro/eye')],
      ['Ear', path.join(__dirname, 'clinical/neuro/ear')],
    ],
  },
  {
    id: 'cardio', name: 'Cardiology', icon: '🫀', pages: [163, 275],
    sections: [
      ['Hypertension & Lipids', path.join(__dirname, 'clinical/cardio/htn')],
      ['Endocarditis & Rheumatic Fever', path.join(__dirname, 'clinical/cardio/endocarditis')],
      ['Aorta & Carotids', path.join(__dirname, 'clinical/cardio/aorta')],
      ['Coronary Disease', path.join(__dirname, 'clinical/cardio/coronary')],
      ['Murmurs & Valves', path.join(__dirname, 'clinical/cardio/valves')],
      ['Arrhythmias & Arrest', path.join(__dirname, 'clinical/cardio/arrhythmia')],
      ['Heart Failure & Pericardium', path.join(__dirname, 'clinical/cardio/heartfailure')],
      ['Vascular, Shock & Drugs', path.join(__dirname, 'clinical/cardio/vascular')],
      ['Pediatric, Surgery & Trauma', path.join(__dirname, 'clinical/cardio/peds_surgery')],
    ],
  },
  {
    id: 'heme', name: 'Hematology & Oncology', icon: '🩸', pages: [582, 621],
    sections: [
      ['Microcytic & Macrocytic Anemia', path.join(__dirname, 'clinical/heme/anemia')],
      ['Hemolytic Anemia, PNH & Porphyria', path.join(__dirname, 'clinical/heme/hemolysis')],
      ['Sickle Cell Disease', path.join(__dirname, 'clinical/heme/sickle')],
      ['Leukemia, Lymphoma & Myeloma', path.join(__dirname, 'clinical/heme/leukemia')],
      ['Platelets & Bleeding Disorders', path.join(__dirname, 'clinical/heme/bleeding')],
      ['Anticoagulants & Reversal', path.join(__dirname, 'clinical/heme/anticoag')],
      ['Oncology & Tumor Lysis', path.join(__dirname, 'clinical/heme/oncology')],
      ['Blood Transfusion', path.join(__dirname, 'clinical/heme/transfusion')],
      ['Pediatric Hematology', path.join(__dirname, 'clinical/heme/peds')],
    ],
  },
  require('./micro/system')('clinical'),
  require('./psych/system')('clinical'),
  require('./ob/system')('clinical'),
  require('./gyn/system')('clinical'),
  require('./derm/system')('clinical'),
];

module.exports = makeTrack({ track: 'clinical', prefix: 'icca', systems: SYSTEMS });
