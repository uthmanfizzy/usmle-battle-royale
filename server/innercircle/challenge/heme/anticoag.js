'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "thrombosis-despite-prophylaxis",
    topic: "Thrombosis despite prophylaxis",
    page: 606,
    kind: "priority",
    stem: "A 63-year-old woman receives subcutaneous unfractionated heparin following a pelvic fracture. Her platelets fall from 380,000 to 295,000/µL immediately after surgery, recover to 360,000/µL on day 4 and then fall to 167,000/µL on day 8. She develops the painful injection-site lesion shown and ultrasound confirms a new femoral venous thrombus. She is afebrile and has no active hemorrhage. INR and fibrinogen are normal. She has severe renal impairment, preserved liver function and may need an urgent repeat operation. A platelet factor 4 immunoassay has been sent. Which interim strategy is most appropriate?",
    options: [
      "Stop all heparin and start therapeutic argatroban",
      "Stop heparin and defer replacement until the assay returns",
      "Replace unfractionated heparin with therapeutic enoxaparin",
      "Begin warfarin alone immediately",
      "Continue prophylaxis until platelets fall below 100,000/µL"
    ],
    why: [
      "Temporary withholding may be required during uncontrolled bleeding, but this patient has active thrombosis and no hemorrhage.",
      "Enoxaparin treats ordinary venous thrombosis when renal function permits and immune HIT is absent.",
      "Warfarin may be introduced after platelet recovery with appropriate overlap rather than as initial monotherapy.",
      "Continued heparin would be reasonable with low clinical probability and an alternative explanation for the fall."
    ],
    steps: [
      "Measure the relative decline from the recovered count.",
      "Combine timing, thrombosis and skin necrosis to identify high-probability HIT.",
      "Choose a short-acting nonheparin agent compatible with renal impairment."
    ],
    noise: [
      "The first postoperative fall resolved before a second, more concerning decline began."
    ],
    near: 1,
    closest: "Stopping the trigger alone does not suppress ongoing thrombin formation.",
    trap: "A count within the reference range can conceal a fall greater than half.",
    clue: "The second decline coincides with thrombosis and injection-site necrosis.",
    reason: "Immune platelet activation drives clotting even after heparin is stopped. Argatroban is hepatically cleared and can be titrated while confirmatory studies are pending.",
    take: "Treat the thrombotic risk of suspected HIT and remove every current heparin source.",
    exp: "p025_0",
    img: "q_hit_necrosis",
    alt: "Photo of the skin of the abdomen showing a dark necrotic ulcer with a red rim."
  },
  {
    c: "bleeding-severity-versus-inr",
    topic: "Bleeding severity versus INR",
    page: 604,
    kind: "escalation",
    stem: "A 76-year-old man taking warfarin for atrial fibrillation was recently advised to skip a dose after an asymptomatic INR of 5.7. He now presents with severe headache and vomiting after a minor fall. Blood pressure is 164/88 mm Hg and he has a new left pronator drift. CT demonstrates an enlarging right subdural hematoma with midline shift. His INR has already fallen to 2.6, hemoglobin is unchanged and the platelet count is normal. Neurosurgery is preparing for urgent evacuation. A four-factor concentrate is immediately available. Which reversal strategy is most appropriate in parallel with surgical preparation?",
    options: [
      "Four-factor PCC and intravenous vitamin K",
      "Four-factor PCC alone without vitamin K",
      "Withhold warfarin and recheck INR the next morning",
      "Low-dose oral vitamin K as sole therapy",
      "Intravenous protamine sulfate"
    ],
    why: [
      "Concentrate provides immediate factors but its effect can wane before the patient resumes factor synthesis, particularly when warfarin is still active.",
      "Observation can be appropriate for asymptomatic excess anticoagulation without a critical bleed.",
      "Oral replacement is used when reversal can occur gradually and immediate hemostasis is unnecessary.",
      "Protamine is used to reverse unfractionated heparin rather than vitamin K antagonism."
    ],
    steps: [
      "Identify bleeding in a critical closed compartment.",
      "Replace the depleted coagulation factors immediately.",
      "Support sustained endogenous factor production."
    ],
    noise: [
      "The previously higher outpatient INR is less relevant than the newly demonstrated brain hemorrhage."
    ],
    near: 1,
    closest: "Concentrate alone acts quickly but leaves a risk of rebound anticoagulation.",
    trap: "A therapeutic INR does not make an expanding intracranial bleed safe.",
    clue: "Imaging shows progression with focal deficits despite stable systemic hemoglobin.",
    reason: "Four-factor PCC rapidly restores vitamin K-dependent factors. Intravenous vitamin K supports continued production after the infused factors decline.",
    take: "Urgency depends on the bleeding site as well as the INR.",
    exp: "p023_1"
  }
];
