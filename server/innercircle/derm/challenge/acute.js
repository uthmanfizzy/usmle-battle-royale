'use strict';

module.exports = [
  {
    c: "which-percentage-counts",
    topic: "Which percentage counts?",
    kind: "interpretation",
    page: 757,
    exp: "p035_0",
    stem: "A patient recently started a high-risk medication and now has fever, painful dusky lesions, conjunctivitis and oral erosions. Erythematous areas occupy 55% of the body surface. The burn team maps 8% of skin that has already detached and another nonoverlapping 9% of skin that is readily detachable. The remaining red skin is intact and firmly adherent. Histology shows full-thickness epidermal necrosis. The suspected medication has been stopped and urgent multidisciplinary supportive care is underway. Which classification best communicates the current extent of epidermal injury to the receiving team?",
    options: [
      "SJS and TEN overlap",
      "Stevens-Johnson syndrome alone",
      "Toxic epidermal necrolysis alone",
      "Staphylococcal scalded skin syndrome",
      "Bullous pemphigoid"
    ],
    why: [
      "This fits less than 10% detached or detachable body surface.",
      "This fits more than 30% detached or detachable surface.",
      "This typically shows superficial granular layer cleavage with preserved mucosa.",
      "This typically causes tense itchy blisters with a subepidermal split."
    ],
    steps: [
      "Separate redness from epidermal loss.",
      "Add the nonoverlapping detached and detachable areas.",
      "Apply the extent thresholds."
    ],
    noise: [
      "The much larger area of erythema does not all represent loss of epidermal integrity."
    ],
    near: 1,
    closest: "Counting only the already denuded 8% would incorrectly place the patient below the overlap threshold.",
    clue: "The two qualifying areas total seventeen percent.",
    reason: "Detached and detachable areas together account for 17% of body surface. The overlap category spans 10% through 30% in the SJS/TEN spectrum.",
    take: "Classify using detached or detachable skin, not every red area."
  },
  {
    c: "a-toddler-with-peeling-skin",
    topic: "A toddler with peeling skin",
    kind: "diagnosis",
    page: 757,
    exp: "p035_2",
    stem: "A previously healthy two-year-old develops fever and irritability several days after a crusted infection near the nostril. The skin becomes diffusely tender, especially in the neck and axillary folds. Thin blister roofs peel away with light friction. The lips are crusted externally but careful examination shows intact buccal and conjunctival mucosa. An antibiotic was started only after the peeling began. A sample of blister fluid yields no bacterial growth, whereas the nasal focus grows Staphylococcus aureus. A biopsy shows superficial separation within the granular layer. Which diagnosis best explains these otherwise discordant results?",
    options: [
      "Staphylococcal scalded skin syndrome",
      "Bullous impetigo",
      "Toxic epidermal necrolysis",
      "Inherited epidermolysis bullosa",
      "Eczema herpeticum"
    ],
    why: [
      "This fits localized clusters of toxin-mediated blisters at infected skin sites.",
      "This typically involves full-thickness epidermal death with severe mucosal involvement.",
      "This fits recurrent friction-related blistering beginning early in life.",
      "This typically produces painful monomorphic erosions on previously eczematous skin."
    ],
    steps: [
      "Locate the initial infection.",
      "Note generalized superficial peeling without mucosal erosions.",
      "Distinguish circulating toxin from localized infection."
    ],
    noise: [
      "External lip crust does not establish erosion of the oral lining."
    ],
    near: 1,
    closest: "Localized bullous impetigo usually has organisms in affected lesions and lacks widespread skin tenderness.",
    clue: "The positive nasal focus and sterile remote blisters are compatible.",
    reason: "Circulating exfoliative toxin from a distant focus produces superficial cleavage without requiring organisms in each blister. Mucosal sparing supports the diagnosis.",
    take: "The source of toxin may be distant from the injured skin."
  }
];
