/**
 * Past Step 1 · Recall set 58 (undated): questions rebuilt from "Super
 * Human", one student's Arabic list of about 35 Step 1 recalls that they say
 * were not in the earlier shared lists, from a large recall compilation. The
 * notes give no exam date.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; the answers follow
 * standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's place
 * in the list (the list is unnumbered). Choices are shuffled when played.
 * Only append: a question's position is part of its rating id.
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


export const RECALL_SET_58 = [
  Q(1, 'Behavioral Science', 'The same data give a 95% and a 99% confidence interval. Which is wider?', 'The 99% interval', ['The 95% interval', 'They are the same width', 'It depends on the p-value'], 'More confidence needs a wider range.'),
  Q(2, 'Behavioral Science', 'A man who speaks no English has cancer. His daughter offers to interpret; a professional interpreter can come tomorrow. It is not an emergency. What do you do?', 'Wait for the professional interpreter', ['Let the daughter interpret now', 'Use gestures and written diagrams', 'Tell the daughter and let her explain'], 'Family interpreters can filter or soften what is said.'),
  Q(3, 'Behavioral Science', 'A woman due in a month is upset because friends say her dog and cat will give the baby allergies. What do you say?', 'She can keep them; early pet exposure does not raise allergy risk', ['She must give them away', 'Keep them outside the house only', 'Keep them away until the child is 5'], 'Early pet exposure may even lower allergy risk.'),
  Q(6, 'Biochemistry', 'A 4-year-old boy has adrenal insufficiency and white matter disease, with a high ratio of very-long-chain fatty acids (C26:0/C22:0). Where is the defect?', 'Peroxisome', ['Proteasome', 'Mitochondria', 'Lysosome'], 'X-linked adrenoleukodystrophy: VLCFA cannot enter peroxisomes for β-oxidation.'),
  Q(7, 'Endocrinology', 'Cells are resistant to thyroid hormone; TSH, T4 and T3 are all very high. Where is the defect?', 'Nucleus (thyroid hormone receptor)', ['Cytoplasm', 'Mitochondria', 'Cell surface receptor'], 'Thyroid hormone receptors are nuclear.'),
  Q(10, 'Immunology', 'What do CD8+ T cells and NK cells have in common?', 'They kill by perforin and granzymes', ['They need MHC I to recognize targets', 'They are activated by IL-4', 'They make antibodies'], 'Both induce apoptosis in target cells.'),
  Q(12, 'Pathology', 'A tumor compresses the optic nerve and damages its axons. Where is chromatolysis seen?', 'Retinal ganglion cells', ['Rods and cones', 'Bipolar cells', 'Lateral geniculate neurons'], 'The optic nerve is made of ganglion cell axons; chromatolysis occurs in the injured cell body.'),
  Q(13, 'Physiology', 'Muscle spindle activity is recorded at rest and with gamma motor neurons stimulated. What happens to spindle sensitivity?', 'It increases', ['It decreases', 'It does not change', 'It becomes irregular'], 'Gamma neurons tighten the intrafusal fibers.'),
  Q(14, 'Anatomy', 'A woman has a painful swelling at the posterior labia, at 4 or 8 o\'clock. Which gland is involved?', 'Greater vestibular (Bartholin) gland', ['Skene glands', 'Lesser vestibular glands', 'Sebaceous glands'], 'Bartholin cyst or abscess.'),
  Q(15, 'Anatomy', 'After trauma a patient has lost the intrinsic muscles of the hand. Which root?', 'T1', ['C5', 'C7', 'T3'], 'The lower trunk (C8–T1) supplies the intrinsic hand muscles.'),
  Q(16, 'Anatomy', 'After trauma a man has bilateral Babinski signs and no sensation below the inguinal ligament. Where is the lesion?', 'Lower thoracic spinal cord (T12 level)', ['Lumbar nerve roots', 'Cervical cord', 'Cauda equina|gives lower motor neuron signs'], 'Upper motor neuron signs mean the cord; the inguinal ligament is the L1 dermatome.'),
  Q(18, 'Cardiology', 'A woman has restrictive heart disease with both atria dilated; no infection, alcohol or chronic inflammation. Eosinophils are 30%. What is the diagnosis?', 'Eosinophilic (Loeffler) endomyocarditis', ['Amyloidosis', 'Hemochromatosis', 'Sarcoidosis'], 'Eosinophil toxins cause endomyocardial fibrosis.'),
  Q(19, 'Psychiatry', 'A student stays up late studying and gaming, wakes late and falls asleep on the 7:30 school bus; no caffeine. What is the problem?', 'Circadian rhythm (delayed sleep phase) mismatch with the school schedule', ['Narcolepsy', 'Obstructive sleep apnea', 'Major depression'], 'His sleep clock is shifted later.'),
  Q(20, 'Pathology', 'A child has retinoblastoma in the right eye only; no family history. Where are RB1 mutations found?', 'Both alleles in the right eye tumor only; germ cells and other cells are normal', ['One allele in every cell, including germ cells', 'Both alleles in both eyes', 'Germ cells only'], 'Sporadic RB needs two somatic hits in one cell.'),
  Q(21, 'Endocrinology', 'An otherwise normal 18-year-old boy has tender breast enlargement on both sides. What causes it?', 'High estrogen-to-testosterone ratio during puberty', ['46,XX/46,XY mosaicism', 'Androgen insensitivity', 'Prolactinoma'], 'Pubertal gynecomastia usually resolves.'),
  Q(22, 'Physiology', 'How do a marathon runner\'s muscles differ from a sprinter\'s?', 'More mitochondria and capillaries, less glycolytic capacity', ['Fewer mitochondria, more glycolytic capacity', 'More type IIb fibers', 'Larger fibers with less myoglobin'], 'Type I fibers dominate in endurance athletes.'),
  Q(23, 'Pathology', 'After chemotherapy for leukemia a patient develops tumor lysis syndrome. What is expected?', 'Low calcium, high phosphate, high potassium, high uric acid', ['High calcium, low phosphate', 'Low potassium, low uric acid', 'All normal'], 'Phosphate binds calcium.'),
  Q(24, 'Endocrinology', 'An older man has impotence from testicular failure. Which pattern fits?', 'Testosterone low, FSH high, LH high', ['Testosterone low, FSH low, LH low', 'Testosterone high, LH low', 'Testosterone normal, FSH low'], 'Primary hypogonadism removes negative feedback.'),
  Q(26, 'Pathology', 'A man had a kidney cancer removed and radiation for 18 months. Later his left ureter and kidney are dilated. Why?', 'Retroperitoneal fibrosis', ['Metastasis', 'Urothelial carcinoma', 'Kidney stone'], 'Radiation can cause retroperitoneal fibrosis that traps the ureters.'),
  Q(27, 'Pharmacology', 'A patient has granulomatosis with polyangiitis. What is the best treatment?', 'Cyclophosphamide (with steroids)', ['Prednisone alone', 'Cyclosporine', 'Methotrexate alone'], 'Or rituximab.'),
  Q(28, 'Anatomy', 'After a stab wound in the neck one hemidiaphragm is raised and moves paradoxically. Which nerve?', 'Phrenic nerve', ['Vagus nerve', 'Accessory nerve', 'Recurrent laryngeal nerve'], 'C3–C5.'),
  Q(29, 'Microbiology', 'How does H. pylori survive in the stomach?', 'Urease makes ammonia to neutralize acid', ['Catalase', 'A thick capsule', 'Spore formation'], 'Also the basis of the breath test.'),
  Q(30, 'Pharmacology', 'Epinephrine is given after doxazosin. What happens to blood pressure?', 'It falls (β2 vasodilation is unopposed)', ['It rises more than usual', 'No change', 'It rises then falls'], 'Epinephrine reversal: α1 is blocked.'),
  Q(31, 'Physiology', 'A man aspirates a seed that blocks the right main bronchus. What is the PO2 in capillaries beyond the block?', 'Close to mixed venous PO2', ['Higher than arterial PO2', 'Equal to alveolar PO2 of the left lung', 'Zero'], 'No ventilation: a shunt.'),
  Q(36, 'Cardiology', 'A child with patent ductus arteriosus. Which finding?', 'Bounding pulses with low diastolic pressure', ['Weak pulses', 'Narrow pulse pressure', 'Pulsus paradoxus'], 'Run-off from the aorta to the pulmonary artery widens pulse pressure.'),
];
