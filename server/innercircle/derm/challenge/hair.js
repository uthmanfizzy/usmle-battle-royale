'use strict';

module.exports = [
  {
    c: "shedding-after-recovery",
    topic: "Shedding after recovery",
    kind: "prognosis",
    page: 759,
    exp: "p037_0",
    stem: "A 33-year-old woman notices handfuls of hair in the shower each morning. Four months ago she spent a week in hospital with severe pneumonia and high fever. She recovered completely and resumed her usual diet. Hair shedding started three weeks ago. Her mother has progressive thinning at the crown. Examination shows reduced density over the entire scalp, including the occiput, with no widening of the central part. Follicular openings are visible and there is no erythema or scale. Gentle traction at several sites releases full-length hairs with pale club-shaped roots. Blood count, ferritin and thyroid studies are normal. What course is most likely if she remains well?",
    options: [
      "Gradual recovery of density over several months",
      "Progressive widening of the central part",
      "Permanent loss of follicular openings",
      "Expansion of discrete smooth bald patches",
      "Persistent breakage along the frontal hairline"
    ],
    why: [
      "This fits female pattern loss with follicular miniaturization.",
      "This fits a destructive scarring alopecia.",
      "This typically occurs in patchy alopecia areata.",
      "This fits ongoing traction from tightly styled hair."
    ],
    steps: [
      "Date the fever relative to shedding.",
      "Identify resting hairs by their roots.",
      "Confirm that follicular openings remain intact."
    ],
    noise: [
      "Family history alone cannot account for the sudden diffuse shedding."
    ],
    near: 1,
    closest: "Inherited pattern loss tends to widen the central part progressively rather than cause an abrupt shed across the occiput.",
    clue: "Club hairs are shed diffusely several months after illness.",
    reason: "Systemic stress can shift many follicles into the resting phase together. The resulting delayed shedding usually settles as follicles return to growth.",
    take: "In acute telogen effluvium, shedding can start long after recovery from the trigger."
  },
  {
    c: "a-smooth-patch-at-the-crown",
    topic: "A smooth patch at the crown",
    kind: "interpretation",
    page: 759,
    exp: "p037_1",
    stem: "A 12-year-old boy has two enlarging areas of hair loss noticed by his barber three weeks ago. His younger brother recently received oral antifungal treatment for a scaly scalp eruption. The boy sometimes twists his hair while studying. Examination reveals round, sharply bounded smooth patches without crust, scale, redness or palpable neck nodes. Follicular openings remain visible. Several fingernails have shallow pinpoint depressions. Magnification at the advancing edge shows the short hairs in the image, with narrow ends closest to the scalp. Fungal microscopy is negative. Which underlying process best accounts for the combined findings?",
    options: [
      "Immune attack on growing hair bulbs",
      "Dermatophyte invasion of hair shafts",
      "Repeated self-induced traction on individual hairs",
      "Synchronized entry of follicles into telogen",
      "Fibrotic destruction of follicular stem cells"
    ],
    why: [
      "This fits scaly patches with broken hairs and fungal elements.",
      "This typically produces irregular areas with hairs broken at different lengths.",
      "This fits diffuse shedding months after systemic stress.",
      "This typically leads to loss of follicular openings."
    ],
    steps: [
      "Recognize nonscarring patchy loss.",
      "Locate the thin end of each hair.",
      "Use nail pitting as supporting evidence."
    ],
    noise: [
      "A sibling with tinea raises exposure risk without establishing infection."
    ],
    near: 1,
    closest: "Tinea can break hairs, but smooth skin and proximal tapering with nail pits favor alopecia areata.",
    clue: "The hairs narrow near the scalp instead of at their tips.",
    reason: "Tapered proximal shafts and nail pits support alopecia areata. Immune injury disrupts shaft production while preserving the capacity for regrowth.",
    take: "Exclamation mark hairs are a clue to active alopecia areata.",
    img: "q_37_2",
    alt: "Magnified view of short hairs narrowing near their base."
  }
];
