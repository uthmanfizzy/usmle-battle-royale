'use strict';

// Inner Circle · Challenge · Neurology · Headache & Intracranial Pressure (notes pp. 792-799).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "iih-vision-threatened", topic: "Idiopathic intracranial hypertension", page: 794, kind: "escalation",
    stem: "A 24-year-old woman with idiopathic intracranial hypertension diagnosed 3 months ago returns with worsening vision. At diagnosis her opening pressure was 360 mm H2O and she started acetazolamide at the full tolerated dose; she has lost 4 kg and has tingling fingers from the drug. Over 2 weeks she has had near-constant headache and gray-outs that now last minutes. She works as a nursery teacher and is worried about missing more work. Her BMI is 36. Visual acuity has fallen from 20/20 to 20/60 in the right eye and 20/40 in the left. Automated perimetry shows new inferonasal field loss in both eyes. Fundoscopy shows florid papilledema with peripapillary hemorrhages.\nSerum bicarbonate: 18 mEq/L.\nRepeat MRI and MR venography: no mass, no venous sinus thrombosis, empty sella.",
    options: ["Optic nerve sheath fenestration or CSF shunt", "Increase acetazolamide and recheck in 3 months", "Switch acetazolamide to topiramate", "Refer for bariatric surgery evaluation", "Start oral prednisone 60 mg daily"],
    why: [
      "Raising the dose would be appropriate for tolerable symptoms with stable vision, not falling acuity on a maximal dose.",
      "Topiramate is used when acetazolamide is not tolerated and vision is not threatened.",
      "Bariatric surgery is helpful long-term for weight loss but acts far too slowly when vision is failing now.",
      "Steroids are only considered as a short bridge while awaiting surgery, not as definitive therapy.",
    ],
    near: 4,
    closest: "Bariatric surgery is a genuine part of IIH management and her weight is the main driver. But it takes months to lower the pressure, and she is losing acuity and field over weeks despite maximal acetazolamide. Threatened or progressive vision loss needs surgery to protect the optic nerves now: optic nerve sheath fenestration or a CSF shunt.",
    steps: [
      "Known IIH already on full-dose acetazolamide with modest weight loss.",
      "Acuity has fallen and new field loss has appeared: vision is threatened.",
      "Medical therapy has failed, so the risk is permanent blindness.",
      "Surgical decompression (optic nerve sheath fenestration or shunt) is indicated.",
    ],
    reason: "In IIH, vision that is threatened or worsening despite acetazolamide is treated with surgery such as optic nerve sheath fenestration or CSF shunting; repeat LP or a lumbar drain can temporize. Blindness is the worrisome sequela of untreated pseudotumor cerebri.",
    clue: "Falling acuity and new field loss despite maximal acetazolamide.",
    noise: [
      "The low bicarbonate and tingling fingers are expected acetazolamide effects, not a reason to stop treatment.",
      "An empty sella is a common imaging sign of raised pressure, not a separate disease.",
    ],
    take: "IIH with progressive vision loss on acetazolamide: optic nerve sheath fenestration or shunt.",
  },
  {
    c: "thunderclap-sequence", topic: "Thunderclap headache", page: 799, kind: "sequence",
    stem: "A 44-year-old woman comes to the emergency department 8 hours after a headache that reached its worst within a minute while she was lifting a box. She vomited twice and describes it as the worst headache of her life. She has a history of migraine with aura, but says this one felt different, without any visual aura. She took two of her sumatriptan tablets without relief. She smokes and drinks 3 glasses of wine nightly. Blood pressure is 168/96 mm Hg. She is alert and oriented; there is mild neck stiffness and no focal deficit. Fundoscopy is normal.\nNoncontrast CT of the head (performed 8 hours after onset): no blood, no mass, normal ventricles.\nPlatelets: 245,000/mm3. INR: 1.0.",
    options: ["Lumbar puncture for xanthochromia", "Discharge with a migraine diagnosis", "Give IV dihydroergotamine", "MRI of the brain in the morning", "Start oral nimodipine and observe"],
    why: [
      "Discharge would be acceptable for a typical migraine, not a sudden maximal headache unlike her usual attacks.",
      "DHE would be considered for refractory migraine and is dangerous within 24 hours of a triptan.",
      "Delayed MRI is used for the less common causes once SAH has been excluded.",
      "Nimodipine is used once SAH is confirmed, to prevent vasospasm.",
    ],
    near: 1,
    closest: "She has known migraine and the CT is normal, so labeling this migraine is tempting. But a sudden headache peaking within a minute that is unlike her usual attacks is a thunderclap headache, and CT sensitivity falls after 6 hours. A lumbar puncture looking for xanthochromia is required to rule out subarachnoid hemorrhage before anything else.",
    steps: [
      "Maximal intensity within a minute: thunderclap headache.",
      "The first test is a noncontrast CT, which is negative here.",
      "At 8 hours a normal CT does not exclude SAH; xanthochromia appears about 6 hours after onset.",
      "Lumbar puncture is next; MRI or angiography follows if needed.",
    ],
    reason: "Thunderclap headache is evaluated with immediate noncontrast CT. Because CT does not definitively rule out SAH, a lumbar puncture is required; xanthochromia confirms the diagnosis and is usually seen after 6 hours.",
    clue: "Sudden worst headache unlike her prior migraines with a negative CT at 8 hours.",
    noise: [
      "Her migraine history invites anchoring, but she says this attack is different.",
      "Failure of sumatriptan neither confirms nor excludes migraine.",
    ],
    take: "Thunderclap headache + negative CT: lumbar puncture for xanthochromia.",
  },
  {
    c: "cluster-vs-migraine", topic: "Cluster headache", page: 795, kind: "diagnosis",
    stem: "A 41-year-old man is brought by his wife because for 5 weeks he has been waking around 2 a.m. with excruciating pain around his left eye. Each attack lasts 45 minutes and he walks around the garden, sometimes banging his head on the wall. During attacks his left eye waters and his left nostril runs. He had identical weeks of pain 2 years ago that went away by themselves. He smokes 20 cigarettes a day and his father has migraines. Ibuprofen and sleeping in a dark room have not helped. Between attacks his examination is normal except for a slightly smaller left pupil with mild left ptosis that his wife noticed during the last week.\nComplete blood count and ESR: normal.",
    options: ["Cluster headache", "Migraine without aura", "Trigeminal neuralgia", "Carotid artery dissection", "Acute angle-closure glaucoma"],
    why: [
      "Migraine would be suspected with 4-72 hour attacks, nausea and photophobia, and patients lie still.",
      "Trigeminal neuralgia causes seconds-long electric jabs triggered by touch, without autonomic signs.",
      "Dissection would be suspected with a single new painful Horner syndrome after neck trauma, with neck pain.",
      "Angle closure causes a fixed mid-dilated pupil, not a small one, with a hard red eye and halos.",
    ],
    near: 3,
    closest: "A painful Horner syndrome is the classic sign of carotid dissection, so it is the most dangerous competitor. But dissection would give a single new continuous headache with neck pain, not nightly 45-minute attacks in a recurrent seasonal cluster. A partial Horner syndrome can persist in cluster headache from repeated attacks.",
    steps: [
      "Nightly attacks of severe unilateral orbital pain lasting under 3 hours.",
      "Ipsilateral tearing and rhinorrhea are trigeminal autonomic signs.",
      "Restlessness and a remitting cluster 2 years ago fit the episodic pattern.",
      "Cluster headache: treat attacks with oxygen and start verapamil.",
    ],
    reason: "Cluster headache causes multiple short attacks (15-180 min) of severe unilateral orbital pain with ipsilateral autonomic symptoms (ptosis, miosis, lacrimation, rhinorrhea), agitation and clusters of weeks separated by remission. It is more common in men and smokers.",
    clue: "Nightly 45-minute orbital attacks with ipsilateral autonomic signs and restlessness.",
    noise: [
      "A father with migraine tempts a migraine label, but cluster is not usually familial.",
      "The partial Horner signs mimic dissection but fit repeated cluster attacks.",
    ],
    take: "Nightly orbital pain + autonomic signs + pacing: cluster headache, even with a mild Horner.",
  },
  {
    c: "triptan-ergot", topic: "Migraine", page: 797, kind: "exception",
    stem: "A 32-year-old woman with migraine without aura comes to the emergency department after 18 hours of her usual throbbing right-sided headache with nausea and photophobia. At 8 a.m. she took sumatriptan 100 mg orally and repeated it at noon with little relief. She is now vomiting and cannot keep tablets down. She has no new features compared with her usual attacks and no fever. She is 4 months postpartum, not breastfeeding, and takes an oral contraceptive. Blood pressure is 128/80 mm Hg and her neurologic examination and fundoscopy are normal. The resident proposes several options. The patient specifically asks for the injection that worked for her sister. Which of the following should be avoided now?",
    options: ["IV dihydroergotamine", "IV prochlorperazine", "IV fluids", "IV ketorolac", "IV dexamethasone to prevent recurrence"],
    why: [
      "Prochlorperazine is appropriate here: an antiemetic dopamine antagonist used as a migraine abortive.",
      "IV fluids are appropriate for a vomiting patient.",
      "Ketorolac is appropriate as a parenteral NSAID abortive.",
      "Dexamethasone is used to reduce early recurrence after emergency treatment.",
    ],
    near: 1,
    closest: "Prochlorperazine can cause akathisia, so it looks like the risky option. But it is a standard abortive for vomiting migraine patients. Dihydroergotamine within 24 hours of a triptan risks prolonged vasospasm with severe hypertension, MI or stroke, so it is the one to avoid.",
    steps: [
      "Status-like migraine with vomiting, typical features, normal exam.",
      "She took two doses of sumatriptan within the last few hours.",
      "Ergots and triptans together overactivate serotonin receptors and cause vasospasm.",
      "Avoid DHE; use antiemetics, NSAIDs, fluids and steroids instead.",
    ],
    reason: "Coadministration of a triptan with an ergot derivative, or an extra triptan after a first dose, may cause prolonged vasospasm with severe hypertension, MI or stroke. Antiemetics (prochlorperazine, metoclopramide), NSAIDs and fluids are safe options.",
    clue: "Two doses of sumatriptan within the last hours.",
    noise: [
      "The request for her sister's injection pushes toward DHE.",
      "Her oral contraceptive and postpartum state do not change today's choice of abortive.",
    ],
    take: "Never give an ergot within 24 h of a triptan: vasospasm, MI, stroke.",
  },
  {
    c: "nph-vs-parkinson", topic: "Normal pressure hydrocephalus", page: 795, kind: "interpretation",
    stem: "A 76-year-old retired accountant has 18 months of slowness. He has fallen 4 times, mostly when turning, and his wife says he hesitates at doorways as if glued to the floor. He has become apathetic and slower to balance the checkbook, and he wet himself twice on the way to the bathroom this month. His physician started carbidopa-levodopa 6 months ago for suspected Parkinson disease without any improvement. He walks with short steps on a wide base with the feet turned out; arm swing is preserved. There is no rest tremor and only mild symmetric rigidity in the legs. Knee reflexes are brisk.\nMRI: enlarged lateral ventricles with rounded frontal horns out of proportion to sulcal widening; periventricular hyperintensity.",
    options: ["High-volume lumbar tap", "Increase the carbidopa-levodopa dose", "Add a dopamine agonist", "Dopamine transporter scan (DaTscan)", "Start donepezil for dementia"],
    why: [
      "A higher levodopa dose would be used for Parkinson disease that had partially responded.",
      "Dopamine agonists are used in Parkinson disease, which this pattern does not fit.",
      "A DaT scan helps when the doubt is Parkinson disease versus essential tremor or drug-induced parkinsonism.",
      "Donepezil would be considered for Alzheimer disease, where gait fails late.",
    ],
    near: 1,
    closest: "Slowness, falls and leg rigidity look parkinsonian, so increasing levodopa is tempting. But a wide-based magnetic gait with preserved arm swing, no tremor, urinary incontinence, cognitive slowing and no levodopa response point to NPH; ventricles out of proportion to atrophy confirm the suspicion. A high-volume tap predicts shunt response.",
    steps: [
      "Gait failure came first, with start and turn hesitation (magnetic gait).",
      "Incontinence and cognitive slowing complete the triad.",
      "No rest tremor, preserved arm swing and no levodopa response argue against Parkinson disease.",
      "Disproportionate ventriculomegaly: perform a lumbar tap test, then shunt if gait improves.",
    ],
    reason: "Normal pressure hydrocephalus causes wide-based magnetic gait with falls, cognitive dysfunction, urinary incontinence, depressed affect and UMN signs in the legs. MRI shows ventricles enlarged out of proportion to atrophy. Gait improves markedly after CSF removal, which predicts the benefit of a VP shunt.",
    clue: "Magnetic wide-based gait, incontinence and dementia with no levodopa response and disproportionate ventricles.",
    noise: [
      "Mild leg rigidity and slowness suggest Parkinson disease but are common in NPH.",
      "Periventricular hyperintensity can reflect CSF seepage, not only small-vessel disease.",
    ],
    take: "Magnetic gait + incontinence + dementia, no levodopa response: NPH; tap test then shunt.",
  },
];
