/**
 * Past Step 1 · Recall set 125: Study notes from 4.pdf pages 168-172: most-common and pharmacology list
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer,
 * image-only items and repeats were left out; answers follow standard Step 1
 * teaching.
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

export const RECALL_SET_125 = [
  Q(1, 'Pathology', 'Gastric adenocarcinoma is associated with which blood group?', 'Blood group A', ['Blood group O', 'Blood group B', 'Blood group AB'], 'Group O goes with duodenal ulcer.'),
  Q(2, 'Embryology', 'Most common thyroid developmental anomaly, a midline neck mass that moves with swallowing?', 'Thyroglossal duct cyst', ['Branchial cleft cyst', 'Cystic hygroma', 'Lingual thyroid'], 'Moves with tongue protrusion.'),
  Q(3, 'Embryology', 'Most common tracheoesophageal fistula type?', 'Upper esophageal atresia with distal fistula to trachea', ['H-type fistula', 'Isolated atresia', 'Proximal fistula only'], 'Polyhydramnios, drooling, gastric air.'),
  Q(4, 'Pathology', 'Most common soft-tissue sarcoma of childhood?', 'Rhabdomyosarcoma', ['Liposarcoma', 'Leiomyosarcoma', 'Synovial sarcoma'], 'Desmin-positive.'),
  Q(5, 'Microbiology', 'Most common worm infection in the US?', 'Enterobius vermicularis', ['Ascaris', 'Hookworm', 'Strongyloides'], 'Perianal itch; tape test.'),
  Q(6, 'Pathology', 'Most common type of cirrhosis from alcohol?', 'Micronodular', ['Macronodular', 'Biliary', 'Cardiac'], 'Small regular nodules.'),
  Q(7, 'Microbiology', 'Pneumonia in cystic fibrosis and osteomyelitis in IV drug users are classically caused by what?', 'Pseudomonas aeruginosa', ['Klebsiella', 'S. aureus only', 'Haemophilus influenzae'], 'Also burn infections.'),
  Q(8, 'Behavioral Science', 'Which intelligence test is used for children aged 6-16?', 'WISC', ['WAIS', 'WPPSI', 'MMPI'], 'WAIS for adults; WPPSI for preschool.'),
  Q(9, 'Endocrinology', 'Which urine metabolite is raised in pheochromocytoma?', 'Vanillylmandelic acid (and metanephrines)', ['5-HIAA', 'Homovanillic acid only', '17-ketosteroids'], 'Catecholamine breakdown.'),
  Q(10, 'Microbiology', 'Most common bacterial cause of otitis media and sinusitis in children?', 'Streptococcus pneumoniae', ['Moraxella catarrhalis', 'Haemophilus influenzae type b', 'S. aureus'], 'Nontypeable H. flu is next.'),
  Q(11, 'Microbiology', 'Which organism causes cervicofacial abscesses with sulfur granules?', 'Actinomyces israelii', ['Nocardia', 'S. aureus', 'Bacteroides'], 'Treat with penicillin.'),
  Q(12, 'Microbiology', 'Most common bacterial cause of diarrhea in the US?', 'Campylobacter jejuni', ['Salmonella', 'Shigella', 'E. coli O157'], 'Guillain-Barré link.'),
  Q(13, 'Microbiology', 'Most common cause of nongonococcal urethritis?', 'Chlamydia trachomatis', ['Trichomonas', 'Mycoplasma genitalium', 'Ureaplasma'], 'Treat with doxycycline or azithromycin.'),
  Q(14, 'Pathology', 'Most common glomerulonephritis worldwide?', 'IgA nephropathy', ['Membranous nephropathy', 'PSGN', 'MPGN'], 'Hematuria after URI.'),
  Q(15, 'Microbiology', 'Most common cause of viral pneumonia in infants?', 'RSV', ['Influenza', 'Adenovirus', 'Parainfluenza'], 'Bronchiolitis.'),
  Q(16, 'Microbiology', 'Pneumonia outbreak in military recruits is classically caused by what?', 'Adenovirus', ['RSV', 'Influenza B', 'Measles'], 'Vaccine given to recruits.'),
  Q(17, 'Cardiology', 'Most common type of ASD?', 'Ostium secundum', ['Ostium primum', 'Sinus venosus', 'Coronary sinus'], 'Fixed split S2.'),
  Q(18, 'Hematology', 'Most common type of autoimmune hemolytic anemia?', 'Warm IgG type', ['Cold IgM type', 'Paroxysmal cold hemoglobinuria', 'Drug-induced type'], 'Spherocytes; CLL and SLE.'),
  Q(19, 'Immunology', 'Most common primary immunodeficiency?', 'Selective IgA deficiency', ['CVID', 'Bruton agammaglobulinemia', 'DiGeorge syndrome'], 'Anaphylaxis with blood products.'),
  Q(20, 'Pharmacology', 'Norepinephrine lacks activity at which receptor?', 'β2', ['α1', 'α2', 'β1'], 'Epinephrine acts on all four.'),
  Q(21, 'Pharmacology', 'M3 receptors signal through which pathway?', 'Gq: IP3 and DAG', ['Gs: cAMP', 'Gi: lower cAMP', 'Ion channel'], 'M2 uses Gi.'),
  Q(22, 'Pharmacology', 'Which drug treats postoperative urinary retention?', 'Bethanechol', ['Atropine', 'Oxybutynin', 'Tamsulosin'], 'Muscarinic agonist.'),
  Q(23, 'Pharmacology', 'Which drug reactivates acetylcholinesterase after organophosphate poisoning?', 'Pralidoxime', ['Atropine', 'Physostigmine', 'Neostigmine'], 'Give before aging.'),
  Q(24, 'Pharmacology', 'Which neuromuscular blocker releases histamine, causing hypotension and bronchospasm?', 'Tubocurarine', ['Vecuronium', 'Cisatracurium', 'Rocuronium'], 'Nondepolarizing.'),
  Q(25, 'Pharmacology', 'Phase I of succinylcholine blockade is potentiated by what?', 'Cholinesterase inhibitors', ['Neostigmine reversal', 'Sugammadex', 'Dantrolene'], 'Phase I cannot be reversed with neostigmine.'),
  Q(26, 'Pharmacology', 'M2 receptor activation in the heart causes what?', 'Decreased heart rate', ['Increased contractility', 'Increased AV conduction', 'Vasoconstriction'], 'Vagal effect.'),
  Q(27, 'Pharmacology', 'Which cholinesterase inhibitor was used for Alzheimer disease but causes hepatotoxicity?', 'Tacrine', ['Donepezil', 'Physostigmine', 'Neostigmine'], 'Replaced by donepezil.'),
  Q(28, 'Pharmacology', 'Which antimuscarinic does not cross the blood-brain barrier?', 'Glycopyrrolate', ['Atropine', 'Scopolamine', 'Benztropine'], 'Quaternary amine.'),
  Q(29, 'Pharmacology', 'α-bungarotoxin blocks what?', 'Nicotinic receptors at the NMJ', ['ACh release', 'Muscarinic receptors', 'Acetylcholinesterase'], 'Irreversible.'),
  Q(30, 'Pharmacology', 'Contraction of the radial (dilator) muscle of the iris is mediated by which receptor?', 'α1', ['M3', 'β2', 'α2'], 'Mydriasis.'),
  Q(31, 'Pharmacology', 'Which β2 agonist relaxes the uterus to delay preterm labor?', 'Terbutaline', ['Propranolol', 'Oxytocin', 'Misoprostol'], 'Tocolytic.'),
  Q(32, 'Pharmacology', 'Giving epinephrine after an α blocker causes what?', 'A fall in blood pressure (epinephrine reversal)', ['Higher blood pressure', 'No change', 'Bradycardia only'], 'Unopposed β2 vasodilation.'),
  Q(33, 'Pharmacology', 'Which drug is used for pheochromocytoma before surgery?', 'Phenoxybenzamine', ['Propranolol alone', 'Clonidine', 'Hydralazine'], 'Irreversible α block before β block.'),
  Q(34, 'Pharmacology', 'Which neuromuscular blocker causes tachycardia via vagal block?', 'Pancuronium', ['Vecuronium', 'Cisatracurium', 'Succinylcholine'], 'Antimuscarinic effect.'),
  Q(35, 'Pharmacology', 'Oral drug of choice for myasthenia gravis?', 'Pyridostigmine', ['Edrophonium', 'Neostigmine IV', 'Physostigmine'], 'Edrophonium was for diagnosis.'),
  Q(36, 'Pharmacology', 'Which calcium channel blocker is avoided in heart failure because it is negatively inotropic?', 'Verapamil', ['Amlodipine', 'Nifedipine', 'Felodipine'], 'Non-dihydropyridine.'),
  Q(37, 'Pharmacology', 'Nitroprusside toxicity produces what?', 'Cyanide', ['Methemoglobin only', 'Thiocyanate deficiency', 'Carbon monoxide'], 'Give thiosulfate or hydroxocobalamin.'),
  Q(38, 'Pharmacology', 'Low-dose dopamine causes what?', 'Renal and mesenteric vasodilation', ['Vasoconstriction', 'Bradycardia', 'Bronchospasm'], 'D1 receptors.'),
  Q(39, 'Pharmacology', 'Which ACE inhibitor side effect is caused by bradykinin?', 'Dry cough and angioedema', ['Hyperkalemia', 'Renal failure', 'Teratogenicity'], 'Switch to an ARB.'),
  Q(40, 'Pharmacology', 'Which electrolyte disturbance predisposes to digoxin toxicity?', 'Hypokalemia', ['Hyperkalemia', 'Hypocalcemia', 'Hypernatremia'], 'K+ competes at the Na/K ATPase.'),
  Q(41, 'Pharmacology', 'Class IB antiarrhythmic used for ventricular arrhythmias after MI?', 'Lidocaine', ['Quinidine', 'Flecainide', 'Amiodarone'], 'Binds inactivated Na channels.'),
  Q(42, 'Pharmacology', 'Amiodarone causes which lung toxicity?', 'Pulmonary fibrosis', ['Asthma', 'Pleural effusion only', 'Pulmonary hypertension'], 'Also thyroid and liver problems.'),
  Q(43, 'Pharmacology', 'Which calcium channel blocker prevents vasospasm after subarachnoid hemorrhage?', 'Nimodipine', ['Verapamil', 'Diltiazem', 'Amlodipine'], 'Cerebral selectivity.'),
  Q(44, 'Pharmacology', 'Aspirin irreversibly inhibits what?', 'COX-1 and COX-2, blocking platelet TXA2', ['ADP receptor', 'GpIIb/IIIa', 'Thrombin'], 'Platelets cannot make new COX.'),
  Q(45, 'Pharmacology', 'Warfarin inhibits what?', 'Vitamin K epoxide reductase', ['Antithrombin III', 'Factor Xa directly', 'Thrombin directly'], 'Reduces γ-carboxylation of II, VII, IX, X.'),
  Q(46, 'Pharmacology', 'Heparin acts by activating what?', 'Antithrombin III', ['Plasminogen', 'Protein C', 'Vitamin K'], 'Monitor with PTT.'),
  Q(47, 'Pharmacology', 'Which thrombolytic is from bacteria and causes allergic reactions?', 'Streptokinase', ['Alteplase', 'Urokinase', 'Tenecteplase'], 'Streptococcal protein.'),
  Q(48, 'Pharmacology', 'Statins inhibit which enzyme?', 'HMG-CoA reductase', ['Lipoprotein lipase', 'Cholesterol acyltransferase', 'NPC1L1'], 'Upregulate LDL receptors.'),
  Q(49, 'Pharmacology', 'Diazoxide is used for which tumor?', 'Insulinoma', ['Pheochromocytoma', 'Gastrinoma', 'Carcinoid'], 'Opens K+ channels; blocks insulin release.'),
  Q(50, 'Pharmacology', 'Which centrally acting antihypertensive causes a positive Coombs test?', 'Methyldopa', ['Clonidine', 'Hydralazine', 'Reserpine'], 'Safe in pregnancy.'),
  Q(51, 'Pharmacology', 'Which class IA antiarrhythmic causes a lupus-like syndrome?', 'Procainamide', ['Quinidine', 'Disopyramide', 'Lidocaine'], 'Slow acetylators.'),
  Q(52, 'Pharmacology', 'Which class of drugs lowers the risk of sudden death after MI?', 'β-blockers', ['Class IC drugs', 'Digoxin', 'Calcium channel blockers'], 'Class II.'),
  Q(53, 'Pharmacology', 'Which drug causes blue-gray skin?', 'Amiodarone', ['Quinidine', 'Sotalol', 'Lidocaine'], 'Photosensitivity too.'),
  Q(54, 'Pharmacology', 'Adenosine is the drug of choice for what?', 'Paroxysmal supraventricular tachycardia', ['Atrial fibrillation', 'Ventricular tachycardia', 'Torsades'], 'Blocked by theophylline and caffeine.'),
  Q(55, 'Pharmacology', 'Enoxaparin is given how?', 'Subcutaneously', ['Orally', 'Intramuscularly', 'Only IV'], 'LMWH; mainly anti-Xa.'),
  Q(56, 'Pharmacology', 'Prinzmetal angina is best treated with what?', 'Calcium channel blockers', ['Non-selective β-blockers', 'Aspirin alone', 'Thrombolytics'], 'Also nitrates.'),
  Q(57, 'Pharmacology', 'Which drug reverses benzodiazepine overdose?', 'Flumazenil', ['Naloxone', 'Physostigmine', 'Atropine'], 'Can precipitate seizures.'),
  Q(58, 'Pharmacology', 'Drug of choice for trigeminal neuralgia?', 'Carbamazepine', ['Phenytoin', 'Gabapentin', 'Valproate'], 'Watch for agranulocytosis.'),
  Q(59, 'Pharmacology', 'Neuroleptic malignant syndrome is treated with what?', 'Dantrolene and bromocriptine', ['Haloperidol', 'Propranolol', 'Benztropine only'], 'Stop the antipsychotic.'),
  Q(60, 'Pharmacology', 'Which antidepressant causes priapism?', 'Trazodone', ['Bupropion', 'Sertraline', 'Mirtazapine'], 'α1 block.'),
  Q(61, 'Pharmacology', 'Lithium causes which renal disorder?', 'Nephrogenic diabetes insipidus', ['Fanconi syndrome', 'SIADH', 'Type 4 RTA'], 'Thiazides and NSAIDs raise lithium levels.'),
  Q(62, 'Pharmacology', 'Which opioid is useful in renal failure because it lacks active renal metabolites?', 'Hydromorphone (or fentanyl)', ['Meperidine', 'Morphine', 'Codeine'], 'Meperidine metabolite causes seizures.'),
  Q(63, 'Pharmacology', 'Triad of opioid overdose?', 'Pinpoint pupils, respiratory depression, coma', ['Mydriasis, tachycardia, fever', 'Seizures, hyperthermia, rigidity', 'Diarrhea, lacrimation, yawning'], 'Give naloxone.'),
  Q(64, 'Pharmacology', 'Which inhaled anesthetic causes hepatitis and arrhythmias?', 'Halothane', ['Nitrous oxide', 'Sevoflurane', 'Desflurane'], 'Also malignant hyperthermia.'),
  Q(65, 'Pharmacology', 'Which inhaled anesthetic has the highest MAC (least potent)?', 'Nitrous oxide', ['Halothane', 'Isoflurane', 'Methoxyflurane'], 'Low blood solubility; fast onset.'),
  Q(66, 'Pharmacology', 'Which anesthetic is a dissociative NMDA antagonist?', 'Ketamine', ['Propofol', 'Thiopental', 'Etomidate'], 'Raises blood pressure.'),
  Q(67, 'Pharmacology', 'Primidone is metabolized into what?', 'Phenobarbital', ['Phenytoin', 'Diazepam', 'Valproate'], 'Also PEMA.'),
  Q(68, 'Pharmacology', 'Which nerve fibers are blocked first by local anesthetics?', 'Small myelinated (Aδ) and small unmyelinated fibers', ['Large myelinated motor fibers', 'Proprioceptive fibers', 'All equally'], 'Pain goes first.'),
  Q(69, 'Pharmacology', 'Which drug for smoking cessation is contraindicated in seizure disorders?', 'Bupropion', ['Varenicline', 'Nicotine patch', 'Clonidine'], 'Lowers seizure threshold.'),
  Q(70, 'Pharmacology', 'Pimozide is used for what?', 'Tourette syndrome', ['Bipolar disorder', 'ADHD', 'Narcolepsy'], 'Typical antipsychotic.'),
];
