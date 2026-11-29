/**
 * HY Diseases · Respiratory — emboli, pulmonary hypertension and ARDS, the
 * pleura, and pneumonia. Case format: see hyd/immuno/immunoCases.js.
 * Original wording.
 */
export default [
  // ── Emboli, pulmonary hypertension and ARDS ────────────────────────────
  {
    id: 'rs_pe', name: 'Pulmonary embolism', chapter: 'vasc', tag: 'V/Q mismatch (dead space)',
    s: 'Five days after a **hip replacement**, a 70-year-old woman has **sudden breathlessness and sharp chest pain on breathing in**. HR is 118, PaO2 is low and **PaCO2 is low**. ECG shows sinus tachycardia. CT angiography shows a **filling defect in the right pulmonary artery**.',
    w: {
      'hip replacement': 'Surgery and immobility (Virchow triad) cause leg vein clots that can travel to the lung.',
      'sudden breathlessness and sharp chest pain on breathing in': 'The clot blocks blood flow, and the infarcted lung inflames the overlying pleura.',
      'PaCO2 is low': 'Hypoxaemia and anxiety drive fast breathing, causing a respiratory alkalosis.',
      'filling defect in the right pulmonary artery': 'Contrast flows around the clot, showing a dark gap inside the bright artery.',
    },
    x: 'A pulmonary embolus is material, usually a thrombus from the legs, that blocks the pulmonary artery or its branches. The affected alveoli are ventilated but not perfused (V/Q mismatch, dead space). It causes sudden breathlessness, pleuritic pain, tachypnoea, tachycardia, hypoxaemia and respiratory alkalosis. A large saddle embolus can cause obstructive shock and sudden death. Diagnose with CT pulmonary angiography; treat with anticoagulation, or an IVC filter if anticoagulation is not possible.',
    hy: ['Pulmonary embolism: V/Q mismatch (dead space; 100% O2 improves PaO2), sudden dyspnoea, pleuritic pain, tachycardia, respiratory alkalosis; diagnose with CT angiography; lines of Zahn show the clot formed before death.', 'Emboli (FAT BAT): Fat, Air, Thrombus, Bacteria, Amniotic fluid, Tumour.'],
    lookalikes: {
      rs_fat_emb: 'Fat embolism follows a long-bone fracture, with confusion and a petechial rash.',
      rs_tension_ptx: 'Tension pneumothorax gives absent breath sounds, hyperresonance and a shifted trachea.',
      rs_pah: 'Pulmonary arterial hypertension causes slowly worsening breathlessness in a young woman, not sudden pain.',
    },
    vs: 'rs_fat_emb',
  },
  {
    id: 'rs_fat_emb', name: 'Fat embolism', chapter: 'vasc', tag: 'Long bone fracture',
    s: 'Two days after a **femoral shaft fracture** in a motorbike crash, a 22-year-old man becomes **hypoxaemic**, then **confused**, and develops a **petechial rash across his chest and armpits**.',
    w: {
      'femoral shaft fracture': 'Fat from the broken bone marrow enters the torn veins.',
      'hypoxaemic': 'Fat globules lodge in lung capillaries and trigger inflammation.',
      'confused': 'Fat passes through the lungs into the systemic circulation and blocks small brain vessels.',
      'petechial rash across his chest and armpits': 'Fat blocks skin capillaries, which leak and form tiny bleeds.',
    },
    x: 'Fat embolism is associated with long bone fractures and liposuction. Fat globules travel to the lungs and beyond, causing the classic triad of hypoxaemia, neurological abnormalities and a petechial rash, usually 1 to 3 days after the injury.',
    hy: ['Fat embolism: long bone fracture or liposuction; classic triad of hypoxaemia, neurological abnormalities and petechial rash.'],
    lookalikes: {
      rs_pe: 'A thromboembolus causes sudden dyspnoea and pleuritic pain, without rash or confusion.',
      rs_afe: 'Amniotic fluid embolism happens during labour, with sudden collapse and DIC.',
      rs_ards: 'ARDS is diffuse alveolar damage after sepsis, without the petechial rash.',
    },
    vs: 'rs_pe',
  },
  {
    id: 'rs_dcs', name: 'Decompression sickness', chapter: 'vasc', tag: 'Air (nitrogen) emboli; caisson disease',
    s: 'Thirty minutes after a **rapid ascent from a 40-metre dive**, a 35-year-old has **deep joint pain in the shoulders and knees**, itchy mottled skin and tingling in his legs. He improves in a **hyperbaric chamber**.',
    w: {
      'rapid ascent from a 40-metre dive': 'At depth, extra nitrogen dissolves in the tissues; on a quick ascent it comes out of solution as bubbles.',
      'deep joint pain in the shoulders and knees': 'Nitrogen bubbles in and around joints cause "the bends".',
      'hyperbaric chamber': 'High pressure shrinks the bubbles and forces nitrogen back into solution.',
    },
    x: 'Air emboli occur when nitrogen bubbles form in the blood and tissues of divers who ascend too fast (decompression sickness, caisson disease). They can also be iatrogenic, for example from central line placement. Treatment is hyperbaric oxygen.',
    hy: ['Decompression sickness (caisson disease): nitrogen bubbles in ascending divers; treat with hyperbaric O2; air emboli can also follow central line placement.'],
    lookalikes: {
      rs_pe: 'A thromboembolus follows surgery or immobility, not a dive.',
      rs_fat_emb: 'Fat embolism follows a long-bone fracture, with petechiae.',
      rs_spont_ptx: 'A spontaneous pneumothorax causes sudden one-sided chest pain with absent breath sounds.',
    },
    vs: 'rs_pe',
  },
  {
    id: 'rs_afe', name: 'Amniotic fluid embolism', chapter: 'vasc', tag: 'Labour; DIC',
    s: 'During **labour**, a 34-year-old woman suddenly becomes **breathless, hypotensive and cyanotic**, then **bleeds from IV sites with low fibrinogen**. She has a seizure.',
    w: {
      'labour': 'Amniotic fluid can enter the maternal circulation through torn uterine or cervical veins during labour or delivery.',
      'breathless, hypotensive and cyanotic': 'Fetal material in the lungs triggers vasospasm and acute heart and lung failure.',
      'bleeds from IV sites with low fibrinogen': 'Amniotic fluid contains tissue factor, which sets off DIC.',
    },
    x: 'Amniotic fluid embolism usually happens during labour or just after delivery, but can follow uterine trauma. It causes sudden respiratory distress, cardiovascular collapse and DIC. It is rare but has a high mortality.',
    hy: ['Amniotic fluid embolism: during labour or postpartum; sudden respiratory failure, shock and DIC; rare with high mortality.'],
    lookalikes: {
      rs_pe: 'A thromboembolus is more common after delivery, without DIC.',
      rs_ards: 'ARDS develops over hours to days after sepsis, aspiration or trauma.',
      rs_fat_emb: 'Fat embolism follows a long-bone fracture.',
    },
    vs: 'rs_pe',
  },
  {
    id: 'rs_pah', name: 'Pulmonary arterial hypertension', chapter: 'vasc', tag: 'Group 1; BMPR2',
    s: 'A 29-year-old woman has **breathlessness and fainting on exertion**. She has a **left parasternal heave and a loud P2**. Echo shows a dilated right ventricle with **mean pulmonary artery pressure of 38 mmHg**. Her mother died young of the same condition; genetic testing shows a **BMPR2 mutation**.',
    w: {
      'breathlessness and fainting on exertion': 'The right ventricle cannot pump enough blood through the narrowed lung vessels when demand rises.',
      'left parasternal heave and a loud P2': 'A thick right ventricle lifts the sternum, and high pressure snaps the pulmonary valve shut.',
      'mean pulmonary artery pressure of 38 mmHg': 'Above 20 mmHg at rest defines pulmonary hypertension.',
      'BMPR2 mutation': 'BMPR2 normally stops vascular smooth muscle from proliferating; losing it lets the arteries thicken.',
    },
    x: 'Pulmonary hypertension is a mean pulmonary artery pressure above 20 mmHg at rest. Group 1 (pulmonary arterial hypertension) is often idiopathic, more common in women, and can be heritable (inactivating BMPR2 mutation). Endothelial dysfunction raises vasoconstrictors (endothelin) and lowers vasodilators (NO, prostacyclin). Other causes include amphetamines, cocaine, connective tissue disease, HIV, portal hypertension, congenital heart disease and schistosomiasis. Arterial thickening and plexiform lesions raise resistance, leading to RVH and RV failure.',
    hy: ['Pulmonary hypertension: mean PA pressure above 20 mmHg; group 1 PAH is idiopathic or heritable (BMPR2), more common in women; plexiform lesions, RVH, loud P2 and parasternal heave.', 'Groups: 1 PAH, 2 left heart disease, 3 lung disease or hypoxia, 4 chronic thromboembolic, 5 multifactorial.'],
    lookalikes: {
      rs_pe: 'An acute pulmonary embolus causes SUDDEN breathlessness and pleuritic pain after immobility.',
      rs_ohs: 'Obesity hypoventilation causes pulmonary hypertension from chronic hypoxia, with a high PaCO2.',
      rs_ipf: 'Idiopathic pulmonary fibrosis causes group 3 pulmonary hypertension, with crackles and honeycombing.',
    },
    vs: 'rs_pe',
  },
  {
    id: 'rs_ards', name: 'Acute respiratory distress syndrome', chapter: 'vasc', tag: 'Diffuse alveolar damage, hyaline membranes',
    s: 'Two days after admission for **severe pancreatitis**, a 50-year-old man is intubated. Chest X-ray shows **bilateral diffuse opacities**. **PaO2/FiO2 is 150**, yet **pulmonary capillary wedge pressure is normal**. Biopsy would show **pink membranes lining the alveoli**.',
    w: {
      'severe pancreatitis': 'Sepsis is the most common trigger; pancreatitis, aspiration, burns, trauma and drowning also release cytokines that injure the lung.',
      'bilateral diffuse opacities': 'Protein-rich fluid leaks into alveoli across both lungs.',
      'PaO2/FiO2 is 150': 'A ratio below 300 reflects the severe shunting through fluid-filled alveoli.',
      'pulmonary capillary wedge pressure is normal': 'The fluid is from leaky capillaries, not from a failing left heart (noncardiogenic oedema).',
      'pink membranes lining the alveoli': 'Hyaline membranes form from protein and dead cell debris after diffuse alveolar damage.',
    },
    x: 'In ARDS an alveolar insult releases cytokines, recruiting neutrophils that release toxic mediators and damage the capillary endothelium. Leaky vessels flood the alveoli with protein-rich fluid, forming hyaline membranes and noncardiogenic pulmonary oedema. Compliance falls and V/Q mismatch causes hypoxaemia. Berlin criteria (ARDS): Abnormal bilateral CXR, Respiratory failure within 1 week, Decreased PaO2/FiO2 below 300, Symptoms not due to heart failure. Treat the cause and ventilate with low tidal volumes and higher PEEP.',
    hy: ['ARDS: sepsis (most common), aspiration, burns, trauma, pancreatitis; hyaline membranes, noncardiogenic oedema (normal PCWP), PaO2/FiO2 below 300; ventilate with low tidal volume and high PEEP.'],
    lookalikes: {
      rs_nrds: 'Neonatal RDS is surfactant deficiency in a premature baby.',
      rs_lobar: 'Lobar pneumonia consolidates one lobe, not both lungs diffusely.',
      rs_fat_emb: 'Fat embolism follows a long-bone fracture, with confusion and petechiae.',
    },
    vs: 'rs_lobar',
  },

  // ── The pleura ─────────────────────────────────────────────────────────
  {
    id: 'rs_spont_ptx', name: 'Primary spontaneous pneumothorax', chapter: 'pleura', tag: 'Ruptured apical bleb',
    s: 'A **tall, thin 20-year-old man who vapes** has **sudden sharp right chest pain and breathlessness** at rest. The right side has **decreased breath sounds, hyperresonance and reduced tactile fremitus**. The trachea is central, and BP is normal.',
    w: {
      'tall, thin 20-year-old man who vapes': 'Small blebs form at the lung apex in tall, thin young men, and smoking or vaping raises the risk.',
      'sudden sharp right chest pain and breathlessness': 'A bleb ruptures and air enters the pleural space, collapsing part of the lung.',
      'decreased breath sounds, hyperresonance and reduced tactile fremitus': 'Air between the lung and chest wall blocks sound transmission and makes the chest sound hollow.',
    },
    x: 'A primary spontaneous pneumothorax is caused by rupture of an apical subpleural bleb or cyst, typically in tall, thin young men; it is linked to smoking and vaping. There is breathlessness, uneven chest expansion, chest pain, low fremitus, hyperresonance and diminished breath sounds on the affected side. Secondary pneumothorax follows lung disease (emphysema bullae, Marfan) or trauma.',
    hy: ['Primary spontaneous pneumothorax: ruptured apical subpleural bleb in tall, thin young men (smoking, vaping); hyperresonance, low fremitus, low breath sounds on the affected side; trachea central.'],
    lookalikes: {
      rs_tension_ptx: 'A tension pneumothorax pushes the trachea AWAY and causes hypotension and distended neck veins.',
      rs_transudate: 'A pleural effusion is DULL to percussion, not hyperresonant.',
      rs_atelectasis: 'Atelectasis is dull and pulls the trachea TOWARD the collapsed side.',
    },
    vs: 'rs_tension_ptx',
  },
  {
    id: 'rs_tension_ptx', name: 'Tension pneumothorax', chapter: 'pleura', tag: 'One-way valve; obstructive shock',
    s: 'After a **stab wound to the left chest**, a 28-year-old man is **hypotensive and tachycardic** with **distended neck veins**. The left chest is hyperresonant with no breath sounds, and the **trachea is pushed to the right**.',
    w: {
      'stab wound to the left chest': 'A wound can act as a one-way valve: air enters the pleural space but cannot escape.',
      'hypotensive and tachycardic': 'Rising pressure shifts the mediastinum and kinks the vena cava, so blood cannot return to the heart (obstructive shock).',
      'distended neck veins': 'Venous return is blocked, so blood backs up in the jugular veins.',
      'trachea is pushed to the right': 'Trapped air under pressure pushes the mediastinum away from the affected side.',
    },
    x: 'A tension pneumothorax can come from any pneumothorax when air enters the pleural space but cannot leave. Rising pressure pushes the trachea and mediastinum away from the affected lung, kinks the IVC, and reduces venous return and cardiac output. The result is obstructive shock with hypotension, tachycardia and distended neck veins. It needs immediate needle decompression and a chest tube.',
    hy: ['Tension pneumothorax: trachea deviates AWAY from the affected side; obstructive shock with hypotension, tachycardia and JVD; needs immediate needle decompression and a chest tube.'],
    lookalikes: {
      rs_spont_ptx: 'A simple pneumothorax leaves the trachea central and blood pressure normal.',
      rs_pe: 'A massive pulmonary embolus can cause shock, but breath sounds are normal and the trachea is central.',
      rs_exudate: 'A large effusion pushes the trachea away too, but the chest is DULL to percussion.',
    },
    vs: 'rs_spont_ptx',
  },
  {
    id: 'rs_transudate', name: 'Transudative pleural effusion', chapter: 'pleura', tag: 'High hydrostatic or low oncotic pressure',
    s: 'A 74-year-old woman with **heart failure** has **dullness and reduced breath sounds at both bases**. Thoracentesis yields **clear, straw-coloured fluid**. **Fluid-to-serum protein ratio is 0.3** and fluid-to-serum LDH ratio is 0.4.',
    w: {
      'heart failure': 'High venous pressure pushes fluid out of capillaries into the pleural space.',
      'dullness and reduced breath sounds at both bases': 'Fluid collects at the lowest part of the chest and blocks sound.',
      'clear, straw-coloured fluid': 'A transudate is a filtrate with few cells and little protein.',
      'Fluid-to-serum protein ratio is 0.3': 'By Light criteria, protein ratio 0.5 or less and LDH ratio 0.6 or less means the capillaries are intact.',
    },
    x: 'A pleural effusion is fluid between the pleural layers that restricts lung expansion. A transudate is clear and low in cells and protein. It comes from raised hydrostatic pressure (heart failure, sodium retention) or lowered oncotic pressure (nephrotic syndrome, cirrhosis). By Light criteria, an exudate has a fluid/serum protein above 0.5, fluid/serum LDH above 0.6, or fluid LDH above 2/3 of the upper limit of normal.',
    hy: ['Transudate: clear, hypocellular; raised hydrostatic pressure (heart failure) or low oncotic pressure (nephrotic syndrome, cirrhosis); exudate by Light criteria if protein ratio above 0.5 or LDH ratio above 0.6.'],
    lookalikes: {
      rs_exudate: 'An exudate is cloudy and protein-rich, from infection, cancer or inflammation.',
      rs_atelectasis: 'Atelectasis is also dull but pulls the trachea TOWARD the collapsed side.',
      rs_lobar: 'Consolidation is dull but has INCREASED fremitus and bronchial breath sounds.',
    },
    vs: 'rs_exudate',
  },
  {
    id: 'rs_exudate', name: 'Exudative pleural effusion (parapneumonic)', chapter: 'pleura', tag: 'Cloudy, cellular, protein-rich',
    s: 'A 60-year-old man with **pneumonia for a week** still has fevers. The left base is dull. Thoracentesis yields **cloudy fluid** with many neutrophils; **fluid-to-serum protein is 0.7 and fluid LDH is high**. A chest tube is placed.',
    w: {
      'pneumonia for a week': 'Infection next to the pleura inflames it and makes the capillaries leaky.',
      'cloudy fluid': 'Inflammatory cells and protein make the fluid turbid.',
      'fluid-to-serum protein is 0.7 and fluid LDH is high': 'Light criteria are met, so the vessels are leaking protein from inflammation.',
    },
    x: 'An exudate is cloudy, cell-rich fluid from leaky capillaries. Causes are infection (pneumonia, TB), malignancy, connective tissue disease, lymphatic leak (chylothorax) and trauma. Exudates often need drainage because of the risk of infection (empyema).',
    hy: ['Exudate: cloudy, cellular; infection (pneumonia, TB), malignancy, connective tissue disease, chylothorax, trauma; often needs drainage.'],
    lookalikes: {
      rs_transudate: 'A transudate is clear and low in protein, from heart failure, cirrhosis or nephrotic syndrome.',
      rs_mesothelioma: 'Mesothelioma causes a BLOODY exudate with pleural thickening after asbestos exposure.',
      rs_abscess: 'A lung abscess is a cavity with an air-fluid level INSIDE the lung, not fluid around it.',
    },
    vs: 'rs_transudate',
  },
  {
    id: 'rs_atelectasis', name: 'Atelectasis', chapter: 'pleura', tag: 'Alveolar collapse',
    s: 'On day 2 after **abdominal surgery**, a 65-year-old man has a low-grade fever and **low oxygen saturation**. He is **not taking deep breaths because of pain**. The right base is dull, breath sounds are reduced, and the **trachea is pulled to the right**.',
    w: {
      'abdominal surgery': 'Pain, anaesthesia and lying flat make patients take shallow breaths after surgery.',
      'low oxygen saturation': 'Collapsed alveoli are still perfused but not ventilated (shunt).',
      'not taking deep breaths because of pain': 'Shallow breaths and retained mucus plugs let air in distal alveoli be absorbed, and they collapse.',
      'trachea is pulled to the right': 'Lost lung volume pulls the mediastinum toward the collapsed side.',
    },
    x: 'Atelectasis is alveolar collapse. Types: obstructive (airway blocked by foreign body, mucus plug or tumour, so trapped air is absorbed), compressive (effusion or mass), contraction (scarring, as in sarcoidosis) and adhesive (no surfactant, as in NRDS). It is dull to percussion, with reduced breath sounds and fremitus and the trachea pulled toward the lesion. It is reduced by incentive spirometry and PEEP.',
    hy: ['Atelectasis: dull, low breath sounds and fremitus, trachea deviates TOWARD the lesion; obstructive, compressive, contraction or adhesive; prevent with incentive spirometry or PEEP.'],
    lookalikes: {
      rs_transudate: 'A large pleural effusion pushes the trachea AWAY from the affected side.',
      rs_lobar: 'Lobar pneumonia has INCREASED fremitus and bronchial breath sounds with high fever.',
      rs_spont_ptx: 'A pneumothorax is hyperresonant, not dull.',
    },
    vs: 'rs_transudate',
  },
  {
    id: 'rs_mesothelioma', name: 'Malignant mesothelioma', chapter: 'pleura', tag: 'Asbestos; calretinin positive',
    s: 'A 70-year-old retired **shipyard worker who never smoked** has chest wall pain and breathlessness. CT shows **thick, nodular pleura encasing the left lung** with a **bloody effusion**. Tumour cells are **calretinin and cytokeratin 5/6 positive**.',
    w: {
      'shipyard worker who never smoked': 'Asbestos exposure is the main risk factor, and smoking is NOT a risk factor for this tumour.',
      'thick, nodular pleura encasing the left lung': 'The tumour grows along the pleura, wrapping the lung like a rind.',
      'bloody effusion': 'The malignant pleura bleeds into an exudative effusion.',
      'calretinin and cytokeratin 5/6 positive': 'These markers are positive in almost all mesotheliomas and negative in most carcinomas.',
    },
    x: 'Malignant mesothelioma is a cancer of the pleura linked to asbestos exposure. It causes a haemorrhagic exudative effusion and pleural thickening. Histology may show psammoma bodies, and EM shows polygonal cells with long microvilli. Calretinin and cytokeratin 5/6 are positive. Smoking is not a risk factor.',
    hy: ['Mesothelioma: asbestos, haemorrhagic pleural effusion, pleural thickening, psammoma bodies; calretinin and cytokeratin 5/6 positive; smoking is NOT a risk factor.'],
    lookalikes: {
      rs_asbestosis: 'Asbestosis is lung fibrosis with calcified plaques, without a malignant rind or bloody effusion.',
      rs_adeno: 'Lung adenocarcinoma can spread to the pleura but is calretinin negative and mucin positive.',
      rs_exudate: 'A parapneumonic effusion follows pneumonia, with neutrophils and no pleural mass.',
    },
    vs: 'rs_asbestosis',
  },

  // ── Pneumonia ──────────────────────────────────────────────────────────
  {
    id: 'rs_lobar', name: 'Lobar pneumonia', chapter: 'pneum', tag: 'S pneumoniae most common',
    s: 'A 65-year-old has **sudden high fever, rigors** and cough with **rust-coloured sputum**. The right lower chest has **dullness, increased tactile fremitus, bronchial breath sounds and egophony**. X-ray shows **dense opacity filling the whole right lower lobe**.',
    w: {
      'sudden high fever, rigors': 'Bacteria multiply quickly in the alveoli and provoke a strong systemic response.',
      'rust-coloured sputum': 'Red cells leak into the alveolar exudate during the red hepatisation stage.',
      'dullness, increased tactile fremitus, bronchial breath sounds and egophony': 'Fluid-filled alveoli conduct vibrations from the airways better than air-filled lung.',
      'dense opacity filling the whole right lower lobe': 'Intra-alveolar exudate spreads through the pores of Kohn until the lobe is consolidated.',
    },
    x: 'Lobar pneumonia is intra-alveolar exudate that consolidates part or all of a lobe. S pneumoniae is the most common cause, then Legionella and Klebsiella. The lung passes through congestion (days 1-2), red hepatisation (3-4; fibrin, red cells, bacteria), grey hepatisation (5-7; white cells and lysed red cells) and resolution (8+). Consolidation is dull with increased fremitus and bronchial breath sounds.',
    hy: ['Lobar pneumonia: S pneumoniae (most common), Legionella, Klebsiella; consolidation of a lobe; stages: congestion, red hepatisation, grey hepatisation, resolution.'],
    lookalikes: {
      rs_broncho: 'Bronchopneumonia gives PATCHY opacities centred on bronchioles in several lobes.',
      rs_atypical: 'Atypical pneumonia has a mild "walking" course with diffuse interstitial opacities.',
      rs_atelectasis: 'Atelectasis is dull but with DECREASED fremitus and the trachea pulled toward it.',
    },
    vs: 'rs_broncho',
  },
  {
    id: 'rs_broncho', name: 'Bronchopneumonia', chapter: 'pneum', tag: 'Patchy, centred on bronchioles',
    s: 'A week after **influenza**, a 70-year-old woman has **fever and productive cough**. Chest X-ray shows **patchy opacities in several lobes**, centred on the small airways. Sputum culture grows **S aureus**.',
    w: {
      'influenza': 'Influenza damages the airway lining, letting bacteria such as S aureus invade afterwards.',
      'fever and productive cough': 'Bacteria in the bronchioles fill them with pus, which is coughed up as sputum.',
      'patchy opacities in several lobes': 'Inflammation starts in bronchioles and spreads to nearby alveoli, so it is scattered rather than lobar.',
      'S aureus': 'S aureus, H influenzae, S pneumoniae and Klebsiella are typical causes of this pattern.',
    },
    x: 'Bronchopneumonia is acute inflammatory infiltrate that spreads from bronchioles into adjacent alveoli, giving a patchy distribution in one or more lobes. Typical organisms are S pneumoniae, S aureus, H influenzae and Klebsiella. S aureus is a classic cause after influenza.',
    hy: ['Bronchopneumonia: patchy infiltrates from bronchioles into adjacent alveoli, involving one or more lobes; S pneumoniae, S aureus, H influenzae, Klebsiella.'],
    lookalikes: {
      rs_lobar: 'Lobar pneumonia consolidates a WHOLE lobe evenly.',
      rs_atypical: 'Atypical pneumonia is interstitial, with mild symptoms and bilateral reticular opacities.',
      rs_aspiration: 'Aspiration pneumonia affects dependent segments after a drop in consciousness.',
    },
    vs: 'rs_lobar',
  },
  {
    id: 'rs_atypical', name: 'Interstitial (atypical) pneumonia', chapter: 'pneum', tag: 'Walking pneumonia',
    s: 'A 19-year-old student has had **a dry cough, headache and low fever for 2 weeks** but keeps going to classes. He **looks well**, and the chest sounds nearly clear, yet X-ray shows **diffuse bilateral patchy interstitial opacities**.',
    w: {
      'a dry cough, headache and low fever for 2 weeks': 'The inflammation is in the alveolar walls, not the airspaces, so little sputum is made and the course is slow.',
      'looks well': 'This indolent course gives the nickname "walking" pneumonia.',
      'diffuse bilateral patchy interstitial opacities': 'Inflammation of the interstitium appears as multifocal reticular shadows rather than dense consolidation.',
    },
    x: 'Interstitial (atypical) pneumonia is diffuse patchy inflammation of the interstitial areas around alveolar walls. Causes are Mycoplasma, Chlamydophila pneumoniae and psittaci, Legionella, Coxiella burnetii and viruses (RSV, CMV, influenza, adenovirus). CXR shows bilateral multifocal opacities, and patients are often less unwell than the X-ray suggests.',
    hy: ['Interstitial (atypical) pneumonia: Mycoplasma, Chlamydophila, Legionella, Coxiella, viruses; diffuse patchy interstitial inflammation; indolent "walking" pneumonia.'],
    lookalikes: {
      rs_lobar: 'Lobar pneumonia is sudden and severe, with rigors and consolidation of a lobe.',
      rs_cop: 'Cryptogenic organising pneumonia has negative cultures and responds to steroids, not antibiotics.',
      rs_hp: 'Hypersensitivity pneumonitis comes and goes with exposure to birds or mould.',
    },
    vs: 'rs_cop',
  },
  {
    id: 'rs_cop', name: 'Cryptogenic organizing pneumonia', chapter: 'pneum', tag: 'Formerly BOOP',
    s: 'A 55-year-old has had cough, fever and breathlessness for 6 weeks. **Three courses of antibiotics have not helped**, and **sputum and blood cultures are negative**. CT shows patchy consolidation. Biopsy shows **plugs of granulation tissue filling bronchioles**. He **improves quickly on steroids**.',
    w: {
      'Three courses of antibiotics have not helped': 'This is not an infection, so antibiotics do nothing.',
      'sputum and blood cultures are negative': 'No organism is involved; the cause is unknown (cryptogenic).',
      'plugs of granulation tissue filling bronchioles': 'Organising inflammation fills the small airways and nearby alveoli with loose connective tissue.',
      'improves quickly on steroids': 'The inflammation is very steroid-responsive.',
    },
    x: 'Cryptogenic organising pneumonia (formerly bronchiolitis obliterans organising pneumonia, BOOP) is a non-infectious pneumonia with inflammation of the bronchioles and surrounding structures. Its cause is unknown. Sputum and blood cultures are negative, and it often responds to glucocorticoids but not to antibiotics.',
    hy: ['Cryptogenic organising pneumonia (formerly BOOP): noninfectious, negative cultures, responds to glucocorticoids but not antibiotics.'],
    lookalikes: {
      rs_atypical: 'Atypical pneumonia is an infection with organisms such as Mycoplasma that responds to antibiotics.',
      rs_radiation: 'Radiation pneumonitis follows chest radiotherapy, in the shape of the radiation field.',
      rs_ipf: 'Idiopathic pulmonary fibrosis is slowly progressive honeycombing that does not respond to steroids.',
    },
    vs: 'rs_atypical',
  },
  {
    id: 'rs_aspiration', name: 'Aspiration pneumonia', chapter: 'pneum', tag: 'Dependent segments',
    s: 'A 72-year-old man had a **stroke with dysphagia** 10 days ago and is fed by **nasogastric tube**. He now has fever and foul sputum. **He spends most of the day sitting up in bed**, and X-ray shows consolidation in the **right lower lobe**.',
    w: {
      'stroke with dysphagia': 'Poor swallowing and a weak cough let mouth contents enter the airway.',
      'nasogastric tube': 'Tubes through the throat interfere with glottic closure and raise aspiration risk.',
      'He spends most of the day sitting up in bed': 'Aspirated material falls by gravity, so the patient position decides the lobe.',
      'right lower lobe': 'The right main bronchus is wider and more vertical, so upright aspiration goes to the right lower lobe.',
    },
    x: 'Aspiration pneumonia is lung infection after inhaling oropharyngeal or gastric contents. Risk factors are reduced consciousness, dysphagia, neurological disorders such as stroke, and invasive tubes. It appears days after the event in the dependent segment: right lower lobe if upright, right upper lobe if lying down. It can progress to abscess. Aspiration pneumonitis is different: chemical inflammation from gastric acid within hours, which settles with supportive care.',
    hy: ['Aspiration pneumonia: altered consciousness, dysphagia, stroke, tubes; days after aspiration; RLL if upright, RUL if recumbent; can progress to abscess.', 'Aspiration (chemical) pneumonitis appears within HOURS from gastric acid and resolves with supportive care.'],
    lookalikes: {
      rs_abscess: 'A lung abscess is a cavity with an air-fluid level that can follow untreated aspiration.',
      rs_lobar: 'Pneumococcal lobar pneumonia is sudden, with no swallowing problem.',
      rs_broncho: 'Bronchopneumonia is patchy and often follows influenza.',
    },
    vs: 'rs_abscess',
  },
  {
    id: 'rs_abscess', name: 'Lung abscess', chapter: 'pneum', tag: 'Anaerobes; air-fluid level',
    s: 'A 48-year-old man with **alcohol use disorder and poor teeth** has had fever, night sweats and **foul-smelling sputum** for 3 weeks. Chest X-ray shows a **thick-walled cavity with an air-fluid level** in the right lung.',
    w: {
      'alcohol use disorder and poor teeth': 'Loss of consciousness allows aspiration, and dental disease supplies a heavy load of anaerobes.',
      'foul-smelling sputum': 'Anaerobes such as Bacteroides, Fusobacterium and Peptostreptococcus produce foul-smelling pus.',
      'thick-walled cavity with an air-fluid level': 'Pus collects and liquefies the lung tissue; once it drains into an airway, air enters and forms a level.',
    },
    x: 'A lung abscess is a localised collection of pus in the lung. It usually follows aspiration of oropharyngeal contents in people prone to losing consciousness (alcohol use, epilepsy), or bronchial obstruction from cancer. Causes are anaerobes (Bacteroides, Fusobacterium, Peptostreptococcus) or S aureus. An air-fluid level on CXR suggests cavitation. Abscesses from aspiration are most often in the right lung. Treat with antibiotics, drainage or surgery.',
    hy: ['Lung abscess: aspiration (alcohol, epilepsy) or bronchial obstruction (cancer); anaerobes or S aureus; cavity with air-fluid level, most often in the right lung.'],
    lookalikes: {
      rs_aspiration: 'Aspiration pneumonia is consolidation without a cavity, days after the event.',
      rs_bronchogenic: 'A bronchogenic cyst is a congenital, thin-walled, round lesion in a young person.',
      rs_squamous: 'Squamous cell carcinoma can also cavitate, but is a central hilar mass in a smoker with high calcium.',
    },
    vs: 'rs_aspiration',
  },
];
