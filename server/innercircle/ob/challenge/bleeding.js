'use strict';

module.exports = [
  {
    c: "whose-blood-is-being-lost",
    topic: "Whose blood is being lost?",
    kind: "diagnosis",
    page: 441,
    exp: "p051_0",
    stem: "A patient at term had a low-lying placenta at the anatomy scan. Follow-up imaging showed that the placental edge had moved away from the internal os, although an accessory lobe was documented. During spontaneous labor a gush of clear fluid is followed immediately by vaginal bleeding and a fall in fetal heart rate from 145 to 70/min. The mother has no new abdominal pain, the uterus relaxes normally and her pulse and blood pressure remain stable. Examination reveals no palpable cord and the head has not moved upward. As emergency delivery is arranged, which event best explains the disproportion between fetal and maternal findings?",
    options: [
      "Rupture of exposed fetal vessels",
      "Maternal bleeding from placenta previa",
      "Concealed placental abruption",
      "Rupture through a uterine scar",
      "Bleeding from cervical ectropion"
    ],
    why: [
      "This fits painless bleeding with placental tissue over the cervical opening.",
      "This typically causes sustained tenderness or uterine hypertonus.",
      "This is suspected with a scar history, abrupt pain and loss of station.",
      "This fits light contact bleeding without abrupt fetal compromise."
    ],
    steps: [
      "Relate bleeding to membrane rupture.",
      "Compare maternal and fetal stability.",
      "Trace the vessels supplying the accessory lobe."
    ],
    noise: [
      "The resolved low placental edge does not establish a safe course for connecting vessels."
    ],
    near: 1,
    closest: "Previa usually causes maternal bleeding from placental tissue covering the os rather than sudden fetal volume loss.",
    clue: "An accessory lobe and immediate fetal collapse follow membrane rupture.",
    reason: "Vessels between placental lobes can cross the os even after the placental edge moves away. Membrane rupture may tear them and abruptly deplete fetal volume.",
    take: "Identify which circulation is threatened when bleeding begins."
  },
  {
    c: "a-change-in-station",
    topic: "A change in station",
    kind: "priority",
    page: 441,
    exp: "p051_1",
    img: "q_rupture_fhr",
    alt: "Fetal heart rate tracing with a normal baseline that falls abruptly to about 80/min, above a contraction channel in which the contractions become progressively weaker and then disappear.",
    stem: "A patient with one previous low transverse cesarean is attempting vaginal birth in a hospital with immediate surgical capability. Progress had been steady and the fetal head was at plus one station. She suddenly reports continuous pain between contractions despite an epidural. The tracing changes as shown. The head is now at minus two station, fetal parts are unusually easy to palpate abdominally and the patient's pulse rises to 125/min. There is little visible vaginal blood. The team has stopped uterine stimulation, called for emergency assistance and begun resuscitation. Which intervention should proceed without waiting for further diagnostic testing?",
    options: [
      "Emergency laparotomy and delivery",
      "Obtain formal imaging before intervention",
      "Attempt vacuum-assisted vaginal delivery",
      "Begin a therapeutic amnioinfusion",
      "Restart oxytocin after a short pause"
    ],
    why: [
      "Imaging helps when a stable patient has an uncertain nonemergent scar finding.",
      "This typically requires an engaged head and complete dilation with other prerequisites met.",
      "This is considered for selected recurrent variable decelerations with an intact uterus.",
      "This may be considered after reversible overstimulation resolves and rupture is excluded."
    ],
    steps: [
      "Recognize the abrupt tracing change.",
      "Compare fetal station before and after pain.",
      "Move directly to operative management."
    ],
    noise: [
      "Minimal vaginal bleeding does not exclude significant intraperitoneal blood loss."
    ],
    near: 1,
    closest: "Imaging would delay definitive treatment when the clinical picture already supports rupture.",
    clue: "A scarred uterus, persistent slowing and recession of the head occur together.",
    reason: "Suspected full-thickness uterine rupture threatens fetal perfusion and maternal circulation. Surgical delivery and control of hemorrhage are time critical.",
    take: "Do not delay surgery for imaging when rupture is strongly suspected."
  }
];
