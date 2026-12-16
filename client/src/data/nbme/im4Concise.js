import original from './im4.js';
import { conciseOf } from './concise.js';

// Internal Medicine CMS Form 4 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-im4-1': {
    stem: "A 42-year-old man has a year of {{greasy, yellowish scaling of the scalp, hairline and behind the ears||Sebaceous-rich areas.}} with mild itch and no hair loss.",
    explain: ["Seborrheic dermatitis is linked to Malassezia yeast and favours the scalp, eyebrows, nasolabial folds and ears. Psoriasis gives sharply demarcated silvery plaques on extensor surfaces."],
    takeaway: "Treat with ketoconazole or selenium shampoo; low-potency steroid for flares.",
  },
  'cms-im4-2': {
    stem: "A 24-year-old man's tinea cruris cleared on clotrimazole but recurred. Exam shows the groin rash and {{a similar KOH-positive rash on the left instep||A second fungal reservoir.}}.",
    explain: ["Untreated tinea pedis keeps reseeding the groin (often via towels or socks pulled up over the feet). Treat both sites at the same time."],
    takeaway: "Treat the feet when treating tinea cruris; put socks on before underwear.",
  },
  'cms-im4-3': {
    stem: "A 30-year-old man has deltoid-area shoulder pain {{on reaching overhead, at night, and with resisted abduction||Impingement of the rotator cuff.}}.",
    explain: ["The supraspinatus initiates abduction and is impinged under the acromion; pain refers to the deltoid region. Painful arc and empty-can test are positive."],
    takeaway: "Rotator cuff tendinopathy: NSAIDs, physical therapy, ± subacromial steroid.",
  },
  'cms-im4-4': {
    stem: "A 72-year-old with long well-controlled hypertension now has BP 210/114 mm Hg and {{a carotid bruit||Diffuse atherosclerosis.}}. Labs are normal.",
    explain: ["New or abruptly worsening hypertension after age 55 in an atherosclerotic patient suggests renovascular disease. An abdominal bruit or creatinine rise on an ACE inhibitor also supports it."],
    takeaway: "Screen with duplex ultrasonography or CT/MR angiography of the renal arteries.",
  },
  'cms-im4-5': {
    stem: "A 57-year-old with stage IV lung cancer recovers from pneumonia and {{chooses to stop chemotherapy and be DNR||Goals shift to comfort.}}.",
    explain: ["Hospice suits patients with a prognosis under 6 months who choose comfort-focused care; it can be delivered at home. She is ready for discharge."],
    takeaway: "Hospice requires forgoing curative treatment, not DNR status itself.",
  },
  'cms-im4-6': {
    stem: "A bedbound 87-year-old has a grade 3 trochanteric pressure ulcer with {{an overlying eschar||Necrotic tissue.}}.",
    explain: ["Necrotic tissue harbours bacteria and prevents granulation; sharp debridement comes before dressings. A heel eschar that is dry and stable is the exception."],
    takeaway: "Pressure ulcers: offload, debride necrosis, keep the wound moist, optimize nutrition.",
  },
  'cms-im4-7': {
    stem: "A 42-year-old on hydrochlorothiazide and lisinopril still has BP 160/98 mm Hg. {{Urine protein is 1+||Early hypertensive kidney damage.}}. Labs are shown.",
    explain: ["Lowering blood pressure, with an ACE inhibitor in proteinuria, best protects the kidney. Titrate lisinopril up before adding other drugs."],
    takeaway: "Proteinuric hypertension: aim for BP below 130/80 with maximal ACE inhibitor or ARB.",
  },
  'cms-im4-8': {
    stem: "A comatose 55-year-old after CABG has {{wide QRS at 170/min with an atrial rate of 110/min||AV dissociation: ventricular tachycardia.}}.",
    explain: ["Unstable VT (here unconscious) needs immediate synchronized cardioversion, or defibrillation if pulseless. Verapamil in VT can cause collapse."],
    takeaway: "Unstable tachycardia of any kind = electricity first.",
  },
  'cms-im4-9': {
    stem: "A 32-year-old nondrinker has a {{third bout of pancreatitis||Recurrent idiopathic: look for a duct cause.}} with a normal gallbladder. Labs and CT are shown.",
    explain: ["Recurrent pancreatitis without alcohol or gallstones suggests microlithiasis, sphincter dysfunction, pancreas divisum or a tumour. ERCP shows the ducts and allows treatment."],
    takeaway: "Also check triglycerides and calcium in unexplained pancreatitis.",
  },
  'cms-im4-10': {
    stem: "A 27-year-old with childhood diarrhea has weight loss and steatorrhea; {{D-xylose absorption is low||Mucosal, not pancreatic, malabsorption.}}.",
    explain: ["D-xylose needs no pancreatic enzymes, so a low level means mucosal disease. Celiac disease causes villous atrophy; childhood symptoms can remit and return."],
    takeaway: "Celiac: anti-tTG IgA, then duodenal biopsy; gluten-free diet.",
  },
  'cms-im4-11': {
    stem: "A 77-year-old has AF, weight loss, low TSH and high T4; ¹³¹I shows {{one hot nodule with the rest of the gland suppressed||Toxic adenoma.}}.",
    explain: ["A toxic adenoma makes thyroid hormone independent of TSH (often a TSH-receptor gain-of-function mutation). The suppressed normal tissue does not take up iodine."],
    takeaway: "Treat with radioactive iodine or lobectomy.",
  },
  'cms-im4-12': {
    stem: "A constipated 72-year-old has fever, bloody stools and {{left lower quadrant tenderness||Sigmoid colon.}}.",
    explain: ["Diverticulitis typically affects the sigmoid in older adults and causes fever and LLQ pain. Confirm with CT; avoid colonoscopy acutely."],
    takeaway: "Colonoscopy 6–8 weeks after recovery to exclude cancer.",
  },
  'cms-im4-13': {
    stem: "A diver {{ascends rapidly from 70 feet||Barotrauma.}} and has chest pain, dyspnea and left hyperresonance with absent breath sounds.",
    explain: ["Expanding gas on fast ascent ruptures alveoli, causing pneumothorax or air embolism. The trachea is midline, so a chest x-ray can confirm before decompression."],
    takeaway: "Tension signs (tracheal shift, hypotension) need needle decompression without imaging.",
  },
  'cms-im4-14': {
    stem: "A man with COPD on home oxygen gets {{100% oxygen by face mask||Removes hypoxic drive and worsens V/Q mismatch.}} and becomes drowsy with shallow breaths.",
    explain: ["High FiO2 in CO2 retainers raises PaCO2 (Haldane effect, loss of hypoxic vasoconstriction, reduced drive). CO2 narcosis causes somnolence."],
    takeaway: "Target SpO2 88–92% in COPD; consider BiPAP for hypercapnia.",
  },
  'cms-im4-15': {
    stem: "A 47-year-old with type 2 diabetes on metformin has {{urine protein 180 mg/24 h||Diabetic nephropathy.}} and BP 130/82 mm Hg. Labs are shown.",
    explain: ["ACE inhibitors and ARBs lower glomerular pressure and slow nephropathy beyond their BP effect. Very tight A1c (<6%) raises hypoglycemia and mortality."],
    takeaway: "SGLT2 inhibitors also slow diabetic kidney disease.",
  },
  'cms-im4-16': {
    stem: "A 20-year-old has a soft systolic murmur at the left third interspace and {{a fixed split S2||Equal RV filling in both phases.}}.",
    explain: ["An ASD shunts left to right; extra flow across the pulmonic valve makes the murmur and delays P2 regardless of breathing."],
    takeaway: "Untreated large ASD can cause RV overload and paradoxical emboli.",
  },
  'cms-im4-17': {
    stem: "A hypertensive 52-year-old has {{tearing neck-to-back pain||Aortic dissection.}}, BP 190/110 mm Hg and a widened mediastinum.",
    explain: ["IV β-blockade lowers heart rate and dP/dt, reducing shear on the aortic wall. A vasodilator such as nitroprusside is added only after β-blockade to avoid reflex tachycardia."],
    takeaway: "Target heart rate under 60 and systolic BP 100–120.",
  },
  'cms-im4-18': {
    stem: "A man with {{squamous cell lung cancer||PTHrP.}} has confusion, constipation and calcium 15.2 mg/dL. Saline is running. Labs are shown.",
    explain: ["PTHrP raises calcium and lowers phosphate. After volume repletion, IV bisphosphonates (pamidronate, zoledronate) inhibit osteoclasts; calcitonin acts faster but briefly."],
    takeaway: "Severe hypercalcemia: saline, calcitonin, bisphosphonate.",
  },
  'cms-im4-19': {
    stem: "A man with {{chronic kidney disease (creatinine ~3)||Low EPO production.}} has normocytic anemia, low reticulocytes and adequate iron. Labs are shown.",
    explain: ["The failing kidney makes too little erythropoietin. Iron stores are adequate, so EPO replacement would have prevented the anemia."],
    takeaway: "Replete iron before ESAs; target hemoglobin ~10–11.5 g/dL.",
  },
  'cms-im4-20': {
    stem: "{{Survival curves for A and B||Steepest one-year drop.}} are shown.",
    explain: ["One-year survival = proportion alive at the end of the year among those alive at its start. Group B falls most sharply in year 3–4."],
    takeaway: "Interval survival is about slope, not absolute height.",
  },
  'cms-im4-21': {
    stem: "A man with prostate cancer and bone metastases has acute leg weakness, {{areflexia and incontinence||Cauda equina / cord compression.}}, with lumbosacral tenderness.",
    explain: ["MRI of the spine is the test for suspected malignant compression. Give dexamethasone promptly; then radiation or surgery."],
    takeaway: "Image the whole spine: metastases are often multiple.",
  },
  'cms-im4-22': {
    stem: "A 72-year-old has warm, swollen joints and painful limbs with {{clubbing of fingers and toes||Pulmonary cause.}}.",
    explain: ["Hypertrophic osteoarthropathy (clubbing, periostitis, arthritis) is classically paraneoplastic from lung carcinoma. A chest x-ray is the key test."],
    takeaway: "Pain eased by elevation is typical of hypertrophic osteoarthropathy.",
  },
  'cms-im4-23': {
    stem: "A 62-year-old with heartburn unresponsive to ranitidine now has {{dysphagia to solids||Alarm feature.}}.",
    explain: ["Dysphagia raises concern for stricture, Barrett esophagus or cancer, so endoscopy precedes further drug trials. Age over 60 with new symptoms is also an indication."],
    takeaway: "Alarm features: dysphagia, odynophagia, weight loss, bleeding, anemia, vomiting.",
  },
  'cms-im4-24': {
    stem: "A dialysis patient had Td and PPSV23 3 years ago and {{influenza vaccine 12 months ago||Due again.}}. HBsAb is positive.",
    explain: ["Influenza vaccine is given every year, so she is due now. She is immune to hepatitis B, and the other vaccines are not due."],
    takeaway: "Td every 10 years; HBV vaccine for dialysis patients without immunity.",
  },
  'cms-im4-25': {
    stem: "A man with esophageal cancer, CAD and {{a mechanical aortic valve||Thrombosis risk.}} takes warfarin and aspirin and now has hematemesis.",
    explain: ["Mechanical valves need lifelong warfarin (INR 2.5–3.5 for aortic with risk factors); DOACs are contraindicated. Cancer and CAD alone do not mandate anticoagulation."],
    takeaway: "Mechanical valves: warfarin only; never a DOAC.",
  },
  'cms-im4-26': {
    stem: "A 22-year-old has a large cervical node, fever, night sweats and {{generalized pruritus||Classic B-type feature.}}. Labs are shown.",
    explain: ["Hodgkin lymphoma peaks in young adults with contiguous nodal spread; Reed-Sternberg cells are CD15/CD30 positive. Pain at the node with alcohol is a rare clue."],
    takeaway: "Diagnose by excisional lymph node biopsy.",
  },
  'cms-im4-27': {
    stem: "A man with pneumonia on a thiazide develops AKI with {{urine Na⁺ <10 and FENa <1%||Kidneys avidly retaining salt.}}. Labs are shown.",
    explain: ["A low FENa and bland sediment point to hypoperfusion (volume loss, diuretic). ATN gives FENa over 2% with muddy brown casts."],
    takeaway: "FENa is unreliable on diuretics; use FEurea (<35% = prerenal).",
  },
  'cms-im4-28': {
    stem: "A 42-year-old has {{a 2-cm thyroid nodule with normal TSH||Possible malignancy.}}.",
    explain: ["Euthyroid nodules over 1 cm with suspicious ultrasound features go to FNA. A radioiodine scan is used only if TSH is low."],
    takeaway: "Low TSH → uptake scan; normal/high TSH → ultrasound and FNA.",
  },
  'cms-im4-29': {
    stem: "An obese, hypertensive man who {{drinks daily||Raises urate.}} has a third episode of acute monoarthritis of the knee.",
    explain: ["Alcohol, obesity and thiazides raise urate; attacks resolve spontaneously. Confirm with negatively birefringent needle crystals on arthrocentesis."],
    takeaway: "Acute gout: NSAIDs, colchicine or steroids; allopurinol only after flare control.",
  },
  'cms-im4-30': {
    stem: "A woman with {{prior appendectomy and hysterectomy||Adhesions.}} has vomiting, distension and high-pitched bowel sounds. X-ray shows dilated small bowel loops. Labs are shown.",
    explain: ["Adhesions are the most common cause of small bowel obstruction. Air-fluid levels with no rectal gas show the obstruction is complete."],
    takeaway: "Start with NPO, nasogastric decompression and IV fluids; operate if strangulation.",
  },
  'cms-im4-31': {
    stem: "A 58-year-old with a murmur since age 19 and {{an ejection click||Bicuspid aortic valve.}} has fever and anemia after a root canal. Labs are shown.",
    explain: ["A bicuspid aortic valve calcifies early and predisposes to endocarditis. Viridans streptococci follow dental work."],
    takeaway: "Bicuspid valve is linked to aortic dilation and coarctation.",
  },
  'cms-im4-32': {
    stem: "A 37-year-old nonsmoker has dyspnea and {{basilar bullous emphysema||Panacinar pattern.}}; his father died of cirrhosis.",
    explain: ["α1-Antitrypsin deficiency leaves elastase unopposed in the lungs, with lower lobes most affected. The misfolded protein accumulates in the liver."],
    takeaway: "Test α1-antitrypsin in emphysema before 45 or with liver disease.",
  },
  'cms-im4-33': {
    stem: "A woman recently started on {{two drugs for hyperthyroidism||Methimazole or PTU.}} has fever and very low neutrophils. Labs are shown.",
    explain: ["Thionamide agranulocytosis appears in the first months. Stop the drug at once and give broad antibiotics if febrile."],
    takeaway: "Warn patients on thionamides to report fever or sore throat.",
  },
  'cms-im4-34': {
    stem: "A 32-year-old has ascending sensory level and bladder urgency, with {{slow left eye adduction on rightward gaze||Internuclear ophthalmoplegia.}}.",
    explain: ["The MLF links the abducens nucleus to the opposite medial rectus. A left MLF lesion slows left adduction; convergence is spared."],
    takeaway: "Bilateral INO in a young adult suggests multiple sclerosis.",
  },
  'cms-im4-35': {
    stem: "A toxic 20-year-old with fever, sore throat, hoarseness and {{stridor||Imminent airway loss.}} has leukocytosis.",
    explain: ["Adult epiglottitis can obstruct quickly. Secure the airway by controlled laryngoscopy and intubation, then give antibiotics."],
    takeaway: "Thumbprint sign on lateral neck x-ray, but never delay airway control for imaging.",
  },
  'cms-im4-36': {
    stem: "A 21-year-old has a week of sore throat, {{dry cough keeping her awake||Walking pneumonia.}} and patchy right lower interstitial infiltrates.",
    explain: ["Mycoplasma affects young adults and causes a mild illness with an x-ray looking worse than the patient. It lacks a cell wall, so β-lactams fail."],
    takeaway: "Treat with a macrolide or doxycycline; cold agglutinins may be present.",
  },
  'cms-im4-37': {
    stem: "After travel, a smoker has fever, {{watery diarrhea, then cough||GI and lung together.}} and multilobar infiltrates; Gram stain shows no organisms.",
    explain: ["Legionella spreads via water systems and does not stain well. Hyponatremia and diarrhea are clues; urinary antigen confirms."],
    takeaway: "Treat with a fluoroquinolone or azithromycin.",
  },
  'cms-im4-38': {
    stem: "A 19-year-old has dysuria and discharge; {{Gram stain shows neutrophils but no intracellular diplococci||Nongonococcal.}}.",
    explain: ["Chlamydia is the most common cause of nongonococcal urethritis and is not visible on Gram stain. Diagnose with NAAT."],
    takeaway: "Treat with doxycycline; treat partners.",
  },
  'cms-im4-39': {
    stem: "A confused 72-year-old has {{glucose 602 mg/dL with bicarbonate 22||No ketoacidosis.}}. Labs are shown.",
    explain: ["HHS causes extreme hyperglycemia and hyperosmolality with little ketosis, because some insulin persists. Neurologic signs track osmolality."],
    takeaway: "Treat HHS with aggressive isotonic fluids, then insulin.",
  },
  'cms-im4-40': {
    stem: "An 85-year-old {{lay on the floor for 7 hours||Muscle compression.}}. Urine shows blood 2+ but no RBCs. Labs are shown.",
    explain: ["Myoglobin reacts with the heme dipstick, but no red cells are seen. Check CK; risk is pigment AKI."],
    takeaway: "Rhabdomyolysis: aggressive IV fluids; watch potassium.",
  },
  'cms-im4-41': {
    stem: "A 72-year-old with {{lymphocytes 82% of 87,000/mm³||CLL.}} has a second pneumococcal pneumonia.",
    explain: ["CLL causes hypogammaglobulinemia, so encapsulated organisms recur. Quantitative immunoglobulins confirm the defect."],
    takeaway: "IVIG helps CLL patients with low IgG and recurrent infections.",
  },
  'cms-im4-42': {
    stem: "A 56-year-old has epigastric pain, jaundice, high amylase and {{dilated intrahepatic ducts||Distal obstruction.}}. Labs are shown.",
    explain: ["A common bile duct stone blocks bile flow and the pancreatic duct. ERCP clears the stone."],
    takeaway: "Gallstone pancreatitis: cholecystectomy in the same admission.",
  },
  'cms-im4-43': {
    stem: "A dehydrated woman found down has creatinine 3.4 and {{blood 3+ on dipstick with few RBCs||Myoglobin.}}. Labs are shown.",
    explain: ["Hypovolemia plus pigment from rhabdomyolysis damages tubules. BUN:Cr under 20 favors intrinsic injury over prerenal."],
    takeaway: "Muddy brown casts and FENa above 2% support ATN.",
  },
  'cms-im4-44': {
    stem: "A healthy 67-year-old has steadily rising BP, now {{160/86 mm Hg||Wide pulse pressure.}}.",
    explain: ["Age stiffens the aorta, so systolic BP rises while diastolic falls or stays level. Stiffness, not narrowing, drives this."],
    takeaway: "Isolated systolic hypertension still needs treatment.",
  },
  'cms-im4-45': {
    stem: "A {{24-year-old with BMI 32||Load on the joints.}} asks how to prevent osteoarthritis.",
    explain: ["Each kilogram of weight adds force across the knee. Weight loss reduces knee osteoarthritis risk and symptoms."],
    takeaway: "Exercise helps, but weight is the main modifiable risk.",
  },
  'cms-im4-46': {
    stem: "A 42-year-old with BP 180/120 mm Hg has {{a putaminal hemorrhage||Hypertensive bleed site.}} on CT.",
    explain: ["Chronic hypertension causes Charcot-Bouchard microaneurysms in deep penetrating arteries. BP control best prevents recurrence."],
    takeaway: "Antiplatelets do not prevent hemorrhagic strokes.",
  },
  'cms-im4-47': {
    stem: "An overweight 32-year-old has oligomenorrhea and {{coarse facial hair||Hyperandrogenism.}}; TSH, prolactin and β-hCG are normal.",
    explain: ["PCOS combines anovulation and hyperandrogenism. Combined oral contraceptives regulate cycles and lower androgens."],
    takeaway: "Use letrozole if she wants pregnancy; add metformin for insulin resistance.",
  },
  'cms-im4-48': {
    stem: "A man with {{an old inferior MI (Q waves)||Scar = reentry circuit.}} has sudden 3-minute syncope with quick full recovery.",
    explain: ["Myocardial scar predisposes to monomorphic VT. Syncope without warning after MI requires a VT work-up."],
    takeaway: "Consider an ICD if EF is low or VT is induced.",
  },
  'cms-im4-49': {
    stem: "On ICU day 7 on heparin, a patient's {{platelets fall from 330,000 to 90,000||More than 50% drop.}}.",
    explain: ["HIT is caused by antibodies to platelet factor 4–heparin and causes thrombosis, not bleeding. Stop all heparin, including LMWH."],
    takeaway: "Use argatroban or another non-heparin anticoagulant.",
  },
  'cms-im4-50': {
    stem: "An asymptomatic man with HIV has {{CD4 550/mm³ and a detectable viral load||Treat now.}}. Labs are shown.",
    explain: ["Early ART reduces illness and transmission at any CD4 count. Regimens use three active drugs."],
    takeaway: "PJP prophylaxis is needed only when CD4 is under 200.",
  },
};

export default conciseOf(original, concise);
