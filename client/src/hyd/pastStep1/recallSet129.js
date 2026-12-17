/**
 * Past Step 1 · Recall set 129: Study notes from 4.pdf pages 187-190: virology, mycology and equations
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

export const RECALL_SET_129 = [
  Q(1, 'Microbiology', 'High fever for 3 days followed by a rash as the fever breaks in an infant?', 'Roseola (HHV-6)', ['Measles', 'Fifth disease', 'Rubella'], 'Febrile seizures possible.'),
  Q(2, 'Microbiology', 'Vesicles on the soft palate and tonsillar pillars in a child (herpangina)?', 'Coxsackie A virus', ['HSV-1', 'EBV', 'Adenovirus'], 'Picornavirus; also hand-foot-mouth disease.'),
  Q(3, 'Microbiology', 'Influenza antigenic shift results from what?', 'Reassortment of segmented RNA genes', ['Point mutations', 'Recombination with DNA', 'Loss of envelope'], 'Causes pandemics.'),
  Q(4, 'Microbiology', 'Which paramyxovirus causes parotitis and orchitis?', 'Mumps virus', ['Measles virus', 'RSV', 'Parainfluenza'], 'Also aseptic meningitis.'),
  Q(5, 'Microbiology', 'Rubella belongs to which virus family?', 'Togavirus', ['Paramyxovirus', 'Flavivirus', 'Picornavirus'], 'Congenital cataracts, PDA, deafness.'),
  Q(6, 'Microbiology', 'Fever, jaundice and black vomit after travel to Africa?', 'Yellow fever', ['Dengue', 'Hepatitis A', 'Malaria'], 'Flavivirus; Councilman bodies.'),
  Q(7, 'Microbiology', 'Hantavirus pulmonary syndrome follows exposure to what?', 'Rodent droppings', ['Mosquitoes', 'Ticks', 'Bats'], 'Bunyavirus.'),
  Q(8, 'Microbiology', 'Metachromatic granules in a club-shaped gram-positive rod indicate what?', 'Corynebacterium diphtheriae', ['Listeria', 'Bacillus anthracis', 'Nocardia'], 'Löffler medium; tellurite agar.'),
  Q(9, 'Microbiology', 'The only single-stranded DNA virus family?', 'Parvovirus', ['Papillomavirus', 'Hepadnavirus', 'Adenovirus'], 'B19.'),
  Q(10, 'Microbiology', 'The only double-stranded RNA virus family?', 'Reovirus', ['Picornavirus', 'Calicivirus', 'Retrovirus'], 'Rotavirus.'),
  Q(11, 'Microbiology', 'Which DNA virus has reverse transcriptase?', 'Hepatitis B virus', ['HPV', 'EBV', 'Adenovirus'], 'Partially double-stranded circular DNA.'),
  Q(12, 'Microbiology', 'Hemorrhagic cystitis or nephropathy in a kidney transplant recipient is caused by which virus?', 'BK virus', ['JC virus', 'CMV', 'Adenovirus only'], 'Polyomavirus.'),
  Q(13, 'Microbiology', 'Which picornavirus causes hepatitis?', 'Hepatitis A', ['Hepatitis E', 'Hepatitis C', 'Hepatitis B'], 'Fecal-oral.'),
  Q(14, 'Microbiology', 'Ebola belongs to which family?', 'Filovirus', ['Arenavirus', 'Bunyavirus', 'Flavivirus'], 'Hemorrhagic fever.'),
  Q(15, 'Microbiology', 'Which HIV protein mediates fusion with the host membrane?', 'gp41', ['gp120', 'p24', 'p17'], 'gp120 binds CD4.'),
  Q(16, 'Microbiology', 'Which HIV protein is the capsid antigen measured in screening tests?', 'p24', ['gp41', 'p17', 'gp120'], 'Fourth-generation tests.'),
  Q(17, 'Microbiology', 'The only DNA virus that replicates in the cytoplasm?', 'Poxvirus', ['Herpesvirus', 'Adenovirus', 'Parvovirus'], 'Carries its own polymerase.'),
  Q(18, 'Microbiology', 'Hepatitis E belongs to which family?', 'Hepevirus (formerly calicivirus)', ['Flavivirus', 'Picornavirus', 'Deltavirus'], 'High mortality in pregnancy.'),
  Q(19, 'Microbiology', 'Hepatitis C belongs to which family?', 'Flavivirus', ['Hepadnavirus', 'Picornavirus', 'Togavirus'], 'Chronic infection common.'),
  Q(20, 'Microbiology', 'Atypical lymphocytes (Downey cells) are reactive cells of which type?', 'CD8 T cells', ['B cells', 'Monocytes', 'NK cells'], 'Seen in EBV mononucleosis.'),
  Q(21, 'Immunology', 'Which cytokine causes fever?', 'IL-1', ['IL-2', 'IL-4', 'IL-10'], 'Also IL-6 and TNF-α.'),
  Q(22, 'Immunology', 'Which cytokine drives class switching to IgE?', 'IL-4', ['IL-5', 'IL-2', 'IFN-γ'], 'Th2 cytokine.'),
  Q(23, 'Immunology', 'Which cytokine stimulates eosinophils and IgA production?', 'IL-5', ['IL-4', 'IL-6', 'IL-12'], 'Th2.'),
  Q(24, 'Immunology', 'Which cytokine activates macrophages?', 'IFN-γ', ['IL-4', 'IL-10', 'TGF-β'], 'From Th1 and NK cells.'),
  Q(25, 'Immunology', 'Which cytokine is the main T-cell growth factor?', 'IL-2', ['IL-1', 'IL-3', 'IL-6'], 'Blocked by cyclosporine.'),
  Q(26, 'Microbiology', 'Which form of Plasmodium is injected by the mosquito and goes to the liver?', 'Sporozoite', ['Merozoite', 'Gametocyte', 'Trophozoite'], 'Merozoites infect RBCs.'),
  Q(27, 'Microbiology', 'Nonseptate hyphae with right-angle branching in a diabetic with sinusitis?', 'Mucor or Rhizopus', ['Aspergillus', 'Candida', 'Histoplasma'], 'Treat with amphotericin and debridement.'),
  Q(28, 'Microbiology', 'Spherules filled with endospores in tissue?', 'Coccidioides immitis', ['Histoplasma', 'Blastomyces', 'Paracoccidioides'], 'Southwest US deserts.'),
  Q(29, 'Microbiology', 'Small yeasts inside macrophages after cave exploring?', 'Histoplasma capsulatum', ['Blastomyces', 'Cryptococcus', 'Coccidioides'], 'Bird and bat droppings.'),
  Q(30, 'Microbiology', 'Broad-based budding yeast with skin and bone lesions?', 'Blastomyces dermatitidis', ['Histoplasma', 'Cryptococcus', 'Paracoccidioides'], 'Great Lakes and Mississippi.'),
  Q(31, 'Microbiology', 'Ship’s-wheel budding yeast in a patient from South America?', 'Paracoccidioides brasiliensis', ['Blastomyces', 'Histoplasma', 'Coccidioides'], 'Latin America.'),
  Q(32, 'Microbiology', 'Pneumocystis primarily damages which cells?', 'Type I pneumocytes', ['Type II pneumocytes', 'Alveolar macrophages', 'Club cells'], 'Ground-glass opacities.'),
  Q(33, 'Microbiology', 'Which dermatophyte infects skin and nails but not hair?', 'Epidermophyton', ['Microsporum', 'Trichophyton', 'Malassezia'], 'Microsporum spares nails.'),
  Q(34, 'Microbiology', 'Acid-fast oocysts in stool of an AIDS patient with watery diarrhea?', 'Cryptosporidium', ['Giardia', 'Entamoeba', 'Microsporidia'], 'Modified acid-fast stain.'),
  Q(35, 'Microbiology', 'Which Plasmodium has a 72-hour fever cycle?', 'P. malariae', ['P. vivax', 'P. ovale', 'P. falciparum'], 'Quartan; nephrotic syndrome.'),
  Q(36, 'Microbiology', 'Banana-shaped gametocytes on blood smear indicate which species?', 'P. falciparum', ['P. vivax', 'P. ovale', 'P. malariae'], 'Severe malaria.'),
  Q(37, 'Pathology', 'Fastest-growing human tumor?', 'Burkitt lymphoma', ['Hodgkin lymphoma', 'Glioblastoma', 'Small cell lung cancer'], 'Very high Ki-67.'),
  Q(38, 'Microbiology', 'The only bacterium with a protein (polypeptide) capsule?', 'Bacillus anthracis', ['S. pneumoniae', 'H. influenzae', 'N. meningitidis'], 'Poly-D-glutamate.'),
  Q(39, 'Microbiology', 'Whooping cough causes which blood finding?', 'Marked lymphocytosis', ['Neutrophilia', 'Eosinophilia', 'Monocytosis'], 'Pertussis toxin blocks lymphocyte homing.'),
  Q(40, 'Pathology', 'Which lung adenocarcinoma grows along alveolar walls without destroying architecture?', 'Adenocarcinoma in situ (formerly bronchioloalveolar)', ['Squamous cell carcinoma', 'Small cell carcinoma', 'Carcinoid'], 'Lepidic growth.'),
  Q(41, 'Microbiology', 'The Weil-Felix test uses antigens from which bacterium?', 'Proteus', ['E. coli', 'Salmonella', 'Klebsiella'], 'Cross-reacts with rickettsiae.'),
  Q(42, 'Microbiology', 'Which syphilis test stays positive after treatment?', 'FTA-ABS', ['VDRL', 'RPR', 'Dark-field'], 'Treponemal test.'),
  Q(43, 'Genetics', 'APC gene is on which chromosome?', '5q', ['13q', '17p', '18q'], 'FAP.'),
  Q(44, 'Genetics', 'NF1 gene is on which chromosome?', '17q', ['22q', '13q', '3p'], 'NF2 is on 22q.'),
  Q(45, 'Genetics', 'Bilateral acoustic schwannomas indicate which gene?', 'NF2 (merlin) on chromosome 22', ['NF1 on 17', 'VHL on 3', 'TSC1 on 9'], 'Also meningiomas.'),
  Q(46, 'Genetics', 'DCC and SMAD4 are tumor suppressors on which chromosome?', '18q', ['5q', '17p', '3p'], 'Colon and pancreatic cancer.'),
  Q(47, 'Physiology', 'Filtration fraction equals what?', 'GFR divided by RPF', ['RPF divided by GFR', 'GFR × plasma concentration', 'Urine flow × urine concentration'], 'Normally about 20%.'),
  Q(48, 'Physiology', 'Renal plasma flow is estimated by clearance of which substance?', 'PAH', ['Inulin', 'Creatinine', 'Urea'], 'Inulin measures GFR.'),
  Q(49, 'Physiology', 'Mean arterial pressure is approximately what?', 'Diastolic + one-third of pulse pressure', ['Systolic + diastolic / 2', 'Systolic − diastolic', 'Diastolic + pulse pressure'], 'At normal heart rates.'),
  Q(50, 'Physiology', 'Fick principle: cardiac output equals what?', 'O2 consumption divided by arteriovenous O2 difference', ['HR × MAP', 'SV / HR', 'MAP × TPR'], 'Classic measurement.'),
  Q(51, 'Physiology', 'Alveolar PO2 at sea level on room air is about what?', '100 mmHg', ['150 mmHg', '40 mmHg', '760 mmHg'], '0.21 × 713 − 40/0.8.'),
];
