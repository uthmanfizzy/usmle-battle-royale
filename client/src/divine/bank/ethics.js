// Divine Intervention · 14 Ethics & Patient Safety (high-yield general).
// This part of the notes (Ep 17-32) carries only a little ethics; the dedicated
// ethics, professionalism and diagnostic-error episodes come in later parts.

export default [
  {
    id: 'involuntary', sub: 'Professionalism', title: 'When to treat against a patient\'s wishes', ep: 22,
    s: [
      ['present', "3 days after delivery: a radio taped to her head, receiving messages from outer space that **sacrificing her baby** will solve world hunger → **postpartum psychosis**"],
      ['tx', "This is an **indication for involuntary hospitalization**; prescribe **antipsychotics**"],
      ['pearls', "Without involuntary admission there is a **high risk of infanticide**"],
    ],
    q: [
      ["A mother with postpartum psychosis and delusions about harming her baby refuses admission. Next step?",
        ["Involuntary hospitalization", "Respect her refusal and arrange outpatient follow-up", "Ask her husband to watch her at home", "Call child protective services only", "Discharge with an antipsychotic prescription"],
        "Postpartum psychosis with risk to the infant → involuntary hospitalization."],
    ],
  },
  {
    id: 'pregnancy-loss', sub: 'Communication', title: 'Communicating with a patient after pregnancy loss', ep: 22,
    s: [
      ['tx', "**Be supportive and empathetic**, but the products of conception **need to come out soon**",
        "< 20 weeks → **D&C** (or a uterotonic such as **oxytocin**)",
        "> 20 weeks (**intrauterine fetal demise**) → **dilation and evacuation**; **no C-section**",
        "**Septic abortion** → broad-spectrum antibiotics + **urgent D&C**"],
    ],
    q: [
      ["A woman at 12 weeks has a missed abortion and asks to wait a few more weeks \"in case the baby is still alive\". Best approach?",
        ["Empathize and explain that the pregnancy needs to be evacuated soon", "Agree to wait 4 weeks", "Schedule a C-section", "Repeat the ultrasound monthly", "Refer her to a psychiatrist before any treatment"],
        "Supportive and empathetic, but get the products out soon."],
    ],
  },
  {
    id: 'safety-checks', sub: 'Patient Safety', title: 'Patient safety: check before you act', ep: 30,
    s: [
      ['contra', {t: [["Before you...", "Do this first"],
        ["Examine a woman with **painless 3rd-trimester bleeding**", "**Ultrasound** (a vaginal exam can worsen bleeding from a previa)"],
        ["Start **abacavir**", "**HLA-B*57** test"],
        ["Give **primaquine**", "**G6PD** level"],
        ["Start **isotretinoin**", "**Pregnancy test + 2 forms of birth control**"],
        ["Start a **statin or fibrate**", "**LFTs and CK**"],
        ["Give **contrast**", "**Hold metformin**; hydrate (± NAC)"],
        ["Start **eculizumab** or do a **splenectomy**", "**Vaccinate** (meningococcus; encapsulated organisms)"],
        ["**Transfuse platelets**", "Not in **ITP** or **Bernard-Soulier**"]]}],
      ['pearls', "Hyponatremia with **normal osmolality** (high lipids or protein) is a **lab artifact**: don't treat the number"],
    ],
    q: [
      ["A woman at 34 weeks has painless bright-red vaginal bleeding. Which step should come before any vaginal exam?",
        ["Transabdominal ultrasound", "Speculum and digital cervical exam", "Amniotomy", "Oxytocin", "Nonstress test only"],
        "Ultrasound first: a vaginal exam can worsen bleeding from placenta previa."],
      ["A patient's sodium is 128 with a normal serum osmolality and triglycerides of 2,500. Next step?",
        ["Recognize a lab artifact; no sodium treatment is needed", "Hypertonic saline", "Fluid restriction", "Tolvaptan", "Normal saline"],
        "Iso-osmolar (pseudo) hyponatremia from hyperlipidemia is a lab artifact."],
    ],
  },
];
