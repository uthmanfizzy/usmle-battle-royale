/**
 * Past Step 1 · Recall set 92: the "Peroxisome-pride" list of about 200 recalls, many marked as repeats from a well-known question set, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer,
 * image-only items and repeats were left out; answers follow standard Step 1
 * teaching.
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

export const RECALL_SET_92 = [
  Q(1, 'Pathology', 'Months on a CYP-inducing drug. Hepatocytes show:', 'Hypertrophy (proliferation) of smooth ER', ['SER hypoplasia', 'RER loss', 'Mitochondrial swelling'], 'More drug-metabolizing enzymes.'),
  Q(2, 'Immunology', 'Selective IgA deficiency predisposes to:', 'Giardiasis', ['Candidiasis', 'Pneumocystis', 'Neisseria'], 'Mucosal defense.'),
  Q(3, 'Biochemistry', 'Coarse facies with inclusion-filled cells (I-cell disease). Which organelle\'s enzymes are mistargeted?', 'Lysosome', ['Peroxisome', 'Mitochondrion', 'ER'], 'No mannose-6-phosphate.'),
  Q(4, 'Pathology', 'Bilateral hydronephrosis with fibrous tissue encasing the ureters:', 'Retroperitoneal fibrosis', ['Kidney stones', 'BPH', 'Posterior urethral valves'], 'Medial ureteral deviation.'),
  Q(5, 'Cardiology', 'Carotid pulse alternates strong and weak beats:', 'Pulsus alternans (severe LV failure)', ['Pulsus paradoxus', 'Pulsus parvus', 'Bisferiens pulse'], 'Poor LV function.'),
  Q(6, 'Anatomy', 'A positive Babinski sign is normal in infants because of:', 'Incomplete myelination of corticospinal tracts', ['Peripheral nerve immaturity', 'Spinal shock', 'Muscle weakness'], 'Disappears by ~1 year.'),
  Q(7, 'Pathology', 'An immigrant from Papua New Guinea with tremor, ataxia and laughter episodes. Mechanism?', 'Altered protein conformation (prion; kuru)', ['Genetic repeat expansion', 'Viral infection', 'Autoimmunity'], 'Ritual cannibalism.'),
  Q(8, 'Physiology', 'Inhibiting Na+/K+ ATPase increases intracellular:', 'Sodium and calcium', ['Potassium', 'Magnesium', 'pH'], 'Reduced NCX.'),
  Q(9, 'Anatomy', 'Lymphatic vessels derive from:', 'Mesoderm', ['Ectoderm', 'Endoderm', 'Neural crest'], 'Endothelial.'),
  Q(10, 'Pathology', 'Months of epigastric pain unresponsive to PPI. First test?', 'Serum gastrin', ['Endoscopy', 'Secretin test first', 'Serum calcium'], 'Gastrinoma screen.'),
  Q(11, 'Microbiology', 'A woman thought to have sarcoidosis worsens on steroids; broad-based budding yeast is found. Fungal cell walls contain:', 'Glucans and chitin', ['Peptidoglycan', 'Ergosterol', 'Mycolic acids'], 'Ergosterol is in the membrane.'),
  Q(12, 'Microbiology', 'Blastomycosis patients most likely live in:', 'Wisconsin (Great Lakes / Mississippi-Ohio)', ['Arizona', 'California', 'Colombia'], 'Endemic area.'),
  Q(13, 'Pharmacology', 'Gray, hypotensive infant on chloramphenicol. Cause?', 'Deficient UDP-glucuronyltransferase', ['G6PD deficiency', 'Renal immaturity', 'CYP3A4 induction'], 'Gray baby syndrome.'),
  Q(14, 'Cardiology', 'VSD repair can damage the:', 'AV conduction system (bundle of His)', ['Mitral valve', 'Pulmonary valve', 'SA node'], 'Runs along the septum.'),
  Q(15, 'Pathology', 'Renal cell carcinoma arises from:', 'Proximal tubule cells', ['Collecting duct', 'Loop of Henle', 'Glomerulus'], 'Clear cell.'),
  Q(16, 'Pharmacology', 'Sildenafil works by:', 'Increasing cGMP (PDE5 inhibition)', ['Increasing cAMP', 'Blocking α1', 'NO donation'], 'Vasodilation.'),
  { ...Q(17, 'Pathology', 'Tall young man with sudden dyspnea and raised JVP:', 'Ruptured apical bleb (tension pneumothorax)', ['PE', 'MI', 'Asthma'], 'Spontaneous.'), img: IMG + 'x92-17.jpg', imgAlt: 'Chest x-ray with a collapsed lung and a hyperlucent hemithorax' },
  Q(18, 'Pathology', 'Young smoker with cold painful fingers that gloves don\'t help:', 'Thromboangiitis obliterans (Buerger)', ['Raynaud disease', 'Scleroderma', 'Atherosclerosis'], 'Stop smoking.'),
  Q(19, 'Immunology', 'Chronic granulomatous disease reduces production of:', 'Superoxide (NADPH oxidase)', ['Myeloperoxidase', 'Lysozyme', 'Catalase'], 'Respiratory burst.'),
  Q(20, 'Pharmacology', 'Warfarin plus aspirin greatly increases bleeding by:', 'Pharmacodynamic synergism', ['CYP inhibition', 'Protein binding displacement only', 'Antagonism'], 'Different hemostatic targets.'),
  Q(21, 'Pharmacology', 'A woman treated for PMR/GCA has falling ESR but new proximal leg weakness. Cause?', 'Corticosteroid myopathy', ['Disease progression', 'Neurodegeneration', 'Stroke'], 'Medication effect.'),
  Q(22, 'Anatomy', 'Retrograde axonal transport uses:', 'Dynein', ['Kinesin', 'Actin', 'Tubulin alone'], 'Toward the cell body.'),
  Q(23, 'Biochemistry', 'Newborn with cardiomyopathy and myopathy from a tafazzin mutation. Protein function?', 'Acyltransferase (cardiolipin remodeling)', ['Kinase', 'Transporter', 'Protease'], 'Barth syndrome.'),
  Q(24, 'Immunology', 'A selectin mutation impairs which step?', 'Rolling', ['Tight adhesion', 'Transmigration', 'Phagocytosis'], 'First step.'),
  Q(25, 'Pathology', 'Girl with fatigue worsening with exercise and new dysphagia:', 'Myasthenia gravis', ['Multiple sclerosis', 'Polymyositis', 'ALS'], 'Fatigable weakness.'),
  Q(26, 'Endocrinology', 'A 9-year-old African American girl at Tanner 2:', 'Normal', ['Precocious puberty', 'Delayed puberty', 'Needs MRI'], 'Onset 8-13.'),
  Q(27, 'Physiology', 'Pulmonary embolism with tachypnea and raised pH. Driver?', 'J receptor (and hypoxemia) stimulation', ['Hypercarbia', 'Metabolic alkalosis', 'Anxiety only'], 'Respiratory alkalosis.'),
  Q(28, 'Endocrinology', 'Raised 17-hydroxyprogesterone:', '21-hydroxylase deficiency', ['11β-hydroxylase deficiency', '17α-hydroxylase deficiency', '3β-HSD deficiency'], 'Classic CAH.'),
  Q(29, 'Anatomy', 'Deviation of the mouth after a gland operation:', 'Facial nerve injury in parotidectomy', ['Submandibular duct injury', 'Hypoglossal injury', 'Trigeminal injury'], 'Runs through parotid.'),
  Q(30, 'Anatomy', 'Surgical access to the lesser sac is through the:', 'Gastrocolic ligament', ['Falciform ligament', 'Hepatoduodenal ligament', 'Phrenicocolic ligament'], 'Greater omentum.'),
  Q(31, 'Pathology', 'Bilious vomiting and no stool in a newborn with abnormal bowel position:', 'Malrotation with volvulus', ['Pyloric stenosis', 'Hirschsprung', 'Meconium ileus'], 'Ladd bands.'),
  Q(32, 'Anatomy', 'Positive posterior drawer test:', 'Posterior cruciate ligament tear', ['ACL', 'MCL', 'Medial meniscus'], 'Tibia sags back.'),
  Q(33, 'Pathology', 'Sudden severe headache during exercise in an older man:', 'Ruptured berry aneurysm (subarachnoid hemorrhage)', ['Hypertensive bleed', 'Migraine', 'Subdural hematoma'], 'Arterial wall defect.'),
  { ...Q(34, 'Pharmacology', 'Viridans streptococcal endocarditis treatment:', 'Penicillin G or ceftriaxone', ['Vancomycin plus gentamicin first-line', 'Metronidazole', 'Ciprofloxacin'], 'Susceptible strains.'), img: IMG + 'x92-34.jpg', imgAlt: 'Heart valve with large irregular vegetations' },
  Q(35, 'Microbiology', 'Meningitis in a transplant patient with tumbling motility. Virulence factor?', 'Listeriolysin O', ['Protein A', 'Exotoxin A', 'IgA protease'], 'Escapes phagosome.'),
  Q(36, 'Pathology', 'Diabetics are prone to infections due to:', 'Neutrophil dysfunction', ['B cell loss', 'Complement deficiency', 'Low IgA'], 'Hyperglycemia impairs.'),
  Q(37, 'Biochemistry', 'Fat malabsorption with burning and tingling and ataxia:', 'Vitamin E deficiency', ['Vitamin K deficiency', 'Vitamin A deficiency', 'Vitamin D deficiency'], 'Spinocerebellar.'),
  Q(38, 'Behavioral Science', 'Most important step to prevent surgical site infection:', 'Hand washing', ['Antibiotics for all', 'Shaving', 'Gloves only'], 'Hand hygiene.'),
  Q(39, 'Anatomy', 'The portal vein forms:', 'Behind the neck of the pancreas', ['Behind the duodenum', 'At the porta hepatis', 'In front of the pancreas'], 'SMV + splenic.'),
  Q(40, 'Reproductive', 'Painless bleeding at 33 weeks:', 'Placenta previa', ['Abruptio placentae', 'Vasa previa', 'Uterine rupture'], 'Don\'t do a digital exam.'),
  Q(41, 'Biochemistry', 'Ataxia, vertical gaze palsy and developmental delay (Niemann-Pick C). Normal gene function?', 'Intracellular cholesterol (lipid) transport', ['Sphingomyelin breakdown', 'Glycogen breakdown', 'DNA repair'], 'NPC1.'),
  Q(42, 'Endocrinology', 'Inheritance of complete androgen insensitivity:', 'X-linked recessive', ['X-linked dominant', 'Autosomal recessive', 'Autosomal dominant'], 'AR gene on X.'),
  Q(43, 'Biochemistry', 'Heterochromatin silencing involves methylation of:', 'Cytosine (CpG)', ['Adenine', 'Uracil', 'Guanine'], 'DNA methylation.'),
  Q(44, 'Biochemistry', 'An miRNA partially matched to its mRNA causes:', 'Translational repression', ['mRNA cleavage', 'Increased translation', 'Splicing'], 'Full match cleaves.'),
  Q(45, 'Immunology', 'Kidney transplant at 1 month with T cells in vessel endothelium. Mechanism?', 'Recipient CD8 T cells recognize donor MHC I', ['Preformed antibodies', 'Donor T cells attack host', 'Chronic fibrosis'], 'Acute cellular rejection.'),
  Q(46, 'Pathology', 'Apple-green birefringence with Congo red reflects:', 'β-pleated sheet configuration', ['α-helix', 'Collagen', 'Lipid'], 'Amyloid.'),
  Q(47, 'Pathology', 'Renal cell carcinoma spreads like which tumor?', 'Follicular thyroid carcinoma (hematogenous)', ['Pancreatic adenocarcinoma', 'Papillary thyroid', 'Basal cell carcinoma'], 'Venous invasion.'),
  Q(48, 'Pathology', 'Splenomegaly in infectious mononucleosis is from:', 'Reactive T cell proliferation', ['B cell malignancy', 'NK proliferation', 'Extramedullary hematopoiesis'], 'Atypical lymphocytes are T cells.'),
  Q(49, 'Immunology', 'The innate receptor that recognizes Borrelia lipoproteins:', 'TLR2', ['TLR4', 'TLR3', 'TLR9'], 'Lipoproteins.'),
  Q(50, 'Physiology', 'One month at high altitude. pH and erythropoietin?', 'Near-normal pH, high EPO', ['Low pH, high EPO', 'Normal both', 'High pH, normal EPO'], 'Renal compensation.'),
  Q(51, 'Physiology', 'Salivation is increased by:', 'Both parasympathetic and sympathetic stimulation', ['Parasympathetic only', 'Sympathetic only', 'Neither'], 'Exception.'),
  Q(52, 'Endocrinology', 'Short adult with Laron syndrome (GH insensitivity) is protected from:', 'Type 2 diabetes (and cancer)', ['Obesity', 'Osteoporosis', 'Hypertension'], 'No GH insulin resistance.'),
  Q(53, 'Pharmacology', 'Metoprolol effect on renin and aldosterone:', 'Both decrease', ['Both increase', 'Renin up, aldosterone down', 'No change'], 'β1 on JG cells.'),
  Q(54, 'Pathology', 'Proteinuria on one day, none the next:', 'Benign transient or orthostatic proteinuria', ['Nephrotic syndrome', 'Myeloma', 'IgA nephropathy'], 'Retest morning urine.'),
  Q(55, 'Physiology', 'A baby born at 26 weeks with RDS has fewer:', 'Lamellar bodies', ['Club cells', 'Goblet cells', 'Type I pneumocytes'], 'Surfactant storage.'),
  Q(56, 'Pathology', 'A β-thalassemia promoter mutation causes:', 'Reduced β-globin transcription', ['Abnormal splicing', 'Unstable mRNA', 'Premature stop'], 'β+ phenotype.'),
  Q(57, 'Pathology', 'DIC in sepsis is triggered mainly by:', 'Tissue factor expression induced by TNF/IL-1', ['Platelet antibodies', 'Liver failure', 'Vitamin K deficiency'], 'Extrinsic pathway.'),
  Q(58, 'Pathology', 't(11;14) mantle cell lymphoma overexpresses:', 'Cyclin D1', ['BCL-2', 'MYC', 'BCL-6'], 'Drives G1-S.'),
  Q(59, 'Pathology', 't(15;17) fuses PML with:', 'Retinoic acid receptor α', ['ABL', 'IgH', 'MYC'], 'APL.'),
  Q(60, 'Pharmacology', 'Amitriptyline effects include:', 'Muscarinic blockade and NE/5-HT reuptake blockade', ['MAO inhibition', 'Dopamine agonism', 'GABA agonism'], 'TCA.'),
  Q(61, 'Pharmacology', 'Antipsychotic most associated with weight gain:', 'Olanzapine', ['Aripiprazole', 'Ziprasidone', 'Haloperidol'], 'Metabolic syndrome.'),
  Q(62, 'Pharmacology', 'Anemia with amphotericin B results from:', 'Decreased erythropoietin production', ['Hemolysis', 'Marrow aplasia', 'Iron loss'], 'Renal toxicity.'),
  Q(63, 'Pharmacology', 'Zileuton adverse effect:', 'Hepatotoxicity', ['Nephrotoxicity', 'Ototoxicity', 'Neutropenia'], 'Monitor LFTs.'),
  Q(64, 'Endocrinology', 'After sleeve gastrectomy:', 'Ghrelin falls, PYY rises', ['Ghrelin rises', 'PYY falls', 'No change'], 'Less hunger.'),
  Q(65, 'Psychiatry', 'Key lab to check in bulimia nervosa:', 'Potassium (hypokalemia)', ['Sodium', 'Calcium', 'Glucose'], 'Arrhythmia risk.'),
  Q(66, 'Pathology', 'Lynch syndrome gene often involved:', 'MSH2 (or MLH1)', ['APC', 'KRAS', 'TP53'], 'Mismatch repair.'),
  Q(67, 'Pathology', 'Juvenile Parkinson disease (parkin mutation) involves defective:', 'Ubiquitination', ['Glycosylation', 'Phosphorylation', 'Myelination'], 'E3 ligase.'),
  Q(68, 'Physiology', 'Serum K+ rises during exercise by:', 'Transcellular shift from muscle', ['Reduced excretion', 'Proteolysis', 'Na/K pump overactivity'], 'Transient.'),
  Q(69, 'Pathology', 'ECF and ICF volumes up, osmolarity low. Cause?', 'SIADH from small cell lung cancer', ['Diabetes insipidus', 'Adrenal tumor', 'Pregnancy'], 'Free water retention.'),
  Q(70, 'Pathology', 'Proteinuria in multiple myeloma is mainly:', 'Overflow of light chains', ['Glomerular nephrotic', 'Tubular damage only', 'Catabolism'], 'Bence Jones.'),
  Q(71, 'Pharmacology', 'Grapefruit juice effect on statins:', 'Absorption up, hepatic/intestinal metabolism down', ['Absorption down', 'Metabolism up', 'No effect'], 'CYP3A4 inhibition.'),
  Q(72, 'Pharmacology', 'Kawasaki disease treatment:', 'IVIG and aspirin', ['Steroids alone', 'Penicillin', 'Methotrexate'], 'Prevents coronary aneurysm.'),
  Q(73, 'Pharmacology', 'HIV patient with colonic ulcers (CMV). Treatment?', 'Ganciclovir', ['Acyclovir', 'Metronidazole', 'Fluconazole'], 'CMV colitis.'),
  Q(74, 'Pathology', 'Hashimoto thyroiditis increases risk of:', 'Thyroid lymphoma', ['Papillary carcinoma only', 'Anaplastic carcinoma', 'Medullary carcinoma'], 'B cell lymphoma.'),
  Q(75, 'Pharmacology', '200 mg IV; half eliminated in 2 hours (first order). Amount left at 6 hours?', '25 mg', ['50 mg', '12.5 mg', '0 mg'], 'Three half-lives.'),
  Q(76, 'Pharmacology', 'Phenytoin gingival hyperplasia mechanism:', 'PDGF overexpression', ['Folate excess', 'Vitamin C deficiency', 'Plaque'], 'Fibroblast growth.'),
  Q(77, 'Anatomy', 'Burning over the anterior scrotum:', 'Ilioinguinal nerve', ['Genitofemoral nerve', 'Pudendal', 'Obturator'], 'Anterior scrotum.'),
  { ...Q(78, 'Pathology', 'Back pain on warfarin with a mass on CT:', 'Retroperitoneal hemorrhage', ['Aortic dissection', 'Kidney stone', 'Psoas abscess'], 'Anticoagulation bleed.'), img: IMG + 'x92-78.jpg', imgAlt: 'Abdominal CT with a large retroperitoneal mass beside the left psoas' },
  Q(79, 'Anatomy', 'Liposuction removes fat from:', 'Camper fascia (fatty superficial layer)', ['Scarpa fascia', 'Transversalis fascia', 'Deep fascia'], 'Subcutaneous fat.'),
];
