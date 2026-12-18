/**
 * HY Diseases Rapid · Microbiology: one short vignette per HY Diseases
 * Microbiology case (hyd/micro), with that case's look-alikes as the
 * distractors (see ../fromBank.js). Topics follow First Aid's
 * microbiology chapter; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { MICRO_BY_ID, MICRO_CHAPTERS } from '../../micro/microCases.js';
import { fromBank } from '../fromBank.js';

const cases = {
  // ── Gram-positive ─────────────────────────────────────────────────────
  mb_tss: [
    'Retained tampon, then fever, low BP and a sunburn-like rash; palms peel a week later.',
    'A superantigen switches on huge numbers of T cells at once.',
    ['TSST-1 binds MHC II and the TCR outside the antigen groove.', 'The cytokine storm (IL-1, IL-2, IFN-γ, TNF-α) causes shock.', 'Desquamation of palms and soles follows 1–2 weeks later.'],
  ],
  mb_ssss: [
    'Toddler with tender red skin that slides off with light rubbing; the mouth is spared.',
    'A staph toxin cuts desmoglein-1 high in the epidermis.',
    ['Exfoliative toxin splits the stratum granulosum.', 'Nikolsky sign is positive; mucosa is spared.', 'TEN splits deeper and involves the mucosa.'],
  ],
  mb_s_epi: [
    'Loose hip prosthesis; coagulase-negative cocci in clusters, novobiocin-sensitive, making slime.',
    'Skin flora that sticks to plastic and metal by a biofilm.',
    ['Coagulase-negative staph; novobiocin-sensitive.', 'Biofilm on catheters, valves and prosthetic joints.', 'Often a blood culture contaminant.'],
  ],
  mb_s_sapro: [
    'Young sexually active woman with cystitis; coagulase-negative staph, novobiocin-resistant.',
    'The second most common cause of UTI in young women.',
    ['Coagulase-negative, novobiocin-resistant staph.', 'Causes uncomplicated UTI in sexually active women.', 'E coli remains the most common UTI cause.'],
  ],
  mb_scarlet: [
    'Child with strep throat, sandpaper rash, red bumpy tongue and a pale ring around the mouth.',
    'Erythrogenic exotoxin from group A strep causes the rash.',
    ['Pyrogenic exotoxin of S pyogenes.', 'Strawberry tongue and circumoral pallor.', 'The rash spares the face and later desquamates.'],
  ],
  mb_rheumatic: [
    'Weeks after untreated pharyngitis: migrating arthritis, new MR murmur and ring-shaped rash.',
    'Antibodies to M protein cross-react with heart and joint tissue.',
    ['Molecular mimicry: anti-M protein antibodies.', 'Follows pharyngitis, never skin infection.', 'Aschoff bodies and Anitschkow cells in the heart.'],
  ],
  mb_pneumococcus: [
    'Elderly man, rusty sputum, lobar consolidation; lancet diplococci, optochin-sensitive.',
    'Its polysaccharide capsule is the main virulence factor.',
    ['Most common cause of community-acquired pneumonia.', 'Optochin-sensitive, bile-soluble, α-haemolytic.', 'Asplenic patients are at high risk.'],
  ],
  mb_viridans: [
    'Weeks after dental work, damaged mitral valve, low fever; α-haemolytic, optochin-resistant.',
    'Mouth strep make dextrans that stick to fibrin-platelet clumps on scarred valves.',
    ['Viridans strep: α-haemolytic, optochin-resistant.', 'Subacute endocarditis on previously damaged valves.', 'Dextran binds fibrin-platelet aggregates.'],
  ],
  mb_s_gallolyticus: [
    'Endocarditis with group D strep that grows in bile but not 6.5% salt; anaemia and bowel change.',
    'This organism points to a hidden colon cancer.',
    ['Group D, non-enterococcal (no growth in 6.5% NaCl).', 'Linked to colorectal cancer: do a colonoscopy.', 'Formerly S bovis.'],
  ],
  mb_gbs: [
    'Septic newborn at 24 h; mother GBS-positive without antibiotics; bacitracin-resistant cocci.',
    'Colonised mothers pass it to babies during birth.',
    ['Group B strep: bacitracin-resistant, CAMP-positive.', 'Screen at 35–37 weeks; give intrapartum penicillin.', 'Neonatal sepsis, pneumonia and meningitis.'],
  ],
  mb_anthrax: [
    'Wool worker with a painless black-centred ulcer; large rods in chains with a protein capsule.',
    'Its capsule is made of D-glutamate, not sugar.',
    ['B anthracis: spore-forming gram-positive rod.', 'Oedema toxin raises cAMP; lethal toxin is a protease.', 'Inhaled form: haemorrhagic mediastinitis.'],
  ],
  mb_b_cereus: [
    'Vomiting 2 hours after reheated fried rice; better in a day.',
    'Spores survive cooking and make a heat-stable emetic toxin.',
    ['Preformed cereulide causes rapid vomiting.', 'Diarrhoeal form follows later from a different toxin.', 'Classic source: reheated rice.'],
  ],
  mb_cdiff: [
    'Watery diarrhoea after clindamycin; yellow-white plaques on the colon wall.',
    'Antibiotics wipe out normal flora so toxin-making bacteria take over.',
    ['Toxins A and B damage the colon lining.', 'Pseudomembranous colitis; diagnose by stool toxin/PCR.', 'Treat with oral vancomycin or fidaxomicin.'],
  ],
  mb_tetanus: [
    'Rusty nail wound a week ago; jaw stiffness, fixed grin, back-arching spasms.',
    'A toxin blocks the release of inhibitory transmitters from Renshaw cells.',
    ['Tetanospasmin cleaves SNAREs, blocking GABA and glycine.', 'Spastic paralysis, trismus, risus sardonicus.', 'Treat with immunoglobulin, vaccine and wound care.'],
  ],
  mb_botulism: [
    'Baby given honey: constipation, weak cry, droopy eyelids and descending floppiness.',
    'Spores grow in the infant gut and make toxin there.',
    ['Toxin blocks ACh release at the neuromuscular junction.', 'Flaccid descending paralysis.', 'Adults usually ingest preformed toxin.'],
  ],
  mb_perfringens: [
    'Dirty farm wound: severe pain, dark blisters and crackling skin; large gram-positive rods.',
    'Its alpha toxin is a lecithinase that destroys cell membranes.',
    ['Alpha toxin (lecithinase) causes myonecrosis.', 'Gas in tissue gives crepitus.', 'Also causes late-onset food poisoning.'],
  ],
  mb_diphtheria: [
    'Unvaccinated child: grey throat membrane that bleeds when scraped, bull neck.',
    'Its toxin ADP-ribosylates EF-2 and halts protein synthesis.',
    ['Toxin gene carried by a β-prophage.', 'Metachromatic granules; grows on tellurite agar.', 'Risks myocarditis and arrhythmias.'],
  ],
  mb_listeria: [
    'Pregnant woman ate soft cheese; baby has meningitis; rods with tumbling motility.',
    'It moves cell to cell on actin rockets, hiding from antibodies.',
    ['Grows in the cold; found in deli meat and soft cheese.', 'Neonatal, elderly and immunocompromised meningitis.', 'Treat with ampicillin.'],
  ],
  mb_nocardia: [
    'Transplant patient with lung cavity and brain abscess; weakly acid-fast branching rods.',
    'An aerobic soil organism that hits the immunocompromised.',
    ['Branching filaments, weakly acid-fast, aerobic.', 'Lung disease spreading to the brain.', 'Treat with sulfonamides (TMP-SMX).'],
  ],
  mb_actinomyces: [
    'After a tooth extraction: hard jaw swelling with sinus tracts draining sulfur granules.',
    'Normal mouth flora that spreads through tissue planes.',
    ['Anaerobic branching rods, not acid-fast.', 'Yellow sulfur granules in pus.', 'Treat with penicillin.'],
  ],

  // ── Gram-negative ─────────────────────────────────────────────────────
  mb_meningococcemia: [
    'Dorm student with meningitis, purpura, shock and bleeding into both adrenals.',
    'Endotoxin (LOS) triggers DIC and adrenal haemorrhage.',
    ['Gram-negative diplococci that ferment maltose.', 'Waterhouse-Friderichsen syndrome.', 'Rifampin or ciprofloxacin for close contacts.'],
  ],
  mb_gonorrhea: [
    'Young woman with migrating joint pain, tenosynovitis, hand pustules, then a hot knee.',
    'Spread from an untreated genital infection to the blood and joints.',
    ['Gram-negative diplococci, glucose fermenter only.', 'Triad: tenosynovitis, dermatitis, polyarthralgia.', 'Antigenic variation of pili prevents immunity.'],
  ],
  mb_epiglottitis: [
    'Unvaccinated 4-year-old drooling, leaning forward, muffled voice; thumb sign on X-ray.',
    'A capsule type b organism the Hib vaccine now prevents.',
    ['H influenzae type b; capsule is the virulence factor.', 'Airway emergency: do not examine the throat.', 'Thumb sign on lateral neck film.'],
  ],
  mb_pertussis: [
    'Unvaccinated child: a week of cold, then coughing fits ending in a gasp; high lymphocytes.',
    'Its toxin raises cAMP by blocking Gi.',
    ['Catarrhal, paroxysmal and convalescent stages.', 'Toxin inhibits Gi, causing lymphocytosis.', 'Treat with a macrolide.'],
  ],
  mb_legionella: [
    'Smoker after a hotel stay: pneumonia, diarrhoea, confusion, low sodium; urine antigen positive.',
    'Spread by water aerosols, never person to person.',
    ['Grows on charcoal yeast extract with iron and cysteine.', 'Hyponatraemia and GI symptoms.', 'Treat with a macrolide or fluoroquinolone.'],
  ],
  mb_pseudomonas: [
    'Elderly diabetic with severe ear pain spreading to the skull base; grape-smelling discharge.',
    'An aerobic, oxidase-positive rod with blue-green pigment.',
    ['Malignant otitis externa in diabetics.', 'Also burns, CF lungs and hot tubs.', 'Pyocyanin pigment; exotoxin A inactivates EF-2.'],
  ],
  mb_typhoid: [
    'After South Asia: stepwise fever, slow pulse, constipation, rose spots on the abdomen.',
    'It hides in macrophages and can persist in the gallbladder.',
    ['Salmonella typhi: Vi capsule, H2S-positive.', 'Rose spots; relative bradycardia.', 'Carriers keep it in the gallbladder.'],
  ],
  mb_shigella: [
    'Day-care outbreak of bloody mucoid diarrhoea; non-motile, no H2S.',
    'Very few organisms invade M cells and spread cell to cell.',
    ['Tiny infectious dose.', 'Non-motile, non-lactose fermenter, H2S-negative.', 'Shiga toxin inactivates the 60S ribosome.'],
  ],
  mb_ehec: [
    'Child ate undercooked burgers: bloody diarrhoea, then low platelets and kidney failure.',
    'Shiga-like toxin damages renal endothelium.',
    ['O157:H7 does not ferment sorbitol.', 'Haemolytic uraemic syndrome.', 'Antibiotics may worsen the risk of HUS.'],
  ],
  mb_etec: [
    'Tourist in Mexico with watery, non-bloody diarrhoea and no fever.',
    'Heat-labile and heat-stable toxins raise cAMP and cGMP.',
    ['Travellers diarrhoea; no invasion.', 'LT raises cAMP; ST raises cGMP.', 'Spread by contaminated food and water.'],
  ],
  mb_klebsiella: [
    'Alcoholic found unconscious: right lower lobe pneumonia with currant-jelly sputum.',
    'A big capsule and aspiration risk make this pneumonia.',
    ['Mucoid, lactose-fermenting, encapsulated rod.', 'Abscesses in alcoholics and diabetics.', 'Also causes UTIs and nosocomial infection.'],
  ],
  mb_campylobacter: [
    'Bloody diarrhoea after undercooked chicken; weeks later ascending leg weakness.',
    'Antibodies against it cross-react with peripheral nerve.',
    ['Comma-shaped, grows at 42 °C.', 'Common trigger of Guillain-Barré.', 'Also linked to reactive arthritis.'],
  ],
  mb_cholera: [
    'After floodwater: massive painless rice-water diarrhoea; comma rods, oxidase-positive.',
    'Its toxin locks Gs on, so cAMP stays high.',
    ['Toxin ADP-ribosylates Gs: chloride secretion.', 'Grows on alkaline media.', 'Treat with oral rehydration.'],
  ],
  mb_v_vulnificus: [
    'Man with cirrhosis ate raw oysters: shock and big blood-filled leg blisters.',
    'Iron overload and liver disease let it spread to the blood.',
    ['Curved gram-negative rod from warm seawater.', 'Bullous cellulitis and sepsis.', 'Raw shellfish or wounds in seawater.'],
  ],
  mb_h_pylori: [
    'Duodenal ulcer pain relieved by food; positive urea breath test.',
    'Its urease makes ammonia that shields it from acid.',
    ['Urease-positive curved rod.', 'Risk of gastric cancer and MALT lymphoma.', 'Triple therapy: PPI, clarithromycin, amoxicillin.'],
  ],
  mb_yersinia: [
    'Child with RLQ pain after unpasteurised milk and pork; normal appendix, big mesenteric nodes.',
    'Mesenteric adenitis mimics appendicitis.',
    ['Pseudoappendicitis.', 'Grows in the cold; from pork and milk.', 'Can trigger reactive arthritis.'],
  ],
  mb_proteus: [
    'Recurrent UTIs, staghorn stone, urine pH 8.5; swarming motility on agar.',
    'Urease raises urine pH, so struvite precipitates.',
    ['Urease-positive: struvite (ammonium magnesium phosphate).', 'Swarming motility.', 'Staghorn calculi.'],
  ],
  mb_gardnerella: [
    'Thin grey fishy discharge, worse after sex, no itching; clue cells.',
    'Anaerobes overgrow when lactobacilli fall.',
    ['Positive whiff test with KOH.', 'Clue cells; pH > 4.5.', 'Treat with metronidazole.'],
  ],

  // ── Mycobacteria, spirochaetes & zoonoses ────────────────────────────
  mb_tb: [
    'Immigrant with months of night sweats, weight loss, haemoptysis and an upper lobe cavity.',
    'Cell-mediated immunity walls it off; it reactivates when immunity falls.',
    ['Acid-fast rods; cord factor and sulfatides.', 'Reactivation favours the apices.', 'Caseating granulomas.'],
  ],
  mb_leprosy: [
    'Armadillo handler with numb pale skin patches and thick nerves at the elbow.',
    'It cannot be cultured and prefers cool parts of the body.',
    ['Tuberculoid: Th1, few bacilli.', 'Lepromatous: Th2, many bacilli.', 'Treat with dapsone and rifampin.'],
  ],
  mb_lyme: [
    'Connecticut hiker with an expanding bull\'s-eye rash, then facial palsy and heart block.',
    'A spirochaete spread by Ixodes ticks.',
    ['Erythema migrans is the early sign.', 'Bilateral facial palsy and AV block later.', 'Treat with doxycycline.'],
  ],
  mb_syphilis: [
    'Healed painless genital ulcer; now palm and sole rash and moist anal plaques.',
    'A spirochaete seen only on dark-field microscopy.',
    ['Condylomata lata are infectious.', 'VDRL screens; FTA-ABS confirms.', 'Treat with penicillin G.'],
  ],
  mb_leptospirosis: [
    'After rafting in Hawaii: fever, muscle pain, red eyes, then jaundice and kidney failure.',
    'A spirochaete passed in animal urine into water.',
    ['Conjunctival suffusion.', 'Weil disease: jaundice, renal failure, bleeding.', 'Spread by rat urine in water.'],
  ],
  mb_rmsf: [
    'Fever and headache after a tick bite; rash from wrists and ankles inward, palms and soles.',
    'A rickettsia that infects endothelium and causes vasculitis.',
    ['Rash starts on the extremities and spreads inward.', 'Common in the south-eastern US.', 'Doxycycline, even in children.'],
  ],
  mb_q_fever: [
    'Sheep farmer at lambing: pneumonia and hepatitis, no rash, no tick.',
    'A spore-like organism inhaled from birth products.',
    ['Coxiella burnetii; no arthropod vector.', 'Pneumonia and granulomatous hepatitis.', 'Chronic form: culture-negative endocarditis.'],
  ],
  mb_cat_scratch: [
    'Child with a new kitten: papule on the arm, then a tender axillary node.',
    'Bartonella causes stellate necrotising granulomas in the node.',
    ['Bartonella henselae.', 'Regional lymphadenopathy after a scratch.', 'In AIDS: bacillary angiomatosis.'],
  ],
  mb_brucella: [
    'Drinks raw goat milk: fevers that wax and wane for weeks, joint pain, big liver and spleen.',
    'It survives inside macrophages and forms granulomas.',
    ['Undulant fever.', 'From unpasteurised dairy.', 'Treat with doxycycline plus rifampin.'],
  ],
  mb_tularemia: [
    'Hunter who skinned rabbits: finger ulcer and large tender axillary nodes.',
    'A highly infectious coccobacillus from rabbits and ticks.',
    ['Francisella tularensis.', 'Ulceroglandular form after handling rabbits.', 'Treat with an aminoglycoside.'],
  ],
  mb_pasteurella: [
    'Hours after a cat bite: fast-spreading red, hot swelling; gram-negative coccobacilli.',
    'Mouth flora of cats and dogs.',
    ['Cellulitis within hours of a bite.', 'Can cause osteomyelitis.', 'Treat with amoxicillin-clavulanate.'],
  ],
  mb_lgv: [
    'Brief painless genital ulcer, then painful groin nodes that break open and drain.',
    'An obligate intracellular serovar (L1–L3) that invades lymphatics.',
    ['Chlamydia trachomatis L1–L3.', 'Buboes; can cause proctitis and strictures.', 'Treat with doxycycline.'],
  ],
  mb_mycoplasma: [
    'Army recruit walking about with weeks of dry cough; X-ray worse than he looks; cold agglutinins.',
    'It has no cell wall, so beta-lactams do not work.',
    ['Atypical walking pneumonia.', 'Cold agglutinins (IgM) cause haemolysis.', 'Cholesterol in its membrane; treat with a macrolide.'],
  ],

  // ── Viruses & prions ──────────────────────────────────────────────────
  mb_hsv1: [
    'Fever, odd behaviour, smelling odours, then a seizure; MRI shows temporal lobe bleeding.',
    'This virus prefers the temporal lobes.',
    ['Most common cause of sporadic encephalitis.', 'CSF PCR confirms.', 'Start acyclovir at once.'],
  ],
  mb_hsv2: [
    'Painful penile vesicles that ulcerate, fever, tender nodes; multinucleated cells on scraping.',
    'It stays latent in sacral ganglia and recurs.',
    ['Tzanck smear: multinucleated giant cells.', 'Latency in sacral ganglia.', 'Treat with acyclovir or valacyclovir.'],
  ],
  mb_shingles: [
    'Elderly man: burning pain, then a band of blisters on one side of the chest.',
    'Old chickenpox virus reactivates from a dorsal root ganglion.',
    ['Dermatomal vesicular rash.', 'Post-herpetic neuralgia is common.', 'Vaccine for older adults.'],
  ],
  mb_ebv: [
    'Teen with exudative sore throat, posterior nodes and big spleen; rash after amoxicillin.',
    'This virus infects B cells through CD21.',
    ['Monospot test (heterophile antibodies).', 'Atypical lymphocytes are reactive CD8 T cells.', 'Avoid contact sports: splenic rupture.'],
  ],
  mb_cmv: [
    'AIDS, CD4 30: floaters and yellow-white retinal patches with bleeding.',
    'Owl\'s eye nuclear inclusions show the virus.',
    ['Retinitis when CD4 < 50.', 'Owl\'s eye inclusions.', 'Treat with ganciclovir.'],
  ],
  mb_kaposi: [
    'Untreated HIV: purple-brown plaques on legs and palate; spindle cells in slits.',
    'A herpesvirus drives an endothelial tumour.',
    ['HHV-8.', 'Spindle cells with slit-like vessels.', 'Treat by restoring immunity with antiretrovirals.'],
  ],
  mb_roseola: [
    'Infant with 3 days of high fever and a febrile seizure; rash appears as the fever breaks.',
    'A herpesvirus of infancy.',
    ['HHV-6 (sometimes HHV-7).', 'Rash starts on the trunk.', 'Febrile seizures are common.'],
  ],
  mb_parvo: [
    'Slapped cheeks, then a lacy limb rash; classmate with sickle cell has aplastic crisis.',
    'It infects red cell precursors.',
    ['B19 is a ssDNA virus.', 'Aplastic crisis in haemolytic anaemias.', 'Hydrops fetalis in pregnancy.'],
  ],
  mb_hfmd: [
    'Day-care toddler with mild fever, mouth ulcers and oval blisters on palms and soles.',
    'A picornavirus spread by the faecal-oral route.',
    ['Coxsackie A virus.', 'Vesicles on palms, soles and mouth.', 'Usually mild and self-limited.'],
  ],
  mb_rotavirus: [
    'Unvaccinated infant at day care in winter: vomiting and profuse watery diarrhoea.',
    'A segmented double-stranded RNA virus.',
    ['Top cause of severe infant diarrhoea.', 'Wheel-shaped capsid; dsRNA.', 'Live oral vaccine.'],
  ],
  mb_norovirus: [
    'Cruise ship outbreak of sudden vomiting and diarrhoea, gone in 1–3 days.',
    'A tiny dose spreads it fast in closed groups.',
    ['Calicivirus, ssRNA, no envelope.', 'Most common adult viral gastroenteritis.', 'Resists alcohol hand gel.'],
  ],
  mb_influenza: [
    'Winter: sudden fever, aches and dry cough; a week later S aureus pneumonia.',
    'Segmented RNA lets it reassort and cause pandemics.',
    ['Hemagglutinin binds; neuraminidase releases.', 'Shift = reassortment; drift = mutation.', 'Secondary bacterial pneumonia is common.'],
  ],
  mb_measles: [
    'Unvaccinated child: cough, coryza, red eyes, white spots inside cheeks, then a downward rash.',
    'A paramyxovirus; vitamin A cuts its severity.',
    ['Koplik spots come before the rash.', 'Complications: pneumonia, encephalitis, SSPE.', 'Give vitamin A.'],
  ],
  mb_mumps: [
    'Unvaccinated teen with swelling in front of both ears, then a painful testis.',
    'A paramyxovirus that targets glands.',
    ['Parotitis, orchitis, aseptic meningitis.', 'Orchitis can reduce fertility.', 'Prevented by MMR.'],
  ],
  mb_rubella: [
    'Baby with cataracts, deafness, PDA and blueberry muffin spots; mother had a mild rash.',
    'A togavirus that harms the fetus in the first trimester.',
    ['Classic triad: cataracts, deafness, PDA.', 'Mother has postauricular nodes.', 'Prevented by MMR before pregnancy.'],
  ],
  mb_rsv: [
    'Infant in winter: runny nose, then wheeze, fast breathing and poor feeding.',
    'Its fusion protein forms multinucleated syncytia.',
    ['Most common cause of bronchiolitis.', 'F protein drives syncytia.', 'Palivizumab protects high-risk infants.'],
  ],
  mb_croup: [
    'Toddler with a barking cough and stridor at night; steeple sign on X-ray.',
    'A parainfluenza virus narrows the subglottic airway.',
    ['Parainfluenza virus.', 'Steeple sign.', 'Treat with dexamethasone, racemic epinephrine if severe.'],
  ],
  mb_rabies: [
    'A month after a bat in the bedroom: agitation, painful throat spasms on drinking, paralysis.',
    'The virus climbs nerves to the brain.',
    ['Negri bodies in neurons.', 'Travels retrograde via dynein.', 'Post-exposure vaccine plus immunoglobulin.'],
  ],
  mb_yellow_fever: [
    'Unvaccinated traveller to South America: fever, slow pulse, jaundice and black vomit.',
    'A mosquito-borne flavivirus that kills hepatocytes.',
    ['Spread by Aedes mosquitoes.', 'Councilman bodies in the liver.', 'Live vaccine for travellers.'],
  ],
  mb_zika: [
    'Mother had rash, red eyes and joint pain in Brazil early in pregnancy; baby has microcephaly.',
    'A mosquito-borne flavivirus that infects fetal neural progenitors.',
    ['Spread by Aedes and sexually.', 'Microcephaly and brain calcifications.', 'Mother has a mild rash illness.'],
  ],
  mb_ebola: [
    'Health worker back from West Africa: fever, vomiting, then bleeding from IV sites and shock.',
    'A thread-like RNA virus spread by body fluids.',
    ['Filovirus.', 'Haemorrhagic fever with high mortality.', 'Strict contact isolation.'],
  ],
  mb_hep_a: [
    'Jaundice weeks after raw shellfish; full recovery; IgM positive.',
    'A faecal-oral picornavirus with no chronic carriers.',
    ['Acute only.', 'Spread by food and water.', 'Vaccine available.'],
  ],
  mb_hep_b: [
    'Person who injects drugs, jaundice and joint pain; HBsAg, HBeAg and anti-HBc IgM positive.',
    'A partly double-stranded DNA virus that uses reverse transcriptase.',
    ['HBeAg means high infectivity.', 'Anti-HBc IgM means acute infection.', 'Risk of cirrhosis and HCC.'],
  ],
  mb_hep_c: [
    'Past drug injection, fatigue and high ALT, plus purpura from cryoglobulins.',
    'An RNA virus that usually becomes chronic.',
    ['Most cases turn chronic.', 'Mixed cryoglobulinaemia.', 'Cured with direct-acting antivirals.'],
  ],
  mb_hep_d: [
    'Known chronic hepatitis B suddenly flares; a defective virus needs HBsAg.',
    'It borrows the HBsAg coat to enter cells.',
    ['Needs HBV to replicate.', 'Superinfection is worse than coinfection.', 'HBV vaccine also protects against it.'],
  ],
  mb_hep_e: [
    'Pregnant woman after monsoon floods: jaundice racing to liver failure.',
    'A waterborne hepatitis that is deadly in pregnancy.',
    ['Faecal-oral spread.', 'High mortality in pregnant women.', 'Usually acute, no carriers.'],
  ],
  mb_pml: [
    'AIDS, CD4 40: weakness and visual loss, no fever; non-enhancing white matter lesions.',
    'A polyomavirus destroys oligodendrocytes.',
    ['JC virus reactivation.', 'Demyelination without enhancement.', 'Also with natalizumab.'],
  ],
  mb_cjd: [
    'Dementia worsening over weeks with startle jerks; periodic sharp waves on EEG.',
    'A misfolded protein converts normal protein to its form.',
    ['Prion: PrPc becomes β-sheet PrPsc.', 'Spongiform change, no inflammation.', 'Resists standard sterilisation.'],
  ],

  // ── Fungi ─────────────────────────────────────────────────────────────
  mb_histoplasma: [
    'Ohio man cleaned out a bat cave: hilar nodes; tiny yeasts inside macrophages.',
    'Spores from bird and bat droppings in the Mississippi and Ohio valleys.',
    ['Small yeasts inside macrophages.', 'Can mimic TB.', 'Disseminates in AIDS.'],
  ],
  mb_blasto: [
    'Wisconsin woodsman with pneumonia and warty face lesions; broad-based budding yeast.',
    'A dimorphic fungus that spreads to skin and bone.',
    ['Thick wall, single broad-based bud.', 'Great Lakes and Ohio/Mississippi areas.', 'Skin and bone spread.'],
  ],
  mb_cocci: [
    'After a dust storm in Arizona: cough and tender shin nodules; spherules with endospores.',
    'Arthroconidia in desert soil are inhaled.',
    ['Spherules filled with endospores.', 'Erythema nodosum ("desert bumps").', 'South-western US.'],
  ],
  mb_paracocci: [
    'Brazilian farm worker with cough and mouth ulcers; yeast with many buds like a ship wheel.',
    'A Latin American dimorphic fungus.',
    ['Captain\'s wheel budding.', 'Latin America.', 'Lungs and mouth.'],
  ],
  mb_candida: [
    'Diabetic after antibiotics: itching and cottage-cheese discharge; pseudohyphae on KOH.',
    'Antibiotics remove lactobacilli, so yeast overgrows.',
    ['Normal vaginal pH.', 'Pseudohyphae and budding yeast.', 'Treat with an azole.'],
  ],
  mb_aspergillus: [
    'Neutropenic after chemo: fever, haemoptysis, lung nodule with halo; acute-angle septate hyphae.',
    'A mould that invades blood vessels.',
    ['Septate hyphae at 45°.', 'Halo sign on CT.', 'Treat with voriconazole.'],
  ],
  mb_cryptococcus: [
    'AIDS, CD4 40: weeks of headache, very high opening pressure; India ink shows capsule.',
    'A heavily encapsulated yeast found in pigeon droppings.',
    ['India ink and capsular antigen.', 'Soap-bubble lesions in the brain.', 'Amphotericin B plus flucytosine.'],
  ],
  mb_mucor: [
    'DKA with a black dead patch on the palate; ribbon hyphae branching at right angles.',
    'A mould that thrives on high glucose and ketones.',
    ['Broad non-septate hyphae at 90°.', 'Rhinocerebral spread.', 'Surgery plus amphotericin B.'],
  ],
  mb_pcp: [
    'HIV, CD4 120: dry cough, low O2 on walking, ground-glass both lungs; silver stain discs.',
    'A fungus that causes pneumonia when CD4 falls below 200.',
    ['Pneumocystis jirovecii.', 'Prophylaxis when CD4 < 200.', 'Treat with TMP-SMX (steroids if hypoxic).'],
  ],
  mb_sporothrix: [
    'Rose thorn prick, then a chain of nodules up the forearm; cigar-shaped yeast.',
    'A dimorphic fungus that spreads up the lymphatics.',
    ['Rose gardener disease.', 'Ascending lymphangitis.', 'Treat with itraconazole.'],
  ],

  // ── Parasites ─────────────────────────────────────────────────────────
  mb_giardia: [
    'Camper drank stream water: foul greasy floating stools and gas, no blood.',
    'A flagellate coats the gut and blocks fat absorption.',
    ['Pear-shaped trophozoites with two nuclei.', 'Steatorrhoea.', 'Treat with metronidazole.'],
  ],
  mb_entamoeba: [
    'Bloody diarrhoea in Mexico, then RUQ pain; a liver lesion drains brown anchovy paste fluid.',
    'Trophozoites eat red cells and cause flask ulcers.',
    ['Flask-shaped colon ulcers.', 'Liver abscess with anchovy paste.', 'Metronidazole, then iodoquinol or paromomycin.'],
  ],
  mb_cryptosporidium: [
    'AIDS, CD4 60: weeks of severe watery diarrhoea; small acid-fast oocysts in stool.',
    'Oocysts resist chlorine in water.',
    ['Acid-fast oocysts.', 'Mild in healthy hosts, severe in AIDS.', 'Nitazoxanide in healthy hosts.'],
  ],
  mb_toxoplasma: [
    'AIDS, CD4 70, owns cats: seizure and several ring-enhancing basal ganglia lesions.',
    'A protozoan from cat faeces or undercooked meat.',
    ['Ring-enhancing lesions in AIDS.', 'Prophylaxis when CD4 < 100.', 'Pyrimethamine plus sulfadiazine.'],
  ],
  mb_chagas: [
    'Rural Bolivian with dilated heart and megaoesophagus; eyelid swelled after a bug bite.',
    'A trypanosome spread by kissing bugs.',
    ['Trypanosoma cruzi.', 'Romaña sign.', 'Treat with benznidazole or nifurtimox.'],
  ],
  mb_sleeping: [
    'Tsetse fly bite in Africa: recurring fevers, posterior neck nodes, then daytime sleepiness.',
    'A trypanosome that keeps changing its surface coat.',
    ['Trypanosoma brucei.', 'Winterbottom sign.', 'Suramin early; melarsoprol in CNS disease.'],
  ],
  mb_falciparum: [
    'After Africa without prophylaxis: fever, anaemia, seizures; many small rings, banana shapes.',
    'Infected red cells stick to vessel walls in the brain.',
    ['Cerebral malaria.', 'Banana-shaped gametocytes.', 'Irregular fever pattern.'],
  ],
  mb_vivax: [
    'Treated after India, then fever every 48 hours months later; big red cells with stippling.',
    'Dormant liver forms cause relapse.',
    ['Hypnozoites in the liver.', 'Add primaquine (check G6PD).', 'Tertian fever.'],
  ],
  mb_babesia: [
    'Asplenic man in Massachusetts: fever and dark urine; Maltese cross in red cells.',
    'A tick-borne red cell parasite.',
    ['Same Ixodes tick as Lyme.', 'Haemolytic anaemia.', 'Atovaquone plus azithromycin.'],
  ],
  mb_leish: [
    'Sandfly bites in India: fever, huge spleen, dark skin and pancytopenia.',
    'Amastigotes live inside macrophages.',
    ['Kala-azar.', 'Amastigotes in macrophages.', 'Treat with amphotericin B.'],
  ],
  mb_trichomonas: [
    'Frothy yellow-green foul discharge, strawberry cervix; motile pear-shaped flagellates.',
    'A sexually spread flagellate.',
    ['pH > 4.5.', 'Motile trophozoites on wet mount.', 'Treat both partners with metronidazole.'],
  ],
  mb_enterobius: [
    'Child itching at the anus at night; tape test shows eggs.',
    'Females lay eggs on the perianal skin at night.',
    ['Scotch tape test.', 'Spreads in households.', 'Albendazole or pyrantel.'],
  ],
  mb_ascaris: [
    'Tropical child had cough and lung eosinophils, then bowel obstruction from a long worm.',
    'Eggs are swallowed; larvae migrate through the lungs.',
    ['Löffler syndrome during lung migration.', 'Knobby-coated eggs.', 'Treat with albendazole.'],
  ],
  mb_strongyloides: [
    'Walked barefoot in Jamaica, now on steroids: sepsis, diarrhoea and larvae in sputum.',
    'Autoinfection lets it multiply massively when immunity falls.',
    ['Larvae penetrate skin.', 'Hyperinfection with steroids.', 'Treat with ivermectin.'],
  ],
  mb_trichinella: [
    'After wild boar sausage: fever, swollen eyelids, muscle pain, high eosinophils and CK.',
    'Larvae encyst in striated muscle.',
    ['Periorbital oedema and myositis.', 'Eosinophilia.', 'Undercooked pork or game.'],
  ],
  mb_onchocerca: [
    'Lives near fast rivers in West Africa: itchy thick skin, nodules and failing vision.',
    'Black flies carry a worm that reaches the eye.',
    ['River blindness.', 'Simulium black fly.', 'Treat with ivermectin.'],
  ],
  mb_filariasis: [
    'Years of mosquito bites in India: massive swelling of one leg and the scrotum.',
    'Adult worms block the lymphatics.',
    ['Wuchereria bancrofti.', 'Elephantiasis.', 'Treat with diethylcarbamazine.'],
  ],
  mb_cysticercosis: [
    'Young man from rural Mexico with new seizures; brain cysts with a dot, some calcified.',
    'Swallowed pork tapeworm eggs hatch and lodge in the brain.',
    ['Taenia solium eggs.', 'Common cause of adult-onset seizures worldwide.', 'Treat with albendazole.'],
  ],
  mb_diphyllo: [
    'Loves raw freshwater fish: macrocytic anaemia and numb feet; operculated eggs in stool.',
    'The worm takes up the host\'s vitamin B12.',
    ['B12 deficiency.', 'Raw freshwater fish.', 'Treat with praziquantel.'],
  ],
  mb_echinococcus: [
    'Sheep farmer with dogs: liver cyst with eggshell calcification and daughter cysts.',
    'Spilling the cyst can cause anaphylaxis.',
    ['Echinococcus granulosus.', 'Hydatid cyst.', 'Albendazole and careful surgery.'],
  ],
  mb_schisto: [
    'Swam in the Nile: painless haematuria for years; spined eggs; later bladder cancer.',
    'Eggs lodge in the bladder wall and cause chronic inflammation.',
    ['S haematobium.', 'Squamous cell carcinoma of the bladder.', 'Treat with praziquantel.'],
  ],
  mb_clonorchis: [
    'Eats raw freshwater fish in China: pigment gallstones, later bile duct cancer.',
    'A liver fluke lives in the bile ducts.',
    ['Cholangiocarcinoma risk.', 'Pigmented stones.', 'Treat with praziquantel.'],
  ],
  mb_scabies: [
    'Nursing home outbreak of night-time itching; wavy lines between the fingers.',
    'A mite burrows into the skin.',
    ['Sarcoptes scabiei.', 'Burrows on hands and wrists.', 'Permethrin; treat contacts.'],
  ],
};

// Shorter answer labels where the full-bank name carries a long tag.
const labels = {
  mb_tss: 'Toxic shock syndrome',
  mb_ssss: 'Scalded skin syndrome',
  mb_s_epi: 'S epidermidis infection',
  mb_s_sapro: 'S saprophyticus UTI',
  mb_viridans: 'Viridans strep endocarditis',
  mb_s_gallolyticus: 'S gallolyticus endocarditis',
  mb_gbs: 'Group B strep sepsis',
  mb_b_cereus: 'B cereus food poisoning',
  mb_cdiff: 'C difficile colitis',
  mb_perfringens: 'Gas gangrene',
  mb_meningococcemia: 'Meningococcaemia',
  mb_gonorrhea: 'Disseminated gonorrhoea',
  mb_pertussis: 'Pertussis',
  mb_legionella: 'Legionnaires disease',
  mb_pseudomonas: 'Malignant otitis externa',
  mb_ehec: 'EHEC (O157:H7)',
  mb_etec: 'ETEC',
  mb_klebsiella: 'Klebsiella pneumonia',
  mb_campylobacter: 'Campylobacter enteritis',
  mb_v_vulnificus: 'Vibrio vulnificus',
  mb_h_pylori: 'H pylori infection',
  mb_yersinia: 'Yersinia enterocolitis',
  mb_proteus: 'Proteus UTI',
  mb_gardnerella: 'Bacterial vaginosis',
  mb_tb: 'Reactivation TB',
  mb_leprosy: 'Leprosy',
  mb_pasteurella: 'Pasteurella cellulitis',
  mb_mycoplasma: 'Mycoplasma pneumonia',
  mb_hsv1: 'HSV-1 encephalitis',
  mb_hsv2: 'Genital herpes',
  mb_shingles: 'Shingles',
  mb_ebv: 'Mononucleosis (EBV)',
  mb_kaposi: 'Kaposi sarcoma',
  mb_roseola: 'Roseola',
  mb_parvo: 'Parvovirus B19',
  mb_hfmd: 'Hand, foot and mouth',
  mb_rotavirus: 'Rotavirus',
  mb_norovirus: 'Norovirus',
  mb_measles: 'Measles',
  mb_rubella: 'Congenital rubella',
  mb_rsv: 'RSV bronchiolitis',
  mb_croup: 'Croup',
  mb_zika: 'Congenital Zika',
  mb_ebola: 'Ebola',
  mb_hep_d: 'Hepatitis D',
  mb_hep_e: 'Hepatitis E',
  mb_pml: 'PML',
  mb_cjd: 'Creutzfeldt-Jakob disease',
  mb_cryptococcus: 'Cryptococcal meningitis',
  mb_pcp: 'Pneumocystis pneumonia',
  mb_entamoeba: 'Amoebic liver abscess',
  mb_toxoplasma: 'Cerebral toxoplasmosis',
  mb_sleeping: 'Sleeping sickness',
  mb_falciparum: 'Falciparum malaria',
  mb_vivax: 'Vivax malaria',
  mb_leish: 'Visceral leishmaniasis',
  mb_enterobius: 'Pinworm',
  mb_strongyloides: 'Strongyloidiasis',
  mb_onchocerca: 'River blindness',
  mb_filariasis: 'Lymphatic filariasis',
  mb_cysticercosis: 'Neurocysticercosis',
  mb_diphyllo: 'Fish tapeworm',
  mb_echinococcus: 'Hydatid cyst',
  mb_schisto: 'Schistosomiasis',
};

export const micro = {
  id: 'micro', name: 'Microbiology', icon: '🦠', chapters: MICRO_CHAPTERS,
  items: fromBank(MICRO_BY_ID, cases, labels),
};
