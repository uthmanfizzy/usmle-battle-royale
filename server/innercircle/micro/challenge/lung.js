'use strict';

module.exports = [
  {
    c: "disseminated-disease-despite-a-negative-screen",
    topic: "Disseminated disease despite a negative screen",
    kind: "interpretation",
    page: 1032,
    exp: "p05_1",
    img: "q_05_2",
    alt: "Frontal chest film with innumerable tiny nodular opacities in both lungs.",
    stem: "A 54-year-old receiving prolonged immunosuppression for inflammatory arthritis develops unintentional weight loss, low fever and progressive breathlessness. She recalls living with a relative who had pulmonary TB years ago. A recent tuberculin skin test showed no induration. Examination reveals splenomegaly, and blood tests show low counts in several cell lines and elevated alkaline phosphatase. The radiograph is shown. Thin-section CT confirms countless similarly sized tiny nodules distributed at random through both lungs rather than along bronchovascular bundles. How should the skin test result influence interpretation of the imaging?",
    options: [
      "Impaired cellular immunity can conceal disseminated disease",
      "A negative result establishes that these are inactive scars",
      "The nodules establish isolated latent infection",
      "Only an old vaccination can explain the negative result",
      "A negative result makes the distribution irrelevant"
    ],
    why: [
      "Healed disease would be more plausible with stable old calcifications and no progressive systemic findings.",
      "Latent infection is considered when active disease has been excluded and there are no attributable symptoms.",
      "Prior BCG vaccination can cause a false-positive skin response rather than reliably suppressing it.",
      "A negative screen is typically more reassuring in a low-risk well patient than in someone with impaired immunity and organ involvement."
    ],
    steps: [
      "Identify a random micronodular pattern.",
      "Connect pulmonary and extrapulmonary abnormalities through bloodborne spread.",
      "Account for a weakened cellular response to screening."
    ],
    noise: [
      "Arthritis can cause pulmonary findings, but a chronic diagnosis does not explain away new multisystem deterioration."
    ],
    near: 1,
    closest: "Old scars cannot be inferred from an absent skin reaction during immunosuppression.",
    clue: "Uniform micronodules accompany systemic illness in a patient unable to mount a reliable skin response.",
    reason: "The pattern raises concern for miliary tuberculosis. A negative immune-based screen neither excludes active disease nor establishes another diagnosis. Other disseminated processes remain possible.",
    take: "Use exposure, immune status and disease pattern together when interpreting a negative screen."
  },
  {
    c: "pneumonia-with-extrapulmonary-abnormalities",
    topic: "Pneumonia with extrapulmonary abnormalities",
    kind: "diagnosis",
    page: 1040,
    exp: "p13_0",
    stem: "A 66-year-old man becomes confused on the last day of a conference. He has a temperature of 39.6°C, oxygen saturation of 89% and a new right lower lobe opacity. He initially reports only diarrhea and headache, but his wife noticed a dry cough two days earlier. Sodium is 124 mmol/L, aminotransferases are mildly elevated and creatine kinase is above normal. He takes a thiazide, although his sodium was normal last month. Two attendees staying at the same hotel have been hospitalized with pneumonia. There was no loss of consciousness before the respiratory illness began. Which diagnosis best accounts for this combination?",
    options: [
      "Legionella pneumonia",
      "Pneumococcal pneumonia with unrelated drug-induced hyponatremia",
      "Aspiration pneumonitis after a seizure",
      "Pulmonary edema from heart failure",
      "Mycoplasma-associated cold agglutinin disease"
    ],
    why: [
      "Pneumococcal infection can cause lobar consolidation but would less readily unify the travel cluster, diarrhea and biochemical abnormalities.",
      "Aspiration is likely when respiratory decline closely follows impaired airway protection or vomiting during unconsciousness.",
      "Cardiogenic edema typically accompanies venous congestion and diffuse interstitial changes.",
      "That syndrome would be supported by anemia, indirect hyperbilirubinemia and evidence of cold-reactive antibodies."
    ],
    steps: [
      "Recognize pneumonia despite an initially gastrointestinal complaint.",
      "Group the neurologic, gastrointestinal and liver abnormalities.",
      "Use the travel cluster to refine the differential."
    ],
    noise: [
      "Thiazide use can contribute to low sodium but does not explain multiple attendees with pneumonia."
    ],
    near: 1,
    closest: "A focal infiltrate is compatible with several organisms and should not outweigh the full systemic pattern.",
    clue: "Severe pneumonia and diarrhea occur together in travelers sharing accommodation.",
    reason: "Legionella can produce focal pulmonary consolidation along with confusion, diarrhea and hyponatremia. The pattern raises clinical suspicion without proving a specific cause from sodium alone.",
    take: "Assess the whole syndrome before assigning a cause to a lobar opacity."
  }
];
