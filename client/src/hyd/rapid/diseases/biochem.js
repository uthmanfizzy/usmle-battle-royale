/**
 * HY Diseases Rapid · Biochemistry: one short vignette per HY Diseases
 * Biochemistry case (hyd/bio), with that case's look-alikes as the
 * distractors (see ../fromBank.js). Topics follow First Aid's biochemistry
 * chapter; all wording is original. Run `node tools/hy-rapid-check.mjs`.
 */
import { BIO_BY_ID, BIO_CHAPTERS } from '../../bioCases.js';
import { fromBank } from '../fromBank.js';

const labels = {
  ada_scid: 'ADA deficiency (SCID)',
  pdh_def: 'PDH complex deficiency',
  organic_acidemia: 'Methylmalonic or propionic acidemia',
  otc_def: 'OTC deficiency',
  hyperchylo: 'Hyperchylomicronemia (type I)',
  fh: 'Familial hypercholesterolemia',
  dysbeta: 'Dysbetalipoproteinemia (type III)',
  hypertg: 'Hypertriglyceridemia (type IV)',
  carnitine_def: 'Primary carnitine deficiency',
  wernicke: 'Wernicke encephalopathy',
  wet_beriberi: 'Wet beriberi',
  kartagener: 'Primary ciliary dyskinesia',
  i_cell: 'I-cell disease',
  merrf: 'MERRF',
  sma: 'Spinal muscular atrophy',
};

