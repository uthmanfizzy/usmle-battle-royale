'use strict';

// Inner Circle · Challenge · Neurology · Movement & Gait (notes pp. 805-809).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "lithium-toxic-tremor", topic: "Enhanced physiologic tremor", page: 807, kind: "interpretation",
    stem: "A 61-year-old woman with bipolar I disorder stable on lithium for 9 years has had a fine hand tremor for years that her psychiatrist called benign. Her daughter brings her because for 4 days the tremor has become coarse and jerky, now involving her arms, jaw and legs, and she is unsteady and slurring words. She has had 3 days of diarrhea. Two weeks ago her new primary care physician started hydrochlorothiazide and lisinopril for hypertension. She also drinks 3 cups of coffee daily. Blood pressure is 104/62 mm Hg. She has dry mucous membranes, an irregular coarse tremor of all limbs, myoclonic jerks and a wide-based gait.\nSerum lithium (12 hours after the last dose): 2.6 mEq/L. Creatinine: 1.9 mg/dL (baseline 0.9). TSH: 3.1 uU/mL.",
    options: ["Lithium toxicity", "Lithium-enhanced physiologic tremor", "Essential tremor unmasked by age", "Caffeine-induced tremor", "Lithium-induced hypothyroidism"],
    why: [
      "Enhanced physiologic tremor would be fine and symmetric, limited to the hands, with a therapeutic level.",
      "Essential tremor would cause a slowly progressive bilateral action tremor without ataxia or myoclonus.",
      "Caffeine causes a fine physiologic tremor without ataxia or kidney injury.",
      "Hypothyroidism would be suspected with a high TSH, slowed reflexes and weight gain.",
    ],
    near: 1,
    closest: "She has had a benign lithium tremor for years, so calling this the same tremor is tempting. But the new tremor is coarse, irregular and multi-site with ataxia, dysarthria and myoclonus, and the level is 2.6. A thiazide and an ACE inhibitor plus diarrhea reduced lithium clearance and caused toxicity, which needs fluids, stopping lithium and possibly dialysis.",
    steps: [
      "Years of a fine hand tremor fit a lithium-enhanced physiologic tremor.",
      "The new tremor is coarse, irregular and involves several body parts.",
      "Ataxia, dysarthria, myoclonus and GI symptoms point to toxicity.",
      "Thiazide, ACE inhibitor and volume loss raised the level; kidney injury confirms it.",
    ],
    reason: "Lithium-enhanced physiologic tremor is a fine, symmetric hand tremor that is nonprogressive. Tremor from lithium toxicity is irregular and coarse, involves multiple body parts and comes with GI or additional neurologic symptoms. Thiazides, ACE inhibitors and dehydration raise lithium levels.",
    clue: "Coarse multi-site tremor with ataxia after a thiazide and ACE inhibitor were added.",
    noise: [
      "The years of benign fine tremor anchor toward the harmless diagnosis.",
      "Her coffee intake can enhance a physiologic tremor but cannot cause ataxia or kidney injury.",
    ],
    take: "Coarse multi-site tremor + GI/neuro signs on lithium: toxicity, not benign tremor.",
  },
  {
    c: "rls-iron-first", topic: "Restless legs syndrome", page: 807, kind: "next-step",
    stem: "A 33-year-old woman at 26 weeks of gestation describes a crawling feeling deep in both calves every evening when she lies down, with an urge to move her legs. Getting up and walking around relieves it, but it returns as soon as she lies back down, and she sleeps only 4 hours a night. She has heavy menstrual periods before pregnancy and follows a vegetarian diet. She has mild depression treated with sertraline and takes promethazine for nausea. Examination shows normal strength, reflexes and sensation and no edema.\nHemoglobin: 10.9 g/dL. MCV: 79 fL. Ferritin: 18 ng/mL.\nTSH: normal. Glucose: normal.",
    options: ["Oral iron and stop the promethazine", "Start pramipexole at bedtime for symptom control", "Start gabapentin at bedtime", "Nerve conduction studies", "Compression ultrasound of the legs"],
    why: [
      "Dopamine agonists would be considered only after other options fail, and are avoided in pregnancy.",
      "Gabapentin would be used for frequent symptoms once iron is replete and correctable causes are fixed.",
      "Nerve studies are used when examination suggests a neuropathy, which it does not.",
      "Ultrasound would be appropriate for one swollen painful leg suggesting DVT.",
    ],
    near: 2,
    closest: "Gabapentin is the preferred drug for frequent restless legs symptoms. But her ferritin is 18 ng/mL with iron-deficiency anemia, and she takes promethazine, an antiemetic that worsens restless legs. Correcting iron (ferritin under 75) and removing the offending drug come first.",
    steps: [
      "Evening urge to move the legs relieved by walking: restless legs syndrome.",
      "Pregnancy and iron deficiency are both risk factors.",
      "Antiemetics such as promethazine worsen symptoms.",
      "Replace iron and remove the drug before adding a medication.",
    ],
    reason: "Restless legs syndrome is associated with iron deficiency, pregnancy, uremia and drugs such as antidepressants, antipsychotics and antiemetics. Supplemental iron is given if ferritin is below 75 ng/mL; gabapentin or pregabalin is used for frequent symptoms, and dopamine agonists are not preferred.",
    clue: "Restless legs in pregnancy with ferritin 18 ng/mL and an antiemetic.",
    noise: [
      "Her depression and sertraline can contribute, but the antidepressant is needed and the iron is the main fix.",
      "Normal TSH and glucose remove other causes but do not change the next step.",
    ],
    take: "Restless legs: fix iron (ferritin <75) and offending drugs before gabapentin.",
  },
  {
    c: "myoclonus-prognosis", topic: "Posthypoxic myoclonus", page: 808, kind: "prognosis",
    stem: "A 63-year-old man had an out-of-hospital cardiac arrest from ventricular fibrillation with 25 minutes of CPR before return of circulation. He is intubated in the ICU and has not been sedated for 12 hours. Within 6 hours of arrival he developed generalized, symmetric jerking of the face, trunk and limbs, with intermittent eye opening, upward gaze deviation and swallowing movements, which have continued despite clonazepam and levetiracetam. His family asks whether the jerking means he is waking up. He was a marathon runner with no medical problems. Temperature has been kept at 36 C.\nEEG: burst-suppression with generalized periodic discharges time-locked to the jerks.\nCT of the head on day 1: diffuse loss of gray-white differentiation.",
    options: ["A poor prognosis for neurologic recovery", "A sign of awakening from sedation", "A good prognosis if seizures are controlled", "Lance-Adams syndrome with likely good recovery", "No prognostic meaning in the first 24 hours"],
    why: [
      "Purposeful movements or eye tracking would suggest awakening; these are reflexive jerks.",
      "A good prognosis would be suggested by reactive EEG and preserved brainstem reflexes.",
      "Lance-Adams appears days to weeks later after consciousness returns and has a better outlook.",
      "Withholding judgment would be appropriate for isolated findings, but persistent early generalized myoclonus carries prognostic weight.",
    ],
    near: 3,
    closest: "Lance-Adams syndrome is posthypoxic myoclonus with a reasonable outlook, so it can sound reassuring. But Lance-Adams appears days to weeks later in a patient who has woken, and it is focal and action-induced. Generalized myoclonus within 24 hours in a comatose patient is myoclonus status epilepticus, and when it persists it marks a poor prognosis.",
    steps: [
      "Generalized symmetric myoclonus began within 24 hours while he was comatose.",
      "Upward gaze and swallowing movements fit myoclonus status epilepticus.",
      "Burst-suppression EEG and diffuse loss of gray-white differentiation confirm severe injury.",
      "Persistent MSE is a marker of poor prognosis.",
    ],
    reason: "Myoclonus status epilepticus is the acute form of posthypoxic myoclonus, developing within 24 hours of the hypoxic insult while the patient is unconscious, with generalized myoclonus and upward gaze deviation. Persistent MSE is a marker of poor prognosis, unlike chronic Lance-Adams syndrome.",
    clue: "Generalized myoclonus with upward gaze within hours of arrest in a comatose patient.",
    noise: [
      "His previous fitness tempts optimism but does not change the brain injury.",
      "Eye opening and swallowing look like waking but are part of myoclonus status.",
    ],
    take: "Early persistent generalized myoclonus after arrest (MSE): poor prognosis.",
  },
  {
    c: "foot-drop-l5", topic: "Gait disorders", page: 809, kind: "diagnosis",
    stem: "A 47-year-old carpenter has 3 weeks of slapping his right foot on the floor when he walks and tripping on stairs. It started a few days after he spent a weekend kneeling and squatting to lay a floor, and he also has aching pain from his low back down the outside of his leg to the top of his foot that is worse when he coughs. He has type 2 diabetes with an HbA1c of 7.1%. He lifts his right knee high when walking. Ankle dorsiflexion, toe extension and foot eversion are 3/5, and foot inversion is also 4/5; hip abduction is mildly weak. Knee and ankle reflexes are normal. Sensation is reduced over the dorsum of the foot including the first web space. Straight-leg raise on the right reproduces leg pain at 40 degrees.",
    options: ["L5 radiculopathy", "Common peroneal neuropathy at the fibular head", "Diabetic distal symmetric polyneuropathy", "S1 radiculopathy", "Lumbosacral plexopathy from diabetes"],
    why: [
      "Peroneal neuropathy would fit if inversion and hip abduction were strong and there were no back pain.",
      "Distal symmetric polyneuropathy would cause symmetric stocking sensory loss with reduced ankle reflexes.",
      "S1 radiculopathy would weaken plantar flexion and reduce the ankle reflex.",
      "Diabetic plexopathy would cause severe thigh pain with proximal weakness and weight loss.",
    ],
    near: 1,
    closest: "Prolonged kneeling and squatting compress the peroneal nerve at the fibular head, so peroneal neuropathy is tempting. But peroneal neuropathy spares inversion (tibial-innervated tibialis posterior) and hip abduction and causes no back pain. Weak inversion and hip abduction, radiating back pain and a positive straight-leg raise point to L5 radiculopathy.",
    steps: [
      "Foot drop gives a steppage gait from weak dorsiflexion.",
      "Weak inversion and hip abduction mean the lesion is above the peroneal nerve.",
      "Back pain radiating to the foot, worse with coughing, with a positive straight-leg raise.",
      "L5 radiculopathy from disc herniation fits all the findings.",
    ],
    reason: "A steppage gait from foot drop is often caused by L5 radiculopathy or common peroneal neuropathy. Both weaken dorsiflexion, but L5 radiculopathy also weakens foot inversion and plantar flexion and causes back pain radiating to the foot.",
    clue: "Foot drop with weak inversion and hip abduction plus radiating back pain.",
    noise: [
      "Kneeling to lay a floor points toward peroneal compression.",
      "Well-controlled diabetes tempts a neuropathy label, but the deficit is focal and asymmetric.",
    ],
    take: "Foot drop + weak inversion + back pain: L5, not peroneal nerve.",
  },
];
