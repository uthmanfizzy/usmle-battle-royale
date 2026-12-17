/**
 * Past Step 1 · Recall set 133: Study notes from 4.pdf pages 398-404: UWorld bullet notes part 4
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

export const RECALL_SET_133 = [
  Q(1, 'Biochemistry', 'Which amino acid occupies every third position in collagen?', 'Glycine', ['Proline', 'Lysine', 'Hydroxyproline'], 'Smallest amino acid fits the helix core.'),
  Q(2, 'Endocrinology', 'Polyuria with low serum sodium and dilute urine that concentrates with water restriction?', 'Primary (psychogenic) polydipsia', ['Central DI', 'Nephrogenic DI', 'SIADH'], 'DI has high-normal sodium.'),
  Q(3, 'Genetics', 'Rb protein controls which cell cycle transition?', 'G1 to S', ['G2 to M', 'S to G2', 'M to G1'], 'Hypophosphorylated Rb binds E2F.'),
  Q(4, 'Microbiology', 'Superficial blistering with a positive Nikolsky sign in a febrile infant?', 'Staphylococcal scalded skin syndrome', ['Toxic epidermal necrolysis', 'Bullous pemphigoid', 'Impetigo'], 'Exfoliative toxin cleaves desmoglein 1.'),
  Q(5, 'Neurology', 'Memory loss with confabulation after thiamine treatment in an alcoholic is called what?', 'Korsakoff syndrome (usually permanent)', ['Wernicke encephalopathy', 'Delirium tremens', 'Alcoholic dementia'], 'Mammillary bodies and dorsomedial thalamus.'),
  Q(6, 'Pharmacology', 'Risperidone causes amenorrhea because it does what?', 'Blocks D2 receptors, raising prolactin', ['Inhibits GnRH directly', 'Blocks estrogen receptors', 'Raises cortisol'], 'Tuberoinfundibular pathway.'),
  Q(7, 'Pathology', 'Avascular necrosis of the femoral head is a complication of which conditions?', 'Sickle cell disease, SLE and steroid therapy', ['Gout and pseudogout', 'Hyperparathyroidism', 'Osteoarthritis'], 'Also alcohol.'),
  Q(8, 'Pharmacology', 'Ergot dopamine agonists such as bromocriptine can cause what?', 'Vasospasm and Raynaud phenomenon', ['Hypertension crisis', 'Bradycardia', 'Hyperkalemia'], 'Also fibrosis.'),
  Q(9, 'Microbiology', 'Endocarditis in an older man after a GI or GU procedure?', 'Enterococcus', ['Viridans streptococci', 'S. epidermidis', 'Candida'], 'Treat with ampicillin plus gentamicin.'),
  Q(10, 'Pathology', 'Large villous adenoma of the rectum can cause which electrolyte problem?', 'Hypokalemia from mucus secretion', ['Hyperkalemia', 'Hypercalcemia', 'Hypernatremia'], 'Secretory diarrhea.'),
  Q(11, 'Genetics', 'Congenital deafness with long QT syndrome?', 'Jervell and Lange-Nielsen syndrome', ['Romano-Ward syndrome', 'Brugada syndrome', 'Alport syndrome'], 'Autosomal recessive.'),
  Q(12, 'Pathology', 'In ARDS, pulmonary capillary wedge pressure is what?', 'Normal', ['High', 'Very high', 'Zero'], 'Noncardiogenic edema.'),
  Q(13, 'Genetics', 'Ragged red fibers on muscle biopsy indicate what?', 'Mitochondrial myopathy', ['Duchenne dystrophy', 'Polymyositis', 'McArdle disease'], 'Maternal inheritance.'),
  Q(14, 'Embryology', 'Sacral agenesis with leg paralysis is linked to which maternal condition?', 'Poorly controlled diabetes', ['Hypothyroidism', 'Phenylketonuria', 'Lupus'], 'Caudal regression.'),
  Q(15, 'Pharmacology', 'Which lipid drug raises HDL the most?', 'Niacin', ['Statins', 'Ezetimibe', 'Bile acid resins'], 'Also lowers TGs.'),
  Q(16, 'Endocrinology', 'Graves ophthalmopathy is caused by what?', 'Glycosaminoglycan deposition and lymphocytic infiltration in orbital tissue', ['Increased T4 alone', 'Optic nerve edema', 'Muscle atrophy'], 'TSH receptor antibodies act on fibroblasts.'),
  Q(17, 'Pathology', 'False-positive VDRL in lupus is due to which antibodies?', 'Antiphospholipid (anticardiolipin)', ['Anti-dsDNA', 'Anti-Smith', 'Anti-histone'], 'Also prolonged PTT and thrombosis.'),
  Q(18, 'Physiology', 'Where is most ACE located?', 'Pulmonary vascular endothelium', ['Kidney', 'Liver', 'Adrenal cortex'], 'Converts angiotensin I to II.'),
  Q(19, 'Biochemistry', 'Infantile cataracts without liver disease or jaundice. Deficient enzyme?', 'Galactokinase', ['Galactose-1-phosphate uridyltransferase', 'Aldose reductase', 'Lactase'], 'Milder than classic galactosemia.'),
  Q(20, 'Pharmacology', 'Why are β-lactams useless against Mycoplasma?', 'It has no cell wall', ['It makes β-lactamase', 'It is intracellular', 'It has altered PBPs'], 'Use macrolides or doxycycline.'),
  Q(21, 'Pharmacology', 'Which drugs for hyperthyroidism can cause agranulocytosis?', 'Methimazole and PTU', ['Propranolol', 'Iodide', 'Levothyroxine'], 'Sore throat and fever warn of it.'),
  Q(22, 'Endocrinology', 'Sudden headache, visual loss and ophthalmoplegia in a patient with a pituitary adenoma?', 'Pituitary apoplexy', ['Sheehan syndrome', 'Subarachnoid hemorrhage', 'Migraine'], 'Hemorrhage into the tumor.'),
  Q(23, 'Pathology', 'Crohn disease of the ileum causes which kidney stones?', 'Calcium oxalate', ['Uric acid', 'Struvite', 'Cystine'], 'Fat binds calcium, freeing oxalate for absorption.'),
  Q(24, 'Biochemistry', 'Acetyl-CoA activates which gluconeogenic enzyme?', 'Pyruvate carboxylase', ['PEPCK', 'Fructose-1,6-bisphosphatase', 'Glucose-6-phosphatase'], 'Signals fatty acid oxidation.'),
  Q(25, 'Pathology', 'Subperiosteal bone resorption on the radial side of the middle phalanges indicates what?', 'Hyperparathyroidism', ['Osteoporosis', 'Paget disease', 'Rickets'], 'Classic X-ray sign.'),
  Q(26, 'Endocrinology', 'Which test tells whether high alkaline phosphatase comes from liver or bone?', 'GGT', ['AST', 'Bilirubin', 'Albumin'], 'GGT rises in liver disease.'),
  Q(27, 'Pathology', 'Central chromatolysis after axon injury shows what?', 'Swollen cell body, peripheral nucleus and dispersed Nissl substance', ['Red shrunken neurons', 'Gliosis only', 'Neurofibrillary tangles'], 'Axonal reaction.'),
  Q(28, 'Pharmacology', 'Pentazocine can precipitate withdrawal in opioid users because it is what?', 'A κ agonist and weak µ antagonist', ['A full µ agonist', 'An opioid antagonist only', 'An NMDA antagonist'], 'Mixed agonist-antagonist.'),
  Q(29, 'Neurology', 'Friedreich ataxia patients often die from what?', 'Hypertrophic cardiomyopathy', ['Respiratory failure only', 'Renal failure', 'Liver failure'], 'GAA repeat, frataxin.'),
  Q(30, 'Genetics', 'Ataxia-telangiectasia results from a defect in which gene?', 'ATM (DNA break repair)', ['BRCA1', 'NF1', 'FMR1'], 'Radiosensitivity.'),
  Q(31, 'Pharmacology', 'Terbinafine inhibits which enzyme?', 'Squalene epoxidase', ['14α-demethylase', 'β-glucan synthase', 'Thymidylate synthase'], 'Onychomycosis.'),
  Q(32, 'Anatomy', 'Which rotator cuff muscle is most often injured by impingement?', 'Supraspinatus', ['Infraspinatus', 'Teres minor', 'Subscapularis'], 'Initiates abduction.'),
  Q(33, 'Anatomy', 'Which rotator cuff muscle medially rotates the arm?', 'Subscapularis', ['Supraspinatus', 'Infraspinatus', 'Teres minor'], 'Lift-off test.'),
  Q(34, 'Neurology', 'Which neurons are most sensitive to global ischemia?', 'Hippocampal CA1 pyramidal cells', ['Spinal motor neurons', 'Brainstem neurons', 'Thalamic neurons'], 'Also Purkinje cells.'),
  Q(35, 'Pathology', 'Granulomatous thyroiditis with giant cells after a viral illness?', 'De Quervain thyroiditis', ['Hashimoto thyroiditis', 'Riedel thyroiditis', 'Silent thyroiditis'], 'Painful.'),
  Q(36, 'Pathology', 'Calcification of a previously normal aortic valve in the elderly is which type?', 'Dystrophic calcification', ['Metastatic calcification', 'Amyloid deposition', 'Myxoid degeneration'], 'Normal serum calcium.'),
  Q(37, 'Pathology', 'Neonatal jaundice with acholic stools and high conjugated bilirubin at 3 weeks?', 'Biliary atresia', ['Physiologic jaundice', 'Breast milk jaundice', 'Gilbert syndrome'], 'Kasai procedure.'),
  Q(38, 'Pharmacology', 'Fenfluramine-phentermine was linked to which disease?', 'Pulmonary hypertension and valvular disease', ['Hepatic failure', 'Aplastic anemia', 'Pancreatitis'], 'Withdrawn.'),
  Q(39, 'Embryology', 'Which kidney structures come from the ureteric bud?', 'Collecting ducts, calyces, pelvis and ureter', ['Glomeruli', 'Proximal tubules', 'Loop of Henle'], 'Metanephric mesenchyme forms nephrons.'),
  Q(40, 'Pharmacology', 'A drug with a volume of distribution of 4 L stays where?', 'In plasma (large or highly protein-bound)', ['In total body water', 'In fat', 'In extracellular fluid'], 'Plasma volume is about 3-4 L.'),
  Q(41, 'Pharmacology', 'Which antidepressant class works best for atypical depression with hyperphagia and hypersomnia?', 'MAO inhibitors', ['TCAs', 'Lithium', 'Bupropion'], 'SSRIs are first-line now.'),
  Q(42, 'Rheumatology', 'Morning stiffness lasting over an hour that improves with use suggests what?', 'Rheumatoid arthritis', ['Osteoarthritis', 'Gout', 'Fibromyalgia'], 'MCP and PIP joints.'),
  Q(43, 'Pharmacology', 'Which diuretic treats hirsutism in women?', 'Spironolactone', ['Furosemide', 'Hydrochlorothiazide', 'Acetazolamide'], 'Androgen receptor antagonist.'),
  Q(44, 'Biostatistics', 'Earlier detection makes survival seem longer without changing death. Bias?', 'Lead-time bias', ['Length-time bias', 'Selection bias', 'Recall bias'], 'Screening studies.'),
  Q(45, 'Microbiology', 'Hepatitis B prodrome can resemble serum sickness. Why?', 'Immune complexes of HBsAg and antibody', ['Direct viral arthritis', 'Bacterial superinfection', 'Drug reaction'], 'Fever, rash, arthralgia.'),
  Q(46, 'Immunology', 'Chronic transplant rejection shows which vascular change?', 'Obliterative intimal fibrosis', ['Fibrinoid necrosis within minutes', 'Neutrophil infiltration only', 'Eosinophilic vasculitis'], 'Graft arteriosclerosis.'),
  Q(47, 'Anatomy', 'Badly fitted crutches compress which nerve and cause what?', 'Radial nerve; weak wrist and elbow extension', ['Ulnar nerve; claw hand', 'Median nerve; ape hand', 'Musculocutaneous; weak flexion'], 'Axilla.'),
  Q(48, 'Microbiology', 'Main virulence factor of Streptococcus pyogenes against phagocytosis?', 'M protein', ['Capsule only', 'Protein A', 'IgA protease'], 'Antibodies to M protein protect.'),
  Q(49, 'Microbiology', 'The Hib vaccine contains which antigen?', 'PRP capsular polysaccharide conjugated to protein', ['Live attenuated bacteria', 'Toxoid', 'Whole killed cells'], 'Conjugation produces T-cell response.'),
  Q(50, 'Anatomy', 'Pelvic fracture, blood at the meatus and a high-riding prostate indicate injury where?', 'Posterior (membranous) urethra', ['Bulbar urethra', 'Penile urethra', 'Bladder dome'], 'Do not catheterize.'),
  Q(51, 'Pharmacology', 'Terbutaline tocolysis can cause which neonatal problem?', 'Hypoglycemia', ['Hyperkalemia', 'Hypertension', 'Hypercalcemia'], 'β2 agonist effects.'),
  Q(52, 'Pathology', 'Porcelain gallbladder raises the risk of what?', 'Gallbladder carcinoma', ['Cholangiocarcinoma', 'Pancreatic cancer', 'HCC'], 'Calcified wall.'),
  Q(53, 'Genetics', 'Hereditary pancreatitis usually involves which gene?', 'PRSS1 (cationic trypsinogen)', ['CFTR only', 'SPINK1 only', 'BRCA2'], 'Premature trypsin activation.'),
  Q(54, 'Pharmacology', 'Lithium in pregnancy causes which heart defect?', 'Ebstein anomaly', ['VSD', 'Tetralogy of Fallot', 'Coarctation'], 'Tricuspid displacement.'),
  Q(55, 'Pathology', 'Port-wine stain on the face with seizures and leptomeningeal angioma?', 'Sturge-Weber syndrome', ['Tuberous sclerosis', 'NF1', 'Von Hippel-Lindau'], 'GNAQ mutation; tram-track calcification.'),
  Q(56, 'Pathology', 'Renal angiomyolipomas and cardiac rhabdomyomas indicate what?', 'Tuberous sclerosis', ['VHL', 'NF2', 'Sturge-Weber'], 'Ash-leaf spots, seizures.'),
  Q(57, 'Immunology', 'Complement C1q binds which part of the antibody?', 'Fc region near the hinge', ['Fab region', 'Light chain', 'Variable region'], 'IgM and IgG.'),
  Q(58, 'Biochemistry', 'Which molecule negatively regulates ALA synthase?', 'Heme', ['Porphobilinogen', 'Glycine', 'Iron'], 'Hemin treats AIP attacks.'),
  Q(59, 'Physiology', 'Inhibin B from Sertoli cells inhibits which hormone?', 'FSH', ['LH', 'GnRH', 'Testosterone'], 'Testosterone inhibits LH.'),
  Q(60, 'Pathology', 'How soon after MI onset do light-microscopy changes appear?', 'About 4 hours (wavy fibers earlier)', ['Within 5 minutes', '1 week', '1 month'], 'Coagulative necrosis by 4-12 h.'),
];
