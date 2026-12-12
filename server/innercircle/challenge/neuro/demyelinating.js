'use strict';

// Inner Circle · Challenge · Neurology · Demyelinating & Neuropathy (notes pp. 827-833).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "ms-pregnancy-relapse", topic: "Multiple sclerosis", page: 829, kind: "next-step",
    stem: "A 31-year-old woman with relapsing-remitting multiple sclerosis delivered a healthy baby 6 weeks ago. She stopped her disease-modifying therapy when she became pregnant and had no relapses during pregnancy. For 5 days she has had numbness and weakness of her left leg and now needs a cane. She is breastfeeding and very tired from night feeds. She has no fever or urinary symptoms. There is left leg weakness 3/5, brisk left reflexes and an upgoing left plantar. Her mother suggests the symptoms are just exhaustion from the new baby.\nUrinalysis: normal.\nMRI: two new gadolinium-enhancing lesions in the thoracic cord and right corona radiata.",
    options: ["High-dose IV methylprednisolone", "Reassure; postpartum fatigue", "Plasma exchange as first treatment", "Defer treatment until she stops breastfeeding", "Oral baclofen and physical therapy"],
    why: [
      "Reassurance would be appropriate for fatigue without objective deficits or new lesions.",
      "Plasma exchange is used for severe relapses that do not respond to steroids.",
      "Deferring treatment is not needed; acute relapses are treated as in non-pregnant patients.",
      "Baclofen is used for chronic spasticity, not an acute disabling relapse.",
    ],
    near: 1,
    closest: "Exhaustion is common 6 weeks postpartum, so reassurance is tempting. But she has objective UMN signs and new enhancing lesions, and MS activity is lower in pregnancy and higher postpartum. A disabling relapse is treated like any other: high-dose IV glucocorticoids, then restart disease-modifying therapy.",
    steps: [
      "New focal deficit lasting more than 24 hours in known MS.",
      "Postpartum is the time of highest relapse risk.",
      "New enhancing lesions confirm an active relapse.",
      "Treat with IV methylprednisolone and restart disease-modifying therapy.",
    ],
    reason: "Pregnant women with MS typically have lower disease activity during pregnancy and higher activity in the postpartum period. Acute exacerbations are treated similarly to non-pregnant patients, with high-dose glucocorticoids.",
    clue: "Disabling new deficit with enhancing lesions 6 weeks postpartum.",
    noise: [
      "Night feeds and tiredness offer a benign explanation.",
      "A normal urinalysis excludes infection as a trigger of pseudorelapse.",
    ],
    take: "Postpartum MS relapse with deficits: IV methylprednisolone.",
  },
  {
    c: "gbs-vs-myelitis", topic: "Guillain-Barre syndrome", page: 831, kind: "interpretation",
    stem: "A 27-year-old man has 6 days of progressive leg weakness that began 2 weeks after a bout of diarrhea. He first noticed tingling in his toes and fingertips and aching low back pain. Now he cannot climb stairs and his arms feel weak. He had one episode of urinary hesitancy yesterday. Blood pressure varies from 90/50 to 170/100 mm Hg. He has symmetric weakness (legs 3/5, arms 4/5), absent reflexes throughout and mildly reduced vibration in the toes. There is no sensory level on the trunk. Rectal tone is normal.\nCSF: WBC 3/uL, protein 210 mg/dL, glucose 65 mg/dL.\nMRI of the spine: enhancement of the anterior nerve roots of the cauda equina; normal cord.",
    options: ["Guillain-Barre syndrome", "Idiopathic transverse myelitis", "Spinal epidural abscess", "Cauda equina syndrome", "Acute intermittent porphyria"],
    why: [
      "Transverse myelitis would show a sensory level, a T2 cord lesion and CSF pleocytosis.",
      "An abscess would be suspected with fever, focal spinal tenderness and a compressive collection.",
      "Cauda equina syndrome would cause asymmetric radicular pain and saddle anesthesia without arm weakness.",
      "Porphyria would be suspected with abdominal pain, psychiatric symptoms and dark urine.",
    ],
    near: 1,
    closest: "Bladder hesitancy and back pain suggest a spinal cord process, so transverse myelitis is the main competitor. But there is no sensory level, the arms are involved, reflexes are absent and CSF shows albuminocytologic dissociation without cells. Enhancing anterior nerve roots and labile blood pressure make this Guillain-Barre syndrome.",
    steps: [
      "Ascending symmetric weakness with areflexia after diarrhea.",
      "No sensory level and only mild sensory loss.",
      "CSF protein is high with normal cells, unlike myelitis.",
      "Nerve root enhancement and dysautonomia confirm GBS; treat with IVIG or plasmapheresis.",
    ],
    reason: "GBS causes ascending paralysis, legs more than arms early, mild sensory loss, no spinal cord level, cardiovascular instability, reduced nerve conduction, elevated CSF protein without pleocytosis and enhancement of anterior nerve roots or cauda equina. Transverse myelitis has a clear sensory level, bowel and bladder dysfunction, a T2 cord lesion and CSF pleocytosis.",
    clue: "Areflexia, no sensory level, high CSF protein with no cells and root enhancement.",
    noise: [
      "Transient urinary hesitancy occurs in GBS from autonomic involvement.",
      "Back pain is common in early GBS and does not mean cord compression.",
    ],
    take: "No sensory level + areflexia + protein without cells: GBS, not myelitis.",
  },
  {
    c: "optic-neuritis-ms-risk", topic: "Optic neuritis", page: 830, kind: "prognosis",
    stem: "A 24-year-old woman had 2 weeks of pain on eye movement and blurred vision in her left eye that improved after IV methylprednisolone. She has never had other neurologic symptoms. Her vision has recovered to 20/25, but colors still look slightly faded. She is worried because her aunt has multiple sclerosis and uses a wheelchair, and asks about her own risk. She smokes a few cigarettes a week. There is a mild left afferent pupillary defect and a pale left disc.\nMRI of the brain: three ovoid periventricular T2 lesions perpendicular to the ventricles, none enhancing.\nSerum aquaporin-4 and MOG antibodies: negative.",
    options: ["High risk of developing multiple sclerosis", "Low risk because both antibodies are negative", "Low risk because her vision recovered", "No risk unless the CSF shows oligoclonal bands", "Certain to develop neuromyelitis optica"],
    why: [
      "Positive AQP4 or MOG antibodies would point to a disease with a lower risk of MS, so negative antibodies do not lower it.",
      "Recovery would only be reassuring if MRI were normal; good recovery is typical and does not predict who develops MS.",
      "Oligoclonal bands are helpful when MRI is equivocal, but they are not required to estimate risk.",
      "NMO would be suspected with positive AQP4 antibodies, severe vision loss or long cord lesions.",
    ],
    near: 1,
    closest: "Negative antibody tests sound reassuring. But antibodies against MOG and AQP4 identify optic neuritis with a lower risk of later MS; their absence, plus typical periventricular lesions on MRI, puts her at high risk of MS. Recovery of vision does not change that.",
    steps: [
      "Typical optic neuritis in a young woman: a clinically isolated syndrome.",
      "MRI shows characteristic periventricular white matter lesions.",
      "Negative AQP4 and MOG antibodies make NMO-spectrum and MOG disease unlikely.",
      "Lesions on MRI predict a high risk of progression to MS.",
    ],
    reason: "Optic neuritis is associated with MS. Patients whose optic neuritis is caused by MOG or AQP4 antibodies often have severe presentations but a decreased risk of subsequent MS compared with patients who lack these antibodies. Characteristic periventricular MRI lesions support a high risk of MS.",
    clue: "Antibody-negative optic neuritis with periventricular lesions.",
    noise: [
      "Her aunt's disability raises anxiety but family history is not the main predictor.",
      "Good visual recovery is the rule after optic neuritis and does not reduce MS risk.",
    ],
    take: "Optic neuritis, antibody-negative + periventricular lesions: high MS risk.",
  },
  {
    c: "odm-prevention", topic: "Osmotic demyelination", page: 833, kind: "prevention",
    stem: "A 54-year-old man with alcohol use disorder and poor oral intake is admitted with weakness and a sodium of 109 mEq/L. He has been drinking beer only for 2 weeks. He is alert and has had no seizures. He received 1 L of normal saline in the emergency department. Six hours later his urine output has risen to 400 mL/hour of dilute urine and his sodium is 115 mEq/L. His potassium is 2.9 mEq/L and is being replaced. He asks for something to eat and says he feels much better than on arrival. The night team plans to continue normal saline at 150 mL/hour and recheck sodium in the morning.\nUrine osmolality: 90 mOsm/kg.",
    options: ["D5W, with or without desmopressin", "Continue the plan and recheck in the morning", "Switch to 3% saline", "Give furosemide to increase free-water excretion", "Restrict all fluids including D5W"],
    why: [
      "Continuing would be acceptable only if the rise were slow and urine stayed concentrated.",
      "Hypertonic saline would be indicated for seizures or severe symptoms from hyponatremia.",
      "Furosemide would be considered for volume overload with SIADH, and it would speed correction here.",
      "Fluid restriction is used for SIADH; here water diuresis is already correcting too fast.",
    ],
    near: 1,
    closest: "His sodium is still low, so continuing saline seems reasonable. But it has already risen 6 mEq/L in 6 hours and dilute urine at 400 mL/hour means a water diuresis that will raise it much further overnight. Potassium replacement raises it more. Free water or desmopressin is needed now to prevent osmotic demyelination.",
    steps: [
      "Chronic severe hyponatremia in alcohol use (beer potomania) carries the highest risk.",
      "Dilute high-volume urine means the kidney is excreting free water rapidly.",
      "Potassium repletion also raises the serum sodium.",
      "Slow the rise with D5W, with or without desmopressin, and check sodium frequently.",
    ],
    reason: "Central pontine myelinolysis is caused by overly rapid correction of hypotonic hyponatremia; the highest risk is severe hyponatremia (120 or below) lasting more than 2 days. Osmotic shock kills oligodendrocytes, causing a delayed, usually irreversible locked-in syndrome.",
    clue: "Sodium 109 rising quickly with a brisk dilute diuresis in a malnourished drinker.",
    noise: [
      "His request to eat is irrelevant to the correction rate.",
      "Hypokalemia must be replaced but adds to the rise in sodium.",
    ],
    take: "Overcorrecting chronic hyponatremia: give D5W/desmopressin to prevent ODS.",
  },
];
