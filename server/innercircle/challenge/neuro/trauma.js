'use strict';

// Inner Circle · Challenge · Neurology · Trauma & Neurocritical Care (notes pp. 863-882).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "brain-death-family", topic: "Brain death", page: 874, kind: "ethics",
    stem: "A 23-year-old man was declared brain dead this morning, 4 days after a motorcycle crash with a severe traumatic brain injury. Two physicians performed full examinations off sedation with normal temperature and blood pressure, found no brainstem reflexes and documented a positive apnea test. He is not a registered organ donor. His knee jerks are still present, and his mother says this proves he is alive. His parents insist that the ventilator stay on until a relative arrives from overseas in 10 days, and threaten to sue if it is turned off. The nurse asks what to do. The hospital has a policy on determination of death.",
    options: ["Involve the ethics committee", "Continue ventilation indefinitely as requested", "Turn the ventilator off now without further discussion", "Repeat the apnea test daily until they agree", "Ask the court to appoint a guardian"],
    why: [
      "Indefinite support would be appropriate only if death had not been established; here he is legally dead.",
      "Technically permission is not needed, but an abrupt withdrawal ignores the recommended empathetic approach.",
      "Repeat testing would be used only if the first determination was incomplete or confounded.",
      "A guardian would be needed for a living patient without a surrogate, not after legal death.",
    ],
    near: 2,
    closest: "Brain death is legal death and the physician does not need the family's permission to remove the ventilator, so turning it off is technically allowed. But recommendations favor an empathetic approach that meets the family's emotional needs, and when the family and team disagree, consultation with an independent ethics committee is advised.",
    steps: [
      "Brain death is properly established: it is clinical and legal death.",
      "Persisting tendon reflexes come from the spinal cord and do not contradict brain death.",
      "The family disagrees with stopping support.",
      "Involve the ethics committee and support the family; their permission is not legally required.",
    ],
    reason: "Brain death constitutes legal and clinical death, and mechanical ventilation may be withdrawn without the family's permission. When the family and team disagree, an independent body such as an ethics committee is recommended, with an empathetic approach to reach mutual understanding. Spinal reflexes can persist in brain death.",
    clue: "Established brain death with a family that opposes withdrawal.",
    noise: [
      "Intact knee jerks are spinal reflexes and do not mean he is alive.",
      "The threat of a lawsuit does not change the legal status of death.",
    ],
    take: "Family disputes brain death withdrawal: ethics committee + empathy; consent not required.",
  },
  {
    c: "tbi-no-hyperventilation", topic: "Traumatic brain injury", page: 871, kind: "escalation",
    stem: "A 31-year-old woman with a severe traumatic brain injury from a fall is intubated in the ICU on day 2 with an intraparenchymal ICP monitor. Her head is elevated to 30 degrees, she is sedated with propofol and fentanyl, and she has received two doses of 23% hypertonic saline. Her ICP has risen over 3 hours from 18 to 28 mm Hg. Mean arterial pressure is 78 mm Hg on a low dose of norepinephrine. PaCO2 is 38 mm Hg. Sodium is 152 mEq/L. Temperature is 37.2 C and glucose 160 mg/dL. The respiratory therapist suggests turning up the ventilator rate to bring the PaCO2 down to 25 mm Hg and keeping it there overnight.\nRepeat CT of the head: enlarging right frontotemporal contusion with 7 mm midline shift and effacement of the basal cisterns.",
    options: ["Decompressive craniectomy", "Sustained hyperventilation to PaCO2 25 mm Hg", "Lower the head of the bed to improve MAP", "High-dose methylprednisolone", "Stop sedation to allow a neurologic exam"],
    why: [
      "Brief hyperventilation would only be used as a bridge for imminent herniation, not as sustained therapy in TBI.",
      "Lowering the head would be considered only if elevation clearly worsened perfusion; it raises ICP.",
      "Steroids are not used in TBI and worsen outcomes.",
      "A sedation holiday would be appropriate once ICP is controlled; stopping it now raises ICP.",
    ],
    near: 1,
    closest: "Hyperventilation is the fastest way to lower ICP, so it is tempting when pressure is rising. But sustained hyperventilation in TBI causes cerebral vasoconstriction and ischemia that worsen injury. With ICP refractory to positioning, sedation and osmotic therapy and an enlarging contusion with shift, decompressive surgery is the next escalation.",
    steps: [
      "ICP is rising despite head elevation, sedation and hypertonic saline.",
      "CPP is 50 mm Hg (78 - 28), below target.",
      "Prolonged hyperventilation reduces cerebral blood flow and worsens TBI.",
      "Escalate to decompressive craniectomy for refractory ICP with mass effect.",
    ],
    reason: "TBI management maintains CPP by supporting MAP and lowering ICP with head elevation, sedation, osmotic therapy and decompressive interventions (CSF removal, craniectomy). Hyperventilation is used only briefly in emergencies because the drop in cerebral blood flow can worsen neurologic injury in TBI and stroke.",
    clue: "Refractory ICP after osmotic therapy with an enlarging contusion and shift.",
    noise: [
      "A sodium of 152 is the intended effect of hypertonic saline, not a reason to stop.",
      "Normal temperature and glucose show the basics are covered.",
    ],
    take: "Refractory ICP in TBI: decompressive craniectomy, not sustained hyperventilation.",
  },
  {
    c: "cavernous-vs-orbital", topic: "Cavernous sinus thrombosis", page: 869, kind: "diagnosis",
    stem: "A 27-year-old man was bitten by an insect on his right cheek 6 days ago and the area became red and swollen. For 2 days he has had a constant severe headache, fever and swelling of the right eyelids, and since this morning his left eyelids are swelling too. He has double vision. Temperature is 39.4 C and pulse 118/min. There is erythema of the right cheek, bilateral eyelid edema, chemosis and proptosis of both eyes, more on the right. Eye movements are restricted in all directions in both eyes, and sensation over the forehead is reduced bilaterally. Visual acuity is 20/30 in both eyes. He has a history of chronic sinusitis.\nWBC: 19,400/mm3.\nCT of the orbits: preseptal and postseptal soft tissue swelling, no subperiosteal abscess.",
    options: ["Septic cavernous sinus thrombosis", "Right orbital cellulitis", "Preseptal cellulitis", "Allergic angioedema from the bite", "Thyroid eye disease"],
    why: [
      "Orbital cellulitis would be suspected with unilateral proptosis and painful eye movements without spreading to the other eye.",
      "Preseptal cellulitis would spare eye movements and cause no proptosis.",
      "Angioedema would be itchy or painless without fever, ophthalmoplegia or sensory loss.",
      "Thyroid eye disease would be suspected with gradual proptosis over months, lid retraction and no fever.",
    ],
    near: 1,
    closest: "Fever, proptosis and painful ophthalmoplegia after a facial infection fit orbital cellulitis. But orbital cellulitis stays on one side and does not cause trigeminal sensory loss. Spread to the opposite eye with bilateral cranial nerve III, IV, VI and V1 involvement means the infection reached the cavernous sinuses, which connect across the midline.",
    steps: [
      "A facial infection in the danger triangle drains to the cavernous sinus.",
      "Headache, fever, chemosis and proptosis began on one side.",
      "Findings became bilateral, with ophthalmoplegia and V1 sensory loss.",
      "Septic cavernous sinus thrombosis: MRI with venography, IV antibiotics and anticoagulation.",
    ],
    reason: "Cavernous sinus thrombosis causes eye pain, chemosis, proptosis, diplopia and palsies of CN III, IV, VI, V1 and V2. The sinuses anastomose across the midline, so unilateral symptoms can rapidly become bilateral. Orbital cellulitis has no cranial nerve palsies or sensory loss. MRI with venography confirms the diagnosis.",
    clue: "Bilateral proptosis, ophthalmoplegia and forehead numbness after a cheek infection.",
    noise: [
      "Chronic sinusitis is another possible source but does not change the diagnosis.",
      "A CT without abscess may seem reassuring but does not image the venous sinuses.",
    ],
    take: "Facial infection then bilateral eye signs + CN III/IV/VI/V1: cavernous sinus thrombosis.",
  },
  {
    c: "heat-exhaustion-vs-stroke", topic: "Heat stroke", page: 880, kind: "interpretation",
    stem: "A 17-year-old football player collapses at an August afternoon practice after 2 hours of drills in full pads. Teammates carried him into the shade. He is sweating profusely, nauseated and dizzy with a headache. He knows his name, the date and where he is, and answers questions appropriately. He has cystic fibrosis that is well controlled. Rectal temperature is 39.4 C, pulse 124/min, blood pressure 96/60 mm Hg lying and 84/52 mm Hg sitting. His skin is cool and clammy. The coach, who has seen heat stroke before, wants him rushed into an ice bath right away.\nFingerstick glucose: 98 mg/dL.\nSodium: 131 mEq/L.",
    options: ["Heat exhaustion; cool and give salty fluids", "Exertional heat stroke: ice-water immersion", "Malignant hyperthermia: dantrolene", "Hypoglycemia: IV dextrose", "Hyponatremic seizure risk: 3% saline bolus"],
    why: [
      "Ice-water immersion would be indicated if his temperature were over 40 C with confusion or seizure.",
      "Dantrolene is used for malignant hyperthermia triggered by anesthetics or succinylcholine.",
      "Dextrose would be given for a low fingerstick glucose; his is normal.",
      "Hypertonic saline would be needed for seizures or confusion from severe hyponatremia.",
    ],
    near: 1,
    closest: "A collapsed athlete in the heat triggers fear of heat stroke and the coach's ice bath. But heat stroke requires a core temperature over 40 C with CNS dysfunction. He is at 39.4 C and fully oriented, with sweating, nausea and orthostasis: heat exhaustion, treated with cooling and salt-containing fluids. Cystic fibrosis increases salt loss.",
    steps: [
      "Exertion in hot, humid weather with collapse.",
      "Core temperature is under 40 C.",
      "Mental status is normal, which separates exhaustion from stroke.",
      "Cool him and replace salt and water.",
    ],
    reason: "Heat exhaustion causes hyperthermia of 40 C or less with normal mental status, profuse sweating, nausea, headache, dizziness, tachycardia and hypotension; it is treated with cooling and salt-containing oral fluids. Cystic fibrosis predisposes because of higher sweat sodium and chloride loss.",
    clue: "Core 39.4 C with normal mental status after exertion.",
    noise: [
      "The coach's demand for an ice bath reflects fear of heat stroke.",
      "Mild hyponatremia fits salt loss in cystic fibrosis and is not causing symptoms.",
    ],
    take: "Collapse in heat, <40 C, normal mental status: heat exhaustion.",
  },
];
