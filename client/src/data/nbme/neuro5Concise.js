import original from './neuro5.js';
import { conciseOf } from './concise.js';

// Neurology CMS Form 5 · Concise. Key, choices, labs, images and question IDs
// are the full form's (see concise.js).
const concise = {
  'cms-neuro5-1': {
    stem: "A 72-year-old man on long-term prednisone has 10 days of fever and confusion despite ceftriaxone and ampicillin. MRI shows {{basilar meningeal enhancement||Basal meningitis suggests a granulomatous infection.}}. CSF: 322 WBC (86% lymphocytes), glucose 17, protein 212.",
    explain: ["Subacute meningitis with basilar enhancement, lymphocytes, very low glucose and high protein in an immunosuppressed patient is tuberculous meningitis. It often causes cranial neuropathies and hydrocephalus."],
    takeaway: "TB meningitis: four-drug therapy plus dexamethasone.",
  },
  'cms-neuro5-2': {
    stem: "An 8-month-old girl of {{consanguineous parents||Points to an autosomal recessive disorder.}} loses milestones, with irritability, spasticity, opisthotonus, optic pallor and brisk reflexes.",
    explain: ["Regression with upper motor neuron signs and optic atrophy in infancy suggests a leukodystrophy such as Krabbe disease. MRI shows symmetric white matter degeneration."],
    takeaway: "Infant regression plus spasticity and consanguinity: think inherited leukodystrophy.",
  },
  'cms-neuro5-3': {
    stem: "A 57-year-old woman has a focal seizure and right leg weakness. CT shows {{a 1.5-cm uniformly enhancing parasagittal mass||Extra-axial, dural-based and homogeneous.}}.",
    explain: ["Meningiomas arise from arachnoid cells along the dura, often parasagittal or on the convexity, and enhance uniformly. A parasagittal lesion can compress the leg area of the motor cortex."],
    takeaway: "Meningioma: dural tail, psammoma bodies, more common in women.",
  },
  'cms-neuro5-4': {
    stem: "A 67-year-old executive has a year of {{disorganization, forgetting names and appointments, and word-finding trouble||Gradual memory loss plus language decline.}} but stays oriented.",
    explain: ["Insidious episodic memory loss with language difficulty in an older adult is Alzheimer disease. Orientation can be preserved early. Emotional reactions to reminders are common."],
    takeaway: "Early Alzheimer: short-term memory first, then language and visuospatial skills.",
  },
  'cms-neuro5-5': {
    stem: "A 17-year-old dives into shallow water, with {{left wrist extension weakness and numbness of the radial forearm and thumb||A C6 root pattern.}}. A lateral cervical x-ray is shown.",
    explain: ["Weak wrist extension and thumb numbness localize to the C6 root. The x-ray shows bilateral facet dislocation at C5–C6, which compresses the C6 root that exits at that level."],
    takeaway: "Cervical roots exit above their numbered vertebra: C5–C6 affects C6.",
  },
  'cms-neuro5-6': {
    stem: "A 62-year-old man with hypertension has {{sudden headache and worsening left hemiparesis||Progressive deficits with headache suggest hemorrhage.}}. BP is 180/100. Noncontrast CT is shown.",
    explain: ["Chronic hypertension damages small penetrating arteries, causing bleeding in the basal ganglia, thalamus, pons or cerebellum. The CT shows a deep right hematoma."],
    takeaway: "Deep bleed: hypertension. Lobar bleed in an older adult: amyloid angiopathy.",
  },
  'cms-neuro5-7': {
    stem: "Over 6 months, a 19-year-old develops leg weakness, distal numbness and {{absent leg reflexes with a slowed conduction velocity||Progression beyond 8 weeks with demyelination.}}.",
    explain: ["A demyelinating polyneuropathy that progresses for more than 8 weeks is CIDP. It responds to steroids, IVIG or plasma exchange, unlike GBS, which peaks within 4 weeks."],
    takeaway: "GBS peaks within 4 weeks; CIDP keeps progressing past 8.",
  },
  'cms-neuro5-8': {
    stem: "A man on dialysis through a {{tunneled catheter||A foreign body that can seed the bloodstream.}} has fever, spine tenderness and leg weakness. Labs are shown.",
    explain: ["S. aureus bacteremia from an infected catheter seeded the epidural space. Remove the catheter to clear the source, even if the site looks normal, along with antibiotics and drainage."],
    takeaway: "Source control: infected lines come out in S. aureus bacteremia.",
  },
  'cms-neuro5-9': {
    stem: "A 67-year-old man has a 15-minute aphasic episode {{3 weeks after a transmural anterior MI||A large infarct can leave a dyskinetic wall and thrombus.}}. Carotid stenosis is 40%.",
    explain: ["After a large anterior MI, a left ventricular aneurysm or akinetic segment can form mural thrombus that embolizes to the brain. Echocardiography looks for it, and anticoagulation treats it."],
    takeaway: "Recent anterior MI plus TIA or stroke: look for LV thrombus.",
  },
  'cms-neuro5-10': {
    stem: "A month after starting {{isoniazid||It antagonizes vitamin B6.}} for TB, a 62-year-old woman has paresthesias, fatigue and pallor. Labs are shown.",
    explain: ["Isoniazid depletes pyridoxine, causing peripheral neuropathy and sideroblastic anemia, which is microcytic. B6 treats both and is given routinely with isoniazid."],
    takeaway: "Isoniazid: give pyridoxine to prevent neuropathy.",
  },
  'cms-neuro5-11': {
    stem: "A volleyball player has shoulder pain, {{wasting over the scapular spine||Atrophy of supraspinatus and infraspinatus.}}, and weak external rotation and start of abduction. Sensation is normal.",
    explain: ["The suprascapular nerve supplies supraspinatus and infraspinatus and has no skin branch. Overhead athletes can compress it at the suprascapular or spinoglenoid notch."],
    takeaway: "Axillary nerve: deltoid and a patch of lateral shoulder numbness.",
  },
  'cms-neuro5-12': {
    stem: "A 32-year-old woman has months of {{relapsing visual, sensory and balance symptoms||Episodes separated in time and place.}}, emotional lability, a left INO and a left Babinski sign.",
    explain: ["Symptoms disseminated in time and space suggest multiple sclerosis. Brain MRI showing periventricular white matter lesions is the best next diagnostic step."],
    takeaway: "MRI first in suspected MS; CSF oligoclonal bands support it.",
  },
  'cms-neuro5-13': {
    stem: "An 87-year-old woman falls often and {{cannot feel where her feet are||Loss of proprioception and vibration: dorsal columns.}}. Vibration and position sense are reduced and she has mild weakness.",
    explain: ["Vitamin B12 deficiency causes subacute combined degeneration of the dorsal columns and corticospinal tracts. It is common in older adults and reversible if found early."],
    takeaway: "Check B12 and methylmalonic acid in older adults with sensory ataxia.",
  },
  'cms-neuro5-14': {
    stem: "A 27-year-old woman has café-au-lait spots and neurofibromas. {{Her parents and siblings are unaffected||A new mutation is still inherited dominantly by her children.}}.",
    explain: ["NF1 is autosomal dominant. About half of cases are new mutations, but once she carries it, each child has a 50% chance of inheriting it."],
    takeaway: "A de novo dominant mutation still passes to 50% of offspring.",
  },
  'cms-neuro5-15': {
    stem: "A 57-year-old man with diabetes, hypertension and prior MI has {{sudden painless loss of vision in one eye||Abrupt monocular loss suggests an arterial occlusion.}}. The fundus is shown.",
    explain: ["Central retinal artery occlusion shows a pale, swollen retina with a cherry-red macula. It is an ocular stroke, so evaluate for carotid and cardiac emboli."],
    takeaway: "Cherry-red spot plus sudden painless loss: CRAO. Check ESR in older adults for GCA.",
  },
  'cms-neuro5-16': {
    stem: "A 52-year-old woman with {{metastatic breast cancer||Cancer can infiltrate bone along the nerve path.}} has a numb patch on the left chin with no other deficits.",
    explain: ["Numb chin syndrome comes from damage to the mental nerve, often by a metastasis in the mandible. It can be the first sign of spreading cancer."],
    takeaway: "A new numb chin in a cancer patient: image the mandible and skull base.",
  },
  'cms-neuro5-17': {
    stem: "A woman with AIDS has {{burning pain in the hands and feet||Painful distal sensory neuropathy.}} with a normal exam.",
    explain: ["HIV distal sensory polyneuropathy causes neuropathic pain. First-line agents include tricyclics such as nortriptyline, gabapentinoids and SNRIs."],
    takeaway: "Neuropathic pain: TCA, SNRI, gabapentin or pregabalin.",
  },
  'cms-neuro5-18': {
    stem: "A 37-year-old man has a week of low back pain after yard work, {{with no red flags||No fever, weight loss, deficits or drug use.}} and a normal neurologic exam.",
    explain: ["Acute mechanical back pain without red flags needs no imaging. Continue NSAIDs and encourage activity; bed rest delays recovery."],
    takeaway: "Image back pain only with red flags or after 6 weeks of failed treatment.",
  },
  'cms-neuro5-19': {
    stem: "After an aneurysm repair, a 37-year-old woman {{sits all day without motivation and speaks little||Abulia without depressed mood.}}, with intact grammar and orientation.",
    explain: ["Anterior communicating artery aneurysms and their repair can damage the medial frontal lobes, causing abulia: apathy, slowness and little spontaneous speech."],
    takeaway: "Medial frontal damage: abulia. Orbitofrontal: disinhibition.",
  },
  'cms-neuro5-20': {
    stem: "A {{10-day-old||The usual window for neonatal HSV CNS disease.}} newborn has focal seizures and lethargy. Head CT is normal. CSF is shown, and the Gram stain is negative.",
    explain: ["Focal seizures with lymphocytic CSF, red cells and high protein in the second to third week suggest HSV encephalitis. Start IV acyclovir and send CSF HSV PCR."],
    takeaway: "Treat any febrile or seizing neonate with acyclovir until HSV is excluded.",
  },
  'cms-neuro5-21': {
    stem: "A 47-year-old woman with rare migraines now has 2–3 a week, {{starting a month after conjugated estrogen began||A new hormone trigger.}}. Exam is normal.",
    explain: ["Exogenous estrogen can increase migraine frequency. With a normal exam and a clear trigger, stop the estrogen before imaging or adding drugs."],
    takeaway: "Estrogen-containing drugs are contraindicated in migraine with aura.",
  },
  'cms-neuro5-22': {
    stem: "After prolonged {{gentamicin||Toxic to cochlear and vestibular hair cells.}} for sepsis, a 67-year-old man has bilateral deafness, tinnitus, oscillopsia and imbalance.",
    explain: ["Aminoglycosides damage both cochlear and vestibular hair cells, causing bilateral hearing loss and vestibular failure, often irreversible. Risk rises with renal failure and loop diuretics."],
    takeaway: "Monitor aminoglycoside levels and kidney function; avoid prolonged courses.",
  },
  'cms-neuro5-23': {
    stem: "A woman with diabetes has thigh pain, {{weak iliopsoas and quadriceps with a reduced knee jerk||Hip flexion and knee extension weakness.}}, and numbness of the thigh and medial calf.",
    explain: ["The femoral nerve supplies the quadriceps and iliopsoas and the saphenous skin of the medial calf. Diabetic lumbosacral radiculoplexus neuropathy often starts with thigh pain."],
    takeaway: "Femoral: quads, knee jerk and medial calf. Obturator: thigh adduction.",
  },
  'cms-neuro5-24': {
    stem: "A 72-year-old man has {{a resting hand tremor, cogwheel rigidity and a shuffling gait||Classic parkinsonism.}} with normal cognition.",
    explain: ["Bradykinesia, rest tremor and rigidity mean Parkinson disease. Carbidopa-levodopa is the most effective first-line therapy, especially in older patients."],
    takeaway: "Primidone and propranolol treat essential tremor, not Parkinson disease.",
  },
  'cms-neuro5-25': {
    stem: "A 52-year-old man off his medications has headache and confusion with {{BP 240/150 and retinal hemorrhages and exudates||Severe hypertension with end-organ damage.}}.",
    explain: ["Hypertensive encephalopathy is cerebral edema from failed autoregulation. Lower mean arterial pressure by no more than 25% in the first hour with IV drugs."],
    takeaway: "MRI often shows posterior reversible encephalopathy (PRES).",
  },
  'cms-neuro5-26': {
    stem: "A 67-year-old woman falls asleep during meals and talks, and once {{collapsed fully aware but unable to move||Sudden loss of tone with clear consciousness.}}.",
    explain: ["Excessive daytime sleepiness with attacks of muscle weakness suggests narcolepsy with cataplexy or sleep paralysis. Stimulants such as methylphenidate or modafinil treat sleepiness."],
    takeaway: "Narcolepsy tetrad: sleep attacks, cataplexy, hypnagogic hallucinations and sleep paralysis.",
  },
  'cms-neuro5-27': {
    stem: "A 72-year-old woman has {{a left pupil-involving CN III palsy with right hemiparesis||Ipsilateral oculomotor palsy and contralateral weakness.}}.",
    explain: ["Weber syndrome is a ventral midbrain stroke that hits the CN III fascicle and the cerebral peduncle, causing ipsilateral CN III palsy and contralateral hemiparesis."],
    takeaway: "Crossed findings localize to the brain stem: the cranial nerve tells you the level.",
  },
  'cms-neuro5-28': {
    stem: "A 40-year-old woman has brief spells of {{tingling that marches from the hand up the arm to the face||Sensory Jacksonian march.}} with a normal exam.",
    explain: ["Spreading numbness follows the homunculus in the primary somatosensory cortex of the parietal lobe. These are focal sensory seizures."],
    takeaway: "Motor march: frontal. Sensory march: parietal.",
  },
  'cms-neuro5-29': {
    stem: "A man with Parkinson disease has depression and {{wants to stop smoking||One drug can treat both.}}.",
    explain: ["Bupropion treats depression and aids smoking cessation, and its dopaminergic effect does not worsen parkinsonism. Avoid it with seizures or eating disorders."],
    takeaway: "Bupropion: depression plus smoking, without sexual side effects.",
  },
  'cms-neuro5-30': {
    stem: "A 72-year-old woman with Parkinson disease sees {{ghost-like figures since her levodopa dose was raised||New hallucinations after a dose change.}}.",
    explain: ["Visual hallucinations are a common dose-related effect of dopaminergic therapy. Lower the dose first; add quetiapine or pimavanserin if needed."],
    takeaway: "When a symptom follows a drug change, suspect the drug.",
  },
  'cms-neuro5-31': {
    stem: "A heavy smoker has months of back pain, then {{leg weakness, a T9 sensory level and loss of bowel and bladder control||Thoracic cord compression.}}, with thoracic spine tenderness.",
    explain: ["Epidural metastasis from lung or another cancer compresses the cord. Give dexamethasone and get an urgent MRI of the whole spine."],
    takeaway: "Function at treatment predicts function after: act before paralysis.",
  },
  'cms-neuro5-32': {
    stem: "A man is found {{unconscious in his trailer in the morning||A closed space with a heater.}} with pink mucosa, normal PO₂ and a nonfocal exam.",
    explain: ["Carbon monoxide binds hemoglobin and blocks oxygen delivery while pulse oximetry and PO₂ stay normal. Give 100% oxygen; hyperbaric oxygen helps with coma or neurologic signs."],
    takeaway: "Measure carboxyhemoglobin by co-oximetry.",
  },
  'cms-neuro5-33': {
    stem: "A 5-year-old girl has a clumsy gait, a cavus foot, a thin left leg and {{a sacral hair tuft||A skin marker of occult spinal dysraphism.}}.",
    explain: ["A tethered cord is stretched as the child grows, causing leg weakness, foot deformities and bladder problems. Sacral dimples, tufts and lipomas are clues."],
    takeaway: "Image the lumbar spine with MRI when a midline lumbosacral skin lesion has neurologic signs.",
  },
  'cms-neuro5-34': {
    stem: "A woman with AIDS has headache, aphasia and hemiparesis. CT shows {{multiple ring-enhancing lesions with edema||Multiple lesions favor an infection.}}.",
    explain: ["Multiple ring-enhancing lesions in AIDS are most likely toxoplasmosis. Treat with pyrimethamine, sulfadiazine and leucovorin; biopsy if there is no improvement in 2 weeks."],
    takeaway: "CD4 under 100 and positive Toxoplasma IgG: treat empirically.",
  },
  'cms-neuro5-35': {
    stem: "A man treated for lymphoma has 4 days of {{leg weakness, brisk reflexes and a sensory level at the nipples||A T4 cord level.}}.",
    explain: ["An upper motor neuron pattern with a sensory level means spinal cord compression, here most likely metastatic. Give steroids and get an emergency MRI."],
    takeaway: "A sensory level rules out polyneuropathy and GBS.",
  },
  'cms-neuro5-36': {
    stem: "A 62-year-old man has a year of dysarthria, dysphagia and hand wasting with {{brisk reflexes and a brisk jaw jerk||Upper and lower motor neuron signs together.}} and normal sensation.",
    explain: ["Combined upper and lower motor neuron signs in several regions without sensory loss is ALS. Riluzole and edaravone modestly slow it."],
    takeaway: "ALS spares sensation, eye movements and the bladder.",
  },
  'cms-neuro5-37': {
    stem: "A man with HIV has ring-enhancing lesions that {{grow after 2 weeks of pyrimethamine-sulfadiazine||Failure of toxoplasmosis treatment.}}.",
    explain: ["Lesions that fail to respond to toxoplasmosis treatment in AIDS suggest primary CNS lymphoma, linked to EBV. Brain biopsy confirms it."],
    takeaway: "CSF EBV DNA supports CNS lymphoma.",
  },
  'cms-neuro5-38': {
    stem: "A 67-year-old woman with {{treated hypertension||The main modifiable vascular risk.}} asks how to lower her risk of vascular dementia.",
    explain: ["Vascular dementia results from cumulative small strokes, so blood pressure control is the most effective prevention. Vitamins and fish oil do not help."],
    takeaway: "What prevents stroke prevents vascular dementia.",
  },
  'cms-neuro5-39': {
    stem: "A 45-year-old woman passes out, then has a {{sudden severe headache with neck stiffness||Thunderclap with meningismus.}}. Head CT is normal.",
    explain: ["CT can miss subarachnoid hemorrhage, especially hours later. Lumbar puncture for red cells and xanthochromia is the next step."],
    takeaway: "A normal CT does not exclude SAH.",
  },
  'cms-neuro5-40': {
    stem: "A 72-year-old woman with vascular disease has {{diplopia, dizziness and imbalance||Posterior circulation symptoms.}}.",
    explain: ["Double vision, vertigo and ataxia arise from the brain stem and cerebellum, supplied by the vertebrobasilar system. Vertebral artery atherosclerosis is the likely cause."],
    takeaway: "Anterior circulation: aphasia, neglect, monocular loss. Posterior: diplopia, vertigo, ataxia.",
  },
  'cms-neuro5-41': {
    stem: "On day 2 of alcohol detox, a 37-year-old woman is {{febrile, tachycardic, hypertensive and seeing snakes||Delirium tremens.}}.",
    explain: ["Delirium tremens needs benzodiazepines, such as chlordiazepoxide or lorazepam, titrated to symptoms. Antipsychotics lower the seizure threshold."],
    takeaway: "Benzodiazepines are the treatment for alcohol withdrawal at every stage.",
  },
  'cms-neuro5-42': {
    stem: "A 52-year-old woman has sudden sciatica with {{perineal numbness and foot weakness||Saddle anesthesia plus a motor deficit.}}. MRI shows a large central L4–5 herniation.",
    explain: ["Cauda equina syndrome from a massive disc herniation is a surgical emergency. Decompress with laminectomy and discectomy promptly to save bladder and leg function."],
    takeaway: "Saddle anesthesia or retention with back pain: emergency MRI and surgery.",
  },
  'cms-neuro5-43': {
    stem: "A 32-year-old getting {{neck chiropractic manipulation||A cause of vertebral artery dissection.}} has vertigo, hoarseness, a left Horner syndrome, left face and right body pain loss, and left ataxia.",
    explain: ["Lateral medullary (Wallenberg) syndrome comes from vertebral or PICA occlusion. Dissection from neck manipulation is a cause in young adults."],
    takeaway: "Wallenberg: crossed pain loss, hoarseness, dysphagia, Horner and ataxia, with no weakness.",
  },
  'cms-neuro5-44': {
    stem: "An obese woman has headaches, blurred vision and {{papilledema with opening pressure 290 and normal CSF||Raised pressure without a mass.}}.",
    explain: ["Idiopathic intracranial hypertension results from impaired CSF resorption. Treat with weight loss and acetazolamide, and monitor visual fields."],
    takeaway: "Rule out venous sinus thrombosis with MR venography.",
  },
  'cms-neuro5-45': {
    stem: "A 6-year-old briefly {{lost consciousness after a car crash||Brief LOC with a normal exam.}} and now has a normal neurologic exam.",
    explain: ["Concussion is a transient disturbance of brain function after trauma, with or without brief loss of consciousness, and a normal exam and imaging."],
    takeaway: "Concussion: cognitive and physical rest, then graded return.",
  },
  'cms-neuro5-46': {
    stem: "A 6-month-old after a {{short fall onto carpet||The story does not match the injuries.}} is lethargic with a bulging fontanelle, bilateral retinal hemorrhages and subdural blood along the falx.",
    explain: ["Subdural hemorrhage with retinal hemorrhages and an inconsistent history is abusive head trauma. Report it to child protective services and do a skeletal survey."],
    takeaway: "Short falls rarely cause subdural and retinal hemorrhages.",
  },
  'cms-neuro5-47': {
    stem: "A 67-year-old woman has leg pain after standing or walking that is {{relieved by bending forward or sitting||Flexion opens the spinal canal.}}.",
    explain: ["Neurogenic claudication from lumbar spinal stenosis improves with flexion. MRI shows the narrowing. Vascular claudication improves with rest alone."],
    takeaway: "Shopping-cart sign: leaning forward relieves stenosis pain.",
  },
  'cms-neuro5-48': {
    stem: "A 37-year-old woman has {{6 weeks of morning headaches with attention problems and a left arm drift||New progressive headache with focal signs.}}.",
    explain: ["A new, worsening headache that is worst in the morning, with cognitive change and focal deficits, suggests a brain tumor. Get an MRI with contrast."],
    takeaway: "Red flags: new pattern, progressive, morning, focal signs.",
  },
  'cms-neuro5-49': {
    stem: "A 77-year-old woman had {{radiation to the chest wall 15 years ago||Late fibrosis can trap the plexus.}} and now has a painful, swollen, numb, weak left arm. MRI shows fibrosis without a mass.",
    explain: ["Radiation-induced brachial plexopathy appears years after treatment with progressive weakness, numbness and lymphedema. A tumor recurrence is more often painful early and shows a mass."],
    takeaway: "Myokymia on EMG supports radiation plexopathy.",
  },
  'cms-neuro5-50': {
    stem: "A locked-in man {{clearly and repeatedly asks by blinking to stop life support and fluids||A competent patient's own decision.}}. His wife and sons agree; an estranged daughter does not.",
    explain: ["A competent adult may refuse any treatment, including ventilation and artificial hydration. His own wishes, not family disagreement, decide. No court order is needed."],
    takeaway: "Locked-in patients can have full capacity.",
  },
};

export default conciseOf(original, concise);
