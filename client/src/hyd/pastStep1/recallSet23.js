/**
 * Past Step 1 · Recall set 23 (undated): questions rebuilt from one student's
 * detailed notes on a Step 1 sitting (about 240 recalls, most with answer
 * choices and the writer's comments), from a large recall compilation. The
 * notes give no exam date.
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

export const RECALL_SET_23 = [
  Q(1, 'Behavioral Science', 'Child with Tourette syndrome (motor and vocal tics). Usual course?', 'Tics tend to improve by adulthood', ['Tics steadily worsen with age', 'Tics stay the same for life', 'The child will always develop OCD'], 'Many improve in late adolescence; OCD and ADHD are common comorbidities, not certainties.'),
  Q(2, 'Anatomy', 'After a stroke, severe pain and allodynia on one side of the body. Structure?', 'Thalamus (VPL)', ['Internal capsule', 'Putamen', 'Cerebellum'], 'Thalamic pain syndrome (Dejerine–Roussy).'),
  Q(3, 'Pathology', 'Hemorrhage within the basal ganglia. Main risk factor?', 'Hypertension', ['Amyloid angiopathy|lobar bleeds', 'AV malformation', 'Anticoagulation only'], 'Charcot–Bouchard microaneurysms of lenticulostriate arteries.'),
  Q(4, 'Pathology', 'Resting tremor, rigidity and shuffling gait. Structure affected?', 'Substantia nigra', ['Caudate', 'Subthalamic nucleus', 'Red nucleus'], 'Parkinson disease.'),
  Q(6, 'Pharmacology', 'Drinking lots of water helps ADPKD by suppressing ADH. Which drug mimics this?', 'Tolvaptan (V2 receptor antagonist)', ['Desmopressin|V2 agonist', 'Spironolactone', 'Furosemide'], 'Slows cyst growth.'),
  Q(7, 'Physiology', 'Cushingoid with hyperpigmentation (pituitary ACTH). ACTH acts through?', 'Cell-surface receptor (Gs → cAMP)', ['Cytosolic receptor', 'Nuclear receptor', 'Tyrosine kinase'], 'MC2R.'),
  Q(8, 'Pharmacology', 'Gout flare after starting which antihypertensive?', 'Thiazide diuretic', ['ACE inhibitor', 'Losartan|lowers urate', 'Amlodipine'], 'Thiazides cause hyperuricemia.'),
  Q(9, 'Pharmacology', 'St John\'s wort induces?', 'CYP3A4', ['CYP2D6', 'CYP1A2', 'CYP2E1'], 'Lowers levels of OCPs, cyclosporine, etc.'),
  Q(10, 'Pathology', 'Multiple myeloma with a stiff, poorly filling heart. Cause?', 'Amyloidosis (AL light chains)', ['Ischemic cardiomyopathy', 'Hemochromatosis', 'Myocarditis'], 'Restrictive cardiomyopathy.'),
  Q(12, 'Pharmacology', 'Why avoid ondansetron in a pregnant woman whose ECG shows a long QT?', 'Ondansetron prolongs QT', ['It is teratogenic', 'It causes hypokalemia', 'It is ineffective'], 'Torsades risk.'),
  Q(13, 'Immunology', 'Flow cytometry shows CD4+CD8+ double-positive cells. Source?', 'Thymus', ['Lymph node', 'Spleen', 'Blood'], 'Only immature thymocytes are double-positive.'),
  Q(14, 'Anatomy', 'Cerebral aqueduct obstructed. Ventricles dilated?', 'Lateral and third ventricles', ['Lateral only', 'Fourth only', 'All four'], 'Fourth stays normal.'),
  Q(15, 'Pathology', 'Relapsing neurologic deficits with oligoclonal bands in CSF. Diagnosis?', 'Multiple sclerosis', ['Guillain–Barré', 'ALS', 'Myasthenia'], 'IgG bands.'),
  Q(16, 'Pharmacology', 'Verapamil blocks which calcium channels?', 'L-type', ['T-type', 'N-type', 'P/Q-type'], 'Cardiac and smooth muscle.'),
  Q(17, 'Pharmacology', 'On clonazepam, drank beer and became stuporous with slow breathing. Interaction?', 'Pharmacodynamic, both acting at GABA-A receptors', ['Pharmacokinetic absorption change', 'Serotonin receptors', 'Dopamine receptors'], 'Additive CNS depression.'),
  Q(18, 'Physiology', 'Why give IV fluids to a 28-week preterm with thin skin under a warmer?', 'Large insensible water loss through thin skin', ['Immature hypothalamus', 'Gut cannot absorb water', 'Low ADH'], 'High surface area and thin skin.'),
  Q(19, 'Pathology', 'Possible complication of transsphenoidal surgery?', 'Diabetes insipidus (excessive thirst) or CSF leak', ['Absent corneal reflex', 'Abducens palsy', 'Pulsating exophthalmos'], 'Posterior pituitary injury.'),
  Q(21, 'Anatomy', 'Posterior approach to the hip cuts the short external rotators. Which tendon is spared?', 'Iliopsoas', ['Obturator internus', 'Piriformis', 'Superior gemellus'], 'Iliopsoas is an anterior hip flexor.'),
  Q(23, 'Microbiology', 'HUS; organism gives white (non-sorbitol-fermenting) colonies on sorbitol MacConkey. Source?', 'Undercooked beef hamburgers', ['Raw shellfish', 'Rice', 'Poultry'], 'E. coli O157:H7.'),
  Q(24, 'Pharmacology', 'Urge incontinence improved after diphenhydramine. Mechanism?', 'Muscarinic blockade relaxing the detrusor', ['H1 blockade', 'α1 blockade', 'β3 agonism'], 'Anticholinergic.'),
  Q(25, 'Pharmacology', 'Infant with congenital hypothyroidism. Treatment?', 'Levothyroxine', ['Iodine', 'PTU', 'Liothyronine only'], 'Prevent intellectual disability.'),
  Q(26, 'Pathology', 'Hypothyroid symptoms months after pregnancy. Diagnosis?', 'Postpartum thyroiditis', ['Graves disease', 'Sheehan', 'Thyroid cancer'], 'Lymphocytic.'),
  Q(27, 'Pathology', 'Painful thyroid after a URI with hyperthyroidism. T3, T4, RAIU?', 'T3 ↑, T4 ↑, RAIU ↓', ['T3 ↑, T4 ↑, RAIU ↑|Graves', 'All low', 'T3 ↓, T4 ↓, RAIU ↑'], 'de Quervain (subacute) thyroiditis leaks stored hormone.'),
  Q(29, 'Pathology', 'Glue-sniffing alcoholic found in ventricular fibrillation. Mechanism?', 'Catecholamine surge on a solvent-sensitized myocardium', ['Re-entry around fibrosis', 'Hyperkalemia', 'Coronary spasm'], 'Sudden sniffing death.'),
  Q(30, 'Anatomy', 'Peritoneal metastases spare a posterior-superior part of the liver. Why?', 'Bare area is not covered by peritoneum (contact with septum transversum)', ['Hepatic bud lies in dorsal mesentery', 'It has no blood supply', 'Caudate lobe is retroperitoneal'], 'Bare area of the liver.'),
  Q(31, 'Anatomy', 'Testicular tumor first spreads to?', 'Para-aortic nodes', ['Superficial inguinal', 'Internal iliac', 'External iliac'], 'Gonadal vessels.'),
  Q(32, 'Anatomy', 'Anal verge tumor spreads to?', 'Superficial inguinal nodes', ['Internal iliac', 'Inferior mesenteric', 'Para-aortic'], 'Below pectinate line.'),
  Q(33, 'Microbiology', 'Anal squamous cell carcinoma organism?', 'HPV', ['EBV', 'CMV', 'HHV-8'], 'Types 16, 18.'),
  Q(34, 'Pathology', 'Pancytopenia, massive splenomegaly, night sweats, teardrop cells. Diagnosis?', 'Primary myelofibrosis', ['CML', 'Aplastic anemia', 'Hairy cell leukemia'], 'Dry tap; JAK2.'),
  Q(35, 'Biochemistry & Genetics', 'Aldolase B deficiency: avoid?', 'Sucrose (and fructose)', ['Maltose', 'Lactose', 'Galactose'], 'Sucrose = glucose + fructose.'),
  Q(36, 'Biochemistry & Genetics', 'Fair skin, intellectual disability, musty odor. Diagnosis?', 'Phenylketonuria', ['Tyrosinemia', 'Alkaptonuria', 'MSUD'], 'Phenylalanine hydroxylase.'),
  Q(37, 'Biochemistry & Genetics', 'Infant with craniofacial anomalies, high VLCFA and pipecolic acid. Organelle?', 'Peroxisome', ['Mitochondria', 'Lysosome', 'Golgi'], 'Zellweger syndrome.'),
  Q(38, 'Biochemistry & Genetics', 'Von Gierke disease acidosis is from?', 'Lactic acid', ['Uric acid', 'Ketones', 'Pyruvate'], 'G6P shunted to lactate.'),
  Q(39, 'Biochemistry & Genetics', 'Exercise pain with no rise in venous lactate. Enzyme?', 'Muscle glycogen phosphorylase', ['Glucose-6-phosphatase', 'Debranching enzyme', 'Acid maltase'], 'McArdle disease.'),
  Q(40, 'Biochemistry & Genetics', 'Myoglobinuria and weakness with prolonged exercise; advised high-carb, low-fat diet. Enzyme?', 'Carnitine palmitoyltransferase II', ['Muscle phosphorylase', 'MCAD', 'Acid maltase'], 'Fatty acids cannot enter mitochondria.'),
  Q(41, 'Biochemistry & Genetics', 'Tendon xanthomas on the ankles. Mutation to test?', 'LDL receptor', ['ApoC-II', 'LPL', 'ApoE'], 'Familial hypercholesterolemia.'),
  Q(42, 'Physiology', 'Housebound elderly woman with a good diet develops bone disease. Deficient?', '25-hydroxycholecalciferol (no sun exposure)', ['Calcium', 'Phosphorus', 'PTH'], 'Vitamin D from skin.'),
  Q(43, 'Pathology', 'Renal failure with high PTH and low calcium. Diagnosis?', 'Secondary hyperparathyroidism', ['Primary', 'Tertiary', 'Hypoparathyroidism'], 'Appropriate response.'),
  Q(44, 'Behavioral Science', 'Event rate 25/1000 with drug vs 15/1000 without. Number needed to harm?', '100', ['10', '40', '1000'], '1 ÷ 0.010.'),
  Q(45, 'Pharmacology', 'Plasma morphine 0.25 mg/L, Vd 300 L, half-life 2 h, taken 4 h ago. Dose taken?', '300 mg', ['75 mg', '150 mg', '600 mg'], 'Now 75 mg in body; two half-lives back → 300 mg.'),
  Q(46, 'Pathology', 'Ovarian mature cystic teratoma karyotype?', 'Normal karyotype (46,XX)', ['ERBB2 mutation', 'PTEN loss', 'BRCA2 mutation'], 'Germ cell origin.'),
  Q(47, 'Physiology', 'Severe kyphoscoliosis ABG?', 'PaO2 ↓, PaCO2 ↑, HCO3 ↑', ['PaO2 ↓, PaCO2 ↓', 'All normal', 'PaCO2 ↓, HCO3 ↓'], 'Chronic hypoventilation.'),
  Q(48, 'Physiology', 'CREST with interstitial lung disease. TLC, RV, compliance?', 'All decreased', ['All increased', 'TLC ↑, compliance ↓', 'RV ↑'], 'Restrictive fibrosis.'),
  Q(49, 'Physiology', 'Radiation fibrosis of lungs. TLC, RV, elastic recoil?', 'TLC ↓, RV ↓, elastic recoil ↑', ['TLC ↑, recoil ↓', 'RV ↑', 'All ↓'], 'Stiff lungs.'),
  Q(50, 'Physiology', 'Pulmonary edema effects?', 'Interstitial fluid ↑, J-receptor firing ↑, compliance ↓', ['Compliance ↑', 'J-receptor ↓', 'Fluid ↓'], 'Dyspnea, rapid shallow breathing.'),
  Q(51, 'Physiology', 'Dull percussion, absent breath sounds, decreased fremitus. Diagnosis?', 'Pleural effusion', ['Pneumothorax|hyperresonant', 'Pneumonia|increased fremitus', 'Pleural scarring'], 'Fluid.'),
  Q(52, 'Pathology', 'Air bronchograms indicate?', 'Alveolar filling around patent bronchi', ['Bronchial obstruction', 'Tracheal disease', 'Vascular disease'], 'Consolidation.'),
  Q(53, 'Pathology', 'Zollinger–Ellison: what is malabsorbed?', 'Fat (acid inactivates pancreatic lipase)', ['Protein', 'Iron', 'Lactose'], 'Steatorrhea.'),
  Q(54, 'Pathology', 'Sudden painful red eye, blurred vision, vomiting after diphenhydramine and pseudoephedrine. Diagnosis?', 'Acute angle-closure glaucoma', ['Conjunctivitis', 'Chalazion', 'Blepharitis'], 'Mydriasis closes the angle.'),
  Q(55, 'Anatomy', 'Double bubble on x-ray. Cause?', 'Failure of duodenal recanalization', ['Vascular accident', 'Hirschsprung', 'Pyloric hypertrophy'], 'Duodenal atresia (Down syndrome).'),
  Q(56, 'Physiology', 'After terminal ileum resection, early complication?', 'Bile salt malabsorption (diarrhea)', ['Dumping syndrome', 'Iron deficiency', 'Gastric ulcer'], 'B12 deficiency comes later.'),
  Q(57, 'Pathology', 'Retinoblastoma gene regulates which transition?', 'G1 → S', ['G2 → M', 'M → G1', 'S → G2'], 'Rb holds E2F.'),
  Q(58, 'Behavioral Science', 'Hospice patient\'s husband fears opioid addiction. Response?', 'Explain the goal now is relieving her pain', ['Remove her from hospice', 'Withhold opioids', 'Use only NSAIDs'], 'Comfort care.'),
  Q(60, 'Physiology', 'pH 7.51, PaCO2 23, HCO3 21. Diagnosis?', 'Respiratory alkalosis', ['Metabolic alkalosis', 'Metabolic acidosis', 'Mixed acidosis'], 'Low CO2 with mild compensation.'),
  Q(61, 'Pharmacology', 'Raises heart rate and systolic BP, lowers diastolic BP. Drug?', 'Isoproterenol', ['Phenylephrine', 'Norepinephrine', 'Epinephrine high dose'], 'β1 + β2.'),
  Q(63, 'Pathology', 'White scar on diaphragmatic (inferior) LV wall. Interpretation?', 'Old infarct in RCA territory', ['New infarct, RCA', 'Old infarct, LAD', 'New infarct, LAD'], 'Inferior wall.'),
  Q(64, 'Microbiology', 'HSV resistant to valacyclovir. Mutated enzyme?', 'Viral thymidine kinase', ['DNA polymerase', 'RNA polymerase', 'Protease'], 'Activates the drug.'),
  Q(66, 'Pharmacology', 'Egg with terminal spine, hematuria after Sahara visit. Treatment?', 'Praziquantel', ['Mebendazole', 'Ivermectin', 'Pyrantel'], 'S. haematobium.'),
  Q(67, 'Pharmacology', 'Planning pregnancy; besides ACE inhibitor, stop?', 'Phenytoin', ['Acetaminophen', 'Folate', 'Levothyroxine'], 'Fetal hydantoin syndrome.'),
  Q(68, 'Microbiology', 'Traveler to Central America with fever, pancytopenia and hepatosplenomegaly. Diagnosis?', 'Visceral leishmaniasis', ['Malaria', 'Chagas', 'Schistosomiasis'], 'Kala-azar.'),
  Q(72, 'Pathology', 'Hematuria with family hearing and eye problems. Finding?', 'Type IV collagen abnormality', ['Thin basement membrane only', 'IgA deposits', 'Anti-GBM'], 'Alport syndrome.'),
  Q(74, 'Pathology', 'HIV cachexia is mediated by?', 'Cytokines (TNF-α)', ['Malabsorption only', 'Thyroid', 'Insulin'], 'Cachectin.'),
  Q(75, 'Behavioral Science', 'Suspected child abuse; father combative. Besides protecting the child?', 'Report to child protective services', ['Contact the mother', 'Confront the father', 'Wait'], 'Mandatory reporting.'),
  Q(76, 'Physiology', 'Astronaut after spaceflight: bone, muscle, urinary calcium?', 'Bone ↓, muscle ↓, urine calcium ↑', ['Bone ↑', 'Muscle ↑', 'Urine calcium ↓'], 'Disuse.'),
  Q(77, 'Physiology', 'Hormone increasing muscle mass and decreasing fat?', 'Growth hormone', ['Cortisol', 'Insulin', 'Thyroid hormone'], 'Anabolic + lipolytic.'),
  Q(78, 'Pathology', 'Liver mass CD45+, cytokeratin−, S100−. Diagnosis?', 'Lymphoma', ['Carcinoma', 'Melanoma', 'Sarcoma'], 'CD45 = leukocyte common antigen.'),
  Q(79, 'Behavioral Science', 'Raise the cut-off for a positive test. FN and FP?', 'FN ↑, FP ↓', ['FN ↓, FP ↑', 'Both ↑', 'Both ↓'], 'Lower sensitivity, higher specificity.'),
  Q(80, 'Behavioral Science', 'Positively skewed distribution: true?', 'Mean is greater than mode', ['Mode greater than median', 'Mean equals mode', 'Median is lowest'], 'Mean > median > mode.'),
  Q(81, 'Immunology', 'Three weeks after marrow transplant: rash, diarrhea, raised LFTs. Mechanism?', 'Donor T cells attack host tissues', ['Host T cells attack graft', 'Preformed recipient antibodies', 'Drug toxicity'], 'GVHD.'),
  Q(82, 'Anatomy', 'Bleeding at the hepatic flexure: ligate right colic and?', 'Middle colic artery', ['Ileocolic', 'Anterior cecal', 'Left colic'], 'Watershed.'),
  Q(83, 'Anatomy', 'Absent ankle reflex from a disc herniation. Level?', 'L5–S1 (S1 root)', ['L4–L5', 'L3–L4', 'C3–C4'], 'Achilles = S1.'),
  Q(84, 'Anatomy', 'Weak dorsiflexion, inversion and eversion. Root?', 'L5', ['L2', 'L4', 'S1'], 'Foot drop.'),
  Q(85, 'Behavioral Science', 'New drug in 100 healthy volunteers. Phase?', 'Phase I', ['Phase II', 'Phase III', 'Phase IV'], 'Safety.'),
  Q(87, 'Pathology', 'Back pain worse standing and walking, relieved by bending forward. Diagnosis?', 'Lumbar spinal stenosis', ['Disc herniation', 'Ankylosing spondylitis', 'Metastasis'], 'Neurogenic claudication.'),
  Q(88, 'Pathology', 'Hepatitis C with arthralgia, purpura and vague symptoms. Diagnosis?', 'Mixed cryoglobulinemia', ['Lupus', 'RA', 'PAN'], 'Immune complexes.'),
  Q(89, 'Pharmacology', 'Drug that treats both HIV and HBV?', 'Lamivudine (also tenofovir)', ['Zidovudine', 'Efavirenz', 'Ribavirin'], 'NRTI.'),
  Q(90, 'Microbiology', 'Breast abscess after nipple piercing; mycobacterium grows in 4 days. Organism?', 'M. fortuitum (rapid grower)', ['M. tuberculosis', 'M. kansasii', 'M. marinum'], 'Rapid growers < 7 days.'),
  Q(91, 'Anatomy', 'Anterior shoulder pain on flexion, tender over the bicipital groove. Muscle?', 'Biceps brachii (long head)', ['Coracobrachialis', 'Brachialis', 'Supraspinatus'], 'Bicipital tendinitis.'),
  Q(93, 'Immunology', 'Transplant patient stops TMP-SMX and gets Pneumocystis. Reason?', 'T-lymphocyte dysfunction from immunosuppressants', ['ADA deficiency', 'Complement deficiency', 'Neutrophil defect'], 'Cyclosporine, steroids.'),
  Q(94, 'Pathology', 'Boy bleeds after dental surgery, epistaxis; sister has menorrhagia. Cause?', 'von Willebrand disease', ['Fibrinogen deficiency', 'Factor V Leiden', 'Prothrombin mutation'], 'Autosomal dominant mucosal bleeding.'),
  Q(95, 'Pathology', 'HDAC inhibitor reduces tumor growth. Mechanism?', 'Increased p21 expression', ['Increased BCL-2', 'Decreased BAX', 'Increased cyclin D'], 'Tumor suppressor re-expressed.'),
  Q(96, 'Biochemistry & Genetics', 'Rotenone blocks complex I; which substrate still drives respiration?', 'Succinate (enters at complex II)', ['Malate', 'Pyruvate', 'Citrate'], 'Bypasses complex I.'),
  Q(99, 'Microbiology', 'Traveler with hepatitis; HAV IgG+, anti-HBs+, HEV IgM+. Cause?', 'Hepatitis E', ['Hepatitis A', 'Hepatitis B', 'Hepatitis C'], 'Vaccinated for A and B.'),
];
