'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "a-misleading-enzyme-panel",
    topic: "A misleading enzyme panel",
    page: 585,
    kind: "interpretation",
    stem: "A 22-year-old man develops scleral icterus two days after starting treatment for an infection. His hemoglobin decreases from 14 to 9 g/dL. Urinalysis is strongly positive for blood, but microscopy shows one erythrocyte per high-power field. Creatine kinase is normal despite strenuous exercise last weekend. The direct antiglobulin test is negative. A supravital stain reveals dense inclusions and the film shows red cells with peripheral bites. His reticulocyte count rises to 19%. An enzyme assay obtained at the height of this response is reported within the reference range. He has received no transfusions. Which explanation best reconciles these results?",
    options: [
      "Selective loss of older enzyme-poor cells",
      "Dilution by transfused normal erythrocytes",
      "Myoglobin release during intense exercise",
      "Antibody-mediated clearance of spherocytes",
      "Decreased marrow production of reticulocytes"
    ],
    why: [
      "This can mask an enzyme deficiency after recent transfusion, which is explicitly absent.",
      "Rhabdomyolysis would raise creatine kinase and would not produce bite cells or falling hemoglobin.",
      "Warm autoimmune hemolysis typically produces antibody-coated spherocytes rather than oxidative inclusions.",
      "Marrow failure would lower the reticulocyte count rather than raise it to 19%."
    ],
    steps: [
      "Identify pigment in urine without intact erythrocytes.",
      "Recognize oxidative red cell injury from the film.",
      "Determine which red cells survived to be measured."
    ],
    noise: [
      "Exercise is a plausible source of myoglobin, but the normal creatine kinase and falling hemoglobin favor hemoglobinuria."
    ],
    near: 1,
    closest: "Donor cells can alter testing, but this sample contains only the patient's surviving cells.",
    trap: "A laboratory reference interval describes the sample that reached the analyzer.",
    clue: "Reticulocytes dominate the recovery response when the most vulnerable cells have already lysed.",
    reason: "Older deficient cells are preferentially destroyed. Younger cells have higher residual enzyme activity, so testing after the population stabilizes can reveal the underlying G6PD deficiency.",
    take: "Interpret enzyme assays in the context of red cell age and transfusion history.",
    exp: "p005_0"
  },
  {
    c: "an-unusual-abdominal-thrombosis",
    topic: "An unusual abdominal thrombosis",
    page: 587,
    kind: "next-step",
    stem: "A 39-year-old woman with a remote history of hypocellular marrow is admitted with abdominal distension and tender hepatomegaly. Ultrasound demonstrates hepatic venous outflow obstruction due to thrombosis. She started estrogen-containing contraception two months ago. Over the preceding year she has had episodic dark urine and pain when swallowing. Hemoglobin is 8.4 g/dL, neutrophils are 1,100/µL and platelets are 89,000/µL. LDH is markedly elevated and haptoglobin is undetectable. Urine contains hemosiderin and the antiglobulin test is negative. While treatment of the clot proceeds, which investigation most directly identifies the unifying disorder?",
    options: [
      "Granulocyte and monocyte GPI-anchor analysis",
      "Factor V Leiden genotyping",
      "Red cell osmotic fragility testing",
      "Hemoglobin fractionation by electrophoresis",
      "Antibody testing against intrinsic factor"
    ],
    why: [
      "Genotyping can identify inherited venous risk but would not explain sustained intravascular hemolysis or marrow failure.",
      "Increased fragility supports spherocytosis when splenic hemolysis and spherical cells predominate.",
      "This helps identify structural hemoglobin variants in patients with a compatible lifelong syndrome.",
      "This helps establish autoimmune B12 malabsorption when megaloblastic changes predominate."
    ],
    steps: [
      "Localize the clot to an unusual venous bed.",
      "Recognize chronic intravascular red cell loss from urinary hemosiderin.",
      "Look for a stem-cell clone affecting more than one lineage."
    ],
    noise: [
      "Estrogen may add thrombotic risk but symptoms of hemolysis preceded its use."
    ],
    near: 1,
    closest: "An inherited thrombophilia could explain the clot in isolation but leaves the cytopenias unexplained.",
    trap: "Avoid explaining linked abnormalities with several unrelated diagnoses.",
    clue: "Marrow dysfunction and Coombs-negative hemolysis accompany hepatic vein thrombosis.",
    reason: "PNH results from loss of GPI-anchored surface proteins. Flow cytometry can identify deficient leukocyte populations even when the most affected erythrocytes have been destroyed.",
    take: "Test for a PNH clone when unusual thrombosis accompanies intravascular hemolysis.",
    exp: "p006_0"
  }
];
