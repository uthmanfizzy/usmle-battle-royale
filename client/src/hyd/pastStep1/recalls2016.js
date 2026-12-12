/**
 * Past Step 1 · 2016: questions rebuilt from one student's
 * recalls of a Step 1 sitting dated 2/3/2016 (day and month order not given) from a large
 * recall compilation.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the list. Choices are shuffled when played. Only append: a question's
 * position is part of its rating id.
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

export const RECALLS_2016 = [
  Q(1, 'Behavioral Science', 'Sensitivity 80% and specificity 90%. Disease prevalence rises. What changes?', 'Neither sensitivity nor specificity changes', ['Both rise', 'Sensitivity rises', 'Specificity falls'], 'PPV rises and NPV falls with prevalence.'),
  Q(2, 'Biochemistry & Genetics', 'Congenital deafness with long QT. Which channel?', 'Potassium channel', ['Sodium channel', 'Calcium channel', 'Chloride channel'], 'Jervell and Lange-Nielsen.'),
  Q(3, 'Pharmacology', 'Severe falciparum malaria (ring forms) in an immigrant. IV treatment?', 'Quinidine (or artesunate)', ['Primaquine', 'Chloroquine', 'Doxycycline alone'], 'Primaquine only clears liver forms of vivax and ovale.'),
  Q(4, 'Microbiology', 'Big liver and spleen with pancytopenia; macrophages full of amastigotes. Diagnosis?', 'Visceral leishmaniasis', ['Malaria', 'Histoplasmosis', 'Chagas disease'], 'Sandfly; kala-azar.'),
  Q(5, 'Microbiology', 'Most common infection after kidney transplant?', 'CMV', ['EBV', 'HSV', 'Candida'], '1–6 months after transplant.'),
  Q(6, 'Physiology', 'A renal mass compresses the renal artery. What rises?', 'Plasma renin', ['ANP', 'Potassium', 'GFR'], 'Hypertension.'),
  Q(7, 'Anatomy', 'A rectal mass above the pectinate line spreads to which nodes?', 'Inferior mesenteric and internal iliac nodes', ['Superficial inguinal nodes', 'Para-aortic only', 'Axillary nodes'], 'Below the line drains to superficial inguinal nodes.'),
  Q(8, 'Anatomy', 'Repair of a tracheoesophageal fistula risks which nerve?', 'Recurrent laryngeal nerve', ['Phrenic nerve', 'Vagus trunk', 'Hypoglossal nerve'], 'Lies in the tracheoesophageal groove.'),
  Q(9, 'Pharmacology', 'Best drug for trigeminal neuralgia?', 'Carbamazepine', ['Gabapentin', 'Sumatriptan', 'Phenytoin'], 'First line.'),
  Q(10, 'Pharmacology', 'An opioid addict develops withdrawal after a painkiller in the ER. Which drug?', 'Butorphanol', ['Morphine', 'Fentanyl', 'Methadone'], 'Mixed agonist-antagonist precipitates withdrawal.'),
  Q(11, 'Anatomy', 'Right lower quadrantanopia. Lesion?', 'Left cuneus (above the calcarine fissure)', ['Right cuneus', 'Left lingual gyrus', 'Left Meyer loop'], 'Parietal (Baum) fibers and cuneus carry the lower field.'),
  Q(12, 'Pathology', 'Proliferative diabetic retinopathy is driven by?', 'VEGF', ['TGF-β', 'PDGF', 'EGF'], 'Ischemia triggers new vessels.'),
  Q(13, 'Anatomy', 'Pupils react to accommodation but not to light. Lesion?', 'Pretectal area of the midbrain', ['Optic nerve', 'Edinger-Westphal nucleus', 'Ciliary ganglion'], 'Argyll Robertson pupil (neurosyphilis).'),
  Q(16, 'Biochemistry & Genetics', 'Knocking out sonic hedgehog affects which structure?', 'Neural tube (ventral patterning)', ['Heart', 'Kidney', 'Liver'], 'Also limb patterning.'),
  Q(17, 'Pharmacology', 'Grapefruit juice inhibits?', 'CYP3A4', ['CYP2D6', 'CYP1A2', 'CYP2C9'], 'Raises statin levels.'),
  Q(18, 'Pharmacology', 'Hydroxyurea helps sickle cell disease by?', 'Increasing fetal hemoglobin (γ chains)', ['Increasing β chains', 'Decreasing α chains', 'Increasing iron'], 'HbF does not sickle.'),
  Q(19, 'Pathology', 'Most common site of cardiac myxoma?', 'Left atrium', ['Right atrium', 'Left ventricle', 'Right ventricle'], 'Ball-valve syncope.'),
  Q(20, 'Pharmacology', 'Which drug worsens Raynaud phenomenon?', 'Amphetamine', ['Nifedipine', 'Prazosin', 'Losartan'], 'Sympathomimetic vasoconstriction.'),
  Q(21, 'Pharmacology', 'Sublingual nitroglycerin works by?', 'Raising cGMP', ['Raising cAMP', 'Blocking calcium channels', 'Blocking β1'], 'NO activates guanylyl cyclase.'),
  Q(22, 'Physiology', 'Zymogens build up in the distal duodenum. Which enzyme is missing?', 'Enteropeptidase', ['Trypsin', 'Pepsin', 'Lipase'], 'Activates trypsinogen.'),
  Q(23, 'Pharmacology', 'Which ulcer drug is contraindicated in pregnancy?', 'Misoprostol', ['Omeprazole', 'Ranitidine', 'Sucralfate'], 'Causes abortion.'),
  Q(24, 'Physiology', 'Main mechanism of GERD?', 'Transient relaxations of the lower esophageal sphincter', ['Hiatal hernia only', 'Too much acid', 'Slow gastric emptying'], 'Most reflux happens during these relaxations.'),
  Q(26, 'Pathology', 'An uncorrected squint in a child leads to?', 'Amblyopia', ['Glaucoma', 'Cataract', 'Myopia'], 'Brain ignores one eye.'),
  Q(27, 'Immunology', 'Noncaseating granulomas in Crohn disease are which hypersensitivity?', 'Type IV', ['Type I', 'Type II', 'Type III'], 'T cell–mediated.'),
  Q(28, 'Pharmacology', 'Hepatic encephalopathy. How does lactulose help?', 'It lowers stool pH, trapping ammonia as NH4+', ['It kills bacteria', 'It binds ammonia', 'It increases urea synthesis'], 'Also rifaximin.'),
  Q(29, 'Pharmacology', 'Orlistat causes weight loss by?', 'Inhibiting pancreatic lipase', ['Appetite suppression', 'Raising metabolism', 'Blocking carbohydrate absorption'], 'Fatty stools.'),
  Q(30, 'Immunology', 'A group A mother has anti-B, yet her group B baby has no hemolysis. Why?', 'Her anti-B is IgM and does not cross the placenta', ['It is IgG', 'Baby has no B antigen', 'IgA'], 'Only IgG crosses.'),
  Q(31, 'Physiology', 'First event after injury to a blood vessel?', 'Vasoconstriction', ['Platelet adhesion', 'Coagulation', 'Fibrinolysis'], 'Reflex and endothelin.'),
  Q(32, 'Pathology', 'Microcytic hypochromic anemia from iron deficiency. Which lab rises?', 'Total iron-binding capacity', ['Ferritin', 'Serum iron', 'Transferrin saturation'], 'Liver makes more transferrin.'),
  Q(33, 'Pathology', 'Skin lesions, atypical T cells in blood and Pautrier microabscesses. Diagnosis?', 'Mycosis fungoides', ['Psoriasis', 'Langerhans cell histiocytosis', 'Adult T-cell leukemia'], 'Cutaneous T-cell lymphoma.'),
  Q(34, 'Pharmacology', 'DVT in pregnancy. Treatment?', 'Enoxaparin', ['Warfarin', 'Rivaroxaban', 'Alteplase'], 'Safe in pregnancy.'),
  Q(35, 'Pharmacology', 'Mesna is given with cyclophosphamide to prevent?', 'Hemorrhagic cystitis', ['Cardiotoxicity', 'Lung fibrosis', 'Neuropathy'], 'Binds acrolein.'),
  Q(36, 'Pharmacology', 'Breast cancer ER−, PR−, HER2+. Drug?', 'Trastuzumab', ['Tamoxifen', 'Anastrozole', 'Imatinib'], 'Anti-HER2 antibody.'),
  Q(37, 'Anatomy', 'Posterior knee dislocation is most likely to damage?', 'Popliteal artery', ['Femoral artery', 'Saphenous nerve', 'ACL only'], 'Check pulses.'),
  Q(38, 'Anatomy', 'Snuffbox tenderness. Bone?', 'Scaphoid', ['Lunate', 'Trapezium', 'Hamate'], 'Avascular necrosis risk.'),
  Q(39, 'Physiology', 'Absence seizures involve which channels?', 'T-type calcium channels in the thalamus', ['Sodium channels', 'GABA channels', 'Potassium channels'], 'Ethosuximide.'),
  Q(40, 'Pathology', 'Vertebral compression fractures in osteoporosis reflect loss of?', 'Trabecular bone', ['Cortical bone', 'Woven bone', 'Cartilage'], 'Vertebral bodies are mostly trabecular.'),
  Q(41, 'Pharmacology', 'Acetazolamide changes urine how?', 'Urine pH rises', ['Urine pH falls', 'Urine K falls', 'No change'], 'Bicarbonate is lost in urine.'),
  Q(42, 'Anatomy', 'Erection depends on which nerves?', 'Pelvic splanchnic (parasympathetic)', ['Pudendal', 'Hypogastric', 'Genitofemoral'], 'Point and shoot.'),
  Q(43, 'Microbiology', 'How does HPV cause cervical dysplasia?', 'E6 inactivates p53 (E7 inactivates Rb)', ['Activates RAS', 'Inserts MYC', 'Blocks BCL-2'], 'High-risk types 16 and 18.'),
  Q(44, 'Pathology', 'How does smoking cause emphysema?', 'More elastase from inflammatory cells', ['Less elastase', 'Too much α1-antitrypsin', 'Collagen deposit'], 'Protease-antiprotease imbalance.'),
  Q(45, 'Microbiology', 'Temporal lobe encephalitis. Best test?', 'CSF PCR for HSV', ['CT scan', 'Viral culture', 'Brain biopsy first'], 'Start acyclovir.'),
  Q(46, 'Microbiology', 'Traveler diarrhea is caused by which toxin?', 'Heat-labile toxin (and heat-stable toxin) of ETEC', ['Shiga toxin', 'Cholera toxin', 'Endotoxin'], 'Raises cAMP.'),
  Q(47, 'Microbiology', 'Which is true of Blastomyces?', 'It is dimorphic: mold in soil, yeast in tissue', ['Only yeast', 'Only mold', 'It is a bacterium'], 'Broad-based budding.'),
  Q(48, 'Microbiology', 'Blood in urine after travel to Egypt. Cause?', 'Schistosoma haematobium', ['S mansoni', 'Ascaris', 'Strongyloides'], 'Bladder cancer risk.'),
  Q(49, 'Microbiology', 'A resident has anti-HBs and IgG anti-HBc. Interpretation?', 'Past infection with immunity', ['Vaccinated only', 'Chronic infection', 'Acute infection'], 'Vaccine gives anti-HBs only; anti-HBc means natural infection. (The recall said vaccinated.)'),
  Q(50, 'Immunology', 'Where are peptides loaded onto MHC II?', 'Acidified endosomes', ['ER', 'Golgi', 'Cytosol'], 'Invariant chain is removed.'),
  Q(51, 'Immunology', 'Recurrent pyogenic infections with low IgG and IgA and normal IgM. Defect?', 'CD40 ligand', ['BTK', 'ADA', 'MHC I'], 'Hyper-IgM syndrome.'),
  Q(52, 'Biochemistry & Genetics', 'How does mutant RAS cause growth?', 'It loses GTPase activity and stays GTP-bound', ['It gains GTPase activity', 'It binds DNA', 'It blocks p53'], 'Always on.'),
  Q(53, 'Pharmacology', 'Organophosphates poison by?', 'Irreversibly inhibiting acetylcholinesterase', ['Blocking ACh receptors', 'Releasing ACh', 'Blocking sodium channels'], 'Pralidoxime and atropine.'),
  Q(54, 'Pathology', 'About what fraction of pulmonary emboli cause infarction?', 'About 10%', ['50%', '90%', 'Almost all'], 'Dual blood supply.'),
];
