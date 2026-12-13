'use strict';

module.exports = require('./section')([
  {
    key: "insulinoma",
    dx: "Insulinoma",
    page: 310,
    exp: "p35_0",
    finding: "High insulin and C-peptide with a negative secretagogue screen",
    contrast: "Autonomous pancreatic insulin secretion persists when low glucose should suppress beta-cell activity.",
    take: "Interpret insulin only alongside the simultaneous glucose level.",
    first: "An adult with recurrent fasting confusion improves with glucose. During an episode plasma glucose is 39 mg/dL, insulin and C-peptide are inappropriately high and a secretagogue screen is negative. What is the likely cause?",
    clue: "Insulin and C-peptide remain high without detectable secretagogues.",
    second: "A patient with early morning confusion has a small pancreatic lesion. Which sample obtained during symptomatic fasting hypoglycemia supports endogenous insulin secretion independent of medication?",
    link: "Establish biochemical evidence before attributing symptoms to a lesion.",
    follow: "Endogenous insulin is released with C-peptide. Screening helps exclude drugs that stimulate the same pathway."
  },
  {
    key: "exogenous-insulin-excess",
    dx: "Exogenous insulin excess",
    page: 310,
    exp: "p35_0",
    finding: "High insulin with suppressed C-peptide",
    contrast: "Injected insulin lowers glucose and suppresses pancreatic secretion without adding C-peptide.",
    take: "C-peptide identifies endogenous secretion.",
    first: "A patient accidentally receives a duplicate injection of human insulin. During confusion glucose is 32 mg/dL and measured insulin is high, but C-peptide is suppressed. What caused the low glucose?",
    clue: "Insulin and C-peptide move in opposite directions.",
    second: "A medication mix-up is suspected after unexplained sweating and confusion. Which laboratory pattern during low glucose suggests injected human insulin rather than a pancreatic source?",
    link: "Look for the peptide released during proinsulin processing.",
    follow: "Commercial insulin contains no C-peptide. Low blood glucose switches off endogenous secretion."
  },
  {
    key: "sulfonylurea-associated-hypoglycemia",
    dx: "Sulfonylurea-associated hypoglycemia",
    page: 310,
    exp: "p35_0",
    finding: "High insulin and C-peptide with glipizide detected",
    contrast: "A sulfonylurea stimulates pancreatic insulin release even when glucose is already low.",
    take: "Ask about all household diabetes medications.",
    first: "An older adult develops recurrent hypoglycemia after mistakenly taking a spouse's glipizide. Insulin and C-peptide are both elevated during symptoms. Which diagnosis accounts for the presentation?",
    clue: "An oral drug mimics autonomous beta-cell secretion.",
    second: "A patient with low glucose and inappropriately elevated C-peptide is being evaluated for a pancreatic tumor. Which result would instead establish exposure to an insulin secretagogue?",
    link: "Consider medications before tumor localization.",
    follow: "Sulfonylureas promote endogenous secretion and can mimic an insulinoma until a drug assay identifies the agent."
  },
  {
    key: "impaired-awareness-of-hypoglycemia",
    dx: "Impaired awareness of hypoglycemia",
    page: 316,
    exp: "p41_1",
    finding: "Attenuated epinephrine response to falling glucose",
    contrast: "Repeated low glucose can blunt sympathoadrenal warning signals before cognitive impairment develops.",
    take: "Avoiding recurrent lows can help restore warning symptoms.",
    first: "A patient with type 1 diabetes and repeated overnight lows now becomes confused without the sweating or tremor previously felt before low glucose. The sensor confirms readings below 50 mg/dL. What has changed?",
    clue: "Warning symptoms have disappeared over time.",
    second: "A person with repeated severe insulin-related lows has normal awareness of other bodily sensations. Which change during falling glucose explains why confusion now occurs without an earlier warning?",
    link: "Distinguish autonomic warning from neuroglycopenia.",
    follow: "Recent hypoglycemia can shift autonomic activation to a lower glucose threshold and delay symptoms."
  },
  {
    key: "cortisol-deficiency",
    dx: "Cortisol deficiency",
    page: 309,
    exp: "p34_1",
    finding: "Low morning cortisol with elevated ACTH",
    contrast: "Insufficient cortisol impairs hepatic glucose production during fasting and limits the response to stress.",
    take: "Cortisol supports glucose availability during fasting.",
    first: "A patient without diabetes has fasting hypoglycemia, weakness, low blood pressure and hyperpigmentation. Both insulin and C-peptide are appropriately suppressed. Which hormonal deficit explains these episodes?",
    clue: "Low glucose is accompanied by salt loss and pigmentation.",
    second: "A patient with weight loss, nausea and repeated fasting lows has low insulin during symptoms. Which result supports primary adrenal failure as the cause?",
    link: "Look beyond insulin when its secretion is already suppressed.",
    follow: "Failure of the adrenal cortex reduces cortisol and removes feedback inhibition of ACTH."
  }
]);
