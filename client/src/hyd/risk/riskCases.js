/**
 * HY Risk Factors · Qbank — the "#1 risk factor / most common cause / most
 * serious complication" list (Divine Intervention podcast notes, with the
 * military and teratogen sections), as fast HY Fun cards.
 *
 * Each row: [subject, kind, stem, answer, distractors, note]
 *   stem         the question, with the key words in **bold** (the first
 *                bold phrase gets the note as its tap-to-explain line)
 *   distractors  three wrong choices. "Name|why" gives a why-not line; a bare
 *                name that is the answer to another card says so ("That is
 *                the classic answer for: …"), otherwise it has no line.
 *   note         the explanation (one or more sentences)
 *
 * Cards are built into the same shape as HY Bigotry's (a, wrong, x, hy), so
 * HydQbank runs them unchanged. Subjects are systems; wards are the kind of
 * fact (risk factor, most common, complication, prognosis, mechanism…).
 */

export const RISK_SUBJECTS = [
  { id: 'rcardio', name: 'Cardiovascular', icon: '🫀', open: true },
  { id: 'rderm', name: 'Dermatology', icon: '🖐️', open: true },
  { id: 'rpulm', name: 'Pulmonary', icon: '🫁', open: true },
  { id: 'rendo', name: 'Endocrine', icon: '🦋', open: true },
  { id: 'rgi', name: 'GI & Liver', icon: '🍽️', open: true },
  { id: 'rheme', name: 'Heme, Onc & Transplant', icon: '🩸', open: true },
  { id: 'rid', name: 'Infection & Immunity', icon: '🦠', open: true },
  { id: 'rmsk', name: 'MSK & Rheum', icon: '🦴', open: true },
  { id: 'rrenal', name: 'Renal & Urology', icon: '🫘', open: true },
  { id: 'rob', name: 'Pregnancy & Newborn', icon: '🤰', open: true },
  { id: 'rrepro', name: 'Reproductive', icon: '🎗️', open: true },
  { id: 'rneuro', name: 'Neuro & Psych', icon: '🧠', open: true },
  { id: 'rhosp', name: 'Hospital & Elderly', icon: '🏥', open: true },
  { id: 'rterat', name: 'Teratogens', icon: '💊', open: true },
  { id: 'rmil', name: 'Military & Travel', icon: '🎖️', open: true },
];

const KINDS = {
  rf: { name: 'Risk factors', icon: '🎯', tint: '255, 122, 89' },
  mc: { name: 'Most common', icon: '📊', tint: '96, 165, 250' },
  cx: { name: 'Complications', icon: '⚠️', tint: '251, 191, 36' },
  px: { name: 'Prognosis', icon: '🧭', tint: '167, 139, 250' },
  mx: { name: 'Mechanism & management', icon: '🧠', tint: '52, 211, 153' },
  scr: { name: 'Screening', icon: '🔎', tint: '244, 114, 182' },
};

