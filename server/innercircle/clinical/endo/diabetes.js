'use strict';

module.exports = require('./section')([
  {
    key: "autoimmune-type-1-diabetes",
    dx: "Autoimmune type 1 diabetes",
    page: 298,
    exp: "p23_0",
    finding: "Positive islet antibodies with low C-peptide during hyperglycemia",
    contrast: "Immune destruction of pancreatic beta cells leads to progressive absolute insulin deficiency.",
    take: "Type 1 diabetes can begin in adulthood.",
    first: "A lean 17-year-old develops thirst, nocturia and rapid weight loss over three weeks. Glucose is 365 mg/dL and GAD antibodies are present. Which diabetes subtype is most likely?",
    clue: "Islet autoimmunity accompanies rapid weight loss.",
    second: "An adult with autoimmune thyroid disease develops rapidly worsening hyperglycemia despite oral medication. Which results favor autoimmune beta-cell loss?",
    link: "Assess insulin production in relation to glucose.",
    follow: "C-peptide reflects endogenous insulin secretion. Islet antibodies support immune-mediated injury."
  },
  {
    key: "type-2-diabetes",
    dx: "Type 2 diabetes",
    page: 298,
    exp: "p23_0",
    finding: "High endogenous insulin output despite elevated glucose",
    contrast: "Insulin resistance increases secretory demand until beta cells can no longer compensate.",
    take: "Obesity alone cannot establish diabetes type.",
    first: "A 50-year-old with central adiposity and velvety dark neck plaques has repeated fasting glucose values near 160 mg/dL. C-peptide is elevated and islet antibodies are absent. What is the likely diagnosis?",
    clue: "Acanthosis nigricans suggests insulin resistance.",
    second: "A teenager with obesity, acanthosis and persistent diabetic-range glucose has negative pancreatic autoantibodies. What finding supports substantial insulin resistance early in the disease?",
    link: "Compare circulating insulin with its effect.",
    follow: "Early in type 2 diabetes, beta cells can still secrete large amounts of insulin but tissues respond poorly."
  },
  {
    key: "monogenic-diabetes-of-the-young",
    dx: "Monogenic diabetes of the young",
    page: 298,
    exp: "p23_0",
    finding: "A pathogenic heterozygous variant in a MODY-associated gene",
    contrast: "Early diabetes in successive generations with preserved secretion suggests a single-gene beta-cell disorder.",
    take: "Negative autoantibodies alone cannot establish monogenic diabetes.",
    first: "A lean 19-year-old has stable mild fasting hyperglycemia without ketosis. Her father and paternal grandmother were diagnosed before age 25. C-peptide is preserved and islet antibodies are absent. Which subtype merits genetic testing?",
    clue: "Affected relatives span successive generations.",
    second: "A patient diagnosed at 16 has never required insulin and has no signs of insulin resistance. Several lean relatives have similar hyperglycemia. What would most strongly confirm a hereditary beta-cell disorder?",
    link: "Consider dominant transmission.",
    follow: "A compatible pathogenic variant can establish a molecular diagnosis and help predict the clinical course."
  },
  {
    key: "prediabetes",
    dx: "Prediabetes",
    page: 300,
    exp: "p25_1",
    finding: "Two-hour plasma glucose of 165 mg/dL",
    contrast: "Fasting glucose of 100–125 mg/dL or A1c of 5.7–6.4% falls in the ADA intermediate range.",
    take: "Fasting and post-load glucose can identify different patients at risk.",
    first: "A well adult without anemia has fasting plasma glucose of 112 mg/dL and an A1c of 6.0% on repeat assessment. There are no symptoms or recent illnesses. How should these results be classified using ADA criteria?",
    clue: "Both values are above normal but below diabetic thresholds.",
    second: "An adult with normal fasting glucose undergoes a 75 g oral glucose tolerance test. Which result indicates impaired glucose tolerance without meeting the diabetes threshold?",
    link: "Use the two-hour threshold, not the fasting threshold.",
    follow: "A two-hour plasma glucose from 140 through 199 mg/dL indicates impaired glucose tolerance in a nonpregnant adult."
  },
  {
    key: "stress-hyperglycemia",
    dx: "Stress hyperglycemia",
    page: 299,
    exp: "p24_1",
    finding: "Normal admission A1c and normal glucose after recovery",
    contrast: "Acute physiologic stress increases counterregulatory hormones and temporarily reduces insulin sensitivity.",
    take: "Reassess glucose after the acute illness has resolved.",
    first: "A trauma patient without previous diabetes has glucose 205 mg/dL after surgery. A1c is 5.2%, no steroids were given and glucose is normal at follow-up without medication. Which explanation fits?",
    clue: "The rise is confined to the acute illness.",
    second: "A patient with normal prior glucose develops elevated readings during severe pneumonia. Which course most strongly favors a transient response to illness over preexisting diabetes?",
    link: "Compare the acute reading with longer-term glucose exposure.",
    follow: "A normal preceding glycemic average and sustained recovery support an acute metabolic response."
  }
]);
