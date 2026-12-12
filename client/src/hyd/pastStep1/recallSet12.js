/**
 * Past Step 1 · Recall set 12 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (about 115 short recalls, translated, often rough), from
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

export const RECALL_SET_12 = [
  Q(1, 'Biochemistry & Genetics', 'Transcription is turned on by which histone change?', 'Histone acetylation', ['Histone deacetylation', 'DNA methylation', 'Histone methylation always'], 'Loosens chromatin.'),
  Q(2, 'Physiology', 'Glucose crosses the placenta by?', 'Facilitated diffusion (GLUT1)', ['Active transport', 'Simple diffusion', 'Endocytosis'], 'Down a gradient.'),
  Q(3, 'Behavioral Science', 'Which defense is not typical of OCD?', 'Dissociation', ['Undoing', 'Isolation of affect', 'Reaction formation'], 'OCD: undoing, isolation, intellectualization, reaction formation.'),
  Q(4, 'Immunology', 'AIRE deficiency causes candidiasis and?', 'Hypoparathyroidism (and adrenal failure)', ['Hyperthyroidism', 'Diabetes insipidus', 'Pancreatitis'], 'APS-1.'),
  Q(5, 'Biochemistry & Genetics', 'Malonyl-CoA inhibits?', 'Carnitine acyltransferase I', ['Acetyl-CoA carboxylase', 'HMG-CoA reductase', 'Fatty acid synthase'], 'Stops β-oxidation while making fat.'),
  Q(6, 'Biochemistry & Genetics', 'Glycogen breakdown in muscle during exercise is driven by?', 'Epinephrine', ['Glucagon', 'Insulin', 'Cortisol'], 'Muscle lacks glucagon receptors.'),
  Q(7, 'Biochemistry & Genetics', 'Exercise cramps with a "second wind". Diagnosis?', 'McArdle disease', ['Pompe', 'Von Gierke', 'Cori'], 'Muscle phosphorylase.'),
  Q(8, 'Biochemistry & Genetics', 'Pompe disease lacks?', 'Acid α-glucosidase (acid maltase)', ['Glucose-6-phosphatase', 'Debranching enzyme', 'Branching enzyme'], 'Lysosomal.'),
  Q(9, 'Biochemistry & Genetics', 'Fabry disease leads to?', 'Renal failure (and painful neuropathy)', ['Liver failure', 'Cherry-red spot', 'Bone crises'], 'α-galactosidase A.'),
  Q(10, 'Biochemistry & Genetics', 'Retinitis pigmentosa with acanthocytes and fat malabsorption. Diagnosis?', 'Abetalipoproteinemia', ['Refsum', 'Alport', 'Wilson'], 'No apo B.'),
  Q(11, 'Immunology', 'T-cell negative selection occurs in?', 'Thymic medulla', ['Thymic cortex', 'Bone marrow', 'Lymph node'], 'AIRE.'),
  Q(12, 'Immunology', 'Leukocyte adhesion deficiency type 1 lacks?', 'CD18 (β2 integrin, LFA-1)', ['Selectin ligand', 'NADPH oxidase', 'LYST'], 'Delayed cord separation.'),
  Q(13, 'Pharmacology', 'Major side effect of cyclosporine?', 'Nephrotoxicity', ['Myelosuppression', 'Hypoglycemia', 'Lung fibrosis'], 'Also hypertension.'),
  Q(14, 'Microbiology', 'Neonatal conjunctivitis at 1 week (later than gonococcus). Organism?', 'Chlamydia trachomatis', ['N gonorrhoeae', 'S aureus', 'HSV'], 'Gonococcus at 2–5 days.'),
  Q(15, 'Microbiology', 'Broad-based budding yeast. Organism?', 'Blastomyces', ['Histoplasma', 'Coccidioides', 'Cryptococcus'], 'Great Lakes.'),
  Q(16, 'Pathology', 'Asthmatic with eosinophilia, high IgE and central bronchiectasis. Diagnosis?', 'Allergic bronchopulmonary aspergillosis', ['Aspergilloma', 'Invasive aspergillosis', 'Churg-Strauss'], 'Steroids, itraconazole.'),
  Q(17, 'Microbiology', 'Larvae in stool. Worm?', 'Strongyloides', ['Ascaris', 'Hookworm eggs', 'Enterobius'], 'Rhabditiform larvae.'),
  Q(18, 'Microbiology', 'HPV E7 inhibits?', 'Rb', ['p53', 'BRCA', 'APC'], 'E6 targets p53.'),
  Q(19, 'Microbiology', 'Barking cough and stridor in a toddler. Diagnosis?', 'Croup (parainfluenza)', ['Epiglottitis', 'Pertussis', 'Bronchiolitis'], 'Steeple sign.'),
  Q(20, 'Microbiology', 'Skin infection after swimming in warm sea water, worse with liver disease. Organism?', 'Vibrio vulnificus', ['V cholerae', 'Pseudomonas', 'Aeromonas'], 'Oysters too.'),
  Q(21, 'Pathology', 'Congenital rubella heart defect?', 'Patent ductus arteriosus', ['Coarctation', 'Tetralogy', 'Transposition'], 'Also cataracts, deafness.'),
  Q(22, 'Pharmacology', 'Disulfiram-like reaction can occur with which antibiotic class?', 'Some cephalosporins (cefotetan)', ['Penicillins', 'Macrolides', 'Fluoroquinolones'], 'Also metronidazole.'),
  Q(23, 'Microbiology', 'Resistance to chloramphenicol and aminoglycosides often uses?', 'Acetylation (modifying enzymes)', ['Efflux only', 'Altered PBP', 'Methylation of 23S'], 'Inactivate drug.'),
  Q(24, 'Pharmacology', 'Which drug can cause serotonin syndrome with an SSRI?', 'Tramadol', ['Haloperidol', 'Benztropine', 'Propranolol'], 'Also linezolid, MAOIs, triptans.'),
  Q(25, 'Pharmacology', 'Foscarnet side effects?', 'Low magnesium and calcium; nephrotoxicity', ['Hyperkalemia', 'Neutropenia only', 'Hepatitis'], 'Seizures.'),
  Q(26, 'Pharmacology', 'Echinocandins work by?', 'Blocking β-glucan synthesis', ['Binding ergosterol', 'Blocking ergosterol synthesis', 'Blocking microtubules'], 'Caspofungin.'),
  Q(27, 'Pharmacology', 'Alcohol elimination at a constant amount per hour is?', 'Zero-order kinetics', ['First-order kinetics', 'Flow-limited', 'Second order'], 'Saturated enzyme.'),
  Q(28, 'Pharmacology', 'M3 receptors signal through?', 'Gq', ['Gs', 'Gi', 'Ion channel'], 'IP3, Ca.'),
  Q(29, 'Pharmacology', 'Antiemetic that prolongs QT and may cause torsades?', 'Ondansetron', ['Metoclopramide', 'Dexamethasone', 'Aprepitant'], 'QT prolongation.'),
  Q(30, 'Pharmacology', 'SIADH can be caused by?', 'SSRIs (and carbamazepine)', ['Lithium', 'Demeclocycline', 'Furosemide'], 'Hyponatremia.'),
  Q(31, 'Pharmacology', 'Integrase inhibitor (raltegravir) side effect?', 'Raised CK', ['Pancreatitis', 'Lactic acidosis', 'Lipodystrophy'], 'Myopathy.'),
  Q(32, 'Behavioral Science', 'A 95% CI for relative risk that crosses 1 means?', 'Not statistically significant', ['Significant', 'Harmful', 'Protective'], 'Null value included.'),
  Q(33, 'Physiology', 'Delta wave on ECG is due to?', 'An accessory pathway (bundle of Kent)', ['AV block', 'Ischemia', 'Hyperkalemia'], 'WPW.'),
  Q(34, 'Pathology', 'Oxygen saturation is higher in RV than RA. Defect?', 'Ventricular septal defect', ['ASD', 'PDA', 'Tetralogy'], 'Step-up at the ventricle.'),
  Q(35, 'Pathology', 'Young woman with resistant hypertension and normal hormones. Cause?', 'Fibromuscular dysplasia', ['Conn', 'Cushing', 'Pheochromocytoma'], 'Renal artery.'),
  Q(36, 'Pharmacology', 'Antiarrhythmic that slows phase 0 the most without changing ERP?', 'Flecainide (class IC)', ['Ibutilide', 'Lidocaine', 'Quinidine'], 'Strong Na block.'),
  Q(37, 'Pharmacology', 'Sulfonylureas work by?', 'Closing K-ATP channels, depolarizing β cells', ['Opening K channels', 'Blocking Ca', 'Sensitizing tissues'], 'Insulin release.'),
  Q(38, 'Physiology', 'Growth hormone receptor signals through?', 'JAK/STAT', ['cAMP', 'IP3', 'Nuclear receptor'], 'Like prolactin.'),
  Q(39, 'Physiology', 'Metyrapone blocks?', '11β-hydroxylase (cortisol synthesis)', ['21-hydroxylase', 'Aromatase', 'Side-chain cleavage'], 'Test of ACTH reserve.'),
  Q(40, 'Physiology', 'Conn syndrome: sodium, potassium, pH?', 'Sodium normal or high, potassium low, pH high', ['Sodium low', 'Potassium high', 'pH low'], 'Aldosterone escape keeps Na near normal, no edema.'),
  Q(41, 'Pathology', 'Opsoclonus-myoclonus ("dancing eyes") in a child. Tumor?', 'Neuroblastoma', ['Wilms', 'Medulloblastoma', 'Retinoblastoma'], 'Paraneoplastic.'),
  Q(42, 'Pathology', 'High CK with fatigue and weight gain. Check?', 'Thyroid (hypothyroidism)', ['Kidney', 'Liver', 'Adrenal'], 'Myopathy.'),
  Q(43, 'Pathology', 'Sudden headache and vision loss in a pituitary tumor. Cause?', 'Hemorrhage into the adenoma (apoplexy)', ['Sheehan ischemia', 'Infection', 'Metastasis'], 'Emergency steroids.'),
  Q(44, 'Pathology', 'Most common site of carcinoid tumors with raised 5-HIAA?', 'Small intestine', ['Appendix', 'Rectum', 'Lung'], 'Ileum.'),
  Q(45, 'Anatomy', 'Teen with vomiting from duodenal obstruction by pancreatic tissue. Defect?', 'Annular pancreas (ventral bud fails to rotate)', ['Pancreas divisum', 'Duodenal atresia', 'Pyloric stenosis'], 'Ring around duodenum.'),
  Q(46, 'Anatomy', 'External oblique fibers run?', 'Down and medially (hands in pockets)', ['Up and medially', 'Horizontally', 'Vertically'], 'Internal oblique opposite.'),
  Q(47, 'Anatomy', 'The superficial inguinal ring is an opening in?', 'External oblique aponeurosis', ['Transversalis fascia', 'Internal oblique', 'Transversus abdominis'], 'Deep ring: transversalis.'),
  Q(48, 'Pathology', 'Air in the biliary tree with bowel obstruction. Cause?', 'Gallstone ileus (cholecystoenteric fistula)', ['Cholangitis', 'ERCP', 'Pancreatitis'], 'Stone in ileum.'),
  Q(49, 'Pathology', 'Cholesterol gallstones form with?', 'More cholesterol and less lecithin and bile salts', ['More lecithin', 'More bile salts', 'Hemolysis'], 'Supersaturation.'),
  Q(50, 'Pharmacology', 'Ulcerative colitis drug of choice?', 'Sulfasalazine (5-ASA)', ['Infliximab first', 'Metronidazole', 'Loperamide'], 'Mild disease.'),
  Q(51, 'Anatomy', 'Meckel diverticulum comes from?', 'Vitelline duct', ['Urachus', 'Allantois', 'Cloaca'], 'Ileum.'),
  Q(52, 'Pathology', 'Bronze skin, diabetes and small testes. Diagnosis?', 'Hemochromatosis', ['Wilson', 'Addison', 'Cushing'], 'HFE.'),
  Q(53, 'Pathology', 'Lead poisoning abdominal pain: which enzymes are blocked?', 'ALA dehydratase and ferrochelatase', ['ALA synthase', 'Uroporphyrinogen decarboxylase', 'PBG deaminase'], 'Heme synthesis.'),
  Q(54, 'Pharmacology', 'Acute intermittent porphyria treatment?', 'Glucose and hemin', ['Barbiturates', 'Iron', 'Steroids'], 'Downregulate ALA synthase.'),
  Q(55, 'Pathology', 'TTP lab pattern?', 'Low platelets, schistocytes, normal PT and PTT', ['High PT', 'High PTT', 'Low fibrinogen'], 'ADAMTS13.'),
  Q(56, 'Pathology', 'Overexpressed BCL-2 blocking apoptosis causes?', 'Follicular lymphoma', ['Burkitt lymphoma', 'CML', 'Hodgkin'], 't(14;18). (The note said Burkitt, which is MYC.)'),
  Q(57, 'Pathology', 'Birbeck granules (tennis rackets). Diagnosis?', 'Langerhans cell histiocytosis', ['Hairy cell leukemia', 'Sarcoid', 'Mastocytosis'], 'CD1a, S-100.'),
  Q(58, 'Pharmacology', 'Drug that dilates vessels and inhibits platelets for claudication?', 'Cilostazol', ['Aspirin', 'Clopidogrel', 'Pentoxifylline only'], 'PDE3.'),
  Q(59, 'Pharmacology', 'Antidote to reduce anthracycline heart toxicity?', 'Dexrazoxane', ['Mesna', 'Leucovorin', 'Amifostine'], 'Iron chelator.'),
  Q(60, 'Pharmacology', 'Chemo drug that causes pulmonary fibrosis?', 'Busulfan (and bleomycin)', ['Cisplatin', 'Vincristine', 'Doxorubicin'], 'Lungs.'),
  Q(61, 'Pharmacology', 'Trastuzumab side effect?', 'Heart failure (reversible cardiomyopathy)', ['Arrhythmia only', 'Pericarditis', 'MI'], 'HER2.'),
  Q(62, 'Anatomy', 'Tennis elbow involves?', 'Lateral epicondyle (extensor origin)', ['Medial epicondyle', 'Olecranon', 'Radial head'], 'Golfer: medial.'),
  Q(63, 'Anatomy', 'Midshaft humerus fracture injures?', 'Radial nerve', ['Axillary', 'Ulnar', 'Median'], 'Wrist drop.'),
  Q(64, 'Pathology', 'Paget disease labs?', 'Only ALP raised; calcium, phosphate, PTH normal', ['High calcium', 'High PTH', 'Low phosphate'], 'Bone turnover.'),
  Q(65, 'Immunology', 'Rheumatoid factor is?', 'IgM against the Fc of IgG', ['IgG against IgM', 'IgA', 'IgE'], 'Not specific.'),
  Q(66, 'Immunology', 'Most specific lupus antibody?', 'Anti-Smith (and anti-dsDNA)', ['ANA', 'Anti-histone', 'Anti-Ro'], 'ANA is sensitive.'),
  Q(67, 'Pathology', 'Calluses on the knuckles of a young woman. Diagnosis?', 'Bulimia nervosa (Russell sign)', ['Anorexia', 'OCD', 'Arthritis'], 'Induced vomiting.'),
  Q(68, 'Pathology', 'Black woman with Bell palsy and hypercalcemia. Diagnosis?', 'Sarcoidosis', ['Lyme', 'Lymphoma', 'Hyperparathyroidism'], 'Heerfordt.'),
  Q(69, 'Pathology', 'Diffuse measles-like rash a week after TMP-SMX. Diagnosis?', 'Drug eruption (morbilliform)', ['Measles', 'SJS', 'Urticaria'], 'Most common drug rash.'),
  Q(70, 'Immunology', 'Antibodies against desmosomes cause?', 'Pemphigus vulgaris', ['Bullous pemphigoid', 'Dermatitis herpetiformis', 'Lupus'], 'Desmoglein.'),
  Q(71, 'Pathology', 'Strawberry hemangioma usually?', 'Grows then regresses by about 5–8 years', ['Never regresses', 'Turns malignant', 'Needs surgery'], 'Benign.'),
  Q(72, 'Pharmacology', 'Pain relief when NSAIDs hurt the stomach and celecoxib is unavailable?', 'Acetaminophen', ['Aspirin', 'Ibuprofen', 'Indomethacin'], 'No COX-1 in gut.'),
  Q(73, 'Pharmacology', 'Bisphosphonates work by?', 'Inhibiting osteoclasts', ['Stimulating osteoblasts', 'Raising calcium absorption', 'PTH analog'], 'Bind hydroxyapatite.'),
  Q(74, 'Pharmacology', 'Common side effect of colchicine?', 'GI upset (diarrhea)', ['Hepatitis', 'Rash', 'Hyperuricemia'], 'Microtubules.'),
  Q(75, 'Pathology', 'Months after spinal cord injury, what appears?', 'Babinski sign and spasticity', ['Flaccid paralysis', 'Areflexia', 'Fasciculations'], 'Spinal shock ends.'),
  Q(76, 'Anatomy', 'Aneurysm that compresses CN III?', 'Posterior communicating artery', ['Anterior communicating', 'MCA', 'Basilar tip only'], 'Blown pupil.'),
  Q(77, 'Anatomy', 'Vertical gaze palsy. Lesion?', 'Superior colliculus (dorsal midbrain)', ['MLF', 'PPRF', 'Abducens nucleus'], 'Parinaud.'),
  Q(78, 'Pharmacology', 'Guillain-Barré treatment?', 'IVIG or plasmapheresis', ['Steroids', 'Antibiotics', 'Pyridostigmine'], 'Steroids do not help.'),
  Q(79, 'Pathology', 'Sturge-Weber syndrome is caused by?', 'Somatic mosaic GNAQ mutation', ['Germline NF1', 'TSC2', 'VHL'], 'Port-wine stain.'),
  Q(80, 'Pathology', 'Most common pituitary adenoma?', 'Prolactinoma', ['Somatotroph', 'Corticotroph', 'Nonfunctioning'], 'Galactorrhea.'),
  Q(81, 'Physiology', 'Age-related high-frequency hearing loss affects hair cells near?', 'The base of the cochlea', ['The apex', 'The middle ear', 'The vestibule'], 'Base is stiff and narrow.'),
  Q(82, 'Anatomy', 'Cavernous sinus thrombosis first affects?', 'CN VI', ['CN III', 'CN IV', 'CN V3'], 'Free in the sinus.'),
  Q(83, 'Pharmacology', 'Sumatriptan works by?', '5-HT1B/1D agonism, constricting vessels and blocking neuropeptide release', ['5-HT3 block', 'COX inhibition', 'β block'], 'Migraine.'),
  Q(84, 'Pharmacology', 'Antipsychotic most likely to raise prolactin?', 'Risperidone', ['Clozapine', 'Quetiapine', 'Aripiprazole'], 'D2 block.'),
  Q(85, 'Pharmacology', 'Antidepressant avoided in bulimia or anorexia because of seizures?', 'Bupropion', ['Fluoxetine', 'Sertraline', 'Mirtazapine'], 'Seizure risk.'),
  Q(86, 'Pathology', 'Fetal alcohol syndrome face?', 'Small palpebral fissures and smooth philtrum', ['Macroglossia', 'Upslanting eyes', 'Cleft lip'], 'Thin upper lip.'),
  Q(87, 'Anatomy', 'Lateral neck cyst anterior to SCM. Origin?', 'Second branchial cleft', ['Thyroglossal duct', 'Third pouch', 'First arch'], 'Does not move with swallowing.'),
  Q(88, 'Anatomy', 'Lymph from the ovaries drains to?', 'Para-aortic nodes', ['External iliac', 'Superficial inguinal', 'Internal iliac'], 'Follows gonadal vessels. (The note said external iliac.)'),
  Q(89, 'Physiology', 'Main component of surfactant?', 'Dipalmitoylphosphatidylcholine', ['Sphingomyelin', 'Cholesterol', 'Surfactant protein only'], 'Lecithin.'),
  Q(90, 'Physiology', 'Klinefelter: FSH, LH and estrogen?', 'All high', ['All low', 'LH low', 'Estrogen low'], 'Testes fail.'),
  Q(91, 'Pharmacology', 'Sildenafil inhibits?', 'PDE5', ['PDE3', 'PDE4', 'Guanylyl cyclase'], 'cGMP rises.'),
  Q(92, 'Physiology', 'At altitude, which shifts the O2 curve right?', 'More 2,3-BPG', ['Alkalosis', 'Less CO2', 'Cold'], 'Better unloading.'),
  Q(93, 'Pharmacology', 'Asthma drug that blocks muscarinic receptors?', 'Ipratropium', ['Albuterol', 'Montelukast', 'Theophylline'], 'Also for COPD.'),
  Q(94, 'Physiology', 'Red cells regain sodium-pumping when given what substance?', 'Glucose (for ATP)', ['Insulin', 'Ouabain', 'Lactate'], 'Glycolysis fuels the Na/K ATPase.'),
  Q(95, 'Pathology', 'Clostridium inflammation (pseudomembranous colitis) shows?', 'Fibrin, mucus and neutrophil exudate (pseudomembranes)', ['Granulomas', 'Crypt abscesses only', 'Fistulas'], 'C difficile toxins.'),
];