const ROWS = [
  // ── Cardiovascular ─────────────────────────────────────────────────────
  ['rcardio', 'rf', '#1 risk factor for **atrial fibrillation** (as listed)?', 'Mitral stenosis', ['Mitral valve prolapse', 'Aortic stenosis', 'Hypertrophic cardiomyopathy'], 'Mitral stenosis dilates the left atrium, the classic substrate for AF. (In the general population, hypertension is the commonest association; in a valvular question, think mitral stenosis.)'],
  ['rcardio', 'rf', '#1 risk factor for **mitral stenosis**?', 'Rheumatic fever', ['Mitral valve prolapse', 'Infective endocarditis', 'Marfan syndrome'], 'Almost all mitral stenosis is rheumatic: fusion of the commissures years after acute rheumatic fever.'],
  ['rcardio', 'mc', 'Most likely initial presentation of **acute rheumatic fever**?', 'Migratory polyarthritis', ['Carditis', 'Sydenham chorea', 'Erythema marginatum'], 'Migratory large-joint polyarthritis is the most common presenting major Jones criterion.'],
  ['rcardio', 'cx', 'Most serious complication and most common cause of death in **acute rheumatic fever**?', 'Myocarditis', ['Migratory polyarthritis', 'Sydenham chorea', 'Subcutaneous nodules'], 'Pancarditis, especially myocarditis with heart failure, is what kills in the acute phase.'],
  ['rcardio', 'rf', '#1 risk factor for **mitral regurgitation**?', 'Mitral valve prolapse', ['Rheumatic fever', 'Aortic dissection', 'Hypertension'], 'Myxomatous mitral valve prolapse is the most common cause of primary MR in developed countries.'],
  ['rcardio', 'cx', 'Most common valvular complication in **Marfan syndrome**?', 'Mitral valve prolapse', ['Aortic stenosis', 'Mitral stenosis', 'Tricuspid atresia'], 'Fibrillin defects give floppy valves: MVP is the commonest valve lesion (aortic root dilation is the most dangerous).'],
  ['rcardio', 'mc', 'Most common cause of death in **Ehlers-Danlos syndrome** (vascular type)?', 'Aortic dissection', ['Mitral valve prolapse', 'Pneumothorax', 'Myocardial infarction'], 'Weak collagen III in vessel walls leads to arterial rupture and dissection.'],
  ['rcardio', 'rf', '#1 risk factor for developing an **abdominal aortic aneurysm**?', 'Smoking', ['Hypertension', 'Diabetes mellitus', 'Hyperlipidemia'], 'Smoking is the strongest modifiable risk factor for AAA; diabetes is actually protective.'],
  ['rcardio', 'cx', 'Most common complication of an **abdominal aortic aneurysm**?', 'Rupture', ['Embolization', 'Infection', 'Aortoenteric fistula'], 'Rupture is the classic and most feared complication; screen men 65–75 who ever smoked with a one-time ultrasound.'],
  ['rcardio', 'px', 'Greatest predisposing factor to **rupture of an AAA**?', 'Diameter of the aneurysm', ['Patient age', 'Serum cholesterol', 'Family history'], 'Rupture risk climbs with size: repair at >5.5 cm, or growth >0.5 cm in 6 months or >1 cm a year.'],
  ['rcardio', 'rf', 'Most important modifiable risk factor for **coronary artery disease**?', 'Smoking', ['Hypertension', 'Obesity', 'Sedentary lifestyle'], 'Smoking is the most important modifiable CAD risk factor in this list.'],
  ['rcardio', 'rf', '#1 risk factor for **erectile dysfunction**?', 'Cardiovascular disease', ['Depression', 'Hypogonadism', 'Medication adverse effect'], 'Vascular insufficiency (atherosclerosis) is the commonest cause of ED; new ED can herald CAD.'],
  ['rcardio', 'mc', 'Most common arrhythmia in a **STEMI**?', 'Premature ventricular contractions', ['Ventricular fibrillation', 'Atrial fibrillation', 'Complete heart block'], 'PVCs are very common after MI; VF is the classic cause of early sudden death.'],
  ['rcardio', 'rf', '#1 risk factor for **stroke** and **aortic dissection**?', 'Hypertension', ['Smoking', 'Diabetes mellitus', 'Hyperlipidemia'], 'Hypertension is the leading risk factor for both stroke and aortic dissection.'],
  ['rcardio', 'cx', 'Most common complication of **chronic hypertension**?', 'Left ventricular hypertrophy', ['Aortic dissection', 'Retinal hemorrhage', 'Chronic kidney disease'], 'Pressure overload leads to concentric LVH, the commonest end-organ effect.'],
  ['rcardio', 'mc', 'Most common cause of death in a patient with **chronic hypertension**?', 'Acute myocardial infarction', ['Stroke', 'Renal failure', 'Aortic dissection'], 'Coronary disease (MI) is the commonest killer in hypertensive patients.'],
  ['rcardio', 'mc', 'Most common cause of **hypertension in a young woman of reproductive age**?', 'Oral contraceptive use', ['Fibromuscular dysplasia', 'Primary hyperaldosteronism', 'Pheochromocytoma'], 'Estrogen raises angiotensinogen; OCPs are the commonest secondary cause in young women (FMD is the classic renovascular one).'],
  ['rcardio', 'cx', 'Most common complication of a **left atrial thrombus**?', 'Embolization', ['Mitral stenosis', 'Heart failure', 'Atrial rupture'], 'A left atrial thrombus embolizes systemically: stroke, mesenteric or limb ischemia.'],
  ['rcardio', 'cx', 'Most serious complication in a patient with a **very low BMI**?', 'Ventricular arrhythmia from hypokalemia', ['Osteoporosis', 'Amenorrhea', 'Refeeding pancreatitis'], 'In anorexia, hypokalemia (especially with purging) and QT prolongation cause fatal arrhythmias.'],
  ['rcardio', 'mx', 'Chromosome of the most common mutation causing **hypertrophic cardiomyopathy**?', 'Chromosome 11', ['Chromosome 15', 'Chromosome 7', 'Chromosome 21'], 'Myosin-binding protein C (MYBPC3) on chromosome 11 is among the commonest HCM mutations (β-myosin heavy chain is on 14).'],
  ['rcardio', 'scr', 'Who gets **AAA screening** with ultrasound?', 'Men 65–75 who have ever smoked', ['All adults over 50', 'Women 65–75 who smoke', 'Men over 50 with hypertension'], 'One-time abdominal ultrasound for men aged 65–75 with any smoking history.'],
  ['rcardio', 'scr', 'How often to **screen lipids in men over 35**?', 'Every 5 years', ['Every year', 'Every 3 years', 'Every 10 years'], 'Per the notes: men every 5 years from 35, women every 5 years from 45.'],

  // ── Dermatology ────────────────────────────────────────────────────────
  ['rderm', 'mx', 'Most damaging **UV radiation** to the skin?', 'UVB', ['UVA', 'UVC', 'Infrared'], 'UVB causes sunburn and the pyrimidine dimers behind skin cancer.'],
  ['rderm', 'rf', '#1 risk factor for **squamous cell carcinoma of the skin**?', 'Cumulative sun exposure', ['Intermittent severe sunburns', 'Fair skin alone', 'Arsenic exposure'], 'Cumulative lifetime UV exposure drives SCC; intense intermittent burns are linked more to melanoma and BCC.'],
  ['rderm', 'cx', 'Most likely malignancy in a patient on **chronic immunosuppression** (for example a **kidney transplant**)?', 'Squamous cell carcinoma of the skin', ['Basal cell carcinoma', 'Post-transplant lymphoma', 'Kaposi sarcoma'], 'Skin SCC is the commonest cancer after solid organ transplant, far above the general population rate.'],
  ['rderm', 'px', 'Most important prognostic factor in **melanoma**?', 'Depth of invasion (Breslow thickness)', ['Diameter of the lesion', 'Color variation', 'Patient age'], 'Breslow depth predicts metastasis and survival.'],
  ['rderm', 'mc', 'Most likely melanoma subtype in a patient with **dark skin**?', 'Acral lentiginous melanoma', ['Superficial spreading melanoma', 'Nodular melanoma', 'Lentigo maligna melanoma'], 'Acral lentiginous melanoma on palms, soles and nail beds is the commonest type in darker-skinned patients.'],
  ['rderm', 'cx', 'Most common complication of **ganglion cyst resection**?', 'Recurrence', ['Infection', 'Nerve injury', 'Tendon rupture'], 'Ganglion cysts frequently recur after excision or aspiration.'],
  ['rderm', 'px', 'Most likely outcome of an **actinic keratosis**?', 'Resolution', ['Progression to squamous cell carcinoma', 'Progression to melanoma', 'Progression to basal cell carcinoma'], 'Most actinic keratoses regress or persist; only a small fraction become SCC.'],
  ['rderm', 'mc', 'Most common cause of **folliculitis** (and of skin abscess and impetigo)?', 'Staphylococcus aureus', ['Pseudomonas aeruginosa|Hot tub folliculitis only.', 'Streptococcus pyogenes', 'Candida albicans'], 'S. aureus causes most folliculitis, abscesses and impetigo; hot tub folliculitis is Pseudomonas.'],
  ['rderm', 'mc', 'Most likely trigger of **erythema multiforme**?', 'Recurrent herpes simplex infection', ['Drugs', 'Mycoplasma pneumoniae', 'Streptococcal pharyngitis'], 'HSV is the commonest trigger of EM (target lesions); SJS/TEN are drug-driven.'],
  ['rderm', 'mc', 'Most likely trigger of **SJS/TEN**?', 'Drugs', ['Recurrent herpes simplex infection', 'Staphylococcal toxin', 'Autoimmunity'], 'Sulfonamides, anticonvulsants, allopurinol and NSAIDs are classic causes.'],
  ['rderm', 'cx', 'Most serious complication of **perineal cellulitis**?', 'Necrotizing fasciitis (Fournier gangrene)', ['Abscess formation', 'Lymphangitis', 'Osteomyelitis'], 'Perineal cellulitis can become Fournier gangrene; add clindamycin for toxin suppression and debride urgently.'],
  ['rderm', 'mx', 'Most likely barrier to proper **wound healing**?', 'Persistent infection', ['Vitamin C deficiency', 'Smoking', 'Zinc deficiency'], 'Ongoing infection is the commonest reason a wound fails to heal.'],
  ['rderm', 'rf', '#1 risk factor for **hidradenitis suppurativa**?', 'Smoking', ['Poor hygiene|A myth: hidradenitis is not a hygiene problem.', 'Diabetes mellitus', 'Shaving'], 'Smoking (with obesity and diabetes) is the strongest risk factor; it is not caused by poor hygiene.'],

  // ── Pulmonary ──────────────────────────────────────────────────────────
  ['rpulm', 'scr', 'Screening test for **lung cancer**?', 'Annual low-dose CT', ['Annual chest x-ray', 'Sputum cytology', 'Spirometry'], 'Low-dose CT yearly for heavy smokers (per the notes: 55–80, ≥30 pack-years, current or quit within 15 years; current USPSTF is 50–80, ≥20 pack-years).'],
  ['rpulm', 'mc', 'Most common cancer associated with **asbestos exposure**?', 'Bronchogenic carcinoma', ['Mesothelioma|Specific to asbestos, but less common than lung cancer.', 'Laryngeal cancer', 'Colon cancer'], 'Lung cancer is more common than mesothelioma in asbestos workers (synergistic with smoking); mesothelioma is unrelated to smoking.'],
  ['rpulm', 'rf', 'Which **pneumoconiosis** increases the risk of tuberculosis?', 'Silicosis', ['Asbestosis', 'Berylliosis', 'Coal workers’ pneumoconiosis'], 'Silica impairs macrophage killing, raising TB risk.'],
  ['rpulm', 'cx', 'Two most common complications of **influenza**?', 'Primary viral pneumonia and secondary bacterial pneumonia', ['Myocarditis and pericarditis', 'Reye syndrome and encephalitis', 'Myositis and rhabdomyolysis'], 'Primary influenza pneumonia and secondary bacterial superinfection (S. aureus, pneumococcus).'],
  ['rpulm', 'mc', 'Most common infectious precipitant of an **acute COPD exacerbation**?', 'Haemophilus influenzae', ['Streptococcus pneumoniae', 'Moraxella catarrhalis', 'Pseudomonas aeruginosa'], 'Nontypeable H. influenzae is the classic bacterial trigger (viruses are also common).'],
  ['rpulm', 'rf', '#1 risk factor for **ARDS**?', 'Sepsis', ['Aspiration', 'Pancreatitis', 'Massive transfusion'], 'Sepsis is the commonest cause of ARDS. Treat with low tidal volume, high PEEP and prone positioning; mortality is about 40%.'],
  ['rpulm', 'cx', 'Three complications of **oxygen therapy in neonates**?', 'Bronchopulmonary dysplasia, retinopathy of prematurity, intraventricular hemorrhage', ['Pneumothorax, NEC, PDA', 'Hypocalcemia, hypoglycemia, polycythemia', 'Atelectasis, pneumonia, effusion'], 'Free radical injury: BPD, ROP and (as mentioned) IVH.'],
  ['rpulm', 'rf', '#1 risk factor for **obstructive sleep apnea in children**?', 'Adenotonsillar hypertrophy', ['Obesity', 'Asthma', 'Prematurity'], 'In children, big tonsils and adenoids; treatment is adenotonsillectomy.'],
  ['rpulm', 'rf', '#1 risk factor for **obstructive sleep apnea in adults**?', 'Obesity', ['Adenotonsillar hypertrophy', 'Smoking', 'Alcohol use'], 'Obesity is the main adult risk factor.'],
  ['rpulm', 'rf', '#1 risk factor for **aspirin-exacerbated respiratory disease**?', 'Nasal polyps', ['Atopic dermatitis', 'Chronic sinusitis', 'Smoking'], 'Samter triad: asthma, nasal polyps, aspirin sensitivity. COX blockade shunts to leukotrienes; treat with montelukast, zafirlukast or zileuton.'],
  ['rpulm', 'mx', 'Normal pulse oximetry with **perioral cyanosis after TMP-SMX**: mechanism?', 'Methemoglobinemia', ['Carbon monoxide poisoning', 'Cyanide poisoning', 'Sulfhemoglobinemia'], 'Oxidizing drugs (TMP-SMX, nitrates, dapsone) turn Fe2+ to Fe3+, which cannot carry oxygen. Treat with methylene blue (also vitamin C).'],

  // ── Endocrine ──────────────────────────────────────────────────────────
  ['rendo', 'mc', 'Most common arrhythmia in **hyperthyroidism**?', 'Atrial fibrillation', ['Sinus bradycardia', 'Ventricular tachycardia', 'Atrial flutter'], 'Thyroid hormone raises atrial excitability; check TSH in new AF.'],
  ['rendo', 'mx', 'Tight **glucose control in diabetes** mainly lowers which risk?', 'Microvascular disease', ['Macrovascular disease', 'Stroke', 'Coronary artery disease'], 'Glycemic control reduces retinopathy, neuropathy and nephropathy, not macrovascular CAD and stroke.'],
  ['rendo', 'rf', '#1 risk factor for **papillary thyroid cancer**?', 'Prior head and neck radiation', ['Iodine deficiency', 'Family history', 'Hashimoto thyroiditis'], 'Childhood neck or chest radiation is the classic risk factor.'],
  ['rendo', 'cx', 'Most likely clinical presentation of **primary hyperparathyroidism** (as listed)?', 'Nephrolithiasis', ['Pathologic fracture', 'Peptic ulcer', 'Psychosis'], 'Kidney stones are the classic symptomatic presentation (most patients are found incidentally with high calcium).'],
  ['rendo', 'mc', 'Most common cause of death in **acromegaly**?', 'Heart failure', ['Colon cancer', 'Pituitary apoplexy', 'Sleep apnea'], 'Cardiomyopathy (often dilated) with heart failure is the leading cause of death.'],
  ['rendo', 'mc', 'Most likely cause of **hypopituitarism**?', 'Pituitary adenoma', ['Sheehan syndrome', 'Craniopharyngioma', 'Lymphocytic hypophysitis'], 'Compression from an adenoma is the commonest cause.'],
  ['rendo', 'cx', 'Most common complication of **diabetes treatment** (especially type 1)?', 'Insulin-induced hypoglycemia', ['Diabetic ketoacidosis', 'Retinopathy', 'Lipodystrophy'], 'Hypoglycemia is the commonest acute complication of insulin therapy.'],
  ['rendo', 'mx', 'Most important mechanism of **hyperglycemia in type 1 diabetes**?', 'Gluconeogenesis', ['Glycogenolysis', 'Insulin resistance', 'Increased intestinal absorption'], 'Without insulin, unchecked glucagon drives hepatic gluconeogenesis.'],
  ['rendo', 'mc', 'Most common pancreatic neuroendocrine tumor in **MEN1**?', 'Gastrinoma', ['Insulinoma', 'VIPoma', 'Glucagonoma'], 'Gastrinoma (Zollinger-Ellison) is the commonest functional pancreatic tumor in MEN1.'],
  ['rendo', 'mc', 'Most likely first presentation of **MEN1**?', 'Symptoms of hypercalcemia', ['Peptic ulcers', 'Hypoglycemia', 'Visual field defect'], 'Parathyroid hyperplasia is nearly universal and usually the first manifestation.'],
  ['rendo', 'mc', 'Most likely clinical presentation in **MEN2**?', 'Medullary thyroid cancer', ['Pheochromocytoma', 'Hyperparathyroidism', 'Marfanoid habitus'], 'Medullary thyroid cancer occurs in almost all MEN2 patients (RET); prophylactic thyroidectomy.'],

  // ── GI & Liver ─────────────────────────────────────────────────────────
  ['rgi', 'mc', 'Most common infectious cause of **odynophagia**?', 'Candida albicans', ['Herpes simplex virus', 'Cytomegalovirus', 'HIV'], 'Candida esophagitis (white plaques), especially in immunocompromised patients.'],
  ['rgi', 'rf', 'Biggest risk factor for **iron deficiency anemia** in a patient with H. pylori?', 'Peptic ulcer disease', ['Atrophic gastritis', 'Gastric cancer', 'MALT lymphoma'], 'Chronic blood loss from ulcers.'],
  ['rgi', 'mc', 'Most likely vessel bleeding in a **gastric ulcer** (lesser curvature)?', 'Left gastric artery', ['Gastroduodenal artery', 'Splenic artery', 'Right gastroepiploic artery'], 'Lesser curvature ulcers erode the left gastric artery.'],
  ['rgi', 'mc', 'Most common artery bleeding in a **posterior duodenal ulcer**?', 'Gastroduodenal artery', ['Left gastric artery', 'Superior mesenteric artery', 'Splenic artery'], 'The GDA runs behind the first part of the duodenum.'],
  ['rgi', 'rf', '#1 risk factor for **esophageal adenocarcinoma**?', 'Barrett esophagus', ['Smoking', 'Alcohol', 'Achalasia'], 'GERD → Barrett metaplasia → dysplasia → adenocarcinoma. (Squamous cell: smoking and alcohol.)'],
  ['rgi', 'cx', 'Most likely clinical complication of **Barrett esophagus** (as listed)?', 'Esophageal ulcers with strictures', ['Esophageal adenocarcinoma|The most feared complication, but not the commonest.', 'Esophageal varices', 'Esophageal perforation'], 'Ulceration and strictures are common; adenocarcinoma is the most feared outcome.'],
  ['rgi', 'cx', 'Most common complication of **appendicitis**?', 'Periappendiceal abscess', ['Generalized peritonitis', 'Pylephlebitis', 'Small bowel obstruction'], 'Perforation with a walled-off abscess.'],
  ['rgi', 'cx', 'Most common complication of **cholelithiasis**?', 'Biliary colic', ['Acute cholecystitis', 'Gallstone pancreatitis', 'Cholangitis'], 'Biliary colic is the commonest symptomatic outcome.'],
  ['rgi', 'mx', 'Best next step for **acalculous cholecystitis** in a critically ill patient?', 'Percutaneous cholecystostomy', ['Emergent cholecystectomy', 'ERCP', 'IV antibiotics alone'], 'Drain the gallbladder percutaneously; surgery has high mortality in these patients.'],
  ['rgi', 'rf', '#1 risk factor for **cholangiocarcinoma** in the US?', 'Primary sclerosing cholangitis', ['Clonorchis sinensis infection', 'Choledochal cyst', 'Hepatitis C'], 'PSC (often with ulcerative colitis); liver flukes are the classic cause in Asia.'],
  ['rgi', 'mc', 'Most common cause of **acute pancreatitis** in the US?', 'Gallstones', ['Alcohol', 'Hypertriglyceridemia', 'ERCP'], 'Gallstones narrowly outnumber alcohol for acute pancreatitis.'],
  ['rgi', 'mc', 'Most common cause of **chronic pancreatitis** in adults?', 'Alcohol', ['Gallstones', 'Cystic fibrosis', 'Autoimmune pancreatitis'], 'Chronic alcohol use; in children, cystic fibrosis.'],
  ['rgi', 'rf', '#1 risk factor for **chronic pancreatitis in a child**?', 'Cystic fibrosis', ['Alcohol', 'Gallstones', 'Hypertriglyceridemia'], 'Thick secretions block pancreatic ducts.'],
  ['rgi', 'cx', 'Most common complication **weeks after acute pancreatitis**?', 'Pancreatic pseudocyst', ['Pancreatic abscess', 'Splenic vein thrombosis', 'Chronic pancreatitis'], 'A fibrous-walled fluid collection appearing weeks later.'],
  ['rgi', 'rf', '#1 risk factor for **pancreatic adenocarcinoma**?', 'Smoking', ['Chronic pancreatitis', 'Diabetes mellitus', 'Alcohol'], 'Smoking is the strongest modifiable risk factor.'],
  ['rgi', 'px', 'Ranson criteria at admission (**GA LAW**) include which?', 'Glucose >200, AST >250, LDH >350, age >55, WBC >16,000', ['Lipase >3× normal, amylase >3× normal', 'Bilirubin >2, INR >1.5', 'Hemoglobin <10, platelets <100,000'], 'At 48 h, "C HOBBS": calcium <8, hematocrit drop >10%, PaO2 <60, BUN rise, base deficit >4, sequestered fluid >6 L.'],
  ['rgi', 'mc', 'Most common cause of **esophageal varices**?', 'Portal hypertension', ['Splenic vein thrombosis', 'Budd-Chiari syndrome', 'Right heart failure'], 'Portosystemic collaterals open at the gastroesophageal junction.'],
  ['rgi', 'mc', 'Most common cause of death in **cirrhosis** (as listed)?', 'Ruptured esophageal varices', ['Hepatocellular carcinoma', 'Hepatorenal syndrome', 'Spontaneous bacterial peritonitis'], 'Variceal hemorrhage is a leading cause of death.'],
  ['rgi', 'mc', 'Most common cause of **cirrhosis in children** (as listed)?', 'Alpha-1 antitrypsin deficiency', ['Wilson disease', 'Biliary atresia', 'Hepatitis B'], 'A1AT deficiency is the classic genetic cause in children (biliary atresia is the commonest reason for pediatric transplant).'],
  ['rgi', 'mc', 'Most common cause of **fatty change in the liver**?', 'Chronic alcohol use', ['Obesity', 'Hepatitis C', 'Corticosteroids'], 'Alcohol increases NADH, favoring fat synthesis.'],
  ['rgi', 'mc', 'Most likely cause of **abnormal liver tests on routine labs**?', 'Nonalcoholic fatty liver disease', ['Hepatitis C', 'Alcoholic hepatitis', 'Hemochromatosis'], 'NAFLD is the commonest cause of mildly raised transaminases.'],
  ['rgi', 'rf', '#1 risk factor for **hepatic adenoma**?', 'Oral contraceptive use', ['Anabolic steroids', 'Hepatitis B', 'Vinyl chloride'], 'Estrogen exposure; stop OCPs. Adenomas can rupture and bleed.'],
  ['rgi', 'mx', '#1 way to prevent **hepatocellular carcinoma**?', 'Hepatitis B vaccination', ['Avoiding aflatoxin', 'Alcohol abstinence', 'Annual ultrasound'], 'HBV vaccination (which also protects against hepatitis D).'],
  ['rgi', 'rf', '#1 risk factor for **liver angiosarcoma**?', 'Vinyl chloride exposure', ['Hepatitis C', 'Aflatoxin', 'Oral contraceptive use'], 'Also arsenic and Thorotrast.'],
  ['rgi', 'rf', '#1 risk factor for **Budd-Chiari syndrome**?', 'Polycythemia vera', ['Oral contraceptive use', 'Nephrotic syndrome', 'Paroxysmal nocturnal hemoglobinuria'], 'Hypercoagulable states, led by polycythemia vera (then PNH, OCPs with smoking, nephrotic syndrome).'],
  ['rgi', 'mc', 'Most common cause of **osmotic diarrhea**?', 'Lactase deficiency', ['Celiac disease', 'Laxative abuse', 'Chronic pancreatitis'], 'Undigested lactose draws water into the bowel.'],
  ['rgi', 'mx', 'Most likely reason **celiac disease** does not improve on a gluten-free diet?', 'Non-adherence', ['Refractory celiac disease', 'Enteropathy-associated T-cell lymphoma', 'Lactose intolerance'], 'Hidden gluten intake is by far the commonest reason.'],
  ['rgi', 'cx', 'Most common complication of **Meckel diverticulum**?', 'Bleeding', ['Intussusception', 'Diverticulitis', 'Volvulus'], 'Ectopic gastric mucosa causes painless bleeding.'],
  ['rgi', 'cx', 'Most serious complication of **Hirschsprung disease**?', 'Enterocolitis', ['Constipation', 'Volvulus', 'Anal fissure'], 'Enterocolitis with a massively dilated bowel can be fatal.'],
  ['rgi', 'cx', 'Most common complication of **diverticulosis**?', 'Diverticulitis', ['Diverticular bleeding', 'Colovesical fistula', 'Perforation'], 'Per the notes; diverticular bleeding is the other big one.'],
  ['rgi', 'cx', 'Most serious complication of **ulcerative colitis**?', 'Toxic megacolon', ['Colon cancer', 'Primary sclerosing cholangitis', 'Perforation'], 'Toxic megacolon can perforate; treat with IV steroids, decompression, colectomy if no response.'],
  ['rgi', 'mx', 'Likely finding in a **55-year-old man with Hb 8 and MCV 60**?', 'Colon polyps or colorectal cancer', ['Thalassemia trait', 'Celiac disease', 'Hookworm infection'], 'Iron deficiency in an older man is GI blood loss until proven otherwise: colonoscopy.'],
  ['rgi', 'scr', 'When to start **colonoscopy in ulcerative colitis**?', '8 years after diagnosis, then every 1–2 years', ['At age 45', 'At diagnosis, then every 5 years', 'At age 40'], 'Family history of CRC: start at 40 or 10 years before the relative’s diagnosis; FAP: yearly from 10–12.'],

  // ── Heme, Onc & Transplant ─────────────────────────────────────────────
  ['rheme', 'mc', 'Most common gene mutation in **cancer**?', 'p53', ['KRAS', 'RB1', 'BRCA1'], 'TP53, the "guardian of the genome", is mutated in about half of cancers.'],
  ['rheme', 'px', 'Most important prognostic factor in **cancer** overall?', 'Stage (TNM)', ['Grade', 'Tumor size alone', 'Patient age'], 'Stage beats grade; metastasis matters most, then lymph nodes.'],
  ['rheme', 'cx', 'Most common complication of **terminal disseminated malignancy**?', 'Cachexia', ['Hypercalcemia', 'Spinal cord compression', 'Venous thromboembolism'], 'TNF-α and IL-6 drive wasting.'],
  ['rheme', 'cx', 'Most serious complication of **sickle cell disease**?', 'Acute chest syndrome', ['Splenic sequestration', 'Stroke', 'Vaso-occlusive crisis'], 'Acute chest syndrome is the leading cause of death in sickle cell disease.'],
  ['rheme', 'mc', 'Most common cause of **anemia in an alcoholic** (as listed)?', 'Anemia of chronic disease', ['Folate deficiency', 'Vitamin B12 deficiency', 'Sideroblastic anemia'], 'The notes warn not to reflexively pick megaloblastic anemia.'],
  ['rheme', 'mc', 'Most likely trigger of **hemolysis in G6PD deficiency**?', 'Acute infection', ['Fava beans', 'Sulfonamides', 'Primaquine'], 'Infection is the commonest trigger; drugs and fava beans are the classic ones.'],
  ['rheme', 'mc', 'Most common cause of **thrombocytopenia in hospitalized patients** (as listed)?', 'Heparin', ['Sepsis', 'Dilution from transfusion', 'Immune thrombocytopenia'], 'Think HIT 5–10 days after starting heparin.'],
  ['rheme', 'rf', '#1 risk factor for **vitamin K deficiency in a hospitalized patient**?', 'Broad-spectrum antibiotics', ['Warfarin', 'Malnutrition', 'Liver disease'], 'Antibiotics kill gut flora that make vitamin K.'],
  ['rheme', 'mc', 'Most likely complaint in **platelet dysfunction**?', 'Nosebleeds', ['Hemarthrosis', 'Deep muscle hematomas', 'Delayed bleeding after surgery'], 'Mucocutaneous bleeding (epistaxis, gums, menorrhagia); joint bleeds are factor deficiencies.'],
  ['rheme', 'px', 'Favorable prognostic factor in **ALL**?', 't(12;21)', ['t(9;22)', 't(4;11)', 'Age under 1 year'], 'ETV6-RUNX1 is favorable; Philadelphia chromosome and infancy are poor.'],
  ['rheme', 'px', 'Most important prognostic factor in **Hodgkin lymphoma**?', 'Clinical stage', ['Histologic subtype', 'Number of Reed-Sternberg cells', 'B symptoms'], 'Stage over type. Good: young age, many lymphocytes, few Reed-Sternberg cells.'],
  ['rheme', 'rf', '#1 risk factor for **DIC**?', 'Sepsis', ['Trauma', 'Obstetric complications', 'Acute promyelocytic leukemia'], 'Sepsis, especially gram-negative.'],
  ['rheme', 'cx', 'Most common complication of **bone marrow transplant**?', 'Graft-versus-host disease', ['Graft rejection', 'Aspergillosis', 'Veno-occlusive disease'], 'Donor T cells attack the host (skin, liver, gut).'],
  ['rheme', 'mc', 'Most common cause of infection after **bone marrow transplant** (as listed)?', 'Aspergillus', ['Candida', 'CMV', 'Pneumocystis'], 'Treat with voriconazole; Candida is second.'],
  ['rheme', 'mc', 'Most common cause of infection after **solid organ transplant** (as listed)?', 'Candida', ['Aspergillus', 'CMV', 'Pneumocystis'], 'Overall across transplant recipients, CMV is the most common infection.'],
  ['rheme', 'mc', 'Most common infection overall in **transplant recipients**?', 'CMV', ['Candida', 'Aspergillus', 'BK virus'], 'CMV, especially in the first months; prophylaxis with valganciclovir.'],
  ['rheme', 'mc', 'Most likely cause of **rejection** in a transplant patient?', 'Acute rejection', ['Hyperacute rejection', 'Chronic rejection', 'Graft-versus-host disease'], 'Acute (T-cell) rejection is the commonest.'],
  ['rheme', 'mc', 'Most likely infection transmitted by **blood transfusion**?', 'CMV', ['Hepatitis C', 'HIV', 'Hepatitis B'], 'The notes warn not to pick hepatitis C: screening has made it rare.'],
  ['rheme', 'cx', 'Most serious complication in the **first 6–12 hours of transfusion** (especially in CKD)?', 'Transfusion-associated circulatory overload', ['Febrile nonhemolytic reaction', 'Acute hemolytic reaction', 'Anaphylaxis'], 'Volume overload with pulmonary edema; higher risk in CKD and heart failure.'],
  ['rheme', 'cx', 'Most likely malignancy after **radiation exposure**?', 'Acute leukemia', ['Papillary thyroid cancer|Only if the radiation was to the head and neck.', 'Breast cancer', 'Osteosarcoma'], 'Bone marrow is very radiosensitive.'],
  ['rheme', 'cx', 'Most likely reproductive complication of **systemic chemotherapy**?', 'Hypogonadism', ['Teratogenesis', 'Endometrial cancer', 'Premature puberty'], 'Gonadal failure and infertility.'],
  ['rheme', 'rf', '#1 risk factor for **uterine sarcoma**?', 'Prior pelvic radiation', ['Tamoxifen', 'Obesity', 'Nulliparity'], 'Pelvic radiation is the classic risk factor.'],
  ['rheme', 'mc', 'Most likely bone to have **metastases**?', 'Vertebral column', ['Femur', 'Skull', 'Ribs'], 'The vertebrae are the commonest site; top sources are breast and prostate (osteoblastic).'],
  ['rheme', 'mc', 'Most likely primary tumor with **liver metastases** (as listed)?', 'Lung cancer', ['Colon cancer', 'Breast cancer', 'Pancreatic cancer'], 'Lung per the notes (colon is also very common, via the portal vein).'],
  ['rheme', 'mc', 'Most likely primary tumor with **brain metastases**?', 'Lung cancer', ['Breast cancer', 'Melanoma', 'Renal cell carcinoma'], 'Lung cancer is the commonest source of brain metastases.'],
  ['rheme', 'mc', 'Most likely primary tumor with **lung metastases** (as listed)?', 'Breast cancer', ['Colon cancer', 'Renal cell carcinoma', 'Melanoma'], 'Breast per the notes.'],
  ['rheme', 'mc', 'Most likely primary in a **child with multiple bone metastases**?', 'Neuroblastoma', ['Wilms tumor', 'Osteosarcoma', 'Ewing sarcoma'], 'Neuroblastoma spreads to bone; Wilms to lung.'],

  // ── Infection & Immunity ───────────────────────────────────────────────
  ['rid', 'mx', 'Diabetic with **sinus mucormycosis**: management?', 'Amphotericin B and extensive debridement', ['Voriconazole alone', 'Fluconazole and observation', 'IV vancomycin'], 'Mucor invades vessels; needs ampho B plus surgery.'],
  ['rid', 'mc', 'Most common cause of **community-acquired pneumonia**?', 'Streptococcus pneumoniae', ['Haemophilus influenzae', 'Mycoplasma pneumoniae', 'Staphylococcus aureus'], 'Pneumococcus is the leading cause.'],
  ['rid', 'mc', 'Most common cause of **UTI**?', 'Escherichia coli', ['Staphylococcus saprophyticus', 'Klebsiella pneumoniae', 'Proteus mirabilis'], 'E. coli causes most UTIs.'],
  ['rid', 'cx', 'Most serious complications of **tetanus**?', 'Pneumonia and cardiac arrest', ['Lockjaw', 'Opisthotonos', 'Fractures'], 'Aspiration pneumonia, respiratory failure and autonomic instability kill.'],
  ['rid', 'mc', 'Most common presentation of **superficial dermatophytosis**?', 'Tinea pedis', ['Tinea capitis', 'Tinea corporis', 'Onychomycosis'], 'Tinea pedis; nail or scalp infection needs oral terbinafine or itraconazole.'],
  ['rid', 'mc', 'Most common **STI** in the US?', 'Chlamydia', ['Gonorrhea', 'HPV|HPV is the commonest STI overall; chlamydia is the commonest reportable bacterial one.', 'Trichomonas'], 'Chlamydia is the most commonly reported STI.'],
  ['rid', 'mc', 'Patient from **Hawaii with conjunctivitis** (conjunctival suffusion)?', 'Leptospirosis', ['Adenovirus', 'Dengue fever', 'Toxoplasmosis'], 'Freshwater exposure in Hawaii; severe form is Weil disease.'],
  ['rid', 'mc', 'Most common route of **HIV transmission** in the US?', 'Men who have sex with men', ['Injection drug use', 'Heterosexual contact', 'Vertical transmission'], 'MSM account for most new US infections. HIV-1 is the common serotype.'],
  ['rid', 'mc', 'Likely infection in **HIV with CD4 of 25**?', 'Pneumocystis pneumonia', ['Toxoplasmosis', 'Tuberculosis', 'Kaposi sarcoma'], 'PCP (or systemic candidiasis) per the notes; PCP prophylaxis below 200.'],
  ['rid', 'mc', 'Most common cause of **pneumothorax in HIV**?', 'Pneumocystis pneumonia', ['Tuberculosis', 'Kaposi sarcoma', 'Bacterial pneumonia'], 'PCP causes cysts that can rupture.'],
  ['rid', 'mc', 'Most likely cause of **HIV in a healthcare worker**?', 'Needlestick injury', ['Mucous membrane splash', 'Contact with intact skin', 'Aerosol exposure'], 'Percutaneous injury; start post-exposure prophylaxis promptly.'],
  ['rid', 'mc', 'Most common **neoplasm in HIV**?', 'Kaposi sarcoma', ['Non-Hodgkin lymphoma', 'Cervical cancer', 'Primary CNS lymphoma'], 'HHV-8 driven.'],
  ['rid', 'cx', 'Most common complication of **chronic granulomatous disease**?', 'Pneumonia', ['Skin abscesses', 'Liver abscess', 'Osteomyelitis'], 'Catalase-positive organisms (S. aureus, Aspergillus) cause recurrent pneumonia.'],
  ['rid', 'mc', 'Most common cause of infection in **burn patients**?', 'Pseudomonas aeruginosa', ['Staphylococcus aureus', 'Streptococcus pyogenes', 'Candida albicans'], 'Pseudomonas sepsis.'],

  // ── MSK & Rheum ────────────────────────────────────────────────────────
  ['rmsk', 'mc', 'Most likely presentation of **relapsing polychondritis**?', 'Red, hot, painful ear', ['Saddle nose', 'Hoarseness', 'Polyarthritis'], 'Auricular chondritis sparing the lobe.'],
  ['rmsk', 'rf', '#1 modifiable risk factor for **knee osteoarthritis**?', 'Obesity', ['Running', 'Smoking', 'Low vitamin D'], 'Weight loss reduces knee load and pain.'],
  ['rmsk', 'rf', 'Common risk factor for **osteoporosis**?', 'Low BMI', ['Obesity', 'African ancestry', 'Weight-bearing exercise'], 'Low body weight; also female sex, age, smoking, steroids.'],
  ['rmsk', 'mc', 'Most likely presentation of **myasthenia gravis**?', 'Ptosis', ['Dysphagia', 'Proximal limb weakness', 'Respiratory failure'], 'Ocular symptoms (ptosis, diplopia) are commonest.'],
  ['rmsk', 'rf', 'Two biggest risk factors for **carpal tunnel syndrome**?', 'Pregnancy and rheumatoid arthritis', ['Gout and pseudogout', 'Smoking and alcohol', 'Typing and texting'], 'Also hypothyroidism, diabetes, acromegaly.'],
  ['rmsk', 'mc', 'Most common extra-articular manifestation of **ankylosing spondylitis**?', 'Anterior uveitis', ['Aortic regurgitation', 'Apical pulmonary fibrosis', 'IgA nephropathy'], 'Acute anterior uveitis.'],
  ['rmsk', 'mc', 'Most likely cause of **knee pain under 45** (young woman, pain on stairs and squatting)?', 'Patellofemoral pain syndrome', ['Osgood-Schlatter disease', 'Meniscal tear', 'Osteoarthritis'], 'Anterior knee pain worse with stairs and squatting, quadriceps weakness.'],
  ['rmsk', 'mc', 'Most likely cause of **inferior heel pain**?', 'Plantar fasciitis', ['Achilles tendinitis', 'Calcaneal stress fracture', 'Tarsal tunnel syndrome'], 'Worst with the first steps in the morning.'],
  ['rmsk', 'mc', 'Most common cause of death in **SLE**?', 'Infection early, ischemic heart disease later', ['Lupus nephritis', 'Cerebral lupus', 'Pulmonary hemorrhage'], 'The notes list both: infection from immunosuppression and accelerated atherosclerosis.'],
  ['rmsk', 'cx', 'Organ most likely to develop complications in **lupus**?', 'Kidney', ['Heart', 'Brain', 'Lung'], 'Lupus nephritis; anti-dsDNA correlates with renal disease.'],
  ['rmsk', 'mx', 'Lupus antibody most associated with **kidney disease**?', 'Anti-dsDNA', ['Anti-Smith', 'Antihistone', 'Anti-Ro'], 'Anti-dsDNA tracks with nephritis and disease activity.'],
  ['rmsk', 'mc', 'Most common **cardiac finding in SLE**?', 'Fibrinous pericarditis', ['Libman-Sacks endocarditis', 'Myocarditis', 'Heart block'], 'Pericarditis is the commonest; Libman-Sacks is classic.'],
  ['rmsk', 'mc', 'Most common cause of **drug-induced lupus** (as listed)?', 'Procainamide', ['Hydralazine', 'Isoniazid', 'Minocycline'], 'Procainamide and hydralazine are the classics (antihistone antibodies).'],
  ['rmsk', 'mc', 'Most common presenting complaint in **scleroderma**?', 'Raynaud phenomenon', ['Dysphagia', 'Skin thickening', 'Shortness of breath'], 'Raynaud is usually first; skin is the most involved organ.'],
  ['rmsk', 'mc', 'Most common cause of death in **systemic sclerosis**?', 'Respiratory failure', ['Scleroderma renal crisis', 'Heart failure', 'GI bleeding'], 'Interstitial lung disease and pulmonary hypertension.'],
  ['rmsk', 'mc', 'Most likely presentation of **Paget disease of bone**?', 'Bone pain', ['Hearing loss', 'Pathologic fracture', 'High-output heart failure'], 'Often asymptomatic with raised alkaline phosphatase; when symptomatic, bone pain.'],
  ['rmsk', 'cx', 'Malignancy that may later develop in a **retinoblastoma** survivor?', 'Osteosarcoma', ['Ewing sarcoma', 'Neuroblastoma', 'Medulloblastoma'], 'Germline RB1 loss; leukocoria in childhood, osteosarcoma (often around the knee) later.'],

  // ── Renal & Urology ────────────────────────────────────────────────────
  ['rrenal', 'mc', 'Most common cause of death in **chronic kidney disease**?', 'Cardiovascular disease', ['Infection', 'Hyperkalemia', 'Uremia'], 'Arrhythmia and CVD, then infection.'],
  ['rrenal', 'mc', 'Most common cause of death in **ADPKD**?', 'Cardiovascular disease', ['Ruptured intracranial aneurysm|The most serious extrarenal complication, but not the commonest killer.', 'Renal failure', 'Infection'], 'CVD is the commonest cause of death; berry aneurysm rupture is the most serious extrarenal complication.'],
  ['rrenal', 'rf', '#1 cause of **end-stage renal disease** in the US?', 'Diabetes mellitus', ['Hypertension', 'Glomerulonephritis', 'Polycystic kidney disease'], 'Diabetic nephropathy, then hypertension.'],
  ['rrenal', 'mx', 'Diabetic with **pyelonephritis not responding to antibiotics**: next step?', 'Repeat CT', ['Change antibiotics', 'Renal biopsy', 'Cystoscopy'], 'Look for perinephric abscess or emphysematous pyelonephritis.'],
  ['rrenal', 'cx', 'Most common complication of **systemic amyloidosis**?', 'Renal failure', ['Restrictive cardiomyopathy', 'Carpal tunnel syndrome', 'Macroglossia'], 'Nephrotic syndrome to renal failure. Cardiac amyloid: low-voltage ECG.'],
  ['rrenal', 'mc', 'Most common cause of **nephrotic syndrome in Black adults**?', 'FSGS', ['Membranous nephropathy', 'Minimal change disease', 'Diabetic nephropathy'], 'Caucasian adults: membranous; children: minimal change.'],
  ['rrenal', 'mc', 'Most common cause of **nephrotic syndrome in white adults** (as listed)?', 'Membranous nephropathy', ['FSGS', 'Minimal change disease', 'IgA nephropathy'], 'Anti-PLA2R antibodies.'],
  ['rrenal', 'mc', 'Most common cause of **nephrotic syndrome in children**?', 'Minimal change disease', ['FSGS', 'Membranous nephropathy', 'Poststreptococcal glomerulonephritis'], 'Responds to steroids.'],
  ['rrenal', 'cx', 'Most likely renal complication of **sickle cell disease or trait**?', 'Hematuria', ['Renal medullary carcinoma', 'Nephrotic syndrome', 'Renal artery stenosis'], 'Papillary necrosis gives hematuria (also isosthenuria).'],
  ['rrenal', 'rf', '#1 risk factor for **hyperphosphatemia**?', 'Chronic renal failure', ['Tumor lysis syndrome', 'Hypoparathyroidism', 'Rhabdomyolysis'], 'Reduced phosphate excretion.'],
  ['rrenal', 'cx', 'Most likely renal complication of **aminoglycosides**?', 'Acute tubular necrosis', ['Interstitial nephritis', 'Nephrogenic DI', 'Renal tubular acidosis'], 'Proximal tubule toxicity.'],
  ['rrenal', 'mx', 'Patient on **HCTZ with prolonged QT and U waves**: likely symptom?', 'Muscle weakness and fatigue from hypokalemia', ['Tetany from hypocalcemia', 'Confusion from hyponatremia', 'Gout from hyperuricemia'], 'Thiazides waste potassium.'],
  ['rrenal', 'mc', 'Most common cause of **nephrogenic diabetes insipidus**?', 'Lithium', ['Demeclocycline', 'Hypercalcemia', 'Hypokalemia'], 'Lithium enters principal cells and blocks aquaporin-2.'],
  ['rrenal', 'mc', 'Most likely site of metastasis of **Wilms tumor** and **renal cell carcinoma**?', 'Lungs', ['Bone', 'Liver', 'Brain'], 'Both favor lung (neuroblastoma favors bone).'],
  ['rrenal', 'rf', '#1 risk factor for **renal cell carcinoma** (and **bladder cancer**)?', 'Smoking', ['Obesity', 'Analgesic abuse', 'Aniline dyes'], 'Smoking for both. RCC: EPO (polycythemia), left varicocele, clear cells, renal vein invasion.'],
  ['rrenal', 'rf', '#1 risk factor for **squamous cell bladder cancer in an Egyptian patient**?', 'Schistosoma haematobium', ['Smoking', 'Cyclophosphamide', 'Indwelling catheter'], 'Chronic irritation → squamous metaplasia → SCC with keratin pearls.'],
  ['rrenal', 'px', 'Most important prognostic factor in **renal cell carcinoma**?', 'Renal vein invasion', ['Tumor size', 'Clear cell histology', 'Polycythemia'], 'Spread into the renal vein and IVC.'],
  ['rrenal', 'cx', 'Most likely complication of **von Hippel-Lindau**?', 'Bilateral renal cell carcinoma', ['Pheochromocytoma', 'Retinal hemangioblastoma', 'Pancreatic cysts'], 'VHL (chromosome 3) also gives cerebellar hemangioblastomas that can make EPO.'],
  ['rrenal', 'mc', 'Most common cause of death after **kidney transplant**?', 'Cardiovascular disease', ['Infection', 'Rejection', 'Skin cancer'], 'CVD remains the leading killer.'],
  ['rrenal', 'rf', 'Main risk factors for **stress urinary incontinence**?', 'Age and multiple vaginal deliveries', ['Diabetes', 'Multiple sclerosis', 'Dementia'], 'Diabetes → overflow; MS → urge; cognitive or mobility problems → functional.'],
  ['rrenal', 'cx', 'Most common complication of **upper urinary tract obstruction** (as listed)?', 'Hydronephrosis', ['Renal abscess', 'Urosepsis', 'Renal infarction'], 'Back-pressure dilates the collecting system.'],
  ['rrenal', 'mc', 'Most likely site of obstruction in **nephrolithiasis**?', 'Ureterovesical junction', ['Renal pelvis', 'Pelviureteric junction', 'Urethra'], 'The UVJ is the narrowest point.'],
  ['rrenal', 'cx', 'Most common complication of **BPH**?', 'Obstructive uropathy', ['Prostate cancer', 'Prostatitis', 'Bladder cancer'], 'Urinary retention and back-pressure.'],
  ['rrenal', 'mx', '**Hyponatremia with high urine osmolality**: likely mechanism?', 'Ectopic ADH production', ['Primary polydipsia', 'Diuretic use', 'Adrenal insufficiency'], 'SIADH, classically from small cell lung cancer.'],

  // ── Pregnancy & Newborn ────────────────────────────────────────────────
  ['rob', 'scr', 'Screen every pregnant woman at the **first prenatal visit** for?', 'Syphilis, asymptomatic bacteriuria and HIV', ['Group B strep and gestational diabetes', 'Toxoplasma and CMV', 'Thyroid function and vitamin D'], 'Pyelonephritis in pregnancy: treat, then nitrofurantoin prophylaxis for the rest of pregnancy.'],
  ['rob', 'scr', 'When to give **Rh immunoglobulin**?', 'At 28 weeks and within 72 hours of delivery', ['At the first visit only', 'At 36 weeks only', 'Only if the baby is Rh-negative'], 'Kleihauer-Betke test sets the postpartum dose.'],
  ['rob', 'rf', '#1 risk factor for **postpartum endometritis**?', 'Cesarean delivery', ['Prolonged labor', 'Manual placenta removal', 'Group B strep colonization'], 'Cesarean section is the strongest risk factor.'],
  ['rob', 'rf', '#1 risk factor for **placenta previa**?', 'Prior cesarean delivery', ['Smoking', 'Advanced maternal age', 'Multiple gestation'], 'Uterine scars attract implantation low in the uterus.'],
  ['rob', 'rf', '#1 risk factor for **preeclampsia**?', 'Previous preeclampsia', ['Obesity', 'Chronic hypertension', 'Advanced maternal age'], 'Prior preeclampsia (also nulliparity).'],
  ['rob', 'rf', '#1 risk factor for **uterine inversion**?', 'Prior uterine inversion', ['Fundal placenta', 'Excessive cord traction', 'Macrosomia'], 'Recurrence is the strongest risk.'],
  ['rob', 'rf', '#1 risk factor for **ectopic pregnancy**?', 'Previous ectopic pregnancy', ['Prior PID', 'IUD use', 'IVF'], 'Also smoking (impairs tubal cilia) and prior PID.'],
  ['rob', 'rf', '#1 risk factor for **chorioamnionitis**?', 'Prolonged rupture of membranes', ['Group B strep colonization', 'Multiple vaginal exams', 'Meconium-stained fluid'], 'Ascending infection.'],
  ['rob', 'rf', 'High-yield risk factor for **preterm labor**?', 'Bacterial vaginosis', ['Candida vaginitis', 'Nulliparity', 'Maternal age 25–30'], 'Also prior preterm birth and short cervix.'],
  ['rob', 'rf', '#1 risk factor for **cervical insufficiency**?', 'Cervical conization or LEEP', ['Multiparity', 'Prior cesarean', 'Uterine fibroids'], 'Removing cervical tissue weakens it.'],
  ['rob', 'rf', '#1 risk factor for **fetal macrosomia**?', 'Maternal diabetes', ['Post-term pregnancy', 'Maternal obesity', 'Multiparity'], 'Gestational or pregestational diabetes; macrosomia in turn is the #1 risk factor for shoulder dystocia.'],
  ['rob', 'rf', '#1 risk factor for **shoulder dystocia**?', 'Fetal macrosomia', ['Maternal obesity', 'Post-term pregnancy', 'Prolonged second stage'], 'Big baby, stuck shoulder.'],
  ['rob', 'mc', 'Most common cause of **placental abruption** (as listed)?', 'Trauma or cocaine', ['Placenta previa', 'Short umbilical cord', 'Polyhydramnios'], 'Hypertension is also a major risk factor; cocaine constricts placental vessels.'],
  ['rob', 'mx', 'Contraindication to **combined hormonal contraception**?', 'Hepatic adenoma, smoking over 35, factor V Leiden', ['Iron deficiency anemia', 'Dysmenorrhea', 'Acne'], 'Estrogen raises clot and adenoma risk. Copper IUD is contraindicated in Wilson disease.'],
  ['rob', 'rf', 'Risk factor for **Asherman syndrome**?', 'Uterine curettage', ['Cesarean delivery', 'Endometriosis', 'PCOS'], 'Intrauterine adhesions after D&C.'],
  ['rob', 'cx', 'Most common pregnancy complication with **antiphospholipid antibodies**?', 'Recurrent spontaneous abortion', ['Preeclampsia', 'Placental abruption', 'Stillbirth'], 'Placental thrombosis; prolonged PTT. Treat with heparin and aspirin.'],
  ['rob', 'cx', 'Most common complication in the **first 20 weeks of pregnancy**?', 'Spontaneous abortion', ['Ectopic pregnancy', 'Hyperemesis gravidarum', 'Molar pregnancy'], 'About 15–20% of recognized pregnancies.'],
  ['rob', 'mc', 'Most common **ovarian mass in pregnancy**?', 'Corpus luteum cyst', ['Dermoid cyst', 'Theca lutein cyst', 'Serous cystadenoma'], 'Usually resolves by the second trimester.'],
  ['rob', 'mx', 'Mechanism of **insulin resistance in pregnancy**?', 'Human placental lactogen', ['Progesterone', 'Estrogen', 'Cortisol'], 'hPL (human chorionic somatomammotropin) antagonizes insulin.'],
  ['rob', 'cx', 'Most common complication in the first hours of life in a **baby of a diabetic mother**?', 'Hypoglycemia', ['Respiratory distress syndrome', 'Hypocalcemia', 'Polycythemia'], 'Fetal islet cell hyperplasia keeps insulin high after the maternal glucose supply ends.'],
  ['rob', 'mc', 'Most common cause of death from **1 month to 1 year**?', 'SIDS', ['Congenital anomalies', 'Infections', 'Accidents'], 'Sudden infant death syndrome.'],
  ['rob', 'rf', '#1 risk factor for **SIDS** (as listed)?', 'Passive smoking', ['Prone sleeping', 'Prematurity', 'Bed sharing'], 'Per the notes: smoking > prematurity > prone sleeping. Back to sleep.'],

  // ── Reproductive ───────────────────────────────────────────────────────
  ['rrepro', 'rf', '#1 risk factor for **breast cancer**?', 'Age', ['Family history', 'BRCA mutation', 'Nulliparity'], 'Age, then estrogen exposure. Age is also #1 for prostate cancer.'],
  ['rrepro', 'scr', 'USPSTF **breast cancer screening** (as listed)?', 'Mammography every 2 years from 50 to 75', ['Mammography yearly from 30', 'Breast MRI every 3 years', 'Clinical breast exam only'], 'Per the notes (others start yearly at 40; USPSTF now says every 2 years from 40).'],
  ['rrepro', 'mc', 'Most likely first presentation of **cervical cancer**?', 'Abnormal vaginal bleeding', ['Pelvic pain', 'Vaginal discharge', 'Leg swelling'], 'Classically postcoital bleeding.'],
  ['rrepro', 'rf', '#1 risk factor for **cervical cancer**?', 'HPV', ['Smoking', 'Multiple partners', 'HIV'], 'HPV 16 and 18.'],
  ['rrepro', 'scr', '**Cervical cancer screening** from 30 to 65?', 'Pap with HPV co-testing every 5 years', ['Pap every year', 'HPV alone every 10 years', 'Pap every 3 years from first intercourse'], 'Ages 21–29: Pap every 3 years regardless of sexual activity.'],
  ['rrepro', 'mc', 'Most common cause of death in **cervical cancer**?', 'Renal failure', ['Hemorrhage', 'Sepsis', 'Liver metastases'], 'Local invasion obstructs the ureters.'],
  ['rrepro', 'rf', '#1 risk factor for **endometrial cancer**?', 'Unopposed estrogen', ['Oral contraceptive use', 'Smoking', 'Multiparity'], 'Via endometrial hyperplasia (obesity, PCOS, tamoxifen, nulliparity).'],
  ['rrepro', 'rf', '#1 risk factor for **ovarian cancer** (as listed)?', 'Family history of ovarian cancer', ['Oral contraceptive use|OCPs are protective.', 'Multiparity', 'Tubal ligation'], 'Including BRCA mutations.'],
  ['rrepro', 'mx', 'Mechanism behind **endometriosis**?', 'Retrograde menstruation', ['Coelomic metaplasia', 'Lymphatic spread', 'Hormonal excess'], 'Endometrial tissue flows back through the tubes.'],
  ['rrepro', 'rf', '#1 risk factor for **female infertility** (and ectopic pregnancy)?', 'Pelvic inflammatory disease', ['Endometriosis', 'PCOS', 'Uterine fibroids'], 'Tubal scarring after PID.'],
  ['rrepro', 'mx', 'Of the three main causes of **vaginitis**, the sexually transmitted one?', 'Trichomonas', ['Bacterial vaginosis', 'Candida', 'Gardnerella'], 'Treat both partners with metronidazole.'],
  ['rrepro', 'mc', 'Most common cause of **impotence over 50**?', 'Vascular insufficiency', ['Psychogenic', 'Low testosterone', 'Neuropathy'], 'Atherosclerosis; an intact cremasteric reflex shows sacral input works.'],
  ['rrepro', 'cx', 'Most common complication of **cleft lip and palate**?', 'Chronic otitis media and speech problems', ['Aspiration pneumonia', 'Failure to thrive', 'Dental caries'], 'Eustachian tube dysfunction.'],
  ['rrepro', 'mx', '**Tall, infertile man with small testes** (Klinefelter): mechanism?', 'Meiotic nondisjunction', ['Point mutation', 'Translocation', 'Imprinting defect'], '47,XXY: seminiferous tubule dysgenesis.'],

  // ── Neuro & Psych ──────────────────────────────────────────────────────
  ['rneuro', 'rf', '#1 risk factor for **suicide**?', 'Prior suicide attempt', ['Depression', 'Male sex', 'Substance use'], 'A previous attempt is the strongest predictor.'],
  ['rneuro', 'cx', 'Most serious complication of **raised intracranial pressure**?', 'Brain herniation', ['Seizures', 'Papilledema', 'Hydrocephalus'], 'Cushing reflex: bradycardia, hypertension, irregular breathing.'],
  ['rneuro', 'rf', '#1 risk factor for **intracerebral hemorrhage**?', 'Hypertension', ['Amyloid angiopathy', 'Anticoagulation', 'AV malformation'], 'Charcot-Bouchard microaneurysms in deep penetrating arteries.'],
  ['rneuro', 'mc', 'Most common cause of **rapidly progressive dementia**?', 'Creutzfeldt-Jakob disease', ['Alzheimer disease', 'Vascular dementia', 'Normal pressure hydrocephalus'], 'Prions; myoclonus and periodic sharp waves on EEG.'],
  ['rneuro', 'rf', '#1 cause of **peripheral neuropathy** in the US?', 'Diabetes mellitus', ['Alcohol', 'Vitamin B12 deficiency', 'Hypothyroidism'], 'Stocking-glove sensory loss.'],
  ['rneuro', 'mc', 'Most common cause of **noncommunicating hydrocephalus in a neonate**?', 'Aqueductal stenosis', ['Dandy-Walker malformation', 'Arnold-Chiari malformation', 'Intraventricular hemorrhage'], 'Stenosis of the cerebral aqueduct of Sylvius.'],
  ['rneuro', 'mx', 'Most likely route of **CNS infection**?', 'Hematogenous spread', ['Direct extension from sinuses', 'Retrograde axonal transport', 'Trauma'], 'Blood-borne seeding.'],
  ['rneuro', 'rf', '#1 risk factor for **optic neuritis**?', 'Multiple sclerosis', ['Diabetes', 'Giant cell arteritis', 'Syphilis'], 'Often the first MS presentation.'],
  ['rneuro', 'mc', 'Most common cause of **blindness in HIV**?', 'CMV retinitis', ['Toxoplasma chorioretinitis', 'Herpes zoster ophthalmicus', 'Cryptococcal meningitis'], 'CD4 under 50; "pizza pie" retina.'],
  ['rneuro', 'scr', 'Screening needed in **neurofibromatosis type 1**?', 'Optic nerve gliomas', ['Hearing loss', 'Renal cell carcinoma', 'Medullary thyroid cancer'], 'NF2: regular hearing screens and annual brain MRI from about 10 years old.'],
  ['rneuro', 'cx', 'Common complications of **Sturge-Weber syndrome**?', 'Seizures and developmental delay', ['Hearing loss', 'Renal cysts', 'Optic glioma'], 'Leptomeningeal angiomas with a port-wine stain.'],
  ['rneuro', 'mx', 'Most likely cause of **status epilepticus** in a known epileptic?', 'Low antiepileptic drug levels', ['Brain tumor', 'Alcohol withdrawal', 'Hypoglycemia'], 'Non-adherence or subtherapeutic levels.'],
  ['rneuro', 'rf', '#1 cause of **fasting hypoglycemia** in the US?', 'Alcoholism', ['Insulinoma', 'Adrenal insufficiency', 'Sulfonylurea abuse'], 'High NADH blocks gluconeogenesis.'],
  ['rneuro', 'px', '**Glasgow Coma Scale** cut-off for severe TBI?', 'GCS 8 or less', ['GCS 12 or less', 'GCS 10 or less', 'GCS 6 or less'], 'Mild ≥13, moderate 9–12, severe ≤8. Give TXA within 3 hours; never steroids.'],
  ['rneuro', 'mc', 'Most common **cognitive impairment after TBI**?', 'Memory loss', ['Aphasia', 'Apraxia', 'Neglect'], 'Anterior temporal and orbitofrontal cortex are most vulnerable.'],
  ['rneuro', 'mx', 'Treatment for **PTSD nightmares**?', 'Prazosin', ['Benzodiazepines|Avoid in PTSD, especially in veterans.', 'Zolpidem', 'Debriefing'], 'First-line PTSD: trauma-focused CBT and SSRIs/venlafaxine.'],
  ['rneuro', 'rf', 'Biggest risk factor for **PTSD among service members**?', 'Military sexual trauma', ['Combat exposure', 'Traumatic brain injury', 'Prior depression'], 'PTSD: small hippocampus, low urinary cortisol, high catecholamines.'],

  // ── Hospital & Elderly ─────────────────────────────────────────────────
  ['rhosp', 'mc', 'Most common **anterior mediastinal mass**?', 'Thymoma', ['Lymphadenopathy', 'Neurogenic tumor', 'Teratoma'], 'Middle: lymphadenopathy; posterior: neurogenic tumor (schwannoma).'],
  ['rhosp', 'mc', 'Most common cause of death from **age 1 to 44**?', 'Motor vehicle accidents', ['Cancer', 'Suicide', 'Homicide'], 'Unintentional injury.'],
  ['rhosp', 'mc', 'Most common cause of death in the **ICU**?', 'Septic shock', ['Cardiogenic shock', 'ARDS', 'Pulmonary embolism'], 'Sepsis.'],
  ['rhosp', 'mc', 'Most likely source of **sepsis in a hospitalized patient**?', 'Indwelling catheter', ['Pneumonia', 'Surgical wound', 'C. difficile colitis'], 'Lines and Foleys (E. coli is a common organism).'],
  ['rhosp', 'mx', 'Mechanism of **weight gain in hospitalized patients**?', 'Increased total body sodium', ['Increased fat mass', 'Decreased oncotic pressure', 'Increased capillary permeability'], 'IV fluids raise sodium and volume.'],
  ['rhosp', 'rf', '#1 risk factor for **pressure ulcers**?', 'Sustained pressure on capillaries', ['Malnutrition', 'Diabetes', 'Incontinence'], 'Reposition, air beds; stage 1 non-blanchable redness to stage 4 bone or tendon.'],
  ['rhosp', 'mc', 'Most likely admitting diagnosis in **patients over 65** in the US?', 'Heart failure', ['Pneumonia', 'Hip fracture', 'Stroke'], 'CHF is the top cause of admission in older adults.'],
  ['rhosp', 'mc', 'Hospitalized patient with **"bones, groans, psychiatric overtones"**: cause?', 'Malignancy', ['Primary hyperparathyroidism', 'Vitamin D toxicity', 'Milk-alkali syndrome'], 'Inpatient hypercalcemia is usually cancer; outpatient is usually hyperparathyroidism.'],
  ['rhosp', 'mc', 'Most common **valve disease in the elderly**?', 'Aortic stenosis', ['Mitral regurgitation', 'Aortic regurgitation', 'Mitral stenosis'], 'Calcific degeneration.'],
  ['rhosp', 'mc', 'Most common cause of **blindness in the elderly**?', 'Macular degeneration', ['Glaucoma', 'Cataracts', 'Diabetic retinopathy'], 'Age-related macular degeneration.'],
  ['rhosp', 'mc', 'Most common cause of **hearing loss in the elderly**?', 'Presbycusis', ['Otosclerosis', 'Cerumen impaction', 'Acoustic neuroma'], 'High-frequency loss first.'],
  ['rhosp', 'mx', 'Antidepressant of choice in the **elderly**?', 'SSRI', ['TCA|Anticholinergic and cardiac side effects in the elderly.', 'MAO inhibitor', 'Benzodiazepine'], 'Screen with two questions: low mood and loss of interest in the past 2 weeks.'],
  ['rhosp', 'mx', 'Interventions that **reduce falls** in the elderly?', 'Exercise, physical therapy and vitamin D', ['Hip protectors alone', 'Bed rest', 'Benzodiazepines for sleep'], 'Get Up and Go test: normal about 10 seconds, abnormal over 20.'],
  ['rhosp', 'mx', 'First-line treatment for **urge incontinence**?', 'Bladder training', ['Oxybutynin', 'Sling procedure', 'Self-catheterization'], 'Stress: Kegel exercises, sling; overflow: self-catheterization; functional: caregiver help.'],
  ['rhosp', 'mx', '**Surrogate decision maker** order?', 'Spouse, adult children, parents, siblings', ['Adult children, spouse, parents, siblings', 'Parents, spouse, adult children', 'The physician decides'], 'A health care proxy (durable power of attorney for health care) overrides this.'],

  // ── Teratogens ─────────────────────────────────────────────────────────
  ['rterat', 'mx', 'Acne drug causing **craniofacial and limb defects** (HOX genes)?', 'Isotretinoin', ['Doxycycline', 'Spironolactone', 'Topical tretinoin'], 'Requires two forms of contraception.'],
  ['rterat', 'mx', 'Diabetes-related drug **never** to give in pregnancy?', 'Statins', ['Insulin', 'Metformin', 'Labetalol'], 'HMG-CoA reductase inhibitors block fetal cholesterol synthesis.'],
  ['rterat', 'mx', 'Migraine drug that causes **placental vasoconstriction and IUGR**?', 'Ergotamine', ['Sumatriptan', 'Propranolol', 'Acetaminophen'], 'Ergots can also trigger uterine contractions.'],
  ['rterat', 'mx', 'Anticoagulant to avoid in a **pregnant woman with a prosthetic valve**?', 'Warfarin', ['Low-molecular-weight heparin', 'Unfractionated heparin', 'Aspirin'], 'Fetal bone defects and hemorrhage; heparin is safe.'],
  ['rterat', 'mx', 'Endometriosis drug causing **virilization of a female fetus**?', 'Danazol', ['Leuprolide', 'Oral contraceptives', 'NSAIDs'], 'A pro-androgen.'],
  ['rterat', 'mx', 'RA drug to stop before pregnancy (**abortion, neural tube defects**)?', 'Methotrexate', ['Hydroxychloroquine', 'Sulfasalazine', 'Prednisone'], 'Dihydrofolate reductase inhibitor.'],
  ['rterat', 'mx', 'Newborn with **VSD, smooth philtrum, microcephaly**?', 'Fetal alcohol syndrome', ['Down syndrome', 'Congenital rubella', 'Cocaine exposure'], 'The commonest preventable cause of intellectual disability.'],
  ['rterat', 'mx', 'Third-trimester **painful bleeding in a cocaine user**?', 'Placental abruption', ['Placenta previa', 'Vasa previa', 'Uterine rupture'], 'Vasoconstriction; asymmetric IUGR.'],
  ['rterat', 'mx', 'Antihypertensives causing **renal agenesis and oligohydramnios**?', 'ACE inhibitors and ARBs', ['Labetalol', 'Nifedipine', 'Methyldopa'], 'Avoid in pregnancy.'],
  ['rterat', 'mx', 'GPA drug causing **renal agenesis, cleft palate, absent digits**?', 'Cyclophosphamide', ['Rituximab', 'Azathioprine', 'Prednisone'], 'Alkylating agent; no chemotherapy in pregnancy.'],
  ['rterat', 'mx', 'Old UTI drug causing **congenital deafness**?', 'Aminoglycosides', ['Nitrofurantoin', 'Cephalexin', 'Amoxicillin'], 'CN VIII toxicity; language delay suggests hearing loss.'],
  ['rterat', 'mx', 'Antiepileptic causing **neural tube defects**?', 'Valproic acid', ['Lamotrigine', 'Levetiracetam', 'Phenobarbital'], 'Lamotrigine is safe. If seizures return off a drug, restart it (switch if valproate).'],
  ['rterat', 'mx', 'Recurrent miscarriage with a **T-shaped uterus**: in-utero exposure?', 'Diethylstilbestrol', ['Danazol', 'Thalidomide', 'Misoprostol'], 'DES also causes clear cell adenocarcinoma of the vagina.'],
  ['rterat', 'mx', 'Antibiotic causing **tooth discoloration and bone problems**?', 'Tetracyclines', ['Amoxicillin', 'Azithromycin', 'Cephalexin'], 'Chelate calcium; exception: everyone gets doxycycline for Rocky Mountain spotted fever.'],
  ['rterat', 'mx', 'Newborn with **gray skin and circulatory collapse**?', 'Chloramphenicol', ['Ceftriaxone', 'Gentamicin', 'Vancomycin'], 'Gray baby syndrome: immature glucuronidation.'],
  ['rterat', 'mx', 'Drug treating **toxoplasmosis in pregnancy**?', 'Spiramycin', ['Pyrimethamine-sulfadiazine', 'TMP-SMX', 'Doxycycline'], 'Folate antagonists are avoided early in pregnancy.'],
  ['rterat', 'mx', 'Newborn with **phocomelia** (flipper limbs)?', 'Thalidomide', ['Isotretinoin', 'Warfarin', 'Lithium'], 'Limb bud defects.'],
  ['rterat', 'mx', 'Graves drugs causing **aplasia cutis**?', 'Methimazole', ['Propylthiouracil|PTU is preferred in the first trimester for this reason.', 'Levothyroxine', 'Propranolol'], 'Per the notes both are listed; methimazole is the classic cause.'],
  ['rterat', 'mx', 'SSRI to avoid in pregnancy (**pulmonary hypertension in the newborn**)?', 'Paroxetine', ['Sertraline', 'Fluoxetine', 'Citalopram'], 'Paroxetine is also linked to cardiac defects.'],
  ['rterat', 'mx', 'Mood stabilizer causing **Ebstein anomaly**?', 'Lithium', ['Valproic acid', 'Carbamazepine', 'Lamotrigine'], 'Atrialization of the right ventricle.'],
  ['rterat', 'cx', 'Fetal problems in **maternal diabetes**?', 'Caudal regression, transposition, VSD, neonatal RDS', ['Ebstein anomaly', 'Phocomelia', 'Gray baby syndrome'], 'Fetal hyperinsulinemia blocks surfactant; also hypoglycemia, hypocalcemia, small left colon.'],
  ['rterat', 'mx', 'Only **live vaccine given to infants**?', 'Rotavirus', ['MMR', 'Varicella', 'Intranasal influenza'], 'No live vaccines in pregnancy or under 1 year except rotavirus.'],
  ['rterat', 'mx', 'Newborn of a **mother with active hepatitis B**?', 'Hepatitis B immunoglobulin and vaccine', ['Vaccine alone at 2 months', 'Lamivudine', 'No treatment until tested'], 'Within 12 hours; HIV-exposed newborns get zidovudine.'],

  // ── Military & Travel ──────────────────────────────────────────────────
  ['rmil', 'mc', 'Most likely presentation of **anthrax in military personnel**?', 'Cutaneous anthrax', ['Inhalational anthrax', 'GI anthrax', 'Injection anthrax'], 'Painless black eschar. Inhalational: widened mediastinum, hemorrhagic mediastinitis; doxycycline or ciprofloxacin.'],
  ['rmil', 'mc', 'Soldier back from Afghanistan with a **painless purplish ulcerating papule** on the arm?', 'Cutaneous leishmaniasis', ['Cutaneous anthrax', 'Sporotrichosis', 'Ecthyma'], 'Sandfly; skin biopsy; amphotericin B or paromomycin.'],
  ['rmil', 'mc', 'Most common cause of **diarrhea in the military**?', 'Norovirus', ['Enterotoxigenic E. coli', 'Giardia', 'Campylobacter'], 'Close quarters.'],
  ['rmil', 'mx', 'Service member back from **Egypt with hematuria**?', 'Schistosoma haematobium', ['Schistosoma mansoni|Portal hypertension, not hematuria.', 'Leishmania donovani', 'Wuchereria bancrofti'], 'Praziquantel.'],
  ['rmil', 'mx', 'Peacekeeper in Africa with **bleeding and contact with wild animals or bodies**?', 'Ebola or Marburg virus', ['Dengue fever', 'Yellow fever', 'Lassa fever'], 'Spread by body fluids and fomites; no specific treatment.'],
  ['rmil', 'mx', 'Exposure to **deer mice** in the Southwest, fever and **bilateral interstitial edema**?', 'Hantavirus', ['Plague', 'Tularemia', 'Leptospirosis'], 'Hantavirus pulmonary syndrome; supportive care.'],
  ['rmil', 'mx', 'Unpasteurized milk, **undulant fever and profuse sweating**?', 'Brucellosis', ['Q fever', 'Listeriosis', 'Tuberculosis'], 'Doxycycline plus rifampin.'],
  ['rmil', 'mx', 'Cattle or sheep birthing, **pneumonia** and culture-negative endocarditis?', 'Q fever (Coxiella burnetii)', ['Brucellosis', 'Anthrax', 'Leptospirosis'], 'Pneumonia sets Q fever apart from brucellosis.'],
  ['rmil', 'mx', 'Contact with dogs, cats or pigs and **bloody diarrhea**, later Guillain-Barré?', 'Campylobacter jejuni', ['Salmonella', 'Shigella', 'Yersinia'], 'Also linked to reactive arthritis.'],
  ['rmil', 'mx', 'Fever, weight loss, pancytopenia, **hepatosplenomegaly and dark skin**?', 'Visceral leishmaniasis', ['Malaria', 'Typhoid fever', 'Schistosomiasis'], 'Kala-azar (L. donovani); amastigotes on biopsy; sodium stibogluconate or amphotericin B.'],
  ['rmil', 'mx', '**Achalasia, megacolon and dilated cardiomyopathy** after travel to South America?', 'Chagas disease', ['Leishmaniasis', 'Schistosomiasis', 'Toxoplasmosis'], 'Reduviid bug; Romaña sign; nifurtimox or benznidazole.'],
  ['rmil', 'mx', 'Fever, rash, bone-breaking myalgias, **bleeding and positive tourniquet test**?', 'Dengue hemorrhagic fever', ['Chikungunya|Same picture without the bleeding.', 'Zika virus', 'Yellow fever'], 'Aedes mosquito; increased capillary permeability.'],
  ['rmil', 'mx', 'Newborn with **microcephaly and intracranial calcifications** after travel?', 'Zika virus', ['Dengue', 'Chikungunya', 'Yellow fever'], 'Aedes mosquito; sexual transmission too.'],
  ['rmil', 'mx', 'Prophylaxis for travel to an area with **leptospirosis**?', 'Doxycycline', ['Ciprofloxacin', 'Atovaquone-proguanil', 'Amoxicillin'], 'Doxycycline also treats it.'],
  ['rmil', 'mx', 'Before **primaquine** for P. vivax or ovale, check for?', 'G6PD deficiency', ['QT prolongation', 'Pregnancy only', 'Liver function'], 'Primaquine clears hypnozoites but causes hemolysis in G6PD deficiency.'],
  ['rmil', 'mx', 'Close contacts in a **meningococcal outbreak**?', 'Rifampin prophylaxis', ['Meningococcal vaccine only', 'No treatment', 'IV ceftriaxone for 10 days'], 'Treat cases with ceftriaxone; contacts get rifampin (or cipro or ceftriaxone).'],
];

