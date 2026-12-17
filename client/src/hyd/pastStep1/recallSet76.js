/**
 * Past Step 1 · Recall set 76: an undated list of about 150 recalls with answer options, shared with notes in Arabic, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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


export const RECALL_SET_76 = [
  Q(1, 'Behavioral Science', 'A town of 1,250 people has 250 with a disease at the start of the year; 100 new cases occur during the year. Incidence?', '10%', ['8%', '20%', '28%'], 'Incidence = new cases / population at risk = 100 / (1,250 − 250).'),
  Q(2, 'Biochemistry', 'Allele frequencies are 0.6 and 0.4. Frequency of heterozygotes?', '0.48', ['0.24', '0.36', '0.16'], '2pq = 2 × 0.6 × 0.4.'),
  Q(3, 'Behavioral Science', 'In a population of 1,250,000, 5,000 died last year (1,000 from heart disease). Crude mortality rate?', '0.4%', ['0.08%', '12.5%', '20%'], 'Mortality rate = all deaths / total population.'),
  Q(4, 'Endocrinology', 'A man in his 20s with long-standing type 1 diabetes has prolonged hypoglycemia after insulin. Why?', 'Impaired glucagon release', ['Low liver glycogen stores', 'More catecholamine receptors in the liver', 'Insulin antibodies'], 'In long-standing T1DM, α cells stop responding to hypoglycemia.'),
  Q(5, 'Biochemistry', 'A child has megaloblastic anemia unresponsive to B12 and folate, with orotic acid in the urine and no hyperammonemia. Which pathway is defective?', 'Pyrimidine synthesis', ['Purine synthesis', 'Purine degradation', 'Urea cycle'], 'Orotic aciduria: UMP synthase deficiency; treat with uridine.'),
  Q(6, 'Biochemistry', 'A malnourished patient has perifollicular hemorrhages with normal platelets, PT and PTT. Diagnosis?', 'Vitamin C deficiency', ['ITP', 'TTP', 'Vitamin K deficiency'], 'Scurvy weakens collagen in vessel walls.'),
  Q(7, 'Biochemistry', 'The most abundant RNA in the cell?', 'rRNA', ['mRNA', 'tRNA', 'Pre-mRNA'], 'Ribosomal RNA makes up about 80% of cellular RNA.'),
  { ...Q(8, 'Microbiology', 'A child has a slapped-cheek rash and is otherwise well. For whom is this virus most dangerous?', 'A patient with sickle cell anemia', ['A patient with diabetes', 'A patient with asthma', 'A healthy adult'], 'Parvovirus B19 infects erythroid precursors, causing aplastic crisis in hemolytic anemias.'), img: IMG + 'x76-8.jpg', imgAlt: 'Child with bright red cheeks' },
  Q(9, 'Physiology', 'A PPI raises gastric pH. Which intestinal hormone falls?', 'Secretin', ['Gastrin', 'CCK', 'GIP'], 'Secretin release is triggered by acid in the duodenum; gastrin rises with PPIs.'),
  Q(10, 'Pharmacology', 'As the dose of dopamine increases, which receptors are activated in order?', 'D1, then β1, then α1', ['α1, then β1, then D1', 'β1, then D1, then α1', 'β2, then α1, then D1'], 'Low doses dilate renal vessels; medium doses raise cardiac output; high doses vasoconstrict.'),
  Q(11, 'Anatomy', 'Esophageal varices in cirrhosis form at an anastomosis between which veins?', 'Left gastric and azygos (esophageal) veins', ['Superior and inferior epigastric', 'Splenic and portal', 'Superior and inferior rectal'], 'Portal-caval anastomoses also occur at the umbilicus and rectum.'),
  Q(12, 'Pathology', 'A full-term newborn has jaundice on day 2 that resolves by day 10. Explanation?', 'Low UDP-glucuronosyltransferase activity in the newborn liver', ['Hemolysis', 'Biliary atresia', 'Breast milk jaundice'], 'Physiologic jaundice reflects immature conjugation.'),
  Q(13, 'Anatomy', 'A patient cannot resist the examiner pushing his extended, spread fingers together. Which muscles are weak?', 'Dorsal interossei', ['Palmar interossei', 'Lumbricals', 'Palmaris longus'], 'Dorsal interossei abduct (DAB); palmar interossei adduct (PAD); both are ulnar nerve.'),
  Q(14, 'Pathology', 'A construction worker has a week of one-sided headaches around one eye with tearing and rhinorrhea, recurring yearly. Diagnosis?', 'Cluster headache', ['Migraine', 'Tension headache', 'Trigeminal neuralgia'], 'Treat acute attacks with oxygen or sumatriptan.'),
  Q(15, 'Pathology', 'A confused, ataxic man has a lateral gaze palsy and nystagmus. Chronic exposure to what?', 'Alcohol', ['Cocaine', 'Heroin', 'Lead'], 'Wernicke encephalopathy from thiamine deficiency.'),
  { ...Q(16, 'Pathology', 'A stillborn baby has flat facies, limb deformities and lung hypoplasia. Cause?', 'Bilateral renal agenesis', ['Esophageal atresia', 'Anencephaly', 'Trisomy 21'], 'Potter sequence: no urine means oligohydramnios and compression.'), img: IMG + 'x76-16.jpg', imgAlt: 'Newborn with flattened facies and low-set ears' },
  Q(17, 'Pathology', 'An older smoker has painless gross hematuria with malignant cells in the urine. Most likely?', 'Urothelial (transitional cell) carcinoma', ['Renal cell carcinoma', 'Prostate cancer', 'Wilms tumor'], 'Bladder cancer usually presents with painless hematuria.'),
  Q(18, 'Anatomy', 'A tender nodule on the labia minora drains to which lymph nodes?', 'Superficial inguinal', ['Para-aortic', 'Internal iliac', 'External iliac'], 'The vulva drains to superficial inguinal nodes.'),
  Q(19, 'Anatomy', 'A left renal cell carcinoma invades the left renal vein. What may develop?', 'Left-sided varicocele', ['Left leg edema', 'Right varicocele', 'Caput medusae'], 'The left gonadal vein drains into the left renal vein.'),
  Q(20, 'Endocrinology', 'A 13-year-old boy has mild breast enlargement. Management?', 'Reassure: it is normal in puberty', ['Karyotype', 'Check prolactin', 'Mammogram'], 'Pubertal gynecomastia usually resolves within 2 years.'),
  Q(21, 'Physiology', 'A man with pulmonary fibrosis becomes hypoxemic during exercise. Main cause?', 'Diffusion limitation', ['V/Q mismatch', 'Left-to-right shunt', 'Hypoventilation'], 'Thickened membranes and faster transit at exercise prevent equilibration.'),
  Q(22, 'Reproductive', 'A man with cystic fibrosis is likely to have what reproductive problem?', 'Infertility from absent vas deferens', ['Testicular atrophy', 'Hypospadias', 'Low testosterone'], 'Congenital bilateral absence of the vas deferens causes obstructive azoospermia.'),
  Q(23, 'Behavioral Science', 'A correlation coefficient of 0.1 means what?', 'A very weak positive correlation', ['A strong positive correlation', 'Causation', 'A weak negative correlation'], 'r ranges from −1 to 1; values near 0 are weak.'),
  Q(24, 'Pathology', 'How is Duchenne muscular dystrophy inherited?', 'X-linked recessive', ['Autosomal dominant', 'Autosomal recessive', 'Mitochondrial'], 'Frameshift deletions in the dystrophin gene.'),
  Q(25, 'Biochemistry', 'A child with protein deficiency but adequate calories has edema and a large fatty liver. Expected lab?', 'Low serum albumin', ['High serum albumin', 'Low triglycerides only', 'High BUN'], 'Kwashiorkor: hypoalbuminemia causes edema.'),
  Q(26, 'Microbiology', 'Why does penicillin not work on Mycoplasma?', 'It lacks a cell wall', ['It makes β-lactamase', 'It has altered PBPs', 'It lives inside cells'], 'Mycoplasma has sterols in its membrane; use macrolides or doxycycline.'),
  Q(27, 'Microbiology', 'A pneumonia organism grows on charcoal yeast extract agar. Which?', 'Legionella pneumophila', ['Bordetella pertussis', 'Haemophilus influenzae', 'Francisella tularensis'], 'Legionella needs BCYE with iron and cysteine.'),
  Q(28, 'Pathology', 'Years after mastectomy with axillary dissection, a woman develops purple nodules on her swollen arm. Diagnosis?', 'Lymphangiosarcoma', ['Kaposi sarcoma', 'Recurrent breast cancer', 'Angiosarcoma of the liver'], 'Stewart-Treves syndrome arises in chronic lymphedema.'),
  Q(29, 'Microbiology', 'How is liver damage caused in hepatitis B?', 'Cytotoxic T cells kill infected hepatocytes', ['The virus directly lyses cells', 'Antibodies against hepatocytes', 'Complement activation'], 'HBV is not cytopathic; the immune response causes injury.'),
  Q(30, 'Anatomy', 'A lesion of one occipital lobe causes what?', 'Contralateral homonymous hemianopia with macular sparing', ['Bitemporal hemianopia', 'Ipsilateral blindness', 'Upper quadrantanopia only'], 'PCA strokes often spare the macula due to MCA collaterals.'),
  Q(31, 'Microbiology', 'An influenza mutation stops new virions from being released from cells. Which protein is affected?', 'Neuraminidase', ['Hemagglutinin', 'M2 ion channel', 'RNA polymerase'], 'Neuraminidase cleaves sialic acid; oseltamivir blocks it.'),
  Q(32, 'Behavioral Science', 'Which cancer causes the most deaths in men?', 'Lung cancer', ['Prostate cancer', 'Colon cancer', 'Pancreatic cancer'], 'Prostate is the most common cancer in men, but lung is the most deadly.'),
  Q(33, 'Pharmacology', 'A farmer has miosis, salivation, bronchorrhea and diarrhea after spraying insecticide. Which agent?', 'Parathion (organophosphate)', ['DDT', 'Paraquat', 'Arsenic'], 'Organophosphates irreversibly inhibit acetylcholinesterase; treat with atropine and pralidoxime.'),
  Q(34, 'Pharmacology', 'A patient on niacin has flushing. What reduces it?', 'Aspirin taken beforehand', ['Diphenhydramine', 'Metoprolol', 'Prednisone'], 'Niacin flushing is prostaglandin-mediated.'),
  Q(35, 'Pharmacology', 'Mechanism of ezetimibe?', 'Blocks cholesterol absorption at the brush border (NPC1L1)', ['Inhibits HMG-CoA reductase', 'Binds bile acids', 'Activates PPAR-α'], 'Ezetimibe lowers LDL.'),
  Q(36, 'Pharmacology', 'An ulcer persists after bismuth, tetracycline and metronidazole for H. pylori. Next regimen?', 'PPI with clarithromycin and amoxicillin', ['Repeat the same drugs', 'Antacids only', 'Misoprostol alone'], 'Use a different regimen after failure.'),
  Q(37, 'Reproductive', 'A woman with PCOS wants to conceive. Which drug induces ovulation?', 'Clomiphene', ['Combined oral contraceptive', 'Spironolactone', 'Leuprolide continuously'], 'Clomiphene (or letrozole) blocks estrogen feedback at the hypothalamus.'),
  Q(38, 'Anatomy', 'Micrognathia results from a defect in which pharyngeal arch?', 'First arch', ['Second arch', 'Third arch', 'Fourth arch'], 'The first arch forms the mandible (Pierre Robin, Treacher Collins).'),
  Q(39, 'Pharmacology', 'Mechanism of abciximab?', 'Blocks glycoprotein IIb/IIIa', ['Blocks P2Y12', 'Inhibits COX-1', 'Inhibits thrombin'], 'It prevents fibrinogen bridging between platelets.'),
  Q(40, 'Cardiology', 'A patient with mitral stenosis develops dysphagia. Why?', 'An enlarged left atrium compresses the esophagus', ['Recurrent laryngeal nerve palsy', 'Achalasia', 'Esophageal candidiasis'], 'The left atrium is the most posterior chamber, against the esophagus.'),
  Q(41, 'Microbiology', 'A 13-year-old has sensorineural deafness and had PDA ligation as an infant. Which congenital infection?', 'Rubella', ['CMV', 'Toxoplasmosis', 'Syphilis'], 'Congenital rubella: cataracts, deafness, PDA and blueberry muffin rash.'),
  Q(42, 'Microbiology', 'S. aureus colonies grow overnight in ciprofloxacin. Most likely mechanism?', 'Point mutation in DNA gyrase', ['Transposon insertion', 'Plasmid β-lactamase', 'Altered PBPs'], 'Fluoroquinolone resistance comes from chromosomal topoisomerase mutations.'),
  Q(43, 'Endocrinology', 'A newborn girl has ambiguous genitalia, low BP, hyponatremia and hyperkalemia. Deficient enzyme?', '21-hydroxylase', ['11β-hydroxylase', '17α-hydroxylase', 'Desmolase'], 'Salt-wasting CAH; 11β-hydroxylase deficiency causes hypertension.'),
  Q(44, 'Behavioral Science', 'PET scan sensitivity is estimated using only patients scheduled for lung cancer surgery. Problem?', 'Selection (spectrum) bias', ['Recall bias', 'Lead-time bias', 'Confounding'], 'Only advanced, likely-positive cases were studied.'),
  Q(45, 'Behavioral Science', 'A doctor prescribes the drug best for a patient even though the insurer does not cover it. Which principle?', 'Beneficence', ['Autonomy', 'Justice', 'Nonmaleficence'], 'Acting in the patient\'s best interest.'),
  Q(46, 'Immunology', 'A mutation in the polymeric immunoglobulin receptor prevents which antibody from reaching secretions?', 'IgA', ['IgG', 'IgE', 'IgD'], 'The poly-Ig receptor carries dimeric IgA across epithelium.'),
  Q(47, 'Anatomy', 'In most people, which artery supplies the SA node?', 'Right coronary artery', ['Left anterior descending', 'Left circumflex', 'Posterior descending only'], 'The RCA supplies the SA node in about 60% and the AV node in most.'),
  Q(48, 'Cardiology', 'A patient with exertional angina now has a week of chest pain at rest and with less effort. Troponin is normal. Diagnosis?', 'Unstable angina', ['Stable angina', 'NSTEMI', 'Prinzmetal angina'], 'Rest pain or a crescendo pattern without infarction.'),
  Q(49, 'Endocrinology', 'A baby has congenital hypothyroidism with low iodide uptake in the thyroid and saliva. Defect?', 'Sodium-iodide symporter', ['Thyroid peroxidase', 'Deiodinase', 'TSH receptor'], 'Iodide trapping fails in both thyroid and salivary glands.'),
  Q(50, 'Anatomy', 'During repair of combined direct and indirect hernias (pantaloon hernia), which vessels separate the sacs?', 'Inferior epigastric vessels', ['Superficial epigastric vessels', 'Femoral vessels', 'Testicular vessels'], 'Indirect hernias are lateral, direct hernias medial to them.'),
  { ...Q(51, 'Pathology', 'A young woman has resistant hypertension; renal angiogram shows a "string of beads". Diagnosis?', 'Fibromuscular dysplasia', ['Atherosclerosis', 'Polyarteritis nodosa', 'Takayasu arteritis'], 'Atherosclerotic stenosis affects older men near the ostium.'), img: IMG + 'x76-51.jpg', imgAlt: 'Renal angiogram with alternating narrowing and dilation of the renal artery' },
  Q(52, 'Endocrinology', 'In DKA, where do the extra ketones come from?', 'Increased lipolysis delivers fatty acids for β-oxidation in the liver', ['Increased protein breakdown', 'Glycogen breakdown', 'Reduced ketone excretion'], 'Low insulin activates hormone-sensitive lipase.'),
  Q(53, 'Anatomy', 'Seizures begin with a smell of burning rubber. Where is the focus?', 'Medial temporal lobe (uncus)', ['Broca area', 'Olfactory bulb', 'Occipital lobe'], 'Uncinate seizures produce olfactory auras.'),
  Q(54, 'Anatomy', 'After lifting a heavy weight, a man has a bruise in the cubital fossa and weak elbow flexion and supination against resistance. Injury?', 'Distal biceps tendon rupture', ['Brachialis tear', 'Triceps rupture', 'Median nerve injury'], 'Biceps is the main supinator.'),
  Q(55, 'Biochemistry', 'The O allele frequency is 0.6. Prevalence of blood group O?', '0.36', ['0.6', '0.48', '0.16'], 'Group O is homozygous OO, so q² = 0.36.'),
  Q(56, 'Pathology', 'First step in fracture healing?', 'Hematoma formation', ['Soft callus', 'Osteoclast remodeling', 'Hard callus'], 'Hematoma, then inflammation, soft callus, hard callus, remodeling.'),
  Q(57, 'Pathology', 'Which cells drive liver fibrosis?', 'Hepatic stellate (Ito) cells becoming myofibroblasts', ['Kupffer cells', 'Hepatocytes', 'Cholangiocytes'], 'Stellate cells store vitamin A and deposit collagen when activated.'),
  Q(58, 'Endocrinology', 'A woman overdoses on vitamin D; a week later calcium is 12 mg/dL. PTH and 25-OH vitamin D?', 'PTH low, 25-OH vitamin D high', ['Both low', 'Both high', 'PTH high, 25-OH vitamin D low'], 'Hypercalcemia suppresses PTH.'),
  Q(59, 'Pathology', 'How does UV light cause squamous cell carcinoma?', 'Forms thymidine (pyrimidine) dimers', ['Causes double-strand breaks', 'Deaminates cytosine', 'Causes translocations'], 'Nucleotide excision repair fixes these; it is defective in xeroderma pigmentosum.'),
  Q(60, 'Microbiology', 'After travel to Egypt a patient has blood at the end of urination. Organism?', 'Schistosoma haematobium', ['Schistosoma mansoni', 'Entamoeba histolytica', 'E. coli'], 'Freshwater snails transmit it; eggs have a terminal spine.'),
  Q(61, 'Microbiology', 'A young woman has a UTI with positive leukocyte esterase and negative nitrite. Likely organism?', 'Staphylococcus saprophyticus', ['E. coli', 'Proteus mirabilis', 'Klebsiella'], 'Gram-positive organisms do not reduce nitrate to nitrite.'),
  Q(62, 'Microbiology', 'S. pneumoniae resists amoxicillin-clavulanate. Mechanism?', 'Altered penicillin-binding proteins', ['β-lactamase', 'Efflux pump', 'Porin loss'], 'Pneumococci do not make β-lactamase.'),
  Q(63, 'Pathology', 'In lobar pneumonia, what lets fluid into the alveoli?', 'Injury to vascular endothelium', ['Injury to lymphatic endothelium', 'Low oncotic pressure', 'High hydrostatic pressure'], 'Inflammation makes capillaries leaky.'),
  Q(64, 'Pharmacology', 'Which drug must not be taken with vardenafil?', 'Nitrates', ['Aspirin', 'Metformin', 'Atorvastatin'], 'PDE5 inhibitors plus nitrates cause severe hypotension.'),
  Q(65, 'Anatomy', 'A ruptured ectopic pregnancy bleeds into which space?', 'Rectouterine pouch (of Douglas)', ['Vesicouterine pouch', 'Retropubic space', 'Morison pouch'], 'The lowest point of the female peritoneal cavity when upright.'),
  Q(66, 'Psychiatry', 'A 15-year-old who had OCD at 9 now spends a lot of time with her boyfriend. Interpretation?', 'Normal adolescent behavior', ['OCD relapse', 'Conduct disorder', 'Bipolar disorder'], 'Romantic interest is normal in adolescence.'),
  Q(67, 'Pathology', 'Which cells dominate a lung abscess?', 'Neutrophils', ['Macrophages', 'Lymphocytes', 'Eosinophils'], 'Abscesses are pus, mainly neutrophils and debris.'),
  Q(68, 'Pathology', 'A young person has recurrent deep vein thrombosis. Most common inherited cause?', 'Factor V Leiden', ['Protein C deficiency', 'Antithrombin deficiency', 'Hemophilia A'], 'Factor V Leiden resists inactivation by activated protein C.'),
];
