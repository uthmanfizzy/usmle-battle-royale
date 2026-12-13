'use strict';

module.exports = require('./section')([
  {
    key: "primary-aldosteronism",
    dx: "Primary aldosteronism",
    page: 293,
    exp: "p18_0",
    finding: "Increased aldosterone with suppressed renin",
    contrast: "Autonomous aldosterone secretion expands extracellular volume and suppresses renin.",
    take: "A normal potassium level does not exclude aldosterone excess.",
    first: "A 42-year-old has hypertension despite three agents. Potassium is 2.9 mmol/L and bicarbonate is elevated. After potassium correction, aldosterone is high and renin suppressed. What is the cause?",
    clue: "Renin is suppressed despite high aldosterone.",
    second: "A hypertensive patient has unexplained renal potassium loss and an adrenal nodule. Which biochemical pattern supports autonomous mineralocorticoid production from the adrenal cortex?",
    link: "Ask whether the adrenal is responding to renin.",
    follow: "Aldosterone promotes sodium retention and potassium secretion. Volume expansion shuts down renal renin release."
  },
  {
    key: "secondary-hyperaldosteronism",
    dx: "Secondary hyperaldosteronism",
    page: 294,
    exp: "p19_0",
    finding: "Increased renin with increased aldosterone",
    contrast: "Reduced renal perfusion activates renin and drives aldosterone production through angiotensin II.",
    take: "High renin distinguishes renovascular stimulation from primary aldosterone excess.",
    first: "A patient with a renal bruit has severe hypertension, hypokalemia and asymmetric kidneys. Imaging shows reduced blood flow to one kidney. Renin and aldosterone are both high. Which disorder explains the findings?",
    clue: "Both hormones increase together.",
    second: "A young woman with renal artery fibromuscular dysplasia develops hypertension. Which hormone pattern would be expected from reduced pressure at the affected kidney?",
    link: "Trace the signal from kidney to adrenal gland.",
    follow: "The kidney perceives low perfusion even while systemic pressure is high."
  },
  {
    key: "cushing-syndrome",
    dx: "Cushing syndrome",
    page: 295,
    exp: "p20_0",
    finding: "Failure of cortisol suppression after low-dose dexamethasone",
    contrast: "Chronic glucocorticoid excess breaks down muscle and skin proteins and increases insulin resistance.",
    take: "Establish cortisol excess before locating its source.",
    first: "An adult with new diabetes and hypertension has easy bruising, broad purple abdominal striae and difficulty standing from a chair. No steroid use is reported. Which syndrome best explains the muscle and skin findings?",
    clue: "Proximal weakness and thin skin accompany central weight gain.",
    second: "A patient with progressive facial fullness, atraumatic fractures and violaceous striae is evaluated for endogenous cortisol excess. Which test result supports that suspicion?",
    link: "Test whether glucocorticoid feedback is intact.",
    follow: "Normal feedback reduces ACTH and cortisol after dexamethasone. Failed suppression warrants further evaluation."
  },
  {
    key: "primary-adrenal-insufficiency",
    dx: "Primary adrenal insufficiency",
    page: 295,
    exp: "p20_1",
    finding: "High ACTH with low aldosterone and elevated renin",
    contrast: "Adrenal cortical failure reduces cortisol and often aldosterone. Increased ACTH contributes to pigmentation.",
    take: "Aldosterone loss helps explain salt craving and hyperkalemia.",
    first: "A woman with vitiligo has progressive fatigue, salt craving, weight loss and darker palmar creases. Blood pressure falls on standing and potassium is 5.8 mmol/L. What is the most likely diagnosis?",
    clue: "Hyperkalemia accompanies mucosal or skin pigmentation.",
    second: "A patient with weight loss and buccal pigmentation has a low morning cortisol. Which combination localizes the problem to the adrenal cortex rather than the pituitary?",
    link: "Assess both glucocorticoid and mineralocorticoid function.",
    follow: "Low cortisol removes feedback inhibition while renal salt loss stimulates renin."
  },
  {
    key: "central-adrenal-insufficiency",
    dx: "Central adrenal insufficiency",
    page: 296,
    exp: "p21_0",
    finding: "Low ACTH with relatively preserved aldosterone",
    contrast: "Reduced ACTH drive lowers cortisol while the renin-angiotensin system usually preserves aldosterone.",
    take: "Normal potassium does not exclude cortisol deficiency.",
    first: "After pituitary radiation a patient has fatigue, low blood pressure, hyponatremia and a low morning cortisol. ACTH is low, potassium is normal and there is no hyperpigmentation. Which diagnosis best fits?",
    clue: "Potassium is normal despite cortisol deficiency.",
    second: "A patient with previous pituitary surgery has nausea and reduced morning cortisol. Which profile supports deficient pituitary stimulation rather than adrenal destruction?",
    link: "Identify which adrenal hormone relies most on ACTH.",
    follow: "The zona glomerulosa remains responsive to angiotensin II and potassium despite reduced ACTH."
  }
]);
