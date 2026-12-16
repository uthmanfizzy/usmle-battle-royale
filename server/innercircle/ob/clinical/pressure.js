'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "chronic-hypertension",
    dx: "Chronic hypertension",
    page: 422,
    exp: "p032_0",
    finding: "Elevated pressure documented before twenty weeks",
    contrast: "Hypertension predating pregnancy or appearing before midpregnancy generally indicates pre-existing disease.",
    take: "Look back to the booking blood pressure.",
    first: "At thirteen and fifteen weeks a patient has properly measured pressures around 148/94 mm Hg. Earlier primary care records show similar readings. Urine protein and creatinine are normal. What is the classification?",
    clue: "The elevated readings predate placental hypertensive syndromes.",
    reason: "Hypertension predating pregnancy or appearing before midpregnancy generally indicates pre-existing disease.",
    second: "At 30 weeks a patient transfers care with mild persistent hypertension and normal laboratory results. Which earlier record would most strongly suggest pre-existing hypertension?",
    link: "Establish the earliest abnormal reading.",
    follow: "Repeated hypertension in the first half of pregnancy suggests underlying disease even when the first formal diagnosis is made later."
  },
  {
    key: "gestational-hypertension",
    dx: "Gestational hypertension",
    page: 422,
    exp: "p032_0",
    finding: "New mild hypertension after midpregnancy without organ injury or proteinuria",
    contrast: "New hypertension after twenty weeks without severe pressure, proteinuria or end-organ features fits this category.",
    take: "Reassess for evolving proteinuria and severe features.",
    first: "At 34 weeks a previously normotensive patient has readings of 148/92 and 146/94 five hours apart. Protein-to-creatinine ratio is 0.09, platelets and chemistry are normal and she feels well. Which diagnosis fits now?",
    clue: "No severe features are present.",
    reason: "New hypertension after twenty weeks without severe pressure, proteinuria or end-organ features fits this category.",
    second: "A patient's blood pressure first rises in the third trimester and normalizes by six weeks postpartum. Which antenatal pattern supports isolated pregnancy-related hypertension?",
    link: "Review protein measurements and organ tests.",
    follow: "Mild hypertension alone after twenty weeks fits this provisional classification. Continued surveillance matters because preeclampsia can develop later."
  },
  {
    key: "preeclampsia-without-severe-features",
    dx: "Preeclampsia without severe features",
    page: 423,
    exp: "p033_0",
    finding: "New mild hypertension with a urine protein-to-creatinine ratio of 0.5",
    contrast: "New hypertension and significant proteinuria can establish preeclampsia without severe findings.",
    take: "Separate the protein threshold from severe features.",
    first: "At 35 weeks two readings six hours apart are 146/92 and 150/94. Previously normal urine now contains 480 mg protein per day. There are no symptoms, severe pressures or blood test abnormalities. What is the diagnosis?",
    clue: "The protein excretion exceeds 300 mg daily.",
    reason: "New hypertension and significant proteinuria can establish preeclampsia without severe findings.",
    second: "A patient first develops persistent blood pressure of 144/92 at 32 weeks. She is asymptomatic with normal organ function tests. Which pattern would move her beyond isolated gestational hypertension without indicating severe disease?",
    link: "A spot urine ratio can establish significant proteinuria.",
    follow: "A protein-to-creatinine ratio of at least 0.3 supports proteinuria. The quantity alone does not determine severity."
  },
  {
    key: "hellp-syndrome",
    dx: "HELLP syndrome",
    page: 425,
    exp: "p035_1",
    finding: "Schistocytes, raised AST and a low platelet count",
    contrast: "Microangiopathic hemolysis combines with liver injury and platelet consumption.",
    take: "Assess hemolysis, liver enzymes and platelets together.",
    first: "At 33 weeks a patient with epigastric pain has platelets of 58,000/µL, AST of 240 U/L, fragmented erythrocytes and low haptoglobin. Blood pressure is 150/96. Which specific syndrome fits?",
    clue: "Red cell fragmentation explains the hemolysis.",
    reason: "Microangiopathic hemolysis combines with liver injury and platelet consumption.",
    second: "A pregnant patient with hypertension develops right upper quadrant pain, nausea and increasing LDH. Which laboratory combination supports a microangiopathic obstetric complication involving the liver?",
    link: "Confirm all three elements of the syndrome.",
    follow: "Fragmented cells indicate mechanical hemolysis, AST reflects hepatocellular injury and thrombocytopenia reflects platelet consumption."
  },
  {
    key: "eclampsia",
    dx: "Eclampsia",
    page: 425,
    exp: "p035_0",
    finding: "An otherwise unexplained generalized seizure with pregnancy-related hypertension",
    contrast: "New seizures in a preeclamptic setting indicate eclampsia after other causes are considered.",
    take: "Consider eclampsia during pregnancy and after birth.",
    first: "Two days after delivery a patient with severe headache, visual spots and pressure of 172/112 develops a generalized convulsion. Glucose is normal and evaluation reveals no other cause. What is the diagnosis?",
    clue: "Delivery does not immediately eliminate neurologic risk.",
    reason: "New seizures in a preeclamptic setting indicate eclampsia after other causes are considered.",
    second: "A patient with new hypertension and proteinuria reports visual changes. Which subsequent event defines the convulsive complication of this disorder?",
    link: "Headache alone does not establish it.",
    follow: "A new seizure attributable to the hypertensive pregnancy syndrome establishes eclampsia and requires emergency management."
  }
]);
