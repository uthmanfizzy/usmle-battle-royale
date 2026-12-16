'use strict';

module.exports = [
  {
    c: "after-cord-clamping",
    topic: "After cord clamping",
    kind: "interpretation",
    page: 428,
    exp: "p038_0",
    stem: "A 4.5-kg infant is born at 38 weeks to a patient who had sustained hyperglycemia during the last trimester. The delivery was uncomplicated and the infant cried immediately. An hour later the baby is jittery and has a weak suck. Plasma glucose is markedly reduced. A sample obtained during the low glucose episode shows detectable insulin with suppressed ketone production. Temperature and calcium are normal and symptoms improve rapidly when the neonatal team corrects the glucose. The mother used insulin throughout pregnancy and asks whether her injected medicine crossed the placenta. Which mechanism best explains this transition?",
    options: [
      "Persistent fetal beta-cell hypersecretion",
      "Direct transfer of maternal insulin into fetal blood",
      "Depleted glycogen from severe growth restriction",
      "Isolated neonatal hypocalcemia",
      "Cold stress with excess glucose consumption"
    ],
    why: [
      "Direct drug exposure is considered when a glucose-lowering agent capable of crossing the placenta was used.",
      "This fits a small infant with limited energy stores.",
      "This causes jitteriness when serum calcium is reduced.",
      "This fits an infant with hypothermia and increased metabolic demand."
    ],
    steps: [
      "Identify excess fetal growth.",
      "Interpret insulin during hypoglycemia.",
      "Account for removal of the placental glucose supply."
    ],
    noise: [
      "Maternal insulin treatment does not imply substantial placental transfer of injected insulin."
    ],
    near: 1,
    closest: "An insulin transfer explanation confuses the maternal source of glucose with the fetal source of insulin.",
    clue: "Insulin remains detectable when it should be suppressed.",
    reason: "Maternal glucose stimulated fetal insulin production before birth. Glucose delivery then ceased while the newborn's insulin activity persisted, limiting ketone production.",
    take: "Fetal endocrine adaptation can outlast the glucose supply that triggered it."
  },
  {
    c: "the-timing-of-exposure",
    topic: "The timing of exposure",
    kind: "prevention",
    page: 428,
    exp: "p038_0",
    stem: "A woman with longstanding type 1 diabetes is planning another pregnancy. In her first pregnancy she entered prenatal care at eleven weeks with markedly elevated glycated hemoglobin. Glucose control was excellent from the middle of the second trimester onward. Her child was born at an appropriate weight but had severe sacral agenesis and abnormal lower limb development. She wants to understand why excellent late glucose readings did not eliminate that risk. Her renal evaluation is normal and she is already receiving routine preconception counselling. Which diabetes-specific change most directly addresses the developmental window involved?",
    options: [
      "Optimize glycemia before conception",
      "Intensify treatment only in the third trimester",
      "Wait for routine gestational diabetes screening",
      "Schedule serial growth scans alone",
      "Prioritize glucose checks only during labor"
    ],
    why: [
      "Late improvement helps limit fetal overgrowth when earlier control is established.",
      "This is used for patients without known diabetes at the appropriate gestational age.",
      "These help monitor growth after conception without changing early exposure.",
      "Intrapartum monitoring helps manage maternal glucose around birth."
    ],
    steps: [
      "Identify a structural anomaly.",
      "Place its formation early in development.",
      "Choose a preventive intervention before that interval."
    ],
    noise: [
      "Normal birth weight reflects later growth and cannot date the original developmental insult."
    ],
    near: 1,
    closest: "Third-trimester intervention can reduce overgrowth but cannot reverse an established structural defect.",
    clue: "Poor control was present during early organ formation.",
    reason: "Formation of the caudal structures occurs early. Improving glucose control before conception reduces exposure during organogenesis, often before pregnancy is recognized.",
    take: "Separate prevention of embryopathy from management of later fetal growth."
  }
];
