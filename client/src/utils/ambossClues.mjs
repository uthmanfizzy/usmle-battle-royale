import { clinicalFindings, lungFindings } from './ambossFindings.mjs';

// Definitions are general teaching notes. Do not infer that a finding is
// present (the patient may deny it), or use a distractor as an explanation.
export const definitions = {
  'blood pressure': 'Cardiac output × vascular resistance',
  'stroke volume': 'Preload, afterload, contractility',
  'ejection fraction': 'Fraction ejected per beat',
  'oxygen saturation': 'Hemoglobin oxygen binding',
  'chest pain': 'Exertional, pleuritic, or positional?',
  'syncope': 'Transient cerebral hypoperfusion',
  'palpitations': 'Check rhythm and rate',
  'night sweats': 'Chronic infection or malignancy?',
  'weight loss': 'Check appetite and metabolic demand',
  'dysuria': 'Urinary tract inflammation',
  'creatinine': 'Assess renal filtration',
  'glomerular filtration rate': 'Kidney filtration capacity',
  'hemoglobin': 'Oxygen-carrying capacity',
  'platelet count': 'Primary hemostasis',
  'bilirubin': 'Conjugated or unconjugated?',
  'albumin': 'Plasma oncotic pressure',
  'troponin': 'Check for myocardial injury',
  'hemoglobin a1c': 'Average glucose over 2–3 months',
  'tremor': 'At rest or with movement?',
  'aphasia': 'Dominant hemisphere language areas',
  'paresthesias': 'Map the sensory distribution',
  'morning stiffness': 'Prolonged stiffness suggests inflammation',
  'cardiac output': 'Heart rate × stroke volume',
  'diastolic pressure': 'Arterial pressure between beats',
  'mean arterial pressure': 'Organ perfusion pressure',
  'hypotension': 'Volume loss, pump failure, vasodilation?',
  'hypertension': 'Assess vascular resistance and volume',
  'tachycardia': 'Compensatory response or arrhythmia?',
  'bradycardia': 'Vagal tone or conduction block?',
  'orthopnea': 'Increased venous return when supine',
  'jugular venous distention': 'Elevated right atrial pressure',
  'dyspnea': 'Cardiac or pulmonary cause?',
  'hemoptysis': 'Airway or alveolar bleeding?',
  'pleuritic chest pain': 'Pleural irritation, consider embolism',
  'wheezing': 'Narrowed lower airways',
  'stridor': 'Upper airway obstruction',
  'hypoxemia': 'Check the A–a gradient',
  'cyanosis': 'Increased deoxygenated hemoglobin',
  'clubbed fingers': 'Chronic lung or cardiac disease?',
  'edema': 'Hydrostatic versus oncotic pressure',
  'proteinuria': 'Check glomerular barrier integrity',
  'hematuria': 'Glomerular or urinary tract bleeding?',
  'red blood cell casts': 'Glomerular inflammation',
  'oliguria': 'Perfusion, kidney injury, or obstruction?',
  'polyuria': 'Water or solute diuresis?',
  'polydipsia': 'Check glucose and osmolality',
  'hypokalemia': 'Potassium loss or intracellular shift?',
  'hyperkalemia': 'Check renal excretion and ECG',
  'hyponatremia': 'Check osmolality and volume status',
  'hypercalcemia': 'Check parathyroid hormone first',
  'metabolic acidosis': 'Calculate the anion gap',
  'metabolic alkalosis': 'Check urine chloride',
  'anion gap': 'Unmeasured anions',
  'jaundice': 'Check bilirubin fractions',
  'ascites': 'Portal hypertension? Check SAAG',
  'dysphagia': 'Solids alone or liquids too?',
  'melena': 'Usually upper GI bleeding',
  'steatorrhea': 'Fat malabsorption',
  'petechiae': 'Platelet or small-vessel disorder?',
  'schistocytes': 'Red cell fragmentation',
  'thrombocytopenia': 'Destruction, sequestration, or reduced production?',
  'anemia': 'Check MCV and reticulocytes',
  'eosinophilia': 'Allergy, drugs, or helminths?',
  'splenomegaly': 'Congestion or hematologic disease?',
  'lymphadenopathy': 'Localized or generalized?',
  'fever': 'Infection or inflammation?',
  'nuchal rigidity': 'Meningeal irritation',
  'ataxia': 'Cerebellar or sensory dysfunction?',
  'hyperreflexia': 'Upper motor neuron lesion?',
  'ptosis': 'Pupil size and fatigability?',
  'diplopia': 'Monocular or binocular?',
  'amenorrhea': 'Exclude pregnancy first',
  'hirsutism': 'Androgen excess',
  'exophthalmos': 'Consider Graves orbitopathy',
  'urticaria': 'Mast cell histamine release',
  'opening snap': 'Stenotic mitral valve',
  'mitral stenosis': 'Elevated left atrial pressure',
  'systolic murmur': 'Ejection or regurgitation?',
  'diastolic murmur': 'Regurgitation or impaired filling?',
  'holosystolic murmur': 'Mitral or tricuspid regurgitation? VSD?',
  'pulsus paradoxus': 'Consider tamponade or severe asthma',
  'bounding pulses': 'Wide pulse pressure',
  'fixed splitting': 'Consider atrial septal defect',
  'pericardial friction rub': 'Pericardial inflammation',
  'st elevation': 'Acute injury or pericarditis?',
  'st depression': 'Consider subendocardial ischemia',
  'irregularly irregular': 'Consider atrial fibrillation',
  'paroxysmal nocturnal dyspnea': 'Pulmonary congestion during sleep',
  'crackles': 'Fluid or reopening small airways',
  'barrel chest': 'Chronic air trapping',
  'hyperresonance': 'Excess air in chest',
  'dullness to percussion': 'Fluid or consolidation',
  'tachypnea': 'Hypoxemia or metabolic compensation?',
  'productive cough': 'Airway secretions or infection',
  'dry cough': 'Check medications and interstitial disease',
  'recent surgery': 'Thrombosis risk from immobility',
  'immobilization': 'Venous stasis',
  'smoking': 'Vascular and pulmonary risk',
  'asbestos': 'Pleural disease and lung cancer',
  'hemoglobinuria': 'Consider intravascular hemolysis',
  'white blood cell casts': 'Renal interstitial inflammation',
  'muddy brown casts': 'Acute tubular injury',
  'fatty casts': 'Nephrotic-range protein loss',
  'flank pain': 'Stone or kidney infection?',
  'costovertebral angle tenderness': 'Consider pyelonephritis',
  'hypernatremia': 'Relative free water deficit',
  'hypocalcemia': 'Increased neuromuscular excitability',
  'respiratory acidosis': 'Alveolar hypoventilation',
  'respiratory alkalosis': 'Alveolar hyperventilation',
  'kussmaul respirations': 'Compensation for metabolic acidosis',
  'ketonuria': 'Increased fat breakdown',
  'heat intolerance': 'Consider thyroid hormone excess',
  'cold intolerance': 'Consider hypothyroidism',
  'galactorrhea': 'Check prolactin and medications',
  'hyperpigmentation': 'Consider elevated ACTH',
  'moon facies': 'Glucocorticoid excess',
  'central obesity': 'Check for metabolic syndrome',
  'acanthosis nigricans': 'Insulin resistance',
  'epigastric pain': 'Gastric, pancreatic, or cardiac?',
  'right upper quadrant pain': 'Hepatobiliary disease',
  'right lower quadrant pain': 'Consider appendicitis',
  'rebound tenderness': 'Peritoneal irritation',
  'hematemesis': 'Upper GI bleeding',
  'hematochezia': 'Usually lower GI bleeding',
  'bloody diarrhea': 'Inflammatory or ischemic colitis?',
  'painless jaundice': 'Consider malignant biliary obstruction',
  'clay-colored stools': 'Reduced bile reaching intestine',
  'pruritus': 'Skin disease or cholestasis?',
  'target cells': 'Hemoglobinopathy or liver disease?',
  'spherocytes': 'Membrane loss or immune hemolysis',
  'hypersegmented neutrophils': 'Folate or B12 deficiency',
  'microcytic anemia': 'Iron deficiency or thalassemia?',
  'macrocytic anemia': 'Check folate and B12',
  'reticulocyte count': 'Bone marrow response',
  'haptoglobin': 'Falls with intravascular hemolysis',
  'ferritin': 'Iron stores and inflammation',
  'easy bruising': 'Check platelets and coagulation',
  'bone pain': 'Marrow or skeletal disease?',
  'photophobia': 'Meningeal irritation or migraine?',
  'thunderclap headache': 'Exclude subarachnoid hemorrhage',
  'papilledema': 'Raised intracranial pressure',
  'resting tremor': 'Consider parkinsonism',
  'intention tremor': 'Cerebellar dysfunction',
  'dysmetria': 'Cerebellar coordination deficit',
  'nystagmus': 'Vestibular or cerebellar dysfunction?',
  'areflexia': 'Peripheral reflex arc dysfunction',
  'fasciculations': 'Lower motor neuron involvement',
  'spasticity': 'Upper motor neuron dysfunction',
  'babinski sign': 'Corticospinal tract dysfunction',
  'saddle anesthesia': 'Exclude cauda equina syndrome',
  'proximal muscle weakness': 'Consider myopathy',
  'ascending weakness': 'Consider Guillain-Barré syndrome',
  'fatigable weakness': 'Neuromuscular junction dysfunction',
  'miosis': 'Opioids or cholinergic excess?',
  'mydriasis': 'Check autonomic drug effects',
  'dry mouth': 'Anticholinergic effect or Sjögren?',
  'malar rash': 'Consider systemic lupus',
  'photosensitivity': 'Lupus or medication effect?',
  'palpable purpura': 'Small-vessel vasculitis',
  'target lesions': 'Consider erythema multiforme',
  'vesicles': 'Grouped or dermatomal?',
  'painless ulcer': 'Consider syphilis if genital',
  'cervical motion tenderness': 'Consider pelvic inflammatory disease',
  'postmenopausal bleeding': 'Exclude endometrial cancer',
  'painless vaginal bleeding': 'Late pregnancy? Consider placenta previa',
  'oligohydramnios': 'Reduced fetal urine or membrane rupture',
  'polyhydramnios': 'Impaired fetal swallowing or diabetes?',
  'loud snoring': 'Consider obstructive sleep apnea',
  'decreased need for sleep': 'Consider mania or hypomania',
  'anhedonia': 'Core depressive symptom',
  'auditory hallucinations': 'Evaluate psychosis and substance use',
};

