/**
 * Past Step 1 · Recall set 9 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (about 140 recalls, partly in Nepali), from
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

export const RECALL_SET_9 = [
  Q(1, 'Pathology', 'Burning pain after a stroke. Lesion on CT?', 'Thalamus', ['Putamen', 'Pons', 'Cerebellum'], 'Thalamic pain syndrome (Dejerine-Roussy).'),
  { ...Q(2, 'Pathology', 'Pinpoint telangiectasias on the lips and frequent nosebleeds. Look for?', 'AV malformations', ['Polyps', 'Cysts', 'Aneurysms only'], 'HHT.'), img: IMG + 'x09-2.jpg', imgAlt: 'Lower lip' },
  Q(3, 'Pathology', 'Pseudopolyps in ulcerative colitis are?', 'Regenerating mucosa between ulcers (non-neoplastic)', ['Adenomas', 'Hamartomas', 'Carcinoma'], 'Repeated injury and healing.'),
  Q(4, 'Behavioral Science', 'Absolute risk reduction 0.0012. NNT?', 'About 833', ['12', '120', '8,333'], '1 ÷ ARR.'),
  Q(5, 'Biochemistry & Genetics', 'A recessive disease affects 1 in 10,000. Carrier frequency?', '1 in 50', ['1 in 100', '1 in 25', '1 in 5,000'], 'q = 1/100, carriers 2pq.'),
  Q(6, 'Pharmacology', 'Opioid withdrawal; no opioid choices. Treatment?', 'Clonidine', ['Naloxone', 'Haloperidol', 'Propranolol'], 'α2 agonist.'),
  Q(7, 'Behavioral Science', 'Deep brain stimulation for resistant depression targets?', 'Subgenual cingulate gyrus', ['Hippocampus', 'Amygdala', 'Putamen'], 'Area 25.'),
  Q(9, 'Physiology', 'Which nephron segment is impermeable to water?', 'Thick ascending limb', ['Descending limb', 'Collecting duct', 'Proximal tubule'], 'Diluting segment.'),
  Q(10, 'Pharmacology', 'Drug that best heals a gastric ulcer?', 'Proton pump inhibitor', ['Antacid', 'H1 blocker', 'Misoprostol alone'], 'Acid suppression.'),
  Q(11, 'Physiology', 'Boy-girl twins. Membranes?', 'Dichorionic diamniotic', ['Monochorionic diamniotic', 'Monochorionic monoamniotic', 'Conjoined'], 'Dizygotic.'),
  Q(13, 'Pathology', 'Girl with regression and slowing head growth. Diagnosis?', 'Rett syndrome', ['Autism', 'Angelman', 'Prader-Willi'], 'MECP2.'),
  Q(14, 'Anatomy', 'Pleural fluid with triglycerides above 1000. Injured?', 'Thoracic duct', ['Azygos', 'Esophagus', 'Pulmonary vein'], 'Chylothorax.'),
  Q(15, 'Pharmacology', 'Drug to avoid in pregnancy?', 'Isotretinoin', ['Penicillin', 'Insulin', 'Methyldopa'], 'Teratogen.'),
  Q(17, 'Pathology', 'Most teratogen-sensitive period?', 'Weeks 3–8 (organogenesis)', ['Weeks 0–2', 'Weeks 12–20', 'Third trimester'], 'Before: all or none.'),
  Q(19, 'Pathology', 'Sézary syndrome affects?', 'CD4 T cells', ['B cells', 'Monocytes', 'NK cells'], 'Cutaneous T-cell lymphoma.'),
  Q(20, 'Biochemistry & Genetics', 'An enhancer is?', 'A DNA sequence that raises transcription, can be far from the gene', ['A promoter element', 'An RNA', 'A protein'], 'Binds activators.'),
  Q(22, 'Anatomy', 'A cyst between umbilicus and bladder dome comes from?', 'Allantois (urachus)', ['Vitelline duct', 'Cloaca', 'Mesonephric duct'], 'Urachal cyst.'),
  Q(24, 'Anatomy', 'Inferior parathyroids come from?', 'Third pharyngeal pouch', ['Fourth pouch', 'Second pouch', 'First arch'], 'With thymus.'),
  Q(25, 'Immunology', 'Henoch-Schönlein purpura mechanism?', 'IgA immune complexes in small vessels', ['IgG against platelets', 'ANCA', 'T cells'], 'Palpable purpura.'),
  Q(27, 'Pathology', 'A mural thrombus after MI consists mostly of?', 'Fibrin and platelets with lines of Zahn', ['Red cells only', 'Calcium', 'Bacteria'], 'Formed in flowing blood.'),
  Q(29, 'Physiology', 'Why does nerve-released norepinephrine act faster than adrenal epinephrine?', 'Epinephrine must circulate to the target', ['It binds better', 'It is made faster', 'Different receptors'], 'Local release.'),
  Q(30, 'Pathology', 'Breathlessness and an S3 two weeks after delivery. Diagnosis?', 'Peripartum dilated cardiomyopathy', ['Hypertrophic', 'PE', 'Mitral stenosis'], 'Systolic failure.'),
  Q(31, 'Physiology', 'Heart failure: renin, ANP, aldosterone?', 'All increase', ['All decrease', 'ANP decreases', 'Renin decreases'], 'Neurohormonal.'),
  Q(32, 'Physiology', 'Prolonged vomiting raises urinary loss of?', 'Potassium', ['Chloride', 'Sodium only', 'Acid'], 'Aldosterone and bicarbonate.'),
  Q(34, 'Pathology', 'Phyllodes tumor contains?', 'Epithelium and overgrown stroma', ['Glands only', 'Fat only', 'Lymphocytes'], 'Leaf-like.'),
  Q(35, 'Immunology', 'How does tattoo ink reach a lymph node?', 'Carried by macrophages', ['In blood', 'By diffusion', 'In nerves'], 'Phagocytes.'),
  Q(36, 'Pathology', 'Main mediator of immediate vasodilation in acute inflammation?', 'Histamine', ['IL-1', 'TNF', 'Leukotriene B4'], 'Mast cells.'),
  Q(37, 'Anatomy', 'Anterograde amnesia. Structure?', 'Hippocampus', ['Amygdala', 'Mammillary only', 'Thalamus'], 'New memories.'),
  Q(38, 'Pharmacology', 'Testicular cancer chemo, now hearing loss. Drug?', 'Cisplatin', ['Bleomycin', 'Etoposide', 'Vincristine'], 'Also nephrotoxic.'),
  Q(39, 'Pathology', 'HPV causes cervical cancer by?', 'E6 and E7 inactivating p53 and Rb', ['Activating RAS', 'Integrating near MYC only', 'Inflammation'], 'Tumor suppressors.'),
  Q(40, 'Biochemistry & Genetics', 'Angelman syndrome?', 'Maternal deletion; paternal copy silenced by imprinting', ['Paternal deletion', 'Trisomy', 'Repeat'], 'UBE3A.'),
  Q(41, 'Pathology', 'Infant of a diabetic mother may have?', 'Macrosomia', ['Neonatal hyperglycemia', 'Small size', 'Hypercalcemia'], 'Fetal insulin.'),
  Q(42, 'Biochemistry & Genetics', 'Fragile X mechanism?', 'CGG repeat expansion with FMR1 hypermethylation', ['Deletion', 'Point mutation', 'Imprinting'], 'Anticipation.'),
  Q(43, 'Pathology', 'Hypersegmented neutrophils in a homeless alcoholic. Cause?', 'Folate deficiency', ['B12 deficiency', 'Iron deficiency', 'Lead'], 'Normal methylmalonate.'),
  Q(44, 'Biochemistry & Genetics', 'Startle and cherry-red macula in an infant. Enzyme?', 'Hexosaminidase A', ['Glucocerebrosidase', 'Sphingomyelinase', 'Galactocerebrosidase'], 'Tay-Sachs.'),
  Q(45, 'Biochemistry & Genetics', 'Electrons passed straight to O2, bypassing ATP synthesis. Glycolysis and O2 use?', 'Both increase', ['Both decrease', 'Glycolysis down', 'O2 down'], 'Like uncoupling.'),
  Q(47, 'Pathology', 'Diabetic with blurred vision and a cloudy lens. Location?', 'Lens', ['Retina', 'Cornea', 'Optic nerve'], 'Cataract; sorbitol.'),
  Q(49, 'Biochemistry & Genetics', 'Hypoglycemia, high lactate and triglycerides, big liver. Enzyme?', 'Glucose-6-phosphatase', ['Phosphorylase', 'Debranching enzyme', 'Acid maltase'], 'Von Gierke.'),
  Q(52, 'Pharmacology', 'Diet and exercise not enough for type 2 diabetes. Drug that blocks liver glucose output?', 'Metformin', ['Glyburide', 'Insulin', 'Acarbose'], 'First line.'),
  Q(55, 'Immunology', 'B-cell class switching needs?', 'CD40 with CD40L', ['B7 with CD28', 'MHC I', 'CD3'], 'Hyper-IgM.'),
  Q(56, 'Physiology', 'Fever is caused by?', 'Cytokines from macrophages (IL-1, TNF)', ['Histamine', 'Complement', 'IgE'], 'PGE2.'),
  Q(57, 'Pathology', 'Newborn with a hip click on Ortolani and Barlow. Diagnosis?', 'Developmental dysplasia of the hip', ['Perthes', 'SCFE', 'Fracture'], 'Ultrasound.'),
  Q(58, 'Pathology', 'ST elevation in II, III and aVF but not lead I. Diagnosis?', 'Inferior MI', ['Pericarditis', 'Anterior MI', 'Normal'], 'Pericarditis is diffuse.'),
  Q(59, 'Pathology', 'Diabetic with palm nodules and finger contracture. Diagnosis?', 'Dupuytren contracture', ['Trigger finger', 'Ganglion', 'RA'], 'Palmar fascia.'),
  Q(60, 'Pharmacology', 'ANA positive after a blood pressure drug. Which?', 'Hydralazine', ['Lisinopril', 'Amlodipine', 'HCTZ'], 'Drug lupus.'),
  Q(61, 'Microbiology', 'Typhoid fever. Predisposing exposure?', 'Crowded shelter (fecal-oral)', ['Pet turtle', 'Ticks', 'Bats'], 'Human reservoir; turtles carry non-typhoid Salmonella.'),
  Q(62, 'Anatomy', 'Straddle injury with urine leaking into the anterior abdominal wall. Part?', 'Bulbar (spongy) urethra', ['Membranous', 'Prostatic', 'Bladder'], 'Under Scarpa fascia.'),
  Q(63, 'Anatomy', 'Addison disease responds to cortisol. Site and origin?', 'Adrenal cortex; mesoderm', ['Medulla; neural crest', 'Cortex; ectoderm', 'Medulla; mesoderm'], 'Cortex from mesoderm.'),
  Q(64, 'Pathology', 'Stomach tumor positive for smooth muscle actin, malignant. Diagnosis?', 'Leiomyosarcoma', ['GIST', 'Adenocarcinoma', 'Lymphoma'], 'GIST is c-KIT.'),
  Q(65, 'Pathology', 'AIDS patient is at risk later of?', 'Non-Hodgkin lymphoma', ['Hodgkin only', 'Leukemia', 'Myeloma'], 'Primary CNS lymphoma.'),
  Q(66, 'Immunology', 'Rabies immunoglobulin works by?', 'Neutralizing virus', ['Opsonization', 'Complement lysis', 'ADCC'], 'Blocks entry.'),
  Q(67, 'Microbiology', 'Furuncle organism?', 'S aureus', ['Strep pyogenes', 'Pseudomonas', 'Candida'], 'Hair follicle.'),
  Q(71, 'Microbiology', 'Bloody diarrhea; organism grows at 42 °C. Which?', 'Campylobacter jejuni', ['Shigella', 'Salmonella', 'E coli'], 'Comma shaped.'),
  Q(72, 'Microbiology', 'Many partners and generalized lymphadenopathy with epitrochlear nodes. Diagnosis?', 'Secondary syphilis', ['HIV', 'EBV', 'Toxoplasmosis'], 'Epitrochlear is classic.'),
  Q(73, 'Pathology', 'Vaginal yeast infection in a woman with diabetes. Predisposing factor?', 'Diabetes', ['IUD', 'Alcohol', 'Age'], 'Glucose.'),
  Q(74, 'Pathology', 'A rash that starts with one herald patch. Diagnosis?', 'Pityriasis rosea', ['Tinea versicolor', 'Psoriasis', 'Syphilis'], 'Christmas tree.'),
  Q(76, 'Microbiology', 'Malaria with ring forms and relapses. Species?', 'P vivax', ['P falciparum', 'P malariae', 'P knowlesi'], 'Hypnozoites; Schüffner dots.'),
  Q(77, 'Microbiology', 'Large roundworm. Transmission?', 'Eggs in soil (fecal-oral)', ['Mosquito', 'Skin', 'Raw fish'], 'Ascaris.'),
  Q(79, 'Microbiology', 'Intermediate host of Schistosoma?', 'Snail', ['Mosquito', 'Fly', 'Pig'], 'Cercariae.'),
  Q(81, 'Microbiology', 'High fever, then rash as fever breaks in an infant. Virus family?', 'Herpesvirus (HHV-6)', ['Parvovirus', 'Paramyxovirus', 'Togavirus'], 'Roseola.'),
  Q(83, 'Pharmacology', 'Tinea capitis treatment?', 'Oral terbinafine (or griseofulvin)', ['Topical nystatin', 'Fluconazole cream', 'Amphotericin'], 'Oral needed.'),
  Q(84, 'Physiology', 'Pain after injury is mediated by?', 'Bradykinin', ['Histamine only', 'Serotonin only', 'IL-10'], 'With PGE2.'),
  Q(85, 'Pathology', 'Hilar nodes and noncaseating granulomas, no work exposure. Diagnosis?', 'Sarcoidosis', ['Berylliosis', 'TB', 'Silicosis'], 'High ACE.'),
  Q(86, 'Pathology', 'Small cell lung cancer cells come from?', 'Neuroendocrine (Kulchitsky) cells', ['Squamous cells', 'Glandular cells', 'Pleura'], 'Chromogranin.'),
  Q(87, 'Pharmacology', 'Drug with zero-order elimination. Key point?', 'Small dose increases can cause toxicity', ['Constant half-life', 'Fast steady state', 'No accumulation'], 'Phenytoin, alcohol.'),
  Q(88, 'Pharmacology', 'In osteoporosis with high risk, which is wrong to give long term as continuous therapy?', 'Continuous high PTH', ['Calcium', 'Alendronate', 'Vitamin D'], 'Intermittent teriparatide builds bone; continuous PTH resorbs it.'),
  Q(89, 'Pharmacology', 'Side effect of rivastigmine?', 'Bradycardia', ['Tachycardia', 'Dry mouth', 'Constipation'], 'Cholinergic.'),
  Q(90, 'Pharmacology', 'Child of an artist poisoned and treated with dimercaprol. Metal?', 'Arsenic', ['Iron', 'Copper', 'Lithium'], 'Or lead, mercury.'),
  Q(91, 'Pharmacology', 'Antipsychotic levels rise with grapefruit juice. Enzyme?', 'CYP3A4', ['CYP2D6', 'CYP1A2', 'CYP2E1'], 'Inhibited.'),
  Q(93, 'Pharmacology', 'Long-term methotrexate: monitor?', 'Liver function tests', ['Thyroid tests', 'Lipids', 'Uric acid'], 'Hepatotoxicity.'),
  Q(94, 'Behavioral Science', 'To find the test cutoff with fewest false results, use?', 'A ROC curve', ['Raise sensitivity', 'Raise specificity', 'Bigger sample'], 'Trade-off.'),
  Q(95, 'Behavioral Science', 'Compare people with and without a disease for past exposures. Design?', 'Case-control', ['Cohort', 'Cross-sectional', 'RCT'], 'Odds ratio.'),
  Q(96, 'Behavioral Science', 'Reports of 3–4 rare cases from different hospitals. Type?', 'Case series', ['Case-control', 'Cohort', 'Meta-analysis'], 'Descriptive.'),
  Q(98, 'Behavioral Science', 'Using P < 0.01 instead of 0.05 lowers?', 'Type I (alpha) error', ['Type II error', 'Power', 'Sample size'], 'Raises beta.'),
  Q(99, 'Behavioral Science', 'Triage in an epidemic follows which principle?', 'Justice', ['Autonomy', 'Beneficence', 'Nonmaleficence'], 'Fair use of resources.'),
  Q(101, 'Pathology', 'Smoker with facial flushing, swelling and red upper body. Cause?', 'Mediastinal mass compressing the SVC', ['Superior sulcus tumor', 'Carcinoid', 'Polycythemia'], 'SVC syndrome.'),
  Q(102, 'Pathology', 'Twisting QRS around baseline on ECG. Diagnosis?', 'Torsades de pointes (polymorphic VT)', ['AF', 'Monomorphic VT', 'VF'], 'Magnesium.'),
  Q(104, 'Physiology', 'C6 cord transection: PCWP, CO, SVR?', 'All decrease', ['All increase', 'SVR up', 'CO up'], 'Neurogenic shock.'),
  Q(106, 'Pharmacology', 'Statins lower LDL mainly by?', 'Upregulating LDL receptors', ['Blocking absorption', 'Raising HDL', 'Blocking VLDL'], 'Less liver cholesterol.'),
  Q(107, 'Pharmacology', 'Class IA antiarrhythmic among the choices?', 'Disopyramide', ['Lidocaine', 'Flecainide', 'Sotalol'], 'Also quinidine, procainamide.'),
  Q(109, 'Pathology', 'Sheehan syndrome with hypotension and dizziness. Main cause?', 'Low ACTH (cortisol)', ['Low prolactin', 'Low TSH only', 'Low GH'], 'Adrenal insufficiency.'),
  Q(110, 'Pathology', 'Hyperparathyroidism and pituitary adenoma. Relatives risk?', 'Zollinger-Ellison syndrome (gastrinoma)', ['Pheochromocytoma', 'Medullary thyroid cancer', 'Neuromas'], 'MEN1.'),
  Q(111, 'Physiology', 'Infant with recurring hypoglycemia that responds to glucagon. Cause?', 'Excess insulin', ['Glycogen storage disease', 'Adrenal insufficiency', 'GH deficiency'], 'Glycogen stores intact.'),
  Q(113, 'Anatomy', 'Most GALT (Peyer patches) is in?', 'Ileum', ['Jejunum', 'Duodenum', 'Colon'], 'M cells.'),
  Q(114, 'Anatomy', 'Bleeding on the lesser curvature just below the cardia. Artery?', 'Left gastric', ['Right gastric', 'Short gastric', 'Gastroduodenal'], 'Celiac branch.'),
  Q(115, 'Physiology', 'First thing after an artery is pricked?', 'Vasoconstriction', ['vWF binds platelets', 'ADP receptor activation', 'Fibrin'], 'Reflex.'),
  Q(116, 'Anatomy', 'Congenital diaphragmatic hernia is a defect of?', 'Pleuroperitoneal membrane', ['Septum transversum', 'Esophageal mesentery', 'Body wall'], 'Left side.'),
  Q(117, 'Physiology', 'Creatinine rises after an ACE inhibitor. Why?', 'Efferent arteriole dilates, lowering glomerular pressure', ['Afferent constricts', 'Tubular damage', 'More creatinine made'], 'Less GFR.'),
  Q(118, 'Pharmacology', 'ACE inhibitors vs ARBs: which is much higher with ACE inhibitors?', 'Angiotensin I', ['Angiotensin II', 'Aldosterone', 'Renin only with ARB'], 'Conversion blocked.'),
  Q(119, 'Pathology', 'Granulomatosis with polyangiitis antibody?', 'c-ANCA (anti-PR3)', ['p-ANCA', 'ANA', 'Anti-GBM'], 'Lungs and kidney.'),
  Q(120, 'Pharmacology', 'Vomiting despite ondansetron and aprepitant. Add?', 'Dronabinol or olanzapine', ['Atropine', 'Naloxone', 'Morphine'], 'Refractory CINV.'),
  Q(121, 'Immunology', 'What keeps a TB granuloma going?', 'Th1 cells (IFN-γ), macrophage IL-12 and TNF-α', ['Th2 IL-4', 'IgE', 'Neutrophils'], 'TNF blockers reactivate TB.'),
  Q(122, 'Pathology', 'After a picnic: diarrhea, low platelets, schistocytes and kidney failure, no neuro signs. Diagnosis?', 'Hemolytic uremic syndrome', ['TTP', 'DIC', 'ITP'], 'Shiga toxin.'),
  Q(123, 'Immunology', 'Repeated gonococcal infections. Predisposing factor?', 'Terminal complement deficiency', ['IgA deficiency', 'CGD', 'T-cell defect'], 'MAC.'),
  Q(125, 'Pathology', 'All myeloid lines low in a farmer with fatigue. Likely?', 'Myelodysplastic syndrome', ['CML', 'CLL', 'ITP'], 'Benzene, pesticides.'),
  Q(126, 'Pharmacology', 't(9;22) leukemia. Drug?', 'Imatinib', ['ATRA', 'Rituximab', 'Hydroxyurea only'], 'BCR-ABL.'),
  Q(127, 'Pharmacology', 'After a coronary stent, add?', 'ADP (P2Y12) receptor inhibitor with aspirin', ['Warfarin', 'Heparin long term', 'Nitrate only'], 'Clopidogrel.'),
  Q(128, 'Anatomy', 'For a nerve biopsy without motor loss, take?', 'Sural nerve', ['Deep peroneal', 'Tibial', 'Sciatic'], 'Pure sensory.'),
  Q(129, 'Pathology', 'Proximal weakness that improves with use. Site of lesion?', 'Presynaptic calcium channels', ['Postsynaptic ACh receptors', 'Muscle fibers', 'Anterior horn'], 'Lambert-Eaton.'),
  Q(130, 'Pathology', 'Fever and rigidity under anesthesia. Mutation?', 'Ryanodine receptor (RYR1)', ['Na channel', 'Dystrophin', 'Nicotinic receptor'], 'Dantrolene.'),
  Q(131, 'Physiology', 'Narcolepsy: sleep episodes begin with?', 'REM sleep', ['Stage 3', 'Stage 1 only', 'Alpha waves'], 'Hypocretin loss.'),
  Q(132, 'Pathology', 'Dilated pelvis and calyces with cortical thinning. Diagnosis?', 'Hydronephrosis', ['Polycystic kidney', 'Pyelonephritis', 'Renal cell carcinoma'], 'Obstruction.'),
  Q(133, 'Pathology', 'Hypertension, flank pain, hematuria and many cysts. Defect?', 'Polycystin-1 (PKD1)', ['Fibrocystin', 'VHL', 'WT1'], 'ADPKD.'),
  Q(134, 'Pathology', 'Long-term risk of retroviral gene therapy?', 'Leukemia (insertional mutagenesis)', ['Autoimmunity', 'Infection', 'Lymphoma only'], 'SCID gene therapy.'),
  Q(135, 'Pathology', 'Irregular bleeding with BMI 41. Cause?', 'Endometrial hyperplasia from anovulation and excess estrogen', ['Fibroids', 'Polyps', 'Coagulopathy'], 'Adipose aromatase.'),
  Q(136, 'Anatomy', 'A nasal polyp in the middle meatus most often comes from?', 'Maxillary sinus', ['Frontal sinus', 'Sphenoid sinus', 'Nasolacrimal duct'], 'Antrochoanal polyp.'),
  Q(137, 'Anatomy', 'Tracheoesophageal fistula repair risks?', 'Recurrent laryngeal nerve', ['Phrenic', 'Vagus trunk', 'Accessory'], 'Hoarseness.'),
  Q(138, 'Anatomy', 'Lymph from the glans penis goes to?', 'Deep inguinal nodes', ['Superficial inguinal', 'Internal iliac', 'Para-aortic'], 'Skin: superficial.'),
  Q(139, 'Pathology', 'Heavy periods with anemia and an irregular lumpy uterus. Diagnosis?', 'Leiomyomas', ['Endometrial cancer', 'Adenomyosis', 'Polyps'], 'Fibroids.'),
];
