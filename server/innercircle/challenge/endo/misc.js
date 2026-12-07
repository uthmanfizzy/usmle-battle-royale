'use strict';

// Inner Circle · Challenge · Endocrine · Miscellaneous (notes pp. 310-316).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "milk-alkali", topic: "Milk-alkali syndrome", page: 315, kind: "diagnosis",
    stem: "A 68-year-old woman has 2 weeks of nausea, constipation, thirst and mild confusion. For months she has chewed large amounts of calcium carbonate antacid tablets every day for heartburn, on top of the calcium supplement she takes for osteoporosis. She takes no thiazides, lithium or vitamin D supplements. She had breast cancer treated 9 years ago and has had normal follow-up. She looks dry. Blood pressure is 128/74 mm Hg.\nCalcium: 13.2 mg/dL. HCO3: 34 mEq/L. Creatinine: 2.1 mg/dL (0.9 last year).\nPTH: 8 pg/mL (low). PTHrP: undetectable. 25-hydroxyvitamin D: normal.\nPhosphate: normal. Albumin: 4.0 g/dL.\nChest x-ray: normal. Alkaline phosphatase: normal.\nHer daughter is worried the breast cancer has come back.",
    options: ["Milk-alkali syndrome","Primary hyperparathyroidism","Humoral hypercalcemia of malignancy","Bony metastases from breast cancer","Vitamin D intoxication"],
    why: [
      "Primary hyperparathyroidism would show a high or inappropriately normal PTH; hers is suppressed.",
      "Humoral hypercalcemia of malignancy would show a raised PTHrP; hers is undetectable.",
      "Bony metastases would usually raise alkaline phosphatase and show on imaging; there is no evidence of recurrence.",
      "Vitamin D intoxication would show high 25-hydroxyvitamin D; hers is normal and she takes none.",
    ],
    near: 3,
    closest: "Recurrent breast cancer with bone metastases is the fear, but there is no evidence of recurrence, alkaline phosphatase is normal, and the triad of hypercalcemia, metabolic alkalosis and kidney injury with heavy calcium carbonate use points to milk-alkali syndrome.",
    steps: [
      "Hypercalcemia with suppressed PTH: a PTH-independent cause.",
      "PTHrP and vitamin D normal.",
      "Hypercalcemia + metabolic alkalosis + acute kidney injury + heavy calcium carbonate = milk-alkali syndrome.",
      "Stop calcium, give isotonic saline; it resolves.",
    ],
    reason: "Heavy calcium carbonate intake causing hypercalcemia, metabolic alkalosis and acute kidney injury, with suppressed PTH and normal PTHrP and vitamin D, is milk-alkali syndrome. Stopping the calcium and giving isotonic saline usually corrects it.",
    clue: "Hypercalcemia with a bicarbonate of 34 and kidney injury in a woman chewing calcium carbonate daily.",
    noise: [
      "Past breast cancer raises fear of recurrence but is not supported by PTHrP, alkaline phosphatase or imaging.",
      "Osteoporosis explains the supplement, not the hypercalcemia.",
      "Normal phosphate does not distinguish the causes.",
    ],
    take: "Hypercalcemia, alkalosis and AKI on calcium carbonate: milk-alkali syndrome.",
  },
  {
    c: "haaf", topic: "Hypoglycemia unawareness", page: 316, kind: "escalation",
    stem: "A 46-year-old woman has had type 1 diabetes for 28 years and keeps her HbA1c around 6.1% with a strict basal-bolus regimen and carbohydrate counting. Her husband has twice found her confused and sweaty at night in the past month and had to give glucagon. She says she no longer feels shaky or hungry when her glucose is low, until she becomes confused. She runs three times a week. She takes lisinopril for microalbuminuria and drinks one glass of wine with dinner. She is proud of her HbA1c and does not want it to rise.\nHbA1c: 6.1%. Creatinine: 0.8 mg/dL. TSH: normal. Morning cortisol: 16 mcg/dL.\nCGM: 14% of readings under 70 mg/dL, many under 54, mostly overnight.\nIgA tTG: negative.",
    options: ["Loosen her targets and reduce insulin","Tighten control to an HbA1c under 6%","Add a beta blocker to control the night sweating","Add metformin","Switch to NPH insulin"],
    why: [
      "Tighter control would be used only in a patient without hypoglycemia; here it would deepen the unawareness.",
      "Beta blockers would further mask warning symptoms; they are avoided in hypoglycemia unawareness.",
      "Metformin is used for insulin resistance in type 2 diabetes; it does not prevent hypoglycemia.",
      "NPH would be used for cost reasons; its peak increases nocturnal hypoglycemia.",
    ],
    near: 1,
    closest: "Her HbA1c looks excellent, but it is achieved with frequent severe hypoglycemia; continuing or tightening control would worsen hypoglycemia-associated autonomic failure, whereas strict avoidance of lows for 2 to 3 weeks restores awareness.",
    steps: [
      "Long-standing type 1 diabetes with tight control.",
      "Loss of warning symptoms, severe nocturnal events needing glucagon.",
      "Recurrent hypoglycemia blunts counter-regulation (hypoglycemia-associated autonomic failure).",
      "Avoid all hypoglycemia: raise targets, reduce insulin, consider CGM with alarms or a hybrid closed-loop pump.",
    ],
    reason: "Recurrent hypoglycemia blunts the counter-regulatory and warning responses, causing hypoglycemia unawareness. Strictly avoiding hypoglycemia for 2 to 3 weeks restores awareness, so her glucose targets should be raised and insulin reduced, with CGM alarms or automated insulin delivery.",
    clue: "Severe nocturnal hypoglycemia without warning symptoms in a woman with an HbA1c of 6.1%.",
    noise: [
      "A normal cortisol and TSH exclude adrenal insufficiency and hypothyroidism.",
      "Negative celiac serology excludes malabsorption as a cause.",
      "Evening wine and exercise add to overnight hypoglycemia and need addressing.",
      "Lisinopril does not cause hypoglycemia unawareness.",
    ],
    take: "Hypoglycemia unawareness: avoid all hypoglycemia, with looser targets and less insulin.",
  },
  {
    c: "exogenous-insulin", topic: "Hypoglycemia evaluation", page: 310, kind: "interpretation",
    stem: "A 31-year-old nurse without diabetes has had three episodes of shakiness, sweating and confusion at work over 2 months, each relieved by drinking juice. She is going through a difficult divorce. Her sister has type 1 diabetes and lives with her. She takes no regular medicines and drinks little alcohol. During a supervised episode, blood was drawn before glucose was given and her symptoms resolved with IV dextrose. Her weight is stable. Examination is normal, with no injection marks seen.\nGlucose: 34 mg/dL. Insulin: very high. C-peptide: low. Proinsulin: low.\nBeta-hydroxybutyrate: low.\nSulfonylurea and meglitinide screen: negative.\nInsulin antibodies: negative.\nCT of the pancreas: normal.",
    options: ["Exogenous insulin administration","Insulinoma","Surreptitious sulfonylurea use","Insulin autoimmune syndrome","Post-prandial reactive hypoglycemia"],
    why: [
      "Insulinoma would show high insulin with high C-peptide and proinsulin.",
      "Sulfonylureas would show high insulin and C-peptide with a positive screen.",
      "Insulin autoimmune syndrome would show positive insulin antibodies.",
      "Reactive hypoglycemia occurs after meals with appropriate insulin; it does not suppress C-peptide.",
    ],
    near: 1,
    closest: "Insulinoma also causes hypoglycemia with high insulin, but it secretes insulin with C-peptide and proinsulin; a low C-peptide means the insulin is not from her pancreas.",
    steps: [
      "Hypoglycemia confirmed with high insulin (hyperinsulinemic).",
      "C-peptide is made with endogenous insulin.",
      "High insulin with low C-peptide = exogenous insulin.",
      "Access to insulin (healthcare work, a relative with diabetes) supports it.",
    ],
    reason: "Hypoglycemia with very high insulin but low C-peptide and proinsulin means the insulin came from outside, because endogenous insulin is released with C-peptide. Access to insulin through her work and her sister supports exogenous insulin administration.",
    clue: "High insulin with low C-peptide and proinsulin during hypoglycemia.",
    noise: [
      "A normal pancreatic CT does not exclude a small insulinoma, but the C-peptide does.",
      "Life stress may be relevant to motive but is not diagnostic.",
      "No injection marks does not exclude insulin use.",
    ],
    take: "Hypoglycemia with high insulin and low C-peptide: exogenous insulin.",
  },
  {
    c: "hypoglycemia-sampling", topic: "Hypoglycemia evaluation", page: 310, kind: "sequence",
    stem: "A 48-year-old man without diabetes reports a year of episodes of sweating, confusion and odd behavior when he skips meals, relieved by eating. He is admitted for a supervised 72-hour fast. After 30 hours he becomes sweaty and slow to answer. A bedside fingerstick reads 41 mg/dL. He is still able to swallow and is protecting his airway. He has no history of diabetes, alcohol use, liver disease or weight loss, and takes no regular medicines, though his wife takes glipizide.\nPulse: 108/min. Blood pressure: 138/84 mm Hg.\nThe nurse has IV dextrose drawn up and asks whether to give it now.\nThe lab tubes for glucose, insulin, C-peptide, proinsulin, beta-hydroxybutyrate and a sulfonylurea screen are at the bedside.",
    options: ["Draw the diagnostic samples, then give glucose","Give IV dextrose now and draw the samples afterward","Stop the fast and repeat it next week","Give oral juice and send him home","Order CT of the pancreas"],
    why: [
      "Giving glucose first is right when the patient is seizing, unconscious or cannot protect the airway; he is stable enough for a quick draw.",
      "Stopping without samples would waste the diagnostic episode he was admitted to provoke.",
      "Discharge would be appropriate only after the diagnostic samples and recovery.",
      "Imaging is used to localize an insulinoma after biochemical confirmation.",
    ],
    near: 1,
    closest: "Treating hypoglycemia first seems safest, but he is conscious and protecting his airway, and samples taken after glucose cannot show what was driving the low; drawing blood first takes seconds and is the purpose of the fast.",
    steps: [
      "Whipple triad: symptoms, low glucose, relief with glucose.",
      "The diagnostic moment is during hypoglycemia.",
      "Draw glucose, insulin, C-peptide, proinsulin, beta-hydroxybutyrate and a sulfonylurea screen.",
      "Then give glucose; check glucagon response if needed.",
    ],
    reason: "The purpose of a supervised fast is to capture blood during hypoglycemia. Since he is conscious and protecting his airway, the diagnostic samples (glucose, insulin, C-peptide, proinsulin, beta-hydroxybutyrate, sulfonylurea screen) are drawn first, which takes moments, and then glucose is given.",
    clue: "Symptomatic hypoglycemia during a supervised fast in a patient who is stable and protecting his airway.",
    noise: [
      "His wife's glipizide makes sulfonylurea exposure possible, which the screen addresses.",
      "Tachycardia is an adrenergic response to hypoglycemia, not instability.",
      "No liver disease or alcohol use makes those causes less likely.",
    ],
    take: "During provoked hypoglycemia: draw confirmatory and hormone samples first, then give glucose.",
  },
];
