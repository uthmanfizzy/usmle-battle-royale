/**
 * HY Words · Biochemistry helpers. BUZZ holds each disease's own headline
 * buzzword, so every distractor note ("Word: ...") for a disease reads the
 * same wherever it appears. word() builds an item in the shape described in
 * ./index.js and records its two lesson lines in BIOCHEM_LESSONS (merged
 * into the lessons map by index.js). Topics follow First Aid's
 * biochemistry chapter; all wording is original.
 */
export const BUZZ = {
  // Molecular & DNA repair
  'ADA-deficient SCID': 'no thymic shadow with toxic dATP in lymphocytes',
  'Lesch-Nyhan syndrome': 'self-biting boy with orange crystals in the nappy',
  'Hereditary orotic aciduria': 'megaloblastic anaemia not fixed by B12 or folate, with normal ammonia',
  'Xeroderma pigmentosum': 'thymine dimers left unrepaired, with skin cancer in childhood',
  'Lynch syndrome': 'microsatellite instability in a right-sided colon cancer',
  'Bloom syndrome': 'short stature and a sun-sensitive facial rash from a helicase defect',
  'Fanconi anaemia': 'marrow failure with absent thumbs and failed cross-link repair',
  'Hereditary breast-ovarian cancer': 'BRCA mutation with PARP-sensitive tumours',
  'Spinal muscular atrophy': 'floppy but alert baby with tongue fasciculations',
  'Familial adenomatous polyposis': 'hundreds of colon polyps in a teenager',
  'Li-Fraumeni syndrome': 'sarcoma, breast, leukaemia and adrenal cancers in one family',

  // Cell, organelles & collagen
  'I-cell disease': 'coarse face with HIGH plasma lysosomal enzymes',
  'Zellweger syndrome': 'floppy newborn with high VLCFA and a big liver',
  'Refsum disease': 'high phytanic acid with a short fourth toe',
  'Adrenoleukodystrophy': 'boy losing school skills with adrenal failure',
  'Primary ciliary dyskinesia': 'situs inversus with immotile sperm',
  'Cystic fibrosis': 'high sweat chloride and meconium ileus',
  'Osteogenesis imperfecta': 'blue sclerae with fractures mistaken for abuse',
  'Classic Ehlers-Danlos syndrome': 'stretchy skin and wide papery scars',
  'Vascular Ehlers-Danlos syndrome': 'translucent skin with arterial or bowel rupture',
  'Menkes disease': 'kinky steel-coloured hair with low copper',
  'Marfan syndrome': 'lens up and out with aortic root dilation',
  'Alport syndrome': 'haematuria and deafness with a basket-weave basement membrane',
  'Alpha-1 antitrypsin deficiency': 'basal emphysema plus cirrhosis in a non-smoker',

  // Genetic syndromes
  'Down syndrome': 'single palmar crease with duodenal atresia',
  'Edwards syndrome': 'clenched fists with overlapping fingers and rocker-bottom feet',
  'Patau syndrome': 'holoprosencephaly with cleft lip and extra fingers',
  'Cri-du-chat syndrome': 'mewing cry from a 5p deletion',
  'Williams syndrome': 'elfin face, overfriendly manner and high calcium',
  '22q11 deletion syndrome': 'absent thymus, low calcium and truncus arteriosus',
  'Prader-Willi syndrome': 'insatiable hunger after a floppy infancy',
  'Angelman syndrome': 'constant laughter, seizures and no speech',
  'Fragile X syndrome': 'long face, large ears and large testes',
  'Huntington disease': 'chorea with caudate atrophy',
  'Myotonic dystrophy': 'cannot let go of a handshake',
  'Friedreich ataxia': 'ataxia with high arches and a thick heart',
  'Duchenne muscular dystrophy': 'Gowers sign with big calves in a young boy',
  'Becker muscular dystrophy': 'milder dystrophy from an in-frame deletion',
  'Rett syndrome': 'girl who loses speech and wrings her hands',
  'MERRF': 'myoclonic epilepsy with ragged red fibres',
  'MELAS': 'stroke-like episodes with lactic acidosis in a young adult',
  'Leber hereditary optic neuropathy': 'painless central vision loss in both eyes of a young man',
  'McCune-Albright syndrome': 'jagged cafe-au-lait spots, bone dysplasia and early puberty',

  // Vitamins & nutrition
  'Vitamin A deficiency': 'night blindness with Bitot spots',
  'Vitamin A toxicity': 'raised intracranial pressure from too much retinoid',
  'Wernicke encephalopathy': 'confusion, ophthalmoplegia and ataxia in a drinker',
  'Korsakoff syndrome': 'confabulation with mammillary body damage',
  'Wet beriberi': 'high-output heart failure on polished rice',
  'Dry beriberi': 'symmetric neuropathy and wasting from thiamine lack',
  'Riboflavin deficiency': 'cracked lips with corneal vascularisation',
  'Pellagra': 'diarrhoea, dementia and a dermatitis necklace',
  'Hartnup disease': 'pellagra-like rash with neutral amino acids in the urine',
  'Pyridoxine deficiency': 'sideroblastic anaemia and seizures on isoniazid',
  'Pantothenic acid deficiency': 'burning feet with dermatitis and adrenal insufficiency',
  'Biotin deficiency': 'raw egg whites causing dermatitis and hair loss',
  'Folate deficiency': 'megaloblastic anaemia with normal methylmalonic acid',
  'Vitamin B12 deficiency': 'subacute combined degeneration with high methylmalonic acid',
  'Scurvy': 'corkscrew hairs with bleeding gums',
  'Rickets': 'rachitic rosary with bowed legs',
  'Osteomalacia': 'adult bone pain with soft, poorly mineralised bone',
  'Vitamin E deficiency': 'posterior column loss with haemolysis and normal MMA',
  'Vitamin K deficiency': 'newborn bleeding with a long PT and no birth injection',
  'Zinc deficiency': 'lost taste and smell with a rash round body openings',
  'Kwashiorkor': 'swollen belly and oedema from too little protein',
  'Marasmus': 'skin and bones without oedema',
  'Niacin excess': 'flushing that aspirin prevents',

  // Sugars, energy & toxins
  'PDH complex deficiency': 'lactic acidosis with high alanine in an infant',
  'Pyruvate kinase deficiency': 'lifelong haemolysis with burr cells and no trigger',
  'G6PD deficiency': 'bite cells and Heinz bodies after fava beans',
  'Essential fructosuria': 'reducing sugar in the urine with no symptoms',
  'Hereditary fructose intolerance': 'vomiting and hypoglycaemia after fruit juice',
  'Galactokinase deficiency': 'cataracts in an otherwise healthy infant',
  'Classic galactosemia': 'jaundice, cataracts and E coli sepsis after milk',
  'Lactase deficiency': 'bloating after milk with a positive hydrogen breath test',
  'Sorbitol accumulation': 'diabetic cataracts and neuropathy via aldose reductase',
  'Arsenic poisoning': 'garlic breath with rice-water stools',
  'Cyanide poisoning': 'bitter almonds and bright red venous blood',
  'Salicylate overdose': 'tinnitus and fever from uncoupled mitochondria',
  'Methanol poisoning': 'blurred vision after drinking washer fluid',
  'Alcohol-induced hypoglycaemia': 'fasting hypoglycaemia and fatty liver after a binge',

  // Amino acids & urea cycle
  'Phenylketonuria': 'musty odour with fair hair and eczema',
  'Malignant PKU (BH4 deficiency)': 'high phenylalanine with seizures despite a good diet',
  'Albinism': 'no melanin from a tyrosinase defect',
  'Alkaptonuria': 'urine that blackens on standing',
  'Maple syrup urine disease': 'burnt-sugar urine in a sick newborn',
  'Homocystinuria': 'lens down and in with unprovoked clots',
  'Cystinuria': 'hexagonal crystals and recurrent stones',
  'OTC deficiency': 'hyperammonaemia with high orotic acid',
  'NAGS deficiency': 'hyperammonaemia with normal orotic acid',
  'Methylmalonic acidemia': 'newborn ketoacidosis with very high methylmalonic acid',
  'Propionic acidemia': 'newborn ketoacidosis with LOW methylmalonic acid',

  // Storage diseases
  'Von Gierke disease': 'doll face, huge liver, high lactate and urate',
  'Pompe disease': 'floppy infant with a massive heart',
  'Cori disease': 'milder von Gierke with normal lactate',
  'McArdle disease': 'second wind with no lactate rise on exercise',
  'Andersen disease': 'long unbranched glycogen with cirrhosis in infancy',
  'Fabry disease': 'angiokeratomas with burning hands and feet',
  'Gaucher disease': 'crumpled tissue paper macrophages',
  'Niemann-Pick disease': 'cherry-red spot WITH a big liver and spleen',
  'Tay-Sachs disease': 'cherry-red spot with NO organomegaly',
  'Krabbe disease': 'globoid cells and optic atrophy',
  'Metachromatic leukodystrophy': 'sulfatides in the urine with demyelination',
  'Hurler syndrome': 'coarse face with corneal clouding',
  'Hunter syndrome': 'aggressive boy with clear corneas',

  // Lipids & fat oxidation
  'Primary carnitine deficiency': 'hypoketotic hypoglycaemia with a dilated heart',
  'MCAD deficiency': 'hypoketotic hypoglycaemia after a fast in a toddler',
  'Abetalipoproteinemia': 'acanthocytes with no apoB lipoproteins',
  'Type I hyperchylomicronemia': 'creamy plasma layer with pancreatitis',
  'Familial hypercholesterolemia': 'Achilles xanthomas and very high LDL',
  'Type III dysbetalipoproteinemia': 'palmar crease xanthomas with apoE2',
  'Type IV hypertriglyceridemia': 'high VLDL with pancreatitis and no xanthomas',
};

export const BIOCHEM_LESSONS = {};

export function word(id, ch, q, a, n, why, recall) {
  if (!BUZZ[a]) throw new Error(`${id}: no buzzword for answer ${a}`);
  const w = {};
  for (const o of n) {
    if (!BUZZ[o]) throw new Error(`${id}: no buzzword for ${o}`);
    w[o] = `Word: ${BUZZ[o]}.`;
  }
  BIOCHEM_LESSONS[id] = [why, recall];
  return { id, ch, q, a, n, k: why, w };
}
