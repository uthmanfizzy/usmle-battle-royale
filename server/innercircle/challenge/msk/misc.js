'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Miscellaneous (notes pp. 708-714).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "reperfusion-compartment", topic: "Compartment syndrome", page: 709, kind: "priority",
    stem: "A 71-year-old man with atrial fibrillation who stopped his anticoagulant had sudden pain and coldness of the right leg. He reached the hospital 7 hours later and underwent femoral embolectomy, which restored flow. Five hours after surgery he has severe, worsening pain in his calf despite IV morphine. The calf is swollen and tense. Passive dorsiflexion of the toes causes severe pain, and he reports tingling over the top of the foot. The dorsalis pedis and posterior tibial pulses are palpable and the foot is warm and pink.\nBlood pressure: 136/72 mm Hg (diastolic 72 mm Hg).\nAnterior compartment pressure: 52 mm Hg.\nCreatine kinase: 6,400 U/L. Potassium: 5.2 mEq/L.\nThe vascular registrar suggests elevating the leg and remeasuring in 2 hours because the pulses are present.",
    options: ["Emergency four-compartment fasciotomy", "Elevate the leg and remeasure pressure in 2 hours", "CT angiography to check for re-occlusion of the graft", "Increase analgesia and apply a compression bandage", "Start heparin and observe for a further 6 hours"],
    why: [
      "Elevation and remeasurement would only fit a borderline pressure; here the delta pressure is 20 mm Hg, which already confirms the diagnosis.",
      "Imaging for re-occlusion would be needed if pulses were lost and the foot were cold, which is not the case.",
      "Compression would raise compartment pressure further, and analgesia alone treats nothing.",
      "Heparin is used to prevent recurrent embolism but does not relieve compartment pressure.",
    ],
    near: 1,
    closest: "Palpable pulses and a pink foot tempt the team to wait. But pulses are usually preserved in compartment syndrome until very late. His delta pressure (diastolic pressure minus compartment pressure) is 72 - 52 = 20 mm Hg, below 30, which confirms inadequate perfusion. The most important prognostic factor is time to fasciotomy, so it should be done now.",
    steps: [
      "Reperfusion after more than 4-6 hours of ischemia causes edema and can cause compartment syndrome.",
      "He has pain out of proportion, pain on passive stretch and paresthesia.",
      "Delta pressure is 72 - 52 = 20 mm Hg, which is 30 or less and diagnostic.",
      "Perform emergency fasciotomy; outcome depends on time to decompression.",
    ],
    reason: "Acute compartment syndrome follows crush injury, fractures, rhabdomyolysis or reperfusion after prolonged ischemia. Early signs are progressive severe pain, tense swelling, pain on passive stretch and paresthesia; loss of pulses is uncommon. A delta pressure (diastolic minus compartment pressure) of 30 mm Hg or less is diagnostic. Treatment is emergency fasciotomy; fasciotomy within 6 hours gives almost complete recovery.",
    clue: "Pain on passive stretch after reperfusion with a delta pressure of 20 mm Hg.",
    noise: [
      "Palpable pulses are the trap; they do not exclude compartment syndrome.",
      "The raised CK and potassium reflect muscle injury and support the urgency.",
    ],
    take: "Delta pressure 30 mm Hg or less (or a clear clinical picture): fasciotomy now, even with pulses.",
  },
  {
    c: "acute-charcot", topic: "Charcot joint", page: 710, kind: "interpretation",
    stem: "A 58-year-old man with type 2 diabetes for 20 years has had a swollen, warm right foot for 2 weeks. He thinks he may have twisted it stepping off a curb but felt little pain. He has no fever or chills. His HbA1c is 8.9%. Temperature is 36.9 C. The right midfoot is red, swollen and 3 C warmer than the left. There is no ulcer, break in the skin or lymphangitis. The redness fades when the leg is elevated for a few minutes. He cannot feel a monofilament on either foot and vibration sense is absent at both ankles. Pedal pulses are strong.\nWBC: 7,600/mm3. CRP: 12 mg/L.\nFoot x-ray: no fracture, bone destruction or gas.\nThe emergency physician plans IV antibiotics for cellulitis.",
    options: ["Acute Charcot arthropathy; offload with a total contact cast", "Cellulitis; admit for IV antibiotics and serial examinations of the foot", "Osteomyelitis; arrange a bone biopsy for culture", "Gout of the midfoot; start colchicine", "Deep vein thrombosis; order venous ultrasound"],
    why: [
      "Cellulitis would usually come with a skin break, fever or a raised WBC, and redness would not fade with elevation.",
      "Osteomyelitis is usually suspected with an ulcer or positive probe-to-bone test, which he lacks.",
      "Gout typically affects the first MTP joint with severe pain, and this foot is nearly painless.",
      "DVT would cause calf swelling rather than an isolated warm midfoot.",
    ],
    near: 1,
    closest: "A red, hot, swollen foot in a diabetic patient looks like cellulitis. But he has severe neuropathy, no skin break, no fever, a normal WBC and redness that fades with elevation. Early Charcot arthropathy shows inflammation with normal x-rays. Treatment is a cast to reduce edema and offload weight bearing, not antibiotics.",
    steps: [
      "Longstanding diabetes with loss of protective sensation predisposes to Charcot arthropathy.",
      "A minor injury led to a warm, swollen, red midfoot with little pain.",
      "No skin break, fever or leukocytosis, and redness fades with elevation, argue against cellulitis.",
      "Normal early x-rays fit acute Charcot; offload with a cast.",
    ],
    reason: "Neuropathic (Charcot) arthropathy results from repetitive bone and joint trauma with impaired sensation, most often in diabetes. The acute phase causes inflammatory erythema, warmth and edema of the foot with minimal bone involvement (x-rays often normal) and is treated with a foot cast to reduce edema and offload weight bearing. The chronic phase causes deformity and ulcers.",
    clue: "Warm, red, swollen midfoot in a neuropathic diabetic with no skin break and normal labs.",
    noise: [
      "The poor glucose control tempts an infection diagnosis.",
      "Strong pulses exclude ischemia but do not distinguish Charcot from cellulitis.",
    ],
    take: "Hot swollen neuropathic foot, intact skin, normal labs and x-ray: acute Charcot, so cast and offload.",
  },
  {
    c: "delayed-prosthetic-infection", topic: "Prosthetic joint infection", page: 708, kind: "escalation",
    stem: "A 69-year-old woman had a right total knee replacement 8 months ago. The early recovery went well, but over the last 4 months the knee has ached constantly, including at rest, and she now walks with a stick. Two weeks ago a small opening appeared on the front of the knee and drains thin cloudy fluid onto her dressings. She has had no fever or chills. Temperature is 37.1 C. The knee is mildly warm with a small effusion and a sinus tract over the incision.\nWBC: 8,200/mm3. ESR: 48 mm/h. CRP: 31 mg/L.\nKnee x-ray: lucent line around the tibial component, suggesting loosening.\nSynovial fluid: WBC 18,500/mm3, 88% neutrophils; culture grows coagulase-negative staphylococci.\nThe orthopedic resident suggests a 6-week course of oral antibiotics and keeping the implant.",
    options: ["Remove the prosthesis, give IV antibiotics, then reimplant", "Six weeks of oral antibiotics with the implant retained in place", "Surgical washout and exchange of the polyethylene liner only", "Lifelong suppressive oral antibiotics alone", "Repeat aspiration in 6 weeks before any decision"],
    why: [
      "Antibiotics with retention would be considered only for an early infection with a well-fixed implant.",
      "Washout with liner exchange is used for acute infections within weeks of surgery, not a loose implant with a sinus.",
      "Lifelong suppression is reserved for patients unfit for further surgery.",
      "Repeat aspiration would not help, because the diagnosis is already confirmed by culture and a sinus tract.",
    ],
    near: 1,
    closest: "She has no fever and a normal WBC, so antibiotics alone seem proportionate. But delayed prosthetic infection from low-virulence organisms typically presents with chronic pain, loosening and a sinus tract, and fever and leukocytosis are usually absent. Antibiotics cannot clear a biofilm on a loose implant; the prosthesis must be removed, followed by antibiotics and later reimplantation.",
    steps: [
      "Onset 3-12 months after surgery with chronic pain suggests delayed prosthetic infection.",
      "A loose implant and sinus tract are hallmarks; fever and leukocytosis are typically absent.",
      "Coagulase-negative staphylococci are a typical low-virulence cause.",
      "Treat by removing the joint, giving antibiotics and then reimplanting.",
    ],
    reason: "Delayed prosthetic joint infection (3-12 months) is usually caused by less virulent organisms such as coagulase-negative staphylococci or Propionibacterium. It presents with chronic joint pain, implant loosening, gait impairment or a sinus tract; fever and leukocytosis are usually absent. Treatment is removal of the joint, antibiotics and reimplantation.",
    clue: "Loose knee implant with a sinus tract 8 months after surgery.",
    noise: [
      "Normal temperature and WBC are the trap toward conservative treatment.",
      "The modest ESR and CRP are typical of low-grade infection.",
    ],
    take: "Delayed prosthetic infection with loosening or a sinus tract: remove the implant, antibiotics, reimplant.",
  },
  {
    c: "crps-after-cast", topic: "Complex regional pain syndrome", page: 711, kind: "next-step",
    stem: "A 46-year-old woman had a distal radius fracture treated in a cast for 6 weeks. The fracture has healed on x-ray, but since the cast came off 3 weeks ago she has had severe burning pain throughout her left hand and wrist that is worse when her sleeve brushes the skin. The hand sweats more than the right and alternates between being red and warm and cool and mottled. She holds the hand still and has stopped using it to cook. The skin is shiny and swollen, the nails are brittle, and finger movement is limited by pain. The pain does not follow a single nerve distribution. Radial pulse and capillary refill are normal.\nWrist x-ray: healed fracture with patchy demineralization of the carpal bones.\nShe asks whether the arm should go back in a cast to rest it.",
    options: ["Physical and occupational therapy with pregabalin", "Replace the cast for 4 more weeks of rest", "Carpal tunnel release for median nerve compression", "Oral opioids and strict rest in a sling", "Repeat wrist x-ray in 6 weeks before any treatment"],
    why: [
      "More immobilization would only fit an unhealed fracture; it worsens CRPS.",
      "Carpal tunnel release would help median nerve compression, which causes pain in that nerve's territory alone.",
      "Opioids and immobilization are not appropriate; disuse makes CRPS worse.",
      "Waiting would delay therapy; the diagnosis is clinical and treatment should start now.",
    ],
    near: 1,
    closest: "She is protecting a painful hand after a fracture, so more rest in a cast feels intuitive. But regional burning pain out of proportion, allodynia, sweating, vasomotor and trophic changes and patchy demineralization are complex regional pain syndrome. Immobilization worsens it. Treatment is physical and occupational therapy with exercise, plus NSAIDs or antineuropathic drugs.",
    steps: [
      "CRPS is triggered by trauma such as fracture or surgery.",
      "She has regional, non-dermatomal burning pain with allodynia.",
      "Edema, abnormal sweating, color and temperature change and trophic skin and nail changes follow.",
      "Patchy demineralization supports CRPS; treat with therapy and neuropathic medication.",
    ],
    reason: "CRPS is triggered by trauma or surgery and causes severe regional (not dermatomal) burning pain, edema, abnormal sweating, vasomotor and temperature changes, and trophic skin, hair and nail changes. Diagnosis is mainly clinical; x-ray may show patchy demineralization and bone scan increased uptake. Management is physical and occupational therapy and exercise, plus NSAIDs or antineuropathic drugs such as pregabalin or TCAs.",
    clue: "Burning regional pain with sweating and trophic changes after a cast.",
    noise: [
      "The healed fracture rules out a mechanical cause of pain.",
      "Normal pulses and refill exclude vascular compromise.",
    ],
    take: "CRPS: mobilize with physical/occupational therapy plus neuropathic drugs, never more immobilization.",
  },
];
