'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Gout & Bursitis (notes pp. 636-637, 689-690).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "gout-on-crystals-septic", topic: "Gout and septic arthritis", page: 636, kind: "interpretation",
    stem: "A 66-year-old man with tophaceous gout and type 2 diabetes has 4 days of increasing pain and swelling of the left knee. It began as a dull ache and has worsened each day; he now has rigors. He had a flare in the same knee 6 months ago that settled with naproxen in 2 days. He received an intra-articular steroid injection in that knee 3 weeks ago. Temperature is 38.8 C (101.8 F), pulse 108/min. The knee is hot, red and very tender with a large effusion.\nWBC: 16,200/mm3. CRP: 210 mg/L. Uric acid: 9.8 mg/dL.\nSynovial fluid: opaque; 88,000 cells/mm3, 94% neutrophils; needle-shaped negatively birefringent crystals present; Gram stain negative.",
    options: ["Septic arthritis despite the crystals", "Acute gout flare alone", "Pseudogout (calcium pyrophosphate) flare", "Steroid-induced crystal synovitis", "Reactive arthritis"],
    why: [
      "A gout flare alone would peak within 12-24 hours and rarely cause rigors with this many neutrophils.",
      "Pseudogout would show rhomboid, positively birefringent crystals.",
      "Post-injection crystal synovitis would flare within a day or two of the injection, not 3 weeks later with fever.",
      "Reactive arthritis would follow urethritis or diarrhea and is typically afebrile with lower counts.",
    ],
    near: 1,
    closest: "Urate crystals are seen and he has a gout history, so a flare is the obvious label. But crystals can be present between attacks and do not exclude infection. Progressive worsening over days, rigors, fever, a recent joint injection and 88,000 cells with 94% neutrophils point to septic arthritis, which needs antibiotics pending culture.",
    steps: [
      "He has risk factors for septic arthritis: gout, diabetes and a recent intra-articular injection.",
      "The course is a progressive worsening over days with rigors, unlike an abrupt gout flare.",
      "Fluid has 88,000 cells with 94% neutrophils, in the septic range.",
      "Crystals do not exclude infection, so treat as septic arthritis pending culture.",
    ],
    reason: "Underlying joint disease (gout, OA, RA) and intra-articular steroid injection increase the risk of septic arthritis. In crystal arthritis, crystals can be present in fluid between attacks, so their presence does not rule out infection. Septic arthritis worsens over a few days; gout over 12-24 hours.",
    clue: "Days of progressive worsening with rigors and 88,000 neutrophil-rich cells despite urate crystals.",
    noise: [
      "The raised uric acid supports gout but says nothing about infection.",
      "His previous quick response to naproxen tempts a repeat of the same plan.",
    ],
    take: "Crystals in the fluid do not exclude sepsis: treat a febrile, progressive, high-count joint as septic.",
  },
  {
    c: "gout-ckd-mono", topic: "Acute gout", page: 636, kind: "exception",
    stem: "A 74-year-old woman with stage 4 chronic kidney disease (eGFR 21 mL/min), heart failure and atrial fibrillation on apixaban wakes with severe pain and swelling of the right wrist. She had a similar attack in her ankle last year that her previous doctor treated with colchicine, after which she developed diarrhea and weakness. She is afebrile. The wrist is red, warm and swollen; no other joints are involved.\nCreatinine: 2.4 mg/dL. Potassium: 5.1 mEq/L.\nWrist aspirate: 22,000 cells/mm3, needle-shaped negatively birefringent crystals, Gram stain negative.\nThe resident suggests indomethacin because it worked for a patient yesterday.",
    options: ["Intra-articular glucocorticoid injection", "Indomethacin 50 mg three times daily", "Colchicine 1.2 mg then 0.6 mg", "Start allopurinol 300 mg today", "Oral prednisone 40 mg daily plus naproxen 500 mg"],
    why: [
      "Indomethacin would be first-line with normal kidneys, but NSAIDs are contraindicated in renal failure and worsen heart failure.",
      "Colchicine would be used with normal renal clearance; it accumulates in CKD, as her previous toxicity showed.",
      "Allopurinol would be started for long-term urate lowering, not to treat an acute flare.",
      "An NSAID added to steroids would still harm her kidneys and heart.",
    ],
    near: 1,
    closest: "NSAIDs are a standard first-line flare therapy, and the resident's suggestion is what most patients would get. But NSAIDs and colchicine are contraindicated in renal failure. With a single joint involved, glucocorticoid injected into the joint treats the flare without systemic risk.",
    steps: [
      "Crystal-proven gout flare in one joint with a negative Gram stain.",
      "Her eGFR of 21 and heart failure rule out NSAIDs.",
      "Colchicine accumulates in CKD; she already had toxicity.",
      "Monoarticular flare in renal failure: inject glucocorticoid into the joint.",
    ],
    reason: "NSAIDs and colchicine are first-line for acute gout but are contraindicated in renal failure. Corticosteroids are used instead: injected locally for monoarticular arthritis or orally for multiple joints.",
    clue: "Monoarticular crystal-proven flare with eGFR 21 and prior colchicine toxicity.",
    noise: [
      "Apixaban does not prevent a joint injection; the bleeding risk is small.",
      "The resident's anecdote about indomethacin is irrelevant to her kidneys.",
    ],
    take: "Gout flare + renal failure, one joint: intra-articular steroid.",
  },
  {
    c: "gout-thiazide-switch", topic: "Gout risk factors", page: 636, kind: "prevention",
    stem: "A 55-year-old man is seen after his third gout flare in 9 months, now settled. He has hypertension treated with hydrochlorothiazide 25 mg and lisinopril 20 mg, and takes aspirin 81 mg after a coronary stent 2 years ago. He drinks two beers on weekends, eats red meat a few times a week and has cut out sugary sodas. BMI is 29 kg/m2. Blood pressure is 134/82 mm Hg. He asks whether he can stop his aspirin because he read that it causes gout.\nCreatinine: 1.0 mg/dL. Uric acid: 8.9 mg/dL.\nLipids: LDL 72 mg/dL on atorvastatin.\nHbA1c: 5.8%.\nUrinalysis: normal; no hematuria or crystals.\nHe wants a plan that keeps his heart safe and stops the attacks.",
    options: ["Replace hydrochlorothiazide with losartan", "Stop the low-dose aspirin", "Add furosemide for blood pressure", "Stop lisinopril and double the hydrochlorothiazide", "No change; diet advice alone"],
    why: [
      "Stopping aspirin would be considered only if the stent indication had lapsed; its cardiac benefit outweighs the small urate effect.",
      "Furosemide would also reduce urate excretion.",
      "More thiazide would raise urate further.",
      "Diet advice alone would be reasonable for a first flare, but he has recurrent attacks on a urate-raising drug.",
    ],
    near: 1,
    closest: "Low-dose aspirin does reduce urate excretion, and he asks to stop it. But it protects his coronary stent, whereas the thiazide is easily replaced. Losartan (or a calcium channel blocker) lowers uric acid and reduces flare risk while keeping his blood pressure controlled.",
    steps: [
      "He has recurrent gout and takes two urate-raising drugs: a thiazide and low-dose aspirin.",
      "Aspirin is needed for secondary prevention after a stent.",
      "The thiazide can be replaced without losing blood pressure control.",
      "Losartan lowers urate and is a good substitute.",
    ],
    reason: "Diuretics, low-dose aspirin, ACE inhibitors and cyclosporine reduce uric acid excretion. Losartan and calcium channel blockers lower uric acid and likely reduce the risk of attacks. Diuretics are avoided when possible in gout.",
    clue: "Recurrent gout on hydrochlorothiazide with a stent needing aspirin.",
    noise: [
      "His modest beer and meat intake contribute but are not the main lever.",
      "Normal HbA1c and lipids are irrelevant to the decision.",
    ],
    take: "Gout on a thiazide: swap to losartan (keep aspirin if needed for the heart).",
  },
  {
    c: "septic-bursa-not-joint", topic: "Septic bursitis", page: 689, kind: "next-step",
    stem: "A 51-year-old roofer has 3 days of a painful, red, hot swelling at the back of his right elbow. He scraped the elbow on shingles a week ago. Temperature is 38.1 C (100.6 F). There is a tense, fluctuant, tender swelling over the olecranon with surrounding erythema. He can fully flex, extend and rotate the elbow with only mild discomfort at the extremes. He had gout in his big toe 3 years ago and takes no regular medicines.\nWBC: 12,900/mm3. CRP: 86 mg/L. Uric acid: 7.1 mg/dL.\nElbow x-ray: soft tissue swelling over the olecranon; no fracture, foreign body or joint effusion.\nThe emergency physician asks which procedure should be done first.",
    options: ["Aspirate the bursa for Gram stain, culture and crystals", "Aspirate the elbow joint", "Inject the bursa with triamcinolone", "Start colchicine and naproxen for a presumed gout flare of the bursa", "Surgical bursectomy tonight"],
    why: [
      "Joint aspiration would be used if motion were painful with an effusion; his joint moves freely and the swelling is superficial.",
      "Steroid injection would be considered for noninfectious bursitis, and is dangerous before infection is excluded.",
      "Colchicine would be used if crystals were confirmed without infection; his scrape, fever and erythema raise sepsis first.",
      "Excision would be reserved for refractory or recurrent septic bursitis after drainage and antibiotics.",
    ],
    near: 3,
    closest: "His past gout makes a crystal bursitis tempting, and gout does cause olecranon bursitis. But a recent abrasion, fever, erythema and warmth suggest septic bursitis. The bursa, not the joint, is the problem (full painless range, no effusion), and diagnostic aspiration of bursal fluid decides between infection and crystals.",
    steps: [
      "The swelling is over the olecranon and the elbow moves freely, so the joint is spared.",
      "A recent skin break, fever, erythema and warmth raise concern for septic bursitis.",
      "Gout is possible, but infection must be excluded first.",
      "Aspirate the bursa for Gram stain, culture and crystals before choosing therapy.",
    ],
    reason: "Septic bursitis follows cellulitis, abrasions or penetrating trauma and presents with painful bursal swelling, erythema, warmth and often fever. Diagnostic aspiration of bursal fluid is done when infection is suspected; septic bursitis is treated with antistaphylococcal antibiotics and drainage.",
    clue: "Hot, red olecranon swelling with fever after an abrasion, joint motion preserved.",
    noise: [
      "The old toe gout and mildly raised urate tempt a crystal diagnosis.",
      "Being a roofer explains the abrasion, not a fracture; the x-ray is clear.",
    ],
    take: "Red, hot bursa with fever: aspirate the bursa (not the joint) before treating.",
  },
];
