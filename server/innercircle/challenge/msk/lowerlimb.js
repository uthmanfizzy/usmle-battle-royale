'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Hip, Knee, Ankle & Foot (notes pp. 651-663).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "knee-dislocation-vascular", topic: "Knee dislocation", page: 654, kind: "priority",
    stem: "A 31-year-old man crashed his dirt bike into a tree. His left knee was grossly deformed at the scene and was reduced by paramedics. In the emergency department the knee is swollen and very lax in all directions. The left foot is warm and pink. The dorsalis pedis pulse is palpable but feels weaker than on the right, and capillary refill is 2 seconds. Sensation and toe movement are intact. He also has a painful left wrist and a scalp laceration. He is alert and hemodynamically stable.\nKnee x-ray: reduced joint; small avulsion fragment off the fibular head.\nAnkle-brachial index: left 0.78, right 1.05.\nThe orthopedic resident suggests booking MRI for the ligaments tomorrow.",
    options: ["CT angiography of the left leg now", "MRI of the knee tomorrow", "Splint and discharge", "Wrist x-ray and close the scalp first", "Repeat pulse check in 24 hours"],
    why: [
      "MRI would be the next step for ligament planning once vascular injury is excluded.",
      "Discharge would be unsafe after knee dislocation with an abnormal ABI.",
      "The wrist and scalp would be dealt with after a limb-threatening vascular problem.",
      "Observation alone would be reserved for a normal ABI and pulses; delay risks amputation.",
    ],
    near: 1,
    closest: "A multiligament knee injury clearly needs MRI, and his foot is warm and pink, so ligament imaging feels like the next step. But popliteal artery injury is the most feared complication of knee dislocation, and an ABI below 0.9 after a dislocation demands arterial imaging now. A palpable pulse does not exclude an intimal tear.",
    steps: [
      "A grossly deformed, globally lax knee means a reduced knee dislocation.",
      "Popliteal artery injury is the critical risk, even with a warm foot and palpable pulse.",
      "His ABI is 0.78 on the injured side, which is abnormal.",
      "Arterial imaging (CT angiography) comes before ligament imaging.",
    ],
    reason: "Injury to the popliteal artery is the most feared complication of knee dislocation, because ischemia can require above-knee amputation. After reduction, meticulous vascular assessment includes palpation of pulses, ABI and duplex ultrasound, with further imaging if abnormal.",
    clue: "ABI 0.78 after a reduced knee dislocation despite a warm foot.",
    noise: [
      "The fibular head avulsion suggests ligament and peroneal injury but is not the priority.",
      "The wrist and scalp injuries distract from the limb-threatening problem.",
    ],
    take: "Knee dislocation with ABI <0.9: arterial imaging now; ligaments later.",
  },
  {
    c: "acl-vs-meniscus-timing", topic: "ACL injury", page: 657, kind: "interpretation",
    stem: "A 20-year-old soccer player was cutting to her left with her right foot planted when she felt a pop and her knee gave way. She could not continue. By the time she reached the emergency department 90 minutes later, the knee was tensely swollen. She has medial joint-line tenderness. Valgus stress is painful but stable. With the knee flexed 30 degrees, the tibia translates forward with a soft end point compared with the left. McMurray testing is limited by pain. She had a meniscal tear in the other knee 2 years ago that caused locking.\nKnee aspiration: 60 mL of grossly bloody fluid without fat droplets.\nX-ray: small fragment off the lateral tibial plateau.",
    options: ["Anterior cruciate ligament tear", "Isolated medial meniscal tear", "Medial collateral ligament tear", "Osteochondral fracture", "Patellar dislocation"],
    why: [
      "An isolated meniscal tear would swell slowly over hours to a day, with catching or locking.",
      "An MCL tear would open on valgus stress; her valgus test is stable.",
      "An osteochondral fracture would usually show fat droplets in the bloody aspirate.",
      "Patellar dislocation would be felt as the kneecap moving out, with medial patellar tenderness.",
    ],
    near: 1,
    closest: "Joint-line tenderness and her previous meniscal tear make a meniscal injury tempting. But a pivot with a pop, swelling within 2 hours, frank hemarthrosis and a positive Lachman with a lateral tibial plateau fragment are the ACL pattern. Meniscal tears cause slowly progressive or absent effusion.",
    steps: [
      "Pivoting on a planted foot with a pop is the ACL mechanism.",
      "Rapid swelling with a bloody aspirate means hemarthrosis.",
      "A positive Lachman test with a soft end point shows anterior laxity.",
      "The lateral tibial plateau fragment supports an ACL tear; MRI confirms.",
    ],
    reason: "ACL injury follows rapid deceleration or pivoting with the foot planted, causing sudden pain, a pop, significant effusion (hemarthrosis) and instability. Lachman and anterior drawer tests show anterior tibial laxity. X-rays are often normal, but an anterolateral tibial plateau fracture suggests ACL tear.",
    clue: "Pop with rapid hemarthrosis and a positive Lachman.",
    noise: [
      "Her history of meniscal tear in the other knee anchors toward that diagnosis.",
      "Joint-line tenderness can accompany ACL tears, which often have meniscal injury too.",
    ],
    take: "Pop + hemarthrosis within hours + Lachman: ACL; slow effusion: meniscus.",
  },
  {
    c: "baker-rupture-vs-dvt", topic: "Popliteal cyst", page: 659, kind: "diagnosis",
    stem: "A 69-year-old woman with long-standing knee osteoarthritis felt a sudden tearing pain in her right calf while gardening this morning. The calf is now swollen, warm and tender, especially over the medial gastrocnemius. A crescent-shaped bruise has appeared just below the medial malleolus. She had noticed a soft lump behind that knee that went away when she bent it. She flew home from a holiday 2 weeks ago. She takes no hormone therapy. Calf circumference is 3 cm larger on the right. She is afebrile.\nD-dimer: 780 ng/mL (raised).\nVenous duplex: no deep vein thrombosis; a collapsed fluid collection tracking from the popliteal fossa into the calf.",
    options: ["Ruptured popliteal cyst", "Deep vein thrombosis", "Medial gastrocnemius tear", "Achilles tendon rupture", "Calf cellulitis"],
    why: [
      "DVT would be likely if duplex showed thrombus; here the veins are clear.",
      "A gastrocnemius tear would be suspected in an athlete without the prior popliteal lump or fluid track.",
      "Achilles rupture would give a gap above the heel and a positive Thompson test.",
      "Cellulitis would cause spreading skin erythema, often with fever, without a bruise at the malleolus.",
    ],
    near: 1,
    closest: "A swollen, tender calf after a long flight with a raised D-dimer screams DVT. But duplex shows no thrombus and a fluid collection tracking from the popliteal fossa, she had a flexion-dependent popliteal lump, and the crescent bruise at the malleolus is the classic sign of a ruptured Baker cyst.",
    steps: [
      "She has knee OA, a risk factor for a popliteal cyst, and had a lump that shrank with flexion.",
      "Sudden calf pain and swelling followed exertion.",
      "A crescent bruise at the medial malleolus is a sign of rupture with tracking blood and fluid.",
      "Duplex excludes DVT and shows the ruptured cyst.",
    ],
    reason: "A popliteal (Baker) cyst is joint fluid extruded into the semimembranosus-gastrocnemius bursa, associated with OA, RA and meniscal tear. Rupture causes acute calf pain, warmth, erythema and ecchymosis and may resemble DVT.",
    clue: "Crescent bruise at the malleolus with a prior flexion-dependent popliteal lump.",
    noise: [
      "The recent flight and raised D-dimer push toward DVT, which duplex excluded.",
      "Gardening suggests a muscle strain but there is a clear prior cyst.",
    ],
    take: "Calf pain + crescent malleolar bruise + negative duplex in knee OA: ruptured Baker cyst.",
  },
  {
    c: "achilles-fq-rupture", topic: "Achilles tendon rupture", page: 662, kind: "complication",
    stem: "A 64-year-old man is seen in clinic 3 days after finishing a 10-day course of levofloxacin for pneumonia. He also took prednisone for 5 days for a COPD flare during the same illness. Yesterday, stepping up a curb, he felt as if he had been kicked in the back of the left ankle. He can walk flat-footed with a limp but cannot rise onto his toes on the left. There is a palpable gap 4 cm above the heel. Lying prone with his feet over the end of the table, squeezing the left calf produces no plantar flexion. He has gout and takes allopurinol.\nUric acid: 6.1 mg/dL.\nAnkle x-ray: no fracture.\nHe asks whether the antibiotic could have anything to do with it.",
    options: ["Achilles tendon rupture", "Gout flare of the ankle", "Medial gastrocnemius tear", "Ankle sprain from the curb", "Calcaneal stress fracture"],
    why: [
      "A gout flare would cause a red, hot joint and would not abolish plantar flexion on calf squeeze.",
      "A gastrocnemius tear would hurt in the upper calf with an intact Thompson test.",
      "A sprain would cause lateral ligament tenderness with normal calf-squeeze plantar flexion.",
      "A stress fracture would cause pain on calcaneal squeeze after repetitive loading.",
    ],
    near: 2,
    closest: "A sudden pop in the calf after stepping up sounds like a gastrocnemius ('tennis leg') tear. But the gap is 4 cm above the heel, he cannot toe-walk and the Thompson test is positive, which mean a complete Achilles rupture. Fluoroquinolones and glucocorticoids are recognized risk factors, and he had both.",
    steps: [
      "He recently took a fluoroquinolone and a glucocorticoid, both tendon-weakening drugs.",
      "He felt a kick to the back of the ankle with a palpable gap above the heel.",
      "He cannot rise onto his toes, and the Thompson test is positive.",
      "This is a drug-associated Achilles rupture.",
    ],
    reason: "Achilles tendinopathy and rupture are associated with fluoroquinolones and glucocorticoids. Rupture causes a popping sensation and acute pain, impaired toe-walking and a positive Thompson test (no plantar flexion on calf squeeze).",
    clue: "Positive Thompson test days after levofloxacin and prednisone.",
    noise: [
      "His gout history tempts a crystal explanation.",
      "Stepping up a curb sounds like a minor sprain mechanism.",
    ],
    take: "Fluoroquinolone (+ steroid) then a pop with positive Thompson: Achilles rupture.",
  },
  {
    c: "ottawa-negative", topic: "Ottawa ankle rules", page: 661, kind: "next-step",
    stem: "A 27-year-old woman rolled her left ankle inward while running for a bus 2 hours ago. She heard a crack and is worried it is broken. She limped into the department unaided, taking several steps on each foot. There is moderate swelling and tenderness anterior and inferior to the lateral malleolus. The posterior edge and tip of both malleoli are not tender, nor are the navicular or the base of the fifth metatarsal. Anterior drawer of the ankle is mildly lax compared with the right. She is a keen netball player with a tournament in 3 weeks and asks for an x-ray to be sure.\nShe takes an oral contraceptive and no other medicines.",
    options: ["Soft brace and early range-of-motion therapy", "Ankle x-ray series (three views) today", "MRI of the ankle ligaments", "Below-knee cast for 6 weeks with crutches", "CT of the ankle"],
    why: [
      "An x-ray would be indicated if she had bony tenderness at the malleolar tips or posterior edges or could not take 4 steps.",
      "MRI would be considered later for persistent instability after rehabilitation.",
      "Casting would be used for certain fractures, and it delays recovery of a sprain.",
      "CT would be used to define complex fractures, not to screen a sprain.",
    ],
    near: 1,
    closest: "She heard a crack and is asking for an x-ray, so imaging feels reassuring. But the Ottawa rules are negative: no posterior malleolar edge or tip tenderness, no navicular or fifth metatarsal tenderness, and she can bear weight for four steps. A clinically significant fracture is very unlikely, so she needs functional treatment for a lateral sprain.",
    steps: [
      "This is an inversion injury of the lateral ankle, the commonest sprain mechanism.",
      "Apply the Ottawa rules: no malleolar edge or tip tenderness and she walked four steps.",
      "No midfoot tenderness either, so no foot x-ray is needed.",
      "Treat the sprain with a soft brace and early range-of-motion therapy.",
    ],
    reason: "The most important step in ankle injuries is deciding whether imaging is needed to rule out a significant fracture. An ankle x-ray is needed only with malleolar pain and bony tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for 4 steps.",
    clue: "Tenderness only over the lateral ligaments and able to walk 4 steps.",
    noise: [
      "Hearing a crack does not change the Ottawa rules.",
      "The upcoming tournament and her wish for an x-ray are not indications for imaging.",
    ],
    take: "Ottawa negative: no x-ray; brace and early motion.",
  },
];
