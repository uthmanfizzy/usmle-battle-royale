/**
 * Past Step 1 · Recall set 20 (undated): questions rebuilt from one student's
 * detailed notes on a Step 1 sitting (about 200 recalls, most written out
 * with their answer choices), from a large recall compilation. The notes give
 * no exam date.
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

export const RECALL_SET_20 = [
  Q(1, 'Biochemistry & Genetics', 'Autosomal recessive Charcot–Marie–Tooth has prevalence 1/900. Carrier frequency?', '1/15', ['1/30', '1/450', '1/900'], 'q = 1/30, carriers ≈ 2q = 1/15.'),
  Q(2, 'Behavioral Science', 'A 14-year-old brother is the best kidney match for his sister. Parents ask your opinion. Best reply?', 'Ask what they have been thinking about it', ['Tell them the brother is the best donor', 'Refuse because he is a minor', 'Tell them to use a deceased donor'], 'Open-ended exploration first.'),
  Q(3, 'Behavioral Science', 'Patient says she has heartburn after big meals and lying down. Best next question?', 'Ask about other symptoms such as difficulty swallowing', ['What do you mean by heartburn?', 'Start a PPI now', 'Refer for endoscopy'], 'She already described it clearly; screen for alarm symptoms.'),
  Q(4, 'Anatomy', 'Infarct in LAD territory. Vein draining that area?', 'Great cardiac vein', ['Middle cardiac vein|follows posterior descending', 'Anterior cardiac veins|drain right ventricle', 'Small cardiac vein'], 'Runs with the LAD in the anterior interventricular groove.'),
  Q(5, 'Anatomy', 'Aortic clamping cuts off the great radicular artery (Adamkiewicz). Result?', 'Paraplegia (anterior spinal cord infarct)', ['Cerebral infarction', 'Mesenteric ischemia', 'Renal failure'], 'Supplies the lower two-thirds of the cord.'),
  Q(6, 'Anatomy', 'Aneurysm from the aortic bifurcation up to the renal arteries. Upper level?', 'L1–L2', ['T12', 'L4|the bifurcation', 'T8'], 'Renal arteries arise at about L1–L2.'),
  Q(7, 'Physiology', 'Pancreas removed from rats (fat malabsorption). Which falls?', '25-hydroxycholecalciferol (vitamin D malabsorbed)', ['7-dehydrocholesterol|made in skin', 'PTH', 'Calcitonin'], 'Fat-soluble vitamin malabsorption.'),
  Q(8, 'Pathology', '70-year-old man with bladder diverticulum and bilateral hydronephrosis. Cause?', 'Benign prostatic hyperplasia', ['Bilateral renal cell carcinoma', 'Polycystic kidneys', 'Ureteral stones'], 'Outlet obstruction.'),
  Q(9, 'Pathology', 'Severe burns, then respiratory failure; lungs firm and heavy with hyaline membranes. Cause?', 'Diffuse alveolar damage (ARDS)', ['Bronchopneumonia', 'Pulmonary embolism', 'Pulmonary edema from heart failure'], 'Burns/sepsis cause ARDS.'),
  Q(10, 'Pathology', 'Young woman with unexplained leg pain then fatal saddle pulmonary embolus. Underlying cause?', 'Factor V Leiden', ['Protein S excess', 'Hemophilia', 'von Willebrand'], 'Commonest inherited thrombophilia.'),
  Q(11, 'Pathology', 'Head injury, lost consciousness, lucid, then lost it again. Diagnosis?', 'Epidural hematoma', ['Subdural', 'Subarachnoid', 'Contusion'], 'Middle meningeal artery.'),
  Q(12, 'Pathology', 'Headache days after a car accident; bleed covers one hemisphere and does not cross the falx. Cause?', 'Rupture of bridging veins (subdural)', ['Middle meningeal artery', 'Berry aneurysm', 'Charcot–Bouchard'], 'Crescent along the hemisphere.'),
  Q(13, 'Pathology', 'Polyp on colonoscopy with the highest malignant potential?', 'Villous adenoma', ['Hyperplastic polyp', 'Hamartomatous polyp', 'Inflammatory polyp'], 'Size and villous histology.'),
  Q(14, 'Pathology', 'Hyperthyroid symptoms with proximal muscle weakness. Labs?', 'TSH low, T3 and T4 high, CK normal', ['TSH high, T4 low', 'CK high', 'TSH low, T4 normal, CK low'], 'Thyrotoxic myopathy has normal CK.'),
  Q(15, 'Behavioral Science', 'Smoker for 35 years with MI, cholesterol already low. Best prevention of recurrence?', 'Smoking cessation', ['Low cholesterol diet', 'More exercise only', 'Vitamin E'], 'Biggest modifiable factor here.'),
  Q(16, 'Behavioral Science', 'The only podiatrist you know offers a finder\'s fee for referrals. Best action?', 'Refer the patient and refuse the fee', ['Accept the fee', 'Ask him to refer patients back instead', 'Don\'t refer'], 'Fee-splitting is unethical.'),
  Q(17, 'Behavioral Science', 'Toddler with meningitis signs; parents can\'t be reached. Action?', 'Begin treatment immediately', ['Wait for consent', 'Ask hospital ethics', 'Call a court'], 'Emergency exception.'),
  Q(18, 'Pharmacology', 'HIV resistant to zidovudine. Gene product mutated?', 'Reverse transcriptase (pol)', ['gp41', 'Integrase', 'Protease'], 'NRTI target.'),
  Q(19, 'Physiology', 'A substance lowers DAG in the Gq pathway. What is not affected?', 'Ca2+ release from the ER (IP3 pathway)', ['Protein kinase C activation', 'Both', 'Neither'], 'IP3 separate from DAG.'),
  Q(20, 'Microbiology', 'Child with itchy burrows on wrists and elbows. Scraping shows?', 'Sarcoptes scabiei mites and eggs', ['Neutrophils', 'Hyphae', 'Lice'], 'Scabies.'),
  Q(21, 'Pharmacology', 'Young man with itchy groin from pubic lice. Treatment?', 'Topical permethrin', ['Oral antibiotics', 'Topical antibiotics', 'Oral fluconazole'], 'Pediculosis pubis.'),
  Q(22, 'Microbiology', 'Day-care outbreak of foul, watery, fatty diarrhea. Best test?', 'Stool antigen test (Giardia)', ['Cellophane tape test|pinworm', 'Blood culture', 'Colonoscopy'], 'Giardia antigen.'),
  Q(23, 'Immunology', 'Neutrophilia, delayed cord separation, no pus. Missing integrin binds?', 'ICAM-1 (LFA-1/CD18 defect)', ['CD3', 'CD28', 'Toll-like receptor'], 'Leukocyte adhesion deficiency type 1.'),
  Q(24, 'Anatomy', 'Ruptured right posterior communicating aneurysm. Signs?', 'Right ptosis, mydriasis, down-and-out eye (CN III)', ['Left CN III palsy', 'Right CN VI palsy', 'Bitemporal hemianopia'], 'Ipsilateral oculomotor.'),
  Q(25, 'Behavioral Science', 'Surgeon with new Parkinson disease asks you to keep it secret. Next step?', 'Urge him to stop operating (report if he refuses)', ['Report immediately without discussion', 'Keep it confidential', 'Do nothing'], 'Patient safety.'),
  Q(27, 'Behavioral Science', 'Bladder cancer cases and controls compared for past smoking; odds ratio. Design?', 'Case-control', ['Cohort', 'Cross-sectional', 'RCT'], 'Starts from disease.'),
  Q(28, 'Behavioral Science', 'Lower the PSA cut-off from 4 to 2. Effect?', 'Sensitivity up, specificity down', ['Sensitivity down', 'Both up', 'PPV up'], 'More positives.'),
  Q(29, 'Behavioral Science', 'Case-control asks patients to recall past herbicide exposure. Validity threat?', 'Variability (bias) in exposure measurement (recall bias)', ['Variability in outcome', 'Lead-time bias', 'Attrition'], 'Recall bias.'),
  Q(30, 'Behavioral Science', 'Exposed: 300/1000 diseased; unexposed: 30/1000. Absolute risk increase?', '0.27', ['0.3', '10', '0.03'], '0.30 − 0.03.'),
  Q(32, 'Behavioral Science', 'Points tightly cluster on a downward line. Correlation?', 'Close to −1', ['−0.25', '0', '+0.75'], 'Strong negative.'),
  Q(33, 'Behavioral Science', 'Limited HIV drugs given by fair criteria. Principle?', 'Justice', ['Autonomy', 'Beneficence', 'Nonmaleficence'], 'Fair distribution.'),
  Q(34, 'Behavioral Science', 'Impulsive young woman, many unstable relationships, mood swings, wants to quit job. Diagnosis?', 'Borderline personality disorder', ['Major depression', 'Histrionic', 'Bipolar'], 'Unstable relationships.'),
  Q(35, 'Behavioral Science', 'Boy is happy at home but avoids classmates and says he is sad. Diagnosis?', 'Social anxiety disorder', ['Major depression', 'Autism', 'ADHD'], 'Situational.'),
  Q(36, 'Pharmacology', 'Woman on oxycodone plans pregnancy. Switch to?', 'Buprenorphine (partial μ agonist)', ['SSRI', 'Dopamine antagonist', 'Benzodiazepine'], 'Mixed agonist-antagonist. (Methadone also used.)'),
  Q(37, 'Behavioral Science', 'Stressed stockbroker with ulcerative colitis asks how to reduce symptoms. Reply?', 'The cause is unknown, but stress management may help', ['Have colectomy', 'Quit your job', 'Nothing helps'], 'Reasonable advice.'),
  Q(38, 'Behavioral Science', 'Baby smiles at mom and is distressed when she leaves. Describes?', 'Attachment (separation anxiety, 7–9 months)', ['Shaping', 'Imprinting', 'Stranger anxiety at 1 month'], 'Normal development.'),
  Q(39, 'Physiology', '70-year-old compared with young adult?', 'More body fat, less lean mass', ['Less fat, more lean', 'Same', 'More lean'], 'Sarcopenia.'),
  Q(40, 'Physiology', '70-year-old with gradually reduced taste, using more salt. Cause?', 'Normal aging', ['Alcohol', 'Zinc toxicity', 'Stroke'], 'Taste declines.'),
  Q(41, 'Behavioral Science', 'Child wakes screaming, calms, no memory in morning. Stage?', 'Stage N3 (slow-wave) – night terrors', ['Stage 2', 'REM', 'Stage 1'], 'Nightmares are REM.'),
  Q(42, 'Behavioral Science', 'Prevalence equals?', 'Existing cases ÷ total population at that time', ['New cases ÷ at risk', 'Deaths ÷ cases', 'Cases ÷ deaths'], 'Point prevalence.'),
  Q(43, 'Biochemistry & Genetics', 'Ligand reduces complex 1 and increases complex 2, raising gene expression. Most likely?', 'Complex 1 = histone deacetylase, complex 2 = histone acetyltransferase', ['Complex 1 = acetyltransferase', 'Both methylases', 'Both deacetylases'], 'Acetylation opens chromatin.'),
  Q(44, 'Biochemistry & Genetics', 'Young man with gout from purine overproduction. Partial deficiency?', 'HGPRT', ['APRT', 'Xanthine oxidase', 'PRPP synthetase deficiency'], 'Kelley–Seegmiller.'),
  Q(45, 'Biochemistry & Genetics', 'Renovating old house; fatigue and pallor. Inhibited enzyme?', 'ALA dehydratase (and ferrochelatase)', ['ALA synthase', 'PBG deaminase', 'Uroporphyrinogen decarboxylase'], 'Lead.'),
  Q(46, 'Biochemistry & Genetics', 'Teen with tremor, hepatomegaly and hemolysis. Test?', 'Serum ceruloplasmin', ['Serum iron', 'Cortisol', 'Ferritin'], 'Wilson disease.'),
  Q(47, 'Pathology', 'Episodic sweating, pallor, palpitations. Test?', 'Plasma (or urine) metanephrines', ['Cortisol', 'Aldosterone', 'TSH'], 'Pheochromocytoma.'),
  Q(48, 'Pathology', 'Old patient with previous seminoma and melanoma; lung masses with clear cells. Diagnosis?', 'Metastatic renal cell carcinoma', ['Metastatic seminoma', 'Metastatic melanoma', 'Primary lung'], 'Clear cell.'),
  Q(49, 'Anatomy', 'Stab wound; loss of pain/temperature on left side, other sensation normal. Lesion?', 'Right spinothalamic tract', ['Left spinothalamic', 'Right dorsal column', 'Left corticospinal'], 'Crosses at entry.'),
  Q(50, 'Pathology', 'Fatty diarrhea with itchy vesicles on elbows. Site of disease?', 'Small intestine (celiac)', ['Stomach', 'Colon', 'Pancreas'], 'Dermatitis herpetiformis.'),
  Q(51, 'Pharmacology', 'Itchy skin; operates heavy machinery. Drug?', 'Fexofenadine', ['Diphenhydramine', 'Meclizine', 'Ranitidine'], 'Non-sedating H1.'),
  Q(53, 'Pathology', 'Young woman eating fish with low B12 and normal diet. Likely cause?', 'Pernicious anemia (autoimmune; ethnicity/genetic risk)', ['Diet', 'Age', 'Alcohol'], 'Diet is adequate.'),
  Q(54, 'Physiology', 'S4 on exam with ECG of high voltage. Most likely?', 'Concentric LV hypertrophy (stiff ventricle)', ['Dilated LV', 'Normal heart', 'Pericardial effusion'], 'S4 = atrial kick into stiff ventricle.'),
  Q(55, 'Biochemistry & Genetics', 'Newborn with jaundice, hepatomegaly and non-glucose reducing sugar. Enzyme?', 'Galactose-1-phosphate uridyltransferase', ['Galactokinase', 'Aldolase B', 'Fructokinase'], 'Classic galactosemia.'),
  Q(56, 'Biochemistry & Genetics', 'Ketosis in DKA is from?', 'Increased carnitine acyltransferase activity (β-oxidation)', ['Increased fatty acid synthesis', 'Increased glycolysis', 'Low glucagon'], 'Low insulin.'),
  Q(57, 'Behavioral Science', 'Hypersexual, grandiose, no sleep, pressured speech. Diagnosis?', 'Bipolar I, manic episode', ['Schizophrenia', 'ADHD', 'Borderline'], 'Mania.'),
  Q(58, 'Pharmacology', 'First-line type 2 diabetes drug mechanism?', 'Decreases hepatic gluconeogenesis (metformin)', ['Closes K channels', 'Decreases glucose absorption', 'Raises GLP-1'], 'Metformin.'),
  Q(59, 'Pathology', 'Pleuritic chest pain relieved leaning forward with rub. Possible complication?', 'Cardiac tamponade', ['Aortic aneurysm', 'MI', 'Mitral stenosis'], 'Pericarditis → effusion.'),
  Q(61, 'Physiology', 'Right shift of O2 curve?', 'Hypercapnia', ['High pH', 'Low temperature', 'Low 2,3-BPG'], 'Bohr effect.'),
  Q(63, 'Pathology', 'Young woman with dry cough, dyspnea, weight loss and hypercalcemia. Diagnosis?', 'Sarcoidosis', ['Tuberculosis', 'Lymphoma', 'Squamous cell lung cancer'], 'Granuloma 1α-hydroxylase raises vitamin D.'),
  Q(64, 'Biochemistry & Genetics', 'Where are lysosomal enzymes tagged with mannose-6-phosphate?', 'cis-Golgi', ['RER', 'SER', 'Lysosome'], 'Defective in I-cell disease.'),
  Q(65, 'Physiology', 'COPD patient breathes less after supplemental O2. Why?', 'Loss of hypoxic drive at peripheral chemoreceptors', ['Central chemoreceptor stimulation', 'Bronchospasm', 'Lower CO2'], 'Chronic CO2 retainers rely on hypoxic drive.'),
  Q(66, 'Physiology', 'Hyperbaric chamber for decompression sickness raises?', 'Arterial PO2 (and shrinks bubbles)', ['PCO2', 'Nitrogen solubility', 'Hemoglobin'], 'Higher pressure dissolves gas.'),
  Q(67, 'Pathology', 'Central lung mass with keratin pearls. Likely symptoms?', 'Constipation, kidney stones, muscle weakness (hypercalcemia)', ['Water retention and weight gain|SIADH, small cell', 'Central obesity|Cushing, small cell', 'Proximal weakness improving with use|Lambert–Eaton'], 'PTHrP from squamous cell carcinoma.'),
  Q(68, 'Microbiology', 'Young man with walking pneumonia and bilateral interstitial infiltrates. Why not penicillin?', 'The organism has no cell wall (Mycoplasma)', ['β-lactamase', 'Intracellular only', 'Efflux'], 'Use macrolide or doxycycline.'),
  Q(69, 'Biochemistry & Genetics', 'Tall infertile man with small firm testes. Karyotype?', '47,XXY', ['45,X', '47,XYY', '46,XY'], 'Klinefelter.'),
  Q(70, 'Pathology', 'Seizure history; foul sputum and right lower lobe cavity. Cause?', 'Aspiration of oropharyngeal contents', ['Hematogenous spread', 'TB reactivation', 'Lung cancer'], 'Anaerobic abscess.'),
  Q(71, 'Pathology', 'Obese mother: risk to infant?', 'Macrosomia', ['Microcephaly', 'Hypoglycemia in mother', 'Low birth weight'], 'Also neural tube defects.'),
  Q(72, 'Anatomy', 'Remnant of the umbilical vein running from anterior abdominal wall to the liver?', 'Round ligament of the liver (ligamentum teres)', ['Median umbilical ligament|urachus', 'Medial umbilical ligament|umbilical arteries', 'Ligamentum venosum'], 'In the falciform ligament.'),
  Q(73, 'Anatomy', 'Mandibular hypoplasia and facial anomalies arise from which structure?', 'Meckel cartilage (first arch)', ['Reichert cartilage', 'Third arch', 'Fourth arch'], 'Treacher Collins, Pierre Robin.'),
  Q(74, 'Anatomy', 'Perineal skin tumor spreads first to?', 'Superficial inguinal nodes', ['External iliac', 'Para-aortic', 'Internal iliac'], 'Below dentate line.'),
  Q(75, 'Anatomy', 'Testicular tumor spreads to?', 'Para-aortic nodes', ['Inguinal', 'External iliac', 'Mediastinal first'], 'Follows gonadal vessels.'),
  Q(76, 'Immunology', 'Extravasated sperm engulfed by histiocytes forming a granuloma. Process?', 'Immune (autoimmune) reaction to sperm antigens', ['Neoplasm', 'Adaptation', 'Metaplasia'], 'Sperm granuloma; sperm are sequestered antigens.'),
  Q(77, 'Behavioral Science', 'Child cried at first injections, now indifferent. Learning?', 'Habituation', ['Sensitization', 'Extinction', 'Shaping'], 'Repeated stimulus → reduced response.'),
  Q(78, 'Anatomy', 'Left varicocele from venous obstruction. Common site?', 'Left renal vein', ['IVC', 'Right gonadal vein', 'Portal vein'], 'Left gonadal drains to left renal vein.'),
  Q(79, 'Pathology', '46,XX newborn with virilized genitalia. Cause?', '21-hydroxylase deficiency (or maternal androgen exposure)', ['17-hydroxylase deficiency', '5α-reductase deficiency', 'Androgen insensitivity'], 'The listed choice was maternal steroids; CAH is the classic cause.'),
  Q(80, 'Pathology', '17-year-old XY with breasts, no uterus, primary amenorrhea. Diagnosis?', 'Androgen insensitivity syndrome', ['Turner', 'Müllerian agenesis', '5α-reductase'], 'Testes present.'),
  Q(82, 'Pathology', 'Velvety dark neck skin. Cause?', 'Insulin resistance (acanthosis nigricans)', ['Addison', 'Melanoma', 'Vitiligo'], 'Or GI cancer.'),
  Q(83, 'Pathology', 'Pap: dysplasia in lower third with koilocytes above. Diagnosis?', 'CIN 1', ['Invasive carcinoma', 'Papilloma', 'CIN 3'], 'Low grade.'),
  Q(84, 'Pathology', 'Dysmenorrhea, infertility, small nodules on fallopian tubes. Diagnosis?', 'Endometriosis', ['Adenomyosis', 'PID', 'Fibroids'], 'Ectopic endometrium.'),
  Q(85, 'Pathology', 'Dyspareunia 5 years after menopause. Cause?', 'Atrophic vaginitis', ['Vaginismus', 'Endometriosis', 'Candida'], 'Low estrogen.'),
  Q(86, 'Pharmacology', 'Drug given with leuprolide to prevent the flare?', 'Androgen receptor antagonist (flutamide)', ['5α-reductase inhibitor', 'Aromatase inhibitor', 'Estrogen'], 'Blocks initial testosterone surge.'),
  Q(87, 'Biochemistry & Genetics', 'mRNA–DNA hybrid shows DNA loops. Conclusion?', 'RNA splicing removed introns', ['Polyadenylation', 'Capping', 'Editing'], 'R-loop experiment.'),
  Q(89, 'Physiology', 'Scleroderma with lung involvement. PFTs?', 'TLC and VC decreased, FEV1/FVC normal', ['FEV1/FVC decreased', 'TLC increased', 'All normal'], 'Restrictive.'),
  Q(90, 'Physiology', 'Hyperventilation with tetany; pH 7.47. Lab?', 'Ionized calcium decreased, total normal', ['Total calcium low', 'Albumin low', 'Vitamin D low'], 'Alkalosis increases albumin binding.'),
  Q(91, 'Pathology', 'Family with RCC, hemangioblastomas, retinal tumors. Gene?', 'VHL', ['NF1', 'WT1', 'RB'], 'Chromosome 3.'),
  Q(92, 'Pathology', 'Recurrent kidney infections, hypertension, multiple renal cysts. Gene?', 'PKD1', ['VHL', 'PKHD1', 'TSC2'], 'ADPKD.'),
  Q(93, 'Pathology', 'Short limbs, normal trunk. Cause?', 'Reduced chondrocyte proliferation (FGFR3)', ['Collagen defect', 'Growth hormone deficiency', 'Vitamin D'], 'Achondroplasia.'),
  Q(94, 'Pathology', '55-year-old with lymphadenopathy, hepatomegaly; 90% small mature lymphocytes with smudge cells. Diagnosis?', 'CLL', ['AML', 'CML', 'Hairy cell'], 'CD5, CD20.'),
  Q(96, 'Biochemistry & Genetics', 'Mother can\'t release a handshake; floppy infant. Mechanism?', 'Trinucleotide repeat expansion (CTG, myotonic dystrophy)', ['Point mutation', 'Deletion', 'Imprinting'], 'Anticipation, maternal transmission.'),
  Q(97, 'Biochemistry & Genetics', 'Anemia with neurologic symptoms. Supplement?', 'Vitamin B12', ['Folate alone', 'Iron', 'Vitamin B6'], 'Subacute combined degeneration.'),
  Q(98, 'Pharmacology', 'Hemolysis after a UTI antibiotic in G6PD deficiency. Drug?', 'TMP-SMX', ['Amoxicillin', 'Nitrofurantoin always safe', 'Cephalexin'], 'Sulfa (and nitrofurantoin) oxidants.'),
  Q(99, 'Biochemistry & Genetics', 'Pyruvate kinase deficiency: what is low?', 'ATP', ['2,3-BPG|raised', 'ADP', 'PEP'], 'RBC rigidity.'),
  Q(100, 'Biochemistry & Genetics', 'Back pain and fatigue days after TMP-SMX. Cause?', 'G6PD deficiency hemolysis', ['Pyruvate kinase deficiency', 'Spherocytosis', 'Sickle cell'], 'Heinz bodies.'),
  Q(101, 'Biochemistry & Genetics', 'Musty-smelling fair child on special diet; which amino acid must be supplied?', 'Tyrosine', ['Phenylalanine', 'Tryptophan', 'Leucine'], 'PKU.'),
  Q(102, 'Microbiology', 'Purulent urethral discharge with gram-negative diplococci in neutrophils. Organism?', 'Neisseria gonorrhoeae', ['Chlamydia', 'Trichomonas', 'Mycoplasma'], 'Gonorrhea.'),
  Q(103, 'Biochemistry & Genetics', 'Arthritis, dark sclera and ears, urine darkens in air. Amino acid?', 'Tyrosine (homogentisate oxidase deficiency)', ['Phenylalanine', 'Tryptophan', 'Methionine'], 'Alkaptonuria.'),
  Q(104, 'Pharmacology', 'Why add doxycycline to ceftriaxone for gonorrhea?', 'Common chlamydia coinfection', ['Prevent resistance', 'Synergy', 'Prevent syphilis'], 'Cover both.'),
  Q(105, 'Microbiology', 'Diphtheria toxin ADP-ribosylates EF-2. Effect?', 'Stops protein synthesis', ['Stops fatty acid synthesis', 'Raises cAMP', 'Blocks neurotransmitter release'], 'Cell death.'),
  Q(106, 'Microbiology', 'Bacteria take up naked DNA from environment. Process?', 'Transformation', ['Conjugation', 'Transduction', 'Transposition'], 'DNase-sensitive.'),
  Q(107, 'Microbiology', 'Resistance transfers between strains even with DNase added. Process?', 'Conjugation (or transduction)', ['Transformation', 'Mutation', 'Recombination'], 'DNase only blocks transformation. (The note said transformation.)'),
  Q(108, 'Microbiology', 'Endocarditis after dental work. Organism?', 'Viridans streptococci', ['S. aureus', 'Enterococcus', 'S. epidermidis'], 'Damaged valves.'),
  Q(109, 'Immunology', 'Diplopia, dysphagia, weakness worse with repetition. Mechanism?', 'Loss of postsynaptic ACh receptors (antibodies)', ['Less ACh release', 'Motor neuron demyelination', 'Muscle membrane defect'], 'Myasthenia gravis.'),
  Q(110, 'Immunology', 'Measure macrophage/T-cell response to TB antigens?', 'IFN-γ (IGRA)', ['TNF-α', 'IL-4', 'IgE'], 'Th1.'),
  Q(111, 'Immunology', 'Recurrent meningococcal meningitis. Deficiency?', 'C8 (terminal complement)', ['C4', 'C1 inhibitor', 'C3 only'], 'MAC C5–C9.'),
  Q(112, 'Microbiology', 'Ascending weakness weeks after bloody diarrhea. Organism?', 'Campylobacter jejuni', ['Salmonella', 'Shigella', 'E. coli O157'], 'Guillain–Barré.'),
  Q(113, 'Microbiology', 'Young man with generalized maculopapular rash including palms, lymphadenopathy and unprotected sex. Cause?', 'Secondary syphilis', ['Rickettsia', 'Coxsackie', 'Lyme'], 'Palms and soles.'),
  Q(114, 'Microbiology', 'Migratory arthritis after healed annular rash. Organism?', 'Borrelia burgdorferi', ['Strep pyogenes', 'Gonococcus', 'Chlamydia'], 'Lyme.'),
  Q(115, 'Microbiology', 'Cervical lymphadenopathy; roommate has a cat. Organism?', 'Bartonella henselae', ['Toxoplasma', 'Pasteurella', 'Francisella'], 'Cat scratch disease.'),
  Q(116, 'Pharmacology', 'Cottage-cheese discharge. Drug mechanism?', 'Inhibits ergosterol synthesis (fluconazole)', ['Binds ergosterol', 'Inhibits cell wall', 'Inhibits DNA'], 'Azole.'),
  Q(117, 'Microbiology', 'South American with seizures and ring lesions, HIV negative. Route?', 'Ingestion of Taenia solium eggs (fecal-oral)', ['Inhalation', 'Mosquito', 'Skin penetration'], 'Neurocysticercosis.'),
  Q(118, 'Microbiology', 'Relapsing malaria years later. Site of dormancy?', 'Hepatocytes (hypnozoites)', ['Erythrocytes', 'Spleen', 'Bone marrow'], 'Vivax/ovale.'),
  Q(119, 'Microbiology', 'Painful vesicular rash (herpes). Virus features?', 'Enveloped dsDNA', ['Naked dsDNA', 'Enveloped ssRNA', 'Naked ssRNA'], 'Herpesviridae.'),
  Q(120, 'Pharmacology', 'Generalized vaccinia after smallpox vaccination. Treatment?', 'Vaccinia immune globulin', ['Acyclovir', 'Ganciclovir', 'Interferon'], 'Tecovirimat too.'),
  Q(121, 'Microbiology', 'Fever, myalgia; segmented negative-sense RNA virus. Organism?', 'Influenza', ['RSV', 'Rhinovirus', 'Parainfluenza'], 'Orthomyxovirus.'),
  Q(122, 'Pharmacology', 'HIV with multiple ring-enhancing lesions, CD4 50. Treatment?', 'Sulfadiazine + pyrimethamine', ['Amphotericin', 'Ganciclovir', 'Steroids alone'], 'Toxoplasmosis.'),
  Q(123, 'Immunology', 'Mutation protecting against HIV infection?', 'Homozygous CCR5 deletion', ['CXCR4', 'CD4 mutation', 'CD8'], 'R5 strains.'),
  Q(124, 'Pathology', 'Young woman with psychiatric changes, ataxia, myoclonus over a year. Diagnosis?', 'Variant Creutzfeldt–Jakob', ['Alzheimer', 'Kuru', 'Huntington'], 'Young patients, longer course.'),
];
