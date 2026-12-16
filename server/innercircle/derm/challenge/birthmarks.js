'use strict';

module.exports = [
  {
    c: "the-number-of-lesions-matters",
    topic: "The number of lesions matters",
    kind: "next-step",
    page: 782,
    exp: "p060_0",
    img: "q_60_1",
    alt: "Bright raised red plaque on an infant's trunk.",
    stem: "At the two-month visit a parent points out several raised red marks that were absent from the newborn photographs. One is shown. Examination identifies six separate similar lesions across the trunk and limbs, each under one centimeter. None is ulcerated, segmental or near an eye. The infant feeds normally, has no stridor and is gaining weight. Cardiac examination is normal and the liver edge is not enlarged. The parent understands that many of these lesions shrink with age and asks whether any additional assessment is warranted while the visible lesions are monitored. Which study is indicated specifically by the lesion count?",
    options: [
      "Hepatic ultrasonography",
      "Observation without internal assessment",
      "Laryngoscopy for airway involvement",
      "Brain and vascular MRI for a facial syndrome",
      "Spinal imaging for occult dysraphism"
    ],
    why: [
      "This fits a small number of uncomplicated low-risk hemangiomas.",
      "This is considered for concerning airway symptoms or a high-risk beard distribution.",
      "This is considered with a large segmental facial hemangioma.",
      "This helps evaluate selected high-risk segmental lumbosacral lesions."
    ],
    steps: [
      "Recognize proliferation after birth.",
      "Count separate cutaneous tumors.",
      "Screen the relevant internal organ."
    ],
    noise: [
      "A normal abdominal examination cannot exclude smaller hepatic lesions."
    ],
    near: 1,
    closest: "Observation alone is reasonable for many isolated low-risk lesions but misses the count-based indication here.",
    clue: "Six discrete tumors are present despite a reassuring general examination.",
    reason: "Five or more cutaneous infantile hemangiomas increase concern for hepatic hemangiomas. Ultrasound can identify internal involvement before complications become apparent.",
    take: "Count lesions as well as assessing size and location."
  },
  {
    c: "growth-near-the-visual-axis",
    topic: "Growth near the visual axis",
    kind: "escalation",
    page: 782,
    exp: "p060_0",
    stem: "A six-week-old infant has a bright soft upper eyelid mass that was a barely visible red spot two weeks after birth. Serial photographs show rapid thickening over the last ten days. The upper lid now partly covers the pupil and the infant opens that eye less readily. The child otherwise feeds well, has no noisy breathing and has no other vascular lesions. The parents were reassured that a cousin's similar mark on the abdomen disappeared without intervention. They ask whether waiting until the next routine visit in two months is safe. What is the most appropriate response to this change in location and function?",
    options: [
      "Expedite ophthalmology and hemangioma specialist review",
      "Observe until spontaneous regression in later childhood",
      "Obtain only a screening liver ultrasound",
      "Arrange routine cosmetic review after school entry",
      "Reassure about a transient flat salmon patch"
    ],
    why: [
      "This fits selected low-risk lesions away from vital structures.",
      "This is recommended for multiple cutaneous hemangiomas meeting the screening threshold.",
      "This helps when residual skin changes remain after uncomplicated involution.",
      "This fits a faint blanching patch present at birth without progressive bulk."
    ],
    steps: [
      "Establish the growth phase.",
      "Assess interference with vision.",
      "Refer before prolonged visual deprivation occurs."
    ],
    noise: [
      "The course of an uncomplicated abdominal lesion does not predict visual safety."
    ],
    near: 1,
    closest: "Waiting for spontaneous involution risks amblyopia that may persist after the mass shrinks.",
    clue: "The eyelid is beginning to obscure the pupil.",
    reason: "Rapid periocular growth can obstruct vision or cause astigmatism during visual development. Urgent assessment allows timely consideration of treatment such as propranolol when appropriate.",
    take: "Assess functional risk during proliferation rather than waiting for involution."
  }
];
