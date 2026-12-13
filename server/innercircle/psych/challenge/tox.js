'use strict';

module.exports = [
  {
    c: "a-deceptively-normal-ph",
    topic: "A deceptively normal pH",
    kind: "interpretation",
    page: 997,
    exp: "p064_1",
    stem: "A patient taking an over-the-counter remedy for joint pain presents with nausea, ringing in the ears, sweating and a respiratory rate of 32/min. Oxygen saturation is 99% on room air. An arterial blood gas obtained on arrival shows pH 7.44, carbon dioxide 20 mm Hg and bicarbonate 13 mEq/L. Serum sodium is 140 mEq/L and chloride is 103 mEq/L. The patient has a history of panic attacks, and a relative attributes the rapid breathing to anxiety. Glucose and renal function are normal. While urgent toxicologic assessment proceeds, which acid-base interpretation most accurately explains these simultaneous measurements?",
    options: [
      "High-gap acidosis plus respiratory alkalosis",
      "Isolated high-gap acidosis with appropriate compensation",
      "Isolated acute respiratory alkalosis",
      "Normal-gap acidosis with respiratory acidosis",
      "Metabolic alkalosis with compensatory hypoventilation"
    ],
    why: [
      "This fits when measured carbon dioxide lies within the expected range.",
      "This fits acute hyperventilation with only a small fall in bicarbonate.",
      "This fits chloride-associated acidosis with inadequate ventilation.",
      "This typically raises both bicarbonate and carbon dioxide."
    ],
    steps: [
      "Calculate the gap from sodium minus chloride and bicarbonate.",
      "Estimate expected respiratory compensation.",
      "Compare measured carbon dioxide with the prediction."
    ],
    noise: [
      "Prior panic episodes may explain hyperventilation but cannot account for the raised anion gap."
    ],
    near: 1,
    closest: "Pure compensation would leave carbon dioxide higher than the measured value.",
    clue: "Carbon dioxide is lower than predicted for a bicarbonate of 13 mEq/L.",
    reason: "The anion gap is 24. Expected carbon dioxide for bicarbonate 13 is about 26 to 30 mm Hg, so 20 signifies additional respiratory alkalosis.",
    take: "A near-normal pH can conceal two clinically important primary disorders."
  },
  {
    c: "a-new-gait-problem",
    topic: "A new gait problem",
    kind: "complication",
    page: 991,
    exp: "p058_0",
    stem: "A 56-year-old taking lithium for years develops a coarse hand tremor, slurred speech and difficulty walking after several days of vomiting and poor intake. A thiazide was recently started for hypertension. Her partner mentions a longstanding fine tremor that never interfered with meals. She is now confused and needs assistance to stand. She is afebrile, without clonus or generalized rigidity. Creatinine has risen substantially compared with last month. The medication is withheld and urgent evaluation is underway. Which mechanism best explains why the same maintenance prescription is now associated with neurologic deterioration?",
    options: [
      "Reduced renal lithium clearance",
      "Inhibition of hepatic drug metabolism",
      "Excess serotonergic stimulation",
      "Acute dopamine receptor blockade",
      "Unchanged benign medication tremor"
    ],
    why: [
      "This would raise concentrations of medications cleared by susceptible hepatic enzymes.",
      "This typically causes clonus and hyperreflexia after a serotonergic change.",
      "This can cause dystonia after an antipsychotic is introduced.",
      "This fits stable fine tremor without cognitive or gait impairment."
    ],
    steps: [
      "Compare the new neurologic pattern with baseline.",
      "Identify the volume loss and new diuretic.",
      "Relate renal sodium handling to lithium clearance."
    ],
    noise: [
      "A chronic fine tremor does not explain new dysarthria and ataxia."
    ],
    near: 1,
    closest: "Hepatic enzyme inhibition can affect other psychotropics but lithium is eliminated renally.",
    clue: "A new thiazide and dehydration coincide with worsening renal function.",
    reason: "Volume loss, impaired filtration and thiazide-associated sodium loss favour renal lithium retention and neurotoxicity.",
    take: "Recheck lithium exposure whenever hydration or kidney function changes."
  }
];
