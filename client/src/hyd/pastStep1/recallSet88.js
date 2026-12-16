/**
 * Past Step 1 · Recall set 88: one student's undated list of 168 recalls grouped by subject, with the answer they chose first, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_88 = [
  Q(1, 'Behavioral Science', 'A patient invites her doctor to dinner at her home. Response?', 'Thank her but decline', ['Accept at a restaurant instead', 'Accept once', 'Transfer her care'], 'Maintain boundaries.'),
  Q(2, 'Behavioral Science', 'Parents of a fetus with a trisomy choose to continue the pregnancy. Principle respected?', 'Autonomy', ['Beneficence', 'Justice', 'Nonmaleficence'], 'Informed choice.'),
  Q(3, 'Behavioral Science', 'How do you increase the precision of an estimate (narrow the CI)?', 'Increase sample size', ['Raise alpha', 'Lower power', 'Use a one-tailed test'], 'Smaller standard error.'),
  Q(4, 'Behavioral Science', 'Lowering the PSA cutoff from 5 to 3 ng/mL changes sensitivity and specificity how?', 'Sensitivity up, specificity down', ['Both up', 'Sensitivity down, specificity up', 'No change'], 'More positives.'),
  Q(5, 'Behavioral Science', 'A doctor is paid a fixed amount per patient regardless of visits. System?', 'Capitation', ['Fee-for-service', 'Salary', 'Bundled payment'], 'Per member per month.'),
  Q(6, 'Behavioral Science', 'An 18-year-old diabetic\'s mother secretly reports nonadherence. Best response to the mother?', 'You cannot discuss her care without the daughter\'s consent', ['Share the results', 'Confront the daughter with the mother', 'Ignore the information'], 'Adult confidentiality.'),
  Q(7, 'Behavioral Science', 'A nurse who cycles gets red rash on the backs of her hands. Advice?', 'Apply sunscreen to the hands', ['Wear latex gloves', 'Topical steroid only', 'Stop cycling'], 'Photosensitivity/sunburn.'),
  Q(8, 'Physiology', 'Narcolepsy EEG shows:', 'Decreased REM latency (REM within minutes)', ['Increased N3', 'Absent REM', 'Long sleep latency'], 'Sleep-onset REM periods.'),
  Q(9, 'Behavioral Science', 'A young man with junk food habits has high BP on three readings. First step?', 'Ask whether he is interested in diet and exercise changes', ['Start an antihypertensive', 'Refer to a dietitian without discussion', 'Recheck in a year'], 'Lifestyle first; motivational approach.'),
  Q(10, 'Behavioral Science', 'A child\'s grades are falling; the mother suspects ADHD. First step?', 'Ask about other causes of the decline', ['Start stimulants', 'ADHD workup', 'Refer to psychiatry'], 'Rule out other causes.'),
  Q(11, 'Psychiatry', 'Palpitations and sweating whenever reminded of a friend who died in front of him. Learning type?', 'Classical conditioning', ['Negative reinforcement', 'Operant conditioning', 'Extinction'], 'Paired stimulus.'),
  Q(12, 'Pathology', 'Renal cell carcinoma may cause:', 'Polycythemia (high hemoglobin)', ['Hypoglycemia', 'Hypercalcemia only', 'Thrombocytopenia'], 'Ectopic EPO.'),
  Q(13, 'Pathology', 'Flank pain with hematuria, no casts and no fever. Diagnosis?', 'Ureteral calculus', ['Pyelonephritis', 'Glomerulonephritis', 'Renal cell carcinoma'], 'Colicky pain.'),
  Q(14, 'Pathology', 'A newborn has a hip clunk on abduction. Diagnosis?', 'Developmental dysplasia of the hip', ['Septic arthritis', 'SCFE', 'Legg-Calvé-Perthes'], 'Ortolani sign.'),
  Q(15, 'Anatomy', 'Cleft lip and palate are examples of:', 'Malformation', ['Deformation', 'Disruption', 'Sequence'], 'Intrinsic developmental error.'),
  Q(16, 'Anatomy', 'Palatine tonsil tissue derives from the:', 'Second pharyngeal pouch', ['First pouch', 'Third pouch', 'Second arch'], 'Tonsillar crypts.'),
  Q(17, 'Endocrinology', 'Lactation is prevented during pregnancy mainly by:', 'Progesterone (and estrogen)', ['Oxytocin', 'Prolactin', 'hCG'], 'Falls after delivery.'),
  Q(18, 'Physiology', 'Which shifts the oxygen-hemoglobin curve to the right?', 'Hypercapnia', ['Hypothermia', 'Alkalosis', 'Fetal hemoglobin'], 'CADET.'),
  Q(19, 'Anatomy', 'Maxillary sinusitis drains into the:', 'Middle meatus', ['Inferior meatus', 'Superior meatus', 'Sphenoethmoidal recess'], 'Osteomeatal complex.'),
  Q(20, 'Pathology', 'Mesothelioma in a man who worked in a:', 'Shipyard', ['Coal mine', 'Sandblasting', 'Farm'], 'Asbestos insulation.'),
  Q(21, 'Biochemistry', 'In I-cell disease, which sugar fails to be phosphorylated?', 'Mannose', ['Glucose', 'Galactose', 'Fucose'], 'Mannose-6-phosphate.'),
  Q(22, 'Pathology', 'HPV causes cervical cancer by:', 'Inactivating tumor suppressors (p53, Rb)', ['Activating oncogenes by insertion', 'Mismatch repair loss', 'Telomere shortening'], 'E6 and E7.'),
  Q(23, 'Pathology', 'A family with cerebellar hemangioblastomas and renal cell carcinoma. Gene?', 'VHL', ['TSC1', 'NF2', 'RET'], 'Chromosome 3.'),
  Q(24, 'Biochemistry', 'A 3-nucleotide in-frame deletion causes:', 'Loss of one amino acid', ['Frameshift', 'Premature stop always', 'No change'], 'E.g. ΔF508.'),
  Q(25, 'Biochemistry', 'Self-mutilation, gout and intellectual disability. Enzyme?', 'HGPRT', ['APRT', 'PRPP synthetase', 'Xanthine oxidase'], 'Lesch-Nyhan.'),
  Q(26, 'Biochemistry', 'Very-long-chain fatty acids are oxidized in:', 'Peroxisomes', ['Mitochondria', 'ER', 'Lysosomes'], 'Adrenoleukodystrophy.'),
  Q(27, 'Biochemistry', 'ADPKD with berry aneurysms is a defect in:', 'Polycystin', ['Fibrocystin', 'Nephrin', 'Collagen IV'], 'PKD1/PKD2.'),
  Q(28, 'Biochemistry', 'A father and son share an ADPKD mutation but only the son has renal failure. Phenomenon?', 'Variable expressivity', ['Incomplete penetrance', 'Anticipation', 'Imprinting'], 'Different severity.'),
  Q(29, 'Biochemistry', 'Seizures, lactic acidosis and stroke-like lesions in a child. Cause?', 'Mitochondrial DNA mutation (MELAS)', ['Lysosomal storage', 'Peroxisomal defect', 'Urea cycle defect'], 'Maternal inheritance.'),
  Q(30, 'Biochemistry', 'Cystinuria is a defect in:', 'An amino acid transporter in the PCT', ['Cystine synthesis', 'Cystathionine synthase', 'Lysosomal export'], 'COLA.'),
  Q(31, 'Microbiology', 'Galactosemia predisposes newborns to sepsis with:', 'E. coli', ['GBS', 'Listeria', 'Staph aureus'], 'Classic association.'),
  Q(32, 'Microbiology', 'Salmonella diarrhea in a toddler. Typical exposure?', 'Pet turtle', ['Shelter home', 'Raw fish', 'Hamburger'], 'Reptiles.'),
  Q(33, 'Microbiology', 'Influenza genome:', 'Segmented negative-sense RNA (8 segments)', ['Positive-sense RNA', 'dsDNA', 'Ambisense'], 'Orthomyxovirus.'),
  Q(34, 'Microbiology', 'Which organism forms spores that survive alcohol-based disinfectants but are killed by autoclaving or bleach?', 'Clostridioides difficile', ['HSV', 'MRSA', 'M tuberculosis'], 'Spores need bleach or autoclave.'),
  Q(35, 'Microbiology', 'Toxic shock after nasal packing; the toxin binds:', 'MHC II and TCR β chain outside the groove', ['CD14', 'C3b', 'Ganglioside'], 'Superantigen.'),
  Q(36, 'Immunology', 'Granuloma formation in TB requires macrophage activation by:', 'IFN-γ', ['IL-4', 'IL-10', 'IL-5'], 'Th1 cells.'),
  Q(37, 'Microbiology', 'Profuse rice-water diarrhea after travel to Indonesia. Organism?', 'Vibrio cholerae', ['Shigella', 'ETEC only', 'Giardia'], 'Cholera toxin.'),
  Q(38, 'Microbiology', 'Roundworm (Ascaris) is transmitted by:', 'Ingesting eggs in fecal-contaminated food', ['Skin penetration', 'Mosquito', 'Undercooked pork'], 'Fecal-oral.'),
  Q(39, 'Microbiology', 'Palm/sole rash with generalized lymphadenopathy in a promiscuous man:', 'Treponema pallidum', ['Coxsackie', 'Rickettsia', 'Measles'], 'Secondary syphilis.'),
  Q(40, 'Microbiology', 'On immunosuppression after a transplant, a patient develops a B-cell lymphoma. Virus?', 'EBV (post-transplant lymphoproliferative disorder)', ['CMV', 'HHV-8', 'HTLV-1'], 'Immunosuppression.'),
  Q(41, 'Microbiology', 'Herald patch then a Christmas-tree rash. Next step?', 'Clinical diagnosis; KOH to exclude tinea if unsure', ['Biopsy', 'Antibiotics', 'Steroids'], 'Pityriasis rosea (HHV-6/7 suspected).'),
  Q(42, 'Pathology', 'Anti-smooth muscle antibodies with hepatitis. Diagnosis?', 'Autoimmune hepatitis', ['Hepatitis A', 'Hepatitis B', 'PBC'], 'Young women.'),
  Q(43, 'Immunology', 'Self antigens presented in the thymus lead to:', 'Deletion of self-reactive T cells (negative selection)', ['Positive selection', 'Anergy in periphery', 'Class switching'], 'AIRE.'),
  Q(44, 'Immunology', 'Reactive oxygen species for bacterial killing are produced by:', 'NADPH oxidase', ['SOD', 'Catalase', 'Glutathione peroxidase'], 'Respiratory burst.'),
  Q(45, 'Immunology', 'Most specific test for rheumatoid arthritis:', 'Anti-CCP antibodies', ['Rheumatoid factor', 'ANA', 'ESR'], 'Anti-citrullinated peptide.'),
  Q(46, 'Immunology', 'A 34-year-old with recurrent infections, low immunoglobulins and lymphoma. Diagnosis?', 'Common variable immunodeficiency', ['Bruton agammaglobulinemia', 'SCID', 'Hyper-IgM'], 'Adult onset.'),
  Q(47, 'Physiology', 'Hyperkalemic acidosis with low renin and aldosterone in a diabetic:', 'Hyporeninemic hypoaldosteronism (type 4 RTA)', ['Type 1 RTA', 'Type 2 RTA', 'Primary aldosteronism'], 'Diabetic nephropathy.'),
  Q(48, 'Pathology', 'Why do most pulmonary emboli not cause infarction?', 'Dual blood supply from bronchial arteries', ['Fibrinolysis', 'Collateral veins', 'Small size'], 'About 10% infarct.'),
  Q(49, 'Pathology', 'DVT causing a stroke implies:', 'Patent foramen ovale (paradoxical embolism)', ['Mitral stenosis', 'Atrial fibrillation', 'Carotid plaque'], 'Right-to-left shunt.'),
  Q(50, 'Pathology', 'To keep cultured cells from undergoing apoptosis, add:', 'BCL-2', ['BAX', 'p53', 'Caspase-9'], 'Anti-apoptotic.'),
  Q(51, 'Pathology', 'To let cultured cells divide indefinitely, add:', 'Telomerase', ['p53', 'Rb', 'p21'], 'Prevents senescence.'),
  Q(52, 'Pathology', 'Low Apgar at birth followed by developmental delay. Cause?', 'Perinatal hypoxia', ['Genetic syndrome', 'Congenital infection', 'Hypothyroidism'], 'Hypoxic-ischemic encephalopathy.'),
  Q(53, 'Pathology', 'β-thalassemia major results from:', 'A mutated β-globin gene from each parent', ['One deleted α gene', 'Sickle mutation', 'Four α deletions'], 'Autosomal recessive.'),
  Q(54, 'Cardiology', 'A young woman with palpitations and a midsystolic click. Diagnosis?', 'Mitral valve prolapse', ['Aortic stenosis', 'HCM', 'ASD'], 'Common and benign.'),
  Q(55, 'Pathology', 'Reversible cell swelling is due to:', 'Reduced Na+/K+ ATPase activity', ['Membrane rupture', 'Nuclear fragmentation', 'Lysosome release'], 'ATP depletion.'),
  Q(56, 'Physiology', 'Cystic fibrosis spirometry:', 'Low FEV1/FVC (obstructive)', ['High FEV1', 'Low RV', 'Low FRC'], 'Air trapping raises RV.'),
  Q(57, 'Physiology', 'After parathyroid removal, calcium tablets fail until vitamin D is given because vitamin D:', 'Increases intestinal calcium absorption', ['Decreases bone resorption', 'Increases PTH', 'Increases renal calcium loss'], 'Calcitriol needed.'),
  Q(58, 'Pathology', 'After bariatric surgery, kidney stones are usually:', 'Calcium oxalate', ['Uric acid', 'Struvite', 'Cystine'], 'Enteric hyperoxaluria.'),
  Q(59, 'Pathology', 'Gout inflammation is caused by:', 'Neutrophil phagocytosis of urate crystals and enzyme release', ['Immune complexes', 'T cells', 'Mast cells'], 'NLRP3 inflammasome, IL-1.'),
  Q(60, 'Biochemistry', 'A 4-month-old with recurrent nonketotic hypoglycemia corrected by glucose or glucagon. Cause?', 'Hyperinsulinism', ['Glucose-6-phosphatase deficiency', 'MCAD deficiency', 'Glycogen synthase deficiency'], 'Glucagon response shows stored glycogen; insulin blocks ketosis.'),
  Q(61, 'Pathology', 'Multiple gastric and duodenal ulcers, H. pylori negative. Next test?', 'Fasting gastrin level (then imaging)', ['Repeat H pylori testing', 'Colonoscopy', 'Barium swallow'], 'Suspect gastrinoma.'),
  Q(62, 'Pathology', 'RUQ pain with positive Murphy sign. First imaging?', 'Ultrasound', ['CT', 'HIDA scan', 'ERCP'], 'Cholecystitis.'),
  Q(63, 'Pathology', 'Skin plaques with cerebriform lymphocytes:', 'Mycosis fungoides', ['Psoriasis', 'Eczema', 'Hodgkin'], 'Cutaneous T-cell lymphoma.'),
  Q(64, 'Pathology', 'An elderly farmer with macrocytic anemia and low platelets. Diagnosis?', 'Myelodysplastic syndrome', ['B12 deficiency', 'Aplastic anemia', 'CML'], 'Pesticide/benzene exposure.'),
  Q(65, 'Pathology', 'Tumor invasion is helped by loss of:', 'E-cadherin', ['Integrins', 'MMPs', 'VEGF'], 'Cells detach.'),
  Q(66, 'Pathology', 'Lung cancer with keratin pearls also causes:', 'Hypercalcemia with stones and constipation', ['Hyponatremia', 'Cushing syndrome', 'Lambert-Eaton'], 'PTHrP.'),
  Q(67, 'Anatomy', 'Splenic bleeding from trauma; embolize by cannulating the:', 'Celiac trunk (to the splenic artery)', ['Superior mesenteric artery', 'Common hepatic artery', 'Left renal artery'], 'Splenic artery branch.'),
  Q(68, 'Anatomy', 'Bleeding at the proximal lesser curvature/esophageal varices; ligate the:', 'Left gastric artery', ['Right gastric artery', 'Short gastric arteries', 'Gastroduodenal artery'], 'Supplies the lesser curvature.'),
  Q(69, 'Anatomy', 'Chemoembolization of a left lobe HCC goes through the:', 'Left hepatic artery', ['Portal vein', 'Right hepatic artery', 'Hepatic vein'], 'Tumors are arterial-fed.'),
  Q(70, 'Psychiatry', 'An HIV patient with fluctuating consciousness and hallucinations. Diagnosis?', 'Delirium', ['HIV dementia', 'Schizophrenia', 'Depression'], 'Acute, fluctuating attention.'),
  Q(71, 'Pharmacology', 'Tourette syndrome drug:', 'Haloperidol (or α2 agonists)', ['Methylphenidate', 'Fluoxetine', 'Lithium'], 'D2 blockade.'),
  Q(72, 'Pathology', 'Painless palm and sole lesions in subacute endocarditis (Janeway lesions) are due to:', 'Septic microemboli', ['Immune complexes', 'Vasculitis', 'Thrombocytopenia'], 'Osler nodes are painful immune complexes.'),
  Q(73, 'Pathology', 'Saddle nose, hemoptysis and lung nodules. Test?', 'c-ANCA (PR3)', ['p-ANCA', 'Anti-GBM', 'ANA'], 'GPA.'),
  Q(74, 'Anatomy', 'Bilateral internuclear ophthalmoplegia in a young adult suggests:', 'Multiple sclerosis', ['Stroke', 'Myasthenia', 'Diabetes'], 'MLF demyelination.'),
  Q(75, 'Anatomy', 'Repair of a tracheoesophageal fistula risks injury to the:', 'Recurrent laryngeal nerve', ['Phrenic nerve', 'Vagal trunk', 'Thoracic duct'], 'Runs in the tracheoesophageal groove.'),
  Q(76, 'Anatomy', 'A left varicocele from renal cell carcinoma is due to obstruction of the:', 'Left renal vein', ['Renal artery', 'IVC', 'Testicular artery'], 'Left gonadal vein drains there.'),
  Q(77, 'Pathology', 'Most common site of colonic diverticula:', 'Sigmoid colon', ['Cecum', 'Transverse colon', 'Rectum'], 'High pressure.'),
  Q(78, 'Pathology', 'A pertechnetate scan detects Meckel diverticulum through:', 'Ectopic gastric mucosa', ['Pancreatic tissue', 'Bleeding', 'Lymphoid tissue'], 'Takes up technetium.'),
  Q(79, 'Pathology', 'Multiple myeloma: test for light chains?', 'Urine protein electrophoresis', ['Total urinary protein', 'Urine culture', 'Dipstick'], 'Bence Jones.'),
  Q(80, 'Pathology', 'Osteosarcoma in older adults is predisposed by:', 'Paget disease of bone', ['Osteoporosis', 'Osteomalacia', 'Gout'], 'Secondary osteosarcoma.'),
  Q(81, 'Pathology', 'Tense bullae with separation between:', 'Basal layer and basement membrane', ['Spinous cells', 'Granular layer', 'Stratum corneum'], 'Bullous pemphigoid (hemidesmosomes).'),
  Q(82, 'Anatomy', 'A lesion of the left solitary nucleus causes:', 'Loss of taste on the left', ['Left facial paralysis', 'Dysphagia', 'Hearing loss'], 'Gustatory nucleus.'),
  Q(83, 'Pathology', 'Parkinson disease shows:', 'Lewy bodies and loss of dopaminergic neurons', ['Neurofibrillary tangles', 'Pick bodies', 'Negri bodies'], 'Substantia nigra.'),
  Q(84, 'Anatomy', 'Right MCA occlusion causes:', 'Left arm and face weakness', ['Aphasia', 'Right leg weakness', 'Visual neglect of the right'], 'Contralateral deficits.'),
  Q(85, 'Anatomy', 'T2 signal in the posterior spinal cord damages:', 'Dorsal columns', ['Spinothalamic tracts', 'Corticospinal tracts', 'Anterior horns'], 'B12 deficiency, tabes.'),
  Q(86, 'Anatomy', 'A hamstring pull avulses the:', 'Ischial tuberosity', ['ASIS', 'AIIS', 'Greater trochanter'], 'Hamstring origin.'),
  Q(87, 'Anatomy', 'A pop during a basketball layup, then cannot stand on toes:', 'Achilles tendon rupture', ['ACL tear', 'Meniscal tear', 'Patellar tendon rupture'], 'Plantarflexion lost.'),
  Q(88, 'Pharmacology', 'Drug-induced lupus is classically from:', 'Hydralazine', ['Lisinopril', 'Amlodipine', 'Metoprolol'], 'Also procainamide, isoniazid.'),
  Q(89, 'Pharmacology', 'Plague treated with a protein synthesis inhibitor:', 'Streptomycin (or gentamicin)', ['Penicillin', 'Vancomycin', 'Ciprofloxacin'], 'Aminoglycoside.'),
  Q(90, 'Pharmacology', 'Terbinafine for tinea pedis inhibits:', 'Squalene epoxidase', ['Chitin synthase', '14α-demethylase', 'β-glucan synthase'], 'Ergosterol synthesis.'),
  Q(91, 'Pharmacology', 'Osteoporosis drug with least DVT risk:', 'Bisphosphonate', ['SERM', 'Estrogen', 'Progesterone'], 'Raloxifene and estrogen raise VTE.'),
  Q(92, 'Pharmacology', 'Long-term oral anticoagulant that inhibits vitamin K epoxide reductase:', 'Warfarin', ['Heparin', 'Dabigatran', 'Rivaroxaban'], 'VKORC1.'),
  Q(93, 'Pharmacology', 'A non-β-agonist bronchodilator acting on a GPCR:', 'Ipratropium/tiotropium (muscarinic antagonist)', ['Theophylline', 'Montelukast', 'Cromolyn'], 'M3 receptors.'),
  Q(94, 'Pharmacology', 'Autonomic symptoms of opioid withdrawal are relieved by:', 'Clonidine', ['Naloxone', 'Haloperidol', 'Diazepam'], 'α2 agonist.'),
  Q(95, 'Pharmacology', 'Pinpoint pupils, RR 4/min. Drug?', 'Naloxone', ['Flumazenil', 'Physostigmine', 'Atropine'], 'Opioid overdose.'),
  Q(96, 'Pharmacology', 'A child drinks liquid in the garage and is given dimercaprol. Poison?', 'Mercury (or arsenic)', ['Ethylene glycol', 'Methanol', 'Cyanide'], 'Chelator.'),
  Q(97, 'Pharmacology', 'Mucosal blisters and skin sloughing after sulfamethoxazole:', 'Stevens-Johnson syndrome', ['Serum sickness', 'Urticaria', 'Fixed drug eruption'], 'Sulfa drugs.'),
  Q(98, 'Pharmacology', 'Antineoplastic causing pulmonary fibrosis:', 'Bleomycin', ['Vincristine', 'Cisplatin', 'Doxorubicin'], 'Also busulfan.'),
  Q(99, 'Pharmacology', 'During methotrexate therapy, monitor:', 'Liver function (and CBC)', ['Thyroid', 'Hearing', 'Cardiac function'], 'Hepatotoxicity.'),
];
