'use strict';

module.exports = [
  {
    c: "sudden-pain-during-recovery-from-mononucleosis",
    topic: "Sudden pain during recovery from mononucleosis",
    kind: "priority",
    page: 1063,
    exp: "p36_1",
    stem: "A 20-year-old university student is recovering from heterophile-positive pharyngitis. Her fatigue has improved, although the spleen was enlarged at a visit one week ago. She returns to light exercise and experiences sudden pain under the left ribs extending toward the left shoulder. She recalls no collision or fall. She is pale and diaphoretic with a heart rate of 128/min and blood pressure of 84/50 mm Hg. The abdomen is tender with guarding in the left upper quadrant. Oxygen saturation is 99% and breath sounds are symmetric. An initial hemoglobin measurement is close to the previous value. What immediate priority best addresses the suspected complication?",
    options: [
      "Resuscitation and urgent surgical assessment for intra-abdominal bleeding",
      "Transfer directly for routine contrast CT before addressing shock",
      "Oral hydration and reassessment after exercise",
      "Evaluate the shoulder for a rotator cuff injury first",
      "Wait for a second hemoglobin before initiating emergency care"
    ],
    why: [
      "CT is useful for defining splenic injury when a patient is stable enough for transport.",
      "Rest and fluids can help uncomplicated exertional symptoms when there is no shock or guarding.",
      "An isolated shoulder injury would fit focal pain with movement and stable vital signs.",
      "Serial measurements help monitor blood loss after initial stabilization but should not delay treatment of shock."
    ],
    steps: [
      "Recognize a fragile enlarged spleen during recovery.",
      "Interpret shoulder pain as possible diaphragmatic irritation.",
      "Act on hemodynamic instability rather than waiting for laboratory change."
    ],
    noise: [
      "Lack of a collision and a near-baseline early hemoglobin do not exclude acute hemorrhage."
    ],
    near: 1,
    closest: "Imaging can guide treatment in stable patients, but transporting a patient in shock before resuscitation can delay lifesaving care.",
    clue: "Hypotension and left shoulder pain follow a recent illness with splenomegaly.",
    reason: "Splenic rupture is an uncommon emergency during infectious mononucleosis and can occur without major trauma. Early hemoglobin may not reflect the magnitude of acute blood loss.",
    take: "Treat suspected internal hemorrhage according to perfusion and examination findings."
  },
  {
    c: "a-normal-catheter-exit-site",
    topic: "A normal catheter exit site",
    kind: "priority",
    page: 1092,
    exp: "p65_0",
    stem: "A 58-year-old man undergoing maintenance hemodialysis through a tunneled catheter develops shaking chills and nausea during dialysis. He had a similar but shorter episode at his previous session. Temperature is now 39.5°C, heart rate is 124/min and blood pressure is 80/46 mm Hg. The exit site has no redness, tenderness or drainage. The lungs are clear, he reports no gastrointestinal symptoms and examination identifies no alternative focus. He has previously had brief hypotensive episodes late in dialysis after large fluid shifts, but today's symptoms began near the start of the session. Which response is most appropriate?",
    options: [
      "Initiate emergency sepsis care and urgently assess the catheter as a source",
      "Treat only for excessive fluid removal and resume routine dialysis",
      "Apply topical treatment at the catheter site and discharge",
      "Wait for redness to appear before evaluating the line",
      "Arrange routine outpatient review at the next session"
    ],
    why: [
      "Volume adjustment is appropriate for uncomplicated fluid-related hypotension without fever or repeated rigors.",
      "Local treatment alone would not address systemic shock even if superficial inflammation were present.",
      "Exit-site inflammation helps identify a local process when present but is not required for bloodstream infection.",
      "Delayed review is acceptable only for stable concerns without acute systemic deterioration."
    ],
    steps: [
      "Recognize shock accompanied by high fever and rigors.",
      "Connect the repeated episodes to use of the vascular access.",
      "Assess for a bloodstream source despite a normal external examination."
    ],
    noise: [
      "Previous dialysis hypotension is an anchoring risk because those episodes followed substantial fluid removal and lacked fever."
    ],
    near: 1,
    closest: "Fluid-related hypotension alone would not explain repeated rigors or the high temperature early in dialysis.",
    clue: "Severe systemic illness begins during catheter use with no alternative focus.",
    reason: "Catheter-associated bloodstream infection can occur without visible local inflammation. Urgent treatment of shock, prompt appropriate antimicrobials and source-control assessment should proceed without waiting for external signs.",
    take: "A clean-looking exit site does not rule out a catheter-related systemic infection."
  }
];
