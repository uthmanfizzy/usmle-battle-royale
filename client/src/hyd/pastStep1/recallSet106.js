/**
 * Past Step 1 · Recall set 106: a 95-item annotated exam-experience list with remembered options (from 4.pdf, pages 692-711; comments in Arabic omitted). Where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_106 = [
  Q(1, 'Pharmacology', 'Sulfasalazine is split into sulfapyridine and 5-ASA by:', 'Bacterial azoreductase in the colon', ['Glucuronidase', 'Monooxygenase', 'Sulfoxidase'], 'The azo (N=N) bond is cleaved by colonic bacteria.'),
  Q(2, 'Physiology', 'Acetazolamide for altitude sickness. Effect on the oxygen dissociation curve?', 'Right shift', ['Left shift', 'No change', 'Lower maximum saturation'], 'Metabolic acidosis lowers Hb affinity for O2.'),
  Q(3, 'Pathology', 'Necrosis seen in the myocardium after MI?', 'Coagulative', ['Liquefactive', 'Fat', 'Caseous'], 'Brain infarcts are liquefactive.'),
  Q(4, 'Microbiology', 'Tinea capitis KOH prep shows:', 'Septate hyphae', ['Pseudohyphae with yeast', 'Germ tubes', 'Spherules'], 'Dermatophytes such as Trichophyton.'),
  Q(5, 'Pharmacology', 'Herpes zoster treatment?', 'Oral valacyclovir', ['Oral ganciclovir', 'Topical valacyclovir', 'Topical ganciclovir'], 'Start within 72 hours.'),
  Q(6, 'Microbiology', 'Ebola needs which enzyme to replicate?', 'RNA-dependent RNA polymerase', ['Reverse transcriptase', 'DNA-dependent RNA polymerase', 'DNA polymerase'], 'Negative-sense RNA virus carries its own polymerase.'),
  Q(7, 'Genetics', 'TBX5 mutation (Holt-Oram) affects a:', 'Transcription factor (DNA-binding protein)', ['Structural protein', 'Receptor tyrosine kinase', 'Ion channel'], 'Causes ASD and upper limb defects.'),
  Q(8, 'Pathology', 'At autopsy, pulmonary edema is best confirmed by:', 'Heavy, wet lungs with fluid in alveoli', ['Dilated pulmonary arteries', 'Pleural thickening', 'Emphysema'], 'Congested lungs weigh more.'),
  Q(9, 'Pharmacology', 'Over-the-counter drug for motion sickness when scopolamine is forgotten?', 'Diphenhydramine (or meclizine)', ['Ibuprofen', 'Ranitidine', 'Loperamide'], 'H1 antihistamines with anticholinergic action.'),
  Q(10, 'Pharmacology', 'Postural tremor improved by alcohol. Treatment?', 'Propranolol', ['Levodopa', 'Benztropine', 'Haloperidol'], 'Essential tremor; primidone also works.'),
  Q(11, 'Behavioral Science', 'A test is applied to 100 people in two groups of 50 to measure sensitivity and specificity. Design?', 'Cross-sectional', ['Cohort', 'Case series', 'RCT'], 'Test and disease status measured at one time.'),
  Q(12, 'Endocrinology', 'Tender neck mass after a viral illness. Biopsy?', 'Granulomatous inflammation with giant cells', ['Lymphoid follicles', 'Papillary fronds', 'Dense fibrosis'], 'Subacute (de Quervain) thyroiditis.'),
  Q(13, 'Psychiatry', 'Mother asks whether her son\'s math difficulty is from ADHD. Best response?', 'Learning disorders can overlap with ADHD and need separate assessment', ['ADHD always causes learning disorders', 'It is just laziness', 'Stop his medicine'], 'Common comorbidity.'),
  Q(14, 'Anatomy', 'Back pain to the thigh, weak plantar flexion, lost ankle reflex and lateral foot numbness. Herniation?', 'L5-S1 disc (S1 root)', ['L3-L4', 'L4-L5', 'L2-L3'], 'S1 controls the Achilles reflex.'),
  Q(15, 'Behavioral Science', 'A man with early forgetfulness comes with his daughter. Best approach?', 'Interview him with his daughter present, directing questions to him', ['Interview the daughter alone', 'Interview him alone only', 'Refer to neurology without talking'], 'Respect autonomy while gathering collateral history.'),
  Q(16, 'Behavioral Science', 'A patient fears fainting during follow-up blood draws. Best response?', 'Arrange to draw blood while he is lying down', ['Stress the importance of monitoring', 'Tell him fainting will pass', 'Skip testing'], 'Address the concern with a practical solution.'),
  Q(17, 'Behavioral Science', 'A researcher interviews 10 colleagues and analyzes themes. Design?', 'Qualitative research', ['Case-control', 'Cross-sectional', 'Case series'], 'Non-numerical data from interviews.'),
  Q(18, 'Pathology', 'Talc exposure with lung lesions. Primary responding cell?', 'Alveolar macrophages', ['Dendritic cells', 'B cells', 'Eosinophils'], 'Foreign body granulomas.'),
  Q(19, 'Pathology', 'Asbestosis with restrictive PFTs. Chest x-ray?', 'Reticulonodular opacities in the lower lobes', ['Hilar adenopathy', 'Upper lobe nodules', 'Normal'], 'Pleural plaques are also typical.'),
  Q(20, 'Immunology', 'Rash where a watch buckle touches the wrist. Responsible cells?', 'T cells (type IV, nickel)', ['Mast cells', 'B cells', 'Neutrophils'], 'Contact dermatitis.'),
  Q(21, 'Pharmacology', 'Antipsychotic with the most weight gain?', 'Olanzapine', ['Haloperidol', 'Aripiprazole', 'Ziprasidone'], 'Also clozapine.'),
  Q(22, 'Cardiology', 'Systolic murmur at the aortic area in a middle-aged man. Predisposition?', 'Bicuspid aortic valve', ['Aging', 'MI', 'Aortic regurgitation'], 'Early aortic stenosis.'),
  Q(23, 'Pathology', 'Ascites in an alcoholic from low albumin synthesis. Organelle?', 'Rough endoplasmic reticulum', ['Smooth ER', 'Golgi', 'Lysosome'], 'Secretory proteins are made on rough ER.'),
  Q(24, 'Anatomy', 'Hoarseness from a lung tumor. Which lobe?', 'Left upper lobe', ['Right upper lobe', 'Left lower lobe', 'Right lower lobe'], 'Left recurrent laryngeal loops under the aortic arch.'),
  Q(25, 'Hematology', 'Older man with lymphadenopathy, small uniform cells and light-chain restriction. Diagnosis?', 'Follicular lymphoma', ['Hodgkin', 'Burkitt', 'T cell leukemia'], 'BCL-2 t(14;18).'),
  Q(26, 'Neurology', 'Stellate ganglion injury causes:', 'Ptosis, miosis and anhidrosis', ['Loss of facial sensation', 'Lacrimation', 'Mydriasis'], 'Horner syndrome.'),
  Q(27, 'Pharmacology', 'A patient on morphine develops withdrawal after starting butorphanol. Why?', 'Partial μ action displaces the full agonist', ['κ agonism causes diarrhea', 'CYP induction', 'Allergy'], 'Mixed agonist-antagonist.'),
  Q(28, 'Psychiatry', 'Pathway behind addiction and relapse?', 'Increased dopamine in the nucleus accumbens', ['Decreased dopamine in the nucleus accumbens', 'Increased GABA in the amygdala', 'Decreased serotonin in raphe'], 'Mesolimbic reward pathway.'),
  Q(29, 'Physiology', 'Surfactant is mainly:', 'Dipalmitoylphosphatidylcholine', ['Sphingomyelin', 'Cholesterol', 'Albumin'], 'Made by type II pneumocytes.'),
  Q(30, 'Cardiology', 'Longstanding hypertension with stiff left ventricle. Heart sound?', 'S4', ['S3', 'Opening snap', 'Holosystolic murmur'], 'Atrial kick into a noncompliant ventricle.'),
  Q(31, 'Endocrinology', 'Child with type 1 diabetes brought in lethargic. First step?', 'Fingerstick blood glucose', ['Blood gas', 'Head CT', 'Urine ketones'], 'Rule out hypoglycemia first.'),
  Q(32, 'Pathology', 'Hypercalcemia and hilar adenopathy. Calcitriol and PTH?', 'Calcitriol up, PTH down', ['Both up', 'Both down', 'Calcitriol down, PTH up'], 'Granulomas express 1α-hydroxylase.'),
  Q(33, 'Microbiology', 'Endocarditis after tooth extraction. Organism?', 'Viridans streptococci (e.g., S. mitis)', ['Staph aureus', 'Staph epidermidis', 'Strep pyogenes'], 'Subacute endocarditis on damaged valves.'),
  Q(34, 'Endocrinology', 'Obese woman with infertility. Low on day 21?', 'Progesterone', ['Estrogen', 'LH', 'Testosterone'], 'Anovulation (PCOS).'),
  Q(35, 'Pharmacology', 'Patient on atorvastatin should avoid drugs that:', 'Inhibit CYP3A4', ['Induce CYP3A4', 'Inhibit CYP2D6', 'Inhibit P-gp only'], 'Raised statin levels cause myopathy.'),
  Q(36, 'Endocrinology', 'Hypertension, low renin and aldosterone, high cortisol-to-cortisone ratio after a supplement. Enzyme inhibited?', '11β-hydroxysteroid dehydrogenase type 2', ['21-hydroxylase', '17α-hydroxylase', 'Aldosterone synthase'], 'Licorice lets cortisol act on mineralocorticoid receptors.'),
  Q(37, 'Psychiatry', 'Hallucinations and paranoia for one week after a stressful event. Diagnosis?', 'Brief psychotic disorder', ['Schizophrenia', 'Schizophreniform', 'Schizoaffective'], 'Less than 1 month.'),
  Q(38, 'Psychiatry', 'An employee angry at his boss channels it into developing new ideas. Defense?', 'Sublimation', ['Displacement', 'Reaction formation', 'Projection'], 'Unacceptable impulse turned into a positive activity.'),
  Q(39, 'Psychiatry', 'Repeated visits for fear that a lump is cancer despite reassurance. Diagnosis?', 'Illness anxiety disorder', ['Somatic symptom disorder', 'GAD', 'Conversion'], 'Fear of disease with few symptoms.'),
  Q(40, 'Pharmacology', 'Athlete with low sperm count and gynecomastia on supplements. Mechanism?', 'Suppressed GnRH/LH from exogenous androgens', ['Androgen receptor blockade', 'Prolactin excess', 'Zinc toxicity'], 'Negative feedback reduces testicular function.'),
  Q(41, 'Endocrinology', 'Gestational diabetes causes macrosomia because:', 'Glucose crosses the placenta, fetal insulin rises', ['Maternal insulin crosses the placenta', 'Maternal glucagon crosses', 'Fetus makes glucagon'], 'Fetal hyperinsulinemia promotes growth.'),
  Q(42, 'Microbiology', 'Black pigment in monocytes in malaria derives from:', 'Hemoglobin (hemozoin)', ['Bilirubin', 'Melanin', 'Lipofuscin'], 'Parasite digests hemoglobin.'),
  Q(43, 'Hematology', 'Hemoglobin C disease smear shows:', 'Hemoglobin crystals in RBCs', ['Sickle cells', 'Spherocytes', 'Heinz bodies'], 'Glutamate to lysine at β6.'),
  Q(44, 'Hematology', 'Fetal Hb has lower affinity for:', '2,3-BPG', ['Oxygen', 'CO2', 'Hydrogen ions'], 'So fetal Hb binds O2 more tightly.'),
  Q(45, 'Pathology', 'Hematuria days after a URI. Biopsy?', 'Mesangial IgA deposits', ['Subepithelial humps', 'Linear IgG', 'Thin GBM'], 'IgA nephropathy.'),
  Q(46, 'Pathology', 'Chronic supraspinatus tendinopathy 6 months after injury. Biopsy?', 'Fibrosis with mild chronic inflammation', ['Granulomas', 'Neutrophils and necrosis', 'Normal tendon'], 'Chronic degeneration.'),
  Q(47, 'Hematology', 'Thrombocytopenia with schistocytes. Which protein is cleaved less?', 'Von Willebrand factor (low ADAMTS13)', ['Factor VIII', 'Protein C', 'Factor V'], 'TTP.'),
  Q(48, 'Pathology', 'Child with fractures, anemia and infections. Defective cell?', 'Osteoclast', ['Osteoblast', 'Chondrocyte', 'Fibroblast'], 'Osteopetrosis (carbonic anhydrase II).'),
  Q(49, 'Genetics', 'Healthy parents with two achondroplastic children. Mechanism?', 'Germline (gonadal) mosaicism', ['Incomplete penetrance', 'Somatic mutation', 'Anticipation'], 'One new mutation would not recur.'),
  Q(50, 'Anatomy', 'Bladder cancer spreads first to which nodes?', 'Iliac nodes', ['Para-aortic', 'Superficial inguinal', 'Celiac'], 'Pelvic organs drain to iliac nodes.'),
  Q(51, 'Cardiology', 'Untreated PDA leads to:', 'Pulmonary hypertension (Eisenmenger)', ['Coarctation', 'Aortic stenosis', 'Tetralogy'], 'Shunt reversal later.'),
  Q(52, 'Microbiology', 'Early innate defense in mononucleosis?', 'NK cells', ['Eosinophils', 'Mast cells', 'Neutrophils'], 'NK cells kill virus-infected cells early.'),
  Q(53, 'Pathology', 'Cervical carcinoma main risk factor?', 'HPV 16 and 18', ['Nulliparity', 'Anovulatory cycles', 'Obesity'], 'E6 and E7 inactivate p53 and Rb.'),
  Q(54, 'Pathology', 'Preterm rupture of membranes with oligohydramnios risks:', 'Pulmonary hypoplasia', ['Anencephaly', 'Cleft palate', 'Hydrops'], 'Potter sequence.'),
  Q(55, 'Neurology', 'Stocking-glove numbness and weakness. Site?', 'Peripheral nerves', ['Spinal cord', 'Cerebral cortex', 'Brainstem'], 'Length-dependent polyneuropathy.'),
  Q(56, 'Neurology', 'Myelomeningocele results from:', 'Failed neural tube closure', ['Neural crest failure', 'Abnormal cortical migration', 'Prosencephalon failure'], 'Week 4 of development.'),
  Q(57, 'Anatomy', 'Repairing a membranous VSD risks injury to:', 'Septal leaflet of tricuspid (and bundle of His)', ['Mitral valve', 'SA node', 'Coronary sinus'], 'Conduction tissue runs nearby.'),
  Q(58, 'Genetics', 'Bilateral central vision loss in young males on the maternal side. Inheritance?', 'Mitochondrial (Leber hereditary optic neuropathy)', ['X-linked recessive', 'Autosomal dominant', 'Trinucleotide repeat'], 'Maternal transmission.'),
  Q(59, 'Microbiology', 'Uncapsulated bacteria become virulent after mixing with heat-killed capsulated ones. Mechanism?', 'Transformation', ['Conjugation', 'Transduction', 'Transposition'], 'Uptake of naked DNA.'),
  Q(60, 'Biochemistry', 'Gout with overactive PRPP synthetase. Pathway increased?', 'De novo purine synthesis', ['Pyrimidine synthesis', 'Purine salvage', 'Urea cycle'], 'More purines, more uric acid.'),
  Q(61, 'Endocrinology', 'Thirst and dehydration with high potassium and low bicarbonate. Enzyme?', 'Aldosterone synthase (or 21-hydroxylase)', ['11β-hydroxylase', '17α-hydroxylase', '5α-reductase'], 'Hypoaldosteronism causes salt wasting and hyperkalemia.'),
  Q(62, 'Physiology', 'An elderly man overheats in a heat wave. Reason?', 'Reduced sweat gland function with aging', ['Hypothalamic tumor', 'Excess sweating', 'Hyperthyroidism'], 'Impaired thermoregulation.'),
  Q(63, 'Endocrinology', 'Hormone higher in an 80-year-old than a 50-year-old?', 'Insulin (from resistance)', ['Testosterone', 'GH', 'DHEA'], 'Insulin resistance rises with age.'),
  Q(64, 'Pathology', 'Trauma patient dies after respiratory distress. Lung biopsy?', 'Hyaline membranes (ARDS)', ['Neutrophils only', 'Granulomas', 'Fibrosis'], 'Diffuse alveolar damage.'),
  Q(65, 'Endocrinology', 'Rats on iodine-deficient diet. Thyroid change?', 'Increased Na-I symporter expression', ['Decreased TSH', 'Atrophy', 'Increased T4'], 'TSH drives goiter.'),
  Q(66, 'Behavioral Science', 'Phase studying pharmacokinetics in healthy volunteers?', 'Phase I', ['Phase II', 'Phase III', 'Phase IV'], 'Safety and dosing.'),
];
