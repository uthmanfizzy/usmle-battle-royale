'use strict';

module.exports = [
  {
    c: "a-persistent-lump-in-a-young-adult",
    topic: "A persistent lump in a young adult",
    kind: "next-step",
    page: 337,
    exp: "p018_1",
    stem: "A 24-year-old reports a discrete breast lump that she first noticed two months ago. Both breasts become mildly tender before menstruation but the lump remains palpable after menstruation ends. Examination confirms a mobile rubbery two-centimeter mass without skin dimpling, nipple discharge or enlarged nodes. Her grandmother developed breast cancer at age eighty. The patient is not pregnant or lactating and has no personal history of chest irradiation. She asks whether the mobile texture makes evaluation unnecessary. Which initial imaging study best characterizes the palpable finding at her age?",
    options: [
      "Targeted breast ultrasound",
      "Routine screening mammography",
      "Contrast-enhanced MRI for annual surveillance",
      "Whole-body PET imaging",
      "No imaging until age forty"
    ],
    why: [
      "This is used for asymptomatic people in an appropriate screening group.",
      "This is considered for selected people with substantially elevated lifetime risk.",
      "This may be used for selected staging questions after a cancer diagnosis.",
      "Routine screening timing applies when there is no new suspicious or persistent symptom."
    ],
    steps: [
      "Separate the discrete lump from diffuse soreness.",
      "Account for age.",
      "Image the symptomatic area directly."
    ],
    noise: [
      "A mobile texture favors a benign process but is insufficient to establish the diagnosis."
    ],
    near: 1,
    closest: "Routine screening mammography does not address a new symptomatic lump in this age group as directly.",
    clue: "The mass persists after the cyclical tenderness resolves.",
    reason: "Ultrasound is generally the first imaging study for a palpable mass in someone younger than thirty. It distinguishes fluid from solid tissue and guides further evaluation.",
    take: "Clinical and imaging findings must refer to the same lesion."
  },
  {
    c: "a-mass-after-trauma",
    topic: "A mass after trauma",
    kind: "sequence",
    page: 339,
    exp: "p020_0",
    stem: "A 54-year-old had marked bruising over one breast after a road accident five months ago. She now has a hard irregular lump with skin tethering at the same location. Mammography and ultrasound demonstrate a spiculated lesion considered suspicious by the breast radiologist. There is no classic benign oil cyst and there are no palpable axillary nodes. A relative had a similar lump that disappeared over time and the patient asks whether the clear history of injury proves that this is harmless. Which step should precede any decision to reassure her that traumatic fat necrosis accounts for the abnormality?",
    options: [
      "Image-guided core biopsy with concordance review",
      "Short-interval imaging without tissue diagnosis",
      "Aspirate presumed simple cyst fluid",
      "Prescribe antibiotics for uncomplicated mastitis",
      "Proceed directly to definitive cancer surgery"
    ],
    why: [
      "This fits a properly assessed probably benign lesion.",
      "This helps a symptomatic fluid-filled cyst confirmed on imaging.",
      "This is appropriate when bacterial inflammation explains the presentation.",
      "Definitive surgery is considered after diagnosis and treatment planning."
    ],
    steps: [
      "Acknowledge trauma as a possible cause.",
      "Assess the current suspicious morphology.",
      "Obtain tissue and correlate with imaging."
    ],
    noise: [
      "Absence of enlarged nodes cannot rule out a localized breast cancer."
    ],
    near: 1,
    closest: "Interval surveillance alone is reserved for appropriately classified probably benign findings.",
    clue: "The lesion is spiculated and lacks definitive benign features.",
    reason: "Fat necrosis can mimic invasive cancer. Suspicious imaging requires representative tissue and confirmation that pathology explains the identified target.",
    take: "A plausible benign history does not override suspicious imaging."
  }
];
