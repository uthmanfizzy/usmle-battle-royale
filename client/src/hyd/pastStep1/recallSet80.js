/**
 * Past Step 1 · Recall set 80: one student's undated list of 81 recalls, written partly from the "IL-12" and "sherko" lists with changes, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_80 = [
  Q(1, 'Pathology', 'Platelets fail to aggregate with ristocetin; bleeding from gums and menorrhagia. Diagnosis?', 'von Willebrand disease', ['Glanzmann thrombasthenia', 'Hemophilia A', 'ITP'], 'vWF is needed for ristocetin-induced aggregation.'),
  Q(2, 'Physiology', 'A few days after ascent to high altitude, acid-base status is:', 'Respiratory alkalosis with compensatory metabolic acidosis', ['Respiratory acidosis', 'Metabolic alkalosis', 'Normal'], 'Hyperventilation, then renal bicarbonate loss.'),
  Q(3, 'Microbiology', 'Tetanus toxin cleaves which protein?', 'Synaptobrevin', ['SNAP-25 only', 'Syntaxin', 'Acetylcholine receptor'], 'It blocks GABA/glycine release from Renshaw cells.'),
  Q(4, 'Pharmacology', 'Atorvastatin and simvastatin are metabolized by:', 'CYP3A4', ['CYP2D6', 'CYP2C19', 'Glucuronidation only'], 'Watch inhibitors like grapefruit and macrolides.'),
  Q(5, 'Pathology', 'A thalassemia patient with many transfusions has golden-brown pigment in macrophages. Pigment derives from:', 'Hemoglobin (hemosiderin)', ['Lipid peroxidation (lipofuscin)', 'Melanin', 'Bilirubin'], 'Iron overload from transfused red cells.'),
  Q(6, 'Microbiology', 'A sickle cell patient has fever with severe localized back pain. Best imaging?', 'MRI of the spine', ['Plain x-ray only', 'Bone scan', 'Cooling the area'], 'Suspect osteomyelitis (Salmonella, S aureus).'),
  Q(7, 'Pharmacology', 'Diphyllobothrium latum is treated with:', 'Praziquantel', ['Mebendazole', 'Ivermectin', 'Metronidazole'], 'Also causes B12 deficiency.'),
  Q(8, 'Physiology', 'Which finding favors intrinsic renal failure (ATN) over prerenal azotemia?', 'Urine Na > 40 and FENa > 2%', ['BUN:Cr > 20', 'Urine osmolality > 500', 'Hyaline casts'], 'Tubules cannot reabsorb sodium.'),
  Q(9, 'Pathology', 'Oliguria a few days after major surgery with hypotension. Most damaged segment?', 'Proximal tubule', ['Glomerulus', 'Collecting duct', 'Loop descending limb'], 'Ischemic ATN.'),
  Q(10, 'Endocrinology', 'In pheochromocytoma, expected changes in hematocrit, glucose and insulin?', 'Hematocrit up, glucose up, insulin down', ['All up', 'All down', 'Glucose down'], 'α2 effects suppress insulin; volume contraction raises hematocrit.'),
  Q(11, 'Pharmacology', 'A drug that lowers imatinib plasma levels:', 'Rifampin', ['Ketoconazole', 'Grapefruit', 'Erythromycin'], 'CYP3A4 inducer.'),
  Q(12, 'Pathology', 'Finger locks in flexion and snaps when extended. Diagnosis?', 'Stenosing tenosynovitis (trigger finger)', ['Rheumatoid arthritis', 'Dupuytren contracture', 'Mallet finger'], 'Flexor tendon catches at the A1 pulley.'),
  Q(13, 'Pathology', 'A child drinks farm well water, becomes cyanotic with normal PaO2 and chocolate-brown blood. Cause?', 'Methemoglobinemia from nitrates', ['Carbon monoxide', 'Cyanide', 'Hemolysis'], 'Fe3+ hemoglobin cannot carry O2; treat with methylene blue.'),
  Q(14, 'Behavioral Science', 'A home HIV screening test should have the fewest false negatives. Choose the test with:', 'Highest sensitivity', ['Highest specificity', 'Highest PPV', 'Lowest cost'], 'SNOUT.'),
  Q(15, 'Behavioral Science', 'A competent patient with relapsed lymphoma refuses a trial; his wife begs you to enroll him. Best response?', 'Respect his decision and explain this to his wife', ['Enroll him', 'Ask the children to decide', 'Invoke power of attorney'], 'Capacity plus refusal ends the discussion.'),
  Q(16, 'Pharmacology', 'Before cetuximab, check the tumor for:', 'KRAS mutation', ['HER2', 'BRAF only', 'EGFR amplification'], 'Mutant KRAS makes anti-EGFR therapy ineffective.'),
  Q(17, 'Pediatrics', 'A 14-month-old stands holding furniture but does not yet walk. Assessment?', 'Normal development', ['Duchenne dystrophy', 'Cerebral palsy', 'Spinal muscular atrophy'], 'Walking starts by about 15 months.'),
  Q(18, 'Biochemistry', 'B12 deficiency causes megaloblastic anemia because:', 'DNA synthesis is impaired (folate trap)', ['Homocysteine damages marrow', 'Iron cannot be used', 'Heme synthesis fails'], 'Methylfolate is trapped, so less THF for thymidine.'),
  Q(19, 'Biochemistry', 'Niemann-Pick type C accumulates unesterified cholesterol in:', 'Lysosomes', ['ER', 'Mitochondria', 'Peroxisomes'], 'NPC1/NPC2 transport defect.'),
  Q(20, 'Microbiology', 'A child dies of airway obstruction; a gray membrane was pulled from his throat. Which organ also commonly fails?', 'Heart (myocarditis)', ['Kidney', 'Liver', 'Spleen'], 'Diphtheria toxin causes myocarditis.'),
  Q(21, 'Microbiology', 'Bloody diarrhea, negative culture, flask-shaped colonic ulcers. Treatment?', 'Metronidazole', ['Ciprofloxacin', 'Vancomycin', 'Mebendazole'], 'Entamoeba histolytica.'),
  Q(22, 'Microbiology', 'A gene therapy vector that does not integrate into the genome:', 'Adenovirus', ['Retrovirus', 'Lentivirus', 'HIV-based'], 'Adenovirus stays episomal.'),
  Q(23, 'Anatomy', 'An elderly patient fears the TV but crosses busy streets without fear. Lesion?', 'Amygdala', ['Hippocampus', 'Insula', 'Thalamus'], 'Amygdala processes fear.'),
  Q(24, 'Anatomy', 'Ureteral obstruction at the pelvic brim is most likely from:', 'Common iliac artery aneurysm', ['Renal artery aneurysm', 'Gonadal vein', 'Bladder tumor'], 'The ureter crosses the iliac bifurcation.'),
  Q(25, 'Pathology', 'Skin nodules, hematuria and multiple renal artery microaneurysms. Diagnosis?', 'Polyarteritis nodosa', ['GPA', 'Takayasu', 'Kawasaki'], 'Medium-vessel necrotizing vasculitis, spares lungs.'),
  Q(26, 'Endocrinology', 'Which hormone is higher in a healthy 75-year-old woman than a 25-year-old?', 'FSH', ['Estradiol', 'Inhibin', 'Progesterone'], 'Post-menopausal loss of negative feedback.'),
  Q(27, 'Physiology', 'Low gastrin reduces histamine release from:', 'Enterochromaffin-like cells', ['Parietal cells', 'Chief cells', 'G cells'], 'Gastrin acts via CCK-B receptors on ECL cells.'),
  Q(28, 'Anatomy', 'A fall on an outstretched hand; x-ray shows the carpal bone displaced volarly. Diagnosis?', 'Lunate dislocation', ['Scaphoid fracture', 'Colles fracture', 'Hamate fracture'], 'Can compress the median nerve.'),
  Q(29, 'Anatomy', 'Bitemporal hemianopia localizes to:', 'Optic chiasm', ['Optic nerve', 'Optic tract', 'Occipital lobe'], 'Pituitary tumors.'),
  Q(30, 'Anatomy', 'Left lower quadrantanopia localizes to:', 'Right parietal optic radiation', ['Right temporal (Meyer loop)', 'Left parietal', 'Optic chiasm'], 'Parietal = inferior field ("pie on the floor").'),
  Q(31, 'Pathology', 'Shock-like facial pain triggered by brushing teeth. Diagnosis?', 'Trigeminal neuralgia', ['Bell palsy', 'Cluster headache', 'TMJ disorder'], 'Treat with carbamazepine.'),
  Q(32, 'Physiology', 'Neonatal respiratory distress is due to deficient:', 'Dipalmitoylphosphatidylcholine', ['Surfactant protein D', 'Elastin', 'Alpha-1 antitrypsin'], 'Lecithin.'),
  Q(33, 'Pathology', 'Bloody nipple discharge from a small subareolar duct lesion with epithelial and myoepithelial layers. Diagnosis?', 'Intraductal papilloma', ['Ductal carcinoma', 'Fibroadenoma', 'Paget disease'], 'Benign; myoepithelial cells retained.'),
  Q(34, 'Physiology', 'The rate-limiting step in axonal regeneration is:', 'Slow anterograde axonal transport', ['Fast anterograde transport', 'Retrograde transport', 'Schwann cell division'], 'About 1 mm/day.'),
  Q(35, 'Pediatrics', 'A 3-month-old lifts his head but does not smile or coo. Assessment?', 'Motor normal; social and language delayed', ['All normal', 'Motor delayed', 'All delayed'], 'Social smile by 2 months, cooing by 2-3 months.'),
  { ...Q(36, 'Immunology', 'Twelve days after rabies immune globulin, a child has fever, rash and joint pain. Likely cause?', 'Serum sickness', ['Rabies', 'Anaphylaxis', 'Rhinovirus'], 'Type III, 1-2 weeks after foreign protein.'), img: IMG + 'x80-36.jpg', imgAlt: 'Child with widespread raised red urticarial plaques' },
  Q(37, 'Pathology', 'Physical finding typical with an ovarian malignancy:', 'Shifting dullness from ascites', ['Hepatomegaly', 'Splenomegaly', 'Lymphadenopathy'], 'Peritoneal spread.'),
  Q(38, 'Anatomy', 'Carpal tunnel pain reproduced by:', 'Holding the wrists flexed (Phalen test)', ['Tapping the cubital fossa', 'Wrist extension against resistance', 'Finkelstein test'], 'Tinel is tapping over the wrist.'),
  Q(39, 'Pathology', 'Synovial fluid in septic arthritis vs osteoarthritis shows:', 'Lower glucose', ['Lower WBC', 'Higher viscosity', 'Clear fluid'], 'Bacteria and neutrophils consume glucose.'),
  Q(40, 'Pharmacology', 'Colchicine works by:', 'Inhibiting microtubule polymerization and neutrophil migration', ['Inhibiting xanthine oxidase', 'Increasing uric acid excretion', 'Inhibiting COX'], 'Binds tubulin.'),
  Q(41, 'Anatomy', 'A dislocated jaw stuck open; relax which muscle?', 'Lateral pterygoid', ['Masseter', 'Temporalis', 'Medial pterygoid'], 'It pulls the condyle forward.'),
  Q(42, 'Anatomy', 'A woman must press on the posterior vaginal wall to defecate. Cause?', 'Rectocele (weak rectovaginal septum)', ['Hirschsprung', 'Loss of gastrocolic reflex', 'Diverticulitis'], 'Stool pockets into the vagina.'),
  Q(43, 'Pediatrics', 'An adopted African American 8-year-old girl is Tanner 2. Initial response?', 'Reassure: Black girls often start puberty earlier', ['Assess pituitary for a tumor', 'Suspect abuse', 'Order bone age'], 'Normal onset is earlier in Black and Hispanic girls.'),
  Q(44, 'Behavioral Science', 'A colleague smells of alcohol at work. Action?', 'Report to the appropriate authority', ['Ignore it', 'Confront in public', 'Tell patients'], 'Patient safety first.'),
  Q(45, 'Anatomy', 'Facial palsy of upper and lower face with a mass anterior to the mastoid and no hearing loss. Lesion site?', 'Parotid gland/stylomastoid foramen', ['Internal acoustic meatus', 'Pons', 'Motor cortex'], 'Distal to the chorda tympani.'),
  Q(46, 'Physiology', 'Activating CCK-B receptors on ECL cells causes:', 'More histamine release', ['Less acid', 'Pancreatic enzyme release', 'Gallbladder relaxation'], 'Gastrin acts through CCK-B.'),
  Q(47, 'Psychiatry', 'A recovering heroin user craves when seeing old friends. Brain change?', 'Increased dopamine in the nucleus accumbens', ['Decreased dopamine in accumbens', 'Increased cortical GABA', 'Decreased serotonin'], 'Cue-induced reward signaling.'),
  Q(48, 'Anatomy', 'Hiccups involve which nerve?', 'Phrenic', ['Vagus only', 'Intercostal', 'Accessory'], 'Diaphragm spasm.'),
  Q(49, 'Biochemistry', 'Knockout mice are normal at first but later generations show infertility, marrow failure and aneuploidy. Gene?', 'Telomerase', ['Kinetochore protein', 'p53', 'DNA ligase'], 'Telomeres shorten each generation.'),
  Q(50, 'Anatomy', 'Rupture of the distal biceps tendon impairs:', 'Supination (and elbow flexion)', ['Pronation', 'Extension', 'Wrist flexion'], 'Biceps is the main supinator.'),
  Q(51, 'Anatomy', 'Which septal region injury affects the AV node during atrial surgery?', 'Posteroinferior interatrial septum near the coronary sinus opening', ['Fossa ovalis', 'Limbus', 'Crista terminalis'], 'Triangle of Koch.'),
  Q(52, 'Immunology', 'Hypochlorite in CF lung lavage comes from:', 'Neutrophils (myeloperoxidase)', ['Macrophages', 'Bacteria', 'Epithelium'], 'MPO converts H2O2 to HOCl.'),
  Q(53, 'Endocrinology', 'Asymptomatic hypercalcemia. Next step?', 'Measure PTH', ['Bone scan', 'Neck surgery', 'Vitamin D level only'], 'Distinguishes PTH-mediated causes.'),
  Q(54, 'Pathology', 'Death from pulmonary edema in heart failure. Autopsy shows:', 'Heavy wet lungs', ['Lung hyperinflation', 'Consolidation', 'Pleural plaques'], 'Fluid-filled alveoli.'),
  Q(55, 'Pathology', 'A young woman with hypertension and a string-of-beads renal artery. Cause?', 'Fibromuscular dysplasia', ['Atherosclerosis', 'Renal vein stenosis', 'Takayasu'], 'Young women.'),
  Q(56, 'Pathology', 'Prior chest radiation leads to nodular sclerosing lymphoma. Where is the mass?', 'Anterior mediastinum', ['Posterior mediastinum', 'Hilum', 'Lung periphery'], 'Nodular sclerosis Hodgkin.'),
];
