/**
 * Past Step 1 · March 2016: questions rebuilt from one student's recalls of
 * a Step 1 sitting in Beirut in the first quarter (March) of 2016, written
 * in Arabic with the choices they remembered and often the one they picked,
 * from a large recall compilation. A few recalls match items from other
 * shared question lists, which the student marked.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; where the student's
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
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


export const RECALLS_2016_MAR = [
  Q(1, 'Behavioral Science', 'In a 2000-person trial (1000 drug, 1000 placebo), 200 in the drug group and 50 in the placebo group did not adhere. How should the results be analyzed?', 'Exclude no one: analyze everyone in the group they were randomized to', ['Exclude all 250 non-adherent people', 'Exclude only the 200 in the drug group', 'Analyze the non-adherent as a separate group'], 'Intention-to-treat analysis keeps the benefit of randomization.'),
  Q(2, 'Behavioral Science', '200 children are split into two groups by coin toss; one gets placebo and the other vitamin A. What is this study?', 'Randomized controlled trial', ['Cohort study', 'Case-control study', 'Crossover study'], 'Random allocation of an intervention.'),
  Q(5, 'Physiology', 'A patient with biventricular heart failure and all four chambers dilated develops a pleural effusion. What is the mechanism?', 'Raised venous pressure with impaired lymphatic drainage', ['Raised pulmonary arterial pressure with low capillary oncotic pressure', 'Increased capillary permeability', 'Low plasma protein'], 'High systemic and pulmonary venous pressure increases filtration and blocks lymph return.'),
  Q(7, 'Anatomy', 'During fine-needle aspiration of a lower-pole thyroid nodule, the needle goes in at the front edge of the sternocleidomastoid. Which muscle may it pierce?', 'Sternothyroid', ['Mylohyoid', 'Stylohyoid', 'Digastric'], 'The infrahyoid strap muscles (sternothyroid, sternohyoid) cover the thyroid.'),
  Q(8, 'Anatomy', 'A disc herniates at the L4 level. Which neural structure lies in the canal there?', 'Cauda equina', ['Conus medullaris|ends at L1–L2', 'Spinal cord', 'Filum terminale only'], 'Below L2 the canal holds nerve roots.'),
  Q(9, 'Anatomy', 'In which direction does a lumbar disc usually herniate?', 'Posterolateral', ['Posterior midline', 'Anterior', 'Lateral into the foramen only'], 'The posterior longitudinal ligament is strongest in the midline.'),
  Q(10, 'Pathology', 'A girl\'s ovarian tumor with Schiller-Duval bodies is removed. Which marker is followed for recurrence?', 'AFP', ['CA-125', 'CA 19-9', 'CA 15-3'], 'Yolk sac tumor.'),
  Q(11, 'Pathology', 'A 60-year-old with years of back pain, anemia, high calcium and creatinine fractures his right femur. What is the mechanism of the fracture?', 'Abnormal bone remodeling: myeloma activates osteoclasts and suppresses osteoblasts', ['PTHrP secretion', 'Vitamin D deficiency', 'Osteonecrosis'], 'Myeloma cells raise RANKL and secrete DKK1, causing lytic lesions.'),
  Q(13, 'Pathology', 'A 40-year-old has mid-thigh pain; a glistening (cartilaginous) mass is removed from the femur. What is the diagnosis?', 'Chondrosarcoma', ['Osteosarcoma', 'Osteoid osteoma', 'Ewing sarcoma'], 'Malignant cartilage tumor of middle-aged adults.'),
  Q(14, 'Pharmacology', 'A man on clomipramine starts a diet with lots of grapefruit juice and develops a drug interaction. Which cytochrome?', 'CYP3A4', ['CYP2C19', 'CYP2D6', 'CYP1A2'], 'Grapefruit inhibits intestinal CYP3A4.'),
  Q(15, 'Physiology', 'A patient with normal blood pressure has hypokalemia and high renin. What is the diagnosis?', 'Bartter syndrome', ['Conn syndrome|high BP with low renin', 'SIADH', 'Liddle syndrome|high BP with low renin'], 'Defective NKCC2 in the thick ascending limb.'),
  Q(16, 'Physiology', 'A patient with cirrhosis develops edema. What happens to renin, angiotensin and aldosterone?', 'All increase', ['All decrease', 'Renin up, aldosterone down', 'Renin down, aldosterone up'], 'Low effective circulating volume activates RAAS.'),
  Q(17, 'Endocrinology', 'A tired patient with fever, BP 90/70 and acid-fast bacilli in the sputum. What is the diagnosis?', 'Adrenal insufficiency', ['SIADH', 'Pheochromocytoma', 'Cushing syndrome'], 'Tuberculosis can destroy the adrenals.'),
  Q(29, 'Pathology', 'A pearly nodule on the nose shows palisading nuclei. What is the diagnosis?', 'Basal cell carcinoma', ['Squamous cell carcinoma', 'Melanoma', 'Keratoacanthoma'], 'Palisading basaloid cells.'),
  Q(30, 'Microbiology', 'An umbilicated lesion on the face. Which virus family?', 'Poxvirus', ['Herpesvirus', 'Papillomavirus', 'Parvovirus'], 'Molluscum contagiosum.'),
  Q(31, 'Pathology', 'A 17-year-old with regular periods for 2 years is tired and sleeps a lot. Which CBC is expected?', 'MCV 75, Hb 8.5, Hct 29', ['MCV 120, Hb 9, Hct 30', 'MCV 85, Hb 9, Hct 30', 'MCV 85, Hb 12, Hct 45'], 'Iron deficiency from menstrual loss is microcytic.'),
  Q(32, 'Reproductive', 'At 25 weeks a pregnant woman has fatigue, eye pain, ankle edema and BP 150/100. What is the diagnosis?', 'Preeclampsia', ['Eclampsia|needs seizures', 'Gestational hypertension', 'HELLP syndrome'], 'High BP after 20 weeks with end-organ symptoms.'),
  Q(33, 'Pathology', 'The day after admission for cholecystitis a man has dyspnea and bilateral infiltrates. What is the mechanism?', 'Damage to the capillary endothelium and alveolar epithelium', ['Left heart failure', 'Pulmonary embolism', 'Bronchospasm'], 'ARDS from systemic inflammation.'),
  Q(34, 'Anatomy', 'A catheter passed up from the femoral artery toward the right renal artery. Just past which branch will you find it?', 'Superior mesenteric artery', ['Inferior mesenteric artery', 'Celiac trunk', 'Testicular artery'], 'The renal arteries leave the aorta just below the SMA at L1–L2.'),
  Q(35, 'Pathology', 'A farmer has a year of pallor, bleeding and bone pain; he does not drink. Labs show pancytopenia with MCV 125. What is the diagnosis?', 'Myelodysplastic syndrome', ['Folate deficiency', 'Aplastic anemia', 'Alcoholic macrocytosis'], 'Macrocytic pancytopenia in an older adult; pesticide and benzene exposure raises the risk.'),
  Q(36, 'Pathology', 'An athlete suddenly collapses with severe dyspnea; one side has absent breath sounds and is hyperresonant. What is the diagnosis?', 'Primary spontaneous pneumothorax', ['Pleural effusion', 'Pulmonary embolism', 'Asthma'], 'Rupture of apical blebs.'),
  Q(37, 'Microbiology', 'An AIDS patient who lives with a cat has red skin papules. What is the organism?', 'Bartonella henselae', ['Toxoplasma gondii', 'Pasteurella', 'Kaposi sarcoma herpesvirus'], 'Bacillary angiomatosis.'),
  Q(38, 'Pathology', 'An IV drug user has a high anion gap metabolic acidosis (gap about 30) and blurred vision. What did he take?', 'Methanol', ['Isopropanol|no acidosis', 'Diuretics', 'Toluene only'], 'Methanol becomes formic acid.'),
  Q(39, 'Anatomy', 'A patient has signs of right dorsal column damage in the spinal cord. Which thalamic nucleus receives this pathway?', 'Left VPL', ['Right VPL', 'Left VPM', 'Lateral geniculate'], 'The dorsal columns cross in the medulla as the medial lemniscus.'),
  Q(40, 'Pharmacology', 'A heart patient on aspirin, losartan and metoprolol has severe bronchospasm. Besides stopping metoprolol, what do you add?', 'Albuterol', ['Cromolyn', 'Zafirlukast', 'Beclomethasone'], 'Acute bronchospasm needs a short-acting β2 agonist.'),
  Q(42, 'Psychiatry', 'A woman just diagnosed with breast cancer calmly discusses it while her son is very upset. Which defense?', 'Isolation of affect', ['Acting out', 'Suppression', 'Repression'], 'Facts without feelings.'),
  Q(44, 'Anatomy', 'An obese man with a short neck has obstructive sleep apnea. Where is the obstruction?', 'Pharynx', ['Trachea', 'Larynx', 'Bronchi'], 'The oropharyngeal airway collapses in sleep.'),
  Q(47, 'Cardiology', 'Chest pain with PR depression and diffuse ST elevation. What is the diagnosis?', 'Pericarditis', ['MI', 'Prinzmetal angina', 'Pulmonary embolism'], 'ST elevation in many leads that does not match one artery.'),
  Q(48, 'Microbiology', 'HSV replicates in the nucleus. What lets its proteins move from the cytoplasm into the nucleus?', 'Nuclear localization signal', ['Nuclear export protein', 'Clathrin-mediated release', 'Signal recognition particle'], 'Proteins with an NLS are imported through nuclear pores.'),
  Q(49, 'Pathology', 'A patient has dorsal column signs and hypersegmented neutrophils. What is the diagnosis?', 'Vitamin B12 deficiency', ['Vitamin E deficiency', 'Folate deficiency', 'Tabes dorsalis'], 'Subacute combined degeneration.'),
  Q(52, 'Immunology', 'A woman has nasal septal ulcers and perforation. Which antibody is expected?', 'c-ANCA (anti-PR3)', ['SS-A', 'ANA', 'Anti-dsDNA'], 'Granulomatosis with polyangiitis.'),
  Q(53, 'Pharmacology', 'A man on acetaminophen for years has ALT 8800 and AST 5534. What happened?', 'Acetaminophen hepatotoxicity', ['Nonalcoholic fatty liver disease', 'Alcoholic hepatitis', 'Hepatitis C'], 'Transaminases in the thousands suggest toxic or ischemic injury.'),
  Q(54, 'Physiology', 'An athlete and a man with 10 years of hypertension. What do both have?', 'Cardiac hypertrophy', ['S4', 'Reduced ejection fraction', 'Diastolic dysfunction'], 'The athlete\'s hypertrophy is physiological.'),
  Q(55, 'Cardiology', 'A woman with SLE has BP 90/75, HR 120, raised JVP, muffled heart sounds and low-voltage ECG. What else will you find?', 'Systolic pressure falls more than 10 mm Hg on inspiration', ['Pericardial friction rub', 'Kussmaul sign', 'S3'], 'Cardiac tamponade causes pulsus paradoxus.'),
  Q(56, 'Pathology', 'A 20-year-old woman has a mobile breast mass with no discharge. What is the diagnosis?', 'Fibroadenoma', ['Fibrocystic change', 'Intraductal papilloma', 'Phyllodes tumor'], 'Commonest breast mass in young women.'),
  Q(57, 'Physiology', 'What does adenosine do in the coronary circulation?', 'Increases coronary blood flow (vasodilation)', ['Constricts coronary arteries', 'Raises heart rate', 'Increases contractility'], 'A key local metabolite for coronary autoregulation.'),
  Q(58, 'Immunology', 'How does cortisol suppress immunity?', 'Inhibits IL-2 production', ['Blocks complement', 'Increases neutrophil margination', 'Kills B cells directly'], 'Glucocorticoids block NF-κB and T-cell cytokines.'),
  Q(59, 'Endocrinology', 'A T4 analog is given. What do you expect?', 'More LDL receptors (lower LDL)', ['Higher LDL', 'Fewer LDL receptors', 'Higher triglycerides only'], 'Thyroid hormone upregulates LDL receptors.'),
  Q(60, 'Pathology', 'A 2-day-old has bilious vomiting and abdominal distension. Which of these is the diagnosis?', 'Duodenal atresia', ['Pyloric stenosis', 'Hirschsprung disease', 'Meckel diverticulum'], 'Obstruction below the ampulla gives bilious vomiting soon after birth.'),
  Q(61, 'Pathology', 'A 7-week-old has non-bilious vomiting. What is the diagnosis?', 'Pyloric stenosis', ['Duodenal atresia', 'Malrotation', 'Hirschsprung disease'], 'Projectile non-bilious vomiting at 2–8 weeks.'),
  Q(62, 'Pharmacology', 'A patient on heparin develops thrombocytopenia. What is the mechanism?', 'Antibodies against heparin–PF4 complex', ['Bone marrow suppression', 'Splenic sequestration', 'Vitamin K deficiency'], 'HIT is immune-mediated.'),
  Q(63, 'Anatomy', 'Which part of the brachial plexus does a cervical rib compress most?', 'Lower trunk', ['Upper trunk', 'Lateral cord', 'Posterior cord'], 'Thoracic outlet syndrome.'),
  Q(64, 'Pathology', 'Several family members have motor and sensory neuropathy, high-arched feet and scoliosis. What is affected?', 'Myelin sheath (Charcot-Marie-Tooth)', ['Axonal transport only', 'Anterior horn cells', 'Neuromuscular junction'], 'CMT1 is a PMP22 duplication.'),
  Q(65, 'Psychiatry', 'A woman with generalized anxiety disorder is started on buspirone. What should be added?', 'Cognitive behavioral therapy', ['Diazepam', 'An SSRI as well', 'Haloperidol'], 'Psychotherapy is first-line beside medication.'),
  Q(66, 'Physiology', 'In volume loss the kidney releases renin. Where is its substrate made?', 'Liver', ['Kidney', 'Lung', 'Adrenal'], 'The liver makes angiotensinogen.'),
  Q(67, 'Physiology', 'An IV drug user has respiratory acidosis. What is the mechanism?', 'Hypoventilation', ['Hyperventilation', 'Vomiting', 'Diarrhea'], 'Opioids depress breathing.'),
  Q(69, 'Pharmacology', 'A month after starting an ACE inhibitor, creatinine rises. What is the mechanism?', 'Loss of angiotensin II constriction of the efferent arteriole', ['Afferent constriction', 'Allergic interstitial nephritis', 'Tubular toxicity'], 'GFR falls, especially with renal artery stenosis.'),
  Q(72, 'Immunology', 'Three months after kidney transplant, biopsy shows many CD8+ cells. Why?', 'CD8+ cells recognize foreign MHC I on graft cells', ['CD4+ cells recognize MHC I', 'CD8+ cells recognize foreign MHC II', 'CD8+ cells recognize antibodies on the graft'], 'Acute cellular rejection.'),
  // Recall added later
  Q(77, 'Physiology', 'During exercise, where does blood flow increase the most?', 'Skeletal muscle', ['Kidney', 'Skin', 'Splanchnic organs'], 'Muscle flow can rise over 20-fold; renal and gut flow fall.'),
];
