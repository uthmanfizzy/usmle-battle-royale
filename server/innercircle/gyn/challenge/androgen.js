'use strict';

module.exports = [
  {
    c: "normal-ovaries-on-ultrasound",
    topic: "Normal ovaries on ultrasound",
    kind: "interpretation",
    page: 336,
    exp: "p017_0",
    stem: "A 27-year-old has had five to seven periods per year for the past six years and slowly progressive coarse hair on the chin and abdomen. A repeat high-quality assay confirms mildly elevated free testosterone. Pregnancy, thyroid disease, hyperprolactinemia and nonclassic adrenal hyperplasia have been excluded. There is no voice change, proximal weakness or rapidly progressive virilization. Ultrasound shows neither excess follicle numbers nor increased ovarian volume. A friend tells her that a normal scan rules out the diagnosis being considered. Which interpretation best applies to this adult presentation?",
    options: [
      "Ovulatory dysfunction and androgen excess suffice",
      "A repeat scan must show abnormal ovarian morphology",
      "The pattern establishes idiopathic hirsutism",
      "A high LH-to-FSH ratio is required",
      "Immediate surgery is needed for a presumed ovarian tumor"
    ],
    why: [
      "Imaging helps supply another criterion when only one clinical domain is established.",
      "This fits regular ovulation with normal androgen concentrations.",
      "A relative LH elevation is sometimes seen in PCOS but is not required for diagnosis.",
      "Urgent tumor evaluation is indicated when virilization progresses rapidly or androgen levels are markedly elevated."
    ],
    steps: [
      "Confirm persistently irregular cycles.",
      "Establish androgen excess.",
      "Count the independent diagnostic domains already present."
    ],
    noise: [
      "The name of the syndrome can misleadingly suggest that visible cysts are essential."
    ],
    near: 1,
    closest: "Requiring an abnormal scan would discard two qualifying clinical domains.",
    clue: "Both the menstrual history and androgen measurements are abnormal.",
    reason: "An adult with both features can meet PCOS criteria after relevant alternatives are excluded. Polycystic ovarian morphology is not mandatory in this setting.",
    take: "Count diagnostic domains before ordering another test."
  },
  {
    c: "a-change-in-tempo",
    topic: "A change in tempo",
    kind: "escalation",
    page: 332,
    exp: "p013_1",
    stem: "A 35-year-old has been treated for mild stable facial hair for several years. Her cycles were regular until five months ago. Since then she has developed rapidly increasing facial hair, temporal hair recession, a noticeably deeper voice and cessation of menses. She has no exposure to anabolic drugs. Repeat total testosterone by a reliable method is several times the upper reference limit, DHEAS is normal and pregnancy testing is negative. She has gained a few kilograms and has a sibling with polycystic ovary syndrome. Which investigation should be prioritized to evaluate the new pattern of androgen excess?",
    options: [
      "Prompt pelvic imaging for an ovarian source",
      "Adrenal imaging as the sole initial investigation",
      "Routine reassessment after a year of cosmetic therapy",
      "Midcycle LH testing to identify the fertile window",
      "Hysteroscopy to detect uterine adhesions"
    ],
    why: [
      "This is especially useful when adrenal androgen concentrations are markedly elevated.",
      "This fits stable isolated hair growth after pathologic causes are excluded.",
      "This helps time intercourse in selected ovulatory cycles.",
      "This is used for suspected cavity scarring following uterine injury."
    ],
    steps: [
      "Separate the recent change from the baseline.",
      "Confirm marked testosterone excess.",
      "Localize the source with targeted imaging."
    ],
    noise: [
      "Family history of PCOS cannot explain away an abrupt voice change."
    ],
    near: 1,
    closest: "An adrenal source remains possible but a marked isolated rise in DHEAS would favor starting there.",
    clue: "New virilization occurred over months after years of mild symptoms.",
    reason: "Rapid virilization with disproportionately high testosterone warrants expedited assessment for an androgen-producing ovarian lesion. Normal DHEAS favors but does not prove that location.",
    take: "Rapid progression should reopen a previously settled differential."
  }
];
