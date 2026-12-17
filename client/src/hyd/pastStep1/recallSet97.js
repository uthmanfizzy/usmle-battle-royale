/**
 * Past Step 1 · Recall set 97: a bulleted exam-experience list of about 140 recalls with the student's answers (from 4.pdf, pages 210-214). Where the answer given was wrong, the standard answer is used (for example, Lynch syndrome is a mismatch repair defect, Li-Fraumeni is TP53, and von Gierke is glucose-6-phosphatase).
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

export const RECALL_SET_97 = [
  Q(1, 'Hematology', 'A Japanese man with skin lesions and lymphadenopathy has adult T-cell lymphoma. Which node area holds T cells?', 'Paracortex', ['Follicles', 'Medulla', 'Germinal center'], 'HTLV-1 causes ATLL; T cells live in the paracortex, B cells in follicles.'),
  Q(2, 'Hematology', 'Pathogenesis of sickle cell anemia?', 'Point mutation at position 6 of β-globin (glutamate to valine)', ['Deletion of α-globin genes', 'Lysine substitution at position 6', 'Frameshift in β-globin'], 'HbS polymerizes when deoxygenated.'),
  Q(3, 'Microbiology', 'Most common cause of sepsis in an asplenic patient with sickle cell disease?', 'Streptococcus pneumoniae', ['Salmonella', 'Staph aureus', 'E. coli'], 'Encapsulated organisms need splenic clearance.'),
  Q(4, 'Hematology', 'Microcytic anemia from iron deficiency. Mechanism?', 'Impaired heme synthesis', ['Impaired globin synthesis', 'Impaired DNA synthesis', 'Hemolysis'], 'Without iron, protoporphyrin cannot become heme.'),
  Q(5, 'Biochemistry', 'Blisters on sun-exposed skin. Deficient enzyme?', 'Uroporphyrinogen decarboxylase', ['ALA dehydratase', 'Porphobilinogen deaminase', 'Ferrochelatase'], 'Porphyria cutanea tarda is the most common porphyria.'),
  Q(6, 'Hematology', 'Effect of fresh frozen plasma in a bleeding patient?', 'Replaces coagulation factors', ['Raises platelet count', 'Raises hemoglobin', 'Inhibits fibrinolysis'], 'FFP contains all clotting factors.'),
  Q(7, 'Pathology', 'Amyloidosis in multiple myeloma consists of:', 'Immunoglobulin light chains (AL)', ['Serum amyloid A', 'β2-microglobulin', 'Transthyretin'], 'Primary amyloidosis comes from clonal plasma cells.'),
  Q(8, 'Hematology', 'Mantle cell lymphoma. Genetic change?', 't(11;14) overexpressing cyclin D1', ['t(14;18) BCL-2', 't(8;14) MYC', 't(9;22) BCR-ABL'], 'Cyclin D1 drives G1 to S transition.'),
  Q(9, 'Pharmacology', 'After coronary surgery, a patient allergic to aspirin needs an antiplatelet drug.', 'Clopidogrel', ['Warfarin', 'Heparin', 'Ibuprofen'], 'Clopidogrel blocks P2Y12 ADP receptors.'),
  Q(10, 'Behavioral Science', 'In a normal distribution, what fraction lies above 2 standard deviations over the mean?', 'About 2.5%', ['About 5%', 'About 16%', 'About 0.15%'], '95% lies within ±2 SD, leaving 2.5% in each tail.'),
  Q(11, 'Behavioral Science', 'A patient has gonorrhea. Reporting?', 'Report to the public health department', ['Report only with consent', 'No report needed', 'Report only partners'], 'Gonorrhea, chlamydia, syphilis and HIV are reportable.'),
  Q(12, 'Behavioral Science', 'An intubated patient is found to have an advance directive refusing intubation. Next step?', 'Extubate', ['Keep intubated until family agrees', 'Ask the ethics committee first', 'Continue for 48 hours'], 'A valid advance directive must be followed.'),
  Q(13, 'Biochemistry', 'A pedigree is analyzed by Southern blot. Which enzyme is needed?', 'Restriction endonuclease', ['Reverse transcriptase', 'DNA ligase', 'Taq polymerase only'], 'DNA is cut into fragments before electrophoresis and probing.'),
  Q(14, 'Biochemistry', 'Defect in Lynch syndrome?', 'DNA mismatch repair', ['3\'-5\' exonuclease proofreading', 'Nucleotide excision repair', 'Base excision repair'], 'MLH1 and MSH2 mutations cause microsatellite instability.'),
  Q(15, 'Biochemistry', 'Which proteins help newly made proteins fold and stay stable?', 'Chaperones (heat shock proteins)', ['Ubiquitin ligases', 'Proteasomes', 'Signal recognition particles'], 'HSPs prevent misfolding and aggregation.'),
  Q(16, 'Pathology', 'Li-Fraumeni syndrome results from a mutation in:', 'TP53', ['RB1', 'APC', 'BRCA2'], 'Germline p53 loss causes sarcomas, breast cancer, brain tumors and adrenal carcinoma.'),
  Q(17, 'Biochemistry', 'Café-au-lait spots and neurofibromas. Which protein is defective?', 'Neurofibromin (a RAS GTPase-activating protein)', ['Merlin', 'Hamartin', 'VHL protein'], 'NF1 on chromosome 17 normally inactivates RAS.'),
  Q(18, 'Biochemistry', 'In alcoholics, pyruvate is preferentially converted to:', 'Lactate', ['Acetyl-CoA', 'Oxaloacetate', 'Alanine'], 'High NADH from ethanol pushes pyruvate to lactate, impairing gluconeogenesis.'),
  Q(19, 'Biochemistry', 'Which enzyme contributes to diabetic retinopathy and cataracts?', 'Aldose reductase', ['Sorbitol dehydrogenase', 'Hexokinase', 'Glucokinase'], 'Aldose reductase makes sorbitol, which draws water into cells.'),
  Q(20, 'Biochemistry', 'Hypoglycemia with high lactate and hepatomegaly. Enzyme?', 'Glucose-6-phosphatase', ['Glucose-1-phosphatase', 'Muscle glycogen phosphorylase', 'Debranching enzyme'], 'Von Gierke disease blocks the last step of gluconeogenesis and glycogenolysis.'),
  Q(21, 'Biochemistry', 'Why is Tay-Sachs common in Ashkenazi Jews?', 'High allele frequency from a founder effect', ['New mutations', 'Consanguinity only', 'Heterozygote disadvantage'], 'A small founding population carried the allele.'),
  Q(22, 'Microbiology', 'Chocolate agar supplies which factors for H. influenzae?', 'Factor V (NAD+) and factor X (hematin)', ['Cysteine and iron', 'Bile and crystal violet', 'Tellurite'], 'Lysed red cells release both factors.'),
  Q(23, 'Pharmacology', 'Botulinum toxin injections smooth wrinkles by:', 'Preventing acetylcholine release', ['Blocking nicotinic receptors', 'Inhibiting acetylcholinesterase', 'Blocking calcium channels in muscle'], 'It cleaves SNARE proteins at the motor end plate.'),
  Q(24, 'Pharmacology', 'Topical drug for oral or cutaneous candidiasis?', 'Nystatin', ['Griseofulvin', 'Terbinafine', 'Caspofungin'], 'Nystatin binds ergosterol and is too toxic for systemic use.'),
  Q(25, 'Microbiology', 'Skin papules with a central dimple in a child. Virus?', 'Poxvirus (molluscum contagiosum)', ['HPV', 'HSV', 'VZV'], 'Molluscum bodies are seen in keratinocytes.'),
  Q(26, 'Microbiology', 'HIV patient with seizures and a brain lesion (toxoplasmosis not an option). Virus linked to the lesion?', 'EBV (primary CNS lymphoma)', ['JC virus', 'CMV', 'HHV-8'], 'Primary CNS lymphoma in AIDS is EBV-driven.'),
  Q(27, 'Microbiology', 'Clue cells on wet mount. Vaginal pH?', 'Above 4.5', ['Below 3.5', 'Exactly 4.0', 'Below 4.5'], 'Bacterial vaginosis raises pH and has a fishy odor.'),
  Q(28, 'Pharmacology', 'Erythromycin works by:', 'Blocking translocation at the 50S subunit', ['Blocking peptidyl transferase only', 'Binding 30S and blocking tRNA', 'Inhibiting DNA gyrase'], 'Macrolides bind 23S rRNA.'),
  Q(29, 'Pharmacology', 'Drug of choice for HSV vesicles works by:', 'Inhibiting viral DNA polymerase', ['Inhibiting reverse transcriptase', 'Blocking viral uncoating', 'Inhibiting neuraminidase'], 'Acyclovir is activated by viral thymidine kinase.'),
  Q(30, 'Immunology', 'Which B cell receptor binds CD40L on T helper cells for class switching?', 'CD40', ['CD28', 'CD19', 'B7'], 'Without CD40-CD40L, B cells cannot switch from IgM.'),
  Q(31, 'Immunology', 'Which complement fragments trigger mast cell degranulation?', 'C3a and C5a (anaphylatoxins)', ['C3b', 'C1q', 'C5b-9'], 'Anaphylatoxins cause histamine release.'),
  Q(32, 'Immunology', 'In an experiment, neutrophils migrate toward which chemokine?', 'IL-8', ['IL-2', 'IL-4', 'IL-10'], 'IL-8 (CXCL8) is the major neutrophil chemotactic factor.'),
  Q(33, 'Immunology', 'Abnormal dihydrorhodamine test. Deficiency?', 'NADPH oxidase', ['Myeloperoxidase', 'CD18', 'LYST'], 'Chronic granulomatous disease cannot make superoxide.'),
  Q(34, 'Immunology', 'Patients with chronic granulomatous disease are prone to infection by:', 'Catalase-positive organisms (e.g., Serratia)', ['Catalase-negative streptococci', 'Neisseria only', 'Encapsulated bacteria only'], 'Catalase-positive bugs destroy their own H2O2, which CGD cells would otherwise use.'),
  Q(35, 'Immunology', 'Biopsy in hyperacute rejection?', 'Thrombosis of graft vessels', ['Thrombosis of host vessels', 'Lymphocytic infiltrate', 'Intimal fibrosis'], 'Preformed antibodies activate complement within minutes.'),
  Q(36, 'Immunology', 'Which molecule mediates leukocyte diapedesis?', 'PECAM-1 (platelet endothelial cell adhesion molecule)', ['E-selectin', 'ICAM-1', 'Sialyl Lewis X'], 'PECAM-1 lets leukocytes squeeze between endothelial cells.'),
  Q(37, 'Pathology', 'Maximum tensile strength of a scar compared with normal skin?', 'About 70-80%', ['10%', '30%', '100%'], 'Collagen remodeling reaches 70-80% by about 3 months.'),
  Q(38, 'Pathology', 'A cell-rich, protein-rich fluid collection is a(n):', 'Exudate', ['Transudate', 'Lymph', 'Plasma ultrafiltrate'], 'Exudates result from inflammation increasing vascular permeability.'),
  Q(39, 'Physiology', 'ADH used for bleeding (desmopressin) acts through:', 'V2 receptors, Gs, raising cAMP', ['V1 receptors, Gq', 'V2 receptors, Gi', 'Nuclear receptors'], 'V2 receptors on endothelium release vWF and factor VIII.'),
  Q(40, 'Cardiology', 'Jervell and Lange-Nielsen syndrome affects which genes?', 'KCNQ1 or KCNE1 (potassium channels)', ['SCN5A', 'Fibrillin', 'Ryanodine receptor'], 'Congenital long QT with sensorineural deafness.'),
  Q(41, 'Cardiology', 'Why is CK-MB high after an MI?', 'Myocyte membrane damage releases it', ['Increased CK synthesis', 'Reduced CK clearance', 'Skeletal muscle injury'], 'Necrotic cells leak cytoplasmic enzymes.'),
  Q(42, 'Pathology', 'Medium-vessel vasculitis with fibrinoid necrosis; ANCA negative. Diagnosis?', 'Polyarteritis nodosa', ['Microscopic polyangiitis', 'Takayasu arteritis', 'Kawasaki disease'], 'PAN spares the lungs and is linked to hepatitis B.'),
  Q(43, 'Pharmacology', 'What to check before starting amiodarone?', 'Thyroid function (and liver and lung tests)', ['Renal function only', 'Serum calcium', 'Hearing'], 'Amiodarone contains iodine and causes thyroid dysfunction.'),
  Q(44, 'Pharmacology', 'Adenosine slows AV conduction by:', 'Increasing K+ outflow (hyperpolarization)', ['Blocking Na+ channels', 'Blocking Ca2+ channels only', 'Increasing cAMP'], 'A1 receptors open K+ channels and reduce Ca2+ entry.'),
  Q(45, 'Endocrinology', 'Carpal tunnel and coarse features suggest acromegaly. Screening test?', 'IGF-1', ['Random GH', 'Prolactin', 'Cortisol'], 'IGF-1 integrates GH secretion; confirm with glucose suppression.'),
  Q(46, 'Endocrinology', 'A patient with pheochromocytoma and abnormal calcium. Also check?', 'Calcitonin (medullary thyroid cancer, MEN2)', ['Gastrin', 'Prolactin', 'Insulin'], 'MEN2 includes pheochromocytoma and medullary thyroid carcinoma.'),
  Q(47, 'Anatomy', 'The splenorenal ligament contains the blood supply to:', 'Tail of the pancreas (and splenic vessels)', ['Stomach fundus', 'Left kidney', 'Left adrenal'], 'Splenic vessels and the pancreatic tail run in the splenorenal ligament.'),
  Q(48, 'Anatomy', 'An aortic aneurysm just below the SMA compresses which vein?', 'Left renal vein', ['Right renal vein', 'IVC', 'Splenic vein'], 'The left renal vein crosses anterior to the aorta below the SMA.'),
  Q(49, 'Anatomy', 'Esophageal varices form between which veins?', 'Left gastric (portal) and esophageal (azygos) veins', ['Superior and inferior rectal veins', 'Paraumbilical and epigastric veins', 'Splenic and renal veins'], 'Portal hypertension opens portosystemic anastomoses.'),
  Q(50, 'Pathology', 'Perianal fistula in a young adult with diarrhea. Diagnosis?', 'Crohn disease', ['Ulcerative colitis', 'Celiac disease', 'Hemorrhoids'], 'Transmural inflammation forms fistulas.'),
  Q(51, 'Pathology', 'A false (acquired) colonic diverticulum contains which layers?', 'Mucosa and submucosa', ['All layers of the wall', 'Muscularis only', 'Serosa and muscularis'], 'They herniate through weak points where vessels enter.'),
  Q(52, 'Biochemistry', 'Father and son have jaundice during stress. Defect?', 'Mildly reduced UDP-glucuronosyltransferase (Gilbert)', ['Absent UGT (Crigler-Najjar I)', 'MRP2 defect (Dubin-Johnson)', 'Hemolysis'], 'Gilbert causes mild unconjugated hyperbilirubinemia with fasting or stress.'),
  Q(53, 'Anatomy', 'In carpal tunnel syndrome, why is palm sensation spared?', 'The palmar cutaneous branch passes superficial to the retinaculum', ['The ulnar nerve covers the palm', 'Sensory fibers are not compressed', 'The radial nerve supplies the palm'], 'The palmar cutaneous branch leaves the median nerve before the tunnel.'),
  Q(54, 'Anatomy', 'Foot drop after a fibular neck injury. Nerve?', 'Common fibular (peroneal) nerve', ['Tibial nerve', 'Femoral nerve', 'Obturator nerve'], 'It wraps around the fibular neck.'),
  Q(55, 'Anatomy', 'An eversion injury tears which ankle ligament?', 'Deltoid (medial) ligament', ['Anterior talofibular', 'Calcaneofibular', 'Posterior talofibular'], 'Inversion sprains the lateral ligaments; eversion sprains the deltoid.'),
  Q(56, 'Anatomy', 'A hematoma in the posterior thigh compartment impairs which muscle?', 'Biceps femoris', ['Rectus femoris', 'Adductor longus', 'Sartorius'], 'The posterior compartment holds the hamstrings.'),
  Q(57, 'Rheumatology', 'Most specific antibody for rheumatoid arthritis?', 'Anti-CCP', ['Rheumatoid factor', 'ANA', 'Anti-dsDNA'], 'Anti-cyclic citrullinated peptide is highly specific.'),
  Q(58, 'Pathology', 'Biopsy of actinic keratosis shows:', 'Atypical keratinocytes', ['Atypical melanocytes', 'Basaloid cells with palisading', 'Keratin pearls invading the dermis'], 'Actinic keratosis is a precursor to squamous cell carcinoma.'),
  Q(59, 'Pathology', 'A burn that is painless. Degree?', 'Third degree (full thickness)', ['First degree', 'Superficial second degree', 'Sunburn'], 'Full-thickness burns destroy nerve endings.'),
  Q(60, 'Neurology', 'A woman burned her hands without feeling pain. Lesion?', 'Anterior white commissure (syringomyelia)', ['Dorsal columns', 'Corticospinal tracts', 'Dorsal root ganglia'], 'A central cavity interrupts crossing pain and temperature fibers.'),
  Q(61, 'Neurology', 'Why do people with Down syndrome get early Alzheimer disease?', 'Extra copy of the amyloid precursor protein gene (chromosome 21)', ['Extra ApoE4', 'Tau mutation', 'Presenilin deletion'], 'More APP means more β-amyloid.'),
  Q(62, 'Neurology', 'Locked-in syndrome. Which artery?', 'Basilar artery', ['Middle cerebral', 'Anterior cerebral', 'PICA'], 'Ventral pontine infarction spares consciousness and vertical eye movements.'),
  Q(63, 'Pharmacology', 'Drug of choice for ADHD works by:', 'Increasing release and blocking reuptake of dopamine and norepinephrine', ['Blocking D2 receptors', 'Inhibiting MAO', 'Blocking serotonin reuptake only'], 'Methylphenidate and amphetamines raise synaptic catecholamines.'),
  Q(64, 'Psychiatry', 'A man prefers to be alone and does not mind it. Personality disorder?', 'Schizoid', ['Avoidant', 'Schizotypal', 'Paranoid'], 'Schizoid people are detached and indifferent; avoidant people want relationships but fear rejection.'),
  Q(65, 'Physiology', 'Where is erythropoietin made?', 'Interstitial cells of the renal cortex near peritubular capillaries', ['Juxtaglomerular cells', 'Hepatocytes mainly in adults', 'Bone marrow stroma'], 'Peritubular fibroblasts sense hypoxia.'),
  Q(66, 'Pathology', 'Child with nephrotic syndrome. Light microscopy?', 'Normal (minimal change disease)', ['Crescents', 'Spike and dome', 'Tram-track'], 'Only electron microscopy shows effaced podocyte foot processes.'),
  Q(67, 'Pathology', 'Hexagonal crystals in urine. Stone type?', 'Cystine', ['Calcium oxalate', 'Uric acid', 'Struvite'], 'Cystinuria impairs reabsorption of cystine, ornithine, lysine and arginine.'),
  Q(68, 'Anatomy', 'After a pelvic fracture, contrast leaks below the bladder on urethrogram. Which part?', 'Membranous urethra', ['Penile urethra', 'Prostatic urethra', 'Bulbar urethra'], 'The membranous urethra is fixed by the urogenital diaphragm and tears with pelvic fractures.'),
  Q(69, 'Endocrinology', 'Menopausal symptoms. Best lab test?', 'FSH', ['TSH', 'Prolactin', 'Progesterone'], 'Ovarian failure removes inhibin and estrogen feedback, so FSH rises.'),
  Q(70, 'Endocrinology', 'Why does a baby of a mother with uncontrolled diabetes become hypoglycemic after birth?', 'Fetal insulin was raised by high maternal glucose', ['Maternal insulin crossed the placenta', 'Fetal glucagon deficiency', 'Neonatal adrenal insufficiency'], 'Fetal β-cell hyperplasia persists after the glucose supply stops.'),
  Q(71, 'Physiology', 'Severe scoliosis causes which lung pattern?', 'Restrictive: low FVC and TLC', ['Obstructive: low FEV1/FVC', 'High TLC', 'High RV'], 'Chest wall deformity limits expansion.'),
];
