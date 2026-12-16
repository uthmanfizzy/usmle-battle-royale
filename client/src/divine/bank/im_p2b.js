// Divine Intervention · 01 Internal Medicine, part 2 of the notes (Ep 129 Targeted Pulmonary Review).

export default [
  {
    id: 'pft-p2', sub: 'Pulmonology', title: 'Pulmonary function tests and DLCO', ep: 129,
    s: [
      ['dx:When to order PFTs', "Before **lung resection** (eg smoker with cavitary squamous cell cancer + PTHrP hypercalcemia): check **FEV1**; about **1 L** is compatible with life, **500 mL** probably not",
        "Before **methotrexate**, **amiodarone**, **busulfan**, **bleomycin** (lung toxicity)",
        "**GBS** (eg after bloody diarrhea): monitor with **spirometry**; airway involved → **intubate**",
        "Asthma with equivocal spirometry → **methacholine challenge**; Prinzmetal → **ergotamine challenge**"],
      ['patho', {t: [["", "Obstructive", "Restrictive"],
        ["Lung volume", "**Big** (hyperinflation, flat diaphragm, air trapping)", "**Small** (shrink-wrapped)"],
        ["FEV1/FVC", "**↓**", "**Normal or mildly ↑**"],
        ["FEF 25-75", "**↓** (surrogate for obstruction)", ""]]},
        "RV = TLC - FVC; FEV1 normally 80-90% of FVC; < 70% predicted suggests disease; ~120% volumes → obstruction"],
      ['dx:DLCO', {t: [["DLCO", "Conditions"],
        ["**↓**", "**Pulmonary fibrosis** (thicker barrier), **emphysema** (lost surface area)"],
        ["**↑**", "**Pulmonary hemorrhage**: **Goodpasture**, **GPA**"],
        ["**Normal**", "**Extrapulmonary** restriction; **chronic bronchitis**"]]}],
    ],
    q: [
      ["Which pattern fits pulmonary fibrosis?",
        ["Low lung volumes, normal or high FEV1/FVC, low DLCO", "High lung volumes, low FEV1/FVC, low DLCO", "Low FEV1/FVC with normal DLCO", "High DLCO", "Normal volumes, low FEF 25-75"],
        "Restrictive + thickened barrier."],
      ["A patient with hemoptysis, sinusitis and glomerulonephritis has PFTs. What happens to DLCO?",
        ["It rises (blood in the alveoli)", "It falls", "It is unchanged", "It cannot be measured", "It falls only with fibrosis"],
        "Pulmonary hemorrhage (GPA, Goodpasture) raises DLCO."],
      ["Which obstructive disease may have a normal DLCO?",
        ["Chronic bronchitis", "Emphysema", "Alpha-1 antitrypsin emphysema", "Idiopathic pulmonary fibrosis", "Asbestosis"],
        "Emphysema loses surface area; chronic bronchitis may not."],
    ],
  },
  {
    id: 'o2-delivery-aa', sub: 'Pulmonology', title: 'Oxygen delivery and the A-a gradient', ep: 129,
    s: [
      ['patho', "**O2 delivery = CO × Hb × SaO2 × 1.34 + (0.0031 × PaO2)**: dissolved O2 adds little",
        "**Hb 4** → delivery falls → ↑ CO → **high-output heart failure**", "Hypotensive → **fluids** (↑ preload → ↑ CO)",
        "**CO poisoning**: CO takes O2's place on Hb → ↓ SaO2"],
      ['dx', "**PAO2 = 150 - (PaCO2 × 1.25)** (≈ 100 with PaCO2 40)", "Normal A-a gradient **≤ 10**",
        "**Wide** gradient: **PE** (blood not flowing through part of the lung), **right-to-left shunt** (PFO, VSD, ASD with Eisenmenger)"],
    ],
    q: [
      ["Using the notes' formula, what is the PAO2 when PaCO2 is 40?",
        ["100", "150", "90", "50", "120"],
        "150 - 40 × 1.25 = 100."],
      ["Which raises the A-a gradient?",
        ["Pulmonary embolism", "Opioid overdose", "High altitude", "Neuromuscular weakness", "Obesity hypoventilation"],
        "PE and intracardiac right-to-left shunts widen the gradient."],
    ],
  },
];
