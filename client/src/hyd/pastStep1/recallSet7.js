/**
 * Past Step 1 · Recall set 7 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (about 110 recalls, translated, often rough), from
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

export const RECALL_SET_7 = [
  Q(2, 'Immunology', 'Hereditary angioedema: what causes the swelling?', 'Bradykinin (C1 inhibitor missing)', ['Histamine', 'IgE', 'Leukotrienes'], 'C4 low; avoid ACE inhibitors.'),
  Q(4, 'Microbiology', 'Isoniazid must be activated by which bacterial enzyme?', 'Catalase-peroxidase (KatG)', ['β-lactamase', 'DNA gyrase', 'Arabinosyl transferase'], 'Loss of KatG gives resistance.'),
  Q(5, 'Pharmacology', 'Cocaine excites the CNS by?', 'Blocking reuptake of dopamine, norepinephrine and serotonin', ['Releasing GABA', 'Blocking NMDA', 'Opioid agonism'], 'Also a local anesthetic.'),
  Q(6, 'Pharmacology', 'Warfarin and phenytoin are mainly metabolized by?', 'CYP2C9', ['CYP1A2', 'CYP2D6', 'CYP3A4'], '1A2: theophylline; 2D6: many CNS drugs; 3A4: most drugs.'),
  Q(8, 'Pharmacology', 'Bleeding after adding ciprofloxacin to warfarin. Why?', 'Cipro inhibits warfarin metabolism (and kills vitamin K–making gut flora)', ['Cipro induces P450', 'Cipro blocks platelets', 'Cipro raises vitamin K'], 'Check INR.'),
  Q(10, 'Microbiology', 'Fever and rose spots on the abdomen. Organism?', 'Salmonella typhi', ['Shigella', 'Rickettsia', 'Measles'], 'Spread person to person; humans only.'),
  Q(12, 'Behavioral Science', 'A competent patient with heart failure chooses DNR; her husband objects. Action?', 'Follow the patient', ['Follow the husband', 'Ethics committee first', 'Court order'], 'Autonomy.'),
  Q(13, 'Behavioral Science', 'A heart failure patient asks how to know when fluid is building. Advice?', 'Weigh yourself every day', ['Nothing can predict it', 'Check pulse', 'Watch your mood'], 'Weight gain is early.'),
  Q(15, 'Anatomy', 'Childbirth tear of the posterior vagina and anal sphincter with incontinence. Nerve?', 'Pudendal nerve', ['Obturator', 'Genitofemoral', 'Ilioinguinal'], 'S2–S4.'),
  Q(16, 'Physiology', 'Six months after menopause with low libido. Vaginal exam shows?', 'Thin wall with shallow rugae', ['Prolapse', 'Thick mucosa', 'Discharge'], 'Low estrogen atrophy.'),
  Q(17, 'Pathology', 'A congested spleen grossly shows?', 'Enlarged red pulp', ['Enlarged white pulp', 'Infarcts', 'Fibrosis'], 'Passive congestion.'),
  Q(18, 'Immunology', 'Penicillin-induced interstitial nephritis is driven by?', 'T cells (type IV) with eosinophils', ['IgE only', 'Immune complexes only', 'Complement'], 'Rash, fever, eosinophiluria.'),
  Q(21, 'Pharmacology', 'A drug raises systolic, lowers diastolic BP; after an α blocker both fall. Drug?', 'Epinephrine', ['Norepinephrine', 'Phenylephrine', 'Isoproterenol'], 'Epinephrine reversal.'),
  Q(22, 'Biochemistry & Genetics', 'A child with white hair and light-sensitive eyes. Enzyme?', 'Tyrosinase', ['Phenylalanine hydroxylase', 'Homogentisate oxidase', 'DOPA decarboxylase'], 'Albinism.'),
  Q(23, 'Immunology', 'Albinism, recurrent infections, giant granules. Gene?', 'LYST (Chédiak-Higashi)', ['NADPH oxidase', 'CD18', 'WAS'], 'Microtubule trafficking defect.'),
  Q(24, 'Biochemistry & Genetics', 'In ADA-deficient SCID, which nucleoside builds up?', 'Adenosine (deoxyadenosine)', ['Inosine', 'Guanosine', 'Uric acid'], 'Toxic to lymphocytes.'),
  Q(25, 'Pathology', 'First step in fatty streak formation?', 'Endothelial dysfunction', ['Smooth muscle migration', 'Calcification', 'Plaque rupture'], 'Then LDL and macrophages.'),
  Q(26, 'Pathology', 'A thrombus in an aortic aneurysm with lines of Zahn is mostly?', 'Fibrin and platelets', ['Red cells only', 'Tumor cells', 'Calcium'], 'Laid down in flowing blood.'),
  Q(27, 'Pharmacology', 'Hypertensive crisis after cheese with which drug?', 'MAO inhibitor', ['SSRI', 'TCA', 'Lithium'], 'Tyramine.'),
  Q(29, 'Microbiology', 'Tapeworm from raw fish?', 'Diphyllobothrium latum', ['Taenia solium', 'Taenia saginata', 'Echinococcus'], 'B12 deficiency.'),
  Q(30, 'Pharmacology', 'Newborn gonococcal conjunctivitis prevention?', 'Erythromycin eye ointment', ['Silver nitrate drops', 'Oral penicillin', 'Nothing'], 'At birth.'),
  Q(32, 'Immunology', 'Diabetic foot infections are partly due to poor?', 'Neutrophil function', ['B cells', 'Complement', 'NK cells'], 'High glucose.'),
  Q(34, 'Physiology', 'In a hot dry desert, the main way of losing heat?', 'Evaporation of sweat', ['Radiation', 'Conduction', 'Convection'], 'Works when air is hotter than skin.'),
  Q(35, 'Pathology', 'A tumor gene that works when only one copy is mutated is?', 'Proto-oncogene', ['Tumor suppressor', 'Caretaker', 'Housekeeping'], 'Gain of function.'),
  Q(37, 'Biochemistry & Genetics', 'Sonic hedgehog defects cause?', 'Holoprosencephaly', ['Limb reversal', 'Spina bifida', 'Situs inversus'], 'Midline.'),
  Q(38, 'Biochemistry & Genetics', 'HOX gene mutations cause?', 'Appendages in the wrong place', ['Holoprosencephaly', 'Cleft palate', 'Heart defect'], 'Body plan.'),
  Q(41, 'Anatomy', 'Widening the deep ring in indirect hernia repair can damage?', 'Conjoint tendon (inguinal falx)', ['Femoral nerve', 'Round ligament', 'Pectineal ligament'], 'Medial support.'),
  Q(42, 'Physiology', 'Narcolepsy sleep studies show?', 'Going straight into REM', ['No REM', 'Long stage 3', 'Alpha waves only'], 'Hypocretin.'),
  Q(43, 'Biochemistry & Genetics', 'PGH2 is precursor to?', 'PGI2 and TXA2', ['Leukotrienes', 'Arachidonic acid', 'Lipoxins'], 'COX product.'),
  Q(45, 'Pharmacology', 'Epidural anesthetic for labor?', 'Lidocaine or bupivacaine (amide)', ['Atropine', 'Succinylcholine', 'Morphine alone'], 'Na channel blocker.'),
  Q(47, 'Microbiology', 'Fever with bleeding after travel to Central Africa. Virus?', 'Ebola', ['EEE', 'VEE', 'Dengue'], 'Filovirus.'),
  Q(50, 'Pathology', 'A teen with painful nodules and draining tracts in the armpit. Diagnosis?', 'Hidradenitis suppurativa', ['Acne', 'Folliculitis', 'Lymphadenitis'], 'Apocrine areas.'),
  Q(53, 'Anatomy', 'Brachial plexus block goes between?', 'Anterior and middle scalene muscles', ['Sternocleidomastoid and trapezius', 'Posterior scalene and levator', 'Clavicle and first rib'], 'Interscalene.'),
  Q(55, 'Behavioral Science', 'A small study finds no difference though one exists. Error?', 'Type II', ['Type I', 'Selection bias', 'Confounding'], 'Low power.'),
  Q(56, 'Behavioral Science', 'A test sample does not represent the population. Problem with?', 'External validity (generalizability)', ['Reliability', 'Precision', 'Power'], 'Sampling.'),
  Q(58, 'Behavioral Science', 'A child has low glucose only when mom is present; meter checks fine. Diagnosis?', 'Factitious disorder imposed on another', ['Insulinoma', 'Malingering', 'Somatic disorder'], 'Munchausen by proxy.'),
  Q(59, 'Behavioral Science', 'A 4-year-old girl with vaginal discharge; abuse suspected. Next step?', 'Talk with the mother and examine; report if abuse', ['Ignore', 'Antibiotics only', 'Police first'], 'Child safety.'),
  Q(60, 'Behavioral Science', 'A patient who fainted before at blood draws is dizzy again. Do what?', 'Lay him down', ['Sit him up', 'Give water', 'Proceed quickly'], 'Vasovagal.'),
  Q(62, 'Behavioral Science', 'An old man with lung cancer keeps interrupting about the diagnosis. Defense?', 'Denial', ['Projection', 'Regression', 'Sublimation'], 'Refuses to accept.'),
  Q(66, 'Biochemistry & Genetics', 'Merlin (NF2 protein) links?', 'The cytoskeleton to the cell membrane', ['DNA to histones', 'Mitochondria to ER', 'Ras to GAP'], 'Tumor suppressor.'),
  Q(67, 'Pharmacology', 'Drug for Wilson disease?', 'Penicillamine', ['Deferoxamine', 'EDTA', 'Dimercaprol'], 'Copper chelator.'),
  Q(70, 'Biochemistry & Genetics', 'Insulin activates which enzyme?', 'PFK-2 (in liver)', ['Glucagon receptor', 'Glycogen phosphorylase', 'Hormone-sensitive lipase'], 'Raises F-2,6-BP; glycolysis.'),
  Q(72, 'Immunology', 'Endotoxin receptor?', 'CD14 with TLR4', ['TLR3', 'CD3', 'CD40'], 'Septic shock.'),
  Q(73, 'Microbiology', 'Spherules with endospores in a Californian. Organism?', 'Coccidioides', ['Histoplasma', 'Blastomyces', 'Paracoccidioides'], 'San Joaquin Valley.'),
  Q(74, 'Pathology', 'Hodgkin lymphoma: classic site?', 'Anterior mediastinum (nodular sclerosis)', ['Posterior mediastinum', 'Hilar only', 'Pleura'], 'Young women.'),
  Q(75, 'Pharmacology', 'Tapeworm treatment?', 'Praziquantel', ['Mebendazole', 'Ivermectin', 'Metronidazole'], 'Also flukes.'),
  Q(76, 'Pathology', 'Fever after cesarean despite antibiotics. Concern?', 'Pelvic abscess (or septic thrombophlebitis)', ['UTI', 'Atelectasis', 'Drug fever'], 'Imaging.'),
  Q(78, 'Pharmacology', 'Prophylaxis for Pneumocystis in HIV?', 'TMP-SMX', ['Azithromycin', 'Fluconazole', 'Acyclovir'], 'CD4 below 200.'),
  Q(79, 'Pathology', 'Which marker falls when RA treatment works?', 'CRP (and ESR)', ['Rheumatoid factor', 'Anti-CCP', 'ANA'], 'Acute phase.'),
  Q(80, 'Immunology', 'MHC restriction of T cells is set during?', 'Positive selection in the thymic cortex', ['Negative selection', 'Peripheral tolerance', 'Bone marrow'], 'Cortex.'),
  Q(82, 'Immunology', 'Screening test for chronic granulomatous disease?', 'Dihydrorhodamine (DHR) flow test', ['Sweat test', 'CH50', 'Nitroblue in serum'], 'NADPH oxidase.'),
  Q(83, 'Pharmacology', 'Cetuximab does not work in colon cancer with which mutation?', 'KRAS', ['EGFR', 'APC', 'p53'], 'Downstream activation.'),
  Q(84, 'Microbiology', 'Best imaging for osteomyelitis?', 'MRI', ['X-ray', 'CT', 'Ultrasound'], 'Early changes.'),
  Q(85, 'Pharmacology', 'Cocaine reward comes from more dopamine in?', 'Nucleus accumbens', ['Substantia nigra', 'Locus ceruleus', 'Raphe nuclei'], 'Mesolimbic.'),
  Q(86, 'Anatomy', 'VSD repair risks injury to?', 'Bundle of His', ['SA node', 'AV node', 'Purkinje only'], 'Runs along the septum.'),
  Q(87, 'Pharmacology', 'Metoclopramide can cause?', 'Dystonia and parkinsonism', ['Constipation', 'Hypertension', 'Hypoglycemia'], 'D2 block.'),
  Q(88, 'Physiology', 'Pulmonary embolism blood gas?', 'Low O2, low CO2, respiratory alkalosis', ['High CO2', 'Metabolic acidosis', 'Normal'], 'Hyperventilation.'),
  Q(89, 'Physiology', 'High potassium on ECG?', 'Peaked T waves', ['U waves', 'Delta waves', 'Long QT'], 'Then wide QRS.'),
  Q(90, 'Pathology', 'Continuous machine murmur under the left clavicle. Diagnosis?', 'Patent ductus arteriosus', ['VSD', 'ASD', 'Coarctation'], 'Close with indomethacin.'),
  Q(92, 'Pharmacology', 'Statin not enough. What can be added?', 'Ezetimibe (or a bile acid resin)', ['Niacin first', 'Fibrate alone', 'Aspirin'], 'Lower LDL.'),
  Q(93, 'Pathology', 'Tender thyroid with high T4 and low uptake. Diagnosis?', 'Subacute granulomatous thyroiditis', ['Graves', 'Toxic adenoma', 'Hashimoto'], 'Granulomas.'),
  Q(94, 'Pathology', 'Autoimmune Addison disease histology?', 'Lymphocytic infiltrate with cortical atrophy', ['Granulomas', 'Hemorrhage', 'Metastases'], 'Medulla spared.'),
  Q(95, 'Physiology', 'Short boy with delayed bone age and a family history of late bloomers. Diagnosis?', 'Constitutional growth delay', ['GH deficiency', 'Hypothyroidism', 'Turner'], 'Normal adult height.'),
  Q(96, 'Pathology', 'A pancreatic pseudocyst usually sits in?', 'Lesser sac', ['Greater sac', 'Pelvis', 'Retroperitoneum only'], 'Behind the stomach.'),
  Q(98, 'Physiology', 'Fat in the duodenum releases?', 'CCK', ['Gastrin', 'Secretin only', 'Motilin'], 'Gallbladder contraction.'),
  Q(99, 'Pathology', 'Most common site of diverticula in Western adults?', 'Sigmoid colon', ['Cecum', 'Rectum', 'Transverse'], 'High pressure.'),
  Q(100, 'Pathology', 'Many colon polyps. Gene?', 'APC', ['KRAS', 'p53', 'MLH1'], 'FAP.'),
  Q(101, 'Pathology', 'Follicular lymphoma translocation?', 't(14;18) BCL2', ['t(8;14)', 't(11;14)', 't(9;22)'], 'Blocks apoptosis.'),
  Q(102, 'Pathology', 'Family bleeding, long aPTT, platelet adhesion defect. Diagnosis?', 'Von Willebrand disease', ['Hemophilia A', 'Glanzmann', 'ITP'], 'Ristocetin test.'),
  Q(104, 'Pharmacology', 'Isotretinoin in early pregnancy causes defects of?', 'Face and skull, heart, thymus and brain', ['Limbs only', 'Kidney', 'Teeth'], 'Vitamin A.'),
  Q(105, 'Anatomy', 'Which artery can compress CN III?', 'Posterior communicating (aneurysm)', ['Anterior cerebral', 'Basilar', 'Vertebral'], 'Blown pupil.'),
  Q(106, 'Anatomy', 'Palmar hyperhidrosis is treated by cutting?', 'Thoracic sympathetic chain', ['Vagus', 'Median nerve', 'Phrenic'], 'Sweat glands use sympathetic cholinergic fibers.'),
  Q(107, 'Anatomy', 'Spinal accessory nerve injury causes loss of?', 'Shrugging', ['Elbow flexion', 'Arm abduction to 15°', 'Swallowing'], 'Trapezius.'),
  Q(109, 'Pharmacology', 'Drug for anorexia nervosa with weight gain? (besides therapy)', 'Olanzapine', ['Bupropion', 'Stimulant', 'Topiramate'], 'Atypical antipsychotic.'),
  Q(111, 'Anatomy', 'Lymph from most of the breast drains to?', 'Axillary nodes', ['Internal thoracic only', 'Cervical', 'Inguinal'], 'Anterior (pectoral) group.'),
  // Picture recalls added later
  { ...Q(20, 'Anatomy', 'A newborn has no breath sounds on one side; imaging shows the chest filled by the heart and other lung, with no lung tissue on that side. Diagnosis?', 'Pulmonary agenesis (or aplasia)', ['Pneumothorax|would show air, not an absent lung', 'Congenital diaphragmatic hernia|bowel would be seen in the chest', 'Respiratory distress syndrome|bilateral ground glass'], 'Failure of the lung bud on that side to develop.'), img: IMG + 'x07-20.jpg', imgAlt: 'Coronal chest CT of a newborn' },
];
