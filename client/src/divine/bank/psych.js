// Divine Intervention · 06 Psychiatry (notes Ep 22, 29-32).
// Psychiatry is thin in this part of the notes; more arrives with later parts.

export default [
  {
    id: 'perinatal-psych', sub: 'Psychiatric Disorders', title: 'Perinatal psychiatry', ep: 22,
    s: [
      ['present', {t: [["Picture", "Diagnosis", "Management"],
        ["**Tearful** 3 days after delivery (within 2 weeks)", "**Postpartum blues**", "**Reassure**"],
        ["3 weeks postpartum, **disheveled**, **anhedonia**, intrusive thoughts of hurting the baby **with remorse**", "**Postpartum depression**", "Treat depression"],
        ["Days after delivery, **delusions** (messages to sacrifice the baby)", "**Postpartum psychosis**", "**Involuntary hospitalization + antipsychotics**"]]}],
      ['comp', "Postpartum psychosis → **high risk of infanticide**"],
      ['tx:Bipolar in pregnancy', "**Mania in pregnancy** → **haloperidol** first line",
        "**Lithium** in pregnancy → **Ebstein anomaly** (RV hypoplasia, downward tricuspid displacement, **atrialization of the RV**; \"**box heart**\" on X-ray)"],
    ],
    q: [
      ["A pregnant woman with bipolar disorder has an acute manic episode. First-line drug?",
        ["Haloperidol", "Lithium", "Valproate", "Carbamazepine", "Lamotrigine"],
        "Mania in pregnancy → haloperidol (lithium → Ebstein anomaly)."],
      ["Three weeks after delivery, a disheveled mother no longer enjoys anything and has thoughts of hurting her baby that she feels guilty about. Diagnosis?",
        ["Postpartum depression", "Postpartum blues", "Postpartum psychosis", "Normal adjustment", "Postpartum thyroiditis"],
        "> 2 weeks, anhedonia, ego-dystonic intrusive thoughts = postpartum depression."],
    ],
  },
  {
    id: 'psych-drug-aes', sub: 'Psychiatric Disorders', title: 'Psychiatric drug adverse effects', ep: 31,
    s: [
      ['comp', {t: [["Drug", "Adverse effect"],
        ["**Lithium**", "**Ebstein anomaly** (pregnancy); **nephrogenic DI** (treat with **amiloride**, not HCTZ)"],
        ["**Clozapine**", "**Agranulocytosis**; **dilated cardiomyopathy**"],
        ["**Antipsychotics** (especially **risperidone**)", "**Hyperprolactinemia**"],
        ["**Haloperidol**, **methadone**", "**QT prolongation**"],
        ["**SSRIs**", "**SIADH**"],
        ["**Carbamazepine**", "**SIADH**, **agranulocytosis**, **aplastic anemia**"]]},
        "Agranulocytosis drugs: **PTU/methimazole**, **clozapine**, **carbamazepine**, **chloramphenicol** → **stop the drug**; neutropenic fever → **pip-tazo** or **carbapenem**"],
      ['pearls', "**Interferon-α** (hepatitis C) → **screen for depression**"],
    ],
    q: [
      ["A patient on clozapine develops fever and a sore throat. Which lab is most urgent?",
        ["Absolute neutrophil count", "Prolactin", "Lithium level", "TSH", "Sodium"],
        "Clozapine → agranulocytosis."],
      ["A man on risperidone develops gynecomastia and low libido. Mechanism?",
        ["Dopamine blockade raises prolactin", "Direct estrogen agonism", "Hypothyroidism", "Testicular toxicity", "Increased aromatase"],
        "Antipsychotics, especially risperidone, cause hyperprolactinemia."],
      ["An elderly woman on sertraline has a sodium of 124 with concentrated urine. Mechanism?",
        ["SIADH", "Nephrogenic DI", "Psychogenic polydipsia", "Adrenal insufficiency", "Diuretic use"],
        "SSRIs → SIADH; treat with fluid restriction."],
    ],
  },
  {
    id: 'substance', sub: 'Substance Use', title: 'Substance use: alcohol, opioids, cocaine', ep: 22,
    s: [
      ['present', "**Jittery, inconsolable newborn** → **neonatal opioid withdrawal**",
        "**Cocaine** in pregnancy → **abruptio placentae** (painful 3rd-trimester bleeding); **uterine rupture**",
        "**Opioid or benzo overdose** → **respiratory acidosis**"],
      ['dx:Alcohol', "**AST:ALT > 2:1** in alcoholic liver disease", "**GGT**: somewhat unique marker of alcoholism",
        "Alcohol is the **#2 cause of pancreatitis** (after gallstones)", "Pneumonia in an alcoholic → **Klebsiella** (currant-jelly sputum)",
        "Alcohol + **ataxia, ophthalmoplegia, confusion** → **Wernicke** (thiamine before glucose)"],
      ['tx', "Neonatal opioid withdrawal → **methadone**, then **taper**"],
    ],
    q: [
      ["A newborn of a mother on heroin is jittery, inconsolable and has diarrhea. Treatment?",
        ["Methadone with a slow taper", "Naloxone", "Phenobarbital only", "Lorazepam", "Observation without treatment"],
        "Neonatal opioid withdrawal → methadone, then taper."],
      ["Which lab ratio suggests alcoholic liver disease?",
        ["AST:ALT greater than 2:1", "ALT much greater than AST", "Isolated high alkaline phosphatase", "Low GGT", "AST:ALT of 1:1"],
        "AST:ALT > 2:1; GGT is a fairly specific marker of alcohol use."],
    ],
  },
  {
    id: 'fibromyalgia', sub: 'Psychiatric Disorders', title: 'Fibromyalgia vs polymyalgia rheumatica', ep: 31,
    s: [
      ['dx', "**Fibromyalgia**: **no lab abnormalities**", "**PMR**: elderly woman, neck, shoulder and hip pain, **markedly ↑ ESR**"],
      ['tx', "Fibromyalgia → **TCAs** or **duloxetine**", "PMR → **low-dose steroids**"],
    ],
    q: [
      ["A 40-year-old woman has widespread pain and tender points; ESR, CK and TSH are all normal. Treatment?",
        ["Duloxetine", "Low-dose prednisone", "Methotrexate", "Ibuprofen indefinitely", "Opioids"],
        "Fibromyalgia (normal labs) → TCAs or duloxetine."],
    ],
  },
];
