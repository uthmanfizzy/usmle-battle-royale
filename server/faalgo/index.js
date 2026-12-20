'use strict';

/**
 * FA Clinical Algorithms — a Step 2 CK qbank for First Aid Journey, written
 * from the First Aid Clinical Algorithms chapters (decision trees, the cases
 * beside them, their high-yield facts). One bank per chapter; the banks are
 * code (original wording — the repo is public), so a change ships with a
 * commit. Run `node server/faalgo/check.js` after editing.
 *
 * A question is an object (see chapters/neurology/*.js; the newer chapters
 * load every .js in chapters/<dir>/):
 *   id       stable, append-only ('neu-05-03' = algorithm 26-5, question 3) —
 *            ratings are keyed on it, so never renumber
 *   sec      the algorithm it tests ('26-5'), topic/sub/concept, type, diff (E/M/H), page
 *   stem/ask the vignette and the question line
 *   options  [correct, ...4 distractors] — the server shuffles them
 *   expl     the teaching explanation (**bold** for key terms)
 *   clues    [[finding, what it means], ...]
 *   path     the reasoning pathway, step by step
 *   inv/mgmt/comp  optional: investigations, management, complications (string or list)
 *   table    optional { head: [...], rows: [[...]] } for a differential
 *   hyf      high-yield facts (list); obj = the educational objective
 *   flag     optional: why a clinician should double-check this one
 *   review   'draft' (AI-written, not yet clinician-reviewed) | 'reviewed'
 *
 * Nothing that names the diagnosis (topic, sub, concept, section title) is
 * shown before the student answers — the page only reveals it with the
 * explanation.
 */

const fs = require('fs');
const path = require('path');

const BOOK = 'First Aid Clinical Algorithms';

