/**
 * HY Pathology · Biochemistry — metabolism and nutrition: sugars, glycogen,
 * mitochondria, nucleotides and the urea cycle, amino acids, lipids and
 * vitamin cofactors. The answer is the mechanism. Format: see pathoCases.js.
 * All wording is original.
 */
export default [
  // ── Sugars and NADPH ───────────────────────────────────────────────────
  {
    id: 'pb_f1p', name: 'Aldolase B deficiency (fructose-1-phosphate traps phosphate)', chapter: 'pb-sugar', tag: 'Hereditary fructose intolerance',
    s: 'A 7-month-old was well on breast milk but now **vomits, sweats and becomes drowsy** soon after starting **fruit juice**. Blood glucose is **low** and the liver is enlarged. The urine dipstick for glucose is negative, but **urine reducing substances are positive**.',
    w: {
      'vomits, sweats and becomes drowsy': 'Adrenergic and neuroglycopenic symptoms of hypoglycaemia.',
      'fruit juice': 'Fructose (also from sucrose and sorbitol) is turned into fructose-1-phosphate by fructokinase; aldolase B should then split it.',
      'low': 'Fructose-1-phosphate builds up and ties up phosphate, leaving too little free phosphate for glycogenolysis and gluconeogenesis.',
      'urine reducing substances are positive': 'Fructose spills into urine. Dipsticks test only for glucose; a reducing-sugar test detects fructose.',
    },
    x: 'In hereditary fructose intolerance (autosomal recessive), aldolase B is deficient. After fructose, sucrose or sorbitol, fructose-1-phosphate accumulates, phosphate runs short, and glycogenolysis and gluconeogenesis stall: hypoglycaemia, vomiting, jaundice, hepatomegaly and eventually cirrhosis. Symptoms appear only after eating fruit, juice or honey. Treatment: remove fructose, sucrose and sorbitol.',
    hy: ['Hereditary fructose intolerance: aldolase B; fructose-1-phosphate traps phosphate → hypoglycaemia after fructose.'],
    lookalikes: {
      pb_fructokinase: 'Fructokinase deficiency leaves fructose unphosphorylated; it spills into urine with no symptoms.',
      pb_galt: 'Classic galactosaemia begins with milk feeds in the newborn, with cataracts and E. coli sepsis.',
      pb_g6pase: 'Von Gierke disease causes hypoglycaemia after a few hours of fasting, not after fruit.',
    },
    vs: 'pb_fructokinase',
  },
  {
    id: 'pb_fructokinase', name: 'Fructokinase deficiency', chapter: 'pb-sugar', tag: 'Essential fructosuria',
    s: 'A healthy 10-year-old has a **positive urine test for reducing sugars** at a school check, but the **dipstick for glucose is negative**. He has **no symptoms**, even after eating fruit. Fructose is found in his blood and urine.',
    w: {
      'positive urine test for reducing sugars': 'A non-specific test that picks up any reducing sugar, including fructose.',
      'dipstick for glucose is negative': 'Dipsticks use glucose oxidase, which reacts only with glucose.',
      'no symptoms': 'Without fructokinase, fructose is not trapped in liver cells; hexokinase slowly turns it into fructose-6-phosphate instead, so nothing toxic accumulates.',
    },
    x: 'Essential fructosuria (autosomal recessive) is a harmless deficiency of fructokinase. Fructose is not trapped in cells and appears in blood and urine; hexokinase becomes the main route for fructose metabolism. No treatment is needed.',
    hy: ['The kinase deficiencies (fructokinase, galactokinase) are the milder ones ("kinase is kinder").'],
    lookalikes: {
      pb_f1p: 'Aldolase B deficiency causes hypoglycaemia and liver damage after fructose.',
      pb_galk: 'Galactokinase deficiency is also mild, but galactitol causes cataracts in infancy.',
      pb_galt: 'Classic galactosaemia makes a newborn very ill after milk feeds.',
    },
    vs: 'pb_f1p',
  },
  {
    id: 'pb_galt', name: 'Galactose-1-phosphate uridyltransferase deficiency', chapter: 'pb-sugar', tag: 'Classic galactosaemia',
    s: 'A 6-day-old breastfed baby has **vomiting, jaundice and an enlarged liver** and is not gaining weight. The eyes show **early cataracts**. A blood culture grows **E. coli**.',
    w: {
      'vomiting, jaundice and an enlarged liver': 'Once milk is started (lactose = glucose + galactose), galactose-1-phosphate and other toxic products build up in liver, kidney and brain.',
      'early cataracts': 'Excess galactose is reduced by aldose reductase to galactitol, which draws water into the lens.',
      'E. coli': 'Newborns with galactosaemia are prone to E. coli sepsis.',
    },
    x: 'Classic galactosaemia (autosomal recessive) is a deficiency of galactose-1-phosphate uridyltransferase. Symptoms begin when the infant is fed: failure to thrive, jaundice, hepatomegaly, infantile cataracts and intellectual disability, with a risk of E. coli sepsis. Treatment: remove galactose and lactose from the diet.',
    hy: ['Galactosaemia: galactose-1-phosphate uridyltransferase; jaundice, hepatomegaly, cataracts, E. coli sepsis after milk feeds.'],
    lookalikes: {
      pb_galk: 'Galactokinase deficiency causes cataracts in an otherwise well baby.',
      pb_f1p: 'Aldolase B deficiency causes symptoms only after fructose is introduced at weaning.',
      pb_fructokinase: 'Fructokinase deficiency causes no symptoms.',
    },
    vs: 'pb_galk',
  },
  {
    id: 'pb_galk', name: 'Galactokinase deficiency', chapter: 'pb-sugar', tag: 'Mild galactosaemia',
    s: 'A thriving 4-month-old **does not follow objects** with her eyes. Both lenses have **cataracts**. Her liver tests, growth and development are otherwise normal. **Galactose is found in her blood and urine**.',
    w: {
      'does not follow objects': 'Cataracts may first show as failure to track objects or to develop a social smile.',
      'cataracts': 'Galactose that cannot be phosphorylated is converted by aldose reductase to galactitol, an osmotically active sugar alcohol trapped in the lens.',
      'Galactose is found in her blood and urine': 'Galactose is not trapped as galactose-1-phosphate, so it stays in the blood and spills into urine.',
    },
    x: 'Galactokinase deficiency (autosomal recessive) is a relatively mild condition. Galactitol accumulates if the diet contains galactose, causing infantile cataracts; galactose appears in blood and urine. The liver and brain are spared because galactose-1-phosphate does not build up.',
    hy: ['Galactokinase deficiency: cataracts only; classic galactosaemia (uridyltransferase): cataracts plus liver failure, intellectual disability and sepsis.'],
    lookalikes: {
      pb_galt: 'Classic galactosaemia also causes cataracts but with liver failure and sepsis.',
      pb_sorbitol: 'Sorbitol buildup from high glucose causes cataracts in adults with diabetes.',
      pb_fructokinase: 'Fructokinase deficiency is harmless fructose in the urine.',
    },
    vs: 'pb_galt',
  },
  {
    id: 'pb_sorbitol', name: 'Sorbitol accumulation via aldose reductase', chapter: 'pb-sugar', tag: 'Diabetic cataract and neuropathy',
    s: 'A 45-year-old with poorly controlled type 1 diabetes (HbA1c 11%) has **early cataracts**, a **burning neuropathy in both feet** and retinopathy. The affected tissues have **aldose reductase but little sorbitol dehydrogenase**.',
    w: {
      'early cataracts': 'With high glucose, aldose reductase (using NADPH) turns glucose into sorbitol, which cannot leave the cell and draws in water.',
      'burning neuropathy in both feet': 'Schwann cells also have only aldose reductase, so sorbitol builds up and causes osmotic damage.',
      'aldose reductase but little sorbitol dehydrogenase': 'Liver, ovaries and seminal vesicles have both enzymes and turn sorbitol into fructose; lens, retina, kidneys and Schwann cells have only aldose reductase.',
    },
    x: 'Cells can trap glucose by converting it to sorbitol with aldose reductase. Tissues that lack enough sorbitol dehydrogenase cannot clear it, so in chronic hyperglycaemia sorbitol accumulates and causes osmotic damage: cataracts, retinopathy and peripheral neuropathy. High galactose is converted to galactitol by the same enzyme.',
    hy: ['Only aldose reductase: Lens, Retina, Kidneys, Schwann cells ("LARKS"). Both enzymes: liver, ovaries, seminal vesicles.'],
    lookalikes: {
      pb_galk: 'Galactokinase deficiency causes cataracts in infants through galactitol, not sorbitol.',
      pb_galt: 'Classic galactosaemia causes cataracts with liver failure in newborns.',
      pb_g6pd: 'G6PD deficiency lowers NADPH in red cells, causing haemolysis, not cataracts.',
    },
    vs: 'pb_galk',
  },
  {
    id: 'pb_g6pd', name: 'Failure to regenerate NADPH (G6PD deficiency)', chapter: 'pb-sugar', tag: 'G6PD deficiency',
    s: 'A 25-year-old man of West African descent develops **dark urine and jaundice** two days after starting **nitrofurantoin**. The blood smear shows **bite cells**, and a supravital stain shows **Heinz bodies**.',
    w: {
      'dark urine and jaundice': 'Red cells break down in the vessels, releasing haemoglobin into the urine and raising bilirubin.',
      'nitrofurantoin': 'Oxidant drugs (sulfonamides, nitrofurantoin, primaquine, dapsone), fava beans and infection generate peroxides inside red cells.',
      'bite cells': 'Splenic macrophages pluck out the Heinz bodies, leaving a bite-shaped defect.',
      'Heinz bodies': 'Without NADPH from the pentose phosphate pathway, glutathione cannot be kept reduced; peroxides then denature haemoglobin, which clumps.',
    },
    x: 'G6PD is the rate-limiting enzyme of the pentose phosphate pathway, the red cell\'s only source of NADPH. NADPH keeps glutathione reduced so it can neutralise peroxides. G6PD deficiency (X-linked recessive, the most common human enzyme deficiency, frequent where malaria was common) causes episodes of haemolysis after oxidant stress; infection is the most common trigger.',
    hy: ['G6PD deficiency: X-linked recessive; Heinz bodies and bite cells after infection, fava beans, sulfonamides, nitrofurantoin or primaquine.'],
    lookalikes: {
      pb_vitE: 'Vitamin E deficiency also causes oxidative haemolysis, but with acanthocytes and neurological signs, not drug-triggered bite cells.',
      pb_sorbitol: 'Aldose reductase also uses NADPH, but its overactivity damages lens and nerves, not red cells.',
      pb_galt: 'Classic galactosaemia causes jaundice in newborns after milk, not haemolysis after a drug.',
    },
    vs: 'pb_vitE',
  },

  // ── Glycogen ───────────────────────────────────────────────────────────
  {
    id: 'pb_g6pase', name: 'Glucose-6-phosphatase deficiency', chapter: 'pb-glycogen', tag: 'Von Gierke disease (GSD I)',
    s: 'A 4-month-old has **seizures from low glucose** a few hours after feeds, a round doll-like face and a **very large liver and kidneys**. Blood shows high **lactate, triglycerides and uric acid**. Glucagon does not raise the glucose.',
    w: {
      'seizures from low glucose': 'The last step of both glycogenolysis and gluconeogenesis (glucose-6-phosphate to glucose, in the ER) is blocked, so the liver cannot release glucose between meals.',
      'very large liver and kidneys': 'Glycogen piles up in liver and kidney.',
      'lactate, triglycerides and uric acid': 'Trapped glucose-6-phosphate is pushed down glycolysis to lactate and into fat synthesis and the pentose pathway; extra purine turnover raises uric acid.',
    },
    x: 'In von Gierke disease (autosomal recessive), glucose-6-phosphatase is missing, so neither glycogenolysis nor gluconeogenesis can release free glucose. Severe fasting hypoglycaemia, markedly increased glycogen in liver and kidneys, high lactate, triglycerides and uric acid (gout), and hepatomegaly. Treatment: frequent oral glucose or cornstarch; avoid fructose and galactose.',
    hy: ['Glycogen storage diseases ("Very Poor Carbohydrate Metabolism"): von Gierke I, Pompe II, Cori III, McArdle V; Andersen IV = branching enzyme. Types I–V are autosomal recessive.'],
    lookalikes: {
      pb_debrancher: 'Cori disease is milder with normal lactate, because gluconeogenesis still works.',
      pb_gaa: 'Pompe disease stores glycogen in lysosomes of heart and muscle; glucose is normal.',
      pb_f1p: 'Aldolase B deficiency causes hypoglycaemia after fructose, not after fasting.',
    },
    vs: 'pb_debrancher',
  },
  {
    id: 'pb_gaa', name: 'Lysosomal acid α-1,4-glucosidase deficiency', chapter: 'pb-glycogen', tag: 'Pompe disease (GSD II)',
    s: 'A 3-month-old is **floppy**, feeds poorly and has a large tongue. Chest X-ray shows a **massive heart**, and the ECG shows huge QRS complexes. Blood glucose is **normal**.',
    w: {
      'floppy': 'Glycogen fills the lysosomes of skeletal muscle.',
      'massive heart': 'Lysosomes in heart muscle swell with glycogen, causing cardiomyopathy and early death ("Pompe trashes the pump").',
      'normal': 'Only the small lysosomal route of glycogen breakdown is lost; glycogenolysis in the cytosol still maintains blood glucose.',
    },
    x: 'Pompe disease (autosomal recessive) is a deficiency of lysosomal acid α-1,4-glucosidase (acid maltase). Glycogen accumulates in lysosomes of heart, muscle and liver: cardiomyopathy, hypotonia, exercise intolerance, an enlarged tongue and, in the infant form, early death.',
    hy: ['Pompe: lysosomal acid maltase; heart, liver and muscle; blood glucose normal.'],
    lookalikes: {
      pb_myophos: 'McArdle disease affects older patients with cramps on exercise and no heart disease.',
      pb_g6pase: 'Von Gierke disease causes severe fasting hypoglycaemia with a huge liver.',
      pb_brancher: 'Andersen disease makes long, unbranched glycogen and causes cirrhosis.',
    },
    vs: 'pb_myophos',
  },
  {
    id: 'pb_debrancher', name: 'Debranching enzyme deficiency', chapter: 'pb-glycogen', tag: 'Cori disease (GSD III)',
    s: 'A 2-year-old has a large liver and **mild fasting hypoglycaemia** with **normal blood lactate**. His muscles are weak and CK is high. Liver glycogen has **many short outer branches**.',
    w: {
      'mild fasting hypoglycaemia': 'Glycogen phosphorylase still releases glucose from the outer chains until four residues remain on each branch; only the branch points are stuck.',
      'normal blood lactate': 'Gluconeogenesis is intact, unlike von Gierke disease, so lactate is used to make glucose.',
      'many short outer branches': 'Debranching enzyme (4-α-D-glucanotransferase plus α-1,6-glucosidase) moves three residues and frees the last one; without it, limit dextrin-like structures accumulate.',
    },
    x: 'Cori disease (autosomal recessive) is a deficiency of the debranching enzymes. It looks like a milder von Gierke disease, with normal blood lactate because gluconeogenesis works. Limit dextrin-like structures accumulate in the cytosol, causing hepatomegaly, sometimes cirrhosis and hepatic adenomas, and cardiomyopathy.',
    hy: ['Limit dextrin: the 2–4 residues left on a branch after glycogen phosphorylase has shortened it.'],
    lookalikes: {
      pb_g6pase: 'Von Gierke disease causes severe hypoglycaemia with high lactate, triglycerides and urate.',
      pb_brancher: 'Andersen disease makes glycogen with too few branches.',
      pb_gaa: 'Pompe disease stores glycogen in lysosomes and affects the heart in infancy.',
    },
    vs: 'pb_g6pase',
  },
  {
    id: 'pb_myophos', name: 'Muscle glycogen phosphorylase deficiency', chapter: 'pb-glycogen', tag: 'McArdle disease (GSD V)',
    s: 'A 20-year-old has **painful muscle cramps** in the first minutes of exercise and **red-brown urine** after a hard workout. If he rests briefly he can carry on (**second wind**). On a forearm exercise test, **venous lactate does not rise** but ammonia does.',
    w: {
      'painful muscle cramps': 'Muscle cannot break down its own glycogen for quick fuel.',
      'red-brown urine': 'Damaged muscle releases myoglobin, which can injure the kidneys.',
      'second wind': 'After a few minutes, increased blood flow brings glucose and fatty acids from elsewhere.',
      'venous lactate does not rise': 'No glucose-1-phosphate from glycogen means no glycolysis and no lactate; ammonia still rises normally.',
    },
    x: 'McArdle disease (autosomal recessive) is a deficiency of skeletal muscle glycogen phosphorylase (myophosphorylase). Muscle glycogen is increased but cannot be broken down: painful cramps, myoglobinuria with strenuous exercise and arrhythmias from electrolyte disturbance. Blood glucose is normal.',
    hy: ['McArdle: myophosphorylase; flat venous lactate curve with a normal rise in ammonia on exercise; second-wind phenomenon.'],
    lookalikes: {
      pb_carnitine: 'Fatty acid transport defects cause weakness with fasting or illness, not cramps in the first minutes of exercise.',
      pb_gaa: 'Pompe disease presents in infancy with a huge heart.',
      pb_debrancher: 'Cori disease causes liver enlargement and mild hypoglycaemia as well as muscle weakness.',
    },
    vs: 'pb_carnitine',
  },
  {
    id: 'pb_brancher', name: 'Branching enzyme deficiency', chapter: 'pb-glycogen', tag: 'Andersen disease (GSD IV)',
    s: 'A 10-month-old who is **failing to thrive** has an enlarged liver and spleen and is developing **cirrhosis**. Liver glycogen is **long, unbranched and plant-like**. Blood glucose was normal until late.',
    w: {
      'failing to thrive': 'The usual first sign, in early infancy.',
      'cirrhosis': 'The abnormal, poorly soluble glycogen injures hepatocytes and triggers fibrosis.',
      'long, unbranched and plant-like': 'Branching enzyme moves a block of α-1,4-linked residues to make α-1,6 branches; without it, chains are long and straight (amylopectin-like).',
    },
    x: 'Andersen disease (autosomal recessive) is a deficiency of branching enzyme. It most often presents with hepatosplenomegaly and failure to thrive in early infancy, then cirrhosis, muscle weakness, hypotonia and cardiomyopathy, with death in early childhood. Hypoglycaemia occurs late.',
    hy: ['Andersen = Branching enzyme; Cori = Debranching enzyme ("ABCD").'],
    lookalikes: {
      pb_debrancher: 'Cori disease leaves glycogen with too many short branches.',
      pb_g6pase: 'Von Gierke disease causes severe fasting hypoglycaemia from the start.',
      pb_gaa: 'Pompe disease presents with a huge heart and floppiness.',
    },
    vs: 'pb_debrancher',
  },

  // ── Mitochondria and energy ────────────────────────────────────────────
  {
    id: 'pb_pdh', name: 'Pyruvate dehydrogenase complex deficiency', chapter: 'pb-energy', tag: 'X-linked; lactic acidosis',
    s: 'A 2-month-old boy has poor tone, developmental delay and episodes of fast breathing. **Lactate and alanine are high**. His symptoms improve on a **ketogenic (high-fat) diet**.',
    w: {
      'Lactate and alanine are high': 'Pyruvate cannot become acetyl-CoA, so it is shunted to lactate (by LDH) and alanine (by ALT).',
      'ketogenic (high-fat) diet': 'Fats and the purely ketogenic amino acids lysine and leucine make acetyl-CoA without going through pyruvate dehydrogenase.',
    },
    x: 'The pyruvate dehydrogenase complex links glycolysis to the TCA cycle: pyruvate + NAD+ + CoA → acetyl-CoA + CO2 + NADH. It needs five cofactors: thiamine pyrophosphate (B1), lipoic acid, CoA (B5), FAD (B2) and NAD+ (B3). Deficiency (X-linked) causes neurologic defects, lactic acidosis and high alanine from infancy. Treatment: more ketogenic nutrients, plus thiamine and lipoic acid.',
    hy: ['PDH cofactors: thiamine pyrophosphate, lipoic acid, CoA, FAD, NAD+. α-ketoglutarate dehydrogenase uses the same five.'],
    lookalikes: {
      pb_thiamine: 'Thiamine deficiency also blocks PDH, but follows alcohol overuse or malnutrition, with confusion and ataxia.',
      pb_arsenic: 'Arsenic blocks lipoic acid in a poisoned adult with garlic breath and diarrhoea.',
      pb_complex4: 'Respiratory chain blocks (cyanide, CO) cause sudden collapse with lactic acidosis.',
    },
    vs: 'pb_thiamine',
  },
  {
    id: 'pb_arsenic', name: 'Inhibition of lipoic acid (arsenic)', chapter: 'pb-energy', tag: 'Arsenic poisoning',
    s: 'A 50-year-old man has vomiting, watery diarrhoea and a **garlic smell on his breath**. His ECG shows **QT prolongation**. Over months his partner has noticed **darkened skin with scattered pale spots**. **Lactate is high**.',
    w: {
      'garlic smell on his breath': 'A classic sign of arsenic poisoning.',
      'QT prolongation': 'Arsenic affects cardiac ion channels and can trigger torsades de pointes.',
      'darkened skin with scattered pale spots': 'Chronic arsenic exposure causes pigment changes, thickened palms and soles, and skin cancer.',
      'Lactate is high': 'Arsenic binds lipoic acid in pyruvate dehydrogenase and α-ketoglutarate dehydrogenase, so pyruvate cannot enter the TCA cycle and becomes lactate.',
    },
    x: 'Arsenic binds the thiol groups of lipoic acid, a cofactor of the pyruvate dehydrogenase complex and α-ketoglutarate dehydrogenase, shutting down aerobic metabolism. Clues: vomiting and diarrhoea, garlic breath, QT prolongation and, with chronic exposure, pigment changes and skin cancer.',
    hy: ['Arsenic inhibits lipoic acid: garlic breath, vomiting and diarrhoea, QT prolongation, skin pigment changes and skin cancer.'],
    lookalikes: {
      pb_complex4: 'Cyanide blocks complex IV and causes sudden collapse, with bright red venous blood.',
      pb_pdh: 'Inherited PDH deficiency presents in infancy with lactic acidosis and neurologic defects.',
      pb_uncoupling: 'Uncouplers such as salicylate cause fever, with oxygen use high and ATP low.',
    },
    vs: 'pb_complex4',
  },
  {
    id: 'pb_uncoupling', name: 'Uncoupling of oxidative phosphorylation', chapter: 'pb-energy', tag: 'Salicylate overdose',
    s: 'A 17-year-old swallowed a bottle of aspirin. She has a **temperature of 39.8 °C** without infection, rapid breathing, ringing in the ears and an anion gap acidosis. Her **oxygen use is high but ATP production is low**.',
    w: {
      'temperature of 39.8 °C': 'When protons leak back across the inner mitochondrial membrane without passing ATP synthase, the energy of the gradient is released as heat.',
      'oxygen use is high but ATP production is low': 'Electron transport carries on and even speeds up, but the proton gradient that should drive ATP synthase is lost.',
    },
    x: 'Normally, electron transport pumps protons to build a gradient, and ATP synthase uses it to make ATP. Uncouplers make the inner membrane leaky to protons: electron transport and oxygen use continue, ATP synthesis falls and heat is produced. Uncoupling proteins do this physiologically in brown fat; aspirin overdose does it pathologically and causes hyperthermia.',
    hy: ['Electron transport inhibitors (cyanide, CO) stop oxygen use and ATP; uncouplers (aspirin overdose, brown fat UCP) keep oxygen use going, stop ATP and make heat.'],
    lookalikes: {
      pb_complex4: 'Complex IV inhibitors stop oxygen use altogether, so venous blood stays bright red.',
      pb_arsenic: 'Arsenic blocks lipoic acid-dependent enzymes upstream of the electron transport chain.',
      pb_nadh: 'A high NADH/NAD+ ratio from alcohol causes hypoglycaemia and lactic acidosis without fever.',
    },
    vs: 'pb_complex4',
  },
  {
    id: 'pb_complex4', name: 'Inhibition of complex IV (cytochrome c oxidase)', chapter: 'pb-energy', tag: 'Cyanide / carbon monoxide',
    s: 'A firefighter pulled from a burning furniture warehouse is confused, with a **lactate of 12 mmol/L**. His **venous blood is bright red**, with an oxygen saturation close to arterial. Pulse oximetry reads 99%.',
    w: {
      'lactate of 12 mmol/L': 'With complex IV blocked, electrons cannot reach oxygen, oxidative phosphorylation stops, and cells fall back on anaerobic glycolysis.',
      'venous blood is bright red': 'Tissues cannot use the oxygen delivered to them, so it stays in the venous blood.',
    },
    x: 'Complex IV (cytochrome c oxidase) hands electrons to oxygen, the final acceptor. Cyanide and carbon monoxide inhibit it, so electron transport and ATP synthesis stop and oxygen is not used. Burning plastics and furniture release both. Cyanide is treated with hydroxocobalamin, or nitrites plus thiosulfate.',
    hy: ['NADH electrons enter at complex I (≈2.5 ATP); FADH2 enters at complex II, succinate dehydrogenase (≈1.5 ATP). Complex IV is inhibited by cyanide and CO.'],
    lookalikes: {
      pb_uncoupling: 'Uncouplers keep oxygen use high while ATP falls, producing fever.',
      pb_arsenic: 'Arsenic blocks lipoic acid in PDH, with garlic breath and diarrhoea.',
      pb_pdh: 'PDH deficiency is an inherited cause of lactic acidosis in infancy.',
    },
    vs: 'pb_uncoupling',
  },
  {
    id: 'pb_nadh', name: 'Raised NADH/NAD+ ratio from ethanol', chapter: 'pb-energy', tag: 'Alcohol: hypoglycaemia, lactic acidosis',
    s: 'A 40-year-old man has drunk heavily for 3 days without eating. He is found confused with a **glucose of 40 mg/dL**, raised **lactate and ketones**, and a **fatty liver**.',
    w: {
      'glucose of 40 mg/dL': 'Excess NADH drives oxaloacetate to malate and pyruvate to lactate, starving gluconeogenesis of its substrates.',
      'lactate and ketones': 'NADH pushes pyruvate to lactate and slows the TCA cycle, so acetyl-CoA is diverted into ketone bodies.',
      'fatty liver': 'NADH favours conversion of DHAP to glycerol-3-phosphate, and acetyl-CoA goes into fatty acid synthesis; together they make triglycerides.',
    },
    x: 'Alcohol dehydrogenase and acetaldehyde dehydrogenase both reduce NAD+ to NADH. The high NADH/NAD+ ratio in the liver causes lactic acidosis, fasting hypoglycaemia (less gluconeogenesis), ketoacidosis and hepatic steatosis. NAD+ is the limiting reagent, and alcohol dehydrogenase works at zero-order kinetics.',
    hy: ['Fomepizole inhibits alcohol dehydrogenase (antidote for methanol and ethylene glycol); disulfiram inhibits acetaldehyde dehydrogenase.'],
    lookalikes: {
      pb_thiamine: 'Thiamine deficiency in alcohol use disorder causes confusion, eye signs and ataxia, made worse by glucose.',
      pb_pdh: 'PDH deficiency is inherited lactic acidosis in infancy.',
      pb_complex4: 'Complex IV inhibitors stop oxygen use, causing sudden collapse.',
    },
    vs: 'pb_thiamine',
  },
  {
    id: 'pb_thiamine', name: 'Loss of thiamine-dependent enzymes', chapter: 'pb-energy', tag: 'Wernicke encephalopathy (B1)',
    s: 'A malnourished man with alcohol use disorder is given **IV dextrose** for low glucose. An hour later he is confused, with **nystagmus, eye movement palsies and an unsteady gait**. His **red cell transketolase activity rises after B1 is given**.',
    w: {
      'IV dextrose': 'Extra glucose increases flux through enzymes that need thiamine pyrophosphate; without thiamine they stall and the brain runs out of ATP. Give thiamine before dextrose.',
      'nystagmus, eye movement palsies and an unsteady gait': 'Highly aerobic brain tissue is hit first, especially the mammillary bodies and medial thalamus.',
      'red cell transketolase activity rises after B1 is given': 'Transketolase in the pentose phosphate pathway needs thiamine pyrophosphate; a rise after B1 confirms the deficiency.',
    },
    x: 'Thiamine pyrophosphate is the cofactor for branched-chain ketoacid dehydrogenase, α-ketoglutarate dehydrogenase, pyruvate dehydrogenase and transketolase. Deficiency impairs glucose breakdown, made worse by a glucose infusion: Wernicke encephalopathy (confusion, ophthalmoplegia or nystagmus, ataxia), Korsakoff syndrome, dry beriberi (neuropathy) and wet beriberi (high-output heart failure).',
    hy: ['Thiamine pyrophosphate enzymes ("Be APT"): branched-chain ketoacid dehydrogenase, α-KG dehydrogenase, pyruvate dehydrogenase, transketolase.'],
    lookalikes: {
      pb_nadh: 'A high NADH/NAD+ ratio after drinking causes hypoglycaemia and lactic acidosis, but no eye signs that worsen with glucose.',
      pb_pdh: 'Inherited PDH deficiency presents in infancy and does not respond to a test dose of thiamine.',
      pb_b12: 'B12 deficiency causes dorsal column loss and anaemia over months, not acute eye palsies.',
    },
    vs: 'pb_nadh',
  },

  // ── Nucleotides and urea cycle ─────────────────────────────────────────
  {
    id: 'pb_otc', name: 'Ornithine transcarbamylase deficiency', chapter: 'pb-nitrogen', tag: 'X-linked urea cycle defect',
    s: 'A 3-day-old boy becomes sleepy, vomits and breathes fast. **Ammonia is 400 μmol/L**, **BUN is low** and **urine orotic acid is high**. There is **no megaloblastic anaemia**.',
    w: {
      'Ammonia is 400 μmol/L': 'Without OTC, carbamoyl phosphate cannot combine with ornithine, so nitrogen is not turned into urea.',
      'BUN is low': 'Little urea is made.',
      'urine orotic acid is high': 'Excess carbamoyl phosphate leaves the mitochondria and enters pyrimidine synthesis, making orotic acid.',
      'no megaloblastic anaemia': 'Pyrimidine synthesis is fed, not blocked, unlike hereditary orotic aciduria.',
    },
    x: 'OTC deficiency is the most common urea cycle disorder and, unlike the others (autosomal recessive), is X-linked recessive. Ammonia cannot be cleared, and carbamoyl phosphate spills into pyrimidine synthesis as orotic acid. It usually presents in the first few days of life, but can present later.',
    hy: ['High ammonia: depletes α-ketoglutarate (TCA cycle), lowers glutamate, raises GABA and glutamine (cerebral oedema). Treat with low-protein diet, lactulose, rifaximin, and benzoate or phenylbutyrate.'],
    lookalikes: {
      pb_ump: 'Hereditary orotic aciduria also raises orotic acid, but with megaloblastic anaemia and normal ammonia.',
      pb_nags: 'N-acetylglutamate synthase deficiency also causes hyperammonaemia, but CPS I is switched off, so orotic acid is normal.',
      pb_mmcoa: 'Methylmalonic acidaemia causes hyperammonaemia with ketoacidosis and high methylmalonic acid.',
    },
    vs: 'pb_ump',
  },
  {
    id: 'pb_ump', name: 'UMP synthase deficiency', chapter: 'pb-nitrogen', tag: 'Hereditary orotic aciduria',
    s: 'A 1-year-old with poor growth has a **megaloblastic anaemia that does not respond to B12 or folate**. Urine contains **orotic acid crystals**. **Ammonia is normal**.',
    w: {
      'megaloblastic anaemia that does not respond to B12 or folate': 'Without UMP, there are too few pyrimidines for DNA, so red cell precursors cannot divide properly.',
      'orotic acid crystals': 'UMP synthase converts orotic acid to UMP; when it is blocked, orotic acid builds up.',
      'Ammonia is normal': 'The urea cycle is intact, unlike OTC deficiency.',
    },
    x: 'Hereditary orotic aciduria (autosomal recessive) is a defect in UMP synthase in de novo pyrimidine synthesis. Orotic acid accumulates and DNA synthesis suffers: megaloblastic anaemia resistant to B12 and folate, and failure to thrive. Treatment: uridine, which bypasses the block.',
    hy: ['CPS I is mitochondrial (urea cycle, liver); CPS II is cytosolic (pyrimidine synthesis). Leflunomide inhibits dihydroorotate dehydrogenase.'],
    lookalikes: {
      pb_otc: 'OTC deficiency raises orotic acid with high ammonia and no anaemia.',
      pb_b12: 'B12 deficiency megaloblastic anaemia corrects with B12 and has high methylmalonic acid.',
      pb_ada: 'ADA deficiency blocks purine breakdown and causes SCID.',
    },
    vs: 'pb_otc',
  },
  {
    id: 'pb_nags', name: 'N-acetylglutamate synthase deficiency', chapter: 'pb-nitrogen', tag: 'CPS I cannot be switched on',
    s: 'A 2-day-old girl is lethargic with an **ammonia of 350 μmol/L** and **normal urine orotic acid**. Her carbamoyl phosphate synthetase I is structurally normal but **inactive without its allosteric activator**. She improves on **carglumic acid**.',
    w: {
      'ammonia of 350 μmol/L': 'The urea cycle is blocked at its first, rate-limiting step.',
      'normal urine orotic acid': 'No carbamoyl phosphate is made, so none spills into pyrimidine synthesis (unlike OTC deficiency).',
      'inactive without its allosteric activator': 'N-acetylglutamate is the required allosteric activator of carbamoyl phosphate synthetase I.',
      'carglumic acid': 'A synthetic N-acetylglutamate analogue that switches CPS I back on.',
    },
    x: 'Carbamoyl phosphate synthetase I, the rate-limiting enzyme of the urea cycle, needs N-acetylglutamate as an allosteric activator. Deficiency of N-acetylglutamate synthase causes neonatal hyperammonaemia indistinguishable from CPS I deficiency, but it responds to carglumic acid.',
    hy: ['Urea cycle rate-limiting enzyme: carbamoyl phosphate synthetase I, activated by N-acetylglutamate.'],
    lookalikes: {
      pb_otc: 'OTC deficiency causes hyperammonaemia with high orotic acid, mostly in boys.',
      pb_ump: 'Hereditary orotic aciduria has normal ammonia and megaloblastic anaemia.',
      pb_pcc: 'Propionic acidaemia causes hyperammonaemia with ketoacidosis.',
    },
    vs: 'pb_otc',
  },
  {
    id: 'pb_hgprt', name: 'HGPRT deficiency (failed purine salvage)', chapter: 'pb-nitrogen', tag: 'Lesch-Nyhan syndrome',
    s: 'A 3-year-old boy cannot sit unsupported, has **writhing, twisting movements**, and **bites his lips and fingers**. His mother noticed **orange sand in his nappies**. Serum uric acid is very high.',
    w: {
      'writhing, twisting movements': 'Dystonia from loss of HGPRT in the basal ganglia.',
      'bites his lips and fingers': 'Self-mutilation and aggression are typical.',
      'orange sand in his nappies': 'Sodium urate crystals. Without HGPRT, hypoxanthine and guanine are not salvaged; PRPP builds up and drives de novo purine synthesis, and the excess is broken down to uric acid.',
    },
    x: 'Lesch-Nyhan syndrome (X-linked recessive) is absent HGPRT, the purine salvage enzyme that converts guanine to GMP and hypoxanthine to IMP. Purine synthesis increases to compensate (more PRPP amidotransferase activity), and uric acid is overproduced. Findings: intellectual disability, self-mutilation, aggression, hyperuricaemia, gout, dystonia and macrocytosis. Allopurinol or febuxostat lowers uric acid.',
    hy: ['Lesch-Nyhan (HGPRT): hyperuricaemia, gout, aggression and self-mutilation, orange urate crystals, dystonia.'],
    lookalikes: {
      pb_ada: 'ADA deficiency blocks purine breakdown and causes SCID with low uric acid.',
      pb_ump: 'Hereditary orotic aciduria is a pyrimidine defect with megaloblastic anaemia.',
      pb_otc: 'OTC deficiency causes hyperammonaemia in the newborn.',
    },
    vs: 'pb_ada',
  },
  {
    id: 'pb_ada', name: 'Adenosine deaminase deficiency', chapter: 'pb-nitrogen', tag: 'Autosomal recessive SCID',
    s: 'A 5-month-old has **thrush, chronic diarrhoea and Pneumocystis pneumonia**. Lymphocytes are almost absent and there is **no thymic shadow**. Red cells contain very high **dATP**.',
    w: {
      'thrush, chronic diarrhoea and Pneumocystis pneumonia': 'Both T and B cells fail: severe combined immunodeficiency.',
      'no thymic shadow': 'Developing T cells die in the thymus, so it barely forms.',
      'dATP': 'Without ADA, deoxyadenosine is not broken down and is phosphorylated to dATP, which inhibits ribonucleotide reductase; dividing lymphocytes run out of DNA precursors and die.',
    },
    x: 'Adenosine deaminase breaks down adenosine and deoxyadenosine. Without it, dATP accumulates and inhibits ribonucleotide reductase, starving lymphocytes of deoxynucleotides. ADA deficiency is one of the major causes of autosomal recessive SCID. Treatment: enzyme replacement, stem cell transplant or gene therapy.',
    hy: ['ADA deficiency: ↑dATP → ↓ribonucleotide reductase → ↓DNA precursors → ↓lymphocytes. Cladribine and pentostatin inhibit ADA.'],
    lookalikes: {
      pb_hgprt: 'HGPRT deficiency blocks purine salvage, raising uric acid, with normal immunity.',
      pb_ump: 'UMP synthase deficiency blocks pyrimidine synthesis, causing megaloblastic anaemia.',
      pb_otc: 'OTC deficiency is a urea cycle defect causing hyperammonaemia.',
    },
    vs: 'pb_hgprt',
  },

  // ── Amino acids ────────────────────────────────────────────────────────
  {
    id: 'pb_pah', name: 'Phenylalanine hydroxylase deficiency', chapter: 'pb-amino', tag: 'Phenylketonuria',
    s: 'A 9-month-old who missed newborn screening has developmental delay, seizures and eczema, with **fair skin and hair** and a **musty smell**. Phenylalanine is very high, **tyrosine has become essential** for her, and BH4 levels are normal.',
    w: {
      'fair skin and hair': 'Tyrosine is needed to make melanin; with little tyrosine, pigment is reduced.',
      'musty smell': 'Phenylalanine is diverted to phenyl ketones (phenylacetate, phenyllactate, phenylpyruvate), which smell musty.',
      'tyrosine has become essential': 'Phenylalanine hydroxylase normally makes tyrosine from phenylalanine.',
    },
    x: 'Phenylketonuria (autosomal recessive) is a deficiency of phenylalanine hydroxylase. Phenylalanine and phenyl ketones accumulate, and tyrosine becomes essential. Findings: intellectual disability, microcephaly, seizures, hypopigmented skin, eczema and a musty odour, now rare thanks to newborn screening. Treatment: restrict phenylalanine, increase tyrosine, avoid aspartame.',
    hy: ['Maternal PKU (untreated phenylalanine in pregnancy): fetal microcephaly, intellectual disability, growth restriction and heart defects.'],
    lookalikes: {
      pb_bh4: 'BH4 deficiency also raises phenylalanine, but neurotransmitter synthesis fails too, so diet alone does not work.',
      pb_hgd: 'Alkaptonuria blocks tyrosine breakdown later on, causing dark urine and cartilage.',
      pb_bckd: 'Maple syrup urine disease raises branched-chain amino acids, with a burnt-sugar smell.',
    },
    vs: 'pb_bh4',
  },
  {
    id: 'pb_bh4', name: 'Tetrahydrobiopterin (BH4) deficiency', chapter: 'pb-amino', tag: 'Dihydropteridine reductase defect',
    s: 'A baby with high phenylalanine on newborn screening starts a low-phenylalanine diet, but by 6 months has **worsening seizures, poor tone and abnormal movements** despite normal phenylalanine levels. CSF shows **low dopamine and serotonin metabolites**, and **dihydropteridine reductase** activity is absent.',
    w: {
      'worsening seizures, poor tone and abnormal movements': 'BH4 is also the cofactor for tyrosine hydroxylase and tryptophan hydroxylase, so neurotransmitter synthesis fails whatever the diet.',
      'low dopamine and serotonin metabolites': 'Less L-dopa and 5-hydroxytryptophan are made, so less dopamine, noradrenaline and serotonin.',
      'dihydropteridine reductase': 'This enzyme regenerates BH4 from BH2 after each hydroxylation.',
    },
    x: 'BH4 is the cofactor for phenylalanine, tyrosine and tryptophan hydroxylases. Its deficiency (for example of dihydropteridine reductase) raises phenylalanine and lowers dopamine, noradrenaline and serotonin. Severity varies; untreated patients often die in infancy. Treatment: BH4 supplementation plus neurotransmitter precursors.',
    hy: ['BH4 deficiency: high phenylalanine with failing neurotransmitter synthesis; treat with tetrahydrobiopterin.'],
    lookalikes: {
      pb_pah: 'Classic PKU responds to a low-phenylalanine diet.',
      pb_hgd: 'Alkaptonuria is a harmless-looking pigment disorder with dark urine.',
      pb_cbs: 'Homocystinuria raises homocysteine and causes clots and lens dislocation.',
    },
    vs: 'pb_pah',
  },
  {
    id: 'pb_hgd', name: 'Homogentisate oxidase deficiency', chapter: 'pb-amino', tag: 'Alkaptonuria',
    s: 'A 50-year-old man has back and knee pain. His **ear cartilage and sclerae have a blue-black tinge**, and his **urine turns black when left standing**. As a baby, his nappies were said to stain dark.',
    w: {
      'ear cartilage and sclerae have a blue-black tinge': 'Homogentisic acid builds up and polymerises into a pigment that binds collagen (ochronosis).',
      'urine turns black when left standing': 'Homogentisic acid oxidises in air to a dark pigment.',
    },
    x: 'Alkaptonuria (autosomal recessive) is a deficiency of homogentisate oxidase, in the breakdown of tyrosine to fumarate. Homogentisic acid accumulates: bluish-black connective tissue, ear cartilage and sclerae, urine that turns black on standing, and debilitating arthralgias because homogentisic acid is toxic to cartilage. Usually otherwise benign.',
    hy: ['Tyrosine → homogentisic acid → maleylacetoacetate → fumarate (TCA cycle); homogentisate oxidase is missing in alkaptonuria.'],
    lookalikes: {
      pb_pah: 'PKU causes fair pigmentation and intellectual disability from childhood.',
      pb_bckd: 'Maple syrup urine disease is a newborn emergency with a burnt-sugar smell.',
      pb_cbs: 'Homocystinuria causes lens dislocation, clots and a Marfan-like build.',
    },
    vs: 'pb_pah',
  },
  {
    id: 'pb_cbs', name: 'Cystathionine β-synthase deficiency', chapter: 'pb-amino', tag: 'Homocystinuria',
    s: 'A tall 14-year-old with long limbs and mild intellectual disability has **lenses dislocated downward and inward**. He had a **deep vein thrombosis** at 12. Plasma **homocysteine and methionine are both high**.',
    w: {
      'lenses dislocated downward and inward': 'Homocysteine damages the fibrillin-rich zonules holding the lens.',
      'deep vein thrombosis': 'Homocysteine injures endothelium and promotes clotting, raising the risk of stroke and MI too.',
      'homocysteine and methionine are both high': 'Cystathionine β-synthase (with B6) joins homocysteine and serine into cystathionine; when it is blocked, homocysteine builds up and is remethylated to methionine. In methionine synthase or MTHFR defects, methionine is low instead.',
    },
    x: 'All forms of homocystinuria are autosomal recessive and cause excess homocysteine. Causes: cystathionine β-synthase deficiency (less methionine, more cysteine, B6, B12 and folate in the diet), low affinity of the enzyme for pyridoxal phosphate (high-dose B6), methionine synthase deficiency (more methionine) and MTHFR deficiency (more folate). Features: osteoporosis, Marfan-like build, lens subluxation, thrombosis, intellectual disability and fair skin.',
    hy: ['Homocystinuria lens subluxes "down and in"; Marfan lens goes "up and out".'],
    lookalikes: {
      pb_fbn1: 'Marfan syndrome dislocates the lens upward, with normal intellect and aortic root dilatation instead of clots.',
      pb_b12: 'B12 deficiency raises homocysteine with megaloblastic anaemia and high methylmalonic acid, in adults.',
      pb_pah: 'PKU raises phenylalanine, with fair skin and a musty odour.',
    },
    vs: 'pb_fbn1',
  },
  {
    id: 'pb_bckd', name: 'Branched-chain α-ketoacid dehydrogenase deficiency', chapter: 'pb-amino', tag: 'Maple syrup urine disease',
    s: 'A 6-day-old feeds poorly and vomits, then becomes stiff and has **seizures**. Her **urine and ear wax smell like burnt sugar**. Plasma **leucine, isoleucine and valine** are high.',
    w: {
      'seizures': 'α-Ketoacids, especially from leucine, are toxic to the brain.',
      'urine and ear wax smell like burnt sugar': 'Breakdown products of isoleucine give the maple syrup smell.',
      'leucine, isoleucine and valine': 'Breakdown of the branched-chain amino acids is blocked at the second step, the branched-chain α-ketoacid dehydrogenase, which needs thiamine.',
    },
    x: 'Maple syrup urine disease (autosomal recessive) is a deficiency of branched-chain α-ketoacid dehydrogenase, a thiamine (B1)-dependent enzyme. α-Ketoacids of leucine, isoleucine and valine build up: vomiting, poor feeding, a burnt-sugar smell and progressive neurologic decline with seizures and dystonia. Treatment: restrict these amino acids and give thiamine.',
    hy: ['Maple syrup urine disease: branched-chain α-ketoacid dehydrogenase (needs B1); isoleucine, leucine, valine.'],
    lookalikes: {
      pb_pcc: 'Propionic acidaemia also presents in newborns, but with ketoacidosis, hyperammonaemia and no maple smell.',
      pb_mmcoa: 'Methylmalonic acidaemia shows high methylmalonic acid in urine.',
      pb_pah: 'PKU causes slowly developing intellectual disability, not a newborn crisis.',
    },
    vs: 'pb_pcc',
  },
  {
    id: 'pb_mmcoa', name: 'Methylmalonyl-CoA mutase deficiency', chapter: 'pb-amino', tag: 'Methylmalonic acidaemia',
    s: 'A 5-day-old has vomiting, poor tone and a **high anion gap metabolic acidosis** with **ketones, low glucose and high ammonia**. Urine **methylmalonic acid is very high**; B12 levels are normal.',
    w: {
      'high anion gap metabolic acidosis': 'Organic acids accumulate in the blood.',
      'ketones, low glucose and high ammonia': 'The accumulating organic acids inhibit gluconeogenesis (hypoglycaemia and ketosis) and the urea cycle (hyperammonaemia).',
      'methylmalonic acid is very high': 'Methylmalonyl-CoA mutase (B12-dependent) normally turns methylmalonyl-CoA into succinyl-CoA for the TCA cycle.',
    },
    x: 'Valine, odd-chain fatty acids, methionine, isoleucine and threonine ("VOMIT") are broken down through propionyl-CoA → methylmalonyl-CoA (propionyl-CoA carboxylase, biotin) → succinyl-CoA (methylmalonyl-CoA mutase, B12). A defect in the mutase or in B12 causes methylmalonic acidaemia. Treatment: a low-protein diet limited in these substances.',
    hy: ['Organic acidaemias: newborn with poor feeding, vomiting, hypotonia, high anion gap acidosis, hypoglycaemia, ketosis and hyperammonaemia.'],
    lookalikes: {
      pb_pcc: 'Propionic acidaemia has high propionyl-CoA with low methylmalonic acid.',
      pb_b12: 'Dietary B12 deficiency also raises methylmalonic acid, but in adults with anaemia and neuropathy.',
      pb_bckd: 'Maple syrup urine disease has a burnt-sugar smell and high branched-chain amino acids.',
    },
    vs: 'pb_pcc',
  },
  {
    id: 'pb_pcc', name: 'Propionyl-CoA carboxylase deficiency', chapter: 'pb-amino', tag: 'Propionic acidaemia',
    s: 'A 4-day-old becomes lethargic with vomiting, **ketoacidosis and hyperammonaemia**. Plasma **propionylcarnitine is high** and **methylmalonic acid is low**.',
    w: {
      'ketoacidosis and hyperammonaemia': 'Organic acids inhibit gluconeogenesis and the urea cycle.',
      'propionylcarnitine is high': 'Propionyl-CoA cannot be carboxylated, so it accumulates and is exported as propionylcarnitine.',
      'methylmalonic acid is low': 'The block is before methylmalonyl-CoA is made: propionyl-CoA carboxylase (biotin-dependent) adds a carbon to make it.',
    },
    x: 'Propionic acidaemia is a deficiency of propionyl-CoA carboxylase, so propionyl-CoA rises and methylmalonic acid falls. It presents in infancy like the other organic acidaemias. Treatment: a low-protein diet limited in valine, odd-chain fatty acids, methionine, isoleucine and threonine.',
    hy: ['Propionyl-CoA → methylmalonyl-CoA needs biotin (propionyl-CoA carboxylase); methylmalonyl-CoA → succinyl-CoA needs B12 (mutase).'],
    lookalikes: {
      pb_mmcoa: 'Methylmalonic acidaemia has high methylmalonic acid.',
      pb_bckd: 'Maple syrup urine disease has a burnt-sugar smell and high leucine.',
      pb_biotin: 'Acquired biotin deficiency affects all carboxylases, but follows raw egg whites or long antibiotic use, with dermatitis and hair loss.',
    },
    vs: 'pb_mmcoa',
  },

  // ── Lipids and fat oxidation ───────────────────────────────────────────
  {
    id: 'pb_lpl', name: 'Lipoprotein lipase (or apoC-II) deficiency', chapter: 'pb-lipid', tag: 'Type I hyperchylomicronaemia',
    s: 'A 9-year-old has repeated **acute pancreatitis**, an enlarged liver and spleen, and **itchy yellow papules on the buttocks**. A fasting blood sample left in the fridge overnight forms a **creamy layer on top**. Triglycerides are 3500 mg/dL.',
    w: {
      'acute pancreatitis': 'Very high triglycerides are broken down in pancreatic capillaries, releasing fatty acids that injure the gland.',
      'itchy yellow papules on the buttocks': 'Eruptive xanthomas: triglyceride-laden macrophages in the skin.',
      'creamy layer on top': 'Chylomicrons are large and light, so they float; without lipoprotein lipase (activated by apoC-II), their triglycerides are never cleared.',
    },
    x: 'Type I familial dyslipidaemia (autosomal recessive) is a deficiency of lipoprotein lipase or of its cofactor apoC-II. Chylomicrons, triglycerides and cholesterol are high: pancreatitis, hepatosplenomegaly and eruptive, pruritic xanthomas, with no increase in atherosclerosis risk.',
    hy: ['Lipoprotein lipase (cofactor apoC-II) breaks down triglycerides in circulating chylomicrons and VLDL.'],
    lookalikes: {
      pb_apoe: 'ApoE defects (type III) cause remnant buildup with palmar xanthomas and premature atherosclerosis.',
      pb_ldlr: 'LDL receptor defects (type II) raise LDL and cause early heart attacks and tendon xanthomas.',
      pb_mtp: 'Abetalipoproteinaemia is the opposite: no chylomicrons are made at all.',
    },
    vs: 'pb_apoe',
  },
  {
    id: 'pb_ldlr', name: 'Defective LDL receptor', chapter: 'pb-lipid', tag: 'Type II familial hypercholesterolaemia',
    s: 'A 32-year-old man has a heart attack. He has **thick nodules on his Achilles tendons** and a **white ring around both corneas**. His **LDL cholesterol is 290 mg/dL**; his father died of an MI at 40.',
    w: {
      'thick nodules on his Achilles tendons': 'Tendon xanthomas: cholesterol deposits in tendons.',
      'white ring around both corneas': 'Corneal arcus, early because of very high LDL.',
      'LDL cholesterol is 290 mg/dL': 'LDL is cleared from the blood by receptor-mediated endocytosis through the LDL receptor, which binds apoB-100. Faulty receptors leave LDL in the blood.',
    },
    x: 'Type II familial hypercholesterolaemia (autosomal dominant) is absent or defective LDL receptors, or defective apoB-100. Heterozygotes (1 in 500) have cholesterol around 300 mg/dL; rare homozygotes have 700 mg/dL or more. Accelerated atherosclerosis (MI possible before age 20), tendon xanthomas and corneal arcus.',
    hy: ['PCSK9 degrades the LDL receptor; PCSK9 inhibitors increase receptor recycling and lower LDL.'],
    lookalikes: {
      pb_apoe: 'ApoE defects cause remnant buildup with palmar and tuberoeruptive xanthomas.',
      pb_lpl: 'Lipoprotein lipase deficiency causes pancreatitis and eruptive xanthomas, not early MI.',
      pb_mtp: 'Abetalipoproteinaemia has very low cholesterol.',
    },
    vs: 'pb_apoe',
  },
  {
    id: 'pb_apoe', name: 'Defective apolipoprotein E', chapter: 'pb-lipid', tag: 'Type III dysbetalipoproteinaemia',
    s: 'A 45-year-old man has **yellow streaks in the creases of his palms** and bumpy yellow nodules on his elbows. Cholesterol and triglycerides are both about 400 mg/dL, with **chylomicron and VLDL remnants** in excess. He is homozygous for apoE2.',
    w: {
      'yellow streaks in the creases of his palms': 'Palmar xanthomas are typical of type III.',
      'chylomicron and VLDL remnants': 'ApoE lets the liver take up chylomicron remnants and IDL; without working apoE they stay in the blood.',
    },
    x: 'Type III dysbetalipoproteinaemia (autosomal recessive) is a defect in apoE ("type thrEE"). Chylomicron and VLDL remnants accumulate, with high triglycerides: premature atherosclerosis and tuberoeruptive and palmar xanthomas.',
    hy: ['ApoE mediates remnant uptake (on everything except LDL); apoB-100 binds the LDL receptor; apoC-II activates lipoprotein lipase; apoA-I activates LCAT; apoB-48 lets chylomicrons out of the gut.'],
    lookalikes: {
      pb_ldlr: 'LDL receptor defects raise LDL alone, with tendon xanthomas.',
      pb_lpl: 'Lipoprotein lipase deficiency raises whole chylomicrons, causing pancreatitis.',
      pb_mtp: 'Abetalipoproteinaemia means no apoB lipoproteins at all.',
    },
    vs: 'pb_ldlr',
  },
  {
    id: 'pb_mtp', name: 'Absent microsomal triglyceride transfer protein', chapter: 'pb-lipid', tag: 'Abetalipoproteinaemia',
    s: 'A 6-month-old with **foul, fatty stools** is failing to thrive. The blood smear shows **spiky red cells**. Cholesterol is very low, and **no apoB-containing lipoproteins** are found. A small-bowel biopsy shows **enterocytes packed with fat**.',
    w: {
      'foul, fatty stools': 'Fat gets into enterocytes but cannot be packaged into chylomicrons.',
      'spiky red cells': 'Acanthocytes: abnormal membrane lipids distort the red cells.',
      'no apoB-containing lipoproteins': 'MTP loads lipid onto apoB-48 in the gut and apoB-100 in the liver; without it, chylomicrons, VLDL and LDL are not made.',
      'enterocytes packed with fat': 'The absorbed lipid is trapped inside the cells.',
    },
    x: 'Abetalipoproteinaemia (autosomal recessive) is a mutation in the gene for microsomal transfer protein (MTP), so chylomicrons, VLDL and LDL are absent. Infants have fat malabsorption, steatorrhoea and failure to thrive; later, retinitis pigmentosa, spinocerebellar degeneration and ataxia from vitamin E deficiency, and acanthocytes. Treatment: restrict long-chain fatty acids and give large oral doses of vitamin E.',
    hy: ['Abetalipoproteinaemia: no apoB-48 or apoB-100 lipoproteins; lipid-laden enterocytes, acanthocytes, vitamin E deficiency.'],
    lookalikes: {
      pb_vitE: 'Simple vitamin E deficiency causes the same neurological signs, but lipoproteins are normal.',
      pb_lpl: 'Lipoprotein lipase deficiency raises chylomicrons instead of abolishing them.',
      pb_cftr: 'Cystic fibrosis steatorrhoea comes from pancreatic insufficiency; lipoproteins and enterocytes are normal.',
    },
    vs: 'pb_vitE',
  },
  {
    id: 'pb_carnitine', name: 'Failed carnitine uptake (long-chain fatty acids cannot enter mitochondria)', chapter: 'pb-lipid', tag: 'Systemic primary carnitine deficiency',
    s: 'A 3-year-old becomes floppy and drowsy during a stomach bug. Her glucose is **low with no ketones**. She has a **dilated cardiomyopathy** and muscle weakness. Plasma **carnitine is very low** because her cells cannot take it up.',
    w: {
      'low with no ketones': 'Long-chain fatty acids cannot enter the mitochondria for β-oxidation, so there is no acetyl-CoA for ketones and no energy for gluconeogenesis.',
      'dilated cardiomyopathy': 'The heart relies on fatty acid oxidation; fats build up in the cytosol of its muscle cells.',
      'carnitine is very low': 'Cells lack the transporter that takes up carnitine, and the kidneys lose it.',
    },
    x: 'Long-chain fatty acids enter the mitochondrial matrix by the carnitine shuttle (carnitine acyltransferase I is the rate-limiting step, inhibited by malonyl-CoA). In systemic primary carnitine deficiency, cells cannot take up carnitine, so long-chain fatty acids accumulate in the cytosol: weakness, hypotonia, hypoketotic hypoglycaemia and dilated cardiomyopathy.',
    hy: ['Fatty acid synthesis uses the citrate shuttle ("sytrate" = synthesis); breakdown uses the carnitine shuttle ("carnitine" = carnage of fatty acids).'],
    lookalikes: {
      pb_mcad: 'MCAD deficiency also gives hypoketotic hypoglycaemia, but carnitine uptake works; medium-chain acylcarnitines rise and the heart is usually spared.',
      pb_myophos: 'McArdle disease causes cramps in the first minutes of exercise with normal glucose.',
      pb_g6pase: 'Von Gierke disease causes fasting hypoglycaemia with a huge liver and high lactate.',
    },
    vs: 'pb_mcad',
  },
  {
    id: 'pb_mcad', name: 'Medium-chain acyl-CoA dehydrogenase deficiency', chapter: 'pb-lipid', tag: 'MCAD deficiency',
    s: 'A previously well 15-month-old is found **unresponsive after a night without food** during a cold. Glucose is low with **no ketones in the urine**, ammonia is high, and **medium-chain acylcarnitines and dicarboxylic acids are raised**.',
    w: {
      'unresponsive after a night without food': 'After an overnight fast, energy and glucose production depend on fatty acid oxidation.',
      'no ketones in the urine': 'β-Oxidation stalls at medium chain lengths, so too little acetyl-CoA reaches the liver for ketone bodies.',
      'medium-chain acylcarnitines and dicarboxylic acids are raised': 'Medium-chain acyl groups pile up and are exported as acylcarnitines; another route (ω-oxidation) turns them into dicarboxylic acids.',
    },
    x: 'MCAD deficiency (autosomal recessive) lowers the ability to break fatty acids down to acetyl-CoA. With fasting or illness: vomiting, lethargy, seizures, coma, liver dysfunction, hyperammonaemia and hypoketotic hypoglycaemia, and it can cause sudden death in infants and children. Treatment: avoid fasting.',
    hy: ['Hypoketotic hypoglycaemia = fatty acid oxidation defect (MCAD, carnitine); ketotic hypoglycaemia with acidosis = organic acidaemias; normal ketones and glucose with high ammonia = urea cycle defect.'],
    lookalikes: {
      pb_carnitine: 'Primary carnitine deficiency also causes hypoketotic hypoglycaemia, with very low carnitine and cardiomyopathy.',
      pb_otc: 'OTC deficiency raises ammonia from the first days, with normal glucose and ketones.',
      pb_g6pase: 'Von Gierke disease causes fasting hypoglycaemia with high lactate and a huge liver.',
    },
    vs: 'pb_carnitine',
  },

  // ── Vitamins and cofactors ─────────────────────────────────────────────
  {
    id: 'pb_b12', name: 'Failure of B12-dependent enzymes', chapter: 'pb-cofactor', tag: 'Vitamin B12 deficiency',
    s: 'A 62-year-old woman with autoimmune gastritis has a macrocytic anaemia with **hypersegmented neutrophils**, **numbness and loss of vibration sense in her feet**, and an unsteady gait. **Homocysteine and methylmalonic acid are both high**.',
    w: {
      'hypersegmented neutrophils': 'Without B12, methionine synthase cannot turn methyl-THF back into THF, so folate is "trapped" and DNA synthesis slows: megaloblastic cells.',
      'numbness and loss of vibration sense in her feet': 'Abnormal myelin forms (subacute combined degeneration of the dorsal columns, lateral corticospinal and spinocerebellar tracts).',
      'Homocysteine and methylmalonic acid are both high': 'B12 is the cofactor for both methionine synthase (homocysteine → methionine) and methylmalonyl-CoA mutase.',
    },
    x: 'Cobalamin is the cofactor for methionine synthase and methylmalonyl-CoA mutase. Deficiency (pernicious anaemia, gastric bypass, ileal resection, metformin, a vegan diet, Diphyllobothrium latum) causes megaloblastic anaemia, hypersegmented neutrophils, and paraesthesias with subacute combined degeneration. Liver stores last several years. Folate can correct the anaemia but not the nerve damage.',
    hy: ['B12 deficiency: high homocysteine AND methylmalonic acid, with neurologic signs; folate deficiency: high homocysteine, normal methylmalonic acid, no neurologic signs.'],
    lookalikes: {
      pb_folate: 'Folate deficiency raises homocysteine but leaves methylmalonic acid normal, with no neurological signs.',
      pb_vitE: 'Vitamin E deficiency damages the posterior columns without anaemia or high methylmalonic acid.',
      pb_mmcoa: 'Inherited methylmalonyl-CoA mutase deficiency is a newborn metabolic crisis with normal B12.',
    },
    vs: 'pb_folate',
  },
  {
    id: 'pb_folate', name: 'Folate (THF) deficiency', chapter: 'pb-cofactor', tag: 'Vitamin B9 deficiency',
    s: 'A 45-year-old man with alcohol use disorder and a poor diet has fatigue, a smooth sore tongue and a macrocytic anaemia with hypersegmented neutrophils. **Homocysteine is high, methylmalonic acid is normal**, and his **neurological examination is normal**.',
    w: {
      'Homocysteine is high, methylmalonic acid is normal': 'Without methyl-THF, methionine synthase cannot remethylate homocysteine; the B12-dependent mutase pathway is unaffected.',
      'neurological examination is normal': 'Folate deficiency does not damage myelin, unlike B12 deficiency.',
    },
    x: 'Folate (as tetrahydrofolate) carries one-carbon units for purine and thymidine synthesis. Stores are small and last only months. Deficiency (alcohol overuse, pregnancy, poor diet, phenytoin, trimethoprim, methotrexate) causes megaloblastic anaemia, hypersegmented neutrophils and glossitis, with high homocysteine but normal methylmalonic acid. Supplementing before conception reduces neural tube defects.',
    hy: ['Folate is absorbed in the jejunum; methotrexate, trimethoprim and phenytoin can cause deficiency.'],
    lookalikes: {
      pb_b12: 'B12 deficiency raises methylmalonic acid too and damages the spinal cord.',
      pb_ump: 'Hereditary orotic aciduria causes megaloblastic anaemia that does not respond to folate or B12.',
      pb_b6: 'B6 deficiency causes a microcytic sideroblastic anaemia, not a macrocytic one.',
    },
    vs: 'pb_b12',
  },
  {
    id: 'pb_vitk', name: 'Failed γ-carboxylation of clotting factors', chapter: 'pb-cofactor', tag: 'Vitamin K deficiency',
    s: 'A 5-day-old baby born at home bleeds from the umbilical stump and has blood in his stool. **PT and aPTT are prolonged**, the platelet count and bleeding time are normal, and he is **exclusively breastfed and had no injection at birth**.',
    w: {
      'PT and aPTT are prolonged': 'Factors II, VII, IX and X (and proteins C and S) need γ-carboxylation of glutamate residues to work; reduced vitamin K is the cofactor.',
      'exclusively breastfed and had no injection at birth': 'Breast milk contains little vitamin K, and the newborn gut is sterile, so bacteria do not make it. A vitamin K injection at birth prevents this.',
    },
    x: 'Vitamin K, activated by epoxide reductase, is the cofactor for γ-carboxylation of glutamic acid residues on clotting factors II, VII, IX and X and proteins C and S. Deficiency causes bleeding with a prolonged PT and aPTT but a normal bleeding time: haemorrhagic disease of the newborn, prolonged broad-spectrum antibiotics, liver disease. Warfarin blocks the same pathway.',
    hy: ['Vitamin K-dependent: factors II, VII, IX, X, proteins C and S. Warfarin inhibits vitamin K epoxide reductase.'],
    lookalikes: {
      pb_hydrox: 'Scurvy bleeding comes from fragile vessels; PT and aPTT are normal.',
      pb_vitE: 'High-dose vitamin E can enhance warfarin, but deficiency causes haemolysis and neuropathy, not bleeding.',
      pb_zinc: 'Zinc deficiency causes rash and poor wound healing, not a clotting factor problem.',
    },
    vs: 'pb_hydrox',
  },
  {
    id: 'pb_b6', name: 'Pyridoxal phosphate (B6) deficiency', chapter: 'pb-cofactor', tag: 'Isoniazid-induced',
    s: 'A 30-year-old started **isoniazid** for latent TB 3 months ago. She has burning feet, irritability, and a **microcytic anaemia with ring sideroblasts** in the marrow.',
    w: {
      'isoniazid': 'Isoniazid lowers pyridoxine; oral contraceptives can also cause deficiency.',
      'microcytic anaemia with ring sideroblasts': 'ALA synthase, the first step of haem synthesis, needs pyridoxal phosphate; without haem, iron collects in mitochondria ringing the nucleus.',
    },
    x: 'Pyridoxal phosphate is the cofactor for transamination (ALT, AST), decarboxylation, glycogen phosphorylase, and synthesis of glutathione, cystathionine, haem, niacin, histamine and neurotransmitters (serotonin, adrenaline, noradrenaline, dopamine, GABA). Deficiency: convulsions, irritability, peripheral neuropathy and sideroblastic anaemia.',
    hy: ['B6 deficiency: isoniazid and oral contraceptives; convulsions, neuropathy, sideroblastic anaemia.'],
    lookalikes: {
      pb_niacin: 'Niacin deficiency causes the dermatitis, diarrhoea and dementia of pellagra.',
      pb_thiamine: 'Thiamine deficiency also causes neuropathy (dry beriberi) but no anaemia.',
      pb_b12: 'B12 deficiency causes a macrocytic anaemia with dorsal column loss.',
    },
    vs: 'pb_thiamine',
  },
  {
    id: 'pb_biotin', name: 'Failure of biotin-dependent carboxylases', chapter: 'pb-cofactor', tag: 'Biotin (B7) deficiency',
    s: 'A 30-year-old bodybuilder who **drinks a dozen raw egg whites a day** develops a scaly red rash around his eyes, nose and mouth, **hair loss**, and diarrhoea.',
    w: {
      'drinks a dozen raw egg whites a day': 'Avidin in raw egg white binds biotin tightly and stops it being absorbed.',
      'hair loss': 'Alopecia is typical of biotin deficiency.',
    },
    x: 'Biotin is the cofactor for carboxylases that add a one-carbon group: pyruvate carboxylase (pyruvate → oxaloacetate, gluconeogenesis), acetyl-CoA carboxylase (acetyl-CoA → malonyl-CoA, fatty acid synthesis) and propionyl-CoA carboxylase (propionyl-CoA → methylmalonyl-CoA). Deficiency is rare (raw egg whites, long-term antibiotics): dermatitis, enteritis and alopecia.',
    hy: ['Biotin carries CO2: pyruvate carboxylase, acetyl-CoA carboxylase, propionyl-CoA carboxylase.'],
    lookalikes: {
      pb_zinc: 'Zinc deficiency also causes a rash around body openings and hair loss, but with poor wound healing, loss of taste and smell, and hypogonadism.',
      pb_niacin: 'Pellagra causes a rash on sun-exposed skin, diarrhoea and dementia.',
      pb_pcc: 'Inherited propionyl-CoA carboxylase deficiency causes a newborn metabolic crisis.',
    },
    vs: 'pb_zinc',
  },
  {
    id: 'pb_niacin', name: 'Tryptophan diverted away from niacin', chapter: 'pb-cofactor', tag: 'Pellagra in carcinoid syndrome',
    s: 'A 58-year-old with **carcinoid tumour spread to the liver** has flushing and diarrhoea. He now has a **dark, scaly rash on his neck and the backs of his hands** and is becoming forgetful.',
    w: {
      'carcinoid tumour spread to the liver': 'The tumour uses large amounts of tryptophan to make serotonin, leaving little for niacin synthesis.',
      'dark, scaly rash on his neck and the backs of his hands': 'Pellagra dermatitis on sun-exposed skin, including a band around the neck (Casal necklace).',
    },
    x: 'Niacin (B3) forms NAD+ and NADP+. It can be made from tryptophan, a process that needs B2 and B6. Pellagra = diarrhoea, dementia (and hallucinations) and dermatitis. Causes: dietary lack (untreated corn), Hartnup disease (defective neutral amino acid transporter), carcinoid syndrome (tryptophan used for serotonin) and isoniazid (less B6).',
    hy: ['Pellagra: the 3 Ds — diarrhoea, dementia, dermatitis. Hartnup disease: neutral aminoaciduria with pellagra-like symptoms.'],
    lookalikes: {
      pb_b6: 'B6 deficiency causes neuropathy, convulsions and sideroblastic anaemia; it leads to pellagra only indirectly.',
      pb_zinc: 'Zinc deficiency rash is around body openings and on fingertips, not on sun-exposed skin.',
      pb_biotin: 'Biotin deficiency rash is around the eyes, nose and mouth, with hair loss.',
    },
    vs: 'pb_zinc',
  },
  {
    id: 'pb_vitE', name: 'Loss of membrane antioxidant (vitamin E)', chapter: 'pb-cofactor', tag: 'Vitamin E deficiency',
    s: 'A 14-year-old with cystic fibrosis who often skips her enzymes has an **unsteady gait with loss of vibration and position sense** and absent ankle reflexes. The blood smear shows **acanthocytes** and mild haemolysis. MCV, B12 and methylmalonic acid are normal.',
    w: {
      'unsteady gait with loss of vibration and position sense': 'Without vitamin E, free radicals damage neuronal membranes: demyelination of the posterior columns and spinocerebellar tracts.',
      'acanthocytes': 'Oxidised red cell membranes become spiky and fragile, leading to haemolysis.',
    },
    x: 'Vitamin E (tocopherol) is the main lipid-soluble antioxidant protecting red cell and neuronal membranes. Deficiency follows fat malabsorption (cystic fibrosis, coeliac disease, cholestasis, abetalipoproteinaemia): haemolytic anaemia, acanthocytosis, muscle weakness and posterior column and spinocerebellar degeneration. It looks like B12 deficiency without the megaloblastic anaemia or high methylmalonic acid, and closely mimics Friedreich ataxia.',
    hy: ['Fat-soluble vitamins (A, D, E, K) need bile, pancreatic enzymes and an intact ileum for absorption.'],
    lookalikes: {
      pb_b12: 'B12 deficiency also damages the dorsal columns, but with megaloblastic anaemia and high methylmalonic acid.',
      pb_mtp: 'Abetalipoproteinaemia causes the same picture from infancy, with no apoB lipoproteins.',
      pb_g6pd: 'G6PD deficiency causes episodic haemolysis after oxidant drugs, without neurological signs.',
    },
    vs: 'pb_b12',
  },
  {
    id: 'pb_zinc', name: 'Defective intestinal zinc absorption', chapter: 'pb-cofactor', tag: 'Acrodermatitis enteropathica',
    s: 'A 7-month-old became ill soon after being **weaned from breast milk**: diarrhoea, **hair loss**, and a **red, crusted rash around the mouth, the nappy area and the fingertips**.',
    w: {
      'weaned from breast milk': 'Zinc in breast milk is easier to absorb; once weaned, the faulty intestinal zinc transporter cannot keep up.',
      'hair loss': 'Zinc deficiency causes alopecia.',
      'red, crusted rash around the mouth, the nappy area and the fingertips': 'Zinc is needed by over 100 enzymes and for zinc-finger transcription factors; fast-renewing skin around body openings and at the tips of the limbs fails first.',
    },
    x: 'Zinc is essential for the activity of more than 100 enzymes and forms zinc fingers in transcription factors. Deficiency causes delayed wound healing, weak immunity, male hypogonadism, loss of adult body hair, and loss of taste and smell. Acrodermatitis enteropathica is an inherited defect in intestinal zinc absorption: hair loss, diarrhoea and a rash around body openings and at the fingers and toes.',
    hy: ['Acrodermatitis enteropathica: hair loss, diarrhoea, and rash around body openings and on fingers and toes.'],
    lookalikes: {
      pb_biotin: 'Biotin deficiency also causes perioral dermatitis and alopecia, but follows raw egg whites or long antibiotic use.',
      pb_niacin: 'Pellagra rash is on sun-exposed skin, with dementia.',
      pb_vitk: 'Vitamin K deficiency causes bleeding in newborns, not a rash.',
    },
    vs: 'pb_biotin',
  },
];
