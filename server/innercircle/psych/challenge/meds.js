'use strict';

module.exports = [
  {
    c: "after-emergency-reversal",
    topic: "After emergency reversal",
    kind: "sequence",
    page: 985,
    exp: "p052_0",
    stem: "A man with opioid use disorder is resuscitated after an overdose. He is awake after naloxone, remains under observation and is being assessed by an addiction team. He reports daily opioid use until today and now has yawning, tearing, abdominal cramping and gooseflesh. He asks for a monthly injection that blocks opioid effects because a friend has done well with it. He believes that waking up after naloxone means he can start the injection immediately. The team discusses available agonist treatments and ongoing support. If he continues to prefer extended-release naltrexone, what must precede its initiation?",
    options: [
      "Verify an adequate opioid-free interval",
      "Use the appearance of early withdrawal as the sole criterion",
      "Wait only for breathing to normalize",
      "Use a stable full agonist dose as evidence of readiness",
      "Base the decision only on willingness to attend follow-up"
    ],
    why: [
      "Objective withdrawal helps guide conventional partial agonist induction when sufficiently established.",
      "Restored ventilation is needed for emergency stabilization rather than maintenance eligibility.",
      "Stable dosing helps when continuing agonist maintenance.",
      "Willingness helps guide shared selection after medical eligibility is established."
    ],
    steps: [
      "Identify the requested antagonist.",
      "Recognize ongoing physical dependence.",
      "Confirm readiness before extended blockade."
    ],
    noise: [
      "A friend's successful treatment does not establish the same starting point."
    ],
    near: 1,
    closest: "Objective withdrawal can guide conventional buprenorphine induction but does not demonstrate readiness for antagonist maintenance.",
    clue: "Yawning and gooseflesh indicate ongoing withdrawal despite restored breathing.",
    reason: "A long-acting antagonist may precipitate severe withdrawal if physiologic dependence remains. The required interval varies with prior exposure.",
    take: "Match induction criteria to receptor activity."
  },
  {
    c: "a-cessation-prescription",
    topic: "A cessation prescription",
    kind: "exception",
    page: 981,
    exp: "p048_0",
    stem: "A 35-year-old who smokes daily would like to stop. She has recurrent unipolar depression and worries about weight gain after quitting. Her mood is currently stable. She has no seizure history and her electrolytes, weight and examination are normal. When asked about earlier treatment, she recalls several years of recurrent binge eating followed by compensatory behaviour and a confirmed diagnosis of bulimia nervosa in college. She has been in full remission for a decade. She asks whether a single medication could address mood and smoking. Which option should be excluded specifically because of the remote eating disorder?",
    options: [
      "Bupropion",
      "Varenicline",
      "Transdermal nicotine",
      "Nicotine gum",
      "Nicotine lozenges"
    ],
    why: [
      "This is appropriate for many adults seeking a non-nicotine cessation treatment.",
      "This provides steady replacement for a smoker with baseline cravings.",
      "This helps with episodic cravings in people able to use gum.",
      "These are used for breakthrough cravings without chewing."
    ],
    steps: [
      "Identify the potential dual indication.",
      "Review the lifetime eating history.",
      "Apply the contraindication despite remission."
    ],
    noise: [
      "Normal current electrolytes and weight do not erase the historical contraindication."
    ],
    near: 1,
    closest: "Varenicline may cause vivid dreams but does not share this specific restriction.",
    clue: "The history includes confirmed bulimia even though current nutrition is normal.",
    reason: "A current or previous diagnosis of bulimia or anorexia nervosa is a contraindication to bupropion because of seizure risk.",
    take: "Check past as well as current eating disorders before prescribing."
  }
];
