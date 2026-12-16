// Divine Intervention · 14 Ethics & Patient Safety, part 2 of the notes (Ep 123 Ethics I).

export default [
  {
    id: 'ethics-decisions', sub: 'Decision-Making', title: 'Who decides: patients, surrogates, parents and minors', ep: 123,
    s: [
      ['pearls', {t: [["Scenario", "Next step", "Principle"],
        ["Brain-dead overdose patient on a ventilator; girlfriend says he wouldn't want this; estranged family wants everything", "**Withdraw care**", "An **accurate, recent** account of the patient's wishes should be followed"],
        ["Septic, hallucinating, fluctuating patient refuses IV fluids and antibiotics", "**Treat** against the stated wishes", "No capacity → do what a **rational person** would choose"],
        ["4-week-old with **malrotation + volvulus**; parents refuse surgery", "**Operate**", "Life-threatening for a child → treat regardless of parents (same for a Jehovah's Witness child needing blood)"],
        ["Adult with **clear mentation** refuses life-saving treatment", "**Don't treat**", "**Autonomy**"],
        ["Demented man with metastatic pancreatic cancer; family wants a futile intervention", "**Comfort care**", "**Not medically indicated → don't do it**"],
        ["Clear-thinking 14-year-old refuses needed surgery; parents consent", "**Operate**", "Under 18, the minor's refusal doesn't decide"]]},
        "Exceptions where a minor decides: **mental health**, **reproductive health** (pregnancy, abortion decisions), **married** minor, **emancipated** minor"],
    ],
    q: [
      ["A septic patient who is hallucinating and drifting in and out refuses antibiotics, calling them poison. Next step?",
        ["Give antibiotics and fluids", "Respect the refusal", "Ask the ethics committee and wait", "Get a court order first", "Ask the family to decide later"],
        "Without capacity, act as a rational person would."],
      ["Parents refuse emergency surgery for their infant's midgut volvulus. Next step?",
        ["Proceed with surgery", "Respect the parents' wishes", "Get a court order before surgery", "Transfer to another hospital", "Wait 24 hours and reassess"],
        "Life-threatening condition in a child → treat."],
      ["The family of a man with metastatic cancer insists on an intervention shown to give no survival benefit. Next step?",
        ["Offer comfort care and decline the futile intervention", "Perform it because the family requests it", "Ask the patient's lawyer", "Perform it but document the family's request", "Transfer to another doctor"],
        "If it isn't medically indicated, don't do it."],
    ],
  },
  {
    id: 'ethics-warning-suicide', sub: 'Confidentiality', title: 'Partner notification, duty to warn and suicide risk', ep: 123,
    s: [
      ['pearls', {t: [["Scenario", "Next step"],
        ["New HIV diagnosis; won't tell his partner", "**Inform the health department** (it notifies partners); never promise secrecy"],
        ["Patient threatens to kill his wife", "Warn her with **only enough information to get safe** (Tarasoff)"],
        ["Depressed: \"I can't take this anymore\"", "**Further suicide screening or hospitalization** (not \"start an antidepressant\": too slow)"],
        ["Suicidal ideation", "First **ask how they feel about voluntary admission**, before involuntary"],
        ["MSE negative for suicidality", "**No admission** needed"]]}],
    ],
    q: [
      ["A patient with newly diagnosed HIV refuses to tell his partner. Next step?",
        ["Report to the health department, which handles partner notification", "Promise confidentiality", "Call the partner yourself with full details", "Do nothing", "Refuse to treat the patient"],
        "Health department partner notification; don't promise secrecy."],
      ["A depressed patient says, 'I can't continue like this much longer.' Next step?",
        ["Screen further for suicide risk", "Start an SSRI and follow up in a month", "Refer to outpatient therapy", "Reassure him", "Prescribe a benzodiazepine"],
        "Antidepressants act too slowly; assess suicide risk now."],
    ],
  },
];
