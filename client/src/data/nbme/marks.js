/**
 * Colour-coded highlights for the explanations.
 *
 * Every **bold** phrase in a question's `explain` lines gets a category, so
 * the student can read the explanation by colour: the must-know line, the
 * diagnosis, the findings that point to it, the test, the treatment, the
 * mechanism, the numbers, and the traps. A phrase not listed here falls back
 * to "key" (plain bold).
 *
 * MARKS[questionId][category] = [phrases exactly as they appear in **…**]
 */
export const MARK_CATS = [
  { id: 'hy', label: 'Must-know', icon: '⭐', desc: 'Extremely high-yield: the point the question is testing.' },
  { id: 'dx', label: 'Diagnosis', icon: '🩺', desc: 'The disease or condition.' },
  { id: 'find', label: 'Key finding', icon: '🔎', desc: 'A sign, symptom or result that points to the diagnosis.' },
  { id: 'test', label: 'Test / workup', icon: '🧪', desc: 'The investigation to order, or what it shows.' },
  { id: 'tx', label: 'Treatment', icon: '💊', desc: 'Management: drugs, procedures and next steps.' },
  { id: 'mech', label: 'Mechanism', icon: '⚙️', desc: 'The cause or pathophysiology.' },
  { id: 'num', label: 'Numbers', icon: '🔢', desc: 'Cut-offs, timings and values worth memorizing.' },
  { id: 'warn', label: 'Avoid / pitfall', icon: '⚠️', desc: 'A contraindication, trap or thing not to do.' },
];

