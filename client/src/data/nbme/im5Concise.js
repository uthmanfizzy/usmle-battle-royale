import original from './im5.js';
import { conciseOf } from './concise.js';

// Internal Medicine CMS Form 5 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-im5-1': {
    stem: "A 32-year-old has had {{eight sinusitis episodes, two pneumonias and bronchiectasis||Recurrent encapsulated-organism infections.}}; an uncle died of pneumonia at 28. CBC and HIV test are normal.",
    explain: ["Recurrent sinopulmonary infections with bronchiectasis suggest a humoral defect such as common variable immunodeficiency. Quantitative IgG, IgA and IgM are the first test."],
    takeaway: "CVID: low IgG with poor vaccine responses; treat with IVIG.",
  },
  'cms-im5-2': {
    stem: "An intoxicated woman found down has creatinine 3 mg/dL and {{pigmented casts||Myoglobin injuring tubules.}} in the urine.",
    explain: ["Prolonged immobility crushes muscle, releasing myoglobin, potassium and phosphate. Creatine kinase is high, often over 5 times normal."],
    takeaway: "Rhabdomyolysis: early calcium is low and phosphate high.",
  },
  'cms-im5-3': {
    stem: "A 62-year-old on warfarin for {{deep venous thrombosis||Avoid estrogenic agents.}} has osteoporosis on DEXA.",
    explain: ["Bisphosphonates reduce vertebral and hip fractures and are first-line. Raloxifene and estrogen increase venous thromboembolism."],
    takeaway: "Take alendronate upright with water, 30 minutes before food.",
  },
  'cms-im5-4': {
    stem: "A man who {{injects heroin||Bacteremia source.}} has fever, a new apical murmur and destruction of C5–C6 with disc collapse.",
    explain: ["Bacteria in the blood seed the vascular disc space and spread to adjacent end plates. S. aureus is the usual organism; endocarditis may coexist."],
    takeaway: "Get MRI and blood cultures; biopsy if cultures are negative.",
  },
  'cms-im5-5': {
    stem: "A 67-year-old smoker with {{BP 170/95 mm Hg||Leading stroke risk.}}, glucose 140 and cholesterol 250 asks how to lower his stroke risk.",
    explain: ["Treating hypertension cuts stroke risk by about a third to 40%, more than any other single intervention. Smoking cessation helps but less."],
    takeaway: "Each 10 mm Hg drop in systolic BP lowers stroke risk substantially.",
  },
  'cms-im5-6': {
    stem: "A {{dentist||Occupational HSV exposure.}} has painful grouped vesicles on the index fingertip, fever and axillary nodes. A photograph is shown.",
    explain: ["Herpetic whitlow is HSV inoculated into the finger. Incision can spread infection; it resolves faster with acyclovir or valacyclovir."],
    takeaway: "Tzanck smear or PCR of a vesicle confirms HSV.",
  },
  'cms-im5-7': {
    stem: "A 52-year-old has {{an abrupt worst-ever headache||Thunderclap onset.}}, neck stiffness and 86,000 RBCs/mm³ in CSF.",
    explain: ["Saccular (berry) aneurysms at the circle of Willis cause most nontraumatic subarachnoid bleeds. CT first; LP shows xanthochromia if CT is negative."],
    takeaway: "Give nimodipine to prevent vasospasm; secure the aneurysm early.",
  },
  'cms-im5-8': {
    stem: "Ten years after {{a left-leg DVT||Valve damage.}}, a 47-year-old has calf swelling, varicosities and ankle hyperpigmentation.",
    explain: ["Recanalized deep veins have incompetent valves, causing venous hypertension. Ultrasound shows no new clot."],
    takeaway: "Treat with compression stockings and leg elevation.",
  },
  'cms-im5-9': {
    stem: "A man with {{poorly controlled diabetes||Host risk for invasive infection.}} has severe ear pain and granulation tissue on the ear canal floor. Labs are shown.",
    explain: ["Pseudomonas invades the bony-cartilaginous junction and can cause skull base osteomyelitis and cranial neuropathies. ESR is markedly high."],
    takeaway: "CT or MRI, then IV antipseudomonal therapy (ciprofloxacin or ceftazidime).",
  },
  'cms-im5-10': {
    stem: "A dehydrated 57-year-old has polyuria and {{calcium 15.2 mg/dL with PTH 800||Primary hyperparathyroidism.}}.",
    explain: ["Hypercalcemia blunts ADH action in the collecting duct. The resulting water loss worsens hypercalcemia."],
    takeaway: "Hypokalemia and lithium also cause nephrogenic DI.",
  },
  'cms-im5-11': {
    stem: "A man with diabetes and {{creatinine 1.4 mg/dL||Contrast nephropathy risk.}} needs an abdominal CT with contrast.",
    explain: ["IV isotonic fluids expand volume and dilute contrast in the tubules. Diuretics and mannitol worsen risk."],
    takeaway: "Hold metformin around iodinated contrast if kidney function is reduced.",
  },
  'cms-im5-12': {
    stem: "A woman {{on hemodialysis for 2 years||Loss of renal 1α-hydroxylase.}} has calcium 8.2 mg/dL.",
    explain: ["The kidney converts 25-OH vitamin D to calcitriol. Without it, gut calcium absorption falls and PTH rises."],
    takeaway: "Give calcitriol and phosphate binders in CKD.",
  },
  'cms-im5-13': {
    stem: "A man with {{alcoholism||Magnesium wasting.}} has tremor, hyperreflexia and calcium 8.1.",
    explain: ["Low magnesium impairs PTH release and action. Hypokalemia and hypocalcemia are refractory until magnesium is replaced."],
    takeaway: "Replace magnesium first.",
  },
  'cms-im5-14': {
    stem: "A healthy 22-year-old has {{dysuria, frequency and urge leakage||Acute cystitis.}} with a tender bladder.",
    explain: ["Simple cystitis in a nonpregnant woman needs no culture. Five days of nitrofurantoin is first-line."],
    takeaway: "Fever or flank pain means pyelonephritis.",
  },
  'cms-im5-15': {
    stem: "A 27-year-old with lifelong mild anemia has {{MCV 66 and hemoglobin A₂ 5%||Excess δ chains.}}. Labs are shown.",
    explain: ["Reduced β-chain production raises HbA₂. The Mentzer index (MCV/RBC count) is under 13, unlike iron deficiency."],
    takeaway: "Iron does not help thalassemia trait.",
  },
  'cms-im5-16': {
    stem: "A 27-year-old has hirsutism, {{DHEA-S 75 µg/mL||Adrenal androgen.}} and nonsuppressed cortisol on dexamethasone testing.",
    explain: ["Very high DHEA-S plus cortisol excess suggests adrenal carcinoma. CT of the adrenals locates it."],
    takeaway: "Ovarian tumors raise testosterone, not DHEA-S.",
  },
  'cms-im5-17': {
    stem: "A smoker has weight loss, weakness, BP 160/98, {{hyperpigmentation and potassium 3.0||ACTH excess.}}.",
    explain: ["Small cell lung cancer can make ACTH. Very high levels cause rapid hypokalemic alkalosis and pigmentation, without classic cushingoid features."],
    takeaway: "Ectopic ACTH does not suppress with high-dose dexamethasone.",
  },
  'cms-im5-18': {
    stem: "A 57-year-old woman with pruritus, {{xanthelasma||Cholestatic hyperlipidemia.}} and alkaline phosphatase 450 has no biliary obstruction. Labs are shown.",
    explain: ["Primary biliary cholangitis destroys small intrahepatic ducts. Antimitochondrial antibodies are positive in about 95%."],
    takeaway: "Treat with ursodiol.",
  },
  'cms-im5-19': {
    stem: "A 25-year-old has {{gross hematuria 2 days after a URI||Synpharyngitic.}} with normal complement.",
    explain: ["IgA deposits in the mesangium cause episodic hematuria. Postinfectious GN appears 2–3 weeks after infection with low C3."],
    takeaway: "IgA nephropathy: ACE inhibitor if proteinuric.",
  },
  'cms-im5-20': {
    stem: "An unresponsive 82-year-old with metastatic lung cancer has {{an advance directive refusing lifesaving care||Recently reconfirmed.}}; his children now want aggressive treatment. Labs are shown.",
    explain: ["A competent patient's documented wishes bind the team even when the family disagrees. Ethics consultation is not needed when the directive is clear."],
    takeaway: "Focus on comfort and explain the directive to the family.",
  },
  'cms-im5-21': {
    stem: "A 42-year-old African American woman has cough, calcium 11.8, low PTH and PTHrP, and {{bilateral lung nodules||Granulomatous disease.}}. Labs are shown.",
    explain: ["Granuloma macrophages make 1α-hydroxylase, raising calcitriol. Steroids suppress this."],
    takeaway: "Calcitriol is high; PTH is suppressed.",
  },
  'cms-im5-22': {
    stem: "A man with {{BP 180/100 untreated for decades||Pressure overload.}} has crackles, an S4, LVH and EF 40%.",
    explain: ["Chronic pressure load thickens and then weakens the left ventricle. BP control would have prevented this."],
    takeaway: "Hypertension is the leading cause of heart failure.",
  },
  'cms-im5-23': {
    stem: "A 42-year-old with chest pressure and {{pulse 44/min||Slow escape rhythm.}} has inferior ST elevation. The ECG is shown.",
    explain: ["The P waves and QRS complexes are each regular but unrelated. The RCA supplies the AV node in most people."],
    takeaway: "Inferior-MI heart block often resolves; pace if unstable.",
  },
  'cms-im5-24': {
    stem: "A 25-year-old has right leg spasticity and Babinski, with {{left pain loss below T9||Crossed findings.}}.",
    explain: ["Hemicord lesions cause same-side weakness and opposite pain/temperature loss below the level. Only the cord produces this pattern."],
    takeaway: "Spinothalamic fibers cross within 1–2 levels of entry.",
  },
  'cms-im5-25': {
    stem: "A man with malignant hypertension and {{creatinine rising to 6.8||Kidney failure.}} develops chest pain and a pericardial rub.",
    explain: ["Uremic toxins inflame the pericardium. Pericarditis is an urgent indication for dialysis."],
    takeaway: "Dialysis indications: AEIOU (acidosis, electrolytes, ingestion, overload, uremia).",
  },
  'cms-im5-26': {
    stem: "A woman on albuterol alone now has {{symptoms 3–4 times weekly||Persistent asthma.}}.",
    explain: ["Symptoms more than twice a week need daily controller therapy; low-dose inhaled steroid is the base. LABA monotherapy raises asthma death."],
    takeaway: "Never use a LABA without an inhaled steroid.",
  },
  'cms-im5-27': {
    stem: "During a transfusion, a woman has fever and chills with {{negative Coombs and no free hemoglobin||No hemolysis.}}.",
    explain: ["FNHTR is caused by donor leukocyte cytokines. Exclude hemolysis and infection, then give acetaminophen."],
    takeaway: "Leukoreduced blood prevents recurrence.",
  },
  'cms-im5-28': {
    stem: "A hyperthyroid 27-year-old has low TSH and {{a single 2-cm firm thyroid nodule||Solitary hot nodule.}}.",
    explain: ["One autonomous nodule causes hyperthyroidism and suppresses the rest. Graves gives a diffuse goiter and eye signs."],
    takeaway: "Hot nodules are rarely malignant.",
  },
  'cms-im5-29': {
    stem: "An 87-year-old has abdominal pain, itching and {{dilated bile and pancreatic ducts||Double duct sign.}}. Labs are shown.",
    explain: ["A pancreatic head mass blocks both ducts. A palpable nontender gallbladder (Courvoisier) may be present."],
    takeaway: "Pancreatic-protocol CT and CA 19-9 next.",
  },
  'cms-im5-30': {
    stem: "Nine months after {{2 weeks of intubation||Cartilage damage.}}, a smoker has cough and end-expiratory anterior wheezes.",
    explain: ["Prolonged intubation weakens tracheal rings, which collapse on expiration. Bronchoscopy confirms dynamic collapse."],
    takeaway: "Tracheomalacia wheeze is central and fixed.",
  },
  'cms-im5-31': {
    stem: "A month after starting an ACE inhibitor, a hypertensive woman's {{creatinine rose to 2.5||GFR depends on angiotensin II.}}.",
    explain: ["Bilateral renal artery stenosis makes glomerular filtration rely on efferent constriction. Blocking angiotensin drops GFR."],
    takeaway: "Image the renal arteries; stop the ACE inhibitor.",
  },
  'cms-im5-32': {
    stem: "A 41-year-old has {{a multicolored calf lesion||Melanoma.}}. A photograph is shown.",
    explain: ["Full excision with narrow margins gives accurate Breslow depth. Shave or partial biopsies risk understaging."],
    takeaway: "ABCDE: asymmetry, border, color, diameter, evolving.",
  },
  'cms-im5-33': {
    stem: "A 77-year-old with dementia dribbles urine and has {{a 10-cm tender suprapubic mass||Distended bladder.}}.",
    explain: ["BPH obstructs outflow, leaving a large residual. Catheterize to relieve retention, then assess."],
    takeaway: "Check postvoid residual in older men with incontinence.",
  },
  'cms-im5-34': {
    stem: "A man has bicarbonate 10, chloride 120 and {{urine pH 6.5||Cannot acidify urine.}}. Labs are shown.",
    explain: ["Anion gap is normal (12), so this is hyperchloremic acidosis. A high urine pH points to distal (type 1) RTA."],
    takeaway: "Distal RTA: low potassium and calcium phosphate stones.",
  },
  'cms-im5-35': {
    stem: "A man who {{injects heroin||HIV risk.}} has dysphagia, weight loss, adenopathy and oral thrush.",
    explain: ["Thrush plus dysphagia suggests candidal esophagitis, an AIDS-defining illness. Treat empirically with fluconazole."],
    takeaway: "No response in a week means endoscopy.",
  },
  'cms-im5-36': {
    stem: "A 27-year-old has recurrent fever, cough and basal crackles since {{starting to use a hot tub||Aerosolized mycobacteria.}}.",
    explain: ["Hot tub lung is hypersensitivity pneumonitis from Mycobacterium avium complex. Avoiding the exposure is key."],
    takeaway: "Hypersensitivity pneumonitis is type III/IV hypersensitivity.",
  },
  'cms-im5-37': {
    stem: "A homeless injection drug user has hemoptysis, weight loss and {{right upper-lobe cavitation||Reactivation TB.}}. PPD is negative. The x-ray is shown.",
    explain: ["Anergy from HIV or malnutrition causes false-negative PPDs. Sputum AFB smears and NAAT confirm."],
    takeaway: "Isolate in a negative-pressure room.",
  },
  'cms-im5-38': {
    stem: "A {{47-year-old with BMI 40||Joint load.}} and mild hyperparathyroidism asks about osteoarthritis risk.",
    explain: ["Excess weight overloads knees and promotes inflammatory adipokines. It outweighs diet and parathyroid effects."],
    takeaway: "Weight loss reduces knee osteoarthritis pain.",
  },
  'cms-im5-39': {
    stem: "A man with sex-worker contact has {{a painless clean-based ulcer on the glans||Chancre.}}. RPR is negative. A photograph is shown.",
    explain: ["RPR is negative in up to 25% of primary syphilis. Darkfield microscopy or repeat serology confirms."],
    takeaway: "One dose of benzathine penicillin G IM.",
  },
  'cms-im5-40': {
    stem: "An obtunded alcoholic found on {{a hot day||Heat exposure.}} has temperature 40°C, dry skin, AKI and low platelets. Labs are shown.",
    explain: ["Classic heat stroke hits older people in heat waves. Multiorgan injury includes rhabdomyolysis and DIC."],
    takeaway: "Cool rapidly by evaporation or ice-water immersion.",
  },
  'cms-im5-41': {
    stem: "A day after small grease burns, a febrile man has hand swelling and {{a red streak up the forearm||Lymphatic spread.}}. A photograph is shown.",
    explain: ["Streptococcus pyogenes spreads along lymphatics from a breach. No crepitus or fluctuance."],
    takeaway: "Treat with antistreptococcal antibiotics.",
  },
  'cms-im5-42': {
    stem: "A {{52-year-old with type 2 diabetes||Statin indication.}} has A1c 6.4%, BP 116/74 and LDL 112.",
    explain: ["Diabetes alone puts adults 40–75 in a statin benefit group. Glucose and BP are at goal."],
    takeaway: "Moderate-intensity statin at minimum in diabetes.",
  },
  'cms-im5-43': {
    stem: "A 72-year-old with {{hematocrit 62%||Hyperviscosity.}}, splenomegaly and itching has double vision, memory loss and a blue toe. Labs are shown.",
    explain: ["Polycythemia vera (JAK2) raises all cell lines. Phlebotomy lowers viscosity fastest."],
    takeaway: "Add low-dose aspirin; hydroxyurea for high risk.",
  },
  'cms-im5-44': {
    stem: "A 27-year-old has 3 months of {{fever, diarrhea, weight loss and occult blood||Transmural inflammation.}}.",
    explain: ["Crohn disease affects any GI segment with skip lesions. Systemic features favor it over irritable bowel."],
    takeaway: "Colonoscopy with ileal biopsy confirms.",
  },
  'cms-im5-45': {
    stem: "A rash appeared {{under a new watch||Metal contact.}} and persists 3 days after removing it.",
    explain: ["Nickel causes delayed (type IV) hypersensitivity. The rash appears 1–3 days after exposure and fades slowly."],
    takeaway: "Patch testing confirms; avoid the allergen.",
  },
  'cms-im5-46': {
    stem: "A man's {{reducible groin bulge is now painful and stuck||Incarceration.}}.",
    explain: ["An irreducible painful hernia may be strangulating. Surgery should not wait for imaging."],
    takeaway: "Straining (prostatism, cough) raises hernia risk.",
  },
  'cms-im5-47': {
    stem: "Ten minutes after {{eating mahimahi||Histamine in fish.}}, a woman is flushed with headache.",
    explain: ["Bacteria in poorly stored fish turn histidine into histamine. Cooking does not destroy it."],
    takeaway: "Treat scombroid with antihistamines.",
  },
  'cms-im5-48': {
    stem: "A day after near-drowning, a ventilated man has {{diffuse bilateral infiltrates||Noncardiogenic edema.}} and PO₂ 60 mm Hg. The x-ray is shown.",
    explain: ["Aspiration damages alveoli and causes leaky capillaries. Heart size and wedge pressure are normal."],
    takeaway: "Ventilate ARDS with low tidal volumes (6 mL/kg).",
  },
  'cms-im5-49': {
    stem: "After an unrestrained crash, a man has pleuritic chest pain, {{a chest bruise||Blunt chest impact.}} and new infiltrates.",
    explain: ["Contusion bleeds into alveoli within hours. Infiltrates do not follow lobar lines."],
    takeaway: "Avoid fluid overload; give oxygen and pain control.",
  },
  'cms-im5-50': {
    stem: "A woman with {{scleroderma||Lung disease and pulmonary hypertension.}} has a parasternal heave, raised JVP and edema.",
    explain: ["Right ventricular failure from lung disease is cor pulmonale. Crackles reflect interstitial lung disease."],
    takeaway: "Echocardiography estimates pulmonary pressures.",
  },
};

export default conciseOf(original, concise);