const CHAPTERS = [
  {
    id: "cardio", prefix: "car", name: "Cardiology", icon: "❤️", chapterNo: 1, pages: [2, 52],
    dir: "cardio",
    sections: [
      ["1-1", "Chest Pain", 2, 2],
      ["1-2", "Ischemic Chest Pain", 3, 5],
      ["1-3", "Post-MI Complications", 6, 7],
      ["1-4", "Non-Ischemic Chest Pain (Cardiac)", 8, 8],
      ["1-5", "Non-Ischemic Chest Pain (Pulmonary)", 9, 9],
      ["1-6", "Non-Ischemic Chest Pain (GI)", 10, 10],
      ["1-7", "Non-Ischemic Chest Pain (Musculoskeletal)", 11, 11],
      ["1-8", "Congestive Heart Failure", 12, 12],
      ["1-9", "Acute Decompensated Heart Failure", 13, 14],
      ["1-10", "Cardiogenic Shock", 15, 17],
      ["1-11", "Cardiomyopathy", 18, 18],
      ["1-12", "Dilated Cardiomyopathy", 19, 21],
      ["1-13", "Restrictive Cardiomyopathy", 22, 24],
      ["1-14", "Hypertrophic Cardiomyopathy", 25, 26],
      ["1-15", "ACLS Protocols: Adult Cardiac Arrest (VF/pVT/Asystole/PEA), Adult Bradyarrhythmia, and Adult Tachyarrhythmia with a Pulse", 27, 29],
      ["1-16", "Bradyarrhythmias", 30, 31],
      ["1-17", "Supraventricular Tachyarrhythmias", 32, 34],
      ["1-18", "Ventricular Tachyarrhythmias", 35, 36],
      ["1-19", "Antiarrhythmic Drugs", 37, 37],
      ["1-20", "Pericardial Disease", 38, 41],
      ["1-21", "Valvulopathies", 42, 43],
      ["1-22", "Syncope", 44, 44],
      ["1-23", "Syncope (Cardiac)", 45, 45],
      ["1-24", "Syncope (Non-Cardiac)", 46, 47],
      ["1-25", "Hypertension", 48, 50],
      ["1-26", "Hyperlipidemia", 51, 52],
    ],
  },
  {
    id: "gi", prefix: "gas", name: "Gastroenterology", icon: "🫃", chapterNo: 2, pages: [54, 88],
    dir: "gi",
    sections: [
      ["2-1", "Dysphagia", 54, 56],
      ["2-2", "Diarrhea", 57, 57],
      ["2-3", "Chronic Inflammatory Diarrhea", 58, 60],
      ["2-4", "Chronic Non-Inflammatory Diarrhea", 61, 63],
      ["2-5", "Jaundice", 64, 66],
      ["2-6", "Elevated Transaminases", 67, 71],
      ["2-7", "Liver Cirrhosis and its Sequelae", 72, 75],
      ["2-8", "Abdominal Pain", 76, 82],
      ["2-9", "Melena", 83, 84],
      ["2-10", "Hematochezia", 85, 86],
      ["2-11", "Vitamin and Mineral Deficiencies", 87, 88],
    ],
  },
  {
    id: "heme", prefix: "hem", name: "Hematology-Oncology", icon: "🩸", chapterNo: 3, pages: [90, 130],
    dir: "heme",
    sections: [
      ["3-1", "Anemia", 90, 90],
      ["3-2", "Microcytic Anemia", 91, 93],
      ["3-3", "Normocytic Non-Hemolytic Anemia", 94, 95],
      ["3-4", "Normocytic Hemolytic Anemia", 96, 98],
      ["3-5", "Macrocytic Anemia", 99, 100],
      ["3-6", "Bleeding Disorders", 101, 101],
      ["3-7", "Coagulation Factor Disorders", 102, 104],
      ["3-8", "Platelet Disorders", 105, 108],
      ["3-9", "Hypercoagulability", 109, 110],
      ["3-10", "Acute Deep Vein Thrombosis", 111, 112],
      ["3-11", "Anticoagulation", 113, 113],
      ["3-12", "Eosinophilia, Neutropenia, Transplant", 114, 115],
      ["3-13", "Transfusion Reactions", 116, 118],
      ["3-14", "Lymphoma", 119, 121],
      ["3-15", "Leukemia", 122, 124],
      ["3-16", "Plasma Cell Dyscrasias", 125, 127],
      ["3-17", "Mediastinal Masses", 128, 128],
      ["3-18", "Commonly Tested Cancers", 129, 129],
      ["3-19", "Oncologic Emergencies", 130, 130],
    ],
  },
  {
    id: "endo", prefix: "end", name: "Endocrinology", icon: "🦋", chapterNo: 4, pages: [132, 162],
    dir: "endo",
    sections: [
      ["4-1", "Hypoglycemia", 132, 133],
      ["4-2", "Hyperglycemia", 134, 135],
      ["4-3", "Treatment for Type 2 Diabetes", 136, 136],
      ["4-4", "Hypothyroidism", 137, 139],
      ["4-5", "Hyperthyroidism", 140, 142],
      ["4-6", "Thyroid Malignancies", 143, 144],
      ["4-7", "Bone Mineral Disorders", 145, 147],
      ["4-8", "Hypercalcemia", 148, 151],
      ["4-9", "Hypocalcemia", 152, 153],
      ["4-10", "Adrenal Insufficiency", 154, 156],
      ["4-11", "Cushing's Syndrome", 157, 159],
      ["4-12", "Etiologies of Secondary Hypertension", 160, 162],
    ],
  },
  {
    id: "id", prefix: "inf", name: "Infectious Diseases", icon: "🦠", chapterNo: 5, pages: [164, 204],
    dir: "id",
    sections: [
      ["5-1", "Respiratory Tract Infections", 164, 164],
      ["5-2", "Pneumonia", 165, 167],
      ["5-3", "Subacute Pulmonary Infections", 168, 170],
      ["5-4", "Tongue Lesions", 171, 172],
      ["5-5", "Throat Pain", 173, 175],
      ["5-6", "Ear Pain", 176, 177],
      ["5-7", "Sinusitis", 178, 179],
      ["5-8", "CNS Infection in an Immunocompetent Host", 180, 182],
      ["5-9", "CNS Infection in an Immunocompromised Host", 183, 184],
      ["5-10", "Endocarditis", 185, 186],
      ["5-11", "Cystitis", 187, 188],
      ["5-12", "Acute Inflammatory Diarrhea", 189, 191],
      ["5-13", "Acute Non-Inflammatory Diarrhea", 192, 193],
      ["5-14", "Roundworm and Tapeworm Infections", 194, 195],
      ["5-15", "Zoonoses", 196, 197],
      ["5-16", "Arthropod-Borne Diseases", 198, 199],
      ["5-17", "Fever in a Returning Traveler", 200, 201],
      ["5-18", "HIV-AIDS", 202, 204],
    ],
  },
  {
    id: "renal", prefix: "nep", name: "Nephrology", icon: "🫘", chapterNo: 6, pages: [206, 250],
    dir: "renal",
    sections: [
      ["6-1", "Hyponatremia", 206, 207],
      ["6-2", "Hypotonic Hyponatremia", 208, 210],
      ["6-3", "Hypernatremia", 211, 213],
      ["6-4", "Hypokalemia", 214, 215],
      ["6-5", "Hyperkalemia", 216, 218],
      ["6-6", "Acid-Base Disorders", 219, 219],
      ["6-7", "Acidosis", 220, 220],
      ["6-8", "Respiratory Acidosis", 221, 223],
      ["6-9", "Anion Gap Metabolic Acidosis", 224, 226],
      ["6-10", "Non-Anion Gap Metabolic Acidosis", 227, 228],
      ["6-11", "Metabolic Alkalosis", 229, 230],
      ["6-12", "Acute Kidney Injury", 231, 231],
      ["6-13", "Prerenal Acute Kidney Injury", 232, 234],
      ["6-14", "Intrinsic Acute Kidney Injury", 235, 236],
      ["6-15", "Post-Renal Acute Kidney Injury", 237, 237],
      ["6-16", "Glomerular Disease", 238, 238],
      ["6-17", "Nephritic Syndrome", 239, 241],
      ["6-18", "Nephrotic Syndrome", 242, 243],
      ["6-19", "Dysuria in Men", 244, 245],
      ["6-20", "Dysuria in Women", 246, 247],
      ["6-21", "Renal Cysts", 248, 250],
    ],
  },
  {
    id: "pulm", prefix: "pul", name: "Pulmonology", icon: "🫁", chapterNo: 7, pages: [252, 292],
    dir: "pulm",
    sections: [
      ["7-1", "Dyspnea", 252, 252],
      ["7-2", "Acute Dyspnea", 253, 253],
      ["7-3", "Acute-on-Chronic Dyspnea", 254, 254],
      ["7-4", "Chronic Dyspnea", 255, 256],
      ["7-5", "Wheezing", 257, 259],
      ["7-6", "Stridor", 260, 261],
      ["7-7", "Hypoxemia", 262, 262],
      ["7-8", "V/Q Mismatch: Shunt", 263, 264],
      ["7-9", "V/Q Mismatch: Other Causes", 265, 267],
      ["7-10", "Pulmonary Hypertension", 268, 269],
      ["7-11", "Approach to Pulmonary Function Tests", 270, 270],
      ["7-12", "Pulmonary Function Tests", 271, 273],
      ["7-13", "Acute Cough", 274, 276],
      ["7-14", "Chronic Cough", 277, 280],
      ["7-15", "Hemoptysis", 281, 282],
      ["7-16", "Pulmonary Nodules", 283, 284],
      ["7-17", "Pulmonary Vascular Diseases", 285, 286],
      ["7-18", "Pleural Disease", 287, 288],
      ["7-19", "Cavitary Pulmonary Lesion", 289, 292],
    ],
  },
  {
    id: "rheum", prefix: "rhe", name: "Rheumatology", icon: "🦴", chapterNo: 8, pages: [294, 308],
    dir: "rheum",
    sections: [
      ["8-1", "Polyarticular Joint Pain", 294, 295],
      ["8-2", "Chronic Inflammatory Polyarticular Joint Pain", 296, 297],
      ["8-3", "Rheumatologic Serologies", 298, 299],
      ["8-4", "Petechiae", 300, 303],
      ["8-5", "Additional Rheumologic Diagnoses", 304, 305],
      ["8-6", "Progressive Generalized Weakness", 306, 308],
    ],
  },
  {
    id: "derm", prefix: "der", name: "Dermatology", icon: "🧴", chapterNo: 9, pages: [310, 358],
    dir: "derm",
    sections: [
      ["9-1", "Hyperpigmented Macules", 310, 312],
      ["9-2", "Hypopigmented Lesions", 313, 314],
      ["9-3", "Papular Skin Lesions", 315, 316],
      ["9-4", "Flesh-Toned Papular Lesions", 317, 318],
      ["9-5", "Cystic Skin Lesions", 319, 320],
      ["9-6", "Vascular Malformations", 321, 322],
      ["9-7", "Erythroderma", 323, 324],
      ["9-8", "Generalized Erythema", 325, 326],
      ["9-9", "Localized Erythema", 327, 328],
      ["9-10", "Pediatric Rashes", 329, 330],
      ["9-11", "Vesicular Lesions", 331, 333],
      ["9-12", "Bullous Lesions", 334, 335],
      ["9-13", "Pustular Lesions", 336, 337],
      ["9-14", "Lichenified Plaque Lesions", 338, 339],
      ["9-15", "Scaling and Crusted Lesions", 340, 341],
      ["9-16", "Ulcerous Lesions", 342, 343],
      ["9-17", "Nodular Skin Lesions", 344, 345],
      ["9-18", "Skin Necrosis", 346, 347],
      ["9-19", "Genital Lesions", 348, 349],
      ["9-20", "Scalp Pathologies", 350, 351],
      ["9-21", "Oral Lesions", 352, 353],
      ["9-22", "Pruritis", 354, 355],
      ["9-23", "Nail Pathologies", 356, 358],
    ],
  },
  {
    id: "trauma", prefix: "tra", name: "Trauma Surgery", icon: "🚑", chapterNo: 10, pages: [360, 392],
    dir: "trauma",
    sections: [
      ["10-1", "Trauma ABCs", 360, 362],
      ["10-2", "Head Trauma", 363, 364],
      ["10-3", "Shock", 365, 366],
      ["10-4", "Chest Trauma", 367, 369],
      ["10-5", "Abdominal Trauma", 370, 370],
      ["10-6", "Pelvic Injury", 371, 373],
      ["10-7", "Neck Trauma", 374, 375],
      ["10-8", "Extremity Trauma", 376, 377],
      ["10-9", "Burns", 378, 380],
      ["10-10", "Bites and Stings", 381, 382],
      ["10-11", "Toxicology", 383, 384],
      ["10-12", "Major Drug Reactions", 385, 389],
      ["10-13", "Spinal Cord Trauma", 390, 392],
    ],
  },
  {
    id: "periop", prefix: "per", name: "Pre- & Post-Op Care", icon: "🩺", chapterNo: 11, pages: [394, 400],
    dir: "periop",
    sections: [
      ["11-1", "Post-Op Abdominal Distention", 394, 395],
      ["11-2", "Peri-Op Chest Pain", 396, 396],
      ["11-3", "Post-Op Fever", 397, 399],
      ["11-4", "Post-Op Altered Mental Status", 400, 400],
    ],
  },
  {
    id: "gisurg", prefix: "gis", name: "GI Surgery", icon: "🔪", chapterNo: 12, pages: [402, 424],
    dir: "gisurg",
    sections: [
      ["12-1", "Esophagus", 402, 404],
      ["12-2", "Stomach", 405, 407],
      ["12-3", "Small Bowel", 408, 410],
      ["12-4", "Colorectal", 411, 413],
      ["12-5", "Hepatic Disease", 414, 416],
      ["12-6", "Biliary Disease", 417, 419],
      ["12-7", "Pancreas", 420, 421],
      ["12-8", "Hernia", 422, 424],
    ],
  },
  {
    id: "endosurg", prefix: "ens", name: "Endocrine Surgery", icon: "🔬", chapterNo: 13, pages: [426, 430],
    dir: "endosurg",
    sections: [
      ["13-1", "Pancreatic Neuroendocrine Tumors", 426, 427],
      ["13-2", "Adrenals", 428, 429],
      ["13-3", "Parathyroids", 430, 430],
    ],
  },
  {
    id: "uro", prefix: "uro", name: "Urology", icon: "💧", chapterNo: 14, pages: [432, 450],
    dir: "uro",
    sections: [
      ["14-1", "Lower Urinary Tract Symptoms", 432, 432],
      ["14-2", "Lower Urinary Tract Symptoms (Irritative)", 433, 434],
      ["14-3", "Lower Urinary Tract Symptoms (Obstructive)", 435, 436],
      ["14-4", "Retention", 437, 438],
      ["14-5", "Incontinence", 439, 440],
      ["14-6", "Kidney Stone Types", 441, 441],
      ["14-7", "Kidney Stone Management", 442, 442],
      ["14-8", "Urologic Emergencies", 443, 445],
      ["14-9", "Male GU Cancers", 446, 447],
      ["14-10", "Hematuria", 448, 449],
      ["14-11", "Erectile Dysfunction", 450, 450],
    ],
  },
  {
    id: "ent", prefix: "ent", name: "Otolaryngology (ENT)", icon: "👂", chapterNo: 15, pages: [452, 456],
    dir: "ent",
    sections: [
      ["15-1", "ENT: Neck Masses – Lymphadenopathy", 452, 453],
      ["15-2", "ENT: Other Masses", 454, 455],
      ["15-3", "ENT: Emergencies", 456, 456],
    ],
  },
  {
    id: "ortho", prefix: "ort", name: "Orthopedics", icon: "🦿", chapterNo: 16, pages: [458, 478],
    dir: "ortho",
    sections: [
      ["16-1", "Adult Fractures", 458, 459],
      ["16-2", "Knee Injuries", 460, 462],
      ["16-3", "Ankle Injuries", 463, 463],
      ["16-4", "Hand Injuries", 464, 466],
      ["16-5", "Foot Pain", 467, 468],
      ["16-6", "Emergencies", 469, 470],
      ["16-7", "Adult Bone Lesions", 471, 473],
      ["16-8", "Neurovascular Injuries", 474, 478],
    ],
  },
  {
    id: "nsurg", prefix: "nsg", name: "Neurosurgery", icon: "🧠", chapterNo: 17, pages: [480, 494],
    dir: "nsurg",
    sections: [
      ["17-1", "Spinal Disorders", 480, 482],
      ["17-2", "Intracranial Hemorrhage", 483, 485],
      ["17-3", "Intracranial Tumors", 486, 487],
      ["17-4", "Pituitary Disorders", 488, 490],
      ["17-5", "Vascular Occlusive Diseases", 491, 494],
    ],
  },
  {
    id: "vasc", prefix: "vas", name: "Vascular Surgery", icon: "🫀", chapterNo: 18, pages: [496, 500],
    dir: "vasc",
    sections: [
      ["18-1", "Aortic Disease", 496, 497],
      ["18-2", "Peripheral Vascular Disease", 498, 500],
    ],
  },
  {
    id: "breast", prefix: "bre", name: "Breast Surgery", icon: "🎗️", chapterNo: 19, pages: [502, 508],
    dir: "breast",
    sections: [
      ["19-1", "Malignant Breast Masses", 502, 504],
      ["19-2", "Benign Breast Masses", 505, 508],
    ],
  },
  {
    id: "ophtho", prefix: "oph", name: "Ophthalmology", icon: "👁️", chapterNo: 20, pages: [510, 520],
    dir: "ophtho",
    sections: [
      ["20-1", "Adult Ophthalmology", 510, 517],
      ["20-2", "Eye Trauma", 518, 520],
    ],
  },
  {
    id: "tx", prefix: "trn", name: "Transplant", icon: "♻️", chapterNo: 21, pages: [522, 524],
    dir: "tx",
    sections: [
      ["21-1", "Transplant Rejection", 522, 524],
    ],
  },
  {
    id: "anes", prefix: "ane", name: "Anesthesia", icon: "💉", chapterNo: 22, pages: [526, 528],
    dir: "anes",
    sections: [
      ["22-1", "Anesthesia", 526, 528],
    ],
  },
  {
    id: "peds", prefix: "ped", name: "Pediatrics", icon: "🧸", chapterNo: 23, pages: [530, 642],
    dir: "peds",
    sections: [
      ["23-1", "Early Childhood Well-Child Check", 530, 531],
      ["23-2", "Middle Childhood and Adolescent Well-Child Check", 532, 534],
      ["23-3", "Term and Preterm Infant Care", 535, 537],
      ["23-4", "Birth Injuries", 538, 539],
      ["23-5", "Abnormal Newborn Screen", 540, 541],
      ["23-6", "Neonatal Skin Lesions", 542, 544],
      ["23-7", "Birth Defects: Part 1", 545, 546],
      ["23-8", "Birth Defects: Part 2", 547, 548],
      ["23-9", "Birth Defects: Part 3", 549, 550],
      ["23-10", "Neonatal Unconjugated Hyperbilirubinemia", 551, 553],
      ["23-11", "Neonatal Conjugated Hyperbilirubinemia", 554, 555],
      ["23-12", "Neonatal Eye Discharge", 556, 557],
      ["23-13", "Neonatal Respiratory Distress", 558, 561],
      ["23-14", "Neonatal Heart Defects", 562, 566],
      ["23-15", "Neonatal Emesis", 567, 568],
      ["23-16", "Genetic Disorders: Inborn Errors of Metabolism", 569, 570],
      ["23-17", "Genetic Disorders: Aneuploidy", 571, 573],
      ["23-18", "TORCH Infections", 574, 577],
      ["23-19", "Childhood Presentations", 578, 578],
      ["23-20", "Febrile Child: Part 1", 579, 580],
      ["23-21", "Febrile Child: Part 2", 581, 582],
      ["23-22", "Febrile Child: Part 3", 583, 586],
      ["23-23", "Faltering Growth", 587, 587],
      ["23-24", "Abnormal Head Circumference", 588, 589],
      ["23-25", "Bloody Stools", 590, 592],
      ["23-26", "Childhood Respiratory Distress", 593, 595],
      ["23-27", "Childhood Murmurs", 596, 597],
      ["23-28", "Immunologic Disorders: Part 1", 598, 599],
      ["23-29", "Immunologic Disorders: Part 2", 600, 601],
      ["23-30", "Immunologic Disorders: Part 3", 602, 604],
      ["23-31", "Pediatric Solid Tumors", 605, 608],
      ["23-32", "Pediatric Liquid Tumors", 609, 610],
      ["23-33", "Pediatric Ophthalmology", 611, 613],
      ["23-34", "Abnormal Tone", 614, 614],
      ["23-35", "Progressive Muscle Weakness", 615, 616],
      ["23-36", "Abnormal Movements: Seizures", 617, 618],
      ["23-37", "Pediatric Urinary Complaints", 619, 621],
      ["23-38", "Penile Abnormality", 622, 623],
      ["23-39", "Testicular Abnormality", 624, 626],
      ["23-40", "Precocious Puberty", 627, 628],
      ["23-41", "Delayed Puberty", 629, 630],
      ["23-42", "Acute Leg Pain/Limp", 631, 633],
      ["23-43", "Chronic Leg Pain/Limp", 634, 636],
      ["23-44", "Pediatric Upper Extremity Fractures", 637, 638],
      ["23-45", "Pediatric Lower Extremity Fractures", 639, 640],
      ["23-46", "Non-Accidental Trauma", 641, 642],
    ],
  },
  {
    id: 'neuro', prefix: 'neu', name: 'Neurology', icon: '🧠', chapterNo: 26, pages: [716, 773],
    files: ['./chapters/neurology/a', './chapters/neurology/b', './chapters/neurology/c', './chapters/neurology/d',
      './chapters/neurology/e', './chapters/neurology/f', './chapters/neurology/g', './chapters/neurology/h'],
    // The chapter's algorithms, in book order: [id, title, first page, last page].
    sections: [
      ['26-1', 'Weakness/Sensory Loss', 716, 716],
      ['26-2', 'Myopathy/Neuromuscular Junction', 717, 718],
      ['26-3', 'Polyneuropathy', 719, 720],
      ['26-4', 'Myelopathy', 721, 725],
      ['26-5', 'Stroke Syndrome', 726, 729],
      ['26-6', 'Stroke Management', 730, 732],
      ['26-7', 'Coma', 733, 735],
      ['26-8', 'Altered Mental Status', 736, 738],
      ['26-10', 'Dementia', 739, 741],
      ['26-11', 'Neurodegenerative Movement Disorders', 742, 743],
      ['26-12', 'Hyperkinetic Disorders', 744, 745],
      ['26-13', 'Tremor', 746, 747],
      ['26-14', 'Gait', 748, 749],
      ['26-15', 'Secondary Headache', 750, 752],
      ['26-16', 'Brain Tumors', 753, 755],
      ['26-17', 'Primary Headache Disorders', 756, 757],
      ['26-19', 'Dizziness & Vertigo', 758, 760],
      ['26-20', 'Seizures', 761, 762],
      ['26-22', 'Diplopia', 763, 766],
      ['26-23', 'Acute Monocular Vision Loss', 767, 769],
      ['26-24', 'Visual Field Defects', 770, 771],
      ['26-25', 'Chronic Vision Loss', 772, 773],
    ],
  },
  {
    id: 'psych', prefix: 'psy', name: 'Psychiatry', icon: '🧩', chapterNo: 27, pages: [776, 811],
    files: ['./chapters/psychiatry/a', './chapters/psychiatry/b', './chapters/psychiatry/c', './chapters/psychiatry/d',
      './chapters/psychiatry/e', './chapters/psychiatry/f', './chapters/psychiatry/g', './chapters/psychiatry/h'],
    sections: [
      ['27-1', 'Diagnosis of Psychiatric Concerns', 776, 776],
      ['27-2', 'Psychology, Psychodynamic & Behavioral Factors', 777, 778],
      ['27-3', 'Personality Disorders', 779, 780],
      ['27-4', 'Psychotic Disorders', 781, 782],
      ['27-5', 'Antipsychotics', 783, 784],
      ['27-6', 'Psychotropic-Induced Movement Disorders', 785, 786],
      ['27-7', 'Mood Disorders', 787, 788],
      ['27-8', 'Antidepressants', 789, 791],
      ['27-9', 'Mood Stabilizers', 792, 793],
      ['27-10', 'Anxiety Disorders', 794, 795],
      ['27-11', 'Anxiolytics & Hypnotics', 796, 797],
      ['27-12', 'Substance Use Disorders', 798, 799],
      ['27-13', 'Somatoform, Factitious & Related Disorders', 800, 800],
      ['27-14', 'Eating Disorders', 801, 802],
      ['27-15', 'Sleep Disorders', 803, 804],
      ['27-16', 'Sexual & Gender Identity Disorders', 805, 806],
      ['27-17', 'Self-Harm/Suicide', 807, 808],
      ['27-18', 'Pediatric Psychiatry', 809, 809],
      ['27-19', 'Pediatric Psychiatry Presentations', 810, 811],
    ],
  },
  {
    id: 'obgyn', prefix: 'obs', name: 'Obstetrics', icon: '🤰', chapterNo: 24, pages: [644, 680],
    files: ['./chapters/obstetrics/a', './chapters/obstetrics/b', './chapters/obstetrics/c', './chapters/obstetrics/d',
      './chapters/obstetrics/e', './chapters/obstetrics/f', './chapters/obstetrics/g', './chapters/obstetrics/h'],
    sections: [
      ['24-1', 'Vaginal Bleeding in Pregnancy', 644, 645],
      ['24-2', 'Recurrent Pregnancy Loss', 646, 647],
      ['24-3', 'Hypertension in Pregnancy', 648, 649],
      ['24-4', 'Diabetes in Pregnancy', 650, 651],
      ['24-5', 'Anemia in Pregnancy', 652, 653],
      ['24-6', 'Abnormal LFTs in Pregnancy', 654, 655],
      ['24-7', 'Placental Abnormalities', 656, 657],
      ['24-8', 'Intrauterine Growth Restriction', 658, 659],
      ['24-9', 'Macrosomia', 660, 661],
      ['24-10', 'Trophoblastic Disease', 662, 664],
      ['24-11', 'Amniotic Fluid Abnormalities', 665, 666],
      ['24-12', 'Preterm Labor', 667, 668],
      ['24-13', 'Fetal Heart Tracing', 669, 670],
      ['24-14', 'Onset of Labor', 671, 672],
      ['24-15', 'Stages of Labor', 673, 674],
      ['24-16', 'Postpartum Fever', 675, 676],
      ['24-17', 'Postpartum Hemorrhage', 677, 678],
      ['24-18', 'Postpartum Mood Changes', 679, 680],
    ],
  },
  {
    id: 'gyn', prefix: 'gyn', name: 'Gynecology', icon: '🌸', chapterNo: 25, pages: [682, 714],
    files: ['./chapters/gynecology/a', './chapters/gynecology/b', './chapters/gynecology/c', './chapters/gynecology/d',
      './chapters/gynecology/e', './chapters/gynecology/f', './chapters/gynecology/g', './chapters/gynecology/h'],
    sections: [
      ['25-1', 'Acute Pelvic Pain', 682, 683],
      ['25-2', 'Dyspareunia', 684, 685],
      ['25-3', 'Vulvar/Vaginal Cancers', 686, 687],
      ['25-4', 'Vulvar/Vaginal Infections and Inflammation', 688, 689],
      ['25-5', 'Vulvar Dystrophies', 690, 691],
      ['25-6', 'Genital Ulcers', 692, 693],
      ['25-7', 'Abnormal Vaginal Discharge', 694, 695],
      ['25-8', 'Incontinence', 696, 697],
      ['25-9', 'Primary Amenorrhea', 698, 700],
      ['25-10', 'Secondary Amenorrhea', 701, 702],
      ['25-11', 'Dysmenorrhea', 703, 704],
      ['25-12', 'Abnormal Uterine Bleeding', 705, 707],
      ['25-13', 'Adnexal Mass', 708, 709],
      ['25-14', 'Ovarian Cancer', 710, 711],
      ['25-15', 'Cervical Pathology', 712, 714],
    ],
  },
  {
    id: "biostat", prefix: "bio", name: "Biostatistics, Epidemiology & Ethics", icon: "📊", chapterNo: 28, pages: [814, 826],
    dir: "biostat",
    sections: [
      ["28-1", "Biostatistics and Epidemiology", 814, 817],
      ["28-2", "Disease Prevention", 818, 818],
      ["28-3", "Vaccinations", 818, 818],
      ["28-4", "Immunization Schedules", 819, 822],
      ["28-5", "Screening Recommendations", 823, 824],
      ["28-6", "Medical Ethics", 825, 826],
    ],
  },
];

