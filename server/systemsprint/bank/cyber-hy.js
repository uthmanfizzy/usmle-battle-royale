'use strict';

// Original ten-second prompts. Append only, since IDs persist in player history.
// Topic, stem, correct choice, alternative, reveal.
const S1 = [
  ['Cardiology','Ventricular phase 0 influx?', 'Sodium','Calcium','Fast sodium channels drive the ventricular upstroke.'],
  ['Cardiology','SA node phase 0 influx?', 'Calcium','Sodium','Calcium entry drives the nodal upstroke.'],
  ['Cardiology','Which valve closes at S2?', 'Aortic','Mitral','The aortic and pulmonary valves close at S2.'],
  ['Cardiology','Which ventricle feeds the pulmonary artery?', 'Right','Left','The right ventricle pumps blood to the lungs.'],
  ['Physiology','Main oxygen carrier in blood?', 'Hemoglobin','Albumin','Oxygen binds to heme in red cells.'],
  ['Physiology','Surfactant does what to surface tension?', 'Lowers it','Raises it','Less surface tension helps keep alveoli open.'],
  ['Physiology','Insulin shifts potassium where?', 'Into cells','Out of cells','Insulin activates the sodium-potassium pump.'],
  ['Renal','ADH inserts which water channel?', 'AQP2','AQP1','ADH adds aquaporin 2 to the collecting duct surface.'],
  ['Renal','Loop diuretics block which transporter?', 'NKCC2','NCC','The thick ascending limb uses NKCC2.'],
  ['Renal','Thiazides act in which tubule?', 'Distal','Proximal','Thiazides block the distal sodium-chloride transporter.'],
  ['Endocrine','Which cells make insulin?', 'Beta','Alpha','Pancreatic beta cells release insulin.'],
  ['Endocrine','Which hormone raises serum calcium?', 'PTH','Calcitonin','PTH increases calcium retention and activates vitamin D.'],
  ['Endocrine','Cortisol comes from which adrenal layer?', 'Fasciculata','Glomerulosa','The zona fasciculata produces glucocorticoids.'],
  ['Neurology','Which cells myelinate the CNS?', 'Oligodendrocytes','Schwann cells','One oligodendrocyte can wrap several CNS axons.'],
  ['Neurology','Tongue movement uses which cranial nerve?', 'XII','VII','The hypoglossal nerve supplies most tongue muscles.'],
  ['Neurology','Pupil light reflex: afferent nerve?', 'CN II','CN III','The optic nerve carries the incoming light signal.'],
  ['Anatomy','Wrist extension uses which nerve?', 'Radial','Median','The radial nerve supplies the wrist extensors.'],
  ['Anatomy','Which nerve powers finger abduction?', 'Ulnar','Radial','The ulnar nerve supplies the dorsal interossei.'],
  ['Hematology','Which vitamin helps carboxylate prothrombin?', 'Vitamin K','Vitamin C','Vitamin K supports gamma-carboxylation of clotting factors.'],
  ['Hematology','Which protein stores iron in cells?', 'Ferritin','Transferrin','Ferritin stores iron inside cells.'],
  ['Immunology','Which antibody crosses the placenta?', 'IgG','IgM','Placental receptors transport maternal IgG.'],
  ['Immunology','Dominant antibody in breast milk?', 'IgA','IgE','Secretory IgA protects mucosal surfaces.'],
  ['Biochemistry','Glycolysis occurs where?', 'Cytosol','Mitochondria','Glycolytic enzymes work in the cytosol.'],
  ['Biochemistry','DNA polymerase builds DNA in which direction?', '5′ to 3′','3′ to 5′','Each nucleotide attaches to the free 3′ end.'],
];