// Short mechanisms for the review bubble. The question can describe an
// absent finding, so explain the sign generally without diagnosing the case.
const mechanisms = {
  'orthopnea': 'Lying flat increases venous return, worsening pulmonary congestion.',
  'opening snap': 'A stenotic mitral valve tenses abruptly during opening.',
  'jugular venous distention': 'Elevated right atrial pressure distends neck veins.',
  'pulsus paradoxus': 'Inspiration exaggerates the drop in left ventricular filling.',
  'palpitations': 'Rapid or irregular beats become more noticeable.',
  'syncope': 'Brain blood flow briefly falls below demand.',
  'pleuritic chest pain': 'Breathing stretches the inflamed parietal pleura.',
  'wheezing': 'Air moves through narrowed lower airways.',
  'stridor': 'Narrowed upper airways create turbulent airflow.',
  'crackles': 'Small airways suddenly reopen during inspiration.',
  'edema': 'Fluid filtration exceeds lymphatic drainage.',
  'ascites': 'Portal hypertension can drive fluid into the abdomen.',
  'proteinuria': 'Glomerular injury can let albumin enter urine.',
  'red blood cell casts': 'Leaked red cells become trapped in tubular protein.',
  'muddy brown casts': 'Injured tubular cells shed debris into urine.',
  'kussmaul respirations': 'Deep breathing lowers CO₂ to compensate for acidosis.',
  'polyuria': 'Excess urinary glucose can pull water with it.',
  'jaundice': 'Bilirubin accumulates in skin and sclerae.',
  'melena': 'Digestion of blood turns stool black.',
  'steatorrhea': 'Unabsorbed fat makes stools greasy.',
  'petechiae': 'Small vessels leak blood into skin.',
  'schistocytes': 'Shear stress fragments circulating red blood cells.',
  'urticaria': 'Histamine increases vascular leakage, forming wheals.',
  'fever': 'Prostaglandin E₂ raises the hypothalamic temperature set point.',
  'nuchal rigidity': 'Neck flexion stretches irritated meninges.',
  'papilledema': 'Raised intracranial pressure disrupts optic nerve axonal transport.',
  'hyperreflexia': 'Reduced descending inhibition exaggerates spinal reflexes.',
  'exophthalmos': 'Expanded orbital tissue pushes the eye forward.',
  'hirsutism': 'Androgens stimulate terminal hair growth.',
  'acanthosis nigricans': 'High insulin levels can stimulate skin growth.',
};

