import original from './neuro6.js';
import { conciseOf } from './concise.js';

// Neurology CMS Form 6 · Concise. Key, choices, labs, images and question IDs
// are the full form's (see concise.js).
const concise = {
  'cms-neuro6-1': {
    stem: "A 7-year-old girl on carbamazepine has 2 days of sleepiness, ataxia and diplopia {{a week after starting erythromycin||A macrolide that inhibits CYP3A4.}}.",
    explain: ["Erythromycin inhibits CYP3A4, raising carbamazepine levels. Toxicity causes drowsiness, nystagmus, diplopia and ataxia."],
    takeaway: "Check drug interactions whenever an antiseizure drug user starts an antibiotic.",
  },
  'cms-neuro6-2': {
    stem: "A 52-year-old smoker with vascular disease has leg pain {{only when standing, relieved within seconds by sitting, and none on an exercise bike||Posture, not exertion, drives the pain.}}.",
    explain: ["Pain triggered by standing and relieved by flexion (cycling, leaning on a cart) is neurogenic claudication from lumbar stenosis. Vascular claudication follows exertion in any posture."],
    takeaway: "A bike is painless in stenosis but painful in arterial disease.",
  },
  'cms-neuro6-3': {
    stem: "A 57-year-old woman drools on the left, and {{her left forehead does not wrinkle||Upper and lower face involved: a peripheral facial nerve lesion.}}. The rest of the exam is normal.",
    explain: ["Isolated peripheral facial weakness without other findings is Bell palsy. Glucocorticoids started within 72 hours improve recovery; no imaging is needed."],
    takeaway: "Forehead sparing means a central lesion and needs imaging.",
  },
  'cms-neuro6-4': {
    stem: "A heavy smoker with weight loss and jaundice has worsening night-time back pain, {{spastic leg weakness, a sensory level at the umbilicus and urinary hesitancy||Cord compression at T10.}}.",
    explain: ["Back pain that wakes a patient with cancer, then myelopathy, is epidural spinal cord compression from metastasis. Give steroids and get an urgent MRI."],
    takeaway: "Night pain and a sensory level in cancer: emergency MRI.",
  },
  'cms-neuro6-5': {
    stem: "A 67-year-old woman has buttock and leg pain after walking two blocks, {{relieved within a minute by sitting or bending forward||Flexion widens the canal.}}. Pulses are intact.",
    explain: ["Lumbar spinal stenosis causes neurogenic claudication relieved by flexion. Exam is often normal; extension is limited and painful."],
    takeaway: "Normal pulses plus positional relief: spinal, not vascular.",
  },
  'cms-neuro6-6': {
    stem: "A 77-year-old woman has {{20–30 seconds of vertigo after rolling over in bed||Brief positional vertigo.}} several times daily. Neurologic exam is normal.",
    explain: ["Benign paroxysmal positional vertigo is confirmed with the Dix-Hallpike maneuver, which provokes torsional nystagmus. The Epley maneuver repositions the canaliths."],
    takeaway: "BPPV: seconds. Vestibular neuritis: days. Ménière: hours with hearing loss.",
  },
  'cms-neuro6-7': {
    stem: "A year after a hand crush injury and casting, a 35-year-old woman has {{constant burning pain and cannot tolerate light touch||Pain far out of proportion, with allodynia.}}.",
    explain: ["Complex regional pain syndrome follows trauma or immobilization, with burning pain, allodynia, swelling and color or sweating changes. An abnormal sympathetic and inflammatory response drives it."],
    takeaway: "Early mobilization and physical therapy are central to treating CRPS.",
  },
  'cms-neuro6-8': {
    stem: "A 25-year-old woman with {{repeated admissions for abdominal pain, one after a sulfonamide||Drug-triggered attacks of abdominal pain.}} now has weakness, areflexia and fixed tachycardia.",
    explain: ["Acute intermittent porphyria causes attacks of abdominal pain, motor neuropathy, autonomic instability and psychiatric symptoms, triggered by drugs that induce heme synthesis. Urine porphobilinogen is high."],
    takeaway: "Treat porphyria attacks with hemin and glucose.",
  },
  'cms-neuro6-9': {
    stem: "A 62-year-old woman has 6 weeks of {{morning stiffness of the neck, shoulders and hips||Proximal girdle stiffness.}}, low-grade fever and weight loss. ESR is 110 mm/h.",
    explain: ["Polymyalgia rheumatica causes girdle pain and stiffness with a high ESR and normal strength and CK. It responds dramatically to low-dose prednisone."],
    takeaway: "Ask every PMR patient about giant cell arteritis symptoms.",
  },
  'cms-neuro6-10': {
    stem: "A stressed 57-year-old woman has daily right temple headaches {{worse with chewing, with tenderness under the zygomatic arch||Jaw-related pain.}}. ESR is 20 mm/h.",
    explain: ["Temporomandibular disorder causes temple pain worsened by chewing with jaw tenderness. A normal ESR makes giant cell arteritis unlikely."],
    takeaway: "Jaw claudication with a high ESR is GCA; jaw tenderness with a normal ESR is TMJ.",
  },
  'cms-neuro6-11': {
    stem: "A 42-year-old man has irritability, clumsiness and {{brief jerky movements he can suppress||Chorea.}}.",
    explain: ["Adult-onset chorea with personality change suggests Huntington disease. Imaging shows caudate atrophy, and genetic testing confirms the CAG expansion."],
    takeaway: "Huntington: chorea, psychiatric change, dementia, autosomal dominant.",
  },
  'cms-neuro6-12': {
    stem: "An 82-year-old man wakes with aphasia and a right drift. {{His pulse is irregular||ECG confirms the rhythm.}}, and he has hyperlipidemia and obesity.",
    explain: ["Atrial fibrillation is the strongest risk factor among those listed for a cardioembolic stroke. Anticoagulation reduces recurrence."],
    takeaway: "Use CHA₂DS₂-VASc to guide anticoagulation in AF.",
  },
  'cms-neuro6-13': {
    stem: "A 77-year-old man has memory loss, {{a wide-based gait and urinary incontinence||The classic triad.}}. MRI shows enlarged ventricles with little atrophy.",
    explain: ["Normal pressure hydrocephalus causes gait apraxia, incontinence and dementia. A high-volume lumbar puncture that improves gait predicts response to shunting."],
    takeaway: "NPH: wet, wobbly and wacky.",
  },
  'cms-neuro6-14': {
    stem: "A 42-year-old man has pain from the shoulder blade to the thumb and index finger {{worse with coughing, with a reduced biceps reflex||Valsalva-worsened radicular pain with a C6 reflex change.}}.",
    explain: ["Cervical root compression causes radiating arm pain worsened by Valsalva. A reduced biceps reflex and thumb numbness localize to C6."],
    takeaway: "C5: deltoid. C6: biceps, thumb. C7: triceps, middle finger. C8: hand intrinsics.",
  },
  'cms-neuro6-15': {
    stem: "A man has {{a right Horner syndrome, right palate paralysis, right face and left body pain loss||Crossed sensory loss with bulbar signs.}} and no limb weakness.",
    explain: ["Lateral medullary syndrome damages the spinal trigeminal nucleus, spinothalamic tract, nucleus ambiguus and sympathetic fibers. Limb strength is spared because the pyramids are medial."],
    takeaway: "Lateral medulla: PICA or vertebral artery.",
  },
  'cms-neuro6-16': {
    stem: "A 5-year-old girl has {{4 hours of acute ataxia and vomiting||Vomiting with ataxia raises concern for a posterior fossa process.}} 3 weeks after a viral infection.",
    explain: ["Postinfectious cerebellar ataxia is common, but vomiting and acute ataxia require head imaging to exclude a posterior fossa tumor, bleed or hydrocephalus first."],
    takeaway: "Image before assuming benign postviral ataxia when there are red flags.",
  },
  'cms-neuro6-17': {
    stem: "A woman with HIV and {{a CD4 count of 4/mm³||Profound immunosuppression.}} has fever, headache, confusion and a left hemiparesis with a left Babinski sign.",
    explain: ["Focal deficits in advanced AIDS suggest a mass lesion such as toxoplasmosis or lymphoma in the right hemisphere, with mass effect."],
    takeaway: "Focal signs plus low CD4: expect a mass lesion.",
  },
  'cms-neuro6-18': {
    stem: "An 87-year-old man on aspirin has 6 weeks of {{fluctuating headaches, lethargy and a right drift||Slowly evolving signs in an older adult on an antiplatelet drug.}} with bilateral Babinski signs.",
    explain: ["Chronic subdural hematoma presents with fluctuating headache, drowsiness and subtle focal signs in older adults, often after unremembered minor trauma."],
    takeaway: "Atrophy plus antiplatelets raises subdural risk.",
  },
  'cms-neuro6-19': {
    stem: "A 67-year-old woman has {{falls backward and impaired vertical gaze||Early falls plus supranuclear gaze palsy.}}, axial rigidity and slowed thinking.",
    explain: ["Progressive supranuclear palsy is a tauopathy with early backward falls, vertical gaze palsy, axial rigidity and poor levodopa response."],
    takeaway: "MRI may show midbrain atrophy (the hummingbird sign).",
  },
  'cms-neuro6-20': {
    stem: "An 80-year-old man {{faints when his head is turned, with pulse 40/min||Bradycardia triggered by neck movement.}}. ECG is normal.",
    explain: ["Carotid sinus hypersensitivity causes reflex bradycardia or hypotension with neck pressure or turning. The cardioinhibitory form may need a pacemaker."],
    takeaway: "Syncope with shaving, tight collars or head turning: carotid sinus.",
  },
  'cms-neuro6-21': {
    stem: "An 18-year-old woman with {{morning myoclonic jerks||Juvenile myoclonic epilepsy.}} has a tonic-clonic seizure and starts valproic acid.",
    explain: ["Valproate is highly teratogenic, causing neural tube defects. Women of childbearing age need folic acid and contraception counseling, or an alternative drug."],
    takeaway: "Lamotrigine or levetiracetam are often preferred in women who may become pregnant.",
  },
  'cms-neuro6-22': {
    stem: "A malnourished 67-year-old with alcohol use disorder is {{confused, with disconjugate gaze||Ophthalmoplegia with confusion.}}.",
    explain: ["Wernicke encephalopathy needs IV thiamine at once, before glucose. The triad of confusion, ophthalmoplegia and ataxia is often incomplete."],
    takeaway: "Thiamine before glucose, every time.",
  },
  'cms-neuro6-23': {
    stem: "A 62-year-old woman has {{2 hours of left hemiparesis, numbness and left field loss||Cortical signs that fully resolve.}}. Exam and CT are now normal.",
    explain: ["A transient cortical deficit involving motor, sensory and visual fields in one territory is a TIA, most likely from an embolus. Lacunar events do not cause field cuts."],
    takeaway: "Cortical signs (aphasia, neglect, field cut) point away from lacunes.",
  },
  'cms-neuro6-24': {
    stem: "A farm worker has {{bradycardia, sweating, vomiting and pinpoint pupils||A cholinergic toxidrome.}} while picking peaches.",
    explain: ["Organophosphate pesticides inhibit acetylcholinesterase and are absorbed through skin. Staff should wear gloves and remove the patient's clothing; treat with atropine and pralidoxime."],
    takeaway: "Decontaminate first in organophosphate poisoning.",
  },
  'cms-neuro6-25': {
    stem: "A man with ALS has dyspnea {{worse lying flat, with the abdomen drawn in on inspiration||Paradoxical abdominal motion.}}.",
    explain: ["Diaphragm weakness causes orthopnea and paradoxical inward abdominal motion with inspiration. Track forced vital capacity and consider noninvasive ventilation."],
    takeaway: "Orthopnea in neuromuscular disease: think diaphragm, not heart.",
  },
  'cms-neuro6-26': {
    stem: "A 14-month-old {{cries when his pacifier is taken, then stops breathing, turns blue and goes rigid||Provoked by upset, then apnea.}}, recovering fully.",
    explain: ["Cyanotic breath-holding spells follow crying from frustration, then apnea, cyanosis and brief loss of consciousness. They are benign; check for iron deficiency."],
    takeaway: "Breath-holding spells: a trigger first, then crying, then apnea.",
  },
  'cms-neuro6-27': {
    stem: "A 22-year-old woman has painful loss of vision in the right eye to 20/200 with {{a relative afferent pupillary defect||Sluggish direct but normal consensual response.}} and a normal fundus.",
    explain: ["Optic neuritis causes painful monocular vision loss with an afferent pupillary defect. A normal disc means retrobulbar involvement of CN II. It is often the first sign of MS."],
    takeaway: "Brain MRI after optic neuritis predicts MS risk.",
  },
  'cms-neuro6-28': {
    stem: "A stressed 22-year-old {{once could not move for a few seconds on waking||A single episode of sleep paralysis.}} after sleeping on the beach.",
    explain: ["Isolated sleep paralysis is common, especially with sleep deprivation or stress. With no sleepiness or cataplexy, reassurance is enough."],
    takeaway: "One episode alone is not narcolepsy.",
  },
  'cms-neuro6-29': {
    stem: "An 82-year-old woman has neck pain, {{hand wasting with absent triceps reflexes, but brisk leg reflexes and Babinski signs||Lower motor neuron signs at the level and upper motor neuron signs below.}}.",
    explain: ["Cervical spondylotic myelopathy compresses roots and cord. It causes arm lower motor neuron signs and spastic legs with gait instability. MRI confirms; surgery may be needed."],
    takeaway: "Most common cause of myelopathy in older adults.",
  },
  'cms-neuro6-30': {
    stem: "A man has a month of band-like pain, then {{leg weakness, brisk reflexes and a sensory level below the costal margin||Thoracic cord compression.}}.",
    explain: ["Thoracic radicular pain followed by myelopathy suggests epidural spinal cord compression. Start IV dexamethasone right away to reduce edema, then get imaging."],
    takeaway: "Steroids first, then MRI and definitive treatment.",
  },
  'cms-neuro6-31': {
    stem: "A 67-year-old woman has {{sudden right facial weakness with right hearing loss and right ataxia||CN VII, CN VIII and cerebellar signs together.}}.",
    explain: ["Lateral pontine syndrome from AICA occlusion affects the facial and vestibulocochlear nuclei and the middle cerebellar peduncle."],
    takeaway: "AICA: facial palsy, deafness and ataxia.",
  },
  'cms-neuro6-32': {
    stem: "After seeing something upsetting, a man reports sudden blindness but {{flinches at a rapid hand movement and seems unconcerned||Inconsistent findings and la belle indifférence.}}. Workup is normal.",
    explain: ["Conversion disorder causes neurologic symptoms inconsistent with disease, often after stress. The symptoms are not intentionally produced, unlike malingering."],
    takeaway: "Malingering seeks external gain; conversion does not.",
  },
  'cms-neuro6-33': {
    stem: "A 72-year-old woman has severe ear pain, {{a rash in the ear canal||Vesicles in the external ear.}}, facial palsy, hearing loss and nystagmus.",
    explain: ["Ramsay Hunt syndrome is VZV reactivation in the geniculate ganglion, causing facial palsy, ear vesicles and often CN VIII involvement. Treat with antivirals and steroids."],
    takeaway: "Recovery is worse than in Bell palsy.",
  },
  'cms-neuro6-34': {
    stem: "A 47-year-old woman has a {{thunderclap headache with a dilated nonreactive right pupil||A blown pupil with subarachnoid bleeding.}} and meningismus.",
    explain: ["A ruptured posterior communicating artery aneurysm compresses CN III, affecting the pupil first. Subarachnoid blood causes meningismus."],
    takeaway: "PComm aneurysm: the classic painful CN III palsy.",
  },
  'cms-neuro6-35': {
    stem: "A 37-year-old man with schizophrenia on {{fluphenazine||A high-potency typical antipsychotic.}} has 6 months of tremor, rigidity and slowness.",
    explain: ["Drug-induced parkinsonism from D₂ blockade improves when the causative antipsychotic is stopped or switched to one with lower D₂ potency."],
    takeaway: "Drug-induced parkinsonism is often symmetric, but not always.",
  },
  'cms-neuro6-36': {
    stem: "A 25-year-old woman has a year of daytime sleepiness despite enough sleep and {{vivid frightening images as she falls asleep or wakes||Hypnagogic and hypnopompic hallucinations.}}.",
    explain: ["Narcolepsy causes excessive daytime sleepiness with refreshing naps and REM intrusions such as hallucinations, sleep paralysis and cataplexy."],
    takeaway: "Confirm with polysomnography and a multiple sleep latency test.",
  },
  'cms-neuro6-37': {
    stem: "A 56-year-old woman has a focal seizure and right leg weakness from {{a uniformly enhancing parasagittal mass||Dural-based and homogeneous.}}.",
    explain: ["Meningiomas are extra-axial dural tumors that enhance homogeneously, often parasagittal, compressing the leg area of the motor cortex."],
    takeaway: "Most meningiomas are benign and curable with resection.",
  },
  'cms-neuro6-38': {
    stem: "A man with atrial fibrillation suddenly {{walks into objects on his right||A right visual field loss.}} with normal strength and sensation.",
    explain: ["An isolated right homonymous hemianopia comes from the left occipital lobe, supplied by the left posterior cerebral artery. AF is the embolic source."],
    takeaway: "Isolated field cut: PCA. Field cut with weakness or aphasia: MCA.",
  },
  'cms-neuro6-39': {
    stem: "After chemotherapy for Hodgkin disease, a 35-year-old woman has {{2 weeks of slowly worsening headache||A subacute meningitis.}}. CSF is shown.",
    explain: ["Subacute meningitis with very low glucose and mononuclear cells in an immunosuppressed patient suggests cryptococcus. Treat with amphotericin B plus flucytosine."],
    takeaway: "Send CSF cryptococcal antigen and measure opening pressure.",
  },
  'cms-neuro6-40': {
    stem: "A 52-year-old woman has {{night-time hand numbness with a positive Tinel sign at the wrist||Median nerve signs.}} and treated hypothyroidism.",
    explain: ["Carpal tunnel syndrome is entrapment of the median nerve under the transverse carpal ligament. Hypothyroidism, pregnancy, diabetes and RA are risks."],
    takeaway: "Start with night splints; release surgery for weakness or thenar atrophy.",
  },
  'cms-neuro6-41': {
    stem: "After a fall from a horse, a man {{regains arm strength but still has weak hands and legs||Central cord damage.}}. MRI shows cord contusion at C3–C4.",
    explain: ["The form keys high-dose methylprednisolone for acute traumatic cord injury, a once-standard therapy. Current guidance gives it a limited role, if any."],
    takeaway: "Central cord syndrome: arms worse than legs, hands worst.",
  },
  'cms-neuro6-42': {
    stem: "A man who drinks 12–14 beers daily is {{disoriented, tremulous, sweating and picking at the air||Autonomic hyperactivity with hallucinations.}}.",
    explain: ["Delirium tremens is alcohol withdrawal with autonomic instability and delirium, typically 2–4 days after the last drink. Treat with benzodiazepines."],
    takeaway: "DTs carry significant mortality: monitor closely.",
  },
  'cms-neuro6-43': {
    stem: "A 6-month-old with spasms has {{ash-leaf spots and a subependymal calcification||Hypopigmented macules plus periventricular nodules.}}. His father has facial lesions and seizures.",
    explain: ["Tuberous sclerosis is autosomal dominant, with ash-leaf spots, facial angiofibromas, subependymal nodules, seizures and intellectual disability."],
    takeaway: "Infantile spasms in TSC respond well to vigabatrin.",
  },
  'cms-neuro6-44': {
    stem: "A heavy smoker with a lung nodule has proximal weakness, dry mouth and {{an incremental motor response on repetitive stimulation||Facilitation.}}.",
    explain: ["Lambert–Eaton syndrome is caused by antibodies to presynaptic calcium channels, often with small cell lung cancer. Not smoking would have prevented the cancer."],
    takeaway: "LEMS improves with use; myasthenia gets worse.",
  },
  'cms-neuro6-45': {
    stem: "A construction worker has a month of {{low back pain with a normal neurologic exam||No radicular signs.}}.",
    explain: ["Nonspecific mechanical back pain is managed by staying active, avoiding heavy lifting while it hurts and learning good body mechanics. Bed rest delays recovery."],
    takeaway: "Most back pain resolves within weeks.",
  },
  'cms-neuro6-46': {
    stem: "A man has neck pain, hand wasting and {{a cape-like loss of pain sensation over the shoulders||Pain loss in the crossing fibers.}}.",
    explain: ["A syrinx expands in the central cervical cord, damaging crossing spinothalamic fibers and anterior horn cells. It can follow trauma or Chiari malformation."],
    takeaway: "Syrinx: cape distribution, hand atrophy, preserved touch.",
  },
  'cms-neuro6-47': {
    stem: "A 13-year-old who travels to {{rural Mexico||Endemic area.}} has focal seizures. Head CT is shown.",
    explain: ["Cysticercosis comes from swallowing Taenia solium eggs from a tapeworm carrier. Check household members' stool for eggs to find the source."],
    takeaway: "Neurocysticercosis is a leading cause of adult-onset epilepsy worldwide.",
  },
  'cms-neuro6-48': {
    stem: "A year after medulloblastoma resection, a 6-year-old has {{leg weakness, numbness and incontinence||Signs below the original tumor site.}}.",
    explain: ["Medulloblastoma spreads through CSF to the spinal leptomeninges, causing drop metastases. Imaging of the whole neuraxis is part of staging and follow-up."],
    takeaway: "Medulloblastoma: cerebellar vermis tumor of childhood with CSF spread.",
  },
  'cms-neuro6-49': {
    stem: "A woman has headache, vomiting and a seizure with {{BP 230/140||A hypertensive emergency.}}. The fundus is shown.",
    explain: ["Hypertensive encephalopathy needs controlled IV blood pressure lowering. Nitroprusside, labetalol, nicardipine or clevidipine are options; reduce MAP by about 25% in the first hour."],
    takeaway: "Avoid lowering too fast; ischemia can follow.",
  },
  'cms-neuro6-50': {
    stem: "A 42-year-old woman has bilateral optic neuritis and {{a cord lesion spanning T3 to T6||A longitudinally extensive myelitis.}}. CSF has no oligoclonal bands.",
    explain: ["Neuromyelitis optica causes severe optic neuritis and myelitis over three or more segments. Aquaporin-4 antibodies confirm it."],
    takeaway: "Some MS drugs worsen NMO; diagnose correctly.",
  },
};

export default conciseOf(original, concise);
