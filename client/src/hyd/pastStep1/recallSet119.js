/**
 * Past Step 1 · Recall set 119: Study notes from 4.pdf pages 119-128: flashcards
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

export const RECALL_SET_119 = [
  Q(1, 'Pharmacology', 'Which subcutaneous antibody against IgE treats severe allergic asthma?', 'Omalizumab', ['Mepolizumab', 'Montelukast', 'Infliximab'], 'Binds free IgE.'),
  Q(2, 'Pathology', 'A common cause of lower GI bleeding in the elderly is which?', 'Ischemic colitis (or diverticulosis)', ['Meckel diverticulum', 'Juvenile polyps', 'Intussusception'], 'Watershed areas such as the splenic flexure.'),
  Q(3, 'Pharmacology', 'Continuous leuprolide lowers testosterone in prostate cancer by what?', 'Downregulating pituitary GnRH receptors', ['Blocking androgen receptors', 'Inhibiting 5α-reductase', 'Blocking adrenal synthesis'], 'Initial flare can occur.'),
  Q(4, 'Behavioral Science', 'What does a p-value represent?', 'The probability of a result at least this extreme if the null hypothesis is true', ['The probability the null is true', 'The effect size', 'The power'], 'p < 0.05 rejects the null by convention.'),
  Q(5, 'Pathology', 'Chronic hemolytic anemia predisposes to which complication?', 'Pigment (calcium bilirubinate) gallstones', ['Cholesterol gallstones', 'Kidney stones', 'Gout only'], 'Seen in hereditary spherocytosis and sickle cell.'),
  Q(6, 'Pathology', 'Which seronegative arthritis causes progressive spinal stiffness in young men?', 'Ankylosing spondylitis', ['Rheumatoid arthritis', 'Gout', 'Osteoarthritis'], 'HLA-B27; bamboo spine.'),
  Q(7, 'Pharmacology', 'Which drugs treat aspirin-exacerbated respiratory disease?', 'Leukotriene receptor antagonists (montelukast)', ['β-blockers', 'More NSAIDs', 'Antihistamines'], 'COX blockade shunts arachidonate to leukotrienes.'),
  Q(8, 'Biochemistry', 'Which compound is a pyrimidine precursor?', 'Orotic acid', ['IMP', 'Uric acid', 'PRPP only'], 'Pyrimidine ring formed before attaching to PRPP.'),
  Q(9, 'Biochemistry', 'Alkaptonuria causes which long-term complication?', 'Ochronotic arthropathy', ['Renal stones only', 'Cataracts', 'Neuropathy'], 'Homogentisic acid deposits in cartilage.'),
  Q(10, 'Pathology', 'Acanthosis means thickening of which epidermal layer?', 'Stratum spinosum', ['Stratum corneum', 'Stratum basale', 'Stratum granulosum'], 'Seen in psoriasis.'),
  Q(11, 'Pharmacology', 'What is given with cidofovir to reduce nephrotoxicity?', 'Probenecid and IV saline', ['Mesna', 'Amifostine', 'Allopurinol'], 'Probenecid blocks tubular uptake.'),
  Q(12, 'Neurology', 'Wernicke area corresponds to which Brodmann area?', 'Area 22', ['Area 44', 'Area 4', 'Area 17'], 'Superior temporal gyrus.'),
  Q(13, 'Genetics', 'What is heteroplasmy?', 'Mixture of mutant and normal mitochondrial genomes in one cell', ['Two different nuclear alleles', 'Uniparental disomy', 'Mosaicism of chromosomes'], 'Explains variable severity of mitochondrial disease.'),
  Q(14, 'Pathology', 'The strongest risk factor for thyroid cancer is what?', 'Childhood head and neck radiation', ['Iodine excess', 'Smoking', 'Hashimoto thyroiditis for papillary cancer'], 'Especially papillary carcinoma.'),
  Q(15, 'Pharmacology', 'High-dose bupropion can cause what?', 'Seizures', ['Sexual dysfunction', 'Weight gain', 'Hypotension'], 'Avoid in eating disorders.'),
  Q(16, 'Physiology', 'Somatomedin C is another name for what?', 'IGF-1', ['Growth hormone', 'Somatostatin', 'Insulin'], 'Made in the liver in response to GH.'),
  Q(17, 'Microbiology', 'The urea breath test detects what?', 'Labeled CO2 from urease activity', ['Ammonia', 'Hydrogen', 'Methane'], 'Diagnoses H. pylori.'),
  Q(18, 'Physiology', 'Nitrogen narcosis in deep divers is caused by what?', 'Nitrogen dissolving in neural membranes', ['Nitrogen bubbles in vessels', 'Oxygen toxicity', 'CO2 retention'], 'Euphoria and impaired judgment at depth.'),
  Q(19, 'Immunology', 'Mast cell degranulation in allergy requires what?', 'Cross-linking of surface-bound IgE by antigen', ['IgG binding', 'Complement C3b', 'T-cell contact'], 'Type I hypersensitivity.'),
  Q(20, 'Physiology', 'Which lab finding is common to all forms of shock?', 'Elevated lactate', ['Low potassium', 'High bicarbonate', 'Low glucose always'], 'Anaerobic metabolism.'),
  Q(21, 'Pharmacology', 'Valproate can cause which GI toxicity?', 'Hepatic necrosis and pancreatitis', ['Gingival hyperplasia', 'Peptic ulcers', 'Cholestasis only'], 'Also neural tube defects.'),
  Q(22, 'Pharmacology', 'Antidote for acetaminophen overdose?', 'N-acetylcysteine', ['Fomepizole', 'Naloxone', 'Flumazenil'], 'Replenishes glutathione.'),
  Q(23, 'Pharmacology', 'Best treatment for antipsychotic-induced akathisia?', 'Propranolol', ['Haloperidol', 'Levodopa', 'Physostigmine'], 'Benzodiazepines also help.'),
  Q(24, 'Microbiology', 'The Quellung reaction identifies which organism?', 'Streptococcus pneumoniae (capsule swelling)', ['Staphylococcus aureus', 'Neisseria gonorrhoeae', 'E. coli'], 'Antibody binding swells the capsule.'),
  Q(25, 'Microbiology', 'A newborn of an HBsAg-positive mother should receive what?', 'HBIG and hepatitis B vaccine at birth', ['Vaccine at 2 months only', 'Lamivudine', 'Nothing'], 'Passive plus active immunization.'),
  Q(26, 'Pharmacology', 'Antihypertensive of choice in diabetics with albuminuria?', 'ACE inhibitor', ['Hydrochlorothiazide', 'Atenolol', 'Hydralazine'], 'Slows nephropathy.'),
  Q(27, 'Pharmacology', 'Antiepileptic of choice in neonatal seizures?', 'Phenobarbital', ['Valproate', 'Carbamazepine', 'Ethosuximide'], 'Long used first line.'),
  Q(28, 'Pharmacology', 'Which test monitors warfarin therapy?', 'PT/INR', ['PTT', 'Anti-Xa level', 'Bleeding time'], 'Heparin is monitored by PTT.'),
  Q(29, 'Pharmacology', 'Which drugs treat restless legs syndrome?', 'Dopamine agonists such as ropinirole', ['Haloperidol', 'SSRIs', 'Antihistamines'], 'Check iron stores.'),
  Q(30, 'Pharmacology', 'Treatment for Wilson disease?', 'Penicillamine (copper chelator)', ['Deferoxamine', 'Phlebotomy', 'Dimercaprol only'], 'Trientine and zinc are alternatives.'),
  Q(31, 'Pharmacology', 'Best treatment for dermatophyte nail infections?', 'Terbinafine', ['Nystatin', 'Fluconazole only', 'Amphotericin'], 'Inhibits squalene epoxidase.'),
  Q(32, 'Pharmacology', 'Initial drug for acute pulmonary edema from heart failure?', 'Loop diuretic', ['β-blocker', 'Digoxin', 'Verapamil'], 'Furosemide also venodilates.'),
  Q(33, 'Pathology', 'Achalasia results from loss of which structure?', 'Myenteric (Auerbach) plexus neurons', ['Submucosal (Meissner) plexus', 'Interstitial cells of Cajal', 'Vagal motor nucleus'], 'Bird-beak on barium swallow.'),
  Q(34, 'Genetics', 'MEN1 is caused by a mutation on which chromosome?', 'Chromosome 11 (menin)', ['Chromosome 10 (RET)', 'Chromosome 3', 'Chromosome 17'], 'Autosomal dominant.'),
  Q(35, 'Microbiology', 'Why does Mycoplasma cause hemolysis?', 'Antigenic similarity between the organism and red cell I antigen', ['Hemolysin toxin', 'Splenic sequestration', 'Complement deficiency'], 'Cold IgM agglutinins.'),
  Q(36, 'Pathology', 'A pineal tumor classically causes which signs?', 'Upward gaze palsy and pupils that react to accommodation but not light', ['Bitemporal hemianopia', 'Homonymous hemianopia', 'Horner syndrome'], 'Parinaud syndrome.'),
  Q(37, 'Pharmacology', 'Which drugs raise lithium levels?', 'Thiazides, NSAIDs and ACE inhibitors', ['Loop diuretics only', 'Theophylline', 'Caffeine'], 'Tremor and ataxia signal toxicity.'),
  Q(38, 'Microbiology', 'Nontreponemal tests (VDRL, RPR) detect antibodies against what?', 'Cardiolipin', ['Treponemal proteins', 'Flagellin', 'Capsule'], 'False positives in lupus.'),
  Q(39, 'Pathology', 'Caseating granulomas contain which cells?', 'Epithelioid macrophages and Langhans giant cells', ['Neutrophils only', 'Eosinophils', 'Plasma cells only'], 'Tuberculosis.'),
  Q(40, 'Neurology', 'A lacunar stroke of the internal capsule (posterior limb) causes what?', 'Pure motor hemiparesis of face, arm and leg', ['Pure sensory loss', 'Aphasia', 'Hemianopia'], 'Lenticulostriate arteries.'),
  Q(41, 'Pathology', 'Carcinoid syndrome causes which heart lesions?', 'Right-sided valve fibrosis', ['Left-sided valve fibrosis', 'Pericarditis', 'Myocarditis'], 'The lung inactivates serotonin before it reaches the left heart.'),
  Q(42, 'Neurology', 'A posterior communicating artery aneurysm causes which finding?', 'CN III palsy with a dilated pupil', ['CN VI palsy', 'Bitemporal hemianopia', 'Horner syndrome'], 'Compresses superficial parasympathetic fibers.'),
  Q(43, 'Neurology', 'Classic triad of normal pressure hydrocephalus?', 'Dementia, urinary incontinence and gait ataxia', ['Headache, papilledema and vomiting', 'Tremor, rigidity and bradykinesia', 'Fever, rash and stiff neck'], 'Wet, wobbly and wacky.'),
  Q(44, 'Pharmacology', 'Which drug protects against MPTP-induced parkinsonism?', 'Selegiline (MAO-B inhibitor)', ['Levodopa', 'Haloperidol', 'Benztropine'], 'Blocks conversion of MPTP to MPP+.'),
  Q(45, 'Pediatrics', 'Prophylaxis against neonatal gonococcal conjunctivitis?', 'Erythromycin eye ointment', ['Silver nitrate only', 'Ceftriaxone IM for all', 'Tetracycline orally'], 'Given at birth.'),
  Q(46, 'Physiology', 'Hypercapnia has what effect on cerebral vessels?', 'Vasodilation', ['Vasoconstriction', 'No effect', 'Thrombosis'], 'Raises intracranial pressure.'),
  Q(47, 'Physiology', 'Insulin increases glucose uptake in fat and muscle by what?', 'Moving GLUT4 to the cell membrane', ['Increasing GLUT2 synthesis', 'Activating SGLT1', 'Increasing hexokinase only'], 'GLUT4 is insulin dependent.'),
  Q(48, 'Pharmacology', 'Thiazides affect glucose how?', 'Reduce insulin secretion and raise glucose', ['Lower glucose', 'No effect', 'Increase insulin'], 'Hypokalemia impairs β-cell secretion.'),
  Q(49, 'Pathology', 'Struvite stones are composed of what?', 'Magnesium ammonium phosphate', ['Calcium oxalate', 'Uric acid', 'Cystine'], 'Staghorn calculi.'),
  Q(50, 'Pharmacology', 'Drug of choice for gestational diabetes not controlled by diet?', 'Insulin', ['Glipizide', 'Pioglitazone', 'Sitagliptin'], 'Does not cross the placenta.'),
  Q(51, 'Hematology', 'Intravascular hemolysis has what effect on haptoglobin?', 'Decreases it', ['Increases it', 'No change', 'Doubles it'], 'Haptoglobin binds free hemoglobin.'),
  Q(52, 'Physiology', 'Why does the ductus arteriosus close after birth?', 'Higher oxygen and lower prostaglandins', ['Higher prostaglandins', 'Lower oxygen', 'Raised pulmonary resistance'], 'Indomethacin closes a PDA.'),
  Q(53, 'Pharmacology', 'Volatile anesthetics have what effect on cerebral blood flow?', 'Increase it', ['Decrease it', 'No effect', 'Stop it'], 'They reduce renal and hepatic flow.'),
  Q(54, 'Biochemistry', 'Which enzyme activates trypsinogen?', 'Enteropeptidase (enterokinase)', ['Pepsin', 'Chymotrypsin', 'Lipase'], 'Found on the duodenal brush border.'),
  Q(55, 'Hematology', 'A Mentzer index (MCV/RBC) below 13 suggests what?', 'Thalassemia trait', ['Iron deficiency', 'Anemia of chronic disease', 'Sideroblastic anemia'], 'Iron deficiency gives above 13.'),
  Q(56, 'Physiology', 'Renal blood flow equals what?', 'RPF / (1 − hematocrit)', ['GFR / RPF', 'RPF × hematocrit', 'GFR × hematocrit'], 'Converts plasma flow to blood flow.'),
  Q(57, 'Biochemistry', 'Elongation factor 2 does what in eukaryotes?', 'Translocates the ribosome along mRNA', ['Delivers aminoacyl-tRNA', 'Terminates translation', 'Initiates translation'], 'Inactivated by diphtheria toxin.'),
  Q(58, 'Immunology', 'TGF-β has which effect?', 'Suppresses inflammation and T-cell proliferation', ['Activates macrophages', 'Promotes IgE switching', 'Causes fever'], 'Also drives fibrosis.'),
  Q(59, 'Pharmacology', 'First-line treatment to prevent seizures in eclampsia?', 'Magnesium sulfate', ['Phenytoin', 'Diazepam', 'Labetalol'], 'Monitor reflexes for toxicity.'),
  Q(60, 'Biochemistry', 'The TATA and CAAT boxes are part of what?', 'Promoter regions for RNA polymerase II', ['Enhancers only', 'Terminators', 'Introns'], 'Upstream of the start site.'),
  Q(61, 'Embryology', 'Sertoli cells cause regression of the Müllerian ducts by secreting what?', 'Anti-Müllerian hormone', ['Testosterone', 'DHT', 'Inhibin'], 'Leydig cells make testosterone.'),
  Q(62, 'Physiology', 'Thyroid follicle colloid is mainly composed of what?', 'Thyroglobulin', ['Albumin', 'TBG', 'Calcitonin'], 'Storage form of thyroid hormone.'),
  Q(63, 'Pathology', 'Acute viral hepatitis shows which histology?', 'Ballooning degeneration and Councilman bodies', ['Mallory bodies', 'Onion-skin fibrosis', 'Ground-glass hepatocytes only'], 'Mononuclear infiltrates.'),
  Q(64, 'Anatomy', 'CSF is mainly reabsorbed into which sinus?', 'Superior sagittal sinus', ['Cavernous sinus', 'Sigmoid sinus', 'Straight sinus'], 'Via arachnoid granulations.'),
  Q(65, 'Biochemistry', 'The main source of NADPH is which pathway?', 'Pentose phosphate pathway', ['Glycolysis', 'TCA cycle', 'Gluconeogenesis'], 'G6PD is rate limiting.'),
  Q(66, 'Pathology', 'The green color of a bruise after a few days is from what?', 'Biliverdin produced by heme oxygenase', ['Bilirubin', 'Hemosiderin', 'Methemoglobin'], 'Later turns yellow-brown.'),
  Q(67, 'Immunology', 'ADA deficiency SCID is inherited how?', 'Autosomal recessive', ['X-linked recessive', 'Autosomal dominant', 'Mitochondrial'], 'X-linked SCID is a common γ-chain defect.'),
  Q(68, 'Pathology', 'Main obstetric complication of antiphospholipid syndrome?', 'Recurrent pregnancy loss', ['Placenta previa', 'Polyhydramnios', 'Twin pregnancy'], 'Placental thrombosis.'),
  Q(69, 'Pharmacology', 'Anticoagulant of choice for DVT in pregnancy?', 'Low-molecular-weight heparin', ['Warfarin', 'Rivaroxaban', 'Aspirin'], 'Warfarin is teratogenic.'),
  Q(70, 'Physiology', 'Why does 11β-hydroxylase deficiency cause hypertension?', '11-deoxycorticosterone accumulates and acts as a mineralocorticoid', ['Aldosterone is high', 'Cortisol is high', 'Renin is high'], 'Virilization too.'),
  Q(71, 'Pathology', 'How does severe hypertriglyceridemia cause pancreatitis?', 'Excess free fatty acids injure acinar cells', ['Gallstone formation', 'Duct obstruction by lipid', 'Autoimmunity'], 'Usually above 1000 mg/dL.'),
  Q(72, 'Pathology', 'A testicular choriocarcinoma can cause hyperthyroidism by what?', 'hCG stimulating the TSH receptor', ['TSH secretion', 'T4 secretion', 'Thyroid metastasis'], 'Shared α subunit.'),
  Q(73, 'Pharmacology', 'Tumor cells resist many chemotherapy drugs through what?', 'P-glycoprotein efflux pump (MDR1)', ['Mutated DNA polymerase', 'Increased DHFR only', 'Decreased topoisomerase'], 'ATP-dependent efflux.'),
  Q(74, 'Pathology', 'Calf pseudohypertrophy in Duchenne dystrophy is due to what?', 'Fat and fibrous replacement of muscle', ['True muscle hypertrophy', 'Edema', 'Inflammation'], 'Not real muscle growth.'),
  Q(75, 'Pharmacology', 'NSAIDs can cause renal ischemia by what?', 'Blocking prostaglandin dilation of the afferent arteriole', ['Constricting the efferent arteriole', 'Direct tubular toxicity only', 'Blocking ADH'], 'Risk in volume depletion.'),
  Q(76, 'Pharmacology', 'Cilastatin is given with imipenem for what reason?', 'Prevents renal dehydropeptidase breakdown of imipenem', ['Inhibits β-lactamase', 'Reduces seizures', 'Extends spectrum'], 'No antimicrobial activity itself.'),
  Q(77, 'Pharmacology', 'Vinblastine acts by what mechanism?', 'Inhibiting microtubule assembly', ['Stabilizing microtubules', 'Alkylating DNA', 'Inhibiting topoisomerase II'], 'Paclitaxel stabilizes microtubules.'),
  Q(78, 'Pharmacology', 'Ganciclovir inhibits what?', 'Viral DNA polymerase', ['Viral protease', 'Viral integrase', 'Neuraminidase'], 'Phosphorylated by CMV UL97 kinase.'),
  Q(79, 'Immunology', 'Myasthenia gravis is which hypersensitivity type?', 'Type II', ['Type I', 'Type III', 'Type IV'], 'Antibodies against nicotinic ACh receptors.'),
  Q(80, 'Pharmacology', 'Low-dose aspirin prevents thrombosis by blocking what?', 'Platelet COX-1 and TXA2 synthesis', ['ADP receptors', 'Thrombin', 'GPIIb/IIIa'], 'Irreversible for the platelet lifespan.'),
  Q(81, 'Biochemistry', 'Which two pathways do red cells use to metabolize glucose?', 'Glycolysis and the pentose phosphate pathway', ['TCA cycle and β-oxidation', 'Gluconeogenesis and glycogenolysis', 'Urea cycle'], 'RBCs lack mitochondria.'),
  Q(82, 'Pathology', 'How is toxic megacolon diagnosed?', 'Plain abdominal X-ray', ['Colonoscopy', 'Barium enema', 'CT colonography'], 'Endoscopy risks perforation.'),
  Q(83, 'Pharmacology', 'First-line treatment for nephrogenic diabetes insipidus?', 'Hydrochlorothiazide', ['Desmopressin', 'Demeclocycline', 'Lithium'], 'Indomethacin and amiloride also help.'),
  Q(84, 'Hematology', 'Treatment for β-thalassemia minor?', 'None needed', ['Iron', 'Transfusions', 'Splenectomy'], 'Do not give iron unless deficient.'),
  Q(85, 'Pharmacology', 'Treatment of Kawasaki disease?', 'IVIG and high-dose aspirin', ['Steroids alone', 'Penicillin', 'Methotrexate'], 'Prevents coronary aneurysms.'),
  Q(86, 'Pharmacology', 'Treatment for persistent pulmonary hypertension of the newborn?', 'Inhaled nitric oxide', ['Indomethacin', 'Alprostadil', 'Propranolol'], 'Selective pulmonary vasodilator.'),
  Q(87, 'Pharmacology', 'How is congenital adrenal hyperplasia treated?', 'Glucocorticoids to suppress ACTH', ['Spironolactone alone', 'Estrogen', 'Surgery only'], 'Plus fludrocortisone in salt-wasting.'),
  Q(88, 'Microbiology', 'Most common cause of osteomyelitis overall?', 'Staphylococcus aureus', ['Salmonella', 'Pseudomonas', 'E. coli'], 'Salmonella is classic in sickle cell.'),
  Q(89, 'Microbiology', 'Most common cause of hydatid liver cysts?', 'Echinococcus granulosus', ['Entamoeba histolytica', 'Taenia solium', 'Schistosoma'], 'Dog tapeworm; avoid spillage.'),
  Q(90, 'Pharmacology', 'TCAs in a man with BPH can cause which complication?', 'Urinary retention', ['Incontinence', 'Hematuria', 'Priapism'], 'Anticholinergic effects.'),
  Q(91, 'Pharmacology', 'Which drug class treats premature ejaculation?', 'SSRIs', ['PDE5 inhibitors only', 'α-agonists', 'Testosterone'], 'Delayed ejaculation is a side effect.'),
  Q(92, 'Pathology', 'Which test screens for fat malabsorption?', 'Sudan stain of stool', ['D-xylose test', 'Schilling test', 'Urea breath test'], 'More than 7 g/day of fecal fat.'),
];
