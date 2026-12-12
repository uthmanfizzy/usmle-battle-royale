/**
 * Past Step 1 · Recall set 26 (a "June" note, year not given): questions
 * rebuilt from one student's notes on a Step 1 sitting (about 150 recalls in
 * subject sections, partly in Arabic), from a large recall compilation. A
 * second copy of the same note later in the compilation was left out.
 *
 * The notes number each subject section from 1, so n = section base + the
 * recall's number: Anatomy 0, Pharmacology 100, Physiology/Pathology 200,
 * Microbiology 300, Immunology 400, Behavioral 500, Biochemistry 600.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n as above.
 * Choices are shuffled when played. Only append: a
 * question's position is part of its rating id.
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

export const RECALL_SET_26 = [
  Q(1, 'Anatomy', 'Hand flat on a desk, cannot lift the thumb. Muscle?', 'Extensor pollicis longus', ['Abductor pollicis brevis', 'Flexor pollicis longus', 'Adductor pollicis'], 'Radial nerve (posterior interosseous).'),
  Q(2, 'Anatomy', 'Hockey player with buttock pain radiating down the back of the thigh, worse with gluteal pressure. Nerve?', 'Sciatic (piriformis syndrome)', ['Femoral', 'Obturator', 'Superior gluteal'], 'Compressed by piriformis.'),
  Q(3, 'Anatomy', '30 weeks pregnant: midline bulge below the sternum on coughing. Muscle?', 'Rectus abdominis (diastasis recti)', ['Internal oblique', 'External oblique', 'Transversus abdominis'], 'Linea alba stretches.'),
  Q(4, 'Anatomy', 'Cervix protruding from the vagina. Weak ligament?', 'Cardinal (transverse cervical)', ['Broad', 'Round', 'Ovarian'], 'With uterosacral, main uterine support.'),
  Q(6, 'Anatomy', 'Brainstem lesion in the corticospinal tract. Finding?', 'Positive Babinski sign', ['Loss of vibration', 'Loss of pain and temperature', 'Ataxia'], 'Upper motor neuron.'),
  Q(7, 'Anatomy', 'VSD repair may injure?', 'AV bundle (bundle of His)', ['AV node', 'SA node', 'Right coronary artery'], 'Runs along the membranous septum.'),
  Q(9, 'Anatomy', 'Whole-face weakness with swelling in front of the ear. Lesion site?', 'Parotid gland', ['Internal acoustic meatus', 'Mastoid', 'Cerebral cortex'], 'Facial nerve branches in the parotid.'),
  Q(10, 'Anatomy', 'Glucagonoma in the pancreatic tail first drains to?', 'Splenic vein', ['IMV', 'Left gastric vein', 'Hepatic vein'], 'Then portal vein.'),
  Q(11, 'Anatomy', 'Right adrenalectomy: vessel anterior to the gland at risk?', 'IVC', ['Aorta', 'Celiac trunk', 'SMA'], 'Right adrenal lies behind the IVC.'),
  Q(12, 'Anatomy', 'Needle too deep in the cubital fossa gives pulsatile blood. Vessel?', 'Brachial artery', ['Radial artery', 'Median cubital vein', 'Ulnar artery'], 'Under the bicipital aponeurosis.'),
  Q(13, 'Anatomy', 'Lateral elbow pain after home repairs. Injured structure?', 'Common extensor tendon', ['Common flexor tendon', 'Ulnar collateral ligament', 'Biceps tendon'], 'Tennis elbow.'),
  Q(14, 'Anatomy', 'Shoulder pain worst on resisted internal rotation. Muscle?', 'Subscapularis', ['Infraspinatus', 'Teres minor', 'Supraspinatus'], 'Internal rotator.'),
  Q(15, 'Anatomy', 'Brachial plexus block site?', 'Between anterior and middle scalenes', ['Between middle and posterior scalenes', 'Anterior to anterior scalene', 'In the carotid sheath'], 'Interscalene.'),
  Q(16, 'Anatomy', 'Kegel-strengthened pelvic floor muscles are supplied by?', 'Sacral plexus (S2–S4, incl. pudendal)', ['Lumbar plexus', 'Sacral splanchnic nerves', 'Hypogastric nerves'], 'Levator ani.'),
  Q(17, 'Anatomy', 'Median episiotomy with fecal incontinence. Nerve?', 'Pudendal branch (inferior rectal)', ['Obturator', 'Pelvic splanchnic', 'Genitofemoral'], 'External sphincter.'),
  Q(19, 'Anatomy', 'Recurrent laryngeal nerve injury causes?', 'Inability to abduct the vocal cords (posterior cricoarytenoid)', ['Lost gag reflex', 'Lost cough reflex', 'Cricothyroid paralysis'], 'Hoarseness.'),
  Q(20, 'Anatomy', 'Cancer of the glans penis spreads first to?', 'Deep inguinal nodes', ['Superficial inguinal', 'Para-aortic', 'External iliac'], 'Glans and clitoris drain deep.'),
  Q(21, 'Anatomy', 'DiGeorge syndrome origin?', '3rd and 4th pharyngeal pouches', ['1st arch', '2nd pouch', 'Neural tube'], 'Thymus, parathyroids.'),
  Q(22, 'Anatomy', 'Infant with clear umbilical discharge not helped by antibiotics. Origin?', 'Allantois (patent urachus)', ['Vitelline duct', 'Yolk sac', 'Cloaca'], 'Urine drains.'),
  Q(23, 'Anatomy', 'Meckel diverticulum origin?', 'Vitelline (omphalomesenteric) duct, yolk sac', ['Allantois', 'Urachus', 'Hindgut'], 'Persistent.'),
  Q(24, 'Pathology', 'Gout attack: redness from big toe to mid-arch. Joint?', 'First metatarsophalangeal', ['Talocrural', 'Interphalangeal', 'Subtalar'], 'Podagra.'),
  Q(26, 'Anatomy', 'Homonymous hemianopia with macular sparing. Artery?', 'Posterior cerebral', ['Middle cerebral', 'Anterior cerebral', 'Ophthalmic'], 'Occipital cortex.'),
  Q(27, 'Anatomy', 'Jersey finger (cannot flex ring finger DIP). Nerve to that muscle?', 'Ulnar (FDP medial half)', ['Median', 'Radial', 'Musculocutaneous'], 'FDP avulsion.'),
  Q(101, 'Pharmacology', 'HIV with CD4 180. Add?', 'TMP-SMX', ['Azithromycin', 'Fluconazole', 'Ganciclovir'], 'PCP prophylaxis <200.'),
  Q(102, 'Pharmacology', 'Tenofovir is a?', 'Nucleotide (AMP) analog', ['Protease inhibitor', 'Integrase inhibitor', 'Fusion inhibitor'], 'NRTI.'),
  Q(103, 'Pharmacology', 'Drug raises synaptic dopamine and norepinephrine, no serotonin effect. Similar to?', 'Bupropion', ['Fluoxetine', 'Venlafaxine', 'Amitriptyline'], 'NDRI.'),
  Q(104, 'Pharmacology', 'On theophylline, starts an ulcer drug, then seizures and arrhythmia. Cause?', 'Cimetidine inhibits CYP450, raising theophylline', ['Omeprazole induces CYP', 'Antacid chelation', 'Sucralfate absorption'], 'Drug interaction.'),
  Q(105, 'Pharmacology', 'Black patient with hypertension, no comorbidity. Initial drug?', 'Thiazide (or CCB)', ['ACE inhibitor', 'β-blocker', 'ARB'], 'Better response.'),
  Q(106, 'Physiology', 'Raynaud phenomenon mechanism?', 'Increased α-adrenergic vasoconstriction', ['Increased β2 activity', 'Increased muscarinic activity', 'Decreased α activity'], 'Cold or stress.'),
  Q(107, 'Pharmacology', 'Malignant hyperthermia treatment works by?', 'Reducing Ca2+ release from the sarcoplasmic reticulum (dantrolene)', ['Blocking nicotinic receptors', 'Blocking Na+ channels', 'Inhibiting AChE'], 'Ryanodine receptor.'),
  Q(108, 'Pharmacology', 'Adenosine mechanism?', 'Increased K+ conductance (hyperpolarization)', ['Decreased K+ conductance', 'Blocking Na+', 'Increased Ca2+ entry'], 'AV node slowing.'),
  Q(109, 'Pharmacology', 'Candida resistance to echinocandins?', 'Mutation in β-glucan synthase (FKS)', ['Efflux pumps', 'Ergosterol loss', 'Thymidine kinase mutation'], 'Drug target changes.'),
  Q(110, 'Pharmacology', 'Isolated neutropenia on which drug?', 'Azathioprine', ['Prednisone', 'Tacrolimus', 'Losartan'], 'Bone marrow suppression.'),
  Q(111, 'Pharmacology', 'Leukemia patient gets renal failure after chemo. Prevention?', 'Allopurinol before chemo', ['Probenecid', 'Colchicine', 'Indomethacin'], 'Tumor lysis.'),
  Q(112, 'Physiology', 'Aspirin overdose blood gas?', 'Mixed respiratory alkalosis and anion gap metabolic acidosis', ['Pure metabolic alkalosis', 'Respiratory acidosis', 'Normal gas'], 'Early alkalosis then acidosis.'),
  Q(113, 'Pharmacology', 'Rat poison exposure with bruising and high INR. Mechanism?', 'Vitamin K antagonism', ['Platelet inhibition', 'Factor Xa inhibition', 'Fibrinolysis'], 'Superwarfarin.'),
  Q(115, 'Pharmacology', 'Drug blocking platelet ADP receptor?', 'Clopidogrel', ['Aspirin', 'Abciximab', 'Dipyridamole'], 'P2Y12.'),
  Q(116, 'Pharmacology', 'Dialysis catheter infection with fever. Drug?', 'Vancomycin', ['Cefazolin', 'Ceftriaxone', 'Gentamicin'], 'MRSA.'),
  Q(117, 'Pharmacology', 'Parkinson patient: antipsychotic to avoid?', 'Haloperidol', ['Quetiapine', 'Clozapine', 'Pimavanserin'], 'D2 block worsens.'),
  Q(118, 'Pharmacology', 'Drug X alone has small effect and reduces dopamine’s effect together. Drug X is?', 'Partial agonist', ['Full agonist', 'Inverse agonist', 'Noncompetitive antagonist'], 'Lower intrinsic activity.'),
  Q(119, 'Biochemistry & Genetics', 'Amino acid raising NO?', 'Arginine', ['Glutamine', 'Tyrosine', 'Tryptophan'], 'NO synthase substrate.'),
  Q(120, 'Pharmacology', 'Nitroglycerin raises?', 'cGMP', ['cAMP', 'IP3', 'DAG'], 'Smooth muscle relaxation.'),
  Q(121, 'Pharmacology', 'Transplant patient with rising creatinine on immunosuppression. Drug?', 'Cyclosporine', ['Mycophenolate', 'Prednisone', 'Basiliximab'], 'Calcineurin inhibitor.'),
  Q(124, 'Pharmacology', 'Red flushing of face and neck during IV infusion. Drug?', 'Vancomycin', ['Ceftriaxone', 'Piperacillin', 'Clindamycin'], 'Red man syndrome.'),
  Q(126, 'Pharmacology', 'OTC drug restricted because it is used to make methamphetamine?', 'Pseudoephedrine', ['Dextromethorphan', 'Guaifenesin', 'Loratadine'], 'Precursor.'),
  Q(128, 'Pharmacology', 'TB treatment with peripheral neuropathy. Prevention?', 'Pyridoxine', ['Thiamine', 'Folate', 'B12'], 'Isoniazid.'),
  Q(129, 'Pharmacology', 'Exertional dyspnea and reticular infiltrates on many drugs. Culprit?', 'Amiodarone', ['Metoprolol', 'Lisinopril', 'Furosemide'], 'Pulmonary fibrosis.'),
  Q(130, 'Pharmacology', 'Meningococcemia with shock unresponsive to fluids and pressors. Give?', 'Hydrocortisone', ['Norepinephrine more', 'Fludrocortisone alone', 'Vasopressin'], 'Waterhouse–Friderichsen.'),
  Q(131, 'Pharmacology', 'Neonate with polyhydramnios; high urinary Cl− and Ca2+. Drug mimicking this?', 'Furosemide', ['Thiazide', 'Spironolactone', 'Acetazolamide'], 'Bartter syndrome.'),
  Q(132, 'Pharmacology', 'Acute DVT: immediate drug acts on?', 'Factor Xa (e.g., LMWH, rivaroxaban)', ['Vitamin K epoxide reductase', 'Plasminogen', 'COX-1'], 'Anticoagulate now.'),
  Q(201, 'Pathology', 'Colon cancer, family colon and ovarian cancer. Gene?', 'MSH2 (mismatch repair)', ['APC', 'p53', 'BRCA1'], 'Lynch.'),
  Q(202, 'Physiology', 'LH falls as hCG rises. Why?', 'hCG has LH-like activity', ['Negative feedback on GnRH', 'hCG blocks LH receptor', 'Prolactin rise'], 'Shared α subunit and receptor.'),
  Q(203, 'Physiology', 'Coiled arteries and gland growth (secretory) endometrium is biopsied when?', 'After the LH surge, before menses', ['Before LH surge', 'During menses', 'At ovulation'], 'Progesterone phase.'),
  Q(204, 'Physiology', 'Recovery from ATN depends on?', 'Proximal tubule epithelial regeneration', ['Glomerulus', 'Loop of Henle', 'Collecting duct'], 'Most vulnerable segment.'),
  Q(205, 'Pathology', 'COPD drug improves mucus by reducing?', 'Goblet cell hyperplasia', ['Clara cell hyperplasia', 'Goblet cell hypertrophy', 'Clara cell hypertrophy'], 'Chronic bronchitis.'),
  Q(206, 'Pathology', 'Emphysema in a 30-year-old. Genotype?', 'PiZZ', ['PiMM', 'PiMS', 'PiMZ'], 'α1-antitrypsin deficiency.'),
  Q(207, 'Pathology', 'Heart with marked concentric LVH. Cause?', 'Hypertension', ['Ischemia', 'Alcohol', 'Myocarditis'], 'Pressure overload.'),
  Q(208, 'Physiology', 'Healthy woman with S2 split only on inspiration. Finding?', 'Normal physiologic split', ['Pulmonary hypertension', 'ASD', 'RBBB'], 'More venous return.'),
  Q(209, 'Pathology', 'Elderly with syncope; systolic murmur radiating to carotids. Diagnosis?', 'Aortic stenosis', ['Mitral regurgitation', 'HOCM', 'VSD'], 'Crescendo–decrescendo.'),
  Q(210, 'Physiology', 'Orthostatic hypotension after bleeding is from?', 'Reduced preload', ['Reduced α activity', 'Increased afterload', 'Increased contractility'], 'Venous pooling.'),
  Q(211, 'Pathology', 'Saddle pulmonary embolus causes death by?', 'Acute right heart failure', ['Pulmonary infarction', 'Left heart failure', 'Arrhythmia from hypoxia only'], 'RV outflow obstruction.'),
  Q(212, 'Pathology', 'Pulmonary edema at autopsy?', 'Heavy, wet lungs', ['Light lungs', 'Hyperinflation', 'Fibrosis'], 'Fluid in alveoli.'),
  Q(213, 'Pathology', 'Painful red eye, blurred vision, fixed mid-dilated pupil. Diagnosis?', 'Acute angle-closure glaucoma', ['Uveitis', 'Conjunctivitis', 'Retinal detachment'], 'Emergency.'),
  Q(215, 'Physiology', 'Peaked T waves in chronic renal failure. Cause?', 'Hyperkalemia', ['Hypokalemia', 'Hypocalcemia', 'Hypermagnesemia'], 'Calcium gluconate first.'),
  Q(216, 'Microbiology', 'Traveler with fever, hepatosplenomegaly and pancytopenia. Diagnosis?', 'Visceral leishmaniasis', ['Malaria', 'Typhoid', 'Brucellosis'], 'Kala-azar.'),
  Q(217, 'Microbiology', 'Granulomas in the bladder wall. Cause?', 'Schistosoma haematobium', ['TB', 'Sarcoidosis', 'E. coli'], 'Squamous cancer risk.'),
  Q(218, 'Pathology', 'Naphthylamine-exposed worker with renal pelvis tumor. Type?', 'Urothelial (transitional cell) carcinoma', ['Adenocarcinoma', 'Squamous', 'Clear cell'], 'Aromatic amines.'),
  Q(219, 'Immunology', 'Crohn granulomas reflect which hypersensitivity?', 'Type IV', ['Type I', 'Type II', 'Type III'], 'T cell–mediated.'),
  Q(220, 'Pathology', 'Hemolysis with golden-brown pigment in macrophages. Pigment?', 'Hemosiderin', ['Bilirubin', 'Lipofuscin', 'Melanin'], 'Iron storage. (The note said globin.)'),
  Q(221, 'Pathology', 'Bilateral hilar lymphadenopathy with cough. Associated lab?', 'Hypercalcemia', ['Hyponatremia', 'Hypokalemia', 'Hypoglycemia'], 'Sarcoid 1α-hydroxylase.'),
  Q(222, 'Pathology', 'Older smoker with basal inspiratory crackles and honeycombing on CT. Diagnosis?', 'Idiopathic pulmonary fibrosis', ['COPD', 'Sarcoidosis', 'Asbestosis'], 'UIP pattern.'),
  Q(223, 'Pathology', 'Recurrent UTI; contrast refluxes to the renal calyx on voiding study. Diagnosis?', 'Vesicoureteral reflux', ['Posterior urethral valves', 'UPJ obstruction', 'Ureterocele'], 'VCUG.'),
  Q(224, 'Pathology', 'Staghorn stone composition?', 'Magnesium ammonium phosphate', ['Calcium oxalate', 'Uric acid', 'Cystine'], 'Struvite.'),
  Q(225, 'Pathology', 'Radiolucent kidney stone?', 'Uric acid', ['Calcium oxalate', 'Struvite', 'Calcium phosphate'], 'Invisible on x-ray.'),
  Q(226, 'Microbiology', 'Sneezing, congestion and low fever two weeks after rabies vaccine. Diagnosis?', 'Rhinovirus cold', ['Serum sickness', 'Vaccine rabies', 'Anaphylaxis'], 'No rash or arthralgia.'),
  Q(228, 'Pathology', 'Megaloblastic anemia in celiac disease. Cause?', 'Folate deficiency', ['B12 deficiency', 'Iron deficiency', 'Copper deficiency'], 'Jejunum affected.'),
  Q(229, 'Biochemistry & Genetics', 'Fat malabsorption with hemolysis and B12-like neuropathy. Deficiency?', 'Vitamin E', ['Vitamin A', 'Vitamin K', 'Vitamin D'], 'Antioxidant.'),
  Q(230, 'Microbiology', 'AIDS with white-matter lesions on MRI. Cause?', 'JC virus (PML)', ['Toxoplasma', 'EBV', 'CMV'], 'Demyelination.'),
  Q(231, 'Pathology', 'Hematuria days after URI; mesangial deposits. Diagnosis?', 'IgA nephropathy', ['PSGN', 'Membranous', 'Alport'], 'Synpharyngitic.'),
  Q(232, 'Anatomy', 'Milky pleural fluid after esophageal surgery. Cause?', 'Thoracic duct injury', ['Azygos injury', 'Esophageal leak', 'Infection'], 'Chylothorax.'),
  Q(234, 'Pathology', 'IV drug user with fever, back pain, spine tenderness and leg weakness. Next?', 'MRI of the spine', ['Blood cultures only', 'Antibiotics and discharge', 'X-ray'], 'Rule out epidural abscess.'),
  Q(235, 'Physiology', 'ACE inhibitor effect on renal blood flow and GFR?', 'Renal blood flow ↑, GFR ↓', ['Both ↑', 'Both ↓', 'RBF ↓, GFR ↑'], 'Efferent dilation.'),
  Q(236, 'Pathology', 'Fragile bones with "bone within bone". Mechanism?', 'Defective osteoclast bone resorption', ['Increased osteoblast activity', 'Defective collagen', 'Vitamin D deficiency'], 'Osteopetrosis.'),
  Q(237, 'Pathology', 'Recurrent alcoholic pancreatitis, day 1. Possible complication?', 'Splenic vein thrombosis', ['Pseudocyst', 'Pancreatic cancer', 'Diabetes'], 'Pseudocysts take weeks.'),
  Q(238, 'Pathology', 'After MI reperfusion, troponin keeps rising. Why?', 'Cell membrane disruption', ['Mitochondrial swelling', 'ER calcium', 'Nuclear pyknosis'], 'Enzymes leak.'),
  Q(240, 'Pathology', 'DIP joint pain without redness in older man. Tissue?', 'Articular cartilage (osteoarthritis)', ['Synovium', 'Tendon', 'Bursa'], 'Heberden nodes.'),
  Q(301, 'Microbiology', 'Pregnant with fever and tender uterus; no prior ROM. Cause?', 'Ascending vaginal infection', ['Hematogenous spread', 'Transplacental virus', 'Contamination'], 'Chorioamnionitis.'),
  Q(302, 'Microbiology', 'Infected aortic aneurysm; lactose non-fermenter producing H2S. Organism?', 'Salmonella', ['Shigella', 'E. coli', 'Proteus'], 'Mycotic aneurysm.'),
  Q(303, 'Microbiology', 'Prior TB, hemoptysis, upper-lobe opacity, high IgE and eosinophils. Diagnosis?', 'Aspergillosis', ['Relapsed TB', 'Hypersensitivity pneumonitis', 'Sarcoid'], 'Cavity colonization/ABPA.'),
  Q(304, 'Microbiology', 'Arthralgia and cardiomegaly; started penicillin to eradicate?', 'Strep pyogenes', ['Staph aureus', 'Strep viridans', 'Enterococcus'], 'Rheumatic fever.'),
  Q(306, 'Microbiology', 'Watery diarrhea; gram-negative rod grows on alkaline media. Mechanism?', 'cAMP rise causing Cl− secretion', ['Mucosal invasion', 'Cytotoxin', 'Decreased motility'], 'Cholera toxin. (The writer said less Na/Cl absorption; the main effect is Cl− secretion.)'),
  Q(307, 'Microbiology', 'Seizure patient with foul-smelling cough and lung abscess. Organism?', 'Anaerobes (e.g., Bacteroides, Peptostreptococcus)', ['Strep pneumoniae', 'Mycoplasma', 'H. influenzae'], 'Aspiration.'),
  Q(308, 'Microbiology', 'EBV receptor?', 'CD21', ['CD4', 'CD19', 'CD40'], 'CR2 on B cells.'),
  Q(309, 'Microbiology', 'Sputum grows coagulase-negative staph. Meaning?', 'Contamination', ['Pneumonia', 'Endocarditis', 'Sepsis'], 'Skin flora.'),
  Q(310, 'Microbiology', 'Peptic ulcer organism produces?', 'Urease', ['Catalase', 'Coagulase', 'Lipase'], 'H. pylori.'),
  Q(401, 'Immunology', 'FOXP3 knockout mice show?', 'Increased T-cell activity (autoimmunity)', ['Decreased T activity', 'Decreased B activity', 'No change'], 'No Tregs.'),
  Q(402, 'Immunology', 'Ataxia, telangiectasia, high AFP. Increased risk of?', 'Lymphoma', ['Hepatoma', 'Glioma', 'Neuroblastoma'], 'DNA repair defect.'),
  Q(403, 'Immunology', 'Thymocytes that cannot recognize MHC undergo?', 'Apoptosis (failed positive selection)', ['Anergy', 'Proliferation', 'Differentiation'], 'Cortex.'),
  Q(404, 'Immunology', 'Neutrophilia but cells cannot reach tissue. Defect?', 'Integrin (CD18)', ['Selectin ligand only', 'NADPH oxidase', 'Microtubules'], 'LAD type 1.'),
  Q(501, 'Behavioral Science', 'Child with ADHD symptoms. Test to check first?', 'Blood lead level', ['Head CT', 'EEG', 'MRI'], 'Lead causes behavioral change.'),
  Q(502, 'Behavioral Science', 'Grandiose religious delusions during a manic episode, normal between episodes. Diagnosis?', 'Bipolar I with psychotic features', ['Schizophrenia', 'Schizoaffective', 'Delusional disorder'], 'Psychosis only with mood episodes.'),
  Q(504, 'Behavioral Science', 'Patient mocks staff and demands to see the head doctor. Personality?', 'Narcissistic', ['Antisocial', 'Histrionic', 'Borderline'], 'Entitlement.'),
  Q(505, 'Behavioral Science', 'Patient, orphaned young, is angry his therapist will take maternity leave. Process?', 'Transference', ['Projection', 'Sublimation', 'Reaction formation'], 'Feelings from past figures onto therapist.'),
  Q(507, 'Behavioral Science', 'Boy struggles only in math, not ADHD criteria. Mother asks about ADHD. Response?', 'Learning problems can mimic ADHD symptoms', ['Start a stimulant trial', 'Order imaging', 'Confirm ADHD'], 'Evaluate for learning disorder.'),
  Q(508, 'Behavioral Science', 'Terminal patient with uncontrolled pain asks to die. Response?', 'Optimize her pain treatment', ['Transfer to a doctor who will help', 'End the relationship', 'Say nothing can be done'], 'Palliative care.'),
  Q(509, 'Behavioral Science', 'Recovered cocaine user craves in old places due to?', 'Dopamine release in the nucleus accumbens', ['Decreased dopamine in accumbens', 'Serotonin depletion', 'GABA surge'], 'Cue-induced craving.'),
  Q(511, 'Behavioral Science', 'Patient says in her culture her parents decide treatment. Response?', 'Offer to meet with her parents and explain', ['Insist she decide alone', 'Explain only to her', 'Refuse'], 'Respect autonomy, including choosing to delegate.'),
  Q(512, 'Behavioral Science', 'Daughter worried her father is getting dementia. Best step?', 'Interview him alone with a cognitive exam', ['Talk only with daughter', 'MRI', 'Start donepezil'], 'Assess the patient.'),
  Q(513, 'Behavioral Science', 'Many symptoms in many organs; tests all normal. Diagnosis?', 'Somatic symptom disorder', ['Illness anxiety', 'Conversion', 'Factitious'], 'Distress about symptoms.'),
  Q(514, 'Behavioral Science', 'Trauma symptoms for two weeks. Diagnosis?', 'Acute stress disorder', ['PTSD', 'Adjustment disorder', 'GAD'], 'PTSD needs >1 month.'),
  Q(601, 'Biochemistry & Genetics', 'Disease expressed only when the mutant gene comes from the mother. Mechanism?', 'Paternal allele is imprinted (not expressed)', ['Anticipation', 'Mitochondrial', 'X-linked'], 'Genomic imprinting.'),
  Q(602, 'Biochemistry & Genetics', 'McArdle disease enzyme?', 'Muscle glycogen phosphorylase', ['Glucose-6-phosphatase', 'Acid maltase', 'Debranching enzyme'], 'Exercise cramps.'),
  Q(604, 'Biochemistry & Genetics', 'Diarrhea, dermatitis, dementia. Vitamin?', 'Niacin (B3)', ['Thiamine', 'Riboflavin', 'Pyridoxine'], 'Pellagra.'),
  Q(605, 'Biochemistry & Genetics', 'Retinoblastoma: cell cycle checkpoint lost?', 'G1 → S', ['G2 → M', 'M', 'G0'], 'Rb holds E2F.'),
  Q(606, 'Biochemistry & Genetics', 'Coarse facies, failed mannose-6-phosphate tagging. Enzymes should reach?', 'Lysosome', ['Golgi', 'ER', 'Peroxisome'], 'I-cell disease.'),
  Q(607, 'Biochemistry & Genetics', 'Retrograde axonal transport motor?', 'Dynein', ['Kinesin', 'Myosin', 'Actin'], 'Toward cell body.'),
  Q(609, 'Biochemistry & Genetics', 'Vitamin C deficiency impairs?', 'Collagen triple helix (hydroxylation)', ['Cross-linking', 'Cleavage', 'Glycosylation'], 'Scurvy.'),
  Q(612, 'Biochemistry & Genetics', 'Transgene silenced over generations in mice. Why?', 'DNA methylation', ['More transcription factors', 'Point mutation', 'Gene loss'], 'Epigenetic silencing.'),
  Q(614, 'Biochemistry & Genetics', 'Pregnant woman with PKU stopped her diet and feels fine. Advice?', 'Resume the diet to protect the fetus', ['Only resume if sick', 'No risk to fetus', 'Terminate'], 'Maternal PKU teratogenic.'),
  Q(615, 'Biochemistry & Genetics', 'Inherited Coombs-negative hemolytic anemia from glycolytic defect. Enzyme?', 'Pyruvate kinase', ['Hexokinase', 'G6PD', 'PFK'], 'Low ATP.'),
  Q(616, 'Biochemistry & Genetics', 'Acute intermittent porphyria enzyme?', 'Porphobilinogen deaminase', ['ALA synthase', 'Ferrochelatase', 'Uroporphyrinogen decarboxylase'], 'Neurovisceral attacks.'),
  Q(617, 'Biochemistry & Genetics', 'Dark ear cartilage and urine darkening on standing. Complication?', 'Destructive arthropathy', ['Liver failure', 'Renal stones', 'Blindness'], 'Alkaptonuria.'),
  Q(618, 'Biochemistry & Genetics', 'Toddler with cardiomegaly and hypotonia. Enzyme?', 'Acid α-1,4-glucosidase', ['Glycogen phosphorylase', 'Branching enzyme', 'G6Pase'], 'Pompe.'),
  Q(619, 'Biochemistry & Genetics', 'Neurodegeneration, hepatosplenomegaly, cherry-red spot. Accumulates?', 'Sphingomyelin', ['GM2', 'Glucocerebroside', 'Galactocerebroside'], 'Niemann–Pick.'),
  Q(621, 'Biochemistry & Genetics', 'Young man with MI and very high LDL. Defect?', 'LDL receptor', ['Apo E', 'LPL', 'Apo C-II'], 'Familial hypercholesterolemia.'),
];