const DIFFS = { E: 'Easy', M: 'Moderate', H: 'Hard' };
const TYPES = [
  'Most likely diagnosis', 'Anatomical localization', 'Initial investigation', 'Confirmatory investigation',
  'Interpretation of results', 'Next best step', 'Initial treatment', 'Subsequent treatment',
  'Contraindication', 'Complication', 'Prognosis', 'Pathophysiology', 'Differentiation',
];

// A chapter lists its batch files, or names a folder under chapters/ whose
// .js files are loaded in name order (a.js, b.js, …). An empty folder is fine.
// FAALGO_ONLY=cardio,gi (check.js while writing) loads just those chapters.
function chapterFiles(ch) {
  const only = process.env.FAALGO_ONLY;
  if (only && !only.split(',').includes(ch.id)) return [];
  if (ch.files) return ch.files;
  const dir = path.join(__dirname, 'chapters', ch.dir);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => path.join(dir, f));
}

function build(ch) {
  const rows = chapterFiles(ch).flatMap(f => require(f));
  return rows.map(q => {
    const sec = ch.sections.find(s => s[0] === q.sec);
    return {
      ...q,
      chapter: ch.id,
      section: sec ? sec[1] : 'Other',
      answer: q.options[0],
      review: q.review || 'draft',
      ref: `${BOOK} · Chapter ${ch.chapterNo} ${ch.name} · ${q.sec} ${sec ? sec[1] : ''} · p. ${q.page}`,
    };
  });
}

