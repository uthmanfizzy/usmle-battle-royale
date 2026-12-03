/**
 * HY Pathology · Endocrine — ADH and water, pituitary, thyroid, thyroid
 * tumours, calcium and parathyroid. The answer is the MECHANISM (HY
 * Diseases · Endocrinology asks for the disease). Format: see pathoCases.js.
 * Topics follow the First Aid endocrine chapter; all wording is original.
 */
export default [
  // ── ADH and water ──────────────────────────────────────────────────────
  {
    id: 'pe_siadh', name: 'ADH secretion not suppressed by low osmolality', chapter: 'pe-water', tag: 'SIADH (drug-induced)',
    s: 'A 70-year-old woman started **carbamazepine** for trigeminal neuralgia 3 weeks ago and is now **confused**. Sodium is 121 mEq/L, with **serum osmolality 255 but urine osmolality 480 mOsm/kg**. She is **euvolaemic**, and **urine sodium is high**.',
    w: {
      'carbamazepine': 'Carbamazepine, SSRIs and cyclophosphamide increase ADH release or its effect on the kidney.',
      'serum osmolality 255 but urine osmolality 480 mOsm/kg': 'Low osmolality should switch ADH off and give dilute urine; concentrated urine means ADH is still acting on V2 receptors in the collecting duct.',
      'euvolaemic': 'Retained water lowers aldosterone and raises ANP and BNP, so sodium is excreted and extracellular volume returns to normal.',
      'confused': 'Low sodium makes brain cells swell.',
      'urine sodium is high': 'Sodium is lost in the urine even though blood sodium is low, which is typical of SIADH.',
    },
    x: 'SIADH is free water retention caused by ADH that is not driven by osmolality or volume: euvolaemic hyponatraemia, urine osmolality above serum osmolality, and continued urinary sodium loss. Causes: head trauma and CNS disorders, ectopic ADH (small cell lung cancer), exogenous hormones (desmopressin, oxytocin), lung disease and drugs (SSRIs, carbamazepine, cyclophosphamide). Treatment: fluid restriction first; then salt tablets, hypertonic saline, diuretics or ADH antagonists (conivaptan, tolvaptan, demeclocycline).',
    hy: ['SIADH: euvolaemic hyponatraemia, urine osmolality > serum osmolality, high urine sodium. Causes: "HEELD-up water" — head trauma, ectopic ADH, exogenous hormones, lung disease, drugs.'],
    lookalikes: {
      pe_polydipsia: 'Primary polydipsia also lowers sodium, but ADH is suppressed and the urine is very dilute.',
      pe_cdi: 'Central diabetes insipidus is a lack of ADH: dilute urine with a HIGH sodium.',
      pe_ndi: 'Nephrogenic diabetes insipidus is ADH resistance: dilute urine with a high sodium.',
    },
    vs: 'pe_polydipsia',
  },
  {
    id: 'pe_cdi', name: 'Deficient ADH release', chapter: 'pe-water', tag: 'Central diabetes insipidus',
    s: 'Two days after surgery for a craniopharyngioma, a 30-year-old passes 8 L of **very dilute urine** a day. Sodium is 151 mEq/L with a **high serum osmolality**. After **desmopressin, urine osmolality rises by more than half**.',
    w: {
      'very dilute urine': 'Without ADH, collecting duct cells insert no aquaporin-2 channels, so water is not reabsorbed.',
      'high serum osmolality': 'Free water is lost faster than it is replaced.',
      'desmopressin, urine osmolality rises by more than half': 'The kidney responds normally to an ADH analogue, so the problem is the missing hormone, not the response to it.',
    },
    x: 'Central diabetes insipidus is reduced ADH release from the hypothalamus or posterior pituitary: idiopathic, trauma, hypoxia, tumour, surgery or infiltrative disease. Water restriction barely concentrates the urine, but desmopressin does. It may be transient if the damage is below the median eminence, since ADH made in the hypothalamus can still reach the blood. Treatment: desmopressin.',
    hy: ['Water restriction then desmopressin: primary polydipsia concentrates with restriction alone; central DI concentrates only after desmopressin; nephrogenic DI concentrates with neither.'],
    lookalikes: {
      pe_ndi: 'Nephrogenic DI does not respond to desmopressin, and ADH levels are normal or high.',
      pe_polydipsia: 'Primary polydipsia has a LOW serum osmolality and concentrates with water restriction alone.',
      pe_siadh: 'SIADH is too much ADH, giving concentrated urine and low sodium.',
    },
    vs: 'pe_ndi',
  },
  {
    id: 'pe_ndi', name: 'Renal resistance to ADH', chapter: 'pe-water', tag: 'Nephrogenic diabetes insipidus',
    s: 'A 45-year-old who has taken **lithium** for 15 years **passes large volumes of dilute urine**. **Sodium is 148 mEq/L** and **ADH is high**. After water restriction and then **desmopressin, urine osmolality barely changes**.',
    w: {
      'lithium': 'Lithium enters collecting duct cells through ENaC and disrupts V2-receptor signalling, so fewer aquaporin-2 channels reach the membrane.',
      'ADH is high': 'The pituitary responds properly to the high osmolality; the kidney ignores the hormone.',
      'desmopressin, urine osmolality barely changes': 'More hormone cannot overcome resistance at the receptor or beyond it.',
      'passes large volumes of dilute urine': 'The kidneys cannot respond to ADH, so they cannot concentrate urine.',
      'Sodium is 148 mEq/L': 'Losing free water in the urine raises the sodium.',
    },
    x: 'Nephrogenic diabetes insipidus is renal resistance to ADH: hereditary (V2-receptor mutation), drugs (lithium, demeclocycline), hypercalcaemia or hypokalaemia. ADH is normal or high. Treatment: manage the cause, a low-solute diet, hydrochlorothiazide, amiloride (blocks lithium entry) and indomethacin.',
    hy: ['Nephrogenic DI causes: V2-receptor mutation, lithium, demeclocycline, hypercalcaemia, hypokalaemia.'],
    lookalikes: {
      pe_cdi: 'Central DI has low ADH and responds strongly to desmopressin.',
      pe_polydipsia: 'Primary polydipsia has low serum osmolality and concentrates the urine with water restriction.',
      pe_siadh: 'SIADH is excess ADH effect with concentrated urine.',
    },
    vs: 'pe_cdi',
  },
  {
    id: 'pe_polydipsia', name: 'Excess water intake suppressing ADH', chapter: 'pe-water', tag: 'Primary polydipsia',
    s: 'A 35-year-old with schizophrenia drinks about 10 L of water a day. Sodium is 129 mEq/L with a **low serum osmolality**, and **ADH is low**. During supervised **water restriction, urine osmolality rises above 700 mOsm/kg**.',
    w: {
      'low serum osmolality': 'Drinking more water than the kidneys can excrete dilutes the blood.',
      'ADH is low': 'Low osmolality correctly switches ADH off, so the urine is dilute.',
      'water restriction, urine osmolality rises above 700 mOsm/kg': 'Once intake stops, ADH rises and the normal kidney concentrates the urine.',
    },
    x: 'Primary polydipsia is excessive water intake, linked to psychiatric illness or hypothalamic lesions affecting the thirst centre. Serum osmolality is low, ADH is low or normal and urine is dilute; water restriction alone concentrates the urine. Treatment: water restriction.',
    hy: ['All three polyuric states (polydipsia, central DI, nephrogenic DI) give dilute urine (specific gravity < 1.006); only polydipsia has a low serum osmolality.'],
    lookalikes: {
      pe_siadh: 'SIADH also lowers sodium, but the urine stays concentrated despite low osmolality.',
      pe_cdi: 'Central DI has high serum osmolality and needs desmopressin to concentrate the urine.',
      pe_ndi: 'Nephrogenic DI has high serum osmolality and cannot concentrate the urine at all.',
    },
    vs: 'pe_siadh',
  },

  // ── Pituitary ──────────────────────────────────────────────────────────
  {
    id: 'pe_gh', name: 'GH excess acting through IGF-1', chapter: 'pe-pituitary', tag: 'Acromegaly (somatotroph adenoma)',
    s: 'A 48-year-old man needs bigger shoes and rings, his teeth have spread apart and he sweats heavily. He has **new diabetes** and hypertension. **IGF-1 is high**, and his **GH does not fall after a 75 g oral glucose load**.',
    w: {
      'new diabetes': 'GH causes insulin resistance (it is diabetogenic).',
      'IGF-1 is high': 'GH acts mostly through IGF-1 made by the liver. IGF-1 is steady through the day, unlike pulsatile GH, so it is the screening test.',
      'GH does not fall after a 75 g oral glucose load': 'High glucose normally suppresses GH; an adenoma secretes regardless.',
    },
    x: 'Acromegaly is GH excess in adults, usually from a pituitary adenoma: a large furrowed tongue, frontal bossing, coarse features, deep voice, sweating, arthropathy, impaired glucose tolerance, hypertension, LVH and HFpEF, the most common cause of death. Before the growth plates fuse, GH excess causes gigantism. Treatment: resection; if not cured, octreotide, pegvisomant (GH receptor antagonist) or dopamine agonists.',
    hy: ['Acromegaly: high IGF-1, GH not suppressed by an oral glucose load, pituitary mass on MRI. Acromegaly in adults, gigantism in juniors.'],
    lookalikes: {
      pe_prl: 'A prolactinoma causes galactorrhoea and hypogonadism, not growth of hands, jaw and tongue.',
      pe_cushing_disease: 'ACTH excess causes central obesity and striae, not bony overgrowth.',
      pe_t2: 'Type 2 diabetes alone does not enlarge the hands, jaw and tongue.',
    },
    vs: 'pe_prl',
  },
  {
    id: 'pe_prl', name: 'Prolactin excess suppressing GnRH', chapter: 'pe-pituitary', tag: 'Prolactinoma',
    s: 'A 28-year-old woman has had **no periods for 8 months** and **milky nipple discharge**. **Pregnancy test is negative**. Prolactin is 220 ng/mL and **MRI shows a pituitary microadenoma**. Her bone density is **low for her age**.',
    w: {
      'no periods for 8 months': 'Prolactin inhibits hypothalamic GnRH, so LH and FSH fall and ovulation stops.',
      'milky nipple discharge': 'Prolactin drives milk production.',
      'low for her age': 'Low oestrogen from the suppressed gonadal axis causes bone loss.',
      'Pregnancy test is negative': 'Pregnancy is the commonest cause of amenorrhoea and must be ruled out.',
      'MRI shows a pituitary microadenoma': 'A prolactinoma is the commonest pituitary tumour.',
    },
    x: 'Prolactin stimulates milk production and inhibits GnRH. A prolactinoma causes amenorrhoea, galactorrhoea, osteoporosis and infertility in women, and low libido, impotence, gynaecomastia and infertility in men. Prolactin is held down mainly by dopamine from the hypothalamus, so dopamine agonists (cabergoline, bromocriptine) are first-line treatment.',
    hy: ['Prolactin is stimulated by TRH, oestrogen, pregnancy and dopamine antagonists; inhibited by dopamine. Breastfeeding raises prolactin and delays ovulation.'],
    lookalikes: {
      pe_dopamine_block: 'Drug-induced hyperprolactinaemia gives the same picture with a normal pituitary MRI.',
      pe_trh_prl: 'Primary hypothyroidism raises prolactin through TRH, with a high TSH.',
      pe_gh: 'A GH-secreting adenoma causes acromegaly.',
    },
    vs: 'pe_dopamine_block',
  },
  {
    id: 'pe_dopamine_block', name: 'Loss of dopamine inhibition of prolactin', chapter: 'pe-pituitary', tag: 'Antipsychotic-induced hyperprolactinaemia',
    s: 'A 24-year-old woman started **risperidone** 3 months ago and now has milky nipple discharge and **missed periods**. **Prolactin is 85 ng/mL**; TSH and pregnancy test are normal, and the **pituitary MRI is normal**.',
    w: {
      'risperidone': 'Dopamine from the tuberoinfundibular pathway continuously inhibits prolactin via D2 receptors; D2 blockers (most antipsychotics, metoclopramide) remove that brake.',
      'pituitary MRI is normal': 'There is no adenoma: a drug is acting on normal lactotrophs.',
      'Prolactin is 85 ng/mL': 'Dopamine blockers raise prolactin modestly, usually below 200 ng/mL.',
      'missed periods': 'High prolactin suppresses GnRH, so the cycle stops.',
    },
    x: 'Prolactin release is tonically inhibited by dopamine, which has a stronger effect on it than TRH does. Dopamine antagonists, such as most antipsychotics and metoclopramide, cause hyperprolactinaemia with galactorrhoea, amenorrhoea and infertility. Oestrogens (OCPs, pregnancy), chest wall injury, nipple stimulation and renal failure (less clearance) also raise prolactin.',
    hy: ['Dopamine antagonists (antipsychotics, metoclopramide) and oestrogens raise prolactin; dopamine agonists (cabergoline, bromocriptine) lower it.'],
    lookalikes: {
      pe_prl: 'A prolactinoma shows a pituitary adenoma on MRI.',
      pe_trh_prl: 'Hypothyroidism raises prolactin through TRH, with a high TSH.',
      pe_sheehan: 'Sheehan syndrome is the opposite: failure to lactate after delivery.',
    },
    vs: 'pe_prl',
  },
  {
    id: 'pe_trh_prl', name: 'Raised TRH stimulating prolactin', chapter: 'pe-pituitary', tag: 'Primary hypothyroidism with galactorrhoea',
    s: 'A 32-year-old woman has **fatigue, constipation, weight gain** and **milky nipple discharge**. Prolactin is mildly raised. **TSH is 40 mU/L with a low free T4**. **Both problems resolve on levothyroxine**.',
    w: {
      'milky nipple discharge': 'TRH stimulates lactotrophs as well as thyrotrophs.',
      'TSH is 40 mU/L with a low free T4': 'Low thyroid hormone removes negative feedback, so hypothalamic TRH rises, and TRH also raises prolactin.',
      'fatigue, constipation, weight gain': 'Low thyroid hormone slows metabolism.',
      'Both problems resolve on levothyroxine': 'Treating the hypothyroidism lowers TRH, so prolactin falls too.',
    },
    x: 'In primary (or secondary) hypothyroidism, TRH rises and stimulates prolactin secretion, which can cause galactorrhoea and menstrual disturbance. Replacing thyroid hormone lowers TRH and corrects the prolactin.',
    hy: ['Always check TSH in hyperprolactinaemia: TRH from hypothyroidism is a reversible cause.'],
    lookalikes: {
      pe_prl: 'A prolactinoma has a normal TSH and a visible adenoma.',
      pe_dopamine_block: 'A dopamine blocker raises prolactin with normal thyroid tests.',
      pe_gh: 'A GH-secreting adenoma causes acromegaly.',
    },
    vs: 'pe_prl',
  },
  {
    id: 'pe_sheehan', name: 'Ischaemic necrosis of the enlarged pituitary', chapter: 'pe-pituitary', tag: 'Sheehan syndrome',
    s: 'A 30-year-old woman **lost 3 L of blood during delivery** and needed a transfusion. Afterwards she **could not breastfeed**, her **periods never returned**, and she now feels cold and tired. **Morning cortisol, free T4, LH and FSH are all low**.',
    w: {
      'could not breastfeed': 'The pituitary enlarges during pregnancy but its blood supply does not, so severe haemorrhage and hypotension infarct it. Prolactin is lost early, so lactation fails.',
      'periods never returned': 'LH and FSH are lost, so the ovaries are not stimulated.',
      'lost 3 L of blood during delivery': 'The pituitary enlarges in pregnancy and needs a lot of blood; shock causes it to infarct.',
      'Morning cortisol, free T4, LH and FSH are all low': 'The pituitary itself is damaged, so all its hormones and their target hormones fall.',
    },
    x: 'Hypopituitarism is undersecretion of pituitary hormones from hypothalamic disease, pituitary surgery, pituitary masses (non-secreting adenoma, craniopharyngioma), empty sella, or Sheehan syndrome: ischaemic infarction of the pregnancy-enlarged pituitary after severe postpartum haemorrhage. Sheehan syndrome presents with failure to lactate, amenorrhoea and cold intolerance; anterior hormones are mainly affected. Treatment: replace glucocorticoids, thyroxine, sex steroids and GH.',
    hy: ['Sheehan syndrome: postpartum haemorrhage → failure to lactate, amenorrhoea, cold intolerance.'],
    lookalikes: {
      pe_secondary_ai: 'Isolated loss of ACTH causes adrenal insufficiency without the other axes failing.',
      pe_cdi: 'Posterior pituitary failure causes polyuria; anterior hormones are spared.',
      pe_prl: 'A prolactinoma causes galactorrhoea, the opposite of failure to lactate.',
    },
    vs: 'pe_secondary_ai',
  },

  // ── Thyroid: too much hormone ──────────────────────────────────────────
  {
    id: 'pe_tsi', name: 'TSH-receptor-stimulating antibodies', chapter: 'pe-hyper', tag: 'Graves disease',
    s: 'A 30-year-old woman has weight loss, tremor and heat intolerance, a **smooth, diffusely enlarged, painless thyroid**, **bulging eyes** and **thick, waxy skin over her shins**. TSH is suppressed and radioactive iodine uptake is diffusely high.',
    w: {
      'smooth, diffusely enlarged, painless thyroid': 'IgG antibodies mimic TSH and stimulate every follicular cell to grow and secrete (type II hypersensitivity).',
      'bulging eyes': 'T cells and antibodies activate orbital fibroblasts, which secrete water-attracting glycosaminoglycans; muscles swell and orbital fat increases.',
      'thick, waxy skin over her shins': 'The same process in dermal fibroblasts causes pretibial myxoedema.',
    },
    x: 'Graves disease is the most common cause of hyperthyroidism. Thyroid-stimulating immunoglobulin stimulates TSH receptors on the thyroid (hyperthyroidism, diffuse goitre), dermal fibroblasts (pretibial myxoedema) and orbital fibroblasts (orbitopathy, treated with glucocorticoids). It often presents during stress such as pregnancy, can cross the placenta to cause transient neonatal hyperthyroidism, and is associated with HLA-DR3 and HLA-B8. Histology: tall, crowded follicular cells with scalloped colloid.',
    hy: ['Graves: TSI (IgG, type II hypersensitivity); diffuse goitre, ophthalmopathy, pretibial myxoedema.'],
    lookalikes: {
      pe_tmng: 'Toxic multinodular goitre shows patchy hot nodules and has no eye or skin signs.',
      pe_granulomatous: 'De Quervain thyroiditis is painful, with LOW iodine uptake.',
      pe_exogenous: 'Exogenous thyroid hormone gives a small gland with low uptake.',
    },
    vs: 'pe_tmng',
  },
  {
    id: 'pe_tmng', name: 'Autonomous nodules working independently of TSH', chapter: 'pe-hyper', tag: 'Toxic multinodular goitre',
    s: 'A 68-year-old woman **from an iodine-poor region** has **atrial fibrillation and weight loss**. Her thyroid is **lumpy and enlarged**. A radioiodine scan shows **several hot nodules with the rest of the gland suppressed**. **There are no eye signs**.',
    w: {
      'lumpy and enlarged': 'Years of nodular goitre precede the toxic phase.',
      'several hot nodules with the rest of the gland suppressed': 'Follicular cells in these nodules make hormone without TSH (TSH-receptor mutations in about 60%), so they take up iodine while normal tissue, with TSH suppressed, goes quiet. Hot nodules are rarely malignant.',
      'from an iodine-poor region': 'Iodine deficiency drives goitre growth, and nodules can later become autonomous.',
      'atrial fibrillation and weight loss': 'Excess thyroid hormone speeds up the heart and metabolism.',
      'There are no eye signs': 'Eye disease points to Graves; its absence fits a toxic nodular goitre.',
    },
    x: 'Toxic multinodular goitre is focal patches of hyperfunctioning follicular cells, distended with colloid, working independently of TSH. T3 and T4 are released in excess. Hot nodules on a radioiodine scan are rarely malignant.',
    hy: ['Smooth goitre: Graves, Hashimoto, iodine deficiency, TSH-secreting adenoma. Nodular goitre: toxic multinodular goitre, adenoma, cancer, cyst.'],
    lookalikes: {
      pe_tsi: 'Graves disease gives diffuse uptake with eye and skin signs.',
      pe_jodbasedow: 'Jod-Basedow is a nodular goitre tipped into thyrotoxicosis by an iodine load.',
      pe_exogenous: 'Exogenous thyroid hormone suppresses uptake throughout the gland.',
    },
    vs: 'pe_tsi',
  },
  {
    id: 'pe_jodbasedow', name: 'Iodine load fuelling an autonomous thyroid', chapter: 'pe-hyper', tag: 'Jod-Basedow phenomenon',
    s: 'A 72-year-old man with **a long-standing nodular goitre**, previously euthyroid, has **a CT scan with iodinated contrast**. Three weeks later he has palpitations and weight loss, with a suppressed TSH and high free T4.',
    w: {
      'a CT scan with iodinated contrast': 'Autonomous nodules make as much hormone as iodine allows; a sudden iodine load lets them overproduce. A normal gland would shut down briefly instead.',
      'a long-standing nodular goitre': 'Autonomous nodules make extra hormone when they suddenly get a lot of iodine (Jod-Basedow).',
    },
    x: 'Jod-Basedow phenomenon is thyrotoxicosis after an iodine load (contrast, amiodarone, supplements) in a patient with autonomous thyroid tissue or iodine deficiency. It is the opposite of the Wolff-Chaikoff effect, in which excess iodine briefly inhibits thyroid peroxidase in a normal gland.',
    hy: ['Iodine excess: Wolff-Chaikoff (↓ hormone, normal gland) vs Jod-Basedow (↑ hormone, autonomous or iodine-deficient gland).'],
    lookalikes: {
      pe_wolff: 'Wolff-Chaikoff is the opposite: excess iodine temporarily switches off thyroid peroxidase and lowers hormone output.',
      pe_tmng: 'Toxic multinodular goitre becomes toxic without a trigger such as contrast.',
      pe_exogenous: 'Exogenous thyroid hormone causes thyrotoxicosis with a small, quiet gland.',
    },
    vs: 'pe_wolff',
  },
  {
    id: 'pe_exogenous', name: 'Exogenous thyroid hormone', chapter: 'pe-hyper', tag: 'Factitious thyrotoxicosis',
    s: 'A 26-year-old nurse trying to lose weight has palpitations and tremor. Her thyroid is **small and painless**. TSH is suppressed and free T4 high, **radioactive iodine uptake is very low**, and **serum thyroglobulin is low**.',
    w: {
      'small and painless': 'With TSH suppressed, the gland itself becomes quiet and shrinks.',
      'radioactive iodine uptake is very low': 'The gland is not making hormone.',
      'serum thyroglobulin is low': 'Thyroglobulin rises when the gland makes or leaks hormone; tablets contain none, so it is low (it is high in thyroiditis).',
    },
    x: 'Exogenous thyrotoxicosis is excess intake of thyroid hormone; suspect it in someone trying to lose weight. TSH receptor antibodies, radioactive iodine uptake and thyroid blood flow on ultrasound help separate it from endogenous hyperthyroidism. Other causes of thyrotoxicosis include struma ovarii, contrast (Jod-Basedow) and drug-induced thyroiditis (amiodarone, lithium).',
    hy: ['Low radioiodine uptake + high thyroglobulin = thyroiditis; low uptake + low thyroglobulin = exogenous hormone.'],
    lookalikes: {
      pe_granulomatous: 'Thyroiditis also has low uptake, but the gland is tender or enlarged and thyroglobulin is HIGH.',
      pe_tsi: 'Graves disease has a large gland with high, diffuse uptake.',
      pe_tmng: 'Toxic multinodular goitre has hot nodules on the scan.',
    },
    vs: 'pe_granulomatous',
  },
  {
    id: 'pe_granulomatous', name: 'Inflammatory release of stored thyroid hormone', chapter: 'pe-hyper', tag: 'Subacute granulomatous (de Quervain) thyroiditis',
    s: 'Two weeks after a flu-like illness, a 40-year-old woman has **an exquisitely tender thyroid**, pain spreading to her jaw, fever and palpitations. **ESR is 90 mm/h**. TSH is suppressed, but **radioactive iodine uptake is very low**.',
    w: {
      'an exquisitely tender thyroid': 'Granulomatous inflammation, often after a virus, destroys follicles ("de Quervain is associated with pain").',
      'ESR is 90 mm/h': 'Marked systemic inflammation.',
      'radioactive iodine uptake is very low': 'The hormone comes from damaged follicles spilling stored colloid, not from new synthesis, and the high hormone suppresses TSH, so iodine uptake falls.',
    },
    x: 'Subacute granulomatous thyroiditis is usually self-limited: transient hyperthyroidism, then euthyroid, then hypothyroid, then euthyroid again. It often follows a viral infection. Findings: high ESR, jaw pain, a very tender thyroid; histology shows granulomatous inflammation.',
    hy: ['Painful thyroid + high ESR + low uptake after a viral illness = de Quervain thyroiditis.'],
    lookalikes: {
      pe_exogenous: 'Exogenous thyroid hormone also lowers uptake, but the gland is not tender and thyroglobulin is low.',
      pe_tsi: 'Graves disease has high uptake and a painless gland.',
      pe_tpo_ab: 'Painless (Hashimoto or postpartum) thyroiditis can also cause transient thyrotoxicosis, but without pain or a high ESR.',
    },
    vs: 'pe_tpo_ab',
  },

  // ── Thyroid: too little hormone ────────────────────────────────────────
  {
    id: 'pe_tpo_ab', name: 'Autoimmune destruction of thyroid follicles', chapter: 'pe-hypo', tag: 'Hashimoto thyroiditis',
    s: 'A 45-year-old woman has tiredness, weight gain, constipation and dry skin. Her thyroid is **moderately enlarged and painless**. TSH is high and free T4 low, and **anti-thyroid peroxidase antibodies** are strongly positive. Biopsy shows **lymphoid follicles with germinal centres** and large pink Hürthle cells.',
    w: {
      'moderately enlarged and painless': 'Lymphocytic infiltration enlarges the gland without pain.',
      'anti-thyroid peroxidase antibodies': 'Antimicrosomal (anti-TPO) and antithyroglobulin antibodies mark the autoimmune process.',
      'lymphoid follicles with germinal centres': 'The gland is infiltrated by lymphocytes that destroy follicles; surviving cells become Hürthle cells.',
    },
    x: 'Hashimoto (chronic autoimmune) thyroiditis is the most common cause of hypothyroidism where iodine is sufficient. It is associated with HLA-DR3 and raises the risk of primary thyroid lymphoma (usually diffuse large B-cell). It may start with transient hyperthyroidism ("hashitoxicosis") as follicles rupture. Postpartum thyroiditis is a mild, self-limited variant within a year of delivery.',
    hy: ['Hashimoto: anti-TPO and antithyroglobulin antibodies; Hürthle cells and lymphoid aggregates with germinal centres; risk of thyroid lymphoma.'],
    lookalikes: {
      pe_riedel: 'Riedel thyroiditis is a rock-hard, fixed gland replaced by fibrosis.',
      pe_granulomatous: 'De Quervain thyroiditis is painful with a high ESR.',
      pe_wolff: 'Iodine excess (amiodarone) can cause hypothyroidism without antibodies or lymphoid follicles.',
    },
    vs: 'pe_riedel',
  },
  {
    id: 'pe_riedel', name: 'IgG4-related fibrosis replacing the thyroid', chapter: 'pe-hypo', tag: 'Riedel thyroiditis',
    s: 'A 50-year-old man has a slowly growing, **rock-hard, fixed, painless thyroid** with hoarseness and difficulty swallowing. He also has **retroperitoneal fibrosis**. Biopsy shows the gland **replaced by dense fibrous tissue** with an inflammatory infiltrate and no cancer.',
    w: {
      'rock-hard, fixed, painless thyroid': 'Fibrosis spreads beyond the capsule into trachea and oesophagus, mimicking anaplastic carcinoma.',
      'retroperitoneal fibrosis': 'Riedel thyroiditis can be part of IgG4-related disease, with autoimmune pancreatitis, retroperitoneal fibrosis and noninfectious aortitis.',
      'replaced by dense fibrous tissue': 'Thyroid tissue is lost, so about a third of patients become hypothyroid.',
    },
    x: 'Riedel (invasive fibrous) thyroiditis replaces the thyroid with fibrous tissue and inflammatory infiltrate. It may be part of IgG4-related disease. Findings: a slowly enlarging, hard, fixed, painless thyroid; fibrosis may extend to local structures and mimic anaplastic carcinoma. Hypothyroidism occurs in a third.',
    hy: ['Rock-hard, fixed, painless thyroid: Riedel thyroiditis (benign fibrosis) vs anaplastic carcinoma (malignant, rapid).'],
    lookalikes: {
      pe_anaplastic: 'Anaplastic carcinoma also forms a hard, fixed mass, but grows fast and shows pleomorphic malignant cells.',
      pe_tpo_ab: 'Hashimoto thyroiditis is a rubbery, painless gland with lymphoid follicles.',
      pe_granulomatous: 'De Quervain thyroiditis is tender with granulomas.',
    },
    vs: 'pe_anaplastic',
  },
  {
    id: 'pe_wolff', name: 'Iodine excess switching off thyroid peroxidase', chapter: 'pe-hypo', tag: 'Wolff-Chaikoff effect (amiodarone)',
    s: 'A 70-year-old man started **amiodarone** for atrial fibrillation 2 months ago and now **feels tired and cold, with a TSH of 18 mU/L and low free T4**. Each amiodarone tablet carries a **large iodine load**.',
    w: {
      'amiodarone': 'Amiodarone is about one-third iodine by weight and also blocks peripheral conversion of T4 to T3.',
      'large iodine load': 'A sudden excess of iodide temporarily switches off thyroid peroxidase (organification), lowering T3 and T4 synthesis. A normal gland escapes within days; one with underlying autoimmune thyroiditis may not.',
      'feels tired and cold, with a TSH of 18 mU/L and low free T4': 'A large iodine load blocks thyroid hormone synthesis (Wolff-Chaikoff), and some patients cannot escape it, so they become hypothyroid.',
    },
    x: 'The Wolff-Chaikoff effect is protective autoregulation: sudden exposure to excess iodine temporarily turns off thyroid peroxidase, reducing T3 and T4 production. Iodine excess, amiodarone and lithium can cause hypothyroidism; iodine deficiency is the most common cause worldwide (with goitre).',
    hy: ['Thyroid peroxidase: oxidation, organification of iodine, coupling of MIT and DIT. Inhibited by PTU and methimazole, and briefly by excess iodine.'],
    lookalikes: {
      pe_jodbasedow: 'Jod-Basedow is the opposite: iodine drives an autonomous gland into thyrotoxicosis.',
      pe_tpo_ab: 'Hashimoto hypothyroidism has antibodies and lymphoid infiltration.',
      pe_euthyroid_sick: 'Euthyroid sick syndrome lowers T3 with a NORMAL TSH.',
    },
    vs: 'pe_jodbasedow',
  },
  {
    id: 'pe_euthyroid_sick', name: 'Reduced peripheral T4-to-T3 conversion', chapter: 'pe-hypo', tag: 'Nonthyroidal illness (euthyroid sick) syndrome',
    s: 'A 60-year-old in intensive care with septic shock has thyroid tests sent. **Total T3 is low**, **reverse T3 is high**, and **T4 and TSH are normal**. **He is on high-dose hydrocortisone**.',
    w: {
      'Total T3 is low': 'Severe illness, fasting and glucocorticoids inhibit 5′-deiodinase, so less T4 becomes active T3.',
      'reverse T3 is high': 'T4 is diverted to inactive reverse T3, and reverse T3 is cleared more slowly.',
      'He is on high-dose hydrocortisone': 'Steroids and severe illness block T4 to T3 conversion and favour reverse T3.',
      'T4 and TSH are normal': 'The thyroid itself is working; this is the body\'s response to illness.',
    },
    x: 'In nonthyroidal illness (euthyroid sick) syndrome, critically ill patients have low T3 with normal or low T4 and a normal TSH. Thyroid hormone is not given; the values recover with the illness. 5′-Deiodinase, which converts T4 to T3 in tissues, is activated by GH and inhibited by glucocorticoids, β-blockers and PTU.',
    hy: ['Low T3, normal TSH in a critically ill patient = euthyroid sick syndrome; do not treat.'],
    lookalikes: {
      pe_tbg: 'A TBG change alters total T3 and T4 together, while free hormone and TSH stay normal.',
      pe_tpo_ab: 'Hashimoto hypothyroidism has a high TSH.',
      pe_wolff: 'Iodine-induced hypothyroidism has a high TSH and low T4.',
    },
    vs: 'pe_tbg',
  },
  {
    id: 'pe_tbg', name: 'Raised thyroxine-binding globulin', chapter: 'pe-hypo', tag: 'Pregnancy or oestrogen',
    s: 'A 27-year-old woman, 12 weeks pregnant, feels well. **Total T4 is high**, but **free T4 and TSH are normal**.',
    w: {
      'Total T4 is high': 'Oestrogen increases liver TBG synthesis; more hormone is bound, so total T4 rises.',
      'free T4 and TSH are normal': 'Only free hormone is active and feeds back; the gland makes more until free T4 is normal again.',
    },
    x: 'Most circulating T3 and T4 is bound to thyroxine-binding globulin and is inactive. TBG rises in pregnancy and with OCPs (oestrogen), raising total T3 and T4; it falls with steroid use, nephrotic syndrome and cirrhosis, lowering total T3 and T4. Free hormone and TSH stay normal, and no treatment is needed.',
    hy: ['Bound T3/T4 is inactive. ↑ TBG: pregnancy, OCPs. ↓ TBG: steroids, nephrotic syndrome, cirrhosis.'],
    lookalikes: {
      pe_euthyroid_sick: 'Euthyroid sick syndrome lowers T3 specifically, with high reverse T3.',
      pe_tsi: 'Graves disease raises FREE T4 and suppresses TSH.',
      pe_exogenous: 'Exogenous hormone raises free T4 and suppresses TSH.',
    },
    vs: 'pe_tsi',
  },
  {
    id: 'pe_dysgenesis', name: 'Absent or misplaced thyroid tissue', chapter: 'pe-hypo', tag: 'Congenital hypothyroidism (dysgenesis)',
    s: 'A 3-month-old who missed newborn screening is **sluggish, pale and puffy-faced**, with a **protruding umbilicus**, a large tongue and prolonged jaundice. Ultrasound finds **no thyroid in the neck**, but a scan shows **thyroid tissue at the base of the tongue**.',
    w: {
      'sluggish, pale and puffy-faced': 'Glycosaminoglycans build up in the tissues (myxoedema) and metabolism slows.',
      'protruding umbilicus': 'Umbilical hernia from poor muscle tone.',
      'no thyroid in the neck': 'Thyroid dysgenesis (agenesis, hypoplasia or ectopy) is the most common cause where iodine is sufficient.',
      'thyroid tissue at the base of the tongue': 'The thyroid starts as a diverticulum from the floor of the primitive pharynx (foramen caecum) and descends; arrested descent leaves a lingual thyroid, the most common ectopic site.',
    },
    x: 'Congenital hypothyroidism is most often caused by thyroid dysgenesis or by dyshormonogenesis (eg, thyroid peroxidase mutations). Findings: a pot-bellied, pale, puffy-faced child with a protruding umbilicus and tongue and poor brain development. Removing a lingual thyroid can cause hypothyroidism if it is the only thyroid tissue.',
    hy: ['Congenital hypothyroidism "6 Ps": pot-bellied, pale, puffy-faced, protruding umbilicus, protuberant tongue, poor brain development.'],
    lookalikes: {
      pe_tpo_ab: 'Hashimoto thyroiditis is an acquired autoimmune disease of older children and adults.',
      pe_euthyroid_sick: 'Euthyroid sick syndrome is low T3 in critical illness with a normal TSH.',
      pe_wolff: 'Iodine excess causes temporary hypothyroidism in a normally placed gland.',
    },
    vs: 'pe_tpo_ab',
  },

  // ── Thyroid tumours ────────────────────────────────────────────────────
  {
    id: 'pe_papillary', name: 'RET/PTC rearrangement or BRAF mutation', chapter: 'pe-thyca', tag: 'Papillary thyroid carcinoma',
    s: 'A 35-year-old woman who had **neck irradiation as a child** has a thyroid nodule and a **palpable lymph node**. FNA shows cells with **empty-looking nuclei with central clearing and nuclear grooves**, plus laminated calcifications.',
    w: {
      'neck irradiation as a child': 'Ionising radiation breaks chromosomes and can create RET/PTC fusion genes.',
      'palpable lymph node': 'Papillary carcinoma spreads through lymphatics but still has a good prognosis.',
      'empty-looking nuclei with central clearing and nuclear grooves': '"Orphan Annie" eye nuclei with grooves are diagnostic; the laminated calcifications are psammoma bodies.',
    },
    x: 'Papillary carcinoma is the most common thyroid cancer, with a good prognosis. Features: empty-appearing nuclei with central clearing, psammoma bodies and nuclear grooves. Risk rises with RET/PTC rearrangements, BRAF mutations and childhood irradiation. Thyroid cancers are diagnosed by FNA and treated by thyroidectomy.',
    hy: ['Thyroidectomy complications: hypocalcaemia (parathyroids), hoarseness (recurrent laryngeal nerve, near the inferior thyroid artery), loss of voice tenor (external branch of superior laryngeal nerve).'],
    lookalikes: {
      pe_follicular: 'Follicular carcinoma (RAS, PAX8-PPARγ) spreads by blood and is defined by capsular and vascular invasion, not nuclear features.',
      pe_medullary: 'Medullary carcinoma makes calcitonin and has amyloid stroma.',
      pe_anaplastic: 'Anaplastic carcinoma is a rapidly growing mass of pleomorphic cells in older people.',
    },
    vs: 'pe_follicular',
  },
  {
    id: 'pe_follicular', name: 'RAS mutation or PAX8-PPARγ translocation', chapter: 'pe-thyca', tag: 'Follicular thyroid carcinoma',
    s: 'A 55-year-old woman with a thyroid nodule presents with a **lytic bone lesion in her hip**. Thyroidectomy shows uniform follicles that **invade through the capsule and into blood vessels**. Her earlier FNA had **not been able to say whether it was benign**.',
    w: {
      'lytic bone lesion in her hip': 'Follicular carcinoma commonly spreads through the blood to bone and lung.',
      'invade through the capsule and into blood vessels': 'Capsular and vascular invasion is what separates follicular carcinoma from follicular adenoma.',
      'not been able to say whether it was benign': 'Cytology shows follicular cells either way; invasion can only be judged on the whole capsule.',
    },
    x: 'Follicular carcinoma has a good prognosis. It invades the tumour capsule and vessels (unlike follicular adenoma), has uniform follicles and often spreads through the blood. It is associated with RAS mutations and PAX8-PPARγ translocations. FNA cannot reliably separate follicular adenoma from carcinoma.',
    hy: ['Follicular carcinoma vs adenoma: capsular or vascular invasion; FNA cannot tell them apart.'],
    lookalikes: {
      pe_adenoma: 'Follicular adenoma looks the same on FNA but has an intact capsule and no vascular invasion.',
      pe_papillary: 'Papillary carcinoma spreads to lymph nodes and is diagnosed by its nuclei.',
      pe_anaplastic: 'Anaplastic carcinoma is a rapidly enlarging, pleomorphic tumour with compression symptoms.',
    },
    vs: 'pe_adenoma',
  },
  {
    id: 'pe_adenoma', name: 'Encapsulated benign follicular growth', chapter: 'pe-thyca', tag: 'Thyroid (follicular) adenoma',
    s: 'A 40-year-old woman has a single 2 cm thyroid nodule that is **"cold" on a radioiodine scan**. **She is euthyroid**. Lobectomy shows a nodule of normal-looking follicles with an **intact fibrous capsule and no vascular invasion**.',
    w: {
      '"cold" on a radioiodine scan': 'Most adenomas are non-functioning; rarely an autonomous adenoma is "hot" and causes hyperthyroidism.',
      'intact fibrous capsule and no vascular invasion': 'No capsular or vascular invasion, unlike follicular carcinoma.',
      'She is euthyroid': 'Most follicular adenomas do not make extra hormone.',
    },
    x: 'A thyroid adenoma is a benign solitary growth, most often follicular. Most are non-functioning ("cold"); rarely they make thyroid hormone autonomously ("hot" or "toxic"). There is no capsular or vascular invasion.',
    hy: ['Cold nodule: needs FNA to exclude cancer. Hot nodule: rarely malignant.'],
    lookalikes: {
      pe_follicular: 'Follicular carcinoma invades its capsule and vessels.',
      pe_papillary: 'Papillary carcinoma has Orphan Annie nuclei, grooves and psammoma bodies.',
      pe_tmng: 'Toxic multinodular goitre has several hot nodules with hyperthyroidism.',
    },
    vs: 'pe_follicular',
  },
  {
    id: 'pe_medullary', name: 'Calcitonin-secreting C-cell tumour', chapter: 'pe-thyca', tag: 'Medullary thyroid carcinoma',
    s: 'A 30-year-old man has a thyroid nodule and watery diarrhoea. **Serum calcitonin is very high**. Histology shows sheets of polygonal cells in a **stroma that stains with Congo red**. His father had a **phaeochromocytoma**.',
    w: {
      'Serum calcitonin is very high': 'Parafollicular C cells, derived from the 4th pharyngeal pouch, make calcitonin.',
      'stroma that stains with Congo red': 'Calcitonin deposits as amyloid in the tumour stroma.',
      'phaeochromocytoma': 'Medullary carcinoma plus phaeochromocytoma suggests MEN2 from a germline RET mutation.',
    },
    x: 'Medullary carcinoma arises from parafollicular C cells and produces calcitonin; sheets of polygonal cells sit in an amyloid stroma. It is associated with MEN2A and MEN2B (RET mutations), for which prophylactic thyroidectomy is advised.',
    hy: ['Medullary carcinoma: C cells, calcitonin, amyloid (Congo red), MEN2A/2B (RET).'],
    lookalikes: {
      pe_papillary: 'Papillary carcinoma arises from follicular cells and makes thyroglobulin, not calcitonin.',
      pe_follicular: 'Follicular carcinoma arises from follicular cells and spreads through blood.',
      pe_anaplastic: 'Anaplastic carcinoma is pleomorphic and rapidly growing, in older people.',
    },
    vs: 'pe_papillary',
  },
  {
    id: 'pe_anaplastic', name: 'Dedifferentiation of a well-differentiated cancer', chapter: 'pe-thyca', tag: 'Anaplastic (undifferentiated) carcinoma',
    s: 'A 75-year-old woman with a long-standing thyroid nodule has a **neck mass that has doubled in size in a month**, with **breathlessness, difficulty swallowing and hoarseness**. Biopsy shows **pleomorphic giant cells with many mitoses**.',
    w: {
      'neck mass that has doubled in size in a month': 'Undifferentiated tumours grow very fast.',
      'breathlessness, difficulty swallowing and hoarseness': 'The tumour compresses or invades the trachea, oesophagus and recurrent laryngeal nerve.',
      'pleomorphic giant cells with many mitoses': 'Most arise by dedifferentiation of an existing follicular or papillary carcinoma, which gains further mutations.',
    },
    x: 'Anaplastic (undifferentiated) carcinoma affects older patients and presents as a rapidly enlarging neck mass with compressive symptoms. It has a very poor prognosis. It is made of pleomorphic cells with frequent mitoses and may arise de novo but most often from dedifferentiation of a pre-existing follicular or papillary carcinoma.',
    hy: ['Anaplastic carcinoma: older patient, rapidly growing mass, compression symptoms, very poor prognosis.'],
    lookalikes: {
      pe_riedel: 'Riedel thyroiditis is also hard and fixed, but grows slowly and shows fibrosis, not cancer.',
      pe_follicular: 'Follicular carcinoma is well differentiated with a good prognosis.',
      pe_medullary: 'Medullary carcinoma makes calcitonin and has amyloid stroma.',
    },
    vs: 'pe_riedel',
  },

  // ── Calcium and parathyroid ────────────────────────────────────────────
  {
    id: 'pe_pth_adenoma', name: 'Autonomous PTH secretion', chapter: 'pe-calcium', tag: 'Primary hyperparathyroidism',
    s: 'A 55-year-old woman has **kidney stones**, **constipation, polyuria and low mood**. Calcium is 11.8 mg/dL, **phosphate is low**, and **PTH is high**. **Imaging finds a single enlarged parathyroid gland**.',
    w: {
      'kidney stones': 'So much calcium is filtered that urine calcium rises even though PTH increases reabsorption.',
      'phosphate is low': 'PTH reduces phosphate reabsorption in the proximal tubule ("phosphate-trashing hormone").',
      'PTH is high': 'High calcium should suppress PTH; an adenoma ignores calcium-sensing feedback.',
      'constipation, polyuria and low mood': 'High calcium causes constipation, polyuria and psychiatric symptoms.',
      'Imaging finds a single enlarged parathyroid gland': 'A single adenoma is the commonest cause of primary hyperparathyroidism.',
    },
    x: 'Primary hyperparathyroidism is usually a parathyroid adenoma or hyperplasia: hypercalcaemia, hypercalciuria (stones), polyuria, hypophosphataemia, high PTH, high ALP and high urinary cAMP. Most patients have no symptoms; others have bone pain, weakness, constipation, abdominal or flank pain and psychiatric symptoms ("stones, thrones, bones, groans, psychiatric overtones"). Osteitis fibrosa cystica: cystic bone spaces filled with brown fibrous tissue.',
    hy: ['PTH: ↑ Ca2+, ↓ phosphate, ↑ urinary phosphate and cAMP, ↑ calcitriol (1α-hydroxylase in the proximal tubule), RANK-L → osteoclasts.'],
    lookalikes: {
      pe_casr: 'Familial hypocalciuric hypercalcaemia also has high calcium with normal-to-high PTH, but urine calcium is LOW.',
      pe_tertiary: 'Tertiary hyperparathyroidism follows long-standing kidney failure, with very high PTH and high phosphate.',
      pe_secondary_ckd: 'Secondary hyperparathyroidism has LOW calcium driving the PTH.',
    },
    vs: 'pe_casr',
  },
  {
    id: 'pe_casr', name: 'Insensitive calcium-sensing receptor', chapter: 'pe-calcium', tag: 'Familial hypocalciuric hypercalcaemia',
    s: 'A healthy 30-year-old has calcium of 10.9 mg/dL on routine testing. **PTH is upper-normal**, and **24-hour urine calcium is very low**. Her father and sister have **the same mildly raised calcium**, **with no stones or bone disease**.',
    w: {
      '24-hour urine calcium is very low': 'The defective receptor in the kidney also under-senses calcium, so the tubule keeps reabsorbing it.',
      'the same mildly raised calcium': 'Autosomal dominant loss of function in the G-protein-coupled calcium-sensing receptor: a higher calcium is needed to suppress PTH.',
      'PTH is upper-normal': 'The calcium-sensing receptor is less sensitive, so PTH is not suppressed at a higher calcium.',
      'with no stones or bone disease': 'Familial hypocalciuric hypercalcaemia is harmless and needs no surgery.',
    },
    x: 'Familial hypocalciuric hypercalcaemia is autosomal dominant: defective G-coupled calcium-sensing receptors in the parathyroids and kidneys. A higher calcium is needed to suppress PTH, and the kidneys over-reabsorb calcium, giving mild hypercalcaemia and hypocalciuria with normal to high PTH. It is benign, and parathyroidectomy does not help.',
    hy: ['High calcium with low urine calcium: think FHH before operating for primary hyperparathyroidism.'],
    lookalikes: {
      pe_pth_adenoma: 'Primary hyperparathyroidism has high urine calcium and can cause stones and bone disease.',
      pe_tertiary: 'Tertiary hyperparathyroidism occurs after years of kidney failure.',
      pe_hypomag: 'Severe hypomagnesaemia suppresses PTH and lowers calcium.',
    },
    vs: 'pe_pth_adenoma',
  },
  {
    id: 'pe_secondary_ckd', name: 'Phosphate retention and low calcitriol', chapter: 'pe-calcium', tag: 'Secondary hyperparathyroidism (CKD)',
    s: 'A 60-year-old on haemodialysis has **low calcium**, **high phosphate**, a high ALP and a PTH of 450 pg/mL. **1,25-dihydroxyvitamin D is low**. He has bone pain.',
    w: {
      'low calcium': 'Low calcium is the main stimulus for PTH secretion.',
      'high phosphate': 'Failing kidneys cannot excrete phosphate; phosphate binds calcium and directly stimulates PTH.',
      '1,25-dihydroxyvitamin D is low': 'Damaged proximal tubules make less 1α-hydroxylase, so less calcium is absorbed from the gut.',
    },
    x: 'Secondary hyperparathyroidism is parathyroid hyperplasia driven by low calcium absorption and/or high phosphate, most often in chronic kidney disease. CKD gives hypocalcaemia with HYPERphosphataemia (most other causes, such as vitamin D deficiency, have low phosphate), high ALP and high PTH. Renal osteodystrophy is the resulting bone disease. Treatment includes phosphate binders (sevelamer), calcitriol and cinacalcet.',
    hy: ['Cinacalcet sensitises the calcium-sensing receptor and lowers PTH; sevelamer binds phosphate in the gut.'],
    lookalikes: {
      pe_tertiary: 'Tertiary hyperparathyroidism has HIGH calcium with autonomous PTH.',
      pe_pth_adenoma: 'Primary hyperparathyroidism has high calcium and low phosphate.',
      pe_pseudohypo: 'Pseudohypoparathyroidism also has low calcium, high phosphate and high PTH, but with normal kidneys and short 4th and 5th fingers.',
    },
    vs: 'pe_tertiary',
  },
  {
    id: 'pe_tertiary', name: 'Autonomous parathyroid hyperplasia after long CKD', chapter: 'pe-calcium', tag: 'Tertiary hyperparathyroidism',
    s: 'A 45-year-old has been on **dialysis for 12 years**. His **calcium has risen to 11.5 mg/dL** even though calcitriol and calcium supplements were stopped, and his **PTH is 1500 pg/mL**.',
    w: {
      'calcium has risen to 11.5 mg/dL': 'The glands no longer turn down in response to calcium.',
      'PTH is 1500 pg/mL': 'Years of stimulation make the hyperplastic glands secrete on their own.',
      'dialysis for 12 years': 'Years of kidney failure with low calcium and high phosphate push the parathyroids to grow.',
    },
    x: 'Tertiary hyperparathyroidism is refractory, autonomous hyperparathyroidism after long-standing secondary disease in end-stage renal disease: very high PTH with high calcium. It often needs parathyroidectomy or cinacalcet.',
    hy: ['PTH vs calcium: primary — high PTH, high Ca; secondary — high PTH, low Ca; tertiary — very high PTH, high Ca; hypoparathyroidism — low PTH, low Ca.'],
    lookalikes: {
      pe_secondary_ckd: 'Secondary hyperparathyroidism has LOW calcium driving the PTH.',
      pe_pth_adenoma: 'Primary hyperparathyroidism occurs with normal kidneys and low phosphate.',
      pe_casr: 'FHH has mild hypercalcaemia with low urine calcium and normal kidneys.',
    },
    vs: 'pe_secondary_ckd',
  },
  {
    id: 'pe_pseudohypo', name: 'End-organ resistance to PTH (Gsα defect)', chapter: 'pe-calcium', tag: 'Pseudohypoparathyroidism type 1A',
    s: 'A 10-year-old with **short 4th and 5th fingers**, short stature and a round face has muscle cramps. Calcium is low, phosphate high, and **PTH is high**. Infused PTH **fails to raise urinary cAMP**. Her **mother has the same build**.',
    w: {
      'short 4th and 5th fingers': 'Albright hereditary osteodystrophy: short fingers, short stature, round face, subcutaneous calcifications.',
      'PTH is high': 'The glands work; kidney and bone ignore the hormone.',
      'fails to raise urinary cAMP': 'GNAS encodes the Gsα protein that couples the PTH receptor to adenylate cyclase; an inactivating mutation means no cAMP.',
      'mother has the same build': 'GNAS is imprinted: in the kidney only the maternal allele is expressed, so hormone resistance occurs when the mutation comes from the mother. From the father, it causes pseudopseudohypoparathyroidism (same appearance, normal labs).',
    },
    x: 'Pseudohypoparathyroidism type 1A is autosomal dominant and maternally transmitted (imprinted GNAS): an inactivating Gsα mutation stops adenylate cyclase working when PTH binds, so kidney and bone resist PTH. Labs: high PTH, low calcium, high phosphate. Pseudopseudohypoparathyroidism (paternal transmission) has the same physical findings with normal labs.',
    hy: ['Pseudohypoparathyroidism: maternal GNAS → PTH resistance (high PTH); pseudopseudo: paternal GNAS → normal labs.'],
    lookalikes: {
      pe_hypopara: 'True hypoparathyroidism has LOW PTH.',
      pe_secondary_ckd: 'Secondary hyperparathyroidism has the same labs but comes from kidney failure.',
      pe_hypomag: 'Severe hypomagnesaemia gives low calcium with low PTH.',
    },
    vs: 'pe_hypopara',
  },
  {
    id: 'pe_hypopara', name: 'Loss of parathyroid tissue', chapter: 'pe-calcium', tag: 'Post-thyroidectomy hypoparathyroidism',
    s: 'The day after a total thyroidectomy, a 40-year-old woman has tingling around her mouth. **Tapping in front of her ear makes her face twitch**, and **inflating a blood pressure cuff makes her wrist spasm**. Calcium is low, phosphate high and **PTH is undetectable**.',
    w: {
      'Tapping in front of her ear makes her face twitch': 'Chvostek sign: low calcium makes nerves fire more easily (tap the cheek, facial muscles contract).',
      'inflating a blood pressure cuff makes her wrist spasm': 'Trousseau sign: occluding the brachial artery causes carpal spasm.',
      'PTH is undetectable': 'The parathyroids were removed or their blood supply damaged during surgery.',
    },
    x: 'Hypoparathyroidism is caused by injury to the parathyroid glands or their blood supply (usually thyroid surgery), autoimmune destruction or DiGeorge syndrome. Findings: tetany, hypocalcaemia, hyperphosphataemia and low PTH.',
    hy: ['Chvostek: tap the Cheek. Trousseau: cuff the Triceps. Both mean low ionised calcium.'],
    lookalikes: {
      pe_pseudohypo: 'Pseudohypoparathyroidism has the same calcium and phosphate but HIGH PTH.',
      pe_hypomag: 'Severe hypomagnesaemia also lowers PTH, but magnesium is very low and there was no surgery.',
      pe_alkalosis: 'Alkalosis lowers ionised calcium with a normal total calcium and normal PTH function.',
    },
    vs: 'pe_pseudohypo',
  },
  {
    id: 'pe_hypomag', name: 'Severe hypomagnesaemia suppressing PTH', chapter: 'pe-calcium', tag: 'Refractory hypocalcaemia',
    s: 'A 50-year-old with alcohol use disorder and chronic diarrhoea has tetany. Calcium is low and **does not correct with IV calcium**. PTH is **inappropriately low**. **Magnesium is 0.6 mg/dL**.',
    w: {
      'does not correct with IV calcium': 'Without magnesium, PTH cannot be released and tissues respond poorly to it.',
      'inappropriately low': 'PTH should be high when calcium is low.',
      'Magnesium is 0.6 mg/dL': 'Mild hypomagnesaemia stimulates PTH, but very low magnesium inhibits PTH secretion. Causes: diarrhoea, aminoglycosides, diuretics, alcohol use disorder.',
    },
    x: 'PTH secretion rises with low calcium, high phosphate and mildly low magnesium, but very low magnesium suppresses it. Hypocalcaemia from severe hypomagnesaemia does not correct until magnesium is replaced.',
    hy: ['PTH regulation: ↓ Ca2+, ↑ phosphate, ↓ Mg2+ → ↑ PTH; ↓↓ Mg2+ → ↓ PTH.'],
    lookalikes: {
      pe_hypopara: 'Surgical hypoparathyroidism also has low PTH, but follows neck surgery with normal magnesium.',
      pe_pseudohypo: 'Pseudohypoparathyroidism has HIGH PTH.',
      pe_alkalosis: 'Alkalosis lowers ionised calcium only, and corrects when the breathing settles.',
    },
    vs: 'pe_hypopara',
  },
  {
    id: 'pe_alkalosis', name: 'Alkalosis increasing calcium binding to albumin', chapter: 'pe-calcium', tag: 'Hyperventilation tetany',
    s: 'A 22-year-old having a panic attack breathes fast and develops **tingling of her lips and fingers with carpal spasm**. **Arterial pH is 7.55**. Total calcium and albumin are normal.',
    w: {
      'tingling of her lips and fingers with carpal spasm': 'Low ionised calcium makes nerves more excitable.',
      'Arterial pH is 7.55': 'With fewer H+ ions competing for binding sites, albumin binds more calcium, so ionised (active) calcium falls even though total calcium is normal.',
    },
    x: 'Plasma calcium is about 45% ionised (active), 40% bound to albumin and 15% bound to anions. Ionised calcium is the main regulator of PTH. Alkalosis lowers ionised calcium (cramps, pain, paraesthesias, carpopedal spasm) and raises PTH; acidosis does the reverse. Changes in albumin alter total calcium but not ionised calcium.',
    hy: ['↑ pH → albumin binds more Ca2+ → ↓ ionised Ca2+ → ↑ PTH; ↓ pH does the opposite.'],
    lookalikes: {
      pe_hypopara: 'Hypoparathyroidism lowers total calcium, with low PTH.',
      pe_hypomag: 'Severe hypomagnesaemia lowers total calcium and PTH.',
      pe_casr: 'FHH raises calcium slightly and causes no symptoms.',
    },
    vs: 'pe_hypopara',
  },
];
