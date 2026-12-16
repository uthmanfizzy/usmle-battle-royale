'use strict';

module.exports = [
  {
    c: "a-change-in-voice",
    topic: "A change in voice",
    kind: "priority",
    page: 729,
    exp: "p007_0",
    stem: "A 47-year-old with poorly controlled diabetes comes to the emergency department after three days of lower molar pain. He now has a muffled voice and cannot swallow his saliva. He sits leaning forward with his mouth partly open. There is firm bilateral swelling beneath the mandible, elevation of the floor of the mouth and posterior displacement of the tongue. Oxygen saturation is 97% on room air but his breathing is becoming noisier. A nearby outpatient dental clinic has offered to see him later this morning. Which action should take priority while emergency antimicrobial and surgical care are organized?",
    options: [
      "Activate an expert airway team immediately",
      "Obtain contrast CT before contacting specialists",
      "Arrange a routine dental extraction later today",
      "Perform an outpatient throat swab and await results",
      "Discharge with oral therapy and next-day review"
    ],
    why: [
      "This helps define the extent of deep infection once the airway is stable.",
      "This fits selected localized dental disease without airway signs.",
      "This helps assess uncomplicated pharyngitis when indicated.",
      "This is appropriate for selected mild superficial infections with safe swallowing."
    ],
    steps: [
      "Recognize the dental source.",
      "Identify floor-of-mouth swelling and poor secretion control.",
      "Protect the threatened airway."
    ],
    noise: [
      "Preserved oxygen saturation can precede abrupt deterioration."
    ],
    near: 1,
    closest: "A scan may map deep infection but transport can delay airway protection.",
    clue: "Drooling and progressive noisy breathing accompany tongue elevation.",
    reason: "A spreading submandibular infection can displace the tongue and obstruct airflow rapidly. Experienced airway assessment and protection take priority over transport for imaging.",
    take: "Treat airway compromise before completing anatomic assessment."
  },
  {
    c: "recurrent-painful-nodules",
    topic: "Recurrent painful nodules",
    kind: "diagnosis",
    page: 729,
    exp: "p007_1",
    stem: "A 29-year-old has been treated on five occasions for painful lumps beneath both arms and in the groin. Each course of treatment reduces drainage temporarily, but new tender areas appear beside old scars. A previous superficial swab grew mixed skin organisms. Examination shows deep nodules, paired open comedones and several openings connected beneath the skin. She has no fever, fluctuance or spreading erythema today. She smokes and reports that friction makes symptoms worse. A household contact recently had a single abscess. Which diagnosis best accounts for the distribution, chronicity and structural changes?",
    options: [
      "Hidradenitis suppurativa",
      "Recurrent bacterial furunculosis",
      "Candidal intertrigo",
      "Epidermal inclusion cyst",
      "Allergic contact dermatitis"
    ],
    why: [
      "This fits separate acute boils centered on individual follicles.",
      "This typically causes superficial confluent fold redness with satellite pustules.",
      "This fits a discrete persistent nodule with a central punctum.",
      "This causes a pruritic eczematous reaction matching an exposure pattern."
    ],
    steps: [
      "Map the involved folds.",
      "Establish recurrence over time.",
      "Identify tunnels and double-ended comedones."
    ],
    noise: [
      "A contact with an isolated abscess does not explain years of linked lesions."
    ],
    near: 1,
    closest: "Recurrent boils can scar but the patterned tunnels and paired comedones strongly favor a follicular inflammatory disease.",
    clue: "Several openings communicate beneath established scars.",
    reason: "Recurrent inflammation of follicles in intertriginous sites produces deep nodules, tunnels and scarring. Secondary microbial growth does not establish a simple recurrent infection.",
    take: "Look for chronic structural changes between acute flares."
  }
];
