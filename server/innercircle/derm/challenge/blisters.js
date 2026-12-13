'use strict';

module.exports = [
  {
    c: "selecting-the-biopsy-site",
    topic: "Selecting the biopsy site",
    kind: "next-step",
    page: 754,
    exp: "p032_0",
    stem: "A 54-year-old has painful oral lesions followed by several weeks of fragile blisters over the upper trunk. A few intact lesions remain, but most have ruptured and left moist erosions. Gentle pressure near a fresh blister causes superficial separation. An initial sample taken from the base of a longstanding ulcer contained only inflamed debris. The dermatologist plans routine histology from the edge of a recent blister and a separate specimen for direct immunofluorescence. Which second specimen is most likely to preserve the relevant antibody distribution and help establish the suspected autoimmune diagnosis?",
    options: [
      "Intact perilesional skin",
      "The denuded center of the oldest erosion",
      "Fluid aspirated from an intact blister alone",
      "A clipped nail plate from an unaffected digit",
      "A swab from dry surface crust"
    ],
    why: [
      "An ulcer base may be sampled when investigating selected infections but lacks intact epidermal junctions.",
      "Fluid testing helps when evaluating some infectious causes but cannot map tissue antibody distribution.",
      "Nail sampling is used for suspected nail fungus.",
      "This helps assess suspected bacterial superinfection when suitable exudate is available."
    ],
    steps: [
      "Recognize fragile mucocutaneous blisters.",
      "Distinguish routine histology from immunofluorescence.",
      "Sample intact adjacent epithelium for the latter."
    ],
    noise: [
      "The nondiagnostic ulcer specimen reflects loss of tissue rather than evidence against an autoimmune process."
    ],
    near: 1,
    closest: "The lesional edge is useful for routine histology but an eroded center lacks intact keratinocyte junctions.",
    clue: "Most lesions have already lost their fragile roofs.",
    reason: "Direct immunofluorescence requires preserved tissue architecture. Skin immediately adjacent to a fresh lesion can demonstrate intercellular antibody deposition despite extensive surface loss elsewhere.",
    take: "Plan separate specimens for architecture and immune deposits."
  },
  {
    c: "sunlight-and-liver-history",
    topic: "Sunlight and liver history",
    kind: "interpretation",
    page: 758,
    exp: "p036_0",
    img: "q_36_1",
    alt: "Fragile skin with shallow erosions on the back of the hand.",
    stem: "A patient with untreated chronic hepatitis C reports that minor knocks leave blisters and scars on the backs of both hands. The examination is shown. There are small firm white papules at healed sites and increased facial hair. Urine sometimes appears dark. The patient has never had attacks of severe abdominal pain, autonomic symptoms or episodic neuropathy. His brother has a porphyria associated with recurrent unexplained abdominal crises. Urinary porphyrin fractionation in this patient shows marked accumulation of highly carboxylated porphyrins. Which reduction in hepatic enzyme activity best explains his own presentation?",
    options: [
      "Uroporphyrinogen decarboxylase",
      "Hydroxymethylbilane synthase",
      "Ferrochelatase",
      "Porphobilinogen synthase",
      "Protoporphyrinogen oxidase"
    ],
    why: [
      "Deficiency typically causes acute intermittent porphyria with neurovisceral attacks.",
      "Reduced activity typically causes erythropoietic protoporphyria with early painful photosensitivity.",
      "Severe inherited deficiency can cause a rare acute neurovisceral porphyria.",
      "This fits variegate porphyria with a different biochemical profile and possible acute attacks."
    ],
    steps: [
      "Recognize chronic blistering on exposed sites.",
      "Use the urinary porphyrin pattern.",
      "Distinguish a cutaneous syndrome from a neurovisceral one."
    ],
    noise: [
      "The family history raises a possible alternative but the patient's phenotype and biochemical result are more specific."
    ],
    near: 1,
    closest: "Hydroxymethylbilane synthase deficiency causes acute intermittent porphyria, which typically lacks photosensitive blisters.",
    clue: "Hand fragility accompanies accumulated highly carboxylated porphyrins.",
    reason: "Photosensitive fragility, milia and increased uroporphyrins indicate porphyria cutanea tarda. Reduced hepatic UROD activity can occur in association with chronic liver disease.",
    take: "Connect UROD to blistering photosensitivity and liver risk factors."
  }
];
