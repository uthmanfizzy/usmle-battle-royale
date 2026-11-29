/**
 * HY Diseases · Respiratory — lung development and the newborn, and the
 * nose, throat and mediastinum. Case format: see hyd/immuno/immunoCases.js.
 * Original wording.
 */
export default [
  // ── Development and the newborn ────────────────────────────────────────
  {
    id: 'rs_nrds', name: 'Neonatal respiratory distress syndrome', chapter: 'neo', tag: 'Surfactant deficiency',
    s: 'A baby born at **29 weeks** by **elective C-section** to a mother with **poorly controlled diabetes** grunts and retracts within an hour. Chest X-ray shows a **diffuse ground-glass pattern** with air bronchograms. Amniotic **lecithin-sphingomyelin ratio was 1.2**.',
    w: {
      '29 weeks': 'Type II pneumocytes start making surfactant around week 20 but only reach mature levels around week 35.',
      'elective C-section': 'Without the stress of labour, less fetal cortisol is released, and cortisol drives surfactant production.',
      'poorly controlled diabetes': 'High maternal glucose makes the fetus produce extra insulin, which holds back surfactant synthesis.',
      'diffuse ground-glass pattern': 'Without surfactant, surface tension collapses the alveoli everywhere, so the lungs look evenly hazy.',
      'lecithin-sphingomyelin ratio was 1.2': 'A ratio below 1.5 predicts that the lungs are not yet making enough surfactant; 2 or more is mature.',
    },
    x: 'In neonatal respiratory distress syndrome, too little surfactant leaves alveolar surface tension high, so alveoli collapse at the end of each breath. Risk factors are prematurity, maternal diabetes (fetal insulin) and C-section (less fetal cortisol). Prevention is maternal glucocorticoids before birth; treatment is exogenous surfactant. Too much supplemental oxygen can cause retinopathy of prematurity, intraventricular haemorrhage and bronchopulmonary dysplasia (RIB).',
    hy: ['NRDS: surfactant deficiency causes alveolar collapse and a ground-glass CXR; risk factors are prematurity, maternal diabetes and C-section; L/S ratio below 1.5 predicts it.', 'Treat with maternal glucocorticoids before birth and surfactant after; oxygen therapy risks Retinopathy, Intraventricular haemorrhage, Bronchopulmonary dysplasia (RIB).'],
    lookalikes: {
      rs_hypoplasia: 'Pulmonary hypoplasia is a small, underdeveloped lung from a diaphragmatic hernia or oligohydramnios.',
      rs_bpd: 'Bronchopulmonary dysplasia is CHRONIC lung damage in a premature baby after weeks of oxygen and ventilation.',
      rs_choanal: 'Choanal atresia blocks the nose, so the baby turns blue while feeding and pinks up when crying.',
    },
    vs: 'rs_bpd',
  },
  {
    id: 'rs_bpd', name: 'Bronchopulmonary dysplasia', chapter: 'neo', tag: 'Chronic lung disease of prematurity',
    s: 'A boy born at 26 weeks was **ventilated with high oxygen for many weeks**. At 36 weeks corrected age he **still needs supplemental oxygen**. Chest X-ray shows **coarse streaky scarring with small cystic areas**. He also has **retinopathy of prematurity**.',
    w: {
      'ventilated with high oxygen for many weeks': 'Oxygen free radicals and the stretch of mechanical ventilation injure the immature lung.',
      'still needs supplemental oxygen': 'Needing oxygen at 36 weeks corrected age defines this chronic lung disease.',
      'coarse streaky scarring with small cystic areas': 'Injury and fibrosis stop the lung forming normal alveoli, leaving fewer, larger airspaces.',
      'retinopathy of prematurity': 'The same high oxygen exposure damages the developing retinal vessels.',
    },
    x: 'Bronchopulmonary dysplasia is chronic lung disease in premature infants who needed oxygen and mechanical ventilation, often for NRDS. Oxygen toxicity and ventilator injury arrest alveolar development and cause fibrosis. It is one of the three classic complications of oxygen therapy in preterm babies (RIB).',
    hy: ['Bronchopulmonary dysplasia is a complication of supplemental oxygen in premature infants, with retinopathy of prematurity and intraventricular haemorrhage (RIB).'],
    lookalikes: {
      rs_nrds: 'NRDS is the ACUTE surfactant deficiency in the first hours of life.',
      rs_hypoplasia: 'Pulmonary hypoplasia is present from birth, from a diaphragmatic hernia or lack of amniotic fluid.',
      rs_bronchogenic: 'A bronchogenic cyst is a single round fluid-filled lesion near the airways.',
    },
    vs: 'rs_nrds',
  },
  {
    id: 'rs_hypoplasia', name: 'Pulmonary hypoplasia', chapter: 'neo', tag: 'Underdeveloped bronchial tree',
    s: 'A newborn is cyanotic at birth with a **scaphoid abdomen** and **bowel sounds in the left chest**. The **heart is pushed to the right**. Despite ventilation, oxygenation stays poor because the **left lung is tiny**.',
    w: {
      'scaphoid abdomen': 'The abdominal organs have moved up into the chest, so the belly looks sunken.',
      'bowel sounds in the left chest': 'A congenital diaphragmatic hernia (usually left-sided) lets bowel enter the thorax.',
      'heart is pushed to the right': 'Bowel in the left chest shifts the mediastinum across.',
      'left lung is tiny': 'Bowel in the chest takes the space the lung needs to grow, so it stays small with few airways and alveoli.',
    },
    x: 'Pulmonary hypoplasia is a poorly developed bronchial tree with too few airways and alveoli. It is associated with congenital diaphragmatic hernia (usually left-sided), which compresses the lung, and with bilateral renal agenesis (Potter sequence), in which oligohydramnios stops the lungs expanding.',
    hy: ['Pulmonary hypoplasia: poorly developed bronchial tree; associated with congenital diaphragmatic hernia (usually left) and bilateral renal agenesis (Potter sequence).'],
    lookalikes: {
      rs_nrds: 'NRDS gives diffuse ground-glass lungs in a premature baby, with a normal diaphragm.',
      rs_bronchogenic: 'A bronchogenic cyst is a discrete round fluid-filled lesion, not a small lung.',
      rs_choanal: 'Choanal atresia is a blocked nose, with normal lungs.',
    },
    vs: 'rs_nrds',
  },
  {
    id: 'rs_bronchogenic', name: 'Bronchogenic cyst', chapter: 'neo', tag: 'Abnormal budding of the foregut',
    s: 'A 9-year-old has had **three pneumonias in the same area** of the right lung. Chest X-ray shows a **discrete, round, sharply defined density** near the carina. It was **filled with fluid on old films but now has an air-fluid level**.',
    w: {
      'three pneumonias in the same area': 'The cyst drains poorly and can press on airways, so infection keeps returning there.',
      'discrete, round, sharply defined density': 'It is a dilated, closed-off piece of bronchus lined with airway epithelium.',
      'filled with fluid on old films but now has an air-fluid level': 'The cyst is fluid-filled until it becomes infected and connects with the airway, when air enters it.',
    },
    x: 'Bronchogenic cysts come from abnormal budding of the foregut and dilation of terminal or large bronchi. On chest X-ray they are round, sharply defined, fluid-filled densities, or air-filled if infected. Most cause no symptoms, but they can drain poorly, compress airways and cause recurrent infections. They are a classic middle mediastinal mass.',
    hy: ['Bronchogenic cysts: abnormal foregut budding; discrete round fluid-filled densities on CXR (air-filled if infected); can cause airway compression and recurrent infections.'],
    lookalikes: {
      rs_abscess: 'A lung abscess has a thick wall and follows aspiration in someone with poor airway protection.',
      rs_hamartoma: 'A pulmonary hamartoma is a solid coin lesion with popcorn calcification.',
      rs_hypoplasia: 'Pulmonary hypoplasia is a small, underdeveloped lung, not a round cyst.',
    },
    vs: 'rs_abscess',
  },
  {
    id: 'rs_choanal', name: 'Choanal atresia', chapter: 'neo', tag: 'Blocked posterior nasal opening (CHARGE)',
    s: 'A newborn **turns blue while feeding** but **pinks up when crying**. A **nasogastric tube cannot be passed** beyond the back of the nose on either side. He also has a **coloboma**, a heart murmur and abnormal ears.',
    w: {
      'turns blue while feeding': 'Newborns breathe through the nose. With the back of the nose blocked, a baby who is sucking cannot breathe.',
      'pinks up when crying': 'Crying opens the mouth, so air finally goes in.',
      'nasogastric tube cannot be passed': 'Bony or membranous tissue closes the posterior nasal opening (choana).',
      'coloboma': 'A coloboma with heart and ear defects points to CHARGE syndrome, which often includes this blockage.',
    },
    x: 'Choanal atresia is a blockage of the posterior nasal opening, often with bony abnormalities of the midface. It is usually one-sided. When bilateral, it is an emergency: the newborn has noisy breathing and cyanosis that worsens with feeding and improves with crying. It is diagnosed when a nasogastric tube will not pass and confirmed by CT. It is part of CHARGE syndrome (Coloboma, Heart defects, Atresia of choanae, Restricted growth, Genitourinary defects, Ear defects).',
    hy: ['Choanal atresia: cyanosis worse with feeding, better with crying; NG tube cannot pass; part of CHARGE (Coloboma, Heart, Atresia choanae, Restricted growth, GU, Ear).'],
    lookalikes: {
      rs_nrds: 'NRDS gives constant grunting and retractions in a premature baby with ground-glass lungs.',
      rs_papilloma: 'Laryngeal papillomatosis causes hoarseness and stridor from growths on the vocal cords.',
      rs_hypoplasia: 'Pulmonary hypoplasia causes cyanosis from birth that crying does not relieve.',
    },
    vs: 'rs_nrds',
  },

  // ── Nose, throat and mediastinum ───────────────────────────────────────
  {
    id: 'rs_sinusitis', name: 'Acute rhinosinusitis', chapter: 'upper', tag: 'Usually viral; maxillary sinus most often',
    s: 'A 30-year-old has had a cold for 12 days, and now has **pain over both cheeks that is worse when bending forward**, thick nasal discharge and fever. CT shows **fluid in the maxillary sinuses**.',
    w: {
      'pain over both cheeks that is worse when bending forward': 'Inflamed, blocked maxillary sinuses fill with fluid, and bending forward raises the pressure in them.',
      'fluid in the maxillary sinuses': 'The maxillary ostia open high on the medial wall, so these sinuses drain against gravity and clog most easily.',
    },
    x: 'Rhinosinusitis is inflammation from blocked sinus drainage into the nasal cavity. The maxillary sinuses are affected most because their openings are high, so they drain against gravity. Most acute cases are viral (rhinovirus), and some develop a bacterial superinfection with nontypeable H influenzae, S pneumoniae or M catarrhalis. Spread can cause orbital cellulitis, cavernous sinus syndrome or meningitis.',
    hy: ['Acute rhinosinusitis: most often viral; bacterial superinfection with nontypeable H influenzae, S pneumoniae, M catarrhalis; maxillary sinuses most commonly affected.'],
    lookalikes: {
      rs_npc: 'Nasopharyngeal carcinoma causes one-sided nasal blockage, nosebleeds and fluid in one ear, with a mass.',
      rs_angiofibroma: 'Nasopharyngeal angiofibroma causes heavy nosebleeds and nasal blockage in an adolescent boy.',
      rs_epistaxis: 'Anterior epistaxis is bleeding from the front of the septum, without facial pain or fever.',
    },
    vs: 'rs_npc',
  },
  {
    id: 'rs_epistaxis', name: 'Anterior epistaxis', chapter: 'upper', tag: 'Kiesselbach plexus',
    s: 'A 7-year-old has **nosebleeds after picking his nose** in the dry winter air. Bleeding is from the **front of the nasal septum** and stops with **pressure on the soft part of the nose**.',
    w: {
      'nosebleeds after picking his nose': 'Trauma and dry air crack the thin mucosa over the vessels at the front of the septum.',
      'front of the nasal septum': 'Kiesselbach plexus is where several arteries meet on the anterior septum, so most nosebleeds start here.',
      'pressure on the soft part of the nose': 'Squeezing the front of the nose presses directly on the anterior plexus.',
    },
    x: 'Most nosebleeds arise from Kiesselbach plexus on the anterior septum, where the superior labial, anterior and posterior ethmoidal, greater palatine and sphenopalatine arteries meet (LEGS). Causes include foreign bodies, trauma, allergic rhinitis and nasal angiofibromas. Life-threatening bleeds are posterior, from the sphenopalatine artery, a branch of the maxillary artery.',
    hy: ['Epistaxis: most common in the anterior segment (Kiesselbach plexus, LEGS: superior Labial, anterior and posterior Ethmoidal, Greater palatine, Sphenopalatine); life-threatening bleeds are posterior (sphenopalatine artery).'],
    lookalikes: {
      rs_angiofibroma: 'Nasopharyngeal angiofibroma bleeds heavily and repeatedly in a teenage boy, with a mass.',
      rs_npc: 'Nasopharyngeal carcinoma causes nosebleeds with one-sided blockage and a middle ear effusion in an adult.',
      rs_sinusitis: 'Rhinosinusitis causes facial pain and purulent discharge, not bleeding.',
    },
    vs: 'rs_angiofibroma',
  },
  {
    id: 'rs_angiofibroma', name: 'Juvenile nasopharyngeal angiofibroma', chapter: 'upper', tag: 'Benign vascular tumour of adolescent boys',
    s: 'A **14-year-old boy** has **repeated, heavy one-sided nosebleeds** and a blocked nose on that side. Endoscopy shows a **smooth, red, very vascular mass in the back of the nose**. Biopsy is avoided because of the bleeding risk.',
    w: {
      '14-year-old boy': 'This tumour occurs almost only in adolescent males and may be hormone sensitive.',
      'repeated, heavy one-sided nosebleeds': 'The tumour is full of blood vessels that bleed easily.',
      'smooth, red, very vascular mass in the back of the nose': 'It grows from the nasopharynx near the sphenopalatine foramen, where it blocks the airway and bleeds.',
    },
    x: 'A nasal (nasopharyngeal) angiofibroma is a benign but locally aggressive vascular tumour that is common in adolescent males. It causes recurrent, heavy one-sided nosebleeds and nasal obstruction. It is one of the listed causes of epistaxis.',
    hy: ['Nasal angiofibromas are benign vascular tumours, common in adolescent males, that cause recurrent epistaxis.'],
    lookalikes: {
      rs_npc: 'Nasopharyngeal carcinoma is malignant, in adults, linked to EBV, with neck nodes.',
      rs_epistaxis: 'Simple anterior epistaxis comes from Kiesselbach plexus and has no mass.',
      rs_papilloma: 'Laryngeal papillomatosis grows on the vocal cords and causes hoarseness.',
    },
    vs: 'rs_npc',
  },
  {
    id: 'rs_npc', name: 'Nasopharyngeal carcinoma', chapter: 'upper', tag: 'EBV-associated',
    s: 'A 45-year-old man from southern China has a **blocked nose on one side**, nosebleeds and **muffled hearing with fluid behind one eardrum**. There is a **hard lymph node** in his neck. Biopsy is positive for **EBV**.',
    w: {
      'blocked nose on one side': 'The tumour grows in the nasopharynx and blocks the back of one nasal passage.',
      'muffled hearing with fluid behind one eardrum': 'The tumour blocks the Eustachian tube opening, so the middle ear cannot drain (otitis media with effusion).',
      'hard lymph node': 'This cancer often spreads early to the neck nodes.',
      'EBV': 'Epstein-Barr virus is the main risk factor for this head and neck cancer.',
    },
    x: 'Nasopharyngeal carcinoma is a squamous cell carcinoma strongly linked to EBV. It may present with one-sided nasal obstruction, discharge and epistaxis. Eustachian tube blockage causes otitis media with effusion and hearing loss. Neck node spread is common.',
    hy: ['Nasopharyngeal carcinoma: EBV-associated; one-sided nasal obstruction, discharge, epistaxis; Eustachian tube blockage gives otitis media with effusion and hearing loss.'],
    lookalikes: {
      rs_hn_scc: 'Oropharyngeal squamous cell carcinoma is linked to HPV-16, tobacco and alcohol, with a throat or tongue-base mass.',
      rs_angiofibroma: 'Nasopharyngeal angiofibroma is benign and occurs in adolescent boys.',
      rs_sinusitis: 'Rhinosinusitis causes facial pain and purulent discharge after a cold, without a mass or nodes.',
    },
    vs: 'rs_hn_scc',
  },
  {
    id: 'rs_hn_scc', name: 'Oropharyngeal squamous cell carcinoma', chapter: 'upper', tag: 'Head and neck cancer, HPV-16',
    s: 'A 52-year-old non-smoking man has a **painless, enlarging lump in the neck** and a sore throat for 2 months. Exam shows a mass at the **base of the tongue and tonsil**. Biopsy is **p16 positive**. He reports many oral sex partners.',
    w: {
      'painless, enlarging lump in the neck': 'Spread to the cervical lymph nodes is often the first sign of this cancer.',
      'base of the tongue and tonsil': 'These lymphoid areas of the oropharynx are where HPV-driven tumours grow.',
      'p16 positive': 'The HPV E7 protein inactivates Rb, so the cell overexpresses p16, a marker of HPV-driven cancer.',
    },
    x: 'Most head and neck cancers are squamous cell carcinomas. Risk factors are tobacco, alcohol, HPV-16 (oropharyngeal) and EBV (nasopharyngeal). Carcinogens can damage a wide mucosal area, so multiple separate tumours can develop (field cancerisation). HPV-positive oropharyngeal cancer often affects younger non-smokers and has a better prognosis.',
    hy: ['Head and neck cancer is mostly squamous cell carcinoma: tobacco, alcohol, HPV-16 (oropharyngeal), EBV (nasopharyngeal); field cancerisation leads to multiple tumours.'],
    lookalikes: {
      rs_npc: 'Nasopharyngeal carcinoma is EBV-linked and causes nasal blockage and a middle ear effusion.',
      rs_papilloma: 'Laryngeal papillomatosis is BENIGN, caused by HPV-6 and HPV-11, often in children.',
      rs_ant_mediastinal: 'An anterior mediastinal mass sits in the chest, not the neck or throat.',
    },
    vs: 'rs_npc',
  },
  {
    id: 'rs_papilloma', name: 'Laryngeal papillomatosis', chapter: 'upper', tag: 'Recurrent respiratory papillomatosis, HPV-6/11',
    s: 'A 4-year-old has **a hoarse voice for months** and now noisy breathing. Laryngoscopy shows **wart-like growths on the true vocal cords**. His mother had **genital warts during pregnancy**. The growths come back after each removal.',
    w: {
      'a hoarse voice for months': 'Growths on the vocal cords stop them vibrating and closing properly.',
      'wart-like growths on the true vocal cords': 'HPV infects stratified squamous epithelium, such as that covering the true cords, and makes papillomas.',
      'genital warts during pregnancy': 'HPV-6 and HPV-11 cause genital warts and can pass to the baby during delivery.',
    },
    x: 'Laryngeal papillomatosis (recurrent respiratory papillomatosis) is a benign tumour of stratified squamous epithelium, typically on the true vocal cords. It is most common in children and is linked to HPV-6 and HPV-11, possibly passed from mother to baby during birth. Lesions at the glottis cause hoarseness and tend to recur.',
    hy: ['Laryngeal papillomatosis: benign, HPV-6 and HPV-11, on the true vocal cords, often in children (vertical transmission); causes hoarseness.'],
    lookalikes: {
      rs_hn_scc: 'Head and neck squamous cell carcinoma is malignant, linked to HPV-16, tobacco and alcohol, in adults.',
      rs_choanal: 'Choanal atresia blocks the nose from birth, with no hoarseness.',
      rs_angiofibroma: 'Nasopharyngeal angiofibroma bleeds from the back of the nose in a teenage boy.',
    },
    vs: 'rs_hn_scc',
  },
  {
    id: 'rs_ant_mediastinal', name: 'Anterior mediastinal mass (thymoma)', chapter: 'upper', tag: 'The 4 Ts',
    s: 'A 50-year-old woman has **drooping eyelids and double vision that get worse through the day**. CT shows a **well-defined mass in front of the heart**, behind the sternum. Acetylcholine receptor antibodies are positive.',
    w: {
      'drooping eyelids and double vision that get worse through the day': 'This is myasthenia gravis, which is strongly linked to tumours of the thymus.',
      'well-defined mass in front of the heart': 'The thymus sits in the anterior mediastinum, so its tumours appear here.',
    },
    x: 'The anterior mediastinum holds the thymus. The classic anterior mediastinal masses are the 4 Ts: thyroid (substernal goitre), thymic neoplasm, teratoma and "terrible" lymphoma. A thymoma is often linked to myasthenia gravis. Middle mediastinal masses include metastases, hiatal hernia and bronchogenic cysts; posterior masses include oesophageal cancer and neurogenic tumours.',
    hy: ['Anterior mediastinal masses (4 Ts): Thyroid, Thymic neoplasm, Teratoma, Terrible lymphoma; middle: metastases, hiatal hernia, bronchogenic cyst; posterior: oesophageal cancer, neurogenic tumour.'],
    lookalikes: {
      rs_bronchogenic: 'A bronchogenic cyst is a fluid-filled MIDDLE mediastinal mass near the carina.',
      rs_svc: 'SVC syndrome is facial swelling and distended neck veins from a mass or thrombus blocking the SVC.',
      rs_mediastinitis: 'Mediastinitis is infection, with fever and chest pain after surgery or oesophageal rupture.',
    },
    vs: 'rs_bronchogenic',
  },
  {
    id: 'rs_mediastinitis', name: 'Acute mediastinitis', chapter: 'upper', tag: 'Post-surgery or oesophageal perforation',
    s: 'Eight days after **cardiac surgery through the sternum**, a 64-year-old man has **fever, chest pain and a high white count**. **Cloudy fluid drains from the sternal wound**, and CT shows fluid and gas around the mediastinal structures.',
    w: {
      'cardiac surgery through the sternum': 'Infection after a median sternotomy (usually within 14 days) is the most common cause.',
      'fever, chest pain and a high white count': 'Infection of the mediastinal tissues causes a systemic inflammatory response.',
      'Cloudy fluid drains from the sternal wound': 'Pus from the infected mediastinum tracks out through the incision.',
    },
    x: 'Mediastinitis is inflammation of the mediastinal tissues. It most often follows cardiothoracic surgery (within 14 days), oesophageal perforation (for example from repeated vomiting) or spread of a dental or retropharyngeal infection. It causes fever, tachycardia, leukocytosis, chest pain and sternal wound drainage. Chronic (fibrosing) mediastinitis is different: overgrowth of connective tissue, often due to Histoplasma.',
    hy: ['Mediastinitis: after cardiothoracic surgery (within 14 days), oesophageal perforation or spread of neck infection; fever, chest pain, sternal wound drainage; chronic fibrosing form linked to Histoplasma.'],
    lookalikes: {
      rs_pneumomediastinum: 'Pneumomediastinum is air without infection, with a crunching sound over the heart.',
      rs_ant_mediastinal: 'An anterior mediastinal mass is a tumour, without fever or wound drainage.',
      rs_pe: 'Pulmonary embolism causes sudden breathlessness and pleuritic pain after surgery, without fever or pus.',
    },
    vs: 'rs_pneumomediastinum',
  },
  {
    id: 'rs_pneumomediastinum', name: 'Pneumomediastinum', chapter: 'upper', tag: 'Air in the mediastinum',
    s: 'A 19-year-old has **sudden chest pain and a change in his voice** after a coughing fit. His neck **crackles under the fingers**, and there is a **crunching sound with each heartbeat**. Chest X-ray shows a thin line of air around the heart.',
    w: {
      'sudden chest pain and a change in his voice': 'Air tracks up from the mediastinum into the neck tissues around the larynx.',
      'crackles under the fingers': 'Air in the soft tissues of the neck (subcutaneous emphysema) feels like crackling.',
      'crunching sound with each heartbeat': 'Hamman sign: air in the mediastinum is squeezed with each heartbeat.',
    },
    x: 'Pneumomediastinum is air in the mediastinum. It can be spontaneous, from a ruptured bleb, or secondary to trauma, procedures or Boerhaave syndrome. Air from ruptured alveoli tracks into the mediastinum along the airway and vessel sheaths. It causes chest pain, breathlessness, voice change, subcutaneous emphysema and a positive Hamman sign.',
    hy: ['Pneumomediastinum: spontaneous (ruptured bleb) or secondary (trauma, iatrogenic, Boerhaave); chest pain, voice change, subcutaneous emphysema and Hamman sign (crepitus on cardiac auscultation).'],
    lookalikes: {
      rs_spont_ptx: 'A spontaneous pneumothorax collapses one lung, with absent breath sounds on that side.',
      rs_mediastinitis: 'Mediastinitis is infection, with fever and pus after surgery or oesophageal rupture.',
      rs_tension_ptx: 'A tension pneumothorax shifts the trachea and causes shock.',
    },
    vs: 'rs_spont_ptx',
  },
];
