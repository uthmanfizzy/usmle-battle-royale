/**
 * Past Step 1 · Recall set 2 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (about 90 recalls, many with the choices) from a large
 * recall compilation. The list gives no exam date.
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

export const RECALL_SET_2 = [
  Q(1, 'Pathology', 'Why is the platelet count often high in polycythemia vera?', 'JAK2 mutation makes progenitors hypersensitive to growth factors such as thrombopoietin', ['Excess IL-4', 'Excess IL-12', 'Excess erythropoietin'], 'JAK2 V617F signals for EPO, TPO and G-CSF receptors; EPO itself is low in PV.'),
  Q(2, 'Pharmacology', 'Which drug taken with levofloxacin lowers its absorption?', 'Calcium carbonate', ['Omeprazole', 'Ranitidine', 'Metoclopramide'], 'Divalent cations (Ca, Mg, Al, Fe) chelate fluoroquinolones and tetracyclines.'),
  Q(3, 'Pharmacology', 'A man on aspirin, a statin and metoprolol has a coronary stent placed. Which drug is added?', 'Clopidogrel', ['Abciximab long term', 'Argatroban', 'Warfarin'], 'Dual antiplatelet therapy prevents stent thrombosis.'),
  Q(4, 'Pathology', 'A recent Asian immigrant who smokes, eats much salted and red meat and has H pylori. Biggest risk for gastric adenocarcinoma?', 'H pylori infection', ['Smoking', 'Red meat', 'Alcohol'], 'H pylori is the strongest single risk; nitrosamines in smoked and salted food add to it. (The recall chose diet.)'),
  Q(6, 'Behavioral Science', 'To study OCPs and DVT, people are recruited by random phone calls. Which bias is likely?', 'Selection bias', ['Recall bias', 'Lead-time bias', 'Observer bias'], 'Those reachable and willing by phone are not representative.'),
  Q(7, 'Pharmacology', 'A patient takes methotrexate for 3 weeks. Expected lab change?', 'Raised homocysteine', ['Lower hemoglobin synthesis', 'Raised methionine', 'Lower MCV'], 'Less tetrahydrofolate means less methyl-THF to remethylate homocysteine.'),
  Q(10, 'Pharmacology', 'Which anticoagulant is teratogenic?', 'Warfarin', ['Heparin', 'Enoxaparin', 'Fondaparinux'], 'Crosses the placenta: nasal hypoplasia, stippled epiphyses.'),
  Q(11, 'Pharmacology', 'Treatment of DVT in pregnancy?', 'Low-molecular-weight heparin (enoxaparin)', ['Warfarin', 'Rivaroxaban', 'Aspirin'], 'Does not cross the placenta.'),
  Q(12, 'Pathology', 'Quadruple screen in an open neural tube defect?', 'AFP high; hCG, estriol and inhibin A normal', ['All high', 'AFP low, hCG high', 'All low'], 'Down syndrome: AFP and estriol low, hCG and inhibin high.'),
  Q(13, 'Physiology', 'Chronic severe kyphoscoliosis. Blood gases?', 'PO2 low, PCO2 high, pH near normal, bicarbonate high', ['PCO2 low', 'Bicarbonate low', 'pH high, PCO2 low'], 'Restrictive hypoventilation with renal compensation.'),
  Q(14, 'Physiology', 'A diabetic has metabolic acidosis, glucose 180 and very high urea and creatinine. Cause?', 'Renal failure', ['DKA', 'Lactic acidosis', 'Vomiting'], 'Glucose too low for DKA.'),
  Q(15, 'Behavioral Science', 'A malnourished, dirty 35-year-old with Down syndrome misses visits; his relative refuses to leave the room. What do you do?', 'Report to adult protective services', ['Respect the relative', 'Interview them together', 'Call the police'], 'Possible neglect and financial abuse of a vulnerable adult.'),
  Q(16, 'Microbiology', 'At 16 weeks a woman gets a rash spreading down from the face with postauricular nodes. Main risk?', 'Congenital rubella (deafness, cataracts, PDA)', ['Encephalitis in the mother', 'Hydrops', 'Limb hypoplasia'], 'Togavirus.'),
  Q(17, 'Microbiology', 'A 20-year-old man with mumps. Most likely complication?', 'Orchitis', ['Pancreatitis', 'Meningitis', 'Deafness'], 'Common after puberty.'),
  Q(18, 'Biochemistry & Genetics', 'Most common genetic cause of Turner syndrome?', 'Loss of one X chromosome by meiotic nondisjunction (45,X)', ['Isochromosome Xq', 'Microdeletion', 'Ring X'], 'Isochromosomes and mosaicism are less common.'),
  Q(19, 'Pharmacology', 'An asthma patient gets hoarseness from inhaled steroids and wants another controller. Which?', 'Montelukast', ['Tiotropium', 'Ipratropium', 'Higher steroid dose'], 'Oral leukotriene receptor antagonist.'),
  Q(21, 'Pharmacology', 'Inhaled nitric oxide for acute pulmonary hypertension activates?', 'Guanylyl cyclase', ['Adenylyl cyclase', 'Phospholipase C', 'Tyrosine kinase'], 'cGMP relaxes smooth muscle.'),
  Q(22, 'Biochemistry & Genetics', 'A pedigree shows the mother is a CF carrier; the father\'s family is unknown. Best way to judge the baby\'s risk?', 'Test the father for CFTR mutations', ['Test the mother again', 'Test the grandparents', 'Do nothing'], 'The child is at risk only if the father is also a carrier.'),
  Q(23, 'Microbiology', 'Atypical pneumonia in a man with pet birds. Organism?', 'Chlamydophila psittaci', ['Coxiella', 'Histoplasma', 'Francisella'], 'Parrots and other birds.'),
  Q(25, 'Anatomy', 'The common carotid artery comes from which pharyngeal arch?', 'Third', ['Fourth', 'Sixth', 'Second'], 'Fourth: aortic arch and right subclavian; sixth: pulmonary arteries and ductus.'),
  Q(26, 'Behavioral Science', 'Best test strategy for a new disease?', 'High-sensitivity test to screen, high-specificity test to confirm', ['High specificity first', 'Only sensitive tests', 'Only specific tests'], 'SNOUT and SPIN.'),
  Q(27, 'Pharmacology', 'Restless legs at night. Treatment?', 'Ropinirole (dopamine agonist)', ['Haloperidol', 'Diphenhydramine', 'Benzodiazepine first'], 'Check iron too.'),
  Q(28, 'Pharmacology', 'A heavy smoker with restless legs also has Buerger disease. Which dopamine agonist is avoided?', 'Bromocriptine', ['Ropinirole', 'Pramipexole', 'Rotigotine'], 'Ergot derivative: vasospasm.'),
  Q(29, 'Behavioral Science', 'A man with widespread cancer and life expectancy under 6 months. Hospice?', 'He qualifies now and can receive care until death', ['He needs an oncologist\'s sign-off that treatment is futile', 'Only after 6 months', 'Only if bedbound'], 'Hospice requires an expected life under 6 months.'),
  Q(30, 'Pharmacology', 'A new drug is compared with existing drugs in a large trial. Phase?', 'Phase III', ['Phase I', 'Phase II', 'Phase IV'], 'Large comparative trial before approval.'),
  Q(31, 'Behavioral Science', 'A man admits he drinks too much but fears telling his drinking friends. Stage of change?', 'Contemplation', ['Precontemplation', 'Action', 'Maintenance'], 'Aware but not yet acting.'),
  Q(32, 'Pathology', 'Which part of the kidney is prone to ischemic necrosis in diabetes?', 'Renal papillae', ['Proximal tubule', 'Distal tubule', 'Glomeruli'], 'Papillary necrosis.'),
  Q(34, 'Pathology', 'Zigzag visual aura before a migraine comes from?', 'Visual cortex (cortical spreading depression)', ['Retina', 'Optic tract', 'Lateral geniculate'], 'Fortification spectra.'),
  Q(35, 'Biochemistry & Genetics', 'An autosomal recessive disease affects 1 in 10,000. Carrier frequency?', '1 in 50', ['1 in 100', '1 in 10,000', '1 in 25'], 'q = 1/100; 2pq ≈ 2q = 1/50.'),
  Q(36, 'Pathology', 'A 70-year-old man has bilateral hydronephrosis. Cause?', 'Benign prostatic hyperplasia', ['Kidney stone', 'Renal cell carcinoma', 'Ureteral tumor'], 'Bladder outlet obstruction affects both kidneys.'),
  Q(37, 'Pharmacology', 'A man treated for depression gets severe hypertension with headache after wine. Drug mechanism?', 'MAO inhibition', ['Serotonin reuptake inhibition', 'α2 blockade', 'NE reuptake inhibition'], 'Tyramine.'),
  Q(38, 'Pathology', 'An elderly man with dementia aspirates and forms a lung abscess. Main cells?', 'Neutrophils', ['Lymphocytes', 'Eosinophils', 'Plasma cells'], 'Liquefactive necrosis.'),
  Q(39, 'Physiology', 'An elderly man faints with sweating and fast heart rate when he skips breakfast. Which fasting level is abnormal?', 'Insulin', ['Glucagon', 'Cortisol', 'GH'], 'Insulinoma: high insulin and C-peptide with low glucose.'),
  Q(41, 'Pharmacology', 'Treatment for opioid-induced constipation?', 'Methylnaltrexone', ['Naloxone IV', 'Loperamide', 'Ondansetron'], 'Peripheral μ antagonist.'),
  Q(43, 'Pharmacology', 'St John\'s wort affects which cytochrome?', 'Induces CYP3A4', ['Inhibits CYP3A4', 'Inhibits CYP2D6', 'Induces CYP1A2'], 'Lowers OCP and cyclosporine levels.'),
  Q(44, 'Pathology', 'Which marker supports ALL?', 'TdT', ['Myeloperoxidase', 'Tartrate-resistant acid phosphatase', 'CD117'], 'Lymphoblasts express TdT.'),
  Q(46, 'Anatomy', 'Pain in the anatomic snuffbox after a fall on the hand. Bone?', 'Scaphoid', ['Lunate', 'Hamate', 'Radius'], 'Risk of avascular necrosis.'),
  Q(48, 'Pathology', 'A ball-like mass in an old lung cavity with hemoptysis, no fever. Diagnosis?', 'Aspergilloma', ['Reactivated TB', 'Lung abscess', 'Lung cancer'], 'Fungus ball in a cavity.'),
  Q(49, 'Pharmacology', 'A pregnant woman on an antithyroid drug develops agranulocytosis. Which drug (first trimester)?', 'Propylthiouracil', ['Methimazole', 'Levothyroxine', 'Propranolol'], 'Both can cause agranulocytosis; PTU is used in the first trimester.'),
  Q(50, 'Anatomy', 'An upright person aspirates. Where does it go?', 'Right lower lobe', ['Left upper lobe', 'Right upper lobe', 'Left lower lobe'], 'The right bronchus is wider and more vertical.'),
  Q(51, 'Pharmacology', 'A patient on doxorubicin. What should be monitored?', 'Cardiac function (echocardiogram)', ['Lung function', 'Hearing', 'Kidney function'], 'Dilated cardiomyopathy; dexrazoxane protects.'),
  Q(52, 'Pathology', 'Main cells in Dupuytren contracture?', 'Myofibroblasts', ['Macrophages', 'Lymphocytes', 'Osteoblasts'], 'Palmar fibromatosis.'),
  Q(53, 'Pharmacology', 'Diarrhea, arthralgia and CNS symptoms with PAS-positive macrophages in the small bowel. Treatment?', 'Long-term antibiotics', ['Gluten-free diet', 'Steroids', 'Surgery'], 'Whipple disease (Tropheryma whipplei).'),
  Q(54, 'Behavioral Science', 'A student scores at the 95th percentile. Closest position?', 'About 2 SD above the mean', ['1 SD', '3 SD', 'At the mean'], 'The 95th percentile is about 1.65 SD; +2 SD is about 97.5%.'),
  Q(55, 'Anatomy', 'The uvula deviates to the right. Lesion?', 'Left vagus nerve', ['Right vagus nerve', 'Left hypoglossal', 'Right glossopharyngeal'], 'The uvula points away from the weak side.'),
  Q(56, 'Pharmacology', 'Best drug for an acute gout attack?', 'Indomethacin (NSAID)', ['Allopurinol', 'Probenecid', 'Febuxostat'], 'Colchicine and steroids also work; do not start allopurinol in an attack.'),
  Q(57, 'Anatomy', 'A tuft of hair over the lower back. Cause?', 'Failure of the vertebral arches to fuse', ['Failure of the neural tube to close at the top', 'Dural tear', 'Herniated disc'], 'Spina bifida occulta.'),
  Q(58, 'Pathology', 'Most common pineal tumor?', 'Germinoma', ['Pinealoma', 'Meningioma', 'Astrocytoma'], 'Like a seminoma.'),
  Q(59, 'Physiology', 'Diabetes insipidus that does not respond to ADH. Type?', 'Nephrogenic', ['Central', 'Psychogenic', 'Dipsogenic'], 'Lithium, hypercalcemia.'),
  Q(60, 'Pathology', 'Common complication after transsphenoidal pituitary surgery?', 'Diabetes insipidus (polyuria and thirst)', ['Hypercalcemia', 'Cushing syndrome', 'Acromegaly'], 'Often temporary.'),
  Q(61, 'Pharmacology', 'Which is an absolute contraindication to tPA?', 'Aortic dissection', ['Age over 75', 'Hypertension 150/90', 'Diabetes'], 'Also recent bleeding or stroke, intracranial tumor.'),
  Q(62, 'Physiology', 'Which factor cross-links fibrin?', 'Factor XIII', ['Factor XII', 'Factor X', 'Factor VIII'], 'Activated by thrombin.'),
  Q(63, 'Pathology', 'Vasculitis with transmural fibrinoid necrosis of medium arteries. Diagnosis?', 'Polyarteritis nodosa', ['Giant cell arteritis', 'Kawasaki', 'Wegener'], 'Lesions of different ages.'),
  Q(64, 'Biochemistry & Genetics', 'Glucokinase is missing. Which enzyme takes over?', 'Hexokinase', ['Glucose-6-phosphatase', 'Phosphofructokinase', 'Pyruvate kinase'], 'Low Km; inhibited by glucose-6-phosphate.'),
  Q(66, 'Immunology', 'Which cytokine drives fibrinogen and other acute-phase proteins?', 'IL-6', ['IL-10', 'IL-4', 'IL-2'], 'IL-1 and TNF help; IL-6 is the main liver signal.'),
  { ...Q(67, 'Microbiology', 'After walking barefoot on a beach, a man has a twisting itchy track under the skin. Parasite?', 'Ancylostoma (cutaneous larva migrans)', ['Strongyloides', 'Enterobius', 'Ascaris'], 'Dog and cat hookworm larvae.'), img: IMG + 'x02-67.jpg', imgAlt: 'Foot with a raised, winding red track' },
  Q(68, 'Microbiology', 'Resistance to β-lactams disappears for good when E coli is grown without the drug. Cause?', 'Loss of the plasmid', ['Point mutation', 'Frameshift mutation', 'Gene downregulation'], 'Plasmids are lost without selection.'),
  Q(69, 'Physiology', 'Why does Cushing syndrome cause hyperglycemia?', 'Cortisol lowers glucose uptake in muscle and fat and raises gluconeogenesis', ['Cortisol blocks insulin release', 'Cortisol raises glucagon only', 'Cortisol destroys β cells'], 'Insulin resistance.'),
  Q(70, 'Physiology', 'At maximal exercise, which rises most from baseline?', 'Cardiac output', ['Heart rate', 'Peripheral resistance|TPR falls.', 'Mean arterial pressure'], 'CO rises up to 4–5 times (HR × SV); HR rises about 2.5–3 times. (The recall chose heart rate.)'),
  Q(74, 'Pathology', 'A young man has sudden dyspnea and absent breath sounds on one side. Cause?', 'Ruptured subpleural bleb', ['Pneumonia', 'Pulmonary embolism', 'Asthma'], 'Spontaneous pneumothorax.'),
  Q(75, 'Microbiology', 'Normal urinalysis (no WBC, nitrite or esterase) but culture grows three different organisms. Next step?', 'Repeat the urine sample', ['Treat all three', 'Give broad-spectrum antibiotics', 'Cystoscopy'], 'Mixed growth suggests contamination.'),
  Q(76, 'Physiology', 'Histamine H1 receptors work through?', 'Gq: phospholipase C, IP3 and DAG', ['Gs', 'Gi', 'Tyrosine kinase'], 'H2 receptors use Gs.'),
  Q(77, 'Pathology', 'After MI with shock, a man has oliguria and high potassium, then polyuria and low potassium. Diagnosis?', 'Acute tubular necrosis', ['Prerenal failure', 'Interstitial nephritis', 'Glomerulonephritis'], 'Muddy brown casts.'),
  { ...Q(78, 'Microbiology', 'Many ring forms and banana-shaped gametocytes in red cells. Species?', 'Plasmodium falciparum', ['P vivax', 'P ovale', 'P malariae'], 'Severe malaria.'), img: IMG + 'x02-78.jpg', imgAlt: 'Blood smear' },
  Q(80, 'Biochemistry & Genetics', 'High dopamine and low norepinephrine. Which enzyme is missing?', 'Dopamine β-hydroxylase', ['Tyrosine hydroxylase', 'DOPA decarboxylase', 'PNMT'], 'Orthostatic hypotension.'),
  Q(81, 'Pathology', 'Neuroblastoma and pheochromocytoma arise from?', 'Neural crest', ['Mesoderm', 'Endoderm', 'Surface ectoderm'], 'Adrenal medulla.'),
  Q(82, 'Pharmacology', 'Treatment of cervical dystonia (torticollis)?', 'Botulinum toxin injection', ['Levodopa', 'Haloperidol', 'Surgery'], 'Relaxes the overactive muscle.'),
  Q(83, 'Pathology', 'A biconvex bleed on head CT after trauma. Diagnosis?', 'Epidural hematoma', ['Subdural hematoma', 'Subarachnoid hemorrhage', 'Intraparenchymal hemorrhage'], 'Middle meningeal artery.'),
  { ...Q(84, 'Microbiology', 'AIDS with CD4 under 100 and visual loss with retinal hemorrhages. Cause?', 'Cytomegalovirus retinitis', ['Toxoplasma', 'HSV', 'Candida'], 'Ganciclovir.'), img: IMG + 'x02-84.jpg', imgAlt: 'Fundus photograph' },
  Q(85, 'Pathology', 'A colon polyp shows serrated, tufted crypts. Type?', 'Hyperplastic polyp', ['Tubular adenoma', 'Villous adenoma', 'Hamartoma'], 'Usually small and left-sided.'),
  { ...Q(86, 'Pathology', 'A woman has a parasagittal brain tumor with psammoma bodies. Diagnosis?', 'Meningioma', ['Glioblastoma', 'Oligodendroglioma', 'Ependymoma'], 'Dural tail, whorls.'), img: IMG + 'x02-86.jpg', imgAlt: 'Brain tumor histology' },
  Q(87, 'Anatomy', 'Cannot speak fluently or repeat but understands. Area?', 'Broca area', ['Wernicke area', 'Arcuate fasciculus', 'Angular gyrus'], 'Inferior frontal gyrus.'),
  Q(88, 'Physiology', 'Hypertension with high sodium. Which supports Conn syndrome?', 'Low potassium (with low renin)', ['High potassium', 'High renin', 'Low aldosterone'], 'Primary hyperaldosteronism.'),
  Q(90, 'Physiology', 'Days of vomiting cause metabolic alkalosis. How does the proximal tubule keep it going?', 'More Na+/H+ exchange (driven by angiotensin II)', ['Less bicarbonate reabsorption', 'More K+ secretion', 'Less H+ secretion'], 'Contraction alkalosis.'),
  // Picture recalls added later
  { ...Q(20, 'Reproductive', 'First-trimester transvaginal ultrasound shown. The small round ring inside the gestational sac is?', 'Yolk sac', ['Amnion', 'Chorion frondosum', 'Umbilical cord'], 'The yolk sac is the first structure seen in the sac, at about 5 weeks.'), img: IMG + 'x02-20.jpg', imgAlt: 'Early pregnancy ultrasound' },
];