const cases = {
  // ── Molecular ─────────────────────────────────────────────────────────
  ada_scid: [
    'Infant with recurrent pneumonias, thrush, no tonsils and no thymic shadow. T and B cells both very low.',
    'A toxic build-up of dATP blocks ribonucleotide reductase, so lymphocytes cannot make DNA.',
    ['Autosomal recessive cause of SCID.', 'No live vaccines for the child.', 'Cure is a stem cell transplant; gene therapy is an option.'],
  ],
  lesch_nyhan: [
    'Boy who bites his lips and fingers, with dystonia and orange sand-like crystals in his nappies.',
    'Purines cannot be salvaged, so they are made afresh and broken down to excess uric acid.',
    ['HGPRT is deficient; X-linked recessive.', 'Triad: high uric acid, self-injury, dystonia.', 'Allopurinol lowers urate but does not change the behaviour.'],
  ],
  orotic_aciduria: [
    'Infant with megaloblastic anaemia that ignores B12 and folate, urine crystals and normal ammonia.',
    'UMP synthase is blocked, so orotic acid builds up and pyrimidines run short.',
    ['Autosomal recessive.', 'Normal ammonia separates it from OTC deficiency.', 'Oral uridine bypasses the block.'],
  ],
  xeroderma: [
    'Child who blisters after brief sun, with heavy freckling and a skin cancer before age 10.',
    'Pyrimidine dimers from UV light cannot be cut out and repaired.',
    ['Defect in nucleotide excision repair (endonuclease).', 'Autosomal recessive.', 'Squamous, basal cell and melanoma in childhood.'],
  ],
  lynch: [
    'Right-sided colon cancer at 38 with few polyps; relatives had colon and endometrial cancer young.',
    'Mismatch repair fails, so tumours show microsatellite instability.',
    ['Autosomal dominant; MLH1, MSH2.', 'Also endometrial, ovarian and skin cancers.', 'Family rule 3-2-1: three relatives, two generations, one before 50.'],
  ],
  sma: [
    'Profoundly floppy 3-month-old who smiles and tracks, with tongue fasciculations and no reflexes.',
    'Anterior horn cells are lost because the SMN protein is missing.',
    ['Autosomal recessive SMN1 defect.', 'Lower motor neuron signs only.', 'Treatments: nusinersen and gene therapy.'],
  ],

  // ── Cellular ──────────────────────────────────────────────────────────
  i_cell: [
    'Toddler with coarse face, gum overgrowth, cloudy corneas and claw hands. Plasma lysosomal enzymes are HIGH.',
    'Enzymes are never tagged with mannose-6-phosphate, so they are secreted instead of reaching lysosomes.',
    ['Golgi phosphotransferase defect.', 'Autosomal recessive.', 'Usually fatal in childhood.'],
  ],
  zellweger: [
    'Newborn floppy from birth with seizures, jaundice, big liver, high forehead and high VLCFA.',
    'Peroxisomes are not built, so very-long-chain fatty acids cannot be oxidised.',
    ['Peroxisome biogenesis disorder (PEX genes).', 'Autosomal recessive.', 'Craniofacial changes, hypotonia, liver disease.'],
  ],
  refsum: [
    'Young adult with night blindness, scaly skin, numb feet, ataxia and short fourth toes.',
    'Phytanic acid builds up because peroxisomal alpha-oxidation fails.',
    ['Autosomal recessive.', 'Diet low in phytanic acid (dairy, ruminant fat).', 'Plasmapheresis in severe cases.'],
  ],
  ald: [
    'Boy whose school work, hearing, sight and gait decline, with salt craving and tanned skin.',
    'Very-long-chain fatty acids build up in white matter and the adrenal cortex.',
    ['X-linked recessive (ABCD1).', 'Adrenal insufficiency can cause a crisis.', 'High plasma VLCFA.'],
  ],
  kartagener: [
    'Man with lifelong sinusitis, wet cough, infertility with immotile sperm and heart sounds loudest on the right.',
    'Dynein arms fail, so cilia and sperm tails cannot beat.',
    ['Autosomal recessive.', 'Situs inversus in about half.', 'Low nasal nitric oxide; normal sweat chloride.'],
  ],
  oi: [
    'Child with five fractures from minor falls, blue sclerae and worn teeth. Abuse was suspected.',
    'Type I collagen is too little or faulty, so bones snap easily.',
    ['Mostly autosomal dominant COL1A1 or COL1A2.', 'Hearing loss from ossicle fractures.', 'Rule it out before reporting abuse.'],
  ],
  ehlers_danlos: [
    'Teen with stretchy skin that springs back, hypermobile joints and wide papery scars.',
    'Faulty collagen leaves skin and joints loose and fragile.',
    ['Classic type: type V collagen.', 'Vascular type: type III, with arterial or bowel rupture.', 'Linked to berry aneurysms.'],
  ],
  menkes: [
    'Infant boy with brittle steel-coloured kinky hair, hypotonia and seizures. Copper is low.',
    'Copper cannot be absorbed, so lysyl oxidase cannot cross-link collagen.',
    ['X-linked recessive ATP7A defect.', 'Low copper and ceruloplasmin.', 'Growth delay and early death.'],
  ],
  marfan: [
    'Tall teen with long fingers, sunken chest, lens dislocated up and out and a dilated aortic root.',
    'Faulty fibrillin weakens elastic fibres in the aorta, lens ligaments and joints.',
    ['Autosomal dominant FBN1 (chromosome 15).', 'Aortic dissection is the leading cause of death.', 'Mitral valve prolapse is common.'],
  ],
  alport: [
    'Young man with haematuria since childhood, sensorineural deafness and lens problems.',
    'Type IV collagen in the glomerular basement membrane, ear and eye is faulty.',
    ['Most often X-linked.', 'Split basket-weave basement membrane on biopsy.', 'Progresses to kidney failure.'],
  ],

  // ── Genetics ──────────────────────────────────────────────────────────
  down: [
    'Floppy newborn of a 42-year-old mother: flat face, single palmar crease, double bubble and AV septal defect.',
    'An extra chromosome 21, usually from meiotic nondisjunction, raises risk with maternal age.',
    ['Endocardial cushion defect, duodenal atresia, Hirschsprung.', 'Early Alzheimer disease (APP on 21).', 'Raised risk of ALL and AML.'],
  ],
  edwards: [
    'Small newborn with clenched fists and overlapping fingers, small jaw and rocker-bottom feet.',
    'An extra chromosome 18 causes severe defects; few survive the first year.',
    ['Second commonest autosomal trisomy at birth.', 'Quad screen: AFP, hCG and estriol all low.', 'Prominent occiput, low-set ears.'],
  ],
  patau: [
    'Newborn with cleft lip and palate, extra fingers, tiny eyes, scalp defect and holoprosencephaly.',
    'An extra chromosome 13 disturbs midline development.',
    ['Cutis aplasia and polycystic kidneys.', 'Low beta-hCG and PAPP-A on first-trimester screen.', 'Most die in the first year.'],
  ],
  cri_du_chat: [
    'Newborn with a high mewing cry, small head, wide-set eyes and a VSD.',
    'Part of the short arm of chromosome 5 is deleted.',
    ['5p deletion.', 'Microcephaly and intellectual disability.', 'VSD is the typical heart defect.'],
  ],
  williams: [
    'Overfriendly boy with an elfin face, strong speech, poor drawing, a loud murmur and high calcium.',
    'A small chromosome 7 deletion removes the elastin gene.',
    ['7q11.23 deletion.', 'Supravalvular aortic stenosis and renal artery stenosis.', 'High vitamin D sensitivity causes hypercalcaemia.'],
  ],
  digeorge: [
    'Newborn with tetany, cleft palate, absent thymus on X-ray and a truncus arteriosus.',
    'Third and fourth pharyngeal pouches fail to develop.',
    ['Cardiac, abnormal face, thymic aplasia, cleft palate, hypocalcaemia.', 'Truncus arteriosus and tetralogy of Fallot.', 'T-cell deficiency.'],
  ],
  prader_willi: [
    'Floppy baby who fed poorly becomes a child who is never full, with small hands and hypogonadism.',
    'The paternal 15q11-13 genes are lost (deletion or maternal disomy).',
    ['Genomic imprinting disorder.', 'Hyperphagia and obesity.', 'Mild intellectual disability.'],
  ],
  angelman: [
    'Child who laughs constantly, flaps his hands, walks stiffly, has seizures and almost no words.',
    'The maternal copy of UBE3A on chromosome 15 is lost.',
    ['Maternal deletion or paternal uniparental disomy.', 'Imprinting partner of Prader-Willi.', 'Severe intellectual disability.'],
  ],
  fragile_x: [
    'Teen boy with intellectual disability, long face, big ears and jaw, large testes and a mid-systolic click.',
    'A CGG repeat expansion silences FMR1 by methylation.',
    ['X-linked dominant with anticipation.', 'Second commonest genetic cause of intellectual disability.', 'Mitral valve prolapse and loose joints.'],
  ],
  huntington: [
    'Man in his forties with chorea, depression and forgetfulness; father affected later in life.',
    'A CAG repeat in HTT kills neurons of the caudate.',
    ['Autosomal dominant on chromosome 4.', 'Anticipation, mainly from the father.', 'GABA and ACh fall; tetrabenazine for chorea.'],
  ],
  myotonic: [
    'Man who cannot release a handshake, with frontal balding, cataracts at 30, small testes and heart block.',
    'A CTG repeat in DMPK impairs muscle relaxation.',
    ['Autosomal dominant with anticipation.', 'Arrhythmia is a major cause of death.', 'Myotonia, cataracts, testicular atrophy.'],
  ],
  friedreich: [
    'Girl with ataxia worse in the dark, high arches, scoliosis, lost reflexes and a thick heart.',
    'A GAA repeat lowers frataxin, impairing iron handling in mitochondria.',
    ['Autosomal recessive.', 'Hypertrophic cardiomyopathy is the leading cause of death.', 'Linked to diabetes.'],
  ],
  duchenne: [
    'Boy who waddles and climbs up his legs to stand, with big calves and a very high CK.',
    'A frameshift deletion removes dystrophin, so muscle fibres break down.',
    ['X-linked recessive.', 'Gowers sign, calf pseudohypertrophy.', 'Death from dilated cardiomyopathy or respiratory failure.'],
  ],
  becker: [
    'Teen with thigh cramps and weakness on exercise but still walking, big calves and a high CK.',
    'An in-frame deletion leaves a partly working dystrophin.',
    ['X-linked recessive.', 'Milder and later than Duchenne.', 'Dilated cardiomyopathy can occur.'],
  ],
  rett: [
    'Girl who lost her words and hand use after age 1 and now wrings her hands, with slowing head growth.',
    'MECP2 mutations disrupt brain development after a normal start.',
    ['X-linked dominant; almost only girls.', 'Regression, hand-wringing, seizures.', 'Acquired microcephaly.'],
  ],
  cystic_fibrosis: [
    'Child with meconium ileus at birth, chest infections, greasy stools and salty skin.',
    'Faulty CFTR channels leave thick secretions in lungs, pancreas and gut.',
    ['Autosomal recessive; ΔF508 is misfolded.', 'High sweat chloride.', 'Male infertility from absent vas deferens.'],
  ],
  merrf: [
    'Young woman with myoclonic jerks, seizures and weak muscles; all her mother\'s children are affected.',
    'Faulty mitochondrial DNA leaves muscle and brain short of energy.',
    ['Mitochondrial (maternal) inheritance.', 'Ragged red fibres on biopsy.', 'Variable severity from heteroplasmy.'],
  ],
  lhon: [
    'Young man with painless loss of central vision, one eye then the other; maternal uncle went blind.',
    'Mitochondrial DNA defects kill retinal ganglion cells.',
    ['Maternal (mitochondrial) inheritance.', 'Acute bilateral painless vision loss.', 'Mostly young men.'],
  ],
  fap: [
    'Teen with rectal bleeding and hundreds of colon polyps; father had his colon removed at 30.',
    'A germline APC mutation lets polyps form throughout the colon.',
    ['Autosomal dominant, chromosome 5q.', 'Cancer is near certain without colectomy.', 'Prophylactic colectomy.'],
  ],
  li_fraumeni: [
    'Woman with a childhood sarcoma now has breast cancer; relatives had brain tumours and leukaemia.',
    'A germline TP53 mutation removes a key brake on cell division.',
    ['Autosomal dominant.', 'Sarcoma, breast, leukaemia, adrenal cancers.', 'Many cancers at young ages.'],
  ],

  // ── Nutrition ─────────────────────────────────────────────────────────
  vit_a_def: [
    'Child on a rice diet cannot see after dark, with dry eyes, grey conjunctival patches and repeated infections.',
    'Retinal pigments and epithelial cells need retinol.',
    ['Night blindness, xerophthalmia, Bitot spots.', 'Keratomalacia can cause blindness.', 'Vitamin A lowers measles deaths.'],
  ],
  vit_a_tox: [
    'Woman on an acne tablet and big multivitamin with headache lying down, papilloedema and hair loss.',
    'Excess retinoid raises intracranial pressure and damages skin and hair.',
    ['Pseudotumor cerebri, alopecia, dry skin.', 'Strongly teratogenic.', 'Isotretinoin needs contraception and pregnancy tests.'],
  ],
  wernicke: [
    'Heavy drinker found confused with nystagmus, eye-movement palsies and ataxia.',
    'Without thiamine, glucose-burning brain areas are damaged.',
    ['Give thiamine before glucose.', 'Mammillary body damage.', 'Untreated, progresses to Korsakoff (amnesia, confabulation).'],
  ],
  wet_beriberi: [
    'Man on polished white rice with leg oedema, breathlessness, tingling feet and a bounding pulse.',
    'Lack of thiamine dilates vessels and causes high-output heart failure.',
    ['Dry beriberi is the neuropathy-only form.', 'Thiamine is the cofactor for PDH and alpha-KG dehydrogenase.', 'Also transketolase and BCKDH.'],
  ],
  b2_def: [
    'Woman eating little dairy or meat with cracked mouth corners, magenta tongue and corneal vessels.',
    'Without riboflavin, FAD and FMN cannot be made.',
    ['Cheilosis and angular stomatitis.', 'Corneal vascularisation.', 'FAD is used by succinate dehydrogenase.'],
  ],
  pellagra: [
    'Man eating almost only corn with diarrhoea, forgetfulness and a dark scaly rash on sun-exposed skin.',
    'Without niacin, NAD and NADP run short.',
    ['Diarrhoea, dementia, dermatitis.', 'Casal necklace on the neck.', 'Also from Hartnup, carcinoid and isoniazid.'],
  ],
  hartnup: [
    'Child on a varied diet with a sun-exposed rash, unsteady walking and neutral amino acids in the urine.',
    'Neutral amino acids, including tryptophan, are lost in urine and gut, so niacin runs short.',
    ['Autosomal recessive transporter defect.', 'Pellagra-like rash.', 'High-protein diet and nicotinic acid.'],
  ],
  b6_def: [
    'Man two months into TB treatment with burning feet, cracked lips, a seizure and ring sideroblasts.',
    'Isoniazid depletes pyridoxine, needed for heme and neurotransmitter synthesis.',
    ['Peripheral neuropathy, seizures, cheilosis.', 'Sideroblastic (microcytic) anaemia.', 'Give B6 with isoniazid.'],
  ],
  biotin_def: [
    'Bodybuilder eating many raw egg whites with hair loss, a scaly rash round eyes and mouth and diarrhoea.',
    'Avidin in raw egg white binds biotin, so carboxylases fail.',
    ['Cofactor for pyruvate carboxylase.', 'Also acetyl-CoA and propionyl-CoA carboxylase.', 'Alopecia, dermatitis, enteritis.'],
  ],
  folate_def: [
    'Pregnant woman with a smooth sore tongue, megaloblastic anaemia, high homocysteine and normal MMA.',
    'Without folate, thymidine cannot be made, so DNA synthesis slows.',
    ['No neurological signs.', 'Small stores; deficiency within months.', 'Causes: pregnancy, alcohol, methotrexate, phenytoin.'],
  ],
  b12_def: [
    'Older woman with autoimmune thyroid disease, numb feet, positive Romberg and macrocytic anaemia.',
    'Without cobalamin, methylmalonyl-CoA and homocysteine both build up, and myelin suffers.',
    ['MMA and homocysteine both high.', 'Subacute combined degeneration.', 'Stores last years.'],
  ],
  scurvy: [
    'Widower on tea and toast with swollen bleeding gums, poor healing, bruising and corkscrew hairs.',
    'Without ascorbate, proline and lysine in collagen cannot be hydroxylated.',
    ['Normal platelets and clotting tests.', 'Perifollicular haemorrhages.', 'Vitamin C also helps iron absorption.'],
  ],
  rickets: [
    'Breastfed toddler kept indoors with bowed legs, beaded ribs and a soft skull. ALP and PTH are high.',
    'Too little vitamin D leaves growing bone poorly mineralised.',
    ['Low phosphate, high PTH and ALP.', 'Rachitic rosary, craniotabes.', 'Osteomalacia in adults.'],
  ],
  vit_e_def: [
    'Teen with fat malabsorption, posterior column signs and haemolysis, with normal MCV and MMA.',
    'Without the antioxidant, red cell and neuron membranes are damaged.',
    ['Mimics B12 deficiency neurologically.', 'No megaloblastic anaemia; normal MMA.', 'Acanthocytes and haemolysis.'],
  ],
  vit_k_def: [
    'Home-born newborn with an oozing umbilical stump; PT and aPTT long, platelets normal.',
    'Clotting factors II, VII, IX and X are not gamma-carboxylated.',
    ['Newborns need a vitamin K injection.', 'Adults: antibiotics, fat malabsorption, warfarin.', 'Proteins C and S also depend on it.'],
  ],
  zinc_def: [
    'Tube-fed man with lost taste and smell, rash round the mouth and on hands and feet, and poor healing.',
    'Zinc-dependent enzymes for skin, taste and healing fail.',
    ['Acrodermatitis enteropathica is the inherited form.', 'Alopecia and hypogonadism.', 'Delayed wound healing.'],
  ],
  kwashiorkor: [
    'Toddler weaned onto cassava with a swollen belly, leg oedema, fatty liver, peeling skin and low albumin.',
    'Too little protein lowers albumin and apolipoproteins, causing oedema and a fatty liver.',
    ['Protein malnutrition with oedema.', 'Fatty liver, anaemia, skin and hair changes.', 'Contrast: marasmus has no oedema.'],
  ],
  marasmus: [
    'Toddler in a drought who is skin and bone with an old-looking face and no oedema.',
    'Total calorie deficiency uses up fat and muscle.',
    ['Severe muscle wasting.', 'No oedema; albumin near normal.', 'Contrast: kwashiorkor has oedema.'],
  ],

  // ── Metabolism ────────────────────────────────────────────────────────
  pdh_def: [
    'Floppy infant with lactic acidosis, high pyruvate and high ALANINE, with normal glucose.',
    'Pyruvate cannot become acetyl-CoA, so it turns into lactate and alanine.',
    ['X-linked.', 'Ketogenic diet (lysine and leucine).', 'Arsenic inhibits lipoic acid and mimics it.'],
  ],
  pk_def: [
    'Child with haemolysis since birth that no trigger worsens, splenomegaly and burr cells.',
    'Red cells cannot make enough ATP by glycolysis, become rigid and are destroyed in the spleen.',
    ['Autosomal recessive.', 'Chronic extravascular haemolysis.', 'Splenectomy in severe cases.'],
  ],
  g6pd_def: [
    'Man with back pain and cola-coloured urine two days after fava beans. Smear: bite cells.',
    'Without NADPH, red cells cannot keep glutathione reduced and are damaged by oxidants.',
    ['X-linked recessive; protects against malaria.', 'Triggers: fava beans, sulfa, primaquine, dapsone.', 'Heinz bodies and bite cells.'],
  ],
  fructosuria: [
    'Healthy man with a positive urine reducing-sugar test but negative glucose dipstick.',
    'Fructose cannot be trapped in cells, so it spills harmlessly into urine.',
    ['Fructokinase deficiency.', 'Autosomal recessive and benign.', 'Milder than hereditary fructose intolerance.'],
  ],
  hfi: [
    'Infant fine on breast milk who vomits and becomes hypoglycaemic after fruit juice, with a big liver.',
    'Fructose-1-phosphate traps phosphate, so glycogen breakdown and gluconeogenesis stop.',
    ['Aldolase B deficiency.', 'Autosomal recessive.', 'Remove fructose, sucrose and sorbitol.'],
  ],
  galactokinase_def: [
    'Thriving infant who does not track faces because of bilateral cataracts, with high blood galactose.',
    'Galactose becomes galactitol in the lens, which draws in water.',
    ['Milder galactose disorder.', 'Infantile cataracts only.', 'Remove galactose and lactose.'],
  ],
  classic_galactosemia: [
    'Week-old baby vomiting after breastfeeds, jaundiced with a big liver, cataracts and E coli sepsis.',
    'Galactose-1-phosphate builds up and damages liver, lens and brain.',
    ['GALT deficiency; autosomal recessive.', 'E coli sepsis in newborns.', 'Stop all galactose and lactose.'],
  ],
  lactase_def: [
    'Adult with bloating and watery diarrhoea after milk, positive breath hydrogen and low stool pH.',
    'Undigested lactose draws in water and is fermented by colon bacteria.',
    ['Osmotic diarrhoea, high stool osmotic gap.', 'Normal mucosa on biopsy.', 'Avoid dairy or take lactase.'],
  ],
  pku: [
    'Unscreened toddler with seizures, no words, eczema, very fair hair and a musty odour.',
    'Phenylalanine cannot become tyrosine, so it builds up and melanin falls.',
    ['Autosomal recessive.', 'Low-phenylalanine diet, extra tyrosine, no aspartame.', 'Maternal PKU harms the fetus.'],
  ],
  alkaptonuria: [
    'Man with stiff back and knees, urine that blackens on standing and blue-black ear cartilage.',
    'Homogentisic acid cannot be broken down and pigments connective tissue.',
    ['Homogentisate oxidase deficiency.', 'Autosomal recessive, usually benign.', 'Ochronosis causes arthralgia.'],
  ],
  msud: [
    'Newborn who vomits, becomes drowsy and seizes, with urine smelling of burnt sugar.',
    'Branched-chain ketoacids from leucine, isoleucine and valine build up.',
    ['BCKDH defect; needs thiamine.', 'Autosomal recessive.', 'Restrict leucine, isoleucine and valine.'],
  ],
  homocystinuria: [
    'Tall thin girl with learning difficulties, a lens dislocated down and in, osteoporosis and an unprovoked DVT.',
    'Homocysteine builds up, damaging collagen and vessels.',
    ['Cystathionine synthase deficiency most often.', 'Thrombosis and early atherosclerosis.', 'B6, B12, folate, cysteine, low methionine.'],
  ],
  cystinuria: [
    'Young man with his third kidney stone, hexagonal crystals and a sister with stones.',
    'The renal transporter for cystine, ornithine, lysine and arginine fails.',
    ['Autosomal recessive.', 'Cyanide-nitroprusside test.', 'Fluids and alkalinising the urine.'],
  ],
  otc_def: [
    'Newborn boy, well for a day, then vomiting and drowsy with very high ammonia, high orotic acid and low BUN.',
    'Carbamoyl phosphate cannot enter the urea cycle and is diverted to orotic acid.',
    ['Commonest urea cycle disorder.', 'X-linked; the others are autosomal recessive.', 'No megaloblastic anaemia.'],
  ],
  organic_acidemia: [
    'Infant with vomiting, floppiness, big liver, anion gap acidosis with ketones, low glucose and high ammonia.',
    'Propionyl-CoA or methylmalonyl-CoA builds up from odd-chain fats and some amino acids.',
    ['Methylmalonyl-CoA mutase defect can respond to B12.', 'Propionyl-CoA carboxylase needs biotin.', 'Low-protein diet.'],
  ],
  von_gierke: [
    'Infant who is shaky after 3 hours without food, with a doll face, huge liver, high lactate and uric acid.',
    'Glucose-6-phosphate cannot become free glucose, so fasting causes severe hypoglycaemia.',
    ['Glucose-6-phosphatase deficiency; GSD I.', 'Glucagon does not raise glucose.', 'Frequent feeds and cornstarch.'],
  ],
  pompe: [
    'Floppy infant with a large tongue, sweaty laboured feeds and a very large heart. Glucose normal.',
    'Lysosomes cannot break down glycogen, which fills heart and muscle.',
    ['Acid alpha-glucosidase deficiency; GSD II.', 'Cardiomegaly is the hallmark.', 'Enzyme replacement is available.'],
  ],
  cori: [
    'Toddler mildly shaky after missing breakfast, with a big liver, normal lactate and mildly raised CK.',
    'Glycogen with short outer branches cannot be fully broken down.',
    ['Debranching enzyme deficiency; GSD III.', 'Milder than von Gierke; normal lactate.', 'Myopathy can develop.'],
  ],
  mcardle: [
    'Young woman with cramps within minutes of sprinting, a second wind and once cola-coloured urine.',
    'Muscle cannot break down its glycogen for quick fuel.',
    ['Muscle glycogen phosphorylase deficiency; GSD V.', 'Lactate does not rise with exercise.', 'Myoglobinuria with hard exercise.'],
  ],
  fabry: [
    'Boy with burning hands and feet in the heat, little sweat, red spots round the navel and protein in urine.',
    'Globotriaosylceramide builds up in nerves, skin, kidney and vessels.',
    ['Alpha-galactosidase A deficiency.', 'X-linked recessive.', 'Kidney failure, heart disease and stroke.'],
  ],
  gaucher: [
    'Ashkenazi woman with bone pain crises, hepatosplenomegaly, pancytopenia and Erlenmeyer flask femurs.',
    'Glucocerebroside builds up in macrophages.',
    ['Glucocerebrosidase deficiency.', 'Crumpled tissue paper macrophages.', 'Enzyme replacement therapy.'],
  ],
  niemann_pick: [
    'Infant losing skills with hepatosplenomegaly and a cherry-red macula.',
    'Sphingomyelin builds up in brain, liver and spleen.',
    ['Sphingomyelinase deficiency.', 'Foam cells.', 'Autosomal recessive.'],
  ],
  tay_sachs: [
    'Infant losing skills with an exaggerated startle and a cherry-red macula, but a normal liver and spleen.',
    'GM2 ganglioside builds up in neurons.',
    ['Hexosaminidase A deficiency.', 'Onion skin lysosomes.', 'Autosomal recessive.'],
  ],
  krabbe: [
    'Very irritable, stiff infant with pale optic discs and a peripheral neuropathy.',
    'Galactocerebroside and psychosine destroy myelin-making cells.',
    ['Galactocerebrosidase deficiency.', 'Globoid cells.', 'Central and peripheral demyelination.'],
  ],
  mld: [
    'Toddler losing walking and words, with low reflexes, slow nerve conduction and white matter damage.',
    'Cerebroside sulfate builds up and damages myelin.',
    ['Arylsulfatase A deficiency.', 'Autosomal recessive.', 'Ataxia and dementia.'],
  ],
  hurler: [
    'Toddler with a coarsening face, cloudy corneas, snoring with apnoea, big liver and spleen and lost words.',
    'Heparan and dermatan sulfate build up in lysosomes.',
    ['Alpha-L-iduronidase deficiency.', 'Autosomal recessive.', 'Corneal clouding.'],
  ],
  hunter: [
    'Boy with aggression, a coarse face and stiff joints but clear corneas; maternal uncle similar.',
    'Heparan and dermatan sulfate build up in lysosomes.',
    ['Iduronate-2-sulfatase deficiency.', 'X-linked recessive.', 'No corneal clouding.'],
  ],
  carnitine_def: [
    'Weak child with hypoketotic hypoglycaemia during a tummy bug and a dilated cardiomyopathy.',
    'Long-chain fatty acids cannot enter mitochondria to be burned.',
    ['Hypoketotic hypoglycaemia.', 'Dilated cardiomyopathy and weakness.', 'Carnitine supplements.'],
  ],
  mcad: [
    'Toddler unrousable after a day of not eating, with low glucose, no ketones and high dicarboxylic acids.',
    'Medium-chain fats cannot be oxidised, so fasting cannot be covered by ketones.',
    ['Hypoketotic hypoglycaemia after fasting.', 'Can present as sudden infant death.', 'Avoid fasting.'],
  ],
  abetalipoproteinemia: [
    'Infant with bulky greasy stools, failure to thrive, acanthocytes and extremely low cholesterol.',
    'Without apoB, chylomicrons and VLDL cannot be made.',
    ['MTP deficiency; autosomal recessive.', 'Later retinitis pigmentosa and ataxia.', 'Low-fat diet and high-dose vitamin E.'],
  ],
  hyperchylo: [
    'Boy with repeated pancreatitis, eruptive xanthomas and a creamy layer on refrigerated plasma.',
    'Chylomicrons cannot be cleared, so triglycerides soar.',
    ['Lipoprotein lipase or apoC-II deficiency.', 'Autosomal recessive.', 'No raised atherosclerosis risk.'],
  ],
  fh: [
    'Slim non-smoker with an MI at 33, Achilles tendon xanthomas and corneal arcus. LDL very high.',
    'LDL receptors are absent or faulty, so LDL cannot be cleared.',
    ['Autosomal dominant; type II.', 'Homozygotes can have MIs in childhood.', 'Statins, ezetimibe, PCSK9 inhibitors.'],
  ],
  dysbeta: [
    'Man with claudication, orange palmar crease xanthomas and equally raised cholesterol and triglycerides.',
    'Remnants cannot be cleared because apoE2 binds receptors poorly.',
    ['ApoE2 homozygotes.', 'Palmar and tuberoeruptive xanthomas.', 'Premature atherosclerosis.'],
  ],
  hypertg: [
    'Woman with pancreatitis after a big meal, no xanthomas, very high VLDL and normal LDL; family similar.',
    'The liver overproduces VLDL.',
    ['Autosomal dominant; type IV.', 'Pancreatitis risk.', 'Lifestyle and fibrates.'],
  ],
};

const contrasts = {
  hfi: { von_gierke: 'Von Gierke gives hypoglycaemia whenever the child fasts, whatever is eaten, with high lactate.' },
};

export const biochem = {
  id: 'biochem', name: 'Biochemistry', icon: '🧪',
  items: fromBank(BIO_BY_ID, cases, labels, contrasts),
  chapters: BIO_CHAPTERS,
};
