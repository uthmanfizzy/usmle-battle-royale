/**
 * Past Step 1 · Recall set 134: Study notes from 4.pdf pages 405-411: UWorld bullet notes part 5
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

export const RECALL_SET_134 = [
  Q(1, 'Pharmacology', 'Bosentan treats pulmonary hypertension by blocking what?', 'Endothelin receptors', ['PDE-5', 'Prostacyclin receptors', 'Calcium channels'], 'Hepatotoxic and teratogenic.'),
  Q(2, 'Cardiology', 'Chest pain relieved by sitting forward, with a friction rub?', 'Acute pericarditis', ['Myocardial infarction', 'Aortic dissection', 'Pulmonary embolism'], 'Diffuse ST elevation.'),
  Q(3, 'Embryology', 'DiGeorge syndrome is associated with which heart defects?', 'Tetralogy of Fallot and interrupted aortic arch', ['ASD secundum', 'Coarctation only', 'Bicuspid valve'], 'Conotruncal defects.'),
  Q(4, 'Pharmacology', 'Which diuretic reduces mortality in heart failure?', 'Spironolactone', ['Furosemide', 'Hydrochlorothiazide', 'Acetazolamide'], 'Aldosterone antagonist.'),
  Q(5, 'Microbiology', 'Thayer-Martin agar contains which antibiotics?', 'Vancomycin, colistin, nystatin and trimethoprim', ['Penicillin and streptomycin', 'Cefoxitin only', 'Bacitracin'], 'Selects Neisseria.'),
  Q(6, 'Cardiology', 'Down syndrome is most associated with which cardiac defect?', 'Endocardial cushion defect (AV canal, ostium primum)', ['Ostium secundum ASD', 'Coarctation', 'Transposition'], 'Screen with echo.'),
  Q(7, 'Pharmacology', 'High blood solubility of an inhaled anesthetic means what?', 'Slow onset and recovery', ['Fast onset', 'High potency', 'Low potency'], 'Nitrous oxide has low solubility.'),
  Q(8, 'Hematology', 'Falling platelets and new thrombosis 5-10 days after starting heparin?', 'Heparin-induced thrombocytopenia', ['ITP', 'TTP', 'DIC'], 'Antibodies to heparin-PF4; switch to argatroban.'),
  Q(9, 'Neurology', 'Saddle anesthesia, urinary retention and loss of anal reflex localize where?', 'Cauda equina (S2-S4 roots)', ['Conus medullaris only', 'L1 cord', 'Femoral nerve'], 'Surgical emergency.'),
  Q(10, 'Cardiology', 'Cyanosis of the toes but not the fingers indicates what?', 'PDA with Eisenmenger reversal', ['Tetralogy of Fallot', 'Transposition', 'ASD'], 'Differential cyanosis.'),
  Q(11, 'Hematology', 'BCR-ABL encodes what kind of protein?', 'A constitutively active tyrosine kinase', ['A transcription factor', 'A G protein', 'A growth factor'], 'Imatinib target.'),
  Q(12, 'Biostatistics', 'Attributable risk percent equals what?', '(RR − 1) / RR', ['RR − 1', '1 / RR', 'ARR × 100'], 'Share of risk due to exposure.'),
  Q(13, 'Pathology', 'Celiac disease is diagnosed by biopsy of which site?', 'Duodenum', ['Colon', 'Stomach', 'Terminal ileum'], 'Villous atrophy, crypt hyperplasia.'),
  Q(14, 'Genetics', 'Which APOE allele raises late-onset Alzheimer risk?', 'ε4', ['ε2', 'ε3', 'ε1'], 'ε2 is protective.'),
  Q(15, 'Embryology', 'When can hCG first be detected in maternal blood?', 'About 8 days after fertilization', ['Day 1', 'Day 3', 'Week 4'], 'Implantation around day 6.'),
  Q(16, 'Cardiology', 'Myocardium that recovers function after revascularization is called what?', 'Hibernating myocardium', ['Stunned myocardium', 'Infarcted myocardium', 'Remodeled myocardium'], 'Chronic hypoperfusion.'),
  Q(17, 'Endocrinology', 'Necrolytic migratory erythema, diabetes and weight loss indicate which tumor?', 'Glucagonoma', ['Insulinoma', 'VIPoma', 'Somatostatinoma'], 'α-cell tumor.'),
  Q(18, 'Neurology', 'Where is the chemoreceptor trigger zone?', 'Area postrema in the floor of the 4th ventricle', ['Hypothalamus', 'Nucleus tractus solitarius only', 'Cerebellum'], 'Outside the blood-brain barrier.'),
  Q(19, 'Physiology', 'Coronary blood flow to the left ventricle occurs mainly during what?', 'Diastole', ['Systole', 'Isovolumetric contraction', 'Atrial systole'], 'Tachycardia shortens diastole.'),
  Q(20, 'Pharmacology', 'Which diuretic lowers urinary calcium and helps prevent stones?', 'Thiazides', ['Loop diuretics', 'Acetazolamide', 'Mannitol'], 'Also bone-protective.'),
  Q(21, 'Pharmacology', 'Which HIV drugs do not need phosphorylation to work?', 'NNRTIs (efavirenz, nevirapine)', ['NRTIs', 'Tenofovir', 'Zidovudine'], 'Bind allosterically.'),
  Q(22, 'Pharmacology', 'After stopping an irreversible MAOI, how long before starting an SSRI?', 'About 2 weeks', ['1 day', '3 months', 'No wait needed'], 'Serotonin syndrome risk.'),
  Q(23, 'Pathology', 'Rapid weight loss can let which vessel compress the third part of the duodenum?', 'Superior mesenteric artery', ['Celiac trunk', 'Inferior mesenteric artery', 'Portal vein'], 'Loss of fat pad.'),
  Q(24, 'Pathology', 'Most common cancer in people exposed to asbestos?', 'Bronchogenic carcinoma', ['Mesothelioma', 'Laryngeal cancer', 'Colon cancer'], 'Synergy with smoking.'),
  Q(25, 'Pathology', 'Most anal fissures occur where?', 'Posterior midline below the dentate line', ['Anterior midline', 'Lateral wall', 'Above the dentate line'], 'Painful bleeding.'),
  Q(26, 'Pharmacology', 'Pyrazinamide works best in which environment?', 'Acidic (inside macrophage phagolysosomes)', ['Alkaline', 'Extracellular', 'Anaerobic'], 'Causes hyperuricemia.'),
  Q(27, 'Genetics', 'HFE mutation (C282Y) causes which condition?', 'Hereditary hemochromatosis', ['Wilson disease', 'Porphyria', 'Thalassemia'], 'Raised iron absorption.'),
  Q(28, 'Cardiology', 'Most common cause of mitral stenosis?', 'Rheumatic heart disease', ['Endocarditis', 'Calcification', 'Congenital'], 'Fish-mouth valve.'),
  Q(29, 'Pathology', 'Nephrotic syndrome causes thrombosis by urinary loss of what?', 'Antithrombin III', ['Fibrinogen', 'Factor VIII', 'Protein C only'], 'Renal vein thrombosis.'),
  Q(30, 'Cardiology', 'Carcinoid heart disease affects which valves?', 'Tricuspid and pulmonic', ['Mitral and aortic', 'Aortic only', 'Mitral only'], 'Lungs inactivate serotonin.'),
  Q(31, 'Anatomy', 'Hydrocele and indirect inguinal hernia both result from what?', 'Patent processus vaginalis', ['Weak transversalis fascia', 'Femoral canal defect', 'Urachal remnant'], 'Congenital.'),
  Q(32, 'Pathology', 'Small bowel obstruction with air in the biliary tree?', 'Gallstone ileus', ['Cholangitis', 'Volvulus', 'Intussusception'], 'Cholecystoenteric fistula.'),
  Q(33, 'Pathology', 'Posterior duodenal ulcers erode which artery?', 'Gastroduodenal artery', ['Left gastric artery', 'Splenic artery', 'SMA'], 'Massive bleeding.'),
  Q(34, 'Anatomy', 'A bulge below the inguinal ligament, lateral to the pubic tubercle, most common in women?', 'Femoral hernia', ['Direct inguinal hernia', 'Indirect inguinal hernia', 'Obturator hernia'], 'High strangulation risk.'),
  Q(35, 'Pharmacology', 'Gonorrhea treatment always includes coverage for which organism?', 'Chlamydia trachomatis', ['Trichomonas', 'Syphilis', 'HSV'], 'Frequent coinfection.'),
  Q(36, 'Pharmacology', 'Acarbose lowers postprandial glucose by inhibiting what?', 'Brush-border α-glucosidases', ['DPP-4', 'SGLT2', 'Insulin receptors'], 'Flatulence.'),
  Q(37, 'Physiology', 'Where is airway resistance highest?', 'Medium-sized bronchi', ['Terminal bronchioles', 'Alveoli', 'Trachea only'], 'Small airways are in parallel.'),
  Q(38, 'Immunology', 'Which immune component prevents mucosal candidiasis?', 'T cells', ['Neutrophils', 'B cells', 'Complement'], 'Thrush in HIV.'),
  Q(39, 'Immunology', 'Which cells protect against invasive (systemic) candidiasis?', 'Neutrophils', ['T cells', 'B cells', 'Eosinophils'], 'Neutropenic patients.'),
  Q(40, 'Pathology', 'Main risk factor for endometrial carcinoma?', 'Unopposed estrogen (obesity, nulliparity)', ['HPV', 'Smoking', 'Multiparity'], 'Postmenopausal bleeding.'),
  Q(41, 'Pharmacology', 'Rifampin is used for close contacts of meningococcal disease to do what?', 'Eradicate nasopharyngeal carriage', ['Treat meningitis', 'Prevent sepsis only', 'Boost immunity'], 'Also ciprofloxacin or ceftriaxone.'),
  Q(42, 'Embryology', 'Sixth aortic arch gives rise to what?', 'Pulmonary arteries and ductus arteriosus', ['Common carotids', 'Aortic arch', 'Subclavian arteries'], '4th forms aortic arch and right subclavian.'),
  Q(43, 'Hematology', 'Which red cell index is increased in hereditary spherocytosis?', 'MCHC', ['MCV', 'MCH', 'RDW only'], 'Dehydrated spherocytes.'),
  Q(44, 'Anatomy', 'Which nerve supplies the arm flexors and lateral forearm skin?', 'Musculocutaneous nerve', ['Radial nerve', 'Median nerve', 'Axillary nerve'], 'Biceps, brachialis, coracobrachialis.'),
  Q(45, 'Hematology', 'Low haptoglobin indicates what?', 'Intravascular hemolysis', ['Iron deficiency', 'Liver disease only', 'Inflammation'], 'Haptoglobin binds free hemoglobin.'),
  Q(46, 'Biochemistry', 'Fructose is metabolized faster than glucose because it bypasses what?', 'Phosphofructokinase-1', ['Hexokinase', 'Pyruvate kinase', 'Aldolase B'], 'Enters as F1P.'),
  Q(47, 'Pharmacology', 'Which HIV drug class causes lipodystrophy and hyperglycemia?', 'Protease inhibitors', ['NNRTIs', 'Integrase inhibitors', 'Fusion inhibitors'], 'Buffalo hump.'),
  Q(48, 'Pharmacology', 'Niacin can precipitate which joint disease?', 'Gout', ['Pseudogout', 'Septic arthritis', 'Reactive arthritis'], 'Raises uric acid.'),
  Q(49, 'Pharmacology', 'Amphotericin B causes which electrolyte losses?', 'Hypokalemia and hypomagnesemia', ['Hyperkalemia', 'Hypercalcemia', 'Hypernatremia'], 'Nephrotoxic; give saline.'),
  Q(50, 'Pathology', 'Crohn disease of the ileum raises the risk of which gallstones?', 'Cholesterol stones', ['Pigment stones', 'Calcium oxalate gallstones', 'Struvite stones'], 'Bile acid loss.'),
  Q(51, 'Pathology', 'Polymyositis muscle biopsy shows what?', 'Endomysial CD8 T cells', ['Perifascicular atrophy', 'Ragged red fibers', 'Inclusion bodies only'], 'Dermatomyositis is perifascicular.'),
  Q(52, 'Pathology', 'AL amyloidosis is associated with what?', 'Plasma cell dyscrasias (multiple myeloma)', ['Chronic inflammation', 'Dialysis', 'Aging'], 'Light chains.'),
  Q(53, 'Pathology', 'Hematogenous osteomyelitis in children affects which part of long bones?', 'Metaphysis', ['Diaphysis', 'Epiphysis', 'Periosteum'], 'Slow sinusoidal blood flow.'),
  Q(54, 'Biochemistry', 'Accumulation of very long chain fatty acids indicates a defect in which organelle?', 'Peroxisome', ['Mitochondria', 'Lysosome', 'Golgi'], 'Zellweger, adrenoleukodystrophy.'),
  Q(55, 'Pharmacology', 'After 3 half-lives, what percent of steady state is reached?', '87.5%', ['50%', '75%', '94%'], '4-5 half-lives to reach steady state.'),
  Q(56, 'Pharmacology', 'Most serious adverse effect of metformin?', 'Lactic acidosis', ['Hypoglycemia', 'Weight gain', 'Hepatotoxicity'], 'Avoid in renal failure.'),
  Q(57, 'Neurology', 'Enlarged ventricles with normal CSF pressure from brain atrophy?', 'Hydrocephalus ex vacuo', ['Normal pressure hydrocephalus', 'Obstructive hydrocephalus', 'Communicating hydrocephalus'], 'Alzheimer, Pick disease.'),
  Q(58, 'Pathology', 'Pulseless arm and granulomatous aortitis in a young Asian woman?', 'Takayasu arteritis', ['Giant cell arteritis', 'Polyarteritis nodosa', 'Kawasaki disease'], 'Aortic arch and branches.'),
  Q(59, 'Pharmacology', 'Why are skeletal muscles unaffected by calcium channel blockers?', 'They rely on intracellular calcium from the sarcoplasmic reticulum', ['They lack L-type channels entirely', 'They are blocked by BBB', 'They use sodium only'], 'Mechanical coupling to RyR1.'),
  Q(60, 'Pathology', 'Palmar erythema and spider angiomas in cirrhosis are caused by what?', 'Hyperestrogenism', ['Hypoalbuminemia', 'Portal hypertension', 'Hyperammonemia'], 'Reduced hepatic estrogen breakdown.'),
  Q(61, 'Pharmacology', 'Thiazolidinediones act on which receptor?', 'PPAR-γ', ['PPAR-α', 'Insulin receptor', 'GLP-1 receptor'], 'Increase insulin sensitivity.'),
  Q(62, 'Pharmacology', 'First-line drug for alcohol withdrawal seizures?', 'Benzodiazepines', ['Phenytoin', 'Haloperidol', 'Carbamazepine'], 'Cross-tolerance at GABA-A.'),
];
