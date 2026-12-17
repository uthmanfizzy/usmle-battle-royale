/**
 * Past Step 1 · Recall set 107: a 195-item brief recall list (from 4.pdf, pages 712-723). Topic-only items and those needing images were left out.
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

export const RECALL_SET_107 = [
  Q(1, 'Behavioral Science', 'A patient has a side effect from a newly approved drug. Report to?', 'FDA (MedWatch)', ['The drug company only', 'The pharmacist', 'No one'], 'Phase IV surveillance.'),
  Q(2, 'Behavioral Science', 'Pearson correlation r = 0.1 means:', 'A weak positive correlation', ['A strong correlation', 'Causation', 'No relationship at all'], 'r near 0 is weak.'),
  Q(3, 'Behavioral Science', 'Coffee is linked to heart disease, but coffee drinkers smoke more. Concept?', 'Confounding', ['Effect modification', 'Recall bias', 'Lead time bias'], 'Smoking relates to both exposure and outcome.'),
  Q(4, 'Behavioral Science', 'A 17-year-old asks for oral contraceptives. Best step?', 'Take a sexual history and counsel on safe sex', ['Require parental consent', 'Refuse until 18', 'Prescribe without discussion'], 'Minors can consent to contraception.'),
  Q(5, 'Behavioral Science', 'A patient\'s daughter calls from another city about her father. Best response?', 'Listen to her concerns without disclosing details', ['Answer all her questions', 'Refuse to talk at all', 'Tell her to come in'], 'Confidentiality applies; listening is fine.'),
  Q(6, 'Behavioral Science', 'A 90-year-old now wakes every few hours at night without depression. Likely?', 'Normal aging', ['Depression', 'Circadian disorder', 'Sleep apnea'], 'Older adults have less slow-wave sleep and more awakenings.'),
  Q(7, 'Behavioral Science', 'A hospice patient\'s husband wants less pain medicine because she was an alcoholic. Response?', 'Reassure that adequate pain control is the priority and addiction risk is not a concern here', ['Reduce the dose', 'Stop opioids', 'Switch to NSAIDs only'], 'Comfort is the goal in hospice.'),
  Q(8, 'Hematology', 'Megaloblastic anemia not responding to B12 or folate, improved with uridine. Diagnosis?', 'Orotic aciduria', ['OTC deficiency', 'Pernicious anemia', 'Lesch-Nyhan'], 'UMP synthase defect; no hyperammonemia.'),
  Q(9, 'Pharmacology', 'Hydroxyurea inhibits:', 'Ribonucleotide reductase', ['Thymidylate synthase', 'DHFR', 'Topoisomerase II'], 'S phase specific.'),
  Q(10, 'Immunology', 'Adenosine deaminase deficiency damages lymphocytes by blocking:', 'DNA synthesis (excess dATP inhibits ribonucleotide reductase)', ['Protein synthesis', 'Lipid synthesis', 'Glycolysis'], 'SCID.'),
  Q(11, 'Hematology', 'Fanconi anemia is a defect in:', 'DNA interstrand cross-link repair', ['Mismatch repair', 'Base excision repair', 'Telomere maintenance'], 'Pancytopenia, short stature, thumb anomalies.'),
  Q(12, 'Pathology', 'Loss of Rb allows cells to:', 'Enter S phase', ['Exit mitosis', 'Undergo apoptosis', 'Enter G0'], 'Rb holds E2F in G1.'),
  Q(13, 'Pathology', 'A transplanted liver grows larger over months. Mechanism?', 'Hepatocytes enter the cell cycle from quiescence', ['Hematopoietic stem cells', 'Fibroblasts', 'Kupffer cells'], 'Stable cells.'),
  Q(14, 'Biochemistry', 'In I-cell disease, enzymes fail to traffic from:', 'Golgi to lysosomes', ['ER to Golgi', 'Golgi to plasma membrane', 'Nucleus to cytoplasm'], 'Missing mannose-6-phosphate.'),
  Q(15, 'Pathology', 'Colon cancer without prior polyps. Test?', 'Microsatellite instability', ['APC sequencing', 'KRAS only', 'CEA'], 'Lynch syndrome (mismatch repair).'),
  Q(16, 'Genetics', 'Duchenne in a 4-year-old. Risk for his sister and brother?', 'Sister 0% affected; brother 50%', ['Both 50%', 'Both 25%', 'Both 100%'], 'X-linked recessive from a carrier mother.'),
  Q(17, 'Biochemistry', 'Raw egg white ingestion impairs conversion of alanine to glucose. Vitamin?', 'Biotin (pyruvate carboxylase)', ['Thiamine', 'B6', 'Niacin'], 'Avidin binds biotin.'),
  Q(18, 'Biochemistry', 'Hangovers with flushing after small amounts of alcohol. Deficient enzyme?', 'Aldehyde dehydrogenase', ['Alcohol dehydrogenase', 'CYP2E1', 'Catalase'], 'Acetaldehyde accumulates.'),
  Q(19, 'Biochemistry', 'Epigastric pain, high amylase and a creamy plasma layer. Deficiency?', 'Lipoprotein lipase', ['LDL receptor', 'ApoB-100', 'ApoE'], 'Chylomicrons accumulate.'),
  Q(20, 'Microbiology', 'Lipid bilayer, dsDNA, ribosomes and RNA. Organism type?', 'Bacterium', ['Virus', 'Prion', 'Viroid'], 'Viruses lack ribosomes.'),
  Q(21, 'Microbiology', 'Penicillin prophylaxis after rheumatic fever prevents:', 'Strep pyogenes reinfection', ['Staph aureus', 'Viridans strep', 'Enterococcus'], 'Recurrent carditis.'),
  Q(22, 'Microbiology', 'Whooping cough organism?', 'Bordetella pertussis', ['H. influenzae', 'Mycoplasma', 'RSV'], 'Pertussis toxin raises cAMP.'),
  Q(23, 'Microbiology', 'Infant born to a mother with chlamydia is at risk for:', 'Conjunctivitis and pneumonia', ['Meningitis', 'Hydrocephalus', 'Deafness'], 'Staccato cough at 4-12 weeks.'),
  Q(24, 'Pharmacology', 'Hemolysis after malaria treatment in G6PD deficiency. Drug?', 'Primaquine', ['Mefloquine', 'Atovaquone', 'Artemether'], 'Oxidant drug.'),
  Q(25, 'Microbiology', 'Itchy burrow lines in finger web spaces. Diagnosis?', 'Scabies', ['Tinea', 'Eczema', 'Lice'], 'Treat with permethrin.'),
  Q(26, 'Microbiology', 'Staph aureus bacteremia followed by back pain. Next step?', 'MRI of the spine', ['Repeat blood cultures only', 'X-ray', 'NSAIDs'], 'Rule out vertebral osteomyelitis or epidural abscess.'),
  Q(27, 'Microbiology', 'HIV with CD4 350 and lobar pneumonia. Organism?', 'Strep pneumoniae', ['Pneumocystis', 'MAC', 'Cryptococcus'], 'Opportunistic organisms need lower counts.'),
  Q(28, 'Pathology', 'Right lower quadrant pain, adnexal fullness and negative pregnancy test. Diagnosis?', 'Ovarian torsion', ['Ectopic pregnancy', 'Appendicitis', 'PID'], 'Adnexal mass twists its pedicle.'),
  Q(29, 'Pharmacology', 'Rheumatoid arthritis patient on a TNF inhibitor develops cough and night sweats. Concern?', 'Reactivated tuberculosis', ['Lymphoma only', 'Drug lupus', 'Sarcoidosis'], 'Screen for latent TB before starting.'),
  Q(30, 'Pharmacology', 'Visual loss with red-green color blindness on TB drugs. Drug?', 'Ethambutol', ['Isoniazid', 'Rifampin', 'Pyrazinamide'], 'Optic neuritis.'),
  Q(31, 'Pharmacology', 'Acyclovir resistance mechanism?', 'Thymidine kinase mutation', ['DNA polymerase mutation only', 'Efflux pump', 'Protease mutation'], 'Use foscarnet.'),
  Q(32, 'Immunology', 'Hereditary angioedema is mediated by:', 'Bradykinin', ['Histamine', 'IgE', 'Leukotrienes'], 'C1 inhibitor deficiency; avoid ACE inhibitors.'),
  Q(33, 'Immunology', 'Recurrent skin abscesses with abnormal DHR test. Organism?', 'Staph aureus', ['Pseudomonas', 'Strep pyogenes', 'E. coli'], 'Catalase-positive organisms in CGD.'),
  Q(34, 'Immunology', 'Graft rejected during surgery. Vessel finding?', 'Thrombosis and fibrinoid necrosis of vessels', ['Intimal fibrosis', 'Lymphocytic tubulitis', 'Normal vessels'], 'Hyperacute rejection.'),
  Q(35, 'Pharmacology', 'Tacrolimus works by:', 'Inhibiting calcineurin and IL-2 transcription', ['Blocking mTOR', 'Depleting B cells', 'Inhibiting purine synthesis'], 'Binds FKBP.'),
  Q(36, 'Pathology', 'Most specific sign of apoptosis in an experiment?', 'Caspase activation with membrane blebbing', ['Cell swelling', 'Inflammation', 'Loss of membrane integrity'], 'Executioner caspases 3 and 7.'),
  Q(37, 'Pathology', 'Renal failure in myeloma. Deposits?', 'Light chains (Bence Jones casts)', ['IgA', 'Complement', 'Uric acid'], 'Myeloma kidney.'),
  Q(38, 'Pathology', 'Lung cancer in a man who spends most of his time in a basement. Exposure?', 'Radon', ['Asbestos', 'Silica', 'Arsenic'], 'Second cause after smoking.'),
  Q(39, 'Pathology', 'Osteosarcoma metastasizes most often to:', 'Lung', ['Brain', 'Liver', 'Bone marrow'], 'Hematogenous spread.'),
  Q(40, 'Pharmacology', 'Shock not responding to fluids. Vasopressor?', 'Norepinephrine', ['Dopamine always', 'Isoproterenol', 'Dobutamine alone'], 'First choice in septic shock.'),
  Q(41, 'Cardiology', 'Heart rate 40 with dissociated P waves. Defect?', 'AV node conduction', ['SA node', 'Bundle branches', 'Ventricle'], 'Complete heart block.'),
  Q(42, 'Pathology', 'Young woman with a beaded renal artery and hypertension. Diagnosis?', 'Fibromuscular dysplasia', ['Atherosclerosis', 'PAN', 'Takayasu'], 'String of beads on angiography.'),
  Q(43, 'Cardiology', 'Dilated heart with EF 20% and normal coronary arteries. Diagnosis?', 'Idiopathic dilated cardiomyopathy', ['Ischemic cardiomyopathy', 'HOCM', 'Restrictive cardiomyopathy'], 'Systolic failure.'),
  Q(44, 'Cardiology', 'Left atrial mass with a diastolic plop. Tumor?', 'Myxoma', ['Rhabdomyoma', 'Angiosarcoma', 'Lipoma'], 'Most common primary cardiac tumor in adults.'),
  Q(45, 'Pathology', 'Palpable purpura in a child after a URI. Deposits?', 'IgA immune complexes', ['IgG', 'IgE', 'Complement only'], 'Henoch-Schönlein purpura.'),
  Q(46, 'Pharmacology', 'Antihypertensive that causes ankle edema?', 'Amlodipine', ['Lisinopril', 'Metoprolol', 'Chlorthalidone'], 'Dihydropyridine CCB.'),
  Q(47, 'Pharmacology', 'Ezetimibe works by:', 'Blocking intestinal cholesterol absorption (NPC1L1)', ['Inhibiting HMG-CoA reductase', 'Activating PPARα', 'Binding bile acids'], 'Lowers LDL.'),
  Q(48, 'Endocrinology', 'Salt wasting and virilization in a newborn girl. Test?', '17-hydroxyprogesterone', ['Cortisol', 'DHEA-S', 'Renin only'], '21-hydroxylase deficiency.'),
  Q(49, 'Endocrinology', 'Newborn with TSH 22 and normal T4. Next step?', 'Repeat TSH and free T4', ['Start thyroxine immediately', 'Test the mother only', 'Thyroid scan'], 'Mild elevations can be transient.'),
  Q(50, 'Endocrinology', 'Type 1 diabetes antibodies?', 'Anti-glutamic acid decarboxylase', ['Anti-TPO', 'Anti-insulin receptor', 'Anti-TSH receptor'], 'Autoimmune islet destruction.'),
  Q(51, 'Pharmacology', 'Antithyroid drug in the first trimester?', 'Propylthiouracil', ['Methimazole', 'Radioactive iodine', 'Potassium iodide'], 'Methimazole is teratogenic early.'),
  Q(52, 'Pathology', 'Portal hypertension raises pressure in which vein draining to the anorectum?', 'Superior rectal', ['Inferior rectal', 'Middle rectal', 'Internal iliac'], 'Portocaval anastomosis.'),
  Q(53, 'Pathology', 'Lower esophageal erosions in GERD are from:', 'Transient LES relaxation', ['Excess saliva', 'Achalasia', 'Gastric atrophy'], 'Reflux of acid.'),
  Q(54, 'Pathology', 'Liver nodules after colon cancer resection. Diagnosis?', 'Metastatic carcinoma', ['Cirrhosis', 'Hepatic adenoma', 'Focal nodular hyperplasia'], 'Most liver tumors are metastases.'),
  Q(55, 'Pathology', 'Thrombocytopenia in cirrhosis is due to:', 'Splenic sequestration (and low thrombopoietin)', ['Marrow failure', 'Antibodies', 'DIC'], 'Portal hypertension causes splenomegaly.'),
  Q(56, 'Pathology', 'Strongest risk factor for pancreatic cancer?', 'Smoking', ['Alcohol', 'Diabetes', 'Coffee'], 'Diabetes and chronic pancreatitis also contribute.'),
  Q(57, 'Pharmacology', 'H2 blocker that causes gynecomastia?', 'Cimetidine', ['Ranitidine', 'Famotidine', 'Omeprazole'], 'Antiandrogen and CYP inhibitor.'),
  Q(58, 'Hematology', 'Teen with fever, lymphadenopathy, WBC 70,000 lymphocytes, anemia and low platelets. Diagnosis?', 'Acute lymphoblastic leukemia', ['Mononucleosis', 'CLL', 'CML'], 'Cytopenias suggest marrow replacement.'),
  Q(59, 'Hematology', 'Skin necrosis after starting warfarin. Deficiency?', 'Protein C', ['Antithrombin', 'Factor V', 'Protein S only'], 'Short half-life of protein C.'),
  Q(60, 'Pharmacology', 'Warfarin inhibits:', 'γ-carboxylation of clotting factors (VKORC1)', ['Thrombin directly', 'Factor Xa directly', 'Platelet ADP receptor'], 'Factors II, VII, IX, X.'),
  Q(61, 'Hematology', 'Iron deficiency raises:', 'Free erythrocyte protoporphyrin', ['Ferritin', 'Serum iron', 'Transferrin saturation'], 'Also raised in lead poisoning.'),
  Q(62, 'Anatomy', 'Pharyngeal and upper esophageal pain sensation is carried by:', 'Glossopharyngeal and vagus nerves', ['Phrenic nerve', 'Hypoglossal nerve', 'Sympathetic trunk only'], 'Vagus supplies the esophagus.'),
  Q(63, 'Anatomy', 'Humeral shaft fracture injures:', 'Radial nerve', ['Axillary', 'Median', 'Ulnar'], 'Wrist drop.'),
  Q(64, 'Anatomy', 'Carpal tunnel test with sustained wrist flexion?', 'Phalen test', ['Tinel at elbow', 'Finkelstein', 'Froment sign'], 'Reproduces median nerve symptoms.'),
  Q(65, 'Pathology', 'Acute kidney injury after starting chemotherapy for lymphoma. Biopsy?', 'Uric acid crystals in tubules', ['Immune complexes', 'Light chain casts', 'Eosinophils'], 'Tumor lysis.'),
  Q(66, 'Microbiology', 'Septic arthritis in a sexually active young adult. Organism?', 'Neisseria gonorrhoeae', ['Staph aureus', 'Strep pyogenes', 'Pseudomonas'], 'Migratory arthritis and tenosynovitis.'),
  Q(67, 'Pharmacology', 'Osteoporosis treatment?', 'Alendronate', ['Calcitriol only', 'Glucocorticoids', 'Heparin'], 'Bisphosphonate.'),
  Q(68, 'Pathology', 'Infant with subdural hemorrhage and posterior rib fractures. Diagnosis?', 'Child abuse (shaken baby)', ['Osteogenesis imperfecta', 'Vitamin K deficiency', 'Accidental fall'], 'Report to protective services.'),
  Q(69, 'Neurology', 'Friedreich ataxia mutation?', 'GAA repeat expansion (frataxin)', ['CAG repeat', 'CGG repeat', 'CTG repeat'], 'Autosomal recessive; cardiomyopathy.'),
  Q(70, 'Neurology', 'Personality change, aphasia and Pick bodies. Diagnosis?', 'Frontotemporal dementia', ['Alzheimer', 'Lewy body', 'Vascular'], 'Tau inclusions.'),
  Q(71, 'Pharmacology', 'Diabetic peripheral neuropathy treatment?', 'Gabapentin (or pregabalin, duloxetine)', ['Morphine first', 'Phenytoin', 'Ibuprofen'], 'Neuropathic pain.'),
  Q(72, 'Psychiatry', 'Male with BMI 34 who binges then induces vomiting. Diagnosis?', 'Bulimia nervosa', ['Binge eating disorder', 'Anorexia binge-purge type', 'OCD'], 'Weight may be normal or high.'),
  Q(73, 'Pharmacology', 'Treatment-resistant schizophrenia drug?', 'Clozapine', ['Haloperidol', 'Lithium', 'Risperidone'], 'Monitor for agranulocytosis.'),
  Q(74, 'Psychiatry', 'Piloerection and diarrhea are withdrawal from:', 'Opioids', ['Alcohol', 'Cocaine', 'Benzodiazepines'], 'Yawning and mydriasis too.'),
  Q(75, 'Pharmacology', 'Antidepressant to avoid in uncontrolled hypertension?', 'Venlafaxine', ['Sertraline', 'Mirtazapine', 'Escitalopram'], 'SNRIs raise blood pressure.'),
  Q(76, 'Physiology', 'ACE inhibitors: GFR and RBF?', 'GFR down slightly, RBF up', ['Both down', 'Both up', 'GFR up, RBF down'], 'Efferent arteriole dilates.'),
  Q(77, 'Physiology', 'Renal O2 consumption is mainly from reabsorption of:', 'Sodium', ['Potassium', 'Glucose', 'Urea'], 'Na/K ATPase drives most transport.'),
  Q(78, 'Physiology', 'Diarrhea causes which acid-base change?', 'Normal anion gap metabolic acidosis', ['High anion gap acidosis', 'Metabolic alkalosis', 'Respiratory acidosis'], 'Bicarbonate loss with chloride retention.'),
  Q(79, 'Pathology', 'Mixed cryoglobulinemia is associated with:', 'Hepatitis C', ['Hepatitis A', 'HIV', 'EBV'], 'Purpura, arthralgias and glomerulonephritis.'),
  Q(80, 'Pharmacology', 'First-line antihypertensive for an African American patient?', 'Thiazide (or CCB)', ['ACE inhibitor alone', 'β-blocker', 'α-blocker'], 'Better response to diuretics and CCBs.'),
  Q(81, 'Anatomy', 'Umbilical discharge with a tender mass below the umbilicus. Defect?', 'Urachus', ['Vitelline duct', 'Umbilical vein', 'Allantois artery'], 'Urachal cyst or sinus.'),
  Q(82, 'Endocrinology', 'Androgens that drive teenage acne act through:', 'Intracellular (nuclear) receptors', ['G protein receptors', 'Tyrosine kinase receptors', 'Ion channels'], 'Steroid hormones.'),
  Q(83, 'Anatomy', 'Ligating the ovarian vessels in the suspensory ligament risks injury to:', 'Ureter', ['Obturator nerve', 'Uterine artery', 'Bladder'], 'Ureter runs nearby at the pelvic brim.'),
  Q(84, 'Pathology', 'Young man with respiratory symptoms and high β-hCG. Likely?', 'Metastatic germ cell tumor (choriocarcinoma)', ['Small cell lung cancer', 'Pneumonia', 'Sarcoidosis'], 'Testicular origin.'),
  Q(85, 'Physiology', 'Carbon monoxide poisoning inhibits:', 'Oxidative phosphorylation (cytochrome oxidase) and O2 delivery', ['Glycolysis', 'Fatty acid synthesis', 'Urea cycle'], 'Also binds hemoglobin.'),
  Q(86, 'Pharmacology', 'Pulmonary arterial hypertension drug target?', 'Endothelin-1 receptor (bosentan)', ['β1 receptor', 'Angiotensin receptor', 'Aldosterone'], 'Also prostacyclins and PDE5 inhibitors.'),
  Q(87, 'Pathology', 'Blue-gray patch over the sacrum of an infant. Cells?', 'Dermal melanocytes', ['Epidermal melanocytes', 'Mast cells', 'Endothelial cells'], 'Mongolian spot.'),
  Q(88, 'Biochemistry', 'Common viral vector for gene therapy?', 'Adenovirus (or AAV)', ['HIV unmodified', 'Rotavirus', 'Influenza'], 'Delivers DNA into cells.'),
  Q(89, 'Pathology', 'Moldy stored grains and liver cancer. Mechanism?', 'Aflatoxin causes TP53 mutation', ['Viral integration', 'Iron overload', 'Alcohol metabolite'], 'Aspergillus flavus.'),
  Q(90, 'Pathology', 'Ovarian teratoma karyotype?', '46,XX', ['46,XY', '45,X', '47,XXY'], 'Derived from germ cells after meiosis I.'),
];
