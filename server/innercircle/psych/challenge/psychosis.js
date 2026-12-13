'use strict';

module.exports = [
  {
    c: "mapping-mood-against-voices",
    topic: "Mapping mood against voices",
    kind: "interpretation",
    page: 950,
    exp: "p017_1",
    stem: "A patient has had continuous disturbance for 18 months with daily commenting voices, disorganized speech and fixed beliefs that broadcasts contain private messages. Hospital records describe two severe depressive episodes with pervasive low mood, guilt and loss of interest totalling 13 months. During one documented eight-week interval he resumed hobbies, slept normally and met no mood episode criteria. Staff and family still observed him responding to voices throughout those weeks. He has never been manic. Repeated assessment excludes substance exposure and medical illness. Which formulation best integrates both durations?",
    options: [
      "Schizoaffective disorder",
      "Schizophrenia",
      "Depression with psychotic features",
      "Schizophreniform disorder",
      "Delusional disorder"
    ],
    why: [
      "This fits if major mood episodes cover only a minority of the illness.",
      "This fits if psychosis occurs exclusively during depression.",
      "This is considered before six months of disturbance.",
      "This typically lacks prominent voices and disorganized speech."
    ],
    steps: [
      "Chart all eighteen months.",
      "Mark weeks of psychosis without depression.",
      "Compare mood duration with the entire course."
    ],
    noise: [
      "Improved hobbies indicate mood recovery even though psychotic symptoms continue."
    ],
    near: 1,
    closest: "Schizophrenia would require major mood episodes to occupy a minority of the overall illness.",
    clue: "Eight weeks of voices without a mood episode coexist with thirteen months of depression.",
    reason: "Psychosis persists independently for more than two weeks while depression occupies the majority of the total illness.",
    take: "Independent psychosis and mood predominance are separate requirements."
  },
  {
    c: "two-unsuccessful-trials",
    topic: "Two unsuccessful trials",
    kind: "escalation",
    page: 971,
    exp: "p038_1",
    stem: "A 26-year-old has persistent distressing voices and disorganized thinking despite two sequential antipsychotic trials at therapeutic doses for ten weeks each. Administration was observed for both courses and toxicology results have been consistently negative. A previous missed appointment led a relative to question adherence, but records confirm every scheduled dose. The diagnosis has been reviewed, psychosocial treatment continues and the residual symptoms prevent independent living. Baseline blood counts are normal and the patient is willing to attend monitoring. Which medication strategy is best supported at this point?",
    options: [
      "Initiate monitored clozapine",
      "Switch to a depot solely for adherence",
      "Add benztropine for the voices",
      "Stop treatment after remission",
      "Use an antidepressant alone"
    ],
    why: [
      "This helps when missed doses explain relapses.",
      "This treats certain extrapyramidal adverse effects.",
      "A cautious review may be appropriate after sustained recovery in selected cases.",
      "This fits some primary depressive illnesses without psychosis."
    ],
    steps: [
      "Check diagnosis and exposure.",
      "Confirm adequate trials with adherence.",
      "Discuss clozapine risks and monitoring."
    ],
    noise: [
      "A missed appointment is weak evidence against directly documented medication use."
    ],
    near: 1,
    closest: "A depot formulation addresses inconsistent delivery, which has already been excluded.",
    clue: "Two therapeutic courses failed despite directly observed administration.",
    reason: "Persistent positive symptoms despite two adequate verified trials suggest treatment resistance.",
    take: "Exclude inadequate exposure before diagnosing resistance."
  }
];
