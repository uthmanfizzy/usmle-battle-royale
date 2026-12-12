'use strict';

// Inner Circle · Challenge · Neurology · Dementia & Neurodegeneration (notes pp. 834-846).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "dlb-hallucinations", topic: "Dementia with Lewy bodies", page: 841, kind: "exception",
    stem: "A 77-year-old retired pharmacist has 18 months of cognitive decline with good and bad days. His wife reports that he talks to small children he sees sitting on the sofa and has punched her twice while asleep, seemingly fighting someone in a dream. He has fallen 3 times and fainted once on standing. He has mild symmetric rigidity and a slow gait. His MoCA is 17/30 with poor clock drawing. The hallucinations now frighten him and he locks himself in the bathroom. A DaT scan shows reduced striatal uptake. The team is considering several measures for him and for his worn-out wife. Which of the following should be avoided?",
    options: ["Haloperidol for the hallucinations", "Rivastigmine", "Low-dose quetiapine at night", "Removing tripping hazards and checking orthostatic blood pressure", "Melatonin for dream enactment"],
    why: [
      "Rivastigmine is appropriate: cholinesterase inhibitors help apathy and hallucinations in Lewy body dementia.",
      "Low-dose quetiapine is the preferred antipsychotic when hallucinations are functionally impairing.",
      "Fall prevention and orthostatic assessment are appropriate given his falls and fainting.",
      "Melatonin is commonly used for REM sleep behavior disorder and is safe here.",
    ],
    near: 2,
    closest: "Quetiapine is an antipsychotic too, so it looks equally risky. But in DLB, low-dose, low-potency second-generation agents such as quetiapine are preferred when hallucinations impair function. A first-generation drug like haloperidol can cause severe sensitivity reactions with worsening confusion, rigidity and autonomic failure.",
    steps: [
      "Fluctuating dementia, detailed visual hallucinations, REM sleep behavior disorder and parkinsonism: DLB.",
      "Reduced dopamine transporter uptake supports the diagnosis.",
      "DLB patients are extremely sensitive to antipsychotics, especially high-potency ones.",
      "Haloperidol is the option to avoid.",
    ],
    reason: "Patients with DLB are extremely sensitive to antipsychotics, which can exacerbate confusion, parkinsonism and autonomic dysfunction. For functionally impairing visual hallucinations, low-dose, low-potency second-generation antipsychotics such as quetiapine are preferred.",
    clue: "Lewy body dementia with frightening hallucinations.",
    noise: [
      "His past career as a pharmacist is irrelevant to the choice.",
      "The punching during sleep is REM sleep behavior disorder, not daytime aggression.",
    ],
    take: "DLB: never haloperidol; cholinesterase inhibitor or low-dose quetiapine.",
  },
  {
    c: "psp-early-falls", topic: "Progressive supranuclear palsy", page: 841, kind: "diagnosis",
    stem: "A 69-year-old woman has had 14 months of slowness and stiffness. Her primary physician diagnosed Parkinson disease and started carbidopa-levodopa, which gave little benefit. She has fallen backward 6 times in the past year, twice injuring her wrist. Her daughter says she stares and spills food because she does not look at her plate, and she has become apathetic and laughs inappropriately. She has no tremor. Neck and trunk are more rigid than the limbs. On the pull test she falls backward without taking a step. Voluntary downward gaze is severely limited, but the doll's eye maneuver brings the eyes fully down.\nMRI: atrophy of the midbrain with a relatively preserved pons.",
    options: ["Progressive supranuclear palsy", "Parkinson disease", "Multiple system atrophy", "Normal pressure hydrocephalus", "Dementia with Lewy bodies"],
    why: [
      "Parkinson disease would show an asymmetric rest tremor, a good levodopa response and late postural instability.",
      "Multiple system atrophy would be suspected with early orthostatic hypotension, incontinence and ataxia.",
      "NPH would show disproportionate ventriculomegaly with a magnetic gait and incontinence.",
      "DLB would be suspected with fluctuating cognition and detailed visual hallucinations.",
    ],
    near: 1,
    closest: "Slowness and stiffness first labeled Parkinson disease make it the anchor. But early backward falls within the first year, axial more than limb rigidity, no tremor, poor levodopa response and a supranuclear downgaze palsy (overcome by the doll's eye maneuver) point to PSP. Midbrain atrophy with a preserved pons confirms it.",
    steps: [
      "Parkinsonism with poor levodopa response and no tremor: think Parkinson-plus.",
      "Postural instability in the first year (falls backward) is a red flag.",
      "Supranuclear vertical gaze palsy, especially downward, defines PSP.",
      "Midbrain atrophy with an intact pons fits PSP.",
    ],
    reason: "Postural reflex dysfunction is typically a late finding (more than 3 years) in idiopathic Parkinson disease, so early postural instability suggests a Parkinson-plus syndrome. PSP causes early falls, vertical (especially downward) gaze palsy, rigidity, frontal abnormalities and midbrain atrophy with a relatively intact pons.",
    clue: "Early backward falls with downgaze palsy and midbrain atrophy.",
    noise: [
      "The prior Parkinson disease label anchors the diagnosis.",
      "Inappropriate laughter and apathy are frontal features, not mood disorder.",
    ],
    take: "Early falls + downgaze palsy + poor levodopa response: PSP.",
  },
  {
    c: "pd-aspiration", topic: "Parkinson disease", page: 837, kind: "prevention",
    stem: "A 79-year-old man with Parkinson disease for 12 years is admitted for the second time in 4 months with right lower lobe pneumonia. His wife says meals now take over an hour, he coughs during drinks and his voice is soft. He takes carbidopa-levodopa 5 times daily, with some wearing off before each dose. He lives at home with his wife and walks with a walker. He was treated with ceftriaxone and azithromycin and is improving. He has lost 4 kg. His wife asks what can be done to stop this happening again, as she cannot manage another admission. He has had all his vaccinations, including pneumococcal.",
    options: ["Swallowing evaluation", "Long-term prophylactic azithromycin", "Increase levodopa dose and frequency only", "Place a gastrostomy tube now", "Annual chest CT for early pneumonia"],
    why: [
      "Prophylactic antibiotics would be considered for recurrent bronchiectasis exacerbations, not aspiration.",
      "Optimizing levodopa may help, but swallowing still needs formal assessment and modification.",
      "A gastrostomy tube would be considered if safe oral intake proves impossible after evaluation.",
      "Chest CT would be used to investigate a nonresolving pneumonia, and it does not prevent aspiration.",
    ],
    near: 2,
    closest: "Better levodopa control can improve swallowing, and his wearing off is real. But aspiration in advanced Parkinson disease comes from lingual bradykinesia, poor coordination and an impaired cough. A formal swallowing evaluation guides thickened liquids and a chin-tuck position to reduce aspiration.",
    steps: [
      "Recurrent right lower lobe pneumonia in advanced Parkinson disease suggests aspiration.",
      "Coughing with drinks, long meals and weight loss show dysphagia.",
      "Swallowing evaluation guides diet and position changes.",
      "Medication optimization and nutrition support are added, not substituted.",
    ],
    reason: "Patients with advanced Parkinson disease are at very high risk for aspiration due to lingual bradykinesia, impaired coordination of swallowing muscles and an impaired cough reflex. Swallowing evaluations guide diet modification (thickened liquids) and eating position (chin tilt).",
    clue: "Recurrent aspiration pneumonia with coughing on drinks in advanced Parkinson disease.",
    noise: [
      "His complete vaccination status does not prevent aspiration.",
      "Wearing off between doses is a real issue but not the main fix for aspiration.",
    ],
    take: "Advanced Parkinson + recurrent pneumonia: swallowing evaluation, diet/position changes.",
  },
  {
    c: "pd-depression", topic: "Parkinson disease", page: 839, kind: "next-step",
    stem: "A 64-year-old woman with Parkinson disease for 4 years is brought by her husband, who says she has changed. Over 3 months she has stopped seeing friends, cries most days, says she is a burden and feels guilty about how much he has to help. She wakes at 3 a.m. and cannot get back to sleep, and has lost 5 kg. Her tremor and slowness have worsened slightly over the same period. She says she sometimes wishes she would not wake up but has no plan. Her motor examination shows masked face and bradykinesia similar to her last visit. She takes carbidopa-levodopa and has not missed doses. MoCA is 27/30.\nTSH and B12: normal.",
    options: ["Start mirtazapine", "Increase carbidopa-levodopa", "Start haloperidol", "Reassure; masked face and slowness explain it", "Start a benzodiazepine for sleep"],
    why: [
      "More levodopa would be appropriate if motor symptoms alone had worsened.",
      "Antipsychotics are used for psychosis and worsen parkinsonism.",
      "Reassurance would fit if she only had apathy and masked facies without guilt, crying or weight loss.",
      "Benzodiazepines are not recommended; they cause falls and confusion.",
    ],
    near: 4,
    closest: "Masked face, slowness and apathy are part of Parkinson disease, so attributing her change to it is tempting. But guilt, worthlessness, crying, passive death wishes, insomnia and weight loss are affective and neurovegetative features of major depression, which worsens motor function and raises suicide risk. Mirtazapine also helps her insomnia.",
    steps: [
      "Psychomotor slowing and masked face overlap between PD and depression.",
      "Guilt, worthlessness, passive death wishes and weight loss are depression, not PD.",
      "Depression in PD worsens motor function and suicide risk.",
      "Treat with an SSRI or mirtazapine (useful with insomnia) and CBT.",
    ],
    reason: "Parkinson disease is associated with depression, which may worsen motor function and increase suicide risk. Treatment is SSRIs or atypical antidepressants plus CBT; mirtazapine is particularly useful with concomitant insomnia.",
    clue: "Guilt, crying, early waking and weight loss in a woman with Parkinson disease.",
    noise: [
      "Slightly worse tremor tempts a levodopa change.",
      "A normal MoCA excludes dementia but not depression.",
    ],
    take: "Depression in Parkinson (guilt, insomnia): mirtazapine or SSRI + CBT.",
  },
  {
    c: "cjd-dx", topic: "Creutzfeldt-Jakob disease", page: 845, kind: "interpretation",
    stem: "A 64-year-old accountant has 10 weeks of rapidly worsening confusion. He first had trouble with numbers and blurred vision, then became unsteady and is now mute much of the day. Loud noises make his arms jerk. His wife had a flu-like illness last month and he received a corneal transplant 15 years ago. Temperature is normal and he has no rash or neck stiffness. He has ataxia, brisk reflexes and startle myoclonus.\nCSF: WBC 2/uL, protein 48 mg/dL, glucose 62 mg/dL; 14-3-3 protein positive; RT-QuIC positive.\nEEG: periodic sharp wave complexes.\nMRI diffusion: cortical ribboning and caudate head hyperintensity.",
    options: ["Creutzfeldt-Jakob disease", "Herpes simplex encephalitis", "Autoimmune limbic encephalitis", "Alzheimer disease with rapid decline", "Hashimoto encephalopathy"],
    why: [
      "HSV encephalitis would cause fever, CSF pleocytosis and temporal lobe changes.",
      "Autoimmune encephalitis would show CSF pleocytosis, seizures and psychiatric change, and responds to immunotherapy.",
      "Alzheimer disease would decline over years, without myoclonus this early.",
      "Hashimoto encephalopathy would be suspected with high thyroid antibodies and steroid response.",
    ],
    near: 2,
    closest: "Autoimmune encephalitis is the treatable mimic that must be considered in rapid dementia, and a positive 14-3-3 can occur in it. But the CSF has no cells, RT-QuIC is positive (far more specific than 14-3-3), and EEG and MRI show the classic prion pattern. This meets criteria for CJD.",
    steps: [
      "Rapidly progressive dementia over weeks with myoclonus, ataxia and mutism.",
      "Normal CSF cells but positive 14-3-3 and RT-QuIC.",
      "Periodic sharp waves on EEG and cortical ribboning on MRI.",
      "Creutzfeldt-Jakob disease; prior corneal transplant is a possible iatrogenic source.",
    ],
    reason: "Probable CJD is rapidly progressive dementia with 2 of 4 features (myoclonus, akinetic mutism, cerebellar or visual disturbance, pyramidal or extrapyramidal dysfunction) plus periodic sharp waves on EEG or a positive 14-3-3. RT-QuIC has greater sensitivity and specificity than 14-3-3; definitive diagnosis is by biopsy or PRNP mutation.",
    clue: "Rapid dementia with startle myoclonus, positive RT-QuIC and periodic sharp waves.",
    noise: [
      "His wife's flu-like illness tempts a viral encephalitis.",
      "A long incubation means the old corneal transplant may matter, but it is not needed for the diagnosis.",
    ],
    take: "Rapid dementia + myoclonus + RT-QuIC positive: CJD.",
  },
];
