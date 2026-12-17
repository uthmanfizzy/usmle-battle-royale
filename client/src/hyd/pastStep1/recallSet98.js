/**
 * Past Step 1 · Recall set 98: a numbered list of about 170 recalls with the student's answers, followed by the start of a behavioral science list (from 4.pdf, pages 341-349). Where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_98 = [
  Q(1, 'Cardiology', 'A defect in the delayed rectifier potassium channel with congenital long QT. What else does the patient have?', 'Sensorineural hearing loss (Jervell and Lange-Nielsen)', ['Syndactyly', 'Short stature', 'Aortic dilation'], 'The same K+ channel maintains endolymph in the cochlea.'),
  Q(2, 'Behavioral Science', 'In a normal distribution, what fraction lies above +1 SD?', 'About 16%', ['About 2.5%', 'About 34%', 'About 5%'], '68% lies within ±1 SD, leaving 16% in each tail.'),
  Q(3, 'Behavioral Science', 'A child with cancer could join a clinical trial. What is required?', 'Parental permission and the child\'s assent', ['Child\'s consent alone', 'Court order', 'Ethics committee consent only'], 'Minors cannot consent but should agree (assent) when able.'),
  Q(4, 'Behavioral Science', 'To minimize false negatives, a test should have:', 'High sensitivity', ['High specificity', 'High positive predictive value', 'Low prevalence'], 'Sensitivity = TP/(TP+FN); high sensitivity means few false negatives.'),
  Q(5, 'Immunology', 'A child with recurrent Burkholderia cepacia and Staph aureus infections. Diagnosis?', 'NADPH oxidase deficiency (chronic granulomatous disease)', ['Myeloperoxidase deficiency', 'Bruton agammaglobulinemia', 'C5-C9 deficiency'], 'CGD patients get catalase-positive infections and granulomas.'),
  Q(6, 'Biochemistry', 'Effect of dietary trans fats on lipids?', 'LDL up, HDL down', ['LDL down, HDL up', 'Both up', 'Both down'], 'Trans fats are worse than saturated fats for the LDL/HDL ratio.'),
  Q(7, 'Biochemistry', 'Retinitis pigmentosa passes from an affected father to an affected son. Inheritance?', 'Autosomal dominant', ['X-linked recessive', 'Mitochondrial', 'X-linked dominant'], 'Male-to-male transmission excludes X-linked and mitochondrial patterns.'),
  Q(8, 'Psychiatry', 'Electrolyte abnormality in bulimia nervosa with vomiting?', 'Hypokalemia (with metabolic alkalosis)', ['Hypercalcemia', 'Hyperkalemia', 'Hyponatremia only'], 'Vomiting loses H+ and Cl-; secondary aldosteronism wastes K+.'),
  Q(9, 'Microbiology', 'A truck driver with diarrhea is given loperamide and ORS but does not improve. Next step?', 'Stool culture and ova and parasites', ['Start antibiotics empirically', 'Colonoscopy', 'Reassure only'], 'Persistent diarrhea needs a search for an infectious cause.'),
  Q(10, 'Anatomy', 'A "jersey finger" (avulsed FDP of the ring finger). Nerve to that muscle?', 'Ulnar nerve', ['Median nerve', 'Radial nerve', 'Anterior interosseous nerve'], 'Ulnar supplies FDP to digits 4 and 5.'),
  Q(11, 'Pharmacology', 'Itching after surgery with an opioid. Which drug?', 'Morphine', ['Fentanyl', 'Ketorolac', 'Propofol'], 'Morphine releases histamine from mast cells.'),
  Q(12, 'Pathology', 'Skin lymphoma with "cerebriform nuclei". Diagnosis?', 'Mycosis fungoides (cutaneous T cell lymphoma)', ['Adult T-cell leukemia', 'Hairy cell leukemia', 'Langerhans histiocytosis'], 'CD4+ T cells with folded nuclei form Pautrier microabscesses.'),
  Q(13, 'Psychiatry', 'A medical student is drawn to a patient who reminds him of his late father. Phenomenon?', 'Countertransference', ['Transference', 'Projection', 'Identification'], 'Countertransference is the doctor\'s feelings projected onto the patient.'),
  Q(14, 'Microbiology', 'Congenital toxoplasmosis with hydrocephalus, calcifications and chorioretinitis. Prevention?', 'Avoid undercooked meat (and cat litter)', ['Avoid unpasteurized milk', 'Vaccinate before pregnancy', 'Avoid raw shellfish'], 'Cysts in meat and oocysts in cat feces transmit Toxoplasma.'),
  Q(15, 'Microbiology', 'A smear shows multiple ring forms in single red cells. Species?', 'Plasmodium falciparum', ['P. vivax', 'P. ovale', 'P. malariae'], 'Falciparum has multiple rings, banana gametocytes and high parasitemia.'),
  Q(16, 'Pharmacology', 'What to test before giving cetuximab for colon cancer?', 'KRAS mutation status', ['HER2', 'BRAF only', 'EGFR expression in blood'], 'Mutant KRAS signals downstream of EGFR, making cetuximab ineffective.'),
  Q(17, 'Hematology', 'Aplastic anemia from a mutated ribonucleoprotein that maintains chromosome ends. Which?', 'Telomerase', ['Spliceosome', 'Signal recognition particle', 'Ribozyme'], 'Telomerase defects (dyskeratosis congenita) cause marrow failure.'),
  Q(18, 'Pathology', 'A tender thyroid after a viral illness. Histology?', 'Granulomatous inflammation (subacute thyroiditis)', ['Lymphocytic infiltrate with germinal centers', 'Dense fibrosis', 'Papillary structures'], 'De Quervain thyroiditis has multinucleated giant cells and high ESR.'),
  Q(19, 'Physiology', 'A diver breathing the wrong gas mixture at depth becomes confused and euphoric. Cause?', 'Nitrogen narcosis', ['Oxygen toxicity only', 'Carbon monoxide', 'Decompression sickness'], 'High-pressure nitrogen dissolves in neural membranes.'),
  Q(20, 'Pharmacology', 'Effect of ACE inhibitors on renin, angiotensin I and angiotensin II?', 'Renin up, AT-I up, AT-II down', ['Renin down, AT-I down, AT-II down', 'Renin up, AT-I down, AT-II up', 'No change in renin'], 'Loss of AT-II feedback raises renin and AT-I.'),
  Q(21, 'Pharmacology', 'Why is rocuronium sometimes preferred to vecuronium?', 'Faster onset', ['Longer duration', 'Depolarizing action', 'No reversal needed'], 'Rocuronium is used for rapid sequence intubation.'),
  Q(22, 'Pharmacology', 'Difference between physostigmine and neostigmine?', 'Physostigmine crosses the blood-brain barrier', ['Neostigmine crosses the blood-brain barrier', 'Physostigmine is quaternary', 'Neostigmine is irreversible'], 'Physostigmine is tertiary and treats central anticholinergic toxicity.'),
  Q(23, 'Endocrinology', 'Where is the thyroid hormone receptor?', 'In the nucleus', ['On the cell membrane', 'In the cytoplasm only', 'In mitochondria only'], 'T3 binds nuclear receptors that act as transcription factors.'),
  Q(24, 'Psychiatry', 'A mother gives her child insulin to cause hypoglycemia and gain attention. Diagnosis?', 'Factitious disorder imposed on another', ['Malingering', 'Munchausen in the mother herself', 'Somatic symptom disorder'], 'Low C-peptide with high insulin suggests exogenous insulin.'),
  Q(25, 'Pathology', 'A child has a smooth philtrum and thin upper lip. Cause?', 'Fetal alcohol syndrome', ['Down syndrome', 'Fetal hydantoin syndrome', 'Congenital rubella'], 'Alcohol is the leading preventable cause of intellectual disability.'),
  Q(26, 'Pathology', 'A defect in nuclear lamins causes:', 'Progeria and some muscular dystrophies', ['Ehlers-Danlos syndrome', 'Kartagener syndrome', 'I-cell disease'], 'Lamin A defects (LMNA) destabilize the nuclear envelope.'),
  Q(27, 'Pharmacology', 'Isoniazid causes peripheral neuropathy by depleting:', 'Vitamin B6', ['Vitamin B12', 'Thiamine', 'Folate'], 'Give pyridoxine with isoniazid.'),
  Q(28, 'Pharmacology', 'Omeprazole inhibits:', 'H+/K+-ATPase', ['H2 receptors', 'Carbonic anhydrase', 'Gastrin receptors'], 'Irreversible proton pump inhibition.'),
  Q(29, 'Pharmacology', 'What to monitor on clozapine?', 'Absolute neutrophil count (and glucose)', ['Lithium level', 'TSH', 'Liver enzymes only'], 'Clozapine causes agranulocytosis and metabolic syndrome.'),
  Q(30, 'Pharmacology', 'Drug for Alzheimer disease that inhibits acetylcholinesterase?', 'Donepezil', ['Memantine', 'Pramipexole', 'Benztropine'], 'Rivastigmine and galantamine are alternatives.'),
  Q(31, 'Pharmacology', 'Long-acting basal insulin?', 'Glargine', ['Lispro', 'Regular', 'NPH as the longest'], 'Glargine and detemir give a flat 24-hour profile.'),
  Q(32, 'Pathology', 'A newborn has a single gastric air bubble and drools. Diagnosis?', 'Esophageal atresia (with TEF)', ['Duodenal atresia', 'Pyloric stenosis', 'Anal atresia'], 'Duodenal atresia gives a double bubble; EA with distal TEF lets air into the stomach.'),
  Q(33, 'Neurology', 'A child with meningomyelocele does not move his legs when pricked. Defect in?', 'Neural tube closure (neurulation)', ['Neural crest migration', 'Sclerotome segmentation', 'Myelination'], 'Failure of posterior neuropore closure in week 4.'),
  Q(34, 'Microbiology', 'An AIDS patient has white matter lesions on imaging. Virus?', 'JC virus (PML)', ['CMV', 'EBV', 'HSV'], 'JC virus destroys oligodendrocytes.'),
  Q(35, 'Neurology', 'Deficits of CN III and V1 together suggest a lesion in:', 'Cavernous sinus', ['Midbrain', 'Cerebellopontine angle', 'Superior orbital fissure only'], 'The cavernous sinus holds CN III, IV, V1, V2 and VI.'),
  Q(36, 'Pharmacology', 'Generalized anxiety in a patient who wants no dependence or withdrawal. Drug?', 'Buspirone', ['Alprazolam', 'Diazepam', 'Zolpidem'], 'Buspirone is a 5-HT1A partial agonist without abuse potential.'),
  Q(37, 'Psychiatry', 'A sexual assault victim describes it calmly with no emotion. Defense?', 'Isolation of affect', ['Denial', 'Repression', 'Dissociation'], 'Thoughts are kept but feelings are split off.'),
  Q(38, 'Anatomy', 'An accessory spleen develops from:', 'Dorsal mesogastrium', ['Ventral mesentery', 'Foregut endoderm', 'Septum transversum'], 'The spleen arises from mesoderm in the dorsal mesentery.'),
  Q(39, 'Microbiology', 'Ascites, jaundice and periportal (pipestem) fibrosis. Organism?', 'Schistosoma mansoni', ['Clonorchis', 'Echinococcus', 'Fasciola'], 'Eggs in portal venules cause granulomas and presinusoidal portal hypertension.'),
  Q(40, 'Hematology', 'Which endothelial protein turns thrombin into an anticoagulant?', 'Thrombomodulin', ['Tissue factor', 'von Willebrand factor', 'PAI-1'], 'Thrombomodulin-bound thrombin activates protein C.'),
  Q(41, 'Pathology', 'Synovial fluid in septic arthritis versus a runner\'s effusion. What is lower in septic fluid?', 'Glucose', ['WBC count', 'Protein', 'Neutrophil fraction'], 'Bacteria and neutrophils consume glucose.'),
  Q(42, 'Pathology', 'After reperfusion of an infarcted myocardium, what accumulates in the cells?', 'Calcium', ['Glycogen', 'Lipofuscin', 'Hemosiderin'], 'Reperfusion injury causes calcium overload and contraction band necrosis.'),
  Q(43, 'Behavioral Science', 'r = 0.2 with p = 0.02. Interpretation?', 'Weak but statistically significant correlation', ['Strong correlation', 'No correlation', 'Causation'], 'p shows significance; r shows strength.'),
  Q(44, 'Hematology', 'How does B12 deficiency cause megaloblastic anemia?', 'Impaired DNA synthesis', ['Impaired heme synthesis', 'Hemolysis', 'Impaired globin synthesis'], 'Methyl-folate is trapped, limiting thymidine synthesis.'),
  Q(45, 'Endocrinology', 'A woman with features of fragile X premutation has early ovarian failure. Next test?', 'FSH', ['Prolactin', 'TSH only', 'Estradiol only'], 'FMR1 premutation causes primary ovarian insufficiency with high FSH.'),
  Q(46, 'Physiology', 'A CFTR mutation changes intestinal secretions how?', 'Less chloride and water, more viscous', ['More chloride, less viscous', 'More bicarbonate', 'No change'], 'Defective chloride secretion dehydrates secretions.'),
  Q(47, 'Microbiology', 'An AIDS patient has a punched-out colonic ulcer with intranuclear inclusions. Virus?', 'CMV', ['HSV', 'Adenovirus', 'EBV'], 'Owl-eye inclusions in enlarged cells.'),
  Q(48, 'Microbiology', 'After a Staph aureus infection, a patient has sepsis, back pain and foot numbness. Next step?', 'MRI of the spine (epidural abscess)', ['Lumbar puncture', 'Plain x-ray', 'NSAIDs and follow-up'], 'Spinal epidural abscess needs urgent imaging.'),
  Q(49, 'Pathology', 'Poststreptococcal glomerulonephritis. Complement finding?', 'Low C3', ['High C3', 'Low C1 inhibitor', 'Normal complement'], 'Immune complexes activate the alternative pathway.'),
  Q(50, 'Immunology', 'Why do antibodies persist years after smallpox vaccination?', 'Long-lived plasma cells (from germinal center reactions)', ['Memory CD8 T cells', 'Memory CD4 T cells', 'NK cells'], 'Bone marrow plasma cells secrete antibody for decades.'),
  Q(51, 'Biochemistry', 'Phenylketonuria not improved by dietary restriction. Defect?', 'BH4 (tetrahydrobiopterin) recycling, e.g., dihydropteridine reductase', ['Phenylalanine hydroxylase', 'Tyrosinase', 'Homogentisate oxidase'], 'Malignant PKU also impairs dopamine and serotonin synthesis.'),
  Q(52, 'Microbiology', 'An infected aortic aneurysm with a gram-negative rod. Organism?', 'Salmonella', ['Staph aureus', 'Strep viridans', 'Treponema'], 'Salmonella seeds atherosclerotic aortas.'),
  Q(53, 'Microbiology', 'Which virus is used as a vector because it rarely integrates?', 'Adeno-associated virus', ['Retrovirus', 'Lentivirus', 'HTLV'], 'AAV stays mostly episomal.'),
  Q(54, 'Pathology', 'A skin ulcer near the eye, hypercalcemia and non-caseating granulomas. Diagnosis?', 'Sarcoidosis', ['Tuberculosis', 'Wegener', 'Leprosy'], 'Macrophages make 1α-hydroxylase, raising calcium.'),
  Q(55, 'Pathology', 'In multiple myeloma, what appears in the urine?', 'Light chains (Bence Jones protein)', ['Heavy chains', 'Albumin', 'Myoglobin'], 'Free light chains are filtered and can cause cast nephropathy.'),
  Q(56, 'Pathology', 'A newborn has high alkaline phosphatase with normal bones. Likely source?', 'Placenta (maternal transfer)', ['Bone', 'Liver', 'Intestine'], 'Placental ALP may transiently be high in newborns.'),
  Q(57, 'Pharmacology', 'Time to reach steady state?', 'About 4-5 half-lives', ['1 half-life', '2 half-lives', '10 half-lives'], 'After 4-5 half-lives, concentration is 94-97% of steady state.'),
  Q(58, 'Pharmacology', 'A drug raises heart rate and AV conduction without changing contractility. Class?', 'Antimuscarinic (atropine)', ['β1 agonist', 'β-blocker', 'Digoxin'], 'Blocking vagal tone affects the SA and AV nodes, not the ventricles.'),
  Q(59, 'Pathology', 'Emphysema at age 40 in a nonsmoker. Genotype?', 'PiZZ (α1-antitrypsin deficiency)', ['PiMM', 'PiMS', 'CFTR ΔF508'], 'Panacinar lower lobe emphysema with liver disease.'),
  Q(60, 'Pharmacology', 'A transplant patient\'s creatinine rises. Which drug?', 'Cyclosporine (or tacrolimus)', ['Mycophenolate', 'Azathioprine', 'Prednisone'], 'Calcineurin inhibitors constrict afferent arterioles.'),
  Q(61, 'Pharmacology', 'Flushing during vancomycin infusion. Mechanism?', 'Direct mast cell histamine release', ['IgE-mediated anaphylaxis', 'Immune complexes', 'Complement deficiency'], 'Red man syndrome; slow the infusion or give antihistamines.'),
  Q(62, 'Immunology', 'Macrophages recognize LPS from Pseudomonas (ecthyma gangrenosum) through:', 'CD14 with TLR4', ['CD4', 'CD40', 'Fc receptors'], 'CD14 and TLR4 trigger cytokine release.'),
  Q(63, 'Pathology', 'Cell shrinkage with nuclear fragmentation. Process?', 'Apoptosis', ['Necrosis', 'Autophagy', 'Hypertrophy'], 'Apoptosis shows pyknosis and karyorrhexis without inflammation.'),
  Q(64, 'Physiology', 'Restrictive pattern with normal DLCO. Cause?', 'Neuromuscular weakness or chest wall disease', ['Pulmonary fibrosis', 'Sarcoidosis', 'Emphysema'], 'Extrapulmonary restriction does not damage the interstitium.'),
  Q(65, 'Pharmacology', 'Letrozole works by:', 'Inhibiting aromatase (androgen to estrogen)', ['Blocking estrogen receptors', 'Blocking GnRH', 'Blocking 5α-reductase'], 'Used in postmenopausal hormone receptor positive breast cancer.'),
  Q(66, 'Pathology', 'Renal cell carcinoma may cause:', 'Polycythemia from erythropoietin', ['Hypoglycemia', 'Hypocalcemia', 'Cushing syndrome from ACTH most often'], 'RCC causes paraneoplastic EPO, PTHrP, renin and ACTH.'),
  Q(67, 'Pathology', 'Recurrent UTIs with high urine pH. Stone?', 'Struvite', ['Uric acid', 'Cystine', 'Calcium oxalate'], 'Urease splitters make ammonium magnesium phosphate.'),
  Q(68, 'Cardiology', 'ST elevation in V2-V6. Artery?', 'Left anterior descending', ['Right coronary', 'Left circumflex', 'Posterior descending'], 'Anterior and anteroseptal walls are LAD territory.'),
  Q(69, 'Anatomy', 'Defective development of Meckel cartilage affects which muscle?', 'Tensor veli palatini (first arch)', ['Stylopharyngeus', 'Levator veli palatini', 'Stapedius'], 'First arch muscles include mastication muscles, mylohyoid, anterior digastric, tensor tympani and tensor veli palatini.'),
  Q(70, 'Anatomy', 'A positive Trendelenburg sign with the right hip dropping when standing on the left leg. Nerve?', 'Left superior gluteal nerve', ['Right superior gluteal nerve', 'Left inferior gluteal nerve', 'Left femoral nerve'], 'Gluteus medius on the stance side keeps the pelvis level.'),
  Q(71, 'Anatomy', 'An interscalene brachial plexus block is placed between:', 'Anterior and middle scalene muscles', ['Middle and posterior scalenes', 'Sternocleidomastoid and anterior scalene', 'Clavicle and first rib'], 'The trunks of the plexus pass through the interscalene triangle.'),
  Q(72, 'Microbiology', 'Oral thrush in an asthmatic using inhaled steroids. Organism?', 'Candida albicans', ['Aspergillus', 'HSV', 'Strep pyogenes'], 'Rinse the mouth after inhaled steroids.'),
  Q(73, 'Microbiology', 'Painless indurated ulcer on the glans; corkscrew motile organisms. Treatment?', 'Penicillin G', ['Doxycycline first-line', 'Azithromycin', 'Ceftriaxone'], 'Primary syphilis; benzathine penicillin.'),
  Q(74, 'Pathology', 'Migratory superficial thrombophlebitis suggests:', 'Pancreatic carcinoma', ['Colon cancer', 'Lymphoma', 'Leukemia'], 'Trousseau syndrome from mucin-producing adenocarcinomas.'),
  Q(75, 'Endocrinology', 'In early pregnancy, TSH falls as hCG rises. Why?', 'hCG is structurally similar to TSH', ['Estrogen suppresses TSH', 'Placental T4', 'Iodine deficiency'], 'hCG shares the α subunit and weakly activates TSH receptors.'),
  Q(76, 'Cardiology', 'Repair of a membranous VSD risks injury to:', 'The AV bundle (His)', ['SA node', 'Right coronary artery', 'Mitral valve'], 'The bundle of His runs along the inferior rim of the membranous septum.'),
  Q(77, 'Cardiology', 'A woman shortly after delivery has heart failure with a dilated ventricle. Diagnosis?', 'Peripartum cardiomyopathy', ['Hypertrophic cardiomyopathy', 'Constrictive pericarditis', 'Amyloidosis'], 'Dilated cardiomyopathy in the last month of pregnancy or months after.'),
  Q(78, 'Hematology', 'Black pigment in monocytes in malaria is made from:', 'Hemoglobin (hemozoin)', ['Melanin', 'Bilirubin', 'Iron-free porphyrin'], 'The parasite digests hemoglobin and crystallizes heme.'),
  Q(79, 'Pharmacology', 'Rodenticide (superwarfarin) poisoning affects:', 'γ-carboxylation of glutamate residues', ['Platelet aggregation', 'Fibrinogen synthesis', 'Antithrombin activity'], 'Vitamin K epoxide reductase is blocked; treat with vitamin K.'),
  Q(80, 'Behavioral Science', 'An obese man has researched diets and asks for a diet plan. Stage of change?', 'Preparation', ['Precontemplation', 'Contemplation', 'Maintenance'], 'He intends to act soon and is taking steps.'),
  Q(81, 'Pharmacology', 'A young woman with an MI. Key test?', 'Urine toxicology for cocaine', ['Lipid panel only', 'ANA', 'Genetic testing'], 'Cocaine causes vasospasm and thrombosis.'),
  Q(82, 'Pharmacology', 'MI at a rural hospital without PCI. Treatment?', 'Thrombolysis (e.g., tenecteplase)', ['Heparin alone', 'Warfarin', 'Delay until transfer'], 'Fibrinolytics within 12 hours if PCI is not available within 120 minutes.'),
  Q(83, 'Pathology', 'A 6-month-old has conjugated hyperbilirubinemia and pale stools. Diagnosis?', 'Biliary atresia', ['Gilbert syndrome', 'Crigler-Najjar', 'Physiologic jaundice'], 'Needs Kasai procedure.'),
  Q(84, 'Anatomy', 'Refractory hiccups treated surgically. Which nerve?', 'Phrenic nerve', ['Vagus nerve', 'Intercostal nerve', 'Recurrent laryngeal'], 'Phrenic carries motor fibers to the diaphragm.'),
  Q(85, 'Rheumatology', 'Biventricular heart failure with fingertip ulcers and skin tightening. Diagnosis?', 'Systemic sclerosis', ['Lupus', 'Amyloidosis', 'Sarcoidosis'], 'Myocardial fibrosis causes heart failure in scleroderma.'),
  Q(86, 'Neurology', 'The neural tube closes in week:', '4', ['2', '6', '8'], 'Anterior and posterior neuropores close around days 25-27.'),
  Q(87, 'Microbiology', 'After splenectomy from trauma, which vaccines?', 'Pneumococcal, meningococcal and Hib', ['BCG', 'Yellow fever', 'Rotavirus'], 'Encapsulated organisms cause overwhelming sepsis.'),
  Q(88, 'Pharmacology', 'A drug lowers preload and stroke volume. Which?', 'Nitroglycerin', ['Hydralazine', 'Dobutamine', 'Phenylephrine'], 'Venodilation reduces preload.'),
  Q(89, 'Behavioral Science', 'A mayor wants fewer childhood asthma attacks. Best measure?', 'Replace diesel vehicles with electric ones', ['Distribute inhalers', 'Build more hospitals', 'Ban pets'], 'Primary prevention reduces exposure to particulate pollution.'),
  Q(90, 'Biochemistry', 'A cytosolic protein is to be secreted. What must be added?', 'An N-terminal signal sequence', ['A C-terminal KDEL sequence', 'Mannose-6-phosphate', 'A nuclear localization signal'], 'The signal peptide directs translation to the rough ER.'),
  Q(91, 'Pharmacology', 'Isotretinoin treats acne by:', 'Reducing sebum production', ['Killing C. acnes directly', 'Inhibiting androgens', 'Increasing keratinization'], 'It shrinks sebaceous glands.'),
  Q(92, 'Physiology', 'During a panic attack with tetany. Changes?', 'Free calcium down, total calcium normal', ['Total calcium down', 'PTH down', 'Free calcium up'], 'Alkalosis makes albumin bind more calcium.'),
  Q(93, 'Physiology', 'Nephrogenic diabetes insipidus. ADH and serum osmolality?', 'Both high', ['Both low', 'ADH low, osmolality high', 'ADH high, osmolality low'], 'Kidneys do not respond to ADH, so plasma becomes concentrated.'),
  Q(94, 'Endocrinology', 'A woman with PCOS on day 21 of her cycle. Expected?', 'Low progesterone', ['High progesterone', 'High FSH', 'LH surge'], 'Anovulation means no corpus luteum.'),
  Q(95, 'Endocrinology', 'Endometrial biopsy shows coiled glands. Phase?', 'Secretory (luteal)', ['Proliferative', 'Menstrual', 'Follicular'], 'Progesterone makes glands tortuous and secretory.'),
  Q(96, 'Psychiatry', 'Psychosis for 2 weeks in a man with a 3-year history of manic episodes. Diagnosis?', 'Bipolar I disorder with psychotic features', ['Schizophrenia', 'Brief psychotic disorder', 'Schizoaffective disorder'], 'Psychosis only during mood episodes fits bipolar disorder.'),
  Q(97, 'Behavioral Science', 'A dying patient wants her children to make the treatment decisions. Next step?', 'Speak with the children as she asked', ['Insist she decide', 'Seek a court order', 'Ask the ethics committee'], 'Patients may waive their right to information and delegate decisions.'),
  Q(98, 'Psychiatry', 'A patient raised by an aunt says his therapist does not care because the therapist took leave. Phenomenon?', 'Transference', ['Countertransference', 'Projection', 'Splitting'], 'The patient projects feelings about past figures onto the therapist.'),
  Q(99, 'Behavioral Science', 'A 16-year-old asks for contraception. Next step?', 'Assess her knowledge of safe sex', ['Inform her mother', 'Refuse without consent', 'Do a pregnancy test only'], 'Minors may get contraception confidentially; counsel her.'),
  Q(100, 'Behavioral Science', 'A Catholic man after MI is anxious when alone. Next step?', 'Ask if he would like to speak to a chaplain', ['Benzodiazepines', 'Bedside attendant', 'Psychiatry consult'], 'Address spiritual needs first.'),
  Q(101, 'Psychiatry', 'Agitated teenager with dilated pupils, picking at "bugs" under his skin, and eroded teeth. Drug?', 'Methamphetamine', ['PCP', 'Alcohol', 'Marijuana'], 'Formication and "meth mouth" are classic.'),
];
