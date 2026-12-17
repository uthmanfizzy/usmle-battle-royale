/**
 * Past Step 1 · Recall set 112: four August 2019 recall files (195-198) from a study group (from 4.pdf, pages 1094-1116). Topic-only items and those needing images were left out.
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

export const RECALL_SET_112 = [
  Q(1, 'Biochemistry', 'How to decrease gene expression via histones?', 'Deacetylation of histones', ['Histone acetylation', 'DNA demethylation', 'Adding enhancers'], 'Deacetylated chromatin is condensed.'),
  Q(2, 'Biochemistry', 'Organelle that detoxifies drugs?', 'Smooth endoplasmic reticulum', ['Rough ER', 'Golgi', 'Lysosome'], 'Cytochrome P450 enzymes.'),
  Q(3, 'Pathology', 'Cultured cells that keep dividing (labile)?', 'Gut epithelium', ['Neurons', 'Cardiac myocytes', 'Hepatocytes'], 'Never enter G0.'),
  Q(4, 'Neurology', 'Marker to label astrocytes?', 'GFAP', ['Cytokeratin', 'Desmin', 'Vimentin only'], 'Glial fibrillary acidic protein.'),
  Q(5, 'Genetics', 'Woman whose brothers and maternal uncles died young. Inheritance?', 'X-linked recessive', ['Autosomal dominant', 'Mitochondrial', 'Autosomal recessive'], 'Each son has a 50% risk if she is a carrier.'),
  Q(6, 'Immunology', 'HLA genes are inherited in which pattern?', 'Codominant', ['Recessive', 'Dominant', 'X-linked'], 'Both parental haplotypes are expressed.'),
  Q(7, 'Immunology', 'Hypocalcemia with recurrent infections in an infant. Diagnosis?', 'DiGeorge syndrome', ['Bruton', 'CGD', 'Wiskott-Aldrich'], '22q11 deletion.'),
  Q(8, 'Pharmacology', 'Glossitis and cheilosis on isoniazid. Deficiency?', 'Vitamin B6', ['B12', 'Folate', 'Niacin'], 'Isoniazid depletes pyridoxine.'),
  Q(9, 'Biochemistry', 'Propionic acidemia with hyperammonemia. Amino acids to restrict?', 'Valine, isoleucine, methionine and threonine', ['Phenylalanine', 'Tyrosine', 'Tryptophan'], 'They feed propionyl-CoA.'),
  Q(10, 'Behavioral Science', 'A capable cancer patient declines research; his wife wants him enrolled. Response?', 'Respect the patient\'s decision', ['Enroll him at the wife\'s request', 'Activate power of attorney', 'Ask the ethics board to decide'], 'Competent patients decide.'),
  Q(11, 'Pathology', 'Radiolucent kidney stone in a gout patient on a thiazide. Type?', 'Uric acid', ['Calcium oxalate', 'Struvite', 'Cystine'], 'Uric acid stones are radiolucent.'),
  Q(12, 'Immunology', 'Cold abscesses, eczema and high IgE with coarse facies. Defect?', 'Th17 signaling (STAT3)', ['IL-12 receptor', 'NADPH oxidase', 'CD40L'], 'Job syndrome.'),
  Q(13, 'Immunology', 'Recurrent Neisseria infections. Deficiency?', 'Terminal complement (C5-C9)', ['C1 inhibitor', 'IgA', 'C2'], 'Membrane attack complex.'),
  Q(14, 'Immunology', 'Spleen region small in T-cell deficiency?', 'Periarteriolar lymphoid sheath', ['Follicles', 'Marginal zone', 'Red pulp'], 'PALS holds T cells.'),
  Q(15, 'Pharmacology', 'Severe neutropenia treatment?', 'Filgrastim (G-CSF)', ['Epoetin', 'Oprelvekin', 'Sargramostim only'], 'Stimulates granulocyte production.'),
  Q(16, 'Immunology', 'HIV patient worsens soon after starting HAART. Why?', 'Immune reconstitution inflammatory syndrome', ['Drug resistance', 'Drug allergy', 'New infection always'], 'Restored immunity reacts to latent infection.'),
  Q(17, 'Microbiology', 'Post-transplant lymphoproliferative disorder after anti-T-cell therapy. Virus?', 'EBV', ['CMV', 'HHV-8', 'HPV'], 'B-cell proliferation.'),
  Q(18, 'Microbiology', 'Fish handler with painful hand cellulitis. Organism?', 'Erysipelothrix rhusiopathiae', ['Vibrio vulnificus only', 'Pasteurella', 'Sporothrix'], 'Erysipeloid.'),
  Q(19, 'Pathology', 'Which causes scarring alopecia?', 'Discoid lupus', ['Alopecia areata', 'Telogen effluvium', 'Androgenetic alopecia'], 'Destroys follicles.'),
  Q(20, 'Anatomy', 'Axillary nerve is injured with fracture of the:', 'Surgical neck of the humerus', ['Midshaft', 'Medial epicondyle', 'Supracondylar region'], 'Radial nerve at midshaft.'),
  Q(21, 'Microbiology', 'Breast infection after nipple piercing with rapidly growing mycobacteria. Organism?', 'Mycobacterium fortuitum', ['M. tuberculosis', 'M. leprae', 'M. avium'], 'Rapid growers infect wounds.'),
  Q(22, 'Microbiology', 'TB is transmitted by:', 'Aerosolized droplet nuclei', ['Fomites', 'Fecal-oral', 'Blood'], 'Airborne precautions.'),
  Q(23, 'Pathology', 'Infant with hepatomegaly, jaundice and E. coli sepsis. Enzyme?', 'Galactose-1-phosphate uridyltransferase', ['Galactokinase', 'Aldolase B', 'UDP-glucuronosyltransferase'], 'Classic galactosemia.'),
  Q(24, 'Pharmacology', 'Orlistat side effect?', 'Oily stools and GI upset', ['Hypoglycemia', 'Hepatotoxicity', 'Insomnia'], 'Lipase inhibition.'),
  Q(25, 'Behavioral Science', 'Bedwetting in a 5-year-old. Erikson stage?', 'Initiative vs guilt', ['Autonomy vs shame', 'Industry vs inferiority', 'Trust vs mistrust'], 'Ages 3-6.'),
  Q(26, 'Immunology', 'Gram-positive cell wall component that attracts neutrophils?', 'Lipoteichoic acid', ['LPS', 'Mycolic acid', 'Capsule'], 'Activates TLR2.'),
  Q(27, 'Behavioral Science', '15 people followed 7 years; 4 develop disease, 3 lost early. Incidence rate denominator?', 'Person-years at risk', ['15 people', '105 person-years', 'Prevalent cases'], 'Count time each person contributed.'),
  Q(28, 'Neurology', 'In MS, CD4 T cells target:', 'Myelin made by oligodendrocytes', ['Schwann cells', 'Astrocytes', 'Neurons'], 'Central demyelination.'),
  Q(29, 'Pathology', 'Kartagener mutation affects proteins of:', 'Microtubules (dynein arms)', ['Actin filaments', 'Intermediate filaments', 'Collagen'], 'Cilia defect.'),
  Q(30, 'Endocrinology', 'Episodes of fasting hypoglycemia with high insulin and C-peptide. Diagnosis?', 'Insulinoma', ['Factitious insulin', 'Glucagon deficiency', 'Addison'], 'Exogenous insulin has low C-peptide.'),
  Q(31, 'Biochemistry', 'In the fed state, fructose-2,6-bisphosphate is:', 'Increased', ['Decreased', 'Unchanged', 'Absent'], 'Insulin stimulates glycolysis.'),
  Q(32, 'Pathology', 'Frontal hair loss in a girl with tight braids. Diagnosis?', 'Traction alopecia', ['Alopecia areata', 'Tinea capitis', 'Trichotillomania'], 'Mechanical tension.'),
  Q(33, 'Pharmacology', 'Long-term treatment of PTSD?', 'SSRI', ['Benzodiazepines', 'Antipsychotics', 'Lithium'], 'With trauma-focused therapy.'),
  Q(34, 'Pharmacology', 'Symptom control in hyperthyroidism?', 'Propranolol', ['Hydrochlorothiazide', 'Lisinopril', 'Digoxin'], 'Also blocks T4 to T3.'),
  Q(35, 'Pathology', 'MCP arthritis with raised liver enzymes. Diagnosis?', 'Hemochromatosis', ['Wilson', 'Autoimmune hepatitis', 'NASH'], 'Iron-related pseudogout.'),
  Q(36, 'Pharmacology', 'Drug causing oligohydramnios from fetal renal injury?', 'ACE inhibitor', ['Labetalol', 'Methyldopa', 'Nifedipine'], 'Avoid in pregnancy.'),
  Q(37, 'Pathology', 'Fern-like skin pattern after an electric injury. Mechanism?', 'Lightning (Lichtenberg figures)', ['Burn scar', 'Vasculitis', 'Contact dermatitis'], 'Transient after lightning strike.'),
  Q(38, 'Pathology', 'Horseshoe kidney increases risk of:', 'Kidney stones and obstruction', ['Renal cell carcinoma only', 'Cysts', 'Nephrotic syndrome'], 'Trapped under the IMA.'),
  Q(39, 'Pathology', 'Teen with acne, hirsutism and an ovarian mass with tubular structures. Tumor?', 'Sertoli-Leydig cell tumor', ['Granulosa cell', 'Teratoma', 'Dysgerminoma'], 'Androgen secreting.'),
  Q(40, 'Pathology', 'Giant cell tumor of bone location?', 'Epiphysis of long bones', ['Diaphysis', 'Metaphysis', 'Vertebral body'], 'Soap-bubble appearance; often near the knee.'),
  Q(41, 'Immunology', 'Mucocutaneous candidiasis with adrenal insufficiency. Gene?', 'AIRE', ['FOXP3', 'CD40L', 'STAT3'], 'APS-1.'),
  Q(42, 'Immunology', 'FOXP3 is a marker of:', 'Regulatory T cells', ['Th1', 'Th17', 'NK cells'], 'Mutation causes IPEX.'),
  Q(43, 'Neurology', 'Pain in the left arm and leg after a stroke. Lesion?', 'Right thalamus (VPL)', ['Left thalamus', 'Right putamen', 'Cerebellum'], 'Thalamic pain syndrome.'),
  Q(44, 'Pathology', 'HIV with ring-enhancing CNS lymphoma. Associated virus?', 'EBV', ['JC virus', 'CMV', 'HHV-8'], 'Primary CNS lymphoma.'),
  Q(45, 'Pathology', 'Melena with renal microaneurysms. Association?', 'Hepatitis B (polyarteritis nodosa)', ['Hepatitis C', 'HIV', 'Strep'], 'Medium vessel vasculitis.'),
  Q(46, 'Pharmacology', 'Before starting an SGLT2 inhibitor, check:', 'Renal function (creatinine)', ['Urinalysis', 'Liver enzymes', 'Lipids'], 'Less effective with low GFR.'),
  Q(47, 'Pharmacology', 'Bisphosphonate advice?', 'Take upright with a full glass of water', ['Take with food', 'Lie down after', 'Take with milk'], 'Avoid pill esophagitis.'),
  Q(48, 'Neurology', 'Prisoner with repeated fights, DUI and poor judgment. Lesion?', 'Prefrontal cortex', ['Occipital lobe', 'Cerebellum', 'Hippocampus'], 'Disinhibition.'),
  Q(49, 'Pharmacology', 'Lamivudine class?', 'Nucleoside reverse transcriptase inhibitor', ['NNRTI', 'Protease inhibitor', 'Integrase inhibitor'], 'Also treats hepatitis B.'),
  Q(50, 'Pathology', 'Hypervitaminosis A in a supplement user. Organ affected?', 'Liver', ['Kidney', 'Heart', 'Lung'], 'Also raised intracranial pressure.'),
  Q(51, 'Biochemistry', 'Black urine after exercise with lipid vacuoles in muscle. Enzyme?', 'Carnitine palmitoyltransferase II', ['Glycogen phosphorylase', 'Acid maltase', 'PFK'], 'Fatty acid oxidation defect.'),
  Q(52, 'Biochemistry', 'Rotenone blocks the electron transport chain at:', 'Complex I', ['Complex II', 'Complex III', 'Complex IV'], 'Oxygen use falls.'),
  Q(53, 'Biochemistry', 'Infant with coarse features and high very-long-chain fatty acids. Organelle?', 'Peroxisome', ['Lysosome', 'Mitochondrion', 'Golgi'], 'Zellweger syndrome.'),
  Q(54, 'Pathology', 'Elderly on pain medicines with tarry stools. Drug?', 'Ibuprofen', ['Acetaminophen', 'Tramadol', 'Gabapentin'], 'NSAID ulcers.'),
  Q(55, 'Pathology', 'HIV with high viral load and severe weight loss. Mechanism?', 'Cytokine-driven wasting (TNF-α)', ['Malabsorption only', 'Hyperthyroidism', 'Diabetes'], 'HIV wasting syndrome.'),
  Q(56, 'Pharmacology', 'Antiemetic to avoid with prolonged QT?', 'Ondansetron', ['Aprepitant', 'Dexamethasone', 'Lorazepam'], 'QT prolongation.'),
  Q(57, 'Pathology', 'Proximal weakness with a heliotrope rash. Mechanism?', 'Complement-mediated injury to capillaries (C5b-9) from antibodies', ['CD8 T cells against myocytes', 'Eosinophils', 'IgE'], 'Dermatomyositis; polymyositis is CD8-mediated.'),
  Q(58, 'Pharmacology', 'Man with BPH starts diphenhydramine and cannot void. Cause?', 'Anticholinergic urinary retention', ['UTI', 'Kidney stone', 'Prostate cancer'], 'Detrusor relaxation.'),
  Q(59, 'Microbiology', 'Cleaning to kill C. difficile spores?', 'Bleach (sporicidal)', ['Alcohol hand rub', 'Soap alone', 'Chlorhexidine'], 'Alcohol does not kill spores.'),
  Q(60, 'Neurology', 'Right PCOM aneurysm compresses:', 'Right oculomotor nerve', ['Left oculomotor', 'Right optic nerve', 'Right abducens'], 'Pupil-involving CN III palsy.'),
  Q(61, 'Microbiology', 'Strongyloides is transmitted by:', 'Larvae penetrating skin', ['Eating undercooked pork', 'Mosquitoes', 'Inhaling eggs'], 'Autoinfection in steroids.'),
  Q(62, 'Cardiology', 'ST elevation in V2-V4. Artery?', 'Left anterior descending', ['RCA', 'Circumflex', 'Left main only'], 'Anterior wall.'),
  Q(63, 'Behavioral Science', 'A 16-year-old with irregular cycles 2 years after menarche. Assessment?', 'Normal', ['PCOS', 'Hypothyroidism', 'Pregnancy'], 'Anovulatory cycles are common early.'),
  Q(64, 'Anatomy', 'Splenic injury pain referred to the left shoulder. Sign?', 'Kehr sign', ['Murphy sign', 'Rovsing sign', 'Psoas sign'], 'Diaphragmatic irritation.'),
  Q(65, 'Pathology', 'Vitiligo affects cells derived from:', 'Neural crest', ['Ectoderm surface', 'Mesoderm', 'Endoderm'], 'Melanocytes.'),
  Q(66, 'Pathology', 'Preterm premature rupture of membranes complication?', 'Chorioamnionitis', ['Placenta previa', 'Preeclampsia', 'Macrosomia'], 'Ascending infection.'),
  Q(67, 'Pathology', 'Prepatellar bursitis in a:', 'Carpet layer or plumber (kneeling)', ['Runner', 'Swimmer', 'Typist'], 'Housemaid knee.'),
  Q(68, 'Pharmacology', 'Ibutilide class?', 'Class III (K channel blocker)', ['Class IA', 'Class IB', 'Class IV'], 'Converts AF; torsades risk.'),
  Q(69, 'Pharmacology', 'Rare serious bisphosphonate side effect?', 'Osteonecrosis of the jaw', ['Hypercalcemia', 'Hepatotoxicity', 'Agranulocytosis'], 'Also atypical femur fractures.'),
  Q(70, 'Pharmacology', 'Flushing with alcohol during H. pylori therapy. Drug?', 'Metronidazole', ['Clarithromycin', 'Amoxicillin', 'Omeprazole'], 'Disulfiram-like reaction.'),
  Q(71, 'Pharmacology', 'Busulfan toxicity?', 'Pulmonary fibrosis', ['Hemorrhagic cystitis', 'Cardiotoxicity', 'Neuropathy'], 'Alkylating agent.'),
  Q(72, 'Pathology', 'Child with bloody diarrhea after hamburgers, then schistocytes and renal failure. Diagnosis?', 'Hemolytic uremic syndrome (E. coli O157:H7)', ['TTP', 'ITP', 'DIC'], 'Shiga toxin.'),
  Q(73, 'Anatomy', 'Lymph from the glans penis drains to:', 'Deep inguinal nodes', ['Superficial inguinal', 'Para-aortic', 'Internal iliac'], 'Penile skin goes to superficial nodes.'),
  Q(74, 'Pharmacology', 'Fomepizole inhibits:', 'Alcohol dehydrogenase', ['Aldehyde dehydrogenase', 'CYP2E1', 'Catalase'], 'Methanol and ethylene glycol poisoning.'),
  Q(75, 'Pharmacology', 'Dystonia from antipsychotics involves:', 'Nigrostriatal pathway', ['Mesolimbic', 'Mesocortical', 'Tuberoinfundibular'], 'D2 blockade in the striatum.'),
  Q(76, 'Pathology', 'Most important endometrial cancer risk factor?', 'Unopposed estrogen (obesity)', ['HPV', 'Smoking', 'Multiparity'], 'Endometrial hyperplasia precedes.'),
  Q(77, 'Pathology', 'Light criteria classify a pleural effusion as:', 'Exudate (e.g., malignancy)', ['Transudate only', 'Chylous', 'Empyema'], 'Protein and LDH ratios.'),
];
