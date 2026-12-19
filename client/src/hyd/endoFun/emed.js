// Original Step 1 questions. Page references use the printed pages in endo.pdf.
export default [
  {
    "id": "insulin",
    "name": "Insulin preparations",
    "pages": "358",
    "rows": [
      {
        "id": "insulin_lispro",
        "drug": "Insulin lispro",
        "target": "Rapid-acting insulin",
        "stem": "A patient uses a premeal injection with **reversed lysine and proline at B28 and B29**. The change allows rapid absorption.",
        "rapid": "Which insulin analogue reverses two adjacent B-chain residues to reduce self-association before meals?",
        "why": "Reversing the normal proline-lysine sequence weakens self-association and speeds absorption from subcutaneous tissue.",
        "pearl": "A delayed meal after a bolus can cause hypoglycemia."
      },
      {
        "id": "regular_insulin",
        "drug": "Regular insulin",
        "target": "Short-acting human insulin",
        "stem": "After initial fluids and potassium assessment in DKA, the team starts a continuous IV infusion of **unmodified soluble human insulin**.",
        "rapid": "Which short-acting human insulin is traditionally given IV with glucose to shift potassium into cells?",
        "why": "Soluble human insulin activates receptor tyrosine kinase signaling and stimulates cellular potassium uptake.",
        "pearl": "Subcutaneous absorption is slower than for rapid-acting mealtime analogues."
      },
      {
        "id": "nph_insulin",
        "drug": "NPH insulin",
        "target": "Intermediate-acting insulin",
        "stem": "A patient using a cloudy basal preparation develops overnight hypoglycemia. The vial contains **human insulin complexed with protamine**.",
        "rapid": "Which cloudy intermediate insulin has a distinct peak several hours after injection?",
        "why": "Protamine delays absorption from the injection site but still allows a clinically important peak.",
        "pearl": "The timing of the peak helps explain nocturnal hypoglycemia after an evening dose."
      },
      {
        "id": "insulin_glargine",
        "drug": "Insulin glargine",
        "target": "Long-acting basal analogue",
        "stem": "A patient changes to a clear basal preparation that **forms microprecipitates as its acidic solution reaches neutral tissue pH**.",
        "rapid": "Which basal analogue slowly dissolves from subcutaneous precipitates and has a relatively flat action profile?",
        "why": "Precipitation at physiologic pH creates a depot that releases insulin gradually.",
        "pearl": "It supplies basal insulin and does not cover abrupt mealtime glucose excursions by itself."
      }
    ]
  },
  {
    "id": "oral",
    "name": "Oral diabetes drugs",
    "pages": "359",
    "rows": [
      {
        "id": "metformin",
        "drug": "Metformin",
        "target": "Biguanide",
        "stem": "A patient taking a weight-neutral diabetes drug reports loose stools. After several years **vitamin B12 falls without recurrent hypoglycemia**.",
        "rapid": "Which biguanide limits hepatic glucose production and can accumulate during severe renal impairment?",
        "why": "Reduced hepatic glucose output lowers fasting glucose without directly forcing insulin release. Chronic use can impair B12 absorption.",
        "pearl": "Severe renal dysfunction increases the risk of drug accumulation and lactic acidosis."
      },
      {
        "id": "pioglitazone",
        "drug": "Pioglitazone",
        "target": "Thiazolidinedione",
        "stem": "After several weeks of a new diabetes drug, insulin sensitivity improves but ankle edema develops. The drug **activates a nuclear receptor in adipocytes**.",
        "rapid": "Which PPAR-gamma agonist raises adiponectin but can aggravate heart failure and increase fracture risk?",
        "why": "Changes in transcription improve insulin responsiveness over weeks, while fluid retention can cause edema.",
        "pearl": "Weight gain can reflect both increased adipose storage and retained fluid."
      },
      {
        "id": "glipizide",
        "drug": "Glipizide",
        "target": "Second-generation sulfonylurea",
        "stem": "A patient develops fasting hypoglycemia after missing breakfast. A **second-generation sulfonylurea** has raised both insulin and C-peptide.",
        "rapid": "Which sulfonylurea binds SUR1 to depolarize islet beta cells and may cause weight gain?",
        "why": "Binding the regulatory subunit of ATP-sensitive potassium channels causes depolarization and calcium-triggered insulin release.",
        "pearl": "The effect requires functioning beta cells and can continue when food intake falls."
      },
      {
        "id": "repaglinide",
        "drug": "Repaglinide",
        "target": "Meglitinide",
        "stem": "A patient with irregular work shifts takes a **short-acting nonsulfonylurea secretagogue** before meals and skips the dose when skipping a meal.",
        "rapid": "Which meglitinide rapidly closes beta-cell potassium channels to blunt postprandial glucose spikes?",
        "why": "Brief stimulation of insulin release makes its action closely linked to meals.",
        "pearl": "The drug still risks hypoglycemia because it acts directly on insulin secretion."
      }
    ]
  },
  {
    "id": "incretin",
    "name": "Incretins, absorption & glycosuria",
    "pages": "359",
    "rows": [
      {
        "id": "semaglutide",
        "drug": "Semaglutide",
        "target": "GLP-1 receptor agonist",
        "stem": "An adult with obesity starts a weekly injection that causes early satiety and nausea. It **directly activates a Gs-coupled incretin receptor**.",
        "rapid": "Which weekly GLP-1 analogue slows gastric emptying and is contraindicated with a personal history of MEN2?",
        "why": "Receptor activation raises beta-cell cAMP, enhances glucose-dependent insulin release and promotes satiety.",
        "pearl": "Personal or family history of medullary thyroid cancer is also a contraindication."
      },
      {
        "id": "sitagliptin",
        "drug": "Sitagliptin",
        "target": "DPP-4 inhibitor",
        "stem": "A patient chooses a weight-neutral oral medication that **prolongs endogenous incretin activity by preventing peptide degradation**.",
        "rapid": "Which oral agent preserves endogenous GLP-1 and GIP by inhibiting a dipeptidyl peptidase?",
        "why": "Inhibiting DPP-4 prolongs meal-related incretin signaling and increases glucose-dependent insulin release.",
        "pearl": "Used alone, this mechanism carries a low risk of hypoglycemia."
      },
      {
        "id": "dapagliflozin",
        "drug": "Dapagliflozin",
        "target": "SGLT2 inhibitor",
        "stem": "A patient develops genital candidiasis after an oral diabetes drug produces **glycosuria at lower plasma glucose concentrations**.",
        "rapid": "Which agent reduces proximal glucose reabsorption and can cause ketoacidosis without marked hyperglycemia?",
        "why": "Inhibition of proximal sodium-glucose cotransport lowers the renal threshold for glucose and increases urinary glucose loss.",
        "pearl": "Associated osmotic diuresis can contribute to volume depletion."
      },
      {
        "id": "acarbose",
        "drug": "Acarbose",
        "target": "Alpha-glucosidase inhibitor",
        "stem": "A tablet taken with the first bite of a meal slows **brush-border carbohydrate hydrolysis** and causes prominent gas and bloating.",
        "rapid": "Which intestinal enzyme inhibitor delays starch digestion and blunts postprandial glucose excursions?",
        "why": "Delayed carbohydrate breakdown reduces early glucose absorption and leaves more substrate for bacterial fermentation.",
        "pearl": "If another drug causes hypoglycemia during therapy, glucose is more reliable than sucrose for oral correction."
      }
    ]
  },
  {
    "id": "thyroid",
    "name": "Thyroid synthesis & replacement",
    "pages": "335, 346, 360",
    "rows": [
      {
        "id": "propylthiouracil",
        "drug": "Propylthiouracil",
        "target": "Thionamide with deiodinase inhibition",
        "stem": "A patient at eight weeks of gestation requires treatment for overt Graves hyperthyroidism. The chosen thionamide **also reduces peripheral T4 conversion to T3**.",
        "rapid": "Which first-trimester thionamide inhibits thyroid peroxidase and peripheral 5-prime deiodinase?",
        "why": "This agent inhibits synthesis inside the thyroid and also limits peripheral production of active T3.",
        "pearl": "Severe hepatotoxicity is a reason to reassess therapy after the first trimester."
      },
      {
        "id": "methimazole",
        "drug": "Methimazole",
        "target": "Thyroid peroxidase inhibitor",
        "stem": "A nonpregnant patient begins a thionamide that **blocks organification and coupling without directly blocking peripheral T4 conversion**. Fever and sore throat develop.",
        "rapid": "Which thionamide is associated with aplasia cutis after early gestational exposure and can cause agranulocytosis?",
        "why": "Thyroid peroxidase blockade prevents new hormone synthesis without directly inhibiting peripheral deiodination.",
        "pearl": "Fever or sore throat during thionamide use warrants urgent evaluation for agranulocytosis."
      },
      {
        "id": "levothyroxine",
        "drug": "Levothyroxine",
        "target": "Synthetic T4",
        "stem": "A patient stable on once-daily thyroid replacement develops a higher TSH after **taking ferrous sulfate together with synthetic thyroxine**.",
        "rapid": "Which long-lived replacement hormone provides a circulating T4 reservoir and is less well absorbed with calcium or iron?",
        "why": "Iron can bind the tablet contents and reduce intestinal absorption of T4.",
        "pearl": "Peripheral deiodinases convert the replacement hormone into active T3."
      },
      {
        "id": "liothyronine",
        "drug": "Liothyronine",
        "target": "Synthetic T3",
        "stem": "A patient receives a thyroid preparation with **three iodine atoms that acts without peripheral conversion** and develops palpitations soon after dosing.",
        "rapid": "Which synthetic active thyroid hormone has a shorter half-life and faster onset than levothyroxine?",
        "why": "Synthetic T3 binds nuclear thyroid receptors directly and produces quicker serum peaks than T4.",
        "pearl": "Excessive exposure can cause tremor and tachyarrhythmias."
      }
    ]
  },
  {
    "id": "adh",
    "name": "Vasopressin & oxytocin",
    "pages": "333, 342, 360",
    "rows": [
      {
        "id": "desmopressin",
        "drug": "Desmopressin",
        "target": "V2 receptor agonist",
        "stem": "After pituitary surgery, a patient passes very dilute urine. A synthetic analogue **increases collecting duct water permeability with little vasoconstriction**.",
        "rapid": "Which central DI treatment can release von Willebrand factor and factor VIII from endothelial stores?",
        "why": "V2 receptor activation increases cAMP and inserts apical aquaporin-2 channels in principal cells.",
        "pearl": "Excess water retention can cause hyponatremia."
      },
      {
        "id": "tolvaptan",
        "drug": "Tolvaptan",
        "target": "Selective V2 antagonist",
        "stem": "A monitored inpatient with persistent euvolemic hyponatremia receives an oral drug that **selectively blocks the collecting duct vasopressin receptor**.",
        "rapid": "Which oral vaptan increases electrolyte-free water clearance by selectively antagonizing V2 receptors?",
        "why": "V2 blockade reduces aquaporin insertion and promotes excretion of dilute urine.",
        "pearl": "Serum sodium must be followed closely to avoid overly rapid correction."
      },
      {
        "id": "demeclocycline",
        "drug": "Demeclocycline",
        "target": "Tetracycline reducing ADH response",
        "stem": "A patient previously treated for chronic SIADH develops dilute polyuria. The medication is **an antibiotic that impairs renal vasopressin signaling**.",
        "rapid": "Which older tetracycline treatment for SIADH works by producing acquired nephrogenic diabetes insipidus?",
        "why": "Collecting duct resistance to ADH limits water reabsorption even when circulating ADH is high.",
        "pearl": "Nephrotoxicity limits its usefulness for chronic hyponatremia."
      },
      {
        "id": "oxytocin",
        "drug": "Oxytocin",
        "target": "Uterotonic peptide",
        "stem": "After placental delivery, a patient has brisk bleeding and a boggy uterus. A posterior pituitary hormone **activates Gq to increase myometrial calcium**.",
        "rapid": "Which peptide promotes uterine contraction after delivery and milk ejection during nursing?",
        "why": "Phospholipase C activation generates IP3 and raises cytosolic calcium, stimulating smooth muscle contraction.",
        "pearl": "Prolactin supports milk production while this peptide supports ejection."
      }
    ]
  },
  {
    "id": "growth",
    "name": "Growth, prolactin & islet peptides",
    "pages": "333–334, 343, 359–360",
    "rows": [
      {
        "id": "somatropin",
        "drug": "Somatropin",
        "target": "Recombinant growth hormone",
        "stem": "A child with Turner syndrome and open growth plates receives injections that **activate JAK-STAT signaling and increase hepatic IGF-1**.",
        "rapid": "Which recombinant pituitary hormone promotes linear growth in children with GH deficiency?",
        "why": "GH receptor activation induces hepatic IGF-1 and stimulates growth at open epiphyseal plates.",
        "pearl": "Growth hormone can reduce insulin sensitivity and raise blood glucose."
      },
      {
        "id": "octreotide",
        "drug": "Octreotide",
        "target": "Somatostatin analogue",
        "stem": "An adult has persistent acromegaly after surgery. A peptide that **suppresses pituitary GH and multiple gastrointestinal secretions** is prescribed.",
        "rapid": "Which somatostatin analogue can control carcinoid flushing and reduce splanchnic flow in bleeding varices?",
        "why": "Somatostatin receptor activation suppresses secretory activity in pituitary and neuroendocrine cells.",
        "pearl": "Reduced gallbladder contraction during prolonged treatment can promote gallstones."
      },
      {
        "id": "cabergoline",
        "drug": "Cabergoline",
        "target": "Dopamine D2 agonist",
        "stem": "A patient with infertility and galactorrhea receives a long-acting oral drug that **restores dopamine-mediated inhibition of lactotrophs** and shrinks a pituitary tumor.",
        "rapid": "Which long-acting D2 agonist is commonly given twice weekly to reduce prolactinoma size?",
        "why": "D2 signaling lowers cAMP in lactotrophs and suppresses prolactin secretion.",
        "pearl": "Reducing prolactin can restore gonadotropin release and ovulation."
      },
      {
        "id": "pramlintide",
        "drug": "Pramlintide",
        "target": "Amylin analogue",
        "stem": "A patient with type 1 diabetes uses an adjunct to mealtime insulin that **replaces a peptide normally co-secreted with insulin** and slows gastric emptying.",
        "rapid": "Which amylin analogue increases satiety and suppresses postmeal glucagon without activating GLP-1 receptors?",
        "why": "Replacing amylin slows nutrient delivery and blunts inappropriate glucagon release after meals.",
        "pearl": "Concurrent prandial insulin increases the risk of severe hypoglycemia."
      }
    ]
  },
  {
    "id": "adrenal",
    "name": "Adrenal replacement & blockade",
    "pages": "346, 352–355, 360",
    "rows": [
      {
        "id": "fludrocortisone",
        "drug": "Fludrocortisone",
        "target": "Mineralocorticoid replacement",
        "stem": "Despite cortisol replacement for Addison disease, a patient has salt craving, orthostasis and high renin. An added steroid **promotes distal sodium retention and potassium secretion**.",
        "rapid": "Which synthetic aldosterone analogue replaces mineralocorticoid activity in primary adrenal failure?",
        "why": "Activation of mineralocorticoid receptors increases epithelial sodium channel activity and expands extracellular volume.",
        "pearl": "Overreplacement can produce hypertension, edema and hypokalemia."
      },
      {
        "id": "hydrocortisone",
        "drug": "Hydrocortisone",
        "target": "Cortisol replacement",
        "stem": "A patient with adrenal crisis receives saline and an IV steroid **chemically identical to endogenous cortisol** that also provides mineralocorticoid activity at stress doses.",
        "rapid": "Which natural glucocorticoid is given intravenously to restore vascular responsiveness in acute adrenal crisis?",
        "why": "Cortisol supports vascular responses to catecholamines and hepatic glucose production during stress.",
        "pearl": "High stress doses provide significant mineralocorticoid activity during initial treatment."
      },
      {
        "id": "phenoxybenzamine",
        "drug": "Phenoxybenzamine",
        "target": "Irreversible alpha blocker",
        "stem": "Before surgery for a catecholamine-secreting tumor, a patient develops orthostatic dizziness after **irreversible blockade of both alpha-1 and alpha-2 receptors**.",
        "rapid": "Which long-acting noncompetitive alpha antagonist can prepare a patient for pheochromocytoma resection?",
        "why": "Covalent receptor blockade reduces the vasoconstrictor response to sudden catecholamine release.",
        "pearl": "A beta blocker given first can aggravate vasoconstriction."
      },
      {
        "id": "propranolol",
        "drug": "Propranolol",
        "target": "Nonselective beta blocker",
        "stem": "After adequate alpha blockade, a patient with pheochromocytoma requires control of tachycardia. The drug **blocks both beta-1 and beta-2 receptors** and also relieves thyrotoxic tremor.",
        "rapid": "Which nonselective beta blocker can reduce peripheral T3 generation at high doses in severe thyrotoxicosis?",
        "why": "Beta-1 blockade slows the heart and beta-2 blockade reduces tremor.",
        "pearl": "Bronchospasm is a concern in patients with reactive airway disease."
      }
    ]
  },
  {
    "id": "mineral",
    "name": "Calcium, phosphate & potassium",
    "pages": "336–337, 349, 361",
    "rows": [
      {
        "id": "cinacalcet",
        "drug": "Cinacalcet",
        "target": "Calcimimetic",
        "stem": "A dialysis patient has marked secondary hyperparathyroidism. An oral drug **sensitizes parathyroid cells to extracellular calcium** and lowers PTH.",
        "rapid": "Which positive allosteric modulator of the calcium-sensing receptor can cause hypocalcemia while lowering PTH?",
        "why": "Increasing receptor sensitivity makes a given calcium concentration exert stronger suppression of PTH secretion.",
        "pearl": "Serum calcium can fall as parathyroid activity decreases."
      },
      {
        "id": "sevelamer",
        "drug": "Sevelamer",
        "target": "Noncalcium phosphate binder",
        "stem": "A patient with CKD and high phosphate takes a polymer with meals. It **binds dietary phosphate without adding a calcium load**.",
        "rapid": "Which nonabsorbed polymer reduces phosphate absorption in dialysis patients and may cause gastrointestinal upset?",
        "why": "Intestinal binding keeps ingested phosphate in the lumen for fecal elimination.",
        "pearl": "Taking the binder with food exposes it to the phosphate it must capture."
      },
      {
        "id": "patiromer",
        "drug": "Patiromer",
        "target": "Calcium-potassium exchange polymer",
        "stem": "A patient with persistent hyperkalemia starts an oral polymer that **exchanges calcium for potassium in the colon**. Magnesium subsequently falls.",
        "rapid": "Which calcium-based potassium binder can cause hypomagnesemia and requires spacing from many oral drugs?",
        "why": "The polymer captures potassium for fecal loss and can also bind magnesium and other medications.",
        "pearl": "Its delayed action makes it unsuitable as sole emergency therapy for dangerous hyperkalemia."
      },
      {
        "id": "calcitriol",
        "drug": "Calcitriol",
        "target": "Active vitamin D",
        "stem": "A patient with renal failure receives **1,25-dihydroxyvitamin D** to suppress excessive PTH. Both serum calcium and phosphate rise.",
        "rapid": "Which active vitamin D hormone bypasses renal activation and promotes intestinal calcium and phosphate absorption?",
        "why": "The active hormone binds a nuclear receptor and increases intestinal mineral absorption while suppressing PTH transcription.",
        "pearl": "Excess exposure can lead to hypercalcemia and hyperphosphatemia."
      }
    ]
  }
];
