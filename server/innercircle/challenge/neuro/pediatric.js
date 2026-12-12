'use strict';

// Inner Circle · Challenge · Neurology · Pediatric Neurology (notes pp. 886-897).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "peds-hemiparesis-not-todd", topic: "Pediatric stroke", page: 892, kind: "priority",
    stem: "A 9-year-old girl with sickle cell disease (HbSS) was found by her mother on the bedroom floor this morning, awake but unable to move her left arm. Her mother thinks she might have had a seizure because she was incontinent of urine, but nobody saw any shaking. She has a history of febrile seizures as a toddler. Two hours later she still has weakness of the left face and arm (2/5) and slurred speech, but she is alert and answers questions. Temperature is 37.4 C. She has missed several of her hydroxyurea doses this month. Transcranial Doppler screening a year ago showed borderline velocities.\nHemoglobin: 6.9 g/dL. Reticulocytes: 12%. Glucose: 104 mg/dL.\nNoncontrast CT of the head: no hemorrhage.",
    options: ["Urgent MRI with MR angiography", "Observe for resolution of Todd paralysis", "EEG to confirm a seizure", "Start levetiracetam and discharge", "Lumbar puncture"],
    why: [
      "Observation would be reasonable only after a witnessed seizure, with weakness resolving within hours.",
      "EEG is used once stroke is excluded, if seizures remain a concern.",
      "An antiepileptic would be indicated for recurrent unprovoked seizures, not an unexplained deficit.",
      "LP would be considered if fever and meningism suggested meningitis.",
    ],
    near: 1,
    closest: "Incontinence and a history of seizures make Todd paralysis tempting. But no seizure was witnessed, the deficit persists, and sickle cell disease is the most common cause of pediatric stroke. Todd paralysis must not be assumed before an acute ischemic stroke is excluded with urgent MRI and MRA, and exchange transfusion is then needed if stroke is confirmed.",
    steps: [
      "Acute hemiparesis and dysarthria in a child with HbSS.",
      "No witnessed seizure; incontinence alone does not prove one.",
      "Sickle cell disease is the leading cause of childhood stroke.",
      "Urgent MRI with MRA; CT excludes only hemorrhage.",
    ],
    reason: "In a pediatric patient with suspected acute ischemic stroke, MRI with MR angiography should be performed urgently. Do not assume Todd paralysis after a possible seizure before ruling out stroke, particularly in a child with sickle cell disease.",
    clue: "Persistent hemiparesis in a child with sickle cell disease and no witnessed seizure.",
    noise: [
      "Remote febrile seizures do not make a new deficit postictal.",
      "Urinary incontinence can occur with stroke and does not prove a seizure.",
    ],
    take: "Child with sickle cell + hemiparesis: MRI/MRA; never assume Todd paralysis.",
  },
  {
    c: "benign-microcephaly", topic: "Microcephaly", page: 890, kind: "interpretation",
    stem: "A 12-month-old boy is seen for a routine visit. His head circumference is at the 2nd percentile and has tracked along the 2nd-3rd percentile since birth. Length and weight are at the 40th percentile. He walks holding furniture, says mama and dada with meaning and waves bye-bye. His head shape is normal and he has no dysmorphic features. Neurologic examination, hearing and vision screening are normal. His mother had a normal pregnancy with negative TORCH screening and drank no alcohol. His grandmother is worried because a neighbor's child with a small head has cerebral palsy. Measured in clinic, the mother's head circumference is at the 2nd percentile and the father's at the 5th.",
    options: ["Benign familial microcephaly", "MRI of the brain", "Genetic microarray", "Urine CMV PCR", "Referral for early craniosynostosis surgery"],
    why: [
      "MRI would be ordered with declining percentiles, neurologic symptoms or dysmorphic features.",
      "Genetic testing is indicated when dysmorphic features are present.",
      "Congenital infection testing would be considered with hearing loss, hepatosplenomegaly or maternal infection.",
      "Craniosynostosis would show an abnormal head shape from premature suture fusion.",
    ],
    near: 1,
    closest: "A head below the 3rd percentile looks like it needs imaging. But his head has followed a stable curve, his development and examination are normal, he has no dysmorphic features and both parents have small heads. That is benign familial microcephaly; MRI is reserved for declining percentiles, neurologic signs or dysmorphism.",
    steps: [
      "Head circumference is just below the 3rd percentile.",
      "It has tracked a stable curve since birth, without crossing two major percentiles.",
      "Normal development, examination and head shape, no dysmorphism.",
      "Small parental heads confirm benign familial microcephaly.",
    ],
    reason: "Microcephaly with serial measurements crossing 2 or more major percentiles, neurologic symptoms or dysmorphic features needs MRI. Otherwise, parents' head circumferences are measured and growth and development are monitored. Benign microcephaly has no dysmorphism, a normal head shape and exam, normal development and no rapidly declining percentiles.",
    clue: "Stable small head with normal development and small-headed parents.",
    noise: [
      "The grandmother's worry about a neighbor's child is not relevant to his findings.",
      "Normal TORCH screening removes one cause but is not the main reason to reassure.",
    ],
    take: "Stable small head + normal child + small parental heads: benign; monitor.",
  },
  {
    c: "tethered-vs-uti", topic: "Tethered cord", page: 888, kind: "diagnosis",
    stem: "An 11-year-old girl who has just had a growth spurt has had 3 urinary tract infections in 8 months, each treated with antibiotics. She has started wetting herself during the day again after being dry since age 4. She also has low back pain that is worse when she bends to tie her shoes and pain shooting into both buttocks. Her mother notes that her right foot has developed a higher arch and her toes curl. Over the lower lumbar spine there is a 1-cm dimple more than 2.5 cm above the anus, with a small tuft of hair. Ankle reflexes are reduced and there is mild weakness of right foot eversion. Urinalysis today is normal.\nRenal ultrasound: mild bladder wall thickening; normal kidneys.",
    options: ["Tethered cord syndrome", "Recurrent cystitis with voiding dysfunction", "Charcot-Marie-Tooth disease", "Lumbar disc herniation", "Spondylolisthesis"],
    why: [
      "Voiding dysfunction would be considered with normal neurologic findings and no skin marker.",
      "Charcot-Marie-Tooth would cause symmetric distal weakness and pes cavus without bladder symptoms or a lumbar skin lesion.",
      "Disc herniation would be unusual at 11 and would not explain the skin marker or bladder failure.",
      "Spondylolisthesis would cause back pain with hamstring tightness in athletes, with a palpable step-off.",
    ],
    near: 1,
    closest: "Recurrent UTIs and daytime wetting look like simple voiding dysfunction. But new incontinence with LMN signs, a progressive pes cavus, back pain worse with bending during a growth spurt and a lumbar dimple with a hair tuft point to a tethered cord stretched by growth. MRI of the spine is needed, with surgical detethering if symptomatic.",
    steps: [
      "A lumbosacral dimple high above the anus with a hair tuft marks closed spinal dysraphism.",
      "Growth stretches the tethered cord.",
      "Back pain worse with bending, LMN leg signs, pes cavus and bladder dysfunction follow.",
      "MRI of the spine and surgical detethering.",
    ],
    reason: "Closed spinal dysraphism (spina bifida occulta) with cutaneous lumbosacral anomalies can cause tethered cord syndrome: back pain exacerbated by bending, LMN signs in the legs, foot deformities such as pes cavus and bladder dysfunction with recurrent UTIs. Management is MRI of the spine and surgical detethering if symptomatic.",
    clue: "Lumbar dimple with hair tuft, new incontinence, LMN signs and pes cavus during a growth spurt.",
    noise: [
      "Repeated UTIs draw attention to infection rather than the neurogenic bladder causing them.",
      "Bladder wall thickening reflects neurogenic dysfunction, not primary cystitis.",
    ],
    take: "Skin marker + new incontinence + pes cavus: tethered cord; MRI spine.",
  },
];
