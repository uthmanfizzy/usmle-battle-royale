'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "major-depressive-disorder",
    dx: "Major depressive disorder",
    page: 947,
    exp: "p014_0",
    finding: "Pervasive anhedonia with neurovegetative symptoms for weeks",
    contrast: "An impairing episode requires at least five symptoms over two weeks including low mood or loss of interest.",
    take: "Count symptoms and assess function even when a trigger is clear.",
    first: "For five weeks a teacher has lost pleasure, energy and appetite, wakes early, feels worthless and cannot concentrate at work. There is no prior elevated mood or substance use. Which diagnosis fits?",
    clue: "Several symptoms have persisted together beyond two weeks.",
    reason: "An impairing episode requires at least five symptoms over two weeks including low mood or loss of interest.",
    second: "Six weeks after a job loss a man has stopped seeing friends and feels worthless almost every day. His clinician suspects a full depressive episode. Which history supports this over an isolated response to stress?",
    link: "A stressor can trigger a syndromal illness.",
    follow: "Loss of pleasure accompanied by enough changes in sleep, energy, appetite or concentration may meet full episode criteria despite a clear precipitant."
  },
  {
    key: "persistent-depressive-disorder",
    dx: "Persistent depressive disorder",
    page: 949,
    exp: "p016_0",
    finding: "Low mood on most days for years with only brief relief",
    contrast: "Chronic depressed mood with associated symptoms persists for at least two years in adults.",
    take: "In adults ask about the last two years and the longest symptom-free interval.",
    first: "A 34-year-old has felt down most days for three years with low energy and poor self-esteem. Better periods last at most a month. Symptoms impair work but have never met full episode criteria. Which diagnosis fits?",
    clue: "The longest well interval is less than two months.",
    reason: "Chronic depressed mood with associated symptoms persists for at least two years in adults.",
    second: "An adult describes poor concentration, hopelessness and a longstanding gloomy outlook without elevated periods. Which timeline most strongly supports a chronic depressive diagnosis?",
    link: "Duration matters even when the symptom count is low.",
    follow: "A chronic course requires at least two years in an adult with no symptom-free gap longer than two months."
  },
  {
    key: "bipolar-i-disorder",
    dx: "Bipolar I disorder",
    page: 949,
    exp: "p016_1",
    finding: "An elevated episode severe enough to require admission",
    contrast: "One manic episode establishes this diagnosis even without a depressive history.",
    take: "Mania alone can establish bipolar I.",
    first: "A 27-year-old has slept two hours nightly without fatigue for eight days. He is euphoric, speaks rapidly and has spent his company's payroll on grandiose plans, costing him his job. Toxicology is negative. Which diagnosis fits?",
    clue: "The loss of employment indicates marked impairment.",
    reason: "One manic episode establishes this diagnosis even without a depressive history.",
    second: "A patient with recurrent depression describes episodes of increased energy, little sleep, racing thoughts and inflated self-esteem. Which detail would most clearly establish a history of mania rather than hypomania?",
    link: "Severity can outweigh duration when hospital care is necessary.",
    follow: "Hospitalization required by the elevated episode makes it manic even if admission interrupts the usual week-long course."
  },
  {
    key: "bipolar-ii-disorder",
    dx: "Bipolar II disorder",
    page: 949,
    exp: "p016_1",
    finding: "Major depression and five days of hypomania without mania",
    contrast: "Both a major depressive episode and hypomania are required, with no lifetime mania.",
    take: "Hypomania plus major depression warrants a lifetime check for mania.",
    first: "A woman has had two major depressive episodes. Between them she spent five days unusually upbeat, energetic, talkative and distractible with little need for sleep. Friends noticed but function was preserved. She has never had psychosis or mania. Which diagnosis fits?",
    clue: "The change is observable without marked impairment.",
    reason: "Both a major depressive episode and hypomania are required, with no lifetime mania.",
    second: "A student treated for prior major depression recalls a conspicuous burst of productivity with rapid speech and little sleep. Which lifetime course supports the bipolar diagnosis that does not require severe elevation?",
    link: "Confirm both poles and exclude a more severe high.",
    follow: "Five days of observable activation without marked impairment can qualify as hypomania. Prior major depression supplies the other required pole."
  },
  {
    key: "normal-grief",
    dx: "Normal grief",
    page: 968,
    exp: "p035_0",
    finding: "Waves of sadness with preserved self-esteem and joy",
    contrast: "Sadness tied to reminders of a loss can coexist with positive emotion and intact self-worth.",
    take: "Bereavement does not by itself establish or exclude depression.",
    first: "Three weeks after a spouse dies, a woman cries when sorting old photographs but enjoys visits from grandchildren. She feels supported, continues daily activities and has no pervasive hopelessness. What best describes this response?",
    clue: "Her ability to enjoy company is preserved.",
    reason: "Sadness tied to reminders of a loss can coexist with positive emotion and intact self-worth.",
    second: "A man returns to work after his father's funeral. He sleeps poorly and misses their conversations. Which pattern favours an uncomplicated response to bereavement over a major depressive episode?",
    link: "Consider how mood changes with reminders of the deceased.",
    follow: "Enjoyment between waves of longing and preserved self-regard favour the usual early bereavement response."
  }
]);
