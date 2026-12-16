'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "discordant-skeletal-studies",
    topic: "Discordant skeletal studies",
    page: 597,
    kind: "interpretation",
    stem: "A 70-year-old man reports worsening shoulder and back pain and two months of constipation. He previously underwent prostatectomy for localized adenocarcinoma and worries about recurrence. PSA remains undetectable. Hemoglobin is 9.5 g/dL, creatinine is 2.1 mg/dL, calcium is 12.2 mg/dL and total serum protein is elevated despite low albumin. The humeral radiograph is shown. A technetium bone scan obtained during the initial evaluation showed little uptake at the sites of the radiographic abnormalities. Serum testing now identifies a monoclonal IgA protein. Which feature of the underlying lesions best explains the discrepancy?",
    options: [
      "Osteoclastic loss with little new bone formation",
      "Intense compensatory osteoblastic activity",
      "Isolated replacement of marrow without cortical loss",
      "Diffuse mineralization failure from vitamin D deficiency",
      "Healing microfractures with active callus formation"
    ],
    why: [
      "Osteoblastic metastases typically increase uptake of bone-seeking tracer rather than producing a quiet scan.",
      "Early marrow infiltration is typically occult on plain films, whereas this film already demonstrates focal bone loss.",
      "This causes generalized undermineralization and usually secondary hyperparathyroidism rather than focal destructive lesions with a paraprotein.",
      "Repair typically increases local tracer uptake through new bone deposition."
    ],
    steps: [
      "Recognize focal lucencies and a monoclonal protein.",
      "Identify the imbalance between resorption and replacement in plasma cell disease.",
      "Relate bone tracer uptake to osteoblast activity."
    ],
    noise: [
      "A prostate cancer history raises metastatic concern, but the low PSA and destructive pattern point elsewhere."
    ],
    near: 1,
    closest: "An active osteoblastic response should make the abnormal sites more conspicuous on scintigraphy.",
    trap: "A quiet bone scan cannot exclude destructive myeloma lesions.",
    clue: "Plain films reveal bone loss where scintigraphy shows little repair.",
    reason: "Myeloma promotes osteoclast activity and suppresses compensatory bone formation. Conventional bone scintigraphy reflects mineral deposition and can underestimate this disease.",
    take: "Choose imaging that can detect bone destruction directly.",
    exp: "p016_0",
    img: "q_myeloma_xray",
    alt: "X-ray of the upper arm showing multiple small dark punched-out holes in the humerus shaft."
  },
  {
    c: "anemia-during-cll-surveillance",
    topic: "Anemia during CLL surveillance",
    page: 595,
    kind: "next-step",
    stem: "A 73-year-old woman has been observed for chronic lymphocytic leukemia for three years. She now reports exertional dyspnea and darkening of the urine. Hemoglobin has fallen from 12.1 to 8.6 g/dL in two weeks. Her lymphocyte count has increased slowly over the past year, but platelets remain stable and examination shows no new bulky nodes. She has no night sweats and takes low-dose aspirin. Reticulocytes are 15%, indirect bilirubin is high, haptoglobin is low and the smear shows numerous spherocytes without fragments. She has never received blood products. Which study most directly distinguishes the likely new complication from simple progression of marrow disease?",
    options: [
      "Direct antiglobulin test",
      "Repeat marrow biopsy for lymphocyte burden",
      "Excisional biopsy of a lymph node",
      "Upper endoscopy for occult blood loss",
      "Quantitative testing of ADAMTS13 activity"
    ],
    why: [
      "Biopsy helps evaluate progressive marrow failure when reticulocyte production is inadequate or other cell lines are falling.",
      "This is appropriate when a rapidly enlarging node or marked systemic symptoms suggest transformation.",
      "Endoscopy helps investigate gastrointestinal bleeding when iron loss or overt bleeding is present.",
      "This is indicated when fragmentation and thrombocytopenia suggest thrombotic microangiopathy."
    ],
    steps: [
      "Identify a rapid isolated hemoglobin decline.",
      "Use reticulocytosis and bilirubin to infer destruction rather than hypoproduction.",
      "Test the spherocytes for surface-bound antibody."
    ],
    noise: [
      "Aspirin raises bleeding risk but cannot explain low haptoglobin and spherocytes together."
    ],
    near: 1,
    closest: "More marrow infiltration would generally weaken the erythroid response rather than producing marked reticulocytosis.",
    trap: "A new cytopenia in leukemia does not always represent increasing tumor burden.",
    clue: "Spherocytes and reticulocytosis accompany a stable platelet count.",
    reason: "CLL predisposes to warm autoimmune hemolysis. The direct antiglobulin test detects immunoglobulin or complement already bound to patient erythrocytes.",
    take: "Establish whether anemia is destructive or underproductive before assigning its cause.",
    exp: "p014_0"
  },
  {
    c: "a-new-mass-after-lymphoma-treatment",
    topic: "A new mass after lymphoma treatment",
    page: 596,
    kind: "prognosis",
    stem: "A 42-year-old woman presents with a new painless breast mass. At age 17 she received combination chemotherapy and mantle-field radiation for Hodgkin lymphoma and has been in continuous remission since. A recent viral illness caused transient tender cervical nodes that resolved spontaneously. She has no fevers, night sweats or weight loss. Examination reveals a hard irregular breast lesion without palpable adenopathy elsewhere. Mammography shows a spiculated mass with pleomorphic calcifications in the prior radiation field. Tissue sampling is arranged. Which late effect of her original treatment is most relevant to the current finding?",
    options: [
      "A second primary solid tumor",
      "A late recurrence of the original lymphoma",
      "Therapy-related acute myeloid leukemia",
      "Radiation-induced coronary artery disease",
      "Transient rebound thymic enlargement"
    ],
    why: [
      "Recurrence would remain possible with progressive nodal disease or compatible biopsy findings but is less typical of this lesion and interval.",
      "Treatment-related myeloid disease typically presents with abnormal counts or blasts rather than an isolated spiculated breast mass.",
      "Coronary disease is an important late complication when exertional chest symptoms develop after mediastinal radiation.",
      "This would present as anterior mediastinal enlargement during recovery from treatment rather than a focal breast lesion decades later."
    ],
    steps: [
      "Identify exposure of developing breast tissue to radiation.",
      "Account for the long interval since lymphoma treatment.",
      "Interpret the suspicious local imaging pattern while awaiting histology."
    ],
    noise: [
      "The cervical nodes were tender and disappeared with resolution of an infection."
    ],
    near: 1,
    closest: "Late relapse is possible, but the long latency and a suspicious lesion within an irradiated breast favor a new primary.",
    trap: "A history of cancer should not make every future mass a recurrence.",
    clue: "Chest radiation was delivered during adolescence more than two decades earlier.",
    reason: "Young survivors exposed to chest radiation have a sustained excess risk of breast cancer. The mass requires tissue diagnosis and should be assessed independently of prior remission.",
    take: "Consider both prior treatment exposure and time since treatment in survivorship cases.",
    exp: "p015_0"
  }
];
