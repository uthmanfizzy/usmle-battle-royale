'use strict';

module.exports = require('./section')([
  {
    key: "neonatal-graves-disease",
    dx: "Neonatal Graves disease",
    page: 317,
    exp: "p42_0",
    finding: "Circulating TSH receptor stimulating antibodies",
    contrast: "Maternal stimulating antibodies can cross the placenta even after maternal thyroid ablation.",
    take: "Maternal thyroid status alone does not predict neonatal antibody exposure.",
    first: "A newborn is irritable, tachycardic and losing weight despite frequent feeds. The mother takes levothyroxine after remote thyroid ablation for Graves disease. The infant has high free T4 and suppressed TSH. What is the diagnosis?",
    clue: "The maternal autoimmune history remains relevant after ablation.",
    second: "An infant has a diffuse goiter, sweating and poor weight gain. The mother previously had autoimmune hyperthyroidism. Which finding supports transplacental stimulation of the neonatal thyroid?",
    link: "Consider what can cross the placenta and remain active after birth.",
    follow: "Maternal IgG can transiently stimulate the infant's thyroid until the antibodies clear."
  },
  {
    key: "primary-congenital-hypothyroidism",
    dx: "Primary congenital hypothyroidism",
    page: 317,
    exp: "p42_1",
    finding: "Low free T4 with markedly elevated TSH",
    contrast: "Reduced thyroid hormone slows neonatal metabolism and can impair neurologic development if untreated.",
    take: "Affected infants may initially appear well, making newborn screening essential.",
    first: "A 3-week-old has prolonged jaundice, poor feeding, constipation, a large posterior fontanelle and an umbilical hernia. Newborn screening was missed. Which endocrine disorder fits?",
    clue: "Lethargy and prolonged jaundice accompany a large fontanelle.",
    second: "A newborn screen suggests failure of thyroid hormone production in the gland itself. Which confirmatory serum pattern supports this localization?",
    link: "Consider the intact pituitary response to deficient thyroid hormone.",
    follow: "Loss of thyroid hormone feedback causes a strong pituitary TSH response in primary disease."
  },
  {
    key: "classic-salt-wasting-21-hydroxylase-deficiency",
    dx: "Classic salt-wasting 21-hydroxylase deficiency",
    page: 318,
    exp: "p43_1",
    finding: "Markedly elevated 17-hydroxyprogesterone with hyponatremia and hyperkalemia",
    contrast: "A severe block in cortisol and aldosterone synthesis produces neonatal salt loss and diverts precursors toward androgens.",
    take: "Salt wasting may emerge only after several days of life.",
    first: "A 12-day-old boy with normal external genitalia develops vomiting, dehydration and hypotension. Sodium is 121 mmol/L, potassium 6.8 mmol/L and 17-hydroxyprogesterone is markedly elevated. What is the diagnosis?",
    clue: "A newborn can have normal male genitalia despite severe salt loss.",
    second: "A newborn with virilized external genitalia and a uterus develops progressive dehydration. Which laboratory pattern supports the common salt-wasting form of congenital adrenal hyperplasia?",
    link: "Connect prenatal androgen exposure to postnatal electrolyte loss.",
    follow: "The substrate upstream of the enzyme block accumulates. Mineralocorticoid deficiency causes renal salt wasting."
  },
  {
    key: "nonclassic-21-hydroxylase-deficiency",
    dx: "Nonclassic 21-hydroxylase deficiency",
    page: 318,
    exp: "p43_2",
    finding: "Exaggerated 17-hydroxyprogesterone response to ACTH with normal electrolytes",
    contrast: "Partial enzyme activity preserves adequate salt balance but allows adrenal androgen excess to appear later.",
    take: "Later onset and preserved salt balance favor partial enzyme deficiency.",
    first: "A teenager with early pubic hair development now has hirsutism, irregular menses and severe acne. Blood pressure and electrolytes are normal. Stimulated 17-hydroxyprogesterone is markedly elevated. Which diagnosis best fits?",
    clue: "Androgen excess develops without a neonatal salt crisis.",
    second: "A girl with accelerated growth, early pubic hair and advanced bone age has no breast development or hypertension. Which result suggests partial adrenal 21-hydroxylase impairment?",
    link: "Look for an adrenal source of early androgen exposure.",
    follow: "ACTH stimulation reveals precursor accumulation even when residual enzyme function maintains mineralocorticoid production."
  },
  {
    key: "11-beta-hydroxylase-deficiency",
    dx: "11-beta-hydroxylase deficiency",
    page: 319,
    exp: "p44_0",
    finding: "Elevated deoxycorticosterone and 11-deoxycortisol",
    contrast: "Accumulated deoxycorticosterone raises blood pressure while impaired cortisol synthesis increases ACTH and androgen production.",
    take: "Hypertension helps separate this defect from salt-wasting 21-hydroxylase deficiency.",
    first: "A child has early androgenic hair growth, rapid linear growth, advanced bone age and persistent hypertension. Potassium and plasma renin are low. Which adrenal enzyme defect links androgen excess with mineralocorticoid activity?",
    clue: "Androgen excess coexists with low-renin hypertension.",
    second: "A child with virilization and hypertension has low renin and suppressed aldosterone. Which precursor pattern identifies a block at the final 11-beta hydroxylation step?",
    link: "Follow both adrenal pathways immediately before the blocked step.",
    follow: "Both precursors accumulate upstream of the block. Deoxycorticosterone provides mineralocorticoid activity even when aldosterone is low."
  }
]);
