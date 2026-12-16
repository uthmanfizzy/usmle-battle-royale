/**
 * Past Step 1 · Recall set 87: an undated list of 204 topic recalls, many with the answer, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_87 = [
  Q(1, 'Pathology', 'Central lung tumor with hypercalcemia. Type?', 'Squamous cell carcinoma', ['Small cell carcinoma', 'Adenocarcinoma', 'Carcinoid'], 'PTHrP.'),
  Q(2, 'Physiology', 'ARDS has pulmonary edema with what wedge pressure?', 'Normal PCWP', ['High PCWP', 'Low PCWP', 'Variable'], 'Noncardiogenic.'),
  Q(3, 'Pathology', 'Kartagener syndrome leads to:', 'Bronchiectasis', ['Emphysema', 'Pneumothorax', 'Pulmonary fibrosis'], 'Dynein arm defect.'),
  Q(4, 'Physiology', 'Which lung volume increases in emphysema?', 'Residual volume', ['FEV1', 'Vital capacity', 'DLCO'], 'Air trapping.'),
  Q(5, 'Anatomy', 'Aspiration while upright most often enters the:', 'Right lower lobe', ['Right upper lobe', 'Left lower lobe', 'Right middle lobe'], 'Supine: superior segment/posterior upper lobe.'),
  Q(6, 'Physiology', 'Particles larger than 10 µm are trapped in the:', 'Nose and upper airways', ['Alveoli', 'Respiratory bronchioles', 'Terminal bronchioles'], 'Impaction.'),
  Q(7, 'Reproductive', 'Down syndrome second-trimester screen:', 'Low AFP, high hCG, low estriol, high inhibin', ['High AFP', 'Low hCG', 'All normal'], 'Quad screen.'),
  Q(8, 'Pharmacology', 'Letrozole works by:', 'Inhibiting aromatase', ['Blocking estrogen receptors', 'GnRH agonism', 'Progesterone antagonism'], 'Postmenopausal breast cancer.'),
  Q(9, 'Reproductive', 'Excess estrogen in obese women with PCOS comes from:', 'Aromatization of androgens in adipose tissue', ['Ovarian granulosa cells', 'Adrenal estrogen', 'Placenta'], 'Peripheral conversion.'),
  Q(10, 'Reproductive', 'Hot flashes, atrophic vagina, osteoporosis and amenorrhea in a 50-year-old:', 'Menopause', ['Hyperthyroidism', 'Pituitary tumor', 'PCOS'], 'High FSH.'),
  Q(11, 'Anatomy', 'Perineal tear during delivery injures the:', 'Pudendal nerve', ['Obturator nerve', 'Femoral nerve', 'Genitofemoral nerve'], 'Sensation and external sphincter.'),
  Q(12, 'Anatomy', 'Stylopharyngeus is supplied by:', 'Glossopharyngeal nerve (IX)', ['Vagus (X)', 'Facial (VII)', 'Hypoglossal (XII)'], 'Only muscle of IX.'),
  Q(13, 'Anatomy', 'A vitelline (omphalomesenteric) duct cyst is a remnant of the:', 'Yolk stalk', ['Urachus', 'Allantois', 'Umbilical vein'], 'Meckel too.'),
  Q(14, 'Anatomy', 'Holoprosencephaly mutation:', 'Sonic hedgehog', ['FGF', 'HOX', 'WNT'], 'Midline defects.'),
  Q(15, 'Pharmacology', 'Idiopathic hypercalciuria is treated with:', 'Thiazide diuretic', ['Loop diuretic', 'Calcium supplements', 'Acetazolamide'], 'Increases DCT Ca reabsorption.'),
  Q(16, 'Pathology', 'Bladder cancer risk factor:', 'Smoking', ['Alcohol', 'Obesity', 'HPV'], 'Also aniline dyes, cyclophosphamide.'),
  Q(17, 'Pathology', 'Staghorn calculus after recurrent UTIs:', 'Struvite (ammonium magnesium phosphate)', ['Calcium oxalate', 'Uric acid', 'Cystine'], 'Urease-producing Proteus.'),
  Q(18, 'Pathology', 'Crescentic GN with hemoptysis. Antibodies against:', 'Type IV collagen in the GBM', ['ANCA PR3', 'dsDNA', 'IgA'], 'Goodpasture.'),
  Q(19, 'Physiology', 'BNP acts by:', 'Increasing cGMP to cause vasodilation and natriuresis', ['Increasing cAMP', 'Blocking ADH', 'Inhibiting Na/K ATPase'], 'Guanylyl cyclase receptor.'),
  Q(20, 'Physiology', 'The nephron segment with adjustable water permeability:', 'Collecting duct', ['Proximal tubule', 'Thick ascending limb', 'Descending limb'], 'ADH-dependent aquaporins.'),
  Q(21, 'Pharmacology', 'Acute dystonia after starting which drug?', 'Haloperidol', ['Clozapine', 'Quetiapine', 'Lithium'], 'High-potency typical antipsychotic.'),
  Q(22, 'Pharmacology', 'Clozapine requires monitoring for:', 'Agranulocytosis', ['Hepatotoxicity', 'Hypothyroidism', 'Nephrotoxicity'], 'Weekly CBC at first.'),
  Q(23, 'Psychiatry', 'Opioid withdrawal presents with:', 'Yawning, mydriasis, rhinorrhea, diarrhea, piloerection', ['Miosis and respiratory depression', 'Seizures and delirium', 'Hallucinations'], 'Treat with methadone/buprenorphine.'),
  Q(24, 'Psychiatry', 'A loner with no desire for relationships and flat affect, no psychosis:', 'Schizoid personality disorder', ['Schizotypal', 'Avoidant', 'Paranoid'], 'Prefers isolation.'),
  Q(25, 'Psychiatry', 'Mood reactivity, hypersomnia and increased appetite. Drug class?', 'MAO inhibitors', ['Lithium', 'Typical antipsychotics', 'Benzodiazepines'], 'Atypical depression.'),
  Q(26, 'Pathology', 'Bitemporal hemianopia in a child with calcified suprasellar mass:', 'Craniopharyngioma', ['Pituitary adenoma', 'Pinealoma', 'Medulloblastoma'], 'Rathke pouch.'),
  Q(27, 'Pathology', 'Hereditary demyelination of motor and sensory nerves:', 'Charcot-Marie-Tooth disease', ['Guillain-Barré', 'ALS', 'Friedreich ataxia'], 'PMP22.'),
  Q(28, 'Anatomy', 'Left homonymous hemianopia localizes to the:', 'Right optic tract', ['Left optic tract', 'Optic chiasm', 'Right optic nerve'], 'Contralateral field.'),
  Q(29, 'Anatomy', 'Lower motor neuron signs only. Site?', 'Anterior horn cells', ['Corticospinal tract', 'Dorsal columns', 'Spinothalamic tract'], 'E.g. polio, SMA.'),
  Q(30, 'Anatomy', 'Hypertensive patient with hemiballismus. Lesion?', 'Contralateral subthalamic nucleus (lenticulostriate branch)', ['Caudate', 'Cerebellum', 'Thalamus VPL'], 'Lacunar infarct.'),
  Q(31, 'Anatomy', 'CN III palsy with a dilated pupil and headache:', 'Posterior communicating artery aneurysm', ['Diabetic neuropathy', 'Cavernous sinus thrombosis', 'Basilar migraine'], 'Compression affects pupil fibers first.'),
  Q(32, 'Pathology', 'CNS phagocytes:', 'Microglia', ['Astrocytes', 'Oligodendrocytes', 'Ependymal cells'], 'Mesoderm origin.'),
  Q(33, 'Pathology', 'Syringomyelia first damages:', 'Crossing spinothalamic fibers in the anterior white commissure', ['Dorsal columns', 'Corticospinal tracts', 'Anterior horns first'], 'Cape-like pain/temperature loss.'),
  Q(34, 'Pharmacology', 'Infliximab works by:', 'Binding TNF-α', ['Blocking IL-2', 'Depleting CD20', 'Blocking IL-6'], 'Anti-TNF antibody.'),
  Q(35, 'Pathology', 'Albinism is due to:', 'Decreased tyrosinase activity', ['Failed neural crest migration', 'Melanocyte destruction', 'Excess melanin'], 'Vitiligo destroys melanocytes.'),
  Q(36, 'Pathology', 'Anti-Jo-1 antibodies are seen in:', 'Polymyositis/dermatomyositis', ['SLE', 'Scleroderma', 'Sjögren'], 'With interstitial lung disease.'),
  Q(37, 'Pathology', 'Heberden and Bouchard nodes indicate:', 'Osteoarthritis', ['Rheumatoid arthritis', 'Gout', 'Psoriatic arthritis'], 'DIP and PIP.'),
  Q(38, 'Anatomy', 'Cannot extend the thumb but can extend the wrist. Nerve?', 'Posterior interosseous nerve', ['Radial nerve above the elbow', 'Median nerve', 'Ulnar nerve'], 'Deep radial branch.'),
  Q(39, 'Pharmacology', 'Hemorrhagic cystitis is caused by:', 'Cyclophosphamide (acrolein)', ['Cisplatin', 'Methotrexate', 'Vincristine'], 'Prevent with mesna.'),
  Q(40, 'Pathology', 'TRAP-positive B-cell leukemia with splenomegaly:', 'Hairy cell leukemia', ['CLL', 'ALL', 'CML'], 'Treat with cladribine.'),
  Q(41, 'Biochemistry', 'Acute intermittent porphyria enzyme:', 'Porphobilinogen deaminase', ['ALA dehydratase', 'Uroporphyrinogen decarboxylase', 'Ferrochelatase'], 'Abdominal pain, neuropsych.'),
  Q(42, 'Pathology', 'Mechanical hemolysis from a prosthetic valve shows:', 'Schistocytes', ['Spherocytes', 'Target cells', 'Bite cells'], 'Fragmented RBCs.'),
  Q(43, 'Immunology', 'Macrophage marker:', 'CD14', ['CD3', 'CD19', 'CD56'], 'Also CD68.'),
  Q(44, 'Immunology', 'Myeloperoxidase is produced by:', 'Neutrophils (azurophilic granules)', ['Eosinophils', 'Lymphocytes', 'Platelets'], 'Makes hypochlorite.'),
  Q(45, 'Pathology', 'Familial adenomatous polyposis inheritance:', 'Autosomal dominant APC mutation', ['Autosomal recessive', 'X-linked', 'Mismatch repair'], 'Prophylactic colectomy.'),
  Q(46, 'Physiology', 'In gastrinoma, pancreatic enzymes are inactivated because:', 'Excess acid in the duodenum lowers pH', ['Enzymes are not secreted', 'Bile is absent', 'Secretin is low'], 'Causes steatorrhea.'),
  Q(47, 'Anatomy', 'Direct inguinal hernias pass:', 'Medial to the inferior epigastric vessels through Hesselbach triangle', ['Lateral to the epigastric vessels', 'Through the deep inguinal ring', 'Below the inguinal ligament'], 'Older men.'),
  Q(48, 'Anatomy', 'Splenic flexure blood supply is from the:', 'Middle colic (SMA) and left colic (IMA) arteries', ['Ileocolic artery', 'Right colic', 'Sigmoid arteries'], 'Watershed area.'),
  Q(49, 'Anatomy', 'The hepatoduodenal ligament contains:', 'Portal vein, hepatic artery and common bile duct', ['IVC', 'Splenic artery', 'Left gastric artery'], 'Portal triad.'),
  Q(50, 'Pathology', 'MEN2 is caused by a mutation in:', 'RET', ['MEN1', 'VHL', 'NF1'], 'Medullary thyroid cancer.'),
  Q(51, 'Endocrinology', 'Pseudohypoparathyroidism: calcium and PTH?', 'Low calcium, high PTH', ['High calcium, low PTH', 'Low both', 'High both'], 'End-organ resistance.'),
  Q(52, 'Endocrinology', 'Painful thyroid after a viral illness with high ESR:', 'Subacute (de Quervain) thyroiditis', ['Hashimoto', 'Graves', 'Riedel'], 'Granulomatous.'),
  Q(53, 'Anatomy', 'Aldosterone is produced in the:', 'Zona glomerulosa', ['Zona fasciculata', 'Zona reticularis', 'Medulla'], 'Salt.'),
  Q(54, 'Pathology', 'Kawasaki disease complication:', 'Coronary artery aneurysm', ['Aortic dissection', 'Renal failure', 'Stroke'], 'Give IVIG and aspirin.'),
  Q(55, 'Pathology', 'A pedunculated left atrial tumor causing syncope:', 'Myxoma', ['Rhabdomyoma', 'Angiosarcoma', 'Lipoma'], 'Most common primary cardiac tumor in adults.'),
  Q(56, 'Cardiology', 'S3 in adults indicates:', 'Systolic failure/volume overload', ['Diastolic failure', 'Aortic stenosis', 'Normal aging'], 'S4 indicates stiffness.'),
  Q(57, 'Pathology', 'Tearing chest pain radiating to the back with unequal arm pressures:', 'Aortic dissection', ['MI', 'PE', 'Pericarditis'], 'Hypertension.'),
  Q(58, 'Pharmacology', 'Before surgery for pheochromocytoma, give:', 'Phenoxybenzamine (α-blocker) first', ['Propranolol first', 'Hydralazine', 'Diuretic'], 'Avoid unopposed α.'),
  Q(59, 'Pharmacology', 'Atropine overdose antidote:', 'Physostigmine', ['Neostigmine', 'Pralidoxime', 'Naloxone'], 'Crosses the BBB.'),
  Q(60, 'Pathology', 'GIST mutation:', 'c-KIT', ['RET', 'BRAF', 'HER2'], 'Treat with imatinib.'),
  Q(61, 'Pathology', 'Pro-apoptotic protein:', 'BAX', ['BCL-2', 'BCL-xL', 'Survivin'], 'Forms mitochondrial pores.'),
  Q(62, 'Pathology', 'Brain infarcts show which necrosis?', 'Liquefactive', ['Coagulative', 'Caseous', 'Fat'], 'High lipid, enzymes.'),
  Q(63, 'Immunology', 'Hashimoto thyroiditis antibodies:', 'Anti-TPO and antithyroglobulin', ['TSI', 'Anti-TSH receptor blocking only', 'ANA'], 'Autoimmune.'),
  Q(64, 'Immunology', 'Rheumatic fever is which hypersensitivity type?', 'Type II', ['Type I', 'Type III', 'Type IV'], 'Molecular mimicry with M protein.'),
  Q(65, 'Pharmacology', 'Maraviroc blocks HIV by binding:', 'CCR5', ['gp41', 'Integrase', 'Reverse transcriptase'], 'Enfuvirtide blocks gp41 fusion.'),
  Q(66, 'Pharmacology', 'Acyclovir is an analog of:', 'Guanosine', ['Adenosine', 'Thymidine', 'Cytidine'], 'Needs viral thymidine kinase.'),
  Q(67, 'Pharmacology', 'Rifampin works by:', 'Inhibiting DNA-dependent RNA polymerase', ['Inhibiting mycolic acid', 'Blocking 30S', 'Inhibiting DNA gyrase'], 'Red-orange fluids.'),
  Q(68, 'Pharmacology', 'Aminoglycosides work by:', 'Binding 30S and causing mRNA misreading', ['Binding 50S', 'Blocking cell wall', 'Inhibiting folate'], 'Bactericidal.'),
  Q(69, 'Microbiology', 'Congenital rubella is associated with:', 'Patent ductus arteriosus', ['Tetralogy of Fallot', 'Coarctation', 'VSD only'], 'Plus cataracts, deafness.'),
  Q(70, 'Microbiology', 'Osteomyelitis in sickle cell disease is classically due to:', 'Salmonella', ['Pseudomonas', 'E. coli', 'Strep pyogenes'], 'S aureus still common.'),
  Q(71, 'Microbiology', 'Genome segment exchange between influenza strains causing pandemics:', 'Reassortment', ['Recombination', 'Complementation', 'Phenotypic mixing'], 'Antigenic shift.'),
  Q(72, 'Microbiology', 'Cholangiocarcinoma is linked to:', 'Liver flukes (Clonorchis)', ['Schistosoma haematobium', 'Hookworm', 'Ascaris'], 'Undercooked fish.'),
  Q(73, 'Pharmacology', 'Ascaris treatment:', 'Albendazole/mebendazole', ['Praziquantel', 'Ivermectin only', 'Metronidazole'], 'Microtubule inhibitors.'),
  Q(74, 'Microbiology', 'Tinea capitis is usually caused by:', 'Trichophyton', ['Malassezia', 'Candida', 'Sporothrix'], 'Dermatophyte.'),
  Q(75, 'Microbiology', 'Clostridium perfringens alpha toxin is a:', 'Phospholipase C (lecithinase)', ['ADP-ribosyltransferase', 'Protease cleaving SNAREs', 'Superantigen'], 'Myonecrosis.'),
  Q(76, 'Pharmacology', 'First-line treatment for C. difficile colitis:', 'Oral vancomycin or fidaxomicin', ['IV vancomycin', 'Clindamycin', 'Ciprofloxacin'], 'Current guidelines.'),
  Q(77, 'Microbiology', 'Grows in 6.5% NaCl and bile:', 'Enterococcus', ['Strep pyogenes', 'Strep pneumoniae', 'Viridans strep'], 'Group D.'),
  Q(78, 'Microbiology', 'C. diphtheriae gets its toxin gene by:', 'Lysogenic conversion (specialized transduction)', ['Transformation', 'Conjugation', 'Transposition'], 'β-prophage.'),
  Q(79, 'Microbiology', 'TSST-1 causes shock by:', 'Acting as a superantigen linking MHC II and TCR', ['ADP-ribosylation', 'Cleaving SNAREs', 'Forming pores'], 'Massive cytokines.'),
  Q(80, 'Microbiology', 'Selective medium for Neisseria gonorrhoeae:', 'Thayer-Martin (VPN) agar', ['MacConkey', 'Löwenstein-Jensen', 'Bordet-Gengou'], 'Vancomycin, polymyxin, nystatin.'),
  Q(81, 'Biochemistry', 'Muscle cramps and myoglobinuria with exercise, no lactate rise:', 'McArdle disease (myophosphorylase)', ['Pompe', 'Cori', 'Von Gierke'], 'Second wind phenomenon.'),
  Q(82, 'Biochemistry', 'Glucagon increases glycogenolysis via:', 'cAMP and protein kinase A', ['IP3', 'Tyrosine kinase', 'cGMP'], 'Gs-coupled.'),
  Q(83, 'Biochemistry', 'Which enzyme produces hydrogen peroxide from superoxide?', 'Superoxide dismutase', ['Catalase', 'Glutathione peroxidase', 'Myeloperoxidase'], 'Catalase breaks it down.'),
  Q(84, 'Pharmacology', 'Fomepizole works by:', 'Inhibiting alcohol dehydrogenase', ['Inhibiting aldehyde dehydrogenase', 'Chelation', 'Activating CYP2E1'], 'Methanol or ethylene glycol.'),
  Q(85, 'Biochemistry', 'Test that distinguishes B12 from folate deficiency:', 'Methylmalonic acid', ['Homocysteine', 'MCV', 'Reticulocyte count'], 'Elevated only in B12.'),
  Q(86, 'Biochemistry', 'Most Down syndrome arises from:', 'Meiotic nondisjunction (usually maternal)', ['Robertsonian translocation', 'Mosaicism', 'Uniparental disomy'], '95%.'),
  Q(87, 'Biochemistry', 'Prader-Willi can result from:', 'Maternal uniparental disomy of chromosome 15', ['Paternal UPD 15', 'Maternal deletion', 'Trinucleotide repeat'], 'No paternal expression.'),
  Q(88, 'Pathology', 'Desmin is a marker of:', 'Muscle', ['Epithelium', 'Neurons', 'Glia'], 'Intermediate filament.'),
  Q(89, 'Biochemistry', 'I-cell disease is a failure to add:', 'Mannose-6-phosphate in the Golgi', ['Ubiquitin', 'N-linked sugars in ER', 'Signal peptide'], 'Enzymes secreted instead of reaching lysosomes.'),
  Q(90, 'Biochemistry', 'Wobble allows:', 'One tRNA to read several codons differing at the third base', ['Frameshift tolerance', 'Start at any AUG', 'Reading stop codons'], 'Degeneracy.'),
  Q(91, 'Biochemistry', 'snRNPs are required for:', 'Splicing introns', ['Capping', 'Polyadenylation', 'Translation'], 'Spliceosome; anti-Smith antibodies.'),
  Q(92, 'Behavioral Science', 'Comparing means of three or more groups:', 'ANOVA', ['t-test', 'Chi-square', 'Correlation'], 'Analysis of variance.'),
  Q(93, 'Behavioral Science', 'Increasing sample size changes power how?', 'Increases power', ['Decreases power', 'No change', 'Increases type I error'], 'Smaller standard error.'),
  Q(94, 'Behavioral Science', 'Using old records to follow exposed and unexposed groups to an outcome:', 'Retrospective cohort', ['Case-control', 'Cross-sectional', 'Prospective cohort'], 'Exposure first, in the past.'),
  Q(95, 'Pathology', 'PTEN is a tumor suppressor that normally:', 'Inhibits PI3K/AKT signaling', ['Activates Ras', 'Repairs mismatches', 'Binds E2F'], 'Lost in many cancers.'),
];
