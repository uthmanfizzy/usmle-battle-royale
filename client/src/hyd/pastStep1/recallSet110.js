/**
 * Past Step 1 · Recall set 110: two collections: a July 2010 topic recall and a group-chat recall list (from 4.pdf, pages 840-905). Topic-only notes and items needing images were left out.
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

export const RECALL_SET_110 = [
  Q(1, 'Genetics', 'Trisomy 18 quad screen?', 'Low AFP, estriol and hCG', ['High hCG and inhibin', 'High AFP', 'All normal'], 'Down syndrome has high hCG.'),
  Q(2, 'Pharmacology', 'Why add epinephrine to a local anesthetic?', 'Vasoconstriction slows systemic absorption', ['Increases nerve sensitivity', 'Reduces allergy', 'Speeds onset'], 'Prolongs the block and reduces toxicity.'),
  Q(3, 'Neurology', 'Afferent limb of the gag reflex?', 'Glossopharyngeal nerve (CN IX)', ['Vagus', 'Hypoglossal', 'Trigeminal'], 'Efferent is the vagus.'),
  Q(4, 'Neurology', 'Wide-based gait in an alcoholic. Vitamin?', 'Thiamine (B1)', ['B12', 'Folate', 'Niacin'], 'Wernicke; also cerebellar vermis atrophy.'),
  Q(5, 'Physiology', 'Most accurate site for core body temperature among common sites?', 'Rectum', ['Axilla', 'Mouth', 'Forehead'], 'Closest to core temperature.'),
  Q(6, 'Pathology', 'Scrotal swelling that does not transilluminate and reduces when lying down. Diagnosis?', 'Indirect inguinal hernia', ['Hydrocele', 'Varicocele', 'Testicular tumor'], 'Hydroceles transilluminate.'),
  Q(7, 'Pharmacology', 'Rapid sequence induction drug for a trauma patient?', 'Etomidate (or propofol) with succinylcholine', ['Halothane', 'Midazolam alone', 'Nitrous oxide'], 'Etomidate keeps blood pressure stable.'),
  Q(8, 'Pharmacology', 'Gallstones in a patient who refuses surgery. Option?', 'Ursodeoxycholic acid', ['Cholestyramine', 'Octreotide', 'Fibrates'], 'Dissolves cholesterol stones.'),
  Q(9, 'Genetics', 'Myotonic dystrophy mutation?', 'CTG repeat expansion in DMPK', ['CAG repeat', 'CGG repeat', 'Mitochondrial deletion'], 'Autosomal dominant with anticipation.'),
  Q(10, 'Microbiology', 'Swarming motility and struvite stones. Organism?', 'Proteus mirabilis', ['E. coli', 'Klebsiella', 'Pseudomonas'], 'Urease positive.'),
  Q(11, 'Pathology', 'Pediatric cerebellar cystic tumor with Rosenthal fibers. Diagnosis?', 'Pilocytic astrocytoma', ['Medulloblastoma', 'Ependymoma', 'Glioblastoma'], 'GFAP positive, good prognosis.'),
  Q(12, 'Pathology', 'Cardiac rhabdomyoma and renal angiomyolipoma. Syndrome?', 'Tuberous sclerosis', ['NF1', 'VHL', 'Sturge-Weber'], 'TSC1/TSC2; ash leaf spots.'),
  Q(13, 'Pharmacology', 'Candidemia not responding to caspofungin. Resistance mechanism?', 'Mutation in β-glucan synthase (FKS)', ['Efflux pumps', 'Degrading enzymes', 'Altered ergosterol'], 'Target alteration.'),
  Q(14, 'Psychiatry', 'Angry cancer patient insists on keeping her job when offered leave. Defense?', 'Reaction formation or denial', ['Sublimation', 'Humor', 'Altruism'], 'Context dependent; behaving opposite to feelings.'),
  Q(15, 'Behavioral Science', 'Enrolling a child in a trial requires:', 'Parental consent and the child\'s assent', ['Parental consent only', 'Child consent only', 'Court approval'], 'Assent from children old enough.'),
  Q(16, 'Pathology', 'Hilar adenopathy, rash and weight loss. Blood finding?', 'Hypercalcemia', ['Hypokalemia', 'Hyponatremia', 'Low ACE'], 'Sarcoidosis.'),
  Q(17, 'Pharmacology', 'Cisatracurium differs from rocuronium by:', 'Organ-independent (Hofmann) elimination', ['Histamine release', 'Shorter onset', 'Depolarizing action'], 'Safe in liver and kidney failure.'),
  Q(18, 'Anatomy', 'Main support preventing uterine prolapse?', 'Cardinal (transverse cervical) ligament', ['Round ligament', 'Broad ligament', 'Ovarian ligament'], 'Also uterosacral ligaments.'),
  Q(19, 'Behavioral Science', 'Comparing accident rates across cities using pooled population data. Design?', 'Ecological study', ['Cross-sectional', 'Cohort', 'Case-control'], 'Population-level data.'),
  Q(20, 'Behavioral Science', 'An exercise study in an urban area may not apply to rural areas. Problem?', 'Generalizability (external validity)', ['Confounding', 'Recall bias', 'Standardization'], 'Sample differs from target population.'),
  Q(21, 'Physiology', 'Sweat loss after tennis: ECF volume and osmolarity?', 'Volume down, osmolarity up', ['Volume up, osmolarity down', 'Both down', 'Both up'], 'Sweat is hypotonic.'),
  Q(22, 'Pathology', 'Chylothorax after esophagectomy. Pleural fluid?', 'High triglycerides', ['High protein only', 'Low pH', 'High amylase'], 'Thoracic duct injury.'),
  Q(23, 'Microbiology', 'Sepsis in a sickle cell patient. Most likely organism?', 'Strep pneumoniae', ['N. meningitidis', 'Salmonella', 'Staph aureus'], 'Functional asplenia.'),
  Q(24, 'Pathology', 'Proximal colon cancer in a young patient. Mechanism?', 'Mismatch repair defect (microsatellite instability)', ['APC loss', 'KRAS', 'TP53'], 'Lynch syndrome is right sided.'),
  Q(25, 'Pathology', 'Massive pulmonary embolism death is due to:', 'Acute right heart failure', ['Left heart failure', 'Arrhythmia from MI', 'Pneumonia'], 'Acute cor pulmonale.'),
  Q(26, 'Pharmacology', 'Dysmenorrhea from endometriosis. Treatment during episodes?', 'NSAIDs', ['Opioids first', 'Antibiotics', 'Estrogen'], 'Prostaglandin-mediated.'),
  Q(27, 'Behavioral Science', 'Study compares otitis cases with controls who have other diseases for parental history. Design?', 'Case-control', ['Retrospective cohort', 'Cross-sectional', 'RCT'], 'Starts from the outcome.'),
  Q(28, 'Physiology', 'Persistent fetal hemoglobin shifts the curve:', 'Left', ['Right', 'Down', 'No change'], 'Higher O2 affinity.'),
  Q(29, 'Pathology', 'Elderly patient with recurrent epistaxis and GI bleeding. Lesion?', 'Arteriovenous malformations (telangiectasias)', ['Hemophilia', 'ITP', 'Scurvy'], 'Hereditary hemorrhagic telangiectasia or angiodysplasia.'),
  Q(30, 'Neurology', 'Patient reads aloud poorly and cannot repeat, fluent speech. Aphasia?', 'Conduction aphasia', ['Broca', 'Wernicke', 'Global'], 'Arcuate fasciculus.'),
  Q(31, 'Physiology', 'Aspirin toxicity at 30 minutes?', 'Respiratory alkalosis (high pH, low PCO2)', ['Metabolic acidosis only', 'Respiratory acidosis', 'Metabolic alkalosis'], 'Later a mixed picture.'),
  Q(32, 'Behavioral Science', 'COPD smoker refuses to discuss quitting. Stage?', 'Precontemplation', ['Contemplation', 'Preparation', 'Action'], 'Not considering change.'),
  Q(33, 'Behavioral Science', 'In a forest plot, every confidence interval crosses the line of no effect. Which are significant?', 'None', ['All', 'Only the largest', 'Only the pooled one'], 'Intervals crossing 1 are not significant.'),
  Q(34, 'Endocrinology', 'Child with short stature, vision problems and a calcified suprasellar mass. Diagnosis?', 'Craniopharyngioma (Rathke pouch)', ['Corticotroph adenoma', 'Meningioma', 'Pinealoma'], 'Compresses the chiasm.'),
  Q(35, 'Immunology', 'Keratinocyte antimicrobial peptides?', 'β-defensins', ['Lysozyme only', 'IgA', 'Complement'], 'Innate immunity in skin.'),
  Q(36, 'Pathology', 'Flexion contracture of the ring finger with a palmar cord. Biopsy?', 'Proliferating fibroblasts and myofibroblasts', ['Touton giant cells', 'Plasma cells', 'Neutrophils'], 'Dupuytren contracture.'),
  Q(37, 'Genetics', 'Autosomal recessive disease with prevalence 1/2500. Carrier frequency?', 'About 1/25 (4%)', ['1/50', '1/2500', '1/100'], 'q = 1/50, 2pq ≈ 1/25.'),
  Q(38, 'Biochemistry', 'Woman with PKU off diet wants pregnancy. Advice?', 'Resume a phenylalanine-restricted diet before conception', ['Reassurance', 'Avoid pregnancy', 'Tyrosine only'], 'Maternal PKU harms the fetus.'),
  Q(39, 'Pathology', 'Longitudinal vaginal septum with spotting despite tampon. Diagnosis?', 'Uterus didelphys', ['Imperforate hymen', 'Bicornuate uterus', 'Septate uterus'], 'Duplicated Müllerian system.'),
  Q(40, 'Pathology', 'Infant with second-degree burns develops shock. Mechanism?', 'Third spacing of fluid', ['Sepsis only', 'Cardiogenic', 'Anaphylaxis'], 'Capillary leak.'),
  Q(41, 'Pathology', 'Hyperkeratosis and pigment changes from well water exposure. Toxin?', 'Arsenic', ['Lead', 'Mercury', 'Cadmium'], 'Also skin cancer.'),
  Q(42, 'Neurology', 'Ataxia and loss of proprioception with low fat absorption. Vitamin?', 'Vitamin E', ['B12', 'Thiamine', 'Vitamin A'], 'Spinocerebellar degeneration.'),
  Q(43, 'Pathology', 'Renal artery stenosis increases:', 'Renin and aldosterone', ['Bradykinin', 'ANP', 'Potassium'], 'Renovascular hypertension.'),
  Q(44, 'Pharmacology', 'Chronic drug use with mildly raised liver enzymes. Hepatocyte change?', 'Smooth ER hypertrophy (enzyme induction)', ['RER atrophy', 'Mitochondrial swelling', 'Lysosome loss'], 'e.g., phenobarbital.'),
  Q(45, 'Microbiology', 'Soldier with hemorrhagic fever from an Ebola area. Transmission?', 'Direct contact with body fluids', ['Arthropod', 'Fecal-oral', 'Airborne'], 'Contact precautions.'),
  Q(46, 'Pharmacology', 'Ramelteon is avoided with fluvoxamine because:', 'Fluvoxamine inhibits CYP1A2', ['Both are sedatives', 'Serotonin syndrome', 'QT prolongation'], 'Melatonin agonist acting on SCN.'),
  Q(47, 'Neurology', 'Receptor for vibration and pressure?', 'Pacinian corpuscle', ['Meissner corpuscle', 'Merkel disc', 'Free nerve ending'], 'Rapidly adapting.'),
  Q(48, 'Pharmacology', 'Inhalant abuse causes ventricular tachyarrhythmia because:', 'The heart becomes sensitized to catecholamines', ['Hyperkalemia', 'Hypocalcemia', 'Ischemia'], 'Sudden sniffing death.'),
  Q(49, 'Hematology', 'Burkitt lymphoma translocation?', 't(8;14) MYC', ['t(14;18)', 't(11;14)', 't(9;22)'], 'Starry sky.'),
  Q(50, 'Pathology', 'Conductive hearing loss with a bony ossicle problem. Diagnosis?', 'Otosclerosis', ['Ménière disease', 'Acoustic neuroma', 'Presbycusis'], 'Stapes fixation.'),
  Q(51, 'Pathology', 'Mucosal bleeding with normal PT/PTT and absent ristocetin aggregation. Inheritance?', 'Autosomal dominant (von Willebrand)', ['X-linked', 'Autosomal recessive always', 'Mitochondrial'], 'Bernard-Soulier is recessive.'),
  Q(52, 'Anatomy', 'Mediastinitis after a neck procedure spreads via:', 'Retropharyngeal (danger) space behind the visceral fascia', ['Pretracheal space only', 'Carotid sheath', 'Submandibular space'], 'Down to the posterior mediastinum.'),
];
