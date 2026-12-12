/**
 * Past Step 1 · November 2015: questions rebuilt from one student's
 * notes on a Step 1 sitting in Miami at Thanksgiving, November 2015 (only
 * the questions that were new to the writer), from a large recall compilation.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the notes. Choices are shuffled when played. Only append: a
 * question's position is part of its rating id.
 */
// A wrong choice written "choice|reason" adds "Not choice: reason." to the explanation.
const Q = (n, s, q, answer, wrong, why) => {
  const o = [answer];
  const notes = [];
  for (const w of wrong) {
    const [text, reason] = w.split('|');
    o.push(text);
    if (reason) notes.push(`Not ${text}: ${reason}`);
  }
  return { n, s, q, o, a: 0, why: [why, ...notes].join(' ') };
};

export const RECALLS_2015_NOV = [
  Q(1, 'Anatomy', 'Hamstring tear; after bracing the muscles waste. The nerve to the hamstrings runs near?', 'Ischial tuberosity (sciatic nerve)', ['Linea aspera', 'Posterior superior iliac spine', 'Greater trochanter'], 'Tibial part of the sciatic nerve supplies the hamstrings, which arise from the ischial tuberosity.'),
  Q(3, 'Microbiology', 'A 1-month-old with pneumonia grows gram-positive, catalase-positive, coagulase-negative cocci in clusters. Interpretation?', 'Staphylococcus epidermidis contaminant', ['S epidermidis pathogen', 'S aureus', 'S saprophyticus'], 'Skin flora; usually a contaminant without a line or device.'),
  Q(4, 'Pathology', 'Painful periods and infertility; biopsy shows endometrial glands and stroma outside the uterus. Diagnosis?', 'Endometriosis', ['Cystadenoma', 'Adenomyosis', 'Leiomyoma'], 'Chocolate cysts.'),
  Q(5, 'Biochemistry & Genetics', 'Eating raw eggs causes deficiency of which cofactor for carboxylases?', 'Biotin', ['Thiamine', 'Pyridoxine', 'Lipoic acid'], 'Avidin binds biotin.'),
  Q(6, 'Behavioral Science', 'A new antihypertensive worked in animals. First human trial enrolls?', 'Healthy volunteers', ['Mild hypertensives', 'Resistant hypertensives', 'Children'], 'Phase I: safety and pharmacokinetics.'),
  Q(7, 'Pharmacology', 'AIDS with CD4 100. Which drug prevents Pneumocystis?', 'TMP-SMX', ['Interferon-γ', 'Interferon-β', 'Ribavirin'], 'CD4 below 200.'),
  Q(8, 'Pathology', 'Osteogenesis imperfecta is associated with?', 'Hearing loss', ['Lens dislocation', 'Kidney cysts', 'Aortic dissection'], 'Ossicle fractures; blue sclerae.'),
  Q(9, 'Biochemistry & Genetics', 'High LDL with normal LDL receptors; transferrin receptor uptake is also normal. Defect?', 'Apo B-100 (receptor ligand)', ['Clathrin light chain', 'Apo E', 'Clathrin heavy chain'], 'Familial defective apo B. (The writer chose clathrin, but a clathrin defect would also block transferrin uptake.)'),
  Q(10, 'Pharmacology', 'A drug raises systolic, diastolic and mean BP and TPR while heart rate falls. Drug?', 'Norepinephrine', ['Dopamine', 'Propranolol', 'Dobutamine'], 'α1 constriction, reflex bradycardia.'),
  Q(11, 'Pharmacology', 'Infusion 100 mg/h gives a steady state of 50 mg/L. Clearance?', '2 L/h', ['0.5 L/h', '50 L/h', '5 L/h'], 'CL = rate ÷ Css.'),
  Q(13, 'Pharmacology', 'Parkinsonism from a hiccup drug (chlorpromazine) is treated with benztropine. Mechanism?', 'Dopamine blockade balanced by a muscarinic antagonist', ['Dopamine agonist', 'Serotonin blocker', 'Muscarinic agonist'], 'Restores DA/ACh balance.'),
  Q(14, 'Physiology', 'A positive inotrope shifts the cardiac-vascular function point to?', 'Higher cardiac output, lower right atrial pressure', ['Lower output', 'Higher pressure', 'No change'], 'Cardiac curve rises.'),
  Q(15, 'Pathology', 'What raises ESR in giant cell arteritis?', 'Fibrinogen (acute phase proteins)', ['Leukotrienes', 'Albumin', 'IgE'], 'Rouleaux.'),
  Q(16, 'Physiology', 'Cord transection at C6: venous blood volume?', 'Increases (loss of sympathetic tone)', ['Decreases', 'Unchanged', 'Falls then rises'], 'Neurogenic shock; venous pooling.'),
  Q(17, 'Pathology', 'Risk factor for adult osteosarcoma?', 'Paget disease of bone', ['Osteoporosis', 'Gout', 'Rickets'], 'Also radiation, RB.'),
  Q(19, 'Pharmacology', 'Which drug raises lithium levels?', 'Thiazide diuretic', ['α blocker', 'β blocker', 'Clonidine'], 'Proximal reabsorption.'),
  Q(20, 'Pathology', 'Painless testicular mass in a young man with normal AFP. Likely?', 'Seminoma', ['Yolk sac', 'Choriocarcinoma', 'Leydig tumor'], 'Most common.'),
  Q(22, 'Anatomy', 'Bleeding ulcer high on the lesser curvature. Artery?', 'Left gastric', ['Short gastric', 'Gastroduodenal', 'Right gastroepiploic'], 'Along the lesser curve.'),
  Q(23, 'Pharmacology', 'A child drinks antifreeze from the garage. Crystals in urine?', 'Calcium oxalate', ['Uric acid', 'Cystine', 'Struvite'], 'Ethylene glycol; give fomepizole.'),
  Q(24, 'Pathology', 'Regurgitation of old food and bad breath in an older woman. Where?', 'Upper esophagus (Zenker diverticulum)', ['Mid esophagus', 'Lower esophagus', 'Stomach'], 'Killian triangle.'),
  Q(25, 'Pathology', 'Spherocytosis with Howell-Jolly bodies. What normally removes them?', 'Spleen', ['Liver', 'Bone marrow', 'Kidney'], 'After splenectomy.'),
  Q(26, 'Pharmacology', 'Drug that blocks neutrophil chemotaxis by leukotriene B4 targets?', 'Lipoxygenase', ['COX-1', 'COX-2', 'Phospholipase A2'], 'Zileuton.'),
  Q(27, 'Pathology', 'Normal function of tau protein?', 'Stabilizes microtubules for axonal transport', ['Myelin', 'Synaptic release', 'DNA repair'], 'Hyperphosphorylated in Alzheimer.'),
  Q(28, 'Anatomy', 'Aortic dissection blocking a branch near T8–L1 causes cord infarction. Artery?', 'Artery of Adamkiewicz', ['Vertebral', 'Posterior spinal', 'Intercostal at T2'], 'Anterior spinal supply.'),
  Q(29, 'Pathology', 'Loss of vibration and position sense. Tract?', 'Dorsal columns', ['Spinothalamic', 'Corticospinal', 'Spinocerebellar'], 'B12, tabes.'),
  Q(30, 'Pathology', 'Bilateral internuclear ophthalmoplegia in a young adult. Cause?', 'Multiple sclerosis', ['Stroke', 'Tumor', 'Myasthenia'], 'MLF.'),
  Q(31, 'Pathology', 'Older woman with bilateral conductive hearing loss. Likely?', 'Otosclerosis', ['Presbycusis', 'Acoustic neuroma', 'Meniere'], 'Stapes fixation.'),
  Q(32, 'Pharmacology', 'Diabetic neuropathic pain: drug?', 'Gabapentin', ['Morphine', 'Aspirin', 'Propranolol'], 'Or duloxetine.'),
];
