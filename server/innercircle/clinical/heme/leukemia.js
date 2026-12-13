'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "childhood-leukemia",
    topic: "Childhood leukemia",
    page: 594,
    stem: "A 5-year-old refuses to walk because both legs hurt at night. Examination shows pallor, petechiae and hepatosplenomegaly. Hemoglobin is 7.9 g/dL, neutrophils are low and platelets are 32,000/µL. Marrow contains numerous TdT-positive B-lineage blasts. What is the diagnosis?",
    options: [
      "Acute lymphoblastic leukemia",
      "Immune thrombocytopenia",
      "Aplastic anemia",
      "Chronic lymphocytic leukemia",
      "Chronic myeloid leukemia"
    ],
    why: [
      "Peripheral platelet destruction generally spares hemoglobin and neutrophils.",
      "Hypocellular marrow causes pancytopenia without masses or malignant infiltration.",
      "A persistent clonal population of mature small lymphocytes suggests CLL in older adults.",
      "Basophilia and myeloid cells at many maturation stages suggest a BCR::ABL1-positive process."
    ],
    clue: "Immature B-lineage cells replace normal marrow.",
    reason: "Lymphoblast expansion crowds out normal hematopoiesis and can cause bone pain. Infiltration also explains the enlarged spleen and liver.",
    take: "Bruising with bone pain and other cytopenias warrants a marrow evaluation.",
    exp: "p013_0"
  },
  {
    c: "childhood-leukemia",
    topic: "Childhood leukemia",
    page: 594,
    stem: "A 15-year-old with circulating T-lineage lymphoblasts becomes breathless when lying flat. His face and arms are swollen, superficial chest veins are prominent and he has inspiratory stridor. Echocardiography shows no effusion. Which complication best explains the distribution?",
    options: [
      "Mediastinal compression",
      "Central nervous system involvement",
      "Testicular infiltration",
      "Tumor lysis syndrome",
      "Pericardial tamponade"
    ],
    why: [
      "Cranial neuropathies and persistent headache suggest meningeal involvement.",
      "Painless asymmetric testicular enlargement suggests local leukemic infiltration.",
      "Rapid cell breakdown releases potassium and phosphate and increases uric acid.",
      "Hypotension with elevated neck veins and a compressive effusion would suggest tamponade."
    ],
    clue: "Both the airway and upper-body venous drainage are compromised.",
    reason: "A bulky anterior thymic mass can narrow the trachea and superior vena cava simultaneously. Supine positioning can worsen the obstruction.",
    take: "Think of the anterior mediastinum in T-cell disease with stridor.",
    exp: "p013_0"
  },
  {
    c: "mature-b-cell-disorders",
    topic: "Mature B-cell disorders",
    page: 595,
    stem: "A 56-year-old with recurrent bacterial infections has early satiety, a massive spleen and no palpable nodes. All three blood cell lines are low, monocytes are almost absent and marrow aspiration yields little material. Which diagnosis matches the smear shown?",
    options: [
      "Hairy cell leukemia",
      "Chronic lymphocytic leukemia",
      "Primary myelofibrosis",
      "Chronic myeloid leukemia",
      "Acute lymphoblastic leukemia"
    ],
    why: [
      "A persistent clonal population of mature small lymphocytes suggests CLL in older adults.",
      "Marrow fibrosis with teardrop cells and circulating erythroid precursors can cause a dry tap.",
      "Basophilia and myeloid cells at many maturation stages suggest a BCR::ABL1-positive process.",
      "Marrow replacement by lymphoblasts produces cytopenias and bone pain in children."
    ],
    clue: "The atypical cell has fine projections around its margin.",
    reason: "A mature B-cell neoplasm infiltrates the spleen and marrow. Associated fibrosis explains the dry tap, while profound monocytopenia helps distinguish it from other splenic disorders.",
    take: "Inspect the cell border when a large spleen accompanies monocytopenia.",
    exp: "p014_1",
    img: "q_hairy_cell",
    alt: "Blood smear showing one lymphoid cell with fine hair-like projections from its cytoplasm among red cells."
  },
  {
    c: "mature-b-cell-disorders",
    topic: "Mature B-cell disorders",
    page: 595,
    stem: "A 74-year-old has persistent lymphocytosis over five months. Blood flow cytometry shows 12,000 clonal B cells/µL expressing CD5 and CD23. The film contains fragile disrupted lymphocytes and he has small painless cervical nodes. Which disorder is most likely?",
    options: [
      "Chronic lymphocytic leukemia",
      "Hairy cell leukemia",
      "Chronic myeloid leukemia",
      "Leukemoid reaction",
      "Primary myelofibrosis"
    ],
    why: [
      "Marked splenomegaly, monocytopenia and lymphoid cells with fine projections support this diagnosis.",
      "Basophilia and myeloid cells at many maturation stages suggest a BCR::ABL1-positive process.",
      "Reactive neutrophilia may show toxic granulation and resolves with control of infection.",
      "Marrow fibrosis with teardrop cells and circulating erythroid precursors can cause a dry tap."
    ],
    clue: "The lymphocytosis is sustained, clonal and composed of mature B cells.",
    reason: "The characteristic immunophenotype and sustained clonal B-cell count above the diagnostic threshold support CLL. Fragile cells form smudges during smear preparation.",
    take: "Confirm persistent lymphocytosis with immunophenotyping.",
    exp: "p014_0"
  },
  {
    c: "interpreting-changing-blood-counts",
    topic: "Interpreting changing blood counts",
    page: 594,
    stem: "A patient with a large lung abscess has a white cell count of 58,000/µL. Neutrophils show toxic granules and bands, basophils are absent and leukocyte alkaline phosphatase is high. The count normalizes after drainage. Which process explains the initial result?",
    options: [
      "Leukemoid reaction",
      "Chronic myeloid leukemia",
      "Chronic lymphocytic leukemia",
      "Acute lymphoblastic leukemia",
      "Hairy cell leukemia"
    ],
    why: [
      "Basophilia and myeloid cells at many maturation stages suggest a BCR::ABL1-positive process.",
      "A persistent clonal population of mature small lymphocytes suggests CLL in older adults.",
      "Marrow replacement by lymphoblasts produces cytopenias and bone pain in children.",
      "Marked splenomegaly, monocytopenia and lymphoid cells with fine projections support this diagnosis."
    ],
    clue: "The count normalizes with control of the abscess.",
    reason: "Severe infection can stimulate extreme neutrophil production. Toxic change and reversibility favor a reactive process over a persistent myeloid clone.",
    take: "A very high count alone does not establish leukemia.",
    exp: "p013_1"
  },
  {
    c: "interpreting-changing-blood-counts",
    topic: "Interpreting changing blood counts",
    page: 595,
    stem: "A man with stable CLL develops jaundice and fatigue over ten days. Hemoglobin drops to 7.5 g/dL while platelets remain stable. Reticulocytes rise to 14%, haptoglobin falls and a direct antiglobulin test detects IgG. What accounts for the new anemia?",
    options: [
      "Warm autoimmune hemolytic anemia",
      "Pure red cell aplasia",
      "Progressive marrow infiltration",
      "Iron deficiency anemia",
      "Immune thrombocytopenia"
    ],
    why: [
      "Selective loss of erythroid precursors causes severe reticulocytopenia.",
      "Increasing malignant replacement usually impairs production and may lower several counts.",
      "Iron depletion produces low ferritin and usually small red cells.",
      "Peripheral platelet destruction generally spares hemoglobin and neutrophils."
    ],
    clue: "Red cells are antibody-coated and the marrow is responding.",
    reason: "CLL can disrupt immune tolerance. IgG-coated red cells are removed predominantly in the spleen, causing a rapid fall in hemoglobin with compensatory reticulocytosis.",
    take: "Check for immune destruction before attributing anemia to CLL progression.",
    exp: "p014_0"
  },
  {
    c: "monoclonal-proteins",
    topic: "Monoclonal proteins",
    page: 597,
    stem: "A 68-year-old with persistent shoulder pain develops constipation and renal impairment. Calcium is 12.5 mg/dL. Serum immunofixation identifies monoclonal IgG and the marrow contains 35% clonal plasma cells. Which disorder explains the radiograph?",
    options: [
      "Multiple myeloma",
      "Waldenstrom macroglobulinemia",
      "Monoclonal gammopathy of undetermined significance",
      "Chronic lymphocytic leukemia",
      "Primary myelofibrosis"
    ],
    why: [
      "A lymphoplasmacytic clone producing IgM can impair flow and cause visual symptoms.",
      "An incidental monoclonal protein without attributable organ injury may represent MGUS.",
      "A persistent clonal population of mature small lymphocytes suggests CLL in older adults.",
      "Marrow fibrosis with teardrop cells and circulating erythroid precursors can cause a dry tap."
    ],
    clue: "The lucent humeral lesions indicate focal bone destruction.",
    reason: "Clonal plasma cells stimulate osteoclasts and inhibit bone formation. Bone loss releases calcium and contributes to fracture risk, while light chains can injure renal tubules.",
    take: "Tie a monoclonal protein to attributable organ damage.",
    exp: "p016_0",
    img: "q_myeloma_xray",
    alt: "X-ray of the upper arm showing multiple small dark punched-out holes in the humerus shaft."
  },
  {
    c: "monoclonal-proteins",
    topic: "Monoclonal proteins",
    page: 597,
    stem: "A 71-year-old with blurred vision, headaches and recurrent nosebleeds has dilated retinal veins, splenomegaly and high serum viscosity. Immunofixation shows monoclonal IgM. Marrow contains lymphoplasmacytic cells and skeletal imaging is normal. What is the diagnosis?",
    options: [
      "Waldenstrom macroglobulinemia",
      "Multiple myeloma",
      "Monoclonal gammopathy of undetermined significance",
      "Chronic lymphocytic leukemia",
      "Hairy cell leukemia"
    ],
    why: [
      "Clonal plasma cells can cause destructive bone lesions, hypercalcemia and light-chain renal injury.",
      "An incidental monoclonal protein without attributable organ injury may represent MGUS.",
      "A persistent clonal population of mature small lymphocytes suggests CLL in older adults.",
      "Marked splenomegaly, monocytopenia and lymphoid cells with fine projections support this diagnosis."
    ],
    clue: "A large IgM paraprotein is associated with symptomatic hyperviscosity.",
    reason: "Pentameric IgM increases resistance to blood flow. Visual and mucosal symptoms with lymphoplasmacytic marrow infiltration distinguish this from a typical lytic plasma cell disorder.",
    take: "IgM plus hyperviscosity suggests a lymphoplasmacytic clone.",
    exp: "p016_1"
  }
];
