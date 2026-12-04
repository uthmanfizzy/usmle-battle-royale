'use strict';

// Why each option is wrong, shown when an option is opened after answering
// (and under a wrong pick in "Keep trying" mode). ==Term== marks a key term.
// Keyed by question id, then by the wrong option's exact text (see index.js).
// Edit freely, then run check.js.

module.exports = {
  'ic_renal-771782d0f7': {
    "Metabolic acidosis with full compensation":
      "==Full compensation== never brings pH to 7.01. For HCO3 15, expected PaCO2 is about 30 (Winter formula); his 62 is far higher, so a second acidosis exists.",
    "Respiratory acidosis with renal compensation":
      "==Respiratory acidosis with renal compensation== would raise HCO3 above 24. His HCO3 is low, so there is also a metabolic acidosis.",
    "Metabolic acidosis and respiratory alkalosis":
      "==Respiratory alkalosis== would lower PaCO2. His PaCO2 is high.",
    "Metabolic alkalosis and respiratory acidosis":
      "==Metabolic alkalosis== would raise HCO3. His HCO3 is 15.",
  },
  'ic_renal-56c5f26064': {
    "Acetaminophen":
      "==Acetaminophen== overdose causes nausea and later liver failure. It does not cause tinnitus or a mixed respiratory alkalosis with metabolic acidosis.",
    "Isoniazid":
      "==Isoniazid== overdose causes refractory seizures and lactic acidosis. It does not cause tinnitus.",
    "Iron sulfate":
      "==Iron sulfate== causes vomiting, GI bleeding and later shock with acidosis. It does not cause tinnitus or early hyperventilation.",
    "Diphenhydramine":
      "==Diphenhydramine== causes anticholinergic signs: dry skin, dilated pupils, delirium and urinary retention. It does not cause this acid-base pattern.",
  },
  'ic_renal-c7aa19b3d9': {
    "Methanol":
      "==Methanol== causes a high anion gap and osmolal gap but presents with visual loss. It does not form envelope-shaped (oxalate) crystals.",
    "Isopropyl alcohol":
      "==Isopropyl alcohol== raises the osmolal gap but not the anion gap, because acetone is not an acid.",
    "Propylene glycol":
      "==Propylene glycol== can cause lactic acidosis with IV drug carriers such as lorazepam. It is not in antifreeze bottles and does not form oxalate crystals.",
    "Ethanol":
      "==Ethanol== raises the osmolal gap but rarely causes a gap of 26 or oxalate crystals.",
  },
  'ic_renal-0b06638407': {
    "Ethylene glycol":
      "==Ethylene glycol== causes a high anion gap and osmolal gap with kidney failure and oxalate crystals. It does not cause snowstorm vision.",
    "Isopropyl alcohol":
      "==Isopropyl alcohol== raises the osmolal gap without an anion gap acidosis.",
    "Salicylates":
      "==Salicylates== cause tinnitus and a mixed respiratory alkalosis with metabolic acidosis. They do not raise the osmolal gap.",
    "Isoniazid":
      "==Isoniazid== causes seizures and lactic acidosis. It does not raise the osmolal gap or cause visual loss.",
  },
  'ic_renal-ed19ac6563': {
    "Start an IV sodium bicarbonate infusion":
      "==IV bicarbonate== is not needed. Lactic acidosis after a seizure clears on its own within hours.",
    "Give fomepizole and check an osmolal gap":
      "==Fomepizole== treats toxic alcohol poisoning. A brief seizure explains the high lactate.",
    "Arrange urgent hemodialysis":
      "==Urgent hemodialysis== is for toxic alcohols, severe refractory acidosis or kidney failure. Post-seizure lactate resolves alone.",
    "Start broad-spectrum antibiotics":
      "==Broad-spectrum antibiotics== treat sepsis. His vital signs are normal and the lactate is from the seizure.",
  },
  'ic_renal-c49cf28b7c': {
    "Give it now to keep pH above 7.35":
      "==Keeping pH above 7.35== is not a goal. Bicarbonate does not improve outcomes in lactic acidosis above pH 7.1-7.2.",
    "Give it only if potassium is low":
      "==Only if potassium is low== is wrong. Bicarbonate lowers potassium, and low potassium is not the trigger to give it.",
    "Give it because lactate is above 4":
      "==Because lactate is above 4== is wrong. The lactate level does not decide bicarbonate use; treating the shock does.",
    "Avoid it in sepsis at any pH":
      "==Avoid it at any pH== is too strict. Bicarbonate is reasonable for very severe acidosis (pH under 7.1-7.2), especially with kidney injury.",
  },
  'ic_renal-f9cb5f51a2': {
    "10 mOsm/kg":
      "==10 mOsm/kg== miscalculates. Calculated osmolality = 2 x 140 + 180/18 + 28/2.8 = 300, and 330 - 300 = 30.",
    "20 mOsm/kg":
      "==20 mOsm/kg== miscalculates. Calculated osmolality is 300, so the gap is 30.",
    "40 mOsm/kg":
      "==40 mOsm/kg== miscalculates. Calculated osmolality is 300, not 290.",
    "50 mOsm/kg":
      "==50 mOsm/kg== miscalculates. The gap is measured minus calculated: 330 - 300 = 30.",
  },
  'ic_renal-731adda236': {
    "Diarrhea fluid contains no chloride at all":
      "==Diarrhea contains no chloride== is wrong. Stool contains chloride; the kidney keeps chloride as bicarbonate is lost.",
    "Aldosterone directly secretes chloride":
      "==Aldosterone secreting chloride== is not a mechanism. Aldosterone acts on sodium and potassium.",
    "Lactate is converted into chloride":
      "==Lactate becoming chloride== is not possible. Lactic acidosis raises the anion gap.",
    "Ketones displace chloride from albumin":
      "==Ketones displacing chloride== is not a mechanism. Ketoacidosis raises the anion gap.",
  },
  'ic_renal-b38b46b862': {
    "Type 1 renal tubular acidosis":
      "==Type 1 (distal) RTA== causes low potassium and a urine pH above 5.5. Her potassium is high and urine pH is 5.0.",
    "Type 2 renal tubular acidosis":
      "==Type 2 (proximal) RTA== causes low potassium with glucosuria and phosphaturia. Her potassium is high.",
    "Chronic laxative abuse":
      "==Chronic laxative abuse== causes low potassium with a normal gap acidosis. Her potassium is high.",
    "Ethylene glycol poisoning":
      "==Ethylene glycol poisoning== causes a high anion gap. Her gap is normal.",
  },
  'ic_renal-37d1c76db4': {
    "Type 2 (proximal)":
      "==Type 2 (proximal) RTA== can acidify urine below 5.5 once bicarbonate falls, and does not cause nephrocalcinosis.",
    "Type 4 (hyperkalemic)":
      "==Type 4 RTA== causes high potassium. Hers is low.",
    "Type 3 (mixed)":
      "==Type 3 RTA== is a rare inherited mix of types 1 and 2. Sjogren with nephrocalcinosis is classic type 1.",
    "None; this is diarrhea":
      "==Diarrhea== causes a normal gap acidosis with low potassium, but the urine is acidic and there is no nephrocalcinosis.",
  },
  'ic_renal-cda2f2aca8': {
    "Poor distal hydrogen ion secretion":
      "==Poor distal H+ secretion== is type 1 RTA, with urine pH above 5.5. His urine pH is 5.0 and he has glucosuria.",
    "Resistance to aldosterone":
      "==Aldosterone resistance== is type 4 RTA, with high potassium. It does not cause glucosuria or phosphaturia.",
    "Loss of bicarbonate in stool":
      "==Bicarbonate loss in stool== is diarrhea. It does not cause glucosuria with normal blood glucose.",
    "Excess production of ketoacids by the liver":
      "==Excess ketoacids== cause a high anion gap. His gap is normal.",
  },
  'ic_renal-bf9e14f529': {
    "Spironolactone":
      "==Spironolactone== blocks aldosterone at the collecting duct, so the kidney holds potassium. It would push a potassium of 5.9 higher.",
    "Lisinopril":
      "==Lisinopril== lowers blood pressure but also lowers aldosterone. In type 4 RTA it raises potassium further.",
    "Amiloride":
      "==Amiloride== blocks the collecting duct sodium channel (ENaC) and spares potassium. It would worsen her hyperkalemia.",
    "Trimethoprim":
      "==Trimethoprim== blocks ENaC like amiloride and raises potassium. It is also not a blood pressure drug.",
  },
  'ic_renal-b58170b895': {
    "Escherichia coli":
      "==Escherichia coli== is the most common UTI cause but does not split urea or form staghorn stones.",
    "Enterococcus faecalis":
      "==Enterococcus faecalis== causes UTIs in hospitalized or catheterized patients but does not make urease.",
    "Staphylococcus saprophyticus":
      "==Staphylococcus saprophyticus== causes UTIs in young sexually active women. It produces some urease but rarely causes staghorn stones.",
    "Klebsiella pneumoniae":
      "==Klebsiella pneumoniae== can make urease, but Proteus is the classic cause of alkaline urine with staghorn stones.",
  },
  'ic_renal-fffe73b5b0': {
    "Diuretic misuse":
      "==Diuretic misuse== raises urine chloride while the drug is active. Her urine chloride is low.",
    "Bartter syndrome":
      "==Bartter syndrome== causes high urine chloride from salt wasting.",
    "Gitelman syndrome":
      "==Gitelman syndrome== causes high urine chloride from thiazide-like salt wasting.",
    "Primary hyperaldosteronism":
      "==Primary hyperaldosteronism== causes hypertension and high urine chloride. Her blood pressure is low.",
  },
  'ic_renal-dc3e0ee023': {
    "Repeated vomiting":
      "==Repeated vomiting== causes low urine chloride and responds to saline. His urine chloride is high.",
    "Nasogastric suction":
      "==Nasogastric suction== causes low urine chloride and is saline-responsive.",
    "Gitelman syndrome":
      "==Gitelman syndrome== causes high urine chloride but with low or normal blood pressure.",
    "Recent thiazide use":
      "==Recent thiazide use== causes high urine chloride but not severe hypertension.",
  },
  'ic_renal-cc17e29c72': {
    "Bartter syndrome":
      "==Bartter syndrome== keeps urine chloride high all the time.",
    "Gitelman syndrome":
      "==Gitelman syndrome== keeps urine chloride high all the time.",
    "Self-induced vomiting":
      "==Self-induced vomiting== keeps urine chloride low.",
    "Cushing syndrome":
      "==Cushing syndrome== causes hypertension with persistently high urine chloride. Her blood pressure is normal.",
  },
  'ic_renal-e8427ccae9': {
    "IV acetazolamide":
      "==Acetazolamide== wastes bicarbonate but worsens potassium loss and volume depletion. It is used when saline cannot be given.",
    "IV ammonium chloride":
      "==Ammonium chloride== is for severe alkalosis when saline cannot be used. She needs volume and chloride.",
    "Oral spironolactone":
      "==Spironolactone== treats aldosterone excess. Vomiting is saline-responsive.",
    "IV half-normal saline without any potassium":
      "==Half-normal saline without potassium== gives too little chloride and leaves her hypokalemic.",
  },
  'ic_renal-8346fd3d56': {
    "Normal saline bolus":
      "==Normal saline== corrects chloride-depleted alkalosis but would worsen his pulmonary edema.",
    "Lactated Ringer solution":
      "==Lactated Ringer solution== contains lactate, which becomes bicarbonate, and adds volume.",
    "Sodium bicarbonate":
      "==Sodium bicarbonate== would worsen the alkalosis.",
    "Hydrochlorothiazide":
      "==Hydrochlorothiazide== causes contraction alkalosis and would worsen it.",
  },
  'ic_renal-f2df7328ec': {
    "Ongoing loss of gastric acid":
      "==Ongoing acid loss== stopped when she stopped vomiting. Chloride depletion keeps the alkalosis going.",
    "Ongoing release of bicarbonate from bone stores":
      "==Bicarbonate from bone== is not a major source of ongoing alkalosis.",
    "Low aldosterone holds bicarbonate":
      "==Low aldosterone== is wrong. Volume depletion raises aldosterone, which helps maintain alkalosis.",
    "High ADH retains free water":
      "==High ADH== retains water and lowers sodium. It does not maintain alkalosis.",
  },
  'ic_renal-318056f13d': {
    "Order a sestamibi parathyroid scan":
      "==A sestamibi scan== locates a parathyroid adenoma. With a low PTH the cause is not parathyroid.",
    "Order a neck ultrasound":
      "==Neck ultrasound== looks for a parathyroid adenoma. PTH is suppressed, so the cause is elsewhere.",
    "Repeat the PTH in 3 months":
      "==Repeating the PTH in 3 months== delays a search for malignancy or vitamin D excess.",
    "Start oral calcium restriction only":
      "==Calcium restriction only== does not find the cause.",
  },
  'ic_renal-e843b9367b': {
    "Primary hyperparathyroidism":
      "==Primary hyperparathyroidism== usually raises urine calcium. Very low urine calcium with an affected father points to FHH.",
    "Vitamin D intoxication":
      "==Vitamin D intoxication== suppresses PTH and raises urine calcium.",
    "Milk-alkali syndrome":
      "==Milk-alkali syndrome== suppresses PTH and causes alkalosis and kidney injury.",
    "Tertiary hyperparathyroidism":
      "==Tertiary hyperparathyroidism== occurs in long-standing kidney failure.",
  },
  'ic_renal-a6662b763d': {
    "Valproate":
      "==Valproate== causes weight gain, tremor, hair loss and liver toxicity. It does not raise calcium or PTH.",
    "Lamotrigine":
      "==Lamotrigine== is known for Stevens-Johnson rash when titrated quickly. It has no effect on calcium.",
    "Quetiapine":
      "==Quetiapine== causes sedation, weight gain and metabolic syndrome. It does not cause hypercalcemia.",
    "Carbamazepine":
      "==Carbamazepine== causes hyponatremia (SIADH), agranulocytosis and rash. Lithium raises the calcium set point of the parathyroids, causing high calcium with high PTH.",
  },
  'ic_renal-7c651e6e1b': {
    "IV furosemide alone without saline first":
      "==Furosemide without saline first== worsens dehydration. It is used only after volume is restored, if at all.",
    "Oral alendronate":
      "==Oral alendronate== works too slowly and is poorly absorbed. IV zoledronic acid is used for malignancy.",
    "Hydrochlorothiazide":
      "==Hydrochlorothiazide== raises calcium.",
    "Restrict oral fluids":
      "==Restricting oral fluids== worsens dehydration, which drives the high calcium.",
  },
  'ic_renal-f720b1b9b1': {
    "Calcitonin":
      "==Calcitonin== works within hours but loses effect in 48 hours.",
    "Furosemide":
      "==Furosemide== adds little and is only for fluid overload after hydration.",
    "Prednisone":
      "==Prednisone== treats calcitriol-mediated hypercalcemia (lymphoma, granulomas). It does not treat PTHrP.",
    "Cinacalcet":
      "==Cinacalcet== treats parathyroid hypercalcemia. It does not work on PTHrP.",
  },
  'ic_renal-5883a0202b': {
    "Hypercalcemia increases ADH release from the pituitary":
      "==Increased ADH release== would concentrate urine. Calcium causes nephrogenic diabetes insipidus.",
    "High calcium causes salt retention":
      "==Salt retention== would expand volume. He is volume depleted.",
    "High calcium increases thirst only":
      "==Increased thirst only== does not explain the dizziness from volume loss.",
    "High calcium causes heart failure":
      "==Heart failure== is not a typical effect of hypercalcemia.",
  },
  'ic_renal-a06afdad47': {
    "Primary hyperparathyroidism":
      "==Primary hyperparathyroidism== raises calcium with a high or inappropriately normal PTH. His PTH is low.",
    "Milk-alkali syndrome":
      "==Milk-alkali syndrome== needs heavy intake of calcium with absorbable alkali, causing alkalosis and kidney injury. Nothing suggests that here.",
    "Vitamin D toxicity":
      "==Vitamin D toxicity== comes from supplement overuse and raises calcium by gut absorption. He has no such history.",
    "Occult malignancy":
      "==Occult malignancy== is unlikely in a 19-year-old. Weeks of complete immobility release calcium from bone and suppress PTH.",
  },
  'ic_renal-4e45776f54': {
    "Primary hyperparathyroidism":
      "==Primary hyperparathyroidism== has a high PTH and does not cause metabolic alkalosis. Her PTH is low.",
    "Familial hypocalciuric hypercalcemia":
      "==Familial hypocalciuric hypercalcemia== is lifelong, mild and asymptomatic, with normal PTH. It does not cause kidney injury or alkalosis.",
    "Hypercalcemia of malignancy":
      "==Hypercalcemia of malignancy== suppresses PTH, but it does not cause alkalosis, and she has an obvious calcium and alkali source.",
    "Thiazide-induced hypercalcemia":
      "==Thiazide-induced hypercalcemia== is usually mild (under 11.5 mg/dL). It does not explain a calcium of 13.2 with low PTH and rising creatinine.",
  },
  'ic_renal-e8b4655681': {
    "Tumor production of calcitriol":
      "==Tumor calcitriol production== causes hypercalcemia in lymphoma and granulomatous disease. Squamous cell lung cancer makes PTHrP.",
    "Osteolytic bone metastases":
      "==Osteolytic bone metastases== release calcium from bone, as in breast cancer and myeloma. Imaging shows no bone lesions.",
    "Ectopic secretion of true PTH":
      "==Ectopic true PTH== secretion is extremely rare. The PTH here is low, as expected when PTHrP drives calcium up.",
    "Increased calcium reabsorption by the kidney":
      "==Increased renal calcium reabsorption== is one effect of PTHrP, but the main problem is the tumor hormone itself acting on bone and kidney.",
  },
  'ic_renal-5ec9a5c5c3': {
    "Low 1,25-dihydroxyvitamin D":
      "==Low 1,25-dihydroxyvitamin D== would not explain the hypercalcemia. Lymphoma cells convert 25-D to 1,25-D, so it is high.",
    "High PTH-related peptide":
      "==High PTHrP== is already ruled out; it was measured low.",
    "High intact PTH":
      "==High intact PTH== is already ruled out. PTH is appropriately suppressed by high calcium.",
    "Low urine calcium":
      "==Low urine calcium== is wrong. Calcitriol increases gut calcium absorption, so urine calcium rises.",
  },
  'ic_renal-4e232fcc16': {
    "Serum PTH level":
      "==Serum PTH== shows the parathyroid response but does not confirm the cause. Citrate in transfused blood binds calcium and lowers the ionized fraction.",
    "25-hydroxyvitamin D":
      "==25-hydroxyvitamin D== reflects stores over weeks. It does not change after an acute transfusion.",
    "Serum magnesium":
      "==Serum magnesium== can also fall after massive transfusion, but the total calcium is normal while the ionized calcium is low.",
    "Urine calcium excretion":
      "==Urine calcium excretion== does not reflect citrate binding in the blood. The ionized calcium shows the active fraction.",
  },
  'ic_renal-4360aa251c': {
    "Oral calcium carbonate":
      "==Oral calcium carbonate== is used for mild or chronic hypocalcemia. With tetany signs and a calcium of 6.9, IV calcium is needed.",
    "Oral calcitriol":
      "==Oral calcitriol== is added for postsurgical hypoparathyroidism but takes days to work. It does not treat acute symptoms.",
    "IV magnesium sulfate":
      "==IV magnesium== is given when magnesium is low. Low PTH after thyroidectomy is the problem here.",
    "Recombinant PTH":
      "==Recombinant PTH== is for chronic hypoparathyroidism that fails calcium and calcitriol. It is not acute treatment.",
  },
  'ic_renal-5283da0968': {
    "7.6 mg/dL":
      "==7.6 mg/dL== is the uncorrected value. Low albumin lowers total calcium, so it must be corrected.",
    "8.4 mg/dL":
      "==8.4 mg/dL== adds only 0.8. Albumin is 2 g/dL below 4, so add 0.8 x 2 = 1.6.",
    "10.0 mg/dL":
      "==10.0 mg/dL== adds 2.4, which is too much. The correction is 0.8 per 1 g/dL of albumin below 4.",
    "6.0 mg/dL":
      "==6.0 mg/dL== subtracts 1.6 instead of adding it.",
  },
  'ic_renal-545348f681': {
    "Phosphate":
      "==Phosphate== can be low in alcohol use, but it does not block PTH release or the kidney's response to PTH.",
    "Potassium":
      "==Potassium== is often low too, but it does not affect PTH secretion.",
    "Sodium":
      "==Sodium== does not control PTH release.",
    "Bicarbonate":
      "==Bicarbonate== changes ionized calcium slightly with pH but does not stop calcium replacement from working. Low magnesium blocks PTH release and action.",
  },
  'ic_renal-14dd9fc81a': {
    "5% dextrose in water":
      "==5% dextrose in water== replaces free water but does not stay in the circulation. A child in shock needs volume first, then slow free water correction.",
    "Half-normal saline":
      "==Half-normal saline== is used for slow correction after stabilization. It is not a resuscitation fluid.",
    "3% hypertonic saline":
      "==3% hypertonic saline== treats severe symptomatic hyponatremia. It would worsen hypernatremia.",
    "Free water by nasogastric tube":
      "==Free water by NG tube== is too slow for shock and would lower sodium too fast if given in bulk.",
  },
  'ic_renal-60b3055c75': {
    "0.9% saline bolus":
      "==A 0.9% saline bolus== is for hypovolemic shock. Her vital signs and refill are normal; she has a free water deficit.",
    "3% hypertonic saline":
      "==3% hypertonic saline== adds sodium and would worsen hypernatremia.",
    "Lactated Ringer bolus":
      "==A lactated Ringer bolus== expands volume. She is not in shock and needs free water.",
    "Albumin infusion":
      "==Albumin== expands plasma volume. It does not replace the free water she has lost.",
  },
  'ic_renal-5f4462d38f': {
    "SIADH":
      "==SIADH== causes inappropriately concentrated urine, above 100 mOsm/kg. His urine is maximally dilute at 70.",
    "Hypothyroidism":
      "==Hypothyroidism== causes mild hyponatremia with concentrated urine. It does not cause dilute urine.",
    "Adrenal insufficiency":
      "==Adrenal insufficiency== causes hyponatremia with concentrated urine and high urine sodium, often with high potassium and low BP.",
    "Cirrhosis":
      "==Cirrhosis== causes hypervolemic hyponatremia with ascites and concentrated urine from ADH release.",
  },
  'ic_renal-2900f0a69d': {
    "Lipid panel and serum protein":
      "==A lipid panel and protein== exclude pseudohyponatremia, but a low serum osmolality already rules it out.",
    "Urine drug screen":
      "==A urine drug screen== does not test for the endocrine causes that mimic SIADH. Hypothyroidism and cortisol deficiency must be excluded.",
    "Renal ultrasound":
      "==Renal ultrasound== does not help diagnose SIADH. Kidney structure is not the question.",
    "Serum ADH level":
      "==Serum ADH== is rarely useful; it is high in many causes of hyponatremia and is not needed for diagnosis.",
  },
  'ic_renal-4373cc9a26': {
    "128 mEq/L":
      "==128 mEq/L== is the measured value. Glucose draws water out of cells and dilutes sodium, so it must be corrected.",
    "134 mEq/L":
      "==134 mEq/L== under-corrects. About 2 mEq/L is added for every 100 mg/dL of glucose above 100 (7 x 2 = 14).",
    "150 mEq/L":
      "==150 mEq/L== over-corrects. With glucose 800, about 14 is added, not 22.",
    "156 mEq/L":
      "==156 mEq/L== over-corrects. Her true sodium is near normal once glucose is accounted for.",
  },
  'ic_renal-aba6b78e07': {
    "Self-induced vomiting":
      "==Self-induced vomiting== causes low urine chloride, and low urine sodium once volume is depleted. Her urine sodium is high.",
    "Laxative misuse":
      "==Laxative misuse== causes kidney sodium conservation with low urine sodium. Hers is high.",
    "Primary polydipsia":
      "==Primary polydipsia== causes dilute urine with low urine sodium and normal potassium.",
    "Anorexia without purging":
      "==Anorexia without purging== causes low solute intake with dilute urine and low urine sodium. It does not waste sodium and potassium in urine.",
  },
  'ic_renal-4fae866bba': {
    "Fluid restriction alone":
      "==Fluid restriction alone== takes days to raise sodium. A seizure means cerebral edema that needs hypertonic saline now.",
    "Oral tolvaptan":
      "==Oral tolvaptan== is for chronic euvolemic or hypervolemic hyponatremia. It is too slow and unpredictable for seizures.",
    "Normal saline at a maintenance rate":
      "==Normal saline== raises sodium slowly, if at all, when ADH is high. It does not treat seizure-causing hyponatremia.",
    "Oral salt tablets":
      "==Oral salt tablets== are for chronic mild hyponatremia. A seizing patient needs IV hypertonic saline.",
  },
  'ic_renal-24dedca2d0': {
    "Cerebral edema with herniation":
      "==Cerebral edema with herniation== comes from acute severe hyponatremia, not from correcting chronic hyponatremia too fast.",
    "Ischemic stroke in the basilar artery":
      "==Basilar artery stroke== can cause quadriparesis and dysphagia, but the timing after an 18-point rise in 24 hours points to demyelination.",
    "Recurrent hyponatremia":
      "==Recurrent hyponatremia== would cause confusion and seizures. It does not cause pseudobulbar palsy and quadriparesis.",
    "Wernicke encephalopathy":
      "==Wernicke encephalopathy== causes confusion, eye movement problems and ataxia from thiamine deficiency.",
  },
  'ic_renal-d13b90a271': {
    "IV insulin with glucose":
      "==Insulin with glucose== shifts potassium into cells within 15-30 minutes. It comes after calcium stabilizes the heart.",
    "Oral sodium polystyrene sulfonate":
      "==Oral sodium polystyrene sulfonate== removes potassium over hours to days. It is far too slow for ECG changes.",
    "Nebulized albuterol":
      "==Nebulized albuterol== shifts potassium into cells but does not protect the heart from arrhythmia. Calcium comes first.",
    "IV furosemide":
      "==IV furosemide== needs working kidneys. A dialysis patient will not respond, and it does not protect the heart.",
  },
  'ic_renal-0049ed93c3': {
    "5.5-6 mEq/L":
      "==5.5-6 mEq/L== causes only peaked T waves.",
    "6-7 mEq/L":
      "==6-7 mEq/L== flattens the P wave and prolongs the PR interval.",
    "7-8 mEq/L":
      "==7-8 mEq/L== widens the QRS. A sine-wave pattern means potassium is higher still.",
    "4-5 mEq/L":
      "==4-5 mEq/L== is normal and produces a normal ECG.",
  },
  'ic_renal-afa0b579ca': {
    "Give IV calcium gluconate":
      "==IV calcium gluconate== protects the heart in true hyperkalemia with ECG changes. Her ECG is normal and the result is likely false.",
    "Give insulin with glucose":
      "==Insulin with glucose== lowers true hyperkalemia but risks hypoglycemia when potassium is not really high.",
    "Start patiromer":
      "==Patiromer== binds potassium in the gut over days. The result should be confirmed first.",
    "Arrange urgent hemodialysis this evening":
      "==Urgent hemodialysis== is for dangerous hyperkalemia with kidney failure. Platelets release potassium in the clotted tube (pseudohyperkalemia).",
  },
  'ic_renal-445b051d3f': {
    "It blocks aldosterone production":
      "==Blocking aldosterone production== is how ACE inhibitors and heparin raise potassium. Trimethoprim acts on the tubule directly.",
    "It inhibits the Na/K-ATPase pump":
      "==Na/K-ATPase inhibition== is the mechanism of digoxin toxicity.",
    "It blocks beta-2 mediated potassium uptake into cells":
      "==Blocking beta-2 uptake== is how nonselective beta blockers raise potassium.",
    "It lowers renin release":
      "==Lowering renin== is how NSAIDs raise potassium. Trimethoprim blocks ENaC like amiloride.",
  },
  'ic_renal-104d5ec028': {
    "Rocuronium":
      "==Rocuronium== is a non-depolarizing relaxant. It does not release potassium and is the safe choice after burns.",
    "Propofol":
      "==Propofol== can lower blood pressure but does not raise potassium.",
    "Ketamine":
      "==Ketamine== is often used for burn dressings and does not cause hyperkalemia.",
    "Fentanyl":
      "==Fentanyl== is an opioid analgesic with no effect on potassium. Burns upregulate muscle receptors, so succinylcholine releases large amounts.",
  },
  'ic_renal-8d15b9aa5c': {
    "IV insulin with glucose":
      "==IV insulin with glucose== shifts potassium into cells and is safe in angina.",
    "IV sodium bicarbonate":
      "==IV sodium bicarbonate== shifts potassium into cells, especially in acidosis. It does not worsen ischemia.",
    "Hemodialysis":
      "==Hemodialysis== removes potassium from the body. It is not a shifting treatment.",
    "Loop diuretic":
      "==A loop diuretic== removes potassium through the urine rather than shifting it. Albuterol causes tachycardia that can worsen ischemia.",
  },
  'ic_renal-3f9361ff36': {
    "Hyperkalemia":
      "==Hyperkalemia== causes peaked T waves and QRS widening. Thiazides lower potassium.",
    "Hypocalcemia":
      "==Hypocalcemia== prolongs the QT interval through the ST segment. It does not cause U waves.",
    "Hypercalcemia":
      "==Hypercalcemia== shortens the QT interval.",
    "Hypermagnesemia":
      "==Hypermagnesemia== causes bradycardia and heart block. Flat T waves with U waves on a thiazide are hypokalemia.",
  },
  'ic_renal-d55f35165c': {
    "Ongoing hidden vomiting":
      "==Hidden vomiting== can cause ongoing loss, but refractory hypokalemia in alcohol use is classically from low magnesium.",
    "Excess insulin moving potassium in":
      "==Excess insulin== shifts potassium into cells. Nothing suggests insulin use.",
    "High aldosterone from cirrhosis":
      "==High aldosterone== can occur in cirrhosis, but it does not explain failure of replacement as well as low magnesium.",
    "Thiamine deficiency":
      "==Thiamine deficiency== causes Wernicke encephalopathy and wet beriberi. It does not cause hypokalemia.",
  },
  'ic_renal-8bbde6662c': {
    "Hyperkalemia":
      "==Hyperkalemia== is not seen. Insulin from refeeding pushes potassium into cells, causing hypokalemia.",
    "Hypernatremia":
      "==Hypernatremia== is not typical. Refeeding causes fluid and sodium retention.",
    "Hypercalcemia":
      "==Hypercalcemia== is not typical of refeeding.",
    "Hypermagnesemia":
      "==Hypermagnesemia== is not typical; magnesium falls as it moves into cells. Phosphate falls most, impairing ATP and muscle function.",
  },
  'ic_renal-308e735152': {
    "Damage to all four parathyroids":
      "==Damage to all four parathyroids== causes low calcium with high phosphate, because PTH no longer clears phosphate.",
    "Vitamin D toxicity":
      "==Vitamin D toxicity== causes high calcium and high phosphate.",
    "Tumor lysis syndrome":
      "==Tumor lysis syndrome== causes high phosphate with low calcium after chemotherapy.",
    "Rhabdomyolysis":
      "==Rhabdomyolysis== causes high phosphate and potassium. Low calcium with low phosphate after surgery means bones are taking up minerals.",
  },
  'ic_renal-7d22ffeb81': {
    "Calcium":
      "==Calcium== is not the main problem. Aluminum binds phosphate in the gut.",
    "Potassium":
      "==Potassium== is not affected by aluminum antacids.",
    "Sodium":
      "==Sodium== is not affected by aluminum antacids.",
    "Magnesium":
      "==Magnesium== is not lowered by aluminum hydroxide. Phosphate binding leads to osteomalacia and weakness.",
  },
  'ic_renal-2eaea3adb4': {
    "Repeat CT in 6 months":
      "==Repeat CT in 6 months== is for indeterminate (Bosniak IIF) cysts. A simple fluid-density, non-enhancing cyst (Bosniak I) needs no follow-up.",
    "Percutaneous biopsy":
      "==Percutaneous biopsy== is not done for simple cysts, which are benign.",
    "Partial nephrectomy":
      "==Partial nephrectomy== is for enhancing solid or complex cystic masses. A simple cyst does not need surgery.",
    "Urine cytology":
      "==Urine cytology== screens for urothelial cancer in patients with hematuria. He has no urinary symptoms and a benign cyst.",
  },
  'ic_renal-740b755fa5': {
    "Reassurance with no follow-up":
      "==Reassurance== is wrong. An irregular wall with enhancing solid parts (Bosniak III-IV) is likely renal cell carcinoma.",
    "Aspiration of the cyst fluid":
      "==Aspirating cyst fluid== has poor accuracy and risks spreading tumor. Complex cysts go to surgery.",
    "Repeat urinalysis and blood pressure in a year":
      "==Repeat urinalysis in a year== delays treatment of a probable cancer.",
    "Start an ACE inhibitor":
      "==An ACE inhibitor== treats hypertension and proteinuria. It does nothing for a complex renal mass.",
  },
  'ic_renal-477dcf2110': {
    "Renal biopsy":
      "==Renal biopsy== is not needed. ADPKD is diagnosed by the number of cysts on imaging with a family history.",
    "Renal arteriography":
      "==Renal arteriography== looks for renal artery stenosis. It does not diagnose cystic kidney disease.",
    "Genetic testing first":
      "==Genetic testing first== is used when imaging is unclear, such as in young or potential donors. Ultrasound is the first test.",
    "Voiding cystourethrogram":
      "==Voiding cystourethrogram== looks for vesicoureteral reflux in children. It does not show kidney cysts.",
  },
  'ic_renal-a72773eb2b': {
    "Hydrochlorothiazide":
      "==Hydrochlorothiazide== lowers BP but does not block the renin-angiotensin system, which drives hypertension in ADPKD.",
    "Amlodipine":
      "==Amlodipine== is a second-line add-on. ACE inhibitors or ARBs are first-line in ADPKD.",
    "Metoprolol":
      "==Metoprolol== is not first-line in ADPKD unless there is another reason, such as heart disease.",
    "Hydralazine":
      "==Hydralazine== is a direct vasodilator that causes reflex tachycardia and fluid retention. It is not first-line.",
  },
  'ic_renal-dea569f372': {
    "Berry aneurysm":
      "==Berry aneurysm== is the most feared extrarenal finding, but it occurs in only about 10%. Liver cysts are far more common.",
    "Mitral valve prolapse":
      "==Mitral valve prolapse== occurs in up to a quarter of patients, but liver cysts are more common.",
    "Pancreatic cysts":
      "==Pancreatic cysts== occur in ADPKD but much less often than liver cysts.",
    "Inguinal hernia":
      "==Inguinal hernia== is somewhat more common in ADPKD but is not the most common extrarenal finding.",
  },
  'ic_renal-3fa8dc4ad6': {
    "MR angiography every year":
      "==Yearly MR angiography== is not recommended without risk factors. Screening is for those with a family history of aneurysm or bleeding, or high-risk jobs.",
    "Lumbar puncture to look for old blood in the CSF":
      "==Lumbar puncture== looks for subarachnoid blood after a suspected bleed. It is not a screening test.",
    "CT angiography every 5 years":
      "==CT angiography every 5 years== adds radiation and contrast without indication.",
    "Start aspirin to prevent rupture":
      "==Aspirin== does not prevent aneurysm rupture and may increase bleeding.",
  },
  'ic_renal-e52c72f071': {
    "Catheter digital arteriography":
      "==Catheter arteriography== is the gold standard but is invasive. It is used when angioplasty is planned.",
    "Renal biopsy":
      "==Renal biopsy== is for kidney disease, not suspected renal artery stenosis.",
    "Nuclear renal scan":
      "==Nuclear renal scan== (captopril renography) is less accurate and rarely used now.",
    "Abdominal x-ray":
      "==Abdominal x-ray== cannot show renal artery narrowing.",
  },
  'ic_renal-4e762d7d5a': {
    "Carotid atherosclerosis":
      "==Carotid atherosclerosis== occurs in older patients with vascular risk factors. A young woman with pulsatile tinnitus fits FMD.",
    "Giant cell arteritis":
      "==Giant cell arteritis== occurs over 50 with jaw claudication and a high ESR.",
    "Takayasu arteritis":
      "==Takayasu arteritis== affects the aorta and its branches with weak arm pulses and systemic symptoms.",
    "Migraine with aura":
      "==Migraine with aura== does not cause a carotid bruit or pulsatile tinnitus.",
  },
  'ic_renal-ad4ad6940f': {
    "Open surgical bypass":
      "==Open surgical bypass== is for FMD that fails angioplasty or has complex aneurysms.",
    "Unilateral nephrectomy":
      "==Unilateral nephrectomy== is a last resort for a non-functioning kidney.",
    "High-dose glucocorticoids":
      "==High-dose glucocorticoids== treat vasculitis, not FMD, which is non-inflammatory.",
    "Add a fourth antihypertensive drug long term":
      "==A fourth drug long term== leaves a curable cause untreated. Angioplasty often cures FMD hypertension.",
  },
  'ic_renal-6162f36090': {
    "Renal biopsy":
      "==Renal biopsy== is for glomerular disease. Flash pulmonary edema with a creatinine rise on an ACE inhibitor suggests bilateral renal artery stenosis.",
    "Plasma free metanephrines and catecholamines":
      "==Metanephrines== screen for pheochromocytoma, which causes paroxysmal hypertension with headache and sweating.",
    "Aldosterone-to-renin ratio":
      "==Aldosterone-to-renin ratio== screens for hyperaldosteronism, with hypokalemia and alkalosis.",
    "Echocardiography":
      "==Echocardiography== assesses heart function but does not explain the creatinine rise with ACE inhibition.",
  },
  'ic_renal-4c02850fbd': {
    "Stop the ARB and switch to hydralazine and nitrates":
      "==Switching to hydralazine and nitrates== loses the kidney and heart benefits of the ARB. A creatinine rise under 30% is acceptable.",
    "Renal artery stenting now":
      "==Stenting now== does not improve outcomes over medical therapy when BP is controlled (CORAL trial).",
    "Surgical bypass of the renal artery":
      "==Surgical bypass== is rarely needed for atherosclerotic stenosis with controlled BP.",
    "Nephrectomy of the affected kidney":
      "==Nephrectomy== is for a small non-functioning kidney with uncontrolled hypertension.",
  },
  'ic_renal-ea9023fb4f': {
    "Renal artery embolism":
      "==Renal artery embolism== causes flank pain with high LDH, usually with atrial fibrillation. Membranous nephropathy points to vein thrombosis.",
    "Kidney stone":
      "==A kidney stone== causes colicky pain and hematuria but not a high LDH or kidney enlargement.",
    "Acute pyelonephritis":
      "==Acute pyelonephritis== causes fever, dysuria and white cell casts.",
    "Renal cell carcinoma":
      "==Renal cell carcinoma== causes a mass with hematuria but not sudden pain in nephrotic syndrome.",
  },
  'ic_renal-b08aee0ec4': {
    "Renal biopsy":
      "==Renal biopsy== is not done before excluding obstruction, which is easy to treat.",
    "CT with IV contrast":
      "==CT with IV contrast== risks further kidney injury. Ultrasound shows hydronephrosis without contrast.",
    "Cystoscopy":
      "==Cystoscopy== looks for bladder tumors with hematuria. He has none.",
    "Start tamsulosin and recheck in 6 months":
      "==Tamsulosin and recheck in 6 months== ignores a rising creatinine from probable obstruction.",
  },
  'ic_renal-54b1476558': {
    "CT of the head to look for a subdural bleed":
      "==CT of the head== is not first. A distended bladder explains agitation and low urine output.",
    "IV haloperidol":
      "==IV haloperidol== sedates without fixing the cause.",
    "IV fluid bolus":
      "==An IV fluid bolus== adds volume to an obstructed system.",
    "Renal biopsy":
      "==Renal biopsy== is not indicated for acute urinary retention.",
  },
  'ic_renal-ebd9a78ad1': {
    "IV furosemide":
      "==IV furosemide== worsens volume depletion. Prerenal injury needs fluid.",
    "Urgent hemodialysis":
      "==Urgent hemodialysis== is not needed; she has no emergency indication.",
    "IV glucocorticoids":
      "==IV glucocorticoids== treat interstitial nephritis or glomerulonephritis. Her sediment is bland.",
    "Renal biopsy":
      "==Renal biopsy== is not needed for prerenal azotemia, which reverses with fluid.",
  },
  'ic_renal-9c9c13b260': {
    "Red blood cell casts":
      "==Red cell casts== are seen in glomerulonephritis. Hypotension during surgery causes tubular necrosis.",
    "White blood cell casts":
      "==White cell casts== are seen in pyelonephritis and interstitial nephritis.",
    "Fatty casts and oval fat bodies":
      "==Fatty casts== are seen in nephrotic syndrome.",
    "Bland sediment":
      "==Bland sediment== is typical of prerenal injury, which has a FeNa under 1%.",
  },
  'ic_renal-5bd0e833e9': {
    "Add IV glucocorticoids":
      "==IV glucocorticoids== treat interstitial nephritis. Acyclovir crystals need fluids and dose reduction.",
    "Switch to oral acyclovir at the same high dose":
      "==Oral acyclovir at the same dose== still forms crystals.",
    "Start emergency dialysis":
      "==Emergency dialysis== is for life-threatening complications, which she does not have.",
    "Give IV sodium bicarbonate alone":
      "==Bicarbonate alone== does not dissolve acyclovir crystals.",
  },
  'ic_renal-bb501deb04': {
    "Stopping metformin the day before":
      "==Stopping metformin== prevents lactic acidosis if the kidneys fail, but it does not protect the kidney.",
    "Giving N-acetylcysteine only":
      "==N-acetylcysteine== has not been shown to prevent contrast injury.",
    "Hemodialysis after the procedure":
      "==Hemodialysis after the procedure== does not prevent contrast injury.",
    "Giving IV furosemide just before the contrast load":
      "==IV furosemide== worsens contrast injury by causing volume depletion.",
  },
  'ic_renal-ae527d38d8': {
    "To prevent contrast-induced kidney damage":
      "==Contrast-induced kidney damage== is not prevented by holding metformin.",
    "To avoid hypoglycemia while fasting":
      "==Hypoglycemia== is not a metformin risk; it rarely causes low glucose.",
    "To prevent an allergic reaction":
      "==Allergic reaction== is to the contrast, not metformin.",
    "Because metformin binds iodinated contrast in the blood":
      "==Metformin binding contrast== is not a real interaction.",
  },
  'ic_renal-68b35fec40': {
    "Low potassium, low phosphate, high calcium":
      "==Low potassium, low phosphate, high calcium== is the reverse of rhabdomyolysis. Dying muscle cells release potassium and phosphate, and calcium falls as it deposits in damaged muscle.",
    "High potassium, low phosphate, high calcium":
      "==High potassium with low phosphate== is wrong on phosphate. Phosphate is released from muscle along with potassium.",
    "Low potassium, high phosphate, low calcium":
      "==Low potassium with high phosphate== is wrong on potassium. Muscle is the body's main potassium store, so breakdown raises it.",
    "Normal potassium, low phosphate, low calcium":
      "==Normal potassium, low phosphate== misses both. Myoglobin on dipstick without red cells means muscle breakdown, which raises potassium and phosphate.",
  },
  'ic_renal-0d148da43f': {
    "IV furosemide alone":
      "==Furosemide alone== deepens volume depletion and does not prevent myoglobin from damaging the tubules. Fluids come first.",
    "IV mannitol as the only treatment":
      "==Mannitol alone== has no proven benefit in rhabdomyolysis and can worsen kidney injury if volume is low.",
    "Urgent hemodialysis":
      "==Urgent hemodialysis== is for refractory hyperkalemia, acidosis or fluid overload. His creatinine is only mildly raised.",
    "Oral NSAIDs for pain":
      "==Oral NSAIDs== reduce kidney blood flow and add to the kidney injury.",
  },
  'ic_renal-8ef4a167e5': {
    "Prednisone":
      "==Prednisone== causes a painless proximal myopathy with normal CK over weeks to months. It does not cause rhabdomyolysis with dark urine.",
    "Allopurinol":
      "==Allopurinol== can cause a hypersensitivity rash (DRESS) but does not interact with statins to damage muscle.",
    "Indomethacin":
      "==Indomethacin== can harm the kidneys and stomach but does not cause rhabdomyolysis.",
    "Febuxostat":
      "==Febuxostat== is a xanthine oxidase inhibitor with cardiovascular warnings. It does not cause myopathy with statins.",
  },
  'ic_renal-6a74276e05': {
    "Medullary sponge kidney":
      "==Medullary sponge kidney== is a congenital dilation of collecting ducts causing stones and nephrocalcinosis. It is not linked to analgesic use.",
    "Chronic pyelonephritis":
      "==Chronic pyelonephritis== follows recurrent infections and reflux, with cortical scars over blunted calyces. Her culture is sterile.",
    "Renal tuberculosis":
      "==Renal tuberculosis== causes sterile pyuria but also strictures, calcification and often lung disease. Fifteen years of combination analgesics points elsewhere.",
    "IgA nephropathy":
      "==IgA nephropathy== causes hematuria after mucosal infections with red cell casts, not sterile pyuria with papillary calcification.",
  },
  'ic_renal-f52c5495d7': {
    "Constriction of the efferent arteriole":
      "==Efferent arteriole constriction== would raise filtration pressure. ACE inhibitors cause AKI by dilating the efferent arteriole.",
    "Allergic inflammation of the tubules":
      "==Allergic interstitial nephritis== from NSAIDs causes white cells, often with proteinuria, and a FeNa above 1%. His FeNa of 0.3% is prerenal.",
    "Crystal formation in the tubules":
      "==Crystal formation== in tubules follows acyclovir, methotrexate or ethylene glycol. NSAIDs do not form crystals.",
    "Direct damage to the glomerular basement membrane by antibodies":
      "==Anti-GBM antibodies== cause rapidly progressive glomerulonephritis with red cell casts, sometimes lung hemorrhage. They are not drug-induced.",
  },
  'ic_renal-0444e603c8': {
    "BUN of 92 mg/dL with no symptoms":
      "==BUN of 92 without symptoms== is not by itself an indication. Dialysis is started for uremic complications, not a number.",
    "Potassium of 5.6 mEq/L with a normal ECG":
      "==Potassium of 5.6 with a normal ECG== is treated with diet and binders. Urgent dialysis is for refractory, dangerous hyperkalemia.",
    "pH of 7.30 that responds to bicarbonate":
      "==pH 7.30 responding to bicarbonate== is managed medically. Only refractory acidosis needs urgent dialysis.",
    "Creatinine of 7 mg/dL in known CKD":
      "==Creatinine of 7 in known CKD== is not an indication alone. A pericardial rub means uremic pericarditis, which can cause tamponade.",
  },
  'ic_renal-ede9238297': {
    "Activated charcoal":
      "==Activated charcoal== does not bind lithium or other small ions such as iron and alcohols.",
    "Whole bowel irrigation alone":
      "==Whole bowel irrigation== helps after a sustained-release overdose, but this is chronic toxicity with lithium already absorbed.",
    "IV sodium bicarbonate":
      "==IV sodium bicarbonate== does not increase lithium clearance and can worsen hypokalemia.",
    "Oral sodium polystyrene sulfonate":
      "==Sodium polystyrene sulfonate== binds lithium weakly and slowly. A level of 4.2 with confusion and kidney injury needs dialysis.",
  },
  'ic_renal-b61647c64a': {
    "Infection of the dialysis access":
      "==Dialysis access infection== is the second leading cause of death, but cardiovascular disease causes about half of deaths.",
    "Hyperkalemia":
      "==Hyperkalemia== can cause sudden death, especially after missed sessions, but it is far less common than heart disease.",
    "Uremic bleeding":
      "==Uremic bleeding== from platelet dysfunction is uncommon with adequate dialysis.",
    "Malignancy":
      "==Malignancy== is somewhat more common in dialysis patients, but cardiovascular disease dominates.",
  },
  'ic_renal-5a2d0f7c1f': {
    "Warfarin-induced skin necrosis":
      "==Warfarin skin necrosis== appears in the first days of starting warfarin from transient protein C deficiency. It is not linked to high phosphate and PTH.",
    "Peripheral arterial disease":
      "==Peripheral arterial disease== causes distal ulcers on the toes with absent pulses. Her pulses are normal.",
    "Cholesterol emboli":
      "==Cholesterol emboli== follow vascular procedures and cause livedo reticularis, blue toes and eosinophilia.",
    "Pyoderma gangrenosum":
      "==Pyoderma gangrenosum== causes rapidly growing ulcers with purple undermined edges, often with IBD. It does not start as painful nodules in dialysis patients.",
  },
  'ic_renal-d224bce5aa': {
    "IV normal saline bolus":
      "==A saline bolus== adds volume to a patient with a JVP of 15 cm and crackles. The creatinine is rising from venous congestion.",
    "Stop all diuretics":
      "==Stopping all diuretics== worsens congestion. Decongestion often improves kidney function in cardiorenal syndrome.",
    "Urgent hemodialysis":
      "==Urgent hemodialysis== is kept for overload that does not respond to diuretics.",
    "IV vasopressin":
      "==IV vasopressin== is a vasopressor for shock. It retains water and does not treat heart failure.",
  },
  'ic_renal-93d84a743e': {
    "High-dose oral calcitriol started right away":
      "==High-dose calcitriol right away== raises gut absorption of phosphate and calcium. Phosphate must be controlled first.",
    "Parathyroidectomy":
      "==Parathyroidectomy== is for severe secondary hyperparathyroidism that fails medical treatment, including cinacalcet.",
    "High-dose calcium infusion":
      "==Calcium infusion== is for symptomatic hypocalcemia. With high phosphate it promotes vascular calcification.",
    "Bisphosphonate infusion":
      "==Bisphosphonate infusion== is avoided in advanced CKD and does not treat high phosphate or PTH.",
  },
  'ic_renal-7ee9c938c7': {
    "Osteitis fibrosa cystica":
      "==Osteitis fibrosa cystica== is high-turnover bone disease from high PTH. Her PTH is very low.",
    "Osteoporosis from steroids":
      "==Steroid osteoporosis== needs long-term glucocorticoid use, which is not described.",
    "Osteomalacia from vitamin D deficiency":
      "==Osteomalacia== shows wide unmineralized osteoid on biopsy, classically from aluminum or vitamin D deficiency. Over-suppressed PTH causes low turnover.",
    "Paget disease of bone":
      "==Paget disease== shows chaotic high turnover with raised alkaline phosphatase and enlarged bones.",
  },
  'ic_renal-d2e985fb0b': {
    "Primary hyperparathyroidism":
      "==Primary hyperparathyroidism== raises calcium, but it does not cause anemia and acute kidney injury with back pain.",
    "Rhabdomyolysis":
      "==Rhabdomyolysis== causes low calcium early as calcium deposits in damaged muscle.",
    "Tumor lysis syndrome":
      "==Tumor lysis syndrome== causes low calcium because released phosphate binds it.",
    "Ethylene glycol poisoning":
      "==Ethylene glycol poisoning== causes low calcium as oxalate binds it.",
  },
  'ic_renal-6cfe56f6f2': {
    "CT of abdomen and pelvis with IV contrast":
      "==CT with IV contrast== can hide stones within the contrast-filled collecting system and adds kidney risk. Stones are seen best without contrast.",
    "Plain abdominal x-ray":
      "==Plain abdominal x-ray== misses radiolucent uric acid stones and small stones over bone. It is used to follow known radiopaque stones.",
    "Intravenous pyelogram":
      "==Intravenous pyelogram== is outdated, slow and uses contrast. Non-contrast CT has replaced it.",
    "MRI of the abdomen":
      "==MRI== shows obstruction but is poor at showing stones themselves. It is reserved for pregnancy when ultrasound is unclear.",
  },
  'ic_renal-92aac4cc17': {
    "Urgent ureteroscopy":
      "==Urgent ureteroscopy== is for stones with infection, kidney failure, a solitary kidney or uncontrolled pain. She has none of these.",
    "Admission for IV antibiotics and fluids":
      "==IV antibiotics and admission== are for an infected obstructed kidney. She has no fever.",
    "Percutaneous nephrostomy":
      "==Percutaneous nephrostomy== drains an infected obstructed kidney. It is not needed for an uncomplicated stone.",
    "Shock wave lithotripsy today":
      "==Shock wave lithotripsy today== is not needed. Stones under 10 mm often pass with tamsulosin (medical expulsive therapy).",
  },
  'ic_renal-fec4ed776d': {
    "Discharge home with tamsulosin, fluids and pain relief":
      "==Discharge with tamsulosin== is for uncomplicated stones. Fever with an obstructing stone means an infected obstructed kidney, which can cause sepsis.",
    "Oral antibiotics and outpatient review":
      "==Oral antibiotics and outpatient review== are unsafe with fever and tachycardia. The kidney must be drained urgently.",
    "Shock wave lithotripsy in 2 weeks":
      "==Lithotripsy in 2 weeks== leaves pus trapped behind the stone. Drainage by stent or nephrostomy is needed now.",
    "Repeat the CT in 48 hours":
      "==Repeat CT in 48 hours== delays drainage of an infected, obstructed system.",
  },
  'ic_renal-36bfff29e1': {
    "Non-contrast CT":
      "==Non-contrast CT== is the best test outside pregnancy but exposes the fetus to radiation. Ultrasound comes first.",
    "CT urogram with IV contrast now":
      "==CT urogram with contrast== adds both radiation and contrast in pregnancy.",
    "Plain abdominal x-ray":
      "==Plain x-ray== adds radiation and misses many stones.",
    "Intravenous pyelogram":
      "==Intravenous pyelogram== uses contrast and several x-rays. It is outdated and avoided in pregnancy.",
  },
  'ic_renal-dd2a4523ae': {
    "Calcium oxalate":
      "==Calcium oxalate== stones are the most common type and are radiopaque on x-ray.",
    "Calcium phosphate":
      "==Calcium phosphate== stones are radiopaque and form in alkaline urine, as in type 1 RTA.",
    "Struvite":
      "==Struvite== stones are radiopaque staghorns from urease-producing bacteria.",
    "Cystine":
      "==Cystine== stones are faintly radiopaque and form in cystinuria, often in children. Gout with an invisible stone points to uric acid.",
  },
  'ic_renal-183fa2f05a': {
    "Overactive bladder":
      "==Overactive bladder== causes urgency and frequency but not flank pain relieved by a large void.",
    "Central diabetes insipidus with poor thirst":
      "==Central diabetes insipidus== causes constant large volumes of dilute urine, not intermittent large voids with pain.",
    "Interstitial cystitis":
      "==Interstitial cystitis== causes bladder pain relieved by voiding, not flank pain.",
    "Primary polydipsia":
      "==Primary polydipsia== causes steady large volumes from excess drinking. Intermittent obstruction releases a large volume after it clears.",
  },
  'ic_renal-7b4a53da45': {
    "Stop all dairy foods and calcium supplements":
      "==Stopping dairy and calcium== increases free oxalate in the gut, which is absorbed and raises stone risk. Normal dietary calcium binds oxalate.",
    "Eat a high-protein diet":
      "==A high-protein diet== raises urine calcium and uric acid and lowers citrate, all of which favor stones.",
    "Take vitamin C supplements":
      "==Vitamin C supplements== are metabolized to oxalate and raise stone risk.",
    "Avoid fruits and vegetables":
      "==Avoiding fruits and vegetables== lowers urine citrate, a natural stone inhibitor.",
  },
  'ic_renal-34223e841c': {
    "Furosemide":
      "==Furosemide== blocks calcium reabsorption in the loop of Henle and raises urine calcium.",
    "Acetazolamide":
      "==Acetazolamide== alkalinizes urine and lowers citrate, promoting calcium phosphate stones.",
    "Calcitriol":
      "==Calcitriol== increases gut calcium absorption and raises urine calcium.",
    "Spironolactone":
      "==Spironolactone== has no meaningful effect on urine calcium. Thiazides increase distal calcium reabsorption.",
  },
  'ic_renal-a1c80da2d8': {
    "Hydrochlorothiazide":
      "==Hydrochlorothiazide== lowers urine calcium and prevents calcium stones. Uric acid stones form because urine is too acidic.",
    "Low-calcium diet":
      "==A low-calcium diet== does not help uric acid stones and raises the risk of calcium oxalate stones.",
    "Vitamin C supplements":
      "==Vitamin C supplements== acidify urine and raise oxalate, worsening both stone types.",
    "Cranberry juice":
      "==Cranberry juice== acidifies urine, which promotes uric acid stones.",
  },
  'ic_renal-4aedc29d6f': {
    "Ciprofloxacin for 7 days":
      "==Ciprofloxacin== works but is kept for complicated infections because of tendon, nerve and C difficile risks, and resistance.",
    "IV ceftriaxone":
      "==IV ceftriaxone== is for pyelonephritis or sepsis. She has simple cystitis without fever or flank pain.",
    "Urine culture before any treatment":
      "==Urine culture before treatment== is not needed in uncomplicated cystitis in a healthy woman.",
    "Amoxicillin for 10 days":
      "==Amoxicillin== has high E coli resistance and is not recommended for empiric cystitis.",
  },
  'ic_renal-f1d2c450ca': {
    "Continue IV ceftriaxone for the full 14-day course":
      "==Continuing IV ceftriaxone== is unnecessary once she is afebrile and eating. Switching to an oral drug the organism is sensitive to is standard.",
    "Order a CT of the kidneys":
      "==A kidney CT== is for no improvement after 72 hours, to look for abscess or obstruction. She has improved.",
    "Stop antibiotics now":
      "==Stopping antibiotics now== undertreats pyelonephritis, which needs 7-14 days in total.",
    "Add IV gentamicin":
      "==Adding IV gentamicin== adds kidney and ear toxicity with no benefit; the organism is already covered.",
  },
  'ic_renal-7a012a7b19': {
    "Add an antifungal drug":
      "==An antifungal== is for candiduria in catheterized or immunocompromised patients. Persistent fever after 72 hours suggests abscess or obstruction.",
    "Switch to oral antibiotics and discharge":
      "==Switching to oral and discharging== ignores treatment failure.",
    "Repeat urinalysis only":
      "==Repeat urinalysis only== cannot show an abscess or obstruction. Imaging is needed.",
    "Cystoscopy":
      "==Cystoscopy== examines the bladder. The problem is in the kidney.",
  },
  'ic_renal-cd201b10c5': {
    "Oral nitrofurantoin at home":
      "==Oral nitrofurantoin== reaches high levels only in the bladder. It does not treat kidney infection.",
    "Oral ciprofloxacin at home":
      "==Oral ciprofloxacin== is avoided in pregnancy, and pyelonephritis in pregnancy needs admission.",
    "IV gentamicin and doxycycline":
      "==Gentamicin with doxycycline== is wrong: doxycycline harms fetal teeth and bone, and gentamicin risks fetal hearing loss.",
    "Observation and fluids only":
      "==Observation and fluids== leave pyelonephritis untreated. In pregnancy it can cause sepsis and preterm labor.",
  },
  'ic_renal-e9a2b7ca48': {
    "No treatment while she has no symptoms":
      "==No treatment== is wrong in pregnancy. Asymptomatic bacteriuria leads to pyelonephritis in up to 30% if untreated.",
    "Ciprofloxacin for 3 days":
      "==Ciprofloxacin== is avoided in pregnancy because of effects on fetal cartilage.",
    "Trimethoprim-sulfamethoxazole for 3 days":
      "==TMP-SMX in the first trimester== is a folate antagonist linked to neural tube defects. It is avoided early in pregnancy.",
    "Repeat the culture after delivery":
      "==Repeat culture after delivery== leaves bacteriuria untreated through pregnancy.",
  },
  'ic_renal-c55bbd41df': {
    "No further testing is needed":
      "==No further testing== is wrong in pregnancy. A test of cure is needed because persistent bacteriuria raises pyelonephritis risk.",
    "Start lifelong daily antibiotic prophylaxis":
      "==Lifelong prophylaxis== is not needed after one episode. Suppression is considered for recurrent infection in pregnancy.",
    "Renal ultrasound":
      "==Renal ultrasound== is for pyelonephritis that fails to improve, not uncomplicated cystitis.",
    "Cystoscopy after delivery":
      "==Cystoscopy after delivery== is not indicated after one cured cystitis.",
  },
  'ic_renal-59429114d3': {
    "Daily ciprofloxacin for a year":
      "==Daily ciprofloxacin== promotes resistance and side effects. If prophylaxis is used, nitrofurantoin or TMP-SMX is preferred.",
    "Cystoscopy with biopsy":
      "==Cystoscopy with biopsy== is for hematuria or suspected structural disease. Recurrent cured cystitis does not need it.",
    "Oral hormone replacement therapy":
      "==Oral hormone replacement== does not reduce UTIs. Vaginal estrogen restores protective lactobacilli.",
    "Avoidance of all sexual activity":
      "==Avoiding all sexual activity== is neither needed nor reasonable.",
  },
  'ic_renal-ffa6562189': {
    "Daily cranberry juice alone":
      "==Cranberry juice alone== has weak evidence. Spermicide, which disrupts vaginal flora, should be stopped.",
    "Cystoscopy to look for a cause":
      "==Cystoscopy== is not needed for uncomplicated recurrent UTIs in young women.",
    "Long-term daily ciprofloxacin for at least a year":
      "==Daily ciprofloxacin for a year== is excessive. Single-dose postcoital prophylaxis matches her pattern.",
    "CT urogram":
      "==A CT urogram== looks for structural problems that are unlikely in a healthy young woman.",
  },
  'ic_renal-d3d8771a50': {
    "Simple renal cyst":
      "==A simple renal cyst== is thin-walled and fluid-filled. It does not cause fever and weight loss.",
    "Renal cell carcinoma":
      "==Renal cell carcinoma== can cause fever and weight loss, but a recent UTI followed by flank pain and fever points to an abscess.",
    "Emphysematous pyelonephritis":
      "==Emphysematous pyelonephritis== shows gas in the kidney on CT, usually in poorly controlled diabetes, with severe illness.",
    "Renal vein thrombosis":
      "==Renal vein thrombosis== causes flank pain and hematuria, often in nephrotic syndrome. It does not follow a UTI with fever.",
  },
  'ic_renal-777bcb7179': {
    "Lipids leak into the blood from damaged glomeruli":
      "==Lipids leaking from glomeruli== is backward. Damaged glomeruli lose protein into the urine; lipids rise because the liver overproduces them.",
    "Steroid treatment raises cholesterol":
      "==Steroid treatment== can raise lipids, but nephrotic hyperlipidemia occurs before any treatment.",
    "Low thyroid hormone is lost in the urine":
      "==Thyroid hormone loss in urine== can happen with binding proteins, but it is not the main cause of high cholesterol.",
    "Edema fluid in the tissues blocks lipid clearance by the lymph":
      "==Edema blocking lymphatic clearance== is not a mechanism. Low oncotic pressure triggers hepatic lipoprotein synthesis.",
  },
  'ic_renal-dff57616d7': {
    "Nodular glomerulosclerosis":
      "==Nodular glomerulosclerosis== (Kimmelstiel-Wilson) is a late finding after many years of diabetes.",
    "Macroalbuminuria":
      "==Macroalbuminuria== comes after years of microalbuminuria. It is not the earliest change.",
    "Thickening of the tubular walls":
      "==Tubular wall thickening== is not the first change. The glomerulus filters more in early diabetes.",
    "Reduced GFR":
      "==Reduced GFR== is late. GFR first rises from hyperfiltration before falling.",
  },
  'ic_renal-e3b50f038e': {
    "Wire loop lesions":
      "==Wire loop lesions== are thick subendothelial deposits in diffuse proliferative lupus nephritis.",
    "Crescents":
      "==Crescents== are proliferating cells in Bowman space in rapidly progressive glomerulonephritis.",
    "Subepithelial humps":
      "==Subepithelial humps== are immune complexes in post-streptococcal glomerulonephritis.",
    "Spike and dome deposits":
      "==Spike and dome deposits== are seen on silver stain in membranous nephropathy.",
  },
  'ic_renal-77f00f7c32': {
    "Minimal change disease":
      "==Minimal change disease== causes nephrotic syndrome mostly in children and with NSAIDs or Hodgkin lymphoma. Membranous is linked to solid tumors such as colon cancer.",
    "IgA nephropathy":
      "==IgA nephropathy== causes hematuria after mucosal infections, not heavy proteinuria with a hidden cancer.",
    "Post-streptococcal GN":
      "==Post-streptococcal glomerulonephritis== causes nephritic syndrome with low C3 weeks after strep infection.",
    "Alport syndrome":
      "==Alport syndrome== is inherited, with hematuria, hearing loss and eye findings, usually starting young.",
  },
  'ic_renal-6a730196db': {
    "Diffuse mesangial IgA deposits":
      "==Mesangial IgA deposits== are IgA nephropathy, with hematuria after infections.",
    "Kimmelstiel-Wilson nodules":
      "==Kimmelstiel-Wilson nodules== are diabetic nephropathy.",
    "Linear IgG along the glomerular basement membrane":
      "==Linear IgG along the GBM== is anti-GBM disease, with lung hemorrhage.",
    "Subepithelial humps with low C3":
      "==Subepithelial humps with low C3== are post-streptococcal glomerulonephritis. HIV causes collapsing FSGS with large echogenic kidneys.",
  },
  'ic_renal-b68568e5e1': {
    "Post-streptococcal glomerulonephritis":
      "==Post-streptococcal glomerulonephritis== lowers C3, which recovers in about 8 weeks.",
    "Lupus nephritis":
      "==Lupus nephritis== lowers C3 and C4 through immune complex consumption.",
    "Membranoproliferative glomerulonephritis":
      "==Membranoproliferative glomerulonephritis== lowers complement, often from hepatitis C or C3 nephritic factor.",
    "Endocarditis-associated glomerulonephritis":
      "==Endocarditis-associated glomerulonephritis== lowers complement through circulating immune complexes.",
  },
  'ic_renal-6b0ae34157': {
    "Anti-GBM antibody":
      "==Anti-GBM antibody== tests for Goodpasture disease, which has normal complement and lung hemorrhage, not purpura.",
    "Antistreptolysin O and anti-DNase B titers":
      "==Strep titers== diagnose post-streptococcal glomerulonephritis, which follows a throat or skin infection and lowers C3 but not usually C4.",
    "Serum IgA level":
      "==Serum IgA== is not diagnostic. IgA vasculitis has normal complement.",
    "c-ANCA (PR3) antibody":
      "==c-ANCA== tests for granulomatosis with polyangiitis, which has normal complement and sinus disease.",
  },
  'ic_renal-0546e1716c': {
    "c-ANCA (PR3) antibody":
      "==c-ANCA== goes with granulomatosis with polyangiitis, which usually affects the sinuses and ears as well.",
    "Anti-double-stranded DNA":
      "==Anti-dsDNA== tests for lupus, which has rash, arthritis and low complement.",
    "Antistreptolysin O":
      "==Antistreptolysin O== tests for recent strep infection. Post-streptococcal GN does not cause hemoptysis.",
    "Cryoglobulins":
      "==Cryoglobulins== are found with hepatitis C, purpura and low complement, not lung hemorrhage.",
  },
  'ic_renal-e50d2539a5': {
    "Post-streptococcal glomerulonephritis":
      "==Post-streptococcal glomerulonephritis== appears 1-3 weeks after infection, with low C3. Hematuria within 2 days is IgA nephropathy.",
    "Thin basement membrane disease":
      "==Thin basement membrane disease== causes persistent mild hematuria without red cell casts or hypertension.",
    "Lupus nephritis":
      "==Lupus nephritis== lowers complement and comes with systemic features.",
    "Acute interstitial nephritis":
      "==Acute interstitial nephritis== causes white cells and casts after a drug, not red cell casts after a cold.",
  },
  'ic_renal-8218608f34': {
    "Episodes of gross hematuria":
      "==Episodes of gross hematuria== are typical of IgA nephropathy but do not predict progression.",
    "Onset after a sore throat":
      "==Onset after a sore throat== is common and has no prognostic value.",
    "Normal serum complement":
      "==Normal complement== is expected in IgA nephropathy and does not predict outcome.",
    "Female sex":
      "==Female sex== is not a risk factor. Persistent proteinuria over 1 g/day, hypertension and reduced GFR predict progression.",
  },
  'ic_renal-99355a6019': {
    "Normal-shaped red cells":
      "==Normal-shaped red cells== suggest bleeding from the lower tract. Glomerular cells are dysmorphic.",
    "Blood clots in the urine":
      "==Blood clots== suggest bleeding from the lower tract. Urokinase in glomerular filtrate prevents clotting.",
    "Blood only at the end of voiding":
      "==Blood at the end of voiding== (terminal hematuria) points to the bladder neck or prostate.",
    "Calcium oxalate crystals":
      "==Calcium oxalate crystals== suggest stones, not glomerular bleeding.",
  },
  'ic_renal-73b2c2a0f9': {
    "Acute tubular necrosis":
      "==Acute tubular necrosis== shows muddy brown granular casts after ischemia or toxins.",
    "Prerenal azotemia":
      "==Prerenal azotemia== has a bland sediment and a FeNa under 1%.",
    "Acute pyelonephritis":
      "==Acute pyelonephritis== causes fever, flank pain and a positive culture.",
    "Rapidly progressive glomerulonephritis":
      "==Rapidly progressive GN== shows red cell casts, not white cell casts after a new drug.",
  },
  'ic_renal-b6aec6a4a6': {
    "Restart the penicillin at a lower dose":
      "==Restarting the penicillin== would worsen the interstitial nephritis.",
    "IV cyclophosphamide":
      "==IV cyclophosphamide== treats severe vasculitis or lupus nephritis, not drug-induced interstitial nephritis.",
    "Plasma exchange":
      "==Plasma exchange== treats anti-GBM disease and some vasculitides. It has no role in AIN.",
    "No change; wait another month":
      "==Waiting another month== risks permanent fibrosis. Steroids help when kidney function does not improve after stopping the drug.",
  },
  'ic_renal-86bbaf2083': {
    "Recurrent bacterial cystitis":
      "==Recurrent bacterial cystitis== has positive cultures. Hers are repeatedly negative.",
    "Overactive bladder":
      "==Overactive bladder== causes urgency and frequency but not pain that worsens with filling.",
    "Bladder carcinoma":
      "==Bladder carcinoma== usually causes painless hematuria in older smokers.",
    "Urethral diverticulum":
      "==Urethral diverticulum== causes dribbling, dysuria and a tender anterior vaginal wall mass.",
  },
  'ic_renal-1b04f0d305': {
    "Long-term nitrofurantoin":
      "==Long-term nitrofurantoin== is for recurrent bacterial infection. Interstitial cystitis is sterile.",
    "Cystectomy":
      "==Cystectomy== is a last resort for severe refractory disease.",
    "Intravesical BCG":
      "==Intravesical BCG== treats non-invasive bladder cancer.",
    "Daily oxybutynin as the only therapy":
      "==Oxybutynin alone== treats urgency incontinence but not the pain of interstitial cystitis.",
  },
  'ic_renal-7ef6ce1c4e': {
    "Oxybutynin":
      "==Oxybutynin== treats urge incontinence. Leaking with cough and a hypermobile urethra is stress incontinence.",
    "Bethanechol":
      "==Bethanechol== stimulates bladder contraction for retention. It does not help stress incontinence.",
    "Intermittent self-catheterization":
      "==Intermittent self-catheterization== is for overflow incontinence with a large residual volume.",
    "Tamsulosin":
      "==Tamsulosin== relaxes the bladder neck in men with BPH and could worsen stress leakage.",
  },
  'ic_renal-7abf951122': {
    "Oral oxybutynin":
      "==Oral oxybutynin== treats urge incontinence, not stress incontinence.",
    "Indwelling urinary catheter":
      "==An indwelling catheter== is a last resort and carries infection risk.",
    "Intravesical BCG":
      "==Intravesical BCG== is for bladder cancer.",
    "Bladder training alone":
      "==Bladder training alone== treats urge incontinence. She has failed conservative stress therapy.",
  },
  'ic_renal-d977b7ff27': {
    "Urodynamic testing now":
      "==Urodynamic testing now== is premature. Mild postpartum stress incontinence often improves on its own.",
    "Midurethral sling surgery within the month":
      "==Midurethral sling surgery== is for persistent stress incontinence after conservative treatment, usually after childbearing is complete.",
    "Start an antimuscarinic":
      "==An antimuscarinic== treats urge incontinence, not stress leaking.",
    "Long-term indwelling catheter":
      "==A long-term catheter== is not appropriate for mild stress incontinence.",
  },
  'ic_renal-3839349075': {
    "Midurethral sling":
      "==Midurethral sling== treats stress incontinence. She does not leak when coughing.",
    "Pessary":
      "==A pessary== supports prolapse or stress incontinence, not urge incontinence.",
    "Bethanechol":
      "==Bethanechol== increases bladder contraction and would worsen urgency.",
    "Clean intermittent catheterization":
      "==Clean intermittent catheterization== is for overflow incontinence with retention.",
  },
  'ic_renal-8b9c652ec5': {
    "Oral oxybutynin":
      "==Oxybutynin== treats urgency but not the underlying atrophy, and can worsen dryness.",
    "Midurethral sling":
      "==Midurethral sling== treats stress incontinence. Her symptoms are urgency with atrophy.",
    "Long-term antibiotics":
      "==Long-term antibiotics== are for recurrent proven infections.",
    "Pessary fitting":
      "==Pessary fitting== supports prolapse. Vaginal atrophy improves with local estrogen.",
  },
  'ic_renal-cb929259fc': {
    "Oxybutynin":
      "==Oxybutynin== relaxes the bladder and would worsen retention.",
    "Pelvic floor muscle exercises alone":
      "==Pelvic floor exercises== help stress incontinence, not a bladder that cannot empty.",
    "Midurethral sling":
      "==A midurethral sling== increases outlet resistance and would worsen retention.",
    "Desmopressin at night":
      "==Desmopressin== reduces urine production at night but does not help a neurogenic bladder empty.",
  },
  'ic_renal-a5e0697e0c': {
    "Long-term indwelling Foley":
      "==A long-term indwelling Foley== carries the highest infection risk.",
    "Suprapubic catheter for all patients":
      "==A suprapubic catheter== is still an indwelling catheter with infection risk. It is used when intermittent catheterization is not possible.",
    "Condom catheter":
      "==A condom catheter== is for men and does not empty a retaining bladder.",
    "Daily prophylactic antibiotics":
      "==Daily prophylactic antibiotics== promote resistance and are not recommended.",
  },
  'ic_renal-6843ac9cdf': {
    "Cystoscopy":
      "==Cystoscopy== is for hematuria or suspected bladder lesions.",
    "CT of the pelvis":
      "==CT of the pelvis== is not part of the initial evaluation of incontinence.",
    "Urodynamic testing first":
      "==Urodynamic testing first== is for complex or refractory cases or before surgery.",
    "Renal ultrasound":
      "==Renal ultrasound== looks at the kidneys. Mixed incontinence is first characterized with a voiding diary.",
  },
  'ic_renal-b73c6540c5': {
    "Start oxybutynin":
      "==Oxybutynin== has anticholinergic effects that worsen confusion in dementia.",
    "Place an indwelling catheter":
      "==An indwelling catheter== raises infection risk and does not find the cause.",
    "MRI of the brain":
      "==MRI of the brain== is not first. New incontinence with drowsiness suggests infection.",
    "Pelvic floor exercises":
      "==Pelvic floor exercises== need cooperation and do not treat a sudden change from infection.",
  },
  'ic_renal-f8d97f6373': {
    "Repeat urinalysis in 6 months":
      "==Repeating urinalysis in 6 months== delays diagnosis. Painless gross hematuria in an older smoker is bladder cancer until proven otherwise.",
    "Renal biopsy":
      "==Renal biopsy== is for glomerular disease with red cell casts or proteinuria. He has neither.",
    "Treat empirically for cystitis":
      "==Empiric cystitis treatment== is wrong with a negative culture. It delays a cancer workup.",
    "PSA level only":
      "==PSA only== screens for prostate cancer. It does not examine the upper tract or bladder lining.",
  },
  'ic_renal-c3361f9012': {
    "Renal ultrasound alone":
      "==Renal ultrasound alone== can miss small bladder and upper tract tumors. The bladder must be looked at directly.",
    "Transrectal prostate biopsy":
      "==Transrectal prostate biopsy== is for a raised PSA or abnormal prostate exam, not hematuria alone.",
    "Urine culture":
      "==Urine culture== is already negative and does not find a tumor.",
    "Serum creatinine":
      "==Serum creatinine== measures kidney function. It does not locate the source of bleeding.",
  },
  'ic_renal-7c4565aed0': {
    "Annual urine dipstick for blood":
      "==An annual dipstick== has many false positives and has not been shown to reduce bladder cancer deaths.",
    "Annual urine cytology":
      "==Annual urine cytology== misses many low-grade tumors and is not a recommended screening test.",
    "Cystoscopy every 3 years":
      "==Cystoscopy every 3 years== is invasive and not recommended in people without symptoms. Smoking cessation lowers her risk most.",
    "CT urogram every 5 years":
      "==CT urogram every 5 years== adds radiation and contrast with no proven benefit.",
  },
  'ic_renal-f08a3cdd7d': {
    "Radical cystectomy":
      "==Radical cystectomy== is for muscle-invasive tumors or high-risk tumors that fail BCG.",
    "Systemic chemotherapy only":
      "==Systemic chemotherapy only== is for metastatic disease. Non-invasive tumors are treated inside the bladder.",
    "External beam radiation":
      "==External beam radiation== is used for some muscle-invasive tumors as part of bladder-sparing treatment.",
    "No further treatment or follow-up":
      "==No further treatment== is wrong. Non-invasive bladder cancer recurs often and needs BCG and regular cystoscopy.",
  },
  'ic_renal-89b5de68ce': {
    "Repeat TURBT with intravesical BCG only":
      "==Repeat TURBT with BCG== is for non-muscle-invasive tumors. BCG does not reach muscle-invasive disease.",
    "Watchful waiting":
      "==Watchful waiting== allows spread of a curable cancer.",
    "Intravesical mitomycin alone":
      "==Intravesical mitomycin alone== treats superficial tumors. It cannot reach muscle-invasive disease.",
    "Partial nephrectomy":
      "==Partial nephrectomy== is for small kidney tumors, not bladder cancer.",
  },
  'ic_renal-d65cccaf8f': {
    "Anterior urethra":
      "==Anterior urethral bleeding== appears at the start of the stream (initial hematuria).",
    "Glomerulus":
      "==Glomerular bleeding== colors the urine throughout the stream, often brown with casts.",
    "Renal pelvis":
      "==Renal pelvis bleeding== colors the whole stream.",
    "Proximal ureter at the pelviureteric junction":
      "==Pelviureteric junction bleeding== colors the whole stream. Terminal hematuria comes from the bladder neck, trigone or prostate.",
  },
  'ic_renal-ce557eba0f': {
    "Kidney":
      "==Kidney bleeding== colors the whole stream (total hematuria).",
    "Bladder dome":
      "==Bladder dome bleeding== usually colors the whole stream.",
    "Ureter":
      "==Ureteral bleeding== colors the whole stream.",
    "Glomerulus":
      "==Glomerular bleeding== colors the whole stream with dysmorphic cells. Blood only at the start points to the urethra.",
  },
  'ic_renal-6728ea720f': {
    "Rhabdomyolysis":
      "==Rhabdomyolysis== also gives a positive heme dipstick without red cells, but haptoglobin is normal and CK is very high.",
    "Kidney stone":
      "==A kidney stone== causes real red cells in the urine with colic.",
    "Bladder cancer":
      "==Bladder cancer== causes real red cells on microscopy.",
    "IgA nephropathy":
      "==IgA nephropathy== causes dysmorphic red cells and casts. Low haptoglobin with high LDH means red cells are breaking down in the blood.",
  },
  'ic_renal-bc65a02972': {
    "Cystoscopy":
      "==Cystoscopy== is for persistent hematuria in older patients or those with risk factors. Exercise hematuria clears within days.",
    "CT urogram":
      "==CT urogram== adds radiation for transient, benign hematuria after a marathon.",
    "Renal biopsy to exclude IgA disease":
      "==Renal biopsy== is for persistent glomerular hematuria with protein, casts or kidney dysfunction.",
    "Check anti-GBM antibodies":
      "==Anti-GBM antibodies== test for Goodpasture disease, which causes hemoptysis and red cell casts.",
  },
  'ic_renal-7489e4eda5': {
    "Dehydration from vomiting":
      "==Dehydration== raises hemoglobin slightly, but not to 19.2, and he has no vomiting described.",
    "JAK2 mutation in the marrow":
      "==A JAK2 mutation== causes polycythemia vera, with high white cells, platelets and splenomegaly. A flank mass with hematuria points to renal cell carcinoma.",
    "Chronic hypoxia from years of smoking":
      "==Chronic hypoxia from smoking== raises hemoglobin mildly through carboxyhemoglobin. It does not explain a flank mass.",
    "Testosterone made by the tumor":
      "==Testosterone from the tumor== is not a feature of renal cell carcinoma. The tumor makes EPO.",
  },
  'ic_renal-7377e65012': {
    "High capillary hydrostatic pressure from heart failure":
      "==High hydrostatic pressure== drives edema in heart failure. His problem is protein loss, lowering oncotic pressure.",
    "Increased capillary permeability":
      "==Increased capillary permeability== drives edema in sepsis and burns.",
    "Lymphatic obstruction":
      "==Lymphatic obstruction== causes lymphedema, as after node dissection or filariasis.",
    "Venous valve failure":
      "==Venous valve failure== causes chronic venous insufficiency with stasis changes.",
  },
  'ic_renal-749caacacb': {
    "Loop diuretic":
      "==Loop diuretics== block calcium reabsorption in the thick ascending limb, raising urine calcium and lowering blood calcium.",
    "Carbonic anhydrase inhibitor":
      "==Carbonic anhydrase inhibitors== cause a normal gap acidosis and calcium phosphate stones. They do not lower urine calcium.",
    "Potassium-sparing diuretic":
      "==Potassium-sparing diuretics== have little effect on calcium handling.",
    "Osmotic diuretic":
      "==Osmotic diuretics== such as mannitol increase urine of all solutes. They do not help calcium balance.",
  },
  'ic_renal-3759f9c3b3': {
    "Metabolic alkalosis":
      "==Metabolic alkalosis== is caused by loop and thiazide diuretics. Acetazolamide wastes bicarbonate.",
    "Anion gap metabolic acidosis":
      "==Anion gap acidosis== needs an unmeasured acid such as lactate or ketones. Bicarbonate loss is a normal gap acidosis.",
    "Respiratory acidosis":
      "==Respiratory acidosis== means CO2 retention. Acetazolamide actually stimulates breathing, which is why it helps at altitude.",
    "No acid-base change":
      "==No change== is wrong. Blocking proximal bicarbonate reabsorption causes a mild normal gap acidosis.",
  },
  'ic_renal-220afb723a': {
    "High potassium, low bicarbonate and low uric acid":
      "==High potassium, low bicarbonate== is the pattern of potassium-sparing diuretics. Loop diuretics waste potassium and cause alkalosis.",
    "Low potassium, low bicarbonate, high calcium":
      "==High calcium== is a thiazide effect. Loop diuretics lower serum calcium.",
    "High sodium, high potassium, high calcium":
      "==High sodium and potassium== are not caused by loop diuretics, which lower both.",
    "Normal electrolytes with high calcium":
      "==Normal electrolytes with high calcium== describes a thiazide. High-dose furosemide changes potassium, bicarbonate and uric acid.",
  },
  'ic_renal-948dbb1dcb': {
    "Add azithromycin":
      "==Adding azithromycin== treats atypical pneumonia. Fever, cough and rash within days of nitrofurantoin is an acute drug reaction.",
    "Increase the dose":
      "==Increasing the dose== would worsen a hypersensitivity reaction.",
    "Start IV heparin":
      "==IV heparin== treats pulmonary embolism, which does not cause rash and bilateral basal opacities with effusions.",
    "Bronchoscopy with lavage":
      "==Bronchoscopy== is not needed first. Acute nitrofurantoin lung toxicity improves within days of stopping the drug.",
  },
  'ic_renal-2ba9b62d9e': {
    "In utero shunt to drain the dilated kidney now":
      "==An in utero shunt== is for bladder outlet obstruction with low amniotic fluid. Mild one-sided dilation with normal fluid does not need it.",
    "Early delivery at 34 weeks":
      "==Early delivery== adds prematurity without benefit. The kidney is not at risk now.",
    "Amnioinfusion":
      "==Amnioinfusion== treats low fluid. Her fluid is normal.",
    "Termination counseling":
      "==Termination counseling== is not appropriate. Mild pelviectasis is common and usually resolves.",
  },
  'ic_renal-fd0167a0eb': {
    "Non-contrast CT of the abdomen":
      "==Non-contrast CT== finds stones best but exposes a child to radiation. Ultrasound comes first.",
    "Voiding cystourethrogram":
      "==Voiding cystourethrogram== looks for reflux after febrile UTIs. It does not evaluate painless hematuria.",
    "Renal biopsy":
      "==Renal biopsy== is for glomerular disease with casts, protein or kidney dysfunction.",
    "Plain abdominal x-ray":
      "==Plain abdominal x-ray== misses many stones and does not show the kidneys well.",
  },
  'ic_renal-b49fd68930': {
    "Bright red urine with clots at the end of the stream":
      "==Bright red urine with clots== suggests a lower tract source. Glomerular bleeding does not clot.",
    "Pain at the urethral opening":
      "==Pain at the urethral opening== suggests local irritation or infection.",
    "Recent fall onto the perineum":
      "==A fall onto the perineum== suggests urethral trauma.",
    "Burning on urination with fever":
      "==Burning with fever== suggests urinary infection, not glomerular disease.",
  },
  'ic_renal-443ceb54ad': {
    "Renal biopsy":
      "==Renal biopsy== is not a first-line test in a newborn.",
    "Voiding cystourethrogram first":
      "==Voiding cystourethrogram first== is for suspected posterior urethral valves after ultrasound, not for every oliguric newborn.",
    "Nuclear renal scan":
      "==Nuclear renal scan== measures function later. Ultrasound shows structure and obstruction at the bedside.",
    "CT with contrast":
      "==CT with contrast== adds radiation and contrast in a newborn with poor kidney function.",
  },
  'ic_renal-305eac6a25': {
    "Primary nocturnal enuresis":
      "==Primary nocturnal enuresis== is nighttime wetting only, in an otherwise healthy child.",
    "Type 1 diabetes mellitus":
      "==Type 1 diabetes== causes thirst, weight loss and polyuria, not a weak stream with infections and hypertension.",
    "Constipation":
      "==Constipation== can cause wetting and UTIs, but not a weak stream, proteinuria, hypertension and poor growth.",
    "Minimal change disease":
      "==Minimal change disease== causes heavy proteinuria with edema, not a weak stream or infections.",
  },
  'ic_renal-a65a33f04f': {
    "Renal ultrasound":
      "==Renal ultrasound== is not needed for typical primary nocturnal enuresis with a normal exam.",
    "Spine MRI":
      "==Spine MRI== is for daytime symptoms with neurologic signs or back findings.",
    "Voiding cystourethrogram":
      "==Voiding cystourethrogram== is for febrile UTIs, not isolated bedwetting.",
    "Start desmopressin":
      "==Starting desmopressin== skips the evaluation. Urinalysis excludes diabetes, infection and concentrating defects first.",
  },
  'ic_renal-e28829f437': {
    "Oxybutynin":
      "==Oxybutynin== treats daytime urge symptoms. It does not help primary nocturnal enuresis on its own.",
    "Imipramine as first line":
      "==Imipramine== works but has cardiac toxicity and relapse after stopping. It is a third-line drug.",
    "Punishment for wet nights":
      "==Punishment== worsens shame and does not improve bedwetting.",
    "Waking her every hour":
      "==Hourly waking== disrupts sleep and is not effective long term.",
  },
  'ic_renal-0647dfd5bb': {
    "Primary nocturnal enuresis":
      "==Primary nocturnal enuresis== means never having been dry. He was dry for 3 years.",
    "Obstructive sleep apnea":
      "==Obstructive sleep apnea== can cause secondary bedwetting but not thirst and weight loss.",
    "Psychological stress":
      "==Psychological stress== causes secondary enuresis but not thirst, polyuria and weight loss.",
    "Vesicoureteral reflux":
      "==Vesicoureteral reflux== causes febrile UTIs, not thirst and weight loss.",
  },
  'ic_renal-7b0cd2f56c': {
    "Start desmopressin":
      "==Desmopressin== reduces night urine but does not treat the constipation that presses on the bladder.",
    "Order a voiding cystourethrogram":
      "==Voiding cystourethrogram== is for febrile UTIs. Her urinalysis is normal.",
    "Start oxybutynin":
      "==Oxybutynin== relaxes the bladder but worsens constipation.",
    "Refer for psychiatric assessment":
      "==Psychiatric referral== is not first. A stool-filled rectum explains wetting and soiling.",
  },
  'ic_renal-fc44e06158': {
    "Enuresis alarm":
      "==An enuresis alarm== treats primary nocturnal enuresis. New daytime wetting with leg weakness is neurologic.",
    "Renal ultrasound only":
      "==Renal ultrasound only== misses the spinal cause suggested by the hair tuft.",
    "Desmopressin trial":
      "==A desmopressin trial== treats nighttime polyuria, not a neurogenic bladder.",
    "Reassurance and review in 6 months":
      "==Reassurance== risks permanent nerve damage from a tethered cord.",
  },
  'ic_renal-857be82af2': {
    "Grade I":
      "==Grade I== fills only the ureter, without reaching the kidney.",
    "Grade II":
      "==Grade II== reaches the renal pelvis and calyces without dilation.",
    "Grade III":
      "==Grade III== shows mild to moderate dilation of the ureter and pelvis with mild blunting of the calyces.",
    "Grade V":
      "==Grade V== shows a severely dilated, tortuous ureter with loss of the papillary impressions.",
  },
  'ic_renal-0b008654ae': {
    "Ureteral reimplantation surgery in the next month":
      "==Ureteral reimplantation== is for high-grade reflux with breakthrough infections or scarring.",
    "Nephrectomy of the affected side":
      "==Nephrectomy== is for a non-functioning, infected kidney, not low-grade reflux.",
    "Long-term indwelling catheter":
      "==A long-term catheter== is not used for reflux and adds infection risk.",
    "Repeat VCUG every month":
      "==Monthly VCUG== adds radiation and catheter trauma. Low-grade reflux often resolves.",
  },
  'ic_renal-e03b6d9388': {
    "Voiding cystourethrogram":
      "==Voiding cystourethrogram== shows reflux grade, not renal scarring.",
    "Plain abdominal x-ray":
      "==Plain abdominal x-ray== cannot show cortical scars.",
    "Non-contrast CT":
      "==Non-contrast CT== adds radiation and is not the standard test for scarring.",
    "Intravenous pyelogram":
      "==Intravenous pyelogram== is outdated, uses contrast and is less sensitive than DMSA.",
  },
  'ic_renal-80297bc82e': {
    "Voiding cystourethrogram now":
      "==VCUG now== is not needed after a first febrile UTI with a normal ultrasound. It is for abnormal ultrasound or recurrence.",
    "DMSA scan":
      "==DMSA scan== looks for scarring and is done later in selected children.",
    "CT of the abdomen":
      "==CT of the abdomen== adds radiation without need.",
    "No further testing":
      "==No testing== misses structural problems such as obstruction. Ultrasound is recommended after the first febrile UTI under 2.",
  },
  'ic_renal-044b7a7bce': {
    "Bag attached to the perineum":
      "==A bag specimen== is often contaminated by skin flora. A positive result cannot be trusted.",
    "Clean-catch specimen":
      "==A clean-catch specimen== needs a toilet-trained child.",
    "Squeezing a wet diaper":
      "==Squeezing a diaper== gives a contaminated sample.",
    "Waiting for a midstream sample":
      "==Waiting for a midstream sample== is impractical in an infant in diapers.",
  },
  'ic_renal-c79523e743': {
    "24-hour urine protein collection":
      "==24-hour urine collection== is for persistent proteinuria. Transient proteinuria after illness is common.",
    "Renal biopsy":
      "==Renal biopsy== is for persistent proteinuria with hematuria, hypertension or kidney dysfunction.",
    "Start an ACE inhibitor and recheck in a month":
      "==Starting an ACE inhibitor== is premature without confirmed persistent proteinuria.",
    "Renal ultrasound":
      "==Renal ultrasound== is not needed for transient proteinuria.",
  },
  'ic_renal-31b28d8cf8': {
    "Start prednisone for minimal change disease":
      "==Prednisone for minimal change disease== is wrong. MCD causes heavy proteinuria with edema around the clock.",
    "Start an ACE inhibitor":
      "==An ACE inhibitor== is not needed. Orthostatic proteinuria is benign.",
    "Renal biopsy":
      "==Renal biopsy== is not needed for orthostatic proteinuria.",
    "Restrict dietary protein":
      "==Restricting dietary protein== is harmful in a growing teenager and unnecessary.",
  },
  'ic_renal-00229487eb': {
    "Insert a Foley catheter":
      "==A Foley catheter== can turn a partial urethral tear into a complete one. The urethra must be imaged first.",
    "CT cystogram":
      "==A CT cystogram== tests for bladder injury. It needs a catheter, which must wait until the urethra is cleared.",
    "Cystoscopy":
      "==Cystoscopy== is not the first test for suspected urethral injury.",
    "Renal ultrasound":
      "==Renal ultrasound== does not show the urethra.",
  },
  'ic_renal-5dc88b4be9': {
    "Immediate open urethroplasty within 24 hours":
      "==Immediate urethroplasty== in swollen, bleeding tissue has poor results. Repair is delayed for months.",
    "Foley catheter through the tear":
      "==A Foley catheter through the tear== risks making the injury worse.",
    "Observation without drainage":
      "==Observation without drainage== leaves him unable to void.",
    "Urgent cystectomy":
      "==Cystectomy== has no role in urethral trauma.",
  },
  'ic_renal-a45849d533': {
    "Retrograde urethrogram":
      "==Retrograde urethrogram== is for blood at the meatus with pelvic fracture. Flank trauma points to the kidney.",
    "Exploratory laparotomy and renal exploration":
      "==Exploratory laparotomy== is for unstable patients. He is stable, so CT stages the injury.",
    "Plain abdominal x-ray":
      "==Plain abdominal x-ray== cannot assess renal injury.",
    "Repeat urinalysis in a week":
      "==Repeating urinalysis in a week== misses a renal laceration that may bleed.",
  },
  'ic_renal-0ca93adf05': {
    "Retrograde urethrogram":
      "==Retrograde urethrogram== tests for urethral injury, which follows pelvic fracture with blood at the meatus.",
    "Renal ultrasound":
      "==Renal ultrasound== does not show bladder rupture.",
    "Intravenous pyelogram":
      "==Intravenous pyelogram== is outdated and misses bladder injury.",
    "Diagnostic peritoneal lavage":
      "==Peritoneal lavage== is rarely used now and does not confirm bladder rupture.",
  },
  'ic_renal-44822a15ac': {
    "Cystoscopy":
      "==Cystoscopy== looks at the bladder. Flank pain after hysterectomy suggests ureteral injury with hydronephrosis.",
    "Urine culture only":
      "==Urine culture only== misses a ureteral injury causing obstruction.",
    "Retrograde urethrogram":
      "==Retrograde urethrogram== tests the urethra.",
    "CT of the head":
      "==CT of the head== has no role.",
  },
  'ic_renal-870d6bbe8a': {
    "Rectovaginal fistula":
      "==Rectovaginal fistula== leaks gas and stool, not watery fluid.",
    "Vaginal cuff infection":
      "==Vaginal cuff infection== causes fever and discharge, not watery leakage with distension.",
    "Small bowel obstruction":
      "==Small bowel obstruction== causes distension but not vaginal leakage.",
    "Stress incontinence":
      "==Stress incontinence== leaks urine with coughing, not continuously from the vagina after surgery.",
  },
  'ic_renal-daf9ad3157': {
    "IV furosemide":
      "==IV furosemide== increases urine production in a bladder that cannot empty.",
    "Start tamsulosin and wait another 24 hours to void":
      "==Tamsulosin and waiting 24 hours== risks bladder overdistension and damage.",
    "CT of the abdomen":
      "==CT of the abdomen== is not needed. A bladder scan answers the question.",
    "Increase IV fluids":
      "==More IV fluids== worsen retention.",
  },
  'ic_renal-2df0675398': {
    "Renal ultrasound":
      "==Renal ultrasound== looks for upper tract damage but does not show a urethral stricture.",
    "Serum PSA and free PSA ratio":
      "==PSA testing== screens for prostate cancer. His prostate is small.",
    "Urine cytology":
      "==Urine cytology== looks for urothelial cancer.",
    "CT of the abdomen":
      "==CT of the abdomen== does not show a urethral stricture.",
  },
};