for (const [alias, term] of Object.entries({
  'jvd': 'jugular venous distention', 'elevated jugular venous pressure': 'jugular venous distention',
  'rbc casts': 'red blood cell casts', 'wbc casts': 'white blood cell casts',
  'st-segment elevation': 'st elevation', 'st-segment depression': 'st depression',
  'rales': 'crackles', 'digital clubbing': 'clubbed fingers',
  'painful urination': 'dysuria',
  'reduced urine output': 'oliguria', 'increased thirst': 'polydipsia',
  'enlarged spleen': 'splenomegaly', 'brisk reflexes': 'hyperreflexia',
  'bulging eyes': 'exophthalmos', 'drooping eyelid': 'ptosis',
  'hives': 'urticaria', 'itching': 'pruritus', 'loss of interest': 'anhedonia',
  'shortness of breath': 'dyspnea', 'difficulty breathing': 'dyspnea', 'coughing up blood': 'hemoptysis',
  'distended neck veins': 'jugular venous distention', 'low blood pressure': 'hypotension',
  'high blood pressure': 'hypertension', 'neck stiffness': 'nuchal rigidity', 'double vision': 'diplopia',
  'blood in the urine': 'hematuria', 'burning with urination': 'dysuria', 'difficulty swallowing': 'dysphagia',
  'scleral icterus': 'jaundice', 'black tarry stools': 'melena', 'peripheral edema': 'edema',
  'pitting edema': 'edema', 'unintentional weight loss': 'weight loss', 'serum creatinine': 'creatinine',
  'serum albumin': 'albumin', 'red cell casts': 'red blood cell casts', 'hba1c': 'hemoglobin a1c',
})) {
  definitions[alias] = definitions[term];
  if (mechanisms[term]) mechanisms[alias] = mechanisms[term];
}

const generic = new Set(`a abdominal about acute additional admission after ago all also an and any are as associated at be
because been before best between blood body but by can cases cause cell cells changes chronic
clinical comes common commonly complaints concentration condition could daily day days decrease
decreased department develop develops diagnosed diagnosis diagnostic disease do doctor drug due
during each emergency episode examination factor factors failure family female findings first
following for found from further given had has have having he her here high his history hospital
hours identified if important in include including increase increased infection into is it known
laboratory large last lead left less level levels likely low made male may medical medication
medications mild minutes moderate month months more most must new next no normal not occurs of
office old on only onset or other over oxygen pain past patient patients performed physical
physician present presents pressure progressively rate recently reports results revealed reveals
right risk room seen serum several severe she should show shows signs similar since single small
studies study such symptoms takes taking test tests than that the their there these they this those
to treated treatment typically usually value values volume was week weeks were when where which who
why will with without woman would year years you`.split(/\s+/));
const wordPattern = /[\p{L}][\p{L}\p{N}-]*/gu;
const medical = /(?:emia|uria|osis|itis|pathy|pnea|algia|plegia|penia|megaly|ectomy|oma|iasis|philia|trophy|plasia|kinase|olol|pril|mycin|cillin|azole|statin|sartan|dipine|parin|caine| syndrome)$/i;
const split = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('en', { granularity: 'sentence' }) : null;

function terms(text) {
  return [...text.matchAll(wordPattern)].map(m => ({ word: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length }));
}

// A glossary match is useful for typography in explanations. It is not, by
// itself, evidence that a finding helps answer the current question.
export function glossaryTerms(text) {
  return matchingTerms(text, key => Object.hasOwn(definitions, key)
    ? { note: definitions[key] } : null);
}

function matchingTerms(text, lookup) {
  const words = terms(text);
  const found = [];
  for (let i = 0; i < words.length; i++) {
    for (let j = Math.min(i + 4, words.length - 1); j >= i; j--) {
      const start = words[i].start, end = words[j].end;
      const label = text.slice(start, end);
      const entry = lookup(label.toLowerCase());
      if (!entry) continue;
      found.push({ ...entry, start, end, label });
      i = j;
      break;
    }
  }
  return found;
}

