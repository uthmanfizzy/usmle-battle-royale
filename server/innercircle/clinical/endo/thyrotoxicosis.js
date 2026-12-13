'use strict';

module.exports = require('./section')([
  {
    key: "graves-disease",
    dx: "Graves disease",
    page: 285,
    exp: "p10_2",
    finding: "Positive TSH receptor antibodies",
    contrast: "Antibodies stimulate the entire thyroid and associated orbital inflammation can cause proptosis.",
    take: "Orbitopathy distinguishes Graves disease from most other causes of thyrotoxicosis.",
    first: "A 31-year-old has heat intolerance, a resting pulse of 116 and a smooth goiter with a bruit. Both eyes protrude and she has double vision on upward gaze. Which disorder is most likely?",
    clue: "A vascular goiter accompanies true eye disease.",
    second: "A patient has weight loss, tremor and thickened skin over both shins. TSH is undetectable and free T4 is high. Which finding confirms the likely autoimmune cause?",
    link: "Look for a direct stimulus at the thyroid receptor.",
    follow: "Stimulating antibodies activate thyroid cells even when pituitary TSH is suppressed."
  },
  {
    key: "toxic-adenoma",
    dx: "Toxic adenoma",
    page: 285,
    exp: "p10_1",
    finding: "One hot focus with suppression of the remaining gland",
    contrast: "One autonomous nodule produces enough hormone to suppress TSH and the surrounding gland.",
    take: "A suppressed TSH changes the evaluation of a thyroid nodule.",
    first: "A 56-year-old has palpitations and a solitary thyroid nodule. TSH is low and T3 is elevated. Scintigraphy shows intense tracer activity confined to the nodule. What is the diagnosis?",
    clue: "Only one area remains active.",
    second: "A nonpregnant adult has a single palpable thyroid nodule, suppressed TSH and elevated free T4. Which scan pattern would establish that this nodule is independently making hormone?",
    link: "Compare the nodule with the rest of the gland.",
    follow: "Autonomous tissue continues trapping iodine while the low TSH reduces uptake elsewhere."
  },
  {
    key: "postpartum-thyroiditis",
    dx: "Postpartum thyroiditis",
    page: 283,
    exp: "p08_0",
    finding: "A hypothyroid phase followed by possible recovery",
    contrast: "Painless autoimmune thyroid injury after pregnancy releases stored hormone before stores fall.",
    take: "Recheck thyroid function as postpartum symptoms evolve.",
    first: "Three months after delivery, a woman develops mild tremor and a painless goiter. TSH is low, free T4 is high and TSH receptor antibodies are absent. Two months later she becomes cold and constipated without treatment. What happened?",
    clue: "The hormone excess resolves without antithyroid medication.",
    second: "Eight weeks after childbirth a patient develops painless thyrotoxicosis with low thyroid vascularity. Which subsequent pattern supports a transient destructive process?",
    link: "Follow the sequence after the initial hormone leak.",
    follow: "Damaged follicles first leak hormone and can later become depleted. Some patients remain hypothyroid."
  },
  {
    key: "subacute-granulomatous-thyroiditis",
    dx: "Subacute granulomatous thyroiditis",
    page: 288,
    exp: "p13_1",
    finding: "High ESR with low radioactive iodine uptake",
    contrast: "Painful follicular inflammation can release stored hormone following a viral illness.",
    take: "A tender thyroid and high inflammatory markers suggest de Quervain thyroiditis.",
    first: "A patient recovering from a respiratory illness has fever and anterior neck pain radiating to the ear. The thyroid is exquisitely tender, free T4 is high and ESR is 91 mm/h. Which disorder is most likely?",
    clue: "Pain radiates from the thyroid to the jaw or ear.",
    second: "A nonpregnant adult has painful thyroid enlargement and transient palpitations after a viral syndrome. Which test combination favors destructive inflammation over active hormone synthesis?",
    link: "Distinguish hormone leakage from production.",
    follow: "Inflammation raises ESR while injured follicles take up little new iodine."
  },
  {
    key: "exogenous-thyroid-hormone-excess",
    dx: "Exogenous thyroid hormone excess",
    page: 285,
    exp: "p10_1",
    finding: "Suppressed thyroglobulin with negative thyroglobulin antibodies",
    contrast: "Hormone supplied from outside the gland suppresses endogenous hormone and thyroglobulin release.",
    take: "Low uptake alone cannot distinguish thyroiditis from ingested hormone.",
    first: "A patient with unexplained weight loss has suppressed TSH, high free T4, nearly absent thyroid uptake and very low thyroglobulin without interfering antibodies. There is no goiter. Which source best fits?",
    clue: "The thyroid contributes little circulating thyroglobulin.",
    second: "A patient has palpitations after taking an unregulated slimming product. Thyroid uptake is negligible. Which finding favors ingested hormone over painless destruction of thyroid tissue?",
    link: "Look for evidence of disrupted follicles.",
    follow: "Follicular damage usually releases thyroglobulin along with thyroid hormone. Ingestion suppresses the gland instead."
  }
]);
