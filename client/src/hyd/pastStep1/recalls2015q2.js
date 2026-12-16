/**
 * Past Step 1 · 2015, 2nd quarter: questions rebuilt from "The Secret", one
 * student's Arabic recalls of a Step 1 sitting in Beirut in the second
 * quarter of 2015, with the choices they remembered and the answers they
 * picked, from a large recall compilation.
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


export const RECALLS_2015_Q2 = [
  Q(1, 'Behavioral Science', 'A new glucose test sets its normal range at the mean ± 2 SD. If 20 healthy people are tested, about how many fall outside the range?', '1', ['2', '10', '0'], 'About 95% fall within 2 SD, so 5% of 20 is 1.'),
  Q(2, 'Behavioral Science', 'A study compares patients with central lines who got infected and those who did not, looking back for risk factors. What design is this?', 'Case-control study', ['Cohort study', 'Case series', 'Cross-sectional study'], 'Groups are chosen by outcome.'),
  Q(3, 'Behavioral Science', 'A treatment gives p < 0.01, yet the result is not adopted. Why?', 'Statistical significance does not mean clinical significance', ['The p-value is too high', 'The study must have been biased', 'The sample was too large'], 'The effect may be too small to matter.'),
  Q(4, 'Behavioral Science', 'A test\'s cutoff is lowered to make it as sensitive as possible. What happens?', 'True and false positives both rise, false positives more, so PPV falls', ['True and false positives rise equally', 'PPV rises', 'Specificity rises'], 'Sensitivity is gained at the cost of specificity.'),
  Q(5, 'Behavioral Science', 'An obese man in his 40s with knee osteoarthritis loves tennis but has not taken the NSAID prescribed; his pain is worsening. What should the doctor say?', 'Ask what he thinks would be the best way to manage his pain', ['Insist that he take the NSAID', 'Warn that he will get much worse', 'Refer him to surgery'], 'Explore his views to build adherence.'),
  Q(6, 'Behavioral Science', 'A worried mother says her 7-month-old says "mama" and "dada" but mixes them up. What do you say?', 'Reassure her; this is normal', ['Refer for speech therapy', 'Refer for a hearing test', 'Refer to a psychologist'], 'Specific use of mama and dada comes around 10–12 months.'),
  Q(7, 'Behavioral Science', 'A 3-year-old says about 25 words, stacks 3 cubes, copies a circle and a triangle and climbs stairs. Which area is delayed?', 'Language', ['Gross motor', 'Fine motor', 'None'], 'A 3-year-old should have hundreds of words and speak in sentences.'),
  Q(8, 'Pathology', 'An obese truck driver in his 50s has months of morning headaches, poor sleep and low mood; his soft palate is low and his tongue large. What is the most appropriate next step?', 'Overnight sleep study (polysomnography)', ['Brain MRI', 'Start an SSRI', 'Start an antihistamine'], 'Suspected obstructive sleep apnea.'),
  Q(9, 'Pathology', 'A very premature newborn develops respiratory acidosis and neurologic signs. What is the cause?', 'Intraventricular hemorrhage', ['Kernicterus', 'Hypoglycemia', 'Meningitis'], 'The germinal matrix bleeds easily in preterm infants.'),
  Q(10, 'Psychiatry', 'After recovering from an accident a man has severe back pain spreading to one leg and both flanks in a non-anatomic pattern; no painkiller helps and MRI is normal. What is the cause?', 'Increased pain sensitivity (central sensitization)', ['Disc narrowing', 'Malingering', 'Spinal cord tumor'], 'Pain without a structural cause or dermatome pattern.'),
  Q(11, 'Biochemistry', 'A mutation hits an intron splice site of a gene. What happens?', 'The intron is kept, giving an abnormal mRNA and nonfunctional protein', ['A shorter normal protein', 'No transcription', 'A normal protein'], 'Splice-site mutations cause retained introns or skipped exons.'),
  Q(12, 'Physiology', 'After a long fat-free diet a man eats a very fatty meal. What increases in his pancreatic acinar cells?', 'Rough endoplasmic reticulum', ['Golgi only', 'Smooth ER', 'Lysosomes'], 'More enzyme protein synthesis.'),
  Q(13, 'Pathology', 'A boy has stretchy skin, soft limbs and knees that bend 30° more than normal. What is the diagnosis?', 'Ehlers-Danlos syndrome', ['Marfan syndrome', 'Osteogenesis imperfecta', 'Down syndrome'], 'Collagen defect with joint hypermobility.'),
  Q(14, 'Pharmacology', 'A woman on heparin after surgery develops a pale left leg with no pulse and a very low platelet count. What happened?', 'Heparin-induced thrombocytopenia with arterial thrombosis', ['DIC', 'Compartment syndrome', 'Aortic dissection'], 'Antibodies to heparin-PF4 activate platelets and cause clots.'),
  Q(16, 'Pathology', 'An elderly woman with no past history suddenly passes a large amount of blood from the rectum. What is the most likely cause?', 'Diverticulosis', ['Angiodysplasia', 'Diverticulitis', 'Colon cancer'], 'Diverticular bleeding is the commonest cause of massive painless lower GI bleeding. The student chose angiodysplasia, which is the second commonest.'),
  Q(17, 'Pathology', 'A 53-year-old man carries a Lynch syndrome mutation. What do you tell him?', 'He needs colonoscopy now and every 1–2 years', ['Wait until 55', 'Colonoscopy every 10 years', 'Prophylactic colectomy now'], 'Screening begins at 20–25.'),
  Q(19, 'Pharmacology', 'How does methadone help in heroin withdrawal programs?', 'Cross-tolerance', ['Habituation', 'Opioid antagonism', 'Aversion'], 'A long-acting agonist replaces heroin.'),
  Q(20, 'Physiology', 'With exercise and insulin, into which tissue does glucose uptake rise most?', 'Skeletal muscle', ['Brain', 'Liver', 'Red blood cells'], 'GLUT4 moves to the membrane.'),
  Q(22, 'Microbiology', 'A patient has clear cholera diarrhea. What does the intestinal biopsy show?', 'Normal mucosa', ['Granulomas', 'Neutrophil infiltration with ulcers', 'Villous atrophy'], 'Vibrio cholerae does not invade.'),
  Q(24, 'Microbiology', 'A sex worker has thick white vaginal candidiasis, many anal warts and neck and armpit lymph nodes. What explains her symptoms?', 'HIV infection', ['Molluscum contagiosum', 'Syphilis', 'Lymphoma'], 'Opportunistic infections and generalized lymphadenopathy.'),
  Q(27, 'Cardiology', 'An elderly man has a holosystolic murmur at the left lower sternal border, louder with inspiration. What is it?', 'Tricuspid regurgitation', ['Mitral regurgitation', 'VSD', 'Aortic stenosis'], 'Right-sided murmurs increase with inspiration.'),
  Q(29, 'Physiology', 'A man has secondary hypertension; his left kidney is 6 cm and his right 11 cm. What is the cause?', 'Left renal artery stenosis', ['Right renal artery stenosis', 'Pheochromocytoma', 'Primary aldosteronism'], 'The ischemic kidney shrinks.'),
  Q(30, 'Pathology', 'A heart patient dies; the myocardium shows many neutrophils between the fibers. What caused the death?', 'Myocardial infarction (1–3 days old)', ['Viral myocarditis|lymphocytes', 'Amyloidosis', 'Hypertrophic cardiomyopathy'], 'Neutrophils arrive in the first days.'),
  Q(32, 'Anatomy', 'A girl in a car crash has a seat-belt mark and rib fractures. CT shows one kidney enhancing and the other dark. What happened?', 'Renal artery injury', ['Renal vein injury', 'Aortic injury', 'Ureter rupture'], 'Deceleration tears the renal artery intima.'),
  Q(33, 'Anatomy', 'Where do you insert a chest tube for a pneumothorax?', '5th intercostal space, mid-axillary line, over the top of the rib', ['Below the 6th rib in the midclavicular line', '10th space paravertebral', '2nd space below the rib'], 'Going over the rib avoids the intercostal bundle.'),
  Q(34, 'Pathology', 'A man with heart failure has pulmonary edema. What does lung biopsy show?', 'Hemosiderin-laden macrophages (heart failure cells)', ['Granulomas', 'Hyaline membranes', 'Eosinophils'], 'Red cells leak into alveoli and are eaten.'),
  Q(36, 'Immunology', 'An asthmatic has nodules on extensor surfaces, peripheral neuropathy and nasal polyps. Which cell is high in the blood?', 'Eosinophils', ['Neutrophils', 'Basophils', 'Lymphocytes'], 'Eosinophilic granulomatosis with polyangiitis.'),
  Q(37, 'Pharmacology', 'An asthmatic on a new drug has palpitations and dizziness. Which drug?', 'Albuterol', ['Ipratropium', 'Budesonide', 'Montelukast'], 'β2 agonists cause tachycardia and tremor.'),
  Q(40, 'Anatomy', 'What causes a Meckel diverticulum?', 'Incomplete obliteration of the vitelline (omphalomesenteric) duct', ['Increased abdominal pressure', 'Failure of rotation', 'Weakness of the muscle wall'], 'A true diverticulum.'),
  Q(41, 'Pathology', 'Which is true of Hirschsprung disease?', 'It begins in the rectum, extends proximally, and the affected segment stays contracted', ['It begins in the cecum', 'The affected segment is dilated', 'It skips segments'], 'No ganglion cells, so no relaxation; the bowel above dilates.'),
  Q(42, 'Pathology', 'A patient has a high immunoglobulin, high calcium and lytic bone lesions. What is the diagnosis?', 'Multiple myeloma', ['Small cell lung cancer', 'Waldenström macroglobulinemia|no lytic lesions', 'Metastatic prostate cancer'], 'CRAB features.'),
  Q(43, 'Pathology', 'A woman has hypercalcemia, a central mass on chest x-ray and weight loss. What is the most likely tumor?', 'Squamous cell carcinoma of the lung', ['Small cell carcinoma|makes ADH and ACTH', 'Adenocarcinoma', 'Thymoma'], 'PTHrP. The student chose small cell.'),
  Q(44, 'Physiology', 'HbF binds oxygen more tightly than HbA. What does HbF have that HbA does not?', 'γ chains', ['β chains', 'δ chains', 'ε chains'], 'γ chains bind 2,3-BPG poorly.'),
  Q(45, 'Immunology', 'A patient has flaccid blisters over the body. What are the antibodies against?', 'Desmoglein (desmosomes)', ['Hemidesmosomes (BP antigen)|tense bullae', 'Type VII collagen', 'Transglutaminase'], 'Pemphigus vulgaris. The student chose the bullous pemphigoid antigen.'),
  Q(46, 'Anatomy', 'A C5–C6 injury affects which arm function?', 'Abduction', ['Finger flexion', 'Wrist extension', 'Thumb opposition'], 'Upper trunk.'),
  Q(48, 'Anatomy', 'During great saphenous vein harvest, sensation over the medial knee and leg is lost. Which nerve?', 'Saphenous nerve', ['Tibial nerve', 'Sural nerve', 'Common peroneal nerve'], 'It runs with the vein.'),
  Q(50, 'Pharmacology', 'After an acute gout attack, which drug prevents future attacks by lowering urate production?', 'Allopurinol', ['Colchicine', 'Indomethacin', 'Probenecid|increases excretion'], 'Xanthine oxidase inhibitor.'),
  Q(53, 'Pathology', 'A bee sting causes severe hypotension; after fluids and epinephrine she has creatinine 5 and low urine output. What is in the urine?', 'Granular (muddy brown) casts', ['Red cell casts', 'White cell casts', 'Fatty casts'], 'Ischemic acute tubular necrosis.'),
  Q(54, 'Microbiology', 'A woman in her 30s has days of suprapubic pain, dysuria and a temperature of 38 °C; no flank tenderness. Urine has WBCs and RBCs. What is the diagnosis?', 'Cystitis', ['Pyelonephritis', 'Urethritis', 'Kidney stone'], 'No flank tenderness.'),
  Q(55, 'Physiology', 'A woman climbing a mountain becomes cyanotic. What changes?', 'Pulmonary arterial pressure rises', ['Cerebral blood flow rises', 'PaCO2 rises', 'Systemic vascular resistance falls'], 'Hypoxic vasoconstriction is unique to the lung.'),
  Q(57, 'Endocrinology', 'A 16-year-old with BMI 16 skips breakfast and lunch and eats only a burger, fries and pie for dinner. What is she most lacking?', 'Calories', ['Iron', 'Calcium', 'Protein'], 'Her intake is far too low in energy.'),
];