// Match the entire ECG observation, including the territory. Do not infer
// infarction from a lead name, ST depression, or a diffuse elevation pattern.
const elevation = String.raw`\b(?:ST(?:[ -]segment)?[ -]elevations?|elevated ST(?:[ -]segments?)?)\b`;
const territories = [
  [String.raw`(?:II|2|two)[ ,/]+(?:and\s+)?(?:III|3|three)[ ,/]+(?:and\s+|&\s*)?aVF`,
    'II, III and aVF are inferior leads. ST elevation here suggests an inferior MI.'],
  [String.raw`V1\s*(?:[-–—]|through|to)\s*V4`,
    'V1–V4 cover the septal and anterior walls. Consider an LAD occlusion.'],
  [String.raw`I[ ,/]+(?:and\s+)?aVL`,
    'I and aVL are high lateral leads. Consider lateral wall injury.'],
  [String.raw`V5[ ,/–-]+(?:and\s+)?V6`,
    'V5 and V6 face the lateral wall. Consider lateral wall injury.'],
].map(([leads, note]) => [new RegExp(
  elevation + String.raw`(?:\s+(?:of\s+)?\d+(?:\.\d+)?\s*mm)?\s*(?:(?:in|at|across|involving|of)\s+)?(?:the\s+)?(?:leads?\s*)?[:(]?\s*` + leads +
  String.raw`\b|\b(?:leads?\s+)?` + leads + String.raw`\s+(?:(?:show|reveal|demonstrate|have|with)\s+)?` + elevation, 'gi'), note]);

// These pairings require support in the keyed answer, explanation or hint.
// The finding alone is often nonspecific.
const associations = [
  [/\b(?:multiparous|multiparity|multiple vaginal deliveries)\b/gi, /stress (?:urinary )?incontinence|urethral hypermobility/i,
    'Childbirth can weaken urethral support, allowing urine to leak when abdominal pressure rises.'],
  [/\b(?:history of )?pelvic organ prolapse\b/gi, /overflow (?:urinary )?incontinence|urinary retention/i,
    'Prolapse can kink the urethra, trapping urine and causing overflow leakage.'],
  [/\b(?:coffee(?![- ]ground)|caffeine)\b/gi, /palpitations|sinus tachycardia/i,
    'Caffeine can trigger palpitations by increasing sympathetic activity.'],
  [/\b(?:coffee(?![- ]ground)|caffeine)\b/gi, /insomnia|sleep onset/i,
    'Caffeine blocks adenosine receptors and can delay sleep onset.'],
  [/\b(?:hypotension|low blood pressure)\b/gi, /hypovolem|hemorrhagic shock|volume depletion/i,
    'Volume loss reduces venous return and stroke volume, lowering blood pressure.'],
  [/\b(?:hypotension|low blood pressure)\b/gi, /septic shock|distributive shock/i,
    'In distributive shock, vasodilation lowers systemic resistance and blood pressure.'],
  [/\b(?:hypotension|low blood pressure)\b/gi, /cardiogenic shock/i,
    'A failing pump reduces stroke volume and organ perfusion.'],
  [/\bpleuritic chest pain\b/gi, /pericarditis/i,
    'Pain that eases when leaning forward supports pericardial inflammation.'],
  [/\b(?:pinpoint pupils|miosis)\b/gi, /organophosphate|cholinergic toxicity/i,
    'Look for secretions and bradycardia. Excess acetylcholine constricts the pupils.'],
  [/\b(?:crushing|substernal|exertional) chest (?:pain|pressure)\b/gi, /ischemi|infarct|angina|coronary|STEMI/i,
    'Pressure-like chest pain raises concern for myocardial ischemia. Check the ECG distribution.'],
  [/\b(?:orthopnea|shortness of breath (?:when|while) lying (?:flat|down))\b/gi, /heart failure|pulmonary (?:edema|congestion)|mitral stenosis/i,
    'Lying flat increases venous return, worsening pulmonary congestion.'],
  [/\b(?:opening snap|low[- ]pitched diastolic rumble)\b/gi, /mitral stenosis|stenotic mitral/i,
    'A stiff mitral valve opens abruptly and obstructs diastolic filling. Think mitral stenosis.'],
  [/\b(?:recent surgery|prolonged immobilization|long[- ]haul flight)\b/gi, /pulmonary embol|venous thrombo|deep vein thromb|DVT/i,
    'Immobility slows venous flow, increasing the risk of a clot that can embolize.'],
  [/\bpleuritic chest pain\b/gi, /pulmonary embol|pulmonary infarct/i,
    'A peripheral embolus can irritate the pleura, causing pain with inspiration.'],
  [/\b(?:red blood cell|red cell|RBC) casts\b/gi, /glomerul|nephriti[cs]/i,
    'Red cells enter the tubules from injured glomeruli. Think nephritic syndrome.'],
  [/\bmuddy brown (?:granular )?casts\b/gi, /tubular (?:injury|necrosis)|\bATN\b/i,
    'Shed tubular cells form these casts, pointing to acute tubular injury.'],
  [/\b(?:schistocytes|fragmented red blood cells)\b/gi, /microangiopath|hemoly|haemoly|\b(?:TTP|HUS|DIC)\b/i,
    'Red cell fragments suggest mechanical hemolysis. Check for accompanying thrombocytopenia.'],
  [/\b(?:pinpoint pupils|miosis)\b/gi, /opioid|naloxone|heroin|morphine/i,
    'Small pupils plus slow breathing suggest opioid toxicity.'],
  [/\b(?:neck stiffness|nuchal rigidity)\b/gi, /meningitis|meningeal/i,
    'Neck flexion stretches inflamed meninges. With fever, consider meningitis.'],
  [/\b(?:polyuria|polydipsia)\b/gi, /hyperglycemia|diabetes mellitus|glucosuria|diabetic ketoacidosis/i,
    'Glucose in urine draws water with it, causing frequent urination and thirst.'],
  [/\b(?:weight loss despite increased appetite|heat intolerance)\b/gi, /hyperthyroid|thyrotoxicosis|Graves/i,
    'Excess thyroid hormone increases metabolic rate and heat production.'],
  [/\b(?:ptosis|diplopia|fatigable weakness)\b/gi, /myasthenia gravis|pyridostigmine/i,
    'Weakness that worsens with use suggests impaired neuromuscular transmission in myasthenia.'],
  [/\b(?:rebound tenderness|involuntary guarding)\b/gi, /appendicitis|peritonitis|perforation/i,
    'Movement stretches the inflamed parietal peritoneum, producing localized pain.'],
];

