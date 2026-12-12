'use strict';

// Inner Circle · Challenge · Neurology · Neuro Drugs & Anesthesia (notes pp. 883-886).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "mh-vs-nms", topic: "Malignant hyperthermia", page: 885, kind: "diagnosis",
    stem: "A 26-year-old man with schizophrenia treated with haloperidol decanoate is having an open fracture of the tibia fixed under general anesthesia. Induction used propofol and succinylcholine, and anesthesia is maintained with desflurane. Twenty-five minutes into the case his jaw is noted to have been very stiff at intubation, his heart rate has risen from 80 to 145/min and end-tidal CO2 has climbed from 38 to 72 mm Hg despite doubling the minute ventilation. His temperature is 38.0 C and rising. The surgeon points out that the patient was febrile and stiff last year when his haloperidol dose was increased.\nArterial blood gas: pH 7.14, PaCO2 78 mm Hg.\nPotassium: 6.4 mEq/L.\nCK: 18,500 U/L.",
    options: ["Malignant hyperthermia", "Neuroleptic malignant syndrome", "Serotonin syndrome", "Thyroid storm", "Sepsis from the open fracture"],
    why: [
      "NMS would be suspected when fever and rigidity develop over days after a dopamine antagonist is started or increased.",
      "Serotonin syndrome would follow serotonergic drugs with clonus, hyperreflexia and diarrhea.",
      "Thyroid storm would be suspected with known hyperthyroidism, goiter or a trigger such as surgery, but not rising CO2 resistant to ventilation.",
      "Sepsis would cause fever and tachycardia over hours, not hypercarbia within minutes of anesthetic exposure.",
    ],
    near: 1,
    closest: "He takes haloperidol and had a similar episode before, so NMS is tempting. But NMS develops over days, not minutes. Masseter rigidity after succinylcholine and hypercarbia resistant to increased ventilation during desflurane, with hyperkalemia and a huge CK, are malignant hyperthermia. Stop the volatile agent and give dantrolene.",
    steps: [
      "Exposure to succinylcholine and a volatile anesthetic.",
      "Masseter rigidity, tachycardia and rising CO2 despite increased ventilation within minutes.",
      "Respiratory and metabolic acidosis, hyperkalemia and rhabdomyolysis follow.",
      "Malignant hyperthermia: stop the trigger and give dantrolene.",
    ],
    reason: "Malignant hyperthermia is a genetic disorder of intracellular calcium control triggered by volatile anesthetics and succinylcholine, causing masseter or generalized rigidity, tachycardia, hypercarbia resistant to increased minute ventilation (the most reliable sign), rhabdomyolysis, hyperkalemia and late hyperthermia. NMS looks similar but is triggered by neuroleptics and develops over days.",
    clue: "Rising CO2 despite more ventilation minutes after succinylcholine and desflurane.",
    noise: [
      "His antipsychotic and past NMS-like episode point toward the wrong syndrome.",
      "The open fracture offers an infection explanation that does not fit the timing.",
    ],
    take: "Minutes after volatile/succinylcholine with rising ETCO2: MH; NMS takes days.",
  },
  {
    c: "epidural-decels-priority", topic: "Epidural anesthesia", page: 884, kind: "priority",
    stem: "A 30-year-old woman, gravida 2 para 1, at 39 weeks is in active labor at 6 cm. Fifteen minutes after an epidural was placed she feels lightheaded and nauseated. She is lying flat on her back. Her blood pressure has fallen from 128/80 to 78/44 mm Hg and her pulse is 112/min. The fetal heart rate tracing, which was reassuring before the epidural, now shows recurrent late decelerations with moderate variability. Her previous delivery was an uncomplicated vaginal birth. She is breathing comfortably and moving her arms normally. The obstetric resident begins preparing the operating room for an emergency cesarean delivery.",
    options: ["Left lateral, fluid bolus, phenylephrine", "Emergency cesarean delivery", "Remove the epidural catheter", "Start a magnesium infusion", "Place a fetal scalp electrode and observe"],
    why: [
      "Cesarean delivery would be indicated if decelerations persisted after maternal resuscitation.",
      "Removing the catheter would be considered for a misplaced or intravascular catheter; it does not reverse the block already present.",
      "Magnesium would be indicated for preeclampsia with severe features or fetal neuroprotection before 32 weeks.",
      "Closer monitoring would be appropriate after correcting the cause, not instead of it.",
    ],
    near: 1,
    closest: "Recurrent late decelerations can be an indication for urgent delivery, so preparing the operating room seems prudent. But the decelerations began with epidural-induced maternal hypotension and supine positioning, which reduce placental perfusion. Correcting the hypotension with left lateral positioning, a fluid bolus and phenylephrine usually restores the tracing.",
    steps: [
      "Epidural blocks sympathetic fibers, causing vasodilation and venous pooling.",
      "Supine position adds aortocaval compression.",
      "Maternal hypotension reduces placental perfusion and causes late decelerations.",
      "Resuscitate the mother first; delivery only if the tracing does not recover.",
    ],
    reason: "Hypotension is a common side effect of epidural anesthesia from sympathetic blockade causing venous pooling and decreased cardiac output. It can reduce placental perfusion, evidenced by recurrent late decelerations. Management is left lateral positioning, an IV fluid bolus and vasopressors such as phenylephrine.",
    clue: "Late decelerations that began with hypotension minutes after an epidural.",
    noise: [
      "Moderate variability is reassuring about fetal reserve.",
      "Her previous uncomplicated birth is irrelevant to the cause of the decelerations.",
    ],
    take: "Post-epidural hypotension with late decels: left lateral, fluids, phenylephrine first.",
  },
  {
    c: "phenytoin-valproate", topic: "Phenytoin toxicity", page: 883, kind: "interpretation",
    stem: "A 38-year-old woman with epilepsy has taken phenytoin for 6 years. Two weeks ago her neurologist added valproic acid because of breakthrough generalized seizures. She now has double vision, nausea and unsteadiness and has fallen twice. Her husband says she has been sleepy. She is taking both drugs exactly as prescribed and no others. She has horizontal nystagmus on lateral gaze, a wide-based ataxic gait and brisk reflexes. Albumin is 4.0 g/dL. The resident notes that the total phenytoin level is within the therapeutic range and suggests that the symptoms are from valproate sedation.\nTotal phenytoin: 17 ug/mL (therapeutic 10-20).\nFree phenytoin: 3.4 ug/mL (therapeutic 1-2).\nAmmonia: normal. Liver enzymes: normal.",
    options: ["Phenytoin toxicity", "Valproate sedation alone", "Valproate-induced hyperammonemic encephalopathy", "Cerebellar stroke", "Breakthrough nonconvulsive seizures"],
    why: [
      "Valproate sedation would be considered if the free phenytoin level were normal.",
      "Hyperammonemic encephalopathy would show a high ammonia, which is normal.",
      "A stroke would cause sudden focal deficits, not a gradual drug-timed syndrome.",
      "Nonconvulsive seizures would be suspected with fluctuating responsiveness and confirmed by EEG.",
    ],
    near: 1,
    closest: "Valproate is sedating and was just added, so blaming it is tempting, and the total phenytoin level looks reassuring. But valproate displaces phenytoin from plasma proteins, so the free (active) level doubles while the total stays normal. Nystagmus, ataxia and brisk reflexes are classic phenytoin toxicity.",
    steps: [
      "Phenytoin is highly protein-bound.",
      "Valproate displaces it from albumin (and inhibits its metabolism).",
      "Free phenytoin is high even with a normal total level.",
      "Nystagmus, ataxia and hyperreflexia confirm phenytoin toxicity.",
    ],
    reason: "Phenytoin is highly protein-bound and metabolized by CYP450; drugs that displace it from plasma proteins (valproic acid) or inhibit CYP450 increase the risk of toxicity. Acute phenytoin toxicity causes horizontal nystagmus, ataxia, hyperreflexia and nausea, and severe toxicity causes altered mental status and coma.",
    clue: "High free phenytoin with a normal total level after adding valproate.",
    noise: [
      "A therapeutic total level falsely reassures.",
      "Sleepiness fits valproate but does not explain nystagmus and ataxia.",
    ],
    take: "Phenytoin + valproate: check the free level; displacement causes toxicity.",
  },
];
