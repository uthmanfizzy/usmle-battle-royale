'use strict';

module.exports = require('./section')([
  {
    key: "vipoma",
    dx: "VIPoma",
    page: 311,
    exp: "p36_0",
    finding: "Elevated vasoactive intestinal peptide with a low stool osmotic gap",
    contrast: "Vasoactive intestinal peptide drives intestinal electrolyte and water secretion with potassium and bicarbonate loss.",
    take: "Persistent fasting diarrhea points to secretion.",
    first: "An adult passes several liters of watery stool daily even while fasting. Potassium is 2.6 mmol/L and bicarbonate is low. Imaging reveals a pancreatic tail mass. Which tumor explains the diarrhea?",
    clue: "High-volume diarrhea continues during fasting.",
    second: "A patient with profound watery diarrhea, hypokalemia and reduced gastric acid production has a pancreatic neuroendocrine mass. Which combination supports the suspected secretory tumor?",
    link: "Distinguish secretion from unabsorbed dietary solutes.",
    follow: "Electrolytes account for most stool osmolality in secretory diarrhea. Excess VIP also reduces gastric acid production."
  },
  {
    key: "gastrinoma",
    dx: "Gastrinoma",
    page: 312,
    exp: "p37_0",
    finding: "Marked hypergastrinemia with gastric pH below 2",
    contrast: "Excess gastrin stimulates gastric acid production, promoting distal ulcers and impairing digestion.",
    take: "Elevated gastrin alone does not establish Zollinger-Ellison syndrome.",
    first: "A patient has recurrent ulcers extending beyond the duodenal bulb and chronic diarrhea despite negative Helicobacter testing and no NSAID use. Diarrhea improves with acid suppression. What tumor is likely?",
    clue: "Diarrhea improves when acid is suppressed.",
    second: "An adult with multiple recurrent jejunal ulcers has elevated fasting gastrin. Which result supports autonomous gastrin production rather than a compensatory response to absent stomach acid?",
    link: "Interpret gastrin alongside gastric acidity.",
    follow: "Very acidic gastric contents should suppress normal gastrin secretion. Persistent marked elevation is inappropriate."
  },
  {
    key: "neuroblastoma",
    dx: "Neuroblastoma",
    page: 313,
    exp: "p38_0",
    finding: "Increased urinary homovanillic and vanillylmandelic acids",
    contrast: "A childhood sympathetic neural crest tumor may cross the midline and spread to bone and orbital tissues.",
    take: "Consider neuroblastoma in a child with an abdominal mass and orbital findings.",
    first: "A 3-year-old has abdominal fullness, bone pain and bruising around both eyes. A calcified mass above the kidney extends across the midline and surrounds major vessels. Which tumor fits best?",
    clue: "Periorbital bruising accompanies an abdominal mass.",
    second: "A toddler has chaotic eye movements, jerking limbs and an adrenal mass. Which biochemical finding supports a sympathetic neuroblastic tumor?",
    link: "Connect opsoclonus and myoclonus with a childhood tumor.",
    follow: "Neuroblastoma often produces catecholamine metabolites measurable in urine."
  },
  {
    key: "multiple-endocrine-neoplasia-type-1",
    dx: "Multiple endocrine neoplasia type 1",
    page: 313,
    exp: "p38_1",
    finding: "A germline inactivating MEN1 variant",
    contrast: "The combination of parathyroid, pituitary and pancreatic endocrine disease suggests a hereditary menin disorder.",
    take: "Remember the parathyroid, pituitary and pancreatic endocrine association.",
    first: "A 32-year-old has multigland parathyroid hyperplasia, a prolactin-secreting pituitary tumor and a father with pancreatic neuroendocrine tumors. Which inherited syndrome explains the family history?",
    clue: "Several endocrine organs are affected at a young age.",
    second: "A young adult has recurrent stones from hyperparathyroidism and a pancreatic insulin-secreting tumor. Which genetic finding would unify these lesions?",
    link: "Look for a shared inherited cause.",
    follow: "Loss of the tumor suppressor menin predisposes to tumors in multiple endocrine tissues."
  },
  {
    key: "pheochromocytoma",
    dx: "Pheochromocytoma",
    page: 313,
    exp: "p38_2",
    finding: "Marked elevation of plasma free metanephrines",
    contrast: "Intermittent catecholamine release from adrenal chromaffin cells causes episodic cardiovascular and autonomic symptoms.",
    take: "An adrenal mass with episodic adrenergic symptoms requires biochemical assessment.",
    first: "A patient has sudden spells of headache, drenching sweats and pounding heartbeat with blood pressure spikes to 220/115 mmHg. An adrenal mass was seen on prior imaging. Which diagnosis is most concerning?",
    clue: "Hypertension peaks during stereotyped attacks.",
    second: "A patient with recurrent palpitations, pallor and marked blood pressure swings is evaluated for a functional adrenal medullary lesion. Which biochemical finding supports this diagnosis?",
    link: "Consider a metabolite that persists between spells.",
    follow: "Continuous metabolism of catecholamines can elevate metanephrines between symptomatic episodes."
  }
]);
