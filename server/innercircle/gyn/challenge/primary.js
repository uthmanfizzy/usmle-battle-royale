'use strict';

module.exports = [
  {
    c: "absent-uterus-with-normal-hair",
    topic: "Absent uterus with normal hair",
    kind: "interpretation",
    page: 367,
    exp: "p048_0",
    stem: "A 16-year-old is referred because menstruation has never occurred. She has had normal growth and breast development since age eleven. She has no monthly abdominal pain and participates in competitive swimming. Examination shows normal axillary and pubic hair and a short blind-ending vagina. Pelvic MRI confirms absence of the uterus and upper vagina with two structures containing developing follicles along the pelvic sidewalls. Renal imaging shows an absent left kidney. Testosterone is in the typical female range. Which developmental explanation best accounts for the reproductive findings while preserving spontaneous breast development?",
    options: [
      "Failed development of the Müllerian ducts",
      "Complete loss of androgen receptor function",
      "Loss of ovarian follicles from gonadal dysgenesis",
      "Failure of the hymenal membrane to open",
      "Suppression of hypothalamic GnRH release"
    ],
    why: [
      "This fits a 46,XY individual with testes, scant pubic hair and male-range testosterone.",
      "This typically causes poor breast development with a present uterus.",
      "This causes retained menstrual blood behind a distal barrier.",
      "This fits a structurally intact reproductive tract with a low estrogen state."
    ],
    steps: [
      "Establish estrogen exposure.",
      "Identify the missing uterine structures.",
      "Use follicles and androgen findings to infer ovarian function."
    ],
    noise: [
      "Competitive training can suppress cycles but cannot account for absent organs."
    ],
    near: 1,
    closest: "Androgen resistance can also produce breasts without a uterus, but functioning ovaries and normal body hair argue against it.",
    clue: "Follicles are visible and a renal anomaly accompanies the absent uterus.",
    reason: "The uterus and upper vagina depend on Müllerian development. The ovaries have a distinct origin and continue to supply estrogen.",
    take: "Separate ovarian endocrine function from reproductive tract anatomy."
  },
  {
    c: "mapping-an-outflow-obstruction",
    topic: "Mapping an outflow obstruction",
    kind: "next-step",
    page: 331,
    exp: "p012_0",
    stem: "A 14-year-old has had four episodes of progressively worse lower abdominal pain separated by approximately one month. She has never seen menstrual bleeding. Her breasts developed three years ago and growth has recently slowed. She now has suprapubic pressure and difficulty passing urine. Urinalysis shows no infection, pregnancy testing is negative and ultrasound shows an elongated fluid collection containing low-level echoes beneath a normal uterus. The external anatomy has not yet been assessed. While her bladder symptoms are addressed, which focused step would most directly distinguish a distal hymenal obstruction from a higher vaginal partition?",
    options: [
      "Inspect the introitus with consent and a chaperone",
      "Order pelvic MRI before examining the external anatomy",
      "Measure gonadotropins to assess ovarian failure",
      "Give a progestin challenge to initiate withdrawal bleeding",
      "Obtain a pituitary MRI for amenorrhea"
    ],
    why: [
      "This helps when the obstruction level remains unclear or a complex anomaly is suspected.",
      "This is useful when estrogen development is absent.",
      "This is considered when anovulation is suspected and outflow is patent.",
      "This is appropriate when findings such as unexplained high prolactin suggest central pathology."
    ],
    steps: [
      "Recognize concealed menstrual flow.",
      "Locate the collection below the uterus.",
      "Examine the level of the outlet before further procedures."
    ],
    noise: [
      "Urinary difficulty can arise from compression by the distended vagina."
    ],
    near: 1,
    closest: "MRI can map a complex partition if examination is inconclusive but the distal opening has not yet been inspected.",
    clue: "Monthly pressure occurs despite normal development and no visible flow.",
    reason: "A bulging imperforate membrane can identify the distal site directly. A patent opening redirects assessment toward a more proximal obstruction.",
    take: "Start with a sensitive external assessment of suspected distal obstruction."
  }
];
