import original from './neuro3.js';

// Keep the original key, choices, labs, images and question IDs. The form ID
// separates attempts, while each question ID links recall across formats.
const concise = {
  'cms-neuro3-1': {
    "stem": "A 25-year-old woman has oral nodules, scattered skin nodules and {{café au lait spots||Look for a neurocutaneous syndrome.}} across her trunk and limbs.",
    "explain": [
      "The pigment changes and probable cutaneous neurofibromas point to NF1. Optic pathway gliomas may cause visual loss or proptosis."
    ],
    "takeaway": "Pair NF1 with optic glioma and NF2 with bilateral vestibular schwannomas."
  },
  'cms-neuro3-2': {
    "stem": "A 57-year-old woman on thyroxine has 3 months of {{symmetric shoulder and hip weakness||Proximal weakness and elevated CK point to muscle injury.}}. The rest of her exam is normal. CK is 2456 U/L and ESR is 85 mm/h.",
    "explain": [
      "True proximal weakness with marked CK elevation suggests myopathy. EMG looks for small, brief motor unit potentials with early recruitment. Nerve conduction studies help exclude neuropathy."
    ],
    "takeaway": "Polymyalgia rheumatica causes pain and stiffness with a normal CK."
  },
  'cms-neuro3-3': {
    "stem": "A 27-year-old man becomes unresponsive over 45 minutes after a crash. He hyperventilates and develops {{left ptosis and a dilated left pupil||The eyelid and pupil share a cranial nerve.}}.",
    "explain": [
      "The temporal uncus slides over the tentorial edge and compresses ipsilateral CN III. Superficial parasympathetic fibers mediate pupillary constriction, so compression leaves the pupil dilated."
    ],
    "takeaway": "A new unilateral blown pupil with deteriorating consciousness suggests uncal herniation."
  },
  'cms-neuro3-4': {
    "stem": "An hour after IM haloperidol for postoperative agitation, a 67-year-old woman develops involuntary neck extension and {{sustained upward eye deviation||Dopamine blockade can trigger sustained muscle contractions.}}.",
    "explain": [
      "Abrupt D₂ blockade causes acute dystonia, here an oculogyric crisis. An anticholinergic such as benztropine or diphenhydramine restores striatal dopamine–acetylcholine balance."
    ],
    "takeaway": "Look for focal spasms within hours to days of starting a dopamine blocker."
  },
  'cms-neuro3-5': {
    "stem": "A 32-year-old woman has a week of ascending numbness {{up to the umbilicus||A sensory level suggests spinal cord involvement.}}, urinary urgency and diffuse hyperreflexia. Her left eye adducts slowly on right gaze.",
    "explain": [
      "A T10 sensory level and bladder symptoms suggest myelitis. Slow left adduction suggests a second lesion in the left medial longitudinal fasciculus. Multifocal CNS disease favors MS."
    ],
    "takeaway": "A sensory level plus internuclear ophthalmoplegia localizes to two distinct CNS sites."
  },
  'cms-neuro3-6': {
    "stem": "A 67-year-old woman with hypertension and angina had {{5 minutes of left monocular blindness||Transient loss in one eye suggests retinal ischemia.}} 3 hours ago. Fundus and neurologic exams are now normal. She has an apical holosystolic murmur.",
    "explain": [
      "Transient retinal ischemia can result from emboli traveling from the left internal carotid into the ophthalmic artery. Duplex evaluates carotid stenosis as part of an urgent TIA workup."
    ],
    "takeaway": "One eye points to the ipsilateral retinal circulation. A homonymous field cut points behind the chiasm."
  },
  'cms-neuro3-7': {
    "stem": "After a viral illness, an 11-year-old girl develops severe bilateral leg weakness and tingling over 2 days. {{Knee and ankle reflexes are reduced||Check reflexes and compare CSF protein with cell count.}}. CSF protein is 80 mg/dL with 4 WBC/mm³.",
    "explain": [
      "Weakness with hyporeflexia and high CSF protein but few cells suggests Guillain–Barré syndrome. IVIG or plasma exchange treats the immune neuropathy. Monitor respiratory muscle strength closely."
    ],
    "takeaway": "Albuminocytologic dissociation supports GBS but may be absent early."
  },
  'cms-neuro3-8': {
    "stem": "A malnourished 42-year-old woman with heavy alcohol use develops {{burning feet and reduced ankle vibration||Symmetric distal symptoms suggest peripheral neuropathy.}} 2 months after starting isoniazid, rifampin, ethambutol, B6 and folate for TB.",
    "explain": [
      "Isoniazid reduces available pyridoxine, causing a length-dependent sensory neuropathy. Malnutrition and alcohol use increase susceptibility."
    ],
    "takeaway": "Isoniazid affects distal sensation. Ethambutol classically impairs vision and red–green discrimination."
  },
  'cms-neuro3-9': {
    "stem": "Two days after a football collision with amnesia but no loss of consciousness, a 20-year-old has {{persistent headache||Persistent symptoms preclude contact play.}} despite normal head CT and exam. He wants to play tomorrow.",
    "explain": [
      "Post-traumatic amnesia and headache support concussion even with a normal CT. Withhold contact play and reassess. Progress through a supervised return to sport before contact."
    ],
    "takeaway": "A week is a follow-up interval, not automatic clearance to play."
  },
  'cms-neuro3-10': {
    "stem": "A 19-year-old has a seizure after drinking excessive water at a party. She is restless, sweats profusely and {{grinds her teeth||Bruxism is a clue to stimulant exposure.}}. Temperature is 39.6°C and pupils are dilated.",
    "explain": [
      "MDMA raises body temperature and stimulates vasopressin release. Impaired water excretion plus heavy water intake drives sodium down to 114 mEq/L, causing cerebral edema and seizures."
    ],
    "takeaway": "Bruxism, hyperthermia and acute hyponatremia after a party suggest MDMA."
  },
  'cms-neuro3-11': {
    "stem": "A confused 47-year-old man is found near a sweet-smelling empty container. He has anion gap acidosis, bicarbonate 8 mEq/L, creatinine 1.5 mg/dL, negative ketones and {{urinary crystals||Consider a toxin metabolized to oxalate.}}.",
    "explain": [
      "Ethylene glycol is metabolized to glycolic acid, which drives the acidosis, and oxalate, which precipitates with calcium in renal tubules."
    ],
    "takeaway": "Think ethylene glycol with renal injury and calcium oxalate crystals, methanol with visual symptoms."
  },
  'cms-neuro3-12': {
    "stem": "An asymptomatic 77-year-old man has {{absent ankle reflexes bilaterally||Interpret isolated reflex changes in the context of age.}} with otherwise normal reflexes, strength, tone and cranial nerves.",
    "explain": [
      "Ankle reflexes may diminish symmetrically with age. In isolation here, this finding warrants no additional workup."
    ],
    "takeaway": "Asymmetry, weakness or distal sensory loss would prompt evaluation for disease."
  },
  'cms-neuro3-13': {
    "stem": "A 27-year-old man develops low libido and delayed ejaculation a month after {{starting sertraline||Identify the transmitter affected by this antidepressant.}}. His depression is controlled and he takes no other drugs.",
    "explain": [
      "Sertraline inhibits serotonin reuptake. Increased serotonergic signaling delays orgasm and can suppress desire even as mood improves."
    ],
    "takeaway": "The medication timeline helps distinguish SSRI adverse effects from residual depression."
  },
  'cms-neuro3-14': {
    "stem": "A 27-year-old has neck pain radiating down the lateral left arm, {{numbness of the thumb and index finger||Map the sensory change to a dermatome.}}, weak wrist extension and a reduced biceps reflex.",
    "explain": [
      "The thumb, wrist extensors and biceps reflex converge on C6. The deficits span median, radial and musculocutaneous nerve territories, favoring a root lesion."
    ],
    "takeaway": "C6 affects wrist extension and the biceps reflex. C7 affects elbow extension and the triceps reflex."
  },
  'cms-neuro3-15': {
    "stem": "A 72-year-old man with diabetes has a week of {{belt-like burning pain||A belt of pain suggests a thoracic dermatome.}} from his left midback to his umbilicus. He has left T12 numbness and an otherwise normal exam.",
    "explain": [
      "Unilateral truncal pain with segmental sensory loss suggests thoracic root injury. Diabetes can cause focal radiculopathy as well as distal polyneuropathy."
    ],
    "takeaway": "A band on the trunk localizes to a thoracic root. Stocking sensory loss suggests distal polyneuropathy."
  },
  'cms-neuro3-16': {
    "stem": "A 12-year-old with lupus missed antihypertensives and steroids during 2 days of vomiting. She is obtunded with {{BP 180/130 mm Hg||Severe hypertension with neurologic symptoms suggests end-organ injury.}}, papilledema, flame hemorrhages and brisk symmetric reflexes.",
    "explain": [
      "Severe hypertension overwhelms cerebral autoregulation. Leakage across the blood–brain barrier produces vasogenic edema and diffuse brain dysfunction."
    ],
    "takeaway": "Altered consciousness and retinal injury make this a hypertensive emergency."
  },
  'cms-neuro3-17': {
    "stem": "A drowsy 4-month-old feeds poorly, spits up and has a bulging fontanel. Head circumference is at the 90th percentile and weight at the 25th. A {{hairy lumbar patch||A midline skin finding may indicate spinal dysraphism.}} has been present since birth.",
    "explain": [
      "The patch suggests spinal dysraphism. Chiari II classically accompanies myelomeningocele. Downward displacement of the vermis and brainstem can obstruct CSF flow and cause hydrocephalus."
    ],
    "takeaway": "A bulging fontanel and disproportionate head growth suggest raised intracranial pressure."
  },
  'cms-neuro3-18': {
    "stem": "A 13-year-old has disabling left retro-orbital headaches with {{nausea and vomiting||Associated symptoms help distinguish primary headaches.}} during exams. Sleep relieves the pain. Examination is normal.",
    "explain": [
      "Unilateral attacks severe enough to interrupt school, associated nausea and relief with sleep favor migraine. Stress can trigger several headache types."
    ],
    "takeaway": "Cluster headache typically adds ipsilateral tearing or nasal congestion and restlessness."
  },
  'cms-neuro3-19': {
    "stem": "A 72-year-old smoker has progressive bilateral buttock-to-foot pain with walking and sometimes {{on standing alone||Symptoms can appear with extension even without walking.}}. Pedal pulses, strength and sensation are normal. Leg reflexes are reduced.",
    "explain": [
      "Lumbar extension narrows a stenotic canal and compresses nerve roots. Standing can provoke neurogenic claudication even without exertion."
    ],
    "takeaway": "Relief with sitting or leaning over a shopping cart favors spinal stenosis over arterial claudication."
  },
  'cms-neuro3-20': {
    "stem": "A 25-year-old man has 4 months of morning low back pain that {{improves with stretching||Consider how activity affects the pain.}}, limited forward flexion, Achilles insertion tenderness and occasional dysuria.",
    "explain": [
      "Chronic inflammatory back pain with restricted spinal motion favors ankylosing spondylitis. Achilles insertion pain reflects enthesitis, a feature of spondyloarthritis."
    ],
    "takeaway": "Inflammatory back pain improves with movement and worsens after rest."
  },
  'cms-neuro3-21': {
    "stem": "A 67-year-old woman with chronic AF had 25 minutes of aphasia and right face and arm weakness. CT shows no bleed or infarct. Echo shows a {{left atrial appendage thrombus||Atrial stasis predisposes to clot formation.}}. Carotid stenosis is mild.",
    "explain": [
      "Atrial stasis produced a thrombus that likely embolized to the left hemisphere. Anticoagulation prevents recurrence more effectively than antiplatelet therapy. Warfarin is the listed anticoagulant."
    ],
    "takeaway": "For eligible patients with AF, current guidelines generally prefer direct oral anticoagulants over warfarin."
  },
  'cms-neuro3-22': {
    "stem": "A 52-year-old has twitching that {{spreads from right thumb to shoulder||Sequential spread along the limb maps to adjacent motor cortex.}} over 20 seconds before he loses consciousness. He often bites his tongue and urinates.",
    "explain": [
      "Answer G is inferred because the source key omits this item. A Jacksonian march reflects spread across the left motor cortex before the seizure becomes bilateral."
    ],
    "takeaway": "An orderly unilateral motor onset identifies a focal seizure even when it later generalizes."
  },
  'cms-neuro3-23': {
    "stem": "A 72-year-old with two prior MIs becomes {{pale and sweaty||Look at skin color and speed of recovery.}}, collapses limply without warning, jerks for seconds and immediately recovers without confusion.",
    "explain": [
      "Transient cerebral hypoperfusion can produce brief jerks. Loss of tone and rapid reorientation favor convulsive syncope. Abrupt onset after prior infarctions raises concern for arrhythmia."
    ],
    "takeaway": "Ask how quickly awareness returned. Prolonged postictal confusion favors seizure."
  },
  'cms-neuro3-24': {
    "stem": "A 67-year-old develops {{cognitive decline over 6 weeks||The tempo is unusually rapid for degenerative dementia.}}, myoclonus, ataxia and brisk reflexes. MMSE is 19/30. CSF results follow.",
    "explain": [
      "Rapid dementia, myoclonus and basal ganglia abnormalities suggest Creutzfeldt–Jakob disease. Rapid neuronal injury releases 14-3-3 protein into CSF."
    ],
    "takeaway": "CSF 14-3-3 is nonspecific. RT-QuIC detects prion seeding activity more specifically."
  },
  'cms-neuro3-25': {
    "stem": "A 47-year-old woman has 6 months of {{progressive left hearing loss||Progressive asymmetry suggests a retrocochlear lesion.}}, poor speech discrimination, imbalance and subtle facial asymmetry. Audiometry shows left high-frequency loss. She previously received IV antibiotics.",
    "explain": [
      "A vestibular schwannoma grows from CN VIII and can compress nearby cochlear fibers. Unilateral loss with poor word recognition points beyond the cochlea."
    ],
    "takeaway": "Aminoglycoside ototoxicity usually causes bilateral hearing loss."
  },
  'cms-neuro3-26': {
    "stem": "A 47-year-old man has worsening bifrontal headaches, sparse facial hair and {{bilateral temporal field loss||Temporal field loss in both eyes localizes to the optic chiasm.}} with normal acuity.",
    "explain": [
      "A pituitary mass expands upward against the optic chiasm, damaging crossing nasal retinal fibers. Reduced gonadotropin function explains scant facial hair."
    ],
    "takeaway": "Bitemporal hemianopia plus endocrine changes points to a sellar mass."
  },
  'cms-neuro3-27': {
    "stem": "A 25-year-old woman has 6 months of {{overwhelming sleepiness during meetings||Distinguish intrusive sleep episodes from fatigue.}} and sudden episodes of going limp and falling. BMI is 22 and examination is normal.",
    "explain": [
      "Sleep attacks with probable cataplexy suggest narcolepsy. Modafinil promotes wakefulness and targets disabling daytime sleepiness."
    ],
    "takeaway": "Cataplexy is transient loss of muscle tone with preserved awareness, often triggered by emotion."
  },
  'cms-neuro3-28': {
    "stem": "A 68-year-old has vertigo lasting under a minute when {{rolling over in bed||Head position triggers abnormal canal stimulation.}}. Head hanging provokes torsional nystagmus. Hearing and the rest of the exam are normal.",
    "explain": [
      "In benign paroxysmal positional vertigo, utricular otoconia enter a semicircular canal, usually the posterior one. Head motion shifts the particles and briefly deflects the cupula."
    ],
    "takeaway": "Brief positional attacks with normal hearing favor BPPV. Ménière attacks last longer and include auditory symptoms."
  },
  'cms-neuro3-29': {
    "stem": "A 10-year-old develops rapid irregular movements of the face, trunk and limbs with anxiety and obsessive behavior weeks after {{migratory joint pain||Connect earlier joint symptoms with new involuntary movements.}}.",
    "explain": [
      "Sydenham chorea can appear months after group A streptococcal infection. Cross-reactive antibodies disrupt basal ganglia function, producing involuntary movements and behavioral changes."
    ],
    "takeaway": "Chorea is a major Jones criterion for acute rheumatic fever."
  },
  'cms-neuro3-30': {
    "stem": "A 32-year-old with metastatic breast cancer develops {{urinary retention and saddle numbness||Rapid neurologic decline in metastatic disease is an emergency.}}, weak legs and poor anal tone. Catheterization relieves pain only. MRI shows tumor compressing L4–S1 roots.",
    "explain": [
      "This is malignant cauda equina compression below the conus. Give dexamethasone promptly to reduce edema while arranging emergency specialist assessment for definitive treatment."
    ],
    "takeaway": "Opioids may cause retention but cannot explain saddle anesthesia and loss of anal tone.",
    "options": [
      {
        "t": "Oral administration of high-dose ibuprofen",
        "why": "Pain relief alone cannot address compression."
      },
      {
        "t": "Intravenous administration of high-dose dexamethasone",
        "why": "Dexamethasone reduces edema around the compressed nerve roots while definitive care is arranged."
      },
      {
        "t": "Intravenous administration of chemotherapy",
        "why": "Systemic tumor response takes time."
      },
      {
        "t": "Intrathecal administration of chemotherapy",
        "why": "Targets leptomeningeal disease."
      },
      {
        "t": "Radiation therapy to the spine",
        "why": "Can be definitive but should not delay initial steroids."
      }
    ]
  },
  'cms-neuro3-31': {
    "stem": "A 42-year-old taking lithium, haloperidol and clonazepam responds only to vigorous stimulation. She has coarse tremor, dysarthria and hyperreflexia with {{impaired renal function||Reduced kidney function impairs lithium clearance.}}.",
    "explain": [
      "Lithium accumulates when renal clearance falls. Profoundly depressed consciousness warrants hemodialysis regardless of the measured lithium concentration."
    ],
    "takeaway": "Severe neurologic toxicity drives the dialysis decision. Do not rely on a serum cutoff alone."
  },
  'cms-neuro3-32': {
    "stem": "A 62-year-old man has 3 weeks of {{intermittent ptosis and diplopia||Fluctuating ptosis with normal pupils suggests fatigable weakness.}}. Multiple eye movements are weak bilaterally, but pupils and the remaining exam are normal.",
    "explain": [
      "Fluctuating weakness across several cranial nerve distributions with spared pupils suggests ocular myasthenia gravis. Autoantibodies impair postsynaptic neuromuscular transmission."
    ],
    "takeaway": "Evaluate patients with myasthenia gravis for thymoma in the anterior mediastinum."
  },
  'cms-neuro3-33': {
    "stem": "A 60-year-old has a {{rising abdominal sensation||An epigastric aura can precede impaired awareness.}}, then stares, chews and fumbles for 2 minutes without awareness. Confusion follows. Visual fields are shown.",
    "explain": [
      "The visceral aura, automatisms and postictal confusion localize a focal impaired-awareness seizure to the temporal lobe. Nearby optic radiations help explain the field defect."
    ],
    "takeaway": "Meyer’s loop runs through the temporal lobe and carries the opposite upper visual quadrant."
  },
  'cms-neuro3-34': {
    "stem": "A 57-year-old has 6 months of worsening limb weakness with {{fasciculations and pseudobulbar palsy||Look for upper and lower motor neuron signs together.}}. Sensation and brain MRI are normal.",
    "explain": [
      "Fasciculations indicate lower motor neuron damage. Pseudobulbar palsy reflects bilateral upper motor neuron injury in corticobulbar pathways. ALS affects both populations."
    ],
    "takeaway": "Combined upper and lower motor neuron signs with preserved sensation suggest ALS."
  },
  'cms-neuro3-35': {
    "stem": "A 62-year-old has {{3 years of worsening recent memory||Gradual memory loss suggests a degenerative process.}}. He had to stop working and needs help choosing clothes. MMSE is 22/30. Exam and labs are otherwise normal.",
    "explain": [
      "Progressive amnesia that impairs independent function suggests Alzheimer dementia. Donepezil inhibits acetylcholine breakdown, increasing synaptic acetylcholine and modestly improving symptoms."
    ],
    "takeaway": "Loss of independence separates dementia from mild cognitive impairment."
  },
  'cms-neuro3-36': {
    "stem": "A 32-year-old is intubated and oxygenated but still has {{continuous generalized tonic-clonic activity after 20 minutes||Ongoing convulsions need immediate termination.}}. IV access is available.",
    "explain": [
      "Convulsions lasting at least 5 minutes qualify for emergency treatment as status epilepticus. IV lorazepam rapidly enhances GABA-A receptor inhibition."
    ],
    "takeaway": "Give a benzodiazepine first. If convulsions persist, escalate promptly to a longer-acting antiseizure drug."
  },
  'cms-neuro3-37': {
    "stem": "A 37-year-old has progressive headache, papilledema and {{dusky swelling with distended veins limited to the head and neck||Swelling confined above the chest suggests impaired central venous drainage.}}. Neurologic exam is nonfocal.",
    "explain": [
      "Obstructed superior vena cava drainage raises jugular and intracranial venous pressure. Venous congestion impairs CSF absorption, producing headache and papilledema."
    ],
    "takeaway": "The distribution of venous engorgement helps localize the obstruction."
  },
  'cms-neuro3-38': {
    "stem": "A 62-year-old started {{nightly haloperidol||Check the timing of dopamine blockade.}} after surgery. Days later he develops fever to 40.6°C, lethargy, sweating, tachycardia, labile BP, masked facies, tremor and brisk reflexes. He also takes lithium. His wound is clean.",
    "explain": [
      "Recent dopamine blockade followed by hyperthermia, altered consciousness, autonomic instability and CK elevation favors neuroleptic malignant syndrome. Masked facies supports extrapyramidal dysfunction."
    ],
    "takeaway": "Malignant hyperthermia usually begins during or shortly after anesthesia. NMS typically evolves over days.",
    "options": [
      {
        "t": "Antibiotic-related fever",
        "why": "Isolated drug fever poorly explains the autonomic instability and motor findings."
      },
      {
        "t": "Herpes encephalitis",
        "why": "Would more often cause encephalitic signs or seizures."
      },
      {
        "t": "Lithium toxicity",
        "why": "Coarse tremor and ataxia are more typical."
      },
      {
        "t": "Malignant hyperthermia",
        "why": "Usually occurs close to anesthetic exposure."
      },
      {
        "t": "Neuroleptic malignant syndrome",
        "why": "Severe hyperthermia with autonomic instability and elevated CK followed haloperidol exposure."
      },
      {
        "t": "Postoperative sepsis",
        "why": "Sepsis remains a concern, but the new extrapyramidal findings after haloperidol favor NMS."
      }
    ]
  },
  'cms-neuro3-39': {
    "stem": "A 32-year-old woman develops right orbital discomfort and progressive monocular dimming over 8 hours. She barely counts fingers despite a {{normal right fundus||The optic nerve can be affected behind a normal-looking disc.}}. Left vision and head CT are normal.",
    "explain": [
      "Inflammation behind the optic disc can severely impair vision before the disc looks abnormal. The time course and age favor retrobulbar optic neuritis."
    ],
    "takeaway": "Look for color desaturation and a relative afferent pupillary defect in the affected eye."
  },
  'cms-neuro3-40': {
    "stem": "A 47-year-old drinking home-distilled whiskey develops constipation, weak wrist extensors and bilateral foot drop with preserved sensation. Labs show {{microcytic anemia||Link impaired heme synthesis with motor neuropathy.}} and hyperuricemia.",
    "explain": [
      "Lead contamination can cause motor-predominant neuropathy and reduced renal urate clearance. Lead inhibits ALA dehydratase and ferrochelatase, impairing heme synthesis."
    ],
    "takeaway": "Wrist or foot drop plus microcytosis and constipation suggests lead exposure."
  },
  'cms-neuro3-41': {
    "stem": "An hour after T10 fracture-dislocation, an 18-year-old has {{paraplegia and urinary incontinence||Bilateral leg findings and bladder dysfunction suggest a cord lesion.}}. His legs are flaccid and areflexic with bilateral extensor plantar responses.",
    "explain": [
      "The thoracic injury interrupts descending control of sacral bladder circuits and both corticospinal tracts. Spinal shock can transiently suppress tone and reflexes below the injury."
    ],
    "takeaway": "Early flaccidity does not exclude acute spinal cord injury."
  },
  'cms-neuro3-42': {
    "stem": "A 77-year-old with diabetes and leg cellulitis develops {{fever, neck pain and urinary retention||Local spine pain with fever and deficits suggests infection compressing the cord.}}, weak hands, severe leg weakness, brisk reflexes, bilateral Babinski signs and sensory loss below C7.",
    "explain": [
      "Hematogenous spread from skin infection can seed the cervical epidural space. A sensory level and pyramidal signs identify spinal cord compression despite neck stiffness."
    ],
    "takeaway": "Fever plus focal spinal pain and new deficits warrants urgent spinal MRI."
  },
  'cms-neuro3-43': {
    "stem": "A 52-year-old has 6 weeks of worsening hand weakness. He cannot {{abduct or cross his fingers||Interossei are supplied by the ulnar nerve.}} and flexes the thumb tip to maintain key pinch. Finger flexion and dorsal hand sensation are intact.",
    "explain": [
      "Weak interossei and adductor pollicis suggest ulnar neuropathy. EMG and nerve conduction studies localize the lesion. Preserved dorsal sensation favors a distal site."
    ],
    "takeaway": "Froment sign is compensatory thumb flexion by the median-innervated flexor pollicis longus."
  },
  'cms-neuro3-44': {
    "stem": "A 23-year-old with sickle cell disease is intubated after 2 days of cough and fever. She has {{stupor and neck stiffness||Fever and impaired consciousness raise concern for an invasive infection.}}, temperature 39.3°C, BP 98/60, right basilar crackles and WBC 24,000/mm³.",
    "explain": [
      "Suspect bacterial meningitis with sepsis. Functional asplenia increases pneumococcal risk. Obtain blood cultures promptly if feasible and start empiric IV antibiotics without waiting for CT or lumbar puncture."
    ],
    "takeaway": "When imaging must precede lumbar puncture, antibiotics should precede imaging."
  },
  'cms-neuro3-45': {
    "stem": "A 57-year-old heavy smoker with a lung mass has dry mouth, absent reflexes and proximal leg weakness that {{improves after repeated effort||Check whether muscle strength improves with repeated use.}}. Sensation and CK are normal.",
    "explain": [
      "Lambert–Eaton syndrome targets presynaptic calcium channels, reducing acetylcholine release. Repetition builds up presynaptic calcium and briefly improves transmission."
    ],
    "takeaway": "Facilitation, autonomic symptoms and areflexia suggest Lambert–Eaton. Look for small cell lung cancer."
  },
  'cms-neuro3-46': {
    "stem": "A 52-year-old with poorly treated HIV, weight loss and thrush develops a month of forgetfulness and disinhibition. CT shows cortical atrophy and {{subcortical white matter demyelination||White matter injury in immunosuppression suggests an opportunistic process.}}.",
    "explain": [
      "Among these choices, white matter injury in advanced HIV favors PML. JC virus infects oligodendrocytes, destroying myelin. Focal deficits and asymmetric MRI lesions would strengthen the diagnosis."
    ],
    "takeaway": "PML typically causes little mass effect. CNS lymphoma more often forms an enhancing mass."
  },
  'cms-neuro3-47': {
    "stem": "A 27-year-old woman has progressive hand wasting, arm sensory loss and {{absent arm reflexes but brisk leg reflexes||Compare reflexes at the lesion with those below it.}}. Both legs are weak with extensor plantar responses.",
    "explain": [
      "A cervical syrinx injures anterior horn cells at its level and corticospinal tracts traveling to the legs. Involvement of crossing spinothalamic fibers explains pinprick loss."
    ],
    "takeaway": "Arm wasting with spastic legs localizes to the cervical cord. Sensory loss argues against ALS."
  },
  'cms-neuro3-48': {
    "stem": "A 77-year-old with AF on aspirin has 3 days of {{left homonymous hemianopia||Loss of the same hemifield in both eyes localizes in the contralateral visual pathway behind the chiasm.}} and reads only the right half of each page. Strength, sensation and speech are intact.",
    "explain": [
      "Loss of the left visual field in both eyes localizes to the right visual pathway behind the chiasm. Isolated field loss favors the right occipital cortex."
    ],
    "takeaway": "The posterior cerebral artery supplies the visual cortex. Its infarcts can spare strength and sensation."
  },
  'cms-neuro3-49': {
    "stem": "A 72-year-old has sudden right visual dimming after 3 weeks of {{new bitemporal headache||New headache and visual loss in an older adult demand urgent action.}}, morning aches and stiffness. Temporal arteries are tender and firm. Right acuity is 20/200.",
    "explain": [
      "Giant cell arteritis can compromise posterior ciliary blood flow and cause irreversible ischemic optic neuropathy. Start high-dose glucocorticoids immediately to protect the fellow eye."
    ],
    "takeaway": "Arrange prompt temporal artery biopsy. Treatment must begin before confirmation when vision is threatened."
  },
  'cms-neuro3-50': {
    "stem": "A healthy 24-year-old who {{moved from Central America||Combine exposure history with the CT pattern.}} 6 months ago has a first generalized seizure. She is afebrile with normal labs and negative toxicology. Contrast head CT is shown.",
    "explain": [
      "Multiple small calcifications suggest healed Taenia solium larval cysts. Residual calcified lesions can remain epileptogenic long after the parasites die."
    ],
    "takeaway": "Ingesting T. solium eggs causes cysticercosis. Eating pork containing larval cysts causes intestinal tapeworm infection."
  },
};

export default original.map(block => ({
  ...block,
  questions: block.questions.map(q => ({
    ...q,
    ...concise[q.id],
    originalExplanation: { lines: q.explain, takeaway: q.takeaway },
  })),
}));
