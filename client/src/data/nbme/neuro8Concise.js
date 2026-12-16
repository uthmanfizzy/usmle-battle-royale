import original from './neuro8.js';
import { conciseOf } from './concise.js';

// Neurology CMS Form 8 · Concise. Key, choices, labs, images and question IDs
// are the full form's (see concise.js).
const concise = {
  'cms-neuro8-1': {
    stem: "A 72-year-old woman has a year of right arm stiffness, a soft voice and {{a right resting tremor with little spontaneous movement||Asymmetric rest tremor and bradykinesia.}}.",
    explain: ["Asymmetric rest tremor, rigidity, bradykinesia and hypophonia are Parkinson disease. Dysphagia and apathy are common nonmotor features. The nevus is a distractor."],
    takeaway: "Parkinson disease usually starts on one side.",
  },
  'cms-neuro8-2': {
    stem: "A 58-year-old man has ptosis, diplopia and {{swallowing and arm weakness that worsen as he uses them||Fatigable weakness.}}.",
    explain: ["Myasthenia gravis causes fatigable ocular, bulbar and limb weakness from antibodies to postsynaptic acetylcholine receptors. Symptoms are worst late in the day."],
    takeaway: "Watch for myasthenic crisis: check vital capacity with bulbar weakness.",
  },
  'cms-neuro8-3': {
    stem: "A man with {{untreated severe obstructive sleep apnea||Chronic hypoxic vasoconstriction in the lungs.}} has edema, dyspnea and exertional syncope with normal coronaries.",
    explain: ["Long-standing OSA causes hypoxic pulmonary vasoconstriction and pulmonary hypertension, leading to right heart failure with edema and exertional syncope."],
    takeaway: "Exertional syncope in pulmonary hypertension signals severe disease.",
  },
  'cms-neuro8-4': {
    stem: "A 32-year-old woman has new {{spells of lip smacking and fumbling with impaired awareness||Focal impaired-awareness seizures.}} and an epileptiform EEG.",
    explain: ["New focal seizures in an adult call for brain MRI to look for a structural cause such as mesial temporal sclerosis or a tumor."],
    takeaway: "Every new-onset focal epilepsy in adults needs an MRI.",
  },
  'cms-neuro8-5': {
    stem: "A 21-year-old with delayed puberty, hypothyroid symptoms and {{bitemporal field loss has a calcified cystic suprasellar mass||Calcified cyst above the sella.}}.",
    explain: ["Craniopharyngioma arises from Rathke pouch remnants, is often calcified and cystic, and causes hypopituitarism, visual field loss and hydrocephalus."],
    takeaway: "Calcified suprasellar cyst in a child or young adult: craniopharyngioma.",
  },
  'cms-neuro8-6': {
    stem: "A woman has meningitis with {{a purpuric rash and gram-negative diplococci||Neisseria meningitidis.}}. She lives with two daughters.",
    explain: ["Close contacts of meningococcal disease need chemoprophylaxis with rifampin, ciprofloxacin or ceftriaxone."],
    takeaway: "Prophylaxis is for household and intimate contacts, not all staff.",
  },
  'cms-neuro8-7': {
    stem: "A man who {{injects cocaine||IV drug use seeds the spine.}} has severe localized back pain, high ESR and CRP and an abnormal disc on MRI.",
    explain: ["Vertebral osteomyelitis and discitis in people who inject drugs is usually S. aureus. Treat with prolonged IV antibiotics after cultures."],
    takeaway: "Back pain plus fever or IV drug use: MRI and blood cultures.",
  },
  'cms-neuro8-8': {
    stem: "A 77-year-old woman has a year of {{trouble forming new memories||Short-term recall loss with intact daily function.}} and disorientation to time and place.",
    explain: ["Early Alzheimer disease targets the hippocampus and entorhinal cortex, impairing formation of new episodic memories."],
    takeaway: "Hippocampal atrophy is an early MRI sign of Alzheimer disease.",
  },
  'cms-neuro8-9': {
    stem: "A man with type 1 diabetes has {{3 weeks of fever, night sweats and focal T10 tenderness||Spinal infection.}}, with rising insulin needs.",
    explain: ["Fever, focal spinal tenderness and diabetes suggest a bacterial spinal abscess or osteomyelitis, usually S. aureus. Get an urgent MRI."],
    takeaway: "Classic triad: fever, back pain, neurologic deficit (often late).",
  },
  'cms-neuro8-10': {
    stem: "A 16-year-old has a {{smooth, transilluminating wrist lump||A fluid-filled cyst.}} that is sore from resting his wrists on a keyboard.",
    explain: ["A ganglion cyst is benign, often transilluminates and needs no tests. Many resolve on their own."],
    takeaway: "Aspirate or excise ganglion cysts only if they hurt or limit function.",
  },
  'cms-neuro8-11': {
    stem: "An alert 8-month-old loses milestones with {{tongue fasciculations, hypotonia and absent reflexes||Lower motor neuron signs.}}.",
    explain: ["Spinal muscular atrophy degenerates anterior horn cells, causing hypotonia, areflexia and tongue fasciculations with normal alertness."],
    takeaway: "SMN1 deletion; nusinersen and gene therapy now exist.",
  },
  'cms-neuro8-12': {
    stem: "A 25-year-old has {{a shaking episode right after her boyfriend says he is leaving||Emotional trigger.}}, with normal MRI and EEG.",
    explain: ["Functional seizures (conversion disorder) are often triggered by stress, without the features or EEG findings of epilepsy."],
    takeaway: "Confirm with video EEG of a typical event.",
  },
  'cms-neuro8-13': {
    stem: "A 57-year-old woman has {{episodic vertigo with low-frequency hearing loss, tinnitus and ear fullness||The Ménière tetrad.}} on the left.",
    explain: ["Ménière disease is endolymphatic hydrops. Salt restriction and diuretics such as hydrochlorothiazide reduce attacks."],
    takeaway: "Episodes last hours, unlike seconds in BPPV.",
  },
  'cms-neuro8-14': {
    stem: "A boy with {{hemophilia A||Higher bleeding risk after trauma.}} has headaches and papilledema 2 weeks after a fall, though his first CT was normal.",
    explain: ["Delayed subdural hematoma is a risk in bleeding disorders. A normal initial CT does not exclude later bleeding from torn bridging veins."],
    takeaway: "Give factor replacement after head trauma in hemophilia.",
  },
  'cms-neuro8-15': {
    stem: "A 77-year-old woman has back pain {{worse with standing or walking, relieved by bending forward||Positional relief.}}, with absent leg reflexes.",
    explain: ["Lumbar spinal stenosis causes neurogenic claudication relieved by flexion. MRI confirms the narrowing."],
    takeaway: "Surgery is considered for disabling symptoms.",
  },
  'cms-neuro8-16': {
    stem: "A woman on {{isoniazid||Depletes pyridoxine.}} has paresthesias, cheilosis and glossitis.",
    explain: ["Isoniazid causes vitamin B6 deficiency with peripheral neuropathy, glossitis and cheilitis. Renal failure raises the risk."],
    takeaway: "Give pyridoxine with isoniazid.",
  },
  'cms-neuro8-17': {
    stem: "A 32-year-old woman has {{painful left vision loss with a central scotoma and afferent pupillary defect||Optic neuritis.}}.",
    explain: ["IV methylprednisolone speeds recovery of optic neuritis. Oral prednisone alone is avoided because it may increase recurrence."],
    takeaway: "Order brain MRI to assess MS risk.",
  },
  'cms-neuro8-18': {
    stem: "A woman has {{night-time hand numbness relieved by shaking||The flick sign.}}.",
    explain: ["Nocturnal paresthesias relieved by shaking the hands are classic for carpal tunnel syndrome, median nerve compression at the wrist."],
    takeaway: "Splints first; surgery for weakness or failure.",
  },
  'cms-neuro8-19': {
    stem: "A man who {{sleeps on park grass||Exposure to sprayed pesticides.}} has vomiting, diarrhea, sweating, wheezing, miosis and weakness.",
    explain: ["Organophosphates inhibit acetylcholinesterase, causing muscarinic (SLUDGE, bronchorrhea, miosis) and nicotinic (weakness) effects. Give atropine and pralidoxime."],
    takeaway: "Pralidoxime works before the enzyme ages.",
  },
  'cms-neuro8-20': {
    stem: "A 12-year-old has a seizure with {{facial angiofibromas, an ash-leaf spot and kidney masses||Tuberous sclerosis findings.}}.",
    explain: ["Tuberous sclerosis causes cortical tubers and subependymal nodules. Head imaging is the next step; renal angiomyolipomas cause flank masses."],
    takeaway: "Screen TSC with brain and kidney imaging and an echocardiogram.",
  },
  'cms-neuro8-21': {
    stem: "A man with diabetes and hypertension has {{stepwise confusion, focal weakness and periventricular hypodensities||Multiple small infarcts.}}.",
    explain: ["Vascular dementia comes from cumulative infarcts, producing stepwise decline with focal signs. Control vascular risk factors."],
    takeaway: "Focal signs plus dementia: think vascular.",
  },
  'cms-neuro8-22': {
    stem: "A {{forest logging supervisor||Tick exposure.}} has fever, meningismus and a left facial palsy.",
    explain: ["Lyme neuroborreliosis causes lymphocytic meningitis and facial palsy, sometimes bilateral. Serum Lyme antibodies support the diagnosis."],
    takeaway: "Treat neuroborreliosis with doxycycline or ceftriaxone.",
  },
  'cms-neuro8-23': {
    stem: "After diving, a man was {{briefly unconscious, then amnestic and vomiting, recovering within hours||Transient dysfunction with normal exam.}}.",
    explain: ["Concussion causes temporary confusion, amnesia and headache with a normal neurologic exam. Symptoms improve over hours to days."],
    takeaway: "Image only with red flags (Canadian CT head rule).",
  },
  'cms-neuro8-24': {
    stem: "A man with {{atrial fibrillation on digoxin only||Rate control without anticoagulation.}} wakes with aphasia and right hemiparesis.",
    explain: ["Atrial fibrillation without anticoagulation causes cardioembolic stroke. Anticoagulation would have prevented it."],
    takeaway: "Rate control does not prevent stroke; anticoagulation does.",
  },
  'cms-neuro8-25': {
    stem: "A heavy smoker has proximal leg weakness that {{briefly improves with walking, with reflexes that increase on repeat testing||Facilitation.}}, dry mouth and erectile dysfunction.",
    explain: ["Lambert-Eaton syndrome has proximal weakness, autonomic symptoms and reflexes that improve with exercise, often with small cell lung cancer."],
    takeaway: "Antibodies to presynaptic voltage-gated calcium channels.",
  },
  'cms-neuro8-26': {
    stem: "A healthy 4-year-old {{sleepwalks an hour after falling asleep||Early-night NREM parasomnia.}} without harm.",
    explain: ["Sleepwalking is a common NREM parasomnia in children and usually outgrown. Reassure and keep the home safe."],
    takeaway: "NREM parasomnias occur in the first third of the night.",
  },
  'cms-neuro8-27': {
    stem: "A 37-year-old woman has {{relapsing arm numbness, Lhermitte sign and worsening after a hot shower||Demyelination.}}.",
    explain: ["Separate episodes, Lhermitte sign and Uhthoff phenomenon suggest multiple sclerosis, which demyelinates CNS axons including the spinal cord."],
    takeaway: "Heat transiently worsens conduction in demyelinated axons.",
  },
  'cms-neuro8-28': {
    stem: "A care assistant has {{low back pain with spasm after lifting and a normal neurologic exam||No red flags.}}.",
    explain: ["Subacute mechanical back pain without red flags is treated with physical therapy and activity. Imaging and stronger opioids add little."],
    takeaway: "Avoid opioids for nonspecific back pain.",
  },
  'cms-neuro8-29': {
    stem: "A 16-year-old has {{5–10 minutes of right visual field loss, then headache and vomiting||Visual aura.}}.",
    explain: ["A migraine aura in the right visual field begins in the left occipital cortex as spreading depolarization."],
    takeaway: "Aura evolves over minutes; a TIA comes on suddenly.",
  },
  'cms-neuro8-30': {
    stem: "A 62-year-old woman has morning headaches, {{a left homonymous hemianopia and papilledema||A right occipital mass with raised pressure.}}. MRI is shown.",
    explain: ["The MRI shows a dural-based, uniformly enhancing extra-axial mass, typical of meningioma."],
    takeaway: "Meningiomas compress rather than invade the brain.",
  },
  'cms-neuro8-31': {
    stem: "A man with cirrhosis is stuporous with {{asterixis||Flapping tremor.}} and is now bleeding from the GI tract.",
    explain: ["GI bleeding delivers protein to the gut, raising ammonia and precipitating hepatic encephalopathy. Treat the bleed and give lactulose."],
    takeaway: "Precipitants: bleeding, infection, sedatives, hypokalemia, constipation.",
  },
  'cms-neuro8-32': {
    stem: "A 67-year-old woman has years of {{a postural hand tremor and head tremor, absent at rest||Action tremor.}}.",
    explain: ["Essential tremor is an action tremor, often with head tremor and a family history. Propranolol or primidone are first-line."],
    takeaway: "Essential tremor improves with alcohol.",
  },
  'cms-neuro8-33': {
    stem: "After a plantar fibroma excision, a man has {{hyperextended medial toes||Weak intrinsic toe flexors.}}.",
    explain: ["The medial plantar nerve supplies the medial intrinsic foot muscles. Surgical injury weakens MTP flexion of the medial toes."],
    takeaway: "Medial plantar: like the median nerve of the foot.",
  },
  'cms-neuro8-34': {
    stem: "{{Three days after her last drink||Peak withdrawal timing.}}, a woman is febrile, tachycardic, hypertensive and disoriented, seeing insects.",
    explain: ["Delirium tremens occurs 48–96 hours after stopping alcohol, with autonomic hyperactivity and delirium. Treat with benzodiazepines."],
    takeaway: "Hallucinosis has a clear sensorium; DTs do not.",
  },
  'cms-neuro8-35': {
    stem: "An 83-year-old man has rapid dementia, {{well-formed visual hallucinations, parkinsonism and past dream enactment||Core Lewy body features.}}.",
    explain: ["Dementia with Lewy bodies combines early visual hallucinations, fluctuations, parkinsonism and REM sleep behavior disorder."],
    takeaway: "Avoid typical antipsychotics in Lewy body dementia.",
  },
  'cms-neuro8-36': {
    stem: "A woman living in {{Mexico||Endemic for Taenia solium.}} has focal arm jerking. CT is shown.",
    explain: ["Neurocysticercosis causes cysts and calcifications that trigger seizures. Antiparasitic and antiseizure therapy depend on cyst stage."],
    takeaway: "A leading cause of acquired epilepsy worldwide.",
  },
  'cms-neuro8-37': {
    stem: "A man has sciatica and {{weak toe extension and ankle inversion with dorsal foot numbness||L5 pattern, including the posterior tibialis.}}.",
    explain: ["Weak inversion with foot drop points to an L5 root rather than the fibular nerve, which spares inversion."],
    takeaway: "Test inversion to tell L5 from fibular palsy.",
  },
  'cms-neuro8-38': {
    stem: "A man with persistent {{atrial fibrillation after failed cardioversion||Ongoing stroke risk.}} is on warfarin.",
    explain: ["Continue warfarin alone. Adding aspirin increases bleeding without reducing stroke in AF."],
    takeaway: "DOACs are now often preferred over warfarin.",
  },
  'cms-neuro8-39': {
    stem: "On heparin, a woman has {{forearm pain and thumb–index numbness after an antecubital blood draw||Bleeding near the elbow.}}.",
    explain: ["A hematoma at the antecubital fossa can compress the median nerve at the elbow, weakening thumb opposition and numbing the lateral fingers."],
    takeaway: "Anticoagulation increases compressive hematoma risk.",
  },
  'cms-neuro8-40': {
    stem: "The daughter of a woman with {{end-stage dementia||Feeding tubes do not prolong life here.}} asks for a feeding tube.",
    explain: ["In advanced dementia, tube feeding does not improve survival, aspiration or comfort. Discuss risks and benefits with the surrogate."],
    takeaway: "Careful hand feeding is preferred in advanced dementia.",
  },
  'cms-neuro8-41': {
    stem: "A woman on {{phenytoin||Narrow therapeutic range.}} has sleepiness, diplopia, nystagmus in all directions and ataxia.",
    explain: ["Phenytoin toxicity causes nystagmus, ataxia and sedation. Fluoxetine inhibits its metabolism; a serum level confirms it."],
    takeaway: "Phenytoin: nystagmus first, then ataxia, then lethargy.",
  },
  'cms-neuro8-42': {
    stem: "A week after a cold, a woman has {{acute vertigo and vomiting with horizontal nystagmus||Peripheral pattern.}} and an otherwise normal exam.",
    explain: ["Vestibular neuritis follows a viral illness, causing days of vertigo with horizontal nystagmus. Hearing is normal."],
    takeaway: "Use HINTS to separate peripheral from central causes.",
  },
  'cms-neuro8-43': {
    stem: "A {{heavy drinker given saline with little to eat||Glucose and fluids without thiamine.}} becomes confused with nystagmus and ataxia.",
    explain: ["Wernicke encephalopathy can be precipitated in thiamine-deficient patients. Thiamine on admission prevents it."],
    takeaway: "Give thiamine to every patient with alcohol use disorder on admission.",
  },
  'cms-neuro8-44': {
    stem: "A healthy 90-year-old has {{reduced toe vibration, 1+ reflexes and poor tandem gait||Typical age-related findings.}}.",
    explain: ["Normal aging reduces distal vibration sense, ankle reflexes and tandem balance without disease."],
    takeaway: "Not every finding in older adults is pathologic.",
  },
  'cms-neuro8-45': {
    stem: "A 77-year-old woman has {{headaches and jaw pain when chewing, then sudden vision loss||Jaw claudication.}}. The fundus is shown.",
    explain: ["Giant cell arteritis causes arteritic ischemic optic neuropathy with a pale, swollen disc. Start high-dose steroids immediately."],
    takeaway: "Protect the other eye: treat before biopsy.",
  },
  'cms-neuro8-46': {
    stem: "After a fall, a man has sciatica, {{urinary retention with incontinence and foot weakness||Sphincter and root involvement.}}.",
    explain: ["Cauda equina syndrome compresses multiple lumbosacral roots, causing urinary retention, saddle anesthesia and leg weakness. Decompress urgently."],
    takeaway: "Retention with overflow is the key sign.",
  },
  'cms-neuro8-47': {
    stem: "At a play, a woman {{felt hot and light-headed, then fainted briefly with a few jerks||Prodrome then brief loss of tone.}}.",
    explain: ["Vasovagal syncope has a warning prodrome and quick recovery. Brief myoclonic jerks can occur and do not mean epilepsy."],
    takeaway: "No postictal confusion favors syncope over seizure.",
  },
  'cms-neuro8-48': {
    stem: "A month after a car crash with head impact, a woman has {{a worsening left headache with brisk right reflexes||Slowly growing collection.}}.",
    explain: ["A subacute subdural hematoma comes from torn bridging veins and expands slowly over weeks."],
    takeaway: "Epidural bleeds come from the middle meningeal artery.",
  },
  'cms-neuro8-49': {
    stem: "A man has {{repeated spells of vertigo, slurred speech and facial numbness||Recurrent brain stem TIAs.}}.",
    explain: ["Vertebrobasilar insufficiency causes episodic brain stem and cerebellar symptoms: vertigo, dysarthria, diplopia and crossed numbness."],
    takeaway: "Posterior TIAs carry high early stroke risk.",
  },
  'cms-neuro8-50': {
    stem: "A 72-year-old woman has {{shoulder and hip aching with normal strength, ESR 112 and normal CK||Polymyalgia rheumatica.}}.",
    explain: ["Polymyalgia rheumatica responds dramatically to low-dose prednisone, about 15 mg daily."],
    takeaway: "Add bone protection with long-term steroids.",
  },
};

export default conciseOf(original, concise);
