/**
 * Past Step 1 · Recall set 82: the "sherko" list, one student's undated recalls (numbered to 116, about 60 kept in the notes), from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer
 * and repeats were left out; answers follow standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why). Choices are shuffled when
 * played. Only append: a question's position is part of its rating id.
 */
const IMG = '/past-step1/recalls/';
// A wrong choice written "choice|reason" adds "Not choice: reason." to the explanation.
const Q = (n, s, q, answer, wrong, why) => {
  const o = [answer];
  const notes = [];
  for (const w of wrong) {
    const [text, reason] = w.split('|');
    o.push(text);
    if (reason) notes.push(`Not ${text}: ${reason}`);
  }
  return { n, s, q, o, a: 0, why: [why, ...notes].join(' ') };
};

export const RECALL_SET_82 = [
  Q(1, 'Pharmacology', 'Two drugs have the same EC50 but one reaches a lower maximal effect even at high doses. The weaker drug is a:', 'Partial agonist', ['Competitive antagonist', 'Full agonist with lower potency', 'Inverse agonist'], 'Same potency, lower efficacy.'),
  Q(2, 'Biochemistry', 'Which fish are richest in omega-3 fatty acids?', 'Cold-water fatty fish such as salmon', ['Fried white fish', 'Shellfish', 'Farm-raised tilapia'], 'EPA and DHA.'),
  Q(3, 'Cardiology', 'A 66-year-old has exertional syncope and angina with a crescendo-decrescendo systolic murmur. Definitive treatment?', 'Aortic valve replacement', ['β-blocker', 'Nitrates', 'Diuretics'], 'Symptomatic aortic stenosis.'),
  Q(4, 'Physiology', 'After hemorrhage with orthostatic hypotension, the tachycardia is a response to:', 'Decreased preload', ['Increased PVR', 'Decreased PVR', 'Increased contractility'], 'Baroreflex.'),
  Q(5, 'Pathology', 'A woman with breast cancer, osteosarcoma and leukemia. Gene?', 'TP53', ['BRCA1', 'BRCA2', 'RB1'], 'Li-Fraumeni.'),
  Q(6, 'Anatomy', 'Left lower rib fractures and hypotension after a car crash. Most likely bleeding source?', 'Spleen', ['Pancreas', 'Duodenum', 'Stomach'], 'The most commonly injured organ in blunt trauma.'),
  Q(7, 'Pharmacology', 'An epileptic with a history of lymphoma develops lymphadenopathy that is not lymphoma. Which drug to stop?', 'Phenytoin', ['Valproate', 'Lamotrigine', 'Levetiracetam'], 'Phenytoin causes pseudolymphoma.'),
  Q(8, 'Anatomy', 'Cannot lift the thumb off the table with the palm down. Muscle?', 'Extensor pollicis longus', ['Abductor pollicis longus', 'Flexor pollicis longus', 'Opponens pollicis'], 'Radial nerve (posterior interosseous).'),
  Q(9, 'Pathology', 'Arthroscopy in osteoarthritis shows:', 'Articular cartilage destruction', ['Pannus', 'Increased synovial fluid only', 'Tophi'], 'Wear-and-tear.'),
  Q(10, 'Pharmacology', 'An elderly woman with urge incontinence and no infection. Treatment?', 'Antimuscarinic (oxybutynin)', ['Bethanechol', 'α1 agonist', 'Finasteride'], 'Detrusor overactivity.'),
  Q(11, 'Anatomy', 'A deep needle in the cubital fossa causes pulsatile bleeding. Vessel?', 'Brachial artery', ['Radial artery', 'Median cubital vein', 'Ulnar artery'], 'Deep to the bicipital aponeurosis.'),
  Q(12, 'Behavioral Science', 'A patient avoids answering whether he takes his blood pressure pills. Best opening?', 'Ask what makes it hard to take the medication', ['Lecture him on stroke risk', 'Tell him to take them and return', 'Ask what he knows about hypertension'], 'Non-judgmental open question.'),
  Q(13, 'Pathology', 'Labs show high LDH and anion gap metabolic acidosis with severe abdominal pain. Diagnosis?', 'Small intestinal infarction', ['Pancreatitis', 'Gastroenteritis', 'DKA'], 'Lactic acidosis.'),
  Q(14, 'Pharmacology', 'Simvastatin causes rhabdomyolysis. Which test should also be ordered?', 'TSH', ['Lipase', 'ANA', 'Cortisol'], 'Hypothyroidism raises myopathy risk.'),
  Q(15, 'Microbiology', 'An unimmunized 3-month-old has paroxysmal cough. Organism?', 'Bordetella pertussis', ['RSV', 'Chlamydia', 'Parainfluenza'], 'Whooping cough.'),
  Q(16, 'Pathology', 'HIV patient with dementia and white matter changes without ring enhancement. Cause?', 'HIV encephalitis', ['Toxoplasmosis', 'CNS lymphoma', 'Cryptococcus'], 'HIV-associated neurocognitive disorder.'),
  Q(17, 'Microbiology', 'Erythema at a subclavian line site. Most likely organism?', 'Staphylococcus aureus (or epidermidis)', ['E. coli', 'Pseudomonas', 'Candida'], 'Skin flora.'),
  Q(18, 'Pharmacology', 'Treatment for PID:', 'Ceftriaxone plus doxycycline', ['Penicillin', 'Metronidazole only', 'Azithromycin only'], 'Covers gonorrhea and chlamydia.'),
  Q(19, 'Psychiatry', 'Best initial treatment for anorexia nervosa:', 'Nutritional rehabilitation with psychotherapy', ['SSRI', 'Atypical antipsychotic', 'Bupropion'], 'Medicines have little role.'),
  Q(20, 'Pharmacology', 'A gastric ulcer in a patient on aspirin. Best treatment?', 'Proton pump inhibitor', ['H2 blocker only', 'Antacids', 'Sucralfate only'], 'Also stop NSAIDs if possible.'),
  Q(21, 'Pharmacology', 'Zollinger-Ellison syndrome is treated with:', 'High-dose PPI', ['Octreotide only', 'Antacids', 'Vagotomy'], 'Then resect the gastrinoma.'),
  Q(22, 'Reproductive', 'On day 13 of a regular cycle, just before ovulation, hormone levels are:', 'High estrogen, rising LH and FSH', ['Low estrogen', 'High progesterone', 'Low LH'], 'Estrogen surge triggers the LH surge.'),
  Q(23, 'Immunology', 'Abnormal dihydrorhodamine test indicates:', 'Chronic granulomatous disease', ['LAD', 'Chediak-Higashi', 'Bruton'], 'NADPH oxidase.'),
  Q(24, 'Pharmacology', 'Isotretinoin works by:', 'Normalizing epithelial differentiation and reducing sebum', ['Killing bacteria', 'Blocking androgen receptors', 'Inhibiting COX'], 'Retinoid receptor effects.'),
  Q(25, 'Pathology', 'Restrictive lung disease with weakly birefringent particles in upper lobe nodules. Diagnosis?', 'Silicosis', ['Asbestosis', 'Sarcoidosis', 'Berylliosis'], 'Increased TB risk.'),
  Q(26, 'Cardiology', 'Chest pain worse with breathing and PR depression. Diagnosis?', 'Pericarditis', ['MI', 'PE', 'Aortic dissection'], 'Diffuse ST elevation.'),
  Q(27, 'Pathology', 'Dystrophin normally:', 'Links the cytoskeleton to the extracellular matrix', ['Stores calcium', 'Binds ATP for contraction', 'Forms the Z-line'], 'Via the dystroglycan complex.'),
  Q(28, 'Pharmacology', 'Corticosteroids act by:', 'Binding intracellular receptors that alter gene transcription', ['Opening ion channels', 'Activating G proteins', 'Tyrosine kinase signaling'], 'Nuclear receptors.'),
  Q(29, 'Pharmacology', 'Neutropenia after chemotherapy is treated with:', 'Filgrastim (G-CSF)', ['Epoetin', 'Oprelvekin', 'Sargramostim only for platelets'], 'Stimulates neutrophil production.'),
  Q(30, 'Endocrinology', 'Hypertension with hypokalemia from primary aldosteronism. Renin is:', 'Low', ['High', 'Normal', 'Variable'], 'Volume expansion suppresses renin.'),
  Q(31, 'Physiology', 'A diver given the wrong gas has confusion and seizures at depth. Gas?', 'Oxygen (toxicity at high pressure)', ['Helium', 'Nitrogen', 'CO2'], 'Hyperbaric oxygen causes seizures; nitrogen causes narcosis.'),
  Q(32, 'Anatomy', 'CN III, IV, V1 and VI palsies point to which opening?', 'Superior orbital fissure', ['Foramen rotundum', 'Optic canal', 'Foramen ovale'], 'Or cavernous sinus.'),
  Q(33, 'Pathology', 'Macrocytic anemia in a strict vegan of 5 years. Deficiency?', 'Vitamin B12', ['Folate', 'Iron', 'Copper'], 'B12 is only in animal products.'),
  Q(34, 'Reproductive', 'A young woman is amenorrheic after pelvic radiation. Hormones?', 'High FSH and LH, low estrogen', ['Low FSH and LH', 'High estrogen', 'Normal all'], 'Primary ovarian failure.'),
  Q(35, 'Microbiology', 'E. coli septic shock is caused by:', 'Lipid A of LPS', ['O antigen', 'Fimbriae', 'Capsule'], 'Endotoxin.'),
  Q(36, 'Pharmacology', 'Itching after spinal anesthesia for delivery is caused by:', 'Morphine (histamine release)', ['Bupivacaine', 'Oxytocin', 'Epinephrine'], 'Opioid pruritus.'),
  Q(37, 'Pharmacology', 'Ethosuximide/valproate treat absence seizures by blocking:', 'T-type calcium channels in thalamic neurons', ['Na+ channels in cortex', 'GABA-A', 'NMDA'], 'Thalamocortical rhythm.'),
  Q(38, 'Anatomy', 'Fecal incontinence after midline episiotomy. Nerve or muscle injured?', 'External anal sphincter (pudendal branches)', ['Internal sphincter (pelvic splanchnic)', 'Obturator nerve', 'Genitofemoral'], 'Tear extending posteriorly.'),
  Q(39, 'Pharmacology', 'Best initial drug for an otherwise healthy African American man with hypertension:', 'Thiazide diuretic', ['ACE inhibitor', 'β-blocker', 'α-blocker'], 'Or calcium channel blocker.'),
];
