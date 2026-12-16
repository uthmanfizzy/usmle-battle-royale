'use strict';

module.exports = [
  {
    c: "delivery-stops-at-the-shoulders",
    topic: "Delivery stops at the shoulders",
    kind: "sequence",
    page: 438,
    exp: "p048_1",
    stem: "A term patient with gestational diabetes has been pushing for ninety minutes. The fetal head delivers and the mouth and nose are visible, but the head then retracts tightly against the perineum. Gentle axial traction with the next maternal effort fails to deliver the shoulders. There is no constricting nuchal cord. The team announces the emergency, calls for additional personnel, notes the time and asks the patient to pause pushing. The delivery bed has been prepared and two assistants are available. Which coordinated maneuver is generally the first mechanical attempt to relieve this obstruction?",
    options: [
      "McRoberts positioning with suprapubic pressure",
      "Immediate delivery of the posterior arm",
      "External cephalic version",
      "Operative vaginal extraction of the head",
      "An isolated episiotomy as definitive treatment"
    ],
    why: [
      "This is appropriate when initial maneuvers fail or circumstances favour internal relief.",
      "This is considered for selected breech fetuses before delivery.",
      "This is used for selected second-stage problems before the head is born.",
      "An incision may be needed for access to internal maneuvers but cannot free bone by itself."
    ],
    steps: [
      "Identify impaction after head delivery.",
      "Reposition the maternal hips.",
      "Apply directed suprapubic pressure with prompt reassessment."
    ],
    noise: [
      "The duration of pushing is less informative than the failure of shoulder delivery."
    ],
    near: 1,
    closest: "Posterior arm delivery is an important subsequent option if initial external maneuvers fail.",
    clue: "The head retracts and the trunk does not follow gentle traction.",
    reason: "Hyperflexing the hips changes pelvic mechanics while pressure above the pubis helps adduct and dislodge the anterior shoulder.",
    take: "Use a coordinated emergency sequence and avoid fundal pressure."
  },
  {
    c: "prolonged-leakage-and-new-fever",
    topic: "Prolonged leakage and new fever",
    kind: "escalation",
    page: 444,
    exp: "p054_1",
    stem: "A patient at 31 weeks and four days was admitted two days ago after sterile speculum examination confirmed ruptured membranes. She initially had reassuring fetal assessment without contractions or fever and began expectant care. Today her temperature is 39.2°C, pulse is 118/min and the uterus is tender between contractions. Fluid at the os is now purulent. The fetal baseline is 175/min with moderate variability. The fetus is cephalic and there is no independent indication for cesarean delivery. Her family asks whether pregnancy can be prolonged another week to improve lung maturity. Which change in management is warranted?",
    options: [
      "Start treatment antibiotics and proceed toward delivery",
      "Continue expectant care with latency antibiotics alone",
      "Delay delivery to complete an additional steroid course",
      "Use tocolysis to suppress the developing contractions",
      "Perform cesarean solely because of the infection"
    ],
    why: [
      "This fits selected stable preterm patients without infection or other delivery indications.",
      "Steroids are considered when preterm birth is likely and an indicated birth will not be delayed.",
      "This may be considered in selected preterm labor without infection or another delivery indication.",
      "Cesarean delivery is appropriate when there is a separate obstetric indication."
    ],
    steps: [
      "Compare new signs with the stable admission.",
      "Recognize infection.",
      "Reassess the balance between prematurity and ongoing exposure."
    ],
    noise: [
      "Moderate variability does not exclude a clinically important infection."
    ],
    near: 1,
    closest: "Latency treatment is intended for patients without evidence of established infection.",
    clue: "High fever, uterine tenderness and purulent fluid now accompany rupture.",
    reason: "Suspected intraamniotic infection ends expectant management. Give appropriate broad-spectrum antibiotics and move toward delivery with route based on obstetric indications.",
    take: "Do not postpone indicated delivery solely to complete fetal maturation therapy."
  }
];
