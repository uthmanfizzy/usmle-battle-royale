/**
 * Past Step 1 · Recall set 102: a 93-item exam-experience list grouped by subject, with remembered options (from 4.pdf, pages 524-534). Where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_102 = [
  Q(1, 'Behavioral Science', 'Screening test: sensitivity 90%, specificity 80%, prevalence 100 in 1000. PPV?', 'About 33% (90/270)', ['90%', '80%', '50%'], 'TP = 90, FP = 180 of 900 healthy; PPV = 90/270.'),
  Q(2, 'Behavioral Science', 'Town of 10,000 with 1000 arthritis cases; 40 new cases next year. Incidence?', '40 per 9000', ['40 per 10,000', '1040 per 10,000', '40 per 1000'], 'Only people at risk go in the denominator.'),
  Q(3, 'Behavioral Science', 'Comparing the last recorded blood pressure of patients in the US and Europe at one point. Study design?', 'Cross-sectional study', ['Retrospective cohort', 'Case-control', 'Clinical trial'], 'Exposure and outcome measured at one time.'),
  Q(4, 'Behavioral Science', 'A drug tested in healthy volunteers, then a small patient group, is now given to a large patient group. Phase?', 'Phase III', ['Phase I', 'Phase II', 'Phase IV'], 'Phase III compares efficacy with standard care.'),
  Q(5, 'Behavioral Science', 'Blood pressure mean 120, SD 10. Proportion between 100 and 140?', 'About 95%', ['68%', '99.7%', '50%'], 'Two SDs either side of the mean.'),
  Q(6, 'Behavioral Science', 'A 45-year-old with end-stage renal disease worries about paying for dialysis. Who pays?', 'Medicare', ['Medicaid after bankruptcy', 'Medicaid if he quits his job', 'The hospital'], 'Medicare covers ESRD at any age.'),
  Q(7, 'Behavioral Science', 'A 17-year-old with Hodgkin lymphoma and his parents want alternative treatment abroad. Best action?', 'Suggest combining the alternative treatment with chemotherapy', ['Treat against their wishes since he is a minor', 'Call child protective services', 'Get a court order immediately'], 'Seek a compromise first while respecting the family.'),
  Q(8, 'Behavioral Science', 'A woman has multiple fractures in different stages of healing and bruises on her back; she drinks and says she is clumsy. Next step?', 'Ask her privately about abuse', ['Report to authorities without her consent', 'Order a DEXA scan', 'Order an EEG'], 'Screen adults privately; reporting adult abuse generally needs consent.'),
  Q(9, 'Behavioral Science', 'A 14-month-old is not yet walking; otherwise normal. Next step?', 'Reassurance', ['MRI brain', 'Physical therapy referral', 'Check CK'], 'Walking alone is normal up to 15-18 months.'),
  Q(10, 'Behavioral Science', 'Which cognitive ability declines least with aging?', 'Verbal ability and vocabulary', ['Learning speed', 'Multitasking', 'Reaction time'], 'Crystallized intelligence is preserved.'),
  Q(11, 'Behavioral Science', 'An 18-month-old says only four words; otherwise normal. Which domain is delayed?', 'Language', ['Gross motor', 'Fine motor', 'Social'], 'Expect 10-25 words by 18 months.'),
  Q(12, 'Biochemistry', 'Knockout mice are normal until the sixth generation, when gametogenesis and stem cells fail. Deleted gene?', 'Telomerase', ['p53', 'DNA ligase', 'Topoisomerase'], 'Telomeres shorten over generations.'),
  Q(13, 'Biochemistry', 'A stop codon is placed three codons after the start codon. Which amino acid is highest?', 'Methionine', ['Tryptophan', 'Alanine', 'Glycine'], 'Every protein begins with methionine.'),
  Q(14, 'Pathology', 'Child with leukocoria. Mechanism?', 'Loss of a tumor suppressor gene (RB1)', ['Oncogene activation', 'Translocation', 'Mismatch repair loss'], 'Two hits needed.'),
  Q(15, 'Immunology', 'After phagocytosis, the phagosome fuses with:', 'Lysosome', ['Golgi', 'Peroxisome', 'Mitochondrion'], 'Fails in Chediak-Higashi.'),
  Q(16, 'Biochemistry', 'Joint hypermobility and stretchy skin in a family. Defect?', 'Collagen synthesis', ['Fibrillin', 'Elastin', 'Dystrophin'], 'Ehlers-Danlos syndrome.'),
  Q(17, 'Genetics', 'Two brothers with intellectual disability, a mildly affected mother and a grandmother with learning problems. Mechanism?', 'Trinucleotide repeat expansion (fragile X)', ['Mitochondrial mutation', 'Imprinting', 'Robertsonian translocation'], 'CGG repeats expand in maternal transmission.'),
  Q(18, 'Neurology', 'Boy with calf pseudohypertrophy and weakness from age 5. Function lost?', 'Anchoring the muscle cytoskeleton to the extracellular matrix', ['Actin-myosin binding', 'Calcium release', 'ACh receptor function'], 'Dystrophin links actin to the dystroglycan complex.'),
  Q(19, 'Genetics', 'Newborn with holoprosencephaly, cleft lip and polydactyly. Karyotype?', 'Trisomy 13', ['Trisomy 18', 'Trisomy 21', '45,X'], 'Patau syndrome.'),
  Q(20, 'Pharmacology', 'Mother took high-dose vitamin supplements; baby has heart defects and microcephaly. Vitamin?', 'Vitamin A', ['Vitamin D', 'Vitamin C', 'Folate'], 'Retinoids are teratogenic.'),
  Q(21, 'Biochemistry', 'Infant with fasting hypoglycemia, lactic acidosis and big liver. Enzyme?', 'Glucose-6-phosphatase', ['Acid maltase', 'Myophosphorylase', 'Debranching enzyme'], 'Von Gierke disease.'),
  Q(22, 'Biochemistry', 'Infant with cardiomegaly and hypotonia. Enzyme?', 'Lysosomal acid α-glucosidase', ['Glucose-6-phosphatase', 'Branching enzyme', 'Hexosaminidase A'], 'Pompe disease.'),
  Q(23, 'Biochemistry', 'Main myocardial fuel 2 hours after a pasta meal, then after 8 hours of fasting?', 'Glucose, then fatty acids', ['Amino acids, then glucose', 'Fatty acids, then glucose', 'Ketones, then glucose'], 'Insulin favors glucose; fasting shifts to fatty acids.'),
  Q(24, 'Biochemistry', 'In DKA: glycolysis, gluconeogenesis, glycogenolysis?', 'Decreased, increased, increased', ['Increased, decreased, decreased', 'Increased, increased, decreased', 'Decreased, decreased, increased'], 'Insulin deficiency and glucagon excess.'),
  Q(25, 'Pharmacology', 'Malaria in a patient who cannot take quinine. Antibiotic partner?', 'Doxycycline', ['Ciprofloxacin', 'Azithromycin', 'Erythromycin'], 'Used with artesunate or quinine-sparing regimens.'),
  Q(26, 'Microbiology', 'Fever and bleeding after travel to Brazil; petechiae appear after BP cuff inflation. Virus?', 'Dengue', ['Yellow fever', 'West Nile', 'Ebola'], 'Positive tourniquet test in dengue hemorrhagic fever.'),
  Q(27, 'Microbiology', 'Diarrhea from an oxidase-positive gram-negative rod growing at 42°C. Source?', 'Poultry', ['Pork', 'Eggs', 'Shellfish'], 'Campylobacter jejuni.'),
  Q(28, 'Microbiology', 'Influenza binds nasopharyngeal epithelium via:', 'Hemagglutinin', ['Neuraminidase', 'M2 protein', 'Nucleoprotein'], 'Hemagglutinin binds sialic acid.'),
  Q(29, 'Microbiology', 'Father has hand-foot-mouth disease after his daughter. How to prevent spread?', 'Hand washing', ['Masks only', 'Vaccination', 'Prophylactic acyclovir'], 'Coxsackie A spreads fecal-oral.'),
  Q(30, 'Microbiology', 'HIV with CD4 165. Prophylaxis?', 'Trimethoprim-sulfamethoxazole for Pneumocystis', ['Azithromycin for MAC', 'Fluconazole', 'Ganciclovir'], 'Start below 200.'),
  Q(31, 'Microbiology', 'Newborn with chorioretinitis, hydrocephalus and intracranial calcifications. Prevention?', 'Avoid undercooked meat and cat litter', ['Avoid unpasteurized cheese', 'Vaccinate the mother', 'Avoid fish'], 'Congenital toxoplasmosis.'),
  Q(32, 'Microbiology', 'Bacterial meningitis in a 70-year-old with gram-positive rods. Organism?', 'Listeria monocytogenes', ['S. pneumoniae', 'N. meningitidis', 'H. influenzae'], 'Add ampicillin in older adults.'),
  Q(33, 'Microbiology', 'Mycobacterial resistance to rifampin is due to:', 'Mutation in RNA polymerase', ['Efflux pumps', 'KatG mutation', 'Altered arabinosyltransferase'], 'rpoB mutations.'),
  Q(34, 'Pharmacology', 'Fluoroquinolones act by:', 'Inhibiting DNA gyrase and topoisomerase IV', ['Blocking 30S', 'Blocking cell wall synthesis', 'Inhibiting folate'], 'Bactericidal.'),
  Q(35, 'Pharmacology', 'Caspofungin is switched to amphotericin for cryptococcal meningitis. Why?', 'Cryptococcus has little β-glucan, the target of caspofungin', ['Caspofungin is nephrotoxic', 'Caspofungin only covers molds', 'Drug interaction with HIV drugs'], 'Echinocandins inhibit β-glucan synthesis.'),
  Q(36, 'Pharmacology', 'Unlike other NRTIs, tenofovir:', 'Is a nucleotide that needs fewer phosphorylation steps', ['Is an NNRTI', 'Is a protease inhibitor', 'Inhibits integrase'], 'Already carries a phosphate group.'),
  Q(37, 'Microbiology', 'Hepatitis diagnosed by RT-PCR and treated with interferon and ribavirin. Virus?', 'HCV', ['HAV', 'HBV', 'HEV'], 'RNA virus treated historically with IFN plus ribavirin.'),
  Q(38, 'Pathology', 'Fever and leukocytosis raise which acute phase protein?', 'C-reactive protein', ['Albumin', 'Transferrin', 'Prealbumin'], 'IL-6 drives liver production.'),
  Q(39, 'Hematology', 'Paroxysmal nocturnal hemoglobinuria is caused by absent:', 'CD55 and CD59 (GPI anchor)', ['CD18', 'CD40L', 'Spectrin'], 'PIGA mutation.'),
  Q(40, 'Immunology', 'Hyperacute transplant rejection is mediated by:', 'Preformed antibodies', ['CD8 T cells', 'NK cells', 'Macrophages'], 'Occurs within minutes.'),
  Q(41, 'Pathology', 'Burn covering one entire upper limb. Body surface area?', '9%', ['18%', '4.5%', '1%'], 'Rule of nines.'),
  Q(42, 'Pathology', 'Burn that is leathery and painless. Depth?', 'Full-thickness (third degree)', ['Superficial', 'Superficial partial', 'Deep partial'], 'Nerve endings destroyed.'),
  Q(43, 'Immunology', 'Erythroblastosis fetalis shares its hypersensitivity type with:', 'Graves disease', ['Serum sickness', 'Contact dermatitis', 'Asthma'], 'Type II.'),
  Q(44, 'Pharmacology', 'Before giving cetuximab for colon cancer, test:', 'KRAS mutation', ['BRAF only', 'HER2', 'EGFR amplification'], 'Mutant KRAS makes EGFR blockade useless.'),
  Q(45, 'Pharmacology', 'Monoclonal antibody against VEGF?', 'Bevacizumab', ['Cetuximab', 'Trastuzumab', 'Rituximab'], 'Causes bleeding and poor wound healing.'),
  Q(46, 'Pathology', 'Naphthylamine dye worker with renal pelvis tumor. Type?', 'Urothelial (transitional cell) carcinoma', ['Renal cell carcinoma', 'Oncocytoma', 'Squamous carcinoma'], 'Aromatic amines and smoking.'),
  Q(47, 'Biochemistry', 'A competitive inhibitor:', 'Raises Km, Vmax unchanged', ['Lowers Vmax, Km unchanged', 'Lowers both', 'Raises both'], 'Overcome by more substrate.'),
  Q(48, 'Pharmacology', 'COPD exacerbation patient develops urinary retention. Drug?', 'Ipratropium', ['Albuterol', 'Prednisone', 'Azithromycin'], 'Anticholinergic.'),
  Q(49, 'Pharmacology', 'Pruritus and flushing 2 hours after epidural drugs. Which?', 'Morphine', ['Lidocaine', 'Clonidine', 'Ketamine'], 'Neuraxial opioids commonly cause itching.'),
  Q(50, 'Pharmacology', 'Most statins are metabolized by:', 'CYP3A4', ['CYP2D6', 'CYP1A2', 'CYP2E1'], 'Grapefruit raises levels.'),
  Q(51, 'Cardiology', 'Hemorrhage effect on cardiac output and TPR?', 'CO decreased, TPR increased', ['CO increased, TPR decreased', 'Both increased', 'Both decreased'], 'Baroreflex constricts vessels.'),
  Q(52, 'Physiology', 'ESRD patient with peaked T waves. Electrolyte?', 'Hyperkalemia', ['Hypokalemia', 'Hypocalcemia', 'Hypermagnesemia'], 'Give calcium gluconate first.'),
  Q(53, 'Pathology', 'Multiple microaneurysms in renal arteries; lungs spared. Diagnosis?', 'Polyarteritis nodosa', ['GPA', 'Takayasu', 'Kawasaki'], 'Associated with hepatitis B.'),
  Q(54, 'Pathology', 'Cirrhosis with leg edema and pleural effusion. Mechanism?', 'Decreased plasma oncotic pressure', ['Increased capillary permeability', 'Lymphatic obstruction', 'Increased venous pressure only'], 'Hypoalbuminemia.'),
  Q(55, 'Endocrinology', 'Hypotension after postpartum hemorrhage. TSH and ACTH?', 'Both decreased', ['Both increased', 'TSH up, ACTH down', 'Unchanged'], 'Sheehan syndrome; hypothalamic hormones rise.'),
  Q(56, 'Endocrinology', 'Pheochromocytoma: glucose, insulin, hematocrit?', 'Increased, decreased, increased', ['Decreased, increased, decreased', 'Increased, increased, normal', 'Normal, normal, increased'], 'α2 inhibits insulin; volume contraction raises hematocrit.'),
  Q(57, 'Pharmacology', 'Prostaglandin that causes fever?', 'PGE2', ['PGI2', 'TXA2', 'LTB4'], 'Acts on the hypothalamus.'),
  Q(58, 'Pathology', 'First mutation in colon adenoma development?', 'APC', ['KRAS', 'TP53', 'DCC'], 'Adenoma-carcinoma sequence.'),
  Q(59, 'Pharmacology', 'Prevent NSAID ulcers with:', 'Omeprazole (or misoprostol)', ['Bismuth', 'Sucralfate', 'H2 blocker only'], 'PPIs are first choice.'),
  Q(60, 'Hematology', 'Normal platelet count, prolonged bleeding time and PTT. Diagnosis?', 'Von Willebrand disease', ['Hemophilia A', 'ITP', 'Vitamin K deficiency'], 'vWF stabilizes factor VIII.'),
  Q(61, 'Hematology', 'Older man with anemia, hypercalcemia and rouleaux. Diagnosis?', 'Multiple myeloma', ['Waldenström', 'CLL', 'MGUS'], 'Plasma cell neoplasm.'),
  Q(62, 'Pharmacology', 'Dose-limiting toxicity of cisplatin?', 'Nephrotoxicity (and ototoxicity)', ['Cardiotoxicity', 'Pulmonary fibrosis', 'Hemorrhagic cystitis'], 'Prevent with amifostine and hydration.'),
  Q(63, 'Anatomy', 'Pop in the lower leg; cannot plantarflex. Diagnosis?', 'Achilles tendon rupture', ['Fibular head fracture', 'ACL tear', 'Meniscus tear'], 'Positive Thompson test.'),
  Q(64, 'Anatomy', 'With palm on the table, she cannot lift the thumb after a dorsal thumb cut. Tendon?', 'Extensor pollicis longus', ['Abductor pollicis longus', 'Extensor pollicis brevis', 'Flexor pollicis longus'], 'EPL extends the IP joint and retropulses. The student picked brevis.'),
  Q(65, 'Anatomy', 'Needle medial to the biceps tendon draws pulsatile blood. Vessel?', 'Brachial artery', ['Median cubital vein', 'Radial artery', 'Cephalic vein'], 'Median nerve lies just medial.'),
  Q(66, 'Genetics', 'Achondroplasia mutation?', 'FGFR3 activation', ['COL1A1', 'Fibrillin', 'SHOX'], 'Autosomal dominant.'),
  Q(67, 'Pharmacology', 'Paget disease with hearing loss. Treatment?', 'Bisphosphonates (alendronate)', ['Calcitriol', 'Teriparatide', 'Estrogen'], 'Inhibit osteoclasts.'),
  Q(68, 'Pathology', 'Painful swollen finger after starting a thiazide in an alcoholic. Aspirate?', 'Negatively birefringent needle crystals', ['Rhomboid positive crystals', 'Calcium oxalate', 'Cholesterol crystals'], 'Gout.'),
  Q(69, 'Anatomy', 'A player cannot flex the DIP of the ring finger. Nerve?', 'Ulnar nerve', ['Median nerve', 'Radial nerve', 'Musculocutaneous'], 'Ulnar half of FDP. Isolated loss is usually jersey finger.'),
  Q(70, 'Neurology', 'Dementia, visual hallucinations and parkinsonism. Diagnosis?', 'Lewy body dementia', ['Alzheimer', 'Vascular dementia', 'Frontotemporal dementia'], 'α-synuclein inclusions.'),
  Q(71, 'Neurology', 'Normal pressure hydrocephalus with memory and gait problems. Other finding?', 'Urinary incontinence (detrusor overactivity)', ['Visual hallucinations', 'Tremor', 'Papilledema'], 'Wet, wobbly, wacky.'),
  Q(72, 'Neurology', 'Ascending weakness and areflexia after diarrhea; sensation normal. Mechanism?', 'Peripheral nerve demyelination', ['Anterior horn loss', 'NMJ block', 'Myositis'], 'Guillain-Barré after Campylobacter.'),
  Q(73, 'Pharmacology', 'Malignant hyperthermia during surgery. Treatment?', 'Dantrolene', ['Bromocriptine', 'Cyproheptadine', 'Acetaminophen'], 'Blocks ryanodine receptor calcium release.'),
  Q(74, 'Pharmacology', 'Hypertensive crisis after cheese and wine on an antidepressant. Drug?', 'Phenelzine', ['Sertraline', 'Bupropion', 'Amitriptyline'], 'MAO inhibitors plus tyramine.'),
  Q(75, 'Psychiatry', 'Long-term treatment to restore weight in anorexia nervosa?', 'Cognitive behavioral therapy', ['SSRI alone', 'Antipsychotic alone', 'Hospitalization alone'], 'Psychotherapy is core.'),
  Q(76, 'Pathology', 'Hematuria after an infection; uncle had ESRD at 40. Diagnosis?', 'Alport syndrome', ['IgA nephropathy', 'PSGN', 'PKD'], 'Hearing and eye findings too.'),
  Q(77, 'Genetics', 'Adopted girl with smooth philtrum, thin upper lip and epicanthal folds. Diagnosis?', 'Fetal alcohol syndrome', ['Down syndrome', 'DiGeorge', 'Williams'], 'Also microcephaly.'),
  Q(78, 'Endocrinology', 'Ovarian cells that aromatize androgens to estrogen?', 'Granulosa cells', ['Theca interna', 'Corpus albicans', 'Stromal cells'], 'FSH induces aromatase.'),
  Q(79, 'Pathology', 'Amenorrhea, lower abdominal pain, spotting and positive β-hCG. Must exclude?', 'Ectopic pregnancy', ['Molar pregnancy', 'PID', 'Ovarian torsion'], 'Ultrasound confirms.'),
  Q(80, 'Pharmacology', 'Anabolic steroid abused by athletes?', 'Nandrolone', ['Finasteride', 'Flutamide', 'Leuprolide'], 'Causes testicular atrophy and low sperm counts.'),
  Q(81, 'Physiology', 'In pulmonary fibrosis FEV1/FVC is:', 'Normal or increased', ['Decreased', 'Always zero', 'Unmeasurable'], 'Restrictive pattern.'),
  Q(82, 'Pharmacology', 'Over-the-counter drug used to make methamphetamine?', 'Pseudoephedrine', ['Phenylephrine', 'Guaifenesin', 'Loratadine'], 'Sales are restricted.'),
  Q(83, 'Pharmacology', 'ADHD drug with low abuse potential that blocks norepinephrine reuptake?', 'Atomoxetine', ['Methylphenidate', 'Dextroamphetamine', 'Modafinil'], 'Nonstimulant.'),
  Q(84, 'Anatomy', 'Nerve involved in hiccups?', 'Phrenic', ['Vagus only', 'Intercostal', 'Accessory'], 'Diaphragm contractions.'),
];
