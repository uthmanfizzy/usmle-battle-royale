'use strict';

// Inner Circle · Challenge · Neurology · Spinal Cord & Motor Neuron (notes pp. 822-826).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "malignant-cord-sequence", topic: "Spinal cord compression", page: 822, kind: "sequence",
    stem: "A 64-year-old woman treated 3 years ago for estrogen receptor-positive breast cancer comes to the emergency department with 6 weeks of mid-back pain that wakes her at night and is worse lying flat. She attributed it to gardening and has been taking ibuprofen. This morning her legs felt heavy and she nearly fell on the stairs. She also mentions constipation, which she blames on codeine a friend gave her. She has tenderness over T8, bilateral hip flexor weakness 4/5, brisk knee reflexes and a sensory level to pinprick at the umbilicus. Rectal tone is normal. The MRI scanner will be available in 90 minutes.\nCalcium: 10.9 mg/dL. Alkaline phosphatase: 240 U/L.\nThoracic spine x-ray: loss of the left pedicle of T8.",
    options: ["IV dexamethasone now, then emergency whole-spine MRI", "Emergency MRI first, then steroids if compression is confirmed", "Bone scan to stage the metastases", "Treat hypercalcemia with IV fluids and bisphosphonate first", "CT-guided biopsy of T8"],
    why: [
      "Waiting for MRI before steroids would only be reasonable if there were no neurologic deficit.",
      "A bone scan is used for staging once the emergency has been managed.",
      "Hypercalcemia treatment would come first only if she were confused or severely hypercalcemic; it does not explain a sensory level.",
      "Biopsy is indicated when there is no known primary, after the cord is protected.",
    ],
    near: 1,
    closest: "Confirming the diagnosis before treatment is usually right, so MRI first is tempting. But she has a sensory level, weakness and UMN signs, and steroids are associated with better outcomes. Glucocorticoids should be given before MRI, without waiting 90 minutes, then emergency whole-spine MRI and surgical or radiation oncology consultation.",
    steps: [
      "Night back pain worse lying flat with a cancer history.",
      "New leg weakness, brisk reflexes and a sensory level mean the cord is compressed.",
      "Give IV glucocorticoids immediately.",
      "Then emergency MRI of the whole spine and surgery or radiation.",
    ],
    reason: "Spinal cord compression from malignancy causes gradually worsening severe back pain, worse recumbent and at night, then weakness and later UMN signs and sphincter loss. Management is IV glucocorticoids given before MRI, emergency MRI of the spine and emergency surgical or radiation oncology consultation.",
    clue: "Sensory level and leg weakness with night back pain and prior breast cancer.",
    noise: [
      "Constipation from codeine is a distractor; normal rectal tone does not exclude early compression.",
      "Mild hypercalcemia supports bone metastases but is not the emergency.",
    ],
    take: "Malignant cord compression with deficits: dexamethasone before the MRI.",
  },
  {
    c: "central-cord-vs-syrinx", topic: "Central cord syndrome", page: 823, kind: "interpretation",
    stem: "A 71-year-old retired bus driver with long-standing neck stiffness tripped on a curb and struck his forehead on a car door. Since the fall 2 hours ago he has burning pain in both hands and forearms and cannot grip his coffee cup. He walks into the emergency department slowly but independently. He also says that for 2 years he has had numb patches on his shoulders and once burned his hand on a stove without noticing. Strength is 2/5 in both hands and 4/5 in the arms, and 4+/5 in the legs. Pinprick is reduced over both shoulders and arms. Bladder function is normal.\nCervical x-ray: multilevel spondylosis, no fracture.\nCT of the cervical spine: no fracture or dislocation.",
    options: ["Acute central cord syndrome", "Progression of syringomyelia", "Bilateral carpal tunnel syndrome", "Anterior cord syndrome", "Brachial plexus traction injury"],
    why: [
      "Syringomyelia would be suspected if the deficits had progressed slowly without a recent injury.",
      "Carpal tunnel would cause numbness of the thumb, index and middle fingers with nocturnal symptoms.",
      "Anterior cord syndrome would cause leg paralysis with preserved vibration and position.",
      "A plexus injury would follow a downward pull of the arm or shoulder, usually on one side.",
    ],
    near: 1,
    closest: "Two years of cape-like numbness and a painless burn suggest an existing syrinx, and syringomyelia is the classic differential. But syringomyelia is slowly progressive, while this sudden severe bilateral hand weakness began right after a forehead impact that hyperextended a spondylotic neck. That is acute central cord syndrome, which needs MRI and glucocorticoids or surgery.",
    steps: [
      "Forehead impact forces the neck into hyperextension.",
      "Pre-existing spondylosis narrows the canal in an older patient.",
      "Hand and arm weakness much greater than leg weakness, with burning arm pain.",
      "Sudden onset after trauma means central cord syndrome rather than slow syrinx.",
    ],
    reason: "Central cord syndrome is seen in the elderly after forced hyperextension of the neck and causes upper extremity paralysis and burning pain with relative preservation of lower extremity function, sometimes with pain and temperature loss. Syringomyelia is the differential but is slowly progressive.",
    clue: "Sudden arm-predominant weakness and burning pain right after a hyperextension injury.",
    noise: [
      "The chronic cape-like numbness may reflect spondylotic myelopathy and tempts a syrinx label.",
      "A CT without fracture does not exclude cord injury.",
    ],
    take: "Sudden arms > legs after hyperextension: central cord syndrome; a syrinx is slow.",
  },
  {
    c: "dysreflexia-priority", topic: "Autonomic dysreflexia", page: 826, kind: "priority",
    stem: "A 41-year-old woman with a complete C6 spinal cord injury from 10 years ago is in the rehabilitation unit when she develops a sudden pounding headache, blurred vision and nasal stuffiness. She is lying flat after a bowel program. Her face and neck are flushed and sweaty while her legs are pale and cool. Blood pressure is 224/118 mm Hg (baseline 96/60) and heart rate 50/min. She takes oxybutynin and baclofen. The nurse has a dose of oral nifedipine on the cart. The indwelling catheter tubing is kinked under her leg and the bag has been empty for 3 hours. She also has a pressure sore on her sacrum.",
    options: ["Sit her up; unkink the catheter", "Give the nifedipine first", "Give IV atropine for the bradycardia", "Order an urgent CT of the head", "Lay her flat with legs elevated"],
    why: [
      "A short-acting antihypertensive would be given if BP stays high after the position change and removal of the trigger.",
      "Atropine would be considered for symptomatic bradycardia from another cause; here it is a compensatory reflex.",
      "CT would be needed if a focal deficit or seizure raised concern for a hemorrhage.",
      "Lying flat with legs up would be used for neurogenic shock with hypotension; it raises BP further here.",
    ],
    near: 1,
    closest: "A blood pressure of 224/118 is frightening, and the antihypertensive is ready on the cart. But the BP is driven by a noxious stimulus below the injury, here a kinked catheter with a full bladder. Sitting her up lowers pressure immediately, and relieving the trigger usually stops the episode; drugs are for persisting hypertension.",
    steps: [
      "Cord injury above T6 with sudden severe hypertension, headache and flushing above the lesion.",
      "Bradycardia is the parasympathetic compensation above the lesion.",
      "A kinked catheter and empty bag point to bladder distension as the trigger.",
      "Sit upright, loosen clothing and relieve the bladder; then treat persistent BP.",
    ],
    reason: "Spinal cord injury above T6 can be complicated by autonomic dysreflexia, in which noxious stimuli below the injury trigger an unregulated sympathetic response causing severe hypertension, with compensatory bradycardia. Management includes removing the noxious stimulus and treating the hypertension.",
    clue: "Kinked catheter with severe hypertension and bradycardia in a C6 injury.",
    noise: [
      "The sacral pressure sore is another possible trigger but the kinked catheter is the obvious one to fix first.",
      "Her low baseline BP means 224/118 is even more dangerous, not a reason to give drugs before positioning.",
    ],
    take: "Autonomic dysreflexia: sit up and remove the trigger (bladder) before drugs.",
  },
  {
    c: "als-ventilation", topic: "Amyotrophic lateral sclerosis", page: 825, kind: "next-step",
    stem: "A 59-year-old man with ALS diagnosed 14 months ago comes for a scheduled visit. He takes riluzole. His wife says he now sleeps propped up in a recliner, falls asleep at the dinner table and wakes with a dull headache every morning. He has lost 6 kg and coughs during meals but refuses a feeding tube for now. He snores only occasionally. His BMI is 21. He has wasting of the tongue and hands, fasciculations and a weak cough. When he lies flat his abdomen moves inward with inspiration. He asks for a sleeping pill because of poor sleep.\nOxygen saturation on room air: 93%.\nForced vital capacity: 48% of predicted, falling to 35% supine.",
    options: ["ABG and noninvasive ventilation", "Polysomnography and CPAP for sleep apnea", "Zolpidem at night", "Home oxygen at 2 L by nasal cannula", "Increase riluzole to twice the dose"],
    why: [
      "Polysomnography would be used when snoring and obesity suggest obstructive apnea; this is neuromuscular hypoventilation.",
      "A hypnotic would be considered for insomnia without respiratory failure; here it suppresses breathing.",
      "Oxygen alone would be appropriate for hypoxemia without hypercapnia; it can worsen CO2 retention.",
      "Riluzole is used at a fixed dose and does not treat respiratory failure.",
    ],
    near: 1,
    closest: "Daytime sleepiness, morning headache and poor sleep look like obstructive sleep apnea, so a sleep study with CPAP is tempting. But orthopnea, paradoxical abdominal movement and a vital capacity that falls supine point to diaphragmatic weakness. ALS respiratory insufficiency is confirmed with an arterial blood gas and treated with noninvasive positive pressure ventilation.",
    steps: [
      "Orthopnea, morning headache and daytime sleepiness in ALS.",
      "Paradoxical abdominal motion and a supine drop in FVC show diaphragm weakness.",
      "Confirm hypercapnic respiratory failure with an ABG.",
      "Start noninvasive ventilation; avoid sedatives and oxygen alone.",
    ],
    reason: "Early respiratory insufficiency in ALS may manifest as orthopnea and appear similar to obstructive sleep apnea (daytime fatigue, morning headache). Suspected respiratory insufficiency should be confirmed with arterial blood gas analysis; management includes respiratory support with NIPPV and nutritional support with a PEG tube.",
    clue: "Orthopnea, paradoxical breathing and a supine FVC drop in ALS.",
    noise: [
      "Occasional snoring tempts an obstructive sleep apnea diagnosis.",
      "His weight loss and choking need a PEG discussion but are not today's most urgent issue.",
    ],
    take: "ALS with orthopnea and morning headache: ABG + NIPPV, not CPAP or sedatives.",
  },
];
