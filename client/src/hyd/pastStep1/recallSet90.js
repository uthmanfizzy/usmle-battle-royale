/**
 * Past Step 1 · Recall set 90: one student's numbered list of about 80 recalls with the choices they remembered and notes on their picks, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_90 = [
  Q(1, 'Behavioral Science', 'Researchers describe the histories of known cases, including age, sex and ethnicity, with no comparison group. Study type?', 'Case series', ['Correlational study', 'Cohort study', 'Case-control study'], 'Descriptive, no controls.'),
  Q(2, 'Behavioral Science', 'ELISA (reference) is positive in 30 of 100; hemagglutination is positive in 27 of those 30. Sensitivity of hemagglutination?', '27/30', ['27/100', '30/100', '3/30'], 'TP / all with disease.'),
  Q(3, 'Behavioral Science', 'Unconscious 17-year-old needs emergency surgery; parents cannot be reached. Principle for proceeding?', 'Beneficence (emergency exception)', ['Autonomy', 'Justice', 'Nonmaleficence'], 'Implied consent.'),
  Q(4, 'Psychiatry', 'An 80-year-old sleeps early and wakes early; otherwise normal. Explanation?', 'Normal aging', ['Depression', 'Dementia', 'Sleep apnea'], 'Advanced sleep phase.'),
  Q(5, 'Biochemistry', 'Fragile X (FMR1 CGG expansion) causes disease by:', 'Hypermethylation decreasing transcription', ['Missense mutation', 'Splicing defect', 'Protein misfolding'], 'Gene silencing.'),
  Q(6, 'Biochemistry', 'Albinism results from deficiency of:', 'Tyrosinase', ['Phenylalanine hydroxylase', 'Homogentisate oxidase', 'DOPA decarboxylase'], 'No melanin.'),
  Q(7, 'Anatomy', 'Recurrent sinopulmonary infections with situs inversus. Defective protein?', 'Dynein (cilia)', ['Kinesin', 'Collagen', 'CFTR'], 'Kartagener syndrome.'),
  { ...Q(8, 'Pathology', 'Hematuria, raised hematocrit and bilateral renal masses:', 'VHL mutation (renal cell carcinoma)', ['Tuberous sclerosis', 'Wilms tumor', 'ADPKD'], 'EPO from RCC.'), img: IMG + 'x90-8.jpg', imgAlt: 'Kidney with a large yellow-orange tumor mass' },
  Q(9, 'Reproductive', 'Ultrasound shows absent calvarium (anencephaly). Maternal serum?', 'High AFP', ['Low AFP', 'High hCG and inhibin', 'Low estriol only'], 'Open defect.'),
  Q(10, 'Pathology', 'Macrocytosis in a malnourished alcoholic is from:', 'Folate deficiency impairing DNA synthesis', ['Iron deficiency', 'Hemolysis', 'B6 deficiency'], 'Also direct marrow toxicity.'),
  Q(11, 'Biochemistry', 'Metachromatic leukodystrophy accumulates:', 'Cerebroside sulfate', ['Glucocerebroside', 'GM2 ganglioside', 'Sphingomyelin'], 'Arylsulfatase A.'),
  Q(12, 'Pathology', 'Anemia after taking a sulfonamide:', 'G6PD deficiency', ['Hereditary spherocytosis', 'Iron deficiency', 'Thalassemia'], 'Oxidant hemolysis.'),
  Q(13, 'Biochemistry', 'A mutation upstream of the transcribed region with normal exons and introns affects the:', 'Promoter', ['Enhancer only', 'Poly-A tail', 'Splice site'], 'Reduced transcription.'),
  { ...Q(14, 'Pharmacology', 'A competitive enzyme inhibitor (like ibuprofen on COX) has what effect?', 'Km increases, Vmax unchanged', ['Km same, Vmax down', 'Both down', 'Both up'], 'Overcome by substrate.'), img: IMG + 'x90-14.jpg', imgAlt: 'Lineweaver-Burk plot with and without ibuprofen' },
  Q(15, 'Pathology', 'Bradykinin causes edema by:', 'Increasing vascular permeability', ['Increasing lymph flow', 'Raising oncotic pressure', 'Vasoconstriction'], 'Also pain.'),
  Q(16, 'Pathology', 'Fever is mediated mainly by:', 'Prostaglandins (PGE2)', ['Bradykinin', 'Histamine', 'Leukotrienes'], 'Hypothalamic set point.'),
  Q(17, 'Immunology', 'Myasthenia gravis is caused by:', 'Antibodies against nicotinic ACh receptors', ['Antibodies against Ca2+ channels', 'Demyelination', 'Toxin blocking release'], 'Type II.'),
  Q(18, 'Pathology', 'Systemic sclerosis can also cause:', 'Restrictive lung disease (interstitial fibrosis)', ['Obstructive lung disease', 'Hepatic fibrosis', 'Hypercalcemia'], 'And pulmonary hypertension.'),
  Q(19, 'Pathology', 'Family history of sarcoma, breast, adrenal and lung cancer:', 'TP53 mutation (Li-Fraumeni)', ['RB1', 'APC', 'BRCA2'], 'SBLA.'),
  Q(20, 'Pathology', 'Loss of Rb function leads to:', 'Increased E2F activity', ['Decreased caspases', 'More p21', 'Increased BAX'], 'Unchecked G1-S.'),
  Q(21, 'Pharmacology', 'In a diabetic with heart failure and edema, avoid:', 'Rosiglitazone', ['Metformin', 'Empagliflozin', 'Insulin'], 'Fluid retention.'),
  Q(22, 'Pharmacology', 'Fasting glucose controlled on metformin, sulfonylurea and detemir, but postprandial high. Add:', 'Insulin aspart (rapid-acting)', ['Glargine', 'More detemir', 'NPH'], 'Covers meals.'),
  Q(23, 'Reproductive', 'Infertility after dilation and curettage. Adhesions are in the:', 'Uterine cavity (Asherman)', ['Ovary', 'Fallopian tubes', 'Cervix only'], 'Endometrial scarring.'),
  { ...Q(24, 'Microbiology', 'Spinal osteomyelitis in an HIV patient:', 'Mycobacterium tuberculosis (Pott disease)', ['Staph epidermidis', 'Salmonella', 'Candida'], 'Vertebral TB.'), img: IMG + 'x90-24.jpg', imgAlt: 'Sagittal section of vertebral bodies with destruction and caseous material' },
  Q(25, 'Pathology', 'Fractures and blue sclerae; also expect:', 'Hearing loss', ['Lens dislocation', 'Aortic dissection', 'Joint hypermobility only'], 'Osteogenesis imperfecta.'),
  Q(26, 'Biochemistry', 'A mother has mild mitochondrial myopathy, her daughter severe disease with CNS signs. Explanation?', 'Heteroplasmy', ['Anticipation', 'Imprinting', 'Incomplete penetrance'], 'Variable mutant mtDNA.'),
  Q(27, 'Biochemistry', 'A daughter has an X-linked recessive disease while her carrier mother is unaffected. Explanation?', 'Skewed X inactivation', ['New mutation', 'Imprinting', 'Mosaicism of father'], 'Lyonization.'),
  Q(28, 'Immunology', 'Anemia during Mycoplasma infection involves which antibody?', 'IgM (cold agglutinins)', ['IgG', 'IgA', 'IgE'], 'Complement-mediated.'),
  Q(29, 'Microbiology', 'Myocarditis after an upper respiratory infection:', 'Coxsackie B virus', ['Rhinovirus', 'Adenovirus', 'Parvovirus'], 'Enterovirus.'),
  Q(30, 'Microbiology', 'Aseptic meningitis in summer after a URI:', 'Enterovirus', ['HSV', 'Mumps', 'Influenza'], 'Most common viral cause.'),
  Q(31, 'Microbiology', 'After cleaning a bat bite in a child, give:', 'Rabies immunoglobulin and vaccine', ['Vaccine only', 'Immunoglobulin only', 'Antibiotics only'], 'Unvaccinated person.'),
  Q(32, 'Pharmacology', 'A girl started an acne antibiotic and the next day developed a rash in sunlight:', 'Doxycycline', ['Clindamycin', 'Erythromycin', 'Azithromycin'], 'Photosensitivity.'),
  Q(33, 'Immunology', 'Serum sickness can cause:', 'Glomerulonephritis', ['Anaphylaxis', 'Contact dermatitis', 'Hemolytic anemia'], 'Immune complex.'),
  Q(34, 'Microbiology', 'Parotitis in a child with unknown immunization; risk in males after puberty?', 'Orchitis', ['Encephalitis only', 'Hepatitis', 'Myocarditis'], 'Mumps.'),
  Q(35, 'Pharmacology', 'Ganciclovir-resistant CMV is treated with:', 'Foscarnet', ['Acyclovir', 'Oseltamivir', 'Ribavirin'], 'No kinase needed.'),
  Q(36, 'Pharmacology', 'A fire victim is confused and dyspneic and improves with sodium thiosulfate:', 'Cyanide poisoning', ['CO poisoning', 'Methemoglobinemia', 'Smoke asthma'], 'Burning plastics.'),
  Q(37, 'Endocrinology', 'Hypocalcemia after thyroidectomy. Labs?', 'Low PTH, low calcium, high phosphate', ['High PTH, low calcium', 'Low PTH, high calcium', 'Normal PTH, low phosphate'], 'Parathyroid removal.'),
  Q(38, 'Microbiology', 'Fever and ring forms in RBCs in a northeastern US patient who never traveled; malaria test negative:', 'Babesia', ['Plasmodium', 'Ehrlichia', 'Bartonella'], 'Ixodes tick.'),
  Q(39, 'Pharmacology', 'Myalgias and red urine on a statin. Serum shows:', 'High creatine kinase', ['High ALP', 'High amylase', 'Low CK'], 'Rhabdomyolysis.'),
  Q(40, 'Pathology', 'Proximal weakness with heliotrope rash. Serum marker:', 'Creatine kinase', ['ALP', 'Lipase', 'Troponin only'], 'Dermatomyositis.'),
  Q(41, 'Psychiatry', 'A woman with family cancer deaths lectures widely about cancer biology. Defense?', 'Intellectualization', ['Isolation of affect', 'Sublimation', 'Denial'], 'Focus on facts.'),
  { ...Q(42, 'Cardiology', 'Palpitations with delta waves and short PR:', 'Wolff-Parkinson-White', ['Atrial flutter', 'Brugada', 'Long QT'], 'Accessory pathway.'), img: IMG + 'x90-42.jpg', imgAlt: 'ECG with short PR intervals and slurred QRS upstrokes' },
  Q(43, 'Anatomy', 'Sympathectomy for refractory palmar hyperhidrosis targets the:', 'Upper thoracic (T2-T3) sympathetic ganglia', ['Superior cervical ganglion', 'Celiac ganglion', 'Lumbar ganglia'], 'Supply to the hand.'),
  Q(44, 'Anatomy', 'A mass behind the mandibular ramus (parotid) would cause:', 'Loss of facial expression only', ['Loss of facial sensation only', 'Both', 'Loss of taste only'], 'Facial nerve.'),
  Q(45, 'Pharmacology', 'Hypokalemia, hypomagnesemia and hypocalciuria mimic which drug?', 'Thiazide (Gitelman syndrome)', ['Loop diuretic', 'Spironolactone', 'Acetazolamide'], 'DCT NCC defect.'),
  Q(46, 'Endocrinology', 'In acromegaly, what decreases?', 'Glucose uptake by muscle', ['Lipolysis', 'Protein synthesis', 'IGF-1'], 'GH is diabetogenic.'),
  Q(47, 'Pathology', 'An indication for urgent dialysis in uremia:', 'Pericarditis', ['Mild anemia', 'Hypertension', 'Hyperphosphatemia alone'], 'Uremic pericarditis.'),
  Q(48, 'Anatomy', 'Expressive aphasia localizes to:', 'Broca area (inferior frontal gyrus)', ['Wernicke area', 'Arcuate fasciculus', 'Angular gyrus'], 'Nonfluent.'),
  Q(49, 'Pathology', 'Memory loss in Alzheimer disease is linked to low:', 'Acetylcholine', ['Dopamine', 'Serotonin', 'GABA'], 'Nucleus basalis.'),
  Q(50, 'Physiology', 'Compared with fetal hemoglobin, adult hemoglobin:', 'Binds 2,3-BPG more, lowering O2 affinity', ['Binds 2,3-BPG less', 'Has higher O2 affinity', 'Lacks β chains'], 'HbF γ chains.'),
  Q(51, 'Pharmacology', 'Heparin works by:', 'Activating antithrombin to inhibit thrombin and factor Xa', ['Inhibiting vitamin K', 'Directly inhibiting Xa only', 'Blocking platelet ADP'], 'Monitor PTT.'),
  Q(52, 'Microbiology', 'Mice on a cephalosporin gain the same weight on low- and high-fat diets. Likely reason?', 'Antimicrobial effect on gut microbiota', ['Diarrhea', 'Thyroid suppression', 'Increased appetite'], 'Flora alter energy harvest.'),
  Q(53, 'Pathology', 'HIV patient with cortical atrophy and enlarged CSF spaces:', 'HIV-associated dementia (subacute encephalitis)', ['PML', 'Toxoplasmosis', 'CNS lymphoma'], 'Hydrocephalus ex vacuo.'),
  Q(54, 'Physiology', 'Slow, high-amplitude delta waves are seen in:', 'Stage N3 (deep) sleep', ['REM', 'Stage N1', 'Stage N2'], 'Night terrors here.'),
  Q(55, 'Pharmacology', 'Confusion, dry mouth and absent bowel sounds next to an empty pill bottle:', 'Diphenhydramine', ['Diazepam', 'Morphine', 'Acetaminophen'], 'Anticholinergic.'),
  Q(56, 'Anatomy', 'Right hearing loss with Weber lateralizing to the left:', 'Right acoustic neuroma (sensorineural)', ['Right otitis media', 'Right TM perforation', 'Right cerumen'], 'Weber goes to the good ear.'),
  Q(57, 'Pharmacology', 'Key property of carbidopa:', 'Does not cross the blood-brain barrier', ['Crosses BBB', 'Is a dopamine agonist', 'Inhibits MAO-B'], 'Acts peripherally.'),
  Q(58, 'Pharmacology', 'Chemotherapy vomiting is treated with:', '5-HT3 antagonist (ondansetron)', ['H1 antagonist', 'Anticholinergic', 'PPI'], 'Vagal and CTZ.'),
  { ...Q(59, 'Pathology', 'Brown pigment in an elderly heart and liver:', 'Lipofuscin (normal aging)', ['Hemosiderin', 'Melanin', 'Bilirubin'], 'Wear and tear.'), img: IMG + 'x90-59.jpg', imgAlt: 'Cardiac muscle with perinuclear brown granular pigment' },
  Q(60, 'Microbiology', 'Colonoscopy in cholera shows:', 'Normal mucosa', ['Pseudomembranes', 'Ulcers', 'Granulomas'], 'Toxin-mediated.'),
  Q(61, 'Microbiology', 'Fever, myalgia and headache hours after penicillin for syphilis:', 'Jarisch-Herxheimer reaction', ['Anaphylaxis', 'Serum sickness', 'Drug fever'], 'Spirochete lysis.'),
  Q(62, 'Pharmacology', 'Vancomycin-resistant Enterococcus treatment:', 'Daptomycin (or linezolid)', ['Ceftriaxone', 'Gentamicin alone', 'Aztreonam'], 'VRE.'),
  Q(63, 'Anatomy', 'An inferior parathyroid not found at surgery is most likely in the:', 'Anterior mediastinum (thymus)', ['Posterior mediastinum', 'Carotid sheath', 'Pharynx'], 'Descends with thymus.'),
  Q(64, 'Immunology', 'Antibodies become more specific with each influenza exposure due to:', 'Somatic hypermutation (affinity maturation)', ['VDJ rearrangement', 'Class switching', 'Allelic exclusion'], 'Germinal centers.'),
  Q(65, 'Pathology', 'Headache and vertical gaze palsy in a boy:', 'Pinealoma', ['Craniopharyngioma', 'Medulloblastoma', 'Pituitary adenoma'], 'Parinaud syndrome.'),
  Q(66, 'Pharmacology', 'First-line treatment of ADHD:', 'Methylphenidate', ['Haloperidol', 'Lithium', 'Buspirone'], 'Stimulant.'),
  Q(67, 'Pathology', 'Bilateral renal agenesis with oligohydramnios also causes:', 'Pulmonary hypoplasia', ['Polyhydramnios', 'Macrosomia', 'Hydrops'], 'Potter sequence.'),
  Q(68, 'Behavioral Science', 'An unimmunized immigrant should be screened for:', 'Hepatitis B', ['CMV', 'EBV', 'HSV'], 'Screening has value.'),
  Q(69, 'Physiology', 'Neonatal respiratory distress syndrome reflects deficient:', 'Type II pneumocyte surfactant', ['Type I pneumocytes', 'Club cells', 'Alveolar macrophages'], 'Atelectasis.'),
  Q(70, 'Immunology', 'After splenectomy for trauma, give vaccines against:', 'Pneumococcus, meningococcus and H influenzae b', ['Influenza only', 'Hepatitis A and B', 'Varicella and zoster'], 'Encapsulated organisms.'),
  Q(71, 'Pathology', 'Macrocytic anemia with peripheral neuropathy. Labs?', 'High homocysteine and methylmalonic acid', ['High homocysteine only', 'Low both', 'High MMA only'], 'B12 deficiency.'),
];
