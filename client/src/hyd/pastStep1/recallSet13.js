/**
 * Past Step 1 · Recall set 13 (24 April): questions rebuilt from one student's
 * notes on a Step 1 sitting dated 24 April, year not given (about 140 recalls), from
 * a large recall compilation. The notes give no exam date.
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

export const RECALL_SET_13 = [
  Q(1, 'Microbiology', 'Malaria from Kenya with many rings per red cell persists on chloroquine. Why?', 'Chloroquine-resistant P falciparum', ['Hypnozoites', 'Wrong dose', 'P malariae'], 'Use artemisinin combinations.'),
  Q(7, 'Behavioral Science', 'In 10,000 people, 1,000 have a disease and 100 new cases occur. Incidence?', '100 / 9,000', ['100 / 10,000', '1,100 / 10,000', '100 / 1,000'], 'Only those at risk.'),
  Q(8, 'Behavioral Science', 'A study of only men over 65 with MI limits?', 'External validity', ['Internal validity', 'Precision', 'Power'], 'Generalizability.'),
  Q(9, 'Behavioral Science', 'Three groups whose confidence intervals all overlap. Conclusion?', 'No significant difference', ['All differ', 'First group best', 'Cannot tell anything'], 'Overlap suggests no difference.'),
  Q(11, 'Behavioral Science', 'Essential part of informed consent?', 'The patient understands what is said', ['A witness signature only', 'Family approval', 'A lawyer'], 'Comprehension.'),
  Q(12, 'Behavioral Science', 'HIV-positive man in an affair refuses to tell his wife. Response?', '"I am obligated to make sure your wife is informed."', ['"I will keep it secret."', '"Tell her when you are ready."', '"That is your choice."'], 'Duty to warn; encourage him first.'),
  Q(13, 'Behavioral Science', 'A patient asks you to help end her life. Response?', 'Explore why she wants this; you cannot assist', ['Agree', 'Refer to another state', 'Ignore it'], 'Assess depression and pain.'),
  Q(14, 'Behavioral Science', 'A wife asks you not to tell her husband his diagnosis. Do?', 'Ask him how much he wants to know', ['Do as she asks', 'Tell him everything at once', 'Ethics committee'], 'Patient autonomy.'),
  Q(15, 'Behavioral Science', 'A young woman uses tanning beds for her looks despite cancer risk. Most persuasive?', 'Tanning ages the skin', ['Tanning causes cancer', 'It is illegal', 'Scare with photos of melanoma'], 'Appeal to her own concern.'),
  Q(18, 'Biochemistry & Genetics', 'Pedigree shows maternal transmission to all children. Biopsy finding?', 'Ragged red fibers', ['Nemaline rods', 'Fiber type grouping', 'Inflammation'], 'Mitochondrial.'),
  Q(19, 'Biochemistry & Genetics', 'Newborn with a dominant disease, healthy parents and three healthy siblings. Risk for next baby?', 'Very low (new mutation)', ['50%', '25%', '100%'], 'De novo; germline mosaicism is rare.'),
  Q(20, 'Biochemistry & Genetics', 'Child with CF has the mother\'s mutation and a second one not in the father. Explanation?', 'Nonpaternity', ['New mutation', 'Uniparental disomy', 'Imprinting'], 'Most likely.'),
  Q(21, 'Pathology', 'Fracture with low calcium and high PTH. Diagnosis?', 'Osteomalacia', ['Osteoporosis', 'Paget', 'Primary hyperparathyroidism'], 'Vitamin D deficiency.'),
  Q(22, 'Biochemistry & Genetics', 'Child with fatty diarrhea and ataxia with low reflexes. Deficiency?', 'Vitamin E', ['Zinc', 'Selenium', 'Vitamin K'], 'Fat malabsorption.'),
  Q(23, 'Biochemistry & Genetics', 'Newborn with respiratory alkalosis, orotic aciduria, a dead brother, better with arginine. Defect?', 'Ornithine transcarbamylase (urea cycle)', ['CPS I', 'UMP synthase', 'Argininosuccinase'], 'X-linked.'),
  Q(29, 'Pathology', 'Recurrent pancreatitis with a creamy layer on plasma. Diagnosis?', 'Hyperchylomicronemia', ['Hypercholesterolemia', 'Dysbetalipoproteinemia', 'Abetalipoproteinemia'], 'LPL or apo C-II.'),
  Q(30, 'Microbiology', 'Main virulence factor of S pneumoniae?', 'Polysaccharide capsule', ['Pili', 'Exotoxin A', 'M protein'], 'Quellung.'),
  Q(31, 'Microbiology', 'Farmer\'s 2-year-old with meningitis, CSF monocytes and rare acid-fast rods. Organism?', 'M tuberculosis', ['Listeria', 'Nocardia', 'Cryptococcus'], 'Listeria is not acid-fast.'),
  Q(32, 'Microbiology', 'Septic arthritis in a sexually active young adult. Organism?', 'N gonorrhoeae', ['S aureus', 'Strep', 'Pseudomonas'], 'Migratory.'),
  Q(33, 'Pharmacology', 'Bacterial vaginosis treatment?', 'Metronidazole', ['Fluconazole', 'Azithromycin', 'Doxycycline'], 'Clue cells.'),
  Q(34, 'Microbiology', 'Pneumonia with normal WBC and low platelets after farm animal exposure. Organism?', 'Coxiella burnetii', ['Brucella', 'Leptospira', 'Bartonella'], 'Q fever.'),
  Q(35, 'Microbiology', 'Tinea capitis fluoresces under Wood lamp. Genus?', 'Microsporum', ['Trichophyton', 'Epidermophyton', 'Malassezia'], 'Green glow.'),
  Q(36, 'Microbiology', 'Tinea versicolor lightens skin by inhibiting?', 'Tyrosinase', ['Melanocyte growth', 'Keratinocytes', 'Sebum'], 'Azelaic acid.'),
  Q(37, 'Microbiology', 'Strongyloides infection route?', 'Larvae penetrate skin (barefoot)', ['Eating eggs', 'Mosquito', 'Raw fish'], 'Autoinfection.'),
  Q(38, 'Microbiology', 'Positive heterophile test. Blood smear?', 'Atypical lymphocytes', ['Blasts', 'Spherocytes', 'Eosinophils'], 'EBV.'),
  Q(39, 'Pharmacology', 'Zidovudine mechanism?', 'DNA chain termination (NRTI)', ['Protease inhibitor', 'Fusion inhibitor', 'Integrase inhibitor'], 'No 3′ OH.'),
  Q(41, 'Immunology', 'Multiple autoimmune endocrine diseases with candidiasis. Defect?', 'Negative selection (AIRE)', ['Positive selection', 'Class switching', 'Complement'], 'APS-1.'),
  Q(42, 'Immunology', 'Rh hemolytic disease of the newborn is caused by?', 'IgG', ['IgM', 'IgA', 'IgE'], 'Crosses placenta.'),
  Q(43, 'Immunology', 'Recurrent Neisseria infections. Defect?', 'Terminal complement (C5–C9)', ['C3', 'C1 inhibitor', 'IgA'], 'MAC.'),
  Q(44, 'Physiology', 'Mediator of fever?', 'PGE2', ['Bradykinin', 'Histamine', 'Leukotriene'], 'Hypothalamus.'),
  Q(45, 'Immunology', 'Allergic rhinitis is which hypersensitivity?', 'Type I', ['Type II', 'Type III', 'Type IV'], 'IgE.'),
  Q(46, 'Immunology', 'Multiple sclerosis is mainly?', 'Type IV, driven by CD4 T cells', ['Type I', 'Type II', 'Type III'], 'Th1, Th17.'),
  Q(47, 'Immunology', 'White cells lacking integrins face a staph infection. Result?', 'Neutrophils cannot leave vessels to reach the infection', ['No antibodies', 'No phagocytosis', 'No complement'], 'LAD.'),
  Q(48, 'Pharmacology', 'Side effects of erythropoietin?', 'Hypertension and thrombosis', ['Hypotension', 'Neutropenia', 'Hepatitis'], 'High hematocrit.'),
  Q(49, 'Pathology', 'Cancer cells escape apoptosis by?', 'Increasing BCL-2', ['Increasing BAX', 'Increasing p53', 'More cytochrome c'], 'Anti-apoptotic.'),
  Q(50, 'Pathology', 'Sign of reversible cell injury?', 'Cell and organelle swelling', ['Calcium in mitochondria', 'Enzyme leakage', 'Nuclear fragmentation'], 'Others are irreversible.'),
  Q(52, 'Pathology', 'Tissue macrophages come from?', 'Monocytes', ['Lymphocytes', 'Neutrophils', 'Mast cells'], 'Bone marrow.'),
  Q(53, 'Pathology', 'Small cell lung cancer can secrete?', 'ADH (and ACTH)', ['PTHrP', 'EPO', 'Insulin'], 'Paraneoplastic.'),
  Q(54, 'Pharmacology', 'Blood alcohol starts at 360. Which series fits its elimination?', '300, 240, 180, 120 (constant drop)', ['180, 90, 45, 22', '360, 360, 180, 90', '300, 250, 210, 175'], 'Zero order.'),
  Q(55, 'Pharmacology', 'After drug X, epinephrine no longer raises heart rate. Drug?', 'Propranolol', ['Phentolamine', 'Atropine', 'Prazosin'], 'β block.'),
  Q(56, 'Microbiology', 'Congenital toxoplasmosis finding?', 'Chorioretinitis', ['PDA', 'Cataracts', 'Deafness'], 'Plus hydrocephalus, calcifications.'),
  Q(62, 'Pathology', 'Inferior MI with bradycardia and hypotension. What fails?', 'SA (and AV) node supplied by the RCA', ['LAD territory', 'Left bundle', 'Papillary muscle'], 'Right coronary.'),
  Q(63, 'Physiology', 'Hypertrophic cardiomyopathy: stroke volume?', 'Decreased', ['Increased', 'Unchanged', 'Doubled'], 'Small cavity, outflow obstruction.'),
  Q(66, 'Pathology', 'Granulomatosis with polyangiitis antibody?', 'c-ANCA', ['p-ANCA', 'ANA', 'Anti-GBM'], 'PR3.'),
  Q(67, 'Pharmacology', 'Statin plus fibrate side effect?', 'Myositis', ['Hepatitis', 'Flushing', 'Gout'], 'Rhabdomyolysis.'),
  Q(68, 'Pharmacology', 'Antiarrhythmic acting on all channels with little torsades?', 'Amiodarone', ['Sotalol', 'Quinidine', 'Dofetilide'], 'Prolongs QT but rarely torsades.'),
  Q(69, 'Anatomy', 'Thyroid tissue extending up from the isthmus?', 'Pyramidal lobe', ['Lingual thyroid', 'Thyroglossal cyst', 'Parathyroid'], 'Duct remnant.'),
  Q(70, 'Physiology', 'Growth factors signal through?', 'Receptor tyrosine kinases', ['GPCR', 'Nuclear receptors', 'Ion channels'], 'Ras-MAPK.'),
  Q(71, 'Physiology', 'Glucose crosses the placenta by?', 'Facilitated (passive) diffusion', ['Active transport', 'Endocytosis', 'Pumps'], 'GLUT1.'),
  Q(72, 'Pathology', 'Insulinoma labs?', 'High insulin and C-peptide', ['High insulin, low C-peptide', 'Low insulin', 'High glucagon'], 'Low C-peptide: injected.'),
  Q(73, 'Pharmacology', 'Hyperthyroid patient on treatment develops fever. Next step?', 'CBC (agranulocytosis)', ['TSH', 'Chest X-ray', 'Blood culture only'], 'PTU, methimazole.'),
  Q(74, 'Anatomy', 'Caput medusae forms through?', 'Paraumbilical veins', ['Left gastric vein', 'Superior rectal vein', 'Azygos'], 'Falciform ligament.'),
  Q(76, 'Pathology', 'Achalasia is a defect in?', 'Myenteric (Auerbach) plexus', ['Submucosal plexus', 'Vagus nerve', 'Muscle'], 'Inhibitory neurons.'),
  Q(77, 'Pharmacology', 'GERD patient with osteoporosis should avoid long-term?', 'PPIs', ['Bisphosphonates', 'Calcium', 'Vitamin D'], 'Reduce calcium absorption, fractures.'),
  Q(78, 'Pharmacology', 'Duodenal ulcer with H pylori. Best ulcer treatment?', 'Eradication antibiotics with PPI', ['PPI alone', 'Surgery', 'Antacids'], 'Prevents recurrence.'),
  Q(80, 'Biochemistry & Genetics', 'Lynch syndrome is a defect in?', 'DNA mismatch repair', ['Base excision', 'APC', 'Nucleotide excision'], 'MSH2, MLH1.'),
  Q(82, 'Pathology', 'Gallstones in sickle cell disease are?', 'Black pigment (calcium bilirubinate)', ['Cholesterol', 'Brown pigment', 'Mixed'], 'Hemolysis.'),
  Q(83, 'Pathology', 'Gallstone ileus: where does the stone lodge?', 'Ileocecal valve (terminal ileum)', ['Duodenum', 'Jejunum', 'Sigmoid'], 'Narrowest point.'),
  Q(84, 'Pharmacology', 'Opioid used for diarrhea?', 'Loperamide', ['Codeine', 'Morphine', 'Methadone'], 'Little CNS.'),
  Q(85, 'Physiology', 'HbA2 (δ chain) appears?', 'After birth', ['In early embryo', 'Mid fetal life', 'Never'], 'Small amount.'),
  Q(86, 'Pathology', 'Iron deficiency smear?', 'Microcytic hypochromic cells', ['Macrocytes', 'Spherocytes', 'Target cells only'], 'Pencil cells.'),
  Q(88, 'Pathology', 'Sickle cell mechanism?', 'Deoxygenated HbS polymerizes', ['Membrane defect', 'Enzyme defect', 'Antibodies'], 'Valine at β6.'),
  Q(90, 'Pathology', 'Schistocytes with neurologic signs and fever. Diagnosis?', 'TTP', ['ITP', 'DIC', 'HUS'], 'ADAMTS13.'),
  Q(91, 'Pharmacology', 't(15;17) leukemia treatment?', 'All-trans retinoic acid', ['Imatinib', 'Rituximab', 'Cytarabine only'], 'APL.'),
  Q(92, 'Pharmacology', 'Cilostazol works by?', 'Inhibiting PDE3: vasodilation and less platelet aggregation', ['COX inhibition', 'P2Y12 block', 'GP IIb/IIIa block'], 'Claudication.'),
  Q(94, 'Pharmacology', 'Trastuzumab side effect?', 'Heart failure', ['Lung fibrosis', 'Neuropathy', 'Cystitis'], 'HER2.'),
  Q(95, 'Anatomy', 'Midshaft humerus fracture injures?', 'Radial nerve', ['Axillary', 'Ulnar', 'Median'], 'Spiral groove.'),
  Q(96, 'Anatomy', 'Testicular torsion with absent cremasteric reflex. Nerve?', 'Genitofemoral', ['Ilioinguinal', 'Iliohypogastric', 'Pudendal'], 'Genital branch.'),
  Q(97, 'Anatomy', 'Sensation of the mons pubis?', 'Ilioinguinal nerve', ['Pudendal', 'Genitofemoral', 'Obturator'], 'L1.'),
  Q(100, 'Pathology', 'Swan neck deformity with polyarthritis is due to?', 'Synovial inflammation (pannus)', ['Crystals', 'Cartilage wear', 'Infection'], 'RA.'),
  Q(102, 'Pathology', 'Main cause of death in scleroderma?', 'Pulmonary fibrosis (lung disease)', ['Renal crisis', 'Heart block', 'GI bleed'], 'Interstitial lung disease.'),
  Q(104, 'Pathology', 'Acne with closed comedones starts with?', 'Increased sebum and follicular plugging', ['Infection first', 'Diet', 'Allergy'], 'Androgens.'),
  Q(105, 'Immunology', 'Bullous pemphigoid antibodies target?', 'Hemidesmosomes', ['Desmosomes', 'Gap junctions', 'Tight junctions'], 'BP180.'),
  Q(106, 'Pharmacology', 'Aspirin mechanism?', 'Irreversible COX-1 and COX-2 inhibition', ['Reversible COX inhibition', 'P2Y12 block', 'Thromboxane receptor block'], 'Acetylates.'),
  Q(107, 'Pharmacology', 'Colchicine mechanism?', 'Binds tubulin, blocking neutrophil migration', ['Inhibits xanthine oxidase', 'Raises urate excretion', 'COX inhibition'], 'Microtubules.'),
  Q(108, 'Pharmacology', 'Before starting a TNF-α inhibitor, test?', 'PPD or IGRA for TB', ['HIV', 'Hepatitis A', 'ANA'], 'Latent TB.'),
  Q(109, 'Anatomy', 'Infant with undivided cerebral hemispheres. Problem in?', 'Forebrain (prosencephalon)', ['Diencephalon only', 'Midbrain', 'Hindbrain'], 'Holoprosencephaly.'),
  Q(112, 'Pathology', 'Sensory loss after a stroke. Site?', 'Thalamus', ['Putamen', 'Caudate', 'Cerebellum'], 'VPL/VPM.'),
  Q(113, 'Anatomy', 'Diplopia on lateral gaze with inward-turned eye. Nerve?', 'Abducens (CN VI)', ['Oculomotor', 'Trochlear', 'Optic'], 'Lateral rectus.'),
  Q(114, 'Pathology', 'A 40-year-old with early Alzheimer disease. Underlying condition?', 'Down syndrome', ['Turner', 'Fragile X', 'Huntington'], 'APP on chromosome 21.'),
  Q(115, 'Immunology', 'Cells driving MS plaques?', 'CD4 T cells', ['B cells only', 'Neutrophils', 'Eosinophils'], 'Myelin-reactive.'),
  Q(116, 'Pathology', 'Child with morning vomiting, ataxia and headache. Location?', 'Cerebellum (posterior fossa)', ['Frontal lobe', 'Thalamus', 'Pituitary'], 'Pilocytic, medulloblastoma.'),
  Q(117, 'Pharmacology', 'Absence seizures, no ethosuximide option. Drug?', 'Valproate', ['Phenytoin', 'Carbamazepine', 'Gabapentin'], 'Broad spectrum.'),
  Q(118, 'Behavioral Science', 'OCD defense?', 'Undoing', ['Projection', 'Splitting', 'Denial'], 'Rituals cancel thoughts.'),
  Q(120, 'Behavioral Science', 'Thai child with round marks on the back from cupping. Do?', 'Recognize folk medicine; not abuse', ['Report abuse', 'Remove the child', 'Call police'], 'Cultural practice.'),
  Q(123, 'Pharmacology', 'Drug causing hyperprolactinemia?', 'Risperidone', ['Aripiprazole', 'Bromocriptine', 'Clozapine'], 'D2 block.'),
  Q(124, 'Pharmacology', 'Drug to avoid in bulimia?', 'Bupropion', ['Fluoxetine', 'Sertraline', 'Topiramate'], 'Seizures.'),
  Q(127, 'Pathology', 'Rash, fever and white cell casts with eosinophils after penicillin. Site?', 'Renal interstitium', ['Glomerulus', 'Collecting duct', 'Ureter'], 'Acute interstitial nephritis.'),
  Q(128, 'Pathology', 'Kidney segments most sensitive to ischemia?', 'Proximal tubule and thick ascending limb', ['Glomerulus', 'Collecting duct', 'Distal tubule'], 'High energy use.'),
  Q(129, 'Pathology', 'ADPKD extrarenal finding?', 'Cerebral berry aneurysm', ['Hepatic fibrosis', 'Pancreatic cancer', 'Lung cysts'], 'ARPKD: liver fibrosis.'),
  Q(130, 'Pathology', 'Fetal alcohol syndrome exam?', 'Small palpebral fissures', ['Macrocephaly', 'Epicanthal folds only', 'Long philtrum with deep groove'], 'Smooth philtrum.'),
  Q(131, 'Anatomy', 'Removing an ovarian mass: ligate which ligament?', 'Suspensory (infundibulopelvic) ligament', ['Round ligament', 'Ovarian ligament', 'Cardinal ligament'], 'Ovarian vessels.'),
  Q(132, 'Anatomy', 'Erectile dysfunction after radical prostatectomy. Nerves?', 'Cavernous nerves (pelvic splanchnic, parasympathetic)', ['Pudendal', 'Hypogastric', 'Genitofemoral'], 'Point and shoot.'),
  Q(133, 'Biochemistry & Genetics', 'Tall boy with learning trouble and small testes. Karyotype?', '47,XXY', ['45,X', '47,XYY', '46,XX'], 'Klinefelter.'),
  Q(134, 'Pathology', 'Painful bleeding at 24 weeks. Diagnosis?', 'Placental abruption', ['Placenta previa', 'Vasa previa', 'Preterm labor'], 'Painful.'),
  Q(136, 'Pathology', 'Bilateral gynecomastia in men is due to?', 'More estrogen relative to androgen', ['More prolactin only', 'More GH', 'Less insulin'], 'Cirrhosis, drugs.'),
  Q(137, 'Pathology', 'Prostate cancer spreads to?', 'Bone (osteoblastic)', ['Liver', 'Lung', 'Brain'], 'Batson plexus.'),
  Q(138, 'Pharmacology', 'Hormonal treatment of prostate cancer?', 'Continuous GnRH agonist (leuprolide)', ['Pulsatile GnRH', 'Testosterone', 'Estrogen cream'], 'Plus antiandrogen.'),
  Q(139, 'Pharmacology', 'Prevent altitude sickness?', 'Acetazolamide', ['Furosemide', 'Albuterol', 'Nifedipine first'], 'Metabolic acidosis drives breathing.'),
];
