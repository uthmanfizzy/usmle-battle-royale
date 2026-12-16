'use strict';

module.exports = [
  {
    c: "vascular-lesions-in-immunosuppression",
    topic: "Vascular lesions in immunosuppression",
    kind: "interpretation",
    page: 769,
    exp: "p047_0",
    img: "q_47_1",
    alt: "Bright red vascular nodules near the eyebrow.",
    stem: "A patient with advanced HIV presents with several weeks of fever, weight loss and rapidly appearing vascular papules. A representative lesion is shown. Some nodules are purple, leading the referring clinician to suspect Kaposi sarcoma. The patient recently adopted a kitten. Biopsy shows lobular proliferation of small vessels with plump endothelial cells, dense neutrophils and granular extracellular aggregates. There are no convincing spindle-cell bundles. The team requests an additional tissue stain to identify a potentially treatable infectious mimic. Which result would most directly support that alternative?",
    options: [
      "Clumps of bacilli on Warthin-Starry stain",
      "Nuclear HHV-8 positivity in spindle cells",
      "Septate hyphae within superficial keratin",
      "Intercellular IgG around keratinocytes",
      "Linear complement along the basement membrane"
    ],
    why: [
      "This fits Kaposi sarcoma with characteristic vascular slits.",
      "This supports a dermatophyte infection when the clinical distribution matches.",
      "This fits pemphigus vulgaris in a compatible blistering eruption.",
      "This is seen in disorders such as bullous pemphigoid."
    ],
    steps: [
      "Recognize a vascular proliferation.",
      "Use neutrophils and systemic symptoms to consider infection.",
      "Look for bacterial aggregates in tissue."
    ],
    noise: [
      "Purple color alone does not distinguish vascular infection from neoplasia."
    ],
    near: 1,
    closest: "Nuclear HHV-8 staining would support Kaposi sarcoma rather than the infectious mimic under consideration.",
    clue: "Cat exposure accompanies neutrophil-rich vascular lesions.",
    reason: "Bartonella infection can cause bacillary angiomatosis with friable vascular proliferations and abundant neutrophils. A positive silver stain in this setting supports the infectious diagnosis.",
    take: "A biopsy can separate clinically similar vascular eruptions in immunosuppressed patients."
  },
  {
    c: "a-tender-eruption-on-the-shins",
    topic: "A tender eruption on the shins",
    kind: "diagnosis",
    page: 751,
    exp: "p029_0",
    img: "q_29_1",
    alt: "Red raised areas over both shins.",
    stem: "A 30-year-old develops bilateral ankle discomfort and several painful warm nodules on the fronts of both legs two weeks after a febrile sore throat. The pretibial lesions are shown. She has been taking an oral contraceptive for several years and recently completed a long flight. Venous ultrasound shows no thrombosis. The nodules flatten over two weeks and change from red to a bruise-like color without ulceration. A deep biopsy from an early lesion shows inflammation concentrated within connective tissue septa between fat lobules, with no primary vasculitis. Which diagnosis best integrates the findings?",
    options: [
      "Erythema nodosum",
      "Cutaneous small-vessel vasculitis",
      "Bacterial cellulitis",
      "Pyoderma gangrenosum",
      "Actinic purpura"
    ],
    why: [
      "This typically presents with palpable purpura and histologic vascular damage.",
      "This usually causes a unilateral expanding warm area rather than multiple symmetric nodules.",
      "This typically progresses to painful ulcers with undermined edges.",
      "This fits flat painless bruises in chronically sun-damaged older skin."
    ],
    steps: [
      "Locate inflammation in the subcutaneous fat.",
      "Note the bilateral pretibial distribution.",
      "Interpret the nonvasculitic septal pattern."
    ],
    noise: [
      "Travel and estrogen exposure justify considering thrombosis but do not explain the characteristic biopsy."
    ],
    near: 1,
    closest: "A vasculitic eruption would be expected to show vessel wall injury rather than isolated septal inflammation.",
    clue: "Tender nodules resolve without ulceration or scarring.",
    reason: "Tender pretibial nodules that resolve like bruises with septal panniculitis are characteristic. A preceding streptococcal illness is one possible trigger.",
    take: "After identifying the pattern, evaluate plausible infectious, inflammatory and medication triggers."
  }
];
