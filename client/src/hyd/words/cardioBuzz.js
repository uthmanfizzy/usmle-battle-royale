/**
 * HY Words · Cardiology helpers. BUZZ holds each disease's own headline
 * buzzword, so every distractor note ("Word: ...") for a disease reads the
 * same wherever it appears. word() builds an item in the shape described in
 * ./index.js and records its two lesson lines in CARDIO_LESSONS (merged
 * into the lessons map by index.js). Topics follow First Aid's
 * cardiovascular chapter; all wording is original.
 */
export const BUZZ = {
  // Congenital
  'Tetralogy of Fallot': 'boot-shaped heart and spells relieved by squatting',
  'Transposition of great arteries': 'egg-on-a-string heart in an infant of a diabetic mother',
  'Truncus arteriosus': 'one great vessel over a VSD in 22q11 deletion',
  'Tricuspid atresia': 'cyanosis with left axis deviation and a tiny RV',
  'Total anomalous venous return': 'pulmonary veins draining into the right heart',
  'Ebstein anomaly': 'tricuspid leaflets displaced into the RV after lithium',
  'Ventricular septal defect': 'harsh holosystolic murmur at the left lower sternal border',
  'Atrial septal defect': 'wide, fixed split S2',
  'Patent ductus arteriosus': 'continuous machine-like murmur, congenital rubella',
  'Coarctation of the aorta': 'rib notching with weak, delayed leg pulses',
  'Eisenmenger syndrome': 'late cyanosis and clubbing from a reversed shunt',
  'AV septal defect': 'common AV valve in Down syndrome',
  'Patent foramen ovale': 'stroke from a leg clot crossing the atria',
  'Kartagener syndrome': 'dextrocardia with bronchiectasis and infertility',
  // Vessels
  'Aortic dissection': 'tearing chest pain to the back, unequal arm pressures',
  'Abdominal aortic aneurysm': 'pulsatile mass below the umbilicus in an older male smoker',
  'Thoracic aortic aneurysm': 'aortic root dilation in Marfan syndrome',
  'Syphilitic aortitis': 'tree-bark aortic intima',
  'Traumatic aortic rupture': 'widened mediastinum after a deceleration crash',
  'Subclavian steal syndrome': 'vertigo while using one arm',
  'Cholesterol embolism': 'blue toes with good pulses after angiography',
  'Fibromuscular dysplasia': 'string-of-beads renal artery in a young woman',
  'Familial hypercholesterolaemia': 'Achilles tendon xanthomas and MI in the 30s',
  'Hypertensive emergency': 'BP 220/130 with papilloedema and kidney injury',
  'Peripheral artery disease': 'calf pain on walking relieved by rest',
  'Deep vein thrombosis': 'one swollen calf after surgery',
  'Hereditary telangiectasia': 'nosebleeds with telangiectasias on lips and tongue',
  // Ischaemia and MI
  'Stable angina': 'chest pressure on exertion relieved by rest',
  'Unstable angina': 'new chest pain at rest with normal troponin',
  'Vasospastic angina': 'early-morning rest pain with transient ST elevation',
  'NSTEMI': 'ST depression with a rising troponin',
  'Anterior STEMI': 'ST elevation in V1 to V4',
  'Inferior STEMI': 'ST elevation in II, III and aVF',
  'Right ventricular infarction': 'hypotension after nitroglycerin with clear lungs',
  'Posterior MI': 'ST depression and tall R waves in V1 to V3',
  'Papillary muscle rupture': 'flash pulmonary oedema with a new apical murmur days after MI',
  'Septal rupture': 'O2 step-up from RA to RV days after MI',
  'Free wall rupture': 'sudden tamponade a week after MI',
  'Ventricular pseudoaneurysm': 'narrow-necked sac walled only by pericardium',
  'True ventricular aneurysm': 'persistent ST elevation months after MI',
  'Dressler syndrome': 'fever and pericarditis weeks after MI',
  'Coronary steal syndrome': 'ischaemia during a dipyridamole stress test',
  'Takotsubo cardiomyopathy': 'apical ballooning after emotional stress',
  // Rhythm and ECG
  'Atrial fibrillation': 'irregularly irregular rhythm with no P waves',
  'Atrial flutter': 'sawtooth flutter waves',
  'Multifocal atrial tachycardia': 'three or more P wave shapes in COPD',
  'Paroxysmal SVT': 'narrow tachycardia stopped by adenosine',
  'Wolff-Parkinson-White syndrome': 'delta wave with a short PR',
  'Ventricular tachycardia': 'regular wide-complex tachycardia after MI',
  'Torsades de pointes': 'polymorphic VT twisting around the baseline',
  'Ventricular fibrillation': 'chaotic waves with no pulse',
  'Brugada syndrome': 'pseudo-RBBB with ST elevation in V1 to V3',
  'Jervell and Lange-Nielsen syndrome': 'long QT with deafness',
  'Romano-Ward syndrome': 'long QT with normal hearing',
  'Sick sinus syndrome': 'tachy-brady swings in an older adult',
  'First-degree AV block': 'PR over 200 ms, every beat conducted',
  'Mobitz type I block': 'PR lengthens until a beat drops',
  'Mobitz type II block': 'beat drops suddenly with a fixed PR',
  'Third-degree AV block': 'P waves and QRS complexes march independently',
  'Left bundle branch block': 'broad notched R wave in V6',
  'Right bundle branch block': 'rSR prime in V1',
  'Lyme carditis': 'heart block weeks after a bull\'s-eye rash',
  'Hyperkalaemia': 'peaked T waves',
  'Hypokalaemia': 'U waves',
  'Hypocalcaemia': 'long QT with perioral tingling',
  'Hypercalcaemia': 'short QT',
  'Digoxin toxicity': 'yellow vision with atrial tachycardia and block',
  'Carotid sinus hypersensitivity': 'fainting when shaving or turning the head',
  'Vasovagal syncope': 'fainting at the sight of blood after a warm prodrome',
  'Orthostatic hypotension': 'BP falls 20 or more on standing',
  // Valves
  'Aortic stenosis': 'crescendo-decrescendo murmur radiating to the carotids',
  'Aortic regurgitation': 'early diastolic decrescendo murmur with bounding pulses',
  'Mitral stenosis': 'opening snap followed by a diastolic rumble',
  'Mitral regurgitation': 'holosystolic apical murmur radiating to the axilla',
  'Mitral valve prolapse': 'midsystolic click',
  'Tricuspid regurgitation': 'holosystolic murmur louder on inspiration',
  'Bicuspid aortic valve': 'aortic stenosis a decade early',
  'Hypertrophic cardiomyopathy': 'systolic murmur louder with Valsalva',
  // Endocarditis and rheumatic fever
  'Acute S aureus endocarditis': 'large destructive vegetations on a normal valve',
  'Subacute viridans endocarditis': 'weeks of low fever after dental work',
  'Tricuspid endocarditis': 'septic lung emboli in an injection drug user',
  'Prosthetic valve endocarditis': 'coagulase-negative staph on a new valve',
  'S gallolyticus endocarditis': 'endocarditis that sends you for colonoscopy',
  'Marantic endocarditis': 'sterile vegetations with pancreatic cancer',
  'Libman-Sacks endocarditis': 'vegetations on both sides of the mitral valve in SLE',
  'Acute rheumatic fever': 'migratory arthritis and carditis after strep throat',
  // Myocardium and failure
  'Dilated cardiomyopathy': 'four dilated chambers after heavy drinking',
  'Chagas cardiomyopathy': 'apical aneurysm with megacolon',
  'Peripartum cardiomyopathy': 'new systolic HF in the month after delivery',
  'Cardiac amyloidosis': 'thick walls with low ECG voltage',
  'Loffler endocarditis': 'restrictive heart with marked eosinophilia',
  'Viral myocarditis': 'heart failure after a coxsackie illness',
  'Doxorubicin cardiotoxicity': 'dilated heart after chemotherapy, prevented by dexrazoxane',
  'Cor pulmonale': 'right heart failure from COPD',
  'Systolic HF (HFrEF)': 'S3 with an EF of 25%',
  'Diastolic HF (HFpEF)': 'S4 with a thick LV and normal EF',
  'Right heart failure': 'nutmeg liver and pitting ankle oedema',
  'High-output heart failure': 'warm hands and high CO in wet beriberi',
  // Pericardium, shock and tumours
  'Acute pericarditis': 'diffuse ST elevation with PR depression',
  'Cardiac tamponade': 'Beck triad',
  'Constrictive pericarditis': 'pericardial knock',
  'Hypovolaemic shock': 'low PCWP with high SVR',
  'Cardiogenic shock': 'high PCWP with low cardiac output',
  'Septic shock': 'warm skin with low SVR and high cardiac output',
  'Atrial myxoma': 'tumour plop',
  'Cardiac rhabdomyoma': 'heart tumour in tuberous sclerosis',
};

export const CARDIO_LESSONS = {};

/** One HY Words item. `why` is the explanation, `recall` a second recall line. */
export function word(id, ch, q, a, n, why, recall) {
  if (!BUZZ[a]) throw new Error(`${id}: no buzzword for answer ${a}`);
  const w = {};
  for (const o of n) {
    if (!BUZZ[o]) throw new Error(`${id}: no buzzword for ${o}`);
    w[o] = `Word: ${BUZZ[o]}.`;
  }
  CARDIO_LESSONS[id] = [why, recall];
  return { id, ch, q, a, n, k: why, w };
}
