/**
 * Past Step 1 · Recall set 132: Study notes from 4.pdf pages 391-397: UWorld bullet notes part 3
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

export const RECALL_SET_132 = [
  Q(1, 'Pathology', 'Lactose intolerance causes which stool finding?', 'Increased osmotic gap and low stool pH', ['Low osmotic gap', 'Fat globules', 'Blood and leukocytes'], 'Bacterial fermentation.'),
  Q(2, 'Immunology', 'Crohn disease is driven by which T-helper subset?', 'Th1 (IFN-γ, IL-12)', ['Th2', 'Treg', 'Th17 only in UC'], 'Granulomas.'),
  Q(3, 'Pharmacology', 'Continuous leuprolide lowers testosterone after an initial rise because of what?', 'GnRH receptor downregulation', ['Androgen receptor block', '5α-reductase inhibition', 'Aromatase inhibition'], 'Pulsatile use stimulates.'),
  Q(4, 'Hematology', 'Factor V Leiden causes thrombosis because factor Va resists what?', 'Inactivation by activated protein C', ['Antithrombin III', 'Plasmin', 'Tissue factor pathway inhibitor'], 'Most common inherited thrombophilia.'),
  Q(5, 'Microbiology', 'Pneumonia with diarrhea, confusion and hyponatremia in a smoker?', 'Legionella pneumophila', ['Mycoplasma', 'S. pneumoniae', 'Chlamydophila'], 'Urine antigen test.'),
  Q(6, 'Pharmacology', 'Desmopressin helps mild von Willebrand disease by doing what?', 'Releasing vWF from endothelial Weibel-Palade bodies', ['Replacing factor VIII', 'Inhibiting fibrinolysis', 'Activating platelets directly'], 'Also treats central DI.'),
  Q(7, 'Cardiology', 'A child with tetralogy of Fallot squats during cyanotic spells. Why?', 'Raising systemic resistance reduces right-to-left shunting', ['Lowering venous return', 'Lowering pulmonary pressure', 'Raising heart rate'], 'Tet spells.'),
  Q(8, 'Pathology', 'Painful blue nodule under the fingernail arises from which cells?', 'Glomus cells (thermoregulatory)', ['Melanocytes', 'Endothelial cells', 'Schwann cells'], 'Glomus tumor.'),
  Q(9, 'Biostatistics', 'Negative predictive value is what?', 'Probability of no disease when the test is negative', ['Probability of a negative test in healthy people', 'Probability of disease when positive', 'True negatives over all tests'], 'Depends on prevalence.'),
  Q(10, 'Pharmacology', 'PTU inhibits which enzyme?', 'Thyroid peroxidase (and peripheral 5′-deiodinase)', ['Na/I symporter', 'Thyroglobulin protease', 'TSH receptor'], 'Preferred in first trimester.'),
  Q(11, 'Physiology', 'Which peptide is released by stretched ventricles?', 'BNP', ['ANP only', 'Renin', 'Aldosterone'], 'Marker of heart failure.'),
  Q(12, 'Pharmacology', 'Selegiline inhibits which enzyme?', 'MAO-B', ['MAO-A', 'COMT', 'Dopa decarboxylase'], 'Parkinson disease.'),
  Q(13, 'Pharmacology', 'Why do selective COX-2 inhibitors not affect platelets?', 'Platelets use COX-1', ['Platelets lack prostaglandins', 'COX-2 is irreversible', 'They raise thromboxane'], 'They raise cardiovascular risk.'),
  Q(14, 'Biochemistry', 'Which cofactors do α-ketoacid dehydrogenases share with pyruvate dehydrogenase?', 'TPP, lipoate, CoA, FAD, NAD+', ['Biotin, B12, folate', 'B6 only', 'Vitamin C and iron'], '"Tender loving care for nancy".'),
  Q(15, 'Cardiology', 'Hypotension, JVD and muffled heart sounds 5 days after MI?', 'Free wall rupture with tamponade', ['Papillary muscle rupture', 'Dressler syndrome', 'Ventricular aneurysm'], 'Days 3-14.'),
  Q(16, 'Nutrition', 'How many kcal per gram does ethanol provide?', '7', ['4', '9', '2'], 'Fat 9, carbs and protein 4.'),
  Q(17, 'Biostatistics', 'In a normal distribution, what proportion lies within ±2 SD?', 'About 95%', ['68%', '99.7%', '50%'], '68-95-99.7 rule.'),
  Q(18, 'Pathology', 'Rickets and osteomalacia show what histologically?', 'Excess unmineralized osteoid', ['Thin trabeculae with normal mineral', 'Mosaic bone', 'Dense sclerotic bone'], 'Vitamin D deficiency.'),
  Q(19, 'Pathology', 'Brown "wear-and-tear" pigment in aging cells is what?', 'Lipofuscin', ['Hemosiderin', 'Melanin', 'Bilirubin'], 'Lipid peroxidation products.'),
  Q(20, 'Pharmacology', 'Tolcapone inhibits which enzyme and needs which monitoring?', 'COMT; liver function', ['MAO-B; blood pressure', 'Dopa decarboxylase; CBC', 'Acetylcholinesterase; ECG'], 'Entacapone is peripheral only.'),
  Q(21, 'Biochemistry', 'Elastin and collagen cross-links are formed by which enzyme?', 'Lysyl oxidase (copper-dependent)', ['Lysyl hydroxylase', 'Prolyl hydroxylase', 'Procollagen peptidase'], 'Menkes disease impairs it.'),
  Q(22, 'Pharmacology', 'Ergonovine provokes which condition during testing?', 'Coronary vasospasm (Prinzmetal angina)', ['Hypotension', 'Bronchospasm', 'Tachyarrhythmia'], 'α and 5-HT agonist.'),
  Q(23, 'Pharmacology', 'N-acetylcysteine loosens mucus by what?', 'Cleaving disulfide bonds', ['Hydrolyzing DNA', 'Blocking mucin secretion', 'Increasing ciliary beat'], 'Also replenishes glutathione.'),
  Q(24, 'Nutrition', 'Vitamin E deficiency damages which neural structures?', 'Spinocerebellar tracts and dorsal columns', ['Motor cortex', 'Basal ganglia', 'Optic nerve only'], 'Mimics Friedreich ataxia.'),
  Q(25, 'Microbiology', 'Which condition increases susceptibility to Vibrio cholerae?', 'Achlorhydria', ['High gastric acid', 'IgA excess', 'Sickle cell disease'], 'Acid-sensitive organism.'),
  Q(26, 'Physiology', 'During the recovery phase of ATN, patients are at risk of what?', 'Hypokalemia from polyuria', ['Hyperkalemia', 'Oliguria', 'Hypernatremia only'], 'Tubules regenerate slowly.'),
  Q(27, 'Genetics', 'The ΔF508 CFTR mutation causes disease by what mechanism?', 'Protein misfolding and degradation before reaching the membrane', ['No transcription', 'Channel opening defect only', 'Premature stop codon'], 'Most common mutation.'),
  Q(28, 'Pathology', 'Lung abscess in an alcoholic after aspiration is usually due to what?', 'Oral anaerobes', ['S. aureus only', 'E. coli', 'Pseudomonas'], 'Right lower lobe.'),
  Q(29, 'Embryology', 'Truncus arteriosus and transposition result from abnormal migration of which cells?', 'Neural crest cells', ['Mesoderm', 'Endoderm', 'Notochord'], 'Aorticopulmonary septum.'),
  Q(30, 'Pharmacology', 'Which antipsychotic causes retinal pigment deposits?', 'Thioridazine', ['Chlorpromazine', 'Haloperidol', 'Clozapine'], 'Chlorpromazine causes corneal deposits.'),
  Q(31, 'Neurology', 'ALS damages which structures?', 'Anterior horn cells and lateral corticospinal tracts', ['Dorsal columns', 'Spinothalamic tracts', 'Peripheral nerves only'], 'No sensory loss.'),
  Q(32, 'Pharmacology', 'Which drug treats Raynaud phenomenon?', 'Calcium channel blockers', ['β-blockers', 'Ergotamine', 'Sumatriptan'], 'Nifedipine.'),
  Q(33, 'Endocrinology', 'Which hormone is high after menopause?', 'FSH', ['Estradiol', 'Progesterone', 'Inhibin'], 'Loss of negative feedback.'),
  Q(34, 'Pharmacology', 'Which anxiolytic takes 2 weeks to work and has no abuse potential?', 'Buspirone', ['Alprazolam', 'Diazepam', 'Zolpidem'], '5-HT1A partial agonist.'),
  Q(35, 'Embryology', 'Primary oocytes are arrested in which phase until ovulation?', 'Prophase I', ['Metaphase II', 'Anaphase I', 'Prophase II'], 'Secondary oocyte arrests in metaphase II until fertilization.'),
  Q(36, 'Behavioral Science', 'Anxiety at the sight of a white coat after painful injections is what?', 'Classical conditioning', ['Operant conditioning', 'Habituation', 'Modeling'], 'Learned association.'),
  Q(37, 'Anatomy', 'Left atrial enlargement can compress which nerve, causing hoarseness?', 'Left recurrent laryngeal nerve', ['Right recurrent laryngeal nerve', 'Phrenic nerve', 'Vagus trunk'], 'Ortner syndrome.'),
  Q(38, 'Immunology', 'Mutations in Fas cause which syndrome?', 'Autoimmune lymphoproliferative syndrome', ['SCID', 'Chédiak-Higashi', 'CGD'], 'Failure of apoptosis.'),
  Q(39, 'Neurology', 'Which thalamic nucleus relays taste and facial sensation?', 'VPM', ['VPL', 'LGN', 'MGN'], 'VPL relays body sensation.'),
  Q(40, 'Neurology', 'Which sense bypasses the thalamus?', 'Smell', ['Taste', 'Hearing', 'Vision'], 'Direct to cortex.'),
  Q(41, 'Biostatistics', 'Event rate 2.5% with placebo and 1% with drug. NNT?', 'About 67', ['15', '1.5', '6.7'], 'ARR 1.5%; NNT = 1/0.015.'),
  Q(42, 'Pathology', 'Aflatoxin causes which p53 mutation?', 'G to T transversion at codon 249', ['Deletion of exon 5', 'Frameshift', 'Amplification'], 'Hepatocellular carcinoma.'),
  Q(43, 'Pharmacology', 'Before starting etanercept, screen for what?', 'Latent tuberculosis', ['HIV', 'Hepatitis A', 'Pregnancy only'], 'TNF blockade reactivates TB.'),
  Q(44, 'Pathology', 'Increased COX-2 expression is found in which cancer?', 'Colorectal adenocarcinoma', ['Small cell lung cancer', 'Melanoma', 'Seminoma'], 'Aspirin lowers risk.'),
  Q(45, 'Pharmacology', 'Lamotrigine causes which serious side effect?', 'Stevens-Johnson syndrome', ['Aplastic anemia', 'Hepatic failure', 'Kidney stones'], 'Titrate slowly.'),
  Q(46, 'Pathology', 'Currant-jelly stool and a sausage-shaped abdominal mass in a toddler?', 'Intussusception', ['Meckel diverticulum', 'Volvulus', 'Pyloric stenosis'], 'Ileocolic.'),
  Q(47, 'Pathology', 'Iron-deficiency anemia in an older adult without obstruction suggests cancer where?', 'Right (ascending) colon', ['Left colon', 'Rectum', 'Stomach only'], 'Left-sided cancers obstruct.'),
  Q(48, 'Genetics', 'In the adenoma-carcinoma sequence, which mutation drives the final malignant step?', 'p53', ['APC', 'KRAS', 'DCC'], 'APC is first.'),
  Q(49, 'Embryology', 'Bladder exstrophy results from what?', 'Failure of the caudal abdominal wall to close', ['Urachal persistence', 'Ureteric bud failure', 'Posterior urethral valves'], 'Epispadias association.'),
  Q(50, 'Pharmacology', 'Which lipid drugs increase gallstone risk?', 'Fibrates', ['Statins', 'Niacin', 'Ezetimibe'], 'Raise biliary cholesterol.'),
  Q(51, 'Microbiology', 'Shiga toxin inhibits protein synthesis how?', 'Inactivating the 60S ribosomal subunit', ['ADP-ribosylating EF-2', 'Raising cAMP', 'Blocking 30S'], 'Removes adenine from 28S rRNA.'),
  Q(52, 'Microbiology', 'Toxic shock syndrome toxin activates T cells how?', 'Cross-linking MHC II and TCR outside the peptide groove', ['Binding CD28', 'Mimicking IL-2', 'Activating complement'], 'Superantigen.'),
  Q(53, 'Microbiology', 'Hepatitis D needs which component from hepatitis B?', 'HBsAg envelope', ['HBcAg', 'Reverse transcriptase', 'HBeAg'], 'Coinfection or superinfection.'),
  Q(54, 'Pathology', 'Hirschsprung disease biopsy shows absence of what?', 'Ganglion cells in submucosal and myenteric plexuses', ['Mucosa', 'Muscle layers', 'Interstitial cells only'], 'Rectal suction biopsy.'),
  Q(55, 'Pharmacology', 'TCAs should be used cautiously in men with BPH because of what?', 'Anticholinergic urinary retention', ['Priapism', 'Hypertension', 'Hyponatremia'], 'Amitriptyline.'),
  Q(56, 'Pharmacology', 'Enterococcal aminoglycoside resistance usually comes from what?', 'Aminoglycoside-modifying enzymes', ['Altered PBPs', 'Efflux only', 'Thickened cell wall'], 'Acetylation, phosphorylation, adenylation.'),
  Q(57, 'Pharmacology', 'Nitroglycerin relieves angina mainly by what?', 'Venodilation lowering preload', ['Arteriolar dilation', 'Raising contractility', 'Slowing the heart'], 'Reflex tachycardia.'),
  Q(58, 'Embryology', 'Which defects cause polyhydramnios?', 'Anencephaly and esophageal or duodenal atresia', ['Renal agenesis', 'Posterior urethral valves', 'Pulmonary hypoplasia'], 'Impaired fetal swallowing.'),
  Q(59, 'Neurology', 'TB meningitis causes which hydrocephalus?', 'Communicating hydrocephalus', ['Non-communicating at aqueduct', 'Ex vacuo', 'Normal pressure only'], 'Arachnoid granulation scarring.'),
  Q(60, 'Immunology', 'RhoGAM contains which antibody class?', 'IgG anti-D', ['IgM anti-D', 'IgA', 'IgE'], 'Given at 28 weeks and after delivery.'),
  Q(61, 'Physiology', 'Calcium released during muscle contraction activates which glycogen enzyme?', 'Glycogen phosphorylase kinase', ['Glycogen synthase', 'Debranching enzyme', 'Hexokinase'], 'Links contraction to energy.'),
  Q(62, 'Physiology', 'Glucose enters most cells by which mechanism?', 'Facilitated diffusion (GLUT)', ['Primary active transport', 'Simple diffusion', 'Endocytosis'], 'SGLT in gut and kidney.'),
];