// A stable number per string: the same card always gets the same order.
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const plain = (s) => s.replace(/\*\*/g, '');
const firstBold = (s) => (s.match(/\*\*(.+?)\*\*/) || [])[1];
// The recall card's prompt (shown before the answer is tapped): the question
// itself when it is short, else the kind of fact and its key words.
function recallKey(s, kind) {
  const q = plain(s).replace(/\?$/, '').replace(/:/g, ' —');
  return q.length <= 70 ? q : `${KINDS[kind].name} · ${firstBold(s).replace(/:/g, ' —')}`;
}

// The first card whose answer is a given name (for "That is the classic answer for: …").
const ANSWER_OF = new Map();
ROWS.forEach(([, , s, a]) => { if (!ANSWER_OF.has(a)) ANSWER_OF.set(a, plain(s)); });

function whyNot(name, row) {
  const [, , s] = row;
  const elsewhere = ANSWER_OF.get(name);
  if (elsewhere && elsewhere !== plain(s)) return `That is the classic answer for: ${elsewhere}`;
  return null; // no filler line: the verdict already shows the answer
}

const SUBJ_OF = Object.fromEntries(RISK_SUBJECTS.map(s => [s.id, s]));
const counters = {};

export const RISK_CASES = ROWS.map((row) => {
  const [subj, kind, s, a, ds, note] = row;
  counters[subj] = (counters[subj] || 0) + 1;
  const id = `rf_${subj.slice(1)}_${counters[subj]}`;
  const wrong = Object.fromEntries(ds.map((d) => {
    const [name, why] = d.split('|');
    return [name, why || whyNot(name, row)];
  }));
  const key = firstBold(s);
  return {
    id,
    chapter: `rf-${subj}-${kind}`,
    tag: KINDS[kind].name,
    ask: 'Best answer?',
    s,
    w: key ? { [key]: note.split('. ')[0].replace(/\.?$/, '.') } : {},
    a,
    wrong,
    x: note,
    hy: [`${recallKey(s, kind)}: ${a}`],
  };
});

