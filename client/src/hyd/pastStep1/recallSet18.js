/**
 * Past Step 1 · Recall set 18 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting (about 100 recalls, headed with the writer's
 * first name), from a large recall compilation. The notes give no exam date.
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

export const RECALL_SET_18 = [
  Q(1, 'Behavioral Science', 'Relative risk of 4 for a risk factor means?', 'Exposed people are 4 times as likely to get the disease', ['4% of exposed get the disease', 'The odds of exposure are 4 times higher', '4 people must be exposed for one case'], 'RR = incidence in exposed ÷ incidence in unexposed.'),
  Q(2, 'Behavioral Science', 'Study measuring how many people in a community have a disease at one time?', 'Cross-sectional study', ['Case-control|starts from cases', 'Cohort|follows exposure over time', 'Randomized trial'], 'Gives prevalence.'),
  Q(3, 'Behavioral Science', 'Odds ratio is the usual measure of which design?', 'Case-control study', ['Cohort', 'Cross-sectional', 'Clinical trial'], 'Cases vs controls compared for exposure.'),
  Q(4, 'Behavioral Science', 'New antihypertensive first given to healthy 18-year-old volunteers. Phase?', 'Phase I', ['Phase II', 'Phase III', 'Phase IV'], 'Safety in a small number of healthy people.'),
  Q(5, 'Behavioral Science', 'Increasing sample size does what?', 'Increases power and lowers type II error', ['Raises type I error', 'Lowers power', 'Changes the true effect'], 'Bigger samples detect smaller effects.'),
  Q(7, 'Behavioral Science', 'Woman asks about a new libido drug she saw on TV. First response?', 'Ask her to tell you more about her concern', ['Prescribe it', 'Refuse', 'Refer to psychiatry'], 'Explore the problem first.'),
  Q(8, 'Behavioral Science', 'Competent 76-year-old with pancreatic cancer refuses treatment. Action?', 'Respect her decision', ['Psychiatric referral to force treatment', 'Ask family to decide', 'Treat anyway'], 'Autonomy.'),
  Q(9, 'Behavioral Science', 'Patient wants to make sure her wishes to stop treatment are followed if she loses capacity. Advice?', 'Write an advance directive / name a health-care proxy', ['Her husband will decide', 'Doctors decide', 'Nothing can be done'], 'Document wishes in advance.'),
  Q(10, 'Physiology', 'With aging: muscle loss, more fat, shorter. Hormone falling most?', 'Growth hormone (somatopause)', ['Insulin', 'Cortisol', 'TSH'], 'Testosterone falls too, more slowly.'),
  Q(11, 'Biochemistry & Genetics', 'Lesch–Nyhan syndrome: what builds up?', 'Uric acid (purines are not salvaged; HGPRT deficiency)', ['Orotic acid', 'Homocysteine', 'Phenylalanine'], 'Hypoxanthine and guanine go to uric acid.'),
  Q(12, 'Biochemistry & Genetics', 'Deletion of 3 nucleotides in a coding region. Result?', 'Protein missing one amino acid (in-frame deletion)', ['Frameshift', 'Stop codon always', 'No change'], 'Like ΔF508 in CFTR.'),
  Q(14, 'Pathology', 'Why can Wilms tumor be bilateral in a child?', 'Germline WT1 mutation, then second-hit loss of heterozygosity', ['Metastasis from one kidney', 'Viral infection', 'Gain-of-function oncogene'], 'Knudson two-hit.'),
  Q(15, 'Biochemistry & Genetics', 'Two alleles found together more often than chance predicts. Term?', 'Linkage disequilibrium', ['Mosaicism', 'Heteroplasmy', 'Pleiotropy'], 'Non-random association of alleles.'),
  Q(17, 'Anatomy', 'DiGeorge syndrome (22q11) affects which pouches?', 'Third and fourth pharyngeal pouches', ['First and second', 'Second only', 'Fifth'], 'Thymus and parathyroids missing.'),
  Q(18, 'Biochemistry & Genetics', 'Child with photosensitive scaly rash and ataxia; neutral aminoaciduria. Amino acid poorly absorbed?', 'Tryptophan (Hartnup disease)', ['Phenylalanine', 'Cystine', 'Leucine'], 'Pellagra-like from low niacin.'),
  Q(20, 'Microbiology', 'Raw fish, long tapeworm with operculated eggs, B12 deficiency. Treatment?', 'Praziquantel', ['Mebendazole', 'Ivermectin', 'Metronidazole'], 'Diphyllobothrium latum.'),
  Q(21, 'Behavioral Science', 'Infant with subdural hematoma, unexplained, irritable. Most likely?', 'Child abuse', ['Hemorrhagic disease of the newborn', 'Accidental fall', 'Meningitis'], 'Shaken baby.'),
  Q(22, 'Biochemistry & Genetics', 'MELAS: what falls in affected cells?', 'Mitochondrial ATP production', ['Lysosomal function', 'Glycogen', 'DNA repair'], 'Mitochondrial tRNA mutation.'),
  Q(23, 'Physiology', 'Alcoholic with lactic acidosis who hypoventilates. Disorder?', 'Mixed metabolic and respiratory acidosis', ['Metabolic acidosis only', 'Respiratory alkalosis', 'Metabolic alkalosis'], 'Low HCO3 and high CO2.'),
  Q(24, 'Biochemistry & Genetics', 'Hemolysis after sulfamethoxazole. Pathway?', 'Pentose phosphate pathway (G6PD, NADPH for glutathione)', ['Glycolysis', 'Urea cycle', 'TCA'], 'Oxidant stress.'),
  Q(25, 'Biochemistry & Genetics', 'Infant with hepatomegaly, lactic acidosis, fasting hypoglycemia. Enzyme?', 'Glucose-6-phosphatase (von Gierke)', ['MCAD', 'Muscle phosphorylase', 'Acid maltase'], 'Also hyperuricemia, hyperlipidemia.'),
  Q(26, 'Pharmacology', 'Statins lower LDL by?', 'Increasing hepatic LDL receptor expression', ['Decreasing LDL receptors', 'Blocking absorption', 'Increasing LPL'], 'Less intracellular cholesterol → SREBP.'),
  Q(27, 'Pathology', 'Obese fertile woman with gallstones. Mechanism?', 'Bile supersaturated with cholesterol', ['Excess bilirubin', 'Calcium excess', 'Infection'], 'Cholesterol stones.'),
  Q(28, 'Microbiology', 'Urethritis; organism has no cell wall and sterols in its membrane. Organism?', 'Mycoplasma genitalium/Ureaplasma', ['Chlamydia', 'Gonococcus', 'TB'], 'Mycoplasmas have cholesterol.'),
  Q(29, 'Pathology', 'Staghorn calculus composition?', 'Magnesium ammonium phosphate (struvite)', ['Uric acid', 'Cystine', 'Calcium oxalate'], 'Urease organisms.'),
  Q(30, 'Microbiology', 'New back pain and vertebral osteomyelitis on infliximab. Organism?', 'Mycobacterium tuberculosis (Pott disease)', ['S. aureus', 'Salmonella', 'Pseudomonas'], 'TNF blockade reactivates TB.'),
  Q(31, 'Immunology', 'Macrophage cytokine driving Th1 differentiation for granulomas?', 'IL-12', ['IL-4', 'IL-10', 'IL-5'], 'Th1 make IFN-γ.'),
  Q(32, 'Microbiology', 'Watery diarrhea from contaminated water; curved flagellated gram-negative rod. Toxin opens?', 'CFTR chloride channels (via raised cAMP)', ['Sodium channels', 'Calcium channels', 'Potassium channels'], 'Cholera toxin.'),
  Q(33, 'Microbiology', 'Toxic shock syndrome toxin acts on?', 'T cells (superantigen)', ['Neutrophils', 'RBCs', 'Eosinophils'], 'Cross-links MHC II and TCR.'),
  Q(34, 'Microbiology', 'Most common normal colonic flora?', 'Bacteroides', ['E. coli', 'Enterococcus', 'Clostridium'], 'Anaerobes dominate.'),
  Q(35, 'Pathology', 'Whole lobe consolidated with neutrophil-filled alveoli. Diagnosis?', 'Lobar pneumonia', ['Bronchopneumonia', 'Interstitial pneumonia', 'Abscess'], 'S. pneumoniae.'),
  Q(37, 'Microbiology', 'Rash last year, now migratory arthritis in a New York runner. Organism?', 'Borrelia burgdorferi', ['Rickettsia', 'Gonococcus', 'Strep pyogenes'], 'Lyme disease.'),
  Q(38, 'Microbiology', 'Southwest US student with respiratory illness and erythema nodosum. Transmission?', 'Inhalation of arthroconidia (Coccidioides)', ['Ingestion', 'Fecal-oral', 'Fomites'], 'Valley fever.'),
  Q(39, 'Pharmacology', 'HIV with Pneumocystis seen on silver stain. Treatment?', 'TMP-SMX', ['Fluconazole', 'Amphotericin', 'Azithromycin'], 'Steroids if hypoxic.'),
  Q(40, 'Microbiology', 'Bloody diarrhea from amebiasis. Infective form?', 'Cysts ingested', ['Trophozoites ingested', 'Larvae through skin', 'Oocysts from cats'], 'Entamoeba histolytica.'),
  Q(41, 'Microbiology', 'Asia traveler with hematuria, fever and hepatomegaly. Diagnosis?', 'Schistosomiasis', ['Malaria', 'Leptospirosis', 'Dengue'], 'S. haematobium.'),
  Q(42, 'Immunology', 'HIV with CD4 200 traveling to the Amazon. Which vaccine is safe?', 'Hepatitis A (inactivated)', ['Yellow fever (live)', 'MMR (live) at this level', 'Oral typhoid'], 'Avoid live vaccines when CD4 < 200.'),
  Q(43, 'Microbiology', 'Chinese man with nasopharyngeal squamous carcinoma. Agent?', 'EBV', ['HPV', 'HHV-8', 'HBV'], 'EBV.'),
  Q(45, 'Microbiology', 'High fever for 3 days, then rash on trunk. Virus?', 'HHV-6', ['Measles', 'Rubella', 'Parvovirus'], 'Roseola.'),
  Q(46, 'Pathology', 'Prevent decubitus ulcers in a bedbound patient?', 'Reposition frequently', ['Antibiotics', 'Catheter', 'Topical steroids'], 'Relieve pressure.'),
  Q(47, 'Microbiology', 'Child with bulging red tympanic membrane. Organism?', 'Streptococcus pneumoniae', ['Pseudomonas', 'S. aureus', 'Group A strep'], 'Otitis media.'),
  Q(48, 'Microbiology', 'Ear pain, vesicles on the canal, facial palsy. Diagnosis?', 'Ramsay Hunt syndrome (VZV)', ['Bell palsy', 'Otitis externa', 'Lyme'], 'Geniculate ganglion.'),
  Q(49, 'Pharmacology', 'IV drug user with endocarditis. Empiric drug?', 'Vancomycin', ['Penicillin G', 'Ceftriaxone alone', 'Gentamicin alone'], 'Covers MRSA.'),
  Q(50, 'Pharmacology', 'Caspofungin mechanism?', 'Inhibits β-1,3-glucan synthesis', ['Binds ergosterol', 'Inhibits ergosterol synthesis', 'Inhibits microtubules'], 'Echinocandin.'),
  Q(51, 'Pharmacology', 'Tumor cells with HSV thymidine kinase die after ganciclovir. Why?', 'Phosphorylated ganciclovir terminates DNA synthesis', ['Protein synthesis blocked', 'Membrane lysis', 'Apoptosis via p53'], 'Suicide gene therapy.'),
  Q(52, 'Immunology', 'Contact dermatitis from garden plants: antigen-presenting cell in skin?', 'Langerhans (dendritic) cells', ['Mast cells', 'Neutrophils', 'B cells'], 'Type IV.'),
  Q(53, 'Pathology', 'UV-damaged cells undergo apoptosis via increase in?', 'BAX', ['BCL-2', 'MDM2', 'Survivin'], 'p53 induces BAX.'),
  Q(54, 'Pathology', 'Lambert–Eaton antibodies target?', 'Presynaptic voltage-gated calcium channels', ['ACh receptor', 'MuSK', 'Sodium channels'], 'Small cell lung cancer.'),
  Q(55, 'Pharmacology', 'Rivastigmine mechanism?', 'Cholinesterase inhibitor raising ACh', ['NMDA antagonist', 'Dopamine agonist', 'MAO-B inhibitor'], 'Alzheimer.'),
  Q(56, 'Pharmacology', 'Hypercalciuria with calcium stones. Drug?', 'Thiazide', ['Loop diuretic', 'Calcitonin', 'Vitamin D'], 'Thiazides retain calcium.'),
  Q(57, 'Physiology', 'ST elevation in II, III, aVF. Artery?', 'Right coronary artery', ['LAD', 'Circumflex', 'Left main'], 'Inferior MI.'),
  Q(58, 'Anatomy', 'Pacemaker lead tip is placed in?', 'Right ventricle', ['Left ventricle', 'Left atrium', 'Coronary sinus'], 'Via subclavian vein.'),
  Q(59, 'Anatomy', 'Aortic bifurcation level?', 'L4', ['L2', 'T12', 'S1'], 'Renal arteries at L1.'),
  Q(60, 'Pharmacology', 'Class IA antiarrhythmic?', 'Disopyramide (also quinidine, procainamide)', ['Lidocaine', 'Flecainide', 'Sotalol'], 'Prolong AP and QT.'),
  Q(62, 'Pharmacology', 'Thyroiditis with tremor before a concert. Quick relief?', 'Propranolol', ['Methimazole', 'Iodine', 'PTU'], 'Symptom control.'),
  Q(63, 'Pathology', 'Meckel diverticulum bleeding is due to?', 'Ectopic gastric mucosa', ['Pancreatic tissue', 'Colonic mucosa', 'Diverticulitis'], 'Tc-99m scan.'),
  Q(64, 'Anatomy', 'Lump below the inguinal ligament in a woman. Diagnosis?', 'Femoral hernia', ['Direct inguinal', 'Indirect inguinal', 'Obturator'], 'Lateral to pubic tubercle, below ligament.'),
  Q(66, 'Pathology', 'Obese patient with raised liver enzymes, no alcohol. Diagnosis?', 'Non-alcoholic fatty liver disease', ['Hepatitis C', 'Wilson', 'Hemochromatosis'], 'Insulin resistance.'),
  Q(67, 'Pathology', 'Mass on CT a month after acute pancreatitis. Diagnosis?', 'Pancreatic pseudocyst', ['Adenocarcinoma', 'Abscess', 'Serous cystadenoma'], 'No epithelial lining.'),
  Q(68, 'Pathology', 'Crohn disease with low serum iron, low TIBC, iron-filled marrow macrophages. Anemia?', 'Anemia of chronic disease', ['Iron deficiency', 'B12 deficiency', 'Sideroblastic'], 'Hepcidin.'),
  Q(69, 'Pharmacology', 'CML t(9;22) treatment?', 'Imatinib', ['Rituximab', 'ATRA', 'Hydroxyurea only'], 'BCR-ABL.'),
  Q(70, 'Pharmacology', 'Topoisomerase II inhibitor?', 'Etoposide', ['Irinotecan', 'Vincristine', 'Bleomycin'], 'Late S/G2.'),
  Q(72, 'Anatomy', 'Avulsion of the fibular head. Tendon?', 'Biceps femoris', ['Semitendinosus', 'Popliteus', 'Gastrocnemius'], 'Inserts on fibular head.'),
  Q(73, 'Pathology', 'Obese woman with acanthosis nigricans. Next test?', 'Glucose / HbA1c', ['Endoscopy', 'CT chest', 'Skin biopsy'], 'Insulin resistance.'),
  Q(74, 'Physiology', 'Nodes of Ranvier are rich in?', 'Voltage-gated sodium channels', ['Potassium channels only', 'Calcium channels', 'Myelin'], 'Saltatory conduction.'),
  Q(76, 'Pathology', 'Glioblastoma cell origin?', 'Astrocytes', ['Oligodendrocytes', 'Ependyma', 'Neurons'], 'GFAP, pseudopalisading.'),
  Q(77, 'Behavioral Science', 'Assault victim felt like watching from outside her body. Defense/disorder?', 'Dissociation (depersonalization)', ['Repression', 'Projection', 'Denial'], 'Trauma.'),
  Q(78, 'Behavioral Science', 'After cancer diagnosis, patient lectures about its biology. Defense?', 'Intellectualization', ['Sublimation', 'Denial', 'Rationalization'], 'Uses facts to avoid emotion.'),
  Q(79, 'Pharmacology', 'Chemotherapy nausea not helped by 5-HT3 blocker. Add?', 'Dronabinol (cannabinoid)', ['Metoclopramide only', 'Loperamide', 'Atropine'], 'Or aprepitant.'),
  Q(81, 'Pathology', 'Brain metastasis with clear cells from a kidney. Primary?', 'Renal cell carcinoma', ['Wilms', 'TCC', 'Oncocytoma'], 'Clear cell.'),
  Q(82, 'Pathology', 'Flat face and hip dysplasia from oligohydramnios. Mechanism?', 'Deformation (mechanical compression)', ['Malformation', 'Disruption', 'Agenesis'], 'Extrinsic forces.'),
  Q(83, 'Anatomy', 'Testicular cancer spreads first to?', 'Para-aortic nodes', ['Inguinal', 'External iliac', 'Internal iliac'], 'Embryologic origin.'),
  Q(84, 'Physiology', 'Alveolar epithelium regenerates from?', 'Type II pneumocytes', ['Type I', 'Club cells', 'Macrophages'], 'Stem cells.'),
  Q(85, 'Pathology', 'Lung tumor with keratin pearls. Paraneoplastic?', 'Hypercalcemia (PTHrP)', ['SIADH', 'Cushing', 'Lambert–Eaton'], 'Squamous cell carcinoma.'),
  Q(86, 'Pathology', 'Sudden dyspnea with hyperresonance. Diagnosis?', 'Pneumothorax', ['Pleural effusion', 'Pneumonia', 'Atelectasis'], 'Absent breath sounds.'),
  Q(87, 'Pathology', 'Young woman with hilar nodes and noncaseating granulomas. Diagnosis?', 'Sarcoidosis', ['TB', 'Lymphoma', 'Hypersensitivity pneumonitis'], 'ACE high.'),
  Q(88, 'Pharmacology', 'Nerve gas attack with miosis and salivation. Agent action?', 'Inhibits acetylcholinesterase (sarin)', ['Blocks ACh receptors', 'Releases NE', 'Blocks sodium channels'], 'Atropine + pralidoxime.'),
  Q(89, 'Pharmacology', 'Tegaserod mechanism?', '5-HT4 agonist', ['5-HT3 antagonist', 'D2 antagonist', 'Motilin agonist'], 'IBS-C.'),
  Q(92, 'Anatomy', 'Gluteus maximus inserts on?', 'Gluteal tuberosity and iliotibial tract', ['Greater trochanter', 'Lesser trochanter', 'Ischial tuberosity'], 'Gluteus medius/minimus go to greater trochanter.'),
  Q(93, 'Anatomy', 'Commonest ankle sprain ligament?', 'Anterior talofibular', ['Deltoid', 'Calcaneofibular', 'Posterior talofibular'], 'Inversion injury.'),
  Q(94, 'Behavioral Science', 'Disinhibited, hypersexual, pressured woman. Diagnosis?', 'Bipolar disorder, manic episode', ['Schizophrenia', 'Borderline', 'Histrionic'], 'Mania.'),
  Q(95, 'Microbiology', 'Panton–Valentine leukocidin associated with?', 'Community-acquired MRSA necrotizing pneumonia/skin infection', ['Toxic shock', 'Food poisoning', 'Scalded skin'], 'Kills leukocytes.'),
  Q(98, 'Physiology', 'Physiologic dead space formula?', 'VD = VT × (PaCO2 − PECO2) / PaCO2', ['VD = VT × PECO2/PaCO2', 'VD = VT − VA × RR', 'VD = PaCO2 − PECO2'], 'Bohr equation.'),
  Q(99, 'Pathology', 'Chiari I malformation association?', 'Syringomyelia', ['Hydrocephalus always', 'Spina bifida', 'Dandy–Walker'], 'Cape-like sensory loss.'),
  Q(101, 'Pathology', 'Postmenopausal bleeding with granulosa cell tumor. Hormone?', 'Estrogen', ['Testosterone', 'hCG', 'AFP'], 'Inhibin marker.'),
];
