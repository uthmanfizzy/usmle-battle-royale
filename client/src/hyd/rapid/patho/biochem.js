/**
 * HY Pathology Rapid · Biochemistry: one short vignette per HY Pathology
 * Biochemistry case (hyd/patho/biochem); each asks for the MECHANISM, with
 * the case's look-alikes as distractors (see ../fromBank.js). Topics follow
 * First Aid's biochemistry chapter; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { BP_BY_ID, BP_CHAPTERS } from '../../patho/biochem/index.js';
import { fromBank } from '../fromBank.js';

export { BP_CHAPTERS };

const labels = {
  pb_f1p: 'Aldolase B deficiency',
  pb_carnitine: 'Failed carnitine uptake',
  pb_galt: 'Uridyltransferase (GALT) deficiency',
  pb_bckd: 'Branched-chain ketoacid dehydrogenase deficiency',
  pb_g6pd: 'Failure to regenerate NADPH',
  pb_complex4: 'Inhibition of complex IV',
  pb_anticipation: 'Anticipation (repeat expansion)',
  pb_inframe: 'In-frame deletion',
  pb_lpl: 'Lipoprotein lipase deficiency',
  pb_mtp: 'Absent triglyceride transfer protein (MTP)',
  pb_gaa: 'Lysosomal acid maltase deficiency',
};

const cases = {
  // ── DNA repair ────────────────────────────────────────────────────────
  pb_ner: [
    'Child who burns in minutes of sun, with freckles and a lip cancer. Her cells cannot cut out thymine dimers. Defect?',
    'Bulky UV lesions are never excised, so mutations pile up in sun-exposed skin.',
    ['Endonucleases cut out an oligonucleotide around the dimer.', 'Defective in xeroderma pigmentosum.', 'Works in G1 phase.'],
  ],
  pb_mmr: [
    'Right-sided colon cancer at 42, relatives with endometrial cancer, and microsatellite instability. Defect?',
    'Newly made strands keep their copying errors, so repeats change length.',
    ['MLH1, MSH2 and others.', 'Lynch syndrome (HNPCC).', 'Colon, endometrial and ovarian cancer.'],
  ],
  pb_ber: [
    'About 60 colon adenomas, recessive pattern, normal APC, both MUTYH glycosylase copies faulty. Which repair failed?',
    'Damaged single bases are not removed, so G:C to T:A changes build up.',
    ['Glycosylase, then AP endonuclease, polymerase beta and ligase.', 'Fixes oxidised, deaminated and alkylated bases.', 'MUTYH-associated polyposis is recessive.'],
  ],
  pb_hr: [
    'Young breast cancer, sister with ovarian cancer; tumour cannot use the sister chromatid and is PARP-sensitive. Defect?',
    'Double-strand breaks cannot be repaired exactly from the matching chromatid.',
    ['BRCA1 and BRCA2; Fanconi anaemia.', 'Non-homologous end joining is the error-prone backup.', 'PARP inhibitors exploit the defect.'],
  ],
  pb_helicase: [
    'Small-from-birth boy with a sun-sensitive facial rash and very high sister chromatid exchanges. Which enzyme?',
    'The enzyme that unwinds DNA at the fork fails, so the genome is unstable.',
    ['Bloom syndrome is a helicase defect.', 'Helicase needs ATP to unwind DNA.', 'Raised cancer risk.'],
  ],

  // ── Mutations ─────────────────────────────────────────────────────────
  pb_missense: [
    'Boy with painful hand swelling; GAG to GTG swaps glutamate for valine, but a full-length chain is made. Mutation type?',
    'One base change puts a different amino acid in the protein.',
    ['Sickle cell disease is the classic example.', 'Conservative if the new amino acid is similar.', 'Transversion: purine to pyrimidine.'],
  ],
  pb_silent: [
    'Healthy donor whose beta-globin codon 6 reads GAA instead of GAG; blood count normal. Mutation type?',
    'The new codon codes the same amino acid, thanks to wobble at the third base.',
    ['The genetic code is degenerate.', 'Often at the third codon position.', 'No change in the protein.'],
  ],
  pb_nonsense: [
    'Severe beta-thalassaemia: one base change turns CAG into UAG and the mRNA is rapidly degraded. Mutation type?',
    'A premature stop codon ends the protein early.',
    ['Stop codons: UAA, UAG, UGA.', 'Nonsense-mediated decay removes the mRNA.', 'Usually severe.'],
  ],
  pb_frameshift: [
    'Boy with Gowers sign and big calves; a 2-nucleotide deletion misreads every later codon. Mutation type?',
    'Deleting a number not divisible by three shifts the reading frame.',
    ['Duchenne: no dystrophin made.', 'Usually truncated, non-functional protein.', 'Becker is the in-frame counterpart.'],
  ],
  pb_inframe: [
    'Teen with calf cramps who walks normally; a 459-nucleotide dystrophin deletion leaves a shorter protein. Type?',
    'Removing a multiple of three bases keeps the frame, so a shortened protein still works partly.',
    ['Becker muscular dystrophy.', 'Milder than Duchenne.', 'Dystrophin is the largest human gene.'],
  ],
  pb_splice: [
    'Beta-thalassaemia with normal exons but an altered GU at the start of intron 1; mRNA is too long. Mutation type?',
    'The splice signal is lost, so an intron is kept or an exon skipped.',
    ['Northern blot shows the abnormal mRNA.', 'Seen in some beta-thalassaemias.', 'Introns start with GU and end with AG.'],
  ],

  // ── Inheritance ───────────────────────────────────────────────────────
  pb_anticipation: [
    'Man with chorea at 32 has 44 CAG repeats; his father, with 40, was affected at 50. Phenomenon?',
    'Repeats lengthen between generations, so disease starts earlier and is worse.',
    ['Huntington CAG, myotonic CTG.', 'Fragile X CGG, Friedreich GAA.', 'Huntington expands through the father.'],
  ],
  pb_upd: [
    'Child with CF; only the mother is a carrier and both chromosome 7s are identical copies of hers. Mechanism?',
    'Two copies of one parent\'s chromosome unmask a recessive allele.',
    ['Isodisomy: meiosis II error.', 'Heterodisomy: meiosis I error.', 'Suspect when only one parent carries a recessive allele.'],
  ],
  pb_mosaic: [
    'Girl with early puberty, one-sided jagged café-au-lait spots and bone lesions; GNAS only in skin, not blood. Mechanism?',
    'A mutation after fertilisation affects only some cell lines.',
    ['McCune-Albright syndrome.', 'Lethal if present in every cell.', 'Severity depends on which tissues carry it.'],
  ],
  pb_gonadal: [
    'Two children with the same dominant COL1A1 mutation; neither parent has it in blood. Mechanism?',
    'The mutation sits in some of one parent\'s egg or sperm precursors.',
    ['Explains recurrence with unaffected parents.', 'Somatic tissues test normal.', 'Raises recurrence risk above zero.'],
  ],
  pb_heteroplasmy: [
    'Woman with stroke-like episodes; brother mildly affected, mother well, all share one mtDNA mutation. Phenomenon?',
    'Cells hold a mix of normal and mutant mitochondria in varying proportions.',
    ['Mitochondrial inheritance is maternal.', 'MELAS, MERRF and LHON.', 'Ragged red fibres.'],
  ],
  pb_lyonization: [
    'Heterozygous woman haemolyses on primaquine; most of her red cells express only the mutant G6PD. Mechanism?',
    'One X is randomly silenced per cell, and here mostly the normal one.',
    ['Barr body is the inactive X.', 'Female carriers can be affected.', 'Turner women are also at risk of X-linked disease.'],
  ],
  pb_loh: [
    'Infant with bilateral retinoblastoma inherited one bad RB1; tumour cells lost the normal copy. Mechanism?',
    'The second, working allele of a tumour suppressor is lost.',
    ['Two-hit hypothesis.', 'Applies to tumour suppressors, not oncogenes.', 'Familial cases are bilateral and early.'],
  ],

  // ── Organelles & trafficking ──────────────────────────────────────────
  pb_m6p: [
    'Toddler with coarse face, gum overgrowth and claw hands; lysosomal enzymes HIGH in plasma. Which step failed?',
    'Enzymes lack their mannose-6-phosphate tag, so they are secreted instead of reaching lysosomes.',
    ['Phosphotransferase defect in the cis-Golgi.', 'I-cell disease.', 'Worse than Hurler.'],
  ],
  pb_pex: [
    'Floppy newborn with seizures, high forehead, big liver, high VLCFA and pipecolic acid. Which defect?',
    'Peroxisomes are not assembled, so all their functions fail.',
    ['Zellweger syndrome.', 'PEX gene mutations.', 'Peroxisomes beta-oxidise VLCFA and make plasmalogens.'],
  ],
  pb_alphaox: [
    'Man with retinitis pigmentosa, neuropathy, ataxia, scaly skin and high phytanic acid. Which pathway fails?',
    'Branched-chain phytanic acid cannot be shortened by one carbon.',
    ['Refsum disease.', 'Strictly peroxisomal pathway.', 'Diet low in dairy and ruminant fat.'],
  ],
  pb_abcd1: [
    'Boy with declining school work, posterior white matter loss, low cortisol and high VLCFA. Which defect?',
    'Very-long-chain fatty acids cannot enter peroxisomes for oxidation.',
    ['X-linked adrenoleukodystrophy.', 'Adrenals, white matter and testes affected.', 'Adrenal crisis risk.'],
  ],
  pb_dynein: [
    'Man with bronchiectasis, right-sided heart, immotile sperm and low nasal NO. Which defect?',
    'Outer and inner arms that power ciliary bending are missing.',
    ['Primary ciliary dyskinesia.', 'Kartagener when situs inversus is present.', 'Sweat chloride normal.'],
  ],
  pb_cftr: [
    'Child with high sweat chloride, homozygous ΔF508; the channel is made but destroyed in the ER. Mechanism?',
    'The misfolded protein is degraded before it reaches the cell surface.',
    ['Chromosome 7, autosomal recessive.', 'Correctors aid folding (lumacaftor).', 'Potentiators hold it open (ivacaftor).'],
  ],
  pb_snrnp: [
    'Floppy infant with tongue fasciculations and SMN1 deletion; small nuclear ribonucleoproteins mis-assemble. Defect?',
    'Spliceosome parts are not built properly in motor neurons.',
    ['Spinal muscular atrophy.', 'snRNPs splice pre-mRNA.', 'Anti-Smith antibodies target snRNP proteins in SLE.'],
  ],

  // ── Collagen & matrix ─────────────────────────────────────────────────
  pb_hydrox: [
    'Man on tea and toast with bleeding gums, corkscrew hairs, haemarthrosis and a non-healing wound. Which step?',
    'Without vitamin C, collagen chains cannot form stable triple helices.',
    ['Happens in the rough ER.', 'Needs vitamin C and iron.', 'Scurvy.'],
  ],
  pb_oi: [
    'Toddler with six fractures from minor falls, blue sclerae and translucent teeth. Which defect?',
    'Too little normal type I collagen weakens bone.',
    ['COL1A1 or COL1A2, mostly dominant.', 'Type I: bone, skin, tendon.', 'Conductive hearing loss.'],
  ],
  pb_lox: [
    'Boy with kinky steel-wool hair, seizures, twisted arteries and low copper. Which collagen step fails?',
    'Without copper, collagen fibrils cannot be cross-linked outside the cell.',
    ['Menkes disease, ATP7A.', 'X-linked recessive.', 'Low ceruloplasmin.'],
  ],
  pb_col3: [
    'Woman who died of a ruptured colon after uterine rupture, with thin translucent skin. Which collagen?',
    'Vessels, bowel and uterus rely on this collagen and tear without it.',
    ['Vascular Ehlers-Danlos.', 'Type III: vessels, uterus, early scar.', 'Arterial rupture risk.'],
  ],
  pb_col4: [
    'Young man with haematuria, deafness, anterior lenticonus and a split glomerular basement membrane. Which defect?',
    'The basement membrane collagen network is faulty.',
    ['Alport syndrome, mostly X-linked.', 'Goodpasture antibodies target the same collagen.', 'Progresses to kidney failure.'],
  ],
  pb_fbn1: [
    'Very tall man with long fingers, lens displaced up and out and a widened aortic root. Which defect?',
    'The glycoprotein scaffold for elastin is faulty.',
    ['Marfan syndrome, autosomal dominant.', 'Aortic dissection risk.', 'Mitral valve prolapse.'],
  ],
  pb_a1at: [
    'Non-smoker with basal emphysema at 38 and cirrhosis with PAS-positive hepatocyte globules. Mechanism?',
    'Neutrophil elastase destroys alveolar walls; misfolded inhibitor collects in the liver.',
    ['Alpha-1 antitrypsin deficiency.', 'Codominant inheritance.', 'Panacinar emphysema.'],
  ],

  // ── Lysosomal enzymes ─────────────────────────────────────────────────
  pb_hexa: [
    'Ashkenazi infant losing skills with a violent startle and cherry-red macula, no organomegaly. Enzyme?',
    'GM2 ganglioside builds up in neurons.',
    ['Tay-Sachs disease.', 'Onion skin lysosomes.', 'Autosomal recessive.'],
  ],
  pb_agal: [
    'Teen boy with burning hand pain on exercise, no sweating and angiokeratomas; uncle on dialysis. Enzyme?',
    'Ceramide trihexoside builds up in nerves, kidney and vessels.',
    ['Fabry disease.', 'X-linked recessive.', 'Kidney failure and stroke.'],
  ],
  pb_gba: [
    'Huge spleen, low platelets, bone crises and macrophages like crumpled tissue paper. Enzyme?',
    'Glucocerebroside builds up in macrophages.',
    ['Gaucher disease.', 'Commonest lysosomal storage disease.', 'Enzyme replacement therapy.'],
  ],
  pb_smpd: [
    'Infant with hepatosplenomegaly, lost milestones, cherry-red macula and foamy marrow macrophages. Enzyme?',
    'Sphingomyelin builds up in brain, liver and spleen.',
    ['Niemann-Pick disease.', 'Foam cells.', 'Cherry-red spot with organomegaly.'],
  ],
  pb_arsa: [
    'Toddler losing walking and words, with slow nerve conduction and high urine sulfatides. Enzyme?',
    'Cerebroside sulfate builds up and damages myelin.',
    ['Metachromatic leukodystrophy.', 'Central and peripheral demyelination.', 'Autosomal recessive.'],
  ],
  pb_galc: [
    'Very irritable stiff infant with optic atrophy, neuropathy and globoid cells. Enzyme?',
    'Galactocerebroside and psychosine kill myelin-making cells.',
    ['Krabbe disease.', 'Globoid cells.', 'Autosomal recessive.'],
  ],
  pb_idua: [
    'Toddler with coarse face, cloudy corneas, big liver and spleen and urine dermatan sulfate. Enzyme?',
    'Heparan and dermatan sulfate build up in lysosomes.',
    ['Hurler syndrome.', 'Autosomal recessive.', 'Corneal clouding.'],
  ],
  pb_ids: [
    'Aggressive boy with coarse features, clear corneas and an affected maternal cousin. Enzyme?',
    'Heparan and dermatan sulfate build up in lysosomes.',
    ['Hunter syndrome.', 'X-linked recessive.', 'No corneal clouding.'],
  ],

  // ── Sugars & NADPH ────────────────────────────────────────────────────
  pb_f1p: [
    'Infant well on breast milk vomits and becomes hypoglycaemic after fruit juice. Which enzyme?',
    'Fructose-1-phosphate traps phosphate, stopping glycogen breakdown and gluconeogenesis.',
    ['Hereditary fructose intolerance.', 'Positive reducing sugars, negative glucose dipstick.', 'Remove fructose, sucrose, sorbitol.'],
  ],
  pb_fructokinase: [
    'Healthy child with urine reducing sugars but negative glucose dipstick, no symptoms after fruit. Enzyme?',
    'Fructose is not phosphorylated, so it spills harmlessly into urine.',
    ['Essential fructosuria.', 'Benign, autosomal recessive.', 'Kinase deficiencies are the milder ones.'],
  ],
  pb_galt: [
    'Breastfed 6-day-old with vomiting, jaundice, big liver, cataracts and E coli sepsis. Enzyme?',
    'Galactose-1-phosphate builds up and damages liver, lens and brain.',
    ['Classic galactosaemia.', 'E coli sepsis.', 'Remove galactose and lactose.'],
  ],
  pb_galk: [
    'Thriving 4-month-old with bilateral cataracts, normal liver and galactose in the urine. Enzyme?',
    'Galactose becomes galactitol in the lens, which draws in water.',
    ['Galactokinase deficiency.', 'Cataracts only.', 'Milder than classic galactosaemia.'],
  ],
  pb_sorbitol: [
    'Diabetic with HbA1c 11%: early cataracts, neuropathy and retinopathy. Tissues lack sorbitol dehydrogenase. Mechanism?',
    'Glucose is turned to sorbitol, which is trapped and draws in water.',
    ['Lens, retina, kidneys, Schwann cells.', 'Aldose reductase uses NADPH.', 'Osmotic damage.'],
  ],
  pb_g6pd: [
    'Man with dark urine, bite cells and Heinz bodies two days after nitrofurantoin. Mechanism?',
    'Without NADPH, glutathione stays oxidised and red cells are damaged.',
    ['G6PD deficiency, X-linked recessive.', 'First step of the HMP shunt.', 'Protective against malaria.'],
  ],

  // ── Glycogen ──────────────────────────────────────────────────────────
  pb_g6pase: [
    'Infant with fasting seizures, doll face, huge liver and kidneys, high lactate and urate; glucagon fails. Enzyme?',
    'The liver cannot release free glucose from glycogen or gluconeogenesis.',
    ['Von Gierke disease, GSD I.', 'High lactate, triglycerides, uric acid.', 'Cornstarch and frequent feeds.'],
  ],
  pb_gaa: [
    'Floppy infant with a big tongue, massive heart and huge QRS complexes; glucose normal. Enzyme?',
    'Glycogen cannot be digested in lysosomes and fills heart and muscle.',
    ['Pompe disease, GSD II.', 'Cardiomegaly.', 'Enzyme replacement available.'],
  ],
  pb_debrancher: [
    'Toddler with big liver, mild hypoglycaemia, normal lactate, high CK and short outer glycogen branches. Enzyme?',
    'Glycogen is broken down only to its limit dextrin.',
    ['Cori disease, GSD III.', 'Normal lactate distinguishes it from von Gierke.', 'Myopathy possible.'],
  ],
  pb_myophos: [
    'Cramps in the first minutes of exercise, second wind and no lactate rise on forearm testing. Enzyme?',
    'Muscle cannot break down its own glycogen for quick fuel.',
    ['McArdle disease, GSD V.', 'Myoglobinuria with hard exercise.', 'Ammonia still rises normally.'],
  ],
  pb_brancher: [
    'Infant with failure to thrive, hepatosplenomegaly, early cirrhosis and long unbranched glycogen. Enzyme?',
    'Abnormal long-chained glycogen acts like a foreign body in the liver.',
    ['Andersen disease, GSD IV.', 'Cirrhosis in early childhood.', 'Glucose normal until late.'],
  ],

  // ── Mitochondria & energy ─────────────────────────────────────────────
  pb_pdh: [
    'Floppy infant with high lactate and alanine who improves on a high-fat diet. Which step fails?',
    'Pyruvate cannot be turned into acetyl-CoA.',
    ['Needs thiamine, lipoic acid, CoA, FAD, NAD+.', 'X-linked.', 'Lysine and leucine are purely ketogenic.'],
  ],
  pb_arsenic: [
    'Man with vomiting, garlic breath, QT prolongation, patchy dark skin and high lactate. Mechanism?',
    'A shared cofactor of PDH and alpha-ketoglutarate dehydrogenase is blocked.',
    ['Arsenic poisoning.', 'Rice-water diarrhoea.', 'Skin cancer risk with chronic exposure.'],
  ],
  pb_uncoupling: [
    'Aspirin overdose with fever, fast breathing, tinnitus, and high oxygen use but low ATP. Mechanism?',
    'Protons leak back across the membrane, so energy becomes heat instead of ATP.',
    ['Salicylates, 2,4-dinitrophenol.', 'Brown fat thermogenin.', 'Oxygen use continues.'],
  ],
  pb_complex4: [
    'Fire victim, confused, lactate 12, venous blood bright red with near-arterial saturation. Mechanism?',
    'Cells cannot hand electrons to oxygen, so oxygen stays in the blood.',
    ['Cyanide and CO block it.', 'Hydroxocobalamin for cyanide.', 'Pulse oximetry misleads.'],
  ],
  pb_nadh: [
    'Man drinking for 3 days without food: glucose 40, high lactate, ketones and fatty liver. Mechanism?',
    'Excess NADH from ethanol pushes pyruvate to lactate and blocks gluconeogenesis.',
    ['Fasting hypoglycaemia.', 'Lactic acidosis and fatty liver.', 'Fomepizole and disulfiram act on this pathway.'],
  ],
  pb_thiamine: [
    'Malnourished drinker given IV dextrose develops nystagmus, eye palsies and ataxia. Which enzymes fail?',
    'Glucose-burning enzymes that need B1 fail.',
    ['PDH, alpha-KG DH, BCKDH, transketolase.', 'Give thiamine before glucose.', 'Wernicke encephalopathy.'],
  ],

  // ── Nucleotides & urea ────────────────────────────────────────────────
  pb_otc: [
    'Drowsy 3-day-old boy with ammonia 400, low BUN, high orotic acid and no megaloblastic anaemia. Enzyme?',
    'Carbamoyl phosphate cannot enter the urea cycle and spills into orotic acid.',
    ['Commonest urea cycle disorder.', 'X-linked.', 'Benzoate or phenylbutyrate.'],
  ],
  pb_ump: [
    'Child with megaloblastic anaemia that ignores B12 and folate, orotic acid crystals and normal ammonia. Enzyme?',
    'Orotic acid cannot be turned into UMP, so pyrimidines run short.',
    ['Hereditary orotic aciduria.', 'Uridine treatment.', 'Normal ammonia.'],
  ],
  pb_nags: [
    'Newborn with ammonia 350, normal orotic acid and an intact but inactive CPS I; responds to carglumic acid. Defect?',
    'The rate-limiting urea cycle enzyme lacks its required activator.',
    ['CPS I needs N-acetylglutamate.', 'Carglumic acid replaces it.', 'Orotic acid stays normal.'],
  ],
  pb_hgprt: [
    'Boy with dystonia, self-biting, orange nappy crystals and very high uric acid. Which step fails?',
    'Purine bases are not salvaged, so they are degraded to uric acid.',
    ['Lesch-Nyhan syndrome.', 'X-linked recessive.', 'Allopurinol for urate.'],
  ],
  pb_ada: [
    'Infant with thrush, PCP, almost no lymphocytes, no thymus and very high red cell dATP. Enzyme?',
    'dATP builds up and blocks ribonucleotide reductase in lymphocytes.',
    ['Autosomal recessive SCID.', 'Pentostatin and cladribine inhibit it.', 'Gene therapy has been used.'],
  ],

  // ── Amino acids ───────────────────────────────────────────────────────
  pb_pah: [
    'Unscreened infant with seizures, eczema, fair hair, musty smell, high phenylalanine and normal BH4. Enzyme?',
    'Phenylalanine cannot be turned into tyrosine.',
    ['Phenylketonuria.', 'Tyrosine becomes essential.', 'Maternal PKU harms the fetus.'],
  ],
  pb_bh4: [
    'Baby with high phenylalanine keeps seizing despite a good diet; CSF dopamine and serotonin metabolites low. Defect?',
    'The shared cofactor for phenylalanine, tyrosine and tryptophan hydroxylases is missing.',
    ['Malignant PKU.', 'Dihydropteridine reductase deficiency.', 'Treat with tetrahydrobiopterin.'],
  ],
  pb_hgd: [
    'Man with back pain, blue-black ear cartilage and urine that blackens on standing. Enzyme?',
    'Homogentisic acid cannot be broken down and pigments connective tissue.',
    ['Alkaptonuria.', 'Tyrosine breakdown pathway.', 'Ochronotic arthritis.'],
  ],
  pb_cbs: [
    'Tall teen with lenses dislocated down and in, a DVT at 12, high homocysteine and methionine. Enzyme?',
    'Homocysteine cannot be turned into cystathionine.',
    ['Homocystinuria.', 'Needs B6.', 'Cysteine becomes essential.'],
  ],
  pb_bckd: [
    'Newborn who vomits then seizes, with burnt-sugar-smelling urine and high leucine. Enzyme?',
    'Branched-chain ketoacids from leucine, isoleucine and valine cannot be broken down.',
    ['Maple syrup urine disease.', 'Needs thiamine.', 'Restrict branched-chain amino acids.'],
  ],
  pb_mmcoa: [
    'Newborn with anion gap acidosis, ketones, high ammonia and very high methylmalonic acid; B12 normal. Enzyme?',
    'Methylmalonyl-CoA cannot become succinyl-CoA.',
    ['Methylmalonic acidaemia.', 'Mutase needs B12.', 'Some respond to B12.'],
  ],
  pb_pcc: [
    'Newborn with ketoacidosis and high ammonia; propionylcarnitine high, methylmalonic acid low. Enzyme?',
    'Propionyl-CoA cannot be carboxylated to methylmalonyl-CoA.',
    ['Propionic acidaemia.', 'Biotin-dependent enzyme.', 'Low-protein diet.'],
  ],

  // ── Lipids & fat oxidation ────────────────────────────────────────────
  pb_lpl: [
    'Child with recurrent pancreatitis, eruptive xanthomas and a creamy plasma layer; TG 3500. Defect?',
    'Triglycerides in chylomicrons cannot be broken down.',
    ['Type I hyperchylomicronaemia.', 'ApoC-II is the cofactor.', 'No raised atherosclerosis risk.'],
  ],
  pb_ldlr: [
    'MI at 32 with Achilles xanthomas, corneal arcus and LDL 290; father died of an MI at 40. Defect?',
    'LDL cannot be taken up by the liver.',
    ['Familial hypercholesterolaemia, type II.', 'Autosomal dominant.', 'PCSK9 inhibitors raise receptor recycling.'],
  ],
  pb_apoe: [
    'Man with palmar crease and elbow xanthomas, cholesterol and TG both 400, homozygous apoE2. Defect?',
    'Chylomicron and VLDL remnants cannot be cleared by the liver.',
    ['Dysbetalipoproteinaemia, type III.', 'ApoE mediates remnant uptake.', 'Premature atherosclerosis.'],
  ],
  pb_mtp: [
    'Infant with fatty stools, acanthocytes, very low cholesterol and fat-packed enterocytes. Defect?',
    'ApoB lipoproteins cannot be assembled, so fat stays in gut cells.',
    ['Abetalipoproteinaemia.', 'Vitamin E deficiency follows.', 'Retinitis pigmentosa and ataxia.'],
  ],
  pb_carnitine: [
    'Child drowsy in a stomach bug with hypoketotic hypoglycaemia, dilated heart and very low carnitine. Defect?',
    'Long-chain fatty acids cannot be carried into mitochondria.',
    ['Carnitine shuttle into mitochondria.', 'Dilated cardiomyopathy.', 'Carnitine supplements.'],
  ],
  pb_mcad: [
    'Toddler unresponsive after a night without food: hypoketotic hypoglycaemia and high dicarboxylic acids. Enzyme?',
    'Medium-chain fats cannot be oxidised in fasting.',
    ['MCAD deficiency.', 'Can mimic sudden infant death.', 'Avoid fasting.'],
  ],

  // ── Vitamins & cofactors ──────────────────────────────────────────────
  pb_b12: [
    'Woman with autoimmune gastritis, macrocytic anaemia, lost vibration sense; homocysteine and MMA high. Mechanism?',
    'Methionine synthase and methylmalonyl-CoA mutase both fail.',
    ['Subacute combined degeneration.', 'Both homocysteine and MMA high.', 'Intrinsic factor loss.'],
  ],
  pb_folate: [
    'Drinker with smooth tongue and macrocytic anaemia; homocysteine high, MMA normal, nerves normal. Mechanism?',
    'Too little THF to make thymidine, so DNA synthesis slows.',
    ['Absorbed in the jejunum.', 'Methotrexate, trimethoprim, phenytoin.', 'No neurological signs.'],
  ],
  pb_vitk: [
    'Home-born breastfed newborn bleeding from the cord; PT and aPTT long, platelets normal. Mechanism?',
    'Clotting factors are not gamma-carboxylated, so they cannot bind calcium.',
    ['II, VII, IX, X, proteins C and S.', 'Newborns need an injection.', 'Warfarin blocks epoxide reductase.'],
  ],
  pb_b6: [
    'Woman 3 months on isoniazid with burning feet and ring sideroblasts. Mechanism?',
    'Pyridoxal phosphate-dependent enzymes, including ALA synthase, fail.',
    ['Sideroblastic anaemia.', 'Neuropathy and seizures.', 'Give B6 with isoniazid.'],
  ],
  pb_biotin: [
    'Bodybuilder on raw egg whites with a scaly rash round eyes and mouth, hair loss and diarrhoea. Mechanism?',
    'Avidin binds biotin, so CO2-carrying carboxylases fail.',
    ['Pyruvate carboxylase.', 'Acetyl-CoA carboxylase.', 'Propionyl-CoA carboxylase.'],
  ],
  pb_niacin: [
    'Man with liver carcinoid metastases, flushing, a scaly neck rash and forgetfulness. Mechanism?',
    'The tumour uses tryptophan for serotonin, leaving too little for NAD.',
    ['Pellagra: diarrhoea, dementia, dermatitis.', 'Also from Hartnup and isoniazid.', 'Casal necklace.'],
  ],
  pb_vitE: [
    'Teen with CF skipping enzymes: ataxia, lost vibration sense and acanthocytes; MCV, B12 and MMA normal. Mechanism?',
    'Membranes lose their antioxidant and are damaged by free radicals.',
    ['Fat-soluble; needs bile and pancreatic enzymes.', 'Mimics B12 neurologically.', 'Haemolysis.'],
  ],
  pb_zinc: [
    'Infant ill after weaning: diarrhoea, hair loss and crusted rash round mouth, nappy area and fingertips. Mechanism?',
    'Zinc cannot be absorbed from the gut.',
    ['Acrodermatitis enteropathica.', 'Breast milk zinc was protective.', 'Zinc supplements cure it.'],
  ],
};

const contrasts = {};

export const PATHO_BIOCHEM = fromBank(BP_BY_ID, cases, labels, contrasts);
