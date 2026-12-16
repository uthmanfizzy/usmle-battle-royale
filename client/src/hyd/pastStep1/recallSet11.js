/**
 * Past Step 1 · Recall set 11 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (about 100 recalls, written in Arabic with English choices), from
 * a large recall compilation. The notes give no exam date.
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

export const RECALL_SET_11 = [
  Q(1, 'Pathology', 'Leukocytes sit above a filter with pores smaller than the cells. Most cells cross when?', 'IL-8 is much higher below than above', ['IL-8 is equal on both sides', 'No IL-8 anywhere', 'IL-8 is higher above'], 'Chemotaxis follows a gradient; cells squeeze through small pores.'),
  { ...Q(2, 'Anatomy', 'A 14-year-old with primary amenorrhea, normal sex traits, and a blood-filled distended uterus on MRI. Diagnosis?', 'Cervical agenesis', ['Müllerian agenesis', 'Bicornuate uterus', 'Androgen insensitivity'], 'Outflow blocked; uterus present.'), img: IMG + 'x11-2.jpg', imgAlt: 'Sagittal drawing of a distended, blood-filled uterus' },
  Q(3, 'Behavioral Science', 'A description of 25 patients with a rare disease and no comparison group. Design?', 'Case series', ['Case report', 'Case-control', 'Cross-sectional'], 'Descriptive.'),
  Q(4, 'Behavioral Science', 'A large, controlled, double-blind trial in patients. Phase?', 'Phase III', ['Phase I', 'Phase II', 'Phase IV'], 'Compares with standard care.'),
  Q(5, 'Behavioral Science', 'Test X is sensitive, test Y is specific. Best way to diagnose?', 'Test X first, then confirm positives with Y', ['Y twice', 'X twice', 'Y first, then X'], 'Like HIV ELISA then confirmatory test.'),
  { ...Q(6, 'Pathology', 'A girl with tight braids has patchy hair loss; KOH and Wood lamp negative. Diagnosis?', 'Traction alopecia', ['Trichotillomania', 'Tinea capitis', 'Alopecia areata'], 'Pulling by hairstyle.'), img: IMG + 'x11-6.jpg', imgAlt: 'Patchy hair loss along the hairline of a girl with braids' },
  Q(7, 'Pathology', 'A young woman with rash around nose and mouth, glue and solvents in her bag, has an arrhythmia. Mechanism?', 'Inhalants sensitize the heart to catecholamines', ['Alcohol stimulates sympathetic', 'Hypokalemia', 'Coronary spasm'], 'Sudden sniffing death.'),
  Q(9, 'Behavioral Science', 'Relative risk 1.2 with 95% CI 0.8–1.3. P value?', 'Above 0.05 (not significant)', ['Below 0.01', 'Below 0.05', 'Exactly 0.05'], 'CI includes 1.'),
  Q(10, 'Behavioral Science', 'Compare mean cholesterol between men and women. Test?', 't-test', ['ANOVA', 'Chi-square', 'Pearson correlation'], 'Two means.'),
  Q(11, 'Behavioral Science', 'Mother asks for cold medicine for a withdrawn teenager glued to her phone. Next step?', 'Explain confidentiality and ask the mother to step out', ['Ask the mother for more history', 'Ask the teen in front of mother', 'See the father next time'], 'Talk to the teen alone.'),
  Q(12, 'Behavioral Science', 'A grandson asks you to give bad news to him, not to his Spanish-speaking grandmother. Do?', 'Use a professional interpreter and ask her what she wants to know', ['Tell the grandson', 'Ethics committee', 'Look up culture online'], 'Patient decides.'),
  Q(13, 'Behavioral Science', 'Giving flu shots from a multidose vial in a nursing home. Infection control?', 'Keep the vial; new needle and syringe for each person', ['New vial each patient', 'New needle only', 'Only clean the skin'], 'Never reuse syringes.'),
  Q(14, 'Behavioral Science', 'Pearson r = 0.8 between cholesterol and a heart disease. Conclusion?', 'High cholesterol is associated with higher incidence', ['High cholesterol causes it', 'It does not cause it', 'Lower incidence'], 'Correlation is not causation.'),
  Q(15, 'Physiology', 'Postmenopausal ovary with low estrogen and high FSH, LH. Which cells increase?', 'Stromal cells', ['Granulosa cells', 'Theca cells', 'Follicular cells'], 'Stromal hyperplasia.'),
  Q(16, 'Behavioral Science', 'In capitation, a clinic orders more tests per patient. Effect?', 'Revenue unchanged, costs increase', ['Revenue rises', 'Both fall', 'Revenue falls'], 'Fixed payment per member.'),
  Q(17, 'Biochemistry & Genetics', 'A bacterium survives ionizing radiation. Which repair is strong?', 'Nonhomologous end joining', ['Nucleotide excision', 'Base excision', 'Mismatch'], 'Double-strand breaks.'),
  { ...Q(20, 'Microbiology', 'Cavitating TB on X-ray. How to prevent spread?', 'Airborne isolation', ['Droplet isolation', 'Contact isolation', 'Heat the water supply'], 'Negative pressure, N95.'), img: IMG + 'x11-20.jpg', imgAlt: 'Chest x-ray with arrows on an upper lobe lesion' },
  Q(21, 'Microbiology', 'Alkaline urine and a staghorn stone. Organism?', 'Proteus mirabilis', ['Klebsiella', 'E coli', 'Enterococcus'], 'Urease.'),
  { ...Q(22, 'Biochemistry & Genetics', 'A 6-year-old with heavy freckles, sun sensitivity and a nasal skin cancer. Defect?', 'Nucleotide excision repair', ['Base excision', 'Mismatch', 'NHEJ'], 'Xeroderma pigmentosum.'), img: IMG + 'x11-22.jpg', imgAlt: 'Child with heavy freckling and a lesion on the nose' },
  Q(23, 'Pathology', 'Mutant cells keep dividing much longer than controls. What was activated?', 'Telomerase', ['BAX', 'BAK', 'p53'], 'Telomeres maintained.'),
  Q(24, 'Physiology', 'A labeled hormone stays on the cell surface but changes protein synthesis. Which?', 'Prolactin', ['Cortisol', 'Aldosterone', 'Vitamin A'], 'Membrane receptor (JAK-STAT).'),
  Q(25, 'Physiology', 'Which binds a nuclear receptor on DNA without a cytoplasmic step?', 'Vitamin A (retinoic acid)', ['Cortisol', 'Aldosterone', 'Progesterone'], 'RAR in the nucleus.'),
  Q(26, 'Physiology', 'To help an injured axon regrow, add?', 'Laminin and anti-Nogo', ['Nogo', 'Laminin and Nogo', 'Anti-laminin'], 'Nogo inhibits regrowth.'),
  Q(27, 'Biochemistry & Genetics', 'Best method to study global gene expression?', 'Microarray', ['Southern blot', 'Northern blot', 'Western blot'], 'Thousands of mRNAs at once.'),
  Q(29, 'Pharmacology', 'Topical acne drug; told to avoid sun. Which?', 'Tretinoin', ['Benzoyl peroxide', 'Salicylic acid', 'Erythromycin'], 'Photosensitizing retinoid.'),
  Q(30, 'Biochemistry & Genetics', 'Enterokinase deficiency impairs activation of?', 'Trypsin', ['Amylase', 'Lipase', 'Pepsin'], 'Trypsinogen to trypsin.'),
  Q(31, 'Pathology', 'Which helps form granulation tissue in wound healing?', 'Activation of FOS and JUN (AP-1)', ['Loss of p53', 'Less protein synthesis', 'More apoptosis'], 'Proliferation genes.'),
  { ...Q(33, 'Pathology', 'Child with leukocoria. Gene?', 'RB', ['BRCA', 'p53', 'MYC'], 'Retinoblastoma.'), img: IMG + 'x11-33.jpg', imgAlt: 'Child with a white pupillary reflex' },
  Q(34, 'Pathology', 'After removing the left liver lobe, function improves. What happens in the right lobe?', 'Hyperplasia (hepatocytes re-enter the cell cycle)', ['Left lobe regeneration', 'Right lobe atrophy', 'Right lobe hypertrophy only'], 'G0 to G1.'),
  Q(35, 'Pathology', 'Parkinson disease: which system fails to clear α-synuclein?', 'Proteasome', ['Peroxisome', 'RER', 'Nucleus'], 'Lewy bodies.'),
  Q(36, 'Pharmacology', 'Acute gout of the big toe. Best first drug?', 'Indomethacin', ['Colchicine', 'Probenecid', 'Allopurinol'], 'NSAIDs first line.'),
  Q(37, 'Immunology', 'Rh-negative mother had anti-D (RhoGAM). Cord blood direct Coombs weakly positive. Why?', 'Maternal IgG (anti-D) crossed the placenta', ['Maternal plasma cells in placenta', 'Fetal antibodies', 'ABO mismatch'], 'Passive anti-D.'),
  { ...Q(38, 'Pathology', 'Infertile man with sinusitis, bronchiectasis and dextrocardia. Diagnosis?', 'Kartagener syndrome (primary ciliary dyskinesia)', ['Cystic fibrosis', 'Young syndrome', 'Klinefelter'], 'Dynein arms.'), img: IMG + 'x11-38.jpg', imgAlt: 'Cut surface of a lung with dilated airways' },
  Q(40, 'Pathology', 'Left heart failure with a thick ventricle. Likely history?', 'Chronic hypertension', ['Aortic regurgitation', 'MI', 'Myocarditis'], 'Concentric hypertrophy.'),
  { ...Q(41, 'Pathology', 'Ruptured abdominal aortic aneurysm. Main risk factor?', 'Atherosclerosis (smoking, hyperlipidemia)', ['Syphilis', 'Diabetes', 'Marfan'], 'Thoracic: hypertension, syphilis.'), img: IMG + 'x11-41.jpg', imgAlt: 'Aorta specimen with an aneurysm' },
  Q(42, 'Biochemistry & Genetics', 'Pedigree: passed from mothers to all children, never from fathers. Disease?', 'MELAS', ['Huntington', 'Hemophilia', 'Cystic fibrosis'], 'Mitochondrial.'),
  Q(43, 'Biochemistry & Genetics', 'Rett girl and her mother with milder signs. Why the difference?', 'Skewed X inactivation', ['Pleiotropy', 'Incomplete penetrance', 'Imprinting'], 'X-linked dominant.'),
  Q(44, 'Biochemistry & Genetics', 'Turner syndrome from duplication of one X arm with loss of the other. Term?', 'Isochromosome', ['Microdeletion', 'Frameshift', 'Missense'], 'i(Xq).'),
  Q(45, 'Biochemistry & Genetics', 'Recessive disease prevalence 1/2500. Carrier frequency?', '1/25', ['1/50', '1/2500', '1/100'], 'q = 1/50, 2q.'),
  Q(46, 'Biochemistry & Genetics', 'Infertile, bald man who cannot let go after a handshake. Inheritance?', 'Autosomal dominant', ['Autosomal recessive', 'X-linked recessive', 'X-linked dominant'], 'Myotonic dystrophy.'),
  { ...Q(47, 'Pathology', 'Pancytopenia, long bleeding time and Auer rods. Diagnosis?', 'Acute promyelocytic leukemia', ['CML', 'CLL', 'Hairy cell'], 'DIC; ATRA.'), img: IMG + 'x11-47.jpg', imgAlt: 'Bone marrow smear, arrow on a blast' },
  Q(48, 'Pathology', 'Newborn with oligohydramnios and dilated bladder, ureters and kidneys. Cause?', 'Posterior urethral valves', ['Bilateral renal agenesis', 'ARPKD', 'Placental insufficiency'], 'Boys.'),
  Q(49, 'Pharmacology', 'Megavitamin user with headache, papilledema and high liver enzymes. Vitamin?', 'Vitamin A', ['Vitamin B1', 'Vitamin C', 'Vitamin E'], 'Pseudotumor cerebri.'),
  Q(50, 'Biochemistry & Genetics', 'Niacin is made from?', 'Tryptophan', ['Tyrosine', 'Glutamate', 'Asparagine'], 'Pellagra.'),
  Q(51, 'Biochemistry & Genetics', 'Picky eater with poor wound healing, poor smell and no pubic hair. Deficiency?', 'Zinc', ['Vitamin C', 'Vitamin A', 'Niacin'], 'Also dermatitis.'),
  Q(52, 'Biochemistry & Genetics', 'Alcoholic found unconscious, wakes after IV dextrose. Why no liver glucose?', 'High NADH blocks gluconeogenesis', ['Glucagon deficiency', 'Glycogen excess', 'Insulin excess'], 'Pyruvate to lactate.'),
  Q(54, 'Physiology', 'Lower afterload with same preload and contractility. Stroke volume?', 'Increases', ['Decreases', 'No change', 'Falls then rises'], 'ESV falls.'),
  Q(55, 'Pharmacology', 'Truck driver with allergies. Antihistamine that will not sedate?', 'Fexofenadine', ['Diphenhydramine', 'Dimenhydrinate', 'Chlorpheniramine'], 'Second generation.'),
  Q(56, 'Biochemistry & Genetics', 'A 7-month-old vomits and gets hypoglycemia after fruit and honey. Enzyme?', 'Aldolase B', ['Fructokinase', 'Galactokinase', 'GALT'], 'Hereditary fructose intolerance.'),
  Q(57, 'Physiology', 'Enzyme for ammonium buffering in the proximal tubule?', 'Glutaminase', ['Carbonic anhydrase', 'Glutamine synthetase', 'Urease'], 'Glutamine to NH4+.'),
  Q(58, 'Biochemistry & Genetics', 'Orthostatic hypotension; dopamine high, norepinephrine and epinephrine low. Enzyme?', 'Dopamine β-hydroxylase', ['PNMT', 'DOPA decarboxylase', 'Tyrosine hydroxylase'], 'Needs copper and vitamin C.'),
  Q(59, 'Pathology', 'Acute kidney injury in hospital. Best predictor of recovery?', 'Baseline creatinine', ['Age', 'Ethnicity', 'Sex'], 'Prior function.'),
  Q(62, 'Microbiology', 'Cleaning after a C difficile outbreak. Agent?', 'Hypochlorite (bleach)', ['Alcohol', 'Iodide', 'Chlorhexidine'], 'Kills spores.'),
  Q(63, 'Pharmacology', 'Immunocompromised patient with meningitis, high opening pressure and encapsulated yeast. Treatment?', 'Amphotericin B (with flucytosine)', ['Itraconazole', 'Ceftriaxone', 'Ampicillin'], 'Cryptococcus.'),
  Q(64, 'Microbiology', 'Breastfeeding mother with nipple infection; acid-fast rods. Organism?', 'Mycobacterium fortuitum', ['M tuberculosis', 'M leprae', 'Nocardia'], 'Rapid grower.'),
  Q(65, 'Physiology', 'Which gastric cells make intrinsic factor?', 'Parietal cells', ['Chief cells', 'G cells', 'Mucous cells'], 'Also HCl.'),
  Q(66, 'Pathology', 'Syncope with a "tumor plop" and left atrial mass. Tumor?', 'Myxoma', ['Rhabdomyoma', 'Lipoma', 'Fibroma'], 'Ball-valve.'),
  Q(67, 'Physiology', 'What triggers insulin release from β cells?', 'Rising ATP/ADP ratio closing K-ATP channels', ['Opening K channels', 'Less calcium entry', 'Hyperpolarization'], 'Ca entry.'),
  { ...Q(68, 'Pathology', 'Weakness with heliotrope and Gottron rash. Test?', 'Creatine kinase', ['TSH', 'ESR only', 'EMG only'], 'Dermatomyositis.'), img: IMG + 'x11-68.jpg', imgAlt: 'Hand with a rash over the knuckles' },
  Q(69, 'Behavioral Science', 'Main defense in OCD?', 'Undoing', ['Splitting', 'Reaction formation', 'Projection'], 'Rituals.'),
  Q(70, 'Anatomy', 'Injury to C5–C6 roots. Lost?', 'Elbow flexion', ['Wrist flexion', 'Elbow extension', 'Finger abduction'], 'Erb palsy.'),
  Q(71, 'Anatomy', 'Posterior shoulder dislocation injures which muscle behind the humeral head?', 'Teres minor', ['Serratus anterior', 'Scalene', 'Subscapularis'], 'With infraspinatus.'),
  Q(73, 'Pathology', 'Alcoholic aspirates and forms a lung abscess with air-fluid level. Tissue damage from?', 'Lytic enzymes from inflammatory cells', ['Ischemia', 'Toxins only', 'Cancer'], 'Liquefactive necrosis.'),
  Q(74, 'Anatomy', 'Which nerve carries the cough reflex?', 'Vagus', ['Phrenic', 'Glossopharyngeal', 'Hypoglossal'], 'Afferent and efferent.'),
  Q(76, 'Pharmacology', 'Severe spasticity from upper motor neuron injury. Drug?', 'Baclofen', ['Tubocurarine', 'Succinylcholine', 'Neostigmine'], 'GABA-B agonist.'),
  Q(77, 'Physiology', 'Addison disease: glucose, renin, ADH?', 'Glucose down, renin up, ADH up', ['All up', 'All down', 'Glucose up'], 'Low volume.'),
  Q(78, 'Immunology', 'Unsensitized blood cells kill tumor cells without specificity. Cell?', 'NK cells', ['CD8', 'CD4', 'Macrophages'], 'Missing self.'),
  Q(80, 'Pathology', 'Extramedullary spinal tumor with psammoma bodies. Type?', 'Meningioma', ['Schwannoma', 'Ependymoma', 'Astrocytoma'], 'Arachnoid cap cells.'),
  Q(81, 'Anatomy', 'Conus medullaris level in adults?', 'L1', ['T12', 'L4', 'S2'], 'Do taps at L3–L5.'),
  Q(82, 'Anatomy', 'A coloboma of which part leaves vision intact?', 'Iris', ['Lens', 'Retina', 'Choroid'], 'Keyhole pupil.'),
  Q(83, 'Pathology', 'Former pro boxer with dementia and parkinsonism. Cause?', 'Chronic traumatic encephalopathy', ['Alzheimer', 'Parkinson', 'Lewy body'], 'Tau.'),
  Q(85, 'Physiology', 'Aspirin overdose after 12 hours. Acid-base?', 'Mixed respiratory alkalosis and metabolic acidosis', ['Pure respiratory acidosis', 'Metabolic alkalosis', 'Normal'], 'Anion gap.'),
  Q(86, 'Behavioral Science', 'Cutoff changed to reduce false negatives. What rises?', 'Sensitivity', ['Specificity', 'PPV', 'Accuracy'], 'More positives.'),
  Q(87, 'Pharmacology', 'Drug class for Parkinson disease?', 'MAO-B inhibitor', ['Dopamine antagonist', 'ACh agonist', 'Serotonin agonist'], 'Selegiline.'),
  Q(88, 'Immunology', 'Liver damage in acute hepatitis B is caused by?', 'CD8 T cells', ['NK cells', 'Antibodies to HBsAg', 'Virus itself'], 'Not cytopathic.'),
  Q(89, 'Microbiology', 'G protein locked active (GTPase blocked) mimics which toxin?', 'Cholera toxin', ['Botulinum', 'Tetanus', 'Diphtheria'], 'Gs ADP-ribosylation.'),
  Q(90, 'Behavioral Science', 'COPD smoker says his grandpa smoked heavily and was fine; refuses to discuss quitting. Stage?', 'Precontemplation', ['Contemplation', 'Preparation', 'Action'], 'Not considering.'),
  Q(91, 'Physiology', '2,3-BPG shifts the curve right by?', 'Stabilizing the low-affinity T (taut) form', ['Stabilizing R form', 'Binding O2', 'Binding CO2'], 'Unloads O2.'),
  Q(92, 'Anatomy', 'During prostatectomy the prostatic nerve plexus is hurt. Result?', 'Impotence', ['Urinary incontinence', 'Fecal incontinence', 'Sensory loss'], 'Cavernous nerves.'),
  Q(93, 'Pathology', 'Child with papilledema, abducens palsy, ataxia and slow breathing. Herniation?', 'Tonsillar', ['Subfalcine', 'Uncal', 'Central only'], 'Brainstem compression.'),
  Q(94, 'Pharmacology', 'GERD with renal failure: drug needing least monitoring?', 'Proton pump inhibitor', ['Ranitidine', 'Sucralfate', 'Misoprostol'], 'Hepatic clearance; aluminum in sucralfate.'),
  Q(95, 'Pharmacology', 'Diuretic causing low pH, low HCO3 and low K?', 'Acetazolamide', ['Furosemide', 'Thiazide', 'Spironolactone'], 'Proximal RTA picture.'),
  Q(96, 'Pharmacology', 'Trigeminal neuralgia drug?', 'Carbamazepine', ['Gabapentin', 'Sumatriptan', 'Phenytoin'], 'First line.'),
  Q(98, 'Anatomy', 'Kallmann syndrome is due to?', 'Failed migration of GnRH neurons from the olfactory placode', ['Pituitary failure', 'Gonadal failure', 'Androgen resistance'], 'Anosmia.'),
  Q(99, 'Behavioral Science', 'One group gets compression stockings, the other nothing; DVT is compared. Design?', 'Clinical trial', ['Cohort', 'Case-control', 'Crossover'], 'Investigator assigns.'),
  Q(100, 'Pharmacology', 'BPH without dysplasia. Best drug to shrink it?', 'Finasteride', ['Flutamide', 'Yohimbine', 'Leuprolide'], '5α-reductase.'),
  Q(101, 'Pathology', 'Painful swelling under the jaw that grows with meals. Cause?', 'Submandibular duct stone', ['Parotid tumor', 'Sublingual duct block', 'Lymphoma'], 'Wharton duct.'),
];
