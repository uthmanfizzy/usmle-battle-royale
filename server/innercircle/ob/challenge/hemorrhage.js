'use strict';

module.exports = [
  {
    c: "selecting-a-second-uterotonic",
    topic: "Selecting a second uterotonic",
    kind: "exception",
    page: 454,
    exp: "p064_0",
    stem: "A patient develops heavy bleeding after vaginal delivery of a large infant. The uterus is enlarged and soft, the placenta is intact and examination shows no major tear. The hemorrhage team has begun massage, oxytocin, resuscitation and other indicated measures. Additional uterotonic therapy is being considered because the uterus repeatedly relaxes. She has a history of severe asthma requiring recent hospital treatment, normal blood pressure and no known cardiac disease. The clinician reviews medications that may be used during the response. Which agent should specifically be avoided because it can provoke bronchospasm?",
    options: [
      "Carboprost",
      "Methylergonovine",
      "Misoprostol",
      "Oxytocin",
      "Tranexamic acid"
    ],
    why: [
      "This is considered for atony when hypertension and other contraindications are absent.",
      "This is used for uterine contraction in appropriate hemorrhage protocols.",
      "This is first-line uterotonic treatment for atony.",
      "This is used as an early antifibrinolytic adjunct for postpartum hemorrhage."
    ],
    steps: [
      "Identify persistent atony.",
      "Review comorbidities before additional medication.",
      "Match bronchoconstriction to the prostaglandin analogue."
    ],
    noise: [
      "The large infant explains overdistension but does not decide which medication is unsafe."
    ],
    near: 1,
    closest: "Methylergonovine is limited particularly by hypertension rather than the specific respiratory risk described.",
    clue: "Severe asthma is the distinguishing medical history.",
    reason: "This prostaglandin F2 alpha analogue contracts bronchial smooth muscle as well as the uterus. Significant asthma makes it a poor choice.",
    take: "Check asthma and hypertension before selecting a second uterotonic."
  },
  {
    c: "bleeding-despite-contraction",
    topic: "Bleeding despite contraction",
    kind: "next-step",
    page: 454,
    exp: "p064_1",
    stem: "A patient delivers rapidly with vacuum assistance after a prolonged second stage. The placenta appears complete. Initially the fundus is soft and bleeding is brisk. After bimanual massage and oxytocin the fundus becomes firmly contracted and remains so, but a continuous stream of bright blood persists. The bladder is empty and no external swelling is seen. Platelet count and coagulation studies are normal. Two large intravenous lines are in place and the hemorrhage response continues. The trainee assumes that the original mechanism must still be responsible. Which focused action is most likely to identify the remaining source?",
    options: [
      "Inspect the cervix and vaginal walls",
      "Escalate uterotonics as the only intervention",
      "Remove an assumed retained placental fragment",
      "Replace an inverted uterine fundus",
      "Treat isolated clotting factor deficiency"
    ],
    why: [
      "Additional uterotonics are considered when the fundus remains boggy.",
      "Removal is indicated when retained tissue is identified or strongly suspected.",
      "This is needed when the fundus has inverted through the cervix.",
      "Directed replacement is appropriate when coagulopathy contributes to bleeding."
    ],
    steps: [
      "Reassess the response to massage.",
      "Confirm that tone is now adequate.",
      "Look for a second source after operative delivery."
    ],
    noise: [
      "The previously soft uterus explains early loss but does not explain the current examination."
    ],
    near: 1,
    closest: "More uterotonic treatment alone is unlikely to control a lacerated vessel.",
    clue: "Brisk bleeding persists with a firm uterus and complete placenta.",
    reason: "Trauma can coexist with initial atony. Persistent focal bleeding despite restored tone warrants visualization and repair of genital tract injury.",
    take: "Revisit the cause when the response changes the examination."
  }
];
