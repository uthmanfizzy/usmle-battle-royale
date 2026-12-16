'use strict';

module.exports = [
  {
    c: "a-quiet-postoperative-patient",
    topic: "A quiet postoperative patient",
    kind: "priority",
    page: 937,
    exp: "p004_1",
    stem: "An 81-year-old who usually manages her own finances undergoes hip surgery. On the second morning she gives short answers and falls asleep during breakfast. She is briefly alert for her daughter's visit at noon but cannot follow a simple conversation by evening. Her daughter describes mild forgetfulness over the last year. Hearing aids are still at home. A nurse reports no shouting or attempts to leave bed. Her temperature is normal, oxygen saturation is 92% compared with a baseline of 98%, and a new analgesic was given overnight. Which approach should take priority while supportive measures begin?",
    options: [
      "Check oxygenation and acute causes",
      "Restore hearing aids and observe until tomorrow",
      "Arrange outpatient dementia testing alone",
      "Begin antidepressant therapy for withdrawal",
      "Use routine sedation to maintain bed rest"
    ],
    why: [
      "Sensory support helps prevent disorientation when used alongside medical care.",
      "This fits a gradual stable decline after acute causes are addressed.",
      "This would require a sustained depressive syndrome.",
      "Medication may be considered when dangerous agitation persists despite safer measures."
    ],
    steps: [
      "Establish baseline function.",
      "Recognize a fluctuating change in attention.",
      "Search for acute physiological triggers."
    ],
    noise: [
      "Previous minor forgetfulness can increase vulnerability but does not explain a one-day decline."
    ],
    near: 1,
    closest: "Providing hearing aids is helpful alongside evaluation but does not address the oxygen change.",
    clue: "Inattention fluctuates over hours alongside a new drop in oxygen saturation.",
    reason: "Abrupt fluctuating inattention with reduced activity suggests hypoactive delirium and warrants prompt medical assessment.",
    take: "A calm confused patient can still have an acute medical problem."
  },
  {
    c: "nighttime-injuries",
    topic: "Nighttime injuries",
    kind: "prognosis",
    page: 945,
    exp: "p012_0",
    stem: "A 67-year-old has fallen out of bed twice while apparently trying to catch a ball. His partner reports that episodes occur mainly in the last third of the night. When awakened he gives a detailed account of the dream and is immediately oriented. He occasionally snores, but polysomnography shows no significant airflow obstruction and the movements coincide with increased chin muscle tone during dream sleep. He takes no antidepressants. Examination shows normal gait, tone and cognition. After discussing measures to reduce injury, the clinician explains a long-term association of this finding. Which condition merits particular surveillance?",
    options: [
      "Parkinson disease",
      "Obstructive sleep apnea",
      "Narcolepsy type 1",
      "Sleep terror disorder",
      "Restless legs syndrome"
    ],
    why: [
      "This would explain events tied to recurrent airflow obstruction and desaturation.",
      "This fits daytime sleep attacks with cataplexy.",
      "This typically presents with early-night confusion and little recall.",
      "This causes an evening urge to move while awake."
    ],
    steps: [
      "Match the dream to the movement.",
      "Confirm loss of REM atonia.",
      "Consider later neurodegenerative risk."
    ],
    noise: [
      "Snoring alone does not establish sleep apnea and the study excludes major obstruction."
    ],
    near: 1,
    closest: "Normal motor findings today do not remove a prospective association.",
    clue: "The movements match late-night dreams during documented REM sleep without atonia.",
    reason: "Isolated REM sleep behaviour disorder can precede a synucleinopathy by years, although progression is not inevitable.",
    take: "Dream enactment can precede daytime motor changes."
  }
];