const BANKS = Object.fromEntries(CHAPTERS.map(c => [c.id, build(c)]));
const COUNTS = [10, 20, 40, 0];   // 0 = all

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function catalog() {
  return {
    book: BOOK,
    chapters: CHAPTERS.map(c => {
      const bank = BANKS[c.id];
      return {
        id: c.id, prefix: c.prefix, name: c.name, icon: c.icon, chapterNo: c.chapterNo, pages: c.pages, count: bank.length,
        sections: c.sections.map(([id, title]) => ({ id, title, count: bank.filter(q => q.sec === id).length })).filter(s => s.count),
        diffs: Object.keys(DIFFS).map(d => ({ id: d, name: DIFFS[d], count: bank.filter(q => q.diff === d).length })),
      };
    }),
    counts: COUNTS,
  };
}

/** What the browser gets for one question (it marks the answer itself, like FA HY Qs). */
function publicQ(q) {
  const options = shuffle(q.options);
  return {
    id: q.id, sec: q.sec, section: q.section, topic: q.topic, sub: q.sub, concept: q.concept, type: q.type,
    diff: q.diff, diffName: DIFFS[q.diff], page: q.page, stem: q.stem, ask: q.ask, options, correct: options.indexOf(q.answer),
    expl: q.expl, clues: q.clues, path: q.path, inv: q.inv, mgmt: q.mgmt, comp: q.comp, table: q.table,
    hyf: q.hyf, obj: q.obj, flag: q.flag, review: q.review, ref: q.ref,
  };
}

