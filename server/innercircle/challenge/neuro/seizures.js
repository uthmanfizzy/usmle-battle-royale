'use strict';

// Inner Circle · Challenge · Neurology · Seizures & Consciousness (notes pp. 799-805).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "nonconvulsive-status", topic: "Status epilepticus", page: 803, kind: "priority",
    stem: "A 58-year-old man with alcohol use disorder is brought in after his neighbor found him convulsing on the floor. In the ambulance he received IM midazolam, and in the emergency department he had a further 4-minute convulsion treated with IV lorazepam 4 mg, then a loading dose of IV levetiracetam. He also received thiamine and dextrose. That was 60 minutes ago; there have been no further convulsions. He is still unresponsive, with eyes open and deviated to the left, and every few seconds a small twitch at the corner of his mouth. Temperature is 37.9 C, blood pressure 150/88 mm Hg, pulse 104/min, oxygen saturation 96% on 2 L.\nSerum ethanol: 40 mg/dL. Glucose: 132 mg/dL. Sodium: 136 mEq/L.\nNoncontrast CT of the head: old left frontal contusion, no acute blood.",
    options: ["Continuous EEG monitoring", "IV flumazenil", "Lumbar puncture for meningitis", "Observe; benzodiazepine sedation", "Repeat CT of the head in 6 hours"],
    why: [
      "Flumazenil would only be considered for pure benzodiazepine overdose without seizures; here it can provoke seizures.",
      "LP would be indicated if fever and meningism suggested infection after the seizures are controlled.",
      "Observation would be acceptable once EEG has excluded ongoing seizures.",
      "Repeat CT would be needed if a new deficit or trauma suggested a bleed.",
    ],
    near: 3,
    closest: "Two benzodiazepine doses and alcohol make sedation an easy explanation for unresponsiveness. But patients usually wake within 10-20 minutes after status, and gaze deviation with rhythmic facial twitching an hour later suggests nonconvulsive status epilepticus. Only an EEG can tell the two apart, and untreated nonconvulsive status continues to injure the brain.",
    steps: [
      "Convulsive status treated with a benzodiazepine and a second agent.",
      "An hour later he is still unresponsive, beyond the expected 10-20 minutes.",
      "Gaze deviation and subtle facial twitching hint at continuing seizures.",
      "EEG distinguishes nonconvulsive status from sedation.",
    ],
    reason: "After drug therapy for generalized convulsive status epilepticus, patients typically regain responsiveness in 10-20 minutes. A persistent unresponsive state may be persistent benzodiazepine sedation or nonconvulsive status epilepticus; EEG is performed to differentiate them.",
    clue: "Unresponsive an hour after status, with gaze deviation and facial twitching.",
    noise: [
      "The low-grade temperature follows prolonged muscle activity and does not by itself mean meningitis.",
      "The old contusion explains why he seizes but not why he has not woken.",
    ],
    take: "Not waking 20+ minutes after status: EEG for nonconvulsive status.",
  },
  {
    c: "convulsive-syncope", topic: "First seizure", page: 800, kind: "interpretation",
    stem: "A 19-year-old female college swimmer collapsed during a swim meet after the starting gun fired. Teammates pulled her from the pool within seconds. They report her arms and legs jerked for about 10 seconds. She was fully alert and talking within a minute, with no confusion afterward. She had a similar brief collapse last year when her alarm clock rang, which was called a faint. Her paternal uncle drowned at 30 while swimming in a calm lake. She takes no medications. Her examination is normal. Fingerstick glucose is 92 mg/dL.\nNoncontrast CT of the head: normal.\nSerum potassium: 3.9 mEq/L. Magnesium: 2.0 mg/dL.",
    options: ["12-lead ECG", "EEG", "Start levetiracetam", "MRI of the brain", "Reassure; vasovagal syncope"],
    why: [
      "EEG would be the next test after a true seizure with a postictal state.",
      "An antiepileptic is used for recurrent unprovoked seizures, not convulsive syncope.",
      "MRI is indicated for a first seizure with a postictal state to find a structural lesion.",
      "Vasovagal syncope typically follows standing, pain or emotion with a prodrome, not swimming or a sudden noise.",
    ],
    near: 1,
    closest: "Limb jerking makes an EEG tempting. But she recovered within a minute with no postictal state, which separates syncope with brief myoclonic jerks from a generalized seizure. Collapse with exertion, swimming or a sudden loud noise and a young relative who drowned suggest long QT syndrome, and every patient with loss of consciousness needs an ECG to rule out a cardiac cause.",
    steps: [
      "Brief jerking with instant recovery and no postictal state favors syncope.",
      "Triggers are swimming and a sudden alarm, both typical of long QT type 1 and 2.",
      "Family history of a young unexplained drowning raises inherited arrhythmia.",
      "An ECG is the essential test before any epilepsy workup.",
    ],
    reason: "Generalized seizures are differentiated from syncope by the presence of a postictal state. In every patient with loss of consciousness during an ictal event, cardiogenic causes such as arrhythmias should be ruled out with an ECG.",
    clue: "Collapse while swimming and with a sudden alarm, instant recovery, young relative who drowned.",
    noise: [
      "Normal electrolytes do not exclude a congenital channelopathy.",
      "The previous label of a faint makes the pattern look benign.",
    ],
    take: "Collapse with jerks but no postictal state: syncope; get an ECG (long QT).",
  },
  {
    c: "adult-focal-structural", topic: "Focal seizure", page: 801, kind: "next-step",
    stem: "A 49-year-old woman has had 4 episodes in 2 months in which an odd burning-rubber smell is followed by 1 minute of staring and chewing movements. Her husband says she does not answer during them and is confused for 10 minutes afterward. She was diagnosed with panic disorder 1 year ago and started sertraline. She drinks wine on weekends. She also reports new headaches in the morning for a month. Her neurologic examination is normal except for subtle right-left confusion. She asks to stop sertraline because she thinks it causes the episodes.\nSodium: 139 mEq/L. Glucose: 96 mg/dL.\nNoncontrast CT of the head from an urgent care visit 6 weeks ago: normal.",
    options: ["MRI of the brain with contrast", "Stop sertraline and reassess", "Ambulatory ECG monitoring", "Repeat noncontrast CT of the head", "Polysomnography"],
    why: [
      "Stopping sertraline would be reasonable if the episodes were drug-induced, but olfactory auras with automatisms are focal seizures.",
      "Ambulatory ECG is used when episodes suggest syncope, without an aura or postictal confusion.",
      "Repeat CT is used in emergencies; MRI is far more sensitive for a temporal lesion.",
      "Polysomnography is for sleep disorders such as nocturnal events or narcolepsy.",
    ],
    near: 3,
    closest: "She already had a CT, and repeating it is quick. But CT misses many small tumors and mesial temporal lesions. A first focal seizure in an adult with new morning headaches suggests a structural lesion, and MRI with contrast is the imaging modality of choice in elective evaluation.",
    steps: [
      "Olfactory aura, then staring and chewing with postictal confusion: focal seizures with impaired awareness.",
      "First focal seizures in an adult suggest a structural or metabolic cause.",
      "New morning headaches raise concern for a mass.",
      "MRI with contrast is the next step; CT is not sensitive enough.",
    ],
    reason: "Focal seizures are more likely than generalized seizures to have an underlying structural abnormality such as a tumor. The first focal seizure in an adult requires further evaluation with brain MRI, which is more sensitive than CT, plus EEG.",
    clue: "Olfactory auras with automatisms and new morning headache in a 49-year-old.",
    noise: [
      "A panic disorder label and sertraline offer a false explanation for the spells.",
      "Weekend wine use does not explain stereotyped auras.",
    ],
    take: "First focal seizure in an adult: MRI with contrast even after a normal CT.",
  },
  {
    c: "absence-carbamazepine", topic: "Absence seizure", page: 801, kind: "complication",
    stem: "A 9-year-old boy was referred for attention problems. His teacher noticed brief staring spells many times a day. A physician at another clinic recorded a 4-second episode of unresponsiveness with eyelid flutter, diagnosed 'epilepsy' and started carbamazepine 3 weeks ago. Since then his staring spells have become more frequent, now dozens a day, and he has had two episodes of sudden head drops. His parents also report that he has become more irritable since starting a stimulant trial last year, which was stopped. His examination is normal. EEG obtained today shows generalized 3-Hz spike-and-wave discharges provoked by hyperventilation.\nSodium: 137 mEq/L.",
    options: ["Drug-aggravated absence epilepsy", "Hyponatremia from carbamazepine", "Progression to Lennox-Gastaut syndrome", "ADHD with inattentive staring", "Carbamazepine hypersensitivity syndrome"],
    why: [
      "Carbamazepine hyponatremia would be suspected with a low sodium, which is normal here.",
      "Lennox-Gastaut would be suspected with multiple seizure types, intellectual disability and slow spike-wave under 2.5 Hz.",
      "ADHD inattention would end with a touch and has no EEG spike-wave discharges.",
      "Hypersensitivity syndrome causes fever, rash and organ involvement.",
    ],
    near: 2,
    closest: "New drop attacks with frequent seizures in a child raise concern for Lennox-Gastaut syndrome. But his EEG shows classic 3-Hz spike-and-wave and the worsening started with carbamazepine. Carbamazepine (and phenytoin) can aggravate absence seizures; ethosuximide is the treatment.",
    steps: [
      "Brief spells with eyelid flutter and 3-Hz spike-wave: absence epilepsy.",
      "The spells increased after starting carbamazepine.",
      "Sodium channel blockers can aggravate absence and myoclonic seizures.",
      "Stop carbamazepine and start ethosuximide.",
    ],
    reason: "Absence seizures are brief (under 20 seconds) staring spells with automatisms provoked by hyperventilation and 3-Hz spike-wave discharges on EEG. They are treated with ethosuximide; carbamazepine can worsen them.",
    clue: "Absence spells that multiplied after carbamazepine, with 3-Hz spike-wave.",
    noise: [
      "The prior stimulant trial and attention label distract toward ADHD.",
      "A normal sodium removes the most common carbamazepine metabolic side effect.",
    ],
    take: "Absence worsened by carbamazepine: switch to ethosuximide.",
  },
];
