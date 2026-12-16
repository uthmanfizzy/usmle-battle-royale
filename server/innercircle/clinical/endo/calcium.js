'use strict';

module.exports = require('./section')([
  {
    key: "primary-hyperparathyroidism",
    dx: "Primary hyperparathyroidism",
    page: 291,
    exp: "p16_0",
    finding: "Low phosphate and a calcium clearance ratio above 0.02",
    contrast: "An overactive parathyroid gland secretes PTH despite hypercalcemia and promotes renal phosphate loss.",
    take: "PTH should fall when calcium rises.",
    first: "A woman with recurrent kidney stones has calcium 11.6 mg/dL, low phosphate and elevated PTH. Kidney function and vitamin D are normal. Urinary calcium is high. What is the likely diagnosis?",
    clue: "Stones accompany PTH-dependent hypercalcemia.",
    second: "An adult with new hypercalcemia and osteoporosis has an elevated PTH and normal renal function. Which pattern favors a sporadic parathyroid adenoma over an inherited calcium-sensing disorder?",
    link: "Compare renal calcium clearance with creatinine clearance.",
    follow: "A high calcium-to-creatinine clearance ratio favors primary disease over familial hypocalciuric hypercalcemia."
  },
  {
    key: "familial-hypocalciuric-hypercalcemia",
    dx: "Familial hypocalciuric hypercalcemia",
    page: 291,
    exp: "p16_1",
    finding: "Calcium-to-creatinine clearance ratio below 0.01",
    contrast: "Reduced calcium sensing can raise the threshold for PTH suppression and increase renal calcium retention.",
    take: "Family history and low urinary calcium warrant evaluation before considering surgery.",
    first: "A 25-year-old has had mild hypercalcemia since childhood. His mother has similar results. PTH is high-normal and the calcium-to-creatinine clearance ratio is 0.004 despite normal vitamin D and kidney function. Which diagnosis fits?",
    clue: "Several relatives have stable mild hypercalcemia.",
    second: "A healthy young woman and her father have lifelong mild hypercalcemia without stones. Neither takes thiazides. Which finding supports an inherited shift in calcium sensing?",
    link: "Compare urine calcium with the degree of hypercalcemia.",
    follow: "The kidney retains calcium despite the raised blood level. Very low relative clearance supports the familial disorder."
  },
  {
    key: "tertiary-hyperparathyroidism",
    dx: "Tertiary hyperparathyroidism",
    page: 292,
    exp: "p17_1",
    finding: "Very high PTH despite hypercalcemia and phosphate retention",
    contrast: "Chronically stimulated parathyroid tissue can become autonomous in advanced kidney disease.",
    take: "The transition to hypercalcemia is a clue to autonomy.",
    first: "After 12 years on dialysis a patient with longstanding secondary parathyroid stimulation develops persistent hypercalcemia and extremely high PTH despite withdrawal of calcium supplements. What has developed?",
    clue: "Calcium has risen but PTH remains extremely high.",
    second: "A dialysis patient has progressive parathyroid hyperplasia after years of phosphate retention. Which pattern suggests progression from compensatory secretion to autonomous secretion?",
    link: "Determine whether calcium still suppresses the glands.",
    follow: "Autonomous glands continue secreting PTH even when high calcium should turn secretion off."
  },
  {
    key: "postsurgical-hypoparathyroidism",
    dx: "Postsurgical hypoparathyroidism",
    page: 291,
    exp: "p16_2",
    finding: "Low calcium, elevated phosphate and low PTH",
    contrast: "Parathyroid injury reduces calcium conservation and prevents normal phosphate excretion.",
    take: "Low PTH is inappropriate during hypocalcemia.",
    first: "Two days after total thyroidectomy a patient develops tingling around the mouth and painful hand spasms. Ionized calcium is low, phosphate is high and magnesium is normal. Which complication is likely?",
    clue: "Tetany follows neck surgery.",
    second: "A patient with chronic calcium deficiency after neck surgery has normal kidney function and adequate magnesium. Which laboratory combination indicates loss of parathyroid function?",
    link: "Consider the expected PTH response to falling calcium.",
    follow: "Without PTH the kidney retains phosphate and makes less calcitriol, reducing intestinal calcium absorption."
  },
  {
    key: "calcium-alkali-syndrome",
    dx: "Calcium-alkali syndrome",
    page: 315,
    exp: "p40_1",
    finding: "Metabolic alkalosis with suppressed PTH",
    contrast: "Excess calcium and absorbable alkali can cause hypercalcemia, alkalosis and renal dysfunction.",
    take: "Count over-the-counter antacids when estimating calcium intake.",
    first: "A patient taking large amounts of calcium carbonate for reflux develops constipation, polyuria and confusion. Calcium is 13 mg/dL, bicarbonate 36 mmol/L and creatinine has doubled. What explains this combination?",
    clue: "The antacid supplies both calcium and alkali.",
    second: "An older adult adds frequent calcium-containing antacids to calcium supplements. Hypercalcemia and acute kidney injury follow. Which additional results support a supplement-related cause?",
    link: "Use acid-base status to narrow the differential.",
    follow: "Exogenous calcium suppresses PTH and the alkali load raises bicarbonate. Reduced filtration perpetuates the disturbance."
  }
]);