const relation = /\b(?:depends? on|suggests?|indicates?|points? to|causes?|caused by|results? (?:in|from)|explains?|because|due to|associated with|leads? to|consistent with|characteristic of|occurs?|increases?|decreases?|elevate|supports?|rules? out|diagnostic of|seen in|typical of|reflects?|favors?|contraindicated)\b/i;
const routine = /^(?:blood pressure|heart rate|pulse|temperature|oxygen saturation|respiratory rate|blood|pressure|serum|patient|history|examination)$/i;

// Interpret combinations of findings even when the explanation uses a
// synonym (e.g. "erythrophagocytosis" instead of "engulfed erythrocytes").
const ingestedCells = /\b(?:engulfed|ingested|phagocytosed)\s+(?:erythrocytes|red blood cells|RBCs)\b/i;
function casePatterns(stem, evidence) {
  const patterns = [];
  const matches = (re) => {
    const match = re.exec(stem);
    return match && !negated(stem, match.index, match.index + match[0].length);
  };
  // Risk factors can suggest a competing diagnosis. Only draw the
  // distinction when the keyed material supports urgency.
  const urge = /\b(?:urge(?:ncy)? (?:urinary )?incontinence|overactive bladder|detrusor (?:overactivity|hyperactivity|instability)|(?:increased|involuntary) detrusor (?:muscle )?(?:activity|contractions?))\b/i;
  if (evidence.some(source => {
    const match = urge.exec(source);
    return match && !negated(source, match.index, match.index + match[0].length);
  })) {
    patterns.push(
      [/\b(?:multiparous|multiparity|multiple vaginal (?:births|deliveries))\b/gi,
        'Multiparity can weaken pelvic support and favor stress leakage. Sudden urgency points to urge incontinence.'],
      [/\b(?:history of )?pelvic organ prolapse\b/gi,
        'Pelvic organ prolapse can contribute to bladder urgency. A past prolapse alone doesn’t establish the cause.'],
      [/\b(?:drinks? (?:(?:\d+|one|two|three|four|five|six|several) )?(?:cups? of )?)?(?:coffee(?![- ]ground)|caffeine|caffeinated (?:drinks|beverages))\b/gi,
        'Caffeine in coffee can worsen urgency and trigger leakage in an overactive bladder.'],
      [/\bnormal post[- ]?void residual(?: urine| volume)?\b/gi,
        'A normal residual suggests adequate emptying, making overflow incontinence less likely.'],
      [/\b(?:wakes? up (?:at night|several times a night)(?: several times)? to (?:void|urinate)|nocturia)\b/gi,
        'Waking to urinate can accompany an overactive bladder. Nocturia alone has many causes.'],
      [/\b(?:cannot|can’t|can't|does not|doesn't|unable to) (?:make it|get) to the (?:bathroom|toilet) in time\b/gi,
        'Leaking before reaching the toilet after a sudden urge suggests urge incontinence.'],
      [/\b(?:sudden,? (?:painful )?sensation in (?:the|her) bladder|sudden urge to (?:urinate|void)|urinary urgency)\b/gi,
        'Involuntary detrusor contractions can cause sudden urgency followed by leakage.'],
      [/\b(?:urinary leakage|loss of urine|urinary incontinence)\b/gi,
        'Leakage after urgency favors urge incontinence. Leakage with coughing or exertion favors stress incontinence.'],
    );
  }
  if (matches(/\b(?:chest (?:pain|pressure)|shortness of breath|dyspnea)\b/i)) {
    patterns.push(
      [/\b(?:sudden(?:ly)?|abrupt)(?: onset of| onset)? (?:shortness of breath|dyspnea)\b/gi,
        'Sudden breathlessness can signal a vascular or airway event. Check clot risk and breath sounds.'],
      [/\b(?:pain |pressure )?(?:radiat(?:es|ing) to|spreads to) (?:the |her |his )?(?:left arm|jaw)\b/gi,
        'Referred pain in the arm or jaw supports myocardial ischemia in a chest pain case.'],
      [/\b(?:improves?|relieved|resolves?) (?:with|by|after) rest\b/gi,
        'Relief with rest suggests a demand-related symptom. Check whether exertion reliably triggers it.'],
    );
  }
  if (matches(/\b(?:pregnan\w*|gestation)\b/i)) {
    patterns.push(
      [/\b(?:at )?(?:3[7-9]|4[01]) weeks?(?: of gestation| pregnant)?\b/gi,
        'This pregnancy has reached term. Gestational age affects delivery decisions.'],
      [/\b(?:at )?(?:2[4-9]|3[0-6]) weeks?(?: of gestation| pregnant)\b/gi,
        'Delivery now would be preterm. Weigh fetal maturity against the risks of continuing pregnancy.'],
    );
  }
  const bowel = matches(/\b(?:diarrh(?:ea|oea)|dysentery|bloody stools?)\b/i);
  const amebic = bowel && (matches(ingestedCells) || evidence.some(s => {
    const match = /\b(?:entamoeba histolytica|E\. histolytica|amo?ebiasis|amo?ebic colitis)\b/i.exec(s);
    return match && !negated(s, match.index, match.index + match[0].length);
  }));
  if (bowel) {
    patterns.push(
      [/\b(?:\d+[ -]days? (?:history of |of )?)?(?:watery |bloody )?diarrh(?:ea|oea) (?:and|with) abdominal (?:pain|cramps?)\b/gi,
        amebic ? 'Diarrhea and cramps suggest colitis. Look for blood or evidence of mucosal invasion.' :
          'Diarrhea with cramps points to an intestinal cause. Blood in stool would suggest inflammation.'],
      [/\b(?:(?:[Rr]ecently )?[Rr]eturned (?:home )?from (?:a (?:trip|visit) to )?|(?:[Rr]ecent )?(?:[Tt]ravel(?:led|ed)?|[Tt]rip) to )[A-Z][a-z]+(?: \d+ (?:days?|weeks?|months?) ago)?\b/g,
        amebic ? 'Ask about contaminated food or water. Amebic colitis can begin weeks after exposure.' :
          'Travel raises the possibility of a foodborne or waterborne infection. Compare the incubation period with symptom onset.'],
      [/\b(?:tenderness (?:in|over) (?:the )?(?:right lower quadrant|RLQ)|(?:right lower quadrant|RLQ) (?:pain|tenderness))\b/gi,
        amebic ? 'The cecum lies here. Amebic colitis often affects the cecum and ascending colon.' :
          'Localize this to the ileocecal region. Consider terminal ileitis or colitis alongside appendicitis.'],
      [/\b(?:occult blood and )?(?:(?:unicellular organisms|trophozoites|amo?ebae) (?:with|containing) )?(?:engulfed|ingested|phagocytosed) (?:erythrocytes|red blood cells|RBCs)\b/gi,
        'Red cells inside stool trophozoites strongly suggest invasive Entamoeba histolytica. Mucosal injury explains bleeding.'],
      [/\b(?:occult blood|bloody diarrhea|blood in (?:the )?stool)\b/gi,
        'Blood suggests mucosal injury. Consider inflammatory or invasive diarrhea.'],
      [/\b(?:recent (?:course of )?antibiotics?|clindamycin|recent antibiotic use)\b/gi,
        'Antibiotics disrupt gut flora. New diarrhea after treatment raises concern for C. difficile.'],
    );
  }
  if (amebic && evidence.some(s => /\b(?:metronidazole|tinidazole)\b/i.test(s))) {
    patterns.push([/\binitial (?:pharmacotherapy|therapy|treatment)\b/gi,
      'Treat invasive disease first with metronidazole or tinidazole, then use a luminal agent to clear intestinal carriage.']);
  }
  return patterns;
}

