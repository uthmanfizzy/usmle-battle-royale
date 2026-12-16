'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "rebound-after-splenic-pooling",
    topic: "Rebound after splenic pooling",
    page: 588,
    kind: "complication",
    stem: "A 2-year-old girl with HbSS is brought in for sudden sleepiness and abdominal enlargement. Her usual hemoglobin is 8.2 g/dL. She is cool and tachycardic with a spleen palpable almost to the pelvis. Hemoglobin is 3.9 g/dL, platelets are 62,000/µL and the reticulocyte count is 21%. A sibling recently had a febrile rash. She receives emergency resuscitation and a cautious red cell transfusion. Her perfusion improves and her spleen begins to shrink. A trainee proposes immediately giving enough additional red cells to reach the normal hemoglobin for a healthy child. Which complication most directly explains the team's preference for serial reassessment?",
    options: [
      "Hyperviscosity as trapped erythrocytes return",
      "Iron accumulation from repeated donor exposure",
      "Persistent marrow arrest from parvovirus",
      "Immediate destruction by an ABO antibody",
      "Progressive dilution from crystalloid alone"
    ],
    why: [
      "Iron overload matters after cumulative transfusions rather than during rapid changes in splenic volume.",
      "Parvovirus would suppress the reticulocyte response and does not explain abrupt splenic enlargement.",
      "An incompatible unit typically causes acute systemic symptoms and hemolysis during infusion.",
      "Dilution can lower measured hemoglobin after large fluid loads but would not explain concern about a later overshoot."
    ],
    steps: [
      "Identify sequestration from the large spleen and brisk reticulocytosis.",
      "Recognize that many missing cells are pooled rather than destroyed.",
      "Anticipate their return as the spleen decompresses."
    ],
    noise: [
      "The sibling illness suggests parvovirus, but the reticulocyte count strongly argues against marrow arrest."
    ],
    near: 1,
    closest: "Chronic iron burden cannot explain the immediate danger as splenic size falls.",
    trap: "A healthy child's normal hemoglobin is an unsafe automatic target in acute sequestration.",
    clue: "The shrinking spleen signals potential return of the patient's own cells.",
    reason: "Transfused erythrocytes and returning sequestered erythrocytes can together raise hemoglobin excessively. Repeated clinical assessment and hemoglobin measurements guide further replacement.",
    take: "Treat shock while anticipating redistribution of the patient's red cells.",
    exp: "p007_2"
  },
  {
    c: "respiratory-decline-during-pain-treatment",
    topic: "Respiratory decline during pain treatment",
    page: 591,
    kind: "priority",
    stem: "A 16-year-old with HbSS is hospitalized for severe rib and back pain. At admission his chest radiograph was clear and oxygen saturation was 98% on room air. He received opioid analgesia and is now taking shallow breaths because coughing hurts. The next day his temperature reaches 38.7°C, respiratory rate is 30/min and oxygen saturation is 91% on room air. He is alert, has no jugular venous distension and has focal crackles. Repeat radiography shows a new right lower lobe infiltrate. Saturation improves on low-flow oxygen and he is hemodynamically stable. Blood cultures are obtained. Which additional intervention should be prioritized while severity is monitored?",
    options: [
      "Prompt empiric typical and atypical antibiotic coverage",
      "Incentive spirometry as the sole additional treatment",
      "Immediate naloxone followed by stopping all analgesia",
      "Therapeutic anticoagulation without further evaluation",
      "Intravenous diuresis for presumed hydrostatic edema"
    ],
    why: [
      "Spirometry helps prevent atelectasis during pain admissions but cannot adequately treat this new febrile infiltrate.",
      "Naloxone is appropriate for opioid toxicity with depressed ventilation and impaired consciousness.",
      "Anticoagulation treats pulmonary embolism when sufficiently suspected, but the dominant syndrome here is febrile airspace disease.",
      "Diuresis would fit congestion with raised filling pressures and diffuse edema."
    ],
    steps: [
      "Compare the current film with the admission study.",
      "Combine the new infiltrate with fever and hypoxemia to identify acute chest syndrome.",
      "Cover potential infection promptly while supporting ventilation and assessing transfusion needs."
    ],
    noise: [
      "Opioid exposure raises concern for respiratory depression, but the patient is alert and tachypneic."
    ],
    near: 1,
    closest: "Incentive spirometry remains useful alongside treatment but is inadequate on its own.",
    trap: "A normal admission radiograph does not exclude a later pulmonary complication.",
    clue: "Fever and hypoxemia developed with a new segmental opacity.",
    reason: "Infection can initiate or coexist with acute chest syndrome. Typical and atypical coverage, such as ceftriaxone plus azithromycin, is appropriate while oxygenation, analgesia and clinical progression are reassessed.",
    take: "Treat a new febrile infiltrate in sickle cell disease promptly.",
    exp: "p010_2"
  }
];
