'use strict';

// Inner Circle · Challenge · Endocrine · Parathyroid (notes pp. 291-292).

module.exports = [
  {
    c: "fhh", topic: "Hypercalcemia", page: 291,
    stem: "A 37-year-old man is found to have a high calcium on routine testing. He has no symptoms, no kidney stones and no fractures. His mother and a brother were also told they had high calcium, and his brother had neck surgery that did not change it. He takes no supplements or thiazides.\nCalcium: 10.9 mg/dL. PTH: 68 pg/mL (mildly high). Phosphate: 3.0 mg/dL. 25-OH vitamin D: normal. Urine calcium/creatinine clearance ratio: 0.006.",
    options: ["Familial hypocalciuric hypercalcemia","Primary hyperparathyroidism","Tertiary hyperparathyroidism","Milk-alkali syndrome","MEN type 1"],
    why: [
      "Primary hyperparathyroidism raises urine calcium, giving a clearance ratio above 0.02.",
      "Tertiary disease follows long-standing kidney failure, which he does not have.",
      "Milk-alkali syndrome suppresses PTH and comes with alkalosis and kidney injury.",
      "MEN 1 causes primary hyperparathyroidism with high urine calcium, not a very low clearance ratio.",
    ],
    steps: [
      "High calcium with a high or normal PTH looks like primary hyperparathyroidism.",
      "A very low urine calcium/creatinine clearance ratio points away from it.",
      "Family history and failed neck surgery in a relative fit familial hypocalciuric hypercalcemia.",
    ],
    reason: "The notes separate primary hyperparathyroidism from familial hypocalciuric hypercalcemia by urine calcium. In primary hyperparathyroidism the urine calcium/creatinine clearance ratio is above 0.02. His ratio of 0.006 is very low. With asymptomatic hypercalcemia in several relatives and a brother whose neck surgery did not help, the diagnosis is familial hypocalciuric hypercalcemia, which does not need surgery.",
    clue: "A very low urine calcium clearance ratio with affected relatives.",
    trap: "Sending him for parathyroidectomy on the basis of calcium and PTH alone.",
    take: "High calcium, normal or high PTH and a clearance ratio under 0.02: think familial hypocalciuric hypercalcemia.",
  },
  {
    c: "phpt-young", topic: "Primary hyperparathyroidism", page: 291,
    stem: "A 44-year-old woman has a calcium of 10.8 mg/dL found on routine testing. She has no symptoms. She has never had kidney stones, and a DXA scan shows a T-score of -1.4 at the spine. Her kidney function is normal. Her urine calcium excretion is raised, and her family has no history of high calcium.\nPTH: 98 pg/mL. Phosphate: 2.5 mg/dL. 24-hour urine calcium: 310 mg/day. eGFR: 92 mL/min.",
    options: ["Parathyroidectomy","Annual calcium and DXA monitoring","Start alendronate","Start hydrochlorothiazide","Low-calcium diet"],
    why: [
      "Observation suits older patients without indications; her age alone is an indication for surgery.",
      "Bisphosphonates protect bone but do not cure the disease.",
      "Thiazides lower urine calcium but raise serum calcium, and they are avoided in hypercalcemia.",
      "Restricting dietary calcium does not treat an overactive gland and can harm bone.",
    ],
    steps: [
      "High calcium with a raised PTH and raised urine calcium is primary hyperparathyroidism.",
      "She has no symptoms, stones, osteoporosis or kidney disease.",
      "Age under 50 is on its own an indication for parathyroidectomy.",
    ],
    reason: "Indications for parathyroidectomy in the notes include age under 50, symptomatic hypercalcemia, complications (osteoporosis, kidney stones or calcinosis, CKD) and a higher risk of complications. Patients under 50 are likely to develop complications later in life, so she should have surgery even though she has no symptoms now.",
    clue: "Asymptomatic primary hyperparathyroidism in a 44-year-old.",
    trap: "Choosing observation because she has no symptoms.",
    take: "Primary hyperparathyroidism under age 50: parathyroidectomy, even without symptoms.",
  },
  {
    c: "tertiary-hpt", topic: "Tertiary hyperparathyroidism", page: 292,
    stem: "A 52-year-old man has been on hemodialysis for 9 years. He has severe itching, deep bone pain and new painful, dark, necrotic patches on his thighs. His phosphate binders and calcitriol were stopped 3 months ago because his calcium kept rising, but his labs have not improved.\nCalcium: 11.3 mg/dL. Phosphate: 7.4 mg/dL. PTH: 1450 pg/mL. ALP: raised.\nHe is otherwise stable on dialysis three times a week.",
    options: ["Parathyroidectomy","Increase calcitriol","Add calcium carbonate as a phosphate binder","Increase dialysis and observe","Start calcium supplements"],
    why: [
      "Vitamin D raises calcium and phosphate further, and his calcium is already high.",
      "Calcium-based binders add to his calcium load.",
      "The glands now secrete autonomously, so more dialysis will not suppress them.",
      "Calcium supplements will worsen the calcium load and the vascular calcification.",
    ],
    steps: [
      "Years of kidney failure drive parathyroid hyperplasia.",
      "Autonomous PTH secretion gives very high PTH with high calcium and phosphate.",
      "Calciphylaxis, severe itching and bone pain are indications for parathyroidectomy.",
    ],
    reason: "With long-standing kidney failure, chronic stimulation leads to parathyroid hyperplasia and PTH secretion that rising calcium no longer suppresses. This tertiary hyperparathyroidism has very high PTH, hypercalcemia and hyperphosphatemia. The notes list persistently high calcium, phosphate or PTH, soft tissue calcification or calciphylaxis, and intractable bone pain or itching as indications for parathyroidectomy. He has all of them.",
    clue: "PTH over 1400 with high calcium and necrotic skin lesions after years of dialysis.",
    trap: "Adding more vitamin D or calcium, as for secondary hyperparathyroidism.",
    take: "Tertiary hyperparathyroidism with calciphylaxis or intractable symptoms: parathyroidectomy.",
  },
  {
    c: "maternal-fhh-neonate", topic: "Neonatal hypocalcemia", page: 291,
    stem: "A 3-day-old boy born at term develops fast breathing, a fast heart rate, muscle spasms and then a seizure. The pregnancy and delivery were uncomplicated. He has a normal face, palate and heart sounds, and a chest x-ray shows a normal thymic shadow. His mother is well and has never been ill.\nCalcium: 6.4 mg/dL (low). PTH: low. Magnesium: normal. Glucose: 78 mg/dL.",
    options: ["Maternal hypercalcemia","DiGeorge syndrome","Neonatal sepsis","Vitamin D deficiency rickets","Hypomagnesemia"],
    why: [
      "DiGeorge syndrome comes with other features such as heart defects, an abnormal face and an absent thymus.",
      "Sepsis does not explain isolated hypocalcemia with a low PTH.",
      "Rickets takes months to develop and causes a high PTH, not a low one.",
      "His magnesium is normal.",
    ],
    steps: [
      "A low calcium with a low PTH in a newborn means his parathyroids are not working.",
      "Without DiGeorge features, think of a mother with undiagnosed high calcium.",
      "Maternal hypercalcemia (for example familial hypocalciuric hypercalcemia) suppresses the fetal parathyroids.",
    ],
    reason: "The notes describe a newborn with tachypnea, tachycardia, spasms and seizures on day 3, with low PTH and low calcium and otherwise normal findings. The cause is maternal familial hypocalciuric hypercalcemia. It is asymptomatic, so it often goes undiagnosed. High maternal calcium raises fetal calcium and suppresses the fetal parathyroid glands, so after birth the baby is hypoparathyroid. DiGeorge syndrome would show its other CATCH features.",
    clue: "Isolated hypocalcemia with a low PTH in a baby with no DiGeorge features and a healthy mother.",
    trap: "Assuming DiGeorge syndrome for every neonate with a low PTH.",
    take: "Newborn hypoparathyroidism without other features: check the mother's calcium.",
  },
];
