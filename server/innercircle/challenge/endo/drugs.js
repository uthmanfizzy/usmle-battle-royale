'use strict';

// Inner Circle · Challenge · Endocrine · Endocrine Drugs (notes pp. 284-315).

module.exports = [
  {
    c: "antithyroid-agranulocytosis", topic: "Antithyroid drugs", page: 314,
    stem: "A 33-year-old woman started methimazole for Graves disease 6 weeks ago and has felt much better. Yesterday she developed a fever of 38.9 C and a very sore throat, with painful ulcers in her mouth. She has no cough. Her tonsils are red without exudate.\nRapid streptococcal antigen: negative. Free T4: normal.\nPulse: 104/min. Temperature: 38.9 C. She has not had a blood count since starting the drug.",
    options: ["Stop methimazole and check a CBC with differential","Continue methimazole and start amoxicillin","Continue methimazole and give acetaminophen","Switch to propylthiouracil","Reduce the methimazole dose by half"],
    why: [
      "Antibiotics alone, while the drug continues, ignore possible agranulocytosis.",
      "Treating the fever while continuing the drug ignores possible agranulocytosis.",
      "Propylthiouracil also causes agranulocytosis, and the two drugs cross-react.",
      "Any dose can cause agranulocytosis; the drug must be stopped until the count is known.",
    ],
    steps: [
      "Fever and sore throat on an antithyroid drug mean agranulocytosis until proven otherwise.",
      "Stop the drug and check the white cell count.",
      "A count under 1000 means permanent discontinuation; over 1500 makes drug toxicity unlikely.",
    ],
    reason: "The notes say agranulocytosis should be suspected in a patient on propylthiouracil or methimazole who presents with fever and sore throat. It warrants stopping the drug and measuring the white cell count. A total white cell count under 1000 per mm3 means the drug is stopped permanently, while a count above 1500 makes antithyroid toxicity unlikely. Routine monitoring of granulocytes is not recommended.",
    clue: "Fever and a sore throat 6 weeks after starting methimazole.",
    trap: "Treating it as an ordinary sore throat and continuing the drug.",
    take: "Fever or sore throat on an antithyroid drug: stop it and check the white count.",
  },
  {
    c: "levo-absorption", topic: "Levothyroxine interactions", page: 315,
    stem: "A 58-year-old woman with hypothyroidism has had a stable TSH on levothyroxine 100 mcg every morning for 3 years. Over 3 months she has felt tired and cold again. Her doctor recently started her on ferrous sulfate for iron deficiency and calcium carbonate for osteopenia. She takes all her tablets together with breakfast.\nTSH: 9.6 mU/L (1.8 last year). Free T4: low-normal.",
    options: ["Take levothyroxine apart from the iron and calcium","Increase levothyroxine to 150 mcg","Switch to liothyronine","Stop the iron supplement permanently","Check anti-TPO antibodies"],
    why: [
      "Raising the dose may work, but it does not fix the cause, and the dose will be too high if she later stops the supplements.",
      "Liothyronine is not the treatment for poor absorption of levothyroxine.",
      "She still needs iron; the problem is the timing, not the drug.",
      "Her diagnosis is known; antibodies do not explain the rise in TSH.",
    ],
    steps: [
      "A stable TSH that rises after new medicines are started.",
      "Iron and calcium bind levothyroxine in the gut and reduce its absorption.",
      "Separate levothyroxine from them, then recheck TSH.",
    ],
    reason: "The notes list bile acid binders, iron, calcium, aluminum hydroxide, PPIs and sucralfate as drugs that reduce levothyroxine absorption. Malabsorption and drugs that interfere with absorption are conditions needing higher doses. Her TSH rose only after iron and calcium were added and taken together with her levothyroxine, so separating the doses is the fix. The TSH is then rechecked in about 6 weeks.",
    clue: "TSH rose after iron and calcium were started and taken at the same time.",
    trap: "Simply raising the dose without looking at what changed.",
    take: "Rising TSH on stable levothyroxine: check for iron, calcium or other binders taken with it.",
  },
  {
    c: "levo-estrogen", topic: "Levothyroxine interactions", page: 315,
    stem: "A 51-year-old woman with hypothyroidism after radioactive iodine for Graves disease has been well for years on levothyroxine 112 mcg daily. Four months ago she started oral estrogen with a progestin for severe hot flashes. She takes levothyroxine correctly on an empty stomach and has not changed any other medicine. She now feels tired.\nTSH: 7.8 mU/L (1.5 last year). Free T4: low-normal.",
    options: ["Increase the levothyroxine dose","Stop the hormone therapy","Switch to liothyronine","Recheck in 12 months","Check thyroid-stimulating immunoglobulin"],
    why: [
      "Hormone therapy can continue; the levothyroxine dose can be adjusted instead.",
      "Liothyronine is not needed; she simply needs more levothyroxine.",
      "She is symptomatic with a clearly raised TSH, so waiting a year is wrong.",
      "Her Graves disease was treated; the antibody does not explain the change.",
    ],
    steps: [
      "Oral estrogen raises thyroxine-binding globulin.",
      "More T4 is bound, so free T4 falls and TSH rises in a patient without thyroid reserve.",
      "Increase the levothyroxine dose and recheck TSH.",
    ],
    reason: "The notes list oral estrogen, tamoxifen and raloxifene as drugs that raise thyroxine-binding globulin. More hormone becomes bound, so a patient with no thyroid reserve, such as after radioactive iodine, needs a higher levothyroxine dose. The same mechanism explains the higher requirement in pregnancy.",
    clue: "TSH rose after she started oral estrogen.",
    trap: "Stopping hormone therapy that is helping her symptoms.",
    take: "Starting oral estrogen on levothyroxine: expect higher needs through raised TBG.",
  },
  {
    c: "euglycemic-dka", topic: "SGLT-2 inhibitors", page: 305,
    stem: "A 59-year-old man with type 2 diabetes takes metformin and empagliflozin. Two days after a laparoscopic cholecystectomy he is nauseated, vomiting and breathing fast, and has eaten very little since the operation. He looks unwell.\nGlucose: 176 mg/dL. Na: 136 mEq/L. HCO3: 11 mEq/L. Anion gap: 25. pH: 7.18. Beta-hydroxybutyrate: 6.2 mmol/L (high). Lactate: 1.1 mmol/L. Creatinine: 1.0 mg/dL.",
    options: ["Euglycemic diabetic ketoacidosis","Metformin-associated lactic acidosis","Starvation ketosis","Bile leak with sepsis","Hyperosmolar hyperglycemic state"],
    why: [
      "His lactate is normal, so this is not lactic acidosis.",
      "Starvation ketosis causes only mild acidosis; a bicarbonate of 11 and pH 7.18 are far too severe.",
      "Sepsis would raise lactate, and the ketones explain the acidosis.",
      "HHS has very high glucose and osmolality with little ketosis.",
    ],
    steps: [
      "Anion gap acidosis with high ketones but a glucose under 250.",
      "SGLT-2 inhibitors cause glucose loss in the urine, so DKA can occur at near-normal glucose.",
      "Surgery and poor intake are triggers; treat as DKA with insulin plus dextrose.",
    ],
    reason: "The notes list euglycemic ketoacidosis as an adverse effect of SGLT-2 inhibitors such as empagliflozin, along with genitourinary infections. These drugs block glucose reabsorption in the proximal tubule. The kidney keeps losing glucose, so ketoacidosis can develop with only a modest rise in glucose, especially with surgery or poor oral intake. A history of DKA is a contraindication.",
    clue: "Severe ketoacidosis with a glucose of only 176 in a patient on empagliflozin.",
    trap: "Ruling out DKA because the glucose is not very high.",
    take: "Ketoacidosis on an SGLT-2 inhibitor can happen at near-normal glucose.",
  },
  {
    c: "antithyroid-monitoring", topic: "Antithyroid drugs", page: 284,
    stem: "A 37-year-old woman with Graves disease started methimazole 30 mg daily 7 weeks ago. Her palpitations and tremor have settled, and she has gained back some weight. She feels well and has no fever or sore throat. Her primary care doctor is concerned because the TSH is still suppressed and suggests increasing the dose.\nTSH: under 0.01 mU/L. Free T4: 1.2 ng/dL (normal). Total T3: normal.",
    options: ["Reduce the methimazole dose","Increase the methimazole dose","Add radioactive iodine ablation","Stop methimazole now","Continue the same dose until TSH normalizes"],
    why: [
      "Her free T4 and T3 are normal; increasing the dose will make her hypothyroid.",
      "Radioactive iodine is not needed when she is responding well to the drug.",
      "Stopping now risks relapse; she needs continued treatment at a lower dose.",
      "TSH can stay suppressed for months, so waiting for it to normalize on the same dose risks hypothyroidism.",
    ],
    steps: [
      "On antithyroid drugs, TSH can stay suppressed for months.",
      "Judge her status by free T4 and total T3, which are now normal.",
      "Once she is euthyroid, reduce the dose by 30 to 50%.",
    ],
    reason: "The notes say total T3 and free T4 are used to assess thyroid function during antithyroid treatment, because TSH can stay suppressed for several months and does not reliably reflect status. Once thyroxine has stabilized and the patient is euthyroid, the dose is reduced by 30 to 50%. If it is not reduced, iatrogenic hypothyroidism may develop.",
    clue: "A normal free T4 and T3 with a TSH that is still suppressed.",
    trap: "Raising the dose because the TSH has not recovered.",
    take: "On antithyroid drugs, follow free T4 and T3, not TSH; reduce the dose once euthyroid.",
  },
];
