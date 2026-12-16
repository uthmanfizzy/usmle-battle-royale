'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "polycystic-ovary-syndrome",
    dx: "Polycystic ovary syndrome",
    page: 336,
    exp: "p017_0",
    finding: "Chronic anovulation with gradual androgen excess and insulin resistance",
    contrast: "Chronic irregular ovulation and hyperandrogenism support PCOS after exclusion of mimics.",
    take: "A normal ovarian ultrasound does not exclude PCOS.",
    first: "A 26-year-old has had cycles every two to four months since adolescence. Chin hair developed gradually and her neck has velvety dark plaques. TSH, prolactin and 17-hydroxyprogesterone are normal. What is most likely?",
    clue: "There is no rapid virilization.",
    reason: "Chronic irregular ovulation and hyperandrogenism support PCOS after exclusion of mimics.",
    second: "A patient with longstanding oligomenorrhea and hirsutism has normal ovarian volume on ultrasound. Other endocrine causes have been excluded. Which clinical pattern still supports the suspected syndrome?",
    link: "Ovarian morphology is only one diagnostic domain.",
    follow: "An adult can meet diagnostic criteria through ovulatory dysfunction and hyperandrogenism alone. Insulin resistance often accompanies these findings."
  },
  {
    key: "idiopathic-hirsutism",
    dx: "Idiopathic hirsutism",
    page: 332,
    exp: "p013_0",
    finding: "Regular ovulatory cycles with normal serum androgens",
    contrast: "Local follicular sensitivity can produce terminal hair despite normal circulating androgen levels.",
    take: "Hirsutism does not always indicate systemic androgen excess.",
    first: "A 25-year-old reports stable dark chin hair since puberty. She has regular ovulatory cycles, normal androgen testing and no virilization or medication exposures. Which explanation best fits?",
    clue: "The isolated hair pattern has been stable for years.",
    reason: "Local follicular sensitivity can produce terminal hair despite normal circulating androgen levels.",
    second: "A patient has bothersome terminal hair but no acne, systemic signs or menstrual abnormalities. Which profile most strongly supports increased hair follicle responsiveness alone?",
    link: "Look for preserved ovulation and normal hormone measurements.",
    follow: "Peripheral hair follicle sensitivity can vary independently of circulating testosterone. A normal endocrine evaluation supports this diagnosis of exclusion."
  },
  {
    key: "nonclassic-21-hydroxylase-deficiency",
    dx: "Nonclassic 21-hydroxylase deficiency",
    page: 332,
    exp: "p013_0",
    finding: "Excess 17-hydroxyprogesterone after ACTH stimulation",
    contrast: "Partial impairment of cortisol synthesis diverts steroid precursors toward adrenal androgens.",
    take: "Screen for an adrenal enzyme defect when PCOS has atypical features.",
    first: "A young adult with early pubic hair in childhood now has acne, irregular cycles and hirsutism. Morning 17-hydroxyprogesterone is elevated and rises markedly with cosyntropin. What is the diagnosis?",
    clue: "A steroid precursor accumulates under adrenal stimulation.",
    reason: "Partial impairment of cortisol synthesis diverts steroid precursors toward adrenal androgens.",
    second: "Two sisters have acne and irregular menses resembling PCOS. Which biochemical response would favor an inherited partial block in adrenal steroid synthesis?",
    link: "Challenge the adrenal pathway with ACTH.",
    follow: "Limited 21-hydroxylase activity prevents efficient processing of 17-hydroxyprogesterone. Stimulation amplifies accumulation of this substrate."
  },
  {
    key: "sertoli-leydig-cell-tumor",
    dx: "Sertoli-Leydig cell tumor",
    page: 359,
    exp: "p040_1",
    finding: "Marked testosterone elevation with a unilateral ovarian mass",
    contrast: "An androgen-secreting sex cord stromal tumor can cause rapidly progressive virilization.",
    take: "Rapid voice change warrants evaluation for a virilizing tumor.",
    first: "A 22-year-old develops a deeper voice, temporal hair loss and amenorrhea over four months. Testosterone is markedly elevated, DHEAS is normal and a solid unilateral ovarian lesion is seen. Which tumor fits?",
    clue: "The tempo is faster than typical PCOS.",
    reason: "An androgen-secreting sex cord stromal tumor can cause rapidly progressive virilization.",
    second: "A previously cycling patient develops sudden severe acne and virilization. Which combination points toward a testosterone-producing ovarian neoplasm rather than adrenal disease?",
    link: "Compare the androgen pattern with pelvic imaging.",
    follow: "A discrete ovarian lesion with disproportionate testosterone elevation supports an ovarian source. Histology establishes the tumor subtype."
  },
  {
    key: "cushing-syndrome",
    dx: "Cushing syndrome",
    page: 332,
    exp: "p013_0",
    finding: "Failure of cortisol suppression with proximal weakness",
    contrast: "Cortisol excess produces catabolic changes alongside menstrual disruption and androgenic symptoms.",
    take: "Look for protein breakdown when obesity and irregular cycles coexist.",
    first: "A woman with irregular periods and facial hair has widening purple abdominal striae, easy bruising and difficulty standing from a chair. Blood pressure has risen. Which diagnosis explains the additional findings?",
    clue: "Muscle weakness and thin skin are discriminating features.",
    reason: "Cortisol excess produces catabolic changes alongside menstrual disruption and androgenic symptoms.",
    second: "A patient presumed to have PCOS develops unexplained bruising and fragility fractures. Which finding should shift evaluation toward endogenous glucocorticoid excess?",
    link: "Consider the normal negative feedback response to dexamethasone.",
    follow: "Failure to suppress cortisol on appropriate screening raises suspicion for hypercortisolism and warrants confirmatory evaluation."
  }
]);