// Keep one complete point. Cutting off a sentence can reverse a clinical
// qualification or lose a dose. Longer explanations remain in full review.
const caveat = /^(?:except|unless|however|but|avoid|do not|never)\b/i;
function brief(note) {
  return note.length <= 125 && note.split(/\s+/).length <= 18;
}

// A trailing explanation of a mechanism can be omitted if the main
// clause already gives the link. Keep exceptions and contrasts intact.
function shortPoint(text) {
  if (brief(text)) return text;
  const parts = text.split(/, which (?:causes?|leads? to|results? in|explains?|triggers?)\b/i);
  if (parts.length !== 2 || /[.!?]\s/.test(text) || !relation.test(parts[0]) || !brief(parts[0] + '.')) return;
  if (/\b(?:not|never|except|unless|only|but|however|avoid|if|when|although|without)\b/i.test(parts[1])) return;
  return parts[0] + '.';
}

function sentences(raw) {
  const text = raw.replace(/\*\*/g, '');
  return (split ? Array.from(split.segment(text), part => part.segment)
    : text.split(/(?<=[.!?])\s+(?=[A-Z])/)).map(s => s.trim()).filter(Boolean);
}

export function clueIndex(q) {
  const reasons = [];
  const shared = new Map();
  const bank = new Map();
  const correct = q.choices.find(c => c.letter === q.correct);
  const sources = (correct?.explanation || []).filter(b => b.type === 'why' && b.text).map(b => b.text);
  const evidence = [correct?.text, ...sources, q.hint].filter(Boolean);
  if (q.hint) sources.push(q.hint);
  for (const raw of sources) {
    const lines = sentences(raw);
    for (const [iLine, line] of lines.entries()) {
      const note = shortPoint(line) || line;
      if (note.length < 10 || note.length > 360 || /\||^which |^what /i.test(note)) continue;
      const words = terms(note);
      if (caveat.test(lines[iLine + 1] || '')) continue;
      const standalone = brief(note) && !/^(?:this|it|these|they|such|therefore|however)\b/i.test(note) && !note.endsWith('?');
      if (standalone) reasons.push({ note, words: focusWords(note), hint: raw === q.hint });
      const teaching = relation.test(note) || /\b(?:presents? with|hallmark|characterized by|typically|classic(?:ally)?|manifestations? include|due to|risk factor|predisposes?|complications? of|first[- ]line|diagnosis of|pathognomonic|most common(?:ly)?|distinguishes?)\b/i.test(note);
      // A short rationale may use a different linking verb or no verb.
      // Index distinctive phrases it shares with the case, never a lone vital.
      if (!teaching && standalone && q.stem) {
        for (let i = 0; i < words.length; i++) {
          for (let j = i + 1; j < Math.min(i + 5, words.length); j++) {
            const key = note.slice(words[i].start, words[j].end).toLowerCase();
            if (!/^[\p{L}\p{N} -]+$/u.test(key)) break;
            if (generic.has(words[i].word) || generic.has(words[j].word)) continue;
            if (key.length < 10 || routine.test(key) || shared.has(key)) continue;
            if (words.slice(i, j + 1).filter(t => t.word.length >= 4 && !generic.has(t.word)).length < 2) continue;
            if (negated(note, words[i].start, words[j].end)) continue;
            shared.set(key, { note, heading: raw === q.hint ? 'From the case hint' : 'From the case explanation' });
          }
        }
      }
      const direct = standalone && teaching;
      for (let i = 0; i < words.length; i++) {
        for (let j = i; j < Math.min(i + 5, words.length); j++) {
          const term = note.slice(words[i].start, words[j].end).toLowerCase();
          if (!/^[\p{L}\p{N} -]+$/u.test(term)) break;
          if (routine.test(term) || /^(?:st(?:-segment)? elevation|st depression)$/i.test(term) || term.length > 60 || relation.test(term)) continue;
          const known = Object.hasOwn(definitions, term);
          if (!known) {
            if (/\b(?:blood pressure|heart rate|oxygen saturation|respiratory rate)\b/i.test(term)) continue;
            if (!direct || words[i].word.length < 3 || words[j].word.length < 3) continue;
            if (words.slice(i, j + 1).some(t => generic.has(t.word))) continue;
            if (i === j && !(term.length >= 6 && medical.test(term))) continue;
            if (i !== j && (term.length < 8 || !/^[\p{L}-]+(?: [\p{L}-]+)*$/u.test(term))) continue;
          }
          // Prefer a complete case-specific statement to a generic mechanism.
          if (direct && (!bank.has(term) || bank.get(term).mechanism || note.length < bank.get(term).note.length)) {
            bank.set(term, { note, source: raw === q.hint ? 'Question hint' : 'Correct answer explanation' });
          } else if (!bank.has(term) && known && mechanisms[term] && relation.test(note)) {
            bank.set(term, { note: mechanisms[term], mechanism: mechanisms[term] });
          }
        }
      }
    }
  }
  for (const [key, cue] of shared) {
    if (!bank.has(key)) bank.set(key, cue);
  }
  // Reuse a supported short statement when the stem uses a synonym,
  // even if the student did not manually highlight it.
  const aliases = [];
  for (const [pattern, term] of equivalents) {
    const cue = passageNote(term, { reasons });
    if (cue) aliases.push([pattern, cue.note]);
  }
  const stem = (q.stem || '').replace(/\*\*/g, '');
  const supported = support => evidence.some(source => {
    const match = support.exec(source);
    return match && !negated(source, match.index, match.index + match[0].length);
  });
  const patterns = [...territories, ...lungFindings(stem, supported), ...casePatterns(stem, evidence)];
  for (const [support, findings] of clinicalFindings) {
    if (supported(support)) patterns.push(...findings);
  }
  for (const [pattern, support, note] of associations) {
    if (supported(support)) patterns.push([pattern, note]);
  }
  return { bank, patterns: [...patterns, ...aliases], reasons };
}

