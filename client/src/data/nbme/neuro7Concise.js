import original from './neuro7.js';
import { conciseOf } from './concise.js';

// Neurology CMS Form 7 · Concise. Key, choices, labs, images and question IDs
// are the full form's (see concise.js).
const concise = {
  'cms-neuro7-1': {
    stem: "A 64-year-old man has had {{five brief spells of left-eye blindness||Amaurosis fugax.}} in 3 weeks.",
    explain: ["Transient monocular blindness is retinal ischemia, usually from ipsilateral carotid emboli. Carotid duplex is the next step."],
    takeaway: "Treat amaurosis fugax as a TIA.",
  },
  'cms-neuro7-2': {
    stem: "A 77-year-old man has 2 days of headache, confusion and blurred vision with {{BP 230/130, papilledema and occipital hypodensities||Hypertensive emergency with posterior edema.}}.",
    explain: ["Hypertensive encephalopathy with posterior reversible edema needs controlled IV lowering with labetalol or nicardipine, about 25% in the first hour."],
    takeaway: "PRES: posterior white-matter edema that reverses with BP control.",
  },
  'cms-neuro7-3': {
    stem: "A confused, unsteady man has {{bilateral CN VI palsies, nystagmus and truncal ataxia||The Wernicke triad.}}.",
    explain: ["Wernicke encephalopathy is thiamine deficiency damaging the mammillary bodies and periaqueductal areas. Give IV thiamine immediately."],
    takeaway: "Untreated, it progresses to Korsakoff amnesia.",
  },
  'cms-neuro7-4': {
    stem: "A 24-year-old man has a seizure that begins with {{a rising abdominal feeling, staring and lip smacking||Epigastric aura and oral automatisms.}}, with episodes of smelling burnt rubber.",
    explain: ["Epigastric and olfactory auras with automatisms localize to the mesial temporal lobe. Prior head injury can cause hippocampal sclerosis."],
    takeaway: "Uncinate fits: olfactory hallucinations from the temporal lobe.",
  },
  'cms-neuro7-5': {
    stem: "A 67-year-old man has had {{four aphasic episodes with 90% left ICA stenosis||Symptomatic severe stenosis on the matching side.}}.",
    explain: ["Symptomatic carotid stenosis of 70–99% is best treated with carotid endarterectomy, along with antiplatelets, statins and BP control."],
    takeaway: "Asymptomatic stenosis gets medical therapy first.",
  },
  'cms-neuro7-6': {
    stem: "A 60-year-old smoker with weight loss and cough has {{6 weeks of rapidly progressive ataxia and dysarthria||Subacute pancerebellar syndrome.}}.",
    explain: ["Rapid cerebellar degeneration in a smoker suggests a paraneoplastic syndrome, often with anti-Yo or anti-Hu antibodies, linked to lung, breast or ovarian cancer."],
    takeaway: "Search for the cancer; it may be small.",
  },
  'cms-neuro7-7': {
    stem: "A {{16-day-old||Under 28 days, every fever needs a full workup and admission.}} boy has a fever of 38.8°C, fussiness and poor feeding.",
    explain: ["Febrile neonates need blood, urine and CSF cultures, admission and IV ampicillin plus gentamicin (or cefotaxime) to cover GBS, E. coli and Listeria."],
    takeaway: "Ceftriaxone is avoided in neonates because of bilirubin displacement.",
  },
  'cms-neuro7-8': {
    stem: "An 18-year-old has worsening knee pain and {{a distal femur lesion with bone destruction and periosteal new bone||Aggressive bone tumor at the metaphysis.}}.",
    explain: ["Osteosarcoma affects the metaphysis around the knee in adolescents. Treat with neoadjuvant chemotherapy and surgical resection."],
    takeaway: "Codman triangle and sunburst periosteal reaction: osteosarcoma.",
  },
  'cms-neuro7-9': {
    stem: "A heavy smoker has shoulder pain, {{a right Horner syndrome, hand wasting and a right apical mass||Superior sulcus tumor.}}.",
    explain: ["A Pancoast tumor invades the lower brachial plexus and the sympathetic chain, causing shoulder and arm pain, hand weakness and Horner syndrome."],
    takeaway: "Shoulder pain plus Horner syndrome in a smoker: Pancoast.",
  },
  'cms-neuro7-10': {
    stem: "A 72-year-old man has a {{magnetic gait, incontinence and slowed thinking||The NPH triad.}}.",
    explain: ["Normal pressure hydrocephalus shows ventricular enlargement out of proportion to atrophy. CSF pressure is normal or intermittently raised."],
    takeaway: "Shunting helps when a tap test improves gait.",
  },
  'cms-neuro7-11': {
    stem: "A 72-year-old man has {{hand wasting with spastic legs, brisk leg reflexes and Babinski signs||Cervical myelopathy pattern.}} with numb hands.",
    explain: ["Cervical spinal stenosis compresses roots and cord, causing lower motor neuron signs in the arms and upper motor neuron signs in the legs with sensory loss."],
    takeaway: "Sensory loss separates stenosis from ALS.",
  },
  'cms-neuro7-12': {
    stem: "A woman with a family history of attacks has {{bouts of abdominal pain, neuropathy and red urine||Neurovisceral attacks.}}.",
    explain: ["Acute intermittent porphyria is a deficiency of porphobilinogen deaminase. Accumulated porphyrin precursors darken urine during attacks."],
    takeaway: "Avoid triggers: sulfonamides, barbiturates, alcohol and fasting.",
  },
  'cms-neuro7-13': {
    stem: "A 24-year-old has {{painful vision loss in one eye with a central scotoma and afferent pupillary defect||Optic neuritis.}}.",
    explain: ["Optic neuritis is often the first demyelinating event. Brain MRI lesions strongly predict later multiple sclerosis."],
    takeaway: "IV steroids speed recovery but do not change long-term vision.",
  },
  'cms-neuro7-14': {
    stem: "A man with cirrhosis on {{diuretics with low potassium||Hypokalemia raises renal ammonia.}} is confused with asterixis. Labs are shown.",
    explain: ["Hepatic encephalopathy is treated with lactulose; rifaximin is added for recurrent episodes. Correct hypokalemia, which raises ammonia production."],
    takeaway: "Rifaximin plus lactulose prevents recurrence.",
  },
  'cms-neuro7-15': {
    stem: "A woman with MS has {{electric jolts of left upper jaw pain triggered by brushing||Paroxysmal facial pain.}}.",
    explain: ["Trigeminal neuralgia in young or MS patients may be secondary. A lost corneal reflex or sensory deficit suggests a structural lesion and calls for MRI."],
    takeaway: "Carbamazepine is first-line for trigeminal neuralgia.",
  },
  'cms-neuro7-16': {
    stem: "A 33-year-old woman has {{years of pain, neurologic, sexual and GI complaints with negative workups||Many symptoms in many systems.}}.",
    explain: ["Somatic symptom disorder (formerly somatization disorder) involves multiple chronic complaints across systems without an explanatory disease."],
    takeaway: "Schedule regular visits and limit unnecessary testing.",
  },
  'cms-neuro7-17': {
    stem: "A 57-year-old man has {{progressive unilateral hearing loss with facial weakness||CN VIII then CN VII.}} and brief vertigo.",
    explain: ["A vestibular schwannoma at the cerebellopontine angle compresses CN VIII, then CN VII and CN V as it grows."],
    takeaway: "Bilateral vestibular schwannomas mean NF2.",
  },
  'cms-neuro7-18': {
    stem: "An 82-year-old woman reports memory lapses but {{tests normal on memory, calculation and abstraction||Objective cognition is intact.}}.",
    explain: ["Normal aging brings slower processing and mild retrieval delays without objective deficits. Her other findings are also common in older adults."],
    takeaway: "Subjective complaints with normal testing: reassure and follow.",
  },
  'cms-neuro7-19': {
    stem: "A 37-year-old woman has {{ascending weakness with areflexia||Acute peripheral motor neuropathy.}} over 6 days. CSF is shown.",
    explain: ["High CSF protein with few cells and areflexic weakness is Guillain-Barré syndrome. Treat with IVIG or plasma exchange and monitor vital capacity."],
    takeaway: "Intubate if vital capacity falls below 20 mL/kg.",
  },
  'cms-neuro7-20': {
    stem: "A hypertensive man is unarousable with {{eyes deviated left and no right-sided movement||Gaze toward the lesion, away from the weak side.}}.",
    explain: ["Gaze deviation toward a left hemispheric lesion with right hemiplegia suggests a large stroke or hemorrhage. Noncontrast head CT comes first."],
    takeaway: "CT first to separate hemorrhage from ischemia.",
  },
  'cms-neuro7-21': {
    stem: "A 72-year-old man has {{orthostatic dizziness on isosorbide dinitrate||A venodilator.}} and other drugs.",
    explain: ["Nitrates dilate veins and reduce preload, causing orthostatic hypotension, especially in older adults."],
    takeaway: "Review drugs first in orthostatic hypotension.",
  },
  'cms-neuro7-22': {
    stem: "A 63-year-old woman has {{right CN VI palsy with V1–V2 numbness and proptosis||Several cranial nerves in one sinus.}}.",
    explain: ["The cavernous sinus holds CN III, IV, V1, V2 and VI and the carotid. Combined palsies with proptosis localize there."],
    takeaway: "Causes: thrombosis, tumor, carotid-cavernous fistula, infection.",
  },
  'cms-neuro7-23': {
    stem: "A 3-month-old has {{poor feeding, weak cry, sluggish pupils and floppiness||Descending weakness in an infant.}} while soil near the house is dug up.",
    explain: ["Infant botulism comes from swallowed Clostridium botulinum spores that make toxin in the gut. Stool toxin assay confirms it; treat with botulism immune globulin."],
    takeaway: "Honey and soil dust are sources of spores.",
  },
  'cms-neuro7-24': {
    stem: "A girl with a tibial fracture has {{pain on passive toe extension and plantar numbness||Pain on stretch in a tight leg compartment.}}.",
    explain: ["Compartment syndrome raises pressure in a closed compartment and compromises perfusion. Pain on passive stretch is the earliest sign; fasciotomy is needed."],
    takeaway: "Pulses can stay normal in compartment syndrome.",
  },
  'cms-neuro7-25': {
    stem: "An adopted 18-year-old asks for testing because of {{a maternal history of psychosis and a movement disorder||Dominant neuropsychiatric illness.}}.",
    explain: ["Psychosis plus a movement disorder in a parent suggests Huntington disease. Genetic counseling must precede predictive testing of an adult."],
    takeaway: "Predictive Huntington testing of minors is generally avoided.",
  },
  'cms-neuro7-26': {
    stem: "A 27-year-old has {{cape-like pain and temperature loss with preserved touch||Dissociated sensory loss.}} and arm wasting.",
    explain: ["Syringomyelia damages crossing spinothalamic fibers and anterior horn cells in the cervical cord. Scoliosis is common."],
    takeaway: "Look for a Chiari I malformation with a syrinx.",
  },
  'cms-neuro7-27': {
    stem: "An 85-year-old man with ALS on a ventilator {{told his family he did not want extreme measures||His daughter holds healthcare power of attorney.}}.",
    explain: ["When a patient lacks capacity, the legal surrogate decides using the patient's known wishes. The daughter with durable power of attorney should make the decision."],
    takeaway: "Ethics consults are for conflicts, not clear surrogate decisions.",
  },
  'cms-neuro7-28': {
    stem: "A woman with recent weight gain has daily headaches and {{blurred disc margins without venous pulsations||Papilledema.}}.",
    explain: ["Idiopathic intracranial hypertension affects obese women of childbearing age. Confirm with imaging and lumbar puncture; treat with weight loss and acetazolamide."],
    takeaway: "Protect vision with serial field testing.",
  },
  'cms-neuro7-29': {
    stem: "A 7-year-old girl has headache, ataxia, {{a head tilt and nystagmus||Brain stem and cerebellar signs.}}.",
    explain: ["Brain stem gliomas in children cause cranial nerve palsies, ataxia and long-tract signs. Diffuse pontine gliomas carry a very poor prognosis."],
    takeaway: "Pediatric posterior fossa tumors: medulloblastoma, astrocytoma, ependymoma, brain stem glioma.",
  },
  'cms-neuro7-30': {
    stem: "A 71-year-old woman has {{proximal aching and morning stiffness with normal strength||Polymyalgia rheumatica.}}. ESR is high and CK is normal.",
    explain: ["Polymyalgia rheumatica responds rapidly to low-dose prednisone. Without headache or visual symptoms, temporal artery biopsy is not needed."],
    takeaway: "A dramatic steroid response supports the diagnosis.",
  },
  'cms-neuro7-31': {
    stem: "After head trauma, a man has {{proptosis, chemosis and an orbital bruit||A pulsatile high-flow lesion.}} with a CN VI palsy.",
    explain: ["A carotid-cavernous fistula shunts arterial blood into the cavernous sinus, causing pulsatile proptosis, chemosis, a bruit and cranial nerve palsies."],
    takeaway: "Treat with endovascular occlusion.",
  },
  'cms-neuro7-32': {
    stem: "After home renovation, a woman has {{night-time finger tingling and thenar atrophy||Median nerve signs.}}.",
    explain: ["Repetitive wrist use compresses the median nerve in the carpal tunnel. Thenar atrophy means advanced disease and calls for release."],
    takeaway: "Median: thumb, index, middle and half of ring finger.",
  },
  'cms-neuro7-33': {
    stem: "A stressed 21-year-old has {{long shaking spells with eyes open and partial responsiveness||Features unlike epileptic seizures.}}. Video EEG shows no epileptiform activity during an episode.",
    explain: ["Psychogenic nonepileptic seizures are confirmed by video EEG. Cognitive behavioral therapy is the treatment; antiseizure drugs do not help."],
    takeaway: "Eyes closed, pelvic thrusting and side-to-side movements suggest PNES.",
  },
  'cms-neuro7-34': {
    stem: "An 82-year-old man had {{brief episodes of right-eye vision loss, then sudden lasting loss||TIAs before an occlusion.}}. The fundus is shown.",
    explain: ["Central retinal artery occlusion shows a pale retina with a cherry-red spot. Prior amaurosis fugax suggests a carotid source."],
    takeaway: "Check ESR and CRP in older adults to exclude GCA.",
  },
  'cms-neuro7-35': {
    stem: "A woman has {{a thunderclap headache with a dilated left pupil, neck stiffness and right hemiparesis||SAH plus a CN III palsy.}}.",
    explain: ["Ruptured saccular aneurysms cause subarachnoid hemorrhage. A posterior communicating aneurysm compresses CN III; hemiparesis signals mass effect or vasospasm."],
    takeaway: "Secure the aneurysm early and give nimodipine.",
  },
  'cms-neuro7-36': {
    stem: "An auto mechanic has {{wristdrop, ataxia, microcytic anemia and renal impairment||Motor neuropathy, anemia and kidney injury.}}.",
    explain: ["Lead poisoning causes motor neuropathy (wristdrop), microcytic anemia with basophilic stippling, nephropathy and encephalopathy."],
    takeaway: "Treat with chelation: succimer, EDTA or dimercaprol.",
  },
  'cms-neuro7-37': {
    stem: "A week after {{high-dose cytarabine||Toxic to Purkinje cells.}} for AML, a woman has severe ataxia, nystagmus and dysarthria.",
    explain: ["High-dose cytarabine causes acute cerebellar toxicity, especially with renal impairment or older age."],
    takeaway: "Stop cytarabine at the first cerebellar sign.",
  },
  'cms-neuro7-38': {
    stem: "A woman with 15 years of Parkinson disease has {{constant writhing dyskinesia despite drug adjustments||Medication-refractory dyskinesia.}}.",
    explain: ["Advanced Parkinson disease with refractory dyskinesia responds to surgery, such as pallidotomy or deep brain stimulation of the GPi or STN."],
    takeaway: "Deep brain stimulation has largely replaced ablative surgery.",
  },
  'cms-neuro7-39': {
    stem: "Two months after {{a hunting trip||Possible bat or animal exposure.}}, a man has fever, agitation, hallucinations, drooling and refuses to drink.",
    explain: ["Rabies encephalitis causes agitation, hydrophobia, hypersalivation and autonomic instability. Once symptoms begin, it is almost always fatal."],
    takeaway: "Post-exposure prophylaxis: wound care, vaccine and immune globulin.",
  },
  'cms-neuro7-40': {
    stem: "A teen with {{sickle cell disease||Microvascular occlusion in bone.}} has worsening hip pain and limited motion with normal inflammatory markers.",
    explain: ["Avascular necrosis of the femoral head is common in sickle cell disease. MRI detects it early."],
    takeaway: "Other AVN causes: steroids, alcohol and trauma.",
  },
  'cms-neuro7-41': {
    stem: "A woman with long-standing diabetes has {{a right CN VI palsy with retro-orbital pain||Microvascular mononeuropathy.}}.",
    explain: ["Diabetic microvascular CN VI palsy usually shows a normal MRI and recovers within months."],
    takeaway: "Image if it does not improve or if other signs appear.",
  },
  'cms-neuro7-42': {
    stem: "{{Three days after her last drink||Peak window for DTs.}}, a woman is tachycardic, hypertensive, tremulous and disoriented with hallucinations.",
    explain: ["Delirium tremens causes autonomic instability and delirium 48–96 hours after stopping alcohol. Hallucinosis alone occurs with a clear sensorium."],
    takeaway: "Treat with benzodiazepines and thiamine.",
  },
  'cms-neuro7-43': {
    stem: "A 24-year-old woman has proximal weakness, muscle pain and {{a purple periorbital rash||Heliotrope rash.}}.",
    explain: ["Dermatomyositis causes proximal myopathy with skin findings: heliotrope rash and Gottron papules. Screen adults for cancer."],
    takeaway: "Anti-Jo-1 is linked to interstitial lung disease.",
  },
  'cms-neuro7-44': {
    stem: "A ventilated man after a gunshot wound has fixed pupils and no corneal reflex, but {{his eyes move with cold water in the ear||A preserved vestibulo-ocular reflex.}}.",
    explain: ["Any brain stem reflex, including an eye movement on caloric testing, rules out brain death."],
    takeaway: "Brain death: coma, no brain stem reflexes, apnea, irreversible cause.",
  },
  'cms-neuro7-45': {
    stem: "A 4-year-old born at {{29 weeks||Prematurity with IVH.}} toe-walks with hyperreflexia, Babinski signs and heel cord tightness.",
    explain: ["Spastic diplegic cerebral palsy follows periventricular leukomalacia in preterm infants, affecting the legs more than the arms."],
    takeaway: "CP is nonprogressive; regression suggests another diagnosis.",
  },
  'cms-neuro7-46': {
    stem: "A 42-year-old woman has proximal weakness with {{ptosis and diplopia when reading||Fatigable ocular and limb weakness.}}.",
    explain: ["Myasthenia gravis shows a decremental response on repetitive nerve stimulation. Check acetylcholine receptor antibodies and a chest CT for thymoma."],
    takeaway: "Myasthenia worsens with use; Lambert–Eaton improves.",
  },
  'cms-neuro7-47': {
    stem: "Weeks after {{a rash with central clearing||Erythema migrans.}}, a man has migratory large-joint arthritis.",
    explain: ["Lyme arthritis follows untreated early infection, typically a swollen knee. Treat with oral doxycycline."],
    takeaway: "Erythema migrans is diagnostic; no serology is needed.",
  },
  'cms-neuro7-48': {
    stem: "A paraplegic man with {{fever and a urinary tract infection||Infection-triggered delirium.}} is agitated, confused and combative.",
    explain: ["Hyperactive delirium from infection is managed by treating the cause. Low-dose haloperidol helps dangerous agitation; benzodiazepines can worsen delirium."],
    takeaway: "Benzodiazepines for delirium only in alcohol or benzodiazepine withdrawal.",
  },
  'cms-neuro7-49': {
    stem: "A woman with AIDS and {{a CD4 count of 25/mm³||Very low CD4.}} has headaches and multiple ring-enhancing lesions.",
    explain: ["Multiple ring-enhancing lesions with a CD4 below 100 are most likely toxoplasmosis. Treat empirically with pyrimethamine-sulfadiazine."],
    takeaway: "Prophylaxis with TMP-SMX when CD4 is below 100 and IgG is positive.",
  },
  'cms-neuro7-50': {
    stem: "After lifting a sofa, a man has {{back pain radiating to the thigh with a normal neurologic exam||No red flags.}}.",
    explain: ["Acute back pain without red flags is treated with NSAIDs and staying active. Imaging and bed rest do not help."],
    takeaway: "Most acute back pain improves within 4–6 weeks.",
  },
};

export default conciseOf(original, concise);