export const MARKS = {
  1: {
    hy: ['daily preventive therapy', 'propranolol (or metoprolol)'],
    dx: ['migraine without aura'],
    find: ['twice a week'],
    tx: ['topiramate', 'amitriptyline', 'valproate', 'propranolol'],
    warn: ['asthma', 'women who may become pregnant', 'abortive'],
  },
  2: {
    hy: ['relative risk reduction (RRR)', 'RRR'],
    mech: ['absolute risk reduction (ARR)', 'number needed to treat'],
    num: ['50%', '10%', '10'],
  },
  3: {
    hy: ['repetitive nerve stimulation', 'incremental response'],
    dx: ['Lambert-Eaton myasthenic syndrome (LEMS)', 'small cell lung cancer'],
    find: ['proximal weakness', 'autonomic dysfunction', 'absent reflexes', 'improve after repeated effort'],
    test: ['anti-VGCC antibodies'],
    mech: ['presynaptic P/Q-type voltage-gated calcium channels'],
    tx: ['treat the underlying cancer', '3,4-diaminopyridine (amifampridine)'],
    warn: ['decremental', 'worse'],
  },
  4: {
    hy: ['intramuscular epinephrine'],
    dx: ['anaphylaxis'],
    find: ['angioedema', 'respiratory compromise', 'hypotension', 'eczema'],
    tx: ['oxygen', 'IV fluids', 'epinephrine auto-injector'],
    num: ['4–6 hours or more'],
    warn: ['no vaccines', 'subglottic narrowing', 'biphasic reaction'],
  },
  5: {
    hy: ['IV cefazolin', 'antibiotic prophylaxis is required'],
    find: ['clean procedure that places a prosthesis'],
    mech: ['skin flora'],
    tx: ['clindamycin or vancomycin', 'stress-dose steroids'],
    num: ['within 60 minutes before the incision', '4 hours', 'stop within 24 hours'],
    warn: ['MRSA-colonized'],
  },
  6: {
    hy: ['chemotherapy with a platinum drug plus etoposide'],
    dx: ['small cell lung cancer (SCLC)', 'non-small cell'],
    find: ['small, round, uniform cells with dark nuclei', 'central location', 'SIADH', 'ectopic ACTH', 'Lambert-Eaton'],
    mech: ['spread microscopically at diagnosis', 'systemic disease'],
    tx: ['Limited stage', 'plus concurrent thoracic radiation', 'Extensive stage', 'plus immunotherapy'],
  },
  7: {
    hy: ['ppo-FEV1 or ppo-DLCO below about 30–40% of predicted', 'surgery is contraindicated'],
    test: ['FEV1', 'DLCO', 'predicted postoperative (ppo)'],
    mech: ['enough lung left'],
    tx: ['stereotactic body radiotherapy (SBRT)', 'cannot have surgery'],
    num: ['25% before surgery'],
    warn: ['do not by themselves forbid surgery'],
  },
  8: {
    hy: ['clonal proliferation of hematopoietic progenitor cells', 'BCR-ABL fusion (t(9;22), Philadelphia chromosome)'],
    dx: ['leukemia', 'chronic myeloid leukemia (CML)', 'leukemoid reaction'],
    find: ['leukocytosis with the full range of immature myeloid cells', 'eosinophils (and basophils)', 'rising blasts', 'progression', 'basophilia'],
    test: ['low leukocyte alkaline phosphatase (LAP)'],
    tx: ['tyrosine kinase inhibitor', 'imatinib'],
    num: ['20% or more blasts'],
  },
  9: {
    hy: ['fully independent', 'function is intact'],
    dx: ['dementia', 'Mild neurocognitive disorder', 'Major neurocognitive disorder (dementia)'],
    find: ['slower processing', 'occasional forgetfulness', 'no focal signs', 'no loss of independence'],
    warn: ['interferes with independence'],
  },
  10: {
    hy: ['urgent MRI of the spine with gadolinium'],
    dx: ['spinal epidural abscess'],
    find: ['fever, back pain and neurologic deficits', 'diabetes', 'hyperreflexia', 'urinary retention'],
    mech: ['spinal cord is being compressed', '*S. aureus*, including MRSA'],
    test: ['blood cultures'],
    tx: ['urgent surgical decompression and drainage', 'vancomycin plus ceftriaxone (or cefepime)'],
    warn: ['avoid lumbar puncture'],
  },
  11: {
    hy: ['reduced activity of UDP-glucuronosyltransferase (UGT1A1)'],
    dx: ['Gilbert syndrome', 'Crigler-Najjar type I', 'Dubin-Johnson', 'Rotor'],
    find: ['unconjugated (indirect)', 'fasting, illness, dehydration, stress or exercise', 'liver enzymes, hemoglobin and MCV are normal', 'conjugated'],
    mech: ['absent'],
    tx: ['benign'],
    warn: ['kernicterus'],
  },
  12: {
    hy: ['intraductal papilloma'],
    find: ['spontaneous, unilateral, bloody', 'does not show on mammography', 'Bilateral, milky or multi-duct'],
    mech: ['benign', 'large lactiferous duct'],
    test: ['diagnostic mammography plus ultrasound', 'prolactin', 'TSH'],
    tx: ['surgical excision of the involved duct'],
    warn: ['rule out carcinoma'],
  },
  13: {
    hy: ['coarctation of the aorta', 'echocardiography'],
    dx: ['Turner syndrome (45,X)', 'bicuspid aortic valve'],
    find: ['short stature', 'primary amenorrhea', 'delayed puberty', 'hypertension in the arms', 'weak femoral and pedal pulses', 'rib notching', '"3" sign'],
    test: ['karyotype confirmation', 'renal ultrasound'],
    tx: ['surgical repair or balloon angioplasty with stenting', 'lifelong aortic surveillance'],
    warn: ['aortic dissection'],
  },
  14: {
    hy: ['neuropathic (diabetic) foot ulcer', 'protective sensation'],
    dx: ['distal symmetric polyneuropathy', 'osteomyelitis'],
    find: ['weight-bearing area', 'plantar metatarsal heads', 'painless', 'callus'],
    mech: ['concentrates pressure'],
    test: ['ankle-brachial index', 'probe-to-bone test', 'MRI', 'yearly monofilament testing'],
    tx: ['off-loading', 'debridement'],
  },
  15: {
    hy: ['arterial embolus', 'pain out of proportion to the examination'],
    dx: ['acute mesenteric ischemia', 'non-occlusive mesenteric ischemia'],
    find: ['Atrial fibrillation', 'small bowel, ascending colon and proximal two-thirds of the transverse colon', 'lactic acidosis'],
    mech: ['superior mesenteric artery', 'mesenteric vasoconstriction'],
    test: ['CT angiography'],
    tx: ['IV fluids, heparin and broad-spectrum antibiotics', 'embolectomy and resection of dead bowel'],
    warn: ['Digoxin'],
  },
  16: {
    hy: ['gas embolism', 'hyperbaric oxygen recompression'],
    find: ['long, deep dive', 'brain', 'spinal cord', 'lungs'],
    mech: ['nitrogen comes out of solution as bubbles', 'air into the pulmonary veins'],
    tx: ['100% oxygen', 'flat (supine)'],
    num: ['24 hours'],
  },
  17: {
    hy: ['wrist splint in neutral position at night'],
    dx: ['carpal tunnel syndrome'],
    find: ['nocturnal paresthesias', 'shaking the hand', 'thumb, index and middle fingers', 'no weakness or thenar atrophy'],
    mech: ['median nerve', 'hypothyroidism, diabetes, pregnancy, rheumatoid arthritis, acromegaly'],
    test: ['Tinel', 'Phalen'],
    tx: ['conservative treatment', 'corticosteroid injection', 'Surgical release'],
  },
  18: {
    hy: ['aged 35 or older who smoke 15 or more cigarettes a day', 'stop the oral contraceptive'],
    mech: ['estrogen', 'venous thrombosis, stroke and MI'],
    tx: ['copper or levonorgestrel IUD', 'Smoking cessation'],
    warn: ['absolutely contraindicated', 'migraine with aura', 'DVT/PE or stroke'],
  },
  19: {
    hy: ['two or more motor tics', 'one or more vocal tics'],
    dx: ['ADHD', 'OCD'],
    find: ['wax and wane', 'blinking, grimacing', 'coughing, throat clearing'],
    tx: ['behavioral therapy (CBIT / habit reversal)', 'α2-agonists (guanfacine, clonidine)'],
    num: ['more than 1 year', 'before age 18', '3 years'],
    warn: ['uncommon', 'not required'],
  },
  20: {
    hy: ['Rome IV criteria', 'no alarm features'],
    dx: ['Irritable bowel syndrome'],
    find: ['two or more', 'related to defecation', 'change in stool frequency', 'change in stool form', 'relieved by bowel movements'],
    test: ['celiac serology'],
    tx: ['antispasmodics', 'TCAs'],
    num: ['at least 1 day a week for 3 months'],
    warn: ['Alarm features', 'weight loss', 'bleeding or anemia', 'nocturnal symptoms'],
  },
  21: {
    hy: ['acute cellular (T-cell–mediated) rejection', 'mixed portal infiltrate with eosinophils'],
    find: ['fever, raised liver enzymes', 'peripheral eosinophilia', 'Banff triad', 'bile duct injury', 'endotheliitis'],
    mech: ['hyperacute', 'acute', 'chronic'],
    test: ['tacrolimus level', 'Doppler ultrasound'],
    tx: ['pulse IV methylprednisolone'],
    num: ['about 5 days to 3 months'],
    warn: ['hepatic artery thrombosis'],
  },
  22: {
    hy: ['non-itchy, copper-colored maculopapular rash involving the palms and soles', 'consistent condom use'],
    dx: ['secondary syphilis'],
    find: ['weeks to months after a painless chancre', 'generalized lymphadenopathy', 'condylomata lata'],
    mech: ['Treponema pallidum'],
    test: ['nontreponemal test (RPR or VDRL)', 'treponemal test (FTA-ABS or TP-PA)', 'test for HIV'],
    tx: ['benzathine penicillin G 2.4 million units IM'],
    warn: ['Jarisch-Herxheimer reaction'],
  },
  23: {
    hy: ['cardiac tamponade', 'pulsus paradoxus', 'pericardiocentesis'],
    dx: ['malignant pericardial effusion', 'obstructive shock'],
    find: ['Beck triad', 'JVD', 'low voltage', 'electrical alternans', '"water-bottle" heart'],
    mech: ['prevents the ventricles from filling'],
    test: ['Echocardiography', 'diastolic collapse of the right atrium and ventricle'],
    tx: ['IV fluids'],
    warn: ['avoid diuretics, nitrates and positive-pressure ventilation'],
  },
  24: {
    hy: ['hypoxic pulmonary vasoconstriction', 'long-term oxygen'],
    dx: ['cor pulmonale', 'right heart failure caused by lung disease', 'pulmonary hypertension'],
    find: ['JVD with a prominent a wave', 'RV heave', 'loud P2', 'hepatic congestion', 'peripheral edema', 'right axis deviation', 'P pulmonale'],
    mech: ['hypoxic', 'overloads the right ventricle'],
    tx: ['smoking cessation', 'improve survival'],
    num: ['PaO2 ≤ 55 mm Hg or SpO2 ≤ 88%'],
  },
  25: {
    hy: ['thoracoabdominal aortic dissection', 'IV β-blocker (esmolol or labetalol)'],
    find: ['sudden, tearing pain', 'between the scapulae', 'migrates', 'severe hypertension', 'pulse or blood-pressure differences', 'branch-vessel ischemia'],
    test: ['CT angiography', 'TEE'],
    tx: ['Stanford A', 'emergency surgery', 'Stanford B', 'medically'],
    num: ['heart rate below 60', 'systolic BP to 100–120'],
  },
  26: {
    hy: ['AIDS', '*Pneumocystis jirovecii* pneumonia (PCP)', 'TMP-SMX'],
    find: ['oral thrush', 'weight loss', 'generalized lymphadenopathy', 'lymphopenia', 'risk factor', 'weeks of dry cough, dyspnea, fever', 'hypoxemia', 'diffuse bilateral interstitial infiltrates'],
    dx: ['AIDS-defining illness'],
    tx: ['corticosteroids if PaO2 < 70 mm Hg or the A-a gradient ≥ 35', 'TMP-SMX prophylaxis'],
    num: ['CD4 count below 200/mm³', '2 weeks', 'below 200'],
  },
  27: {
    hy: ["coal workers' pneumoconiosis", 'complicated disease (progressive massive fibrosis)'],
    find: ['upper-lobe nodules and fibrosis', 'large upper-lobe masses', 'restrictive', 'lower lobes'],
    mech: ['coal', 'silica'],
    dx: ['asbestosis', 'TB'],
    tx: ['stopping exposure'],
  },
  28: {
    hy: ['acute dystonic reaction', 'anticholinergic: IM/IV benztropine or diphenhydramine'],
    dx: ['extrapyramidal side effect', 'oculogyric crisis', 'torticollis', 'trismus'],
    find: ['young men', 'high-potency antipsychotic'],
    mech: ['D2 receptors', 'acetylcholine unopposed'],
    num: ['hours to a few days', 'dystonia (hours to days)', 'akathisia (days to weeks)', 'parkinsonism (weeks)', 'tardive dyskinesia (months to years)'],
    warn: ['haloperidol'],
  },
};

/** The category of a bold phrase in question `qid`'s explanation, or null. */
export function markCat(qid, phrase) {
  const m = MARKS[qid];
  if (!m) return null;
  for (const [cat, list] of Object.entries(m)) if (list.includes(phrase)) return cat;
  return null;
}