const S2 = [
  ['Cardiology','Systolic murmur radiates to carotids?', 'Aortic stenosis','Mitral stenosis','Aortic outflow turbulence travels towards the neck.'],
  ['Cardiology','Opening snap, apical diastolic rumble?', 'Mitral stenosis','Aortic stenosis','A narrowed mitral valve limits filling in diastole.'],
  ['Cardiology','Apical holosystolic murmur to axilla?', 'Mitral regurgitation','Aortic regurgitation','Mitral regurgitation sends blood backwards in systole.'],
  ['Cardiology','Pleuritic pain, diffuse ST elevation, PR depression?', 'Pericarditis','Anterior MI','Diffuse changes with PR depression suggest pericardial inflammation.'],
  ['Cardiology','Irregularly irregular pulse, no distinct P waves?', 'AF','PSVT','Atrial fibrillation has disorganized atrial activity.'],
  ['Pulmonary','Sudden dyspnea, silent hyperresonant right chest?', 'Pneumothorax','Pleural effusion','Pleural air makes percussion more resonant.'],
  ['Pulmonary','Stony dull base with reduced breath sounds?', 'Pleural effusion','Pneumothorax','Pleural fluid dampens sound.'],
  ['Pulmonary','Daytime sleepiness, snoring, witnessed apneas?', 'Sleep apnea','Narcolepsy','Repeated pauses in breathing disrupt sleep.'],
  ['Hematology','Microcytosis, low ferritin, high TIBC?', 'Iron deficiency','Chronic inflammation','Iron stores fall and transferrin rises.'],
  ['Hematology','Macrocytosis, numb feet, high methylmalonate?', 'Low B12','Low folate','B12 deficiency raises methylmalonic acid and can injure nerves.'],
  ['Hematology','Anemia, low haptoglobin, high indirect bilirubin?', 'Hemolysis','Marrow failure','Red cell breakdown releases hemoglobin and produces bilirubin.'],
  ['Neurology','Resting tremor, rigidity, slow movements?', 'Parkinson disease','Essential tremor','Bradykinesia and rigidity suggest parkinsonism.'],
  ['Neurology','Fatigable ptosis, normal pupils?', 'Myasthenia gravis','Horner syndrome','Weakness that worsens with use suggests myasthenia.'],
  ['Neurology','Small pupil, mild ptosis, facial anhidrosis?', 'Horner syndrome','CN III palsy','Loss of sympathetic input causes this triad.'],
  ['Neurology','Night tingling in thumb to middle finger?', 'Carpal tunnel','Cubital tunnel','Median nerve compression affects the first three fingers.'],
  ['Endocrine','Weight loss, heat intolerance, low TSH, high T4?', 'Hyperthyroidism','Hypothyroidism','Excess thyroid hormone suppresses TSH.'],
  ['Endocrine','High ACTH, low cortisol, hyperpigmentation?', 'Primary adrenal failure','Secondary adrenal failure','The damaged adrenal gland cannot respond to ACTH.'],
  ['Renal','Heavy proteinuria, low albumin, edema?', 'Nephrotic syndrome','Nephritic syndrome','Urinary protein loss lowers blood albumin.'],
  ['Renal','Cola urine, hypertension, red cell casts?', 'Nephritic syndrome','Nephrotic syndrome','Red cell casts point to glomerular inflammation.'],
  ['Pediatrics','Newborn with green vomit. Which fits?', 'Midgut volvulus','Pyloric stenosis','Twisting beyond the bile duct opening can cause green vomit.'],
  ['Pediatrics','Hungry 5-week-old, projectile nonbilious vomiting?', 'Pyloric stenosis','Midgut volvulus','The obstruction is before bile enters the gut.'],
  ['Pediatrics','Barking cough and inspiratory stridor?', 'Croup','Bronchiolitis','Swelling below the vocal cords causes the barking cough.'],
  ['Rheumatology','Hot big toe, needle-shaped crystals?', 'Gout','Pseudogout','Urate crystals are needle-shaped and negatively birefringent.'],
  ['Rheumatology','Swollen knee, rhomboid crystals?', 'Pseudogout','Gout','Calcium pyrophosphate crystals are weakly positively birefringent.'],
];

module.exports = Object.entries({S1,S2}).flatMap(([exam,rows]) =>
  rows.map(([topic,question,answer,other,explanation],i) => ({
    id: (exam === 'S1' ? 'HYXA-' : 'HYXB-') + String(i+1).padStart(3,'0'),
    system:'hy', exam, topic, question, answer, wrong:[other], explanation,
    why:[], cyberOnly:true, hy:true,
  })));
