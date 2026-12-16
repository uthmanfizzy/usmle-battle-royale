/**
 * Past Step 1 · Recall set 24 (undated): questions rebuilt from one student's
 * numbered list of about 140 brief Step 1 recalls (the "Manchester United Port
 * Aransas" list), from a large recall compilation. The notes give no exam
 * date and are often only a clue and an answer.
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

export const RECALL_SET_24 = [
  Q(1, 'Biochemistry & Genetics', 'Son has severe LHON; his mother is mildly affected. Why?', 'Heteroplasmy: unequal mitochondrial segregation', ['Anticipation', 'Skewed lyonization', 'Imprinting'], 'Variable mutant mtDNA load.'),
  Q(4, 'Biochemistry & Genetics', 'Prader–Willi (obese child, hyperphagia): the paternal genes are?', 'Silenced at transcription (imprinting/methylation)', ['Recombined exons', 'Degraded as protein', 'Mistranslated'], 'Maternal copy imprinted; paternal missing.'),
  Q(5, 'Immunology', 'Child with T-cell deficiency, intact B cells. Safe vaccine?', 'Pneumococcal conjugate', ['MMR', 'BCG', 'Varicella'], 'Avoid live vaccines.'),
  Q(6, 'Physiology', '2-week-old, well, with high TSH and normal T4. Next?', 'Repeat thyroid tests in 1–2 weeks', ['Start levothyroxine now', 'Thyroid scan', 'No follow-up'], 'Often transient.'),
  Q(7, 'Pharmacology', 'Acne in a sexually active woman not using contraception. Contraindicated?', 'Isotretinoin', ['Topical retinoid', 'Benzoyl peroxide', 'Doxycycline'], 'Teratogen.'),
  Q(8, 'Pharmacology', 'Fever with a central line; site not inflamed. Empiric drug?', 'Vancomycin', ['Ceftriaxone', 'Metronidazole', 'Fluconazole'], 'Staph (MRSA, epidermidis).'),
  Q(9, 'Pharmacology', 'Isoniazid: most common toxicity?', 'Peripheral sensory neuropathy', ['Cerebellar ataxia', 'Optic neuritis', 'Ototoxicity'], 'Pyridoxine depletion.'),
  Q(10, 'Pathology', 'Gallstones in sickle cell disease come from?', 'Excess unconjugated bilirubin (pigment stones)', ['Cholesterol supersaturation', 'Bile acid loss', 'Infection'], 'Hemolysis.'),
  Q(11, 'Pharmacology', 'Type 2 diabetic with sulfa allergy. Drug?', 'Metformin', ['Glipizide', 'Glyburide', 'Glimepiride'], 'Avoid sulfonylureas.'),
  Q(15, 'Pharmacology', 'Antibiotic acting like defensins targets?', 'Bacterial cell membrane', ['DNA', 'Cell wall', 'Ribosome'], 'Polymyxins, daptomycin.'),
  Q(16, 'Behavioral Science', 'New drug tested in 200 mildly hypertensive patients. Phase?', 'Phase 2', ['Phase 1', 'Phase 3', 'Phase 4'], 'Efficacy in patients.'),
  Q(17, 'Biochemistry & Genetics', 'Ataxia-telangiectasia: impaired process?', 'DNA double-strand break repair (ATM)', ['Mismatch repair', 'Nucleotide excision repair', 'Base excision repair'], 'Radiation sensitivity.'),
  Q(22, 'Microbiology', 'Child with aseptic meningitis in summer. Organism?', 'Echovirus (enterovirus)', ['HSV', 'Mumps', 'EBV'], 'Fecal–oral.'),
  Q(23, 'Pathology', 'Pheochromocytoma urine metabolite?', 'Metanephrines', ['5-HIAA', 'HVA', 'Cortisol'], 'Also VMA.'),
  Q(24, 'Pharmacology', 'HIV patient with cryptococcal meningitis. Induction?', 'Amphotericin B + flucytosine', ['Fluconazole alone', 'Caspofungin', 'Itraconazole'], 'Then fluconazole.'),
  Q(25, 'Microbiology', 'Abdominal pain with rose spots on trunk (typhoid). Likely exposure?', 'Travel to an endemic area', ['Pet turtle', 'Goat milk', 'Homeless shelter work'], 'S. Typhi has only human hosts.'),
  Q(26, 'Behavioral Science', 'Mother demands drug testing of her 16-year-old son. Next?', 'Talk with the son privately and get his consent', ['Test because mother asked', 'Tell mother results first', 'Refuse to see them'], 'Adolescent confidentiality.'),
  Q(27, 'Microbiology', 'Traveler to Madagascar wading in fresh water; fever, diarrhea, abdominal pain. Organism?', 'Schistosoma mansoni', ['S. haematobium', 'Ascaris', 'Giardia'], 'Periportal fibrosis.'),
  Q(29, 'Anatomy', 'Maxillary sinus drains to?', 'Middle meatus', ['Inferior meatus', 'Superior meatus', 'Sphenoethmoidal recess'], 'Semilunar hiatus.'),
  Q(30, 'Pathology', 'Cleft palate is a?', 'Malformation', ['Deformation', 'Disruption', 'Sequence'], 'Intrinsic developmental error.'),
  Q(31, 'Anatomy', 'Left varicocele from left renal vein compression (nutcracker). Compressor?', 'Superior mesenteric artery', ['Renal artery', 'Inferior mesenteric artery', 'Celiac trunk'], 'Between SMA and aorta.'),
  Q(32, 'Behavioral Science', '14-month-old says "mama" and crawls but does not yet walk. Advice?', 'Reassure the mother', ['Refer to neurology', 'Hearing test', 'MRI'], 'Walking up to ~15 months is normal.'),
  Q(33, 'Pharmacology', 'Older man notices hair regrowth and better urine flow on a new drug. Mechanism?', 'Lower DHT (5α-reductase inhibition)', ['Androgen receptor block', 'Immunosuppression', 'α1 blockade'], 'Finasteride.'),
  Q(35, 'Microbiology', 'Anaplasma diagnosis?', 'PCR', ['IgG antibody', 'Blood culture', 'Gram stain'], 'Morulae in neutrophils too.'),
  Q(36, 'Microbiology', 'Pneumonia; blood agglutinates in the cold. Organism?', 'Mycoplasma pneumoniae', ['Strep pneumoniae', 'Legionella', 'Klebsiella'], 'Cold agglutinins (IgM).'),
  Q(37, 'Physiology', 'Marathon runner eats pasta before the race to?', 'Increase muscle glycogen stores', ['Increase fat oxidation', 'Increase protein synthesis', 'Lower insulin'], 'Carbohydrate loading.'),
  Q(38, 'Microbiology', 'Virus with HIV genome and HBsAg envelope arises by?', 'Phenotypic mixing', ['Reassortment', 'Recombination', 'Complementation'], 'Coat only; progeny revert.'),
  Q(42, 'Microbiology', 'Vesicles on lips and buccal mucosa. Cause?', 'HSV-1', ['Coxsackie A', 'VZV', 'CMV'], 'Gingivostomatitis.'),
  Q(43, 'Pathology', 'Brain biopsy with vacuoles. Agent?', 'Prion', ['JC virus', 'HSV', 'Measles'], 'Spongiform.'),
  Q(44, 'Microbiology', 'Viral pericarditis organism?', 'Coxsackie B', ['Influenza', 'Rotavirus', 'HPV'], 'Enterovirus.'),
  Q(45, 'Physiology', 'Carbon monoxide poisoning: O2 content and PaO2?', 'O2 content ↓, PaO2 normal', ['Both ↓', 'Both normal', 'O2 content normal, PaO2 ↓'], 'CO binds Hb.'),
  Q(46, 'Physiology', 'Teen boy with breast tissue. Cause?', 'Raised estrogen:androgen ratio in early puberty', ['Prolactinoma', 'Klinefelter', 'Testicular tumor'], 'Physiologic.'),
  Q(47, 'Pathology', 'Ewing sarcoma translocation?', 't(11;22)', ['t(9;22)', 't(8;14)', 't(14;18)'], 'EWS-FLI1.'),
  Q(52, 'Physiology', 'Celiac disease: calcium, phosphate, PTH?', 'Calcium ↓, phosphate ↓, PTH ↑', ['Calcium ↑, PTH ↓', 'All normal', 'Phosphate ↑, PTH ↑'], 'Vitamin D malabsorption.'),
  Q(55, 'Pharmacology', 'Grapefruit juice with a statin. Effect?', 'Less CYP3A4 metabolism, higher statin levels', ['Lower absorption', 'More metabolism', 'Renal excretion up'], 'Myopathy risk.'),
  Q(56, 'Pharmacology', 'Long-term corticosteroids: eicosanoids?', 'Arachidonic acid, prostaglandins and leukotrienes all fall', ['Arachidonic acid rises', 'Only prostaglandins fall', 'Leukotrienes rise'], 'Phospholipase A2 inhibited.'),
  Q(57, 'Pathology', 'DIC labs?', 'PT ↑, aPTT ↑, fibrin split products ↑', ['PT normal', 'Platelets ↑', 'Fibrinogen ↑'], 'Consumption.'),
  Q(58, 'Physiology', 'Pneumothorax: lung and chest wall?', 'Lung collapses inward; chest wall springs outward', ['Both expand', 'Lung volume increases', 'Chest wall collapses'], 'Loss of negative pleural pressure.'),
  Q(61, 'Immunology', 'Tumor cell loses MHC I. Which cells kill it?', 'NK cells', ['CD8 T cells', 'CD4 T cells', 'B cells'], 'Missing self.'),
  Q(63, 'Physiology', 'Malnutrition: order of growth affected?', 'Weight, then height, then head circumference', ['Head first', 'Height first', 'All equally'], 'Brain spared.'),
  Q(64, 'Pathology', 'Mediator of pain at a scratch?', 'Bradykinin (with PGE2)', ['Histamine', 'Leukotriene B4', 'IL-8'], 'Pain.'),
  Q(66, 'Biochemistry & Genetics', 'Mucin is a?', 'Glycoprotein', ['Phospholipid', 'Proteoglycan only', 'Triglyceride'], 'Heavily O-glycosylated.'),
  Q(68, 'Microbiology', 'Thigh wound with gas and gram-positive rods. Organism?', 'Clostridium perfringens', ['Bacillus cereus', 'Strep pyogenes', 'Listeria'], 'α-toxin.'),
  Q(69, 'Microbiology', 'Man with multiple partners; gram-negative diplococci in neutrophils. Organism?', 'Neisseria gonorrhoeae', ['Chlamydia', 'Treponema', 'Haemophilus ducreyi'], 'Urethritis.'),
  Q(72, 'Pathology', 'Young patient with cerebellar signs and psychiatric features. Diagnosis?', 'Wilson disease', ['Huntington', 'Friedreich ataxia', 'MS'], 'ATP7B.'),
  Q(73, 'Pathology', 'Nephrotic syndrome with a new left varicocele. Cause?', 'Renal vein thrombosis (antithrombin loss)', ['Retroperitoneal mass', 'Renal artery stenosis', 'Hydrocele'], 'Hypercoagulable.'),
  Q(75, 'Pharmacology', 'Leukotriene receptor (CysLT1) signals through?', 'Gq → IP3', ['Gs → cAMP', 'Gi', 'Tyrosine kinase'], 'Montelukast.'),
  Q(76, 'Pharmacology', 'Hypertensive crisis after cheese. Drug?', 'Phenelzine', ['Fluoxetine', 'Bupropion', 'Lithium'], 'MAOI.'),
  Q(77, 'Pharmacology', 'Class III antiarrhythmics?', 'Block outward K+ current', ['Block Na+', 'Block Ca2+', 'Block β1'], 'Prolong repolarization.'),
  Q(78, 'Anatomy', 'VSD repair complication?', 'AV bundle (His) injury, heart block', ['Phrenic nerve injury', 'SA node injury', 'Coronary injury'], 'Membranous septum.'),
  Q(79, 'Biochemistry & Genetics', 'Fatty acid synthesis location?', 'Cytoplasm', ['Mitochondria', 'Ribosome', 'Peroxisome'], 'Citrate shuttle.'),
  Q(81, 'Behavioral Science', 'Increasing sample size changes the confidence interval?', 'It narrows', ['No change', 'It widens', 'It shifts'], '(The note said no change.)'),
  Q(83, 'Pathology', 'UV-induced apoptosis works through?', 'Bax activation (p53)', ['Bcl-2 activation', 'Calcium leakage only', 'Fas'], 'Intrinsic.'),
  Q(84, 'Physiology', 'First response to vessel injury?', 'Vasoconstriction', ['Platelet aggregation', 'Fibrin formation', 'Neutrophil influx'], 'Endothelin, reflex.'),
  Q(85, 'Physiology', 'Cushing syndrome: increased process?', 'Gluconeogenesis', ['Ketogenesis', 'Glycogenolysis', 'Bone formation'], 'Hyperglycemia.'),
  Q(86, 'Behavioral Science', 'Researcher asks local people about problems at one time. Design?', 'Cross-sectional', ['Case-control', 'Cohort', 'RCT'], 'Snapshot.'),
  Q(87, 'Pathology', 'Proliferative diabetic retinopathy is driven by?', 'VEGF', ['TGF-β', 'PDGF', 'IL-1'], 'Anti-VEGF therapy.'),
  Q(89, 'Immunology', 'FOXP3+ CD25+ cells are?', 'Regulatory T cells', ['Th17', 'NK cells', 'Th2'], 'IL-10, TGF-β.'),
  Q(90, 'Pharmacology', 'Contraindicated in pregnancy?', 'Ciprofloxacin', ['Amoxicillin', 'Cephalexin', 'Azithromycin'], 'Cartilage damage.'),
  Q(91, 'Pharmacology', 'IV quinidine for severe malaria. Monitor ECG for?', 'QRS widening and QT prolongation', ['Peaked T', 'ST elevation', 'Short PR'], 'Class IA.'),
  Q(92, 'Pharmacology', 'Pufferfish toxin action?', 'Blocks voltage-gated Na+ channels', ['Opens Na+ channels', 'Blocks K+', 'Blocks ACh release'], 'Tetrodotoxin.'),
  Q(93, 'Pathology', 'Maximum scar tensile strength?', 'About 70–80% of normal', ['100%', '20%', '120%'], 'At ~3 months.'),
  Q(94, 'Pathology', 'Mural thrombus main component?', 'Fibrin with trapped RBCs and platelets (lines of Zahn)', ['Cholesterol', 'Collagen', 'Neutrophils'], 'Dilated ventricle stasis.'),
  { ...Q(96, 'Pathology', 'Kidney removed for staghorn calculus shows dilated calyces and thin cortex. Diagnosis?', 'Hydronephrosis', ['Polycystic kidney', 'RCC', 'Renal infarct'], 'Obstruction.'), img: IMG + 'x24-96.jpg', imgAlt: 'Bisected kidney with a large stone' },
  Q(97, 'Anatomy', 'Rear-end whiplash (hyperextension) injures?', 'Anterior longitudinal ligament', ['Posterior longitudinal ligament', 'Ligamentum flavum', 'Supraspinous ligament'], 'Resists extension.'),
  Q(99, 'Anatomy', 'Hard superficial inguinal node. Source?', 'Scrotal skin', ['Testis', 'Epididymis', 'Prostate'], 'Testis goes to para-aortic.'),
  Q(101, 'Anatomy', 'Esophageal stent at T4–T6 may compress anteriorly?', 'Left atrium', ['Left bronchus', 'Aortic arch', 'Thoracic duct'], 'Esophagus behind LA.'),
  Q(106, 'Physiology', 'Acetazolamide shifts the O2–Hb curve?', 'Right (metabolic acidosis)', ['Left', 'No change', 'Down only'], 'Bohr effect.'),
  Q(107, 'Behavioral Science', 'Doctor whose son uses drugs scolds a patient for drug use. Term?', 'Countertransference', ['Transference', 'Displacement', 'Projection'], 'Doctor’s feelings onto patient.'),
  Q(108, 'Behavioral Science', 'Cancer patient educates others. Defense?', 'Altruism', ['Sublimation', 'Humor', 'Suppression'], 'Mature.'),
  Q(109, 'Behavioral Science', 'Paralysis after witnessing two crashes; exam normal. Diagnosis?', 'Conversion disorder', ['Malingering', 'Factitious', 'PTSD'], 'Functional neurologic.'),
  Q(110, 'Pharmacology', 'Invasive aspergillosis treatment?', 'Voriconazole', ['Clotrimazole', 'Fluconazole', 'Nystatin'], 'First-line.'),
  Q(111, 'Pathology', 'Woman on OCPs with RUQ pain and ascites. Occluded vessel?', 'Hepatic vein (Budd–Chiari)', ['Portal vein', 'Hepatic artery', 'IVC below renal'], 'Hypercoagulable.'),
  Q(114, 'Pathology', 'Child with painless red mass protruding from anus. Diagnosis?', 'Juvenile (hamartomatous) polyp', ['Adenoma', 'Hemorrhoid', 'Rectal carcinoma'], 'Commonest in children.'),
  Q(115, 'Immunology', 'Jaw claudication with high ESR. Cytokine?', 'IL-6', ['IL-1', 'IL-4', 'IL-10'], 'Tocilizumab.'),
  Q(117, 'Pharmacology', 'Colonoscopy bowel prep?', 'Polyethylene glycol', ['Loperamide', 'Propylene glycol', 'Psyllium'], 'Osmotic. (The note said propylene glycol.)'),
  { ...Q(119, 'Microbiology', 'Cutaneous leishmaniasis vector?', 'Sandfly', ['Tsetse fly', 'Reduviid bug', 'Anopheles'], 'Phlebotomus.'), img: IMG + 'x24-119.jpg', imgAlt: 'Face with nodular skin lesions' },
  Q(128, 'Behavioral Science', 'Patient with limited English; interpreter not available for 48 hours. Next?', 'Use a telephone or video professional interpreter now', ['Explain in simple English', 'Use his child', 'Wait 48 hours'], 'Never delay; avoid family.'),
  Q(132, 'Behavioral Science', 'Drug effect only significant in people over 55. Problem?', 'Limited generalizability (external validity)', ['Internal validity', 'Confounding', 'Lead time'], 'Selected population.'),
  Q(133, 'Behavioral Science', 'Pooling data from populations with different age mixes requires?', 'Standardization (age adjustment)', ['Randomization', 'Blinding', 'Matching'], 'Comparable rates.'),
  Q(139, 'Behavioral Science', 'Nurse with repeated unusual bloodstream infections, self-treating. Diagnosis?', 'Factitious disorder', ['Malingering', 'Conversion', 'Somatic symptom'], 'Self-induced.'),
  // Picture recalls added later (append-only, so they sit at the end).
  { ...Q(60, 'Anatomy', '8-week pregnancy ultrasound: structure at the arrow?', 'Yolk sac', ['Amnion', 'Chorionic cavity', 'Umbilical cord'], 'Ring-like structure beside the embryo.'), img: IMG + 'x24-60.jpg', imgAlt: 'Early pregnancy ultrasound with an arrow' },
  { ...Q(98, 'Anatomy', 'Asymptomatic scoliosis; x-ray shows the marked vertebra. Cause?', 'Failure of half of a vertebral body to form (hemivertebra)', ['Disc herniation', 'Spondylolysis', 'Osteoporotic fracture'], 'Congenital scoliosis.'), img: IMG + 'x24-98.jpg', imgAlt: 'Spine x-ray with an arrow at one vertebra' },
  { ...Q(103, 'Anatomy', 'Vocal cords on phonation: the left cord does not move. Lung mass location?', 'Left upper lobe (left recurrent laryngeal nerve)', ['Right upper lobe', 'Right lower lobe', 'Left lower lobe'], 'Left RLN loops under the aortic arch.'), img: IMG + 'x24-103.jpg', imgAlt: 'Vocal cords seen from above' },
  { ...Q(116, 'Immunology', 'Flaccid oral and skin blisters; this immunofluorescence. Target?', 'Desmoglein (desmosomes)', ['Hemidesmosomes', 'Type VII collagen', 'Keratin'], 'Pemphigus vulgaris: net-like intercellular IgG.'), img: IMG + 'x24-116.jpg', imgAlt: 'Direct immunofluorescence of epidermis' },
  { ...Q(120, 'Pathology', 'Tuberous sclerosis: biopsy of this nail lesion shows?', 'Fibroblast and vessel proliferation (angiofibroma)', ['Granuloma', 'Keratin pearls', 'Melanocyte nests'], 'Periungual fibroma.'), img: IMG + 'x24-120.jpg', imgAlt: 'Nodule at the nail fold' },
  { ...Q(123, 'Immunology', 'Vitiligo: antibodies attack cells in which layer?', 'E (stratum basale, melanocytes)', ['A (stratum corneum)', 'B (stratum granulosum)', 'D (stratum spinosum)'], 'Melanocytes sit in the basal layer.'), img: IMG + 'x24-123.jpg', imgAlt: 'Skin histology with layers labelled A to F' },
];
