'use strict';

module.exports = require('./section')([
  {
    key: "prolactinoma",
    dx: "Prolactinoma",
    page: 277,
    exp: "p02_0",
    finding: "Low testosterone with low or inappropriately normal LH",
    contrast: "Marked prolactin excess suppresses pulsatile GnRH and disrupts ovulation.",
    take: "Check pregnancy, medications and thyroid function when prolactin rises.",
    first: "A 29-year-old develops amenorrhea and milky nipple discharge. Pregnancy testing is negative, TSH is normal and she takes no medications. Prolactin is 420 ng/mL. Which lesion is most likely?",
    clue: "Galactorrhea accompanies infertility.",
    second: "A man with a large prolactin-secreting pituitary mass reports low libido. Which laboratory pattern best explains his sexual symptoms?",
    link: "Consider the feedback response to low testosterone.",
    follow: "Prolactin reduces hypothalamic stimulation of the gonadal axis."
  },
  {
    key: "acromegaly",
    dx: "Acromegaly",
    page: 279,
    exp: "p04_1",
    finding: "Failure of growth hormone suppression",
    contrast: "Growth hormone excess after growth plate closure enlarges soft tissues and acral bones.",
    take: "IGF-1 reflects growth hormone exposure over time.",
    first: "A 48-year-old with new sleep apnea and bilateral carpal tunnel syndrome has resized his wedding ring twice. His dentist notes widening spaces between teeth. Which disorder connects these findings?",
    clue: "Adult shoe or ring size increases.",
    second: "A patient with a prominent jaw and profuse sweating has repeatedly elevated age-adjusted IGF-1. Which response to oral glucose supports autonomous hormone secretion?",
    link: "Consider normal growth hormone regulation after glucose.",
    follow: "Glucose normally suppresses growth hormone. Persistent secretion supports acromegaly."
  },
  {
    key: "sheehan-syndrome",
    dx: "Sheehan syndrome",
    page: 281,
    exp: "p06_1",
    finding: "Low free T4 without an appropriate TSH rise",
    contrast: "Severe obstetric blood loss can cause ischemic injury to the enlarged anterior pituitary.",
    take: "Failed lactation may be the earliest clue to postpartum pituitary injury.",
    first: "Six months after delivery complicated by hemorrhagic shock, a woman reports that her milk never came in. Her periods have not returned and she has lost axillary hair. What is the diagnosis?",
    clue: "Lactation failed immediately after hemorrhage.",
    second: "A patient with fatigue and cold intolerance after major obstetric bleeding has low prolactin and estradiol. What thyroid pattern would suggest loss of another pituitary function?",
    link: "Ask whether the pituitary can respond to low thyroid hormone.",
    follow: "Loss of thyrotroph function leaves the thyroid without adequate stimulation."
  },
  {
    key: "central-diabetes-insipidus",
    dx: "Central diabetes insipidus",
    page: 280,
    exp: "p05_2",
    finding: "Marked urine concentration after desmopressin",
    contrast: "Deficient vasopressin release causes water loss despite intact renal responsiveness.",
    take: "High plasma tonicity should trigger water conservation.",
    first: "Following pituitary surgery a patient produces 7 L of dilute urine per day. Sodium is 151 mmol/L and glucose is normal. Urine osmolality triples after desmopressin. What is the cause?",
    clue: "The kidney responds to replacement hormone.",
    second: "After a head injury a patient develops intense thirst, hypernatremia and urine osmolality of 95 mOsm/kg. Which response points to deficient hormone release rather than renal resistance?",
    link: "Test whether the collecting duct still responds.",
    follow: "Desmopressin restores collecting duct water reabsorption when the kidneys remain sensitive."
  },
  {
    key: "siadh",
    dx: "SIADH",
    page: 280,
    exp: "p05_0",
    finding: "Urine osmolality above 100 mOsm/kg despite hypotonic plasma",
    contrast: "Persistent antidiuretic activity retains water even when plasma is already dilute.",
    take: "Interpret urine concentration alongside plasma tonicity.",
    first: "A euvolemic patient with small cell lung cancer has sodium 124 mmol/L, low serum osmolality and urine sodium 58 mmol/L. Urine osmolality is 510 mOsm/kg. Renal, adrenal and thyroid tests are normal. What is most likely?",
    clue: "The urine remains concentrated despite hypotonicity.",
    second: "A woman develops hyponatremia after starting an SSRI. She has no edema or volume depletion and adrenal and thyroid function are normal. Which finding favors inappropriate antidiuresis over excess water intake alone?",
    link: "Consider whether free water excretion is intact.",
    follow: "Excess water alone normally suppresses vasopressin and produces maximally dilute urine."
  }
]);
