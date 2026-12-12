'use strict';

// Inner Circle · Challenge · Neurology · Ear (notes pp. 921-933).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "moe-lower-cranial-nerves", topic: "Necrotizing otitis externa", page: 923, kind: "diagnosis",
    stem: "A 71-year-old man comes to the clinic because of hoarseness and difficulty swallowing for 1 week. For the past month he has had a deep, boring pain in his right ear that keeps him awake at night and is worse when he chews. Five weeks ago his ear was irrigated in a pharmacy to remove wax. He has used ciprofloxacin ear drops for 3 weeks without relief.\nHe has type 2 diabetes with a hemoglobin A1c of 10.2%. He smoked for 30 years and quit 10 years ago.\nTemperature is 37.6 C.\nThe right ear canal is swollen, with purulent discharge and red granulation tissue on its floor. The tympanic membrane is partly obscured.\nThe right vocal cord is weak on laryngoscopy and the gag reflex is reduced on the right. There are no vesicles.\nESR: 102 mm/h.",
    options: ["Skull base osteomyelitis from Pseudomonas", "Nasopharyngeal carcinoma", "Ramsay Hunt syndrome", "Uncomplicated otitis externa", "Cholesteatoma eroding the ossicles"],
    why: [
      "Nasopharyngeal carcinoma would be considered if a mass caused a one-sided effusion; biopsy helps if the canal tissue looks atypical.",
      "Ramsay Hunt would fit if vesicles on the ear came with facial palsy.",
      "Simple otitis externa typically responds to drops within days and does not cause cranial neuropathies.",
      "Cholesteatoma causes painless discharge with skin debris behind the drum.",
    ],
    near: 1,
    closest: "Hoarseness, dysphagia and a smoking history make a head and neck cancer tempting. But severe night pain, failure of topical drops, granulation tissue in the canal, recent irrigation, poorly controlled diabetes and an ESR over 100 fit necrotizing otitis externa spreading to the skull base and involving CN IX and X.",
    steps: [
      "Elderly diabetic with severe ear pain worse at night and with chewing.",
      "Recent aural irrigation and failure of topical therapy.",
      "Granulation tissue in the canal and a very high ESR.",
      "New CN IX and X deficits mean the infection has reached the skull base.",
    ],
    reason: "Necrotizing (malignant) otitis externa is a life-threatening Pseudomonas infection of the ear canal extending to the skull base. Risk factors are age over 60, diabetes and aural irrigation. Lower cranial nerve deficits mark spread. CT shows bone destruction and treatment is IV antipseudomonal antibiotics with or without debridement.",
    clue: "Diabetic, night ear pain, granulation tissue and CN IX/X palsies.",
    noise: [
      "The past smoking history points toward cancer but does not explain the canal findings.",
      "The low-grade temperature is nonspecific.",
    ],
    take: "Diabetic with ear granulation tissue + lower cranial nerve palsies = necrotizing otitis externa.",
  },
  {
    c: "central-vertigo-normal-thrust", topic: "Central vertigo", page: 930, kind: "interpretation",
    stem: "A 47-year-old man comes to the emergency department with constant spinning vertigo, nausea and vomiting that began 6 hours ago while he was turning to reverse his car. He also notes a dull ache in the back of his neck that started yesterday after a vigorous neck adjustment by a chiropractor.\nHe has no hearing loss or tinnitus and no headache before today. He has no history of migraine.\nBlood pressure is 152/88 mm Hg. He is alert.\nHe has left-beating nystagmus on left gaze and right-beating nystagmus on right gaze, which does not lessen when he fixes on a target. Rapid head turns to either side show normal fixation with no corrective saccade.\nHe cannot stand without support. Speech, facial sensation and limb strength are normal.",
    options: ["The findings point to a central cause", "A normal head thrust confirms vestibular neuritis", "The findings fit benign paroxysmal positional vertigo", "Neck pain makes this musculoskeletal dizziness", "The absence of hearing loss excludes a stroke"],
    why: [
      "Vestibular neuritis would give an abnormal head thrust test with a corrective saccade toward the affected side.",
      "BPPV causes brief episodes triggered by head position, not constant vertigo for hours.",
      "Musculoskeletal neck pain would not produce direction-changing nystagmus.",
      "Hearing is often preserved in cerebellar strokes, so its absence does not help.",
    ],
    near: 1,
    closest: "A normal head thrust can look reassuring. In acute constant vertigo it is the opposite: peripheral lesions make the head thrust abnormal. A normal head thrust, direction-changing nystagmus not suppressed by fixation and inability to stand mean a central lesion. Here that is likely a posterior circulation stroke from vertebral dissection after neck manipulation, which needs MRI.",
    steps: [
      "Acute, constant vertigo for hours with vomiting.",
      "Normal head thrust test, which argues against a peripheral cause.",
      "Direction-changing nystagmus not inhibited by fixation, and severe postural instability.",
      "Neck pain after manipulation suggests vertebral artery dissection.",
    ],
    reason: "Peripheral vertigo has nystagmus that is inhibited by fixation, never changes direction and comes with an abnormal head thrust. Central vertigo (eg, cerebellar stroke) has nystagmus of any trajectory not inhibited by fixation, severe postural instability and often other CNS signs.",
    clue: "Normal head thrust, direction-changing nystagmus, cannot stand.",
    noise: [
      "Turning to reverse the car sounds positional but the vertigo is constant.",
      "Normal speech and limbs do not exclude a cerebellar stroke.",
    ],
    take: "Acute vertigo + normal head thrust = think central.",
  },
  {
    c: "recurrent-aom-tubes", topic: "Recurrent acute otitis media", page: 925, kind: "escalation",
    stem: "A 20-month-old girl is brought to the clinic for her fourth episode of acute otitis media in the past 5 months. Each previous episode was treated with high-dose amoxicillin or amoxicillin-clavulanate and resolved. She attends day care 5 days a week and her father smokes outdoors.\nShe was born at term, is fully immunized including pneumococcal vaccine, and has no drug allergies. Her parents say she says only a few single words.\nTemperature is 38.9 C. The right tympanic membrane is red and bulging. The left has a dull effusion without redness.\nShe has no postauricular swelling and the auricles are not displaced.\nHer mother asks what else can be done to stop the infections.",
    options: ["Treat this episode and refer for tympanostomy tubes", "Treat this episode and add daily prophylactic amoxicillin", "Treat this episode and observe for further episodes", "Order CT of the temporal bones", "Admit for intravenous antibiotics"],
    why: [
      "Long-term antibiotic prophylaxis is no longer recommended because it promotes resistance.",
      "Watchful waiting would be appropriate for fewer than three episodes in 6 months.",
      "CT is used when mastoiditis is suspected from postauricular swelling.",
      "Admission is reserved for complications or a child who cannot take oral therapy.",
    ],
    near: 1,
    closest: "Prophylactic antibiotics were once used for recurrent otitis media and seem logical. They are no longer recommended. More than 3 episodes in 6 months meets the threshold for tympanostomy tubes, and her limited speech with a persistent effusion adds urgency.",
    steps: [
      "Four episodes of acute otitis media in 5 months.",
      "Threshold for tubes: more than 3 episodes in 6 months, or more than 4 in 12.",
      "Treat the current episode, then refer for tympanostomy tubes.",
      "A persistent effusion with speech delay strengthens the case.",
    ],
    reason: "Myringotomy with tympanostomy tube placement should be considered in children with more than 3 episodes of acute otitis media in 6 months or more than 4 in 12 months. Chronic effusion is associated with speech delay and hearing loss.",
    clue: "Fourth episode in 5 months with speech delay.",
    noise: [
      "Day care and smoke exposure are risk factors but do not change the step.",
      "Immunization status does not affect the decision.",
    ],
    take: "More than 3 AOM in 6 months (or 4 in 12): tympanostomy tubes.",
  },
  {
    c: "hearing-before-autism", topic: "Hearing loss in children", page: 929, kind: "next-step",
    stem: "A 3-year-old boy is brought to the clinic because his preschool teacher is worried about autism. He has only about 20 words, rarely responds when his name is called, plays alone and has tantrums when he cannot make himself understood. He does make eye contact with his parents and points to show them toys.\nHe had at least six ear infections between ages 1 and 2, all treated with oral antibiotics. His newborn hearing screen was passed. There is no family history of developmental disorders.\nHe was born at term after an uncomplicated pregnancy.\nHe is well today. Both tympanic membranes are dull and retracted with poor mobility on pneumatic otoscopy, without redness or bulging.\nGrowth and the rest of the examination are normal.",
    options: ["Formal audiologic testing", "Referral for an autism diagnostic evaluation", "Speech therapy referral alone", "MRI of the brain", "Reassure; boys often speak later"],
    why: [
      "An autism evaluation would be appropriate once hearing loss has been excluded.",
      "Speech therapy would help, but only after the cause of the delay is known.",
      "Brain imaging is used if focal neurologic signs or regression were present.",
      "Reassurance would be acceptable only for a mild delay with normal hearing.",
    ],
    near: 1,
    closest: "Poor response to his name and limited speech make autism tempting, and the teacher has raised it. But repeated ear infections and bilateral effusions can cause conductive hearing loss that mimics social and language disorders. A passed newborn screen does not exclude loss acquired later. Hearing is tested first.",
    steps: [
      "Speech delay and poor response to his name.",
      "Many ear infections and bilateral effusions now.",
      "Conductive hearing loss can mimic pervasive and behavioral disorders.",
      "Hearing tests should be done in all children with social or language deficits.",
    ],
    reason: "Repeated ear infections can cause conductive hearing loss, which may be confused with pervasive and behavioral disorders of childhood. Hearing should be tested routinely in every child with social or language deficits.",
    clue: "Speech delay with repeated ear infections and bilateral effusions.",
    noise: [
      "The passed newborn hearing screen is reassuring only for congenital loss.",
      "Pointing and eye contact argue somewhat against autism.",
    ],
    take: "Language or social delay: test hearing first.",
  },
];
