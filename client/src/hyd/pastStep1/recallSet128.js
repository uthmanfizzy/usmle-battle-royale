/**
 * Past Step 1 · Recall set 128: Study notes from 4.pdf pages 182-186: drug side effects and microbiology list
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

export const RECALL_SET_128 = [
  Q(1, 'Pharmacology', 'Which antiepileptic causes gingival hyperplasia?', 'Phenytoin', ['Valproate', 'Carbamazepine', 'Ethosuximide'], 'Also hirsutism; cyclosporine and nifedipine too.'),
  Q(2, 'Pharmacology', 'Which H2 blocker causes gynecomastia?', 'Cimetidine', ['Ranitidine', 'Famotidine', 'Omeprazole'], 'Antiandrogen; also inhibits CYP450.'),
  Q(3, 'Pharmacology', 'Flushing that is reduced by aspirin pretreatment comes from which drug?', 'Niacin', ['Nitroglycerin', 'Vancomycin', 'Tamoxifen'], 'Prostaglandin-mediated.'),
  Q(4, 'Pharmacology', 'Which drug is a classic CYP450 inducer?', 'Rifampin', ['Cimetidine', 'Ketoconazole', 'Erythromycin'], 'Also carbamazepine, phenytoin, barbiturates.'),
  Q(5, 'Pharmacology', 'Which antifungal is a strong CYP450 inhibitor?', 'Ketoconazole', ['Griseofulvin', 'Nystatin', 'Terbinafine'], 'Raises levels of many drugs.'),
  Q(6, 'Pharmacology', 'Headache and dizziness on Monday in a worker exposed to nitrates?', 'Loss of nitrate tolerance over the weekend', ['Carbon monoxide poisoning', 'Methemoglobinemia', 'Lead toxicity'], '"Monday disease".'),
  Q(7, 'Pharmacology', 'Which antibiotic turns urine and tears orange?', 'Rifampin', ['Isoniazid', 'Nitrofurantoin', 'Metronidazole'], 'Harmless; warn about contact lenses.'),
  Q(8, 'Pharmacology', 'Long-term heparin use can cause which bone problem?', 'Osteoporosis', ['Osteomalacia', 'Osteopetrosis', 'Avascular necrosis'], 'Also glucocorticoids.'),
  Q(9, 'Pharmacology', 'Eating aged cheese on an MAOI causes what?', 'Hypertensive crisis', ['Serotonin syndrome', 'Hypotension', 'Seizures'], 'Tyramine releases catecholamines.'),
  Q(10, 'Pharmacology', 'Which antipsychotic carries the lowest risk of tardive dyskinesia?', 'Clozapine', ['Haloperidol', 'Chlorpromazine', 'Fluphenazine'], 'Risk of agranulocytosis instead.'),
  Q(11, 'Pharmacology', 'Tinnitus is a toxicity of which pair?', 'Aspirin and quinidine', ['Digoxin and amiodarone', 'Lithium and valproate', 'Ampicillin and cefazolin'], 'Cinchonism with quinidine.'),
  Q(12, 'Microbiology', 'Which enteric bacteria ferment lactose?', 'E. coli, Klebsiella, Enterobacter, Citrobacter', ['Salmonella, Shigella, Proteus', 'Pseudomonas, Yersinia', 'Vibrio, Campylobacter'], 'Pink colonies on MacConkey.'),
  Q(13, 'Microbiology', 'Which non-lactose fermenter is non-motile and does not make H2S?', 'Shigella', ['Salmonella', 'Proteus', 'E. coli'], 'Salmonella is motile and makes H2S.'),
  Q(14, 'Microbiology', 'Which toxins raise cAMP?', 'Cholera, pertussis, anthrax edema factor, E. coli LT', ['Diphtheria and Pseudomonas exotoxin A', 'Tetanus and botulinum', 'Shiga toxin'], 'Pertussis acts by inhibiting Gi.'),
  Q(15, 'Microbiology', 'Which fungus is the only encapsulated fungal pathogen?', 'Cryptococcus neoformans', ['Candida albicans', 'Aspergillus', 'Histoplasma'], 'India ink stain.'),
  Q(16, 'Microbiology', 'Which of these is NOT a dimorphic fungus?', 'Aspergillus', ['Histoplasma', 'Blastomyces', 'Coccidioides'], 'Aspergillus is a mold only.'),
  Q(17, 'Microbiology', 'Which bacterial toxins are encoded by lysogenic phages?', 'Diphtheria, botulinum, cholera and erythrogenic toxins', ['Tetanus and anthrax toxins', 'Endotoxin', 'Pseudomonas exotoxin A'], 'Also Shiga-like toxin.'),
  Q(18, 'Microbiology', 'Which organisms make IgA protease?', 'Neisseria, H. influenzae and S. pneumoniae', ['E. coli and Klebsiella', 'Staphylococci', 'Clostridia'], 'Mucosal colonization.'),
  Q(19, 'Microbiology', 'Bipolar "safety pin" staining is seen with which organism?', 'Yersinia pestis', ['Vibrio cholerae', 'Bacillus anthracis', 'Listeria'], 'Wayson stain.'),
  Q(20, 'Microbiology', 'Which form of plague spreads person to person?', 'Pneumonic plague', ['Bubonic plague', 'Septicemic plague', 'Cutaneous plague'], 'Respiratory droplets.'),
  Q(21, 'Microbiology', 'Which organisms are obligate aerobes?', 'Pseudomonas and Mycobacterium tuberculosis', ['Clostridium and Bacteroides', 'E. coli and Klebsiella', 'Streptococci'], 'TB favors the lung apex.'),
  Q(22, 'Microbiology', 'Which bacterium produces a red pigment?', 'Serratia marcescens', ['Pseudomonas aeruginosa', 'S. aureus', 'Prevotella'], 'Pseudomonas is blue-green.'),
  Q(23, 'Microbiology', 'Which organism is a gull-wing shaped curved rod?', 'Campylobacter jejuni', ['Vibrio cholerae', 'H. pylori', 'Listeria'], 'Grows at 42 °C.'),
  Q(24, 'Microbiology', 'Guarnieri bodies are seen in which infection?', 'Poxvirus (smallpox, vaccinia)', ['Rabies', 'CMV', 'HSV'], 'Cytoplasmic inclusions.'),
  Q(25, 'Microbiology', 'Cowdry type A intranuclear inclusions are seen with which virus?', 'HSV (and VZV)', ['Rabies', 'Smallpox', 'RSV'], 'Tzanck smear.'),
  Q(26, 'Microbiology', 'Swimmer’s itch is caused by what?', 'Non-human schistosome cercariae', ['Pseudomonas', 'Naegleria', 'Acanthamoeba'], 'Self-limited dermatitis.'),
  Q(27, 'Microbiology', 'Clonorchis sinensis is acquired how and causes what?', 'Raw fish; cholangiocarcinoma', ['Raw pork; cysticercosis', 'Fresh water; bladder cancer', 'Crabs; lung disease'], 'Treat with praziquantel.'),
  Q(28, 'Microbiology', 'Paragonimus westermani is acquired from what?', 'Raw crabs and crayfish', ['Raw fish', 'Watercress', 'Pork'], 'Lung fluke; hemoptysis.'),
  Q(29, 'Microbiology', 'Which organism makes urease and causes struvite stones?', 'Proteus mirabilis', ['E. coli', 'Enterococcus', 'Staph saprophyticus only'], 'Alkaline urine.'),
  Q(30, 'Microbiology', 'H. influenzae requires which growth factors?', 'X (hematin) and V (NAD)', ['Cysteine and iron', 'Cholesterol', 'Charcoal and yeast'], 'Chocolate agar.'),
  Q(31, 'Microbiology', 'Fried-egg colonies on Eaton agar indicate what?', 'Mycoplasma pneumoniae', ['Legionella', 'Chlamydia', 'Bordetella'], 'Requires cholesterol; no cell wall.'),
  Q(32, 'Microbiology', 'Spaghetti-and-meatballs appearance on KOH is typical of what?', 'Malassezia furfur (tinea versicolor)', ['Candida', 'Trichophyton', 'Sporothrix'], 'Hypopigmented patches.'),
  Q(33, 'Microbiology', 'Measles can cause which late fatal complication?', 'Subacute sclerosing panencephalitis', ['PML', 'Guillain-Barré', 'Reye syndrome'], 'Years after infection.'),
  Q(34, 'Microbiology', 'Which organisms require cysteine for growth?', 'Francisella, Legionella, Brucella, Pasteurella', ['E. coli and Klebsiella', 'Staphylococci', 'Mycobacteria'], '"Ella likes cysteine".'),
  Q(35, 'Microbiology', 'Necrotic skin lesion with a black center in a neutropenic patient?', 'Ecthyma gangrenosum (Pseudomonas)', ['Anthrax', 'Mucormycosis', 'Pyoderma gangrenosum'], 'Bacteremic spread.'),
  Q(36, 'Microbiology', 'Multiple brain abscesses in an immunocompromised patient with partially acid-fast branching rods?', 'Nocardia', ['Actinomyces', 'Toxoplasma', 'Mycobacterium'], 'Treat with TMP-SMX.'),
  Q(37, 'Microbiology', 'α-hemolytic, optochin-resistant streptococci?', 'Viridans streptococci', ['S. pneumoniae', 'S. pyogenes', 'S. agalactiae'], 'Pneumococcus is optochin sensitive.'),
  Q(38, 'Microbiology', 'Novobiocin-resistant coagulase-negative staph causing UTI in young women?', 'Staphylococcus saprophyticus', ['Staph epidermidis', 'Staph aureus', 'Enterococcus'], 'Second most common cause of UTI there.'),
  Q(39, 'Microbiology', 'β-hemolytic, bacitracin-resistant streptococcus causing neonatal sepsis?', 'Streptococcus agalactiae (group B)', ['S. pyogenes', 'S. pneumoniae', 'Enterococcus'], 'CAMP test positive.'),
  Q(40, 'Microbiology', 'Which toxins ADP-ribosylate elongation factor 2?', 'Diphtheria toxin and Pseudomonas exotoxin A', ['Cholera toxin and LT', 'Pertussis toxin', 'Shiga toxin'], 'Inhibit protein synthesis.'),
  Q(41, 'Microbiology', 'Woolsorter’s disease is caused by what?', 'Inhalational anthrax', ['Brucellosis', 'Q fever', 'Tularemia'], 'Hemorrhagic mediastinitis.'),
  Q(42, 'Microbiology', 'Vomiting a few hours after reheated fried rice?', 'Bacillus cereus emetic toxin', ['S. aureus', 'C. perfringens', 'Salmonella'], 'Preformed heat-stable toxin.'),
  Q(43, 'Microbiology', 'Which organism shows double-zone hemolysis?', 'Clostridium perfringens', ['Clostridium difficile', 'S. aureus', 'Listeria'], 'α-toxin lecithinase.'),
  Q(44, 'Microbiology', 'Floppy infant after eating honey?', 'Infant botulism', ['SMA type 1', 'Myasthenia gravis', 'Guillain-Barré'], 'Spores ingested, toxin made in gut.'),
  Q(45, 'Microbiology', 'Which E. coli antigen causes neonatal meningitis?', 'K1 capsule', ['O157 antigen', 'LT toxin', 'P fimbriae'], 'P fimbriae cause pyelonephritis.'),
  Q(46, 'Microbiology', 'Rice-water diarrhea causes which acid-base disorder?', 'Non-anion gap metabolic acidosis', ['Metabolic alkalosis', 'Respiratory acidosis', 'Anion gap acidosis'], 'Bicarbonate loss.'),
  Q(47, 'Microbiology', 'Diarrhea after raw oysters in a healthy person?', 'Vibrio parahaemolyticus', ['Vibrio vulnificus', 'Listeria', 'Hepatitis E'], 'Vulnificus causes sepsis in liver disease.'),
  Q(48, 'Microbiology', 'Infection after a cat or dog bite with rapid cellulitis?', 'Pasteurella multocida', ['Bartonella henselae', 'Capnocytophaga only', 'Eikenella'], 'Amoxicillin-clavulanate.'),
  Q(49, 'Microbiology', 'Undulant fever after unpasteurized goat milk?', 'Brucella', ['Coxiella', 'Listeria', 'Francisella'], 'Intracellular in macrophages.'),
  Q(50, 'Microbiology', 'Which medium is used to culture Bordetella pertussis?', 'Bordet-Gengou (or Regan-Lowe) agar', ['Löwenstein-Jensen', 'Thayer-Martin', 'Löffler medium'], 'Potato-based.'),
  Q(51, 'Microbiology', 'Which virus causes epidemic keratoconjunctivitis and swimming-pool conjunctivitis?', 'Adenovirus', ['Enterovirus 70', 'HSV', 'Measles'], 'Also pharyngoconjunctival fever.'),
  Q(52, 'Microbiology', 'Parainfluenza virus in children causes what?', 'Croup', ['Bronchiolitis', 'Epiglottitis', 'Pneumonia only'], 'Steeple sign.'),
  Q(53, 'Microbiology', 'Breakbone fever is caused by which virus?', 'Dengue', ['Chikungunya', 'Yellow fever', 'Zika'], 'Aedes mosquito.'),
  Q(54, 'Microbiology', 'Which hepatitis B marker is the only one present in the window period?', 'Anti-HBc IgM', ['HBsAg', 'Anti-HBs', 'HBeAg'], 'Between HBsAg loss and anti-HBs.'),
  Q(55, 'Microbiology', 'Which hepatitis B marker indicates high infectivity?', 'HBeAg', ['Anti-HBe', 'Anti-HBs', 'Anti-HBc IgG'], 'Active replication.'),
  Q(56, 'Microbiology', 'Which E. coli strain causes HUS?', 'O157:H7 (EHEC)', ['ETEC', 'EPEC', 'EIEC'], 'Shiga-like toxin.'),
  Q(57, 'Microbiology', 'Relapsing fever is caused by which organism?', 'Borrelia recurrentis', ['Borrelia burgdorferi', 'Leptospira', 'Treponema'], 'Antigenic variation.'),
  Q(58, 'Microbiology', 'Which Chlamydia form is infectious?', 'Elementary body', ['Reticulate body', 'Spore', 'Cyst'], 'Reticulate body replicates.'),
  Q(59, 'Microbiology', 'Trench fever is caused by which organism?', 'Bartonella quintana', ['Rickettsia prowazekii', 'Coxiella burnetii', 'Bartonella henselae'], 'Body louse.'),
  Q(60, 'Microbiology', 'Nodules spreading up the arm of a gardener pricked by a rose thorn?', 'Sporothrix schenckii', ['Nocardia', 'Mycobacterium marinum', 'Blastomyces'], 'Treat with itraconazole.'),
  Q(61, 'Microbiology', 'Keratitis in a contact lens wearer who uses homemade saline?', 'Acanthamoeba', ['Naegleria', 'Pseudomonas only', 'HSV'], 'Ring-shaped corneal infiltrate.'),
  Q(62, 'Microbiology', 'Rapidly fatal meningoencephalitis after swimming in warm fresh water?', 'Naegleria fowleri', ['Acanthamoeba', 'Leptospira', 'Entamoeba'], 'Enters through the cribriform plate.'),
  Q(63, 'Genetics', 'A 46,XY person with female external genitalia and absent uterus?', 'Androgen insensitivity syndrome', ['5α-reductase deficiency', 'Turner syndrome', 'Klinefelter syndrome'], 'Male pseudohermaphroditism.'),
  Q(64, 'Immunology', 'The HLA genes are located on which chromosome?', 'Chromosome 6', ['Chromosome 11', 'Chromosome 15', 'Chromosome 17'], 'MHC region.'),
];
