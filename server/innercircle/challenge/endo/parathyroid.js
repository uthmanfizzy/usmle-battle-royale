'use strict';

// Inner Circle · Challenge · Endocrinology · Parathyroid (notes pp. 291-293).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "fhh", topic: "Hypercalcemia", page: 291, kind: "interpretation",
    stem: "A 37-year-old man is found to have a high calcium on blood tests taken for life insurance. He has no symptoms, kidney stones or fractures. His mother and a brother were also told they had high calcium, and his brother had neck surgery 5 years ago that did not change it. He takes no supplements, thiazides or lithium, and drinks 2 glasses of milk a day. He has mild hypertension treated with lisinopril. Examination is normal.\nCalcium: 10.9 mg/dL. Albumin: 4.3 g/dL. PTH: 68 pg/mL (mildly high). Phosphate: 3.0 mg/dL. Magnesium: 2.4 mg/dL (high-normal).\n25-hydroxyvitamin D: 32 ng/mL. Creatinine: 0.9 mg/dL.\n24-hour urine calcium: 60 mg/day. Calcium/creatinine clearance ratio: 0.006.\nNeck ultrasound: no parathyroid adenoma seen.",
    options: ["Familial hypocalciuric hypercalcemia","Primary hyperparathyroidism","Tertiary hyperparathyroidism","Milk-alkali syndrome","Multiple endocrine neoplasia type 1 (MEN1)"],
    why: [
      "Primary hyperparathyroidism gives a high or high-normal urine calcium, with a clearance ratio usually over 0.02.",
      "Tertiary hyperparathyroidism occurs after long-standing renal failure or secondary hyperparathyroidism; his kidneys are normal.",
      "Milk-alkali syndrome would fit large calcium and alkali intake, with a suppressed PTH.",
      "MEN1 causes multi-gland primary hyperparathyroidism with high urine calcium, often with pancreatic or pituitary tumors.",
    ],
    near: 1,
    closest: "Primary hyperparathyroidism also gives high calcium with a high PTH, but urine calcium is high; a clearance ratio under 0.01, a family history and failed neck surgery in his brother point to a calcium-sensing receptor defect (FHH), which needs no surgery.",
    steps: [
      "Hypercalcemia with an inappropriately normal or high PTH: primary hyperparathyroidism or FHH.",
      "Calcium/creatinine clearance ratio under 0.01 favors FHH.",
      "Family members with hypercalcemia and a failed parathyroidectomy support it.",
      "Confirm with CASR genetic testing; no surgery.",
    ],
    reason: "Mild hypercalcemia with a slightly raised PTH, very low urine calcium (clearance ratio 0.006), high-normal magnesium, affected relatives and a brother whose neck surgery failed is familial hypocalciuric hypercalcemia. It is benign and does not need surgery. Genetic testing of the calcium-sensing receptor confirms it.",
    clue: "Calcium/creatinine clearance ratio of 0.006 with affected relatives and a failed parathyroidectomy in his brother.",
    noise: [
      "Two glasses of milk a day is a normal calcium intake.",
      "Lisinopril does not affect calcium.",
      "A negative neck ultrasound is common in both conditions and does not decide it.",
    ],
    take: "High calcium, normal or high PTH and a clearance ratio under 0.01: familial hypocalciuric hypercalcemia; no surgery.",
  },
  {
    c: "phpt-young", topic: "Primary hyperparathyroidism", page: 291, kind: "exception",
    stem: "A 44-year-old woman has a calcium of 10.8 mg/dL found on testing for fatigue. Apart from tiredness she has no symptoms. She has never had kidney stones, and a DXA scan shows a T-score of -1.4 at the spine and -1.1 at the hip. She has hypothyroidism treated with levothyroxine and takes a vitamin D supplement. Her family has no history of high calcium or endocrine tumors. She would prefer to avoid surgery if it is safe to wait.\nCalcium: 10.8 mg/dL (repeated: 10.7). PTH: 98 pg/mL. Phosphate: 2.5 mg/dL.\n25-hydroxyvitamin D: 34 ng/mL. eGFR: 92 mL/min.\n24-hour urine calcium: 310 mg/day. Calcium/creatinine clearance ratio: 0.028.\nTSH: 1.8 mU/L.\nRenal ultrasound: no stones or nephrocalcinosis.\nSestamibi scan: a single focus at the left lower parathyroid.",
    options: ["Parathyroidectomy","Annual calcium, creatinine and DXA monitoring","Alendronate and monitoring","Cinacalcet","Low-calcium diet and stop the vitamin D"],
    why: [
      "Monitoring suits asymptomatic patients over 50 who meet no surgical criterion.",
      "Bisphosphonates are used for osteoporosis in patients who cannot have surgery; her bone density is not in the osteoporotic range.",
      "Cinacalcet is used to lower calcium in patients unfit for or refusing surgery; it does not improve bone density.",
      "Restricting calcium can raise PTH further and worsen bone; vitamin D repletion is appropriate.",
    ],
    near: 1,
    closest: "Watching is reasonable for an asymptomatic patient who meets no criterion, but age under 50 is itself an indication for parathyroidectomy, which is curative and prevents later bone and kidney complications.",
    steps: [
      "Hypercalcemia with high PTH and a normal-to-high urine calcium = primary hyperparathyroidism.",
      "Surgical criteria in asymptomatic patients: age under 50, calcium over 1 mg/dL above normal, T-score -2.5 or lower or vertebral fracture, eGFR under 60, high urine calcium or stones.",
      "She is 44: meets criteria.",
      "Localized single adenoma: focused parathyroidectomy.",
    ],
    reason: "Primary hyperparathyroidism in a patient under 50 is an indication for parathyroidectomy even without symptoms, because she faces decades of risk to bone and kidney. Surgery is curative, and a localized single adenoma allows a focused operation. Monitoring is for older patients who meet no criterion.",
    clue: "Primary hyperparathyroidism at age 44.",
    noise: [
      "A T-score of -1.4 is osteopenic, not osteoporotic, and is not the criterion that decides it.",
      "Vitamin D supplements are appropriate and did not cause the hypercalcemia; her level is normal.",
      "Fatigue is non-specific and does not decide the indication.",
      "Urine calcium of 310 is under the 400 threshold.",
    ],
    verify: "Surgical criteria (including the urine calcium threshold) follow the Fifth International Workshop guideline; check the current version.",
    take: "Primary hyperparathyroidism under age 50: parathyroidectomy, even without symptoms.",
  },
  {
    c: "tertiary-hpt", topic: "Tertiary hyperparathyroidism", page: 292, kind: "escalation",
    stem: "A 52-year-old man has been on hemodialysis for 9 years for polycystic kidney disease. He has severe itching, deep bone pain and new painful, dark, necrotic patches on the skin of his thighs. He is on the waiting list for a kidney transplant. His calcitriol and calcium-based phosphate binder were stopped 3 months ago because his calcium kept rising, and cinacalcet was started; he stopped it after 2 weeks because of nausea. He takes sevelamer. He is otherwise stable on dialysis three times a week, with good clearance.\nCalcium: 11.3 mg/dL. Phosphate: 7.4 mg/dL. PTH: 1,450 pg/mL. ALP: 380 U/L.\nAlbumin: 3.6 g/dL. Hemoglobin: 10.4 g/dL on erythropoietin.\nHand x-ray: subperiosteal resorption of the phalanges.\nSkin biopsy: medial calcification of small vessels with thrombosis.",
    options: ["Parathyroidectomy","Increase calcitriol","Add calcium carbonate as a phosphate binder","Increase dialysis and observe","Restart cinacalcet at a higher dose"],
    why: [
      "Calcitriol is used for secondary hyperparathyroidism with low or normal calcium; with hypercalcemia it raises calcium and phosphate further.",
      "Calcium-based binders are used when calcium is low; they worsen hypercalcemia and calciphylaxis.",
      "More dialysis can help phosphate but does not correct autonomous parathyroid secretion.",
      "Cinacalcet is used when surgery is not possible; he could not tolerate it and calciphylaxis needs urgent definitive control.",
    ],
    near: 4,
    closest: "Cinacalcet can lower PTH and calcium in dialysis patients, but he could not tolerate it, and calciphylaxis with intractable bone pain and a PTH of 1,450 with hypercalcemia needs definitive control; parathyroidectomy is indicated.",
    steps: [
      "Long-term dialysis with secondary hyperparathyroidism that has become autonomous: high PTH with high calcium = tertiary hyperparathyroidism.",
      "Complications: osteitis fibrosa (subperiosteal resorption), itching, calciphylaxis.",
      "Medical therapy has failed or is not tolerated.",
      "Parathyroidectomy (subtotal or total with autotransplantation).",
    ],
    reason: "After years of dialysis, high PTH with hypercalcemia despite stopping calcitriol and calcium binders is tertiary hyperparathyroidism. Calciphylaxis, severe bone disease and failure or intolerance of cinacalcet are indications for parathyroidectomy. Calcium and calcitriol would worsen the hypercalcemia.",
    clue: "Hypercalcemia with PTH 1,450 and calciphylaxis after years of dialysis, despite stopping calcitriol and calcium binders.",
    noise: [
      "Anemia on erythropoietin is expected in end-stage kidney disease.",
      "Being on the transplant list does not mean waiting; calciphylaxis is urgent.",
      "Polycystic kidney disease as the cause does not change the management.",
    ],
    take: "Tertiary hyperparathyroidism with calciphylaxis or intractable symptoms: parathyroidectomy.",
  },
  {
    c: "maternal-fhh-neonate", topic: "Neonatal hypocalcemia", page: 291, kind: "diagnosis",
    stem: "A 3-day-old boy born at term develops fast breathing, a fast heart rate, jitteriness, muscle spasms and then a brief generalized seizure. The pregnancy and delivery were uncomplicated, and his Apgar scores were 9 and 10. He is breastfed. He has a normal face, palate and heart sounds, and a chest x-ray shows a normal thymic shadow. His mother is well, but she had kidney stones twice in the past 3 years and was told her calcium was slightly high, which was never followed up. She took no supplements in pregnancy.\nInfant: calcium 6.4 mg/dL (low). Ionized calcium: low. PTH: low. Magnesium: normal. Phosphate: high. Glucose: 78 mg/dL.\nCRP: normal. Blood culture: pending.\nEchocardiogram: normal.",
    options: ["Maternal hypercalcemia from hyperparathyroidism","DiGeorge syndrome","Neonatal sepsis with secondary hypocalcemia","Vitamin D deficiency from exclusive breastfeeding","Hypomagnesemia"],
    why: [
      "DiGeorge syndrome would be likely with conotruncal heart defects, abnormal facies, cleft palate or an absent thymus.",
      "Sepsis can cause seizures, but normal CRP, glucose and no other signs make it unlikely, and it does not suppress PTH.",
      "Vitamin D deficiency causes hypocalcemia with a high PTH, usually later in infancy.",
      "Hypomagnesemia would suppress PTH if magnesium were low; hers is normal.",
    ],
    near: 1,
    closest: "DiGeorge syndrome causes neonatal hypocalcemia with low PTH, but he has a normal face, palate, heart and thymus; his mother's untreated high calcium and stones suggest primary hyperparathyroidism, which suppressed his parathyroid glands in utero.",
    steps: [
      "Neonatal hypocalcemia with a low PTH (hypoparathyroidism).",
      "No DiGeorge features: normal face, palate, heart and thymus.",
      "Maternal hypercalcemia crosses the placenta and suppresses fetal parathyroid glands.",
      "Mother's untreated high calcium and stones suggest primary hyperparathyroidism.",
      "Treat the infant with calcium; check the mother.",
    ],
    reason: "Hypocalcemia with a low PTH in a newborn without DiGeorge features suggests suppressed parathyroid glands from maternal hypercalcemia. His mother's kidney stones and untreated high calcium point to primary hyperparathyroidism. The infant's parathyroids recover over weeks; the mother needs assessment and likely surgery.",
    clue: "Neonatal hypocalcemia with low PTH and normal DiGeorge features, in the baby of a mother with stones and untreated high calcium.",
    noise: [
      "Breastfeeding is unrelated to hypocalcemia here.",
      "High phosphate is expected with low PTH.",
      "Pending blood culture is appropriate after a seizure but not the cause.",
    ],
    take: "Newborn hypoparathyroidism without other features: check the mother's calcium.",
  },
];
