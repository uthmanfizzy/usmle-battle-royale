import original from './im3.js';
import { conciseOf } from './concise.js';

// Internal Medicine CMS Form 3 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-im3-1': {
    stem: "A 19-year-old with refractory acne wants isotretinoin. She is {{sexually active without contraception||Pregnancy risk with a potent teratogen.}}.",
    explain: ["Isotretinoin is highly teratogenic. It requires two forms of contraception and negative pregnancy tests (iPLEDGE) before and during therapy."],
    takeaway: "Also monitor lipids and liver tests on isotretinoin.",
  },
  'cms-im3-2': {
    stem: "A 73-year-old man has chest pain with {{a wide-complex tachycardia at 185/min and BP 85/45||Unstable tachycardia.}}.",
    explain: ["Unstable tachycardia with hypotension, chest pain or altered mental status needs immediate synchronized cardioversion."],
    takeaway: "Pulseless VT: unsynchronized defibrillation.",
  },
  'cms-im3-3': {
    stem: "A hypertensive woman has {{sudden ripping chest pain with BP 220/128 and a widened aortic root||Ascending dissection.}}.",
    explain: ["Chronic hypertension causes cystic medial degeneration of the aorta, the most common substrate for dissection in older adults."],
    takeaway: "Type A dissection needs surgery; type B is managed medically.",
  },
  'cms-im3-4': {
    stem: "A 27-year-old smoker has chest tightness and {{a night-time cough with wheezes||Reversible airway disease.}} and recent ED treatments.",
    explain: ["Asthma is driven by mast cell activation and Th2 inflammation, causing bronchoconstriction, mucus and airway hyperresponsiveness."],
    takeaway: "Nocturnal cough can be the only asthma symptom.",
  },
  'cms-im3-5': {
    stem: "After {{massive hematemesis||Acute blood loss before hemodilution.}}, a man has pulse 130, BP 80/40 and Hct 40%.",
    explain: ["Hemorrhagic shock needs rapid isotonic fluid and blood. The hematocrit is still normal because it has not yet equilibrated."],
    takeaway: "Resuscitate first, then endoscopy.",
  },
  'cms-im3-6': {
    stem: "A 72-year-old woman has heart failure with {{hemoglobin 5 g/dL, occult GI bleeding and EF 70%||Severe anemia with a preserved EF.}}.",
    explain: ["Severe anemia lowers blood viscosity and oxygen delivery, increasing cardiac output and causing high-output heart failure."],
    takeaway: "Other causes: thyrotoxicosis, AV fistula, beriberi, Paget disease.",
  },
  'cms-im3-7': {
    stem: "After travel, a man has {{watery, nonbloody diarrhea without fever||Toxin-mediated secretory diarrhea.}}.",
    explain: ["Enterotoxigenic E. coli is the most common cause of traveler's diarrhea, with watery, nonbloody stools."],
    takeaway: "Usually self-limited; treat with fluids, plus azithromycin if severe.",
  },
  'cms-im3-8': {
    stem: "A 32-year-old woman has polyuria and rapid breathing with {{glucose 783 and an anion gap of 22||Anion gap acidosis with hyperglycemia.}}.",
    explain: ["DKA causes an anion gap metabolic acidosis from β-hydroxybutyrate and acetoacetate. Insulin deficiency drives ketogenesis."],
    takeaway: "Fluids, insulin and potassium replacement treat DKA.",
  },
  'cms-im3-9': {
    stem: "A man with hemophilia A {{needs rising doses of factor VIII to stop bleeding||Loss of response to replacement.}}.",
    explain: ["Inhibitor antibodies against factor VIII develop with repeated replacement. The Bethesda assay detects and measures them."],
    takeaway: "Treat bleeding with bypassing agents or emicizumab.",
  },
  'cms-im3-10': {
    stem: "A man {{treated for retinoblastoma in infancy||RB1 mutation carrier.}} has a painful distal femur lesion with periosteal bone and very high alkaline phosphatase.",
    explain: ["Hereditary retinoblastoma (RB1) greatly increases the risk of osteosarcoma, typically around the knee."],
    takeaway: "RB1 survivors need lifelong cancer surveillance.",
  },
  'cms-im3-11': {
    stem: "After a cold, a 21-year-old has {{coughing fits so intense that he vomits, and feels well between them||Paroxysmal cough.}}.",
    explain: ["Pertussis has a catarrhal phase followed by paroxysmal cough with post-tussive vomiting. Immunity from childhood vaccine wanes."],
    takeaway: "Treat with a macrolide; give Tdap to adults.",
  },
  'cms-im3-12': {
    stem: "A woman with well-controlled HIV has {{lobar pneumonia with gram-positive diplococci||Pneumococcus.}} and hypotension.",
    explain: ["Strep pneumoniae is the most common cause of bacterial pneumonia, even with HIV. Hospitalized patients receive ceftriaxone, often with a macrolide."],
    takeaway: "Vaccinate people with HIV against pneumococcus.",
  },
  'cms-im3-13': {
    stem: "A woman {{collapses at a restaurant||Possible food allergen.}} with hypotension and bronchospasm.",
    explain: ["Anaphylaxis causes hypotension, bronchospasm and often hives after an allergen. Give IM epinephrine immediately."],
    takeaway: "Epinephrine first; antihistamines are adjuncts.",
  },
  'cms-im3-14': {
    stem: "A 42-year-old woman has {{20 years of recurrent sinusitis, pneumonia and bronchitis||Repeated bacterial infections.}}.",
    explain: ["Recurrent sinopulmonary infections in an adult suggest common variable immunodeficiency. Measure serum immunoglobulins."],
    takeaway: "CVID is treated with IVIG.",
  },
  'cms-im3-15': {
    stem: "A woman has {{3 days of dizziness and imbalance with dull, abnormal tympanic membranes||Middle ear infection spreading inward.}}.",
    explain: ["Labyrinthitis causes vertigo and imbalance, often with hearing loss, and can follow middle ear infection."],
    takeaway: "Vestibular neuritis spares hearing; labyrinthitis does not.",
  },
  'cms-im3-16': {
    stem: "A man has {{spreading teeth, a deepening voice, frontal bossing and large feet||Growth of bone and soft tissue.}}.",
    explain: ["Acromegaly from a GH-secreting adenoma is screened with IGF-1 and confirmed by failure of GH suppression after oral glucose."],
    takeaway: "Then MRI of the pituitary.",
  },
  'cms-im3-17': {
    stem: "A retired {{shipyard worker||Asbestos exposure.}} has calcified pleural plaques and an effusion.",
    explain: ["Asbestos causes pleural plaques, effusions, asbestosis, lung cancer and mesothelioma."],
    takeaway: "Smoking multiplies asbestos-related lung cancer risk.",
  },
  'cms-im3-18': {
    stem: "A man with uncontrolled hypertension has {{dyspnea, an S3, raised JVP, edema and cephalization||Volume overload with heart failure.}}.",
    explain: ["Cardiogenic pulmonary edema causes crackles and wheezes (cardiac asthma). Chest x-ray shows cardiomegaly and vascular redistribution."],
    takeaway: "Treat with diuretics and afterload reduction.",
  },
  'cms-im3-19': {
    stem: "A 22-year-old woman has {{fever, flank pain, vomiting and hypotension||Severe pyelonephritis.}}.",
    explain: ["Pyelonephritis with vomiting or sepsis needs admission and IV antibiotics such as ceftriaxone."],
    takeaway: "Image if there is no improvement in 48–72 hours.",
  },
  'cms-im3-20': {
    stem: "A 27-year-old woman has {{morning facial swelling, leg edema and albumin 2.3||Edema from protein loss.}} with a normal PT.",
    explain: ["Nephrotic syndrome causes heavy proteinuria and hypoalbuminemia with edema. A normal PT argues against liver disease."],
    takeaway: "Measure the urine protein-to-creatinine ratio.",
  },
  'cms-im3-21': {
    stem: "A woman with {{lupus||Serositis is common.}} has pleuritic chest pain eased by leaning forward and a friction rub.",
    explain: ["Pericarditis is a frequent manifestation of SLE. Pain improves when leaning forward; ECG shows diffuse ST elevation."],
    takeaway: "Watch for effusion and tamponade.",
  },
  'cms-im3-22': {
    stem: "After an MI, a woman is {{hypotensive, confused and cold||Cardiogenic shock.}}.",
    explain: ["Poor tissue perfusion causes anaerobic metabolism and lactic acidosis, a primary metabolic acidosis."],
    takeaway: "Lactate tracks perfusion in shock.",
  },
  'cms-im3-23': {
    stem: "A 65-year-old man has {{a positive stool occult blood test||Abnormal screening result.}}.",
    explain: ["Any positive fecal occult blood test needs a full colonoscopy."],
    takeaway: "Do not repeat the stool test.",
  },
  'cms-im3-24': {
    stem: "An 82-year-old man on {{ipratropium||An anticholinergic.}} has passed no urine since his catheter was removed.",
    explain: ["Anticholinergics and an enlarged prostate cause acute urinary retention. Bladder scan and catheter fix it."],
    takeaway: "Rule out obstruction first in anuria.",
  },
  'cms-im3-25': {
    stem: "A trial tests a new antihypertensive for {{patients already on treatment||Placebo would deny them therapy.}}.",
    explain: ["When effective treatment exists, compare the new drug against standard therapy, not placebo."],
    takeaway: "Placebo controls are unethical when effective care exists.",
  },
  'cms-im3-26': {
    stem: "A man with intellectual disability has postprandial vomiting and {{a patch of scalp hair loss||Hair pulling and eating.}}.",
    explain: ["Trichotillomania with hair eating forms a trichobezoar that obstructs gastric outflow."],
    takeaway: "Endoscopy confirms and may remove a bezoar.",
  },
  'cms-im3-27': {
    stem: "A young woman has fever, {{a hot swollen knee and papules on the palms||Disseminated infection.}}.",
    explain: ["Disseminated gonococcal infection causes arthritis, tenosynovitis and skin pustules. Joint Gram stain is often negative."],
    takeaway: "Culture urethra, cervix, rectum and throat.",
  },
  'cms-im3-28': {
    stem: "A man with {{ulcerative colitis||Linked to a bile duct disease.}} has recurrent cholangitis, pruritus and cholestatic labs.",
    explain: ["Primary sclerosing cholangitis is associated with ulcerative colitis. MRCP shows beading of the bile ducts."],
    takeaway: "PSC raises cholangiocarcinoma risk.",
  },
  'cms-im3-29': {
    stem: "A man {{transfused in 1985||Before HCV screening.}} has fatigue, high ALT and positive anti-HCV.",
    explain: ["Transfusions before 1992 carried a risk of hepatitis C. Confirm with HCV RNA; direct-acting antivirals cure most cases."],
    takeaway: "Anti-HBs plus anti-HBc means past, cleared HBV.",
  },
  'cms-im3-30': {
    stem: "After 6 weeks of {{nafcillin||A β-lactam that causes interstitial nephritis.}}, a man has fever and rash.",
    explain: ["Acute interstitial nephritis from drugs causes fever, rash, WBC casts and eosinophiluria."],
    takeaway: "Stop the drug; steroids may help.",
  },
  'cms-im3-31': {
    stem: "A 47-year-old man with a murmur since his teens has {{a slow carotid upstroke and right-sided systolic murmur||Aortic stenosis.}}.",
    explain: ["Aortic stenosis before 65 is usually due to a congenital bicuspid valve, which calcifies early."],
    takeaway: "Bicuspid valves also predispose to aortic dilation.",
  },
  'cms-im3-32': {
    stem: "After untreated pneumonia, a woman has {{pleural fluid pH 7.11 and glucose 20||Complicated parapneumonic effusion.}}.",
    explain: ["Pleural pH below 7.2, low glucose or empyema needs drainage with a chest tube."],
    takeaway: "Antibiotics alone fail in complicated effusions.",
  },
  'cms-im3-33': {
    stem: "A man has chest pain, pulmonary edema and {{ST elevation in V2–V6||Anterior STEMI.}}.",
    explain: ["Anterior ST elevation means occlusion of the LAD. Pulmonary edema reflects large-territory pump failure."],
    takeaway: "Primary PCI as soon as possible.",
  },
  'cms-im3-34': {
    stem: "An 87-year-old has slowly worsening name memory but {{lives independently with MMSE 27||Function intact.}}.",
    explain: ["Mild cognitive impairment is cognitive decline beyond normal aging without loss of independence."],
    takeaway: "Function separates MCI from dementia.",
  },
  'cms-im3-35': {
    stem: "A diabetic woman has {{chest pain with less exertion and longer episodes, now at rest||Crescendo angina.}}.",
    explain: ["Unstable angina with rest pain needs admission, monitoring and antithrombotic therapy, even with a normal ECG."],
    takeaway: "Do not stress test unstable angina.",
  },
  'cms-im3-36': {
    stem: "A man with alcoholism is {{confused with a gaze defect and ataxia||The Wernicke triad.}}.",
    explain: ["Wernicke encephalopathy is treated with IV thiamine, given before glucose."],
    takeaway: "Thiamine first, always.",
  },
  'cms-im3-37': {
    stem: "An obese man with migraine-like headaches has {{glucose 265 without ketones||Hyperglycemia in an obese adult.}}.",
    explain: ["Type 2 diabetes is by far the most common cause of hyperglycemia in obese adults. Rare tumors are unlikely without other features."],
    takeaway: "Think common before rare.",
  },
  'cms-im3-38': {
    stem: "A 27-year-old man with {{total cholesterol 190 and no risk factors||Normal-range result.}} asks what to do next.",
    explain: ["A normal lipid result in a low-risk young adult needs only repeat screening in about 5 years."],
    takeaway: "Treat to overall cardiovascular risk.",
  },
  'cms-im3-39': {
    stem: "A 65-year-old woman has glossitis and {{an MCV of 115 with hypersegmented neutrophils||Megaloblastic anemia.}}.",
    explain: ["B12 or folate deficiency impairs DNA synthesis, causing megaloblastic anemia."],
    takeaway: "Check B12 and methylmalonic acid.",
  },
  'cms-im3-40': {
    stem: "A 77-year-old woman has exertional dyspnea with {{an old left bundle branch block||The ECG cannot read ischemia.}}.",
    explain: ["LBBB makes exercise ECG uninterpretable. Use imaging such as stress echo or nuclear testing."],
    takeaway: "Abnormal baseline ECG: add imaging to the stress test.",
  },
  'cms-im3-41': {
    stem: "After {{esophageal dilation||Procedure-related injury.}}, a woman has chest pain and a contrast leak into the left chest.",
    explain: ["Iatrogenic esophageal perforation with mediastinal leak is treated with surgical repair and antibiotics."],
    takeaway: "Small contained leaks may be managed nonoperatively.",
  },
  'cms-im3-42': {
    stem: "A woman has {{a changing thigh lesion||Suspected melanoma.}}, shown.",
    explain: ["A suspicious pigmented lesion needs excisional biopsy with narrow margins to measure depth."],
    takeaway: "Breslow depth guides staging.",
  },
  'cms-im3-43': {
    stem: "A man has fingertip pain with {{hemoglobin 20.2, plethora and splenomegaly||Polycythemia.}} and normal oxygen saturation.",
    explain: ["Polycythemia vera (JAK2) is treated with phlebotomy to keep the hematocrit below 45%, plus aspirin."],
    takeaway: "Erythromelalgia responds to aspirin.",
  },
  'cms-im3-44': {
    stem: "A man on {{amitriptyline||Anticholinergic.}} has nocturnal incontinence, a distended bladder and an enlarged prostate.",
    explain: ["BPH plus anticholinergic drugs causes urinary retention with overflow incontinence."],
    takeaway: "Check post-void residual in older men.",
  },
  'cms-im3-45': {
    stem: "A woman has {{2 months of warm, swollen knees with morning stiffness, anemia and high ESR||Inflammatory arthritis.}}.",
    explain: ["Inflammatory polyarthritis is treated first with NSAIDs for symptoms while the workup proceeds."],
    takeaway: "RA usually needs DMARDs early.",
  },
  'cms-im3-46': {
    stem: "A woman has {{bilateral galactorrhea with prolactin 40 and normal TSH||Mild hyperprolactinemia.}}.",
    explain: ["Symptomatic hyperprolactinemia is treated with a dopamine agonist such as cabergoline or bromocriptine."],
    takeaway: "Image the pituitary in unexplained hyperprolactinemia.",
  },
  'cms-im3-47': {
    stem: "After {{hip replacement||Very high VTE risk.}}, a woman has sudden dyspnea, hypoxemia and a swollen leg.",
    explain: ["Major orthopedic surgery needs VTE prophylaxis with anticoagulants such as warfarin or LMWH."],
    takeaway: "Prophylaxis for 10–35 days after hip arthroplasty.",
  },
  'cms-im3-48': {
    stem: "After a {{midshaft humerus fracture||The radial nerve runs in the spiral groove.}}, she cannot extend her wrist or MCP joints.",
    explain: ["The radial nerve in the spiral groove is injured in midshaft humeral fractures, causing wrist drop."],
    takeaway: "Most recover with observation.",
  },
  'cms-im3-49': {
    stem: "A woman on {{hydrochlorothiazide||Reduces calcium excretion.}} is confused with very high calcium and dehydration.",
    explain: ["Severe hypercalcemia is treated with IV normal saline first, then calcitonin and bisphosphonates."],
    takeaway: "Loop diuretics only after volume repletion.",
  },
  'cms-im3-50': {
    stem: "A man with alcoholism has {{a cavity with an air-fluid level in the superior right lower lobe||Aspiration site.}}.",
    explain: ["Aspiration causes lung abscess in dependent segments. Anaerobes are typical; treat with ampicillin-sulbactam or clindamycin."],
    takeaway: "Risk: alcohol, seizures, poor dentition.",
  },
};

export default conciseOf(original, concise);
