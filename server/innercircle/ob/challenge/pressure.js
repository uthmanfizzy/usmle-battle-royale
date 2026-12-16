'use strict';

module.exports = [
  {
    c: "negative-urine-dipstick",
    topic: "Negative urine dipstick",
    kind: "escalation",
    page: 423,
    exp: "p033_0",
    stem: "A patient at 33 weeks with previously normal blood pressure has readings of 150/96 and 152/94 four hours apart. She has mild ankle swelling and feels well. Two urine dipsticks are negative and the protein-to-creatinine ratio is 0.12. Platelets have fallen from 214,000 to 82,000/µL over two weeks and a repeat sample in citrate confirms the count. Creatinine, bilirubin, LDH and liver enzymes are normal and the smear shows no fragments. No alternative cause for the platelet fall has been found. Which diagnosis best explains why the obstetric team escalates care despite the negative urine testing?",
    options: [
      "Preeclampsia with severe features",
      "Uncomplicated gestational hypertension",
      "Isolated gestational thrombocytopenia",
      "Complete HELLP syndrome",
      "Chronic hypertension without complications"
    ],
    why: [
      "This fits isolated new mild hypertension without organ features.",
      "This typically causes a mild incidental decrease without associated hypertension.",
      "This typically requires additional evidence of hemolysis and elevated liver enzymes.",
      "This fits hypertension established before pregnancy or before twenty weeks."
    ],
    steps: [
      "Confirm new hypertension.",
      "Verify the platelet result.",
      "Apply end-organ criteria independently of urine protein."
    ],
    noise: [
      "Ankle edema is nonspecific and is not needed for classification."
    ],
    near: 1,
    closest: "Gestational hypertension alone does not explain the qualifying platelet abnormality.",
    clue: "The pressure is below severe range but the platelet count is not reassuring.",
    reason: "New hypertension with otherwise unexplained platelets below 100,000/µL meets a severe-feature criterion even in the absence of proteinuria.",
    take: "Severe features can establish preeclampsia without proteinuria."
  },
  {
    c: "a-second-neurologic-problem",
    topic: "A second neurologic problem",
    kind: "priority",
    page: 465,
    exp: "p075_0",
    stem: "A woman treated for a generalized seizure associated with severe preeclampsia is receiving a magnesium sulfate infusion after delivery. No further seizures have occurred. Her urine output has fallen substantially over three hours and creatinine has doubled. She becomes difficult to arouse, breathes seven times per minute and has absent knee reflexes. Blood pressure is now 142/88 and there is no focal deficit. A family member says she has hardly slept for two days. The emergency team stops the infusion, supports ventilation and sends urgent blood tests. Which additional therapy most directly counteracts the suspected toxic effect?",
    options: [
      "Intravenous calcium gluconate",
      "An extra magnesium bolus",
      "Intravenous labetalol",
      "Intravenous dextrose",
      "Naloxone"
    ],
    why: [
      "This may be considered for a recurrent eclamptic seizure when toxicity is absent.",
      "This is used for sustained severe hypertension when appropriate.",
      "This treats documented or strongly suspected hypoglycemia.",
      "This reverses respiratory depression when opioid toxicity is suspected."
    ],
    steps: [
      "Recognize impaired clearance.",
      "Link absent reflexes to respiratory depression.",
      "Antagonize clinically significant magnesium effects."
    ],
    noise: [
      "Sleep deprivation cannot account for the combination of areflexia and hypoventilation."
    ],
    near: 1,
    closest: "More magnesium is dangerous when the current findings indicate toxicity.",
    clue: "Oliguria developed before respiratory slowing during the infusion.",
    reason: "Magnesium accumulation depresses neuromuscular transmission. Intravenous calcium antagonizes this effect while respiratory support and urgent monitoring continue.",
    take: "Treat clinical toxicity without waiting for a delayed level."
  }
];
