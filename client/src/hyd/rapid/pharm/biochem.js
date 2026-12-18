/**
 * HY Pharmacology Rapid · Biochemistry: one line per HY Pharmacology
 * Biochemistry drug (hyd/pharm/biochem), with that card's look-alikes as
 * the distractors (see ../fromBank.js). Topics follow First Aid's
 * biochemistry chapter; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { RB_BY_ID, RB_CHAPTERS } from '../../pharm/biochem/index.js';
import { fromBank } from '../fromBank.js';

export { RB_CHAPTERS };

const cases = {
  // ── Purine & pyrimidine drugs ─────────────────────────────────────────
  rb_leflunomide: [
    'RA drug that blocks dihydroorotate dehydrogenase; hepatotoxic and teratogenic with a long washout. Drug?',
    'It starves activated lymphocytes of pyrimidines.',
    ['Target: dihydroorotate dehydrogenase.', 'Uses: rheumatoid and psoriatic arthritis.', 'Watch for: liver injury, teratogenicity.'],
  ],
  rb_methotrexate: [
    'Weekly RA drug that blocks human DHFR; mouth ulcers and low WBC reversed by leucovorin. Drug?',
    'Without THF, cells cannot make thymidine or purines.',
    ['Target: human dihydrofolate reductase.', 'Rescue: leucovorin.', 'Also: ectopic pregnancy, many cancers.'],
  ],
  rb_trimethoprim: [
    'UTI antibiotic that blocks bacterial DHFR, paired with a sulfa drug; raises potassium. Drug?',
    'Sequential folate block with sulfamethoxazole kills bacteria.',
    ['Target: bacterial dihydrofolate reductase.', 'Blocks ENaC: hyperkalaemia.', 'Can cause megaloblastic anaemia.'],
  ],
  rb_pyrimethamine: [
    'Given with sulfadiazine and leucovorin for ring-enhancing brain lesions in AIDS. Drug?',
    'It blocks the parasite DHFR in toxoplasmosis.',
    ['Target: protozoal DHFR.', 'Use: toxoplasmosis.', 'Leucovorin protects the marrow.'],
  ],
  rb_fluorouracil: [
    'Colon cancer drug that binds thymidylate synthase with folate; leucovorin makes it STRONGER. Drug?',
    'Its metabolite locks thymidylate synthase, so dTMP runs out.',
    ['Target: thymidylate synthase.', 'Hand-foot syndrome.', 'Overdose antidote: uridine triacetate.'],
  ],
  rb_hydroxyurea: [
    'Sickle cell drug that raises HbF by blocking ribonucleotide reductase; raises MCV. Drug?',
    'It stops the supply of deoxyribonucleotides.',
    ['Target: ribonucleotide reductase.', 'Uses: sickle cell, CML, polycythaemia vera.', 'Watch for: myelosuppression.'],
  ],
  rb_mycophenolate: [
    'Transplant drug that blocks IMP dehydrogenase in lymphocytes; diarrhoea and CMV risk. Drug?',
    'Lymphocytes cannot make guanine nucleotides.',
    ['Target: IMP dehydrogenase.', 'Uses: transplant, lupus nephritis.', 'Not nephrotoxic.'],
  ],
  rb_ribavirin: [
    'Guanosine analog for hepatitis C and RSV that causes haemolytic anaemia and birth defects. Drug?',
    'It blocks IMP dehydrogenase and lowers GTP for viral RNA.',
    ['Target: IMP dehydrogenase.', 'Uses: hepatitis C, RSV.', 'Contraception for both partners.'],
  ],
  rb_mercaptopurine: [
    'Thiopurine for ALL maintenance; test TPMT first and cut the dose with allopurinol. Drug?',
    'A purine analog that blocks de novo purine synthesis.',
    ['Metabolised by xanthine oxidase and TPMT.', 'Uses: ALL, IBD.', 'Toxicity: myelosuppression.'],
  ],
  rb_azathioprine: [
    'Prodrug of 6-MP for autoimmune disease; pancytopenia after gout prophylaxis is started. Drug?',
    'It releases 6-mercaptopurine, a purine analog.',
    ['Uses: transplant, IBD, autoimmune hepatitis.', 'Avoid with allopurinol and febuxostat.', 'Check TPMT.'],
  ],
  rb_cladribine: [
    'Purine analog that resists adenosine deaminase; first-line for TRAP-positive hairy cell leukaemia. Drug?',
    'It builds up in lymphocytes as a toxic nucleotide.',
    ['ADA-resistant adenosine analog.', 'Use: hairy cell leukaemia.', 'Toxicity: myelosuppression.'],
  ],
  rb_pentostatin: [
    'Hairy cell leukaemia drug that directly inhibits adenosine deaminase, raising dATP. Drug?',
    'dATP blocks ribonucleotide reductase in lymphocytes, as in ADA-deficient SCID.',
    ['Target: adenosine deaminase.', 'Use: hairy cell leukaemia.', 'Mimics ADA-deficient SCID.'],
  ],
  rb_allopurinol: [
    'Hypoxanthine analog given before lymphoma chemo to prevent urate injury; DRESS risk with HLA-B 58:01. Drug?',
    'It competitively blocks xanthine oxidase.',
    ['Target: xanthine oxidase.', 'Uses: gout prevention, tumour lysis.', 'Raises azathioprine and 6-MP levels.'],
  ],
  rb_febuxostat: [
    'Non-purine xanthine oxidase inhibitor for gout after allopurinol rash; boxed CV death warning. Drug?',
    'It lowers urate without being a purine analog.',
    ['Target: xanthine oxidase.', 'Use: gout when allopurinol fails.', 'Also raises 6-MP levels.'],
  ],

  // ── Topoisomerases, RNA & microtubules ────────────────────────────────
  rb_irinotecan: [
    'Colon cancer drug that traps topoisomerase I on DNA; dose-limited by severe diarrhoea. Drug?',
    'Single-strand nicks cannot be resealed.',
    ['Target: topoisomerase I.', 'Relative: topotecan (ovarian, small cell lung).', 'Watch for: diarrhoea, neutropenia.'],
  ],
  rb_etoposide: [
    'Testicular cancer drug that stabilises the topoisomerase II-DNA complex; later secondary AML. Drug?',
    'Double-strand breaks build up and trigger apoptosis.',
    ['Target: human topoisomerase II.', 'Uses: testicular, small cell lung cancer.', 'Late risk: secondary AML.'],
  ],
  rb_ciprofloxacin: [
    'Antibiotic that blocks bacterial DNA gyrase; Achilles rupture in an older man on steroids. Drug?',
    'It inhibits prokaryotic type II topoisomerases.',
    ['Targets: DNA gyrase, topoisomerase IV.', 'Watch for: tendon rupture, long QT.', 'Avoid in children and pregnancy.'],
  ],
  rb_rifampin: [
    'TB drug that blocks bacterial RNA polymerase; orange tears and a failed contraceptive pill. Drug?',
    'Transcription stops, and liver enzymes are strongly induced.',
    ['Target: bacterial DNA-dependent RNA polymerase.', 'Orange body fluids.', 'Strong CYP450 inducer.'],
  ],
  rb_dactinomycin: [
    'Wilms tumour drug that intercalates DNA and blocks RNA polymerase in all cells. Drug?',
    'Transcription stops in both bacteria and humans.',
    ['Mechanism: intercalates DNA.', 'Uses: Wilms, Ewing, rhabdomyosarcoma.', 'Watch for: myelosuppression.'],
  ],
  rb_alpha_amanitin: [
    'Wild mushroom meal, vomiting after 12 h, liver failure on day 3. Toxin blocking RNA polymerase II?',
    'Hepatocytes cannot make mRNA and die.',
    ['Source: death cap mushroom.', 'Target: RNA polymerase II.', 'Delayed liver failure.'],
  ],
  rb_vincristine: [
    'ALL drug that prevents microtubule assembly; neuropathy and severe constipation. Drug?',
    'It binds beta-tubulin and blocks spindle formation.',
    ['Mechanism: prevents polymerisation.', 'Toxicity: neuropathy, paralytic ileus.', 'Vinblastine: myelosuppression instead.'],
  ],
  rb_paclitaxel: [
    'Breast cancer drug that freezes microtubules so they cannot break down; needs premedication. Drug?',
    'Hyperstable spindles arrest cells in mitosis.',
    ['Mechanism: stabilises microtubules.', 'Uses: breast, ovarian cancer.', 'Hypersensitivity, neuropathy.'],
  ],
  rb_colchicine: [
    'Gout flare drug that blocks neutrophil microtubules; also arrests cells in metaphase for karyotypes. Drug?',
    'Neutrophils cannot migrate into the joint.',
    ['Uses: gout, pericarditis, FMF.', 'Side effect: diarrhoea.', 'Does not lower urate.'],
  ],
  rb_griseofulvin: [
    'Oral antifungal for tinea capitis that deposits in keratin and disrupts fungal microtubules. Drug?',
    'It stops fungal mitosis in newly formed keratin.',
    ['Use: tinea capitis.', 'CYP450 inducer.', 'Teratogenic.'],
  ],
  rb_mebendazole: [
    'Child with night-time anal itch and a positive tape test; drug blocks worm beta-tubulin. Drug?',
    'Worms cannot form microtubules or take up glucose.',
    ['Uses: pinworm and other intestinal worms.', 'Relative: albendazole.', 'Avoid in pregnancy.'],
  ],

  // ── Energy, ethanol & poisons ─────────────────────────────────────────
  rb_fomepizole: [
    'Antidote for antifreeze or methanol poisoning that blocks alcohol dehydrogenase. Drug?',
    'The alcohol is not turned into toxic acids.',
    ['Target: alcohol dehydrogenase.', 'Uses: methanol, ethylene glycol.', 'Ethanol works the same way.'],
  ],
  rb_disulfiram: [
    'Drinking on this tablet causes flushing, nausea and headache from acetaldehyde build-up. Drug?',
    'It blocks acetaldehyde dehydrogenase.',
    ['Use: alcohol use disorder.', 'Similar reactions: metronidazole, griseofulvin.', 'Acetaldehyde causes the symptoms.'],
  ],
  rb_aspirin: [
    'Overdose with tinnitus, fever and mixed respiratory alkalosis plus anion gap acidosis. Drug?',
    'It uncouples oxidative phosphorylation, so energy becomes heat.',
    ['Mechanism in overdose: uncoupling.', 'Respiratory alkalosis, then metabolic acidosis.', 'Treat: bicarbonate, dialysis.'],
  ],
  rb_cyanide: [
    'Long nitroprusside infusion, lactate 9, bright red venous blood. Poison blocking complex IV?',
    'Cells stop using oxygen, so venous blood stays saturated.',
    ['Target: cytochrome c oxidase.', 'Sources: fires, nitroprusside.', 'Antidote: hydroxocobalamin.'],
  ],
  rb_carbon_monoxide: [
    'Family with headaches from an old gas heater; pulse oximetry 99%. Poison?',
    'It binds haemoglobin tightly and shifts the curve left.',
    ['Pulse oximetry is falsely normal.', 'Also inhibits complex IV.', 'Treat: 100% or hyperbaric oxygen.'],
  ],

  // ── Drugs & vitamins ──────────────────────────────────────────────────
  rb_isoniazid: [
    'Latent TB drug without the vitamin supplement: burning feet and ring sideroblasts. Drug?',
    'It depletes pyridoxine (B6).',
    ['Prevent with pyridoxine.', 'Sideroblastic anaemia, neuropathy, seizures.', 'Can cause pellagra.'],
  ],
  rb_isotretinoin: [
    'Vitamin A derivative for severe cystic acne; two pregnancy tests and two contraceptives. Drug?',
    'A retinoid with vitamin A toxicity and teratogenicity.',
    ['Use: severe nodulocystic acne.', 'Dry lips, raised triglycerides.', 'Intracranial hypertension.'],
  ],
  rb_warfarin: [
    'AF drug that blocks vitamin K epoxide reductase; INR 6 after a CYP-inhibiting antibiotic. Drug?',
    'Factors II, VII, IX and X are not gamma-carboxylated.',
    ['Monitor: PT/INR.', 'Reverse: vitamin K, prothrombin complex concentrate.', 'Many CYP450 interactions.'],
  ],
  rb_primaquine: [
    'Kills dormant P vivax liver stages; dark urine and bite cells two days later. Drug?',
    'An oxidant that haemolyses G6PD-deficient red cells.',
    ['Use: hypnozoites of P vivax and P ovale.', 'Test G6PD first.', 'Heinz bodies and bite cells.'],
  ],
  rb_nitrofurantoin: [
    'Cystitis drug that concentrates in urine; G6PD haemolysis and, with long use, lung fibrosis. Drug?',
    'Bacteria reduce it to DNA-damaging intermediates.',
    ['Use: uncomplicated cystitis.', 'Avoid in low GFR.', 'Neuropathy with long use.'],
  ],
  rb_metformin: [
    'Years of first-line diabetes tablet; numb feet, macrocytosis and high MMA. Drug?',
    'Long-term use lowers B12 absorption.',
    ['Problem: B12 deficiency.', 'Rare: lactic acidosis.', 'Lowers hepatic gluconeogenesis.'],
  ],

  // ── Treating inborn errors ────────────────────────────────────────────
  rb_lactulose: [
    'Non-absorbed sugar that acidifies the colon to trap ammonium in hepatic encephalopathy. Drug?',
    'NH4+ cannot cross back into the blood.',
    ['Use: hepatic encephalopathy.', 'Target: 2-3 soft stools a day.', 'Partner: rifaximin.'],
  ],
  rb_rifaximin: [
    'Barely absorbed antibiotic added to lactulose to cut ammonia-producing gut bacteria. Drug?',
    'Less bacterial urease means less ammonia.',
    ['Use: recurrent hepatic encephalopathy.', 'Also: traveller diarrhoea.', 'Stays in the gut.'],
  ],
  rb_phenylbutyrate: [
    'Urea cycle disorder drug that binds glutamine for urinary excretion of nitrogen. Drug?',
    'Nitrogen leaves without the urea cycle.',
    ['Use: OTC deficiency and other urea cycle disorders.', 'Relative: benzoate (binds glycine).', 'With a low-protein diet.'],
  ],
  rb_ivacaftor: [
    'CF with G551D: channel reaches the surface but will not open. Drug that holds it open?',
    'A potentiator raises the open probability of CFTR.',
    ['Class: CFTR potentiator.', 'Gating mutations such as G551D.', 'Combined with correctors for ΔF508.'],
  ],
  rb_lumacaftor: [
    'CF homozygous ΔF508: protein misfolds in the ER. Drug that helps it fold and traffic?',
    'A corrector helps mutant CFTR reach the membrane.',
    ['Class: CFTR corrector.', 'Target: ΔF508.', 'Given with ivacaftor.'],
  ],
  rb_uridine: [
    'Megaloblastic anaemia unresponsive to B12 and folate, orotic acid crystals, normal ammonia. Treatment?',
    'Uridine supplies UMP past the blocked UMP synthase.',
    ['Use: hereditary orotic aciduria.', 'Also: 5-FU overdose antidote.', 'Feedback lowers orotic acid.'],
  ],
  rb_pancrelipase: [
    'CF child with oily stools and very low faecal elastase; capsules taken with every meal. Treatment?',
    'Replaces lipase, protease and amylase.',
    ['Use: exocrine pancreatic insufficiency.', 'Give fat-soluble vitamins too.', 'Also for chronic pancreatitis.'],
  ],
};

const contrasts = {
  rb_febuxostat: { rb_allopurinol: 'Allopurinol is the purine analog xanthine oxidase inhibitor that caused the rash.' },
  rb_uridine: { rb_leflunomide: 'Leflunomide BLOCKS pyrimidine synthesis; it would make this deficiency worse.' },
};

export const PHARM_BIOCHEM = fromBank(RB_BY_ID, cases, {}, contrasts);