// `ids` narrows the run (the student's rating filter); `unrated` adds every
// question not in `rated`. Sections and difficulties narrow it further.
function run({ chapter, chapters, sections, diffs, count, ids, unrated, rated }) {
  const ch = CHAPTERS.find(c => c.id === chapter);
  const mixed = chapter === 'mixed';
  const sources = mixed
    ? CHAPTERS.filter(c => !chapters?.length || chapters.includes(c.id))
    : ch ? [ch] : [];
  const wantSec = (sections || []).filter(s => ch && ch.sections.some(x => x[0] === s));
  const wantDiff = (diffs || []).filter(d => DIFFS[d]);
  const only = (ids && ids.length) || unrated ? new Set(ids || []) : null;
  const ratedSet = new Set(rated || []);
  const eligible = q => (!wantSec.length || wantSec.includes(q.sec))
    && (!wantDiff.length || wantDiff.includes(q.diff))
    && (!only || only.has(q.id) || (unrated && !ratedSet.has(q.id)));
  const n = COUNTS.includes(Number(count)) ? Number(count) : 20;
  let pools = sources.map(c => shuffle(BANKS[c.id].filter(eligible))).filter(pool => pool.length);
  // Give each eligible chapter a turn before repeating, then mix the final order.
  const picked = [];
  while (pools.length && (!n || picked.length < n)) {
    for (const pool of shuffle(pools)) {
      picked.push(pool.pop());
      if (picked.length === n) break;
    }
    pools = pools.filter(pool => pool.length);
  }
  return (mixed ? shuffle(picked) : picked).map(publicQ);
}

function mount(app, { rateLimit }) {
  app.get('/api/fa-algo/catalog', rateLimit(60, 60000), (req, res) => res.json(catalog()));
  const idList = (v) => (Array.isArray(v) ? v : String(v || '').split(','))
    .map(String).filter(x => /^[a-z]+-\d{2}-\d{2}$/.test(x)).slice(0, 5000);
  const strList = (v) => (Array.isArray(v) ? v : []).map(String).slice(0, 50);
  app.post('/api/fa-algo/run', rateLimit(30, 60000), (req, res) => {
    const b = req.body || {};
    res.json({ questions: run({
      chapter: String(b.chapter || 'neuro'),
      chapters: strList(b.chapters),
      sections: strList(b.sections),
      diffs: strList(b.diffs),
      count: b.count,
      ids: idList(b.ids),
      unrated: b.unrated === true,
      rated: idList(b.rated),
    }) });
  });
}

module.exports = { BOOK, BANKS, CHAPTERS, DIFFS, TYPES, catalog, run, mount };
