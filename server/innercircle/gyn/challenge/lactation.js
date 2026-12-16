'use strict';

module.exports = [
  {
    c: "inflammation-without-a-collection",
    topic: "Inflammation without a collection",
    kind: "escalation",
    page: 340,
    exp: "p021_2",
    stem: "A 56-year-old who last breastfed more than twenty years ago develops rapid redness and swelling involving half of one breast. She has no fever, nipple injury or fluctuance. The skin has become pitted and the nipple has recently turned inward. A course of antibiotics prescribed for possible infection produced no improvement. Ultrasound shows diffuse skin thickening and an abnormal axillary node without a drainable collection. Her screening mammogram nine months ago was normal and no discrete lump is palpable today. Which action most directly addresses the concerning diagnosis while avoiding further delay?",
    options: [
      "Urgent breast referral for imaging and tissue biopsy",
      "Another course of antibiotics without investigation",
      "Needle aspiration of the reddest skin",
      "Repeat routine screening next year",
      "Reassurance and advice on feeding technique"
    ],
    why: [
      "Changing antibiotics is considered when persistent bacterial infection is supported by examination or culture.",
      "Image-guided aspiration helps when a fluid collection is identified.",
      "This fits an asymptomatic person without new clinical concerns.",
      "This helps when nipple trauma is attributable to a shallow latch."
    ],
    steps: [
      "Assess the speed and extent of change.",
      "Review treatment response and ultrasound.",
      "Obtain diagnostic imaging and representative tissue."
    ],
    noise: [
      "A previous screening study cannot exclude a rapidly evolving interval cancer."
    ],
    near: 1,
    closest: "A further empiric course risks delaying diagnosis after an inadequate response and concerning examination.",
    clue: "Diffuse skin changes persist without a drainable focus.",
    reason: "Rapid diffuse edema and erythema without a resolving infection require evaluation for inflammatory breast cancer. Tissue sampling is needed to identify invasive disease.",
    take: "A palpable dominant lump is unnecessary for this presentation."
  },
  {
    c: "persistent-mass-during-treatment",
    topic: "Persistent mass during treatment",
    kind: "next-step",
    page: 343,
    exp: "p024_1",
    stem: "A nursing parent develops fever and a painful red wedge in the upper outer breast three weeks after an uncomplicated delivery. Following treatment for bacterial mastitis the fever subsides and oral intake improves, but a discrete painful swelling becomes more prominent over the next four days. Ultrasound demonstrates a four-centimeter cavity containing mobile debris and peripheral hyperemia. There is no suspicious solid component. She is hemodynamically stable and wishes to continue nursing. Which intervention most directly addresses the reason the localized symptoms are persisting despite systemic improvement?",
    options: [
      "Ultrasound-guided drainage with culture",
      "Extend oral antibiotics without drainage",
      "Offer reassurance for ordinary engorgement",
      "Use latch correction as the sole intervention",
      "Order duct excision for nipple discharge"
    ],
    why: [
      "Antibiotics alone may be appropriate for bacterial mastitis before a collection develops.",
      "This fits diffuse bilateral fullness around early milk production.",
      "This helps isolated nipple injury from poor attachment.",
      "This is considered for selected pathologic duct lesions after appropriate evaluation."
    ],
    steps: [
      "Distinguish fever response from local progress.",
      "Confirm a discrete collection.",
      "Drain and sample the contents."
    ],
    noise: [
      "Improvement in fever does not establish resolution of an organized cavity."
    ],
    near: 1,
    closest: "Antibiotics alone may be insufficient once infected material has collected.",
    clue: "Mobile debris lies inside a painful cavity with peripheral inflammation.",
    reason: "An organized abscess requires source control. Drainage provides material for culture and helps guide ongoing antimicrobial care while supporting lactation.",
    take: "Reassess a growing focal mass even when systemic symptoms improve."
  }
];
