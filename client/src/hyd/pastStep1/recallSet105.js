/**
 * Past Step 1 · Recall set 105: a June 2019 exam-experience list of 85 recalls (from 4.pdf, pages 652-656). Where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_105 = [
  Q(1, 'Pharmacology', 'Chronic constipation. Bulk-forming agent?', 'Psyllium', ['Loperamide', 'Bisacodyl', 'Diphenoxylate'], 'Fiber draws water into stool.'),
  Q(2, 'Endocrinology', 'Hypertension and hypokalemia with normal renin and aldosterone and normal kidneys. Source?', 'Adrenal gland (e.g., 11-deoxycorticosterone excess)', ['Kidney', 'Pituitary', 'Thyroid'], 'Non-aldosterone mineralocorticoid excess.'),
  Q(3, 'Endocrinology', 'Diffuse goiter, high TSH, anti-TPO and anti-thyroglobulin antibodies. Diagnosis?', 'Hashimoto thyroiditis', ['Graves disease', 'De Quervain thyroiditis', 'Riedel thyroiditis'], 'Lymphocytic infiltrate with germinal centers and Hürthle cells.'),
  Q(4, 'Endocrinology', 'Hypercalcemia from primary hyperparathyroidism. Phosphate?', 'Low', ['High', 'Normal', 'Variable'], 'PTH causes phosphaturia.'),
  Q(5, 'Pharmacology', 'Myasthenia gravis symptoms improve with a drug that targets:', 'Acetylcholinesterase', ['Nicotinic receptor', 'Voltage-gated Ca channel', 'Muscarinic receptor'], 'Pyridostigmine raises ACh at the end plate.'),
  Q(6, 'Neurology', 'Weakness that improves with repeated stimulation. Antibodies against?', 'Presynaptic voltage-gated calcium channels', ['ACh receptor', 'MuSK', 'Na channels'], 'Lambert-Eaton syndrome.'),
  Q(7, 'Genetics', 'Family with parathyroid, pancreatic and pituitary tumors. Gene?', 'MEN1 (menin, tumor suppressor)', ['RET', 'VHL', 'NF1'], 'MEN1 syndrome.'),
  Q(8, 'Pharmacology', 'Drug to avoid in Parkinson disease?', 'Antipsychotics such as haloperidol (or metoclopramide)', ['Levodopa', 'Benztropine', 'Selegiline'], 'Dopamine blockade worsens parkinsonism.'),
  Q(9, 'Pharmacology', 'Steatorrhea in chronic pancreatitis. Treatment?', 'Pancreatic enzyme (lipase) replacement', ['Octreotide', 'Insulin only', 'Antibiotics'], 'Replace lost exocrine function.'),
  Q(10, 'Pharmacology', 'Recurrent pancreatitis from very high triglycerides. Drug?', 'Fibrates', ['Statins', 'Ezetimibe', 'Bile acid resins'], 'Fibrates lower TG most; resins raise TG.'),
  Q(11, 'Anatomy', 'Lymph from the labia majora drains to:', 'Superficial inguinal nodes', ['Internal iliac nodes', 'Para-aortic nodes', 'External iliac nodes'], 'Like the scrotum.'),
  Q(12, 'Pharmacology', 'Nephrotoxic antibiotic?', 'Gentamicin', ['Azithromycin', 'Amoxicillin', 'Clindamycin'], 'Aminoglycosides injure proximal tubules.'),
  Q(13, 'Immunology', 'Class switching from IgM to IgG requires:', 'DNA recombination of constant region genes (with CD40L signal)', ['Alternative splicing only', 'Somatic hypermutation of V region', 'Post-translational modification'], 'Switch recombination needs AID and CD40-CD40L.'),
  Q(14, 'Hematology', 'Red morning urine. Defect?', 'GPI anchor for CD55 and CD59', ['Spectrin', 'G6PD', 'Pyruvate kinase'], 'PNH.'),
  Q(15, 'Immunology', 'Rash after contact with plants while retrieving a cat from bushes. Antigen-presenting cell?', 'Langerhans cells', ['Mast cells', 'B cells', 'Neutrophils'], 'Type IV contact dermatitis.'),
  Q(16, 'Immunology', 'DiGeorge syndrome: skin test induration, B cells, T cells?', 'Absent, normal, low', ['Present, low, normal', 'Absent, low, low', 'Present, normal, normal'], 'Thymic aplasia.'),
  Q(17, 'Pharmacology', 'Asthmatic on albuterol needs an add-on bronchodilator without CNS effects. Drug?', 'Ipratropium', ['Atropine', 'Theophylline', 'Scopolamine'], 'Quaternary amine does not cross the BBB.'),
  Q(18, 'Pharmacology', 'Epinephrine bronchodilates via:', 'β2 receptors raising cAMP', ['α1 receptors raising IP3', 'M3 receptors', 'β1 receptors'], 'Gs-coupled.'),
  Q(19, 'Cardiology', 'Murmur louder on standing from sitting. Diagnosis?', 'Hypertrophic cardiomyopathy', ['Aortic stenosis', 'Mitral regurgitation', 'VSD'], 'Less preload increases outflow obstruction.'),
  Q(20, 'Pharmacology', 'Lung fibrosis that improves after stopping an antiarrhythmic. Drug?', 'Amiodarone', ['Sotalol', 'Lidocaine', 'Verapamil'], 'Also thyroid and liver toxicity.'),
  Q(21, 'Pathology', 'Hepatic encephalopathy. What accumulates in astrocytes?', 'Glutamine', ['Glutamate', 'GABA', 'Urea'], 'Ammonia is detoxified to glutamine, causing swelling.'),
  Q(22, 'Pathology', 'Mallory bodies in alcoholic hepatitis are made of:', 'Keratin intermediate filaments', ['Lipofuscin', 'Hemosiderin', 'Desmin'], 'Damaged cytokeratin.'),
  Q(23, 'Pharmacology', 'Acne drug that requires avoiding sun exposure?', 'Doxycycline', ['Benzoyl peroxide', 'Clindamycin', 'Azelaic acid'], 'Tetracyclines cause photosensitivity.'),
  Q(24, 'Pharmacology', 'Hypertensive patient develops a lupus-like syndrome. Drug?', 'Hydralazine', ['Lisinopril', 'Amlodipine', 'Hydrochlorothiazide'], 'Anti-histone antibodies.'),
  Q(25, 'Biochemistry', 'Familial hypercholesterolemia (type II). Defect?', 'LDL receptor', ['ApoC-II', 'LPL', 'ApoE'], 'Tendon xanthomas and early MI.'),
  Q(26, 'Microbiology', 'Streptococcus gallolyticus (bovis) endocarditis. Next step?', 'Colonoscopy', ['Echocardiogram only', 'Dental exam', 'Chest CT'], 'Associated with colon cancer.'),
  Q(27, 'Behavioral Science', 'A 16-year-old meets sexual partners online. Primary care physician\'s best step?', 'Counsel on safe sex and offer STI screening', ['Report to police', 'Inform the parents', 'Refuse care until parents consent'], 'Minors can receive confidential sexual health care.'),
  Q(28, 'Microbiology', 'Vaginal candidiasis. Diagnostic test?', 'KOH prep showing pseudohyphae', ['Gram stain only', 'Whiff test', 'Culture on Thayer-Martin'], 'Vaginal pH normal.'),
  Q(29, 'Pathology', 'BRCA-associated breast cancer arises from:', 'Loss-of-function mutation in a tumor suppressor', ['Gain of function in an oncogene', 'Translocation', 'Viral insertion'], 'BRCA repairs double-strand breaks.'),
  Q(30, 'Microbiology', 'HIV patient with caseous material in a vertebra. Organism?', 'Mycobacterium tuberculosis', ['Staph aureus', 'Brucella', 'Salmonella'], 'Pott disease.'),
  Q(31, 'Microbiology', 'Immigrant from Latin America with heart block and bundle branch block. Organism type?', 'Protozoan (Trypanosoma cruzi)', ['Virus', 'Bacterium', 'Fungus'], 'Chagas cardiomyopathy.'),
  Q(32, 'Hematology', 'Bone marrow in ITP shows:', 'Increased megakaryocytes', ['Decreased megakaryocytes', 'Fibrosis', 'Blasts'], 'Peripheral destruction.'),
  Q(33, 'Microbiology', 'A physician caught Ebola from a patient. Transmission?', 'Direct contact with body fluids', ['Respiratory droplets', 'Mosquito bite', 'Fecal-oral'], 'Filovirus.'),
  Q(34, 'Microbiology', 'Pneumonia after exposure to bird or bat droppings in Ohio. Organism?', 'Histoplasma capsulatum', ['Cryptococcus', 'Blastomyces', 'Coccidioides'], 'Yeasts inside macrophages.'),
  Q(35, 'Microbiology', 'Hiker with foul-smelling, nonbloody, fatty diarrhea. Organism?', 'Giardia lamblia', ['Entamoeba', 'Shigella', 'Campylobacter'], 'Treat with metronidazole.'),
  Q(36, 'Microbiology', 'Malaria returns 2 months after treatment. Stage the drug missed?', 'Hypnozoites in the liver', ['Gametocytes', 'Merozoites in RBCs', 'Sporozoites'], 'Add primaquine for vivax or ovale.'),
  Q(37, 'Pharmacology', 'Ganciclovir-resistant CMV. Next drug?', 'Foscarnet', ['Acyclovir', 'Valacyclovir', 'Oseltamivir'], 'Does not need viral kinase activation.'),
  Q(38, 'Neurology', 'Rapidly progressive dementia with myoclonus. Cause?', 'Misfolded prion protein', ['Viral infection', 'Tau mutation', 'Vascular disease'], 'Creutzfeldt-Jakob disease; spongiform change.'),
  Q(39, 'Pharmacology', 'All-trans retinoic acid treats APL by:', 'Inducing differentiation of promyelocytes', ['Inhibiting topoisomerase', 'Blocking tyrosine kinase', 'Alkylating DNA'], 't(15;17) PML-RARA.'),
  Q(40, 'Neurology', 'Neurotransmitter decreased in Alzheimer disease?', 'Acetylcholine', ['Dopamine', 'Serotonin', 'Glutamate'], 'Nucleus basalis of Meynert loss.'),
  Q(41, 'Endocrinology', 'A teen stays indoors all winter. Labs?', 'Low 25-OH vitamin D, high PTH', ['High vitamin D, low PTH', 'High calcium', 'Low PTH'], 'Secondary hyperparathyroidism.'),
  Q(42, 'Endocrinology', 'IGF-1 receptor mutation: GH, IGF-1, height?', 'GH up, IGF-1 up, short stature', ['GH down, IGF-1 down', 'GH up, IGF-1 down', 'All normal'], 'Loss of negative feedback.'),
  Q(43, 'Endocrinology', 'GH receptor mutation (Laron): GH and IGF-1?', 'GH increased, IGF-1 decreased', ['Both increased', 'Both decreased', 'GH decreased, IGF-1 increased'], 'Liver cannot respond to GH.'),
  Q(44, 'Pathology', 'Villous atrophy and an itchy blistering rash. Serology?', 'IgA anti-tissue transglutaminase', ['Anti-Saccharomyces', 'p-ANCA', 'Anti-smooth muscle'], 'Celiac disease with dermatitis herpetiformis.'),
  Q(45, 'Hematology', 'B12 deficiency reduces formation of:', 'Methionine (from homocysteine)', ['Homocysteine', 'Methylmalonyl-CoA', 'Folate'], 'Methionine synthase needs B12.'),
  Q(46, 'Pathology', 'Gut herniating through the umbilicus covered by a membrane. Diagnosis?', 'Omphalocele', ['Gastroschisis', 'Umbilical hernia', 'Patent urachus'], 'Associated with trisomies.'),
  Q(47, 'Pathology', 'Oliguria after shock with muddy brown granular casts. Diagnosis?', 'Acute tubular necrosis', ['Prerenal azotemia', 'AIN', 'RPGN'], 'Ischemic tubular injury.'),
  Q(48, 'Pathology', 'Multiple renal cysts and subarachnoid hemorrhage. Inheritance?', 'Autosomal dominant', ['Autosomal recessive', 'X-linked', 'Mitochondrial'], 'PKD1 and PKD2.'),
  Q(49, 'Pathology', 'Staghorn calculus. Cause?', 'Urease-producing infection (Proteus)', ['Hypercalciuria', 'Gout', 'Low urine volume'], 'Struvite stones; cystine can also form staghorns.'),
  Q(50, 'Pathology', 'Clear cell renal carcinoma gene?', 'VHL', ['WT1', 'TSC2', 'PKD1'], 'Chromosome 3p.'),
  Q(51, 'Pathology', 'Child with a renal tumor and aniridia. Gene?', 'WT1 deletion (WAGR)', ['VHL', 'RB1', 'TP53'], 'Wilms tumor, chromosome 11p13.'),
  Q(52, 'Anatomy', 'Stress incontinence results from weakness of:', 'Pelvic floor (levator ani) and urethral support', ['Detrusor', 'Internal sphincter only', 'Pudendal artery'], 'Urine leaks with coughing.'),
  Q(53, 'Psychiatry', 'After losing his job a week ago, a man fears his wife will leave and watches TV all day. Diagnosis?', 'Adjustment disorder', ['Dependent personality disorder', 'Major depression', 'PTSD'], 'Within 3 months of a stressor.'),
  Q(54, 'Physiology', 'ADH retains water by:', 'Inserting aquaporin-2 into collecting duct cells', ['Opening ENaC', 'Blocking NKCC2', 'Raising GFR'], 'V2 receptor raises cAMP.'),
  Q(55, 'Genetics', 'Family with osteosarcoma, breast cancer and brain tumors. Gene?', 'TP53', ['RB1', 'APC', 'BRCA1'], 'Li-Fraumeni syndrome.'),
  Q(56, 'Immunology', 'Boy with all immunoglobulins low and no B cells. Defect?', 'Bruton tyrosine kinase', ['CD40L', 'ADA', 'IL-2Rγ'], 'X-linked agammaglobulinemia.'),
  Q(57, 'Immunology', 'Abnormal dihydrorhodamine test. Deficient enzyme?', 'NADPH oxidase', ['Myeloperoxidase', 'Catalase', 'Superoxide dismutase'], 'Chronic granulomatous disease.'),
  Q(58, 'Immunology', 'Recurrent infections, conjunctival telangiectasias and ataxia. Risk?', 'Lymphoma and leukemia', ['Melanoma', 'Hepatocellular carcinoma', 'Osteosarcoma'], 'ATM gene, DNA repair defect.'),
  Q(59, 'Pathology', 'Alport syndrome biopsy shows:', 'Thinning and splitting of the glomerular basement membrane', ['Subepithelial humps', 'Spike and dome', 'Mesangial IgA'], 'Type IV collagen defect.'),
  Q(60, 'Pharmacology', 'Antidote for 5-fluorouracil toxicity?', 'Uridine triacetate', ['Leucovorin', 'Mesna', 'Dexrazoxane'], 'Leucovorin enhances 5-FU.'),
  Q(61, 'Pharmacology', 'Advantage of buprenorphine over methadone?', 'Ceiling effect on respiratory depression', ['Full agonist', 'Longer QT prolongation', 'No withdrawal'], 'Partial μ agonist.'),
  Q(62, 'Behavioral Science', 'A dying man\'s girlfriend asks for his sperm to be retrieved. Response?', 'Decline: it cannot be done without his consent', ['Retrieve it and discuss with his family', 'Agree and help her', 'Ask the hospital lawyer to approve it'], 'Posthumous reproduction needs the patient\'s documented wishes.'),
  Q(63, 'Biochemistry', 'Neonate with jaundice, hypoglycemia and reducing sugar in urine. Accumulated metabolite?', 'Galactose-1-phosphate', ['Fructose-1-phosphate', 'Glucose-6-phosphate', 'Glycogen'], 'Classic galactosemia (GALT).'),
  Q(64, 'Biochemistry', 'N-linked glycosylation begins in:', 'Rough endoplasmic reticulum', ['Golgi', 'Lysosome', 'Nucleus'], 'O-linked glycosylation occurs in the Golgi.'),
  Q(65, 'Biochemistry', 'Very long-chain fatty acids are broken down in:', 'Peroxisomes', ['Mitochondria', 'Lysosomes', 'ER'], 'Accumulate in adrenoleukodystrophy.'),
  Q(66, 'Pathology', 'Ischemia with Na/K pump failure. Intracellular Na, K and Ca?', 'Na up, K down, Ca up', ['Na down, K up, Ca down', 'All increased', 'All decreased'], 'Cell swelling.'),
  Q(67, 'Pathology', 'Woman with hilar lymphadenopathy and noncaseating granulomas. Diagnosis?', 'Sarcoidosis', ['TB', 'Lymphoma', 'Histoplasmosis'], 'High ACE levels.'),
  Q(68, 'Cardiology', 'Most common cause of acute pericarditis?', 'Viral (coxsackievirus)', ['Bacterial', 'Tuberculosis', 'Uremia'], 'Diffuse ST elevation.'),
  Q(69, 'Anatomy', 'Blunt trauma to the lower sternum most likely damages:', 'Right ventricle', ['Left ventricle', 'Left atrium', 'Aortic arch'], 'Most anterior chamber.'),
  Q(70, 'Pharmacology', 'Paclitaxel works by:', 'Stabilizing microtubules (binding tubulin)', ['Preventing polymerization', 'Inhibiting topoisomerase', 'Alkylating DNA'], 'Cells arrest in M phase.'),
  Q(71, 'Pathology', 'Child with chronic constipation and explosive stool on rectal exam. Absent neurons?', 'Myenteric and submucosal ganglion cells', ['Interstitial cells of Cajal', 'Enteroendocrine cells', 'Vagal fibers'], 'Hirschsprung disease; RET mutation.'),
  Q(72, 'Anatomy', 'Nerve at risk during PDA ligation?', 'Left recurrent laryngeal', ['Phrenic', 'Vagus trunk', 'Sympathetic chain'], 'Hooks around the ligamentum arteriosum.'),
];
