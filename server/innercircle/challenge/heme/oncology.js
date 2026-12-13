'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "established-hyperuricemia-after-induction",
    topic: "Established hyperuricemia after induction",
    page: 612,
    kind: "escalation",
    stem: "A 19-year-old man with a large abdominal lymphoma begins induction therapy after prophylaxis with allopurinol. The next day urine output decreases. Uric acid rises from 7 to 16 mg/dL, phosphate is 7.1 mg/dL and creatinine doubles. Potassium was initially elevated but has been stabilized under cardiac monitoring. His corrected calcium is mildly low without tetany, seizures or ECG changes. Renal ultrasound shows no hydronephrosis. A pretreatment quantitative G6PD assay was normal. He has no pulmonary congestion and is receiving monitored intravenous hydration. Which additional drug most directly addresses the existing circulating urate burden?",
    options: [
      "Rasburicase",
      "A higher dose of allopurinol alone",
      "Routine intravenous calcium gluconate",
      "Intravenous sodium bicarbonate for routine alkalinization",
      "A phosphate binder as sole additional treatment"
    ],
    why: [
      "Allopurinol is useful for preventing additional uric acid formation before rapid cell breakdown.",
      "Calcium is needed for symptomatic hypocalcemia or appropriate cardiac indications but can promote calcium phosphate deposition here.",
      "Bicarbonate may be appropriate for a separate indication such as severe acidosis but can worsen calcium phosphate precipitation.",
      "A binder can help with phosphate control when indicated but cannot metabolize circulating urate."
    ],
    steps: [
      "Recognize tumor lysis from the timing and combined biochemical changes.",
      "Separate new urate generation from existing excess urate.",
      "Check for a major contraindication before selecting urate oxidase."
    ],
    noise: [
      "Mild asymptomatic hypocalcemia is a consequence of phosphate release and is not the requested treatment target."
    ],
    near: 1,
    closest: "Blocking xanthine oxidase cannot rapidly remove uric acid already in the bloodstream.",
    trap: "Prophylaxis and treatment of established hyperuricemia have different immediate goals.",
    clue: "Uric acid has more than doubled despite xanthine oxidase inhibition.",
    reason: "Rasburicase converts uric acid to soluble allantoin. G6PD deficiency would preclude its use because oxidative injury can produce hemolysis and methemoglobinemia.",
    take: "In established tumor lysis, address existing urate alongside urgent electrolyte and renal monitoring.",
    exp: "p031_0"
  },
  {
    c: "persistent-kidney-injury-after-cytoreduction",
    topic: "Persistent kidney injury after cytoreduction",
    page: 613,
    kind: "complication",
    stem: "A patient with acute leukemia starts chemotherapy. Eighteen hours later he develops hyperuricemia and receives rasburicase. A properly handled repeat sample shows uric acid of 1.8 mg/dL. Despite the fall, creatinine increases from 0.9 to 2.5 mg/dL, serum phosphate climbs to 11.2 mg/dL and calcium falls. A urine sample contains abundant calcium phosphate crystals. He has had no hypotension, intravenous contrast or recent nephrotoxic antibiotics. The bladder is empty, ultrasonography shows no hydronephrosis and urinalysis shows no dysmorphic erythrocytes or heavy proteinuria. Which mechanism most directly explains the continued renal decline?",
    options: [
      "Intratubular calcium phosphate deposition",
      "Ongoing precipitation of newly generated uric acid",
      "Bilateral extrinsic compression of the ureters",
      "Immune complex glomerulonephritis",
      "Ischemic tubular injury from prolonged shock"
    ],
    why: [
      "Urate nephropathy is likely with persistent severe hyperuricemia and uric acid crystalluria before effective urate removal.",
      "Bulky malignancy can cause postrenal injury when ureteral obstruction produces collecting system dilation.",
      "A glomerular process would typically produce hematuria, casts or substantial proteinuria.",
      "This mechanism fits sustained hypoperfusion or severe blood loss, neither of which occurred."
    ],
    steps: [
      "Identify phosphate release from rapidly dying cells.",
      "Link falling calcium to formation of poorly soluble salts.",
      "Distinguish microscopic tubular obstruction from ureteral obstruction."
    ],
    noise: [
      "The dramatic earlier uric acid value draws attention away from the rising phosphate level."
    ],
    near: 1,
    closest: "Early urate injury may coexist, but the current crystals directly identify the continuing insult.",
    trap: "Successful urate removal does not eliminate every renal complication of tumor lysis.",
    clue: "Severe phosphate elevation persists with calcium phosphate crystalluria.",
    reason: "Intracellular phosphate released into blood binds calcium. The resulting salts can deposit within nephrons, impairing filtration even when there is no collecting system dilation.",
    take: "Track the complete biochemical pattern after cytoreduction.",
    exp: "p032_0"
  }
];
