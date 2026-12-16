/**
 * Past Step 1 · Recall set 71: an undated list of 78 recalls, plus the extra items (86-121) from a longer copy of the list in set 69, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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


export const RECALL_SET_71 = [
  Q(1, 'Pharmacology', 'Mechanism of imatinib in chronic myeloid leukemia?', 'Inhibits the BCR-ABL tyrosine kinase', ['Inhibits topoisomerase II', 'Blocks CD20', 'Inhibits mTOR'], 'Imatinib blocks the constitutively active BCR-ABL kinase from t(9;22); it also inhibits c-KIT in GIST.'),
  Q(2, 'Behavioral Science', 'A population pyramid has a very wide base that narrows sharply toward the top. What does it show?', 'High fertility and high mortality', ['Low fertility and low mortality', 'An aging population', 'Zero population growth'], 'A broad base means many births; the rapid narrowing means many die young, typical of developing countries.'),
  Q(3, 'Behavioral Science', 'A sample mean is 130 with a standard error of the mean of 5. Approximate 95% confidence interval?', '120-140', ['125-135', '115-145', '110-150'], '95% CI = mean ± 1.96 × SEM ≈ 130 ± 10.'),
  Q(4, 'Biochemistry', 'An autosomal recessive disease has a prevalence of 1 in 10,000. Carrier frequency?', '1 in 50', ['1 in 100', '1 in 200', '1 in 5,000'], 'q² = 1/10,000 so q = 1/100; carrier frequency 2pq ≈ 2 × 1/100 = 1/50.'),
  Q(5, 'Anatomy', 'A stroke patient ignores the left side of space. Lesion?', 'Right (nondominant) parietal lobe', ['Left parietal lobe', 'Right frontal eye field only', 'Left occipital lobe'], 'Hemispatial neglect follows lesions of the nondominant parietal cortex.'),
  Q(6, 'Pharmacology', 'Drug treatment for urge incontinence?', 'Oxybutynin', ['Bethanechol', 'Tamsulosin', 'Finasteride'], 'Antimuscarinics such as oxybutynin relax the detrusor; mirabegron (β3 agonist) is an alternative.'),
  Q(7, 'Anatomy', 'During thyroidectomy the superior thyroid artery is cut. It is a branch of?', 'External carotid artery', ['Internal carotid artery', 'Thyrocervical trunk', 'Vertebral artery'], 'Superior thyroid: external carotid. Inferior thyroid: thyrocervical trunk.'),
  Q(8, 'Anatomy', 'A posterior knee dislocation pushes the tibia backward. Which artery is at risk?', 'Popliteal artery', ['Femoral artery', 'Anterior tibial artery', 'Fibular artery'], 'The popliteal artery is tethered behind the knee and is injured in knee dislocations.'),
  Q(9, 'Pathology', 'A kidney stone is not seen on plain X-ray. Most likely composition?', 'Uric acid', ['Calcium oxalate', 'Struvite', 'Calcium phosphate'], 'Uric acid stones are radiolucent; cystine stones are faintly radiopaque.'),
  Q(10, 'Pharmacology', 'Which antiarrhythmic blocks both β receptors and potassium channels?', 'Sotalol', ['Propranolol', 'Amiodarone', 'Verapamil'], 'Sotalol is class II and III; it prolongs QT and can cause torsades.'),
  Q(11, 'Pharmacology', 'A serious pulmonary side effect of amiodarone?', 'Pulmonary fibrosis', ['Bronchospasm', 'Pleural mesothelioma', 'Pulmonary hypertension only'], 'Amiodarone also affects the thyroid, liver, skin (blue-gray) and cornea.'),
  Q(12, 'Pharmacology', 'How does isotretinoin act?', 'Binds nuclear retinoic acid receptors to change gene transcription', ['Binds a G protein-coupled receptor', 'Inhibits a tyrosine kinase', 'Opens a ligand-gated ion channel'], 'Retinoids act on nuclear receptors (RAR/RXR) that regulate transcription.'),
  Q(13, 'Immunology', 'Which cytokine is a key mediator of fever and pain in inflammation?', 'IL-1', ['TGF-β', 'IL-10', 'IL-4'], 'IL-1, IL-6 and TNF are endogenous pyrogens that act via hypothalamic PGE2.'),
  Q(14, 'Anatomy', 'A thin young woman after rapid weight loss has postprandial vomiting. The third part of the duodenum is compressed by which artery?', 'Superior mesenteric artery', ['Inferior mesenteric artery', 'Celiac trunk', 'Renal artery'], 'SMA syndrome: loss of the fat pad narrows the angle between the aorta and SMA.'),
  Q(15, 'Pharmacology', 'A pregnant woman takes doxycycline. Risk to the baby?', 'Tooth discoloration and impaired bone growth', ['Gray baby syndrome', 'Kernicterus', 'Ototoxicity'], 'Tetracyclines bind calcium in developing teeth and bone.'),
  Q(16, 'Microbiology', 'A patient has lobar pneumonia with catalase-negative, α-hemolytic, lancet-shaped diplococci. Organism?', 'Streptococcus pneumoniae', ['Staphylococcus aureus', 'Klebsiella pneumoniae', 'Streptococcus pyogenes'], 'S. pneumoniae is optochin-sensitive, bile-soluble and the most common cause of community-acquired pneumonia.'),
  Q(17, 'Biochemistry', 'A competitive inhibitor is added to an enzyme reaction. What changes?', 'Km increases; Vmax unchanged', ['Vmax decreases; Km unchanged', 'Both decrease', 'Km decreases; Vmax increases'], 'Competitive inhibition can be overcome by more substrate, so Vmax stays the same.'),
  Q(18, 'Pathology', 'Where is α1-antitrypsin made?', 'Liver', ['Lung', 'Bone marrow', 'Pancreas'], 'Hepatocytes make A1AT; misfolded protein accumulates in the liver while its lack damages the lungs.'),
  Q(19, 'Biochemistry', 'An athlete eats 100 g of fat. How many kcal is that?', '900', ['400', '700', '1,000'], 'Fat 9 kcal/g, alcohol 7 kcal/g, protein and carbohydrate 4 kcal/g.'),
  Q(20, 'Physiology', 'A woman is in a desert at 42 °C (107 °F) with 10% humidity. Main mechanism of heat loss?', 'Evaporation', ['Radiation', 'Convection', 'Conduction'], 'When air is hotter than skin, the body only loses heat by evaporating sweat, which dry air allows.'),
  Q(21, 'Immunology', 'How does CTLA-4 help tumors escape immunity?', 'It binds B7 and inhibits T-cell activation', ['It binds MHC I and activates NK cells', 'It blocks antibody class switching', 'It activates complement'], 'CTLA-4 outcompetes CD28 for B7; ipilimumab blocks it.'),
  Q(22, 'Physiology', 'A soldier is exposed to a bomb blast wave. Which organs are most vulnerable?', 'Ears and lungs', ['Kidneys and liver', 'Heart and kidneys', 'Brain and spleen'], 'Primary blast injury damages air-filled organs: tympanic membranes, lungs and bowel.'),
  Q(23, 'Microbiology', 'A young adult has a mononucleosis-like illness with a negative heterophile test. Likely virus?', 'Cytomegalovirus', ['Epstein-Barr virus', 'HHV-8', 'Parvovirus B19'], 'CMV causes heterophile-negative mononucleosis.'),
  Q(24, 'Microbiology', 'An HIV patient has linear esophageal ulcers. Biopsy finding?', 'Large cells with intranuclear "owl\'s eye" inclusions', ['Pseudohyphae', 'Multinucleated cells with ground glass nuclei', 'Acid-fast bacilli'], 'CMV esophagitis gives linear ulcers; HSV gives punched-out ulcers; Candida gives white plaques.'),
  Q(25, 'Pathology', 'A patient with small cell lung cancer becomes confused. Expected electrolyte change?', 'Hyponatremia', ['Hypernatremia', 'Hypercalcemia', 'Hyperkalemia'], 'Small cell carcinoma secretes ADH (SIADH).'),
  Q(26, 'Pathology', 'A patient with squamous cell lung cancer has kidney stones. Expected serum finding?', 'Hypercalcemia', ['Hyponatremia', 'Hypoglycemia', 'Hypokalemia'], 'Squamous cell carcinoma secretes PTHrP.'),
  Q(27, 'Cardiology', 'Where is a widely split S2 heard best?', 'Pulmonic area (left 2nd intercostal space)', ['Aortic area', 'Mitral area', 'Tricuspid area'], 'P2 is loud enough to hear only at the pulmonic area, so splitting is assessed there.'),
  Q(28, 'Pharmacology', 'Mechanism of tetracyclines?', 'Block aminoacyl-tRNA binding to the 30S A site', ['Inhibit 50S translocation', 'Block peptidyl transferase', 'Inhibit DNA gyrase'], 'Tetracyclines bind 30S; macrolides bind 50S and block translocation.'),
  Q(29, 'Pharmacology', 'Mechanism of macrolides?', 'Bind the 50S subunit and block translocation', ['Bind 30S and cause misreading', 'Inhibit cell wall synthesis', 'Inhibit folate synthesis'], 'Azithromycin and erythromycin bind 23S rRNA of the 50S subunit.'),
  Q(30, 'Immunology', 'Which interaction is required for B-cell class switching?', 'CD40 on B cells with CD40L on T helper cells', ['CD22 on B cells with CD80', 'CD28 with B7', 'CD2 with LFA-3'], 'CD40-CD40L signaling plus cytokines drives class switching; defects cause hyper-IgM syndrome.'),
  Q(31, 'Pathology', 'After major blood loss a patient develops acute tubular necrosis. Which segment is most vulnerable?', 'Proximal tubule (straight segment)', ['Glomerulus', 'Distal convoluted tubule', 'Collecting duct'], 'Ischemic ATN hits the proximal straight tubule and thick ascending limb in the medulla.'),
  Q(32, 'Pathology', 'A patient on many drugs has glucose, bicarbonate and amino acids in the urine. Which segment is damaged?', 'Proximal convoluted tubule', ['Loop of Henle', 'Distal convoluted tubule', 'Collecting duct'], 'Fanconi syndrome is generalized proximal tubule reabsorption failure.'),
  Q(33, 'Pathology', 'A tumor with an activating c-KIT mutation. Most likely?', 'Gastrointestinal stromal tumor', ['Medullary thyroid carcinoma', 'Neuroblastoma', 'Burkitt lymphoma'], 'GISTs arise from interstitial cells of Cajal and respond to imatinib.'),
  Q(34, 'Cardiology', 'ECG shows a constant PR interval over 200 ms with every P followed by QRS. Rhythm?', 'First-degree AV block', ['Mobitz I', 'Mobitz II', 'Third-degree AV block'], 'First-degree block is a uniformly prolonged PR and is usually benign.'),
  Q(35, 'Cardiology', 'ECG shows normal constant PR intervals, then a P wave with no QRS. Rhythm?', 'Mobitz type II second-degree AV block', ['Mobitz type I', 'First-degree AV block', 'Atrial fibrillation'], 'Mobitz II drops beats without PR lengthening and can progress to complete block, so it needs a pacemaker.'),
  Q(36, 'Pharmacology', 'Orlistat causes weight loss by blocking which enzyme?', 'Pancreatic and gastric lipase', ['Lipoprotein lipase', 'Hormone-sensitive lipase', 'α-glucosidase'], 'Orlistat reduces fat absorption, causing oily stools and fat-soluble vitamin loss.'),
  Q(37, 'Microbiology', 'A woman who eats raw freshwater fish has megaloblastic anemia and a large tapeworm. Organism?', 'Diphyllobothrium latum', ['Taenia solium', 'Ascaris lumbricoides', 'Echinococcus granulosus'], 'The fish tapeworm competes for vitamin B12.'),
  Q(38, 'Immunology', 'What happens to thymocytes that bind self-antigen strongly during negative selection?', 'They undergo apoptosis', ['They become mature CD4 cells', 'They leave as naive T cells', 'They become plasma cells'], 'Negative selection in the medulla (via AIRE) deletes self-reactive T cells.'),
  Q(39, 'Immunology', 'SLE with hemolytic anemia is which type of hypersensitivity?', 'Type II', ['Type I', 'Type III', 'Type IV'], 'Antibodies against red cell antigens cause autoimmune hemolytic anemia (type II); lupus nephritis is type III.'),
  Q(40, 'Pathology', 'An adult has abdominal pain, wrist drop and anemia with basophilic stippling. Diagnosis?', 'Lead poisoning', ['Acute intermittent porphyria', 'Arsenic poisoning', 'Iron deficiency'], 'Lead inhibits ALA dehydratase and ferrochelatase and causes motor neuropathy (wrist drop).'),
  Q(41, 'Pathology', 'A hot, red, swollen knee; synovial fluid has over 50,000 WBCs, mostly neutrophils. Diagnosis?', 'Septic arthritis', ['Osteoarthritis', 'Osteomyelitis', 'Pseudogout with crystals'], 'Very high neutrophil counts without crystals suggest bacterial arthritis.'),
  Q(42, 'Pathology', 'Why does pancreatic insufficiency cause steatorrhea?', 'Decreased lipolysis from loss of pancreatic lipase', ['Decreased bile acid synthesis', 'Damaged intestinal villi', 'Bacterial overgrowth'], 'Without lipase, triglycerides cannot be broken down for absorption.'),
  Q(43, 'Biochemistry', 'After a week of starvation, which liver process has stopped?', 'Glycogenolysis', ['Gluconeogenesis', 'Ketogenesis', 'β-oxidation'], 'Liver glycogen is used up within about a day; gluconeogenesis and ketogenesis take over.'),
  Q(44, 'Immunology', 'A child has recurrent bacterial infections without pus and delayed separation of the umbilical cord. Defect?', 'CD18 integrin (LFA-1)', ['NADPH oxidase', 'Lysosomal trafficking regulator', 'C5-C9'], 'Leukocyte adhesion deficiency type 1 blocks neutrophil adhesion and migration.'),
  Q(45, 'Pathology', 'In primary ciliary dyskinesia, what does the defective dynein normally do?', 'Retrograde motor transport along microtubules', ['Protein synthesis', 'Protein degradation', 'Anterograde transport'], 'Dynein arms bend cilia; kinesin does anterograde transport.'),
  Q(46, 'Anatomy', 'Pulses are weak in both the posterior tibial and dorsalis pedis arteries. Which vessel is blocked?', 'Popliteal artery', ['Anterior tibial artery', 'Fibular artery', 'Profunda femoris'], 'The popliteal artery feeds both the anterior and posterior tibial arteries.'),
  Q(47, 'Pathology', 'Why does COPD lead to cor pulmonale?', 'Chronic hypoxia causes pulmonary vasoconstriction', ['Left heart failure', 'Pulmonary emboli', 'Volume overload from fluids'], 'Hypoxic vasoconstriction raises pulmonary pressure and strains the right ventricle.'),
];
