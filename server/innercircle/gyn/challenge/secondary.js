'use strict';

module.exports = [
  {
    c: "two-failed-withdrawal-tests",
    topic: "Two failed withdrawal tests",
    kind: "next-step",
    page: 329,
    exp: "p010_1",
    stem: "A 31-year-old had regular cycles before a miscarriage complicated by retained tissue requiring two uterine evacuations. Periods became very light for two months and then stopped. She has resumed endurance exercise and lost three kilograms. Pregnancy testing is negative, prolactin and TSH are normal and serum estradiol and gonadotropins are consistent with ovarian activity. There is no bleeding after an adequate progestin course or after a supervised estrogen-progestin course. Ultrasound shows a thin irregular cavity with no hematometra. Which procedure can directly establish the suspected diagnosis and permit treatment during the same session?",
    options: [
      "Hysteroscopy with directed adhesiolysis",
      "Saline infusion sonohysterography alone",
      "A repeat course of progestin alone",
      "Pituitary imaging with contrast",
      "Laparoscopy to excise pelvic implants"
    ],
    why: [
      "This helps identify suspected cavity defects when diagnostic imaging is the goal.",
      "This is used for selected anovulatory patients with an estrogenized responsive lining.",
      "This is appropriate for persistent unexplained hyperprolactinemia.",
      "This is considered for selected symptomatic patients with suspected endometriosis."
    ],
    steps: [
      "Review the timing of instrumentation.",
      "Interpret failure despite supplied estrogen and progestin.",
      "Inspect the cavity directly."
    ],
    noise: [
      "Exercise-related estrogen deficiency alone would not explain failure after adequate exogenous hormones in a responsive tract."
    ],
    near: 1,
    closest: "Saline sonography can outline an adhesion but cannot divide it.",
    clue: "Menstrual volume fell after repeat evacuation despite preserved ovarian function.",
    reason: "Basal endometrial injury can scar opposing uterine walls. Hysteroscopy visualizes the bands and permits their division when appropriate.",
    take: "Think about the target tissue when replacement hormones produce no bleeding."
  },
  {
    c: "a-raised-prolactin-result",
    topic: "A raised prolactin result",
    kind: "sequence",
    page: 329,
    exp: "p010_1",
    stem: "A 29-year-old reports secondary amenorrhea, milky discharge from both breasts and difficulty concentrating. She has gained weight and describes constipation and intolerance of cold. She has no headache or visual change and takes no dopamine-blocking medication. Pregnancy testing is negative. Prolactin is mildly elevated on two appropriately collected samples. TSH is markedly elevated and free T4 is below the reference interval. Kidney function is normal. She is worried that every rise in prolactin means a brain tumor. Which management sequence best addresses a reversible explanation before attributing the result to a separate pituitary disorder?",
    options: [
      "Replace thyroid hormone and reassess prolactin",
      "Start cabergoline for an assumed pituitary adenoma",
      "Start ovulation induction without correcting thyroid function",
      "Arrange immediate transsphenoidal surgery",
      "Offer local vaginal estrogen as the sole therapy"
    ],
    why: [
      "This is appropriate for many symptomatic confirmed prolactinomas.",
      "Induction is considered when persistent anovulation remains after reversible disorders are addressed.",
      "Surgery is considered for selected pituitary lesions with specific indications.",
      "This helps hypoestrogenic local symptoms but does not correct the thyroid disorder."
    ],
    steps: [
      "Exclude pregnancy.",
      "Recognize low thyroid output despite high TSH.",
      "Correct the endocrine abnormality and verify the prolactin response."
    ],
    noise: [
      "Galactorrhea indicates prolactin action but does not identify its source."
    ],
    near: 1,
    closest: "Tumor-directed treatment is premature while an established secondary cause remains untreated.",
    clue: "The prolactin rise is modest and classic thyroid symptoms accompany it.",
    reason: "Primary hypothyroidism increases TRH drive and can elevate prolactin. Reassessment after correction distinguishes a secondary rise from persistent disease.",
    take: "Evaluate persistent elevation after correction of reversible causes."
  }
];
