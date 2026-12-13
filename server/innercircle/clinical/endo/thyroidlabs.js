'use strict';

module.exports = require('./section')([
  {
    key: "subclinical-primary-hypothyroidism",
    dx: "Subclinical primary hypothyroidism",
    page: 289,
    exp: "p14_1",
    finding: "Persistently elevated TSH with normal free T4",
    contrast: "Increased pituitary stimulation maintains normal circulating free T4 in early thyroid failure.",
    take: "Check free T4 before classifying a raised TSH.",
    first: "An otherwise well adult has TSH 7.6 mIU/L on two occasions three months apart. Free T4 remains in the reference interval and no thyroid medication is used. Which state best fits?",
    clue: "Only TSH is abnormal.",
    second: "A woman with thyroid peroxidase antibodies has early compensated loss of thyroid reserve. Which repeat laboratory pattern would confirm that circulating free hormone remains adequate despite extra pituitary drive?",
    link: "Distinguish compensated from overt primary failure.",
    follow: "Higher TSH can initially compensate for reduced thyroid output."
  },
  {
    key: "central-hypothyroidism",
    dx: "Central hypothyroidism",
    page: 281,
    exp: "p06_1",
    finding: "Reduced free T4 with low or normal TSH",
    contrast: "Pituitary damage prevents an adequate rise in TSH as free T4 falls.",
    take: "TSH alone can miss central thyroid failure.",
    first: "A patient previously treated with radiation for a sellar tumor has constipation, dry skin and fatigue. Free T4 is repeatedly low but TSH is 1.2 mIU/L. There is no acute illness. Which diagnosis explains the results?",
    clue: "A normal TSH is inappropriate for the low free T4.",
    second: "After pituitary surgery a patient has persistent cold intolerance and low gonadotropins. Which thyroid profile would support a second anterior pituitary deficit?",
    link: "Consider the site of prior surgery.",
    follow: "Deficient pituitary stimulation lowers thyroid output without the compensatory TSH rise of primary disease."
  },
  {
    key: "nonthyroidal-illness-syndrome",
    dx: "Nonthyroidal illness syndrome",
    page: 290,
    exp: "p15_0",
    finding: "Low T3 with initially preserved T4 and no TSH elevation",
    contrast: "Systemic illness alters thyroid hormone metabolism and can transiently suppress the pituitary axis.",
    take: "Reassess unexplained thyroid abnormalities after recovery.",
    first: "On day three of intensive care for pneumonia a previously euthyroid patient has low T3, normal free T4 and low-normal TSH. Thyroid studies normalize after recovery. What was the cause?",
    clue: "The abnormalities parallel the critical illness.",
    second: "A patient with severe pancreatitis has no thyroid history or goiter. Which early laboratory pattern is most typical of altered peripheral hormone conversion during critical illness?",
    link: "Focus on peripheral conversion.",
    follow: "Reduced conversion of T4 to active T3 commonly lowers T3 early in illness."
  },
  {
    key: "physiologic-thyroid-adaptation-to-pregnancy",
    dx: "Physiologic thyroid adaptation to pregnancy",
    page: 286,
    exp: "p11_1",
    finding: "Increased thyroxine-binding globulin with normal free T4",
    contrast: "Estrogen increases thyroid hormone binding proteins, raising total hormone without necessarily raising the free fraction.",
    take: "Use pregnancy-specific reference ranges for thyroid tests.",
    first: "A healthy woman at 10 weeks of gestation has higher total T4 than before pregnancy. Free T4 and TSH are within trimester-specific limits. There is no tremor or goiter. What explains the change?",
    clue: "Total and free hormone change differently.",
    second: "A pregnant patient has a higher total T4 than her nonpregnant baseline but remains clinically euthyroid. Which binding protein change accounts for the result?",
    link: "Consider the effect of estrogen on hepatic proteins.",
    follow: "More circulating binding sites expand the bound hormone pool."
  },
  {
    key: "reduced-levothyroxine-absorption",
    dx: "Reduced levothyroxine absorption",
    page: 315,
    exp: "p40_0",
    finding: "TSH normalizes after separating iron from the unchanged dose",
    contrast: "Calcium and iron can reduce intestinal availability of oral thyroid replacement when taken together.",
    take: "Review supplements when previously stable thyroid tests change.",
    first: "A patient stable for years on thyroid replacement now has high TSH. Her only change is swallowing calcium carbonate with her morning tablet. TSH returns to baseline when the tablets are separated. What happened?",
    clue: "The dose stayed constant while its timing changed.",
    second: "A patient taking levothyroxine starts ferrous sulfate with breakfast and develops biochemical hypothyroidism. Which response would support a drug interaction rather than progression of thyroid failure?",
    link: "Check the schedule before assuming a higher requirement.",
    follow: "Separating the interacting tablets restores delivery of hormone to the circulation."
  }
]);
