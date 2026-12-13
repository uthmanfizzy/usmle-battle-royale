'use strict';

module.exports = [
  {
    c: "an-unexpected-second-target",
    topic: "An unexpected second target",
    kind: "complication",
    page: 359,
    exp: "p040_2",
    stem: "A 59-year-old who has not used menopausal hormone therapy develops breast tenderness and intermittent uterine bleeding eight years after her final menstrual period. Pelvic imaging reveals a unilateral solid ovarian tumor and a thickened endometrial lining. Inhibin is markedly elevated. Examination of the excised tumor shows grooved nuclei and small follicle-like structures surrounding eosinophilic material. There is no ascites or visible peritoneal disease. The team recommends that the endometrium also be sampled. Which concurrent process is most directly linked to the secretory behavior of this tumor?",
    options: [
      "Estrogen-driven endometrial hyperplasia",
      "Atrophy from loss of estrogen stimulation",
      "Endometrial scarring after instrumentation",
      "Viral dysplasia at the transformation zone",
      "An androgen-driven virilizing syndrome"
    ],
    why: [
      "This typically causes a thin inactive lining and vaginal dryness.",
      "This fits loss of menstrual flow after uterine injury.",
      "This fits persistent oncogenic HPV infection with dysplastic cervical cells.",
      "This fits an ovarian tumor producing large amounts of testosterone."
    ],
    steps: [
      "Identify the stromal lineage.",
      "Infer the hormone being secreted.",
      "Predict its effect on the uterine lining."
    ],
    noise: [
      "The absence of peritoneal disease does not prevent systemic hormone effects."
    ],
    near: 1,
    closest: "Estrogen deficiency can cause atrophic bleeding but fits poorly with breast tenderness and a thickened lining.",
    clue: "Postmenopausal bleeding accompanies a hormonally active ovarian lesion.",
    reason: "The histology and inhibin support an adult granulosa cell tumor. Estradiol production can drive endometrial proliferation and increase the risk of carcinoma.",
    take: "An ovarian hormone source can create a separate endometrial problem."
  },
  {
    c: "a-reassuring-marker",
    topic: "A reassuring marker",
    kind: "escalation",
    page: 358,
    exp: "p039_1",
    stem: "A 66-year-old has had daily abdominal distension, early satiety and new urinary frequency for two months. She initially attributed these symptoms to a change in diet. Transvaginal ultrasound shows a nine-centimeter irregular multilocular adnexal lesion with vascular papillary projections, solid components and pelvic free fluid. Serum CA-125 is within the laboratory reference range. A prior scan several years ago showed a small simple cyst without septations or nodules. She asks whether the blood result means she can wait for next year's routine visit. Which management approach best accounts for the current evidence?",
    options: [
      "Prompt gynecologic oncology assessment",
      "Routine surveillance of a simple cyst",
      "Repeat CA-125 alone at the annual visit",
      "Empiric ovulation suppression for a functional cyst",
      "Treat urinary frequency without evaluating the mass"
    ],
    why: [
      "This fits selected asymptomatic patients with reassuring simple morphology.",
      "Serial markers can help when following selected previously diagnosed cancers.",
      "Ovulation suppression is used for selected reproductive indications before menopause.",
      "Urinary treatment alone fits an isolated bladder condition after significant pelvic disease is excluded."
    ],
    steps: [
      "Assess the current ultrasound.",
      "Incorporate symptoms and menopausal status.",
      "Refer for coordinated evaluation and planning."
    ],
    noise: [
      "An older simple cyst cannot establish the nature of the current complex lesion."
    ],
    near: 1,
    closest: "Interval surveillance of a low-risk cyst does not address vascular solid tissue and free fluid.",
    clue: "Papillary projections and solid elements are more concerning than the isolated marker is reassuring.",
    reason: "Suspicious morphology, symptoms and postmenopausal status warrant specialist evaluation despite a normal CA-125. A single marker cannot exclude malignancy.",
    take: "CA-125 supplements assessment rather than ruling out cancer."
  }
];
