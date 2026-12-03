/**
 * HY Diseases · Respiratory — hypoxia, poisoning and sleep, and the
 * obstructive lung diseases. Case format: see hyd/immuno/immunoCases.js.
 * Original wording.
 */
export default [
  // ── Hypoxia, poisoning and sleep ───────────────────────────────────────
  {
    id: 'rs_co', name: 'Carbon monoxide poisoning', chapter: 'gas', tag: 'Binds Hb 200x more tightly than O2',
    s: 'A family of four all have **headache, vomiting and confusion** on a cold winter morning; they have a **gas heater** in the bedroom. The father has **cherry-red skin**. Pulse oximetry reads 99%, but **co-oximetry shows a high carboxyhaemoglobin**. MRI later shows **bilateral globus pallidus lesions**.',
    w: {
      'headache, vomiting and confusion': 'The brain is the first organ to suffer when tissues cannot get oxygen.',
      'gas heater': 'Incomplete burning of fuel in heaters, furnaces and engines makes this odourless, colourless gas.',
      'cherry-red skin': 'Carboxyhaemoglobin is bright red, so the skin can look flushed despite tissue hypoxia.',
      'co-oximetry shows a high carboxyhaemoglobin': 'A standard pulse oximeter cannot tell carboxyhaemoglobin from oxyhaemoglobin, so it reads falsely normal.',
      'bilateral globus pallidus lesions': 'This deep grey matter is especially sensitive to the hypoxia, a classic imaging finding.',
    },
    x: 'Carbon monoxide binds haemoglobin over 200 times more tightly than oxygen, lowering oxygen saturation and content. It also shifts the dissociation curve left, so the oxygen that is bound is not released to tissues. PaO2 is normal. It is the leading cause of death by poisoning worldwide; several people in one home are often affected. Treat with 100% oxygen, or hyperbaric oxygen if severe.',
    hy: ['CO poisoning: normal PaO2, low SaO2 and O2 content, left shift of the ODC; pulse oximetry falsely normal; bilateral globus pallidus lesions; treat with 100% or hyperbaric O2.'],
    lookalikes: {
      rs_cyanide: 'Cyanide poisoning (for example from house fires or nitroprusside) gives normal saturation, a lactic acidosis and bitter almond breath.',
      rs_methb: 'Methaemoglobinaemia gives chocolate-coloured blood and cyanosis after dapsone or benzocaine.',
      rs_altitude: 'Altitude sickness lowers inspired PO2 and therefore PaO2, causing headache and breathlessness at height.',
    },
    vs: 'rs_cyanide',
  },
  {
    id: 'rs_cyanide', name: 'Cyanide poisoning', chapter: 'gas', tag: 'Blocks cytochrome c oxidase (complex IV)',
    s: 'A 55-year-old man in ICU on **nitroprusside for a hypertensive emergency** for 3 days becomes confused and has a seizure. His **venous blood is bright red**, **PaO2 is normal**, and he has a **high lactate with a raised anion gap**. His breath smells of **bitter almonds**.',
    w: {
      'nitroprusside for a hypertensive emergency': 'Each nitroprusside molecule releases cyanide as it breaks down, which builds up over days.',
      'venous blood is bright red': 'Tissues cannot use oxygen, so venous blood stays fully oxygenated and looks arterial.',
      'PaO2 is normal': 'Oxygen gets into the blood normally; the problem is inside the cells.',
      'high lactate with a raised anion gap': 'With complex IV blocked, cells switch to anaerobic glycolysis and make lactate.',
      'bitter almonds': 'Some people can smell the characteristic almond odour of cyanide.',
    },
    x: 'Cyanide binds cytochrome a3 in complex IV of the electron transport chain, so cells cannot use oxygen. PaO2 and saturation are normal, venous blood looks bright red, and lactic acidosis develops. Exposures include burning synthetic materials, amygdalin (apricot seeds), deliberate ingestion and nitroprusside. 100% oxygen is ineffective; treat with hydroxocobalamin, nitrites (which make methaemoglobin to bind cyanide) and sodium thiosulfate.',
    hy: ['Cyanide: inhibits complex IV, normal PaO2 and saturation, lactic (high anion gap) acidosis, bright red venous blood, almond breath; treat with hydroxocobalamin, nitrites, sodium thiosulfate.'],
    lookalikes: {
      rs_co: 'CO poisoning raises carboxyhaemoglobin and shifts the ODC left, often in several family members with a faulty heater.',
      rs_methb: 'Methaemoglobinaemia gives LOW saturation that does not improve with oxygen, with chocolate-coloured blood.',
      rs_altitude: 'Altitude sickness has a LOW PaO2 and a respiratory alkalosis.',
    },
    vs: 'rs_co',
  },
  {
    id: 'rs_methb', name: 'Methemoglobinemia', chapter: 'gas', tag: 'Fe3+ haemoglobin',
    s: 'A 30-year-old woman becomes **blue-grey around the lips** minutes after **benzocaine spray** before an endoscopy. Pulse oximetry reads 85% and **does not improve with 100% oxygen**. Her blood is **chocolate-brown** even after exposure to air. PaO2 is normal.',
    w: {
      'blue-grey around the lips': 'Methaemoglobin is dark and cannot carry oxygen, causing cyanosis.',
      'benzocaine spray': 'Local anaesthetics (and dapsone and nitrites) oxidise the iron in haemoglobin from Fe2+ to Fe3+.',
      'does not improve with 100% oxygen': 'The problem is the haemoglobin itself; more oxygen in the air does not help ferric iron bind it.',
      'chocolate-brown': 'Methaemoglobin gives the blood a brown colour that does not turn red in air.',
    },
    x: 'Normally haemoglobin iron is ferrous (Fe2+). In methaemoglobin it is ferric (Fe3+), which binds oxygen poorly, and it makes the remaining haem groups hold oxygen more tightly (left shift). The result is tissue hypoxia with low saturation and content but a normal PaO2. Causes include dapsone, local anaesthetics such as benzocaine, and nitrites in food or water. Treat with methylene blue and vitamin C.',
    hy: ['Methaemoglobinaemia: Fe3+ haemoglobin from dapsone, benzocaine or nitrites; cyanosis not corrected by O2, chocolate-coloured blood, normal PaO2; treat with methylene blue and vitamin C.'],
    lookalikes: {
      rs_co: 'CO poisoning gives cherry-red skin with a falsely normal pulse oximeter reading.',
      rs_cyanide: 'Cyanide poisoning has normal saturation and bright red venous blood, with lactic acidosis.',
      rs_ohs: 'Obesity hypoventilation causes low PaO2 and high PaCO2 in a very obese person.',
    },
    vs: 'rs_co',
  },
  {
    id: 'rs_altitude', name: 'High altitude sickness', chapter: 'gas', tag: 'Low inspired PO2',
    s: 'A 25-year-old flies to a **mountain town at 3800 m** and the next day has **headache, nausea, fatigue and poor sleep**. Blood gas shows a **low PaO2 and low PaCO2** with alkalaemia. Over weeks, his **haematocrit rises**.',
    w: {
      'mountain town at 3800 m': 'Air pressure is lower at height, so the partial pressure of inspired oxygen falls even though the oxygen percentage is the same.',
      'headache, nausea, fatigue and poor sleep': 'Hypoxia and the alkalosis cause the symptoms of acute mountain sickness.',
      'low PaO2 and low PaCO2': 'Low oxygen drives faster breathing, which blows off CO2 (respiratory alkalosis).',
      'haematocrit rises': 'Chronic hypoxia makes the kidneys release more erythropoietin.',
    },
    x: 'At high altitude, lower barometric pressure lowers inspired and arterial PO2. Breathing increases, causing respiratory alkalosis and altitude sickness. Over time the body adapts: more EPO and haemoglobin, more 2,3-BPG (right shift), more mitochondria, and renal bicarbonate excretion (helped by acetazolamide). Chronic hypoxic vasoconstriction can cause pulmonary hypertension and RVH.',
    hy: ['High altitude: low PiO2 and PaO2 cause hyperventilation and respiratory alkalosis; adaptation includes more EPO, more 2,3-BPG, renal HCO3- loss (acetazolamide helps), and hypoxic pulmonary vasoconstriction.'],
    lookalikes: {
      rs_co: 'CO poisoning has a NORMAL PaO2 with high carboxyhaemoglobin.',
      rs_ohs: 'Obesity hypoventilation has a HIGH PaCO2 from breathing too little.',
      rs_pah: 'Pulmonary arterial hypertension is a disease of the pulmonary arteries at sea level, often in young women.',
    },
    vs: 'rs_ohs',
  },
  {
    id: 'rs_osa', name: 'Obstructive sleep apnea', chapter: 'gas', tag: 'Effort against a closed airway',
    s: 'A 50-year-old man with a **BMI of 36 and a thick neck** falls asleep at work. His wife reports **loud snoring with pauses in breathing while his chest keeps heaving**. He has resistant hypertension, and his **haematocrit is high**. Daytime PaO2 is normal.',
    w: {
      'BMI of 36 and a thick neck': 'Fat around the pharynx narrows the upper airway, which collapses when the muscles relax in sleep.',
      'loud snoring with pauses in breathing while his chest keeps heaving': 'The brain is still trying to breathe, but the airway is closed, so the chest moves with no airflow.',
      'haematocrit is high': 'Repeated night-time hypoxia raises EPO and red cell production.',
    },
    x: 'In obstructive sleep apnoea, the upper airway collapses during sleep, so breathing stops for over 10 seconds at a time despite ongoing effort. Sleep is disrupted, causing daytime sleepiness. Night-time hypoxia causes systemic and pulmonary hypertension, arrhythmias (atrial fibrillation) and polycythaemia. Causes are obesity in adults and large tonsils and adenoids in children. Treatment is weight loss, CPAP, dental devices or surgery.',
    hy: ['Obstructive sleep apnoea: respiratory effort against airway obstruction; obesity or adenotonsillar hypertrophy; normal daytime PaO2; causes hypertension, arrhythmias and polycythaemia; treat with weight loss and CPAP.'],
    lookalikes: {
      rs_csa: 'Central sleep apnoea has NO breathing effort during pauses, often with heart failure or opioids.',
      rs_ohs: 'Obesity hypoventilation has a HIGH PaCO2 even while awake.',
      rs_pah: 'Pulmonary arterial hypertension causes exertional breathlessness without snoring or sleep pauses.',
    },
    vs: 'rs_csa',
  },
  {
    id: 'rs_csa', name: 'Central sleep apnea', chapter: 'gas', tag: 'No respiratory effort',
    s: 'A 70-year-old man with **heart failure and an ejection fraction of 20%** has disturbed sleep. A sleep study shows pauses in breathing **with no chest or abdominal movement at all**, alternating with **cycles of breathing that grow deeper and then fade**.',
    w: {
      'heart failure and an ejection fraction of 20%': 'Slow circulation delays the signal from the blood gases to the brainstem, so breathing control overshoots and undershoots.',
      'with no chest or abdominal movement at all': 'The brain stops sending signals to breathe, so there is no effort, unlike an obstructed airway.',
      'cycles of breathing that grow deeper and then fade': 'Cheyne-Stokes respiration: waxing and waning breaths between apnoeas.',
    },
    x: 'In central sleep apnoea, the brain does not drive breathing during sleep, so there is no respiratory effort during pauses. Causes are CNS injury or toxicity, congestive heart failure and opioids. It may be associated with Cheyne-Stokes respirations. Treatment is positive airway pressure.',
    hy: ['Central sleep apnoea: impaired respiratory effort from CNS injury, Congestive heart failure or opioids; may show Cheyne-Stokes respirations; treat with positive airway pressure.'],
    lookalikes: {
      rs_osa: 'Obstructive sleep apnoea has continued chest effort against a collapsed airway, with snoring.',
      rs_ohs: 'Obesity hypoventilation causes daytime hypercapnia in a very obese person.',
      rs_co: 'CO poisoning causes headache and confusion in several people sharing a home with a faulty heater.',
    },
    vs: 'rs_osa',
  },
  {
    id: 'rs_ohs', name: 'Obesity hypoventilation syndrome', chapter: 'gas', tag: 'Pickwickian syndrome',
    s: 'A 45-year-old woman with a **BMI of 48** **is sleepy all day**. An awake blood gas shows **PaCO2 of 54 and PaO2 of 62**, **with a raised bicarbonate**. There is no lung disease, and she has **ankle oedema and a loud P2**.',
    w: {
      'BMI of 48': 'A heavy chest wall and abdomen make breathing hard work, so she breathes too little.',
      'PaCO2 of 54 and PaO2 of 62': 'Too little ventilation lets CO2 build up and oxygen fall, even while awake.',
      'ankle oedema and a loud P2': 'Chronic hypoxia constricts the pulmonary arteries, causing pulmonary hypertension and right heart strain.',
      'is sleepy all day': 'High CO2 and poor sleep cause daytime sleepiness.',
      'with a raised bicarbonate': 'The kidneys keep bicarbonate to compensate for chronic CO2 retention.',
    },
    x: 'Obesity hypoventilation syndrome (Pickwickian syndrome) is hypoventilation caused by obesity (BMI 30 or more), with CO2 retention while awake. PaO2 falls and PaCO2 rises further during sleep. It can lead to pulmonary hypertension and cor pulmonale. Treatment is weight loss and positive airway pressure.',
    hy: ['Obesity hypoventilation (Pickwickian) syndrome: BMI 30 or more causes hypoventilation with raised PaCO2 while awake; treat with weight loss and positive airway pressure.'],
    lookalikes: {
      rs_osa: 'Obstructive sleep apnoea alone has a NORMAL daytime PaCO2 and PaO2.',
      rs_csa: 'Central sleep apnoea has pauses with no effort, often in heart failure or with opioids.',
      rs_altitude: 'Altitude sickness LOWERS PaCO2 through hyperventilation.',
    },
    vs: 'rs_osa',
  },

  // ── Obstructive ────────────────────────────────────────────────────────
  {
    id: 'rs_bronchitis', name: 'Chronic bronchitis', chapter: 'obst', tag: 'Reid index above 50%',
    s: 'A 60-year-old smoker has had a **cough with sputum for 4 months each year for the last 3 years**. He is **cyanotic and stocky**, with wheeze and crackles. Hct is 56%. Biopsy would show **enlarged mucous glands over half the thickness of the bronchial wall**.',
    w: {
      'cough with sputum for 4 months each year for the last 3 years': 'The clinical definition is a productive cough for at least 3 months in at least 2 consecutive years.',
      'cyanotic and stocky': 'Mucus plugs leave areas of lung perfused but not ventilated, so blood stays poorly oxygenated (the old "blue bloater").',
      'enlarged mucous glands over half the thickness of the bronchial wall': 'Smoke makes the bronchial glands hypertrophy, giving a Reid index above 50%.',
    },
    x: 'Chronic bronchitis is a form of COPD defined clinically by a productive cough for at least 3 months in at least 2 consecutive years. Smoking causes hypertrophy and hyperplasia of mucus glands (Reid index above 50%) and squamous metaplasia of the airway lining. Mucus causes wheeze, crackles and V/Q mismatch, so patients become hypoxaemic and polycythaemic.',
    hy: ['Chronic bronchitis: productive cough at least 3 months in at least 2 consecutive years; mucus gland hypertrophy with Reid index above 50%; cyanosis and secondary polycythaemia.'],
    lookalikes: {
      rs_emphysema: 'Emphysema destroys alveolar walls, with a barrel chest, hyperlucent lungs and low DLCO.',
      rs_bronchiectasis: 'Bronchiectasis has daily large volumes of purulent sputum from permanently dilated airways seen on CT.',
      rs_asthma: 'Asthma is episodic, reversible wheeze in a younger atopic patient.',
    },
    vs: 'rs_emphysema',
  },
  {
    id: 'rs_emphysema', name: 'Centriacinar emphysema', chapter: 'obst', tag: 'Smoking, upper lobes',
    s: 'A 65-year-old who smoked 2 packs a day for 40 years is **thin and breathes through pursed lips**. He has a **barrel chest**, and the X-ray shows **flat diaphragms and very dark lungs**. PFTs show a low FEV1/FVC and a **low DLCO**. CT shows holes in the **upper lobes**.',
    w: {
      'thin and breathes through pursed lips': 'Pursed lips keep pressure in the airways and stop them collapsing on breathing out (the old "pink puffer").',
      'barrel chest': 'Air is trapped behind floppy airways, so the lungs overinflate.',
      'flat diaphragms and very dark lungs': 'Hyperinflated lungs push the diaphragm down, and lost tissue makes the lungs look lucent.',
      'low DLCO': 'Alveolar walls and their capillaries are destroyed, so there is less surface for gas exchange.',
      'upper lobes': 'Smoking-related damage starts in the respiratory bronchioles at the centre of the acinus, mainly in the upper lobes.',
    },
    x: 'Emphysema is destruction of alveolar walls, which increases lung compliance, lowers elastic recoil and reduces DLCO. Smoking drives oxidative stress, inflammation and an excess of proteases (elastase) over antiproteases. Centriacinar emphysema spares the distal alveoli, is worst in the upper lobes and is linked to smoking. Panacinar emphysema hits the lower lobes and is linked to alpha-1 antitrypsin deficiency.',
    hy: ['Emphysema: alveolar wall destruction, high compliance, low recoil, low DLCO, barrel chest; centriacinar (upper lobes, smoking) vs panacinar (lower lobes, alpha-1 antitrypsin deficiency).'],
    lookalikes: {
      rs_a1at: 'Alpha-1 antitrypsin deficiency gives PANACINAR emphysema in the LOWER lobes of a young person, often with liver disease.',
      rs_bronchitis: 'Chronic bronchitis is defined by productive cough, with cyanosis and polycythaemia.',
      rs_ipf: 'Idiopathic pulmonary fibrosis is RESTRICTIVE, with small stiff lungs and honeycombing.',
    },
    vs: 'rs_a1at',
  },
  {
    id: 'rs_a1at', name: 'Alpha-1 antitrypsin deficiency', chapter: 'obst', tag: 'Panacinar emphysema, lower lobes',
    s: 'A 38-year-old woman who **has never smoked** is increasingly breathless. CT shows **emphysema mainly in the lower lobes**. PFTs are obstructive. She also has **raised liver enzymes**, and her brother had **cirrhosis** at 40.',
    w: {
      'has never smoked': 'Emphysema this young without smoking points to a missing antiprotease.',
      'emphysema mainly in the lower lobes': 'Without the antiprotease, neutrophil elastase destroys whole acini (panacinar), worst at the bases where blood flow is highest.',
      'raised liver enzymes': 'The misfolded protein gets stuck in liver cells and injures them.',
      'cirrhosis': 'Liver disease is the second half of this inherited condition.',
    },
    x: 'Alpha-1 antitrypsin inhibits neutrophil elastase. When it is deficient, elastase destroys alveolar walls without opposition, causing panacinar emphysema in the lower lobes at a young age, worse with smoking. Misfolded protein accumulates in hepatocytes and can cause cirrhosis.',
    hy: ['Alpha-1 antitrypsin deficiency: unopposed neutrophil elastase causes panacinar emphysema of the lower lobes; misfolded protein in hepatocytes causes liver disease.'],
    lookalikes: {
      rs_emphysema: 'Smoking-related emphysema is CENTRIACINAR in the UPPER lobes of an older smoker.',
      rs_bronchiectasis: 'Bronchiectasis has dilated, thick-walled airways with daily purulent sputum.',
      rs_asthma: 'Asthma is reversible bronchoconstriction with normal lung tissue between attacks.',
    },
    vs: 'rs_emphysema',
  },
  {
    id: 'rs_asthma', name: 'Asthma', chapter: 'obst', tag: 'Type I hypersensitivity, reversible obstruction',
    s: 'A 14-year-old with **eczema and hay fever** has episodes of wheeze and cough, **worse at night and when running in cold air**. Spirometry shows obstruction that **improves markedly after albuterol**. Sputum shows **spiral mucus casts and pointed, hexagonal crystals**.',
    w: {
      'eczema and hay fever': 'Atopy: a tendency to make IgE against allergens, which drives this type I hypersensitivity.',
      'worse at night and when running in cold air': 'Hyperresponsive airways narrow with triggers such as exercise, cold air and allergens.',
      'improves markedly after albuterol': 'The bronchoconstriction is reversible: relaxing airway smooth muscle opens the airways.',
      'spiral mucus casts and pointed, hexagonal crystals': 'Curschmann spirals are shed epithelium in whorled mucus plugs; Charcot-Leyden crystals form from broken-down eosinophils.',
    },
    x: 'Asthma is a type I hypersensitivity disease with hyperresponsive bronchi, smooth muscle hypertrophy and hyperplasia, mucus plugging and reversible bronchoconstriction. Triggers include allergens, viral infections, exercise and stress. Spirometry is obstructive with a bronchodilator response, though it may be normal between attacks; a methacholine challenge can confirm. Sputum may show Curschmann spirals and Charcot-Leyden crystals.',
    hy: ['Asthma: type I hypersensitivity, reversible bronchoconstriction (bronchodilator response), smooth muscle hypertrophy, mucus plugging; Curschmann spirals and Charcot-Leyden crystals.'],
    lookalikes: {
      rs_aerd: 'Aspirin-exacerbated respiratory disease adds nasal polyps and attacks after aspirin or NSAIDs.',
      rs_bronchitis: 'Chronic bronchitis is a daily productive cough in a smoker, poorly reversible.',
      rs_hp: 'Hypersensitivity pneumonitis causes fever and cough hours after inhaling bird or mould antigens.',
    },
    vs: 'rs_aerd',
  },
  {
    id: 'rs_aerd', name: 'Aspirin-exacerbated respiratory disease', chapter: 'obst', tag: 'Samter triad',
    s: 'A 40-year-old woman with **asthma** and **nasal polyps** has a severe attack of wheeze **an hour after taking ibuprofen** for a headache. **She has had a similar reaction to aspirin**.',
    w: {
      'asthma': 'This is one part of the triad.',
      'nasal polyps': 'Chronic rhinosinusitis with polyps is the second part of the triad.',
      'an hour after taking ibuprofen': 'Blocking COX shunts arachidonic acid into the 5-lipoxygenase pathway, so leukotrienes surge and constrict the airways.',
      'She has had a similar reaction to aspirin': 'COX inhibitors push arachidonic acid towards leukotrienes, which cause bronchospasm.',
    },
    x: 'Aspirin- or NSAID-exacerbated respiratory disease (Samter triad) is asthma, nasal polyps and COX-inhibitor sensitivity. Inhibiting COX pushes arachidonic acid toward leukotriene production, causing bronchoconstriction. Antileukotrienes such as montelukast are especially useful.',
    hy: ['Aspirin-exacerbated respiratory disease (Samter triad): asthma, nasal polyps and COX-inhibitor sensitivity from leukotriene overproduction; antileukotrienes help.'],
    lookalikes: {
      rs_asthma: 'Ordinary allergic asthma has no polyps and is not triggered by NSAIDs.',
      rs_sinusitis: 'Acute rhinosinusitis causes facial pain and fever after a cold, without wheeze.',
      rs_bronchitis: 'Chronic bronchitis is a productive cough in a smoker, with no drug trigger.',
    },
    vs: 'rs_asthma',
  },
  {
    id: 'rs_bronchiectasis', name: 'Bronchiectasis', chapter: 'obst', tag: 'Permanently dilated airways',
    s: 'A 55-year-old woman coughs up **a cupful of foul purulent sputum every day** and has had **many chest infections**. CT shows **airways wider than their accompanying arteries, with thick walls**, mostly in one lower lobe where she inhaled a **peanut years ago**.',
    w: {
      'a cupful of foul purulent sputum every day': 'Dilated airways pool mucus that becomes chronically infected.',
      'many chest infections': 'Poor clearance and pooled mucus keep the infection-inflammation cycle going.',
      'airways wider than their accompanying arteries, with thick walls': 'The "signet ring" sign: the bronchus is permanently widened and inflamed.',
      'peanut years ago': 'A retained foreign body causes obstruction and infection behind it, which can permanently damage the airway.',
    },
    x: 'Bronchiectasis is permanent dilation of airways caused by infection combined with obstruction or poor clearance, which triggers ongoing inflammation. It causes chronic cough with daily purulent sputum and recurrent infections; PFTs are obstructive. Causes include cystic fibrosis (most common association), foreign body or mass obstruction, poor ciliary motility (smoking, Kartagener syndrome), allergic bronchopulmonary aspergillosis and infections such as M avium.',
    hy: ['Bronchiectasis: permanently dilated airways with chronic purulent sputum and recurrent infection; most commonly associated with cystic fibrosis; also obstruction, Kartagener, ABPA, M avium.'],
    lookalikes: {
      rs_bronchitis: 'Chronic bronchitis has mucus gland hypertrophy but airways of normal size on CT.',
      rs_abscess: 'A lung abscess is a single cavity with an air-fluid level after aspiration.',
      rs_emphysema: 'Emphysema destroys alveoli rather than widening airways, with little sputum.',
    },
    vs: 'rs_bronchitis',
  },
];
