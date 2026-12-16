'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "warfarin-reversal",
    topic: "Warfarin reversal",
    page: 604,
    stem: "An outpatient taking warfarin for atrial fibrillation has an INR of 6.1 during routine monitoring. He is clinically well with stable hemoglobin, no bleeding, no upcoming procedure and reliable follow-up. What is the appropriate immediate dosing decision?",
    options: [
      "Hold warfarin",
      "IV vitamin K and prothrombin complex",
      "Fresh frozen plasma now",
      "Continue the same dose",
      "Stop warfarin permanently"
    ],
    why: [
      "IV vitamin K and PCC are for serious bleeding.",
      "FFP is not needed without bleeding.",
      "The INR is too high to continue.",
      "Permanent stopping is not needed."
    ],
    clue: "The INR is elevated without clinically relevant bleeding.",
    reason: "Temporarily withholding warfarin allows its effect to decline. Arrange prompt repeat testing and reassess interactions before restarting at an appropriate dose.",
    take: "Bleeding severity guides reversal decisions.",
    exp: "p023_1"
  },
  {
    c: "warfarin-reversal",
    topic: "Warfarin reversal",
    page: 604,
    stem: "A woman taking warfarin develops hematemesis, hypotension and a 4 g/dL fall in hemoglobin. INR is 3.6. Resuscitation and endoscopic evaluation are underway, and four-factor concentrate is available. Which regimen most rapidly and durably reverses her anticoagulation?",
    options: [
      "IV vitamin K and four-factor PCC",
      "Hold warfarin and recheck tomorrow",
      "Oral vitamin K 2.5 mg",
      "Protamine sulfate",
      "Platelet transfusion"
    ],
    why: [
      "She is bleeding and unstable.",
      "Oral vitamin K is too slow.",
      "Protamine reverses heparin.",
      "Platelets do not reverse warfarin."
    ],
    clue: "The hemorrhage is life-threatening despite a modest INR elevation.",
    reason: "Four-factor prothrombin complex concentrate supplies active factors promptly. Intravenous vitamin K allows new factor synthesis as the infused factors disappear.",
    take: "Major bleeding needs immediate factor replacement and sustained reversal.",
    exp: "p023_1"
  },
  {
    c: "choosing-a-short-acting-anticoagulant",
    topic: "Choosing a short-acting anticoagulant",
    page: 605,
    stem: "A pregnant patient at 38 weeks has an extensive proximal DVT diagnosed yesterday. Delivery may be needed soon. Her team wants a titratable intravenous agent with a very short half-life that can be reversed with protamine. Which drug fits these constraints?",
    options: [
      "Unfractionated heparin",
      "Warfarin",
      "Rivaroxaban",
      "Low-molecular-weight heparin",
      "Dabigatran"
    ],
    why: [
      "Warfarin crosses the placenta and its long duration makes it unsuitable for this acute peripartum indication.",
      "Direct oral anticoagulants are generally avoided in pregnancy and are not titratable IV drugs.",
      "Low-molecular-weight heparin is commonly used during pregnancy, but protamine only partially reverses its activity.",
      "Direct oral anticoagulants are generally avoided in pregnancy and are not titratable IV drugs."
    ],
    clue: "Delivery may interrupt treatment of a very recent clot.",
    reason: "Intravenous unfractionated heparin can be stopped close to a planned procedure and reversed rapidly. This flexibility matters when interruption must be brief.",
    take: "The timing of delivery can change the preferred heparin formulation.",
    exp: "p024_1"
  },
  {
    c: "choosing-a-short-acting-anticoagulant",
    topic: "Choosing a short-acting anticoagulant",
    page: 605,
    stem: "A man with a new pulmonary embolus has a creatinine clearance of 9 mL/min and may need an urgent invasive procedure. He is stable and has no history of immune platelet reactions. Which initial parenteral anticoagulant permits close titration with minimal dependence on renal clearance?",
    options: [
      "Unfractionated heparin",
      "Enoxaparin, then apixaban",
      "Fondaparinux",
      "Rivaroxaban alone",
      "Dabigatran"
    ],
    why: [
      "Enoxaparin accumulates in renal failure.",
      "Fondaparinux is renally cleared.",
      "Rivaroxaban is renally cleared.",
      "Dabigatran is mainly renally cleared."
    ],
    clue: "Severe kidney failure and procedural uncertainty favor a rapidly adjustable infusion.",
    reason: "Unfractionated heparin can be monitored and promptly interrupted. Several alternative agents accumulate with severe renal impairment.",
    take: "Consider renal clearance as well as duration of action."
  },
  {
    c: "immune-heparin-reactions",
    topic: "Immune heparin reactions",
    page: 606,
    stem: "On day 7 of a heparin infusion, a postoperative patient develops a painful swollen leg with a new proximal clot. Platelets have fallen from 340,000 to 142,000/µL. Liver tests are normal and no other cause is evident. What action is appropriate while testing proceeds?",
    options: [
      "Stop heparin, start argatroban",
      "Switch to enoxaparin",
      "Transfuse platelets",
      "Start warfarin now",
      "Continue heparin and recheck platelets"
    ],
    why: [
      "Low-molecular-weight heparin can cross-react with HIT antibodies during the acute episode.",
      "Platelet transfusion can worsen clotting.",
      "Early warfarin use can worsen the prothrombotic state by rapidly lowering protein C.",
      "Continuing heparin worsens thrombosis."
    ],
    clue: "The platelet count has fallen by more than half during a typical time window.",
    reason: "Antibodies against platelet factor 4 complexes activate platelets and generate thrombin. Stop heparin exposure and give a therapeutic nonheparin anticoagulant in this high-probability presentation.",
    take: "A relative fall matters even when the nadir looks modest.",
    exp: "p025_0"
  },
  {
    c: "immune-heparin-reactions",
    topic: "Immune heparin reactions",
    page: 606,
    stem: "A patient with confirmed immune heparin-induced thrombocytopenia and a pulmonary embolus is stable on argatroban. Platelets have risen from 28,000 to 88,000/µL. The team plans long-term warfarin with appropriate overlap. When can the oral drug generally be introduced?",
    options: [
      "After platelets recover to at least 150,000/µL",
      "Immediately with the first argatroban dose",
      "Never; warfarin is banned for life",
      "After 6 months of argatroban",
      "When the serotonin assay is back"
    ],
    why: [
      "Starting early risks gangrene.",
      "Warfarin can be used after platelet recovery with an appropriate transition plan.",
      "Six months is unnecessary.",
      "The platelet count, not the assay, sets timing."
    ],
    clue: "The platelet count is rising but remains below recovery levels.",
    reason: "Early vitamin K antagonism rapidly lowers protein C and may intensify thrombosis. Defer warfarin until platelet recovery and overlap it with the nonheparin agent.",
    take: "Recovery of platelets precedes transition to warfarin.",
    exp: "p025_0"
  },
  {
    c: "inherited-thrombosis-risk",
    topic: "Inherited thrombosis risk",
    page: 603,
    stem: "A 30-year-old with a first proximal clot reports that several relatives have had venous thrombosis. In a functional assay, addition of activated protein C barely prolongs clotting compared with control plasma. Which inherited abnormality best explains this finding?",
    options: [
      "Factor V Leiden",
      "Prothrombin gene mutation",
      "Antithrombin deficiency",
      "Protein C deficiency",
      "Protein S deficiency"
    ],
    why: [
      "Prothrombin mutation raises prothrombin levels.",
      "Antithrombin deficiency causes heparin resistance.",
      "Protein C deficiency is not APC resistance.",
      "Protein S deficiency is not APC resistance."
    ],
    clue: "Activated protein C is present but cannot efficiently inactivate its target.",
    reason: "A change in factor V impairs cleavage by activated protein C. Factor Va remains active longer and sustains thrombin generation.",
    take: "Distinguish resistance to activated protein C from a shortage of the protein.",
    exp: "p022_0"
  },
  {
    c: "inherited-thrombosis-risk",
    topic: "Inherited thrombosis risk",
    page: 603,
    stem: "A woman with recurrent venous clots develops painful violaceous plaques over her thighs three days after starting high-dose warfarin without overlap. A relative has a documented inherited deficiency of a vitamin K-dependent anticoagulant. Which defect best fits?",
    options: [
      "Protein C deficiency",
      "Factor V Leiden",
      "Antithrombin deficiency",
      "Prothrombin mutation",
      "Factor XII deficiency"
    ],
    why: [
      "Factor V Leiden confers resistance to activated protein C rather than a deficiency of a vitamin K-dependent protein.",
      "Antithrombin deficiency causes heparin resistance.",
      "Prothrombin mutation does not cause this.",
      "Factor XII deficiency does not cause bleeding or necrosis."
    ],
    clue: "Thrombotic skin necrosis develops early during vitamin K antagonism.",
    reason: "Protein C activity declines rapidly after warfarin initiation. In a predisposed patient this can briefly favor microvascular thrombosis before procoagulant factors fall.",
    take: "An early prothrombotic interval can precede full warfarin effect.",
    exp: "p022_0"
  }
];
