/**
 * Past Step 1 · Recall set 67: an undated numbered recall list of 100 items, most with the answer the student chose, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_67 = [
  Q(1, 'Behavioral Science', 'A patient stopped his diabetes drugs after losing his job and says he cannot afford them. Best response?', 'How much do you think you can spend on medicines?', ['If you won\'t take them, why did you come?', 'Your condition will get worse', 'Ask the pharmacy yourself'], 'Address the barrier collaboratively.'),
  Q(2, 'Pharmacology', 'A man overdoses on a cough syrup and becomes agitated and hot. His toxidrome resembles overdose of what?', 'Atropine', ['Morphine', 'Physostigmine', 'Clonidine'], 'Anticholinergic (antihistamine) toxicity.'),
  Q(4, 'Pharmacology', 'A young man has tachycardia, sweating, dilated pupils, diarrhea and cramps 36 hours after his last opioid. Which drug relieves autonomic symptoms?', 'Clonidine', ['Naloxone', 'Haloperidol', 'Propranolol'], 'Opioid withdrawal.'),
  Q(5, 'Behavioral Science', 'Researchers interview immigrants about why they avoid a hospital and summarize their comments. Study type?', 'Qualitative study', ['Case-control', 'Cohort', 'Cross-sectional'], 'Explores reasons, not numbers.'),
  Q(6, 'Behavioral Science', 'After testing in 50 healthy volunteers, a drug is tested in 100 patients. Which phase?', 'Phase II', ['Phase I', 'Phase III', 'Phase IV'], 'Efficacy and dosing in patients.'),
  Q(9, 'Pathology', 'Many cafe-au-lait spots and pigmented iris hamartomas. Which gene?', 'NF1', ['NF2', 'TSC1', 'VHL'], 'Lisch nodules.'),
  Q(10, 'Pharmacology', 'Which drug treats the chorea of Huntington disease?', 'Haloperidol (or tetrabenazine)', ['Levodopa', 'Donepezil', 'Benztropine'], 'Dopamine blockade or depletion.'),
  Q(12, 'Pharmacology', 'Catheter sepsis with a lactose-nonfermenting gram-negative rod (Pseudomonas). Drug of choice?', 'Cefepime', ['Ceftriaxone', 'Vancomycin', 'Cefazolin'], 'Antipseudomonal.'),
  Q(13, 'Microbiology', 'Mechanism of cholera toxin?', 'ADP-ribosylates Gs, keeping it active and raising cAMP', ['Inhibits Gi', 'Inhibits EF-2', 'Cleaves SNARE'], 'Watery diarrhea.'),
  Q(14, 'Microbiology', 'A child with a recent cold has ear pain and a bulging eardrum. Most common organism?', 'Streptococcus pneumoniae', ['H. influenzae type b', 'Moraxella only', 'S. aureus'], 'Acute otitis media.'),
  Q(16, 'Pathology', 'Chest pain for 3 hours with ST elevation in II, III and aVF. Diagnosis?', 'Inferior myocardial infarction', ['Pericarditis', 'Ventricular tachycardia', 'Atrial fibrillation'], 'RCA territory.'),
  Q(17, 'Pathology', 'Infection with WBC 40,000, neutrophils, promyelocytes and Dohle bodies. Why?', 'Premature release of white cells from marrow', ['Tyrosine kinase mutation', 'Marrow fibrosis', 'Leukemic transformation'], 'Leukemoid reaction.'),
  Q(19, 'Pharmacology', 'A dialysis patient with a catheter has fever and hypotension; blood shows budding yeast. Drug?', 'Amphotericin B (or an echinocandin)', ['Fluconazole alone', 'Vancomycin', 'Griseofulvin'], 'Candidemia with shock.'),
  Q(20, 'Biochemistry', 'APL cells resistant to ATRA respond to a histone deacetylase inhibitor. Which process is affected?', 'Transcription', ['Translation', 'Ubiquitination', 'Protein folding'], 'Acetylation opens chromatin.'),
  Q(21, 'Pharmacology', 'Tumor cells transfected with viral thymidine kinase are killed by ganciclovir. Which process is blocked?', 'DNA replication', ['Transcription', 'Translation', 'Splicing'], 'Phosphorylated ganciclovir halts DNA polymerase.'),
  Q(22, 'Pathology', 'A girl develops normally until 6 months, then loses skills, has hand-wringing and slowing head growth. Diagnosis?', 'Rett syndrome', ['Angelman syndrome', 'Fragile X', 'Tay-Sachs'], 'MECP2, X-linked dominant.'),
  Q(23, 'Pathology', 'A family has hemangioblastomas and renal cell carcinomas. Gene?', 'VHL', ['NF1', 'TSC2', 'PTEN'], 'Chromosome 3p.'),
  Q(24, 'Behavioral Science', 'A population pyramid is narrow at the base and wide at the top. Best health policy?', 'Spend more on chronic disease care', ['Expand contraception', 'Provide clean water', 'Reduce infections at birth'], 'Aging population.'),
  Q(25, 'Behavioral Science', 'A researcher sets alpha at 0.01 instead of 0.05. Why?', 'To reduce type I error', ['To reduce type II error', 'To increase power', 'To reduce bias'], 'Fewer false positives.'),
  Q(26, 'Pathology', 'A month after a stroke, a patient has severe pain and numbness on the left body. Structure?', 'Right thalamus', ['Left thalamus', 'Right internal capsule', 'Left parietal lobe'], 'Thalamic pain syndrome.'),
  Q(30, 'Pathology', 'Metastasis of colon adenocarcinoma requires what?', 'Loss of E-cadherin', ['Evasion of apoptosis', 'G1/S transition', 'Telomerase loss'], 'Cells detach.'),
  Q(31, 'Physiology', 'Actin fails to detach from myosin heads. What is defective?', 'ATP binding to myosin', ['ATP hydrolysis', 'Calcium binding troponin', 'Tropomyosin shift'], 'Rigor.'),
  Q(32, 'Pathology', 'Why do cells swell in early ischemic injury?', 'Failure of the ATP-dependent Na+/K+ pump', ['Membrane rupture', 'Increased protein synthesis', 'Apoptosis'], 'Reversible change.'),
  Q(35, 'Microbiology', 'A student back from Rhode Island has fever and intraerythrocytic trophozoites. Exposure?', 'Ixodes tick bite (Babesia)', ['Mosquito', 'Sandfly', 'Fresh water'], 'Babesiosis.'),
  Q(37, 'Biochemistry', 'Reticulocytes make hemoglobin mostly by what?', 'Translation of existing mRNA', ['Transcription', 'Replication', 'Splicing'], 'No nucleus.'),
  Q(38, 'Pathology', 'After endothelial injury, what is the first response?', 'vWF exposure and platelet adhesion', ['Foam cell formation', 'Smooth muscle migration', 'Fibrous cap formation'], 'Atherosclerosis start.'),
  Q(39, 'Pharmacology', 'Creatinine rises after starting valsartan. Mechanism?', 'Efferent arteriole dilation', ['Afferent constriction', 'Tubular damage', 'Volume overload'], 'Lower GFR.'),
  Q(40, 'Physiology', 'Left renal artery stenosis. Renin from the right kidney?', 'Decreased', ['Increased', 'Unchanged', 'Absent'], 'Contralateral suppression.'),
  Q(41, 'Microbiology', 'Severe illness after wading in warm brackish water or eating raw oysters. Organism?', 'Vibrio vulnificus', ['Vibrio cholerae', 'Aeromonas', 'Leptospira'], 'Cellulitis and sepsis.'),
  Q(42, 'Immunology', 'Septic shock from gram-negative bacteria is triggered via which receptor?', 'TLR-4', ['TLR-2', 'TLR-1', 'TLR-8'], 'LPS.'),
  Q(44, 'Pharmacology', 'TCAs are metabolized by which CYP?', 'CYP2D6', ['CYP3A4', 'CYP1A2', 'CYP2E1'], 'Polymorphisms.'),
  Q(46, 'Pharmacology', 'Nausea persists after chemo despite ondansetron. Which drug can be added?', 'Dronabinol', ['Bethanechol', 'Loperamide', 'Misoprostol'], 'Cannabinoid.'),
  Q(47, 'Pathology', 'Newborn with polyhydramnios, bilious vomiting and double bubble. Diagnosis?', 'Duodenal atresia', ['Pyloric stenosis', 'Malrotation', 'Hirschsprung'], 'Down syndrome.'),
  Q(49, 'Pharmacology', 'Which acne drug is contraindicated in pregnancy?', 'Isotretinoin', ['Benzoyl peroxide', 'Topical erythromycin', 'Azelaic acid'], 'Teratogen.'),
  Q(51, 'Pathology', 'Fever, cough and crackles. First test?', 'Chest x-ray', ['Sputum culture', 'CT', 'Bronchoscopy'], 'Confirms pneumonia.'),
  Q(52, 'Behavioral Science', 'Death 15% on new drug vs 35% on standard. NNT?', '5', ['20', '10', '3'], '1/0.20.'),
  Q(53, 'Behavioral Science', 'A population pyramid with a wide base and narrow top. Type?', 'High birth and high death rates', ['Low birth, low death', 'Low birth, high death', 'High birth, low death'], 'Developing country.'),
  Q(55, 'Microbiology', 'Salmonella infection from a pet. Which animal?', 'Turtle', ['Dog', 'Cat', 'Hamster'], 'Reptiles.'),
  Q(56, 'Endocrinology', 'After severe postpartum hemorrhage, which gland is most at risk?', 'Pituitary', ['Adrenal', 'Thyroid', 'Parathyroid'], 'Sheehan.'),
  Q(58, 'Immunology', 'Atypical lymphocytes in mononucleosis are which cells?', 'CD8+ T cells', ['B cells', 'NK cells', 'Monocytes'], 'Downey cells.'),
  Q(62, 'Pharmacology', 'A parasite enzyme is stable but renewed rapidly in humans. Which drug type is best?', 'Irreversible inhibitor', ['Competitive inhibitor', 'Noncompetitive reversible inhibitor', 'Partial agonist'], 'Humans recover.'),
  Q(63, 'Behavioral Science', '50 patients get a drug and 50 get nothing. Main defect?', 'No blinding (no placebo)', ['Confounding', 'Effect modification', 'Lead-time bias'], 'Bias.'),
  Q(65, 'Pharmacology', 'A patient using salmeterol should also take what?', 'Inhaled corticosteroid', ['Montelukast alone', 'Theophylline', 'Cromolyn'], 'LABA monotherapy is unsafe.'),
  Q(66, 'Biochemistry', 'Heat shock proteins mainly do what?', 'Help proteins fold', ['Ubiquitinate proteins', 'Glycosylate proteins', 'Transport proteins'], 'Chaperones.'),
  Q(67, 'Biochemistry', 'Proteins with mannose-6-phosphate are sent where?', 'Lysosomes', ['Plasma membrane', 'Mitochondria', 'Nucleus'], 'I-cell disease.'),
  Q(68, 'Pharmacology', 'An older man with BPH takes an OTC decongestant or TCA. Risk?', 'Urinary retention', ['Incontinence', 'Hematuria', 'Kidney stones'], 'Alpha/anticholinergic.'),
  Q(70, 'Pharmacology', 'Dimercaprol treats which poisoning?', 'Mercury', ['Iron', 'Lead in children alone', 'Copper'], 'Also arsenic.'),
  Q(71, 'Pharmacology', 'A vitamin taker has raised liver enzymes. Which vitamin?', 'Niacin', ['Folic acid', 'Vitamin B12', 'Vitamin C'], 'Hepatotoxic.'),
  Q(72, 'Pathology', 'Cystic fibrosis with bone pain and osteopenia. Diagnosis?', 'Vitamin D deficiency (osteomalacia)', ['Osteoporosis', 'Paget', 'Multiple myeloma'], 'Fat-soluble malabsorption.'),
  Q(73, 'Behavioral Science', 'A psychotic patient threatens to kill his former boss. Physician should?', 'Warn the employer and notify police', ['Keep confidential', 'Treat as outpatient', 'Ignore'], 'Tarasoff duty.'),
  Q(74, 'Pathology', 'A 28-year-old woman with BP 230/110. Angiogram finding?', 'String of beads', ['Ostial plaque', 'Aneurysm', 'Dissection'], 'FMD.'),
  Q(76, 'Pharmacology', 'LDL 200 mg/dL. First drug?', 'Statin', ['Fibrate', 'Niacin', 'Ezetimibe'], 'HMG-CoA reductase.'),
  Q(78, 'Cardiology', 'A young athlete has a murmur that increases on standing. Diagnosis?', 'Hypertrophic cardiomyopathy', ['Aortic stenosis', 'MVP regurgitation', 'VSD'], 'Less preload.'),
  Q(80, 'Physiology', 'Which channels concentrate at nodes of Ranvier?', 'Voltage-gated Na+ channels', ['Ligand-gated Na+ channels', 'Leak channels', 'Ca2+ channels'], 'Saltatory conduction.'),
  Q(81, 'Biochemistry', 'In pyruvate kinase deficiency, red cells lack what?', 'ATP', ['NADPH', 'Glutathione', '2,3-BPG'], 'Hemolysis.'),
  Q(82, 'Biochemistry', 'Photosensitive rash, diarrhea and mood change in a child. Which amino acid is poorly absorbed?', 'Tryptophan', ['Phenylalanine', 'Tyrosine', 'Methionine'], 'Hartnup disease.'),
  Q(85, 'Behavioral Science', 'Increasing sample size from 20 to 50 changes a CI how?', 'Narrower', ['Wider', 'Unchanged', 'Shifted'], 'Smaller SE.'),
  Q(86, 'Behavioral Science', 'In a disaster, victims are treated by severity. Principle?', 'Justice', ['Autonomy', 'Beneficence', 'Nonmaleficence'], 'Triage.'),
  Q(87, 'Behavioral Science', 'A monogamous woman asks why she has a lesion that looks like herpes. Best response?', 'It resembles herpes; condoms do not fully prevent it', ['Wait for results', 'Bring your husband', 'It cannot be herpes'], 'Honest.'),
  Q(88, 'Microbiology', 'TB-like illness with weakly acid-fast branching filaments. Organism?', 'Nocardia', ['Actinomyces', 'M. tuberculosis', 'Aspergillus'], 'TMP-SMX.'),
  Q(89, 'Pathology', 'A patient with gout on allopurinol has a stone. Type?', 'Uric acid', ['Calcium oxalate', 'Struvite', 'Cystine'], 'Radiolucent.'),
  Q(91, 'Anatomy', 'During TEF repair, which nerve is at risk?', 'Recurrent laryngeal nerve', ['Phrenic nerve', 'Vagus trunk', 'Sympathetic chain'], 'Tracheoesophageal groove.'),
  Q(92, 'Microbiology', 'Endophthalmitis days after cataract surgery. Common organism?', 'Staphylococcus epidermidis', ['Bacillus cereus', 'Pseudomonas', 'Chlamydia'], 'Postoperative infection is usually coagulase-negative staph. The student chose Bacillus cereus, which follows trauma.'),
  Q(93, 'Microbiology', 'Most abundant bacteria in the colon?', 'Bacteroides', ['E. coli', 'Lactobacillus', 'Enterococcus'], 'Anaerobes predominate.'),
  Q(94, 'Microbiology', 'E. coli transfers multidrug resistance to Pseudomonas by what?', 'Conjugation', ['Transposition alone', 'Transduction', 'Transformation'], 'R plasmids.'),
  Q(95, 'Pathology', 'A smoker with hyperresonance and decreased breath sounds. Which enzyme is overactive?', 'Elastase', ['Collagenase', 'Lipase', 'Amylase'], 'Emphysema.'),
  Q(96, 'Pathology', 'A man has severe polycystic kidney disease; his father has mild disease. Why?', 'Variable expressivity', ['Incomplete penetrance', 'Anticipation', 'Imprinting'], 'Same gene, different severity.'),
  Q(98, 'Behavioral Science', 'A child gradually stops crying during injections. Phenomenon?', 'Habituation', ['Extinction burst', 'Generalization', 'Sensitization'], 'Repeated exposure.'),
  Q(100, 'Microbiology', 'More colonies grow on vancomycin chocolate agar than without. Why?', 'Vancomycin suppresses competing normal flora', ['Vancomycin is a growth factor', 'Contamination', 'Resistance'], 'Selective medium.'),
];
