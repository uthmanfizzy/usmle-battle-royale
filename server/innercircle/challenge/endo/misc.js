'use strict';

// Inner Circle · Challenge · Endocrine · Miscellaneous (notes pp. 310-316).

module.exports = [
  {
    c: "milk-alkali", topic: "Milk-alkali syndrome", page: 315,
    stem: "A 68-year-old woman has 2 weeks of nausea, constipation, thirst and confusion. For months she has taken large amounts of calcium carbonate antacid tablets every day for heartburn, and extra calcium for her bones. She takes no thiazides or vitamin D supplements. She looks dry.\nCalcium: 13.2 mg/dL. HCO3: 34 mEq/L. Creatinine: 2.1 mg/dL (0.9 last year). PTH: low. Phosphate: normal.",
    options: ["Stop the calcium and give isotonic saline","Parathyroidectomy","Start hydrochlorothiazide","IV sodium bicarbonate","Calcium-free diet only, as an outpatient"],
    why: [
      "PTH is suppressed; the glands are not the cause.",
      "Thiazides raise serum calcium and would worsen it.",
      "She already has a metabolic alkalosis; bicarbonate would worsen it.",
      "She is dehydrated, confused and has kidney injury, so she needs fluids in hospital.",
    ],
    steps: [
      "Large intake of calcium with an absorbable alkali.",
      "Hypercalcemia, metabolic alkalosis, acute kidney injury and a suppressed PTH.",
      "Stop the calcium and alkali, give isotonic saline, then furosemide.",
    ],
    reason: "Milk-alkali syndrome follows excessive intake of calcium with an absorbable alkali, such as calcium carbonate. The notes describe hypercalcemia causing renal vasoconstriction and a lower GFR, with renal loss of sodium and water and reabsorption of bicarbonate. Labs show hypercalcemia, metabolic alkalosis, acute kidney injury and suppressed PTH. Treatment is stopping the causative agent, then isotonic saline followed by furosemide.",
    clue: "Hypercalcemia with alkalosis, kidney injury and a low PTH in someone taking lots of calcium carbonate.",
    trap: "Looking for a parathyroid cause when PTH is suppressed.",
    take: "Hypercalcemia, alkalosis and AKI on calcium carbonate: stop it, saline, then furosemide.",
  },
  {
    c: "haaf", topic: "Hypoglycemia unawareness", page: 316,
    stem: "A 46-year-old woman has had type 1 diabetes for 28 years and keeps her HbA1c around 6.1% with a strict basal-bolus regimen. Her husband has twice found her confused and sweaty at night and had to give glucagon. She says she no longer feels shaky or sweaty when her glucose is low, until she becomes confused. Her sensor shows frequent readings under 60 mg/dL.\nHbA1c: 6.1%. Creatinine: 0.8 mg/dL.",
    options: ["Raise her glucose targets and reduce her insulin","Tighten control to an HbA1c under 6%","Add a beta blocker for the sweating","Add metformin","Switch to NPH insulin"],
    why: [
      "Tighter control would cause more hypoglycemia and worsen the unawareness.",
      "Beta blockers further mask the warning symptoms of hypoglycemia.",
      "Metformin does not address recurrent insulin-induced hypoglycemia.",
      "NPH has a peak effect that makes hypoglycemia more likely.",
    ],
    steps: [
      "Long-standing type 1 diabetes with recurrent hypoglycemia.",
      "Loss of warning symptoms with progression to confusion is hypoglycemia-associated autonomic failure.",
      "Strictly avoid hypoglycemia with less stringent targets and reduced insulin.",
    ],
    reason: "Recurrent or severe hypoglycemia in long-standing diabetes blunts the epinephrine response. This removes both the warning symptoms and the glucose-raising effect, so episodes get progressively worse. Patients with diabetes for more than 5 years may also have alpha-cell failure with less glucagon. The notes manage it with strict avoidance of hypoglycemia, careful or reduced insulin doses, and less stringent glycemic targets.",
    clue: "No warning symptoms before confusion, with frequent lows on a very tight regimen.",
    trap: "Praising her HbA1c and leaving the regimen unchanged.",
    take: "Hypoglycemia unawareness: avoid all hypoglycemia, with looser targets and less insulin.",
  },
  {
    c: "exogenous-insulin", topic: "Hypoglycemia evaluation", page: 310,
    stem: "A 31-year-old nurse without diabetes has had three episodes of shakiness, sweating and confusion at work, each relieved by drinking juice. During a supervised episode her symptoms were confirmed with a laboratory sample, taken before glucose was given, and resolved with IV dextrose. Her sister has type 1 diabetes.\nGlucose: 34 mg/dL. Insulin: very high. C-peptide: low. Proinsulin: low. Sulfonylurea and meglitinide screen: negative.",
    options: ["Exogenous insulin administration","Insulinoma","Surreptitious sulfonylurea use","Adrenal insufficiency","Post-prandial reactive hypoglycemia"],
    why: [
      "An insulinoma makes insulin and C-peptide together, so C-peptide would be normal or high.",
      "Sulfonylureas raise both insulin and C-peptide, and the drug screen is negative.",
      "Adrenal insufficiency causes hypoglycemia with a low insulin.",
      "Reactive hypoglycemia does not cause a very high insulin with a low C-peptide.",
    ],
    steps: [
      "Whipple triad is met: symptoms, confirmed low glucose, and relief with glucose.",
      "High insulin with low C-peptide means the insulin did not come from her pancreas.",
      "A negative screen for oral hypoglycemics points to injected insulin.",
    ],
    reason: "The notes' table separates the causes. Exogenous insulin gives a normal or high insulin with a low C-peptide and a negative drug screen. Oral hypoglycemics give high insulin and C-peptide with a positive screen. An insulinoma gives high insulin and C-peptide with a negative screen. Her access to her sister's insulin and her job fit factitious hypoglycemia.",
    clue: "Very high insulin with a low C-peptide during a confirmed low glucose.",
    trap: "Calling any high insulin during hypoglycemia an insulinoma.",
    take: "Hypoglycemia with high insulin and low C-peptide: exogenous insulin.",
  },
  {
    c: "hypoglycemia-sampling", topic: "Hypoglycemia evaluation", page: 310,
    stem: "A 48-year-old man without diabetes reports episodes of sweating and confusion when he skips meals. He is admitted for a supervised fast. After 30 hours he becomes sweaty and slow to answer. A bedside fingerstick reads 41 mg/dL. He is still able to swallow and is protecting his airway.\nHe has no history of diabetes, alcohol use, liver disease or weight loss, and takes no regular medicines.\nPulse: 108/min. Blood pressure: 138/84 mm Hg.",
    options: ["Draw diagnostic blood samples, then give glucose","Give IV dextrose now and draw the blood samples afterward","Stop the fast and repeat it next week","Give oral juice and send him home","Order CT of the pancreas"],
    why: [
      "Samples taken after glucose is given can no longer show what his insulin was doing during the low.",
      "Stopping without samples wastes the episode the fast was designed to provoke.",
      "Sending him home loses the chance to make the diagnosis.",
      "Imaging comes only after the biochemical diagnosis is made.",
    ],
    steps: [
      "Fingerstick readings are unreliable in the hypoglycemic range, so confirm with a lab glucose.",
      "Samples must be taken during hypoglycemia, before glucose is given.",
      "Then treat with glucose and see whether the symptoms resolve (Whipple triad).",
    ],
    reason: "The notes set out principles for evaluating hypoglycemia. Whipple triad must be met. Bedside glucometer readings are unreliable in the hypoglycemic range and must be confirmed by a laboratory assay. Blood for insulin, C-peptide, proinsulin and a drug screen must be drawn while the patient is hypoglycemic and before glucose is given. In normal people, low glucose suppresses insulin and C-peptide, so normal levels during hypoglycemia are abnormal.",
    clue: "A low fingerstick during a supervised fast in a patient who can still swallow.",
    trap: "Giving dextrose first and losing the diagnostic samples.",
    take: "During provoked hypoglycemia: draw confirmatory and hormone samples first, then give glucose.",
  },
];
