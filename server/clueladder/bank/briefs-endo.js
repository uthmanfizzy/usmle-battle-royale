'use strict';
/**
 * The brief shown after an Endocrine case is revealed, so a round teaches.
 * 'Diagnosis name': [what it is, high-yield point, high-yield point]
 * Names must match the bank exactly; check.js fails on a missing or stray one.
 * Written in our own words to First Aid's facts.
 */
module.exports = {
  // Pituitary & water balance
  'Syndrome of inappropriate antidiuretic hormone secretion': ['Excess ADH → free water retention → euvolemic hyponatremia with continued urinary Na+ loss.', 'Urine osmolality > serum osmolality. Causes (HEELD-up water): Head trauma/CNS, Ectopic ADH (small cell lung cancer), Exogenous hormones, Lung disease, Drugs (SSRIs, carbamazepine, cyclophosphamide).', 'Fluid restriction first; salt tablets, hypertonic saline, ADH antagonists (conivaptan, tolvaptan, demeclocycline).'],
  'Central diabetes insipidus': ['Too little ADH release (arginine vasopressin deficiency).', 'Idiopathic, head trauma, tumor, surgery, hypoxia, infiltrative disease; large volumes of dilute urine.', 'High serum osmolality; urine concentrates >50% after desmopressin; treat with desmopressin.'],
  'Nephrogenic diabetes insipidus': ['The kidney resists ADH (arginine vasopressin resistance).', 'Hereditary V2-receptor mutation, lithium, demeclocycline, hypercalcemia, hypokalemia.', 'No response to desmopressin; thiazides, amiloride, indomethacin, low-solute diet.'],
  'Primary polydipsia': ['Excess water intake, often with psychiatric illness or a hypothalamic thirst lesion.', 'Low serum osmolality and low ADH.', 'Urine concentrates normally with water restriction (>700 mOsm/kg).'],
  'Sheehan syndrome': ['Ischemic infarction of the pregnancy-enlarged pituitary after severe postpartum hemorrhage.', 'Failure to lactate, amenorrhea, cold intolerance (anterior hormones mainly).', 'Replace glucocorticoids first, then thyroxine and sex steroids.'],
  'Acromegaly': ['Excess GH in adults, usually from a pituitary adenoma.', 'Large furrowed tongue, frontal bossing, coarse face, deep voice, sweating, arthropathy, insulin resistance, HTN, LVH (HFpEF is the main cause of death).', 'High IGF-1; GH not suppressed by oral glucose; resection, then octreotide, pegvisomant, cabergoline.'],
  'Gigantism': ['Excess GH before the epiphyses fuse.', 'Increased linear bone growth.', '"Acromegaly in adults, gigantism in j(g)uniors".'],
  'Prolactinoma': ['A prolactin-secreting pituitary adenoma.', 'Prolactin suppresses GnRH → amenorrhea, infertility, low libido; galactorrhea.', 'Bitemporal hemianopia if large; dopamine agonists (cabergoline, bromocriptine).'],
  'Craniopharyngioma': ['A suprasellar tumor from Rathke pouch remnants, usually in children.', 'Bitemporal hemianopia, headache, growth failure, diabetes insipidus.', 'Calcified and cystic; "motor oil" fluid; a cause of hypopituitarism.'],

  // Thyroid
  'Thyroglossal duct cyst': ['A persistent remnant of the thyroglossal duct.', 'Anterior midline neck mass that moves with swallowing or tongue protrusion.', 'vs a branchial (pharyngeal) cleft cyst, which is lateral.'],
  'Hashimoto thyroiditis': ['Chronic autoimmune thyroiditis; the most common cause of hypothyroidism where iodine is sufficient.', 'Anti-TPO and antithyroglobulin antibodies; may start with transient "hashitoxicosis".', 'Hürthle cells and lymphoid aggregates with germinal centers; raised risk of thyroid lymphoma (DLBCL).'],
  'Postpartum thyroiditis': ['A mild, self-limited variant of Hashimoto within a year of delivery.', 'Hyperthyroid (within 3 months) → hypothyroid → recovery.', 'Painless, with low radioactive iodine uptake in the toxic phase.'],
  'Subacute granulomatous thyroiditis': ['de Quervain thyroiditis, often after a viral infection.', 'Very tender thyroid, jaw pain, high ESR.', 'Hyperthyroid → euthyroid → hypothyroid → euthyroid; granulomatous inflammation.'],
  'Riedel thyroiditis': ['Invasive fibrous thyroiditis, part of IgG4-related disease.', 'Rock-hard, fixed, painless thyroid that can compress the trachea and esophagus; mimics anaplastic cancer.', 'Hypothyroid in 1/3; linked to retroperitoneal fibrosis, autoimmune pancreatitis.'],
  'Congenital hypothyroidism': ['Usually thyroid dysgenesis or dyshormonogenesis (eg, TPO mutation).', '6 P\'s: pot-bellied, pale, puffy-faced, protruding umbilicus, protuberant tongue, poor brain development.', 'Picked up by newborn screening; treat early with levothyroxine.'],
  'Iodine deficiency goiter': ['The most common cause of hypothyroidism worldwide.', 'Presents with goiter.', 'Iodine excess can also suppress the thyroid (Wolff-Chaikoff).'],
  'Euthyroid sick syndrome': ['Nonthyroidal illness syndrome in critical illness.', 'Low T3 with normal or low T4 and TSH.', 'Not true thyroid disease; do not treat.'],
  'Graves disease': ['The most common cause of hyperthyroidism: thyroid-stimulating IgG binds the TSH receptor (type II hypersensitivity).', 'Diffuse goiter, ophthalmopathy (exophthalmos), pretibial myxedema; HLA-DR3, B8; often during stress such as pregnancy.', 'Tall crowded follicular cells with scalloped colloid; antibodies can cross the placenta.'],
  'Toxic multinodular goiter': ['Patches of hyperfunctioning follicles working independently of TSH (often TSH-receptor mutations).', 'Hot nodules on radioactive iodine scan, rarely malignant.', 'Older patients; atrial fibrillation; no eye disease.'],
  'Thyroid storm': ['A life-threatening worsening of hyperthyroidism triggered by stress (infection, surgery, trauma).', 'Fever, agitation, delirium, diarrhea, tachyarrhythmia (cause of death), high LFTs.', '4 P\'s: propranolol, PTU, prednisolone (glucocorticoids), potassium iodide.'],
  'Exogenous thyrotoxicosis': ['Excess thyroid hormone intake (often to lose weight).', 'Low radioactive iodine uptake and no goiter.', 'Low thyroglobulin distinguishes it from thyroiditis.'],
  'Jod-Basedow phenomenon': ['Iodine-induced hyperthyroidism after an iodine load (contrast, amiodarone).', 'Usually in a gland with autonomous nodules or iodine deficiency.', 'The opposite of the Wolff-Chaikoff effect.'],
  'Thyroid adenoma': ['A benign solitary thyroid growth, usually follicular.', 'Most are cold (nonfunctional); rarely hot (toxic).', 'No capsular or vascular invasion (vs follicular carcinoma).'],
  'Papillary thyroid carcinoma': ['The most common thyroid cancer; excellent prognosis.', 'Orphan Annie eye nuclei, psammoma bodies, nuclear grooves; spreads to lymph nodes.', 'Risk: childhood irradiation, RET/PTC rearrangements, BRAF mutations.'],
  'Follicular thyroid carcinoma': ['Thyroid cancer of uniform follicles that invades its capsule and vessels.', 'Spreads by blood (bone, lung); FNA cannot separate it from adenoma.', 'RAS mutation, PAX8-PPAR-γ translocation; good prognosis.'],
  'Medullary thyroid carcinoma': ['Cancer of parafollicular C cells that secretes calcitonin.', 'Sheets of cells in amyloid stroma (Congo red).', 'MEN 2A and 2B (RET mutations); prophylactic thyroidectomy in carriers.'],
  'Anaplastic thyroid carcinoma': ['Undifferentiated thyroid cancer of older patients.', 'Rapidly enlarging mass with dyspnea, dysphagia, hoarseness.', 'Often dedifferentiates from papillary or follicular cancer; very poor prognosis.'],

  // Parathyroid & calcium
  'Hypoparathyroidism': ['Low PTH, usually from injury during thyroid surgery; also autoimmune or DiGeorge.', 'Hypocalcemia, hyperphosphatemia, tetany.', 'Chvostek (tap the Cheek) and Trousseau (cuff the Triceps) signs.'],
  'Pseudohypoparathyroidism type 1A': ['Maternally inherited GNAS mutation → kidney and bone resist PTH.', 'Albright hereditary osteodystrophy: short 4th/5th digits, short stature, round face, subcutaneous calcifications.', 'High PTH with low calcium and high phosphate.'],
  'Pseudopseudohypoparathyroidism': ['Paternally inherited GNAS mutation without PTH resistance.', 'Same Albright hereditary osteodystrophy appearance.', 'Normal PTH, calcium and phosphate (the maternal allele works in the kidney).'],
  'Primary hyperparathyroidism': ['Excess PTH, usually from a parathyroid adenoma (or hyperplasia).', 'Hypercalcemia, hypophosphatemia, high PTH and ALP, high urinary cAMP; often silent.', 'Stones, thrones, bones, groans, psychiatric overtones; osteitis fibrosa cystica (brown tumors).'],
  'Secondary hyperparathyroidism': ['Parathyroid hyperplasia in response to low calcium, usually from CKD.', 'Low calcium with HIGH phosphate in CKD (low 1,25-vitamin D).', 'Renal osteodystrophy.'],
  'Tertiary hyperparathyroidism': ['Autonomous PTH secretion after long-standing secondary hyperparathyroidism in ESRD.', 'Very high PTH with high calcium.', 'Often persists after kidney transplant.'],
  'Familial hypocalciuric hypercalcemia': ['Autosomal dominant defect of the calcium-sensing receptor.', 'Higher calcium needed to suppress PTH → mild hypercalcemia with normal or high PTH.', 'LOW urine calcium distinguishes it from primary hyperparathyroidism; no surgery.'],

  // Diabetes
  'Type 1 diabetes mellitus': ['Autoimmune T-cell destruction of β cells (anti-GAD65, islet cell, insulin antibodies).', 'Usually under 30, thin; HLA-DR3/DR4; weak genetic concordance (50% in twins).', 'Always needs insulin; DKA common; islet leukocytic infiltrate.'],
  'Type 2 diabetes mellitus': ['Insulin resistance with progressive β-cell failure.', 'Older, obese; strong genetic concordance (90% in twins); no HLA link.', 'Islet amyloid deposits; HHS rather than DKA; HbA1c ≥6.5%, fasting ≥126.'],
  'Diabetic ketoacidosis': ['Insulin deficiency (missed doses or infection) → lipolysis → ketones (β-hydroxybutyrate > acetoacetate).', 'Delirium, Kussmaul breathing, Abdominal pain, Dehydration; fruity breath.', 'High anion gap acidosis; normal/high serum K+ but total body K+ depleted; fluids, insulin, K+; risk of cerebral edema and mucormycosis.'],
  'Hyperosmolar hyperglycemic state': ['Profound hyperglycemia and osmotic diuresis in type 2 diabetes, often in the elderly with poor water intake.', 'Glucose often >600 mg/dL, osmolality >320, no ketones, normal pH.', 'Lethargy, focal deficits, seizures, coma.'],
  'Hypoglycemia in diabetes': ['Low glucose from insulin or secretagogues (sulfonylureas, meglitinides).', 'Neurogenic symptoms (sweating, tremor, tachycardia, hunger) then neuroglycopenia (confusion, seizures).', 'β-blockers blunt the warning signs; treat with glucose, IM glucagon or IV dextrose.'],

  // Adrenal
  '21-hydroxylase deficiency': ['The most common congenital adrenal hyperplasia: no cortisol or aldosterone, excess androgens.', 'Salt wasting in infancy (low Na+, high K+, hypotension) or precocious puberty; virilized 46,XX infants.', 'High 17-hydroxyprogesterone and renin; autosomal recessive; hyperpigmentation from high ACTH/MSH.'],
  '11β-hydroxylase deficiency': ['CAH with low cortisol and aldosterone but high 11-deoxycorticosterone (a mineralocorticoid).', 'Hypertension and hypokalemia with low renin.', 'Virilization in females ("starts with 1 → hypertension; ends with 1 → virilization").'],
  '17α-hydroxylase deficiency': ['CAH with no cortisol or sex steroids; mineralocorticoid precursors (11-deoxycorticosterone) build up.', 'Hypertension and hypokalemia.', 'XY: atypical genitalia, undescended testes; XX: no secondary sexual development.'],
  'Cushing disease': ['An ACTH-secreting pituitary adenoma; the most common endogenous cause of Cushing syndrome.', 'High ACTH; bilateral adrenal hyperplasia; hyperpigmentation possible.', 'Suppresses with high-dose dexamethasone; ACTH and cortisol rise with CRH; pituitary MRI.'],
  'Exogenous Cushing syndrome': ['Excess cortisol from glucocorticoid medicines; the most common cause overall.', 'MOON FACIES: Metabolic syndrome, Obesity, Osteoporosis, Neuropsychiatric, Facial plethora, Androgen excess, Cataract, Immunosuppression, Ecchymoses, Skin striae.', 'Low ACTH with bilateral adrenal atrophy.'],
  'Ectopic ACTH syndrome': ['Paraneoplastic ACTH (small cell lung cancer, bronchial carcinoid).', 'Very high ACTH and cortisol; hypokalemia, hyperpigmentation.', 'No suppression with high-dose dexamethasone; no rise with CRH; image chest/abdomen/pelvis.'],
  'Adrenal adenoma causing Cushing syndrome': ['A cortisol-secreting adrenal adenoma (or hyperplasia, carcinoma).', 'ACTH is suppressed.', 'The uninvolved adrenal atrophies; adrenal CT confirms.'],
  'Addison disease': ['Chronic primary adrenal insufficiency from adrenal destruction: autoimmune (rich countries) or TB.', 'Low cortisol AND aldosterone → hypotension, hyponatremia, hyperkalemia, metabolic acidosis.', 'High ACTH/MSH → skin and mucosal hyperpigmentation; replace glucocorticoid and mineralocorticoid.'],
  'Secondary adrenal insufficiency': ['Low ACTH (pituitary, secondary) or CRH (hypothalamic, tertiary — usually stopping chronic steroids).', 'Aldosterone is preserved by the renin-angiotensin system → no hyperkalemia.', 'No hyperpigmentation.'],
  'Acute adrenal insufficiency': ['Adrenal (addisonian) crisis when stress raises glucocorticoid needs in someone with adrenal insufficiency or on steroids.', 'Abdominal pain, vomiting, confusion, shock.', 'Give IV hydrocortisone and fluids immediately.'],
  'Waterhouse-Friderichsen syndrome': ['Bilateral adrenal hemorrhage during sepsis, classically meningococcemia.', 'Acute primary adrenal insufficiency with refractory shock.', 'Purpura, DIC.'],
  'Primary hyperaldosteronism': ['Autonomous aldosterone from an adrenal adenoma (Conn) or bilateral hyperplasia.', 'Resistant hypertension, low or normal K+, metabolic alkalosis; no edema (aldosterone escape).', 'High aldosterone with LOW renin.'],
  'Secondary hyperaldosteronism': ['Aldosterone driven by high renin.', 'Renovascular hypertension, renin-secreting juxtaglomerular tumors, edema states (cirrhosis, heart failure, nephrotic).', 'High aldosterone AND high renin.'],
  'Pheochromocytoma': ['The most common adrenal medulla tumor in adults, from chromaffin cells (neural crest).', '5 P\'s: Pressure, Pain (headache), Perspiration, Palpitations, Pallor; in spells; may make EPO.', 'High metanephrines/VMA; rule of 10s; NF-1, VHL, MEN2; α-block (phenoxybenzamine) before β-block.'],
  'Neuroblastoma': ['The most common extracranial solid tumor of children (<4 yr), from neural crest, usually adrenal medulla.', 'Irregular abdominal mass crossing the midline (vs smooth unilateral Wilms); usually normotensive; opsoclonus-myoclonus.', 'High HVA/VMA; Homer-Wright rosettes; N-myc amplification; bombesin and NSE positive.'],

  // Neuroendocrine & MEN
  'Multiple endocrine neoplasia type 1': ['Autosomal dominant MEN1 (menin) mutation, chromosome 11.', '3 P\'s: Pituitary (prolactin, GH), Pancreas (gastrinoma, insulinoma, VIPoma, glucagonoma), Parathyroid adenomas.', 'Also angiofibromas, collagenomas, meningiomas.'],
  'Multiple endocrine neoplasia type 2A': ['Autosomal dominant RET mutation (chromosome 10).', '2 P\'s, 1 M: Parathyroid hyperplasia, Pheochromocytoma, Medullary thyroid carcinoma.', 'Prophylactic thyroidectomy.'],
  'Multiple endocrine neoplasia type 2B': ['Autosomal dominant RET mutation.', '1 P, 2 M\'s: Pheochromocytoma, Medullary thyroid carcinoma, Mucosal neuromas.', 'Marfanoid habitus; intestinal ganglioneuromatosis.'],
  'Insulinoma': ['A pancreatic β-cell tumor producing insulin.', 'Whipple triad: low glucose, hypoglycemic symptoms, relief with glucose.', 'High insulin AND C-peptide (vs exogenous insulin); ~10% MEN1; resect.'],
  'Glucagonoma': ['A pancreatic α-cell tumor producing glucagon.', '6 D\'s: Dermatitis (necrolytic migratory erythema), Diabetes, DVT, Declining weight, Depression, Diarrhea.', 'Octreotide and surgery.'],
  'Somatostatinoma': ['A pancreatic δ-cell tumor producing somatostatin.', 'Suppresses secretin, CCK, glucagon, insulin, gastrin, GIP.', 'Diabetes, steatorrhea, gallstones, achlorhydria.'],
  'Carcinoid syndrome': ['A neuroendocrine tumor (usually small bowel) whose serotonin reaches the systemic circulation, typically after liver metastasis.', 'Flushing, diarrhea, wheezing, right-sided valve disease; niacin deficiency (pellagra) from tryptophan depletion.', 'High urinary 5-HIAA; chromogranin A, synaptophysin; octreotide, telotristat; rule of thirds.'],
};
