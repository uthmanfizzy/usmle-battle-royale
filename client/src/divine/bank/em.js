// Divine Intervention · 10 Emergency Medicine (notes Ep 22, 29-32).

export default [
  {
    id: 'acls', sub: 'ACLS', title: 'ACLS: shockable vs non-shockable rhythms', ep: 30,
    s: [
      ['tx', {t: [["Rhythm", "Treatment"],
        ["**VF**", "**Defibrillation** (unsynchronized) + **high-quality chest compressions**; meds **epinephrine + amiodarone**"],
        ["**Pulseless VT**", "**Defibrillation**"],
        ["VT + pulse, **unstable**", "**Synchronized cardioversion**"],
        ["VT + pulse, **stable**", "**Amiodarone**"],
        ["**PEA / asystole**", "**No defibrillation**"]]},
        "Unstable tachyarrhythmia with a pulse (eg flutter, SVT) → **synchronized cardioversion**"],
      ['pearls', "Most common cause of death in the first 24 h after MI: **VF**", "VT: **regular, wide-complex** rhythm"],
    ],
    q: [
      ["A man in cardiac arrest has no pulse; the monitor shows organized electrical activity. Should he be shocked?",
        ["No: PEA is not shockable; continue CPR and give epinephrine", "Yes, unsynchronized", "Yes, synchronized", "Only after amiodarone", "Only if the rhythm is wide"],
        "PEA and asystole are not shocked; only VF and pulseless VT."],
      ["A patient has a regular wide-complex tachycardia at 180 with a pulse and BP 70/40. Treatment?",
        ["Synchronized cardioversion", "Unsynchronized defibrillation", "Amiodarone infusion", "Adenosine", "Vagal maneuvers"],
        "VT with a pulse but unstable → synchronized cardioversion."],
    ],
  },
  {
    id: 'co-cyanide', sub: 'Toxicology', title: 'Carbon monoxide and cyanide poisoning', ep: 29,
    s: [
      ['present', "**CO**: found unconscious at home in **December**; **headache + AMS + cherry-red** lips/skin; **winter**, **space heaters**, **garage suicide**",
        "**Cyanide**: **lactic acidosis + AMS** in a patient on a **nitroprusside** infusion"],
      ['patho', "CO binds Hb with **200×** the affinity of O2 → **left shift** of the O2-Hb curve → Hb won't release O2"],
      ['dx', "CO: **carboxyhemoglobin level**; imaging: **hyperintense globus pallidus** lesions"],
      ['tx', "CO → **hyperbaric O2** (shortens CO-Hb half-life)",
        "Cyanide → **amyl nitrite + thiosulfate** or **hydroxocobalamin**",
        "! Source check: the notes write \"amyl nitrate\"; the antidote is amyl nitrite."],
    ],
    q: [
      ["A woman is found confused at home in winter with a space heater running; her skin is cherry-red. Next step?",
        ["Carboxyhemoglobin level", "No test; reassure", "CT head", "Hydroxocobalamin", "Methylene blue"],
        "CO poisoning: next step is a carboxyhemoglobin level; treat with hyperbaric O2."],
      ["A patient on a nitroprusside infusion for hypertensive emergency becomes confused with a high lactate. Treatment?",
        ["Hydroxocobalamin (or nitrite + thiosulfate)", "Hyperbaric oxygen", "Fomepizole", "Naloxone", "Methylene blue"],
        "Nitroprusside → cyanide toxicity."],
    ],
  },
  {
    id: 'nac', sub: 'Toxicology', title: 'N-acetylcysteine uses', ep: 29,
    s: [
      ['tx', "**Acetaminophen overdose**", "**Contrast nephropathy** prevention (with **hydration**)",
        "**Cystic fibrosis** inhalation (breaks **disulfide bonds**)",
        "**Hemorrhagic cystitis** from cyclophosphamide (but **mesna** is first line)"],
      ['pearls', "Hemorrhagic cystitis causes: **cyclophosphamide**, **adenovirus**, **Schistosoma haematobium** (Egypt)",
        "Contrast nephropathy: ↑ creatinine **24 h after a CT**", "Skin fibrosis after an MRI → **nephrogenic systemic fibrosis** (**gadolinium**)"],
    ],
    q: [
      ["Which of the following is NOT a use of N-acetylcysteine?",
        ["Cyanide poisoning", "Acetaminophen overdose", "Contrast nephropathy prevention", "Mucolysis in cystic fibrosis", "Cyclophosphamide hemorrhagic cystitis"],
        "NAC: APAP overdose, contrast nephropathy, CF, and (second line) hemorrhagic cystitis."],
    ],
  },
  {
    id: 'hyperk-rhabdo', sub: 'Electrolyte Emergencies', title: 'Hyperkalemia and rhabdomyolysis', ep: 31,
    s: [
      ['present', "Found **down** 13 h after a night at the bar; **peaked T waves**; **Cr 4.5** → **rhabdomyolysis**"],
      ['patho', "Rhabdo → **K+ released from myocytes** → hyperkalemia",
        "EKG sequence: **peaked T → wide QRS → sine wave → asystole**"],
      ['tx', {f: ["**Calcium gluconate** first (stabilize the heart)", "Shift K+ in: **insulin + glucose**, **albuterol**, **sodium bicarbonate**", "Remove K+: **Kayexalate**, **diuretics** (loop or HCTZ)"]}],
    ],
    q: [
      ["A man found down after a night of drinking has peaked T waves and a potassium of 7.1. First step?",
        ["IV calcium gluconate", "Insulin and glucose", "Kayexalate", "Furosemide", "Emergent dialysis"],
        "Hyperkalemia with EKG changes: calcium gluconate first."],
    ],
  },
  {
    id: 'mg-refeed', sub: 'Electrolyte Emergencies', title: 'Magnesium toxicity and refeeding syndrome', ep: 32,
    s: [
      ['present', "Patient on **eclampsia prophylaxis**: reflexes fall from 5/5 to 2/5 → **magnesium toxicity**",
        "> Sequence: **hyporeflexia → respiratory depression → arrhythmia** (CV collapse)",
        "**Refeeding syndrome**: **hypophosphatemia + muscle weakness + arrhythmias** after nutrition restarts in a chronically malnourished patient (eg **cancer**)"],
      ['tx', "Mg toxicity → **calcium gluconate**"],
      ['pearls', "Most important electrolyte in refeeding: **hypophosphatemia**", "PTH depends on **magnesium**"],
    ],
    q: [
      ["A woman on magnesium for severe preeclampsia now has absent patellar reflexes and a RR of 10. Treatment?",
        ["Calcium gluconate", "Naloxone", "Increase the magnesium", "Lorazepam", "Sodium bicarbonate"],
        "Mg toxicity → calcium gluconate."],
      ["A cachectic cancer patient starts tube feeds and 3 days later develops weakness and arrhythmias. Key lab abnormality?",
        ["Hypophosphatemia", "Hyperkalemia", "Hypercalcemia", "Hypernatremia", "Hyperglycemia only"],
        "Refeeding syndrome → hypophosphatemia."],
    ],
  },
  {
    id: 'em-misc', sub: 'Emergencies', title: 'Anaphylaxis, myxedema coma, hypertensive emergency, aspirin overdose', ep: 31,
    s: [
      ['present', "**Myxedema coma**: **hypothermia + hypercapnia + non-pitting edema + hyponatremia + HR 35 + hypotension** (eg after thyroid cancer)",
        "**Hypertensive emergency**: high BP + **end-organ damage**",
        "**Aspirin overdose**: **respiratory alkalosis** (hyperventilation) **+ AG metabolic acidosis**"],
      ['dx', "Myxedema: **↑ TSH**, ↓ T3/T4, ↑ LDL"],
      ['tx', "**Anaphylactic shock** → **epinephrine**", "Myxedema coma → **levothyroxine + steroids**",
        "Hypertensive emergency → **nitroprusside, labetalol, clevidipine, nicardipine**; lower by **25% in the first 24 h**"],
    ],
    q: [
      ["A patient has a BP of 240/150 with papilledema and a rising creatinine. How fast should BP be lowered?",
        ["About 25% in the first 24 hours", "To normal within 1 hour", "50% in the first hour", "Not at all until the creatinine is known", "To 120/80 within 6 hours"],
        "Hypertensive emergency: reduce by ~25% in the first 24 h."],
      ["A hypothermic, bradycardic woman with hyponatremia and non-pitting edema has a high TSH. Treatment?",
        ["IV levothyroxine plus steroids", "Rewarming only", "Hypertonic saline only", "Atropine", "Propylthiouracil"],
        "Myxedema coma → levothyroxine + steroids."],
    ],
  },
];
