'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "two-causes-of-microcytosis",
    topic: "Two causes of microcytosis",
    page: 584,
    kind: "interpretation",
    stem: "A 26-year-old woman seeks advice before pregnancy. At age 17 she was told she had unusually small red cells but required no treatment. She recently developed heavy periods, fatigue and a craving for ice. Her hemoglobin was 9.1 g/dL, MCV 59 fL and ferritin 5 ng/mL. After treatment of her bleeding and four months of oral iron, the craving resolves and hemoglobin rises to 11.9 g/dL. Ferritin is now 70 ng/mL, transferrin saturation is 27%, CRP is normal and MCV remains 66 fL. Her red cell count is 5.9 million/µL and electrophoresis now shows HbA2 of 5.6%. Which interpretation best accounts for the entire course?",
    options: [
      "Iron deficiency superimposed on beta-thalassemia trait",
      "Isolated iron deficiency with incomplete treatment",
      "Alpha-thalassemia trait with recent iron loss",
      "Inflammatory blockade of iron release",
      "An acquired sideroblastic process"
    ],
    why: [
      "Persistent depletion would fit a low ferritin and ongoing blood loss but cannot explain the high HbA2.",
      "This would also leave small cells after iron replacement but usually preserves normal adult HbA2.",
      "Inflammation typically lowers transferrin saturation and does not explain this electrophoresis.",
      "Sideroblastic disease typically increases iron availability and would require supportive marrow or exposure findings."
    ],
    steps: [
      "The low initial ferritin establishes genuine iron depletion.",
      "Symptom improvement confirms that depletion mattered.",
      "Persistent microcytosis with high HbA2 identifies a second process."
    ],
    noise: [
      "Heavy bleeding explains the recent deterioration but not the abnormal indices in adolescence."
    ],
    near: 1,
    closest: "Iron treatment restored stores and improved symptoms, yet an inherited globin pattern remains.",
    trap: "Do not assume that a response to iron excludes an inherited trait.",
    clue: "The repeat HbA2 is elevated after repletion.",
    reason: "Reduced beta-chain production explains the lifelong small cells and relatively large red cell count. Recent blood loss lowered hemoglobin further and caused pica.",
    take: "Reinterpret the blood count once a reversible deficiency has been corrected.",
    exp: "p003_0"
  },
  {
    c: "b12-deficiency-mimicking-hemolysis",
    topic: "B12 deficiency mimicking hemolysis",
    page: 585,
    kind: "diagnosis",
    stem: "A 61-year-old man who underwent gastric surgery for cancer eight years ago presents with jaundice and difficulty walking. He reports no melena. His hemoglobin is 7.1 g/dL, leukocytes are 3,200/µL and platelets are 109,000/µL. LDH exceeds 4,000 U/L, haptoglobin is low and indirect bilirubin is elevated. A preliminary smear report mentions occasional red cell fragments. Creatinine and coagulation studies are normal. Review of the film shows predominantly large oval red cells and neutrophils with six or more lobes. The reticulocyte production index is 0.3 and vibration sensation is reduced at both ankles. Which process best unifies the findings?",
    options: [
      "Intramedullary cell death from cobalamin depletion",
      "Peripheral fragmentation from severe ADAMTS13 deficiency",
      "Folate deficiency from poor dietary intake",
      "Warm antibody-mediated red cell destruction",
      "Recurrent gastrointestinal bleeding"
    ],
    why: [
      "TTP typically drives peripheral destruction with a compensatory reticulocyte response and prominent thrombocytopenia.",
      "This causes similar marrow changes but isolated folate deficiency would spare posterior column function.",
      "This would favor spherocytes, a positive antiglobulin test and a stronger marrow response.",
      "Chronic blood loss typically depletes iron and does not cause hypersegmented neutrophils."
    ],
    steps: [
      "Recognize biochemical evidence of cell destruction.",
      "Use the low production index to localize the dominant loss to marrow.",
      "Connect abnormal DNA maturation and sensory findings to the remote surgery."
    ],
    noise: [
      "A few fragments deserve attention but do not explain the megaloblastic changes."
    ],
    near: 1,
    closest: "Peripheral microangiopathy can raise LDH markedly, but the marrow response and morphology favor ineffective production here.",
    trap: "An impressive LDH elevation does not by itself localize red cell destruction.",
    clue: "Profound reticulocytopenia accompanies macro-ovalocytes and sensory loss.",
    reason: "Cobalamin depletion after loss of gastric intrinsic factor disrupts DNA synthesis across marrow lineages. Many precursors die before release, raising LDH while circulating reticulocytes remain scarce.",
    take: "Read LDH alongside the reticulocyte production index and film.",
    exp: "p003_1"
  }
];
