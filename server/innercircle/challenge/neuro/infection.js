'use strict';

// Inner Circle · Challenge · Neurology · CNS Infection (notes pp. 856-863).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "stable-meningitis-lp-first", topic: "Bacterial meningitis", page: 859, kind: "sequence",
    stem: "A 24-year-old graduate student comes to the emergency department with 14 hours of fever, severe headache, photophobia and vomiting. She has had migraines since adolescence but says this is different and her neck hurts. She has no rash. She is alert, oriented and answers questions appropriately. Temperature is 39.2 C, blood pressure 118/72 mm Hg, pulse 108/min. Neck flexion is painful and passive neck flexion makes her hips flex. Fundoscopy is normal, there are no focal deficits and she has had no seizures. She is not immunocompromised and takes only an oral contraceptive. The resident wants a CT of the head before doing anything else because the scanner is free.\nWBC: 17,800/mm3.",
    options: ["Blood cultures, LP, then antibiotics", "CT of the head, then lumbar puncture", "Antibiotics first, then CT, then lumbar puncture", "IV sumatriptan and reassess", "MRI of the brain with contrast"],
    why: [
      "CT before LP would be indicated with focal deficits, altered mental status, immunosuppression, papilledema or seizures.",
      "Antibiotics before LP are given when LP must be delayed or meningococcal disease is suspected.",
      "A triptan would be used for her usual migraine, not fever with a positive Brudzinski sign.",
      "MRI would be used to look for HSV encephalitis or an abscess, not routine meningitis.",
    ],
    near: 1,
    closest: "A CT before LP feels safe and the scanner is free. But she has none of the alarm features (focal deficit, altered consciousness, immunosuppression, papilledema, seizure), so imaging only delays the diagnosis and treatment. In a stable patient, blood cultures and lumbar puncture come before antibiotics.",
    steps: [
      "Fever, headache, meningism and a positive Brudzinski sign: suspected bacterial meningitis.",
      "Check for alarm features that make LP unsafe: none are present.",
      "Draw blood cultures and perform LP promptly.",
      "Start empiric vancomycin and ceftriaxone with dexamethasone right after the LP.",
    ],
    reason: "In suspected bacterial meningitis without alarm symptoms, the next step is lumbar puncture before antibiotics. Antibiotics are given first only when there is a contraindication to immediate LP (focal deficits, altered mental status, immunosuppression, a lesion at the needle site, seizures) or suspected meningococcal infection.",
    clue: "Suspected meningitis in an alert patient with no focal signs, papilledema or immunosuppression.",
    noise: [
      "Her migraine history tempts a benign label, but she says this headache is different.",
      "A free CT scanner is a logistical lure, not an indication.",
    ],
    take: "Meningitis without alarm signs: blood cultures, LP, then antibiotics.",
  },
  {
    c: "immunocompromised-meningitis", topic: "Bacterial meningitis", page: 857, kind: "next-step",
    stem: "A 57-year-old man who had a kidney transplant 2 years ago and takes tacrolimus and mycophenolate presents with 2 days of fever, headache and confusion. His wife says he has been eating unpasteurized soft cheese bought at a farmers market. He is drowsy but follows commands, with neck stiffness and no focal deficits. Temperature is 39.4 C and blood pressure 104/66 mm Hg. Blood cultures were drawn and he was taken for CT of the head, which is normal. LP shows 1,800 WBC/uL (80% neutrophils), glucose 25 mg/dL and protein 290 mg/dL; Gram stain shows no organisms. Creatinine is 1.4 mg/dL, his baseline.",
    options: ["Vancomycin, ampicillin and cefepime", "Vancomycin and ceftriaxone", "Ceftriaxone alone", "Ampicillin and gentamicin alone", "IV acyclovir alone"],
    why: [
      "Vancomycin and ceftriaxone would be the empiric choice for an immunocompetent adult aged 2-50.",
      "Ceftriaxone alone is used only when a sensitive organism is already confirmed.",
      "Ampicillin and gentamicin would be considered once Listeria is confirmed.",
      "Acyclovir would be added when encephalitis or temporal lobe findings suggest HSV.",
    ],
    near: 1,
    closest: "Vancomycin plus ceftriaxone is the standard empiric regimen, so it looks correct. But this patient is immunocompromised: he needs ampicillin for Listeria (with unpasteurized cheese as a clue) and cefepime to cover gram-negative rods including Pseudomonas. Cephalosporins do not cover Listeria.",
    steps: [
      "Bacterial CSF profile with a negative Gram stain.",
      "Transplant immunosuppression widens the likely organisms.",
      "Listeria needs ampicillin; gram-negatives need cefepime.",
      "Vancomycin, ampicillin and cefepime.",
    ],
    reason: "Empiric therapy for bacterial meningitis in immunocompromised patients covers S pneumoniae, N meningitidis, Listeria and gram-negative rods with vancomycin, ampicillin and cefepime. Trimethoprim-sulfamethoxazole is the alternative for Listeria and ceftazidime or meropenem for cefepime.",
    clue: "Bacterial meningitis in a transplant recipient who eats unpasteurized cheese.",
    noise: [
      "A negative Gram stain is common with Listeria and does not exclude bacterial meningitis.",
      "His stable creatinine matters for dosing but does not change the regimen.",
    ],
    take: "Immunocompromised meningitis: vancomycin + ampicillin + cefepime.",
  },
  {
    c: "sea-no-lp", topic: "Spinal epidural abscess", page: 863, kind: "priority",
    stem: "A 67-year-old woman with poorly controlled type 2 diabetes had a lumbar epidural steroid injection 3 weeks ago for sciatica. For 6 days she has had worsening low back pain that keeps her awake, and since last night she has tingling in both feet and trouble starting her urine stream. She feels tired but has not measured a fever. Temperature is 37.6 C. There is marked tenderness over L3-L4. Leg strength is 4/5 bilaterally with reduced ankle reflexes. A junior doctor wonders about meningitis because she also has a mild headache and suggests a lumbar puncture.\nWBC: 13,600/mm3. ESR: 92 mm/hr. CRP: 140 mg/L.\nGlucose: 286 mg/dL.",
    options: ["Emergency contrast MRI of the spine", "Lumbar puncture at L3-L4", "CT of the head", "Plain x-ray of the lumbar spine", "Bladder scan and urology referral"],
    why: [
      "LP would be considered for meningitis only once an epidural abscess is excluded, and never through an infected area.",
      "CT of the head would be needed if altered mental status or focal brain signs suggested an intracranial lesion.",
      "Plain x-rays are used for fractures and miss epidural collections.",
      "A bladder scan is appropriate alongside, but referral alone delays the diagnosis of cord or root compression.",
    ],
    near: 1,
    closest: "Headache and inflammation make meningitis worth considering, so an LP is tempting. But back pain after an epidural injection with tenderness, a high ESR and new neurologic deficits suggests a spinal epidural abscess. LP is contraindicated because it can carry infection into the CSF; emergency contrast MRI is the test.",
    steps: [
      "Diabetes and a recent spinal procedure are risk factors.",
      "Severe focal back pain, raised ESR and new neurologic signs form the triad (fever is often absent).",
      "LP is contraindicated when an epidural abscess is suspected.",
      "Emergency MRI with contrast, then antibiotics and surgical decompression.",
    ],
    reason: "Spinal epidural abscess presents with fever (about half), focal or severe back pain and neurologic findings, with a raised ESR. Diagnosis is MRI of the spine with contrast. If an SEA is suspected, lumbar puncture is contraindicated because of the risk of inoculating the cerebrospinal fluid.",
    clue: "Back pain and new deficits after an epidural injection with a high ESR.",
    noise: [
      "A mild headache leads toward meningitis and an LP.",
      "Hyperglycemia is a risk factor to manage, not the cause of the deficits.",
    ],
    take: "Suspected spinal epidural abscess: contrast MRI; never LP.",
  },
  {
    c: "tb-vs-crypto", topic: "Tuberculous meningitis", page: 860, kind: "diagnosis",
    stem: "A 34-year-old man from Haiti with HIV (CD4 count 180/mm3, not on treatment) has 5 weeks of evening fevers, night sweats, a dull headache and increasing drowsiness. This week he developed double vision. He lost 7 kg. He keeps pigeons at home. He has neck stiffness and a right lateral rectus palsy. Fundoscopy shows yellow-white nodules near the optic disc.\nCSF: opening pressure 24 cm H2O; WBC 280/uL (85% lymphocytes); glucose 16 mg/dL (serum 98); protein 240 mg/dL; adenosine deaminase raised; cryptococcal antigen negative; India ink negative.\nMRI: basilar meningeal enhancement with communicating hydrocephalus.",
    options: ["Tuberculous meningitis", "Cryptococcal meningitis", "Viral meningitis", "Toxoplasma encephalitis", "Neurosyphilis"],
    why: [
      "Cryptococcal meningitis would be likely with a CD4 under 100, a very high opening pressure and a positive cryptococcal antigen.",
      "Viral meningitis would have normal glucose and an acute course.",
      "Toxoplasmosis would be suspected with ring-enhancing lesions and CD4 under 100.",
      "Neurosyphilis would be considered with a reactive serology and CSF VDRL, usually with a milder glucose drop.",
    ],
    near: 1,
    closest: "Pigeon exposure and HIV make Cryptococcus the reflex answer. But the cryptococcal antigen is negative and the CD4 count is 180. Subacute meningitis with a CN VI palsy, very low glucose, raised adenosine deaminase, basilar enhancement, hydrocephalus and choroidal tubercles points to tuberculous meningitis.",
    steps: [
      "Subacute meningitis over weeks with weight loss and night sweats.",
      "Lymphocytes, very low glucose and high protein with raised ADA.",
      "Basilar enhancement, hydrocephalus and a cranial nerve palsy.",
      "Choroidal tubercles clinch tuberculous meningitis; start anti-TB drugs and steroids.",
    ],
    reason: "Tuberculous meningitis presents subacutely with fever, headache, lethargy and cranial nerve palsies. Imaging shows basilar meningeal enhancement and hydrocephalus; CSF shows lymphocytes, mildly raised protein, low glucose and raised adenosine deaminase. Choroidal tubercles are often seen on fundoscopy.",
    clue: "Choroidal tubercles, basilar enhancement and low CSF glucose with a negative cryptococcal antigen.",
    noise: [
      "Pigeon keeping points toward Cryptococcus, which the antigen excludes.",
      "The modestly raised opening pressure is from hydrocephalus, not cryptococcal disease.",
    ],
    take: "Subacute meningitis + basilar enhancement + choroidal tubercles: TB meningitis.",
  },
];
