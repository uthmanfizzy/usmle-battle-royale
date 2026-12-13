'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "congenital-anomalies-and-falling-counts",
    topic: "Congenital anomalies and falling counts",
    page: 591,
    kind: "prognosis",
    stem: "A 9-year-old boy is evaluated for recurrent mouth ulcers and easy bruising. He has always been small for age and has several irregular areas of hyperpigmentation. His hands are shown. Two years ago his platelet count was mildly low, but his hemoglobin and neutrophil count were normal. He now has macrocytic anemia, severe neutropenia and thrombocytopenia. The marrow is markedly hypocellular without a blast excess. His vitamin B12 and folate levels are normal. A chromosome breakage study demonstrates increased sensitivity to DNA cross-linking agents. His parents ask which future complication remains a particular concern beyond the current cytopenias. Which is most likely to be increased?",
    options: [
      "Acute myeloid leukemia and solid malignancies",
      "Isolated lifelong erythroid failure with preserved other lineages",
      "Recurrent painful vaso-occlusive episodes",
      "Recurrent spontaneous hemarthroses from factor VIII deficiency",
      "Recurrent hemolysis after oxidant exposure"
    ],
    why: [
      "This pattern better fits classic Diamond-Blackfan anemia in early infancy.",
      "These would suggest a sickling disorder with abnormal hemoglobin polymerization.",
      "Deep joint bleeding typically occurs in severe hemophilia rather than inherited chromosomal instability.",
      "Oxidant-associated episodes typically occur in G6PD deficiency rather than progressive marrow aplasia."
    ],
    steps: [
      "Recognize the combination of skeletal anomalies and progressive pancytopenia.",
      "Use chromosome fragility to identify a DNA repair disorder.",
      "Connect genomic instability with future malignant transformation."
    ],
    noise: [
      "An initially isolated low platelet count can precede global failure and does not make this chronic isolated ITP."
    ],
    near: 1,
    closest: "Both congenital marrow syndromes can affect the thumbs, but selective erythroid failure does not explain these findings.",
    trap: "Do not classify the disorder on a hand finding alone.",
    clue: "Cross-link sensitivity accompanies progressive loss of several blood lineages.",
    reason: "Fanconi anemia impairs DNA repair, predisposing to marrow failure, myeloid neoplasia and certain solid tumors. No excess blasts today excludes neither later risk nor the underlying syndrome.",
    take: "Identify the cancer predisposition as well as the cytopenias in inherited marrow failure.",
    img: "q_fanconi_thumb",
    alt: "Photo of a child's two hands; each thumb is small, thin and underdeveloped.",
    exp: "p040_0"
  },
  {
    c: "the-premature-infant-with-a-low-reticulocyte-count",
    topic: "The premature infant with a low reticulocyte count",
    page: 618,
    kind: "interpretation",
    stem: "An infant born at 26 weeks is now 5 weeks old. The neonatal team has performed frequent blood sampling for respiratory and nutritional monitoring. Oxygen requirements are improving and there have been no new episodes of instability. Hemoglobin has gradually decreased to 8.8 g/dL. Red cells are normocytic for gestational age, the absolute reticulocyte count is low and neutrophils and platelets are preserved. There is no jaundice, visible blood loss or splenomegaly. Bilirubin and iron indices are reassuring, and a direct antiglobulin test is negative. Which physiologic finding would best explain why this infant has not compensated for routine sampling losses?",
    options: [
      "An inappropriately small erythropoietin rise",
      "Exhaustion of iron stores as the sole cause",
      "Accelerated antibody-mediated red cell clearance",
      "Accelerated splenic pooling of all cell lines",
      "Prolonged survival of neonatal erythrocytes"
    ],
    why: [
      "Premature infants are at risk for iron deficiency, but this would typically lower iron indices and eventually reduce cell size.",
      "Immune destruction would usually produce a higher bilirubin and stronger reticulocyte response.",
      "Hypersplenism typically lowers several counts and produces a palpable enlarged spleen.",
      "Longer survival would slow the hemoglobin decline rather than explain an early deep nadir."
    ],
    steps: [
      "Establish that the decline is gradual and isolated.",
      "Identify inadequate production from the low reticulocyte count.",
      "Relate weak erythropoietin signaling to prematurity and repeated losses."
    ],
    noise: [
      "Sampling losses contribute to the anemia but cannot alone explain the weak marrow response."
    ],
    near: 1,
    closest: "Prematurity limits iron stores too, yet the measured indices argue against iron depletion as the main current mechanism.",
    trap: "Do not assume every anemia of prematurity is iron deficiency.",
    clue: "The reticulocyte count is low relative to the degree of anemia.",
    reason: "An immature erythropoietin response combines with short red cell survival, rapid growth and phlebotomy losses to deepen the postnatal hemoglobin nadir.",
    take: "Use the marrow response and gestational age together when assessing neonatal anemia.",
    exp: "p037_1"
  }
];
