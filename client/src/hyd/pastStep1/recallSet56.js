/**
 * Past Step 1 · Recall set 56 (undated): questions rebuilt from one
 * student's numbered list of 72 Step 1 recalls in English, mostly a topic
 * with the choices they remembered, from a large recall compilation. The
 * notes give no exam date.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; the answers follow
 * standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the list. Choices are shuffled when played. Only append: a question's
 * position is part of its rating id.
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


export const RECALL_SET_56 = [
  Q(1, 'Physiology', 'Which cells regenerate the pseudostratified columnar epithelium of the airways?', 'Basal cells', ['Goblet cells', 'Club cells only', 'Type II pneumocytes|regenerate alveoli'], 'Basal cells are the airway stem cells.'),
  Q(2, 'Anatomy', 'Which fetal anomaly causes polyhydramnios?', 'Esophageal atresia with tracheoesophageal fistula', ['Renal agenesis', 'Posterior urethral valves', 'Pulmonary hypoplasia'], 'The fetus cannot swallow amniotic fluid.'),
  Q(3, 'Anatomy', 'In which stage of lung development does a prominent capillary network form around the airways?', 'Canalicular', ['Pseudoglandular', 'Saccular', 'Alveolar'], 'Weeks 16–26: respiratory bronchioles and capillaries appear.'),
  Q(4, 'Physiology', 'How does anemia change the oxygen-hemoglobin curve plotted as O2 content?', 'Lower maximum O2 content, with no shift in P50', ['Shift to the left', 'Shift to the right', 'Higher plateau'], 'Less hemoglobin carries less O2; saturation and PaO2 are normal.'),
  Q(5, 'Physiology', 'What acid-base change does severe diarrhea cause?', 'Normal anion gap metabolic acidosis with a negative urinary anion gap', ['High anion gap acidosis', 'Metabolic alkalosis', 'Normal gap acidosis with a positive urinary anion gap|seen in distal RTA'], 'Bicarbonate is lost in stool; the kidney excretes NH4Cl, so urine gap is negative.'),
  Q(6, 'Microbiology', 'A farmer has fever, cough and bilateral infiltrates; 4 of 5 newborn puppies (and their mother) on his farm died recently. What is the organism?', 'Coxiella burnetii', ['Bacillus anthracis', 'Listeria', 'Brucella'], 'Q fever: inhaled from birth products of animals.'),
  Q(7, 'Microbiology', 'A patient from South Carolina has fever and a rash starting at the wrists and spreading to the palms and soles. What spreads it?', 'Tick', ['Flea', 'Louse', 'Mosquito'], 'Rocky Mountain spotted fever (Rickettsia rickettsii, Dermacentor tick).'),
  Q(8, 'Microbiology', 'A child had 4 days of high fever; now that the fever has gone a rash appears. Which family is the virus in?', 'Herpesviridae', ['Parvoviridae', 'Paramyxoviridae', 'Togaviridae'], 'Roseola infantum is HHV-6.'),
  Q(9, 'Psychiatry', 'A patient has excessive daytime sleepiness. Which sleep study finding points to narcolepsy?', 'REM latency under 15 minutes', ['Increased slow-wave sleep', 'Long sleep latency', 'Apneas with desaturation'], 'Sleep-onset REM periods.'),
  Q(11, 'Psychiatry', 'Sleep terror disorder occurs during which stage of sleep?', 'Slow-wave sleep (delta waves, N3)', ['REM sleep', 'Stage N1 (theta)', 'Awake (alpha)'], 'Like sleepwalking and bedwetting.'),
  Q(12, 'Pathology', 'A nonsmoker has lung adenocarcinoma. Which mutation is most likely?', 'EGFR', ['KRAS|associated with smoking', 'BRAF', 'MYC'], 'EGFR mutations are commonest in nonsmokers, women and Asians.'),
  Q(13, 'Pathology', 'An ear lobe lesion shows keratin pearls. What is the diagnosis?', 'Squamous cell carcinoma', ['Basal cell carcinoma', 'Melanoma', 'Actinic keratosis'], 'Keratin pearls are invasive SCC.'),
  Q(14, 'Pharmacology', 'An asthmatic is not controlled on a short-acting β2 agonist alone. What do you add?', 'Inhaled corticosteroid', ['Oral corticosteroid', 'Leukotriene antagonist first', 'Theophylline'], 'Step 2 of asthma therapy.'),
  Q(15, 'Pharmacology', 'A cough medicine thins mucus without suppressing cough. Which drug?', 'Guaifenesin', ['Dextromethorphan', 'Phenylephrine', 'Codeine'], 'An expectorant.'),
  Q(16, 'Microbiology', 'In a hospital study, organisms are dried on bed rails. Which survives best?', 'Clostridioides difficile', ['E. coli', 'Klebsiella', 'HSV'], 'Spores survive drying and alcohol.'),
  Q(18, 'Cardiology', 'An elderly man has a crescendo-decrescendo systolic murmur at the right upper sternal border. What causes it?', 'Calcified aortic valve', ['Rheumatic mitral disease', 'Bicuspid pulmonic valve', 'Ventricular septal defect'], 'Age-related calcific aortic stenosis.'),
  Q(19, 'Cardiology', 'A patient with right heart failure has a diastolic murmur in the pulmonic area. What is it?', 'Pulmonic regurgitation', ['Aortic stenosis', 'Mitral stenosis', 'Pulmonic stenosis'], 'Pulmonary hypertension dilates the pulmonic ring (Graham Steell).'),
  Q(21, 'Cardiology', 'An ECG shows a long QT interval. What does it predispose to?', 'Polymorphic ventricular tachycardia (torsades)', ['Sick sinus syndrome', 'WPW syndrome', 'Atrial flutter'], 'Prolonged repolarization triggers early afterdepolarizations.'),
  Q(25, 'Pharmacology', 'How does lisinopril differ from valsartan?', 'Lisinopril raises bradykinin', ['Valsartan raises bradykinin', 'Lisinopril raises angiotensin II', 'Valsartan lowers renin'], 'ACE also breaks down bradykinin: cough and angioedema.'),
  Q(26, 'Endocrinology', 'In osteomalacia, what happens to calcium, phosphate, PTH and ALP?', 'Calcium low, phosphate low, PTH high, ALP high', ['All normal', 'Calcium high, PTH low', 'Phosphate high, ALP normal'], 'Vitamin D deficiency with secondary hyperparathyroidism.'),
  Q(27, 'Biochemistry', 'What accumulates in Tay-Sachs disease?', 'GM2 ganglioside', ['Glucocerebroside', 'Sphingomyelin', 'Galactocerebroside'], 'Hexosaminidase A deficiency.'),
  Q(29, 'Anatomy', 'After a running sprain, pain is just behind the lateral malleolus. Which tendon is injured?', 'Peroneus (fibularis) brevis', ['Tibialis posterior', 'Flexor hallucis longus', 'Flexor digitorum longus'], 'The peroneal tendons pass behind the lateral malleolus; the others run medially.'),
  Q(30, 'Anatomy', 'Pain from external hemorrhoids is carried by which nerve?', 'Inferior rectal nerve', ['Superficial perineal nerve', 'Pelvic splanchnic nerves', 'Hypogastric nerve'], 'Below the pectinate line is somatic (pudendal) innervation.'),
  Q(31, 'Reproductive', 'A woman with a cystocele leaks urine when she laughs or strains; post-void residual is 30 mL. What type of incontinence?', 'Stress incontinence', ['Urge incontinence', 'Overflow incontinence', 'Functional incontinence'], 'Weak pelvic floor; normal post-void residual.'),
  Q(36, 'Behavioral Science', 'Fluoride is given to whole communities and dental caries compared over 2 years. What is this design?', 'Community trial', ['Cohort study', 'Case-control study', 'Preclinical trial'], 'The intervention is assigned to communities.'),
  Q(37, 'Behavioral Science', 'A mother whose baby has a neural tube defect cries that it happened because she looked at the full moon while pregnant. What do you say?', 'It was not caused by anything you did during the pregnancy', ['Did you take folic acid?', 'NTDs are very common in the US', 'You should see a psychiatrist'], 'Address guilt with empathy; a folic acid question now adds blame.'),
  Q(41, 'Microbiology', 'A sexually active 16-year-old has acute pyelonephritis and a positive pregnancy test. What is the organism?', 'E. coli', ['Staphylococcus saprophyticus', 'Neisseria gonorrhoeae', 'Chlamydia'], 'Commonest cause of UTI and pyelonephritis.'),
  Q(43, 'Biochemistry', 'Hartnup disease causes deficiency of which vitamin?', 'Niacin', ['Thiamine', 'Riboflavin', 'Pyridoxine'], 'Tryptophan is lost in urine, so less niacin is made.'),
  Q(44, 'Pathology', 'Muddy brown granular casts are seen in what?', 'Acute tubular necrosis', ['Pyelonephritis|white cell casts', 'Glomerulonephritis|red cell casts', 'Nephrotic syndrome|fatty casts'], 'Shed tubular cells.'),
  Q(45, 'Pathology', 'Waxy casts are seen in what?', 'End-stage (chronic) kidney disease', ['ATN', 'Pyelonephritis', 'Prerenal azotemia'], 'Waxy casts form in dilated, slow-flow tubules.'),
  Q(48, 'Pharmacology', 'What must be checked before giving cetuximab for colon cancer?', 'KRAS is wild type', ['HER2 overexpression', 'BRAF amplification', 'EGFR mutation'], 'Mutant KRAS signals downstream of EGFR, so blocking EGFR fails.'),
  Q(51, 'Anatomy', 'A fourth-degree perineal tear damages which nerve?', 'Inferior rectal nerve', ['Ilioinguinal nerve', 'Obturator nerve', 'Genitofemoral nerve'], 'It supplies the external anal sphincter.'),
  Q(53, 'Pathology', 'Conjugated jaundice with high GGT and ALP. Where is the obstruction (of the options)?', 'Common hepatic duct', ['Cystic duct|does not cause jaundice', 'Pancreatic duct', 'Accessory pancreatic duct'], 'Bile outflow above the cystic duct.'),
  Q(54, 'Pharmacology', 'A woman taking ibuprofen cycles outdoors. What should you advise?', 'Use sunscreen (photosensitivity)', ['Take it with antacids', 'Stop cycling', 'Drink less water'], 'NSAIDs can be photosensitizing.'),
  Q(55, 'Pharmacology', 'Which drug can cause acute interstitial nephritis?', 'Ketorolac', ['Prednisolone', 'Acetaminophen', 'Heparin'], 'NSAIDs, penicillins, PPIs and diuretics.'),
  Q(56, 'Cardiology', 'Which is required for diagnosing rheumatic fever by the Jones criteria?', 'Evidence of recent streptococcal infection', ['Chorea', 'Pancarditis', 'Erythema marginatum'], 'Plus 2 major, or 1 major and 2 minor criteria.'),
  Q(59, 'Pathology', 'What happens to the stratum granulosum in psoriasis?', 'It is reduced or absent', ['It thickens', 'It is normal', 'It is replaced by melanocytes'], 'Parakeratosis with thin granular layer.'),
  Q(60, 'Pathology', 'A violet rash on the upper eyelids. What is the diagnosis?', 'Dermatomyositis', ['SLE', 'Scleroderma', 'Rosacea'], 'Heliotrope rash.'),
  Q(61, 'Biochemistry', 'High homocysteine and high methylmalonic acid. What is deficient?', 'Vitamin B12', ['Folate', 'B6', 'Biotin'], 'Folate deficiency leaves MMA normal.'),
  Q(62, 'Pathology', 'Pheochromocytoma comes from which embryonic tissue?', 'Neural crest', ['Mesoderm', 'Endoderm', 'Surface ectoderm'], 'Adrenal medulla chromaffin cells.'),
  Q(63, 'Anatomy', 'What kind of birth defect is cleft lip?', 'Malformation', ['Deformation', 'Disruption', 'Sequence'], 'Failure of fusion of the medial nasal and maxillary prominences.'),
  Q(64, 'Pathology', 'Holoprosencephaly is caused by mutation in which gene?', 'Sonic hedgehog', ['PAX6', 'HOX', 'WNT7'], 'Also seen with Patau syndrome.'),
  Q(65, 'Pharmacology', 'A heart failure patient takes digoxin, metoprolol, lisinopril and furosemide. Which drug improves survival if added?', 'Spironolactone', ['Flecainide', 'Milrinone', 'Promethazine'], 'Mineralocorticoid antagonists lower mortality.'),
  Q(66, 'Pharmacology', 'A dialysis patient has a central line infection. What is the empiric drug?', 'Vancomycin', ['Cefazolin alone', 'Gentamicin alone', 'Ciprofloxacin'], 'Cover MRSA and coagulase-negative staph.'),
  Q(69, 'Pharmacology', 'Which drug lowers myocardial oxygen demand by reducing preload?', 'Nitrates', ['Dobutamine', 'Digoxin', 'Hydralazine'], 'Venodilation lowers wall stress.'),
  Q(70, 'Endocrinology', 'What is the karyotype in androgen insensitivity syndrome?', '46,XY', ['46,XX', '45,X', '47,XXY'], 'Testes present; female external genitalia.'),
  Q(71, 'Endocrinology', 'What is defective in Kallmann syndrome?', 'Migration of GnRH neurons with the olfactory neurons', ['Pituitary GH secretion', 'Adrenal steroidogenesis', 'Androgen receptor'], 'Hypogonadotropic hypogonadism with anosmia.'),
  Q(72, 'Pathology', 'Which cells infiltrate the liver in viral hepatitis?', 'Lymphocytes', ['Neutrophils', 'Eosinophils', 'Mast cells'], 'Cytotoxic T cells cause the injury.'),
];
