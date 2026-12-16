'use strict';

module.exports = [
  {
    c: "a-misleading-normal-tsh",
    topic: "A misleading normal TSH",
    kind: "interpretation",
    page: 458,
    exp: "p068_0",
    stem: "Four months after delivery a woman reports profound fatigue, dizziness when standing, lack of menstrual periods and feeling cold. She had a severe hemorrhage requiring transfusion and vasopressors. Despite frequent attempts she produced almost no milk after delivery. Her relatives suggest that caring for an infant explains the fatigue. Free T4 is below the reference interval, TSH is in the middle of the normal range and serum sodium is low. She takes no medications and has not breastfed for three months. Additional testing is being arranged urgently to assess adrenal function. Which lesion best integrates these findings?",
    options: [
      "Ischemic anterior pituitary injury",
      "Primary autoimmune thyroid failure",
      "Physiologic suppression during lactation",
      "Isolated ovarian insufficiency",
      "Posterior pituitary vasopressin deficiency"
    ],
    why: [
      "This fits low free T4 with a clearly elevated TSH.",
      "This can cause amenorrhea when milk production and nursing are ongoing.",
      "This typically causes elevated gonadotropins with low estradiol.",
      "This causes large volumes of dilute urine and can produce hypernatremia."
    ],
    steps: [
      "Recall the hemorrhagic shock.",
      "Link absent lactation to impaired prolactin secretion.",
      "Interpret TSH relative to free T4."
    ],
    noise: [
      "Sleep deprivation does not account for failure of several endocrine axes."
    ],
    near: 1,
    closest: "Primary thyroid failure generally raises TSH and cannot readily explain lactation failure from birth.",
    clue: "Low free T4 coexists with a missing pituitary response.",
    reason: "Postpartum shock can damage the enlarged pituitary. Low free T4 should normally evoke a TSH rise, so an ordinary TSH value here is inappropriate.",
    take: "Consider central endocrine failure after severe obstetric shock."
  },
  {
    c: "dribbling-after-the-epidural",
    topic: "Dribbling after the epidural",
    kind: "next-step",
    page: 461,
    exp: "p071_0",
    stem: "Eight hours after a long second stage and assisted vaginal delivery a patient reports several small episodes of urinary leakage. She had epidural analgesia and significant perineal swelling. The catheter was removed shortly after delivery. The chart records three voids, but the measured total is only 75 mL despite adequate intake. She has little sensation of bladder filling. A smooth area of fullness is palpable above the pubis and the uterine fundus is displaced laterally. She is afebrile, bleeding is light and there is no dysuria. A nurse wonders whether routine pelvic floor advice will be enough. What should be checked immediately?",
    options: [
      "Bladder volume after attempted voiding",
      "Leakage during a cough stress test",
      "A bladder dye test for a fistula",
      "A pad diary over the next month",
      "A urine culture as the only assessment"
    ],
    why: [
      "This helps evaluate exertional leakage after normal emptying is established.",
      "This is considered for persistent continuous vaginal urine loss without retention.",
      "This helps characterize chronic stable incontinence after urgent problems are excluded.",
      "Culture is appropriate when infection is suspected but cannot quantify retention."
    ],
    steps: [
      "Add the measured voids.",
      "Recognize impaired sensation and suprapubic fullness.",
      "Check residual volume without delay."
    ],
    noise: [
      "A recorded void does not establish effective emptying when the volumes are tiny."
    ],
    near: 1,
    closest: "Stress leakage does not account for marked fullness and minimal total urine passed.",
    clue: "Epidural exposure and swelling increase the risk of retention.",
    reason: "Small leaks can be overflow from an overdistended bladder. Prompt assessment with a bladder scan or catheter measurement allows decompression if retention is present.",
    take: "Quantify residual urine when postpartum voiding is uncertain."
  }
];
