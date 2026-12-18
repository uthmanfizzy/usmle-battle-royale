/**
 * HY Pathology Rapid · Microbiology: one line per HY Pathology
 * Microbiology mechanism (hyd/patho/micro), with that card's look-alikes
 * as the distractors (see ../fromBank.js). Topics follow First Aid's
 * microbiology chapter; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { PM_BY_ID, PM_CHAPTERS } from '../../patho/micro/index.js';
import { fromBank } from '../fromBank.js';

export { PM_CHAPTERS };

const cases = {
  // ── Cell wall, stains & growth ────────────────────────────────────────
  pm_mycolic: [
    'Rods invisible on Gram stain stay pink after an acid-alcohol wash and take weeks to grow. Why?',
    'Mycolic acids hold carbol fuchsin and slow growth.',
    ['Acid-fast: Mycobacteria, Nocardia (weakly), Cryptosporidium.', 'Mycolic acids resist Gram staining.', 'Auramine-rhodamine is a sensitive screen.'],
  ],
  pm_no_wall: [
    'Cough fails amoxicillin; organism has no Gram stain and grows only on cholesterol-rich agar. Why?',
    'With no peptidoglycan, beta-lactams have no target.',
    ['Mycoplasma has no cell wall.', 'Sterols stabilise its membrane (Eaton agar).', 'Use macrolides, doxycycline or fluoroquinolones.'],
  ],
  pm_muramic: [
    'Urethritis organism grows in no agar, forms cell inclusions, has a wall, yet beta-lactams fail. Why?',
    'Its wall lacks classic peptidoglycan.',
    ['Chlamydia has reduced muramic acid.', 'Obligate intracellular; no own ATP.', 'Treat with doxycycline or azithromycin.'],
  ],
  pm_thin_spiro: [
    'Chancre fluid shows nothing on Gram stain but moving corkscrews on dark-field. Why?',
    'Treponemes are below the resolving power of light microscopy.',
    ['Treponema and Leptospira are too thin for Gram stain.', 'Use dark-field or fluorescent antibody.', 'Borrelia is big enough for Giemsa.'],
  ],
  pm_factor_vx: [
    'Otitis coccobacilli grow on chocolate agar or as satellites beside S aureus. Growth need?',
    'Heated blood releases NAD+ and hematin.',
    ['H influenzae needs factors V and X.', 'S aureus haemolysis supplies factor V.', 'Satellite growth on blood agar.'],
  ],
  pm_cysteine_iron: [
    'Pneumonia with low sodium; rods on silver stain grow only on charcoal yeast agar. Growth need?',
    'Legionella needs cysteine and iron.',
    ['BCYE agar with iron and cysteine.', 'Urine antigen test.', 'Water aerosols; no person-to-person spread.'],
  ],
  pm_anaerobe: [
    'Foul lung abscess with gas; organisms die in air and ignore gentamicin. Why?',
    'They cannot detoxify oxygen radicals.',
    ['Anaerobes lack catalase and/or superoxide dismutase.', 'Aminoglycosides need O2 to enter.', 'Normal gut and mouth flora.'],
  ],
  pm_spore: [
    'Soil bacteria survive boiled instruments; only 121 °C steam for 15 min kills them. Why?',
    'A dormant, heat-resistant resting form.',
    ['Bacillus and Clostridium form spores.', 'Dipicolinic acid core resists heat.', 'Autoclave, peroxide or iodine to kill.'],
  ],
  pm_cardiolipin: [
    'Woman with lupus has a positive RPR but negative FTA-ABS and no ulcer. Why?',
    'Nontreponemal tests detect a lipid antigen, not the treponeme.',
    ['VDRL/RPR are sensitive but nonspecific.', 'False positives: pregnancy, viruses, lupus, leprosy.', 'FTA-ABS stays positive for life.'],
  ],

  // ── Capsules & immune evasion ─────────────────────────────────────────
  pm_capsule: [
    'Unvaccinated man without a spleen dies of pneumococcal sepsis; mucoid colonies. Key factor?',
    'The capsule keeps phagocytes away until opsonised.',
    ['Spleen clears opsonised encapsulated organisms.', 'Asplenics need pneumococcal, Hib, meningococcal vaccines.', 'No capsule, no pneumococcal virulence.'],
  ],
  pm_conjugate: [
    'Infant ignores a pure polysaccharide vaccine but responds when it is joined to toxoid. Why?',
    'The protein lets B cells get T-cell help.',
    ['Polysaccharides are T-independent.', 'Conjugates give IgG and memory.', 'Hib, PCV, meningococcal vaccines.'],
  ],
  pm_protein_a: [
    'S aureus evades opsonisation though IgG coats it in the wrong orientation. Mechanism?',
    'IgG is bound by its tail, so phagocytes cannot grip it.',
    ['Protein A binds the Fc of IgG.', 'Blocks complement and phagocytosis.', 'Unique to S aureus.'],
  ],
  pm_iga_protease: [
    'Pneumococcus, Hib and Neisseria stick to mucosa after leaving secretory antibody in pieces. How?',
    'Cutting IgA lets them colonise.',
    ['IgA protease: S pneumoniae, Hib, Neisseria.', 'Same trio are naturally competent.', 'IgA guards mucosal surfaces.'],
  ],
  pm_antigenic_var: [
    'Sex worker gets gonorrhoea five times; antibodies never protect, and no vaccine works. Why?',
    'It keeps changing the antigens on its pili.',
    ['Pilin genes recombine into the expression site.', 'Re-infection is common.', 'Meningococcus, unlike gonococcus, has a vaccine.'],
  ],
  pm_biofilm: [
    'Coagulase-negative staph bacteraemia persists on vancomycin until the catheter is pulled. Why?',
    'A slime matrix shields bacteria on the device.',
    ['S epidermidis: device infections.', 'Viridans strep: plaque and valves.', 'Pseudomonas: CF lungs.'],
  ],
  pm_coagulase: [
    'Boil of cocci that clot rabbit plasma; antibiotics penetrate it poorly. Mechanism?',
    'Fibrin around the bacteria hides them and forms an abscess.',
    ['Coagulase-positive = S aureus.', 'Abscesses need drainage.', 'Separates S aureus from S epidermidis.'],
  ],
  pm_pvl: [
    'Healthy teen with recurrent boils, then cavitating pneumonia from community MRSA. Toxin action?',
    'Pores in neutrophils cause tissue necrosis.',
    ['Panton-Valentine leukocidin.', 'Typical of community MRSA.', 'Necrotising skin and lung infection.'],
  ],
  pm_urease: [
    'Recurrent UTIs, staghorn stone, urine pH 8.5. What bacterial activity made the stone?',
    'Ammonia from urea alkalinises urine.',
    ['Struvite = magnesium ammonium phosphate.', 'Proteus is the classic cause.', 'H pylori uses urease against acid.'],
  ],
  pm_catalase_cgd: [
    'Boy with no oxidative burst gets S aureus, Aspergillus and Serratia but not strep. Why?',
    'These microbes destroy their own hydrogen peroxide.',
    ['CGD: NADPH oxidase deficiency.', 'Catalase-positive organisms cause infection.', 'Abnormal dihydrorhodamine test.'],
  ],
  pm_m_protein: [
    'Weeks after untreated strep throat, new mitral murmur and Aschoff bodies. Mechanism?',
    'Anti-strep antibodies attack heart tissue by mimicry.',
    ['M protein resembles cardiac myosin.', 'Type II hypersensitivity.', 'Follows pharyngitis only.'],
  ],
  pm_gbs_mimicry: [
    'Weeks after chicken-related bloody diarrhoea, weakness rises from the legs, reflexes gone. Mechanism?',
    'Antibodies to bacterial sugars hit nerve.',
    ['Campylobacter precedes Guillain-Barré.', 'Lipooligosaccharide resembles gangliosides.', 'Also triggers reactive arthritis.'],
  ],

  // ── Living inside cells ───────────────────────────────────────────────
  pm_actin_rocket: [
    'Rods from soft cheese escape the phagosome and spread cell to cell, never meeting antibody. How?',
    'Host actin is polymerised to push them along.',
    ['Listeria: actin rocket tails.', 'Listeriolysin escapes the phagosome.', 'Treat with ampicillin.'],
  ],
  pm_sulfatide: [
    'TB bacilli survive in macrophage phagosomes that never acquire lysosomal enzymes. Why?',
    'Phagosome-lysosome fusion is blocked.',
    ['Sulfatides block fusion.', 'Cord factor builds granulomas.', 'IFN-γ activates macrophages to kill.'],
  ],
  pm_cord_factor: [
    'Virulent TB grows in rope-like strands and triggers TNF-α and caseation. What drives this?',
    'A wall glycolipid activates macrophages.',
    ['Cord factor = trehalose dimycolate.', 'Serpentine cords in culture.', 'Drives granuloma formation.'],
  ],
  pm_tnf_granuloma: [
    'Crohn patient with an old calcified hilar node gets cavitary TB 3 months into infliximab. Why?',
    'Granulomas fall apart without TNF-α.',
    ['TNF-α keeps latent TB contained.', 'Screen with PPD or IGRA first.', 'Reactivation favours the apices.'],
  ],
  pm_lepro_th2: [
    'Leprosy with a lion-like face, skin full of bacilli, negative skin test. Immune pattern?',
    'Without Th1 help, bacilli multiply freely.',
    ['Lepromatous = Th2, many bacilli.', 'Tuberculoid = Th1, few bacilli.', 'Dapsone, rifampin, clofazimine.'],
  ],
  pm_chlamydia_cycle: [
    'Small dense particles enter by endocytosis, become larger dividing forms, then re-form. Cycle?',
    'Two forms: one infects, one divides.',
    ['Elementary body is infectious.', 'Reticulate body replicates.', 'Depends on host ATP.'],
  ],
  pm_m_cell: [
    'A few hundred rods cause dysentery after entering via cells over Peyer patches. Entry route?',
    'Specialised antigen-sampling cells are the doorway.',
    ['Shigella and Salmonella enter via M cells.', 'Shigella spreads cell to cell.', 'S typhi spreads in the blood.'],
  ],
  pm_rickettsia_endo: [
    'Tick bite, rash from wrists and ankles inward incl. palms; leaky small vessels. Mechanism?',
    'The organism lives in endothelium and causes vasculitis.',
    ['Rickettsia rickettsii.', 'Obligate intracellular.', 'Doxycycline, even in children.'],
  ],

  // ── Toxins that kill cells or block nerves ───────────────────────────
  pm_ef2: [
    'Unvaccinated child with grey tonsil membrane, then heart block. What does the toxin do?',
    'It halts translation in every cell it enters.',
    ['ADP-ribosylates EF-2.', 'Same as Pseudomonas exotoxin A.', 'Gene on a beta-prophage.'],
  ],
  pm_shiga_60s: [
    'Burger, bloody diarrhoea, then schistocytes, low platelets and kidney failure. Toxin action?',
    'It disables the large ribosomal subunit.',
    ['Removes adenine from 60S rRNA.', 'EHEC O157:H7 causes HUS.', 'EHEC does not invade.'],
  ],
  pm_snare_renshaw: [
    'Puncture wound, then lockjaw, fixed grin and arching spasms. What does the toxin block?',
    'Spinal inhibitory neurons go silent.',
    ['Tetanospasmin cleaves SNAREs.', 'Blocks GABA and glycine release.', 'Retrograde transport to the cord.'],
  ],
  pm_snare_nmj: [
    'After home-canned beans: diplopia, dysphagia, descending weakness, normal sensation. Mechanism?',
    'No ACh is released at the motor end plate.',
    ['Botulinum toxin cleaves SNAREs.', 'Descending flaccid paralysis.', 'Adults eat preformed toxin.'],
  ],
  pm_infant_spores: [
    'Baby fed honey: constipation, then floppy with a weak cry; organism in stool. Mechanism?',
    'Toxin is made inside the infant gut.',
    ['Spores germinate in an immature gut.', 'Avoid honey under 1 year.', 'Treat with botulism immunoglobulin.'],
  ],
  pm_lecithinase: [
    'Dirty crush wound with crepitus; double zone of haemolysis on blood agar. Toxin action?',
    'Phospholipase C destroys membranes.',
    ['C perfringens alpha toxin.', 'Gas gangrene and haemolysis.', 'Spontaneous form: C septicum.'],
  ],
  pm_slo: [
    'Joint pain and murmur after strep throat; a titre confirms recent infection. Antibody target?',
    'Its antibody is a marker of recent infection.',
    ['ASO titre (or anti-DNase B).', 'Pore-forming, oxygen-labile.', 'Not the cause of carditis.'],
  ],
  pm_exfoliative: [
    'Toddler with tender skin peeling in sheets; lips and mouth spared. Toxin action?',
    'It cuts the glue between upper epidermal cells.',
    ['Cleaves desmoglein-1.', 'Nikolsky sign positive.', 'TEN is deeper with mucosal involvement.'],
  ],

  // ── Toxins that hijack signalling ─────────────────────────────────────
  pm_gs: [
    'After floodwater: litres of rice-water stool, no invasion; cAMP stays high in gut cells. Mechanism?',
    'The stimulatory G protein cannot switch off.',
    ['Cholera toxin ADP-ribosylates Gs.', 'CFTR secretes chloride.', 'Treat with oral rehydration.'],
  ],
  pm_gi: [
    'Unvaccinated child with whooping cough and lymphocytes of 40,000. Toxin action?',
    'The brake on adenylate cyclase is removed.',
    ['Pertussis toxin ADP-ribosylates Gi.', 'Causes lymphocytosis.', 'Treat with a macrolide.'],
  ],
  pm_cgmp: [
    'Traveller with watery diarrhoea; toxin survives boiling and acts on a brush-border enzyme. Action?',
    'A different cyclic nucleotide rises.',
    ['ETEC heat-stable toxin.', 'Activates guanylate cyclase C.', 'Heat-labile toxin raises cAMP instead.'],
  ],
  pm_edema_factor: [
    'Wool sorter with a black eschar and big surrounding oedema. What does that toxin part do?',
    'The toxin itself makes cAMP.',
    ['Anthrax oedema factor = adenylate cyclase.', 'Protective antigen gives entry.', 'Poly-D-glutamate capsule.'],
  ],
  pm_lethal_factor: [
    'Inhaled anthrax: shock, wide mediastinum, macrophages die by apoptosis. Toxin action?',
    'A protease cuts the MAP kinase pathway.',
    ['Lethal factor cleaves MAPKK.', 'Inhalational anthrax: mediastinitis.', 'Prophylaxis: cipro or doxycycline.'],
  ],
  pm_superantigen: [
    'Tampon user with fever, low BP and sunburn rash; a fifth of all T cells fire at once. Mechanism?',
    'MHC II and TCR are linked outside the antigen groove.',
    ['TSST-1 and strep erythrogenic toxin.', 'IL-1, IL-2, IFN-γ, TNF-α storm.', 'Palms and soles peel later.'],
  ],
  pm_preformed: [
    'Violent vomiting 3 h after custard pastries; reheating would not have helped. Mechanism?',
    'The toxin was already in the food and resists heat.',
    ['S aureus enterotoxin, onset 2–6 h.', 'B cereus cereulide in rice is similar.', 'Recovery within a day.'],
  ],
  pm_lps: [
    'E coli pyelonephritis with shock and oozing IV sites; the culprit survives 100 °C. Mechanism?',
    'Lipid A switches on macrophages and clotting.',
    ['Endotoxin acts via TLR4/CD14.', 'TNF-α, IL-1, IL-6 and nitric oxide.', 'Tissue factor causes DIC.'],
  ],
  pm_jh: [
    'Fever, chills and aches hours after penicillin for secondary syphilis; no rash. Mechanism?',
    'Dying spirochaetes release antigens.',
    ['Jarisch-Herxheimer reaction.', 'Syphilis, Lyme, leptospirosis.', 'Not an allergy; keep treating.'],
  ],

  // ── Gene transfer ─────────────────────────────────────────────────────
  pm_transformation: [
    'Dead capsulated pneumococci make live ones capsulated; DNase stops it. Mechanism?',
    'Competent bacteria take up free DNA.',
    ['S pneumoniae, Hib, Neisseria.', 'DNase destroys naked DNA.', 'Followed by recombination.'],
  ],
  pm_conjugation: [
    'Resistance spreads between E coli only on contact; a cell-blocking filter stops it. Mechanism?',
    'A plasmid crosses through a sex pilus.',
    ['F+ to F- transfer of a plasmid.', 'Hfr also moves some chromosome.', 'Spreads resistance between gram-negatives.'],
  ],
  pm_gen_transduction: [
    'A phage that bursts its host carries a random Salmonella gene to another strain. Mechanism?',
    'The phage packages host DNA by mistake.',
    ['Generalised transduction.', 'Random fragments are moved.', 'Specialised = excision error.'],
  ],
  pm_lysogeny: [
    'Only diphtheria strains carrying a virus in their chromosome cause disease. Mechanism?',
    'The prophage brings the toxin gene.',
    ['Lysogenic conversion.', 'Strep erythrogenic, botulinum, cholera, diphtheria, Shiga.', 'Faulty excision = specialised transduction.'],
  ],
  pm_transposon: [
    'Enterococcal vanA turns up in S aureus after a DNA segment jumped onto a plasmid. Mechanism?',
    'A mobile segment inserts into new DNA.',
    ['Transposons need no sequence similarity.', 'They build multi-resistance plasmids.', 'Tn1546 carries vanA.'],
  ],

  // ── Antibiotic resistance ─────────────────────────────────────────────
  pm_beta_lactamase: [
    'Otitis fails amoxicillin but clears once clavulanic acid is added. Resistance mechanism?',
    'An enzyme destroys the drug; clavulanate blocks it.',
    ['Hydrolysis of the beta-lactam ring.', 'Inhibitors: clavulanate, sulbactam, tazobactam.', 'Nafcillin has a bulky side chain.'],
  ],
  pm_mecA: [
    'Staph resists nafcillin and cephalosporins except ceftaroline; inhibitors do not help. Why?',
    'Its transpeptidase ignores beta-lactams.',
    ['mecA encodes PBP2a.', 'Carried on SCCmec.', 'Vancomycin, daptomycin, linezolid, ceftaroline.'],
  ],
  pm_dala_dlac: [
    'E faecium bacteraemia persists on vancomycin; precursors end in a new molecule. Mechanism?',
    'Vancomycin can no longer grip the precursor.',
    ['D-Ala-D-Ala becomes D-Ala-D-Lac.', 'vanA and vanB genes.', 'Linezolid or daptomycin.'],
  ],
  pm_aminoglyc_modify: [
    'Pseudomonas resists gentamicin and tobramycin but not amikacin. Mechanism?',
    'Enzymes chemically alter the drug.',
    ['Acetylation, phosphorylation, adenylation.', 'Amikacin resists many of these enzymes.', 'Usually plasmid-encoded.'],
  ],
  pm_efflux: [
    'Doxycycline enters the bacterium normally but its level inside stays low. Mechanism?',
    'A membrane pump removes it.',
    ['Main tetracycline resistance.', 'Usually plasmid-encoded.', 'Also seen with quinolones.'],
  ],
  pm_rRNA_methyl: [
    'Strep throat fails azithromycin; the strain modifies its own 23S rRNA. Mechanism?',
    'The drug-binding site is changed.',
    ['erm methylase on 23S rRNA.', 'Can cross to clindamycin.', 'Linezolid: point mutation instead.'],
  ],
  pm_katG: [
    'TB grows on isoniazid but not rifampin; the drug sits unchanged inside it. Mechanism?',
    'The prodrug is never switched on.',
    ['KatG (catalase-peroxidase) activates INH.', 'katG mutations cause resistance.', 'Rifampin: RNA polymerase mutation.'],
  ],
  pm_carbapenemase: [
    'Klebsiella resists meropenem and every beta-lactam; plasmid spreads to E coli. Mechanism?',
    'An enzyme that destroys even carbapenems.',
    ['KPC in Klebsiella.', 'Plasmid-borne.', 'Salvage: polymyxins or ceftazidime-avibactam.'],
  ],

  // ── Viral genomes & genetics ──────────────────────────────────────────
  pm_reassortment: [
    'New flu A subtype with bird and human gene segments causes a pandemic. Mechanism?',
    'Whole segments mix in a co-infected cell.',
    ['Antigenic shift.', 'Needs a segmented genome.', 'Bunya-, orthomyxo-, arena-, reoviruses.'],
  ],
  pm_drift: [
    'Same H3N2 subtype re-infects him a year later; vaccine changes yearly. Mechanism?',
    'Point mutations slowly alter hemagglutinin.',
    ['Antigenic drift.', 'Seasonal epidemics.', 'RNA polymerase lacks proofreading.'],
  ],
  pm_complementation: [
    'Chronic HBV flares; a defective RNA virus uses HBsAg as its envelope. Mechanism?',
    'One virus supplies a protein the other lacks.',
    ['Hepatitis D needs HBV.', 'HBV vaccine prevents HDV.', 'Superinfection is worse than coinfection.'],
  ],
  pm_phenotypic_mixing: [
    'Virus A genome in virus B coat infects B targets; its offspring have A coats again. Mechanism?',
    'A borrowed coat for one generation.',
    ['Coat decides tropism.', 'No genes exchanged.', 'Called a pseudovirion.'],
  ],
  pm_positive_infectious: [
    'Purified polio RNA makes new virus in cells; purified measles RNA does nothing. Why polio?',
    'Its genome works directly as mRNA.',
    ['Positive-sense ssRNA is infectious.', 'Picorna-, flavi-, toga-, corona-, calici-, hepe-, retro-.', 'Negative-sense needs packaged polymerase.'],
  ],
  pm_negative_polymerase: [
    'Rabies, measles and flu RNA alone is not infectious, so each virion brings an enzyme. Which?',
    'They carry an RNA-dependent RNA polymerase.',
    ['Negative-sense ssRNA viruses.', 'Arena, bunya, paramyxo, orthomyxo, filo, rhabdo.', 'Reoviruses (dsRNA) too.'],
  ],
  pm_nuclear_envelope: [
    'Enveloped DNA virus in genital vesicles does not take its coat from the plasma membrane. Source?',
    'It buds through the nuclear membrane.',
    ['Herpesviruses.', 'Tzanck: multinucleated giant cells.', 'Poxviruses replicate in the cytoplasm.'],
  ],
  pm_hbv_rt: [
    'Chronic hepatitis B responds to lamivudine; its DNA makes an RNA copy, then DNA again. How?',
    'A DNA virus that uses reverse transcription.',
    ['Partly dsDNA, circular.', 'Pregenomic RNA is reverse-transcribed.', 'Tenofovir and lamivudine work.'],
  ],

  // ── Viruses versus host cells ─────────────────────────────────────────
  pm_latency_ganglia: [
    'Chickenpox at 6; at 75 a painful band of vesicles on one side of the chest. Mechanism?',
    'The virus slept in a dorsal root ganglion.',
    ['VZV: dorsal root or trigeminal ganglia.', 'HSV-1 trigeminal; HSV-2 sacral.', 'Reactivates as immunity falls.'],
  ],
  pm_hpv_e6e7: [
    'Persistent HPV 16 leads to cervical cancer with viral DNA integrated. How does it transform?',
    'Two viral proteins remove tumour suppressors.',
    ['E6 degrades p53.', 'E7 inactivates Rb.', '16 and 18 cancer; 6 and 11 warts.'],
  ],
  pm_ebv_cd21: [
    'Mono virus infects one lymphocyte type via the C3d receptor; linked to Burkitt. Entry?',
    'It binds complement receptor 2 on B cells.',
    ['EBV uses CD21.', 'Monospot detects heterophile antibodies.', 'Burkitt, nasopharyngeal carcinoma, PTLD.'],
  ],
  pm_atypical_cd8: [
    'Mono smear shows big lymphocytes with scalloped cytoplasm that are CD8-positive. What are they?',
    'The immune response, not the infected cells.',
    ['Reactive cytotoxic T cells.', 'They kill EBV-infected B cells.', 'Cause node and spleen enlargement.'],
  ],
  pm_hiv_ccr5: [
    'Man stays HIV-negative despite exposure; homozygous 32-bp chemokine receptor deletion. Why?',
    'gp120 needs a co-receptor after CD4.',
    ['CCR5 early, CXCR4 late.', 'gp41 mediates fusion.', 'Maraviroc blocks CCR5.'],
  ],
  pm_rabies_retro: [
    'Bat bite on the face causes encephalitis sooner than one on the foot. Why?',
    'The virus climbs axons to the brain.',
    ['Retrograde transport via dynein.', 'Negri bodies.', 'Vaccine plus immunoglobulin after exposure.'],
  ],
  pm_rsv_fusion: [
    'Infant bronchiolitis virus fuses airway cells into giants; an antibody prevents it. Target?',
    'A viral protein that fuses membranes.',
    ['RSV F protein.', 'Palivizumab or nirsevimab.', 'Most common cause of bronchiolitis.'],
  ],
  pm_parvo_p: [
    'Sickle cell boy with retics near zero; sister has slapped cheeks. How does the virus cause it?',
    'It kills red cell precursors.',
    ['Parvovirus B19 enters via P antigen.', 'Aplastic crisis.', 'Hydrops fetalis in pregnancy.'],
  ],
  pm_prion: [
    'Dementia over weeks, startle jerks, holes without inflammation; agent has no nucleic acid. Mechanism?',
    'A misfolded protein templates more misfolding.',
    ['PrPc becomes beta-sheet PrPsc.', 'Spongiform encephalopathy.', 'Resists standard autoclaving.'],
  ],
  pm_jc_oligo: [
    'MS patient on natalizumab: non-enhancing white matter lesions, swollen glial nuclei. Mechanism?',
    'A polyomavirus kills myelin-making cells.',
    ['JC virus causes PML.', 'AIDS, natalizumab, rituximab.', 'BK virus targets the kidney.'],
  ],
  pm_hbv_ctl: [
    'In hepatitis B, liver damage is worst when immunity is strong; virus is not cytopathic. Mechanism?',
    'T cells kill infected hepatocytes.',
    ['CD8 cytotoxic T cells.', 'Newborns become chronic carriers.', 'Strong responses clear the virus.'],
  ],

  // ── Fungi & protozoa ──────────────────────────────────────────────────
  pm_dimorphism: [
    'Bat cave fungus is a mould at 25 °C but yeast inside macrophages at 37 °C. Why?',
    'Mould in the cold, yeast in the heat.',
    ['Histoplasma, Blastomyces, Paracoccidioides, Sporothrix.', 'Coccidioides makes spherules.', 'Inhaled spores.'],
  ],
  pm_mucor_iron: [
    'DKA with black palate necrosis and ribbon hyphae; deferoxamine raises risk. Why?',
    'Acidosis and chelators give the mould iron.',
    ['Mucor and Rhizopus.', 'Broad non-septate hyphae at 90°.', 'Debride; amphotericin or isavuconazole.'],
  ],
  pm_flora_loss: [
    'A week into amoxicillin: itching and white discharge, pH 4, pseudohyphae. Mechanism?',
    'Lactobacilli no longer keep yeast in check.',
    ['Candida is normal flora.', 'Same principle as C difficile colitis.', 'Treat with an azole.'],
  ],
  pm_cytoadherence: [
    'Ghana traveller with seizures; smear shows only rings; brain capillaries full of knobbed cells. Mechanism?',
    'Infected cells stick to the endothelium.',
    ['PfEMP1 in knobs.', 'Sequestration hides mature forms.', 'Cerebral malaria.'],
  ],
  pm_hypnozoite: [
    'Malaria treated with chloroquine returns 8 months later with no new mosquito bite. Mechanism?',
    'Dormant liver forms wake up.',
    ['P vivax and P ovale.', 'Add primaquine or tafenoquine.', 'Check G6PD first.'],
  ],
  pm_duffy: [
    'One malaria species is almost absent in West Africa, where many lack a blood group antigen. Why?',
    'The parasite needs that antigen to enter red cells.',
    ['P vivax uses the Duffy antigen.', 'Prefers reticulocytes.', 'Schüffner stippling.'],
  ],
  pm_vsg: [
    'Tsetse fly bite: fevers in waves, each cleared by antibody before the next arises. Mechanism?',
    'It switches its coat to escape antibody.',
    ['Trypanosoma brucei VSG.', 'Winterbottom sign.', 'Suramin early; melarsoprol for CNS.'],
  ],
  pm_giardia_attach: [
    'CVID patient with greasy stools; biopsy shows flagellates on the villi and an intact mucosa. Mechanism?',
    'They block absorption without invading.',
    ['Giardia ventral disc.', 'Chronic in IgA deficiency.', 'Metronidazole or tinidazole.'],
  ],
  pm_leish_macro: [
    'Sandfly bites, huge spleen, pancytopenia; marrow full of tiny bodies with kinetoplasts. Mechanism?',
    'The parasite multiplies inside macrophages.',
    ['Leishmania amastigotes.', 'Kala-azar.', 'Amphotericin B.'],
  ],

  // ── Worms ─────────────────────────────────────────────────────────────
  pm_eosinophil: [
    'After bear meat: myalgia and puffy eyelids. Which host response attacks the larvae in tissue?',
    'Th2 cytokines drive IgE and eosinophils.',
    ['IL-4 for IgE, IL-5 for eosinophils.', 'Major basic protein kills worms.', 'Protozoa do not cause eosinophilia.'],
  ],
  pm_autoinfection: [
    'Left Jamaica 40 years ago; on steroids gets sepsis and larvae in sputum. Mechanism?',
    'Larvae reinfect the same host and multiply.',
    ['Strongyloides autoinfection.', 'Steroids or HTLV-1 cause hyperinfection.', 'Ivermectin; screen before steroids.'],
  ],
  pm_ascaris_lung: [
    'Tropical child with wheeze and shifting infiltrates, later passes a long worm. Lung mechanism?',
    'Larvae cross the lungs on the way to the gut.',
    ['Löffler syndrome.', 'Knobby eggs.', 'Albendazole.'],
  ],
  pm_b12_steal: [
    'Raw freshwater fish eater with macrocytic anaemia and numb feet; normal ileum. Mechanism?',
    'The worm takes the B12 first.',
    ['Diphyllobothrium latum.', 'Operculated eggs.', 'Praziquantel.'],
  ],
  pm_schisto_egg: [
    'Canal bather with varices, big spleen, normal liver tests; pipe-stem fibrosis. Mechanism?',
    'Eggs lodge in portal venules and provoke granulomas.',
    ['S mansoni: lateral spine.', 'Presinusoidal portal hypertension.', 'S haematobium: bladder SCC.'],
  ],
  pm_hydatid: [
    'Sheep farmer with dogs gets wheeze, hives and low BP while a liver cyst is aspirated. Mechanism?',
    'Spilled cyst fluid triggers IgE.',
    ['Echinococcus granulosus.', 'Daughter cysts, eggshell calcification.', 'Albendazole and careful surgery.'],
  ],
  pm_cysticerci: [
    'Vegetarian who never ate pork has brain cysts with a dot; her cook has a tapeworm. Mechanism?',
    'She swallowed eggs, not cysts in meat.',
    ['Taenia solium eggs give cysticercosis.', 'Pork cysts give gut tapeworm.', 'Albendazole.'],
  ],
};

// Shorter answer labels where the full-bank name is long.
const labels = {
  pm_mycolic: 'A waxy mycolic acid wall',
  pm_no_wall: 'No cell wall; sterols in membrane',
  pm_muramic: 'Too little muramic acid in the wall',
  pm_thin_spiro: 'Too thin to see on Gram stain',
  pm_anaerobe: 'No catalase or superoxide dismutase',
  pm_spore: 'Dipicolinic acid spore core',
  pm_cardiolipin: 'Antibodies to beef cardiolipin',
  pm_capsule: 'Antiphagocytic polysaccharide capsule',
  pm_conjugate: 'Capsule linked to a carrier protein',
  pm_protein_a: 'Protein binding the Fc of IgG',
  pm_iga_protease: 'An enzyme that cleaves IgA',
  pm_antigenic_var: 'Antigenic variation of pili',
  pm_biofilm: 'A slime biofilm on devices',
  pm_coagulase: 'Fibrin clot walling off an abscess',
  pm_pvl: 'Pore-forming leukocidin',
  pm_urease: 'Urease splitting urea into ammonia',
  pm_catalase_cgd: 'Catalase destroying H2O2',
  pm_m_protein: 'Anti-M protein cross-reacting with myosin',
  pm_gbs_mimicry: 'Antibodies cross-reacting with gangliosides',
  pm_actin_rocket: 'Actin rocket tails',
  pm_sulfatide: 'Blocked phagolysosome fusion',
  pm_cord_factor: 'Cord factor driving granulomas',
  pm_tnf_granuloma: 'Loss of TNF-α holding granulomas',
  pm_lepro_th2: 'Weak Th1, dominant Th2 response',
  pm_chlamydia_cycle: 'Elementary to reticulate body cycle',
  pm_m_cell: 'Entry through M cells',
  pm_rickettsia_endo: 'Endothelial infection with vasculitis',
  pm_ef2: 'ADP-ribosylation of EF-2',
  pm_shiga_60s: 'Cutting adenine from 60S rRNA',
  pm_snare_renshaw: 'Blocked GABA and glycine release',
  pm_snare_nmj: 'Blocked ACh release at the end plate',
  pm_infant_spores: 'Spores making toxin in the gut',
  pm_lecithinase: 'Phospholipase dissolving membranes',
  pm_slo: 'Pore-forming haemolysin (ASO)',
  pm_exfoliative: 'Cleaving desmoglein-1',
  pm_gs: 'Gs locked in the active state',
  pm_gi: 'Gi disabled so cAMP rises',
  pm_cgmp: 'Guanylate cyclase activation (cGMP)',
  pm_edema_factor: 'Toxin that is an adenylate cyclase',
  pm_lethal_factor: 'Protease cleaving MAP kinase kinases',
  pm_superantigen: 'MHC II cross-linked to TCR (superantigen)',
  pm_preformed: 'Preformed heat-stable enterotoxin',
  pm_lps: 'Lipid A acting via TLR4',
  pm_jh: 'Reaction to antigens of dying spirochaetes',
  pm_transformation: 'Uptake of naked DNA',
  pm_conjugation: 'Plasmid transfer through a sex pilus',
  pm_gen_transduction: 'Lytic phage packaging error',
  pm_lysogeny: 'Toxin gene on a prophage',
  pm_transposon: 'A jumping DNA transposon',
  pm_beta_lactamase: 'Beta-lactam ring hydrolysis',
  pm_mecA: 'Altered PBP (PBP2a)',
  pm_dala_dlac: 'D-Ala-D-Ala changed to D-Ala-D-Lac',
  pm_aminoglyc_modify: 'Drug-modifying transferases',
  pm_efflux: 'Efflux pumps',
  pm_rRNA_methyl: 'Methylated 23S rRNA',
  pm_katG: 'Loss of KatG activation',
  pm_carbapenemase: 'Carbapenemase',
  pm_reassortment: 'Reassortment of segments',
  pm_drift: 'Point mutations (drift)',
  pm_complementation: 'Complementation',
  pm_phenotypic_mixing: 'Phenotypic mixing',
  pm_positive_infectious: 'Positive-sense genome read as mRNA',
  pm_negative_polymerase: 'Packaged RNA-dependent RNA polymerase',
  pm_nuclear_envelope: 'Budding through the nuclear membrane',
  pm_hbv_rt: 'Reverse transcription of a DNA virus',
  pm_latency_ganglia: 'Latency in sensory ganglia',
  pm_hpv_e6e7: 'E6 and E7 inactivating p53 and Rb',
  pm_ebv_cd21: 'Entry into B cells via CD21',
  pm_atypical_cd8: 'Reactive CD8 T cells',
  pm_hiv_ccr5: 'gp120 binding CD4 then CCR5',
  pm_rabies_retro: 'Retrograde axonal transport',
  pm_rsv_fusion: 'F protein forming syncytia',
  pm_parvo_p: 'Killing RBC precursors via P antigen',
  pm_prion: 'PrPc refolded into beta-sheet PrPsc',
  pm_jc_oligo: 'Polyomavirus killing oligodendrocytes',
  pm_hbv_ctl: 'CD8 T cells killing hepatocytes',
  pm_dimorphism: 'Mould in cold, yeast in heat',
  pm_mucor_iron: 'Free iron in ketoacidosis',
  pm_flora_loss: 'Loss of competing normal flora',
  pm_cytoadherence: 'Infected RBCs sticking to vessels',
  pm_hypnozoite: 'Dormant liver hypnozoites',
  pm_duffy: 'Entry via the Duffy antigen',
  pm_vsg: 'Switching the surface glycoprotein coat',
  pm_giardia_attach: 'Brush-border attachment, no invasion',
  pm_leish_macro: 'Amastigotes inside macrophages',
  pm_eosinophil: 'Th2, IgE and eosinophil response',
  pm_autoinfection: 'Autoinfection by larvae',
  pm_ascaris_lung: 'Larval migration through the lungs',
  pm_b12_steal: 'Tapeworm absorbing B12',
  pm_schisto_egg: 'Granulomas around trapped eggs',
  pm_hydatid: 'Anaphylaxis to spilled cyst fluid',
  pm_cysticerci: 'Swallowed eggs encysting in tissue',
};

export const PATHO_MICRO = fromBank(PM_BY_ID, cases, labels);
