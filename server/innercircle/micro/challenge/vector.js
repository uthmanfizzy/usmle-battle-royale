'use strict';

module.exports = [
  {
    c: "anemia-after-a-summer-trip",
    topic: "Anemia after a summer trip",
    kind: "interpretation",
    page: 1056,
    exp: "p29_0",
    stem: "A 62-year-old man returns from a summer stay on Martha's Vineyard. He reports recurrent chills, sweats and profound fatigue. He had a splenectomy after a road accident and takes no immunosuppressive medications. A clinician initially considered ehrlichiosis because platelets were 67,000/µL and aminotransferases were mildly elevated. Hemoglobin has since fallen by 4 g/dL, indirect bilirubin has risen and haptoglobin is undetectable. The antiglobulin test is negative. A smear shows small rings inside erythrocytes and rare cross-shaped arrangements of four organisms. He has never left the United States. Which interpretation is most accurate?",
    options: [
      "Babesiosis with impaired splenic clearance",
      "Ehrlichiosis with isolated marrow suppression",
      "Falciparum malaria acquired during international travel",
      "Warm autoimmune hemolysis",
      "Rocky Mountain spotted fever with vascular injury"
    ],
    why: [
      "Ehrlichiosis typically produces leukopenia and thrombocytopenia, but marrow suppression would not explain intraerythrocytic tetrads.",
      "This would fit a compatible travel history with ring forms and characteristic gametocytes rather than tetrads.",
      "This usually shows a positive direct antiglobulin test with spherocytes rather than organisms inside red cells.",
      "Spotted fever can cause thrombocytopenia but would not produce infected erythrocytes in groups of four."
    ],
    steps: [
      "Establish nonimmune intravascular hemolysis.",
      "Distinguish the rare tetrads from less specific individual ring forms.",
      "Account for the greater severity in a patient without a spleen."
    ],
    noise: [
      "Thrombocytopenia and modest transaminase elevations overlap with other tick-associated illnesses."
    ],
    near: 1,
    closest: "Ehrlichiosis can explain fever and cytopenias but fails to account for the specific smear finding.",
    clue: "Hemolysis and intraerythrocytic tetrads occur after travel in New England.",
    reason: "Babesia infects erythrocytes and can produce a Maltese cross configuration. The spleen normally assists clearance of affected cells, so asplenia increases the risk of severe disease.",
    take: "Use the cell containing the organism and the type of cytopenia to distinguish tick-associated illnesses."
  },
  {
    c: "a-changing-rash-and-early-uncertainty",
    topic: "A changing rash and early uncertainty",
    kind: "priority",
    page: 1045,
    exp: "p18_0",
    stem: "A 7-year-old in the southeastern United States develops fever, severe headache, nausea and abdominal pain after a family camping trip. On day 2 there was no rash and he was thought to have viral gastroenteritis. On day 4 he remains febrile and appears increasingly ill. A few pale macules on the wrists and ankles are spreading centrally, and some are becoming petechial. Platelets have fallen, sodium is 128 mmol/L and aminotransferases are elevated. The parents do not remember a tick bite. An early antibody test is negative. Which action should take priority alongside urgent evaluation for other causes of febrile petechiae?",
    options: [
      "Begin empiric doxycycline now",
      "Wait for a positive convalescent antibody test",
      "Use supportive care alone until a tick bite is verified",
      "Exclude this diagnosis because of the child's age",
      "Treat only for an allergic rash with an antihistamine"
    ],
    why: [
      "Paired samples can help confirm a prior illness after recovery, but a delayed result cannot safely guide initial treatment.",
      "Supportive treatment alone would fit a stable, improving uncomplicated viral illness rather than progressive systemic disease.",
      "Age may affect selection of some drugs, but doxycycline is recommended for suspected RMSF in children.",
      "An antihistamine helps pruritic urticaria without systemic deterioration or falling platelets."
    ],
    steps: [
      "Recognize that systemic symptoms preceded the rash.",
      "Use the distal distribution, falling platelets and exposure setting to assess risk.",
      "Do not wait for seroconversion in a time-sensitive illness."
    ],
    noise: [
      "A forgotten bite and an initially normal skin examination can falsely lower suspicion."
    ],
    near: 1,
    closest: "Early serology can be negative while disease is progressing, so waiting may expose the patient to serious complications.",
    clue: "A peripheral eruption evolves during a progressive systemic febrile illness.",
    reason: "Suspected Rocky Mountain spotted fever warrants prompt doxycycline regardless of age. The clinical pattern drives early treatment while clinicians also assess other serious causes.",
    take: "Absence of an early rash or positive antibody result should not delay treatment of a strongly suspected case."
  }
];
