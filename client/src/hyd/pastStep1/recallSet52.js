/**
 * Past Step 1 · Recall set 52 (undated): questions rebuilt from one student's
 * numbered list of 50 Step 1 recalls written in Arabic, with the choices
 * they remembered, from a large recall compilation. The notes give no exam
 * date.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the list. Choices are shuffled when played. Only append: a question's
 * position is part of its rating id.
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

export const RECALL_SET_52 = [
  Q(1, 'Behavioral Science', 'A woman on chemotherapy with about 3 months to live asks to go to hospice. Best reply?', '"Yes, you can go if you are comfortable giving up chemotherapy."', ['"Only if you finish your chemotherapy first."', '"If you go, I cannot treat a pneumonia with antibiotics."', '"If you go, I can no longer be your doctor."'], 'Hospice (Medicare benefit) means giving up curative treatment; comfort care, including antibiotics, continues.'),
  Q(2, 'Physiology', 'A drug lowers afterload. On the pressure-volume loop, what happens to the end-systolic pressure-volume line (A)?', 'Its slope is unchanged; the end-systolic point moves down along it', ['Its slope decreases', 'Its slope increases', 'It shifts to the right'], 'The ESPVR slope reflects contractility, which afterload does not change.'),
  Q(4, 'Anatomy', 'During VSD repair, which nearby structure is most at risk?', 'The bundle of His (and the septal leaflet of the tricuspid valve)', ['Sinoatrial node', 'Left anterior descending artery', 'Mitral anterior leaflet'], 'The conducting bundle runs along the posteroinferior rim of a membranous VSD. (The recall chose the septal tricuspid leaflet.)'),
  Q(7, 'Anatomy', 'A groin bulge lateral to the inferior epigastric vessels. Type of hernia?', 'Indirect inguinal hernia', ['Direct inguinal hernia', 'Femoral hernia', 'Umbilical hernia'], 'Passes through the deep ring; direct hernias are medial.'),
  Q(8, 'Endocrinology', 'Thin young woman with bulimia and amenorrhea. Expected lab finding?', 'Low LH', ['High TSH', 'High FSH', 'High estrogen'], 'Functional hypothalamic amenorrhea: low GnRH, LH and FSH.'),
  Q(9, 'Pathology', 'Cause of osteoporosis after menopause?', 'Increased osteoclast activity', ['Decreased osteoblast activity', 'Vitamin D deficiency', 'Low calcium intake'], 'Estrogen loss raises RANKL and osteoclast survival.'),
  Q(12, 'Immunology', 'Recurrent catalase-positive infections with granulomas. Defect?', 'NADPH oxidase', ['Myeloperoxidase', 'LFA-1', 'Lysosomal trafficking'], 'Chronic granulomatous disease; abnormal nitroblue tetrazolium or DHR test.'),
  Q(13, 'Microbiology', 'Most common cause of tinea capitis?', 'Trichophyton (tonsurans)', ['Microsporum canis', 'Epidermophyton', 'Malassezia'], 'Treat with oral griseofulvin or terbinafine.'),
  Q(14, 'Pharmacology', 'Herpes lesion on the lip. How does acyclovir work?', 'Stops viral DNA synthesis (chain termination by DNA polymerase)', ['Blocks viral uncoating', 'Inhibits neuraminidase', 'Inhibits reverse transcriptase'], 'Needs phosphorylation by viral thymidine kinase first.'),
  Q(15, 'Microbiology', 'AIDS with CD4 of 180. Prophylaxis against?', 'Pneumocystis jirovecii', ['MAC', 'Toxoplasma alone', 'CMV'], 'TMP-SMX below 200; MAC below 50.'),
  Q(16, 'Pathology', 'Enlarged lymph nodes; cells are CD20+, CD5−, CD10+. Gene?', 'BCL2', ['Cyclin D1|mantle cell, CD5+', 'MYC', 'BCR-ABL'], 'Follicular lymphoma, t(14;18).'),
  Q(18, 'Pharmacology', 'Tenofovir is a derivative of?', 'Adenosine monophosphate (nucleotide analog)', ['Thymidine', 'Guanosine', 'Cytidine'], 'It needs no initial phosphorylation.'),
  Q(19, 'Microbiology', 'Infected (mycotic) abdominal aortic aneurysm. Classic organism?', 'Salmonella', ['Campylobacter', 'Bacteroides fragilis', 'Treponema pallidum|thoracic aorta'], 'Salmonella seeds atherosclerotic plaques.'),
  Q(20, 'Biochemistry & Genetics', 'Cofactor of phenylalanine hydroxylase?', 'Tetrahydrobiopterin', ['Pyridoxal phosphate', 'Biotin', 'Thiamine'], 'BH4 defects cause malignant PKU.'),
  Q(21, 'Pathology', 'Nerve damage in B12 deficiency is due to?', 'Demyelination (subacute combined degeneration)', ['Compression', 'Atrophy of neurons', 'Ischemia'], 'Dorsal columns and corticospinal tracts.'),
  Q(23, 'Immunology', 'After splenectomy, which vaccine is most important?', 'Pneumococcal', ['BCG', 'Rotavirus', 'Yellow fever'], 'Also Hib and meningococcal.'),
  Q(24, 'Anatomy', 'After a hand laceration, the patient cannot lift the thumb off the table with the palm down. Tendon?', 'Extensor pollicis longus', ['Abductor pollicis longus', 'Flexor pollicis longus', 'Adductor pollicis'], 'Retropulsion of the thumb.'),
  Q(25, 'Anatomy', 'Finger caught in a jersey; cannot flex the ring finger DIP joint. Muscle and nerve?', 'Flexor digitorum profundus, ulnar nerve part', ['Flexor digitorum superficialis, median nerve', 'Lumbricals, median nerve', 'Interossei, radial nerve'], 'Jersey finger: FDP avulsion; ulnar half of FDP serves ring and little fingers.'),
  Q(26, 'Behavioral Science', 'Cancer deaths: 6 per 100,000 in 50,000 children aged 5–14 and 4 per 100,000 in 150,000 under 5. Crude rate for all?', '4.5 per 100,000', ['5 per 100,000', '10 per 100,000', '9 per 100,000'], '3 + 6 = 9 deaths in 200,000 people.'),
  Q(28, 'Pharmacology', 'Kidney failure with high phosphate. Drug?', 'Sevelamer', ['Calcitriol', 'Furosemide', 'Bisphosphonate'], 'Non-calcium phosphate binder.'),
  Q(30, 'Cardiology', 'DVT followed by a stroke. Cause?', 'Patent foramen ovale (paradoxical embolism)', ['VSD', 'PDA', 'Coarctation'], 'Venous clot crosses to the left side.'),
  Q(32, 'Pharmacology', '9-year-old with absence seizures; ethosuximide not available. Drug?', 'Valproic acid', ['Carbamazepine|can worsen absences', 'Phenytoin', 'Gabapentin'], 'Broad-spectrum.'),
  Q(34, 'Anatomy', 'DiGeorge syndrome results from abnormal development of?', 'Third and fourth pharyngeal pouches', ['First arch', 'Second pouch', 'Fourth arch only'], 'Thymus and parathyroids.'),
  Q(35, 'Pathology', 'Nodular gastric tumor (GIST). Gene?', 'KIT', ['RET', 'APC', 'HER2'], 'Treat with imatinib.'),
  Q(37, 'Cardiology', 'Murmur loudest at the aortic area and radiating to the carotids. Diagnosis?', 'Aortic stenosis', ['Mitral regurgitation', 'Aortic regurgitation', 'Tricuspid regurgitation'], 'Crescendo-decrescendo.'),
  Q(39, 'Physiology', 'ECG with very tall peaked T waves. Cause?', 'Hyperkalemia', ['Hypokalemia', 'Hypercalcemia', 'Hypomagnesemia'], 'Calcium gluconate stabilizes the membrane.'),
  Q(42, 'Pharmacology', 'Patient on corticosteroids. Effect on arachidonic acid, PGH2, thromboxane and leukotriene C4?', 'All decrease', ['Only prostaglandins decrease', 'Leukotrienes increase', 'All increase'], 'Steroids inhibit phospholipase A2.'),
  Q(43, 'Pharmacology', 'A drug lowers acid output whether gastrin, ACh or histamine stimulates it. Mechanism?', 'Blocks the H+/K+ ATPase', ['Blocks H2 receptors', 'Blocks M3 receptors', 'Neutralizes acid'], 'The final common step.'),
  Q(45, 'Pharmacology', 'LDL still high on statin plus ezetimibe. Add?', 'A bile acid resin such as cholestyramine (or a PCSK9 inhibitor)', ['Niacin alone', 'Fish oil', 'Gemfibrozil'], 'Resins block bile acid reabsorption.'),
  Q(46, 'Pharmacology', 'Pancreatitis from triglycerides above 1000. Drug?', 'Fibrate', ['Statin', 'Ezetimibe', 'Cholestyramine|raises triglycerides'], 'Activates PPAR-α and lipoprotein lipase.'),
  Q(47, 'Immunology', 'Macrophage receptor that binds bacterial LPS (with TLR4)?', 'CD14', ['CD3', 'CD19', 'CD40'], 'Triggers cytokine release.'),
  Q(50, 'Pathology', 'Acute pyelonephritis on CT. Where is the inflammation?', 'Renal parenchyma (tubules and interstitium)', ['Glomeruli only', 'Perirenal fat', 'Renal capsule'], 'Ascending infection; spares glomeruli.'),
];
