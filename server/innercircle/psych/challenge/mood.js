'use strict';

module.exports = [
  {
    c: "two-different-highs",
    topic: "Two different highs",
    kind: "interpretation",
    page: 949,
    exp: "p016_1",
    stem: "A graduate student seeks treatment for a third episode of major depression. She describes an unusually productive five-day period last year with increased energy, rapid speech and three hours of sleep each night. She continued attending seminars. Her sister then provides records of an earlier six-day period of expansive mood, racing thoughts, reckless spending and a belief that she controlled the university. On day four she required inpatient care because she could no longer keep herself safe. The belief disappeared with mood recovery. No substance, medication or medical cause was identified. Which lifetime diagnosis best fits?",
    options: [
      "Bipolar I disorder",
      "Bipolar II disorder",
      "Cyclothymic disorder",
      "Recurrent major depression",
      "Schizoaffective disorder"
    ],
    why: [
      "This fits major depression with hypomania only.",
      "This fits prolonged subthreshold fluctuations without full episodes during the qualifying interval.",
      "This would fit without a history of mania or hypomania.",
      "This typically requires psychosis for at least two weeks outside major mood episodes."
    ],
    steps: [
      "Identify elevated energy and mood.",
      "Check the most severe episode.",
      "Apply the hospitalization exception."
    ],
    noise: [
      "A later milder high does not erase a prior manic episode."
    ],
    near: 1,
    closest: "Bipolar II excludes any past mania even when depression dominates the history.",
    clue: "Psychosis and hospital admission both indicate a severe episode.",
    reason: "The earlier episode required hospital care and included psychosis, establishing mania despite lasting under a week.",
    take: "Classify the lifetime course using the most severe high."
  },
  {
    c: "a-loss-followed-by-a-change",
    topic: "A loss followed by a change",
    kind: "diagnosis",
    page: 968,
    exp: "p035_0",
    stem: "A 53-year-old returns six weeks after her husband's death. During the first fortnight she cried in waves while reading his letters but enjoyed gardening with her daughter. For the last four weeks she has felt miserable nearly all day, stopped gardening, lost appetite and energy, awakened before dawn and struggled to concentrate on ordinary tasks. She now says that she is worthless as a person and has missed most workdays. She can still smile briefly at a favourite photograph. There is no history of elevated mood, substance use or medical illness. After assessing safety, which diagnosis best accounts for the newer pattern?",
    options: [
      "Major depressive episode",
      "Uncomplicated acute grief",
      "Adjustment disorder",
      "Persistent depressive disorder",
      "Prolonged grief disorder"
    ],
    why: [
      "This fits waves of longing with preserved self-regard and function.",
      "This is considered when another full syndrome is absent.",
      "This typically requires at least two years of depressed mood in adults.",
      "This typically requires at least twelve months since the loss in an adult under DSM-5-TR."
    ],
    steps: [
      "Separate the two time periods.",
      "Count concurrent depressive symptoms.",
      "Evaluate impairment and self-worth."
    ],
    noise: [
      "A momentary smile does not exclude a pervasive depressive illness."
    ],
    near: 1,
    closest: "Uncomplicated grief more often preserves self-esteem and varies with reminders.",
    clue: "Four weeks of global worthlessness and anhedonia follow an earlier period of intermittent sadness.",
    reason: "A sustained, impairing cluster with generalized worthlessness emerged after the early grief response.",
    take: "A bereavement can precipitate a full depressive episode."
  }
];
