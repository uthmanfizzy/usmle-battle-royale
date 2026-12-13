'use strict';

module.exports = [
  {
    c: "an-institutional-outbreak",
    topic: "An institutional outbreak",
    kind: "prevention",
    page: 763,
    exp: "p041_1",
    stem: "Three residents of a long-term care facility develop intense nighttime itching of the finger webs and wrists. A fourth resident who needs assistance with dressing has thick scale across both palms and nails but reports little itching. Microscopy from the crusts confirms a heavy mite burden. Two staff members who provide direct care have recently developed papules. Several exposed contacts remain asymptomatic despite providing daily hands-on care. In addition to specialist treatment of the heavily affected resident, which response best reduces ongoing transmission and repeated infestation across this setting?",
    options: [
      "Use contact precautions and coordinate treatment of exposed contacts",
      "Treat only those with visible papules",
      "Rely on laundering bedding without treating people",
      "Prescribe topical corticosteroids alone for all contacts",
      "Limit evaluation to scalp hair and combs"
    ],
    why: [
      "Symptom-directed treatment alone fits some noncontagious bite reactions after their source is removed.",
      "Laundering helps as an adjunct but cannot clear established infestation on skin.",
      "These help residual inflammatory itch after effective treatment when appropriate.",
      "This fits a suspected outbreak of head lice."
    ],
    steps: [
      "Identify the high-burden source.",
      "Include exposed individuals before symptoms appear.",
      "Coordinate precautions and treatment across the facility."
    ],
    noise: [
      "Minimal itching in the index patient does not imply low transmission risk."
    ],
    near: 1,
    closest: "Waiting for itch overlooks the asymptomatic interval after exposure.",
    clue: "Caregivers and residents share close physical contact with a confirmed heavily infested patient.",
    reason: "Crusted scabies carries a large mite burden. Outbreak control includes appropriate isolation measures, coordinated treatment of contacts and management of recently used clothing and bedding with infection-control input.",
    take: "Address the network of exposure as well as individual symptoms."
  },
  {
    c: "itching-after-a-successful-course",
    topic: "Itching after a successful course",
    kind: "interpretation",
    page: 763,
    exp: "p041_1",
    stem: "A student treated for confirmed scabies returns nine days after completing the prescribed course. All close household contacts were treated at the same time and the household followed instructions for clothing and bedding. The patient still itches at night but reports steady improvement. Examination reveals fading excoriations and dry areas where the original papules were located. There are no new burrows or fresh papules and the roommates report improvement as well. The student has begun applying several harsh cleansers daily in an effort to remove remaining mites. Which explanation best fits the current course?",
    options: [
      "Persistent inflammatory itch after treatment",
      "Immediate reinfestation from an untreated household member",
      "Development of a high-burden crusted variant",
      "A new bacterial infection of excoriations",
      "A new infestation confined to the scalp"
    ],
    why: [
      "This is suspected when exposed contacts remain untreated and fresh lesions appear.",
      "This typically shows extensive hyperkeratotic plaques with numerous mites.",
      "This fits increasing tenderness, purulence or spreading redness.",
      "This fits scalp-predominant itching with demonstrable lice."
    ],
    steps: [
      "Check treatment and contact history.",
      "Distinguish old marks from new burrows.",
      "Assess whether symptoms are improving."
    ],
    noise: [
      "Harsh cleansers can worsen dryness and itch without indicating live mites."
    ],
    near: 1,
    closest: "Renewed infestation is less likely without untreated contacts, fresh lesions or increasing symptoms.",
    clue: "There is residual itch but no evidence of new tunneling.",
    reason: "Hypersensitivity can persist for several weeks after successful treatment. Gentle skin care and reassessment if new lesions develop or symptoms persist are more appropriate than assuming immediate failure.",
    take: "Track new lesions and the direction of change after treatment."
  }
];
