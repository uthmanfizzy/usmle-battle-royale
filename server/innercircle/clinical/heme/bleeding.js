'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "interpreting-the-mixing-study",
    topic: "Interpreting the mixing study",
    page: 599,
    stem: "A woman with recurrent pregnancy losses has a normal platelet count and aPTT of 67 seconds on two properly filled samples. She takes no anticoagulants. Mixing her plasma with an equal volume of normal plasma leaves the aPTT at 62 seconds. What does this result imply?",
    options: [
      "An inhibitor is present",
      "A factor deficiency is present",
      "Excess citrate from underfilling",
      "She has vitamin K deficiency",
      "She has thrombocytopenia"
    ],
    why: [
      "A deficiency would correct with mixing.",
      "Both samples were properly filled, making excess citrate unlikely.",
      "Vitamin K deficiency corrects with mixing.",
      "Platelets do not affect the aPTT."
    ],
    clue: "Normal plasma fails to restore clotting in vitro.",
    reason: "A circulating inhibitor interferes with the added plasma as well as the original sample. This clinical history warrants evaluation for a lupus anticoagulant.",
    take: "Failure to correct suggests inhibition rather than missing substrate.",
    exp: "p018_0"
  },
  {
    c: "interpreting-the-mixing-study",
    topic: "Interpreting the mixing study",
    page: 603,
    stem: "A boy with severe hemophilia A has a painful swollen ankle despite appropriate witnessed infusions of a fresh factor concentrate. Factor activity remains unexpectedly low after dosing. His prolonged aPTT fails to correct after an incubated mixing study. What explains this change?",
    options: [
      "Factor VIII inhibitors",
      "Vitamin K deficiency",
      "von Willebrand disease",
      "Liver failure",
      "Improper storage of factor"
    ],
    why: [
      "Vitamin K does not affect factor VIII.",
      "vWD is not acquired from factor treatment.",
      "No liver disease is suggested.",
      "Storage problems do not explain the pattern."
    ],
    clue: "Factor replacement fails both clinically and in the laboratory.",
    reason: "Repeated exposure can elicit neutralizing antibodies to factor VIII. The incubated mixture loses activity as the antibodies act on factor supplied by normal plasma.",
    take: "Suspect a neutralizing antibody when effective replacement stops working.",
    exp: "p018_0"
  },
  {
    c: "vitamin-k-and-bleeding",
    topic: "Vitamin K and bleeding",
    page: 599,
    stem: "A 5-week-old exclusively breastfed infant born at home presents with bruising and blood in the stool. PT is markedly prolonged, platelets and fibrinogen are normal and the infant received no medications at delivery. Which preventive measure would most directly have reduced this risk?",
    options: [
      "IM vitamin K at birth",
      "Delayed cord clamping",
      "Formula feeding",
      "Maternal iron supplements",
      "Platelet transfusion at birth"
    ],
    why: [
      "Cord clamping timing does not prevent this.",
      "Formula has some vitamin K, but prophylaxis is the answer.",
      "Iron does not affect clotting factors.",
      "Platelets are normal."
    ],
    clue: "The infant missed routine newborn prophylaxis.",
    reason: "Limited placental transfer and low breast milk vitamin K leave infants vulnerable to inadequate activation of clotting factors. Intramuscular prophylaxis protects against late bleeding.",
    take: "Check birth prophylaxis in a bleeding young infant.",
    exp: "p018_1"
  },
  {
    c: "vitamin-k-and-bleeding",
    topic: "Vitamin K and bleeding",
    page: 600,
    stem: "A patient with prolonged biliary obstruction receives broad-spectrum antibiotics and develops gum bleeding. PT rises from 12 to 23 seconds while factor V activity, fibrinogen and platelets remain normal. Which acquired defect best explains the change?",
    options: [
      "Vitamin K deficiency",
      "Heparin-induced thrombocytopenia",
      "Disseminated intravascular coagulation",
      "Hemophilia A",
      "von Willebrand disease"
    ],
    why: [
      "HIT causes low platelets and clots.",
      "DIC has low platelets and low fibrinogen.",
      "Hemophilia would have shown earlier and has a normal PT.",
      "vWD has a normal PT."
    ],
    clue: "Fat malabsorption and antibiotic exposure precede an early PT rise.",
    reason: "Impaired fat absorption lowers vitamin K uptake. Reduced activity of short-lived factor VII affects PT early, while vitamin K-independent factor V remains intact.",
    take: "Preserved factor V helps separate vitamin K depletion from hepatic synthetic failure.",
    exp: "p019_0"
  },
  {
    c: "assessing-isolated-thrombocytopenia",
    topic: "Assessing isolated thrombocytopenia",
    page: 603,
    stem: "An asymptomatic runner has a platelet count of 31,000/µL on preoperative testing. Prior counts were normal, examination shows no petechiae and the analyzer flags an unreliable count. Based on the smear shown, what should be done before investigating immune disease?",
    options: [
      "Recheck in a citrate tube",
      "Start prednisone",
      "Bone marrow biopsy",
      "Test for HIV and hepatitis C",
      "Platelet transfusion"
    ],
    why: [
      "There is no true thrombocytopenia to treat.",
      "The clumps warrant confirmation of the count before an invasive marrow study.",
      "Screening for chronic viral infections becomes relevant if true isolated thrombocytopenia is confirmed.",
      "An automated count distorted by clumps cannot be used alone to justify a platelet transfusion."
    ],
    clue: "The arrows identify aggregates rather than a uniform distribution of platelets.",
    reason: "Platelets can clump in vitro in an EDTA tube. The automated analyzer misses aggregated platelets, so an alternative anticoagulant and a repeat smear can clarify the true count.",
    take: "Verify apparent thrombocytopenia before treating it.",
    img: "q_platelet_clumps",
    alt: "Blood smear with arrows pointing to several clusters of small purple platelets clumped together among red cells.",
    exp: "p017_0"
  },
  {
    c: "assessing-isolated-thrombocytopenia",
    topic: "Assessing isolated thrombocytopenia",
    page: 600,
    stem: "A 36-year-old with petechiae has a platelet count of 42,000/µL confirmed in two different anticoagulants. Other counts are normal, the film shows large platelets without fragments and no medication explains the finding. Which infections should routinely be excluded in this adult?",
    options: [
      "HIV and hepatitis C",
      "EBV and CMV",
      "Hepatitis A and E",
      "Parvovirus and HHV-6",
      "Influenza and RSV"
    ],
    why: [
      "EBV and CMV are not the routine screen.",
      "Hepatitis A and E do not cause chronic ITP.",
      "Parvovirus and HHV-6 are not the routine screen.",
      "Respiratory viruses are not tested."
    ],
    clue: "True isolated thrombocytopenia suggests an immune process.",
    reason: "HIV and chronic hepatitis C may cause secondary immune platelet destruction even in adults without obvious systemic symptoms. Identifying either infection changes management.",
    take: "Exclude common secondary causes before labeling adult ITP primary.",
    exp: "p019_1"
  },
  {
    c: "thrombotic-microangiopathy",
    topic: "Thrombotic microangiopathy",
    page: 601,
    stem: "A woman develops fluctuating aphasia, bruising and hemoglobin of 8 g/dL. Platelets are 11,000/µL, creatinine is 1.3 mg/dL, PT and aPTT are normal and the film shows numerous fragments. Blood for ADAMTS13 has been drawn. Which intervention must begin urgently with immunosuppression?",
    options: [
      "Plasma exchange",
      "Platelet transfusion",
      "Heparin infusion",
      "Dialysis only",
      "Observation"
    ],
    why: [
      "Platelet transfusion may worsen thrombosis.",
      "Heparin does not treat TTP.",
      "Dialysis does not replace ADAMTS13.",
      "Untreated TTP is usually fatal."
    ],
    clue: "Severe thrombocytopenia accompanies fragmentation and neurologic dysfunction.",
    reason: "Immune TTP allows unusually large von Willebrand factor multimers to persist. Plasma exchange should start on strong clinical suspicion while confirmatory testing is pending.",
    take: "Draw the assay promptly but avoid waiting for the result.",
    exp: "p020_0"
  },
  {
    c: "thrombotic-microangiopathy",
    topic: "Thrombotic microangiopathy",
    page: 601,
    stem: "A patient with schistocytes and fluctuating confusion has ADAMTS13 activity below 5% and a circulating inhibitor. Platelets rise during therapeutic plasma exchange. What dual effect makes this procedure particularly useful in the acquired disorder?",
    options: [
      "Removes the inhibitor and restores ADAMTS13",
      "It removes excess platelets",
      "It supplies vitamin K-dependent factors",
      "It removes free hemoglobin",
      "It lowers the white cell count"
    ],
    why: [
      "Platelets are consumed in microthrombi. Removing them would aggravate thrombocytopenia.",
      "Coagulation factors are not the problem.",
      "Free hemoglobin is not the target.",
      "Leukapheresis can reduce leukocyte burden in leukostasis, which does not account for this inhibitor."
    ],
    clue: "The patient lacks a functional enzyme and carries an inhibitor.",
    reason: "Removing plasma decreases the autoantibody burden. Donor plasma replenishes the protease that normally cleaves large von Willebrand factor multimers.",
    take: "Exchange removes the inhibitor and restores protease activity."
  }
];
