'use strict';

module.exports = [
  {
    c: "pain-beyond-the-first-day",
    topic: "Pain beyond the first day",
    kind: "diagnosis",
    page: 348,
    exp: "p029_0",
    stem: "A 30-year-old has experienced painful periods since adolescence, initially controlled with an anti-inflammatory medication. During the past two years pain has begun several days before each period and now includes deep dyspareunia and pain on defecation during bleeding. She has been trying to conceive for sixteen months. Pregnancy testing is negative. Examination shows tenderness behind the cervix without uterine enlargement. An earlier scan documented a persistent ovarian cyst with uniform ground-glass echoes. Which additional lesion best explains her posterior pelvic symptoms as part of the same disease process?",
    options: [
      "Ectopic implants along the uterosacral ligaments",
      "Endometrial glands confined to the myometrium",
      "A solitary intracavitary polyp",
      "A benign cyst of the posterior vestibular gland",
      "Isolated inflammation of the cervical epithelium"
    ],
    why: [
      "This fits adenomyosis with a tender globular uterus and heavy flow.",
      "This typically causes spotting between periods.",
      "This causes localized superficial discomfort with a palpable vulvar lump.",
      "This fits contact bleeding and mucopurulent discharge."
    ],
    steps: [
      "Identify the ovarian lesion.",
      "Localize pain behind the cervix.",
      "Relate the cyclic symptoms to hormone-responsive implants."
    ],
    noise: [
      "An early response to anti-inflammatory treatment is possible in several causes of menstrual pain."
    ],
    near: 1,
    closest: "Disease confined to the uterine muscle does not explain the ovarian lesions and posterior nodules as well.",
    clue: "The symptoms involve intercourse and bowel movements specifically around menstruation.",
    reason: "The prior ovarian endometriomas and cycle-linked posterior pain suggest endometriosis involving posterior pelvic structures. Repeated inflammation may cause nodularity and adhesions.",
    take: "Use the distribution of symptoms to look beyond an ovarian cyst."
  },
  {
    c: "symptoms-without-a-well-interval",
    topic: "Symptoms without a well interval",
    kind: "interpretation",
    page: 323,
    exp: "p004_0",
    img: "q_mood_record",
    alt: "Low mood scores remain 3 to 4 out of 6 between periods and rise to 5 to 6 before bleeding in both cycles.",
    stem: "A patient describes feeling irritable, exhausted and tearful before nearly every period. She has missed work several times and believes she has a severe premenstrual syndrome. A clinician asks her to record mood, sleep, concentration, interest and energy every day over two cycles. The daily mood record is shown. Both cycles show significant low mood, impaired concentration and loss of interest throughout the month, with further deterioration during the week before bleeding. Symptoms do not become minimal in the week after menstruation. She has no history of elevated mood or stimulant use. What is the most appropriate interpretation of this pattern?",
    options: [
      "Possible premenstrual worsening of an ongoing mood disorder",
      "Premenstrual dysphoric disorder established by severity alone",
      "Uncomplicated premenstrual discomfort",
      "An isolated ovulatory pain syndrome",
      "A hypomanic episode recurring each month"
    ],
    why: [
      "This fits a qualifying cyclical symptom pattern with functional impairment and postmenstrual remission.",
      "This fits milder cyclical complaints without substantial impairment.",
      "This causes short episodes of midcycle pelvic discomfort.",
      "This would require a distinct period of elevated or irritable mood with increased energy and other qualifying symptoms."
    ],
    steps: [
      "Review the entire month.",
      "Check for recovery after menstruation.",
      "Assess persistent symptoms independently."
    ],
    noise: [
      "Marked impairment establishes severity but does not establish the required timing."
    ],
    near: 1,
    closest: "Isolated PMDD requires a pattern that becomes minimal or absent after menstruation and is not simply exacerbation of another illness.",
    clue: "There is no meaningful symptom-free interval in either chart.",
    reason: "The charts show clinically important symptoms outside the luteal phase. Assess a persistent mood disorder rather than assuming an isolated premenstrual diagnosis.",
    take: "Symptom timing matters as much as symptom intensity."
  }
];