function negated(text, start, end) {
  const before = text.slice(0, start).split(/[.;!?\n]|\b(?:but|however|except)\b/i).pop();
  return /\b(?:no|not|denies|denied|without|absence of|negative for|ruled out|unlikely|neither|nor)\b[^.;!?]{0,75}$/i.test(before)
    || /^\s+(?:(?:is|are|was|were)\s+)?(?:absent|negative|not (?:present|seen|observed))\b/i.test(text.slice(end));
}

// Compound findings take priority. Keep offsets local to the visible token
// so authored formatting and students' highlights still line up.
export function findClues(text, { bank, patterns }) {
  const found = [];
  const overlaps = (start, end) => found.some(c => start < c.end && end > c.start);
  for (const [pattern, note] of patterns) {
    for (const match of text.matchAll(pattern)) {
      const start = match.index, end = start + match[0].length;
      if (overlaps(start, end) || negated(text, start, end)) continue;
      if (/\bdiffuse(?:ly)?\s*$/i.test(text.slice(0, start))) continue;
      const label = match[0];
      const specific = bank.get(label.toLowerCase());
      const cue = specific && !specific.mechanism ? specific : { note };
      found.push({ start, end, label, ...cue });
    }
  }
  for (const clue of matchingTerms(text, key => bank.get(key))) {
    if (overlaps(clue.start, clue.end) || negated(text, clue.start, clue.end)) continue;
    if (text.trim() === clue.note || clue.label.toLowerCase() === clue.note.toLowerCase()) continue;
    found.push(clue);
  }
  return found.sort((a, b) => a.start - b.start);
}

// A marked phrase needs evidence for its distinctive words, not just
// a coincidental shared symptom. Match common clinical paraphrases too.
const equivalents = [
  [/\b(?:coffee(?![- ]ground)|caffeinated (?:drinks|beverages))\b/gi, 'caffeine'],
  [/\bmultiparous\b/gi, 'multiparity'],
  [/\b(?:breathlessness|shortness of breath)\b/gi, 'dyspnea'],
  [/\b(?:tobacco use|cigarette smoking|smokes|smoker)\b/gi, 'smoking'],
  [/\b(?:high blood pressure|hypertensive)\b/gi, 'hypertension'],
  [/\b(?:low blood pressure|hypotensive)\b/gi, 'hypotension'],
  [/\b(?:painful urination|burning with urination)\b/gi, 'dysuria'],
  [/\b(?:blood in (?:the )?urine|bloody urine)\b/gi, 'hematuria'],
];
function focusWords(text) {
  for (const [pattern, term] of equivalents) text = text.replace(pattern, term);
  return new Set(terms(text).map(t => t.word).filter(w =>
    !generic.has(w) && !routine.test(w) && w.length >= 4 && !/^(?:drinks?|cups?|every|times|uses?|morning)$/.test(w)));
}

