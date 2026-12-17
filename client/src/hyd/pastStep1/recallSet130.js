/**
 * Past Step 1 · Recall set 130: Study notes from 4.pdf pages 375-383: UWorld bullet notes part 1
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer,
 * image-only items and repeats were left out; answers follow standard Step 1
 * teaching.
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

export const RECALL_SET_130 = [
  Q(1, 'Pathology', 'Subepithelial humps on electron microscopy indicate which glomerulonephritis?', 'Poststreptococcal glomerulonephritis', ['Lupus nephritis', 'IgA nephropathy', 'Minimal change disease'], 'Lupus shows subendothelial deposits.'),
  Q(2, 'Pharmacology', 'Which drug is given to HIV patients with low CD4 counts to prevent MAC?', 'Azithromycin', ['TMP-SMX', 'Isoniazid', 'Fluconazole'], 'Below 50 cells/µL (older guidance).'),
  Q(3, 'Pharmacology', 'Ethambutol inhibits which enzyme and causes which toxicity?', 'Arabinosyl transferase; optic neuritis', ['RNA polymerase; orange fluids', 'Mycolic acid synthesis; neuropathy', 'Pyrazinamidase; hepatitis'], 'Red-green color blindness.'),
  Q(4, 'Pharmacology', 'Which antidiarrheal is an opioid related to meperidine?', 'Diphenoxylate', ['Loperamide', 'Octreotide', 'Bismuth'], 'Combined with atropine.'),
  Q(5, 'Pharmacology', 'Which drug treats secretory diarrhea from VIPoma or carcinoid?', 'Octreotide', ['Loperamide', 'Ondansetron', 'Metoclopramide'], 'Somatostatin analog.'),
  Q(6, 'Physiology', 'Which surfactant component rises after 35 weeks and best predicts lung maturity?', 'Phosphatidylglycerol', ['Sphingomyelin', 'Cholesterol', 'Surfactant protein A only'], 'L/S ratio above 2 also helps.'),
  Q(7, 'Genetics', 'Ambiguous external genitalia at birth that virilize at puberty in a 46,XY child?', '5α-reductase deficiency', ['Androgen insensitivity', 'Klinefelter syndrome', '21-hydroxylase deficiency'], 'Internal male structures normal.'),
  Q(8, 'Pathology', 'Squamous cell lung carcinoma causes hypercalcemia via what?', 'PTHrP', ['Calcitriol', 'Bone metastasis only', 'PTH'], 'PTH is suppressed.'),
  Q(9, 'Physiology', 'Secretin is released by which duodenal cells and does what?', 'S cells; increases pancreatic bicarbonate', ['I cells; gallbladder contraction', 'G cells; acid secretion', 'K cells; insulin release'], 'Stimulated by acid.'),
  Q(10, 'Pathology', 'Rosenthal fibers are seen in which tumor?', 'Pilocytic astrocytoma', ['Medulloblastoma', 'Ependymoma', 'Glioblastoma'], 'Benign cerebellar tumor in children.'),
  Q(11, 'Pathology', 'Perivascular pseudorosettes in a 4th ventricle tumor causing hydrocephalus?', 'Ependymoma', ['Pilocytic astrocytoma', 'Medulloblastoma', 'Meningioma'], 'Children.'),
  Q(12, 'Hematology', 'Mantle cell lymphoma has which translocation?', 't(11;14) cyclin D1', ['t(14;18)', 't(8;14)', 't(9;22)'], 'CD5 positive.'),
  Q(13, 'Immunology', 'Chronic granulomatous disease patients are infected by which organisms?', 'Catalase-positive organisms', ['Encapsulated bacteria', 'Viruses', 'Catalase-negative streptococci'], 'S. aureus, Aspergillus, Serratia, Nocardia.'),
  Q(14, 'Pharmacology', 'In organophosphate poisoning, atropine does not reverse which effect?', 'Nicotinic muscle paralysis', ['Bronchorrhea', 'Bradycardia', 'Miosis'], 'Pralidoxime is needed.'),
  Q(15, 'Physiology', 'Calcium starts skeletal muscle contraction by binding what?', 'Troponin C', ['Tropomyosin', 'Myosin light chain', 'Calmodulin'], 'Smooth muscle uses calmodulin.'),
  Q(16, 'Physiology', 'Which urine test separates saline-responsive from saline-resistant metabolic alkalosis?', 'Urine chloride', ['Urine sodium', 'Urine potassium', 'Urine pH'], 'Low in vomiting.'),
  Q(17, 'Pathology', 'Pineal germinoma in an adolescent causes which eye sign?', 'Parinaud syndrome (upward gaze palsy)', ['Bitemporal hemianopia', 'Horner syndrome', 'INO'], 'Also hydrocephalus and precocious puberty.'),
  Q(18, 'Genetics', 'Xeroderma pigmentosum is a defect in which repair system?', 'Nucleotide excision repair', ['Mismatch repair', 'Base excision repair', 'Homologous recombination'], 'Thymine dimers.'),
  Q(19, 'Pathology', 'Most common site of congenital urinary tract obstruction?', 'Ureteropelvic junction', ['Ureterovesical junction', 'Posterior urethra', 'Bladder neck'], 'Hydronephrosis.'),
  Q(20, 'Pharmacology', 'Atropine can precipitate which eye emergency?', 'Acute angle-closure glaucoma', ['Retinal detachment', 'Cataract', 'Optic neuritis'], 'Mydriasis blocks drainage.'),
  Q(21, 'Pharmacology', 'α1 receptors and M1/M3 receptors signal through which pathway?', 'Gq (IP3/DAG)', ['Gs (cAMP up)', 'Gi (cAMP down)', 'Ion channel'], 'β receptors use Gs; α2 uses Gi.'),
  Q(22, 'Pharmacology', 'Ampicillin is added to empiric neonatal meningitis treatment to cover which organism?', 'Listeria monocytogenes', ['E. coli', 'Group B strep', 'S. pneumoniae'], 'Cephalosporins miss Listeria.'),
  Q(23, 'Neurology', 'Lambert-Eaton syndrome antibodies target what?', 'Presynaptic voltage-gated calcium channels', ['ACh receptors', 'Muscle-specific kinase', 'Sodium channels'], 'Small cell lung cancer.'),
  Q(24, 'Genetics', 'Inability to release a handshake, frontal balding and cataracts?', 'Myotonic dystrophy', ['Duchenne dystrophy', 'Friedreich ataxia', 'Huntington disease'], 'CTG repeat.'),
  Q(25, 'Biochemistry', 'Which urea cycle enzyme releases urea?', 'Arginase', ['Ornithine transcarbamylase', 'Carbamoyl phosphate synthetase I', 'Argininosuccinate lyase'], 'Regenerates ornithine.'),
  Q(26, 'Pharmacology', 'After propranolol pretreatment, epinephrine causes what?', 'A rise in blood pressure from unopposed α1', ['A fall in blood pressure', 'Tachycardia', 'No change'], 'β effects blocked.'),
  Q(27, 'Hematology', 'Skin necrosis when starting warfarin occurs with which deficiency?', 'Protein C deficiency', ['Antithrombin III deficiency', 'Factor V Leiden', 'Protein S excess'], 'Bridge with heparin.'),
  Q(28, 'Endocrinology', 'Lethargy, macroglossia, umbilical hernia and jaundice in a newborn?', 'Congenital hypothyroidism', ['Down syndrome', 'Beckwith-Wiedemann', 'Hurler syndrome'], 'Screened at birth.'),
  Q(29, 'Microbiology', 'Hemorrhagic cystitis in a boy is most often caused by what?', 'Adenovirus', ['E. coli', 'BK virus', 'Schistosoma'], 'Self-limited.'),
  Q(30, 'Pharmacology', 'Drug of choice for gestational diabetes when diet fails?', 'Insulin', ['Glyburide', 'Metformin', 'Pioglitazone'], 'Does not cross the placenta.'),
  Q(31, 'Pharmacology', 'Memantine treats Alzheimer disease by blocking what?', 'NMDA receptors', ['Acetylcholinesterase', 'GABA-A receptors', 'Dopamine receptors'], 'Reduces excitotoxicity.'),
  Q(32, 'Pharmacology', 'Barbiturates differ from benzodiazepines by increasing what?', 'Duration of chloride channel opening', ['Frequency of chloride channel opening', 'Sodium entry', 'Calcium entry'], 'Benzodiazepines increase frequency.'),
  Q(33, 'Neurology', 'Narcolepsy is associated with loss of which neuropeptide?', 'Orexin (hypocretin)', ['Melatonin', 'Serotonin', 'Histamine'], 'Lateral hypothalamus.'),
  Q(34, 'Biostatistics', 'People change behavior because they know they are being studied. Name?', 'Hawthorne effect', ['Pygmalion effect', 'Recall bias', 'Lead-time bias'], 'Observer effect.'),
  Q(35, 'Physiology', 'Which cells secrete Müllerian inhibiting factor?', 'Sertoli cells', ['Leydig cells', 'Granulosa cells', 'Theca cells'], 'Leydig cells make testosterone.'),
  Q(36, 'Pathology', 'Which tumors are S-100 positive?', 'Schwannoma and melanoma', ['Carcinoid and small cell', 'Lymphoma', 'Hepatoma'], 'Neural crest origin.'),
  Q(37, 'Immunology', 'T cells reside in which part of the lymph node?', 'Paracortex', ['Germinal centers', 'Medullary cords', 'Follicles'], 'Expands in viral infection.'),
  Q(38, 'Pharmacology', 'Which β-blocker also has class III activity?', 'Sotalol', ['Propranolol', 'Atenolol', 'Esmolol'], 'QT prolongation.'),
  Q(39, 'Hematology', 'TdT, CD10 and CD19 positive blasts in a child?', 'Precursor B-cell ALL', ['T-cell ALL', 'AML', 'CLL'], 'Best prognosis leukemia of childhood.'),
  Q(40, 'Hematology', 'Leukocyte alkaline phosphatase distinguishes CML from what?', 'Leukemoid reaction (high LAP)', ['ALL', 'AML', 'Myelodysplasia'], 'LAP is low in CML.'),
  Q(41, 'Biochemistry', 'Marfanoid habitus, lens dislocation downward and thrombosis. Deficient enzyme?', 'Cystathionine β-synthase', ['Fibrillin', 'Homogentisate oxidase', 'Methionine synthase'], 'Homocystinuria; give B6.'),
  Q(42, 'Pathology', 'Nipple retraction in breast cancer is due to involvement of what?', 'Suspensory (Cooper) ligaments and ducts', ['Lymphatics', 'Pectoralis major', 'Skin dermis only'], 'Lymphatic block gives peau d’orange.'),
  Q(43, 'Anatomy', 'Housemaid’s knee (from kneeling) is inflammation of which bursa?', 'Prepatellar bursa', ['Infrapatellar bursa', 'Pes anserine bursa', 'Suprapatellar bursa'], 'Carpet layers, roofers.'),
  Q(44, 'Pathology', 'Long-term analgesic use causes which renal lesion?', 'Papillary necrosis and chronic interstitial nephritis', ['Membranous nephropathy', 'FSGS', 'Renal cell carcinoma'], 'NSAIDs.'),
  Q(45, 'Physiology', 'Which urinary substance inhibits stone formation?', 'Citrate', ['Oxalate', 'Calcium', 'Uric acid'], 'Potassium citrate treats stones.'),
  Q(46, 'Microbiology', 'Tumbling motility and a narrow β-hemolysis zone?', 'Listeria monocytogenes', ['Group B strep', 'Corynebacterium', 'Bacillus cereus'], 'Also cold growth; meningitis in neonates and elderly.'),
  Q(47, 'Pharmacology', 'Which antimuscarinic treats urge incontinence?', 'Oxybutynin', ['Bethanechol', 'Tamsulosin', 'Neostigmine'], 'Relaxes detrusor.'),
  Q(48, 'Anatomy', 'Which tongue muscle is NOT innervated by CN XII?', 'Palatoglossus (CN X)', ['Genioglossus', 'Hyoglossus', 'Styloglossus'], 'All others are hypoglossal.'),
  Q(49, 'Anatomy', 'Taste from the anterior two-thirds of the tongue travels in which nerve?', 'Chorda tympani (CN VII)', ['Lingual nerve (V3) for taste', 'Glossopharyngeal nerve', 'Vagus nerve'], 'General sensation is V3.'),
  Q(50, 'Embryology', 'The inferior parathyroids come from which pharyngeal pouch?', '3rd', ['2nd', '4th', '1st'], 'Along with thymus.'),
  Q(51, 'Embryology', 'The palatine tonsils come from which pharyngeal pouch?', '2nd', ['1st', '3rd', '4th'], '1st forms middle ear cavity.'),
  Q(52, 'Endocrinology', 'MEN2B differs from MEN2A by having what?', 'Mucosal neuromas and marfanoid habitus', ['Parathyroid hyperplasia', 'Pituitary adenoma', 'Pancreatic tumors'], 'RET mutation.'),
  Q(53, 'Pharmacology', 'Ethosuximide treats absence seizures by blocking which channel?', 'T-type calcium channels in thalamus', ['Sodium channels', 'GABA reuptake', 'NMDA receptors'], 'First-line for absence.'),
  Q(54, 'Endocrinology', 'Islet amyloid deposition is characteristic of which disease?', 'Type 2 diabetes', ['Type 1 diabetes', 'MODY', 'Insulinoma'], 'Amylin.'),
  Q(55, 'Physiology', 'In carbon monoxide poisoning, which value is normal?', 'Arterial PO2', ['O2 saturation', 'O2 content', 'O2 delivery'], 'Pulse oximetry falsely normal.'),
  Q(56, 'Physiology', 'In anemia, which value is decreased?', 'O2 content', ['PO2', 'O2 saturation', 'Hemoglobin affinity'], 'PO2 and SaO2 normal.'),
  Q(57, 'Pharmacology', 'Foscarnet causes which electrolyte abnormalities?', 'Hypocalcemia and hypomagnesemia', ['Hyperkalemia', 'Hypernatremia', 'Hypercalcemia'], 'Pyrophosphate analog; nephrotoxic.'),
  Q(58, 'Pharmacology', 'Acute salicylate overdose first causes what acid-base disorder?', 'Respiratory alkalosis', ['Metabolic alkalosis', 'Respiratory acidosis', 'Non-gap acidosis'], 'Then anion gap metabolic acidosis.'),
  Q(59, 'Endocrinology', 'Estrogen therapy changes thyroid tests how?', 'Raises TBG and total T4, free T4 normal', ['Lowers TBG', 'Raises free T4', 'Lowers TSH'], 'Euthyroid.'),
  Q(60, 'Pathology', 'Sudden acanthosis nigricans in an older adult suggests what?', 'Gastric adenocarcinoma', ['Type 1 diabetes', 'Hypothyroidism', 'Melanoma'], 'Benign form goes with insulin resistance.'),
  Q(61, 'Pharmacology', 'Which antiviral does not need viral thymidine kinase activation?', 'Cidofovir', ['Acyclovir', 'Ganciclovir', 'Valacyclovir'], 'Works in TK-deficient strains.'),
  Q(62, 'Pharmacology', 'Oseltamivir inhibits what?', 'Neuraminidase, blocking release of influenza virions', ['Uncoating', 'Hemagglutinin', 'RNA polymerase'], 'Amantadine blocks uncoating (M2).'),
  Q(63, 'Anatomy', 'Pelvis drops on the opposite side when standing on one leg. Nerve injured?', 'Superior gluteal nerve', ['Inferior gluteal nerve', 'Femoral nerve', 'Obturator nerve'], 'Trendelenburg sign.'),
  Q(64, 'Endocrinology', 'Why do infants of diabetic mothers become hypoglycemic after birth?', 'Fetal β-cell hyperplasia from maternal hyperglycemia', ['Maternal insulin crossing the placenta', 'Glycogen deficiency', 'Adrenal insufficiency'], 'Insulin does not cross the placenta.'),
  Q(65, 'Biostatistics', 'Cases remember past exposures better than controls. Bias?', 'Recall bias', ['Selection bias', 'Lead-time bias', 'Observer bias'], 'Case-control studies.'),
  Q(66, 'Anatomy', 'Gluteal injections should be given where?', 'Upper outer quadrant', ['Lower medial quadrant', 'Upper medial quadrant', 'Lower lateral quadrant'], 'Avoid the sciatic nerve.'),
  Q(67, 'Endocrinology', 'Hyponatremia, hyperkalemia, hypotension and hypoglycemia in shock?', 'Adrenal crisis', ['SIADH', 'Septic shock alone', 'Conn syndrome'], 'Give hydrocortisone.'),
  Q(68, 'Endocrinology', 'Anorexia nervosa causes amenorrhea via what?', 'Reduced pulsatile GnRH', ['High prolactin', 'Ovarian failure', 'High estrogen'], 'Hypothalamic amenorrhea.'),
];
