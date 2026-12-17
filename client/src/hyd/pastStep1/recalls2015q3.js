/**
 * Past Step 1 · 2015, 3rd quarter: one student's recalls of a Step 1 sitting in the 3rd quarter of 2015, with the options and the answers they chose, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer
 * and repeats were left out; answers follow standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why). Choices are shuffled when
 * played. Only append: a question's position is part of its rating id.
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


export const RECALLS_2015_Q3 = [
  Q(2, 'Pathology', 'A woman who has just given birth decides not to breastfeed. Which protein drives involution of the breast tissue?', 'BAX', ['Bcl-2', 'Perforin', 'Granzyme'], 'Hormone withdrawal triggers intrinsic apoptosis; BAX forms pores that release cytochrome c.'),
  Q(3, 'Behavioral Science', 'An elderly man who still manages his daily life comes with his daughter, who says he is forgetful. How should you take the history?', 'Interview them together but direct questions to the patient', ['Direct questions to the daughter', 'Ask the patient to step out', 'Ask the daughter to step out first'], 'A competent patient is the primary source of his own history.'),
  Q(4, 'Behavioral Science', 'A new drug, already tested in small groups of healthy and sick people, is compared with standard care in many patients. Phase?', 'Phase III', ['Phase I', 'Phase II', 'Phase IV'], 'Phase III is a large randomized comparison with current treatment.'),
  Q(5, 'Behavioral Science', 'Researchers want a screening test with fewer false positives. What must increase?', 'Specificity', ['Sensitivity', 'Prevalence', 'Negative predictive value'], 'Specificity = TN/(TN + FP).'),
  Q(6, 'Behavioral Science', 'A mother wants to enroll her 14-year-old son in a clinical trial. Whose agreement is needed?', 'The mother\'s consent with the child\'s assent', ['The mother\'s consent only', 'The child\'s consent only', 'No consent is needed for minors'], 'Minors assent; parents give legal consent.'),
  Q(7, 'Behavioral Science', 'A patient develops end-stage renal disease and cannot pay for dialysis. Which program covers him regardless of age?', 'Medicare', ['Medicaid', 'An HMO', 'Workers\' compensation'], 'Medicare covers people over 65, certain disabilities and ESRD.'),
  Q(8, 'Behavioral Science', 'A plan charges $5 copays in-network and gives no coverage out of network. Type of plan?', 'Health maintenance organization (HMO)', ['Preferred provider organization', 'Point of service plan', 'Fee-for-service indemnity'], 'PPOs cover out-of-network care at higher cost; HMOs do not.'),
  Q(9, 'Behavioral Science', 'A man with end-stage cancer declines a promising trial because he wants to spend his remaining time with family; his wife wants him enrolled. What do you do?', 'Respect his decision', ['Try to convince him to enroll', 'Enroll him at his wife\'s request', 'Ask an ethics committee to override him'], 'A competent patient may refuse any treatment or research.'),
  Q(10, 'Pharmacology', 'Mechanism of letrozole in breast cancer?', 'Inhibits aromatase, blocking estrogen production from androgens', ['Blocks estrogen receptors in breast', 'Degrades estrogen receptors', 'Blocks HER2'], 'Aromatase inhibitors are used in postmenopausal women.'),
  Q(11, 'Microbiology', 'A patient died after pharyngitis with a gray membrane and bull neck. Which organ was likely also damaged?', 'Heart', ['Liver', 'Kidney', 'Spleen'], 'Diphtheria exotoxin causes myocarditis and neuropathy.'),
  Q(12, 'Behavioral Science', 'Effect of increasing sample size on type I error, type II error and power?', 'Type I unchanged, type II down, power up', ['All increase', 'Type I down, type II down, power unchanged', 'Type I up, type II up, power down'], 'α is set in advance; larger samples reduce β.'),
  Q(13, 'Pathology', 'A tissue sample stains positive for desmin. Which cell type?', 'Muscle cells', ['Epithelial cells', 'Neurons', 'Astrocytes'], 'Desmin is the intermediate filament of muscle.'),
  Q(14, 'Biochemistry', 'Why does a heavy drinker become hypoglycemic?', 'Excess NADH converts oxaloacetate to malate, blocking gluconeogenesis', ['Alcohol increases insulin secretion', 'Alcohol speeds glycogen synthesis', 'Alcohol blocks glucose absorption'], 'A high NADH/NAD+ ratio also shifts pyruvate to lactate.'),
  Q(15, 'Biochemistry', 'A patient has painful cramps and red urine after exercise. Missing enzyme?', 'Muscle glycogen phosphorylase', ['Acid maltase', 'Glucose-6-phosphatase', 'Debranching enzyme'], 'McArdle disease; myoglobinuria after exertion.'),
  { ...Q(16, 'Pathology', 'A kidney stone forms in persistently alkaline urine. Composition?', 'Magnesium ammonium phosphate (struvite)', ['Calcium oxalate', 'Uric acid', 'Cystine'], 'Urease-producing bacteria raise urine pH.'), img: IMG + 'q315-16.jpg', imgAlt: 'Kidney with a large stone filling the renal pelvis' },
  Q(17, 'Biochemistry', 'A young patient has cardiomyopathy and exercise intolerance from lysosomal glycogen storage. Deficient enzyme?', 'Acid maltase (acid α-glucosidase)', ['Glycogen phosphorylase', 'Glucose-6-phosphatase', 'Branching enzyme'], 'Pompe disease (type II).'),
  Q(18, 'Pharmacology', 'Days after antibiotics for a respiratory infection a patient has watery diarrhea. Which drug is the classic cause?', 'Clindamycin', ['Doxycycline', 'Azithromycin', 'Metronidazole'], 'Clindamycin is classically linked to C. difficile; fluoroquinolones and cephalosporins also are.'),
  Q(19, 'Pharmacology', 'After treating P. vivax malaria, what prevents relapse?', 'Primaquine', ['Chloroquine', 'Doxycycline', 'Artemether'], 'Primaquine kills liver hypnozoites; check G6PD first.'),
  Q(20, 'Microbiology', 'A young adult has cough, dyspnea and hemolysis with positive cold agglutinins. Organism?', 'Mycoplasma pneumoniae', ['Streptococcus pneumoniae', 'Legionella', 'Chlamydophila pneumoniae'], 'Mycoplasma induces IgM cold agglutinins.'),
  Q(21, 'Pharmacology', 'How can niacin flushing be prevented?', 'Take a COX inhibitor (aspirin) first', ['Take an antihistamine', 'Take a β blocker', 'Take it on an empty stomach'], 'Niacin flushing is prostaglandin-mediated.'),
  { ...Q(22, 'Microbiology', 'A child has a round scaly patch of hair loss on the scalp. Most likely organism?', 'Trichophyton', ['Candida albicans', 'Aspergillus', 'Malassezia (Pityrosporum)'], 'Tinea capitis is a dermatophyte infection, usually Trichophyton tonsurans.'), img: IMG + 'q315-22.jpg', imgAlt: 'KOH preparation showing branching septate hyphae' },
  Q(23, 'Anatomy', 'A woman has lost vibration sense in her toes. Which tract carries this?', 'Fasciculus gracilis', ['Fasciculus cuneatus', 'Lateral spinothalamic tract', 'Spinocerebellar tract'], 'Gracilis carries the legs; cuneatus carries the arms.'),
  Q(24, 'Pharmacology', 'A patient taking aspirin develops wheezing. Which drug helps?', 'Montelukast', ['Propranolol', 'More aspirin', 'Diphenhydramine'], 'Aspirin shifts arachidonic acid to leukotrienes; montelukast blocks their receptor.'),
  Q(25, 'Anatomy', 'Bleeding near the hepatic flexure. Which artery should be embolized?', 'Middle colic artery', ['Left colic artery', 'Ileocolic artery', 'Sigmoid arteries'], 'The middle colic (SMA) supplies the transverse colon near the hepatic flexure.'),
  Q(26, 'Pathology', 'A child has recurrent lung infections, diarrhea and failure to thrive. What is defective?', 'A transmembrane chloride channel (CFTR)', ['A cilia motor protein', 'An enzyme in the urea cycle', 'An immunoglobulin'], 'Cystic fibrosis, most often ΔF508 misfolding.'),
  Q(27, 'Biochemistry', 'Most common cause of Down syndrome?', 'Meiotic nondisjunction', ['Robertsonian translocation', 'Mosaicism', 'Paternal imprinting'], 'Linked to advanced maternal age.'),
  Q(28, 'Physiology', 'A burn covers one entire arm. What percentage of body surface?', '9%', ['4.5%', '18%', '1%'], 'Rule of nines: each arm is 9%.'),
  Q(29, 'Pharmacology', 'A renally cleared drug is given in stage 3-4 kidney disease. How is dosing adjusted?', 'Same loading dose with longer interval (or lower maintenance dose)', ['Higher loading dose', 'Shorter interval', 'No change'], 'Loading dose depends on Vd; maintenance depends on clearance.'),
  Q(30, 'Pathology', 'A patient has bone pain, lytic lesions and renal insufficiency. Which cells are malignant?', 'Plasma cells', ['Osteoblasts', 'Megakaryocytes', 'T cells'], 'Multiple myeloma.'),
  Q(31, 'Pathology', 'Amyloid in the pancreatic islets in type 2 diabetes has what structure?', 'β-pleated sheets', ['α-helices', 'Triple helix', 'Random coil'], 'All amyloid is β-pleated sheet, giving apple-green birefringence with Congo red.'),
  Q(32, 'Anatomy', 'To repair brachial plexus roots, where does the surgeon go?', 'Between the anterior and middle scalene muscles', ['Behind the clavicle at the coracoid', 'In the axilla below pectoralis minor', 'Between the middle and posterior scalenes'], 'The roots and trunks emerge through the interscalene triangle.'),
  Q(33, 'Pathology', 'A child has a head circumference at the 95th percentile and limb lengths at the 5th. Defective gene?', 'FGFR3', ['COL1A1', 'FBN1', 'SHOX'], 'Achondroplasia.'),
  Q(34, 'Pharmacology', 'Which mutation is checked before starting cetuximab?', 'KRAS', ['PTEN', 'TP53', 'BRCA1'], 'Mutant KRAS makes EGFR blockade ineffective.'),
  Q(35, 'Physiology', 'Which fetal vessel carries the most oxygenated blood?', 'Umbilical vein', ['Ductus arteriosus', 'Superior vena cava', 'Umbilical arteries'], 'Oxygenated blood from the placenta travels in the umbilical vein.'),
  Q(36, 'Pharmacology', 'Best drug for Mycoplasma pneumonia?', 'Azithromycin', ['Amoxicillin', 'Ceftriaxone', 'Penicillin G'], 'β-lactams do not work without a cell wall.'),
  Q(37, 'Anatomy', 'Testicular cancer spreads first to which nodes?', 'Para-aortic', ['Superficial inguinal', 'Deep inguinal', 'External iliac'], 'Lymph follows the gonadal vessels.'),
  Q(38, 'Pathology', 'A patient with polycythemia vera develops painful hepatomegaly, ascites and splenomegaly. Diagnosis?', 'Budd-Chiari syndrome', ['Portal vein thrombosis', 'Cirrhosis', 'Right heart failure'], 'Hepatic vein thrombosis in a hypercoagulable state.'),
  Q(39, 'Pharmacology', 'A kidney transplant patient has worsening renal function from his immunosuppressant. Which drug?', 'Cyclosporine', ['Mycophenolate', 'Prednisone', 'Basiliximab'], 'Calcineurin inhibitors are nephrotoxic.'),
  Q(40, 'Pathology', 'Histology in giant cell arteritis?', 'Granulomatous inflammation with giant cells', ['Fibrinoid necrosis', 'Immune complex vasculitis', 'Hyaline arteriolosclerosis'], 'Segmental granulomatous inflammation of the media.'),
  Q(41, 'Pharmacology', 'Effect of β blockers on myocardial contractility?', 'Decrease', ['Increase', 'No change', 'Increase then decrease'], 'β1 blockade lowers cAMP and calcium entry.'),
  Q(42, 'Pharmacology', 'After surgery a woman has itching of the neck and trunk. Which drug likely caused it?', 'Morphine', ['Lidocaine', 'Propofol', 'Ondansetron'], 'Morphine directly releases histamine from mast cells.'),
  Q(43, 'Endocrinology', 'Which antibody is found in Hashimoto thyroiditis?', 'Anti-thyroglobulin (and anti-TPO)', ['Anti-thyroxine-binding globulin', 'TSH receptor-stimulating antibody', 'Anti-parietal cell'], 'Anti-TPO is the most sensitive marker.'),
  Q(44, 'Pathology', 'A patient with bone pain has low calcium and high PTH. Diagnosis?', 'Osteomalacia', ['Osteoporosis', 'Primary hyperparathyroidism', 'Paget disease'], 'Vitamin D deficiency gives low Ca and phosphate with secondary hyperparathyroidism.'),
  Q(45, 'Pathology', 'A woman with an APC mutation has a colonic polyp removed. Most likely type?', 'Tubular adenoma', ['Villous adenoma', 'Hyperplastic polyp', 'Hamartoma'], 'FAP polyps are mostly tubular adenomas; villous adenomas carry the highest cancer risk.'),
];
