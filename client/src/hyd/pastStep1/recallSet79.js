/**
 * Past Step 1 · Recall set 79: "Bidaya", one student's undated list of 63 recalls with options and their own notes, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_79 = [
  Q(1, 'Microbiology', 'An adult has 2 weeks of symmetric pain in the small joints of both hands and wrists, mild pallor and no swelling. Likely cause?', 'Viral arthritis (parvovirus B19)', ['Rheumatoid arthritis', 'Occupational osteoarthritis', 'Gout'], 'Parvovirus B19 causes a short-lived symmetric polyarthritis in adults and can lower red cell production.'),
  Q(2, 'Anatomy', 'A midshaft humerus fracture most likely injures which nerve?', 'Radial nerve', ['Axillary nerve', 'Ulnar nerve', 'Median nerve'], 'The radial nerve runs in the spiral groove; wrist drop results.'),
  Q(3, 'Microbiology', 'A child has tonsillar exudate and palatal petechiae. Untreated, the main risk is:', 'Rheumatic fever', ['Meningitis', 'Epiglottitis', 'Brain abscess'], 'Group A strep pharyngitis; treatment prevents rheumatic fever.'),
  Q(4, 'Microbiology', 'Which Neisseria meningitidis factor lets it adhere to and cross the blood-brain barrier?', 'Pili', ['Capsule', 'IgA protease', 'LOS'], 'Pili mediate adherence and crossing; the capsule mainly protects against phagocytosis.'),
  Q(5, 'Microbiology', 'A traveler to sub-Saharan Africa who took prophylaxis presents months later with fever and splenomegaly. Most likely species?', 'Plasmodium vivax (or ovale) relapse from hypnozoites', ['P falciparum', 'P malariae', 'P knowlesi'], 'Standard prophylaxis does not kill liver hypnozoites, so late relapse occurs.'),
  Q(6, 'Microbiology', 'Anti-HBs positive, IgG anti-HBc positive, HBsAg and HBV DNA negative. Interpretation?', 'Immunity from past infection', ['Vaccination only', 'Chronic infection', 'Acute window period'], 'Anti-HBc shows past infection; vaccine gives anti-HBs alone.'),
  Q(7, 'Microbiology', 'Fishy-smelling vaginal discharge with clue cells. Organism?', 'Gardnerella vaginalis', ['Trichomonas', 'Candida', 'Neisseria gonorrhoeae'], 'Bacterial vaginosis.'),
  Q(8, 'Immunology', 'Within an hour of scratches, the area becomes swollen and edematous. Which cell initiates this?', 'Mast cell', ['Neutrophil', 'Eosinophil', 'Macrophage'], 'Mast cell histamine causes early vasodilation and permeability.'),
  Q(9, 'Microbiology', 'Resistance passes from Klebsiella to E. coli grown together. Mechanism?', 'Conjugation', ['Transformation', 'Transduction', 'Transposition'], 'Plasmid transfer through a sex pilus between bacteria.'),
  Q(10, 'Microbiology', 'AIDS patient with odynophagia; biopsy of large shallow ulcers shows intranuclear and cytoplasmic inclusions in endothelial cells. Cause?', 'CMV', ['HSV', 'Candida', 'Aphthous ulcer'], 'CMV: large linear ulcers; HSV: small punched-out ulcers.'),
  Q(11, 'Immunology', 'Tumor cells that down-regulate MHC class I are killed mainly by:', 'NK cells', ['CD8+ T cells', 'CD4+ T cells', 'B cells'], 'NK cells kill cells lacking MHC I.'),
  Q(12, 'Immunology', 'An Rh-negative mother who received anti-D after earlier deliveries now has a positive fetal direct Coombs test. Explanation?', 'Maternal IgG crossed the placenta', ['IgM crossed the placenta', 'Fetal antibodies to maternal cells', 'Lab error'], 'Only IgG crosses; anti-D given recently or sensitization coats fetal cells.'),
  { ...Q(13, 'Anatomy', 'A Pancoast tumor with Horner syndrome also causes:', 'Weakness of the intrinsic hand muscles', ['Weak elbow flexion', 'Wrist drop', 'Winged scapula'], 'It invades the lower trunk (C8-T1).'), img: IMG + 'x79-13.jpg', imgAlt: 'Chest x-ray and CT with a right apical lung mass' },
  Q(14, 'Behavioral Science', 'All students in an herbal flu study are given the same payment, and the treated group reports benefit. Most likely source of the result?', 'Placebo effect', ['Payment bias', 'Selection bias', 'Lead-time bias'], 'Equal payment to all does not bias; an unblinded effect is placebo.'),
  Q(15, 'Behavioral Science', 'A newly HIV-positive health worker asks that his wife not be told. Best first response?', 'Ask how he thinks this might affect his wife\'s health and encourage him to tell her', ['Tell the wife yourself immediately', 'Agree not to tell anyone', 'Refuse further care'], 'Encourage disclosure first; partner notification by health authorities follows if he refuses.'),
  Q(16, 'Pathology', 'A serous ovarian tumor would be called malignant if biopsy shows:', 'Stromal invasion', ['Intact basement membrane', 'Psammoma bodies', 'Multiple locules'], 'Invasion distinguishes carcinoma from borderline tumors.'),
  Q(17, 'Anatomy', 'Allergic nasal polyps most often arise from the:', 'Middle meatus/ethmoid region', ['Inferior turbinate', 'Nasal septum', 'Sphenoid sinus'], 'They arise from ethmoid sinus mucosa draining into the middle meatus.'),
  Q(18, 'Anatomy', 'During VSD repair, which structure is at risk?', 'The AV bundle (of His)', ['SA node', 'Coronary sinus', 'Sinus venarum'], 'The bundle runs along the lower membranous septum.'),
  Q(19, 'Biochemistry', 'Part of the Y chromosome is found on an autosome. Mechanism?', 'Translocation', ['Inversion', 'Deletion', 'Nondisjunction'], 'Exchange between non-homologous chromosomes.'),
  Q(20, 'Biochemistry', 'A pedigree shows emphysema with earlier onset in smokers who carry the same mutation. Best explanation?', 'Gene-environment interaction', ['Pleiotropy', 'Anticipation', 'Imprinting'], 'Alpha-1 antitrypsin deficiency worsened by smoking.'),
  Q(21, 'Pathology', 'Early calf enlargement in Duchenne muscular dystrophy before pseudohypertrophy is due to:', 'Compensatory hypertrophy of muscle fibers', ['Fat infiltration', 'Satellite cell tumor', 'Edema'], 'Later, fat and fibrosis replace muscle (pseudohypertrophy).'),
  Q(22, 'Biochemistry', 'Misfolded CFTR protein is sent to the:', 'Proteasome', ['Golgi', 'Lysosome', 'Plasma membrane'], 'ER-associated degradation via ubiquitination.'),
  Q(23, 'Biochemistry', 'Two parents carry recessive mutations in different genes causing the same phenotype. Risk to their child?', '0%', ['25%', '50%', '100%'], 'Locus heterogeneity: the child is heterozygous at both loci (complementation).'),
  Q(24, 'Biochemistry', 'An anti-NF-κB drug targets which DNA region?', 'Enhancer/promoter binding sites of NF-κB target genes', ['Introns', 'Telomeres', 'Origins of replication'], 'NF-κB binds regulatory sequences to drive transcription.'),
  { ...Q(25, 'Behavioral Science', 'A population pyramid with a broad base and narrow top indicates:', 'High birth rate and high death rate', ['Low birth and low death rates', 'Low birth and high death', 'Aging population'], 'Typical of developing countries.'), img: IMG + 'x79-25.jpg', imgAlt: 'Population pyramid with a broad base narrowing toward the top' },
  Q(26, 'Microbiology', 'A young man has a painless genital ulcer. Most likely?', 'Primary syphilis', ['HSV', 'Chancroid', 'Lymphogranuloma'], 'Painless indurated chancre.'),
  Q(27, 'Pathology', 'Atopic dermatitis is associated with mutation in:', 'Filaggrin', ['Keratin 5', 'Desmoglein', 'Collagen VII'], 'Skin barrier defect.'),
  Q(28, 'Pathology', 'Which organelle function is impaired in cirrhosis causing reduced albumin synthesis?', 'Rough ER', ['Smooth ER', 'Golgi', 'Lysosome'], 'Secreted proteins are made on rough ER.'),
  Q(29, 'Anatomy', 'Left-right confusion, agraphia, acalculia and finger agnosia. Lesion?', 'Dominant angular gyrus (Gerstmann)', ['Nondominant parietal lobe', 'Broca area', 'Frontal eye field'], 'Gerstmann syndrome.'),
  Q(30, 'Physiology', 'Raised 2,3-BPG shifts hemoglobin to which form?', 'Tense (T) state', ['Relaxed (R) state', 'Methemoglobin', 'Fetal'], 'T form releases O2 (right shift).'),
  Q(31, 'Behavioral Science', 'Comparing two drugs by number of patients with pain reduction above or below 3 points. Test?', 'Chi-square', ['t-test', 'ANOVA', 'Correlation'], 'Categorical outcomes in two groups.'),
  Q(32, 'Pharmacology', 'Grapefruit juice raises statin levels by inhibiting:', 'CYP3A4', ['CYP2D6', 'CYP1A2', 'CYP2C9'], 'Intestinal CYP3A4.'),
  Q(33, 'Pathology', 'Long asbestos exposure causes:', 'Pulmonary fibrosis of the lower lobes', ['Pulmonary edema', 'Cardiomegaly', 'Upper lobe nodules'], 'Asbestosis also causes pleural plaques.'),
  Q(34, 'Pathology', 'After partial hepatectomy, the liver regrows mainly from:', 'Quiescent hepatocytes re-entering the cell cycle', ['Stem cells', 'Kupffer cells', 'Stellate cells'], 'Hepatocytes are stable (G0) cells.'),
  Q(36, 'Anatomy', 'Anal lesions below the pectinate line drain to:', 'Superficial inguinal nodes', ['Internal iliac nodes', 'Inferior mesenteric nodes', 'Deep inguinal nodes'], 'Below the line is ectoderm.'),
  Q(37, 'Psychiatry', 'An overweight man binges then vomits to control weight. Diagnosis?', 'Bulimia nervosa', ['Anorexia nervosa', 'OCD', 'Binge eating disorder'], 'Bulimia includes compensatory behavior; weight is normal or high.'),
  Q(38, 'Pharmacology', 'A glaucoma drug that makes eyelashes grow and darkens the iris:', 'Latanoprost', ['Timolol', 'Pilocarpine', 'Acetazolamide'], 'Prostaglandin F2α analog.'),
  Q(39, 'Anatomy', 'The cremasteric reflex efferent limb is the:', 'Genitofemoral nerve', ['Ilioinguinal nerve', 'Obturator nerve', 'Pudendal nerve'], 'Genital branch.'),
  Q(40, 'Pathology', 'A girl with cystic fibrosis develops ataxia and loss of position sense. Deficiency?', 'Vitamin E', ['Vitamin B12', 'Vitamin B1', 'Vitamin B6'], 'Fat malabsorption.'),
  Q(41, 'Pharmacology', 'Monitor what in a patient on olanzapine?', 'Lipids, glucose and weight', ['WBC count', 'Thyroid function', 'Lithium levels'], 'Metabolic syndrome.'),
  Q(42, 'Pharmacology', 'Common adverse effect of niacin:', 'Flushing', ['Myopathy only', 'Constipation', 'Hypoglycemia'], 'Prostaglandin-mediated; aspirin helps.'),
  Q(43, 'Microbiology', 'After visiting Rhode Island, a patient has fatigue and intraerythrocytic parasites. Vector?', 'Ixodes tick', ['Mosquito', 'Sandfly', 'Flea'], 'Babesiosis.'),
  Q(44, 'Anatomy', 'The thymus develops from:', 'The third pharyngeal pouch', ['The fourth pouch', 'The second pouch', 'The first cleft'], 'With the inferior parathyroids.'),
  Q(45, 'Pathology', 'Low-frequency hearing loss localizes to the:', 'Cochlear apex', ['Cochlear base', 'Ossicles', 'Semicircular canals'], 'Apex = low frequencies; base = high.'),
  Q(46, 'Pathology', 'In vitiligo, which cells are reduced?', 'Melanocytes in the basal layer', ['Keratinocytes in the spinous layer', 'Langerhans cells', 'Merkel cells'], 'Autoimmune melanocyte loss.'),
  Q(47, 'Pathology', 'Tuberous sclerosis (TSC1 on chr 9, TSC2 on chr 16) causes hamartomas because of:', 'Uncontrolled mTOR-driven cell growth', ['Defective DNA repair', 'Loss of apoptosis via p53', 'Telomerase activation'], 'Hamartin-tuberin normally inhibit mTOR.'),
  Q(48, 'Pathology', 'Long-standing Paget disease of bone increases risk of:', 'Osteosarcoma', ['Chondrosarcoma only', 'Multiple myeloma', 'Ewing sarcoma'], 'Secondary osteosarcoma in the elderly.'),
  Q(49, 'Physiology', 'Prolonged vomiting causes:', 'Hypochloremic hypokalemic metabolic alkalosis', ['Metabolic acidosis', 'Respiratory alkalosis', 'Hyperkalemia'], 'Loss of HCl and volume.'),
  Q(50, 'Pathology', 'Ischemic acute tubular necrosis mainly injures the:', 'Proximal tubule and thick ascending limb', ['Glomerulus', 'Collecting duct', 'Distal convoluted tubule'], 'Most metabolically active segments.'),
];