/** Per subject: its cards and wards (the kinds of fact it has). */
export const RISK_DATA = Object.fromEntries(RISK_SUBJECTS.map(({ id: subj }) => {
  const cases = RISK_CASES.filter(c => c.chapter.startsWith(`rf-${subj}-`));
  const kinds = Object.keys(KINDS).filter(k => cases.some(c => c.chapter === `rf-${subj}-${k}`));
  return [subj, {
    cases,
    chapters: kinds.map(k => ({ id: `rf-${subj}-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `${SUBJ_OF[subj].name}: ${KINDS[k].name.toLowerCase()}` })),
  }];
}));

// "All systems · mixed": every card in one shuffled pool across all systems. Its wards are
// the kinds of fact across every system (copies of the cards filed under
// rf-all-<kind>; ids unchanged, so progress and ratings are shared with the
// system-by-system view). Added after RISK_DATA is built so it is not a system itself.
{
  const kindOf = (c) => Object.keys(KINDS).find(k => c.chapter.endsWith(`-${k}`));
  const kinds = Object.keys(KINDS).filter(k => RISK_CASES.some(c => kindOf(c) === k));
  RISK_DATA.all = {
    cases: RISK_CASES.map(c => ({ ...c, chapter: `rf-all-${kindOf(c)}` })),
    chapters: kinds.map(k => ({ id: `rf-all-${k}`, name: KINDS[k].name, icon: KINDS[k].icon, tint: KINDS[k].tint, blurb: `All systems · mixed: ${KINDS[k].name.toLowerCase()}` })),
  };
  RISK_SUBJECTS.unshift({ id: 'all', name: 'All systems · mixed', icon: '🎲', open: true });
}


export const RISK_BY_ID = Object.fromEntries(RISK_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const RISK_CHAPTERS = Object.values(RISK_DATA).flatMap(d => d.chapters);
