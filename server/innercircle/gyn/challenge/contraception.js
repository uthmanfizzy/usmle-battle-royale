'use strict';

module.exports = [
  {
    c: "a-visual-warning-before-headache",
    topic: "A visual warning before headache",
    kind: "exception",
    page: 387,
    exp: "p068_2",
    stem: "A 27-year-old requests contraception and prefers a predictable bleeding pattern. She has normal blood pressure, does not smoke and has no personal or family history of thrombosis. Several times a year she sees a gradually enlarging shimmering zigzag that resolves within twenty minutes and is followed by unilateral throbbing headache and nausea. Neurologic evaluation previously confirmed migraine with visual aura. She takes no daily preventive medication. She has heard that being young makes every low-dose hormonal option acceptable. Which method should be avoided specifically because of her documented neurologic history?",
    options: [
      "Combined estrogen-progestin pill",
      "Progestin-only contraceptive pill",
      "Copper intrauterine device",
      "Etonogestrel subdermal implant",
      "Levonorgestrel intrauterine device"
    ],
    why: [
      "This is generally acceptable for migraine with aura when other eligibility criteria are met.",
      "This is appropriate when hormone-free contraception is preferred and uterine eligibility is established.",
      "This is used for long-acting contraception without estrogen.",
      "This is appropriate for many patients seeking less menstrual bleeding without estrogen."
    ],
    steps: [
      "Recognize the focal reversible aura.",
      "Identify which method contains estrogen.",
      "Discuss alternatives without estrogen."
    ],
    noise: [
      "Normal blood pressure and nonsmoking status do not cancel the aura-related restriction."
    ],
    near: 1,
    closest: "A progestin-only tablet shares the oral route but lacks estrogen and has different eligibility criteria.",
    clue: "The visual disturbance precedes the headache and has been classified as aura.",
    reason: "Migraine with aura makes combined hormonal contraception an unacceptable risk under US medical eligibility criteria because of ischemic stroke concerns.",
    take: "Confirm whether migraine includes aura before choosing an estrogen-containing method."
  },
  {
    c: "four-days-after-a-missed-method",
    topic: "Four days after a missed method",
    kind: "prevention",
    page: 389,
    exp: "p070_0",
    stem: "A patient requests emergency contraception 96 hours after a condom broke. She has had no other intercourse since her last normal period and no symptoms of pelvic infection. A urine pregnancy test today is negative. She would like highly effective ongoing contraception for several years and prefers to avoid all hormonal methods. Her menses are light and examination reveals no active cervicitis or known cavity distortion. She is comfortable with an intrauterine procedure and one can be performed today. Which option addresses both the recent exposure and her stated long-term preference in a single visit?",
    options: [
      "Insert a copper intrauterine device today",
      "Give oral ulipristal alone",
      "Start a daily combined pill alone",
      "Insert an etonogestrel implant alone",
      "Arrange a copper device only after the next period"
    ],
    why: [
      "This is appropriate for oral emergency contraception within five days when an ongoing device is not chosen.",
      "This is used for ongoing contraception in eligible patients but routine initiation does not address prior exposure.",
      "This provides ongoing protection when a progestin method is desired but is not emergency contraception.",
      "Interval placement is appropriate for ongoing contraception when emergency protection is not needed."
    ],
    steps: [
      "Determine elapsed time.",
      "Check eligibility and preferences.",
      "Select a method meeting both immediate and ongoing needs."
    ],
    noise: [
      "A negative urine test four days after intercourse cannot exclude conception from that exposure."
    ],
    near: 1,
    closest: "Ulipristal is an oral emergency option at this interval but does not provide years of contraception.",
    clue: "She wants both emergency protection and ongoing nonhormonal contraception.",
    reason: "Within five days of this exposure a copper device can provide emergency contraception and continue as a highly effective hormone-free method.",
    take: "Emergency contraception counselling should include future method preferences."
  }
];
