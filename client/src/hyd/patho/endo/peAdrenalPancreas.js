/**
 * HY Pathology · Endocrine — diabetes, cortisol, aldosterone and congenital
 * adrenal hyperplasia, pancreatic islet tumours and neuroendocrine tumours.
 * The answer is the mechanism. Format: see pathoCases.js. Original wording.
 */
export default [
  // ── Diabetes ───────────────────────────────────────────────────────────
  {
    id: 'pe_t1', name: 'Autoimmune destruction of β cells', chapter: 'pe-dm', tag: 'Type 1 diabetes',
    s: 'A 12-year-old has lost weight over 3 weeks, drinks constantly and wets the bed again. Glucose is 380 mg/dL, **C-peptide is very low** and **anti-GAD65 antibodies** are positive. She has a sister with autoimmune thyroid disease and carries **HLA-DR3 and DR4**.',
    w: {
      'C-peptide is very low': 'β cells, which release insulin and C-peptide in equal amounts, have been destroyed.',
      'anti-GAD65 antibodies': 'Antibodies to islet antigens (GAD65, insulin, islet cell cytoplasm) mark T-cell-mediated destruction of β cells.',
      'HLA-DR3 and DR4': 'Type 1 diabetes is associated with HLA-DR3 and DR4 ("4 – 3 = 1"); its genetic link is relatively weak (about 50% concordance in identical twins).',
    },
    x: 'Type 1 diabetes is autoimmune, T-cell-mediated destruction of β cells. Insulin is always needed. It usually starts before age 30, is not linked to obesity, and ketoacidosis is common. Histology shows a leukocytic infiltrate in the islets; β-cell numbers and insulin levels are low.',
    hy: ['Type 1 vs type 2: autoimmune vs insulin resistance; HLA-DR3/4 vs none; ~50% vs ~90% twin concordance; islet lymphocytes vs islet amyloid.'],
    lookalikes: {
      pe_t2: 'Type 2 diabetes is insulin resistance with high insulin and C-peptide early on, in older, overweight people.',
      pe_dka: 'Ketoacidosis is a complication of insulin lack, not the cause of the diabetes.',
      pe_steroid_dm: 'Steroid-induced hyperglycaemia follows glucocorticoid treatment, with normal β cells.',
    },
    vs: 'pe_t2',
  },
  {
    id: 'pe_t2', name: 'Insulin resistance with progressive β-cell failure', chapter: 'pe-dm', tag: 'Type 2 diabetes',
    s: 'A 55-year-old obese man has an HbA1c of 8.2%. **Fasting insulin and C-peptide are high**. His **identical twin also has diabetes**. Years later his pancreas shows **amyloid deposits in the islets**.',
    w: {
      'Fasting insulin and C-peptide are high': 'Tissues resist insulin, so β cells overproduce it at first; later they fail.',
      'identical twin also has diabetes': 'The genetic link is strong: about 90% concordance in identical twins.',
      'amyloid deposits in the islets': 'Islet amyloid polypeptide (amylin), released with insulin, deposits in the islets and contributes to β-cell loss.',
    },
    x: 'Type 2 diabetes is increased insulin resistance with progressive β-cell failure. It usually begins after 40, is linked to obesity, and ketoacidosis is rare. Insulin is high early and falls later. Insulin is sometimes needed; weight loss and metformin are first steps.',
    hy: ['Diagnosis: HbA1c ≥ 6.5%, fasting glucose ≥ 126 mg/dL, 2-hour glucose tolerance ≥ 200 mg/dL, or random ≥ 200 mg/dL with symptoms.'],
    lookalikes: {
      pe_t1: 'Type 1 diabetes destroys β cells, so insulin and C-peptide are low.',
      pe_steroid_dm: 'Steroid-induced hyperglycaemia follows glucocorticoid therapy.',
      pe_hhs: 'HHS is an acute emergency in type 2 diabetes, not the underlying cause.',
    },
    vs: 'pe_t1',
  },
  {
    id: 'pe_steroid_dm', name: 'Glucocorticoid-induced insulin resistance', chapter: 'pe-dm', tag: 'Steroid diabetes',
    s: 'A 65-year-old woman started **prednisolone 40 mg each morning** for giant cell arteritis. Two weeks later her **afternoon glucose is 290 mg/dL**, while fasting glucose is near normal. She had no diabetes before.',
    w: {
      'prednisolone 40 mg each morning': 'Glucocorticoids raise gluconeogenesis, lipolysis and proteolysis and oppose insulin action (they are diabetogenic).',
      'afternoon glucose is 290 mg/dL': 'A morning dose peaks in the afternoon; by the next morning its effect has worn off.',
    },
    x: 'Hyperglycaemia can be caused by excess counter-regulatory hormones: glucocorticoids (steroid diabetes), GH and adrenaline. Cortisol raises appetite, blood pressure and insulin resistance, increases gluconeogenesis, lipolysis and proteolysis, and decreases glucose use.',
    hy: ['Cortisol effects: ↑ appetite, ↑ BP, ↑ insulin resistance, ↑ gluconeogenesis/lipolysis/proteolysis, ↓ fibroblast activity, ↓ inflammation and immunity, ↓ bone formation.'],
    lookalikes: {
      pe_t2: 'Type 2 diabetes develops slowly and is not tied to a drug.',
      pe_t1: 'Type 1 diabetes destroys β cells, with low C-peptide.',
      pe_gh: 'GH excess also causes insulin resistance, with growth of the hands, jaw and tongue.',
    },
    vs: 'pe_t2',
  },
  {
    id: 'pe_dka', name: 'Insulin deficiency driving lipolysis and ketogenesis', chapter: 'pe-dm', tag: 'Diabetic ketoacidosis',
    s: 'A 19-year-old with type 1 diabetes skipped insulin during a chest infection. He has **deep, rapid breathing**, abdominal pain, vomiting and **fruity breath**. Glucose 520 mg/dL, bicarbonate 8 mEq/L, **anion gap 26**, and **β-hydroxybutyrate is high**.',
    w: {
      'deep, rapid breathing': 'Kussmaul respiration: breathing off CO2 to compensate for the acidosis.',
      'fruity breath': 'Acetone, a ketone body, is exhaled.',
      'anion gap 26': 'Unmeasured ketoacids raise the anion gap.',
      'β-hydroxybutyrate is high': 'Without insulin, and with stress hormones high, lipolysis floods the liver with fatty acids that become ketone bodies. β-Hydroxybutyrate exceeds acetoacetate, and urine dipsticks detect only acetoacetate.',
    },
    x: 'DKA follows insulin non-compliance or increased needs from stress (infection). Insulin deficiency increases lipolysis and fatty acid oxidation, producing ketone bodies. Findings: delirium, Kussmaul respiration, abdominal pain, vomiting, dehydration, fruity breath; high anion gap acidosis, leukocytosis, normal or high serum K+ with depleted body K+. Complications: mucormycosis, cerebral oedema, arrhythmias. Treatment: IV fluids, IV insulin and K+, adding glucose as the glucose falls.',
    hy: ['DKA: insulin deficient, ketones present. HHS: insulin present, ketones deficient.'],
    lookalikes: {
      pe_hhs: 'HHS has enough insulin to block ketogenesis: glucose often > 600 mg/dL, osmolality > 320, no acidosis.',
      pe_k_shift: 'The potassium shift explains the K+ pattern in DKA, not the acidosis.',
      pe_t2: 'Type 2 diabetes is the underlying disease that rarely causes ketoacidosis.',
    },
    vs: 'pe_hhs',
  },
  {
    id: 'pe_hhs', name: 'Osmotic diuresis with ketogenesis still suppressed', chapter: 'pe-dm', tag: 'Hyperosmolar hyperglycaemic state',
    s: 'An 80-year-old nursing home resident with type 2 diabetes is drowsy with a **new left-sided weakness**. Glucose is 1100 mg/dL, **serum osmolality 360 mOsm/kg**, pH 7.38, and there are **no ketones**.',
    w: {
      'new left-sided weakness': 'Severe hyperosmolality dehydrates neurons, causing focal deficits and seizures.',
      'serum osmolality 360 mOsm/kg': 'Glucose causes an osmotic diuresis; an older person with limited access to water cannot keep up, so the blood becomes very concentrated.',
      'no ketones': 'Some insulin is still made; small amounts suppress lipolysis and ketogenesis even though they cannot control glucose.',
    },
    x: 'HHS is profound hyperglycaemia causing excessive osmotic diuresis, dehydration and high serum osmolality, classically in older patients with type 2 diabetes who cannot drink enough. Thirst, polyuria, lethargy, focal neurological deficits and seizures; glucose often > 600 mg/dL, osmolality > 320 mOsm/kg, normal pH and no ketones. It can progress to coma and death.',
    hy: ['HHS: glucose > 600, osmolality > 320, no acidosis, no ketones; older patients with type 2 diabetes.'],
    lookalikes: {
      pe_dka: 'DKA has ketones and a high anion gap acidosis, mostly in type 1 diabetes.',
      pe_k_shift: 'The potassium shift is a feature of treatment, not a cause of the coma.',
      pe_t1: 'Type 1 diabetes would make ketones in this situation.',
    },
    vs: 'pe_dka',
  },
  {
    id: 'pe_k_shift', name: 'Potassium shifted out of cells despite total-body depletion', chapter: 'pe-dm', tag: 'Potassium in DKA',
    s: 'A 22-year-old in DKA has **serum potassium 5.6 mEq/L** on arrival. Two hours after **IV insulin** is started without potassium, his potassium is 3.0 mEq/L and he has palpitations.',
    w: {
      'serum potassium 5.6 mEq/L': 'Insulin lack and acidosis move K+ out of cells, so serum K+ looks normal or high, while days of osmotic diuresis have lost K+ in the urine: total-body K+ is low.',
      'IV insulin': 'Insulin activates Na+/K+-ATPase and drives K+ back into cells, unmasking the deficit. Potassium must be given alongside insulin.',
    },
    x: 'In DKA, serum potassium is normal or high, but intracellular potassium is depleted because of the transcellular shift caused by low insulin and acidosis. The osmotic diuresis also increases urinary potassium loss, so total-body potassium is low. Insulin increases cellular K+ uptake, so potassium is replaced during treatment.',
    hy: ['Insulin drives K+ into cells (used to treat hyperkalaemia, with glucose).'],
    lookalikes: {
      pe_dka: 'Ketoacid production explains the acidosis, not the fall in potassium with treatment.',
      pe_hhs: 'HHS also depletes body potassium, but there is no ketoacidosis.',
      pe_conn: 'Primary aldosteronism causes low potassium by renal loss, with hypertension.',
    },
    vs: 'pe_dka',
  },
  {
    id: 'pe_glycation', name: 'Nonenzymatic glycation of vessel walls', chapter: 'pe-dm', tag: 'Diabetic microvascular disease',
    s: 'A 50-year-old with type 1 diabetes for 30 years has **albumin in his urine**, laser-treated retinopathy and **numb feet in a stocking distribution**. Kidney biopsy shows **pink, glassy thickening of arteriole walls**.',
    w: {
      'albumin in his urine': 'Glycated glomerular basement membrane leaks protein (diabetic nephropathy).',
      'numb feet in a stocking distribution': 'Small vessel disease of nerves, plus sorbitol buildup in Schwann cells, causes neuropathy.',
      'pink, glassy thickening of arteriole walls': 'Hyaline arteriolosclerosis: glucose attaches to proteins without enzymes, forming glycation products that thicken small vessel walls and trap plasma proteins.',
    },
    x: 'Chronic hyperglycaemia causes nonenzymatic glycation of proteins. Small vessel disease (hyaline arteriolosclerosis) causes retinopathy, neuropathy and nephropathy; large vessel atherosclerosis causes coronary, cerebrovascular and peripheral vascular disease, and MI is the most common cause of death. Sorbitol accumulation causes neuropathy and cataracts. HbA1c, glycated haemoglobin, reflects average glucose over about 3 months.',
    hy: ['Diabetic complications: glycation (small and large vessels) and sorbitol (nerves, lens).'],
    lookalikes: {
      pe_t1: 'Autoimmune β-cell destruction caused his diabetes, not the vessel changes.',
      pe_unaware: 'Hypoglycaemia unawareness is loss of warning symptoms, not vessel damage.',
      pe_hhs: 'HHS is an acute osmotic emergency, not a slow vessel disease.',
    },
    vs: 'pe_t1',
  },
  {
    id: 'pe_unaware', name: 'Blunted autonomic warning of hypoglycaemia', chapter: 'pe-dm', tag: 'Hypoglycaemia unawareness',
    s: 'A 70-year-old with type 2 diabetes on insulin, who also takes **propranolol**, is found confused with a glucose of 38 mg/dL. He had **no sweating, tremor or palpitations** beforehand.',
    w: {
      'propranolol': 'β-blockers blunt adrenergic responses (tremor, palpitations) and can slow glucose recovery.',
      'no sweating, tremor or palpitations': 'Neurogenic (autonomic) symptoms normally warn of falling glucose. When they are blunted, by β-blockers, repeated hypoglycaemia or autonomic neuropathy, confusion and seizures come first.',
    },
    x: 'Hypoglycaemia in diabetes usually follows high-dose insulin or secretagogues, too little food or exercise. Neurogenic symptoms (sweating, tachycardia, tremor, anxiety, hunger) allow awareness; neuroglycopenic symptoms (confusion, seizures, death) can occur without warning when the autonomic response is blunted. Treatment: simple carbohydrates, IM glucagon or IV dextrose.',
    hy: ['β-blockers mask the adrenergic warning signs of hypoglycaemia (sweating is cholinergic and may persist).'],
    lookalikes: {
      pe_insulinoma: 'An insulinoma causes hypoglycaemia in someone without diabetes, with high C-peptide.',
      pe_sulfonylurea: 'A sulfonylurea causes hypoglycaemia by forcing insulin release, with high C-peptide.',
      pe_glycation: 'Glycation damages vessels over years; it does not mask hypoglycaemia.',
    },
    vs: 'pe_sulfonylurea',
  },

  // ── Cortisol ───────────────────────────────────────────────────────────
  {
    id: 'pe_exo', name: 'Exogenous glucocorticoids suppressing ACTH', chapter: 'pe-cortisol', tag: 'Iatrogenic Cushing syndrome',
    s: 'A 40-year-old with severe asthma on long-term oral prednisolone has a round face, central obesity, purple striae and bruises. **Serum ACTH is low** and **both adrenals are small** on CT.',
    w: {
      'Serum ACTH is low': 'Exogenous steroid suppresses hypothalamic CRH and pituitary ACTH by negative feedback.',
      'both adrenals are small': 'Without ACTH, both adrenal cortices atrophy, and can fail if the steroid is stopped suddenly.',
    },
    x: 'Cushing syndrome is high cortisol from any cause; exogenous glucocorticoids are the most common. Findings ("MOON FACIES"): metabolic syndrome, obesity (truncal, moon face, buffalo hump), osteoporosis, neuropsychiatric changes, facial plethora, androgen excess, cataracts, immunosuppression, ecchymoses and skin changes (thinning, striae).',
    hy: ['Cushing workup: screen with 24-h urine free cortisol, late-night salivary cortisol or overnight low-dose dexamethasone test; then ACTH separates ACTH-independent from ACTH-dependent causes.'],
    lookalikes: {
      pe_adrenal_tumour: 'An adrenal tumour also suppresses ACTH, but one adrenal is enlarged and the other atrophied, with no steroid use.',
      pe_cushing_disease: 'Cushing disease has a high ACTH and enlarged adrenals.',
      pe_tertiary_ai: 'Tertiary adrenal insufficiency is what happens when these steroids are stopped abruptly.',
    },
    vs: 'pe_adrenal_tumour',
  },
  {
    id: 'pe_cushing_disease', name: 'ACTH-secreting pituitary adenoma', chapter: 'pe-cortisol', tag: 'Cushing disease',
    s: 'A 35-year-old woman has weight gain, striae, hypertension and acne. 24-hour urine cortisol is high. **ACTH is raised**, cortisol **falls by more than half on high-dose dexamethasone**, and **CRH raises ACTH further**. Both adrenals are enlarged.',
    w: {
      'ACTH is raised': 'This is ACTH-dependent Cushing syndrome; the adrenals are being driven.',
      'falls by more than half on high-dose dexamethasone': 'Adenoma cells still partly obey cortisol feedback; ectopic ACTH sources do not.',
      'CRH raises ACTH further': 'Pituitary corticotroph cells still respond to CRH; ectopic tumours do not.',
    },
    x: 'Cushing disease, an ACTH-secreting pituitary adenoma, causes most endogenous Cushing syndrome and bilateral adrenal hyperplasia. High-dose dexamethasone suppresses it and CRH stimulates it, unlike ectopic ACTH (eg, small cell lung cancer, bronchial carcinoid). The next step is pituitary MRI. MSH from POMC can cause hyperpigmentation.',
    hy: ['ACTH-dependent: high-dose dexamethasone suppresses and CRH stimulates → Cushing disease; neither → ectopic ACTH.'],
    lookalikes: {
      pe_adrenal_tumour: 'An adrenal tumour makes cortisol on its own, with undetectable ACTH.',
      pe_exo: 'Exogenous glucocorticoids suppress ACTH and shrink both adrenals.',
      pe_gh: 'A GH-secreting adenoma causes acromegaly, not cortisol excess.',
    },
    vs: 'pe_adrenal_tumour',
  },
  {
    id: 'pe_adrenal_tumour', name: 'ACTH-independent cortisol from an adrenal tumour', chapter: 'pe-cortisol', tag: 'Adrenal adenoma or carcinoma',
    s: 'A 45-year-old woman has new hypertension, easy bruising and weak thighs. Cortisol does not suppress on the overnight dexamethasone test, and **ACTH is undetectable**. CT shows a **4 cm mass in the left adrenal**, with the **right adrenal thin**.',
    w: {
      'ACTH is undetectable': 'The tumour makes cortisol on its own, and the cortisol suppresses pituitary ACTH.',
      '4 cm mass in the left adrenal': 'An adrenal adenoma, hyperplasia or carcinoma is the source.',
      'right adrenal thin': 'Without ACTH, the uninvolved adrenal atrophies.',
    },
    x: 'Primary adrenal adenoma, hyperplasia or carcinoma causes ACTH-independent Cushing syndrome: ACTH is low and the uninvolved adrenal atrophies. Adrenal CT confirms the source.',
    hy: ['Low ACTH Cushing = exogenous steroid or adrenal tumour; high ACTH = Cushing disease or ectopic ACTH.'],
    lookalikes: {
      pe_exo: 'Exogenous steroids shrink BOTH adrenals.',
      pe_cushing_disease: 'Cushing disease has a high ACTH and two enlarged adrenals.',
      pe_conn: 'An aldosterone-secreting adenoma causes hypertension and low potassium, with normal cortisol.',
    },
    vs: 'pe_exo',
  },
  {
    id: 'pe_addison', name: 'Autoimmune destruction of the adrenal cortex', chapter: 'pe-cortisol', tag: 'Primary adrenal insufficiency (Addison)',
    s: 'A 35-year-old woman with vitiligo has fatigue, weight loss, **salt craving** and dizziness on standing. Her **gums and palm creases are dark**. Sodium is 128 and **potassium 6.0** mEq/L. **ACTH is very high**, and cortisol does not rise after ACTH is given.',
    w: {
      'salt craving': 'The whole cortex is destroyed, so aldosterone is lost as well as cortisol.',
      'gums and palm creases are dark': 'Low cortisol removes feedback, so POMC is overproduced; its product MSH darkens skin and mucosa ("primary pigments").',
      'potassium 6.0': 'Without aldosterone, K+ and H+ are retained: hyperkalaemia and metabolic acidosis.',
      'ACTH is very high': 'The pituitary is driving a gland that cannot respond.',
    },
    x: 'Primary adrenal insufficiency lowers cortisol and aldosterone: hypotension, hyperkalaemia, metabolic acidosis and hyperpigmentation of skin and mucosa. Addison disease is chronic primary insufficiency from adrenal atrophy or destruction, most often autoimmune adrenalitis in high-income countries and TB in low-income countries. Treatment: glucocorticoid and mineralocorticoid (fludrocortisone) replacement.',
    hy: ['Primary adrenal insufficiency: high ACTH, hyperkalaemia, hyperpigmentation. Secondary and tertiary: low ACTH, no hyperkalaemia, no pigmentation.'],
    lookalikes: {
      pe_secondary_ai: 'Secondary insufficiency has a low ACTH, no hyperkalaemia and no pigmentation.',
      pe_waterhouse: 'Waterhouse-Friderichsen is sudden haemorrhagic destruction of both adrenals in sepsis.',
      pe_tertiary_ai: 'Tertiary insufficiency follows stopping long-term steroids, with low ACTH.',
    },
    vs: 'pe_secondary_ai',
  },
  {
    id: 'pe_secondary_ai', name: 'Loss of pituitary ACTH', chapter: 'pe-cortisol', tag: 'Secondary adrenal insufficiency',
    s: 'A 50-year-old who had radiotherapy for a pituitary tumour has fatigue, weight loss and dizziness. Morning cortisol is low and **ACTH is low**. Her **potassium is normal** and her **skin is pale, not tanned**.',
    w: {
      'ACTH is low': 'The adrenal is understimulated because the pituitary is failing.',
      'potassium is normal': 'Aldosterone is controlled by angiotensin II, not ACTH, so the zona glomerulosa still works.',
      'skin is pale, not tanned': 'ACTH (and its partner MSH) is low, so there is no extra pigment.',
    },
    x: 'Secondary adrenal insufficiency is loss of pituitary ACTH; tertiary is loss of hypothalamic CRH, most often after abrupt cessation of long-term glucocorticoids. Neither causes hyperkalaemia (aldosterone and the renin-angiotensin system are intact) or hyperpigmentation.',
    hy: ['Adrenal insufficiency workup: low morning cortisol or poor response to ACTH stimulation → measure ACTH: high = primary, low or normal = secondary or tertiary.'],
    lookalikes: {
      pe_addison: 'Primary adrenal insufficiency has high ACTH, hyperkalaemia and pigmentation.',
      pe_tertiary_ai: 'Tertiary insufficiency is from stopping long-term steroids, also with low ACTH.',
      pe_sheehan: 'Sheehan syndrome causes loss of several pituitary hormones after postpartum haemorrhage.',
    },
    vs: 'pe_addison',
  },
  {
    id: 'pe_tertiary_ai', name: 'HPA suppression after stopping long-term steroids', chapter: 'pe-cortisol', tag: 'Tertiary adrenal insufficiency',
    s: 'A 60-year-old took prednisolone 30 mg daily for 9 months for polymyalgia rheumatica and **stopped it abruptly** a week ago. She now has vomiting, low blood pressure and weakness. **CRH, ACTH and cortisol are all low**; potassium is normal.',
    w: {
      'stopped it abruptly': 'Months of exogenous steroid suppress hypothalamic CRH, and the axis takes months to recover.',
      'CRH, ACTH and cortisol are all low': 'The suppression starts at the hypothalamus ("tertiary from treatment").',
    },
    x: 'Tertiary adrenal insufficiency is loss of hypothalamic CRH, most commonly from abrupt withdrawal of chronic glucocorticoid therapy (HPA suppression). There is no hyperkalaemia or hyperpigmentation. Long-term steroids should be tapered slowly.',
    hy: ['Tertiary adrenal insufficiency: "Tertiary from treatment" — stopping chronic steroids.'],
    lookalikes: {
      pe_secondary_ai: 'Secondary insufficiency is pituitary failure (tumour, radiation, Sheehan), with normal CRH.',
      pe_addison: 'Primary insufficiency has high ACTH and hyperkalaemia.',
      pe_exo: 'Ongoing exogenous steroids cause Cushing syndrome, not insufficiency.',
    },
    vs: 'pe_secondary_ai',
  },
  {
    id: 'pe_waterhouse', name: 'Bilateral adrenal haemorrhage in sepsis', chapter: 'pe-cortisol', tag: 'Waterhouse-Friderichsen syndrome',
    s: 'A 17-year-old student has fever, a **rapidly spreading purpuric rash** and **shock that does not respond to fluids or vasopressors**. Blood cultures grow **gram-negative diplococci**. Autopsy shows both adrenals **filled with blood**.',
    w: {
      'rapidly spreading purpuric rash': 'Meningococcal sepsis triggers DIC, with bleeding into the skin.',
      'shock that does not respond to fluids or vasopressors': 'Cortisol is needed for blood vessels to respond to catecholamines; losing it suddenly causes refractory shock.',
      'gram-negative diplococci': 'Neisseria meningitidis.',
      'filled with blood': 'Bilateral adrenal haemorrhage destroys both glands at once: acute primary adrenal insufficiency.',
    },
    x: 'Acute adrenal insufficiency (adrenal crisis) is often precipitated by acute stress in people with existing adrenal insufficiency or on glucocorticoids: abdominal pain, nausea, vomiting, altered mental status and shock. Waterhouse-Friderichsen syndrome is bilateral adrenal haemorrhage in sepsis, classically meningococcaemia. Treat with IV hydrocortisone.',
    hy: ['Waterhouse-Friderichsen: meningococcaemia → DIC → bilateral adrenal haemorrhage → acute adrenal insufficiency.'],
    lookalikes: {
      pe_addison: 'Addison disease is slow autoimmune destruction with pigmentation over months.',
      pe_tertiary_ai: 'Tertiary insufficiency follows abrupt withdrawal of long-term steroids.',
      pe_secondary_ai: 'Secondary insufficiency is pituitary failure, with normal adrenals.',
    },
    vs: 'pe_addison',
  },

  // ── Aldosterone and congenital adrenal hyperplasia ─────────────────────
  {
    id: 'pe_conn', name: 'Autonomous aldosterone secretion', chapter: 'pe-aldo', tag: 'Primary hyperaldosteronism (Conn)',
    s: 'A 42-year-old has hypertension despite three drugs. **Potassium is 2.9 mEq/L** with a **metabolic alkalosis**. **Aldosterone is high and renin very low**. CT shows a 1.5 cm adrenal nodule. He has **no oedema**.',
    w: {
      'Potassium is 2.9 mEq/L': 'Aldosterone drives sodium uptake through ENaC and potassium secretion in collecting duct principal cells.',
      'metabolic alkalosis': 'Aldosterone also increases H+ secretion by α-intercalated cells.',
      'Aldosterone is high and renin very low': 'The adrenal is making aldosterone on its own; the resulting volume expansion switches renin off.',
      'no oedema': 'Aldosterone escape: pressure natriuresis and ANP limit how much sodium is retained.',
    },
    x: 'Hyperaldosteronism causes hypertension, low or normal potassium and metabolic alkalosis. Primary hyperaldosteronism (bilateral adrenal hyperplasia or an adenoma, Conn syndrome) has high aldosterone and low renin and causes treatment-resistant hypertension. It does not directly cause oedema, because of aldosterone escape.',
    hy: ['Primary: ↑ aldosterone, ↓ renin. Secondary: ↑ aldosterone, ↑ renin.'],
    lookalikes: {
      pe_secondary_aldo: 'Secondary hyperaldosteronism has a HIGH renin.',
      pe_11oh: '11β-hydroxylase deficiency also gives hypertension with low potassium and low renin, but aldosterone is LOW and girls are virilised.',
      pe_adrenal_tumour: 'A cortisol-secreting adrenal tumour causes Cushing syndrome.',
    },
    vs: 'pe_secondary_aldo',
  },
  {
    id: 'pe_secondary_aldo', name: 'Renin-driven aldosterone excess', chapter: 'pe-aldo', tag: 'Secondary hyperaldosteronism',
    s: 'A 30-year-old woman has severe hypertension and an **abdominal bruit**. Potassium is low. **Renin and aldosterone are both high**. Angiography shows a **beaded renal artery**.',
    w: {
      'abdominal bruit': 'Turbulent flow through a narrowed renal artery.',
      'Renin and aldosterone are both high': 'The kidney releases renin, which drives the adrenal; the adrenal itself is normal.',
      'beaded renal artery': 'Fibromuscular dysplasia narrows the renal artery; the juxtaglomerular cells sense low perfusion and release renin.',
    },
    x: 'Secondary hyperaldosteronism is driven by renin: renovascular hypertension, renin-secreting juxtaglomerular tumours, and oedematous states (cirrhosis, heart failure, nephrotic syndrome). Aldosterone and renin are both high. In heart failure and similar states, aldosterone escape is impaired, so oedema worsens.',
    hy: ['Renal artery stenosis: fibromuscular dysplasia in young women, atherosclerosis in older adults.'],
    lookalikes: {
      pe_conn: 'Primary hyperaldosteronism has LOW renin.',
      pe_11oh: '11β-hydroxylase deficiency has low renin and low aldosterone.',
      pe_21oh: '21-hydroxylase deficiency causes salt loss and low blood pressure, with high renin but LOW aldosterone.',
    },
    vs: 'pe_conn',
  },
  {
    id: 'pe_21oh', name: '21-hydroxylase deficiency', chapter: 'pe-aldo', tag: 'Congenital adrenal hyperplasia (most common)',
    s: 'A 2-week-old girl with **atypical genitalia** (enlarged clitoris) vomits and becomes floppy. Sodium is 124 and **potassium 7.1** mEq/L, **renin is high**, and **17-hydroxyprogesterone is very high**.',
    w: {
      'atypical genitalia': 'Precursors cannot become cortisol or aldosterone, so they are diverted into androgens, which virilise a female fetus.',
      'potassium 7.1': 'No aldosterone: salt wasting with hyperkalaemia.',
      'renin is high': 'Salt and water loss lowers volume.',
      '17-hydroxyprogesterone is very high': 'It accumulates just above the block.',
    },
    x: 'All congenital adrenal hyperplasias are autosomal recessive; low cortisol raises ACTH, enlarging both adrenals and darkening skin (MSH). 21-Hydroxylase deficiency, the most common, lowers aldosterone and cortisol and raises sex hormones: hypotension, hyperkalaemia, high renin and high 17-hydroxyprogesterone. It presents with salt wasting in infancy or precocious puberty in childhood, and virilisation in XX.',
    hy: ['CAH rule: if the deficient enzyme starts with 1 (11β, 17α), it causes hypertension; if it ends with 1 (11β, 21), it causes virilisation in females.'],
    lookalikes: {
      pe_11oh: '11β-hydroxylase deficiency also virilises, but 11-deoxycorticosterone causes HYPERtension with low potassium.',
      pe_17oh: '17α-hydroxylase deficiency causes hypertension and NO sex hormones.',
      pe_addison: 'Addison disease is acquired and causes no virilisation.',
    },
    vs: 'pe_11oh',
  },
  {
    id: 'pe_11oh', name: '11β-hydroxylase deficiency', chapter: 'pe-aldo', tag: 'CAH with hypertension and virilisation',
    s: 'A 4-year-old girl has **pubic hair and an enlarged clitoris** and a **blood pressure of 140/95**. Potassium is low, **renin is suppressed**, and **11-deoxycorticosterone is high** while aldosterone is low.',
    w: {
      'pubic hair and an enlarged clitoris': 'Blocked cortisol synthesis diverts precursors into androgens.',
      'blood pressure of 140/95': '11-Deoxycorticosterone is a weak mineralocorticoid; at high levels it retains salt and water.',
      'renin is suppressed': 'Volume expansion switches renin off, so aldosterone itself is low.',
      '11-deoxycorticosterone is high': 'It builds up just before the 11β-hydroxylase step.',
    },
    x: '11β-Hydroxylase deficiency lowers aldosterone and cortisol and raises 11-deoxycorticosterone (raising blood pressure) and sex hormones. Potassium and renin are low. It presents in infancy with severe hypertension or in childhood with precocious puberty, and virilisation in XX.',
    hy: ['11β-hydroxylase: hypertension (starts with 1) and virilisation (ends with 1).'],
    lookalikes: {
      pe_21oh: '21-hydroxylase deficiency causes salt wasting and LOW blood pressure.',
      pe_17oh: '17α-hydroxylase deficiency causes hypertension but no androgens.',
      pe_conn: 'Primary hyperaldosteronism has HIGH aldosterone and no virilisation.',
    },
    vs: 'pe_21oh',
  },
  {
    id: 'pe_17oh', name: '17α-hydroxylase deficiency', chapter: 'pe-aldo', tag: 'CAH with hypertension and no sex steroids',
    s: 'A 16-year-old raised as a girl has **no breast development and no periods**, and hypertension. Potassium is low. Karyotype is **46,XY** with **undescended testes**. Androstenedione is low and 11-deoxycorticosterone high.',
    w: {
      'no breast development and no periods': 'With 17α-hydroxylase blocked, no sex steroids are made at all.',
      '46,XY': 'Without testosterone the external genitalia are female or atypical; anti-Müllerian hormone from the testes still removes the uterus.',
      'undescended testes': 'Testicular descent needs androgen.',
    },
    x: '17α-Hydroxylase deficiency lowers cortisol and sex hormones and raises 11-deoxycorticosterone, causing hypertension and hypokalaemia; aldosterone is low. 46,XY individuals have atypical genitalia and undescended testes; 46,XX individuals lack secondary sexual development.',
    hy: ['17α-hydroxylase: hypertension (starts with 1), no virilisation (does not end with 1), low androstenedione.'],
    lookalikes: {
      pe_11oh: '11β-hydroxylase deficiency causes hypertension WITH virilisation.',
      pe_21oh: '21-hydroxylase deficiency causes salt wasting and virilisation.',
      pe_conn: 'Primary hyperaldosteronism has high aldosterone and normal puberty.',
    },
    vs: 'pe_11oh',
  },

  // ── Pancreatic islet tumours ───────────────────────────────────────────
  {
    id: 'pe_insulinoma', name: 'Autonomous insulin secretion', chapter: 'pe-islet', tag: 'Insulinoma',
    s: 'A 40-year-old woman has episodes of **confusion and double vision when she misses meals**, relieved by eating. During a supervised fast, glucose falls to 38 mg/dL with **insulin and C-peptide both high**. A **sulfonylurea screen is negative**.',
    w: {
      'confusion and double vision when she misses meals': 'Whipple triad: low glucose, symptoms of hypoglycaemia, and relief when glucose is corrected.',
      'insulin and C-peptide both high': 'Proinsulin is cut into insulin and C-peptide in equal amounts, so both rise when the patient\'s own β cells release insulin.',
      'sulfonylurea screen is negative': 'Rules out a hidden drug forcing insulin release.',
    },
    x: 'An insulinoma is a tumour of pancreatic β cells that overproduces insulin, causing hypoglycaemia. Symptomatic patients have low glucose with high C-peptide (unlike exogenous insulin). About 10% are associated with MEN1. Treatment: surgical resection.',
    hy: ['High insulin + high C-peptide: insulinoma or sulfonylurea (check drug screen). High insulin + low C-peptide: exogenous insulin.'],
    lookalikes: {
      pe_factitious: 'Injected insulin contains no C-peptide.',
      pe_sulfonylurea: 'Hidden sulfonylurea use also gives high insulin and C-peptide, but the drug screen is positive.',
      pe_glucagonoma: 'A glucagonoma raises glucose rather than lowering it.',
    },
    vs: 'pe_sulfonylurea',
  },
  {
    id: 'pe_factitious', name: 'Exogenous insulin', chapter: 'pe-islet', tag: 'Factitious hypoglycaemia',
    s: 'A 30-year-old nurse whose mother has diabetes has recurrent hypoglycaemia. When her glucose is 35 mg/dL, **insulin is very high but C-peptide is undetectable**.',
    w: {
      'insulin is very high but C-peptide is undetectable': 'Pharmaceutical insulin has no C-peptide, and the high insulin switches off the patient\'s own β cells, so C-peptide falls.',
    },
    x: 'Exogenous insulin lacks C-peptide, which separates factitious hypoglycaemia from endogenous insulin excess (insulinoma, sulfonylureas, meglitinides), where insulin and C-peptide are both high.',
    hy: ['C-peptide is released with endogenous insulin only.'],
    lookalikes: {
      pe_insulinoma: 'An insulinoma raises both insulin and C-peptide.',
      pe_sulfonylurea: 'Sulfonylureas raise both insulin and C-peptide.',
      pe_unaware: 'Hypoglycaemia unawareness is loss of warning symptoms in treated diabetes.',
    },
    vs: 'pe_insulinoma',
  },
  {
    id: 'pe_sulfonylurea', name: 'Drug closure of β-cell ATP-sensitive K+ channels', chapter: 'pe-islet', tag: 'Sulfonylurea-induced hypoglycaemia',
    s: 'A 78-year-old with **worsening kidney function** who takes **glyburide** is found confused with a glucose of 32 mg/dL. Insulin and **C-peptide are both high**.',
    w: {
      'worsening kidney function': 'Reduced renal clearance prolongs the drug\'s effect.',
      'glyburide': 'Sulfonylureas close ATP-sensitive K+ channels on β cells; the cell depolarises, voltage-gated Ca2+ channels open and insulin is released whatever the glucose.',
      'C-peptide are both high': 'The insulin is the patient\'s own, so C-peptide rises with it.',
    },
    x: 'Normally glucose enters β cells via GLUT2 and raises ATP, which closes K+ channels, depolarises the cell, opens Ca2+ channels and triggers insulin release. Sulfonylureas (and meglitinides) close the K+ channel directly. Adverse effects: hypoglycaemia (worse in renal insufficiency), weight gain, and a disulfiram-like reaction with first-generation drugs.',
    hy: ['Sulfonylureas: close β-cell K-ATP channels; hypoglycaemia, worse in kidney failure.'],
    lookalikes: {
      pe_insulinoma: 'An insulinoma gives the same insulin and C-peptide pattern with a negative drug screen.',
      pe_factitious: 'Injected insulin suppresses C-peptide.',
      pe_unaware: 'Hypoglycaemia unawareness explains missing warning symptoms, not the cause of the low glucose.',
    },
    vs: 'pe_insulinoma',
  },
  {
    id: 'pe_glucagonoma', name: 'Glucagon excess from an α-cell tumour', chapter: 'pe-islet', tag: 'Glucagonoma',
    s: 'A 55-year-old has a **spreading, blistering red rash around the groin and buttocks that moves from place to place**, new diabetes, weight loss, diarrhoea, low mood and a **deep vein thrombosis**. Glucagon is very high.',
    w: {
      'spreading, blistering red rash around the groin and buttocks that moves from place to place': 'Necrolytic migratory erythema, linked to amino acid depletion as glucagon drives gluconeogenesis.',
      'deep vein thrombosis': 'Glucagonoma is associated with a hypercoagulable state.',
    },
    x: 'A glucagonoma is a tumour of pancreatic α cells that overproduces glucagon. It presents with the "6 Ds": dermatitis (necrolytic migratory erythema), diabetes, DVT, declining weight, depression and diarrhoea. Treatment: octreotide and surgical resection.',
    hy: ['Glucagonoma 6 Ds: dermatitis, diabetes, DVT, declining weight, depression, diarrhoea.'],
    lookalikes: {
      pe_somatostatinoma: 'A somatostatinoma also causes diabetes and diarrhoea, but with gallstones, fatty stools and low stomach acid.',
      pe_insulinoma: 'An insulinoma causes LOW glucose.',
      pe_gastrinoma: 'A gastrinoma causes ulcers from acid hypersecretion.',
    },
    vs: 'pe_somatostatinoma',
  },
  {
    id: 'pe_somatostatinoma', name: 'Somatostatin excess from a δ-cell tumour', chapter: 'pe-islet', tag: 'Somatostatinoma',
    s: 'A 60-year-old has new diabetes, **pale, greasy stools**, **gallstones** and **low stomach acid**. A pancreatic mass secretes large amounts of somatostatin.',
    w: {
      'pale, greasy stools': 'Somatostatin blocks secretin and CCK, so pancreatic enzymes and bicarbonate are reduced.',
      'gallstones': 'Without CCK the gallbladder does not contract, so bile stagnates.',
      'low stomach acid': 'Somatostatin suppresses gastrin.',
    },
    x: 'A somatostatinoma is a tumour of pancreatic δ cells that overproduces somatostatin, suppressing secretin, CCK, glucagon, insulin, gastrin and GIP. It may present with diabetes or glucose intolerance, steatorrhoea, gallstones and achlorhydria. Treatment: surgical resection; somatostatin analogues for symptoms.',
    hy: ['Somatostatin inhibits nearly every GI hormone: secretin, CCK, gastrin, insulin, glucagon, GIP (and GH, TSH).'],
    lookalikes: {
      pe_gastrinoma: 'A gastrinoma causes TOO MUCH acid, with ulcers.',
      pe_glucagonoma: 'A glucagonoma causes a migratory rash and DVT.',
      pe_insulinoma: 'An insulinoma causes hypoglycaemia.',
    },
    vs: 'pe_gastrinoma',
  },
  {
    id: 'pe_gastrinoma', name: 'Gastrin hypersecretion', chapter: 'pe-islet', tag: 'Zollinger-Ellison syndrome',
    s: 'A 45-year-old has **several ulcers in the duodenum and jejunum** that persist on standard PPI doses, plus fatty diarrhoea. Fasting gastrin is very high and **rises further after IV secretin**. His brother had a parathyroid adenoma.',
    w: {
      'several ulcers in the duodenum and jejunum': 'Gastrin drives massive acid secretion; ulcers appear beyond the usual sites.',
      'rises further after IV secretin': 'Secretin normally inhibits gastrin release; gastrinoma cells paradoxically release more.',
    },
    x: 'Zollinger-Ellison syndrome is acid hypersecretion from gastrin-secreting tumours (gastrinomas) in the duodenum (most common) or pancreas: recurrent ulcers in the duodenum and jejunum, often refractory to standard PPIs, with malabsorption because acid inactivates pancreatic enzymes. Positive secretin stimulation test; chromogranin A positive; may be part of MEN1. Treatment: high-dose PPIs; surgery for non-metastatic disease.',
    hy: ['Positive secretin stimulation test (gastrin rises) = gastrinoma.'],
    lookalikes: {
      pe_somatostatinoma: 'A somatostatinoma causes LOW acid.',
      pe_glucagonoma: 'A glucagonoma causes a rash, diabetes and DVT.',
      pe_carcinoid: 'Carcinoid syndrome causes flushing and diarrhoea but not ulcers.',
    },
    vs: 'pe_somatostatinoma',
  },

  // ── Neuroendocrine tumours and MEN ─────────────────────────────────────
  {
    id: 'pe_pheo', name: 'Catecholamine-secreting chromaffin tumour', chapter: 'pe-neuro', tag: 'Phaeochromocytoma',
    s: 'A 38-year-old has **spells of pounding headache, sweating and palpitations** with a blood pressure of 230/130 during attacks and normal readings in between. **Plasma free metanephrines are high**. Before surgery he is given **phenoxybenzamine**.',
    w: {
      'spells of pounding headache, sweating and palpitations': 'Episodic release of adrenaline, noradrenaline and dopamine (pressure, pain, perspiration, palpitations, pallor).',
      'Plasma free metanephrines are high': 'The tumour converts catecholamines to metanephrines continuously, so these stay high even between spells.',
      'phenoxybenzamine': 'Irreversible α-blockade comes before β-blockade; blocking β2-mediated vasodilation first would leave α vasoconstriction unopposed and cause a hypertensive crisis.',
    },
    x: 'Phaeochromocytoma is the most common adrenal medulla tumour in adults, derived from chromaffin cells (neural crest). It may be associated with NF1, VHL and RET (MEN2A, 2B). Rule of 10s: malignant, bilateral, extra-adrenal, calcify, kids. It may also secrete EPO. Diagnosis: high catecholamines and metanephrines in urine and plasma. Treatment: α-antagonist, then β-blocker, then resection.',
    hy: ['Phaeochromocytoma: α-blocker before β-blocker ("A before B").'],
    lookalikes: {
      pe_neuroblastoma: 'Neuroblastoma is a childhood tumour, usually without hypertension.',
      pe_carcinoid: 'Carcinoid syndrome causes flushing and diarrhoea, not hypertensive spells.',
      pe_men2a: 'MEN2A includes phaeochromocytoma along with medullary thyroid carcinoma and parathyroid hyperplasia.',
    },
    vs: 'pe_neuroblastoma',
  },
  {
    id: 'pe_neuroblastoma', name: 'N-myc-amplified neural crest tumour', chapter: 'pe-neuro', tag: 'Neuroblastoma',
    s: 'A 2-year-old has a **firm, irregular abdominal mass that crosses the midline** and **jerky eye movements with muscle jerks**. Urine **HVA and VMA are high**. Biopsy shows **small blue cells in rosettes around fibrillary material**, and the tumour has **N-myc amplification**.',
    w: {
      'firm, irregular abdominal mass that crosses the midline': 'Unlike a Wilms tumour, which is smooth and unilateral.',
      'jerky eye movements with muscle jerks': 'Opsoclonus-myoclonus ("dancing eyes, dancing feet"), a paraneoplastic syndrome.',
      'HVA and VMA are high': 'Catecholamine breakdown products made by the tumour.',
      'small blue cells in rosettes around fibrillary material': 'Homer-Wright rosettes: neuroblasts around neuropil (also seen in medulloblastoma).',
      'N-myc amplification': 'Amplification of this oncogene marks aggressive disease.',
    },
    x: 'Neuroblastoma is the most common extracranial solid tumour of children (usually under 4). It arises from neural crest cells, usually in the adrenal medulla but anywhere along the sympathetic chain. It presents as abdominal distension with a firm, irregular mass that can cross the midline; hypertension is less likely than in phaeochromocytoma. Bombesin and NSE positive.',
    hy: ['Neuroblastoma: child, adrenal mass crossing the midline, ↑ HVA/VMA, Homer-Wright rosettes, N-myc.'],
    lookalikes: {
      pe_pheo: 'Phaeochromocytoma is an adult adrenal medulla tumour causing hypertensive spells.',
      pe_carcinoid: 'Carcinoid tumours arise in the gut or lung and make serotonin.',
      pe_men2b: 'MEN2B causes mucosal neuromas, medullary carcinoma and phaeochromocytoma.',
    },
    vs: 'pe_pheo',
  },
  {
    id: 'pe_carcinoid', name: 'Serotonin escaping liver metabolism', chapter: 'pe-neuro', tag: 'Carcinoid syndrome',
    s: 'A 60-year-old has **episodic flushing**, diarrhoea and wheeze. Echo shows **tricuspid regurgitation**. **24-hour urine 5-HIAA is high**, and CT shows a small-bowel tumour with **liver metastases**.',
    w: {
      'episodic flushing': 'Serotonin and other vasoactive substances reach the systemic circulation.',
      'tricuspid regurgitation': 'Serotonin reaching the right heart causes fibrosis of the valves; the lungs break it down (MAO) before it reaches the left heart.',
      '24-hour urine 5-HIAA is high': '5-HIAA is the breakdown product of serotonin.',
      'liver metastases': 'Serotonin from a gut tumour normally goes to the liver in portal blood and is metabolised; liver metastases release it straight into the systemic veins.',
    },
    x: 'Carcinoid tumours arise from neuroendocrine cells, most often in the intestine or lung. Serotonin from gut tumours undergoes hepatic first-pass metabolism; carcinoid syndrome appears once it reaches the systemic circulation (eg, after liver metastasis): flushing, diarrhoea, wheezing, right-sided valve disease. Serotonin synthesis depletes tryptophan, causing pellagra. Histology: rosettes, chromogranin A and synaptophysin positive. Treatment: resection, octreotide, telotristat.',
    hy: ['Carcinoid rule of thirds: a third metastasise, a third have a second cancer, a third are multiple.'],
    lookalikes: {
      pe_pheo: 'Phaeochromocytoma causes hypertensive spells with high metanephrines.',
      pe_gastrinoma: 'A gastrinoma causes refractory ulcers.',
      pe_glucagonoma: 'A glucagonoma causes a migratory rash and diabetes.',
    },
    vs: 'pe_pheo',
  },
  {
    id: 'pe_men1', name: 'Loss of menin (tumour suppressor)', chapter: 'pe-neuro', tag: 'MEN1',
    s: 'A 40-year-old woman has **kidney stones with high calcium and PTH**, **recurrent peptic ulcers with high gastrin**, and a **prolactin-secreting pituitary adenoma**. Her son has the same mutation on **chromosome 11**.',
    w: {
      'kidney stones with high calcium and PTH': 'Parathyroid adenomas.',
      'recurrent peptic ulcers with high gastrin': 'Pancreatic or duodenal endocrine tumour (Zollinger-Ellison syndrome); insulinomas and VIPomas also occur.',
      'prolactin-secreting pituitary adenoma': 'Pituitary tumours (prolactin or GH).',
      'chromosome 11': 'MEN1 encodes menin, a tumour suppressor; inheritance is autosomal dominant.',
    },
    x: 'All MEN syndromes are autosomal dominant. MEN1 (3 Ps): pituitary tumours, pancreatic endocrine tumours (Zollinger-Ellison, insulinomas, VIPomas, rarely glucagonomas) and parathyroid adenomas. Also angiofibromas, collagenomas and meningiomas. MEN1 is a tumour suppressor on chromosome 11.',
    hy: ['MEN1 = 3 Ps (pituitary, pancreas, parathyroid); MEN2A = 2 Ps + 1 M; MEN2B = 1 P + 2 Ms.'],
    lookalikes: {
      pe_men2a: 'MEN2A combines parathyroid hyperplasia, medullary thyroid carcinoma and phaeochromocytoma (RET).',
      pe_men2b: 'MEN2B combines medullary thyroid carcinoma, phaeochromocytoma and mucosal neuromas (RET).',
      pe_pth_adenoma: 'Sporadic primary hyperparathyroidism has no pancreatic or pituitary tumours.',
    },
    vs: 'pe_men2a',
  },
  {
    id: 'pe_men2a', name: 'Activating RET mutation with parathyroid hyperplasia', chapter: 'pe-neuro', tag: 'MEN2A',
    s: 'A 32-year-old has a thyroid mass with **high calcitonin**, **episodic hypertension** with high metanephrines, and **hypercalcaemia from enlargement of all four parathyroids**. A **RET proto-oncogene** mutation is found, and her children are offered **prophylactic thyroidectomy**.',
    w: {
      'high calcitonin': 'Medullary thyroid carcinoma from parafollicular C cells.',
      'episodic hypertension': 'Phaeochromocytoma.',
      'hypercalcaemia from enlargement of all four parathyroids': 'Parathyroid hyperplasia rather than a single adenoma.',
      'RET proto-oncogene': 'RET encodes a receptor tyrosine kinase on chromosome 10; a gain-of-function mutation drives tumours in neural crest-derived tissues.',
      'prophylactic thyroidectomy': 'Nearly all carriers develop medullary carcinoma.',
    },
    x: 'MEN2A: parathyroid hyperplasia, medullary thyroid carcinoma (prophylactic thyroidectomy required) and phaeochromocytoma, from a RET proto-oncogene mutation on chromosome 10. Autosomal dominant.',
    hy: ['RET mutations: MEN2A, MEN2B, familial medullary thyroid carcinoma; also RET/PTC rearrangements in papillary carcinoma.'],
    lookalikes: {
      pe_men2b: 'MEN2B also has medullary carcinoma and phaeochromocytoma, but mucosal neuromas and a marfanoid build instead of parathyroid disease.',
      pe_men1: 'MEN1 combines pituitary, pancreatic and parathyroid tumours (menin).',
      pe_pheo: 'A sporadic phaeochromocytoma has no thyroid or parathyroid disease.',
    },
    vs: 'pe_men2b',
  },
  {
    id: 'pe_men2b', name: 'Activating RET mutation with mucosal neuromas', chapter: 'pe-neuro', tag: 'MEN2B',
    s: 'A 17-year-old with a **tall, thin, long-limbed build** has **bumpy nodules on his lips and tongue**, a thyroid nodule with **high calcitonin**, and constipation. Calcium is normal, and a RET mutation is found.',
    w: {
      'tall, thin, long-limbed build': 'Marfanoid habitus is typical of MEN2B.',
      'bumpy nodules on his lips and tongue': 'Mucosal neuromas (oral and intestinal ganglioneuromatosis, which also causes constipation).',
      'high calcitonin': 'Medullary thyroid carcinoma from C cells.',
    },
    x: 'MEN2B: medullary thyroid carcinoma, phaeochromocytoma and mucosal neuromas, with a marfanoid habitus, from a RET mutation. Parathyroid disease is not a feature.',
    hy: ['MEN2B: 1 P (phaeochromocytoma) + 2 Ms (medullary carcinoma, mucosal neuromas); marfanoid.'],
    lookalikes: {
      pe_men2a: 'MEN2A has parathyroid hyperplasia and no mucosal neuromas.',
      pe_men1: 'MEN1 has pituitary, pancreatic and parathyroid tumours.',
      pe_neuroblastoma: 'Neuroblastoma is a childhood neural crest tumour with high HVA and VMA.',
    },
    vs: 'pe_men2a',
  },
];
