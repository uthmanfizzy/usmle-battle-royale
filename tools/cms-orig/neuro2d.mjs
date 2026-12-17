// Neurology CMS-Style Form 2, part D (2026-12-17 quality pass): items rewritten in
// place (same key and id, rev: 2). First versions: tools/cms-orig/archive/neuroX2-v1.js.
export default [
  {
    key: 'cauda-equina', rev: 2, topic: 'Spine / Low back pain red flags', kind: 'ix',
    stem: `A 39-year-old warehouse worker comes to the emergency department because of worsening low back pain 4 days after lifting a heavy box. The pain now {{radiates down the backs of both legs||Bilateral sciatica is an early warning of a large central disc that can progress to cauda equina syndrome.}}. Yesterday an urgent care physician prescribed oxycodone and cyclobenzaprine. He says it has felt "different" to wipe after a bowel movement since this morning, but he is urinating normally and has had no incontinence. He has hypertension treated with amlodipine and a history of anxiety. Temperature is 37.0C. Straight-leg raising is positive at 40 degrees on both sides. Ankle reflexes are reduced bilaterally, and strength is normal. Pinprick sensation over the perineum is {{subjectively altered on the left, though he can distinguish sharp from dull||A subjective change in saddle sensation counts as a red flag even when testing looks normal.}}. Anal tone is normal. A bladder scan after voiding shows a residual volume of 80 mL. He asks to go home with his medications.`,
    ask: 'Which of the following is the most appropriate next step?',
    right: ['Emergency MRI of the lumbar spine', `Bilateral sciatica with any change in saddle sensation is suspected incomplete cauda equina syndrome.\nEmergency MRI identifies compression before retention develops, when surgery preserves bladder function best.`],
    wrong: [
      ['Outpatient MRI if not better in 6 weeks', `This is the plan for ordinary sciatica; bilateral symptoms with a saddle change cannot wait.`, `For unilateral sciatica without red flags.`],
      ['Discharge with the current medications', `Opioids and muscle relaxants can mask retention and delay recognition of a progressing cauda equina syndrome.`, `For acute low back pain with unilateral radiation and no neurologic red flags, ideally with NSAIDs rather than opioids.`],
      ['Plain radiographs of the lumbar spine', `Radiographs do not show discs or nerve roots.`, `When a fracture is suspected after significant trauma or in osteoporosis.`],
      ['Epidural glucocorticoid injection', `An injection does not exclude or treat compression and delays diagnosis.`, `For persistent unilateral radicular pain from a disc after imaging, without red flags.`],
    ],
    explain: [
      `Normal voiding, normal anal tone and a low residual are reassuring, but they describe incomplete cauda equina syndrome, the stage when surgery achieves the best results.`,
      `**Key findings:** bilateral sciatica, new subjective saddle change, reduced ankle reflexes bilaterally, residual 80 mL, opioid and muscle relaxant prescribed.`,
      `If MRI shows a large central disc compressing the roots, urgent decompression follows.`,
    ],
    concept: 'Suspected incomplete cauda equina syndrome (bilateral sciatica or any saddle change) needs emergency MRI before retention develops.',
    takeaway: 'Bilateral sciatica or any new saddle change: emergency MRI, even with normal voiding. Waiting for retention means waiting for a worse outcome.',
  },
  {
    key: 'pres', rev: 2, topic: 'Vascular / Posterior reversible encephalopathy', kind: 'mgmt',
    stem: `A 52-year-old woman is in the hospital 5 weeks after a liver transplant for primary biliary cholangitis. This morning she reported blurred vision, and 1 hour later she had a generalized tonic-clonic seizure that stopped after one dose of lorazepam. She takes {{tacrolimus||Calcineurin inhibitors cause posterior reversible encephalopathy even without severe hypertension.}}, mycophenolate mofetil, prednisone, and trimethoprim-sulfamethoxazole. Her tacrolimus trough concentration was {{high yesterday, after the dose was increased for mild rejection||A high level of the drug is the trigger to address.}}. Temperature is 37.1C, and blood pressure is {{146/88 mm Hg||Only modestly raised: lowering pressure further is not the main fix.}}. She is drowsy but oriented, and she cannot count fingers in either lower visual field. There is no other focal deficit. Serum magnesium concentration is 1.3 mg/dL, and sodium concentration is 136 mEq/L. MRI of the brain shows symmetric T2 and FLAIR hyperintensity in the parietal and occipital white matter without restricted diffusion. Cerebrospinal fluid is not obtained.`,
    ask: 'In addition to magnesium replacement, which of the following is the most appropriate next step in management?',
    right: ['Switch tacrolimus to another immunosuppressant', `Calcineurin inhibitor toxicity is the cause, and her blood pressure is only modestly raised.\nRemoving or switching the drug under transplant guidance (for example converting to cyclosporine, or lowering tacrolimus with everolimus after day 30) lets the edema resolve.`],
    wrong: [
      ['Intravenous nicardipine to normal blood pressure', `Blood pressure control helps when it is high, but here the drug is the cause and her pressure is only modestly raised.`, `In posterior reversible encephalopathy with severe hypertension, lowering pressure by about 20-25% in the first hours.`],
      ['Increase mycophenolate and continue tacrolimus', `Continuing the trigger keeps the encephalopathy going.`, `For rejection in a patient without drug toxicity.`],
      ['Intravenous methylprednisolone pulse', `Steroids do not treat posterior reversible encephalopathy and are not indicated without biopsy-proven rejection.`, `For acute cellular rejection confirmed by biopsy.`],
      ['Intravenous acyclovir', `The imaging is symmetric posterior vasogenic edema, not the temporal pattern of viral encephalitis, and she is afebrile.`, `In a transplant patient with fever, encephalopathy and temporal lobe changes while HSV PCR is pending.`],
    ],
    explain: [
      `Visual loss, seizure and symmetric posterior edema in a patient on tacrolimus with a high level is posterior reversible encephalopathy. Blood pressure is only one possible trigger and not the main one here.`,
      `**Key findings:** recent dose increase with high tacrolimus level, modest blood pressure, low magnesium, posterior vasogenic edema without restricted diffusion.`,
      `Low magnesium lowers the seizure threshold and worsens calcineurin inhibitor neurotoxicity. Most patients recover fully when the trigger is removed.`,
    ],
    concept: 'Posterior reversible encephalopathy from a calcineurin inhibitor is treated by stopping or switching the drug and correcting magnesium.',
    takeaway: 'PRES on tacrolimus or cyclosporine with only modest hypertension: remove the drug (with the transplant team) and replace magnesium.',
  },
  {
    key: 'csm', rev: 2, topic: 'Spine / Cervical myelopathy', kind: 'mgmt',
    stem: `A 63-year-old retired mail carrier comes to the physician because of 10 months of clumsy hands and unsteady walking. He drops coins, cannot button his shirt quickly, and needs to hold the rail on stairs. He has had neck stiffness for years. He has type 2 diabetes mellitus with a hemoglobin A1c of 7.1% and mild peripheral neuropathy diagnosed 3 years ago; his podiatrist attributed his imbalance to it. He takes metformin and atorvastatin. Grip strength is 4/5 bilaterally, with {{wasting of the intrinsic hand muscles||Lower motor neuron signs at the level of compression with upper motor neuron signs below it point to a cervical cord lesion.}}. Biceps reflexes are decreased, and triceps, knee, and ankle reflexes are brisk; {{a Hoffmann sign is present bilaterally||Brisk reflexes and Hoffmann signs are not explained by diabetic neuropathy, which reduces reflexes.}}. Vibration sense is decreased at the toes. His modified Japanese Orthopaedic Association score is 12 of 18 (moderate myelopathy). MRI of the cervical spine shows multilevel spondylosis with cord compression from C4 to C6 and an intramedullary T2 hyperintensity at C5. Serum B12 and copper concentrations are within the reference ranges.`,
    ask: 'Which of the following is the most appropriate next step in management?',
    right: ['Surgical decompression', `Moderate degenerative cervical myelopathy that is progressing should be decompressed.\nSurgery halts progression and often improves function; waiting risks permanent loss.`],
    wrong: [
      ['Soft cervical collar and physical therapy', `Nonoperative care is an option only for mild, stable myelopathy, and his is moderate and worsening.`, `For mild myelopathy (mJOA 15-17) without progression, with close follow-up.`],
      ['Cervical epidural glucocorticoid injection', `Injections can help radicular pain but do not relieve cord compression.`, `For cervical radiculopathy without myelopathy that fails conservative care.`],
      ['Gabapentin', `Gabapentin may ease neuropathic pain, but he has no pain to treat, and it will not stop myelopathy.`, `For painful diabetic neuropathy.`],
      ['Nerve conduction studies', `His diabetic neuropathy is real but cannot explain upper motor neuron signs; testing delays treatment of the cord.`, `If neuropathy or entrapment were the only suspected cause of hand symptoms.`],
    ],
    explain: [
      `The neuropathy explains reduced vibration at the toes but not brisk reflexes, Hoffmann signs and hand wasting. The cervical cord is the main problem.`,
      `**Key findings:** progressive hand clumsiness and gait imbalance, inverted reflex pattern (low biceps, brisk triceps and legs), Hoffmann signs, cord compression with signal change, normal B12 and copper.`,
      `Moderate (mJOA 12-14) and severe (below 12) myelopathy are treated surgically.`,
    ],
    concept: 'Moderate or progressive degenerative cervical myelopathy is treated with surgical decompression.',
    takeaway: 'Clumsy hands, Hoffmann signs and a cervical cord compression with moderate disability: decompress. A coexisting neuropathy is not the explanation.',
  },
  {
    key: 'pancoast', rev: 2, topic: 'Peripheral nerves / Hand weakness', kind: 'dx',
    stem: `A 61-year-old man comes to the physician because of a 3-month history of aching pain in his right shoulder and weakness of his right hand. He has smoked 45 pack-years. He has type 2 diabetes mellitus and leans on his elbows at his desk job. Pupils are equal and reactive, and there is no ptosis. There is wasting of the right first dorsal interosseous muscle and of the {{thenar eminence||The thenar muscles are median-innervated (T1); their wasting argues against an ulnar lesion.}}. Finger abduction, thumb abduction, and finger flexion at the distal joints of the fourth and fifth digits are weak on the right. Sensation to pinprick is decreased over the fourth and fifth digits and {{the medial forearm up to the elbow||The medial forearm is supplied by the medial antebrachial cutaneous nerve, which arises directly from the plexus and is spared in ulnar neuropathy.}}. Tinel sign over the ulnar nerve at the elbow is positive on both sides.`,
    ask: 'Which of the following is the most likely site of the lesion?',
    right: ['Lower trunk of the brachial plexus', `C8 and T1 fibers together: ulnar- and median-innervated hand muscles, and sensory loss reaching the medial forearm.\nIn a heavy smoker with shoulder pain, an apical lung tumor must be excluded.`],
    wrong: [
      ['Ulnar nerve at the elbow', `An ulnar lesion spares the thenar muscles (median) and the medial forearm (medial antebrachial cutaneous nerve). A bilateral Tinel sign is common in healthy people.`, `With weakness confined to ulnar muscles and sensory loss in the ring and little fingers that stops at the wrist.`],
      ['Ulnar nerve at the wrist', `Lesions at the wrist spare the deep finger flexors and the dorsal hand and forearm.`, `In a cyclist with intrinsic hand weakness, preserved deep finger flexion and sparing of dorsal hand sensation.`],
      ['Median nerve at the wrist', `Carpal tunnel affects the thumb, index and middle fingers and spares the first dorsal interosseous.`, `With thenar wasting, nocturnal tingling in the thumb, index and middle fingers, and preserved finger abduction.`],
      ['Posterior cord of the brachial plexus', `The posterior cord supplies wrist and finger extensors and the deltoid, not the hand intrinsics.`, `With weakness of shoulder abduction, elbow, wrist and finger extension (axillary and radial territories).`],
    ],
    explain: [
      `Diabetes, elbow leaning and a bilateral Tinel sign all point toward the ulnar nerve; the thenar wasting and medial forearm numbness do not.`,
      `**Key findings:** both ulnar and median intrinsic hand muscles weak, medial forearm sensory loss, shoulder pain in a heavy smoker.`,
      `Chest imaging (including the apex) is next. Horner syndrome is absent in many patients with an apical tumor early on.`,
    ],
    concept: 'Lower trunk (C8-T1) lesions affect median and ulnar hand muscles and medial forearm sensation; ulnar lesions spare both.',
    takeaway: 'Hand weakness that includes the thenar muscles plus medial forearm numbness is not ulnar neuropathy: think lower trunk, and image the lung apex in a smoker.',
  },
  {
    key: 'sma', rev: 2, topic: 'Pediatrics / Newborn screening', kind: 'mgmt',
    stem: `A 9-day-old girl is brought to the physician after her newborn screening result showed {{absence of both copies of exon 7 of SMN1||Homozygous SMN1 deletion is the cause in about 95% of spinal muscular atrophy.}}. Confirmatory testing shows the deletion and {{two copies of SMN2||Two SMN2 copies predict the severe infantile form (type 1) if untreated.}}. She was born at term after an uncomplicated pregnancy and is breastfeeding well. Her parents are healthy first cousins. She moves all extremities against gravity, has a strong cry and suck, and has normal tone. Deep tendon reflexes are 1+ and symmetric. There are no tongue fasciculations. The parents ask whether treatment can wait until she shows signs of weakness.`,
    ask: 'Which of the following is the most appropriate next step in management?',
    right: ['Begin SMN-targeted therapy now', `Motor neurons are lost rapidly, and outcomes are far better when therapy (gene replacement, nusinersen or risdiplam) begins before symptoms.\nWith two SMN2 copies, treatment should start as soon as possible.`],
    wrong: [
      ['Begin therapy when weakness appears', `Once weakness appears, many motor neurons are already lost and recovery is limited.`, `For an infant with five or more SMN2 copies, where close monitoring before treatment is acceptable.`],
      ['Electromyography', `The genetic result is diagnostic; EMG adds nothing and delays treatment.`, `In a weak infant when genetic testing for spinal muscular atrophy is negative.`],
      ['Muscle biopsy', `A biopsy is unnecessary once the genetic diagnosis is confirmed.`, `In suspected congenital myopathy or muscular dystrophy without a genetic diagnosis.`],
      ['Repeat genetic testing at 6 months', `The diagnosis is already confirmed; repeating it only delays treatment.`, `If the first result were indeterminate or a sample error were suspected.`],
    ],
    explain: [
      `Newborn screening exists for exactly this reason: in spinal muscular atrophy, treating before symptoms produces near-normal motor milestones in many children.`,
      `**Key findings:** homozygous SMN1 deletion confirmed, two SMN2 copies, normal examination at 9 days.`,
      `The choice among gene therapy, nusinersen and risdiplam is individualized; the urgent decision is to start.`,
    ],
    concept: 'Spinal muscular atrophy found on newborn screening should be treated before symptoms appear.',
    takeaway: 'SMA on newborn screening with 2 (or 3) SMN2 copies: start SMN-targeted therapy now; do not wait for weakness.',
  },
];
