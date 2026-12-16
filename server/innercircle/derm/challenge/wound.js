'use strict';

module.exports = [
  {
    c: "severe-pain-after-surgery",
    topic: "Severe pain after surgery",
    kind: "priority",
    page: 783,
    exp: "p061_0",
    stem: "Two days after abdominal surgery a patient with diabetes develops rapidly escalating pain extending far beyond a mildly red incision. Blood pressure falls despite initial fluids and the patient becomes confused. A small area near the wound is now numb and thin gray fluid appears between sutures. Plain radiography shows no gas in the soft tissues. A nearby scanner will be available in an hour and no earlier imaging slot is available. Broad intravenous antibiotics and resuscitation have already begun. Which action is now most important to address the suspected source and avoid a delay that could worsen the outcome?",
    options: [
      "Immediate surgical exploration and source control",
      "Wait for CT before involving the surgical team",
      "Continue oral antibiotics in the community",
      "Close the skin edges over the draining area",
      "Treat with topical corticosteroids for adhesive allergy"
    ],
    why: [
      "Imaging helps clarify selected equivocal cases when it will not delay intervention.",
      "This fits uncomplicated superficial disease in a stable patient.",
      "Closure may be considered after infection is controlled and tissue viability is established.",
      "This fits an itchy geometric eruption without shock or deep pain."
    ],
    steps: [
      "Recognize deep pain beyond visible changes.",
      "Identify systemic deterioration.",
      "Prioritize emergency surgical assessment without waiting for imaging."
    ],
    noise: [
      "Absence of gas on radiography cannot rule out a necrotizing infection."
    ],
    near: 1,
    closest: "Imaging can assist in uncertain stable cases but waiting here could delay lifesaving treatment.",
    clue: "Shock develops as pain extends outside a deceptively small skin lesion.",
    reason: "The combination of disproportionate pain, rapidly evolving sensory loss and shock is concerning for a necrotizing infection. Prompt surgical exploration permits diagnosis and removal of nonviable tissue.",
    take: "Surface appearance can underestimate the extent of deep disease."
  },
  {
    c: "an-ulcer-after-minor-trauma",
    topic: "An ulcer after minor trauma",
    kind: "diagnosis",
    page: 762,
    exp: "p040_0",
    stem: "A patient with inflammatory bowel disease develops a small painful pustule beside a minor shin abrasion. Over the next week it becomes a large ulcer with a sharply undermined violet edge. Urgent assessment finds stable vital signs and no evidence of a deep fascial process or arterial compromise. Multiple appropriately collected cultures and tissue studies fail to demonstrate an organism. Histology shows a dense neutrophilic infiltrate without primary vasculitis. A second small ulcer now appears at the diagnostic biopsy site. Which diagnosis most closely accounts for the entire course after dangerous infectious causes have been excluded?",
    options: [
      "Pyoderma gangrenosum",
      "Necrotizing soft tissue infection",
      "Erythema nodosum",
      "Neuropathic plantar ulcer",
      "Chronic pressure injury"
    ],
    why: [
      "This is suspected with rapidly progressive deep destruction, systemic toxicity or operative evidence of fascial disease.",
      "This fits tender septal panniculitis that normally resolves without ulceration.",
      "This typically develops over an insensate foot pressure point with callus.",
      "This fits sustained compression over a bony prominence in someone unable to reposition."
    ],
    steps: [
      "Identify the inflammatory association.",
      "Exclude urgent vascular and infectious causes.",
      "Recognize new ulceration following minor injury."
    ],
    noise: [
      "Initial trauma is compatible with infection but can also provoke an exaggerated sterile response."
    ],
    near: 1,
    closest: "Deep infection must be considered first when pain is severe, but the documented evaluation and biopsy-site lesion favor pathergy.",
    clue: "The newly injured site develops the same ulcerative process.",
    reason: "Sterile neutrophilic inflammation, an undermined violaceous edge and pathergy in a patient with bowel disease support this diagnosis. Histology alone is not specific.",
    take: "Evaluate mimics before attributing a rapidly painful ulcer to pathergy."
  }
];
