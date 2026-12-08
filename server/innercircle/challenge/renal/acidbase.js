'use strict';

// Inner Circle · Challenge · Nephrology · Acid-Base (notes pp. 9-13).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "toxic-alcohol-dialysis", topic: "High anion gap acidosis", page: 10, kind: "escalation",
    stem: "A 52-year-old man is brought to the emergency department by his roommate, who found him drowsy beside an empty container of antifreeze about 10 hours after he was last seen well. He has a history of alcohol use disorder and depression. He is arousable but confused, with deep, rapid breathing. He has no focal deficits and his fundi are normal. Blood pressure is 132/84 mm Hg and pulse 104/min. He received a loading dose of fomepizole 30 minutes ago.\nSodium: 141 mEq/L. Chloride: 101 mEq/L. Bicarbonate: 5 mEq/L. Potassium: 5.1 mEq/L.\nGlucose: 104 mg/dL. BUN: 24 mg/dL. Creatinine: 2.9 mg/dL (normal 2 months ago).\nArterial pH: 6.98. PaCO2: 19 mm Hg. Lactate: 3.0 mmol/L. Serum ethanol: undetectable.\nMeasured osmolality: 328 mOsm/kg.\nUrinalysis: many envelope-shaped crystals; no ketones.",
    options: ["Hemodialysis", "Continue fomepizole alone and recheck in 12 hours", "IV ethanol infusion instead of fomepizole", "Activated charcoal", "IV thiamine and pyridoxine alone"],
    why: [
      "Fomepizole alone is enough when the acidosis is mild and the kidneys work, because the unmetabolized glycol is then cleared in the urine.",
      "Ethanol is used to block alcohol dehydrogenase only when fomepizole is unavailable; he already has fomepizole on board.",
      "Charcoal does not bind alcohols and would be used only for a co-ingested drug that it does adsorb.",
      "Thiamine and pyridoxine are used only as adjuncts to shunt glyoxylate away from oxalate; they are never the main treatment.",
    ],
    near: 1,
    closest: "Fomepizole stops further metabolism of the glycol, but it does not remove the toxic acids already formed or the glycol itself. With a pH under 7.1 and acute kidney injury, the poison will not be cleared, so hemodialysis is needed in addition.",
    steps: [
      "The anion gap is 35 and the calculated osmolality is about 297, so the osmolal gap is about 31: a toxic alcohol.",
      "Calcium oxalate crystals and AKI identify ethylene glycol.",
      "Fomepizole blocks alcohol dehydrogenase but cannot correct the existing acidosis or clear the glycol when the kidneys have failed.",
      "Severe acidosis (pH under 7.1) with kidney injury in a toxic ingestion is an indication for hemodialysis.",
    ],
    reason: "Ethylene glycol poisoning with an osmolal gap, oxalate crystals and AKI is being treated with fomepizole, which is correct but not enough. The pH of 6.98 and failing kidneys mean the glycolate and glycol will not be cleared on their own. Ingestion of a toxic alcohol with severe acidosis or kidney injury is an indication for urgent hemodialysis (the I and the A of AEIOU).",
    clue: "pH 6.98 with acute kidney injury despite fomepizole.",
    noise: [
      "His alcohol use disorder is a reason he might drink antifreeze, but his ethanol level is undetectable and does not protect him.",
      "A lactate of 3.0 cannot explain an anion gap of 35; glycolic acid can also falsely raise some lactate assays.",
      "Normal fundi argue against methanol but do not change the need for dialysis.",
    ],
    take: "Toxic alcohol with pH under 7.1, AKI or end-organ damage: fomepizole plus hemodialysis.",
  },
  {
    c: "dka-vomiting-mixed", topic: "Mixed acid-base disorders", page: 9, kind: "interpretation",
    stem: "A 24-year-old woman with type 1 diabetes has had nausea and vomiting for 3 days since a viral illness. She vomited more than 15 times and stopped taking insulin because she was not eating. She is drowsy and dry, with a fruity breath odor. Blood pressure is 98/62 mm Hg, pulse 122/min and respirations 24/min. Her abdomen is diffusely tender without guarding.\nGlucose: 486 mg/dL. Sodium: 136 mEq/L. Chloride: 84 mEq/L. Bicarbonate: 22 mEq/L. Potassium: 4.0 mEq/L.\nBUN: 38 mg/dL. Creatinine: 1.6 mg/dL. Serum beta-hydroxybutyrate: 6.8 mmol/L (high).\nArterial pH: 7.39. PaCO2: 37 mm Hg.\nLipase: normal. Pregnancy test: negative.",
    options: ["Ketoacidosis plus metabolic alkalosis", "No acid-base disorder; the pH is normal", "Mild compensated respiratory acidosis", "Isolated normal anion gap metabolic acidosis", "Primary respiratory alkalosis from pain"],
    why: [
      "A normal pH means no disorder only when the anion gap, bicarbonate and PaCO2 are also normal; here the gap is 30.",
      "Respiratory acidosis would need a high PaCO2; hers is slightly low.",
      "A normal-gap acidosis would fit diarrhea or RTA; her anion gap is very high.",
      "Pain can cause respiratory alkalosis, which would be suspected if PaCO2 were well below the expected value with a high pH.",
    ],
    near: 1,
    closest: "The pH, bicarbonate and PaCO2 all look nearly normal, which tempts you to call it normal. But the anion gap is 30, so a large ketoacid load is present; the bicarbonate it consumed has been replaced by bicarbonate generated through vomiting.",
    steps: [
      "Anion gap = 136 - (84 + 22) = 30, so a high anion gap acidosis is present from ketones.",
      "The gap has risen by about 18, so bicarbonate should have fallen to about 6.",
      "Bicarbonate is 22, far higher than expected, so a second process is adding bicarbonate.",
      "Repeated vomiting (low chloride) causes a metabolic alkalosis that masks the ketoacidosis.",
    ],
    reason: "Diabetic ketoacidosis with severe vomiting is a classic metabolic acidosis plus metabolic alkalosis, with a near-normal pH. The high anion gap reveals the ketoacidosis, and the delta gap shows that bicarbonate is much higher than the acid load allows, which is the vomiting alkalosis. She needs DKA treatment: fluids, insulin and potassium.",
    clue: "Anion gap of 30 with a bicarbonate of 22 after repeated vomiting.",
    noise: [
      "Abdominal tenderness is common in DKA; a normal lipase argues against pancreatitis.",
      "A potassium of 4.0 is normal on paper but hides a large total-body deficit.",
      "The recent viral illness explains the trigger, not the acid-base pattern.",
    ],
    take: "Always calculate the anion gap: DKA with vomiting can show a near-normal pH and bicarbonate.",
  },
  {
    c: "type4-rta-hypotension", topic: "Renal tubular acidosis", page: 11, kind: "exception",
    stem: "A 74-year-old man with type 2 diabetes and stage 3 CKD has persistent hyperkalemia. He feels lightheaded on standing and fell once last month. His ACE inhibitor and NSAID were stopped 6 weeks ago, and he follows a low-potassium diet. He takes insulin and atorvastatin. Blood pressure is 104/62 mm Hg lying and 88/54 mm Hg standing, without a rise in heart rate, which his neurologist attributes to diabetic autonomic neuropathy. There is no edema.\nSodium: 136 mEq/L. Potassium: 6.0 mEq/L. Chloride: 110 mEq/L. Bicarbonate: 18 mEq/L.\nCreatinine: 1.7 mg/dL. Glucose: 152 mg/dL.\nPlasma renin: low. Aldosterone: low. Morning cortisol: 16 mcg/dL.\nUrine pH: 5.0.\nECG: normal sinus rhythm, no peaked T waves.",
    options: ["Fludrocortisone", "Furosemide", "Spironolactone", "Potassium citrate", "Hydrochlorothiazide"],
    why: [
      "A loop diuretic is the usual choice for type 4 RTA when the patient is hypertensive or volume overloaded.",
      "Spironolactone is used for hyperaldosteronism and heart failure; it blocks aldosterone and would raise potassium.",
      "Potassium citrate is the alkali used for proximal or distal RTA with hypokalemia; it adds potassium here.",
      "Thiazides increase potassium excretion and suit a hypertensive patient, but they would worsen his orthostasis.",
    ],
    near: 1,
    closest: "A loop diuretic is the usual first choice for type 4 RTA, but it would deplete volume and worsen his orthostatic hypotension and falls. With low blood pressure and no edema, mineralocorticoid replacement is the better way to raise potassium excretion.",
    steps: [
      "Normal anion gap acidosis with hyperkalemia, low renin and low aldosterone in a diabetic: type 4 RTA.",
      "Offending drugs have been stopped and diet restricted, yet potassium stays high.",
      "Treatment options are a loop diuretic or a mineralocorticoid.",
      "He is hypotensive and orthostatic without edema, so fludrocortisone is preferred.",
    ],
    reason: "Hyporeninemic hypoaldosteronism (type 4 RTA) is treated by increasing potassium excretion. Loop diuretics work well in hypertensive or volume-overloaded patients, but this man has orthostatic hypotension from autonomic neuropathy. Fludrocortisone replaces the missing aldosterone effect and also supports his blood pressure.",
    clue: "Type 4 RTA with orthostatic hypotension and no edema.",
    noise: [
      "A normal morning cortisol excludes primary adrenal insufficiency as the cause of low aldosterone.",
      "Stopping the ACE inhibitor and NSAID was right but has not been enough.",
      "His glucose of 152 does not affect potassium handling here.",
    ],
    take: "Type 4 RTA: loop diuretic if hypertensive or overloaded; fludrocortisone if hypotensive or volume depleted.",
  },
  {
    c: "infant-distal-rta", topic: "Renal tubular acidosis", page: 11, kind: "diagnosis",
    stem: "A 10-month-old girl is evaluated for poor weight gain. She was born at term and grew well for 4 months, but her weight has fallen from the 50th to below the 3rd percentile. She feeds eagerly but has occasional vomiting and constipation, and her parents describe frequent wet diapers. She has no diarrhea. Her development is slightly delayed. A cousin had 'kidney stones as a baby'.\nSodium: 139 mEq/L. Chloride: 116 mEq/L. Bicarbonate: 13 mEq/L. Potassium: 3.0 mEq/L.\nCalcium: 9.4 mg/dL. Phosphate: 4.6 mg/dL. Glucose: 88 mg/dL.\nUrine pH: 7.2 (repeated, fresh sample). Urine glucose: negative. Urine culture: negative.\nRenal ultrasound: bilateral medullary nephrocalcinosis.",
    options: ["Type 1 (distal) renal tubular acidosis", "Type 2 (proximal) renal tubular acidosis", "Type 4 renal tubular acidosis", "Urinary tract infection with a urease-producing organism", "Pyloric stenosis"],
    why: [
      "Proximal RTA is suspected when the urine can be acidified below 5.5 once bicarbonate is low, often with glucosuria or phosphaturia (Fanconi).",
      "Type 4 RTA is diagnosed when hyperkalemia accompanies the acidosis.",
      "A urease-producing organism such as Proteus would raise urine pH, but only with a positive culture.",
      "Pyloric stenosis causes projectile vomiting with a hypochloremic metabolic alkalosis.",
    ],
    near: 1,
    closest: "Proximal RTA also causes failure to thrive with a normal-gap acidosis and hypokalemia, but once bicarbonate falls the distal tubule can still acidify the urine below 5.5, and it does not cause nephrocalcinosis. A urine pH of 7.2 during acidemia with nephrocalcinosis points to the distal tubule.",
    steps: [
      "Anion gap = 139 - 129 = 10: normal anion gap metabolic acidosis.",
      "Hypokalemia excludes type 4 RTA.",
      "Urine pH over 5.5 during significant acidemia means the distal tubule cannot secrete hydrogen ions.",
      "Nephrocalcinosis and a family history of early stones fit inherited distal (type 1) RTA.",
    ],
    reason: "RTA in infants commonly presents with failure to thrive and a normal anion gap acidosis. An alkaline urine despite a bicarbonate of 13, hypokalemia, polyuria and medullary nephrocalcinosis identify distal (type 1) RTA, likely inherited. Treatment is alkali therapy with sodium bicarbonate or citrate.",
    clue: "Urine pH 7.2 with a serum bicarbonate of 13 and nephrocalcinosis.",
    noise: [
      "Occasional vomiting would cause alkalosis, not this acidosis.",
      "Normal calcium and negative urine glucose argue against Fanconi syndrome.",
      "Mild developmental delay follows from poor growth and is not a separate clue.",
    ],
    take: "Infant with failure to thrive, normal-gap acidosis, urine pH over 5.5 and nephrocalcinosis: distal RTA.",
  },
];
