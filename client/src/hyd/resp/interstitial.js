/**
 * HY Diseases · Respiratory — restrictive and interstitial lung disease,
 * including the pneumoconioses. Case format: see hyd/immuno/immunoCases.js.
 * Original wording.
 */
export default [
  {
    id: 'rs_ipf', name: 'Idiopathic pulmonary fibrosis', chapter: 'restr', tag: 'Usual interstitial pneumonia pattern',
    s: 'A 68-year-old former smoker has **slowly worsening breathlessness and a dry cough** over 2 years. He has **clubbing** and **fine "velcro" crackles at both bases**. PFTs show **low FVC with a normal FEV1/FVC** and low DLCO. CT shows **peripheral honeycombing with traction bronchiectasis**.',
    w: {
      'slowly worsening breathlessness and a dry cough': 'Repeated cycles of injury and scarring steadily stiffen the lung.',
      'clubbing': 'Clubbing is common in fibrotic lung disease, unlike COPD.',
      'fine "velcro" crackles at both bases': 'Stiff, fibrotic alveoli pop open late in each breath.',
      'low FVC with a normal FEV1/FVC': 'Restrictive pattern: the lungs hold less air, but the airways are not narrowed.',
      'peripheral honeycombing with traction bronchiectasis': 'Fibrosis under the pleura forms cystic spaces and pulls the airways open.',
    },
    x: 'Idiopathic pulmonary fibrosis is a progressive fibrotic lung disease of unknown cause, probably from repeated cycles of lung injury, inflammation and fibrosis. It is linked to smoking, pollutants and genetic defects. Findings are progressive breathlessness, dry cough, crackles and clubbing; CT shows peripheral reticular opacities with traction bronchiectasis and honeycombing (usual interstitial pneumonia). Antifibrotics (nintedanib, pirfenidone) slow progression but do not cure it.',
    hy: ['IPF: restrictive PFTs, low DLCO, velcro crackles, clubbing, peripheral honeycombing (usual interstitial pneumonia); complications include pulmonary hypertension, right heart failure and lung cancer; treat with nintedanib or pirfenidone.'],
    lookalikes: {
      rs_asbestosis: 'Asbestosis also scars the lower lobes, but with calcified pleural plaques after shipyard or insulation work.',
      rs_drug_ild: 'Drug-induced fibrosis follows amiodarone, bleomycin, busulfan or methotrexate.',
      rs_hp: 'Chronic hypersensitivity pneumonitis follows years of bird or mould exposure, with granulomas.',
    },
    vs: 'rs_asbestosis',
  },
  {
    id: 'rs_hp', name: 'Hypersensitivity pneumonitis', chapter: 'restr', tag: 'Mixed type III/IV hypersensitivity',
    s: 'A 45-year-old man who **keeps racing pigeons** has **fever, cough, chest tightness and headache 4 to 6 hours after cleaning the lofts**. Symptoms settle over the weekend away. Biopsy shows **poorly formed non-caseating granulomas** and alveolar septal thickening.',
    w: {
      'keeps racing pigeons': 'Avian proteins in droppings and feathers are inhaled antigens (bird fancier lung).',
      'fever, cough, chest tightness and headache 4 to 6 hours after cleaning the lofts': 'Immune complexes form and complement acts within hours of inhalation (type III), which is slower than an asthma attack.',
      'poorly formed non-caseating granulomas': 'The T-cell (type IV) part of the reaction forms loose granulomas around the small airways.',
    },
    x: 'Hypersensitivity pneumonitis is a mixed type III/IV hypersensitivity reaction to inhaled antigens such as thermophilic Actinomyces, Aspergillus, bird proteins and moulds. It occurs in farmers, bird fanciers and people exposed to contaminated water sources (hot tubs, humidifiers, air conditioning). Acute attacks cause breathlessness, cough, fever and headache. Chronic exposure leads to fibrosis with non-caseating granulomas. Treatment is avoiding the antigen, with steroids if severe.',
    hy: ['Hypersensitivity pneumonitis: mixed type III/IV reaction to inhaled antigens (farmers, bird fanciers, hot tubs); acute fever and cough hours after exposure; chronic fibrosis with non-caseating granulomas.'],
    lookalikes: {
      rs_asthma: 'Asthma causes wheeze within MINUTES of an allergen (type I), without fever or granulomas.',
      rs_sarcoid: 'Sarcoidosis has well-formed non-caseating granulomas, bilateral hilar nodes and high ACE, with no exposure trigger.',
      rs_atypical: 'Atypical pneumonia is an infection that does not come and go with weekends at home.',
    },
    vs: 'rs_asthma',
  },
  {
    id: 'rs_sarcoid', name: 'Sarcoidosis', chapter: 'restr', tag: 'Non-caseating granulomas (SARCOIDS)',
    s: 'A 32-year-old Black woman has a dry cough, **tender red lumps on her shins** and **a painful red eye**. Chest X-ray shows **bilateral hilar lymphadenopathy**. **Serum ACE and calcium are high**. Biopsy shows **non-caseating granulomas**.',
    w: {
      'tender red lumps on her shins': 'Erythema nodosum is a common skin finding in this disease.',
      'a painful red eye': 'Anterior uveitis from granulomatous inflammation of the eye.',
      'bilateral hilar lymphadenopathy': 'Granulomas enlarge the lymph nodes at both lung roots, the classic X-ray finding.',
      'Serum ACE and calcium are high': 'Macrophages in the granulomas make ACE and 1-alpha-hydroxylase, which activates vitamin D and raises calcium.',
      'non-caseating granulomas': 'Tight clusters of epithelioid macrophages without central necrosis, sometimes with Schaumann or asteroid bodies.',
    },
    x: 'Sarcoidosis is an immune-mediated disease of widespread non-caseating granulomas. Serum ACE is high, and the CD4/CD8 ratio in lavage fluid is high. It is more common in Black women and often asymptomatic apart from enlarged nodes. Features (SARCOIDS): Schaumann and Asteroid bodies, Rheumatoid arthritis-like arthropathy, high Calcium, Ocular uveitis, Interstitial fibrosis, vitamin D activation, Skin changes (lupus pernio, erythema nodosum). Also Bell palsy and parotid enlargement. Treat with glucocorticoids if symptomatic.',
    hy: ['Sarcoidosis: non-caseating granulomas, bilateral hilar adenopathy, high ACE, high calcium (1-alpha-hydroxylase in macrophages), high CD4/CD8 in BAL; uveitis, erythema nodosum, lupus pernio, Bell palsy; more common in Black women.'],
    lookalikes: {
      rs_berylliosis: 'Berylliosis gives identical granulomas, but after work with beryllium in aerospace or manufacturing.',
      rs_hp: 'Hypersensitivity pneumonitis has poorly formed granulomas linked to bird or mould exposure.',
      rs_silicosis: 'Silicosis gives eggshell calcification of hilar nodes after sandblasting or mining.',
    },
    vs: 'rs_berylliosis',
  },
  {
    id: 'rs_asbestosis', name: 'Asbestosis', chapter: 'restr', tag: 'Lower lobes, pleural plaques',
    s: 'A 72-year-old retired **shipyard pipe insulator** has progressive breathlessness. CT shows **fibrosis of the lower lobes** and **calcified plaques on the diaphragmatic pleura**. Lavage shows **golden-brown dumbbell-shaped rods that stain with Prussian blue**.',
    w: {
      'shipyard pipe insulator': 'Asbestos was widely used in insulation, shipbuilding, roofing and plumbing.',
      'fibrosis of the lower lobes': 'Asbestos comes from the roof but affects the base: its long fibres lodge in the lower lobes.',
      'calcified plaques on the diaphragmatic pleura': 'Ivory-white, calcified plaques on the parietal pleura are pathognomonic of asbestos exposure.',
      'golden-brown dumbbell-shaped rods that stain with Prussian blue': 'Ferruginous (asbestos) bodies: fibres coated with iron and protein by macrophages.',
    },
    x: 'Asbestosis is pulmonary fibrosis from asbestos exposure in shipbuilding, roofing and plumbing. It affects the lower lobes, with calcified supradiaphragmatic and pleural plaques and ferruginous bodies. Asbestos raises the risk of bronchogenic carcinoma (greater than its risk of mesothelioma), mesothelioma, pleural effusions and Caplan syndrome.',
    hy: ['Asbestosis: lower lobes, calcified supradiaphragmatic pleural plaques, ferruginous bodies (Prussian blue); risk of bronchogenic carcinoma is greater than of mesothelioma.'],
    lookalikes: {
      rs_silicosis: 'Silicosis affects the UPPER lobes, with eggshell calcification of hilar nodes.',
      rs_mesothelioma: 'Mesothelioma is a malignant pleural tumour with a bloody effusion and pleural thickening.',
      rs_ipf: 'Idiopathic pulmonary fibrosis has no exposure history, pleural plaques or asbestos bodies.',
    },
    vs: 'rs_silicosis',
  },
  {
    id: 'rs_berylliosis', name: 'Berylliosis', chapter: 'restr', tag: 'Granulomatous, upper lobes',
    s: 'A 48-year-old engineer who **machines alloys for aerospace parts** has **a dry cough and breathlessness**. CT shows **upper lobe** nodules and hilar nodes. Biopsy shows **non-caseating granulomas**, and **his lymphocytes proliferate when exposed to the metal in the lab**.',
    w: {
      'machines alloys for aerospace parts': 'Beryllium is used in aerospace and manufacturing; inhaled dust sensitises T cells.',
      'upper lobe': 'Like silica and coal, this dust from the earth affects the roof of the lung.',
      'non-caseating granulomas': 'A type IV hypersensitivity reaction to the metal forms granulomas identical to sarcoidosis.',
      'his lymphocytes proliferate when exposed to the metal in the lab': 'The beryllium lymphocyte proliferation test shows a T cell immune response to beryllium.',
      'a dry cough and breathlessness': 'Granulomas scar the lungs, causing a restrictive disease.',
    },
    x: 'Berylliosis follows exposure to beryllium in aerospace and manufacturing. It causes non-caseating granulomas in the upper lobes, so it can respond to glucocorticoids. It raises the risk of cancer and cor pulmonale. It looks like sarcoidosis, so the occupational history is key.',
    hy: ['Berylliosis: beryllium in aerospace and manufacturing; non-caseating granulomas in the upper lobes (sometimes steroid-responsive); increased cancer and cor pulmonale risk.'],
    lookalikes: {
      rs_sarcoid: 'Sarcoidosis gives the same granulomas but with no metal exposure, often with uveitis and erythema nodosum.',
      rs_silicosis: 'Silicosis gives eggshell node calcification after sandblasting, foundries or mines.',
      rs_cwp: 'Coal workers pneumoconiosis gives carbon-laden macrophages and small rounded nodules in miners.',
    },
    vs: 'rs_sarcoid',
  },
  {
    id: 'rs_cwp', name: 'Coal workers pneumoconiosis', chapter: 'restr', tag: 'Black lung disease',
    s: 'A 60-year-old **underground miner for 30 years** has breathlessness. Chest X-ray shows **small rounded nodules in the upper lobes**. Biopsy shows **macrophages packed with black carbon** and fibrosis. He also has **rheumatoid arthritis** and larger nodules.',
    w: {
      'underground miner for 30 years': 'Prolonged inhalation of coal dust is the cause.',
      'small rounded nodules in the upper lobes': 'Coal dust affects the roof of the lung and forms small nodules.',
      'macrophages packed with black carbon': 'Macrophages swallow the dust, then release signals that cause inflammation and fibrosis.',
      'rheumatoid arthritis': 'Rheumatoid arthritis plus a pneumoconiosis with lung nodules is Caplan syndrome.',
    },
    x: 'Coal workers pneumoconiosis (black lung disease) comes from prolonged coal dust exposure. Macrophages laden with carbon cause inflammation and fibrosis, mainly in the upper lobes, with small rounded nodules on imaging. It raises the risk of Caplan syndrome. Anthracosis is the harmless form in city dwellers exposed to sooty air.',
    hy: ['Coal workers pneumoconiosis: carbon-laden macrophages, upper lobes, small rounded nodules; increased risk of Caplan syndrome; anthracosis is the asymptomatic urban form.'],
    lookalikes: {
      rs_silicosis: 'Silicosis also hits the upper lobes but has eggshell hilar calcification and raises TB risk.',
      rs_asbestosis: 'Asbestosis affects the LOWER lobes with pleural plaques.',
      rs_berylliosis: 'Berylliosis forms non-caseating granulomas after aerospace work.',
    },
    vs: 'rs_silicosis',
  },
  {
    id: 'rs_silicosis', name: 'Silicosis', chapter: 'restr', tag: 'Upper lobes, eggshell calcification',
    s: 'A 55-year-old who worked for years in **sandblasting and a foundry** has breathlessness. Chest X-ray shows upper lobe nodules and **eggshell calcification of the hilar lymph nodes**. A year later he develops **cavitating tuberculosis**.',
    w: {
      'sandblasting and a foundry': 'Silica dust is inhaled in sandblasting, foundries and mines.',
      'eggshell calcification of the hilar lymph nodes': 'A thin rim of calcium around the nodes is the classic sign of silica exposure.',
      'cavitating tuberculosis': 'Silica damages macrophage phagolysosomes, so they cannot kill mycobacteria.',
    },
    x: 'Silicosis is caused by silica dust in sandblasting, foundries and mines. Macrophages respond to silica and release fibrogenic factors, causing fibrosis in the upper lobes. Hilar nodes show eggshell calcification. Silica disrupts macrophage phagolysosomes, raising the risk of TB, and it also raises the risk of lung cancer, cor pulmonale and Caplan syndrome.',
    hy: ['Silicosis: sandblasting, foundries, mines; upper lobes; eggshell calcification of hilar nodes; impaired macrophages raise TB risk; also lung cancer, cor pulmonale, Caplan syndrome.'],
    lookalikes: {
      rs_cwp: 'Coal workers pneumoconiosis shows carbon-laden macrophages in a coal miner, without eggshell calcification.',
      rs_sarcoid: 'Sarcoidosis gives bilateral hilar nodes with non-caseating granulomas and high ACE.',
      rs_asbestosis: 'Asbestosis affects the lower lobes with calcified pleural plaques.',
    },
    vs: 'rs_cwp',
  },
  {
    id: 'rs_drug_ild', name: 'Drug-induced pulmonary fibrosis (amiodarone)', chapter: 'restr', tag: 'Bleomycin, busulfan, amiodarone, methotrexate',
    s: 'A 70-year-old man has taken **amiodarone for atrial fibrillation** for 2 years. He now has a dry cough and breathlessness. CT shows **interstitial opacities**, PFTs are **restrictive with a low DLCO**, and he also has **hypothyroidism and blue-grey skin**.',
    w: {
      'amiodarone for atrial fibrillation': 'Amiodarone builds up in lung tissue and causes pneumonitis and fibrosis.',
      'interstitial opacities': 'Inflammation and scarring of the interstitium thicken the alveolar walls.',
      'restrictive with a low DLCO': 'Scarring makes the lungs small and stiff and thickens the barrier to gas exchange.',
      'hypothyroidism and blue-grey skin': 'Amiodarone is rich in iodine (thyroid problems) and deposits in skin, which together point to the drug.',
    },
    x: 'Several drugs cause interstitial lung disease and fibrosis: bleomycin, busulfan, amiodarone and methotrexate. They give a restrictive pattern with low DLCO and a raised A-a gradient. Stopping the drug is the key step.',
    hy: ['Drugs that cause pulmonary fibrosis: bleomycin, busulfan, amiodarone, methotrexate; restrictive PFTs with low DLCO.'],
    lookalikes: {
      rs_ipf: 'Idiopathic pulmonary fibrosis has no drug cause, with clubbing and honeycombing in an older smoker.',
      rs_radiation: 'Radiation pneumonitis follows chest radiotherapy within weeks to months.',
      rs_hp: 'Hypersensitivity pneumonitis follows inhaled bird or mould antigens.',
    },
    vs: 'rs_ipf',
  },
  {
    id: 'rs_radiation', name: 'Radiation-induced lung injury', chapter: 'restr', tag: 'Pneumonitis, then fibrosis',
    s: 'A 58-year-old woman finished **chest radiotherapy for breast cancer 8 weeks ago**. She now has a **dry cough, breathlessness and low-grade fever**. CT shows **opacities with a straight edge that matches the radiation field**, not lung anatomy.',
    w: {
      'chest radiotherapy for breast cancer 8 weeks ago': 'Acute radiation pneumonitis usually develops 3 to 12 weeks after treatment.',
      'dry cough, breathlessness and low-grade fever': 'Radiation releases cytokines such as TNF-alpha, IL-1 and IL-6, which inflame the lung.',
      'opacities with a straight edge that matches the radiation field': 'Only the irradiated tissue is damaged, so the border follows the beam, not lobes or segments.',
    },
    x: 'Radiation-induced lung injury comes from proinflammatory cytokine release (TNF-alpha, IL-1, IL-6). It may cause no symptoms, but dry cough and breathlessness with or without low-grade fever are common. Acute radiation pneumonitis develops 3 to 12 weeks after treatment (an exudative phase), and radiation fibrosis can follow after 6 to 12 months.',
    hy: ['Radiation lung injury: cytokine release (TNF-alpha, IL-1, IL-6); acute pneumonitis 3 to 12 weeks after radiation, fibrosis after 6 to 12 months.'],
    lookalikes: {
      rs_drug_ild: 'Drug-induced fibrosis follows amiodarone, bleomycin, busulfan or methotrexate, without a field-shaped edge.',
      rs_cop: 'Cryptogenic organising pneumonia has no clear cause and patchy opacities that respond to steroids.',
      rs_lobar: 'Lobar pneumonia has high fever and consolidation that follows a lobe.',
    },
    vs: 'rs_drug_ild',
  },
];
