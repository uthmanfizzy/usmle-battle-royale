/**
 * Past Step 1 · Recall set 8 (undated): questions rebuilt from one student's
 * notes on a Step 1 sitting at the end of August (year not given), from
 * a large recall compilation. The notes give no exam date.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the notes. Choices are shuffled when played. Only append: a
 * question's position is part of its rating id.
 */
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

export const RECALL_SET_8 = [
  Q(1, 'Physiology', 'Test of fetal lung maturity?', 'Lecithin (phosphatidylcholine) to sphingomyelin ratio in amniotic fluid', ['L/S ratio in maternal serum', 'AFP in amniotic fluid', 'Maternal cortisol'], 'Dipalmitoylphosphatidylcholine; L/S over 2.'),
  Q(2, 'Anatomy', 'Lost gag reflex and hoarseness. The nerve comes from which arch?', 'Fourth and sixth (vagus)', ['First', 'Second', 'Third'], 'CN X.'),
  Q(3, 'Pathology', 'Hydatidiform mole comes from?', 'Trophoblast (cytotrophoblast and syncytiotrophoblast)', ['Embryoblast', 'Decidua', 'Myometrium'], 'High hCG.'),
  Q(4, 'Pharmacology', 'How do CML cells become resistant to imatinib?', 'Mutation in the BCR-ABL kinase domain', ['Loss of p53', 'Efflux only', 'Telomerase'], 'Use second-generation TKIs.'),
  Q(5, 'Pharmacology', 'Imatinib mechanism?', 'Tyrosine kinase inhibitor', ['DNA alkylator', 'Antimetabolite', 'Monoclonal antibody'], 'BCR-ABL.'),
  Q(6, 'Pharmacology', 'Drug to prevent flu after exposure?', 'Oseltamivir', ['Amantadine', 'Acyclovir', 'Ribavirin'], 'Neuraminidase inhibitor.'),
  Q(7, 'Pharmacology', 'Adenosine slows the AV node by?', 'Increasing K conductance', ['Blocking Na', 'Blocking Ca only', 'β blockade'], 'Hyperpolarizes.'),
  Q(8, 'Pharmacology', 'Chemo antiemetics: a 5-HT3 and an NK1 antagonist. Which pair?', 'Palonosetron and aprepitant', ['Metoclopramide and dronabinol', 'Ondansetron and prochlorperazine', 'Dexamethasone and lorazepam'], 'Substance P blocker.'),
  Q(9, 'Immunology', 'Crohn disease is which hypersensitivity?', 'Type IV', ['Type I', 'Type II', 'Type III'], 'Granulomas.'),
  Q(10, 'Biochemistry & Genetics', 'A man with the Huntington mutation, no symptoms yet. Chance his child is affected?', '1/2', ['1/4', '2/3', '1'], 'Dominant.'),
  Q(11, 'Anatomy', 'Pudendal block landmark?', 'Ischial spine', ['Iliac crest', 'Pubic tubercle', 'Coccyx'], 'Through the sacrospinous ligament.'),
  Q(12, 'Anatomy', 'Subtrochanteric femur fracture; proximal piece flexes forward. Muscle?', 'Iliopsoas', ['Gluteus maximus', 'Adductor longus', 'Hamstrings'], 'Inserts on the lesser trochanter.'),
  Q(13, 'Immunology', 'Which T cells survive negative selection?', 'Those that do not strongly recognize self-antigen', ['Those that bind self strongly', 'Those with no TCR', 'Double negative'], 'Medulla; AIRE.'),
  Q(14, 'Immunology', 'Which interaction is required for B-cell class switching?', 'CD40 with CD40L', ['B7 with CD28', 'MHC I with CD8', 'LFA-1 with ICAM'], 'Hyper-IgM if missing. (The writer chose B7/CD28, which is the T-cell costimulatory signal.)'),
  Q(15, 'Pharmacology', 'Paclitaxel works by?', 'Stabilizing microtubules (blocks disassembly)', ['Blocking assembly', 'Topoisomerase', 'Alkylation'], 'M phase.'),
  Q(16, 'Pharmacology', 'Inhaled steroid causes thrush. How do steroids act?', 'Intracellular receptor that moves to the nucleus to change gene transcription', ['G protein', 'Ion channel', 'Tyrosine kinase'], 'Like aldosterone.'),
  Q(17, 'Pathology', 'New diabetes with necrolytic migratory erythema. Diagnosis?', 'Glucagonoma', ['Insulinoma', 'VIPoma', 'Somatostatinoma'], 'α-cell tumor.'),
  Q(18, 'Pharmacology', 'Mice lacking a hepatic gene resist a diabetes drug that suppresses liver glucose output. Drug?', 'Metformin', ['Sulfonylurea', 'Glitazone', 'DPP-4 inhibitor'], 'AMPK in liver.'),
  Q(19, 'Anatomy', 'Absent triceps reflex, weak wrist flexion, numb 4th and 5th fingers. Root?', 'C8 (with C7)', ['C5', 'C6', 'T1'], 'Overlap.'),
  Q(21, 'Behavioral Science', 'Case fatality rate of MI?', 'MI deaths ÷ MI cases', ['MI deaths ÷ population', 'All deaths ÷ MI cases', 'MI cases ÷ population'], 'Not mortality rate.'),
  Q(22, 'Behavioral Science', 'Women with and without family history followed 10 years for breast cancer. Design?', 'Prospective cohort', ['Case-control', 'Cross-sectional', 'RCT'], 'Exposure first.'),
  Q(24, 'Behavioral Science', 'An 18-month-old runs and uses a spoon but says only five words. Which area is delayed?', 'Language', ['Gross motor', 'Fine motor', 'Social'], 'Expect 10–25 words; two-word phrases by 2.'),
  Q(25, 'Biochemistry & Genetics', 'Coarse face and failure to thrive; mannose not phosphorylated. Result?', 'Lysosomal enzymes secreted instead of targeted to lysosomes', ['Enzymes trapped in ER', 'No enzyme made', 'Mitochondrial failure'], 'I-cell disease.'),
  Q(26, 'Biochemistry & Genetics', 'Very long chain fatty acid breakdown occurs in?', 'Peroxisomes', ['Mitochondria', 'Lysosomes', 'ER'], 'Adrenoleukodystrophy.'),
  Q(27, 'Pathology', 'Fracture with dense bones and a chloride channel mutation. Problem?', 'Decreased osteoclast bone resorption', ['Decreased osteoblast activity', 'Low vitamin D', 'Collagen defect'], 'Osteopetrosis; CLCN7.'),
  Q(28, 'Pathology', 'Liver cells that make scar in cirrhosis?', 'Stellate (Ito) cells', ['Kupffer cells', 'Hepatocytes', 'Cholangiocytes'], 'Store vitamin A.'),
  Q(29, 'Pharmacology', 'Rat poison bleeding mechanism?', 'Blocks γ-carboxylation of clotting factors', ['Platelet blockade', 'Factor X inhibitor', 'Fibrinolysis'], 'Superwarfarin.'),
  Q(30, 'Pharmacology', 'Statin effect on HMG-CoA reductase activity and LDL receptors?', 'Reductase inhibited; LDL receptors increase', ['Both decrease', 'Both increase', 'Receptors decrease'], 'Liver pulls LDL in.'),
  Q(31, 'Physiology', 'Mediator of pain?', 'Bradykinin (and PGE2)', ['Histamine', 'IL-10', 'TGF-β'], 'Sensitizes nerves.'),
  Q(32, 'Physiology', 'Pyrogenic cytokines?', 'IL-1, IL-6 and TNF', ['IL-4', 'IL-10', 'IL-5'], 'PGE2 in hypothalamus.'),
  Q(33, 'Physiology', 'Two weeks after tetralogy repair: wide QRS. Likely?', 'Right bundle branch block', ['Left bundle branch block', 'WPW', 'Complete heart block'], 'Common after VSD repair.'),
  Q(34, 'Pharmacology', 'Disulfiram-like reaction after drinking. Which drug?', 'Metronidazole', ['Amoxicillin', 'Ciprofloxacin', 'Azithromycin'], 'Also some cephalosporins.'),
  Q(35, 'Microbiology', 'What causes shock in meningococcemia?', 'Lipooligosaccharide (endotoxin)', ['Capsule', 'IgA protease', 'Pili'], 'LOS.'),
  Q(36, 'Microbiology', 'Malaria from Africa with many ring forms and banana gametocytes. Species?', 'P falciparum', ['P vivax', 'P ovale', 'P malariae'], 'Severe.'),
  Q(37, 'Microbiology', 'How does parvovirus B19 cause aplastic crisis?', 'Infects erythroid precursors in the marrow', ['Hemolyzes red cells', 'Suppresses EPO', 'Antibodies to RBC'], 'In sickle cell.'),
  Q(38, 'Microbiology', 'Newborn with weak cry and vocal cord papillomas. Organism?', 'HPV 6 and 11', ['HSV', 'CMV', 'Candida'], 'From delivery.'),
  Q(39, 'Pharmacology', 'Side effect of methylphenidate?', 'Lowers seizure threshold (and appetite loss, insomnia)', ['Weight gain', 'Bradycardia', 'Hypotension'], 'Stimulant.'),
  Q(40, 'Physiology', 'HbF differs from HbA by?', 'Binding 2,3-BPG poorly, so higher O2 affinity', ['Binding 2,3-BPG strongly', 'Lower O2 affinity', 'More CO2 binding'], 'γ chains.'),
  Q(42, 'Pharmacology', 'Organophosphate poisoning: pralidoxime does what?', 'Regenerates acetylcholinesterase', ['Blocks muscarinic receptors', 'Blocks nicotinic receptors', 'Binds the toxin'], 'Before aging.'),
];
