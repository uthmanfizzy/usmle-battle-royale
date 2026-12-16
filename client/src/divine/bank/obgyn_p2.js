// Divine Intervention · 04 OB/GYN, part 2 of the notes (Ep 118 breast, Ep 127 OB/GYN rapid review).

export default [
  {
    id: 'breast-postpartum', sub: 'Breast', title: 'Confusing breast problems', ep: 118,
    s: [
      ['present', {t: [["Condition", "Side", "Clues"],
        ["**Mastitis**", "Unilateral", "Erythema, tenderness, **fever**, postpartum"],
        ["**Abscess**", "Unilateral", "Painful **fluctuant mass**, fever, postpartum"],
        ["**Engorgement**", "**Bilateral**", "Postpartum, fever"],
        ["**Galactocele**", "Unilateral", "Tender fluctuant mass while breastfeeding, **no fever**"],
        ["**Inflammatory breast cancer**", "Unilateral", "**Not postpartum**, older (50s+), **peau d'orange**"]]}],
    ],
    q: [
      ["A breastfeeding woman has a tender fluctuant breast mass and no fever. Diagnosis?",
        ["Galactocele", "Breast abscess", "Mastitis", "Engorgement", "Inflammatory breast cancer"],
        "Fluctuant mass without fever = galactocele."],
      ["A 58-year-old has a red, swollen breast with peau d'orange; she is not postpartum. Diagnosis?",
        ["Inflammatory breast cancer", "Mastitis", "Breast abscess", "Fat necrosis", "Galactocele"],
        "Older, non-postpartum, peau d'orange → inflammatory carcinoma."],
    ],
  },
  {
    id: 'gyn-rapid-p2', sub: 'Gynecology', title: 'OB/GYN rapid review (Ep 127)', ep: 127,
    s: [
      ['present', {t: [["Clue", "Diagnosis / plan"],
        ["CD4 150, vaginal itch, **pseudohyphae**", "**Candida** (DM, immunocompromise, steroids, antibiotics, smoking; pH < 4.5) → **topical antifungal**"],
        ["Older woman, vulvar itch", "**Lichen sclerosus** → **punch biopsy** (rule out vulvar carcinoma) → **clobetasol**"],
        ["Multiple partners, 30 lb weight loss, **high creatinine**", "**Cervical cancer**; death from **ureteral obstruction**"],
        ["Pregnant with **bacterial vaginosis**", "Risk of **preterm delivery**"]]},
        "Pap: **every 3 years from 21**; **HIV/immunocompromised → yearly**"],
      ['dx:No uterus or late virilization', {t: [["", "Müllerian agenesis", "Androgen insensitivity", "5α-reductase deficiency"],
        ["Karyotype", "XX", "**XY**", "**XY**"],
        ["Breasts", "Yes (ovaries make estrogen)", "Yes (aromatase → estrogen in fat)", ""],
        ["Pubic/axillary hair", "**Yes**", "**No** (testosterone not sensed)", ""],
        ["Uterus", "**No**", "**No**", "Listed as present"],
        ["Key", "Müllerian duct → tubes, uterus, cervix, **upper 2/3 vagina** (not ovaries)", "High testosterone, no response", "Female-looking until **puberty virilization**; no DHT; normal T and estrogen"]]},
        "! Source check: the notes list \"+ uterus\" for 5-alpha reductase deficiency; these XY patients have testes making anti-Müllerian hormone, so a uterus is not expected."],
    ],
    q: [
      ["An elderly woman has vulvar itching with white, thin skin. Next step before treatment?",
        ["Punch biopsy", "Topical estrogen", "KOH prep", "Pap smear", "Clobetasol without biopsy"],
        "Biopsy to rule out vulvar carcinoma, then clobetasol."],
      ["An XY person with breasts, no uterus and no pubic or axillary hair. Diagnosis?",
        ["Androgen insensitivity syndrome", "Müllerian agenesis", "5-alpha reductase deficiency", "Turner syndrome", "Kallmann syndrome"],
        "Testosterone not sensed → no body hair; AMH → no uterus."],
      ["How often does a woman with HIV need cervical cytology?",
        ["Every year", "Every 3 years", "Every 5 years", "Only at diagnosis", "Every 6 months for life"],
        "Immunocompromised or HIV → yearly."],
    ],
  },
];