function passageNote(label, index) {
  if (/\b(?:no|not|without|denies|negative for|normal|absence of)\b/i.test(label)) return;
  const focus = [...focusWords(label)];
  if (!focus.length) return;
  let best;
  for (const item of index.reasons) {
    if (item.note.toLowerCase() === label.trim().toLowerCase()) continue;
    if (!focus.every(word => item.words.has(word))) continue;
    if (focus.length === 1 && !medical.test(focus[0]) && !Object.hasOwn(definitions, focus[0])
        && !equivalents.some(([, term]) => term === focus[0]) && !relation.test(item.note)) continue;
    if (!best || item.note.length < best.note.length) best = item;
  }
  if (best) return { heading: best.hint ? 'From the case hint' : 'From the case explanation', note: best.note };
}

function taskRange(text) {
  const task = /\b(?:most (?:likely|appropriate|accurate|effective|common)|next best|initial|first[- ]line|mechanism of|best explains?|which of the following|what is)\b[^?.!\n]{0,110}\??/gi;
  const last = Array.from(text.matchAll(task)).at(-1);
  if (last) return { start: last.index, end: last.index + last[0].length };
  const tail = text.trimEnd();
  const end = tail.length;
  const start = tail.lastIndexOf('. ', end - 2) + 1;
  const words = Array.from(tail.slice(start).matchAll(/\S+/g));
  return { start: start + (words.at(-9) || words[0]).index, end };
}

const labNames = new Set(['creatinine', 'serum creatinine', 'hemoglobin', 'platelet count', 'albumin', 'serum albumin',
  'bilirubin', 'troponin', 'hemoglobin a1c', 'hba1c', 'anion gap', 'glomerular filtration rate', 'serum sodium',
  'ferritin', 'haptoglobin', 'reticulocyte count', 'mean arterial pressure', 'diastolic pressure',
  'cardiac output', 'stroke volume', 'ejection fraction']);

// Plan across the whole stem so a missing match never leaves review empty.
// The fallback explains the task, not an unsupported sign or diagnosis.
export function reviewPlan(q, tokens, marks = [], summary = '') {
  const index = clueIndex(q);
  const correct = q.choices.find(c => c.letter === q.correct);
  const answer = correct?.text || q.correct;
  // High-yield review keeps qualifying sentences together. Never show
  // just the first half of an exception in the smaller popup.
  const point = summary.trim() ? shortPoint(summary.replace(/\*\*/g, '').trim()) : index.reasons[0]?.note;
  const choice = answer && brief('Correct choice: ' + answer) ? answer : q.correct;
  const takeaway = {
    heading: 'Case takeaway',
    note: point && brief(point) ? point : choice ? 'Correct choice: ' + choice : 'Review the answer explanation below.',
  };
  const byToken = new Map();
  const seen = new Set();
  let target;
  for (const tok of tokens) {
    if (!tok.text.trim()) continue;
    if (!target || (tok.prose && (!target.prose || tok.text.includes('?') || !target.text.includes('?')))) target = tok;
    const selected = marks.map(m => ({
      start: Math.max(0, m.start - tok.start),
      end: Math.min(tok.text.length, m.end - tok.start),
    })).filter(m => m.start < m.end && tok.text.slice(m.start, m.end).trim());
    const overlaps = (a, b) => a.start < b.end && a.end > b.start;
    const candidates = findClues(tok.text, index);
    // A second pass covers characteristic signs beyond the question's
    // exact phrasing. Clearly distinguish general physiology from sourced
    // evidence. Routine lab names alone do not establish an abnormality.
    for (const clue of glossaryTerms(tok.text)) {
      const term = clue.label.toLowerCase();
      if (candidates.some(c => overlaps(c, clue)) || negated(tok.text, clue.start, clue.end)) continue;
      if (routine.test(term) || labNames.has(term) || /\b(?:normal|unremarkable)\s*$/i.test(tok.text.slice(0, clue.start))) continue;
      candidates.push({ ...clue, heading: 'Finding explained', note: mechanisms[term] || clue.note });
    }
    const clues = candidates.filter(clue => {
      const term = clue.label.toLowerCase();
      if (!selected.some(m => overlaps(m, clue)) &&
          seen.has(term)) return false;
      seen.add(term);
      return true;
    });
    for (const range of selected) {
      if (clues.some(c => overlaps(c, range))) continue;
      const label = tok.text.slice(range.start, range.end);
      if (negated(tok.text, range.start, range.end)) continue;
      const cue = passageNote(label, index);
      if (cue) clues.push({ ...range, label, ...cue });
    }
    if (clues.length) byToken.set(tok.start, clues.sort((a, b) => a.start - b.start));
  }
  if (!byToken.size && target?.prose && !marks.length &&
      (target.text.includes('?') || /^(?:identify|select|choose|name|calculate)\b/i.test(target.text) || /^[A-Z0-9]$/.test(target.text.trim()))) {
    const range = taskRange(target.text);
    byToken.set(target.start, [{ ...range, label: target.text.slice(range.start, range.end), ...takeaway }]);
  }
  return { byToken, takeaway };
}
