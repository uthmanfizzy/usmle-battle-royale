/**
 * HY Pharmacology Rapid · Microbiology: one line per HY Pharmacology
 * Microbiology drug (hyd/pharm/micro), with that card's look-alikes as
 * the distractors (see ../fromBank.js). Topics follow First Aid's
 * antimicrobials section; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { RM_BY_ID, RM_CHAPTERS } from '../../pharm/micro/index.js';
import { fromBank } from '../fromBank.js';

export { RM_CHAPTERS };

const cases = {
  // ── Penicillins & beta-lactamase ──────────────────────────────────────
  rm_penicillin_g: [
    'IM benzathine form cures primary syphilis; fever and chills hours after the first shot. Drug?',
    'A natural penicillin that mimics D-Ala-D-Ala to block transpeptidase.',
    ['Covers: gram-positives, syphilis, Neisseria meningitidis.', 'Destroyed by: penicillinase.', 'Watch for: type I hypersensitivity, Jarisch-Herxheimer.'],
  ],
  rm_amoxicillin: [
    'Oral aminopenicillin for otitis media; a rash appears when given during mononucleosis. Drug?',
    'An amino group widens penicillin cover to some gram-negatives.',
    ['Covers: H. influenzae, E. coli, Listeria, enterococci, Salmonella.', 'Destroyed by: penicillinase (add clavulanate).', 'Watch for: rash with EBV, C. difficile.'],
  ],
  rm_nafcillin: [
    'IV penicillin for MSSA bacteraemia; a bulky side chain resists penicillinase. Drug?',
    'Steric hindrance keeps beta-lactamase away from the ring.',
    ['Covers: MSSA (not MRSA).', 'MRSA resists by: altered PBP.', 'Watch for: interstitial nephritis.'],
  ],
  rm_piptazo: [
    'Broad IV combination for Pseudomonas, gram-negatives and anaerobes in a septic patient. Drug?',
    'An antipseudomonal penicillin protected by a beta-lactamase inhibitor.',
    ['Covers: Pseudomonas, gram-negatives, anaerobes.', 'Partner: tazobactam (beta-lactamase inhibitor).', 'Watch for: hypersensitivity.'],
  ],
  rm_clavulanate: [
    'Added to amoxicillin to protect it from bacterial beta-lactamase; little activity alone. Drug?',
    'A suicide inhibitor of beta-lactamase.',
    ['Role: beta-lactamase inhibitor.', 'Relatives: sulbactam, tazobactam, avibactam.', 'Widens cover to beta-lactamase producers.'],
  ],
  rm_aztreonam: [
    'Monobactam for gram-negative rods only; safe in penicillin anaphylaxis. Drug?',
    'Binds PBP3 and has no cross-allergy with penicillins.',
    ['Target: PBP3.', 'Covers: gram-negative rods incl. Pseudomonas.', 'Use: penicillin allergy, renal failure.'],
  ],

  // ── Cephalosporins & carbapenems ──────────────────────────────────────
  rm_cefazolin: [
    'First-generation cephalosporin given before surgery against skin flora. Drug?',
    'Covers gram-positive cocci plus Proteus, E. coli and Klebsiella.',
    ['Use: surgical prophylaxis, MSSA skin infections.', 'Generation: first.', 'No MRSA, enterococci or Listeria cover.'],
  ],
  rm_cefotetan: [
    'Second-generation cephalosporin that covers anaerobes; can cause a disulfiram-like reaction. Drug?',
    'A cephamycin with a side chain that also lowers vitamin K-dependent factors.',
    ['Generation: second (cephamycin).', 'Adds: anaerobic cover (B. fragilis).', 'Watch for: bleeding, disulfiram-like reaction.'],
  ],
  rm_ceftriaxone: [
    'Single IM shot for gonorrhoea; also meningitis and Lyme carditis. Drug?',
    'Third generation; can sludge the gallbladder and is avoided in neonates.',
    ['Generation: third.', 'Uses: gonorrhoea, meningitis, Lyme disease.', 'Watch for: biliary sludge, neonatal kernicterus.'],
  ],
  rm_ceftazidime: [
    'Third-generation cephalosporin chosen because it covers Pseudomonas. Drug?',
    'The antipseudomonal third-generation agent.',
    ['Generation: third.', 'Key extra: Pseudomonas.', 'Weak against gram-positives.'],
  ],
  rm_cefepime: [
    'Fourth-generation cephalosporin for febrile neutropenia covering Pseudomonas and gram-positives. Drug?',
    'Better beta-lactamase stability than earlier generations.',
    ['Generation: fourth.', 'Covers: Pseudomonas and gram-positives.', 'Use: febrile neutropenia.'],
  ],
  rm_ceftaroline: [
    'The only cephalosporin that kills MRSA; no Pseudomonas cover. Drug?',
    'Fifth generation; binds the altered PBP2a.',
    ['Generation: fifth.', 'Covers: MRSA, gram-negatives.', 'Does not cover: Pseudomonas.'],
  ],
  rm_imipenem: [
    'Very broad carbapenem always given with a dehydropeptidase inhibitor; lowers seizure threshold. Drug?',
    'Cilastatin stops renal breakdown of the drug.',
    ['Partner: cilastatin.', 'Covers: gram-positives, gram-negatives, anaerobes.', 'Watch for: seizures, GI upset, rash.'],
  ],
  rm_ertapenem: [
    'Once-daily carbapenem that does NOT cover Pseudomonas. Drug?',
    'Limited Pseudomonas activity sets it apart from other carbapenems.',
    ['Class: carbapenem.', 'Gap: Pseudomonas.', 'Dosing: once daily.'],
  ],

  // ── Protein synthesis blockers ────────────────────────────────────────
  rm_gentamicin: [
    'Severe gram-negative sepsis; later vertigo, deafness and rising creatinine. Drug?',
    'Binds 30S and needs oxygen to enter, so no anaerobe cover.',
    ['Class: aminoglycoside (30S).', 'Watch for: nephrotoxicity, ototoxicity, neuromuscular block.', 'Teratogen; synergy with beta-lactams.'],
  ],
  rm_neomycin: [
    'Oral aminoglycoside to sterilise the bowel before surgery. Drug?',
    'Poorly absorbed, so it acts in the gut lumen.',
    ['Class: aminoglycoside.', 'Use: bowel surgery prophylaxis.', 'Mechanism: binds 30S.'],
  ],
  rm_doxycycline: [
    'Rocky Mountain spotted fever; avoid in children and with milk or antacids. Drug?',
    'A tetracycline that binds 30S and blocks tRNA attachment.',
    ['Uses: rickettsiae, Lyme, Chlamydia, Mycoplasma.', 'Watch for: teeth discoloration, photosensitivity.', 'Chelated by: Ca, Mg, Fe.'],
  ],
  rm_tigecycline: [
    'Glycylcycline for multidrug-resistant MRSA and VRE; nausea and vomiting common. Drug?',
    'A tetracycline derivative that binds 30S.',
    ['Covers: MRSA, VRE, many resistant organisms.', 'Watch for: GI upset.', 'Class: glycylcycline.'],
  ],
  rm_chloramphenicol: [
    'Cheap meningitis drug abroad; causes aplastic anaemia and gray baby syndrome. Drug?',
    'Blocks peptidyltransferase at 50S.',
    ['Watch for: aplastic anaemia, gray baby syndrome.', 'Target: 50S peptidyltransferase.', 'Neonates lack UDP-glucuronyltransferase.'],
  ],
  rm_clindamycin: [
    'Covers anaerobes above the diaphragm such as lung abscess; famous for C. difficile. Drug?',
    'Blocks peptide transfer at 50S.',
    ['Uses: aspiration lung abscess, invasive GAS (toxin).', 'Watch for: pseudomembranous colitis.', 'Target: 50S.'],
  ],
  rm_azithromycin: [
    'Macrolide for atypical pneumonia and chlamydia; can prolong QT. Drug?',
    'Binds 23S rRNA of 50S and blocks translocation.',
    ['Uses: atypical pneumonia, Chlamydia, pertussis.', 'Watch for: QT prolongation, GI upset.', 'Target: 50S translocation.'],
  ],
  rm_erythromycin: [
    'Macrolide that inhibits CYP3A4 and stimulates motilin receptors; QT prolongation. Drug?',
    'Gut motility effect makes it a gastroparesis drug.',
    ['Watch for: CYP3A4 inhibition, QT prolongation.', 'Prokinetic via: motilin receptors.', 'Class: macrolide.'],
  ],
  rm_linezolid: [
    'VRE drug that blocks 50S initiation; thrombocytopenia and serotonin syndrome. Drug?',
    'An oxazolidinone that also weakly inhibits MAO.',
    ['Covers: MRSA, VRE.', 'Watch for: myelosuppression, optic neuropathy.', 'Interaction: serotonin syndrome.'],
  ],

  // ── Folate, DNA & membrane drugs ──────────────────────────────────────
  rm_sulfamethoxazole: [
    'PABA analogue that blocks dihydropteroate synthase; may cause SJS and kernicterus. Drug?',
    'A sulfonamide that halts bacterial folate synthesis.',
    ['Target: dihydropteroate synthase.', 'Watch for: SJS, haemolysis in G6PD deficiency.', 'Displaces: warfarin, bilirubin.'],
  ],
  rm_trimethoprim: [
    'Bacterial DHFR inhibitor partnered with a sulfa drug for UTI and PCP. Drug?',
    'Blocks the step after the sulfonamide in folate synthesis.',
    ['Target: bacterial dihydrofolate reductase.', 'Watch for: hyperkalaemia, megaloblastic anaemia.', 'Uses: UTI, PCP, toxoplasmosis prophylaxis.'],
  ],
  rm_dapsone: [
    'Leprosy and PCP drug; blue lips from methaemoglobinaemia. Drug?',
    'Like sulfonamides, it blocks folate synthesis.',
    ['Uses: leprosy, PCP prophylaxis.', 'Watch for: methaemoglobinaemia, haemolysis in G6PD.', 'Target: dihydropteroate synthase.'],
  ],
  rm_ciprofloxacin: [
    'Pseudomonas UTI drug that blocks DNA gyrase; Achilles tendon rupture. Drug?',
    'Fluoroquinolone that inhibits topoisomerase II and IV.',
    ['Target: DNA gyrase, topoisomerase IV.', 'Watch for: tendon rupture, QT prolongation.', 'Avoid: pregnancy, children (cartilage).'],
  ],
  rm_levofloxacin: [
    'Respiratory fluoroquinolone that covers pneumococcus well for pneumonia. Drug?',
    'Better gram-positive cover than ciprofloxacin.',
    ['Use: community-acquired pneumonia.', 'Class: respiratory fluoroquinolone.', 'Watch for: tendon rupture.'],
  ],
  rm_metronidazole: [
    'Trichomonas, BV and giardia; vomiting with alcohol and a metallic taste. Drug?',
    'Forms free radicals that damage DNA in anaerobes and protozoa.',
    ['Uses: Giardia, Entamoeba, Trichomonas, BV, anaerobes below diaphragm.', 'Watch for: disulfiram-like reaction.', 'Also: metallic taste.'],
  ],
  rm_daptomycin: [
    'MRSA bacteraemia drug inactivated by surfactant, so useless in pneumonia; raises CK. Drug?',
    'A lipopeptide that depolarises the cell membrane.',
    ['Covers: MRSA, VRE.', 'Not for: pneumonia.', 'Watch for: myopathy, raised CK.'],
  ],
  rm_colistin: [
    'Last-resort drug for MDR gram-negatives that disrupts the outer membrane; nephro- and neurotoxic. Drug?',
    'A cationic polymyxin that acts like a detergent.',
    ['Class: polymyxin.', 'Covers: MDR gram-negatives.', 'Watch for: nephrotoxicity, neurotoxicity, respiratory arrest.'],
  ],
  rm_vancomycin: [
    'MRSA drug that binds D-Ala-D-Ala; fast infusion gives a red flush. Drug?',
    'Glycopeptide that blocks cell wall polymerisation.',
    ['Covers: MRSA, oral form for C. difficile.', 'Resistance: D-Ala-D-Lac.', 'Watch for: infusion reaction, nephrotoxicity, ototoxicity.'],
  ],

  // ── Mycobacteria ──────────────────────────────────────────────────────
  rm_rifampin: [
    'TB drug that turns tears and urine orange and induces CYP450. Drug?',
    'Blocks DNA-dependent RNA polymerase.',
    ['Target: bacterial RNA polymerase.', 'Watch for: hepatotoxicity, CYP450 induction.', 'Also: meningococcal prophylaxis.'],
  ],
  rm_rifabutin: [
    'Rifamycin chosen in HIV because it induces CYP450 far less. Drug?',
    'Lets protease inhibitor levels stay therapeutic.',
    ['Use: TB or MAC in patients on ART.', 'Class: rifamycin.', 'Less CYP450 induction than rifampin.'],
  ],
  rm_isoniazid: [
    'TB drug that blocks mycolic acid synthesis; tingling feet prevented by pyridoxine. Drug?',
    'Needs bacterial catalase-peroxidase (KatG) for activation.',
    ['Watch for: neuropathy (B6), hepatotoxicity, drug-induced lupus.', 'Slow acetylators: more toxicity.', 'Resistance: lost KatG.'],
  ],
  rm_pyrazinamide: [
    'TB drug that works in acidic phagolysosomes; raises uric acid and causes gout. Drug?',
    'Uncertain mechanism; works at acidic pH.',
    ['Watch for: hyperuricaemia, gout, hepatotoxicity.', 'Active in: acidic environments.', 'Part of: RIPE.'],
  ],
  rm_ethambutol: [
    'TB drug that blocks arabinosyltransferase; red-green colour blindness. Drug?',
    'Lowers carbohydrate polymerisation in the cell wall.',
    ['Target: arabinosyltransferase.', 'Watch for: optic neuropathy.', 'Part of: RIPE.'],
  ],
  rm_clofazimine: [
    'Leprosy drug that turns the skin reddish-brown. Drug?',
    'Binds mycobacterial DNA; also anti-inflammatory.',
    ['Use: multibacillary leprosy (with dapsone, rifampin).', 'Watch for: skin discoloration.', 'Target: mycobacterial DNA.'],
  ],

  // ── Antifungals ───────────────────────────────────────────────────────
  rm_amphotericin: [
    'IV antifungal for cryptococcal meningitis that binds ergosterol; low K and Mg, fever and rigors. Drug?',
    'A polyene that forms membrane pores.',
    ['Target: ergosterol (pores).', 'Watch for: nephrotoxicity, low K and Mg.', 'Infusion reactions: fever, chills.'],
  ],
  rm_nystatin: [
    'Swish and swallow for oral thrush; too toxic for IV. Drug?',
    'A topical polyene that binds ergosterol.',
    ['Use: oral and oesophageal candidiasis (topical).', 'Target: ergosterol.', 'Not given: systemically.'],
  ],
  rm_flucytosine: [
    'Paired with amphotericin for cryptococcal meningitis; converted to 5-FU in fungi. Drug?',
    'Blocks fungal DNA and RNA synthesis.',
    ['Partner: amphotericin B.', 'Activation: cytosine deaminase.', 'Watch for: bone marrow suppression.'],
  ],
  rm_fluconazole: [
    'Azole for cryptococcal maintenance and candidiasis; blocks ergosterol synthesis. Drug?',
    'Inhibits fungal CYP450 lanosterol demethylase.',
    ['Target: lanosterol 14-alpha-demethylase.', 'Uses: Candida, Cryptococcus maintenance.', 'Watch for: CYP450 inhibition.'],
  ],
  rm_voriconazole: [
    'First-line azole for invasive aspergillosis; visual disturbances. Drug?',
    'A triazole active against moulds.',
    ['Use: invasive Aspergillus.', 'Watch for: visual changes, hepatotoxicity.', 'Class: azole.'],
  ],
  rm_itraconazole: [
    'Azole for blastomycosis, histoplasmosis and sporotrichosis. Drug?',
    'Covers the dimorphic fungi.',
    ['Uses: dimorphic fungi, sporotrichosis.', 'Target: ergosterol synthesis.', 'Watch for: CYP450 inhibition.'],
  ],
  rm_ketoconazole: [
    'Azole that also blocks testosterone synthesis, causing gynaecomastia. Drug?',
    'Inhibits CYP17A1 (desmolase) as well as fungal enzymes.',
    ['Watch for: gynaecomastia, hepatotoxicity.', 'Also blocks: steroid synthesis.', 'Class: azole.'],
  ],
  rm_terbinafine: [
    'Oral drug for toenail onychomycosis that blocks squalene epoxidase. Drug?',
    'Toxic squalene builds up in the fungus.',
    ['Target: squalene epoxidase.', 'Use: dermatophytes, onychomycosis.', 'Watch for: hepatotoxicity, taste change.'],
  ],
  rm_caspofungin: [
    'IV echinocandin that blocks beta-glucan synthesis in the fungal cell wall. Drug?',
    'Used for invasive Candida and Aspergillus.',
    ['Target: beta-glucan synthesis.', 'Uses: invasive candidiasis, aspergillosis.', 'Watch for: histamine flushing.'],
  ],
  rm_griseofulvin: [
    'Tinea capitis drug that deposits in keratin and disrupts microtubules; teratogen. Drug?',
    'Interferes with fungal mitosis.',
    ['Target: microtubules.', 'Use: tinea capitis.', 'Watch for: CYP450 induction, teratogenicity.'],
  ],

  // ── Antiprotozoals & malaria ──────────────────────────────────────────
  rm_chloroquine: [
    'Malaria drug that blocks haem polymerisation; retinopathy with long use. Drug?',
    'Toxic free haem builds up in the parasite.',
    ['Target: heme polymerase.', 'Resistance: membrane efflux pump (PfCRT).', 'Watch for: retinopathy, pruritus.'],
  ],
  rm_primaquine: [
    'Clears liver hypnozoites of P. vivax and ovale; screen for G6PD first. Drug?',
    'Kills dormant liver forms to prevent relapse.',
    ['Target: hypnozoites (vivax, ovale).', 'Screen for: G6PD deficiency.', 'Watch for: haemolysis.'],
  ],
  rm_mefloquine: [
    'Malaria prophylaxis in resistant areas; nightmares and psychiatric effects. Drug?',
    'A chloroquine-like blood schizonticide.',
    ['Use: prophylaxis in chloroquine resistance.', 'Watch for: neuropsychiatric effects.', 'Also: arrhythmias.'],
  ],
  rm_atovaquone_proguanil: [
    'Fixed-dose malaria prophylaxis combining electron transport and DHFR inhibition. Drug?',
    'Two synergistic agents taken daily for travel.',
    ['Use: prophylaxis and treatment.', 'Mechanism: mitochondrial and folate block.', 'Watch for: GI upset.'],
  ],
  rm_pyrimethamine: [
    'Toxoplasmosis drug given with sulfadiazine and leucovorin. Drug?',
    'Blocks parasite dihydrofolate reductase.',
    ['Target: DHFR.', 'Use: toxoplasmosis.', 'Add: leucovorin.'],
  ],
  rm_nifurtimox: [
    'Chagas disease drug that generates oxygen radicals in T. cruzi. Drug?',
    'A nitrofuran also given with eflornithine for sleeping sickness.',
    ['Use: Chagas disease.', 'Mechanism: free radicals.', 'Alternative: benznidazole.'],
  ],
  rm_melarsoprol: [
    'Arsenical for late CNS African sleeping sickness; can cause encephalopathy. Drug?',
    'Crosses the blood-brain barrier.',
    ['Use: CNS-stage African trypanosomiasis.', 'Watch for: encephalopathy.', 'Contains: arsenic.'],
  ],
  rm_stibogluconate: [
    'Pentavalent antimony for leishmaniasis. Drug?',
    'Older standard against Leishmania.',
    ['Use: leishmaniasis.', 'Contains: antimony.', 'Alternative: amphotericin B.'],
  ],

  // ── Worms & ectoparasites ─────────────────────────────────────────────
  rm_ivermectin: [
    'Treats onchocerciasis and Strongyloides by opening worm glutamate-gated chloride channels. Drug?',
    'Paralyses nematodes; also used for scabies.',
    ['Uses: Onchocerca, Strongyloides, scabies.', 'Target: glutamate-gated Cl channels.', 'Causes: worm paralysis.'],
  ],
  rm_praziquantel: [
    'Cures schistosomiasis and tapeworms by raising calcium permeability. Drug?',
    'Flukes and cestodes go into spastic paralysis.',
    ['Uses: flukes, tapeworms.', 'Mechanism: increased Ca2+ permeability.', 'Also: neurocysticercosis (with albendazole).'],
  ],
  rm_albendazole: [
    'Benzimidazole for neurocysticercosis and hydatid cysts; blocks worm microtubules. Drug?',
    'Binds beta-tubulin and stops glucose uptake.',
    ['Target: beta-tubulin.', 'Uses: most nematodes, cysticercosis, echinococcus.', 'Watch for: teratogenicity.'],
  ],
  rm_pyrantel: [
    'Depolarising neuromuscular blocker of worms, sold for pinworm. Drug?',
    'Causes spastic paralysis of intestinal nematodes.',
    ['Uses: pinworm, hookworm, Ascaris.', 'Mechanism: nicotinic agonist in worms.', 'Poorly absorbed.'],
  ],
  rm_dec: [
    'Kills Loa loa and lymphatic filarial worms. Drug?',
    'An older antifilarial drug.',
    ['Uses: Loa loa, Wuchereria.', 'Watch for: reactions as microfilariae die.', 'Class: antifilarial.'],
  ],
  rm_permethrin: [
    'Cream for scabies and head lice that blocks arthropod sodium channels. Drug?',
    'Keeps nerve sodium channels open, paralysing the mite.',
    ['Uses: scabies, lice.', 'Target: Na channels.', 'Applied: topically.'],
  ],

  // ── Antivirals ────────────────────────────────────────────────────────
  rm_oseltamivir: [
    'Oral flu drug that blocks neuraminidase; best within 48 hours, also prophylaxis. Drug?',
    'Progeny virions cannot be released.',
    ['Target: neuraminidase.', 'Covers: influenza A and B.', 'Timing: within 48 hours.'],
  ],
  rm_baloxavir: [
    'One-dose flu pill that blocks cap-snatching by the viral polymerase. Drug?',
    'Inhibits the cap-dependent endonuclease.',
    ['Target: cap-dependent endonuclease.', 'Dosing: single dose.', 'Covers: influenza A and B.'],
  ],
  rm_remdesivir: [
    'IV ATP analogue for hospitalised COVID-19 that blocks RNA-dependent RNA polymerase. Drug?',
    'Escapes the coronavirus proofreading exonuclease.',
    ['Target: RNA-dependent RNA polymerase.', 'Use: COVID-19.', 'Form: prodrug.'],
  ],
  rm_acyclovir: [
    'HSV encephalitis drug activated by viral thymidine kinase; crystal nephropathy. Drug?',
    'A guanosine analogue that terminates viral DNA chains.',
    ['Activation: HSV/VZV thymidine kinase.', 'Watch for: crystalline nephropathy.', 'Resistance: thymidine kinase mutation.'],
  ],
  rm_ganciclovir: [
    'CMV drug activated by a CMV kinase; causes leukopenia and thrombocytopenia. Drug?',
    'Oral prodrug is valganciclovir.',
    ['Activation: CMV kinase (UL97).', 'Watch for: myelosuppression.', 'Use: CMV in transplant, AIDS.'],
  ],
  rm_foscarnet: [
    'Pyrophosphate analogue for ganciclovir-resistant CMV; seizures from low Ca and Mg. Drug?',
    'Needs no kinase activation.',
    ['Mechanism: pyrophosphate-site binding.', 'Watch for: nephrotoxicity, electrolyte loss.', 'Use: resistant CMV and HSV.'],
  ],
  rm_cidofovir: [
    'CMV retinitis drug given with probenecid and saline; needs no viral kinase. Drug?',
    'A nucleotide analogue with a long half-life.',
    ['Given with: probenecid.', 'Watch for: nephrotoxicity.', 'Dosing: weekly or every other week.'],
  ],
  rm_sofosbuvir: [
    'Hepatitis C chain terminator that inhibits NS5B polymerase. Drug?',
    'A nucleotide analogue in most HCV regimens.',
    ['Target: NS5B.', 'Mechanism: chain termination.', 'Partner: an NS5A inhibitor.'],
  ],
  rm_ledipasvir: [
    'Hepatitis C drug ending in -asvir that blocks the NS5A phosphoprotein. Drug?',
    'Stops replication complex assembly.',
    ['Target: NS5A.', 'Suffix: -asvir.', 'Partner: sofosbuvir.'],
  ],
  rm_glecaprevir: [
    'Hepatitis C drug ending in -previr that blocks the NS3/4A protease. Drug?',
    'The HCV polyprotein cannot be cut.',
    ['Target: NS3/4A protease.', 'Suffix: -previr.', 'Partner: pibrentasvir.'],
  ],
  rm_ribavirin: [
    'RSV and hepatitis C drug that blocks IMP dehydrogenase; haemolytic anaemia, teratogen. Drug?',
    'Guanine nucleotide synthesis falls.',
    ['Target: IMP dehydrogenase.', 'Watch for: haemolytic anaemia.', 'Severe teratogen.'],
  ],

  // ── HIV therapy ───────────────────────────────────────────────────────
  rm_zidovudine: [
    'NRTI given in labour to prevent vertical HIV transmission; causes macrocytic anaemia. Drug?',
    'A thymidine analogue without a 3\'-OH group.',
    ['Class: NRTI.', 'Watch for: myelosuppression.', 'Use: perinatal prophylaxis.'],
  ],
  rm_abacavir: [
    'NRTI contraindicated in HLA-B*5701 carriers because of hypersensitivity. Drug?',
    'Genetic screening comes first.',
    ['Screen: HLA-B*5701.', 'Risk: hypersensitivity.', 'Class: NRTI.'],
  ],
  rm_tenofovir: [
    'Nucleotide RT inhibitor for HIV, hepatitis B and PrEP; nephrotoxic. Drug?',
    'Already phosphorylated, unlike other NRTIs.',
    ['Uses: HIV, HBV, PrEP.', 'Watch for: nephrotoxicity, bone loss.', 'Partner in PrEP: emtricitabine.'],
  ],
  rm_efavirenz: [
    'NNRTI with vivid dreams and CNS effects; inactive against HIV-2. Drug?',
    'Binds reverse transcriptase away from the active site.',
    ['Class: NNRTI.', 'Watch for: CNS effects, rash, hepatotoxicity.', 'No phosphorylation needed.'],
  ],
  rm_dolutegravir: [
    'HIV integrase inhibitor in first-line ART; weight gain and raised CK. Drug?',
    'Stops viral DNA joining the host genome.',
    ['Target: integrase.', 'Suffix: -tegravir.', 'Watch for: weight gain, raised CK.'],
  ],
  rm_ritonavir: [
    'Protease inhibitor used at low dose only to boost others via CYP3A4 inhibition. Drug?',
    'Class effects: hyperglycaemia, dyslipidaemia, lipodystrophy.',
    ['Role: pharmacologic booster.', 'Mechanism: CYP3A4 inhibition.', 'Avoid with: rifampin.'],
  ],
  rm_enfuvirtide: [
    'Injected HIV fusion inhibitor that binds gp41; injection site nodules. Drug?',
    'Used for multidrug-resistant HIV.',
    ['Target: gp41.', 'Watch for: injection site reactions.', 'Not active against: HIV-2.'],
  ],
  rm_maraviroc: [
    'Entry inhibitor that binds host CCR5; needs a tropism test first. Drug?',
    'gp120 cannot dock on the co-receptor.',
    ['Target: CCR5.', 'Blocks: gp120 docking.', 'Requires: R5-tropic virus.'],
  ],
};

export const PHARM_MICRO = fromBank(RM_BY_ID, cases, {});
