/**
 * Past Step 1 · Recall set 10 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (short answer notes, many keyed to pictures), from
 * a large recall compilation. The notes give no exam date.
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

export const RECALL_SET_10 = [
  Q(1, 'Pathology', 'Total anomalous pulmonary venous return: what lets the baby survive?', 'A shunt such as PDA or ASD', ['Closed foramen ovale', 'Pulmonary stenosis', 'Coarctation'], 'Mixing is needed.'),
  Q(2, 'Physiology', 'Main fuel of the heart muscle in the fed and fasting state?', 'Fatty acids', ['Ketones', 'Glucose', 'Amino acids'], 'About 60–90%.'),
  Q(3, 'Biochemistry & Genetics', 'Vitamin B12 deficiency: methylmalonic acid and homocysteine?', 'Both raised', ['Only homocysteine', 'Only MMA', 'Neither'], 'Folate: homocysteine only.'),
  Q(4, 'Pathology', 'Raised telomerase activity suggests?', 'Malignancy', ['Aging', 'Apoptosis', 'Inflammation'], 'Immortal cells.'),
  Q(5, 'Physiology', 'Which hormone slows gastric emptying after a fatty meal?', 'CCK', ['Gastrin', 'Motilin', 'Ghrelin'], 'Also secretin, GIP.'),
  Q(6, 'Immunology', 'Which helper response controls tuberculosis?', 'Th1 (IL-12, IFN-γ)', ['Th2', 'Th17 only', 'Treg'], 'Cell-mediated.'),
  Q(7, 'Pathology', 'Paget disease with new bone pain. Worry?', 'Osteosarcoma', ['Fracture only', 'Gout', 'Metastasis'], 'Secondary sarcoma.'),
  Q(8, 'Microbiology', 'HIV latently resides in?', 'Resting memory CD4 T cells', ['Neutrophils', 'B cells', 'Red cells'], 'Reservoir; replicates in activated cells.'),
  Q(9, 'Pharmacology', 'A new drug first tested in about 50 patients with the disease. Phase?', 'Phase II', ['Phase I', 'Phase III', 'Phase IV'], 'Efficacy and dosing.'),
  Q(10, 'Pathology', 'Melanoma in situ on sun-damaged face of an older person?', 'Lentigo maligna', ['Nodular melanoma', 'Acral lentiginous', 'Seborrheic keratosis'], 'Slow radial growth.'),
  Q(11, 'Pathology', 'Mediators of leukocyte rolling?', 'Selectins (induced by IL-1 and TNF)', ['Integrins', 'ICAM-1', 'PECAM'], 'E- and P-selectin.'),
  Q(12, 'Biochemistry & Genetics', 'Retrograde axonal transport motor?', 'Dynein', ['Kinesin', 'Myosin', 'Actin'], 'Kinesin anterograde.'),
  Q(13, 'Pathology', 'Klinefelter syndrome raises risk of?', 'Type 2 diabetes (and breast cancer)', ['Leukemia', 'Kidney disease', 'Colon cancer'], 'Insulin resistance.'),
  Q(14, 'Biochemistry & Genetics', 'Which channel does CFTR regulate besides itself?', 'Epithelial sodium channel (ENaC)', ['Voltage-gated Ca', 'Nicotinic', 'HCN'], 'More Na absorption in CF airways.'),
  Q(15, 'Pathology', 'ADPKD extrarenal problems?', 'Berry aneurysms and mitral valve prolapse', ['Liver fibrosis only', 'Pancreatic cysts only', 'Lung cysts'], 'ARPKD: liver fibrosis.'),
  Q(16, 'Pathology', 'Which skin cell makes the most cytokines?', 'Keratinocyte', ['Melanocyte', 'Merkel cell', 'Langerhans cell'], 'Most numerous.'),
  Q(17, 'Biochemistry & Genetics', 'Microsatellite instability in a healthy person may be in?', 'Noncoding (spacer) DNA', ['Exons', 'Promoters', 'Mitochondria'], 'No effect.'),
  Q(18, 'Pathology', 'Eye finding that helps screen for familial adenomatous polyposis?', 'Congenital hypertrophy of retinal pigment epithelium', ['Lisch nodules', 'Cherry-red spot', 'Kayser-Fleischer ring'], 'Gardner.'),
  Q(19, 'Pathology', 'Empty sella syndrome may raise?', 'Prolactin (stalk effect)', ['ACTH', 'GH', 'TSH'], 'Less dopamine reaches.'),
  Q(20, 'Microbiology', 'Which virus is linked to multiple sclerosis?', 'EBV', ['HSV', 'CMV', 'JC'], 'Epidemiologic link.'),
  Q(21, 'Pathology', 'Which hormone excess causes osteoporosis?', 'Thyroid hormone (or cortisol)', ['Estrogen', 'Calcitonin', 'Insulin'], 'Bone turnover.'),
  Q(22, 'Pathology', 'ITP returns after splenectomy. Cause?', 'Accessory spleen', ['New antibody', 'Marrow failure', 'Infection'], 'Look for it.'),
  Q(23, 'Microbiology', 'Cryptococcus enzyme that makes melanin?', 'Laccase', ['Urease only', 'Catalase', 'Coagulase'], 'Virulence.'),
  Q(24, 'Anatomy', 'Spinal needle in the midline pierces which ligament between spines?', 'Interspinous ligament', ['Anterior longitudinal', 'Posterior longitudinal', 'Ligamentum nuchae only'], 'Then ligamentum flavum.'),
  Q(25, 'Anatomy', 'Hyperextension (whiplash) tears?', 'Anterior longitudinal ligament', ['Posterior longitudinal', 'Ligamentum flavum', 'Supraspinous'], 'Front of bodies.'),
  Q(26, 'Immunology', 'Which cells attack Aspergillus hyphae?', 'Neutrophils', ['Alveolar macrophages', 'NK cells', 'Eosinophils'], 'Macrophages handle conidia.'),
  Q(27, 'Physiology', 'Immediately after hemorrhage, what maintains volume and BP fastest?', 'Angiotensin II', ['Aldosterone', 'ANP', 'NO'], 'Minutes.'),
  Q(28, 'Behavioral Science', 'Best test to rule out disease when negative?', 'Highest negative predictive value (high sensitivity)', ['Highest specificity', 'Highest PPV', 'Lowest cost'], 'SnNout.'),
  Q(29, 'Pathology', 'Leukoreduced blood lowers transmission of?', 'CMV', ['Hep B', 'HIV', 'Malaria'], 'Lives in WBCs.'),
  Q(30, 'Anatomy', 'Shoulder pain in a sick patient with splenic problem. Cause?', 'Referred pain from the diaphragm (Kehr sign)', ['Rotator cuff', 'Arthritis', 'Nerve root'], 'Phrenic nerve C3–5.'),
  Q(31, 'Biochemistry & Genetics', 'Diarrhea, dementia and photosensitive rash. Deficiency?', 'Niacin (B3)', ['Thiamine', 'Riboflavin', 'B12'], 'Pellagra.'),
  Q(32, 'Behavioral Science', 'P = 0.02 means?', '2% chance of seeing this result if the null hypothesis is true', ['2% chance the result is right', 'Power 98%', '98% beta'], 'Probability of type I error at that cut.'),
  Q(33, 'Pharmacology', 'Atropine-like toxicity with descending paralysis after canned food. Cause?', 'Botulinum toxin', ['Organophosphate', 'Tetanus', 'Curare'], 'Blocks ACh release.'),
  Q(34, 'Microbiology', 'Alcoholic with bad teeth and a cavitating lower lobe abscess. Sputum grows?', 'Normal oral flora (mixed anaerobes)', ['H influenzae', 'Mycoplasma', 'Strep pyogenes'], 'Aspiration.'),
  Q(35, 'Physiology', 'Older man sleeps early and wakes early. Cause?', 'Normal aging', ['Depression', 'Sleep apnea', 'Hypothyroidism'], 'Phase advance.'),
  Q(36, 'Physiology', 'Hormone that declines most with age?', 'Growth hormone', ['FSH', 'LH', 'PTH'], 'Somatopause.'),
  Q(37, 'Microbiology', 'Test HIV in a newborn?', 'HIV PCR', ['ELISA', 'Western blot', 'CD4 count'], 'Maternal IgG confounds.'),
  Q(38, 'Biochemistry & Genetics', 'Healthy parents have two children with the same dominant disease. Mechanism?', 'Germline mosaicism', ['Incomplete penetrance', 'Imprinting', 'Anticipation'], 'Only gametes affected.'),
  Q(39, 'Pathology', 'CLL cells express?', 'Weak surface IgM and CD5, CD23', ['Strong surface Ig', 'CD10', 'TdT'], 'Smudge cells.'),
];
