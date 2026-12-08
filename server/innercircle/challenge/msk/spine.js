'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Spine & Back Pain (notes pp. 664-673).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "cauda-equina-mri", topic: "Back pain imaging", page: 670, kind: "priority",
    stem: "A 41-year-old warehouse worker has had low back pain for 10 days since lifting a pallet, treated with ibuprofen. Since last night the pain shoots down both legs, and this morning he could not pass urine despite a full bladder and noticed numbness when wiping after a bowel movement. He has no fever or cancer history. He is anxious and asks for stronger painkillers so he can get back to work. There is reduced sensation over the perineum and buttocks, ankle reflexes are absent bilaterally and great toe plantarflexion is weak on both sides.\nBladder scan: 850 mL post-void residual.\nWBC: 7,600/mm3. CRP: 6 mg/L.\nLumbar x-ray (taken at urgent care): disc space narrowing at L4-L5 and L5-S1.",
    options: ["Emergency MRI of the lumbosacral spine", "Stronger analgesia and physical therapy", "Urinary catheter and outpatient MRI in 2 weeks", "Oral prednisone taper", "Lumbar epidural steroid injection"],
    why: [
      "Analgesia and therapy would be appropriate for uncomplicated back pain or sciatica without red flags.",
      "A catheter would relieve retention, but a delayed MRI risks permanent bladder and bowel loss.",
      "Oral steroids would be considered for radiculopathy after 2 weeks without red flags.",
      "Epidural injection would be considered for persistent radicular pain, not an emergency compression.",
    ],
    near: 2,
    closest: "Placing a catheter for 850 mL of retention is necessary and feels like the problem is handled. But urinary retention, saddle anesthesia and bilateral root deficits define cauda equina syndrome, which needs emergency MRI and decompression within hours. Outpatient imaging would risk permanent sphincter and sexual dysfunction.",
    steps: [
      "Acute back pain after lifting began as a simple strain.",
      "New bilateral sciatica, urinary retention and saddle anesthesia are red flags.",
      "Absent ankle reflexes and bilateral weakness mean multiple roots are compressed.",
      "Cauda equina syndrome needs emergency MRI and surgical decompression.",
    ],
    reason: "Acute back pain with significant neurologic deficits (urinary retention or incontinence and saddle anesthesia, or lower-limb weakness involving multiple roots) requires emergency MRI.",
    clue: "Urinary retention, saddle anesthesia and bilateral root deficits.",
    noise: [
      "The degenerative x-ray findings are common and do not explain the emergency.",
      "His wish to return to work and request for analgesia distract from red flags.",
    ],
    take: "Retention + saddle anesthesia + bilateral deficits: emergency MRI for cauda equina.",
  },
  {
    c: "myelopathy-vs-als", topic: "Cervical myelopathy", page: 666, kind: "diagnosis",
    stem: "A 66-year-old retired bricklayer has 14 months of progressive unsteadiness, dropping coins and difficulty with buttons. His wife says he walks as if on a boat. He has occasional urinary urgency. When he flexes his neck, he feels an electric shock down his back and arms. Both hands show wasting of the intrinsic muscles with reduced biceps and brachioradialis reflexes. The legs are stiff with brisk knee jerks, sustained clonus and upgoing plantars. Vibration and joint-position sense are reduced in the feet. There are no fasciculations of the tongue and speech is normal.\nVitamin B12: 520 pg/mL.\nCervical x-ray: multilevel disc narrowing and osteophytes, loss of lordosis.",
    options: ["Cervical spondylotic myelopathy", "Amyotrophic lateral sclerosis", "Multiple sclerosis", "Subacute combined degeneration", "Bilateral carpal tunnel syndrome"],
    why: [
      "ALS would be suspected with asymmetric weakness, fasciculations and no sensory or sphincter involvement.",
      "MS would be considered in a younger patient with relapses, and it does not cause lower motor neuron signs in the arms.",
      "Subacute combined degeneration would need a low B12 and would not cause arm LMN signs at one level.",
      "Carpal tunnel syndrome would not explain leg UMN signs, bladder urgency or Lhermitte sign.",
    ],
    near: 1,
    closest: "Mixed upper and lower motor neuron signs are the hallmark of ALS, so it is the main competitor. But ALS is typically asymmetric and spares sensation and the bladder. Gait disturbance first, arm LMN plus leg UMN signs, sensory loss, urgency and a Lhermitte sign in an older man with a degenerate neck point to cervical spondylotic myelopathy; MRI confirms.",
    steps: [
      "Gait dysfunction came first, typical of cervical myelopathy.",
      "LMN signs at the compressed level (hands) with UMN signs below it (legs).",
      "Sensory loss, bladder urgency and a Lhermitte sign argue against ALS.",
      "MRI of the cervical spine is the first test, then surgical decompression.",
    ],
    reason: "Cervical myelopathy (age over 55, canal stenosis from degeneration) causes gait dysfunction first, extremity weakness and numbness, LMN signs in the arms, UMN signs in the legs and reduced proprioception and vibration. Lhermitte sign is common. ALS has asymmetric involvement; MS does not cause LMN signs.",
    clue: "Arm LMN + leg UMN signs with sensory loss and Lhermitte sign.",
    noise: [
      "His manual occupation fits degeneration but also tempts a peripheral nerve label.",
      "A normal B12 removes subacute combined degeneration but is not the diagnosis itself.",
    ],
    take: "Arm LMN + leg UMN + sensory/bladder signs: cervical myelopathy, not ALS.",
  },
  {
    c: "neurogenic-vs-vascular", topic: "Lumbar spinal stenosis", page: 667, kind: "interpretation",
    stem: "A 73-year-old man with hypertension, type 2 diabetes and a 40-pack-year smoking history has 8 months of aching, tingling and heaviness in both buttocks and thighs when he walks. Symptoms come on after 5 minutes, sooner when walking downhill, and settle if he sits or bends forward; standing still does not help. He can cycle on an exercise bike for 30 minutes without symptoms. His feet are warm with normal hair and capillary refill. Femoral, popliteal and pedal pulses are palpable bilaterally. Straight-leg raise is negative.\nAnkle-brachial index: 1.02 right, 0.98 left.\nHbA1c: 7.2%. LDL: 96 mg/dL.\nLumbar x-ray: multilevel degenerative change with facet hypertrophy.",
    options: ["MRI of the lumbar spine", "Lower-limb CT angiography", "Supervised exercise for claudication", "Start cilostazol", "Nerve conduction studies"],
    why: [
      "CT angiography would be used to plan revascularization for arterial claudication with an abnormal ABI.",
      "Supervised walking would be first-line for vascular claudication, which his normal ABI excludes.",
      "Cilostazol would treat arterial claudication, not neurogenic symptoms.",
      "Nerve studies would be for a peripheral neuropathy, which is not posture-dependent.",
    ],
    near: 1,
    closest: "His smoking, diabetes and hypertension make peripheral arterial disease very likely on paper. But his symptoms are posture-dependent: worse with extension (downhill), relieved by flexion (sitting, bending, cycling), not by standing still. Pulses and ABI are normal. This is neurogenic claudication from lumbar stenosis, confirmed by MRI.",
    steps: [
      "Leg symptoms with walking could be vascular or neurogenic claudication.",
      "Relief by flexion and not by standing still, plus symptom-free cycling, points to neurogenic claudication.",
      "Normal pulses and a normal ABI exclude significant arterial disease.",
      "MRI of the spine confirms lumbar spinal stenosis.",
    ],
    reason: "Neurogenic claudication is posture-dependent: lumbar extension worsens it and flexion relieves it, with normal pulses; diagnosis is by MRI. Vascular claudication is exertional, relieved by rest without bending, with decreased pulses; diagnosis is by ABI.",
    clue: "Relief with flexion, symptom-free cycling and a normal ABI.",
    noise: [
      "Vascular risk factors tempt a diagnosis of PAD.",
      "Degenerative changes on x-ray are common and nonspecific; MRI is needed.",
    ],
    take: "Leg pain relieved by bending forward with normal ABI: lumbar stenosis; MRI.",
  },
  {
    c: "nexus-intoxicated", topic: "NEXUS criteria", page: 673, kind: "exception",
    stem: "A 22-year-old man is brought in after his car was rear-ended at about 30 km/h (20 mph) while stopped at a light. He walked around at the scene and has a mild ache in his neck. He is cheerful, oriented and talking, and he smells strongly of alcohol. Blood alcohol is 190 mg/dL. He has no midline tenderness over the cervical spine, normal strength and sensation in all limbs and no other painful injuries. His friends want to take him home. The triage nurse asks whether the cervical collar can come off.\nGlucose: 104 mg/dL.\nHead exam: no scalp injury; pupils equal and reactive.\nVital signs: blood pressure 128/80 mm Hg, pulse 92/min, SpO2 99%.",
    options: ["CT of the cervical spine", "Remove the collar; no imaging", "Cervical spine x-rays in 6 weeks", "MRI of the brain", "Flexion-extension films now"],
    why: [
      "Clinical clearance would be appropriate if he met none of the NEXUS criteria; intoxication is one of them.",
      "Delayed films would not exclude an acute unstable injury.",
      "Brain MRI would be used for a suspected brain injury, not the spine.",
      "Flexion-extension films would be unsafe and unreliable in an intoxicated patient.",
    ],
    near: 1,
    closest: "A low-speed crash, a walking patient, no midline tenderness and a normal neurologic exam would normally allow clinical clearance. But intoxication is one of the five NEXUS criteria because it makes the exam unreliable. Imaging is required, and CT is the screening test of choice.",
    steps: [
      "Apply the NEXUS criteria: deficit, midline tenderness, altered mental status, intoxication, distracting injury.",
      "He has no tenderness, deficit or distracting injury.",
      "He is intoxicated, which invalidates the clinical exam.",
      "Image with CT of the cervical spine before removing the collar.",
    ],
    reason: "NEXUS criteria: cervical spine imaging is needed with a neurologic deficit, spinal tenderness, altered mental status, intoxication or a distracting injury. CT without contrast is the preferred screening test. If none is present, the spine can be cleared clinically.",
    clue: "Blood alcohol 190 mg/dL in an otherwise low-risk patient.",
    noise: [
      "The low-speed mechanism and walking at the scene seem reassuring.",
      "His friends' wish to take him home is irrelevant to clearance.",
    ],
    take: "Intoxicated after trauma: NEXUS positive; CT the cervical spine.",
  },
  {
    c: "sciatica-no-mri", topic: "Lumbar radiculopathy", page: 671, kind: "next-step",
    stem: "A 36-year-old office worker has 6 days of low back pain shooting down the back of his right leg to the outer foot after moving a sofa. Sitting makes it worse. He has been lying in bed most of the time because a neighbor told him that rest protects the disc. He has no bladder or bowel symptoms, fever, weight loss or cancer history. Straight-leg raising at 35 degrees reproduces pain below the knee; crossed straight-leg raise is negative. Strength is full, sensation is normal and the ankle reflex is present. He asks for an MRI to see the damage.\nHe has no known kidney disease or ulcer history.\nVital signs are normal and he is afebrile.",
    options: ["NSAIDs and resume ordinary activity", "MRI of the lumbar spine", "Continue bed rest for another week", "Refer for urgent lumbar discectomy", "Oral prednisone burst now"],
    why: [
      "MRI would be indicated for significant or progressive deficits, sphincter symptoms or suspected cancer or abscess.",
      "Bed rest would delay recovery; ordinary activity is advised.",
      "Surgery would be considered after 4-6 weeks with persistent symptoms or deficits on MRI.",
      "Oral glucocorticoids would be considered after about 2 weeks if pain persists.",
    ],
    near: 1,
    closest: "A positive straight-leg raise makes a disc herniation very likely, and he is asking for MRI. But imaging does not change management without significant or progressive neurologic deficits, sphincter symptoms or concern for cancer or infection. Most cases resolve; first-line care is NSAIDs and staying active, not bed rest.",
    steps: [
      "Radicular pain with a positive straight-leg raise suggests disc herniation.",
      "There are no deficits, sphincter symptoms or systemic red flags.",
      "MRI is not needed in the first weeks without red flags.",
      "Treat with NSAIDs and ordinary activity; consider steroids or therapy after 2 weeks.",
    ],
    reason: "Acute lumbosacral radiculopathy is diagnosed clinically. MRI is recommended for significant, progressive or bilateral deficits, bladder or bowel dysfunction, or suspected malignancy or epidural abscess. Management is activity modification (not bed rest) with NSAIDs for 1-2 weeks; most patients resolve spontaneously.",
    clue: "Sciatica with positive SLR and a normal neurologic exam.",
    noise: [
      "The neighbor's advice about bed rest is wrong.",
      "His request for an MRI is understandable but not an indication.",
    ],
    take: "Sciatica without deficit or red flags: NSAIDs and stay active; no MRI, no bed rest.",
  },
];
