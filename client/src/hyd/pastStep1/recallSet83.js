/**
 * Past Step 1 · Recall set 83: an undated list of 75 recalls with options (partly damaged in the source), from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer
 * and repeats were left out; answers follow standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why). Choices are shuffled when
 * played. Only append: a question's position is part of its rating id.
 */
const IMG = '/past-step1/recalls/';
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

export const RECALL_SET_83 = [
  Q(1, 'Biochemistry', 'Gout from an activating mutation (PRPP synthetase overactivity) increases which pathway?', 'De novo purine synthesis', ['De novo pyrimidine synthesis', 'Purine salvage', 'Urea cycle'], 'More PRPP drives purine production.'),
  Q(2, 'Pathology', 'Soles show white, wrinkled, sloughing skin with redness between the toes. Occupation?', 'Swimming pool worker (prolonged wet feet)', ['Cowshed worker', 'Nursing home nurse', 'Office worker'], 'Immersion/pitted keratolysis from constant moisture.'),
  Q(3, 'Cardiology', 'Loudest murmur at the 5th intercostal space, midclavicular line, holosystolic. Murmur?', 'Mitral regurgitation', ['Aortic stenosis', 'Pulmonic stenosis', 'Tricuspid regurgitation'], 'Apex = mitral area.'),
  Q(4, 'Cardiology', 'A soft systolic flow murmur in a healthy pregnant woman. Cause?', 'Physiologic (increased blood volume)', ['Mitral regurgitation', 'Aortic stenosis', 'VSD'], 'Increased cardiac output in pregnancy.'),
  Q(5, 'Cardiology', 'Long-standing hypertension with LVH. Extra heart sound?', 'S4', ['S3', 'Opening snap', 'Ejection click'], 'Atrial kick into a stiff ventricle.'),
  Q(6, 'Pharmacology', 'A patient on acetazolamide (carbonic anhydrase inhibitor) is at greatest risk of:', 'Hypokalemia and metabolic acidosis', ['Hyperkalemia', 'Metabolic alkalosis', 'Hypercalcemia'], 'Bicarbonaturia with K+ loss.'),
  Q(8, 'Pathology', 'Colon polyps without FAP; mutation involved in progression:', 'β-catenin pathway (APC/Wnt) then KRAS and p53', ['BRCA1', 'RB1', 'NF1'], 'Adenoma-carcinoma sequence.'),
  Q(9, 'Reproductive', 'Postpartum hemorrhage not controlled by oxytocin required hysterectomy. Most common cause?', 'Uterine atony', ['Placenta accreta', 'Retained placenta', 'Uterine rupture'], 'Atony causes most PPH.'),
  Q(10, 'Anatomy', 'Which artery is at risk during inguinal hernia repair?', 'Inferior epigastric artery', ['Superficial circumflex iliac', 'Femoral artery', 'Obturator artery'], 'Landmark between direct and indirect hernias.'),
  Q(11, 'Anatomy', 'A femoral hernia lies:', 'Medial to the femoral vein', ['Lateral to the femoral artery', 'Above the inguinal ligament', 'Within the femoral sheath lateral compartment'], 'In the femoral canal (NAVEL).'),
  Q(12, 'Behavioral Science', 'A minor with a sports injury needs urgent suturing and parents cannot be reached. Action?', 'Repair the wound without consent', ['Get consent from the coach', 'Wait for parents', 'Call a judge'], 'Emergency exception.'),
  Q(13, 'Behavioral Science', 'An 80-year-old with bruises from falls wants to stay home; his son wants a nursing home. First step?', 'Talk to the patient in private', ['Arrange the nursing home', 'Report to adult protective services', 'Ask the son to decide'], 'Assess for abuse and capacity privately.'),
  Q(14, 'Behavioral Science', 'p > 0.05 means:', 'The result could plausibly be due to chance (not significant)', ['The null hypothesis is false', 'The effect is large', 'Power is high'], 'Fail to reject the null.'),
  Q(15, 'Pathology', 'Pleural plaques and mesothelioma risk factor:', 'Asbestos exposure', ['Smoking alone', 'Silica', 'Coal dust'], 'Pleural plaques are typical.'),
  Q(16, 'Pathology', 'A thymic mass with fatigable weakness. Diagnosis?', 'Myasthenia gravis with thymoma', ['Lambert-Eaton', 'Hodgkin lymphoma', 'Teratoma'], 'Anterior mediastinum.'),
  Q(17, 'Pathology', 'Guillain-Barré mainly affects:', 'Large myelinated peripheral nerve fibers', ['Small unmyelinated fibers', 'Upper motor neurons', 'Dorsal columns'], 'Demyelinating polyneuropathy.'),
  Q(18, 'Pathology', 'Hirschsprung disease results from absent:', 'Enteric ganglion cells (neural crest migration failure)', ['Schwann cells', 'Interstitial cells of Cajal', 'Smooth muscle'], 'Aganglionic distal colon.'),
  Q(19, 'Pathology', 'Achalasia is caused by:', 'Loss of inhibitory neurons in the myenteric plexus', ['Increased ACh secretion', 'Smooth muscle hypertrophy', 'Mucosal ulceration'], 'Loss of NO/VIP neurons.'),
  Q(20, 'Biochemistry', 'A Huntington family where the child is affected earlier than the parent. Explanation?', 'Anticipation', ['Variable expressivity', 'Incomplete penetrance', 'Imprinting'], 'CAG repeat expansion, mostly through fathers.'),
  Q(21, 'Pathology', 'Diabetes with neuropathy and a destroyed joint with loose bodies. Diagnosis?', 'Charcot neuropathic joint', ['Osteoarthritis', 'Gout', 'Septic arthritis'], 'Loss of protective sensation.'),
  Q(22, 'Biochemistry', 'Severe hypertriglyceridemia from defective activation of lipoprotein lipase:', 'Apo C-II deficiency', ['Apo A-I deficiency', 'LDL receptor defect', 'Apo B-100 defect'], 'Type I hyperlipoproteinemia.'),
  Q(23, 'Microbiology', 'Pneumonia in HIV with cysts on silver stain. Organism?', 'Pneumocystis jirovecii', ['Histoplasma', 'Cryptococcus', 'Aspergillus'], 'Treat with TMP-SMX.'),
  Q(24, 'Microbiology', 'IgM anti-HBc positive, other markers negative. Phase?', 'Window period of acute infection', ['Chronic carrier', 'Vaccinated', 'Remote infection'], 'HBsAg gone, anti-HBs not yet.'),
  Q(25, 'Microbiology', 'Azole resistance in Candida results from mutation in:', 'Lanosterol 14α-demethylase', ['β-glucan synthase', 'Squalene epoxidase', 'Thymidylate synthase'], 'ERG11.'),
  Q(26, 'Immunology', 'Anaphylaxis during a first blood transfusion. Cause?', 'IgA deficiency with anti-IgA antibodies', ['ABO mismatch', 'Febrile reaction', 'TRALI'], 'Use washed products.'),
  Q(27, 'Pathology', 'What leaks into the cytoplasm to trigger intrinsic apoptosis?', 'Cytochrome c', ['Bcl-2', 'Fas ligand', 'p53'], 'Activates caspase-9.'),
  Q(28, 'Physiology', 'Eccrine sweat glands are stimulated by:', 'Sympathetic cholinergic fibers (ACh)', ['Adrenaline', 'Parasympathetic fibers', 'Histamine'], 'Muscarinic receptors.'),
  Q(29, 'Pharmacology', 'A drug that raises heart rate and AV conduction but has no effect on ventricular contractility:', 'Muscarinic antagonist (atropine)', ['β1 agonist', 'Digoxin', 'Milrinone'], 'Vagal tone affects nodes, not ventricles.'),
  Q(30, 'Pathology', 'Old scar on the diaphragmatic (inferior) LV wall. Artery?', 'Right coronary artery', ['Left anterior descending', 'Left circumflex only', 'Left main'], 'RCA supplies the inferior wall in most people.'),
  Q(31, 'Pharmacology', 'Main risk of sulfonylureas:', 'Hypoglycemia', ['Lactic acidosis', 'Weight loss', 'UTI'], 'Stimulate insulin release.'),
  Q(32, 'Endocrinology', 'A pregnant woman with hyperthyroidism and exophthalmos. Diagnosis?', 'Graves disease', ['Subacute thyroiditis', 'Toxic adenoma', 'hCG-mediated'], 'Eye signs are Graves-specific.'),
  { ...Q(33, 'Pathology', 'Multiple renal masses with hematuria and hilar lymph nodes. Most likely?', 'Primary renal cell carcinoma with lung metastases', ['Primary lung cancer with renal metastases', 'Wilms tumor', 'Lymphoma'], 'RCC spreads to lung.'), img: IMG + 'x83-33.jpg', imgAlt: 'Kidney tumor histology with cells with clear cytoplasm' },
  Q(34, 'Pharmacology', 'Platelet ADP (P2Y12) receptor blocker:', 'Clopidogrel', ['Aspirin', 'Abciximab', 'Dipyridamole'], 'Note: the recall said adenosine; the target is ADP.'),
  Q(35, 'Anatomy', 'Shoulder pain mainly on internal rotation. Muscle?', 'Subscapularis', ['Supraspinatus', 'Infraspinatus', 'Teres minor'], 'Internal rotator.'),
  Q(36, 'Physiology', 'Prolonged muscle relaxation (tension) results from mutation in:', 'SERCA (sarcoplasmic Ca2+ ATPase)', ['Ryanodine receptor', 'Dystrophin', 'Troponin C'], 'Calcium is not pumped back.'),
  Q(37, 'Pathology', 'Rhomboid positively birefringent crystals. Diagnosis?', 'Pseudogout (calcium pyrophosphate)', ['Gout', 'Septic arthritis', 'RA'], 'Chondrocalcinosis.'),
  Q(38, 'Pathology', 'ANA positive with facial rash and renal disease. Diagnosis?', 'SLE', ['Dermatomyositis', 'Scleroderma', 'Sjögren'], 'Lupus nephritis.'),
  Q(39, 'Pharmacology', 'Zileuton inhibits:', '5-lipoxygenase', ['COX-1', 'Phospholipase A2', 'Leukotriene receptor'], 'Steroids inhibit PLA2; aspirin COX.'),
  Q(40, 'Anatomy', 'Fluent speech, good comprehension, poor repetition. Aphasia?', 'Conduction aphasia', ['Broca', 'Wernicke', 'Global'], 'Arcuate fasciculus.'),
  Q(41, 'Pathology', 'A lump in the upper outer breast of a 56-year-old. Most likely?', 'Breast carcinoma', ['Fibroadenoma', 'Fibrocystic change', 'Lipoma'], 'Age and location.'),
  Q(42, 'Reproductive', 'Theca cells produce which hormone that granulosa cells convert?', 'Androstenedione', ['Estradiol', 'Progesterone', 'Inhibin'], 'Two-cell model.'),
  Q(43, 'Physiology', 'Over the first months after birth, hemoglobin changes mainly by:', 'Switch from γ to β globin synthesis', ['More α than β', 'Liver hemoglobin synthesis', 'Less 2,3-BPG binding'], 'HbF replaced by HbA.'),
  Q(44, 'Behavioral Science', 'Trial in healthy volunteers for toxicity:', 'Phase I', ['Phase II', 'Phase III', 'Phase IV'], 'Safety and dosing.'),
  Q(45, 'Behavioral Science', 'Prevalence of a disease in a community is measured by:', 'Cross-sectional study', ['Cohort', 'Case-control', 'RCT'], 'Snapshot.'),
  Q(46, 'Pathology', 'A two-hit mutation is characteristic of:', 'Tumor suppressor genes', ['Oncogenes', 'Housekeeping genes', 'Mitochondrial genes'], 'Both alleles must be lost.'),
  Q(47, 'Pathology', 'Dermatitis on the neck, diarrhea and dementia. Deficiency?', 'Niacin (pellagra)', ['Riboflavin', 'Thiamine', 'Biotin'], 'Casal necklace.'),
  Q(48, 'Biochemistry', 'Cortisol increases gluconeogenesis by inducing:', 'PEPCK', ['Glucokinase', 'PFK-1', 'Glycogen synthase'], 'Gene induction.'),
  Q(49, 'Biochemistry', 'Galactose-1-phosphate uridyltransferase deficiency: avoid:', 'Galactose and lactose', ['Fructose', 'Sucrose', 'Protein'], 'Lactose contains galactose.'),
  Q(50, 'Anatomy', 'Urinary continence depends on the external sphincter supplied by:', 'Pudendal nerve', ['Pelvic splanchnics', 'Hypogastric nerve', 'Obturator nerve'], 'Somatic voluntary control.'),
  Q(51, 'Pathology', 'Instruments used on a CJD patient\'s brain should be:', 'Discarded or destroyed', ['Autoclaved routinely', 'Washed with alcohol', 'Irradiated'], 'Prions resist sterilization.'),
  Q(52, 'Biochemistry', 'A man founds a new town and spreads Huntington disease to many descendants. Phenomenon?', 'Founder effect', ['Genetic drift alone', 'Heterozygote advantage', 'Anticipation'], 'High prevalence from one ancestor.'),
];
