'use strict';

module.exports = [
  {
    c: "the-calendar-trap",
    topic: "The calendar trap",
    kind: "interpretation",
    page: 327,
    exp: "p008_0",
    img: "q_lh_record",
    alt: "Urinary LH peaks on day 22 of a 36-day cycle after a day-21 blood draw.",
    stem: "A couple has been trying to conceive for fourteen consecutive months. The patient has predictable 36-day cycles and has tracked a urinary LH surge around day 22 during each of the last three cycles. A clinician obtained serum progesterone on day 21 twice and both results were low. She has no galactorrhea, symptoms of thyroid disease or androgen excess. Her partner's semen analysis is reassuring. A representative LH record is shown. She is told she must be anovulatory and asks whether medication is needed. Before concluding that ovulation has failed, which adjustment would make progesterone measurement more informative for her cycle length?",
    options: [
      "Repeat progesterone around cycle day 29",
      "Continue fixed day-21 sampling for three more cycles",
      "Measure progesterone at the start of menstrual bleeding",
      "Replace progesterone with an AMH level",
      "Perform endometrial biopsy to date every cycle"
    ],
    why: [
      "This timing fits a predictable cycle of approximately 28 days.",
      "Early follicular blood tests are used for other purposes such as basal FSH and estradiol assessment.",
      "This helps estimate ovarian response to stimulation rather than recent ovulation.",
      "Biopsy is indicated for selected abnormal bleeding presentations rather than routine ovulation confirmation."
    ],
    steps: [
      "Estimate the next menstrual date.",
      "Subtract approximately seven days.",
      "Compare this timing with the reported LH surge."
    ],
    noise: [
      "A normal semen analysis does not establish whether the menstrual sample was correctly timed."
    ],
    near: 1,
    closest: "Day 21 assumes a cycle near 28 days and may be preovulatory in a longer cycle.",
    clue: "The recorded LH surge occurs after the original blood draw.",
    reason: "The prior samples preceded the expected ovulatory event. A sample approximately one week before the next anticipated period is better timed to detect luteal progesterone.",
    take: "A single appropriately timed progesterone level supports recent ovulation but cannot grade luteal quality."
  },
  {
    c: "a-new-problem-after-stimulation",
    topic: "A new problem after stimulation",
    kind: "complication",
    page: 327,
    exp: "p008_1",
    img: "q_hct_record",
    alt: "Hematocrit rises from 37 percent to 49 percent over five days.",
    stem: "Five days after an hCG trigger during assisted reproduction a patient reports rapidly increasing abdominal girth, shortness of breath and very little urine. She has gained four kilograms in less than a week. Pulse is 118/min and the abdomen is distended without focal guarding. Ultrasound shows large bilateral multicystic ovaries and extensive free fluid. The serial hematocrit measurements are shown in the graph. Albumin has fallen and creatinine is rising. She asks how dehydration is possible when she has gained so much weight. While urgent hospital assessment proceeds, which mechanism best explains this combination?",
    options: [
      "Increased capillary permeability with third spacing",
      "Ongoing intraperitoneal hemorrhage after cyst rupture",
      "Simple dilution from excess intravenous fluid",
      "Unilateral twisting of an ovarian pedicle",
      "Obstruction of bile flow by a gallstone"
    ],
    why: [
      "This is suspected with acute focal pain, free blood and a falling hemoglobin trend.",
      "This typically lowers the hematocrit and serum protein concentration.",
      "This typically causes abrupt focal pain with nausea and asymmetric edema.",
      "This fits cholestatic laboratory abnormalities with biliary symptoms."
    ],
    steps: [
      "Connect the timing to stimulation.",
      "Compare the rising hematocrit with weight gain.",
      "Locate the fluid outside the vessels."
    ],
    noise: [
      "A larger total body fluid burden does not guarantee adequate intravascular volume."
    ],
    near: 1,
    closest: "Major blood loss would not usually produce this sustained rise in hematocrit with bilateral ovarian enlargement.",
    clue: "Ascites, oliguria and hemoconcentration occur together after the trigger.",
    reason: "Ovarian vasoactive mediators promote fluid and protein movement out of the circulation. Ascites can coexist with hemoconcentration and reduced renal perfusion.",
    take: "Assess effective circulating volume separately from total body weight."
  }
];
