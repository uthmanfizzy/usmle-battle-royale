'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "action-before-confirmatory-testing",
    topic: "Action before confirmatory testing",
    page: 601,
    kind: "sequence",
    stem: "A 42-year-old teacher develops transient confusion and petechiae after several days of fatigue. She had one loose stool after a restaurant meal but no bloody diarrhea. Her blood pressure is 132/80 mm Hg. Hemoglobin is 7.7 g/dL, MCV is 85 fL, platelets are 9,000/µL and creatinine is 1.2 mg/dL. The smear shows abundant schistocytes. LDH is high, haptoglobin is undetectable and the direct antiglobulin test is negative. INR, aPTT and fibrinogen are normal. She has no active cancer or transplant history. The laboratory needs two days to report ADAMTS13 activity. What is the most appropriate sequence?",
    options: [
      "Draw ADAMTS13 samples, then start urgent plasma exchange and steroids",
      "Send ADAMTS13 testing and await confirmation before starting exchange",
      "Start supportive renal care alone for presumed diarrheal HUS",
      "Give an isolated platelet transfusion and repeat the count tomorrow",
      "Treat isolated immune thrombocytopenia with corticosteroids alone"
    ],
    why: [
      "Waiting may be considered when clinical suspicion is low, whereas the current pattern strongly favors immune TTP.",
      "Supportive care fits typical Shiga toxin-associated HUS with prominent renal injury following enterocolitis.",
      "Platelet support is reserved for exceptional circumstances such as life-threatening bleeding in suspected TTP.",
      "Steroids alone may treat ITP when thrombocytopenia occurs without fragmentation or hemolysis."
    ],
    steps: [
      "Identify microangiopathic hemolysis with severe thrombocytopenia.",
      "Recognize high clinical probability of TTP despite preserved renal function.",
      "Obtain pretreatment specimens and act before results return."
    ],
    noise: [
      "A single loose stool is weak evidence for a diarrheal prodrome and should not outweigh the full pattern."
    ],
    near: 1,
    closest: "An accurate pretreatment assay matters, but postponing exchange exposes the patient to further ischemic injury.",
    trap: "A pending send-out test must not delay emergency therapy.",
    clue: "Severe platelet depletion and transient neurologic deficits coexist with normal coagulation studies.",
    reason: "The high probability of immune TTP warrants immediate plasma exchange and immunosuppression under hematology care. Plasma exposure before collection can alter the diagnostic assay.",
    take: "Collect first, then treat without waiting for confirmation.",
    exp: "p020_0"
  },
  {
    c: "consumption-in-sepsis",
    topic: "Consumption in sepsis",
    page: 602,
    kind: "diagnosis",
    stem: "A 68-year-old man is admitted with a perforated colon and hypotension. He receives broad-spectrum antibiotics, emergency source control and vasopressors. The following morning his fingertips are mottled and blood continues to ooze from catheter sites. His wife mentions that he bruised easily while taking aspirin. Hemoglobin has fallen by 2 g/dL and platelets have decreased from 211,000 to 39,000/µL. The film shows fragmented red cells. PT has increased from 13 to 27 seconds, aPTT is prolonged, D-dimer is markedly elevated and fibrinogen has fallen from 510 to 92 mg/dL. Which process best accounts for simultaneous ischemia and bleeding?",
    options: [
      "Acute disseminated intravascular coagulation",
      "Immune thrombotic thrombocytopenic purpura",
      "Isolated vitamin K depletion",
      "Drug-induced immune thrombocytopenia",
      "Aspirin-associated platelet dysfunction"
    ],
    why: [
      "TTP causes fragmentation and ischemia but typically preserves coagulation times and fibrinogen.",
      "This can cause prolonged PT after poor intake or antibiotics but would spare platelets and fibrinogen.",
      "An immune reaction to a drug typically causes isolated platelet loss without widespread factor consumption.",
      "Aspirin impairs aggregation but typically leaves platelet number and coagulation times unchanged."
    ],
    steps: [
      "Connect severe infection with diffuse coagulation activation.",
      "Track the simultaneous decline in fibrinogen and platelets.",
      "Recognize that fibrin breakdown and factor consumption explain bleeding."
    ],
    noise: [
      "Aspirin may increase oozing but cannot account for the abrupt laboratory changes."
    ],
    near: 1,
    closest: "Schistocytes occur in both processes, whereas consumption of multiple soluble factors favors DIC.",
    trap: "Fragmented red cells are a mechanism clue rather than a diagnosis.",
    clue: "Fibrinogen falls dramatically while both clotting times lengthen.",
    reason: "Sepsis can trigger systemic thrombin generation. Microvascular fibrin deposition impairs tissue perfusion while consumption of platelets and factors impairs hemostasis.",
    take: "Follow serial clotting studies and fibrinogen in suspected consumption.",
    exp: "p021_0"
  },
  {
    c: "an-unexpected-preoperative-count",
    topic: "An unexpected preoperative count",
    page: 603,
    kind: "sequence",
    stem: "A 52-year-old woman is scheduled for elective surgery. An automated count in an EDTA tube reports platelets of 24,000/µL, compared with 238,000/µL three months earlier. A repeat sample drawn into the same tube type gives 29,000/µL. She recovered from a mild upper respiratory illness two weeks ago and took ibuprofen for two days. She denies epistaxis, bruising or heavy bleeding with prior surgery. Hemoglobin, leukocyte count, PT, aPTT and creatinine are normal. The analyzer flags an abnormal platelet histogram. A peripheral smear is shown. Before labeling the patient with a new hematologic disorder, what should be done next?",
    options: [
      "Obtain a citrate sample and verify the platelet count",
      "Start corticosteroids for postviral immune thrombocytopenia",
      "Arrange immediate therapeutic plasma exchange",
      "Perform a bone marrow biopsy today",
      "Transfuse platelets before repeating the count"
    ],
    why: [
      "Steroids can be appropriate for confirmed severe immune thrombocytopenia after excluding a spurious count.",
      "Exchange is indicated for suspected TTP with fragmentation and hemolysis rather than isolated clumping.",
      "Marrow evaluation may be needed for unexplained multilineage cytopenias or abnormal circulating precursors.",
      "Platelets may be needed for urgent procedures with confirmed thrombocytopenia or active major bleeding."
    ],
    steps: [
      "Check the smear before accepting the automated value.",
      "Recognize aggregates that an analyzer may miss.",
      "Change the specimen anticoagulant and confirm the count manually if necessary."
    ],
    noise: [
      "Recent viral illness makes ITP plausible but cannot explain the aggregates on the film."
    ],
    near: 1,
    closest: "Immune destruction requires a genuine reduction in circulating platelets, which has not yet been demonstrated.",
    trap: "Repeating a test under identical artifact-producing conditions can reproduce the same error.",
    clue: "The arrows show platelet clusters in an EDTA specimen.",
    reason: "EDTA-associated aggregation can yield a falsely low automated count. A fresh sample in an alternative anticoagulant and smear review can establish whether thrombocytopenia is real.",
    take: "Verify the count before treating an asymptomatic laboratory abnormality.",
    img: "q_platelet_clumps",
    alt: "Blood smear with arrows pointing to several clusters of small purple platelets clumped together among red cells.",
    exp: "p017_0"
  }
];
