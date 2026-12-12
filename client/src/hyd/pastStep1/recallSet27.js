/**
 * Past Step 1 · Recall set 27 (undated): questions rebuilt from one student's
 * rough list of Step 1 recalls (about 170 one-liners, partly in Spanish, with
 * two interleaved numbering runs), from a large recall compilation. The notes
 * give no exam date.
 *
 * Because the list's own numbers repeat and jump, n here is simply the
 * recall's position in the list, top to bottom.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n as above.
 * Choices are shuffled when played. Only append: a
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

export const RECALL_SET_27 = [
  Q(1, 'Pharmacology', 'Benztropine is used in Parkinson disease to?', 'Block muscarinic receptors (reduce tremor)', ['Increase dopamine release', 'Inhibit MAO-B', 'Inhibit COMT'], 'Antimuscarinic.'),
  Q(2, 'Pharmacology', 'Opioid overdose antidote?', 'Naloxone', ['Flumazenil', 'Atropine', 'Physostigmine'], 'μ antagonist.'),
  Q(3, 'Anatomy', 'Afferent limb of the gag reflex?', 'Glossopharyngeal nerve (CN IX)', ['Vagus (CN X)', 'Hypoglossal (CN XII)', 'Trigeminal (CN V)'], 'Vagus is efferent.'),
  Q(4, 'Physiology', 'Nitric oxide in arteries is made by?', 'Endothelium (tunica intima)', ['Tunica media', 'Adventitia', 'Vasa vasorum'], 'eNOS.'),
  Q(5, 'Pharmacology', 'Lactulose in hepatic encephalopathy limits absorption of?', 'Ammonia (trapped as NH4+)', ['Bilirubin', 'Glucose', 'Bile acids'], 'Acidifies colon.'),
  Q(6, 'Pharmacology', 'Non-dihydropyridine calcium channel blockers on ECG?', 'Prolong PR interval', ['Prolong QT', 'Widen QRS', 'Peak T waves'], 'Slow AV node.'),
  Q(7, 'Pharmacology', 'PTU mechanism?', 'Inhibits thyroid peroxidase and peripheral T4→T3 conversion', ['Blocks TSH receptor', 'Blocks iodide uptake only', 'Destroys follicles'], 'Methimazole lacks peripheral effect.'),
  Q(8, 'Pharmacology', 'Misoprostol mechanism?', 'PGE1 analog', ['Progesterone antagonist', 'Oxytocin agonist', 'H2 blocker'], 'Uterine contraction, mucosal protection.'),
  Q(9, 'Pharmacology', 'Medical abortion: progesterone receptor antagonist?', 'Mifepristone (RU-486)', ['Misoprostol', 'Oxytocin', 'Methotrexate'], 'With misoprostol.'),
  Q(10, 'Pathology', 'Preeclampsia with low platelets and raised liver enzymes. Diagnosis?', 'HELLP syndrome', ['TTP', 'Acute fatty liver', 'HUS'], 'Placental ischemia.'),
  Q(13, 'Pathology', 'Itchy vesicles on elbows with malabsorption. Associated disease?', 'Celiac disease', ['Crohn', 'UC', 'Whipple'], 'Dermatitis herpetiformis.'),
  Q(15, 'Pathology', 'Ulcerative colitis always involves?', 'The rectum', ['Terminal ileum', 'Whole GI tract', 'Esophagus'], 'Continuous from rectum.'),
  Q(16, 'Pathology', 'H. pylori increases risk of?', 'Gastric adenocarcinoma and MALT lymphoma', ['Esophageal SCC', 'Colon cancer', 'Pancreatic cancer'], 'Chronic gastritis.'),
  Q(17, 'Pathology', 'Commonest site of intussusception in children?', 'Ileocecal junction', ['Jejunum', 'Sigmoid', 'Duodenum'], 'Currant jelly stool.'),
  Q(19, 'Pathology', 'Colon carpeted with hundreds of polyps. Management?', 'Prophylactic total colectomy', ['Colonoscopy every 5 years', 'Aspirin only', 'Polypectomy'], 'FAP becomes cancer.'),
  Q(20, 'Pathology', 'Carcinoid syndrome urine marker?', '5-HIAA', ['VMA', 'Metanephrine', 'HVA'], 'Serotonin metabolite.'),
  Q(21, 'Biochemistry & Genetics', 'Cat-like cry. Chromosome?', '5p deletion', ['4p deletion', '22q11 deletion', '7q deletion'], 'Cri-du-chat.'),
  Q(22, 'Pharmacology', 'PPIs bind the H+/K+ ATPase by?', 'Covalent (disulfide) bond', ['Hydrogen bond', 'Van der Waals', 'Ionic bond'], 'Irreversible. (The writer guessed hydrogen bond.)'),
  Q(23, 'Pharmacology', 'Cimetidine interaction mechanism?', 'Inhibits cytochrome P450', ['Induces P450', 'Blocks absorption', 'Renal competition only'], 'Raises other drug levels.'),
  Q(24, 'Pharmacology', 'Before infliximab, screen for?', 'Latent TB', ['HIV', 'HCV', 'Syphilis'], 'TNF keeps granulomas.'),
  Q(25, 'Pharmacology', 'Sumatriptan is an agonist at?', '5-HT1B/1D', ['5-HT3', '5-HT2A', 'D2'], '(The note said 5-HT3; that is ondansetron’s target, as an antagonist.)'),
  Q(27, 'Biochemistry & Genetics', 'Porphyrin synthesis starts from glycine and?', 'Succinyl-CoA', ['Acetyl-CoA', 'Malonyl-CoA', 'Citrate'], 'ALA synthase.'),
  Q(28, 'Pathology', 'Glanzmann thrombasthenia defect?', 'GpIIb/IIIa (aggregation)', ['GpIb (adhesion)', 'vWF', 'Factor VIII'], 'No fibrinogen bridging.'),
  Q(29, 'Pathology', 'Bernard–Soulier defect?', 'GpIb (adhesion), large platelets', ['GpIIb/IIIa', 'ADP receptor', 'COX'], 'Low count, giant platelets.'),
  Q(30, 'Pharmacology', 'Clopidogrel mechanism?', 'Irreversible P2Y12 ADP receptor block', ['COX inhibition', 'GpIIb/IIIa block', 'PDE inhibition'], 'Prodrug.'),
  Q(31, 'Pharmacology', 'Abciximab prevents?', 'Fibrinogen binding to GpIIb/IIIa', ['ADP binding', 'Thromboxane synthesis', 'Thrombin generation'], 'Final common pathway.'),
  Q(32, 'Pharmacology', 'Mesna prevents?', 'Hemorrhagic cystitis from cyclophosphamide', ['Cardiotoxicity', 'Nephrotoxicity from cisplatin', 'Pulmonary fibrosis'], 'Binds acrolein.'),
  Q(34, 'Anatomy', 'Ulnar nerve motor loss?', 'Finger abduction and adduction', ['Thumb opposition', 'Wrist extension', 'Elbow flexion'], 'Interossei.'),
  Q(35, 'Anatomy', 'Obturator nerve deficit?', 'Thigh adduction', ['Knee extension', 'Hip flexion', 'Foot dorsiflexion'], 'Pelvic surgery.'),
  Q(36, 'Anatomy', 'Common peroneal nerve injury?', 'Foot drop and eversion loss', ['Loss of plantarflexion', 'Loss of knee extension', 'Loss of hip abduction'], 'Fibular neck.'),
  Q(37, 'Pharmacology', 'Furosemide mechanism?', 'Inhibits Na-K-2Cl in thick ascending limb', ['Inhibits NaCl in DCT', 'Blocks ENaC', 'Carbonic anhydrase inhibition'], 'Loop diuretic.'),
  Q(38, 'Pathology', 'Young man with back stiffness better with exercise, HLA-B27. Diagnosis?', 'Ankylosing spondylitis', ['Disc herniation', 'RA', 'Osteoarthritis'], 'Sacroiliitis.'),
  Q(39, 'Pharmacology', 'Temporal arteritis with high ESR. Treat?', 'High-dose prednisone immediately', ['NSAIDs', 'Methotrexate first', 'Wait for biopsy'], 'Prevent blindness.'),
  Q(40, 'Pharmacology', 'Osteoarthritis drug with less GI bleeding?', 'Celecoxib (COX-2 inhibitor)', ['Aspirin', 'Methotrexate', 'Prednisone'], 'Spares COX-1.'),
  Q(41, 'Anatomy', 'Thalamic relay for hearing?', 'Medial geniculate nucleus', ['Lateral geniculate nucleus', 'VPL', 'VPM'], 'MGN = music.'),
  Q(43, 'Anatomy', 'Alcoholic with anterograde amnesia. Lesion?', 'Mammillary bodies', ['Hippocampus only', 'Amygdala', 'Caudate'], 'Wernicke–Korsakoff.'),
  Q(44, 'Biochemistry & Genetics', 'Ehlers–Danlos (dermatosparaxis) defect?', 'Procollagen peptide cleavage outside the cell', ['Hydroxylation', 'Glycosylation', 'Triple helix formation'], 'Collagen fibrils malformed.'),
  Q(46, 'Pathology', 'Hit by a ball, lucid interval, then collapse. Vessel?', 'Middle meningeal artery', ['Bridging veins', 'Basilar artery', 'Charcot–Bouchard aneurysm'], 'Epidural hematoma.'),
  Q(49, 'Microbiology', 'Which kills prions?', 'Autoclaving with NaOH (extended)', ['Alcohol', 'Standard boiling', 'UV light'], 'Prions resist standard methods.'),
  Q(52, 'Behavioral Science', 'Older patient with UTI becomes acutely confused. Diagnosis?', 'Delirium', ['Dementia', 'Depression', 'Psychosis'], 'Fluctuating attention.'),
  Q(53, 'Physiology', 'Inhibin inhibits?', 'FSH', ['LH', 'GnRH directly', 'Prolactin'], 'Sertoli/granulosa cells.'),
  Q(55, 'Physiology', 'Alveolar gas equation?', 'PAO2 = PIO2 − PaCO2/0.8', ['PAO2 = PIO2 + PaCO2', 'PAO2 = PaO2 × 0.8', 'PAO2 = 760 − PaCO2'], 'R = 0.8.'),
  Q(56, 'Microbiology', 'Diarrhea after drinking stream water. Parasite appearance?', 'Pear-shaped flagellated trophozoites (Giardia)', ['Banana gametocytes', 'Acid-fast oocysts', 'Hooked worm'], 'Oval cysts too.'),
  Q(57, 'Microbiology', 'Painful genital ulcer; organism grows on chocolate agar. Organism?', 'Haemophilus ducreyi', ['Treponema', 'HSV', 'Klebsiella granulomatis'], 'Chancroid.'),
  Q(60, 'Pathology', 'Prostate cancer spinal metastases are?', 'Osteoblastic', ['Osteolytic', 'Mixed', 'Cystic'], 'Sclerotic.'),
  Q(62, 'Microbiology', 'EBV-associated cancer in Southeast Asia?', 'Nasopharyngeal carcinoma', ['Kaposi', 'Hepatoma', 'Cervical'], 'Also Burkitt.'),
  Q(63, 'Anatomy', 'Squeezed nasal papule, then orbital swelling and proptosis. Spread to?', 'Cavernous sinus', ['Sigmoid sinus', 'Sagittal sinus', 'Maxillary sinus'], 'Danger triangle.'),
  Q(65, 'Pharmacology', 'Acyclovir resistance?', 'Mutated viral thymidine kinase', ['DNA polymerase overexpression', 'Neuraminidase', 'Reverse transcriptase'], 'No activation.'),
  Q(66, 'Pharmacology', 'Colchicine mechanism?', 'Binds tubulin, blocks microtubule polymerization', ['Xanthine oxidase', 'Uricosuric', 'COX inhibition'], 'Neutrophil function.'),
  Q(67, 'Pathology', 'Commonest and most severe lupus nephritis?', 'Diffuse proliferative', ['Focal segmental', 'Minimal change', 'Membranous'], 'Wire loops.'),
  Q(70, 'Physiology', 'Calcium–calmodulin triggers?', 'Smooth muscle contraction (MLCK)', ['Skeletal muscle via troponin', 'Glycogen synthesis', 'Gene transcription'], 'Smooth muscle.'),
  Q(71, 'Pharmacology', 'Office workers with SLUDGE/DUMBELS symptoms. Cause?', 'Organophosphate poisoning', ['Anthrax', 'Botulism', 'Cyanide'], 'Cholinergic excess. (The writer chose anthrax.)'),
  Q(72, 'Pharmacology', 'Drug acting at G2/M by stabilizing microtubules?', 'Paclitaxel (taxane)', ['Vincristine', 'Etoposide', 'Methotrexate'], 'M-phase.'),
  Q(73, 'Pharmacology', 'Post-MI drug lowering myocardial O2 demand and mortality?', 'β-blocker', ['Nitrate', 'Digoxin', 'Nifedipine'], 'Less work.'),
  Q(74, 'Immunology', 'Neutrophil chemotactic factors?', 'LTB4 and IL-8', ['IL-4', 'IL-10', 'IFN-γ'], 'Also C5a.'),
  Q(75, 'Physiology', 'Fick cardiac output?', 'O2 consumption / (arterial − venous O2 content)', ['Stroke volume / heart rate', 'MAP × TPR', 'VO2 × (a − v)'], 'Fick principle.'),
  Q(76, 'Pathology', 'Loss of consciousness, tonic then clonic movements, postictal state. Seizure?', 'Generalized tonic–clonic', ['Complex partial', 'Absence', 'Simple partial'], 'Postictal confusion.'),
  Q(77, 'Pathology', 'Pearly nose papule with central ulcer and palisading. Diagnosis?', 'Basal cell carcinoma', ['SCC', 'Melanoma', 'Keratoacanthoma'], 'Palisading nuclei.'),
  Q(78, 'Pathology', 'Auer rods in blasts. Diagnosis?', 'AML', ['ALL', 'CLL', 'CML'], 'Myeloid.'),
  Q(79, 'Behavioral Science', '14-year-old with falling grades, wide-based gait and memory loss. Substance?', 'Inhalants (glue)', ['Alcohol', 'Cannabis', 'LSD'], 'Toluene cerebellar damage.'),
  Q(80, 'Pathology', 'Bronze skin and liver disease; brother affected. Diagnosis?', 'Hereditary hemochromatosis', ['Wilson', 'α1-antitrypsin', 'Gaucher'], 'HFE.'),
  Q(82, 'Pathology', 'Iron deficiency: TIBC and ferritin?', 'TIBC ↑, ferritin ↓', ['TIBC ↓, ferritin ↑', 'Both ↑', 'Both ↓'], 'Low stores.'),
  Q(83, 'Pathology', 'CD1a+ cells with Birbeck granules?', 'Langerhans cell histiocytosis', ['Hodgkin', 'Sarcoid', 'Mast cell disease'], 'S-100+.'),
  Q(85, 'Pharmacology', 'Bilateral gynecomastia in man on cardiac drug?', 'Digoxin', ['Metoprolol', 'Amlodipine', 'Lisinopril'], 'Also spironolactone.'),
  Q(87, 'Anatomy', 'Swelling anterior to patella. Structure?', 'Prepatellar bursa', ['Popliteal fossa', 'Suprapatellar pouch', 'Patellar tendon'], 'Housemaid knee.'),
  Q(88, 'Anatomy', 'Bicornuate uterus from?', 'Incomplete fusion of paramesonephric ducts', ['Mesonephric duct failure', 'Urogenital sinus', 'Gubernaculum'], 'Müllerian.'),
  Q(89, 'Biochemistry & Genetics', 'Cyclopia occurs with?', 'Holoprosencephaly (Sonic hedgehog)', ['Anencephaly', 'Dandy–Walker', 'Arnold–Chiari'], 'Midline defect.'),
  Q(91, 'Pharmacology', 'Tetracycline in pregnancy affects?', 'Fetal teeth and bone', ['Heart', 'Kidneys', 'Hearing'], 'Calcium chelation.'),
  Q(92, 'Anatomy', 'Newborn with bowel in the chest and respiratory distress. Failure of?', 'Pleuroperitoneal membranes', ['Septum transversum', 'Esophageal mesentery', 'Body wall'], 'Left posterolateral hernia.'),
  Q(94, 'Pathology', 'Down syndrome commonest heart defect?', 'Endocardial cushion (AV septal) defect', ['ToF', 'Coarctation', 'TGA'], 'ASD + VSD.'),
  Q(95, 'Microbiology', 'Child with ringed scalp lesion after kitten contact. Organism?', 'Microsporum canis', ['Trichophyton tonsurans', 'Candida', 'Malassezia'], 'Fluoresces.'),
  Q(99, 'Microbiology', 'Leg lymphedema in an Indonesian man. Parasite?', 'Wuchereria bancrofti', ['Onchocerca', 'Loa loa', 'Strongyloides'], 'Mosquito.'),
  Q(100, 'Microbiology', 'Pig farmer risk?', 'Taenia solium (cysticercosis)', ['Echinococcus', 'Taenia saginata', 'Toxocara'], 'Undercooked pork / feces.'),
  Q(101, 'Microbiology', 'Child with laryngeal papillomas. Virus?', 'HPV 6 and 11', ['HSV-2', 'EBV', 'Adenovirus'], 'Vertical transmission. (The writer chose HSV-2.)'),
  Q(102, 'Microbiology', 'Young adult with posterior cervical nodes and atypical lymphocytes. Virus?', 'EBV', ['CMV', 'HIV', 'Toxo'], 'Mono.'),
  Q(104, 'Microbiology', 'BPH with UTI from a urease-positive organism. Bug?', 'Proteus mirabilis', ['E. coli', 'Enterococcus', 'Klebsiella'], 'Struvite.'),
  Q(106, 'Pathology', 'BPH with thick bladder wall. What else may enlarge?', 'Ureters (hydroureter) and kidneys', ['Urethra distal', 'Seminal vesicles', 'Testes'], 'Back-pressure.'),
  Q(107, 'Pharmacology', 'G6PD patient with hemolysis after an antibiotic?', 'Sulfamethoxazole', ['Penicillin', 'Azithromycin', 'Ceftriaxone'], 'Oxidant.'),
  Q(108, 'Biochemistry & Genetics', 'Sun-exposed collar rash. Deficiency?', 'Niacin', ['Thiamine', 'Riboflavin', 'Vitamin C'], 'Casal necklace.'),
  Q(109, 'Anatomy', 'Esophageal varices: portal-side vein?', 'Left gastric vein', ['Azygos', 'Short gastric', 'Splenic'], 'Portosystemic anastomosis.'),
  Q(112, 'Biochemistry & Genetics', 'Neonatal RDS: deficient?', 'Dipalmitoylphosphatidylcholine', ['Phosphatidylserine', 'PIP2', 'Sphingomyelin'], 'Type II pneumocytes.'),
  Q(113, 'Immunology', 'Recurrent Neisseria infections. Why (besides complement)?', 'Antigenic variation of pili', ['Capsule only', 'IgA protease only', 'Exotoxin'], 'No lasting immunity.'),
  Q(114, 'Immunology', 'Hypersensitivity type of RA and serum sickness?', 'Type III (immune complex)', ['Type I', 'Type II', 'Type IV'], 'Complexes deposit.'),
  Q(116, 'Immunology', 'Rash 5 days after poison ivy. Mediator?', 'T cells (type IV)', ['IgE', 'IgG', 'Complement'], 'Contact dermatitis.'),
  Q(118, 'Behavioral Science', 'Depression refractory to every drug class over 25 years. Next?', 'Electroconvulsive therapy', ['Add another SSRI', 'Psychotherapy alone', 'Lithium again'], 'Refractory depression.'),
  Q(122, 'Pathology', 'Anterior spinal artery occlusion spares?', 'Dorsal columns', ['Corticospinal tracts', 'Spinothalamic tracts', 'Anterior horns'], 'Proprioception intact.'),
  Q(123, 'Biochemistry & Genetics', 'Glucocerebrosidase deficiency accumulates?', 'Glucocerebroside in macrophages', ['Sphingomyelin', 'GM2', 'Sulfatide'], 'Gaucher.'),
  Q(124, 'Biochemistry & Genetics', 'I-cell disease: lysosomal enzymes go?', 'Secreted outside the cell', ['Retained in lysosomes', 'Stuck in ER', 'Degraded in proteasome'], 'No M6P tag.'),
  Q(126, 'Pathology', 'Bcl-2 overexpression causes?', 'Less apoptosis', ['More apoptosis', 'Necrosis', 'Cell cycle arrest'], 'Follicular lymphoma.'),
  Q(127, 'Biochemistry & Genetics', 'Cori disease (type III) enzyme?', 'Debranching enzyme', ['Branching enzyme', 'Glucose-6-phosphatase', 'Phosphorylase'], 'Limit dextrins.'),
  Q(130, 'Biochemistry & Genetics', 'Achondroplasia mutation?', 'FGFR3 (activating)', ['COL1A1', 'Fibrillin', 'SHOX'], 'Autosomal dominant.'),
  Q(131, 'Pharmacology', 'Switching SSRI to MAOI: avoid?', 'Starting MAOI within the washout (serotonin syndrome)', ['Tyramine only', 'Grapefruit', 'Alcohol only'], 'Wait 2–5 weeks.'),
  Q(133, 'Biochemistry & Genetics', 'Maple syrup urine disease: elevated?', 'Branched-chain amino acids (leucine, isoleucine, valine)', ['Phenylalanine', 'Homocysteine', 'Tyrosine'], 'Branched-chain dehydrogenase.'),
  Q(135, 'Pathology', 'Tumor after recent pregnancy, high hCG, no villi. Cell type?', 'Syncytiotrophoblast and cytotrophoblast', ['Germ cell', 'Stromal', 'Decidual'], 'Choriocarcinoma.'),
  Q(136, 'Anatomy', 'Ileum connected to umbilicus at laparotomy. Remnant?', 'Vitelline duct', ['Urachus', 'Allantois', 'Ductus venosus'], 'Omphalomesenteric.'),
  Q(137, 'Pathology', 'Ectopic tissue in Meckel diverticulum?', 'Gastric or pancreatic', ['Esophageal', 'Colonic', 'Hepatic'], 'Bleeding.'),
  Q(138, 'Pharmacology', 'Nystatin mechanism?', 'Binds ergosterol forming pores', ['Inhibits ergosterol synthesis', 'Inhibits glucan', 'Blocks microtubules'], 'Topical polyene.'),
  Q(139, 'Immunology', 'Interferon-α mechanism?', 'Induces antiviral proteins (RNase L, PKR)', ['Blocks viral entry', 'Lyses cells', 'Neutralizes virus'], 'Paracrine.'),
  Q(140, 'Immunology', 'Without MHC II, which cells fail?', 'CD4 T cells', ['CD8 T cells', 'NK cells', 'Neutrophils'], 'Bare lymphocyte.'),
  Q(141, 'Immunology', 'Recurrent infections with high IgM, low IgG and absent IgA. Diagnosis?', 'Hyper-IgM syndrome (CD40L defect)', ['CVID', 'Bruton', 'IgA deficiency'], 'No class switching. (The writer chose CVID.)'),
  Q(142, 'Pathology', 'Retinoblastoma survivor gets osteosarcoma. Why?', 'Germline loss of the Rb tumor suppressor', ['Oncogene activation', 'Radiation alone', 'Viral cause'], 'Two-hit.'),
  Q(145, 'Physiology', 'Ejaculation is mediated by?', 'Sympathetic nerves (hypogastric)', ['Parasympathetic pelvic splanchnics', 'Pudendal only', 'Vagus'], 'Point and shoot.'),
  Q(146, 'Physiology', 'Main form of CO2 transport?', 'Bicarbonate', ['Carbaminohemoglobin', 'Dissolved', 'Carbonic acid'], '~70%.'),
  Q(147, 'Biochemistry & Genetics', 'Ataxia-telangiectasia: avoid?', 'Radiation', ['Antibiotics', 'Vaccines', 'Steroids'], 'DNA repair defect.'),
  Q(154, 'Physiology', 'Pregnancy hormone limiting milk secretion before birth?', 'Progesterone (and estrogen)', ['Oxytocin', 'Prolactin', 'Dopamine'], 'Withdrawal starts lactation.'),
  Q(155, 'Anatomy', 'Posterior communicating artery aneurysm compresses?', 'CN III (blown pupil)', ['CN IV', 'CN VI', 'Optic chiasm'], 'Down and out.'),
  Q(157, 'Pathology', 'First cells in acute inflammation?', 'Neutrophils', ['Macrophages', 'Lymphocytes', 'Eosinophils'], 'Then macrophages.'),
  Q(158, 'Pathology', 'Myasthenia gravis association?', 'Thymoma/thymic hyperplasia', ['Small cell lung cancer', 'Lymphoma', 'Hepatoma'], 'Thymectomy.'),
];
