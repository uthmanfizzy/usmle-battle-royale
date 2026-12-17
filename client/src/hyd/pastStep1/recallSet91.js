/**
 * Past Step 1 · Recall set 91: the English parts of a long recall list of about 154 items, written partly in Arabic, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_91 = [
  Q(1, 'Behavioral Science', 'A newborn withdrawing from cocaine and methadone; the 18-year-old mother\'s two other children are in care for neglect. Next step?', 'Obtain psychiatric consultation for the mother', ['Bar her from visiting', 'Recommend tubal ligation', 'Ask if the father can raise the baby'], 'Support, not punishment.'),
  Q(2, 'Pharmacology', 'Spironolactone causes hyperkalemia through:', 'Mineralocorticoid receptor blockade', ['Dehydration', 'Metabolic acidosis alone', 'Na+/K+ ATPase inhibition'], 'Less K+ secretion.'),
  Q(3, 'Pathology', 'A woman develops rapid dementia 10 years after brain surgery for meningioma. Likely source?', 'Prion transmission during prior brain surgery', ['Inherited PRNP mutation', 'Undercooked meat', 'Viral reactivation'], 'Iatrogenic CJD.'),
  { ...Q(4, 'Pharmacology', 'Severe falciparum malaria after travel to Nigeria with seizures and hypoglycemia. Treatment?', 'IV artesunate (or quinidine)', ['Ivermectin', 'Mebendazole', 'Primaquine only'], 'Severe malaria.'), img: IMG + 'x91-4.jpg', imgAlt: 'Blood smear with ring forms in red cells' },
  Q(5, 'Endocrinology', 'BP 240/120 during anesthesia induction in a man with episodic flushing, palpitations and sweating. Elevated?', 'Urinary catecholamines (metanephrines)', ['Serum aldosterone', 'Urine 5-HIAA', 'Cortisol'], 'Pheochromocytoma.'),
  Q(6, 'Behavioral Science', 'If an ineffective intervention is tested 100 times at p = 0.05, about how many studies show a significant effect?', '5', ['0', '50', '95'], 'Type I error rate.'),
  Q(7, 'Behavioral Science', 'Aspartame use is common (75%) but polycythemia vera is rare. Best design to test a link?', 'Case-control study', ['Cohort study', 'Cross-sectional study', 'Survival study'], 'Rare outcome.'),
  Q(8, 'Anatomy', 'Patient cannot move the left eye laterally. Lesion?', 'Left abducens nerve', ['Left oculomotor', 'Right abducens', 'Left trochlear'], 'Lateral rectus.'),
  { ...Q(9, 'Microbiology', 'Respiratory illness with spherules in tissue. How was it acquired?', 'Inhaling desert dust (southwest US)', ['Bird droppings', 'Rotting wood', 'Tick bite'], 'Coccidioides.'), img: IMG + 'x91-9.jpg', imgAlt: 'Tissue section with a large spherule packed with endospores' },
  Q(10, 'Immunology', 'Which cells control progression of lung cancer?', 'CD8+ cytotoxic T cells', ['B cells', 'Plasma cells', 'Mast cells'], 'Tumor immunity.'),
  { ...Q(11, 'Pathology', 'Worst prognostic factor in neuroblastoma:', 'MYCN amplification', ['Age under 1 year', 'Homer-Wright rosettes', 'High catecholamines'], 'Infants may regress.'), img: IMG + 'x91-11.jpg', imgAlt: 'Small round blue cell tumor in a child' },
  { ...Q(12, 'Physiology', 'Pulmonary edema in heart failure. Capillary forces?', 'Hydrostatic pressure increased, oncotic unchanged', ['Oncotic decreased, hydrostatic unchanged', 'Both decreased', 'Permeability increased'], 'Cardiogenic.'), img: IMG + 'x91-12.jpg', imgAlt: 'Chest x-ray with bilateral perihilar alveolar opacities' },
  Q(13, 'Endocrinology', 'An indoor child with osteomalacia, normal calcium and low phosphate. PTH and 25-OH vitamin D?', 'PTH up, 25-OH D down', ['PTH down, D down', 'PTH up, D up', 'PTH down, D up'], 'Secondary hyperparathyroidism.'),
  { ...Q(14, 'Pathology', 'Smoker with lung mass, calcium 14.3 and low PTH:', 'PTHrP', ['1,25-vitamin D', 'Bone metastasis', 'PTH'], 'Squamous cell carcinoma.'), img: IMG + 'x91-14.jpg', imgAlt: 'Lung tumor histology with keratinizing squamous cells' },
  Q(15, 'Behavioral Science', 'A teen soccer captain smokes and drinks beer on weekends with friends. Best next step?', 'Ask how much he drinks and whether he drives after drinking', ['Ask where he gets cigarettes', 'Ask if his parents know', 'Tell him smoking causes early death'], 'Assess immediate risk.'),
  Q(16, 'Microbiology', 'After a hiking trip, skin lesion and third-degree AV block:', 'Borrelia burgdorferi', ['Rickettsia', 'Trypanosoma cruzi', 'Coxsackie'], 'Lyme carditis.'),
  Q(17, 'Pharmacology', 'Penicillin for Strep pyogenes works by:', 'Inhibiting peptidoglycan cross-linking', ['Inhibiting 30S', 'Inhibiting DNA gyrase', 'Disrupting membranes'], 'Transpeptidase.'),
  Q(18, 'Pharmacology', 'TMP-SMX for Pneumocystis works by:', 'Limiting one-carbon transfer (folate antagonism)', ['Blocking cell wall', 'Inhibiting protein synthesis', 'Disrupting ergosterol'], 'Blocks folate synthesis.'),
  Q(19, 'Pharmacology', 'HIV with CD4 187. Start prophylaxis with:', 'TMP-SMX', ['Azithromycin', 'Fluconazole', 'Isoniazid'], 'PCP prophylaxis below 200.'),
  Q(20, 'Pharmacology', 'Bruising in a DVT patient after self-treating flu with TMP-SMX. Her anticoagulant?', 'Warfarin', ['Dabigatran', 'Enoxaparin', 'Fondaparinux'], 'CYP2C9 inhibition.'),
  Q(21, 'Pathology', 'Platelets fell to 60,000 one week after admission on heparin. Mechanism?', 'Antibodies against platelet factor 4-heparin', ['Consumption', 'Marrow suppression', 'Splenic sequestration'], 'HIT.'),
  Q(22, 'Pharmacology', 'Botox works by:', 'Cleaving SNARE proteins, blocking ACh release', ['Blocking nicotinic receptors', 'Inhibiting AChE', 'Blocking Ca2+ channels'], 'Presynaptic.'),
  Q(23, 'Pathology', 'Diabetic atherosclerotic man with abdominal rigidity, hypotension and HCO3 8; no ketones; edematous colon. Acidosis from?', 'Endogenous lactic acid', ['Ketoacids', 'Methanol', 'Salicylates'], 'Ischemic colitis.'),
  Q(24, 'Pathology', 'Which intracellular pattern indicates irreversible ischemic injury?', 'Highest Ca2+ and Na+, lowest K+', ['High K+', 'Low Na+', 'Normal Ca2+'], 'Membrane damage.'),
  Q(25, 'Anatomy', 'Notochord transplanted into another embryo induces:', 'Neural tube', ['Somites', 'Heart', 'Gut'], 'Sonic hedgehog.'),
  Q(26, 'Behavioral Science', 'Ischemic colitis after a new FDA-approved IBS drug. Besides stopping it:', 'Report to the FDA (postmarketing surveillance)', ['Do nothing', 'Prove causality first', 'Report only to the company'], 'MedWatch.'),
  { ...Q(27, 'Pathology', 'Bloody diarrhea with diffuse continuous colonic ulceration, no small bowel disease. Risk?', 'Primary sclerosing cholangitis', ['Fistulas', 'Gallstones', 'B12 deficiency'], 'Ulcerative colitis.'), img: IMG + 'x91-27.jpg', imgAlt: 'Colonoscopy with diffuse continuous ulceration and friable mucosa' },
  Q(28, 'Immunology', 'Most specific antibody for SLE:', 'Anti-dsDNA (or anti-Smith)', ['ANA', 'Anti-histone', 'RF'], 'Nephritis.'),
  Q(29, 'Pharmacology', 'Side effect of all-trans retinoic acid for APL:', 'Differentiation syndrome (and hepatotoxicity)', ['Bone marrow suppression', 'Lung fibrosis', 'Aphthous ulcers'], 'Not cytotoxic.'),
  Q(30, 'Microbiology', 'Acne is driven by:', 'Cutibacterium (Propionibacterium) acnes', ['Staph aureus', 'Strep pyogenes', 'Malassezia'], 'Anaerobe.'),
  Q(31, 'Pharmacology', 'Refractory nodular acne for 4 years. Next?', 'Oral isotretinoin', ['More topical antibiotics', 'Oral steroids', 'Dapsone'], 'Teratogenic.'),
  Q(32, 'Pharmacology', 'Doxycycline taken in pregnancy can cause:', 'Teeth discoloration', ['Gray baby', 'Ototoxicity', 'Neural tube defects'], 'Binds calcium.'),
  Q(33, 'Microbiology', 'Painless genital lesion, then tender groin nodes; acyclovir failed, doxycycline cured. Cause?', 'Lymphogranuloma venereum', ['Gonorrhea', 'Syphilis', 'Herpes'], 'Chlamydia L1-L3.'),
  Q(34, 'Psychiatry', 'A 49-year-old woman cries daily with regular menses. Next step?', 'Assess for a psychiatric illness (depression)', ['Order LH and FSH', 'Reassure it is menopause', 'Start estrogen'], 'Not perimenopause.'),
  Q(35, 'Anatomy', 'Bleeding at the hepatic flexure: ligate the right colic and which artery?', 'Middle colic', ['Left colic', 'Ileocolic', 'Sigmoid'], 'SMA branches.'),
  Q(36, 'Pathology', 'Child of a father with FAP. Counseling?', 'Autosomal dominant; polyps from adolescence; colon cancer risk near 100%', ['Autosomal recessive', 'Adult onset, few polyps', 'X-linked'], 'Prophylactic colectomy.'),
  Q(37, 'Anatomy', 'Subglottic laryngeal cancer spreads to:', 'Deep cervical nodes', ['Submandibular', 'Occipital', 'Superficial cervical'], 'Including pretracheal.'),
  Q(38, 'Anatomy', 'Ovarian adenocarcinoma spreads first to:', 'Para-aortic (lateral aortic) nodes', ['Superficial inguinal', 'External iliac', 'Internal iliac'], 'Follows ovarian vessels.'),
  Q(39, 'Anatomy', 'Cirrhotic with painless bleeding from varices above the pectinate line:', 'Superior rectal vein', ['Inferior rectal vein', 'Internal pudendal artery', 'Middle rectal artery'], 'Portocaval anastomosis.'),
  Q(40, 'Biochemistry', 'Alcoholic with PT 20, PTT 55 and bleeding. Molecular defect?', 'Decreased gamma-carboxylation', ['Glycosylation', 'Ubiquitination', 'Transpeptidation'], 'Vitamin K deficiency.'),
  Q(41, 'Behavioral Science', 'A daughter died in distress; the doctor tells her mother she died peacefully. Principle (claimed)?', 'Beneficence', ['Autonomy', 'Justice', 'Fidelity'], 'Kindness to the family.'),
  Q(42, 'Psychiatry', '"Smoking helps me relax so I\'ll live longer." Defense?', 'Rationalization', ['Denial', 'Suppression', 'Projection'], 'Logical excuse.'),
  Q(43, 'Endocrinology', 'PCOS with acanthosis nigricans. What is increased?', 'Insulin', ['FSH', 'SHBG', 'Progesterone'], 'Insulin resistance.'),
  Q(44, 'Behavioral Science', 'Population 5,000,000; 25,000 deaths last year. Mortality rate?', '5 per 1000', ['2 per 1000', '10 per 1000', '0.5 per 1000'], '25,000/5,000,000.'),
  Q(45, 'Behavioral Science', 'Mean LDL 130, SEM 5. 95% CI?', '120-140', ['125-135', '115-145', '110-150'], 'Mean ± 2 SEM.'),
  Q(46, 'Pathology', 'Achalasia with bird-beak sign results from:', 'Loss of myenteric inhibitory neurons', ['Smooth muscle hypertrophy', 'Fibrosis', 'Acid reflux'], 'No NO/VIP.'),
  Q(47, 'Anatomy', 'Overactive bladder (urge). Which nerve is overactive?', 'Pelvic splanchnic (parasympathetic)', ['Pudendal', 'Hypogastric', 'Obturator'], 'Detrusor.'),
  Q(48, 'Anatomy', 'Posterior knee dislocation with absent foot pulses:', 'Popliteal artery', ['Femoral artery', 'Anterior tibial', 'Peroneal'], 'Tethered at the knee.'),
  Q(49, 'Microbiology', 'Basal meningeal enhancement, hydrocephalus and cranial nerve palsies in an Indian man:', 'Mycobacterium tuberculosis', ['Cryptococcus', 'Neisseria', 'Toxoplasma'], 'TB meningitis.'),
  Q(50, 'Immunology', 'Flow cytometry in DiGeorge syndrome:', 'Absent or low T cells, normal B cells', ['Absent B cells', 'Both absent', 'Both normal'], 'Thymic aplasia.'),
  Q(51, 'Pathology', 'Pautrier microabscesses with CD4+ skin infiltrate:', 'Mycosis fungoides', ['B cell lymphoma', 'Psoriasis', 'Langerhans histiocytosis'], 'Cutaneous T cell lymphoma.'),
  Q(52, 'Pharmacology', 'BPH drug that inhibits DHT production:', 'Dutasteride (5α-reductase inhibitor)', ['Doxazosin', 'Tamsulosin', 'Tadalafil'], 'Shrinks prostate.'),
  Q(53, 'Pharmacology', 'Treats osteoporosis and lowers LDL without endometrial hyperplasia:', 'Raloxifene', ['Estradiol', 'Tamoxifen', 'Alendronate'], 'SERM.'),
  Q(54, 'Biochemistry', 'Cells cultured without folate show chromosomal breaks and apoptosis. Why?', 'Raised dUMP/dTTP ratio (uracil misincorporation)', ['High homocysteine', 'Low dUMP', 'Excess thymidine'], 'Thymidylate synthase needs folate.'),
  Q(55, 'Pharmacology', 'Natalizumab causes PML because it:', 'Blocks α4 integrin, reducing lymphocyte entry into the CNS', ['Depletes B cells', 'Kills CD4 cells', 'Activates JC virus'], 'Impaired CNS surveillance.'),
  Q(56, 'Anatomy', 'In cholecystectomy, ligate the:', 'Cystic duct before it joins the common hepatic duct', ['Common hepatic duct', 'Common bile duct', 'Pancreatic duct'], 'Preserve bile flow.'),
  Q(57, 'Pharmacology', 'Teen controlled on phenytoin for a year now has seizures again. Likely cause?', 'Noncompliance', ['Alcohol', 'Poor absorption', 'Resistance'], 'Most common.'),
  Q(58, 'Pharmacology', 'Terbinafine inhibits:', 'Squalene epoxidase', ['Lanosterol demethylase', 'Glucan synthase', 'Microtubules'], 'Dermatophytes.'),
  Q(59, 'Endocrinology', 'A 14-year-old boy with bilateral firm breast tissue and normal hormones:', 'Increased estradiol-to-testosterone ratio (pubertal gynecomastia)', ['Klinefelter', 'Prolactinoma', 'Testicular tumor'], 'Resolves.'),
  Q(60, 'Endocrinology', 'Perimenopausal 49-year-old with irregular menses. Compared with last year, increased?', 'LH (and FSH)', ['Estradiol', 'Inhibin', 'Progesterone'], 'Ovarian failure.'),
  Q(61, 'Endocrinology', 'The hormone that drives testosterone production comes from:', 'Gonadotrophs', ['Somatotrophs', 'Lactotrophs', 'Thyrotrophs'], 'LH.'),
  Q(62, 'Pediatrics', '14-year-old at 5th height percentile, growing 5 cm/yr, Tanner 3, proportionate. Next step?', 'Bone age x-ray', ['IGF-1', 'LH/FSH', 'Brain MRI'], 'Constitutional delay vs familial.'),
  Q(63, 'Psychiatry', 'Delirium tremens treatment:', 'Lorazepam', ['Haloperidol', 'Naloxone', 'Thiamine only'], 'Benzodiazepine.'),
  Q(64, 'Pharmacology', 'Unconscious woman with pinpoint pupils, RR 12 and lung crackles:', 'Heroin', ['Alcohol', 'Marijuana', 'Cocaine'], 'Opioid overdose.'),
  Q(65, 'Pharmacology', 'Which drug worsens Raynaud phenomenon?', 'Amphetamine', ['Nifedipine', 'Losartan', 'Prazosin'], 'Vasoconstriction.'),
  Q(66, 'Pathology', 'Fasting glucose 156 now. Kidney lesion likely in 20 years?', 'Nodular glomerulosclerosis (Kimmelstiel-Wilson)', ['Membranous', 'Crescentic', 'FSGS'], 'Diabetic nephropathy.'),
  Q(67, 'Pathology', 'Proliferative diabetic retinopathy is driven by:', 'VEGF', ['PDGF', 'TGF-β', 'IL-1'], 'Neovascularization.'),
  Q(68, 'Microbiology', 'Sore throat, shock and bilateral adrenal hemorrhage:', 'Meningococcemia', ['HUS', 'ITP', 'TTP'], 'Waterhouse-Friderichsen.'),
  Q(69, 'Pathology', 'After cast removal the biceps is smaller because of:', 'Fewer contractile elements (atrophy)', ['Apoptosis of myocytes', 'Fewer muscle fibers', 'Fibrosis'], 'Disuse.'),
  { ...Q(70, 'Microbiology', 'Clue cells indicate infection by a:', 'Bacterium (Gardnerella)', ['Parasite', 'Fungus', 'Virus'], 'Bacterial vaginosis.'), img: IMG + 'x91-70.jpg', imgAlt: 'Squamous epithelial cell covered with bacteria' },
  Q(71, 'Pathology', 'Neuronal vacuolization on biopsy. Agent?', 'Prion', ['Virus', 'Bacterium', 'Fungus'], 'Spongiform.'),
  Q(72, 'Pathology', 'Mechanism of AML:', 'Clonal block in myeloid maturation', ['Lymphoid lineage defect', 'Increased mitosis', 'Marrow fibrosis'], 'Myeloblasts.'),
  Q(73, 'Pathology', 'Megaloblastic anemia with low B12. MCV and iron?', 'MCV up, iron unchanged', ['MCV down, iron low', 'MCV normal', 'MCV up, iron low'], 'Macrocytic.'),
  Q(74, 'Endocrinology', 'Peripheral deiodinase blocked (central works). T3, T4, TSH?', 'Low T3, normal T4 and TSH, hypothyroid', ['All low', 'High T4, high TSH', 'Normal all'], 'Pituitary still converts T4.'),
  Q(75, 'Behavioral Science', 'A Muslim woman in a burqa needs a pelvic exam. Best approach?', 'Ask if she\'d like her husband present for the whole exam', ['Proceed anyway', 'Refuse to examine', 'Send her elsewhere'], 'Respect cultural preferences.'),
  Q(76, 'Pharmacology', 'Atrial fibrillation patient on several drugs has dry cough and crackles. Culprit?', 'Amiodarone', ['Warfarin', 'Furosemide', 'Digoxin'], 'Pulmonary fibrosis.'),
  Q(77, 'Immunology', 'Hypotension in septic shock is mediated by:', 'TNF-α', ['IL-4', 'IL-10', 'IgE'], 'Vasodilation.'),
  Q(78, 'Immunology', 'Mice with low IL-12 have worse leishmaniasis because of:', 'Impaired Th1 response', ['Impaired Th2', 'Less IgE', 'More IFN-γ'], 'IL-12 drives Th1.'),
  Q(79, 'Physiology', 'Destroying which structure abolishes deep tendon reflexes?', 'Muscle spindles', ['Golgi tendon organs', 'Pacinian corpuscles', 'Free nerve endings'], 'Ia afferents.'),
  Q(80, 'Immunology', 'Most effective defense against Strep pneumoniae:', 'Antibodies (opsonization)', ['NK cells', 'CD8 T cells', 'Eosinophils'], 'Encapsulated.'),
  Q(81, 'Immunology', 'Antigen-presenting cells of the CNS in MS:', 'Microglia', ['Astrocytes', 'Oligodendrocytes', 'Ependymal cells'], 'Brain macrophages.'),
  Q(82, 'Biochemistry', 'Loss of which enzyme leaves zymogens inactive in the gut lumen?', 'Enteropeptidase', ['Trypsin', 'Pepsin', 'Chymotrypsin'], 'Activates trypsinogen.'),
  Q(83, 'Biochemistry', 'Newborn with acidosis, high propionic acid and carboxylase defect. Give:', 'Biotin', ['B12', 'B6', 'Thiamine'], 'Carboxylase cofactor.'),
  Q(84, 'Behavioral Science', 'A test is moved to a population with 5% prevalence. Sensitivity and specificity?', 'No change in either', ['Both increase', 'Sensitivity down', 'Specificity up'], 'Test properties.'),
  Q(85, 'Pathology', 'Iron deficiency from colon cancer. Which is increased?', 'TIBC', ['Ferritin', 'Serum iron', 'Transferrin saturation'], 'More transferrin.'),
  Q(86, 'Microbiology', 'Genital itching with black dots on underwear:', 'Phthirus pubis', ['Trichomonas', 'Scabies', 'Candida'], 'Crab lice excreta.'),
  Q(87, 'Biochemistry', 'CPT-2 deficiency decreases:', 'Ketone production', ['Glycogen', 'Fatty acid synthesis', 'Cholesterol'], 'No β-oxidation.'),
  Q(88, 'Pathology', 'Tumor positive for c-KIT (CD117):', 'GIST', ['Leiomyoma', 'Carcinoid', 'Lymphoma'], 'Imatinib.'),
  Q(89, 'Pathology', 'Diverticulosis arises from:', 'Wall weakness where vasa recta penetrate', ['Mucosal hyperplasia', 'Infection', 'Congenital defect'], 'High intraluminal pressure.'),
  Q(90, 'Pathology', 'Young woman with lower GI bleed from an antimesenteric ileal pouch:', 'Congenital malformation (Meckel)', ['Angiodysplasia', 'Diverticulosis', 'Polyp'], 'Vitelline duct.'),
  Q(91, 'Physiology', 'Near a bomb explosion, organs most injured by barotrauma:', 'Lungs and ears', ['Heart and liver', 'Lungs and liver', 'Lungs and heart'], 'Air-filled.'),
  Q(92, 'Biochemistry', 'Turner features with 46,XX lymphocytes and mixed 46,XX/45,X skin cells:', 'Postzygotic mitotic nondisjunction (mosaicism)', ['Meiosis I nondisjunction', 'Translocation', 'Uniparental disomy'], 'After fertilization.'),
  Q(93, 'Cardiology', 'Tall man with wide pulse pressure, bounding pulses and an aortic murmur:', 'Marfan syndrome (aortic regurgitation)', ['Coarctation', 'Ehlers-Danlos', 'Aortic stenosis'], 'Root dilation.'),
  Q(94, 'Anatomy', 'Rear-end collision causing neck hyperextension injures the:', 'Anterior longitudinal ligament', ['Posterior longitudinal', 'Ligamentum flavum', 'Interspinous'], 'Whiplash.'),
  Q(95, 'Anatomy', 'Infarct of the inferior colliculus brachium leads to degeneration in which thalamic nucleus?', 'Medial geniculate nucleus', ['Lateral geniculate', 'VPL', 'VPM'], 'Auditory.'),
  Q(96, 'Pharmacology', 'Uncontrolled allergic asthma with very high IgE. Add:', 'Omalizumab', ['Mepolizumab', 'Dupilumab', 'Rituximab'], 'Anti-IgE.'),
  Q(97, 'Pharmacology', 'HER2-positive, ER/PR-negative breast cancer:', 'Trastuzumab', ['Tamoxifen', 'Anastrozole', 'Bevacizumab'], 'Anti-HER2.'),
  Q(98, 'Pathology', 'The mediator most responsible for pain:', 'PGE2 (with bradykinin)', ['Histamine', 'LTB4', 'C5a'], 'Sensitizes nerves.'),
  Q(99, 'Physiology', 'Going from sitting to supine:', 'Dead space down, pulmonary blood flow up, PVR down', ['All up', 'Dead space up', 'PVR up'], 'Recruitment of apical vessels.'),
  Q(100, 'Pathology', 'Severe myope with sudden floaters and scotomas:', 'Retinal detachment', ['Vitreous hemorrhage', 'Macular degeneration', 'Glaucoma'], 'Needs urgent repair.'),
  Q(101, 'Psychiatry', 'Narcolepsy is linked to low hypothalamic:', 'Orexin (hypocretin)', ['Melatonin', 'Serotonin', 'Histamine'], 'Lateral hypothalamus.'),
];
