/**
 * Past Step 1 · Recall set 21 (undated, around 2017): questions rebuilt from
 * one student's notes on a Step 1 sitting (about 100 recalls; the writer cites
 * the 2017 First Aid), from a large recall compilation. The notes give no
 * exam date.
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

export const RECALL_SET_21 = [
  Q(2, 'Microbiology', 'Schistosome egg with a large lateral spine. Species?', 'Schistosoma mansoni', ['Schistosoma haematobium|terminal spine, bladder', 'Schistosoma japonicum|small knob', 'Ascaris lumbricoides|knobby round egg'], 'S. mansoni lives in mesenteric veins and causes liver fibrosis.'),
  Q(3, 'Anatomy', 'Oculomotor nerve leaves the skull through?', 'Superior orbital fissure', ['Optic canal', 'Foramen rotundum', 'Inferior orbital fissure'], 'With CN IV, V1, VI.'),
  Q(4, 'Pharmacology', 'Antiarrhythmic causing blue-gray skin?', 'Amiodarone', ['Sotalol', 'Lidocaine', 'Verapamil'], 'Also thyroid, lung, liver toxicity.'),
  Q(5, 'Pharmacology', 'Class IA antiarrhythmic (prolongs action potential)?', 'Disopyramide', ['Lidocaine|IB', 'Flecainide|IC', 'Esmolol|II'], 'Also quinidine, procainamide.'),
  Q(7, 'Biochemistry & Genetics', 'Recessive disease frequency 1/900. Carrier frequency?', '1/15', ['1/30', '1/450', '1/60'], 'q = 1/30; 2pq ≈ 1/15.'),
  Q(8, 'Physiology', 'Short PR with a slurred upstroke of the QRS. Diagnosis?', 'Wolff–Parkinson–White (delta wave)', ['First-degree block', 'Mobitz II', 'Atrial flutter'], 'Accessory pathway (bundle of Kent).'),
  Q(9, 'Pathology', 'Herald patch followed by a Christmas-tree rash. Diagnosis?', 'Pityriasis rosea', ['Tinea corporis', 'Psoriasis', 'Secondary syphilis'], 'Self-limited; HHV-6/7 suspected.'),
  Q(10, 'Pharmacology', 'First-generation H1 blocker side effects?', 'Sedation and antimuscarinic effects', ['Hyperkalemia', 'Hepatitis', 'Cough'], 'Diphenhydramine.'),
  Q(11, 'Pharmacology', 'Statin mechanism?', 'Inhibits HMG-CoA reductase', ['Blocks bile acid reabsorption', 'Activates LPL', 'Inhibits NPC1L1'], 'Raises LDL receptors.'),
  Q(12, 'Physiology', 'Confirm asthma when spirometry is normal?', 'Methacholine challenge (bronchoprovocation)', ['Chest x-ray', 'DLCO', 'Sweat test'], 'Airway hyperreactivity.'),
  Q(13, 'Behavioral Science', 'Positively skewed distribution: order of mean, median, mode?', 'Mean > median > mode', ['Mode > median > mean', 'All equal', 'Median > mean > mode'], 'Tail to the right pulls the mean.'),
  Q(14, 'Behavioral Science', 'New drug first given to healthy college volunteers. Phase?', 'Phase I', ['Phase II', 'Phase III', 'Phase IV'], 'Safety.'),
  Q(15, 'Biochemistry & Genetics', 'Infant with cherry-red spot and exaggerated startle. Enzyme?', 'Hexosaminidase A', ['Sphingomyelinase', 'Glucocerebrosidase', 'α-galactosidase'], 'Tay–Sachs.'),
  Q(16, 'Pathology', 'High PTH, low calcium. Diagnosis?', 'Secondary hyperparathyroidism (vitamin D deficiency/osteomalacia or CKD)', ['Primary hyperparathyroidism', 'Hypoparathyroidism', 'Malignancy'], 'Appropriate PTH response.'),
  Q(19, 'Pharmacology', 'Tinea capitis treatment?', 'Oral terbinafine or griseofulvin', ['Topical clotrimazole alone', 'Nystatin', 'Fluconazole topical'], 'Hair shaft infection needs oral.'),
  Q(20, 'Microbiology', 'Yeast with thick capsule staining red with mucicarmine. Organism?', 'Cryptococcus neoformans', ['Candida', 'Histoplasma', 'Blastomyces'], 'India ink too.'),
  Q(22, 'Pathology', 'Hilar adenopathy and noncaseating granuloma in a node. Diagnosis?', 'Sarcoidosis', ['TB', 'Lymphoma', 'Histoplasmosis'], 'ACE raised.'),
  Q(23, 'Pathology', 'Palmar fascia nodules with flexed ring finger. Associated condition?', 'Diabetes (also alcoholism) – Dupuytren contracture', ['Rheumatoid arthritis', 'Gout', 'Hypothyroidism'], 'Fibromatosis.'),
  Q(25, 'Microbiology', 'Hookworm filariform larvae infect by?', 'Penetrating skin of bare feet', ['Ingesting eggs', 'Mosquito bite', 'Eating undercooked pork'], 'Necator, Ancylostoma.'),
  Q(26, 'Microbiology', 'Commonest cause of septic arthritis in a 4-year-old?', 'Staphylococcus aureus', ['Gonococcus', 'H. influenzae', 'Salmonella'], 'Gonococcus in young adults.'),
  Q(27, 'Microbiology', 'Common cause of viral diarrhea in children?', 'Rotavirus (norovirus in older kids)', ['Adenovirus', 'Astrovirus', 'Coxsackie'], 'Vaccine.'),
  Q(29, 'Behavioral Science', 'Man with unacceptable hostility acts extremely kind. Defense?', 'Reaction formation', ['Sublimation', 'Displacement', 'Projection'], 'Opposite behavior.'),
  Q(30, 'Behavioral Science', 'Doctor whose son abuses drugs feels anger at a teenage patient. Term?', 'Countertransference', ['Transference', 'Projection', 'Displacement'], 'Doctor\'s feelings.'),
  Q(31, 'Biochemistry & Genetics', 'Child accidentally given alcohol after fasting becomes hypoglycemic. Why?', 'Alcohol (high NADH) inhibits gluconeogenesis', ['Alcohol raises insulin', 'Glycogen breakdown blocked', 'Glucose excreted'], 'Pyruvate → lactate.'),
  Q(32, 'Pharmacology', 'Biologic for Crohn disease?', 'Infliximab', ['Rituximab', 'Etanercept|not effective in Crohn', 'Omalizumab'], 'Anti-TNF.'),
  Q(33, 'Microbiology', 'Commonest organism in spontaneous bacterial peritonitis?', 'E. coli', ['S. aureus', 'Bacteroides', 'Enterococcus'], 'Cirrhotic ascites.'),
  Q(35, 'Anatomy', 'Hypospadias cause?', 'Failure of the urethral folds to fuse', ['Faulty genital tubercle position', 'Labioscrotal fold failure', 'Gubernaculum'], 'Ventral opening.'),
  Q(36, 'Anatomy', 'Adrenal medulla derives from?', 'Neural crest', ['Mesoderm', 'Endoderm', 'Surface ectoderm'], 'Chromaffin cells.'),
  Q(37, 'Pathology', 'Prior stroke with proximal arm and leg weakness and speech difficulty. Region?', 'Watershed (border zone) between ACA and MCA', ['Lacunar internal capsule', 'Brainstem', 'Cerebellum'], 'Hypotension.'),
  Q(38, 'Anatomy', 'Positive Romberg (sways with eyes closed). Lesion?', 'Dorsal columns (proprioception)', ['Cerebellum', 'Spinothalamic', 'Corticospinal'], 'Sensory ataxia.'),
  Q(39, 'Anatomy', 'Hip drops on the opposite side when standing on one leg. Weak muscle?', 'Gluteus medius/minimus (superior gluteal nerve)', ['Gluteus maximus', 'Iliopsoas', 'Adductors'], 'Trendelenburg sign.'),
  Q(41, 'Pharmacology', 'CMV retinitis treatment?', 'Ganciclovir / valganciclovir', ['Acyclovir', 'Oseltamivir', 'Amantadine'], 'Foscarnet if resistant.'),
  Q(42, 'Pharmacology', 'Acyclovir mechanism?', 'Inhibits viral DNA polymerase (chain termination)', ['Neuraminidase', 'Reverse transcriptase', 'Protease'], 'Viral thymidine kinase activates.'),
  Q(43, 'Pharmacology', 'Rigidity and fever after succinylcholine. Mechanism?', 'Ryanodine receptor mutation (malignant hyperthermia)', ['Dopamine blockade', 'Nicotinic receptor upregulation', 'Serotonin excess'], 'Treat with dantrolene.'),
  Q(44, 'Anatomy', 'Lesion beside the anus (below pectinate line) drains to?', 'Superficial inguinal nodes', ['Internal iliac', 'Para-aortic', 'Inferior mesenteric'], 'Below pectinate line.'),
  Q(46, 'Anatomy', 'Right adrenalectomy: structure at greatest risk?', 'IVC', ['Aorta', 'Spleen', 'Pancreatic tail'], 'Right adrenal vein is short.'),
  Q(47, 'Pathology', 'Young woman with unilateral pelvic pain, negative hCG, fever. Diagnosis?', 'Tubo-ovarian abscess', ['Ectopic', 'Endometriosis', 'Appendicitis always'], 'PID complication.'),
  Q(48, 'Physiology', 'Breast bud with sparse straight pubic hair. Tanner stage?', 'Stage 2', ['Stage 1', 'Stage 3', 'Stage 4'], 'Thelarche.'),
  Q(49, 'Behavioral Science', 'Measure disease prevalence on an island. Design?', 'Cross-sectional', ['Case-control', 'Cohort', 'RCT'], 'Snapshot.'),
  Q(50, 'Pathology', 'Diabetic with floaters, flashes, then curtain over one eye. Diagnosis?', 'Retinal detachment', ['Vitreous detachment alone', 'Central retinal artery occlusion', 'Glaucoma'], 'Curtain.'),
  Q(51, 'Anatomy', 'PDA ligation may damage?', 'Left recurrent laryngeal nerve', ['Phrenic', 'Vagus trunk', 'Thoracic duct only'], 'Hooks under the ductus/arch.'),
  Q(52, 'Pathology', 'Episodic headache, palpitations, sweating. Diagnosis?', 'Pheochromocytoma', ['Carcinoid', 'Hyperthyroidism', 'Panic disorder'], 'Metanephrines.'),
  Q(53, 'Pathology', 'Diffuse hypokinesis with EF 25%. Diagnosis?', 'Dilated cardiomyopathy', ['Hypertrophic', 'Restrictive', 'Pericarditis'], 'Systolic failure.'),
  Q(54, 'Pharmacology', 'Memantine mechanism?', 'NMDA glutamate receptor antagonist', ['Cholinesterase inhibitor', 'Dopamine agonist', 'GABA agonist'], 'Galantamine is cholinesterase inhibitor.'),
  Q(55, 'Biochemistry & Genetics', 'Photosensitive rash with neutral aminoaciduria. Amino acid needed?', 'Tryptophan (Hartnup)', ['Tyrosine', 'Phenylalanine', 'Histidine'], 'Niacin.'),
  Q(56, 'Physiology', 'Anion gap formula?', 'Na − (Cl + HCO3)', ['Na + K − Cl', 'Cl − HCO3', 'Na − Cl'], 'Normal 8–12.'),
  Q(57, 'Anatomy', 'Breast carcinoma spreads first to?', 'Axillary lymph nodes', ['Internal mammary only', 'Supraclavicular', 'Cervical'], 'Sentinel node.'),
  Q(59, 'Pharmacology', 'Acne drug contraindicated in pregnancy?', 'Isotretinoin', ['Benzoyl peroxide', 'Topical clindamycin', 'Azelaic acid'], 'Teratogen.'),
  Q(60, 'Immunology', 'Cells in delayed-type hypersensitivity?', 'T cells (CD4 Th1) and macrophages', ['Mast cells', 'Neutrophils', 'B cells'], 'Type IV.'),
  Q(63, 'Anatomy', 'Newborn with bowel in chest. Cause?', 'Failure of pleuroperitoneal membrane closure', ['Esophageal atresia', 'Phrenic palsy', 'Eventration'], 'Bochdalek.'),
  Q(64, 'Physiology', 'Klinefelter hormones?', 'High LH and FSH, low testosterone and inhibin', ['Low LH', 'High testosterone', 'Normal FSH'], 'Hypergonadotropic.'),
  Q(65, 'Physiology', 'FEV1/FVC in restrictive disease?', 'Normal or increased (> 80%)', ['Decreased', 'Always 50%', 'Undefined'], 'Both fall.'),
  Q(66, 'Physiology', 'Residual volume in restrictive disease?', 'Decreased', ['Increased', 'Doubled', 'Unchanged always'], 'Small lungs.'),
  Q(67, 'Pathology', 'Smoking causes emphysema mainly by?', 'Protease (elastase)–antiprotease imbalance', ['Mucus gland hyperplasia', 'Eosinophilic inflammation', 'Fibrosis'], 'Neutrophil elastase.'),
  Q(68, 'Pharmacology', 'Asthma symptoms 3 times a week on albuterol. Add?', 'Low-dose inhaled corticosteroid', ['LABA alone', 'Omalizumab', 'Oral steroids'], 'Step 2.'),
  Q(69, 'Pharmacology', 'Adenosine effect on coronary arteries?', 'Vasodilation (increases flow)', ['Constriction', 'No effect', 'Spasm'], 'Stress testing.'),
  Q(70, 'Behavioral Science', 'Lonely patient invites you to dinner. Response?', 'Politely decline and keep professional boundaries', ['Accept', 'Transfer care', 'Ignore'], 'Boundaries.'),
  Q(71, 'Pathology', 'Girl losing skills with hand-wringing (washing) movements. Diagnosis?', 'Rett syndrome (MECP2)', ['Autism', 'Fragile X', 'Angelman'], 'X-linked dominant.'),
  Q(72, 'Pharmacology', 'Absence seizure mechanism targeted by ethosuximide?', 'Thalamic T-type calcium channels', ['Sodium channels', 'GABA-A', 'NMDA'], 'Thalamocortical rhythm.'),
  Q(73, 'Pathology', 'Boy bleeds after dental work, maternal history, prolonged PTT. Factor?', 'Factor VIII', ['Factor VII', 'Factor XIII', 'vWF'], 'Bleeding time normal in hemophilia.'),
  Q(74, 'Pathology', 'Family deaths from renal carcinoma and hemangioblastomas. Cause?', 'VHL syndrome', ['NF2', 'TSC', 'MEN2'], 'Chromosome 3p.'),
  Q(75, 'Physiology', 'Fat malabsorption after ileal disease is due to?', 'Loss of bile acids (not reabsorbed)', ['Excess bile acids', 'Lipase excess', 'Lactase loss'], 'Bile acid pool depletion. (The note said an increase.)'),
  Q(76, 'Pharmacology', 'Metformin mechanism?', 'Inhibits hepatic gluconeogenesis', ['Insulin secretion', 'GLP-1', 'Glucose absorption'], 'AMPK.'),
  Q(77, 'Anatomy', 'Esophageal varices come from backflow through?', 'Left gastric vein', ['Splenic vein', 'Superior rectal vein', 'Paraumbilical vein'], 'Portocaval anastomosis.'),
  Q(78, 'Pathology', 'Liver regenerates through?', 'Stable hepatocytes re-entering G1 from G0', ['Permanent cells', 'Labile cells only', 'Stem cells from marrow'], 'Partial hepatectomy.'),
  Q(79, 'Physiology', 'Severe burns cause?', 'Protein catabolism and fluid loss', ['Anabolism', 'Fluid retention', 'Hypometabolism'], 'Hypermetabolic state.'),
  Q(80, 'Biochemistry & Genetics', 'Calories per gram for carbs, fat, protein, alcohol?', '4, 9, 4, 7', ['4, 4, 9, 7', '9, 4, 4, 7', '4, 9, 7, 4'], 'Calculation.'),
  Q(82, 'Physiology', 'Renal artery stenosis hormones?', 'Raised renin and aldosterone', ['Low renin', 'Low aldosterone', 'Normal'], 'Secondary hyperaldosteronism.'),
  Q(83, 'Pathology', 'Urine stays dilute after desmopressin. Diagnosis?', 'Nephrogenic diabetes insipidus', ['Central DI', 'Psychogenic polydipsia', 'SIADH'], 'Kidney unresponsive.'),
  Q(84, 'Anatomy', 'Anatomical snuffbox tenderness. Bone?', 'Scaphoid', ['Lunate', 'Trapezium', 'Hamate'], 'Avascular necrosis.'),
  Q(87, 'Anatomy', 'Middle-aged man playing soccer, cannot plantar flex, pop at heel. Injury?', 'Achilles tendon rupture', ['Plantar fasciitis', 'Ankle sprain', 'Tibial fracture'], 'Thompson test.'),
  Q(88, 'Anatomy', 'Dyspareunia with a palpable lateral vaginal-opening nodule. Diagnosis?', 'Bartholin gland cyst (posterolateral vestibule)', ['Skene cyst', 'Gartner cyst', 'Vulvar carcinoma'], 'Labia minora/vestibule.'),
  Q(89, 'Biochemistry & Genetics', 'Fragile X repeat?', 'CGG', ['CAG', 'CTG', 'GAA'], 'FMR1.'),
  Q(90, 'Biochemistry & Genetics', 'Ragged red fibers inheritance?', 'Mitochondrial (maternal)', ['X-linked', 'Autosomal dominant', 'Autosomal recessive'], 'MERRF.'),
  Q(91, 'Physiology', 'Thyroid hormone acts through?', 'Nuclear receptor regulating transcription', ['cAMP', 'IP3', 'Tyrosine kinase'], 'Intracellular receptor.'),
  Q(92, 'Physiology', 'COPD with high hematocrit. Cause?', 'Secondary polycythemia from hypoxia (EPO)', ['Polycythemia vera', 'Dehydration', 'Iron overload'], 'Appropriate EPO.'),
  Q(94, 'Behavioral Science', 'Patient speaks no English; son offers to translate. Action?', 'Use a professional interpreter', ['Use the son', 'Use gestures', 'Postpone indefinitely'], 'Confidentiality and accuracy.'),
  Q(95, 'Pharmacology', 'GP IIb/IIIa inhibitor?', 'Abciximab / eptifibatide', ['Clopidogrel', 'Aspirin', 'Heparin'], 'Fibrinogen binding.'),
  Q(96, 'Pharmacology', 'Why give vitamin B6 with isoniazid?', 'Prevent peripheral neuropathy', ['Prevent hepatitis', 'Increase absorption', 'Prevent anemia only'], 'INH depletes B6.'),
  Q(97, 'Behavioral Science', 'Triage ethics principle?', 'Justice', ['Autonomy', 'Beneficence', 'Nonmaleficence'], 'Fair allocation.'),
  Q(98, 'Microbiology', 'Nitrite-positive UTI. Organism?', 'E. coli', ['Enterococcus', 'S. saprophyticus', 'Pseudomonas'], 'Gram-negative reduce nitrate.'),
  Q(99, 'Physiology', 'Hemorrhage lowers baroreceptor firing; result?', 'Raised sympathetic tone: more HR, contractility and vasoconstriction', ['Bradycardia', 'Vasodilation', 'More vagal tone'], 'Reflex.'),
  Q(100, 'Physiology', 'Carotid sinus baroreceptor afferent nerve?', 'Glossopharyngeal (CN IX)', ['Vagus', 'Facial', 'Hypoglossal'], 'Aortic arch via vagus.'),
  Q(101, 'Physiology', 'Nucleus controlling circadian rhythm?', 'Suprachiasmatic nucleus', ['Ventromedial', 'Arcuate', 'Paraventricular'], 'Melatonin.'),
];
