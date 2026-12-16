import original from './neuro4.js';
import { conciseOf } from './concise.js';

// Neurology CMS Form 4 · Concise. Key, choices, labs, images and question IDs
// are the full form's (see concise.js).
const concise = {
  'cms-neuro4-1': {
    stem: "A 27-year-old man has 2 years of {{cramps and weakness right after brief exercise||Early exercise intolerance points to a defect in muscle glycogen use.}} with dark urine. Exam between episodes is normal.",
    explain: ["Without muscle glycogen phosphorylase, muscle cannot use glycogen at the start of exercise. Cramps, rhabdomyolysis and myoglobinuria follow, often with a second-wind phenomenon."],
    takeaway: "McArdle disease: exercise cramps, myoglobinuria and no rise in venous lactate with forearm exercise.",
  },
  'cms-neuro4-2': {
    stem: "A 77-year-old woman with mild Alzheimer dementia has {{3 hours of sudden fluctuating agitation, drowsiness and visual hallucinations||Acute, fluctuating attention is delirium until proven otherwise.}}. She is on diuretics and has no focal deficits.",
    explain: ["Acute onset with fluctuating alertness and hallucinations is delirium. In an older woman, urinary tract infection is the most common reversible trigger, so urinalysis is the test most likely to be abnormal."],
    takeaway: "Dementia raises the risk of delirium. Always hunt for infection, drugs and metabolic causes.",
  },
  'cms-neuro4-3': {
    stem: "A 77-year-old woman with hypertension and prior MI on aspirin has 4 months of decline. MRI shows {{multiple small cortical and thalamic infarcts||Small-vessel strokes respond to risk-factor control, not anticoagulation.}}.",
    explain: ["Vascular cognitive impairment from small-vessel disease is managed with blood pressure control and antiplatelet therapy, which she already takes. Anticoagulation adds bleeding risk without a cardioembolic source, and vitamin E has no benefit."],
    takeaway: "Anticoagulate for atrial fibrillation or another embolic source, not for lacunar disease.",
  },
  'cms-neuro4-4': {
    stem: "A 62-year-old woman with long-standing diabetes has painful horizontal diplopia, {{worse at distance, with weak left eye abduction||Horizontal diplopia worse at distance localizes to the lateral rectus.}}.",
    explain: ["Weak abduction with horizontal diplopia worst at distance is a CN VI palsy. In diabetes, microvascular ischemia of the nerve is a common cause and usually recovers over weeks."],
    takeaway: "CN VI: horizontal diplopia, worse at distance and toward the affected side.",
  },
  'cms-neuro4-5': {
    stem: "A 35-year-old man has double vision on right gaze. {{The left eye fails to adduct while the right eye shows abducting nystagmus||Adduction failure with contralateral nystagmus is an INO.}}.",
    explain: ["Internuclear ophthalmoplegia comes from a lesion in the medial longitudinal fasciculus, which links the CN VI nucleus to the opposite CN III nucleus. In a young adult, MS is the classic cause."],
    takeaway: "The INO is named for the eye that fails to adduct. Convergence is usually preserved.",
  },
  'cms-neuro4-6': {
    stem: "A 47-year-old woman with {{chronic alcohol use||Thiamine deficiency is common in heavy drinkers.}} arrives intoxicated with a normal exam.",
    explain: ["Thiamine given before glucose prevents Wernicke encephalopathy and its sequel, Korsakoff syndrome, whose hallmark is anterograde amnesia with confabulation."],
    takeaway: "Give thiamine before glucose to any malnourished or alcohol-dependent patient.",
  },
  'cms-neuro4-7': {
    stem: "An 82-year-old woman has 6 months of {{aching shoulders||Proximal girdle pain with high ESR in an older adult.}} and bitemporal headache. Strength and fundi are normal. ESR is 120 mm/h.",
    explain: ["Polymyalgia rheumatica causes proximal pain and stiffness with a high ESR but normal strength and CK. It overlaps with giant cell arteritis, so ask about headache, jaw claudication and vision."],
    takeaway: "PMR responds dramatically to low-dose prednisone. Normal strength separates it from polymyositis.",
  },
  'cms-neuro4-8': {
    stem: "A 57-year-old nightclub manager has slowly worsening hearing, worse on the right. {{Weber lateralizes left and air conduction beats bone conduction on both sides||Weber away from the bad ear with Rinne positive is sensorineural loss.}}.",
    explain: ["In sensorineural loss, Weber lateralizes to the better ear and Rinne stays normal (AC > BC). Years of loud music cause noise-induced cochlear hair-cell damage."],
    takeaway: "Conductive loss: Weber toward the bad ear, BC > AC. Sensorineural: Weber away, AC > BC.",
  },
  'cms-neuro4-9': {
    stem: "A 77-year-old man has 3 weeks of fever, weight loss, {{severe headache and hip and shoulder pain||Headache plus PMR symptoms in an older adult suggests giant cell arteritis.}}. ESR is 85 mm/h.",
    explain: ["Giant cell arteritis is confirmed with temporal artery biopsy. Start glucocorticoids right away if vision is threatened; biopsy remains reliable for days to weeks after treatment begins."],
    takeaway: "New headache after 50 with a high ESR: think GCA and protect the eyes.",
  },
  'cms-neuro4-10': {
    stem: "A 42-year-old man has a week of back pain {{radiating down the back of the leg to the lateral foot||S1 radiculopathy without red flags.}}. Strength and reflexes are normal and there are no bladder symptoms.",
    explain: ["Acute sciatica without weakness, saddle anesthesia or bladder changes is managed conservatively with NSAIDs and staying active. Most cases improve within weeks without imaging."],
    takeaway: "Image early only with red flags: progressive deficits, cauda equina signs, cancer, infection.",
  },
  'cms-neuro4-11': {
    stem: "A 47-year-old woman has {{6 months of progressive vision loss||Gradual loss with the fundus findings shown.}} to 20/180. A fundus photograph is shown.",
    explain: ["The fundus shows changes of diabetic retinopathy, such as hemorrhages, exudates and neovascularization. Macular edema and proliferative disease are leading causes of vision loss in working-age adults."],
    takeaway: "Screen diabetic patients with yearly dilated eye exams.",
  },
  'cms-neuro4-12': {
    stem: "A 42-year-old immigrant has {{anesthetic skin patches on the cool nose and ears with thickened peroneal nerves||Sensory loss in cool skin plus palpable nerves suggests Mycobacterium leprae.}} and coarsened facial features.",
    explain: ["Leprosy favors cooler body regions and infiltrates peripheral nerves, causing patchy anesthesia and nerve thickening. It is a leading treatable cause of neuropathy worldwide."],
    takeaway: "Hypopigmented anesthetic patches plus enlarged nerves: think Hansen disease.",
  },
  'cms-neuro4-13': {
    stem: "A 77-year-old man has 3 weeks of lethargy, then a seizure. He has {{multifocal myoclonus and absent reflexes||Asterixis or myoclonus with encephalopathy suggests a metabolic cause.}} without focal signs. Labs are shown.",
    explain: ["BUN 105 and creatinine 5.3 show severe renal failure. Uremic encephalopathy causes confusion, myoclonus and seizures, and responds to dialysis. The nonfocal exam argues against a subdural."],
    takeaway: "Uremia: encephalopathy, asterixis, myoclonus, seizures, pericarditis and bleeding.",
  },
  'cms-neuro4-14': {
    stem: "A 40-year-old man has left buttock and thigh pain {{worse with coughing||Pain with Valsalva points to nerve-root compression.}}, an absent left ankle reflex and a positive crossed straight-leg raise. Imaging is shown.",
    explain: ["An absent ankle reflex localizes to S1, and a crossed straight-leg raise is highly specific for a herniated disc. MRI shows the herniated L5–S1 nucleus pulposus."],
    takeaway: "Crossed straight-leg raise is specific; ipsilateral straight-leg raise is sensitive.",
  },
  'cms-neuro4-15': {
    stem: "A 52-year-old man cannot fall asleep because of {{a crawling urge to move his legs that is worse at night and eased by moving||Classic restless legs syndrome.}}. Labs are shown.",
    explain: ["Restless legs syndrome is treated with a dopamine agonist such as ropinirole or with an α2δ ligand. A ferritin of 15 ng/mL also calls for iron replacement."],
    takeaway: "Check ferritin in RLS and replace iron if it is below about 75 ng/mL.",
  },
  'cms-neuro4-16': {
    stem: "A 57-year-old man has {{5 years of chorea and now dementia||Chorea plus cognitive decline suggests Huntington disease.}}. His father died at 28 before symptoms could show.",
    explain: ["Huntington disease is an autosomal dominant CAG repeat disorder. Loss of striatal GABAergic neurons produces caudate atrophy and boxcar enlargement of the lateral ventricles."],
    takeaway: "An early parental death can hide an autosomal dominant family history.",
  },
  'cms-neuro4-17': {
    stem: "A 47-year-old woman has a thunderclap headache with subarachnoid blood. {{Left ptosis, a dilated left pupil and impaired adduction||A painful pupil-involving CN III palsy suggests compression by an aneurysm.}}.",
    explain: ["A posterior communicating artery aneurysm sits beside CN III and compresses its superficial pupillary fibers first. Rupture causes subarachnoid hemorrhage."],
    takeaway: "Pupil-involving CN III palsy: PComm aneurysm. Pupil-sparing: diabetic ischemia.",
  },
  'cms-neuro4-18': {
    stem: "A 72-year-old woman taking several GI drugs develops {{tongue licking and jaw movements||Orobuccal dyskinesia after long-term dopamine blockade.}} and mild slowness.",
    explain: ["Metoclopramide blocks D₂ receptors and can cause tardive dyskinesia and parkinsonism, especially in older women. Stop it as soon as possible."],
    takeaway: "Limit metoclopramide to 12 weeks because of tardive dyskinesia risk.",
  },
  'cms-neuro4-19': {
    stem: "A 22-year-old woman has episodes of optic neuritis, hemiparesis and bladder urgency. MRI shows periventricular and cerebellar white matter lesions. {{She is of northern European descent||Weigh genetic background against the other risk factors listed.}}.",
    explain: ["Multiple sclerosis is most common in people of northern European ancestry. Of the options, ancestry is the strongest risk; trauma and oral contraceptives do not cause MS, and a warm climate lowers risk."],
    takeaway: "MS risk factors: female sex, northern European ancestry, higher latitude, low vitamin D, EBV, smoking.",
  },
  'cms-neuro4-20': {
    stem: "{{Four days after admission||The timing fits withdrawal from a substance stopped at admission.}} for a femur fracture, a 32-year-old man is febrile, tachycardic, hypertensive, diaphoretic and disoriented, picking at his sheets.",
    explain: ["Delirium tremens begins 48–96 hours after the last drink, with autonomic hyperactivity, hallucinations and confusion. Treat with benzodiazepines."],
    takeaway: "Hospital day 2–4 with tremor, fever and delirium: assume alcohol withdrawal.",
  },
  'cms-neuro4-21': {
    stem: "A 57-year-old woman with metastatic breast cancer is tearful and {{asks again for more morphine||Requests for more opioid in progressive cancer usually mean more pain.}} after last month's increase did not control her pain.",
    explain: ["Progressive cancer often causes rising pain. Repeated requests for more analgesia in this setting are most often inadequate pain control, sometimes called pseudoaddiction, rather than drug misuse."],
    takeaway: "Treat cancer pain to effect; distress resolves when pain is controlled.",
  },
  'cms-neuro4-22': {
    stem: "A 62-year-old former smoker has {{left arm weakness and light-headedness when he plays tennis||Arm exercise that causes brain-stem symptoms suggests flow reversal in the vertebral artery.}}. Left arm pressure is 14 mm Hg lower with a weak radial pulse.",
    explain: ["Proximal left subclavian stenosis lets the exercising arm draw blood backward from the vertebral artery. MR or CT angiography shows the stenosis and the reversed flow."],
    takeaway: "Subclavian steal: arm-pressure difference over 15 mm Hg plus vertebrobasilar symptoms with arm use.",
  },
  'cms-neuro4-23': {
    stem: "A 35-year-old man with dermatomyositis on long-term high-dose prednisone has new weakness. He is {{cushingoid, and CK and aldolase are now normal||Normal muscle enzymes argue against active myositis.}}.",
    explain: ["Steroid myopathy causes proximal weakness with normal muscle enzymes. A flare of myositis would raise CK. Tapering the steroid is the treatment."],
    takeaway: "Weakness on steroids with normal CK: think steroid myopathy, not a flare.",
  },
  'cms-neuro4-24': {
    stem: "A 72-year-old woman has 3 weeks of confusion and dyspraxia. Her drugs include {{diphenhydramine, ranitidine and the newly added meperidine||Several drugs with anticholinergic effects.}}.",
    explain: ["Anticholinergic and sedating drugs commonly cause reversible cognitive decline in older adults. Stop them before labeling her as having dementia."],
    takeaway: "Review the Beers list: diphenhydramine and meperidine are poor choices in older adults.",
  },
  'cms-neuro4-25': {
    stem: "A 62-year-old man has {{8 weeks of rapid dementia, ataxia and startle myoclonus||Very fast cognitive decline with myoclonus suggests a prion disease.}}.",
    explain: ["Creutzfeldt–Jakob disease progresses over weeks to months. Look for periodic sharp-wave complexes on EEG, CSF 14-3-3 or RT-QuIC, and cortical ribboning on diffusion MRI."],
    takeaway: "Rapidly progressive dementia plus myoclonus: CJD.",
  },
  'cms-neuro4-26': {
    stem: "A 72-year-old man with {{right-sided pneumonia||The pneumonia pathogen can also seed the meninges.}} that did not improve on antibiotics now has fever, coma and neck stiffness.",
    explain: ["Streptococcus pneumoniae is the most common cause of bacterial meningitis in adults and often follows pneumonia. Treat empirically with vancomycin, ceftriaxone, ampicillin for Listeria over 50, and dexamethasone."],
    takeaway: "Pneumonia plus meningitis in an adult: pneumococcus.",
  },
  'cms-neuro4-27': {
    stem: "A 37-year-old woman has foot drop with {{numbness over the lateral shin and dorsal foot||Weak dorsiflexion with this sensory pattern localizes to the common fibular nerve.}}. Reflexes are normal.",
    explain: ["The common fibular nerve is compressed at the fibular head, often by habitual leg crossing or weight loss. Avoiding pressure there usually brings recovery."],
    takeaway: "Fibular palsy spares ankle inversion and the ankle reflex, unlike an L5 radiculopathy.",
  },
  'cms-neuro4-28': {
    stem: "An 82-year-old woman who {{has fallen several times||Repeated falls in an older adult can tear bridging veins.}} has 4 days of confusion, a right pronator drift and a right Babinski sign.",
    explain: ["A chronic subdural hematoma presents with slowly progressive confusion and subtle focal signs in older adults, often after minor or forgotten falls. Brain atrophy stretches bridging veins."],
    takeaway: "Order a head CT in an older adult with falls and new confusion.",
  },
  'cms-neuro4-29': {
    stem: "A 58-year-old man has {{right amaurosis fugax and transient left hand weakness||Ipsilateral eye and contralateral limb symptoms share one artery.}}.",
    explain: ["The right internal carotid supplies both the right ophthalmic artery and the right hemisphere. Emboli from an ulcerated plaque there cause right monocular blindness and left limb weakness."],
    takeaway: "Order carotid duplex; endarterectomy helps symptomatic stenosis of 70–99%.",
  },
  'cms-neuro4-30': {
    stem: "An 18-year-old man wakes with ear pain and {{weakness of the whole left face, forehead included||Upper and lower facial weakness localizes to the facial nerve.}}.",
    explain: ["Weakness of the forehead and lower face points to a peripheral CN VII lesion, as in Bell palsy. A central lesion spares the forehead because of bilateral cortical input."],
    takeaway: "Treat Bell palsy within 72 hours with glucocorticoids.",
  },
  'cms-neuro4-31': {
    stem: "A 22-year-old has weekly throbbing headaches {{preceded by 20 minutes of bright spots||Visual aura: migraine.}} and needs fewer of them.",
    explain: ["Frequent migraines call for preventive therapy. β-Blockers such as propranolol are first-line, along with topiramate, amitriptyline or CGRP agents. Ergotamine aborts attacks but does not prevent them."],
    takeaway: "Offer prophylaxis for frequent or disabling migraine.",
  },
  'cms-neuro4-32': {
    stem: "A 62-year-old woman has {{burning cheek pain followed by a vesicular facial rash||Dermatomal pain then vesicles: herpes zoster.}}. She cares for unvaccinated grandchildren aged 1 and 3.",
    explain: ["Zoster vesicles contain varicella-zoster virus that can cause chickenpox in nonimmune contacts. Avoiding contact until the lesions crust over prevents transmission."],
    takeaway: "Zoster is contagious, as chickenpox, until all lesions have crusted.",
  },
  'cms-neuro4-33': {
    stem: "After a dashboard injury, a 17-year-old has a {{frontal lobe contusion||Consider what the frontal lobes do.}}.",
    explain: ["The prefrontal cortex handles executive function: planning, judgment, abstraction and behavioral control. Frontal injury impairs conceptual planning and can change personality."],
    takeaway: "Frontal: executive and behavior. Parietal: spatial. Occipitotemporal: face recognition. Cerebellum: coordination.",
  },
  'cms-neuro4-34': {
    stem: "A 57-year-old woman on {{monthly cisplatin||A platinum drug that damages dorsal root ganglia.}} for ovarian cancer has 4 weeks of tingling, absent reflexes, loss of vibration and proprioception, and a positive Romberg sign.",
    explain: ["Cisplatin causes a dose-related sensory neuronopathy that affects large fibers, so vibration, proprioception and reflexes are lost while strength is spared. Lhermitte sign can occur."],
    takeaway: "Neurotoxic chemotherapy: cisplatin, vincristine, taxanes and bortezomib.",
  },
  'cms-neuro4-35': {
    stem: "A healthy 6-month-old girl has {{bilateral hearing loss on repeated screening||The most common nongenetic cause of congenital sensorineural hearing loss.}}. Pregnancy was uncomplicated.",
    explain: ["Congenital CMV is the most common congenital infection and the leading nongenetic cause of sensorineural hearing loss. Most infected newborns look normal at birth."],
    takeaway: "Congenital CMV: hearing loss, periventricular calcifications and microcephaly.",
  },
  'cms-neuro4-36': {
    stem: "A 57-year-old heavy drinker has ascites, occult GI blood loss, slowed responses and {{handwriting that has turned into a scribble||Constructional apraxia is an early sign of a metabolic encephalopathy.}}. Labs are shown.",
    explain: ["Hepatic encephalopathy, often triggered by GI bleeding, comes from ammonia and other gut toxins. Lactulose acidifies the colon and traps ammonia as ammonium. Rifaximin can be added."],
    takeaway: "Look for the trigger: bleeding, infection, sedatives, constipation, hypokalemia.",
  },
  'cms-neuro4-37': {
    stem: "A 32-year-old woman has right arm and leg weakness with a right Babinski sign, {{right-sided vibration loss and left-sided pain and temperature loss||Split sensory loss across the body.}}. Cranial nerves are intact.",
    explain: ["Brown-Séquard syndrome is a hemisection of the spinal cord. Ipsilateral corticospinal and dorsal column loss with contralateral spinothalamic loss localizes to the cord."],
    takeaway: "Spinothalamic fibers cross near entry; dorsal columns cross in the medulla.",
  },
  'cms-neuro4-38': {
    stem: "A 72-year-old man with Parkinson disease develops {{paranoid visual hallucinations after his levodopa dose was raised||Psychosis from dopaminergic drugs.}}.",
    explain: ["If the dopaminergic dose cannot be lowered, use an antipsychotic with little D₂ blockade, such as quetiapine, clozapine or pimavanserin. Haloperidol would worsen parkinsonism."],
    takeaway: "Avoid typical antipsychotics in Parkinson and Lewy body disease.",
  },
  'cms-neuro4-39': {
    stem: "A 72-year-old retired professor has a month of forgetfulness, early waking, weight loss and {{loss of pleasure and poor effort on testing||Depressed mood with an 'I don't know' approach to testing suggests pseudodementia.}}.",
    explain: ["Major depression in older adults can mimic dementia, with poor effort and slowed responses. Sleep, appetite and anhedonia point to depression, which can improve with treatment."],
    takeaway: "Screen for depression in every older adult with new memory complaints.",
  },
  'cms-neuro4-40': {
    stem: "A 77-year-old man with Parkinson disease {{yells and strikes out in his sleep as if acting out dreams||Loss of normal REM atonia.}}.",
    explain: ["REM sleep behavior disorder is confirmed by polysomnography showing REM sleep without atonia. It is linked to synucleinopathies and may precede them by years."],
    takeaway: "Treat with melatonin or clonazepam and make the bedroom safe.",
  },
  'cms-neuro4-41': {
    stem: "A 42-year-old woman on {{bupropion||This antidepressant lowers the seizure threshold.}} and lithium has several brief staring and blinking spells. Exam is nonfocal.",
    explain: ["Bupropion lowers the seizure threshold in a dose-dependent way, and brief staring with automatisms suggests focal seizures. Avoid it in seizure and eating disorders."],
    takeaway: "Bupropion is contraindicated with seizures, bulimia and anorexia.",
  },
  'cms-neuro4-42': {
    stem: "A man with HIV and {{a CD4 count of 78/mm³||Below 100, think toxoplasmosis.}} has left arm clumsiness and a ring-enhancing right parietal lesion.",
    explain: ["Ring-enhancing lesions with a CD4 below 100 are treated empirically for toxoplasmosis with pyrimethamine, sulfadiazine and leucovorin. Biopsy only if there is no response in 2 weeks."],
    takeaway: "Multiple lesions favor toxoplasmosis; a single periventricular lesion with EBV DNA favors CNS lymphoma.",
  },
  'cms-neuro4-43': {
    stem: "A 32-year-old woman has a {{sudden severe headache||Thunderclap onset.}} then somnolence. CT is normal. CSF is shown.",
    explain: ["CT can miss subarachnoid hemorrhage. Pink, xanthochromic CSF with many red cells that do not clear confirms it. Next comes CT angiography to find the aneurysm."],
    takeaway: "Normal CT with a thunderclap headache: do a lumbar puncture.",
  },
  'cms-neuro4-44': {
    stem: "A 62-year-old woman with widespread bone metastases has new incontinence, a distended bladder, {{lumbar spinal tenderness and decreased anal tone||Sacral root signs suggest compression below the cord.}}.",
    explain: ["Overflow incontinence with low sphincter tone points to cauda equina compression by metastases. Give dexamethasone and get an urgent MRI for radiation or surgery."],
    takeaway: "Cauda equina: saddle anesthesia, urinary retention and lost anal tone.",
  },
  'cms-neuro4-45': {
    stem: "A 52-year-old former heavy smoker with {{hemoptysis||Look for a lung tumor that secretes ADH.}} has a seizure. She is euvolemic. Labs are shown.",
    explain: ["Sodium 112, low serum osmolality and an inappropriately concentrated urine with high urine sodium in a euvolemic patient is SIADH. Small cell lung cancer is a classic source."],
    takeaway: "Correct chronic hyponatremia by 8 mEq/L or less in 24 hours to avoid osmotic demyelination.",
  },
  'cms-neuro4-46': {
    stem: "A {{3-week-old boy||Neonatal HSV often presents at 2–3 weeks.}} has fever, lethargy and seizures. CSF has lymphocytes, red cells and high protein.",
    explain: ["Neonatal HSV encephalitis presents with seizures in the first weeks of life, often without skin lesions. Add IV acyclovir to empiric antibiotics for any febrile neonate with seizures or CSF pleocytosis."],
    takeaway: "Red cells in the CSF point to hemorrhagic HSV encephalitis.",
  },
  'cms-neuro4-47': {
    stem: "A 62-year-old man has {{fainted twice while shaving||Pressure on the neck triggers the episode.}}. Prior cardiac workup and tilt test were normal.",
    explain: ["Carotid sinus hypersensitivity causes a reflex drop in heart rate or blood pressure with neck pressure from shaving or tight collars. Carotid massage under monitoring confirms it."],
    takeaway: "A cardioinhibitory response may need a pacemaker.",
  },
  'cms-neuro4-48': {
    stem: "A 32-year-old plumber has distal weakness, {{slow relaxation after grip and percussion||Myotonia.}}, ptosis, frontal balding and wasting of the temporalis muscles.",
    explain: ["Myotonic dystrophy type 1 is an autosomal dominant CTG repeat disorder. Look for myotonia, distal weakness, cataracts, cardiac conduction disease and insulin resistance."],
    takeaway: "Hatchet face, frontal balding and grip myotonia: myotonic dystrophy.",
  },
  'cms-neuro4-49': {
    stem: "After surgery on a distal radius fracture, a 57-year-old woman has {{numbness over the dorsal first web space||A pure sensory patch on the back of the hand.}} and no weakness.",
    explain: ["The superficial branch of the radial nerve is purely sensory and runs along the distal radius, where it is often hurt by fractures or surgery. It supplies the dorsal first web space."],
    takeaway: "Wrist drop means a proximal radial nerve lesion; isolated dorsal numbness means the superficial branch.",
  },
  'cms-neuro4-50': {
    stem: "A woman with prior breast cancer has a month of back pain, then {{3 days of leg weakness, a T4 sensory level and urinary retention||Back pain plus a sensory level in cancer.}}.",
    explain: ["Epidural metastasis compressing the spinal cord causes back pain, then upper motor neuron weakness, a sensory level and bladder dysfunction. Give dexamethasone and get an emergency MRI."],
    takeaway: "New back pain in someone with cancer is a cord compression until imaging says otherwise.",
  },
};

export default conciseOf(original, concise);
