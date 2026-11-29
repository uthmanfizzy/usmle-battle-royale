/**
 * HY Diseases · Respiratory — lung tumours and their local complications.
 * Case format: see hyd/immuno/immunoCases.js. Original wording.
 */
export default [
  {
    id: 'rs_sclc', name: 'Small cell lung carcinoma', chapter: 'lungca', tag: 'Central, neuroendocrine (Kulchitsky cells)',
    s: 'A 63-year-old heavy smoker has a **central hilar mass**. He is confused, with **serum sodium of 118** and concentrated urine. He also has **proximal leg weakness that improves after repeated effort**. Biopsy shows **small dark blue cells, chromogranin A and synaptophysin positive**.',
    w: {
      'central hilar mass': 'Squamous and small cell carcinomas are sentral (central) and strongly linked to smoking.',
      'serum sodium of 118': 'The tumour makes ADH ectopically, causing SIADH.',
      'proximal leg weakness that improves after repeated effort': 'Lambert-Eaton syndrome: antibodies against presynaptic calcium channels; repeated effort releases more acetylcholine.',
      'small dark blue cells, chromogranin A and synaptophysin positive': 'Undifferentiated neuroendocrine (Kulchitsky) cells with neuroendocrine markers.',
    },
    x: 'Small cell (oat cell) carcinoma is a central, undifferentiated and very aggressive neuroendocrine tumour of smokers. It causes neurological paraneoplastic syndromes (Lambert-Eaton, encephalitis, subacute cerebellar degeneration) and endocrine ones (Cushing syndrome from ACTH, SIADH). myc amplification is common. Histology shows small dark blue Kulchitsky cells, positive for chromogranin A, neuron-specific enolase and synaptophysin. It is treated with chemotherapy with or without radiation, not surgery.',
    hy: ['Small cell carcinoma: central, smoking, very aggressive; Kulchitsky cells (chromogranin A, NSE, synaptophysin); paraneoplastic ACTH, SIADH, Lambert-Eaton; myc amplification; chemotherapy, not surgery.'],
    lookalikes: {
      rs_squamous: 'Squamous cell carcinoma is also central in smokers, but causes HIGH calcium (PTHrP) and shows keratin pearls.',
      rs_carcinoid: 'A bronchial carcinoid is a slow, low-grade neuroendocrine tumour with an excellent prognosis.',
      rs_large: 'Large cell carcinoma is peripheral, with giant pleomorphic cells and sometimes hCG.',
    },
    vs: 'rs_squamous',
  },
  {
    id: 'rs_squamous', name: 'Squamous cell carcinoma of the lung', chapter: 'lungca', tag: 'Central; PTHrP; cavitation',
    s: 'A 66-year-old man who has **smoked for 50 years** has haemoptysis. CT shows a **central hilar mass that has cavitated**. He is confused and constipated, with **calcium of 13.6 and low PTH**. Biopsy shows **keratin pearls and intercellular bridges**.',
    w: {
      'smoked for 50 years': 'This cancer is very strongly linked to cigarettes.',
      'central hilar mass that has cavitated': 'It arises from a central bronchus and its centre can die and hollow out.',
      'calcium of 13.6 and low PTH': 'The tumour makes PTHrP, which raises calcium and switches off the body\'s own PTH.',
      'keratin pearls and intercellular bridges': 'Squamous cells make keratin and are joined by desmosomes.',
    },
    x: 'Squamous cell carcinoma of the lung is a central (hilar) tumour that arises from a bronchus. It is strongly linked to cigarettes, can cavitate, and causes hypercalcaemia by producing PTHrP. Histology shows keratin pearls and intercellular bridges (desmosomes).',
    hy: ['Squamous cell lung carcinoma: Central, Cavitation, Cigarettes, hyperCalcaemia (PTHrP); keratin pearls and intercellular bridges.'],
    lookalikes: {
      rs_sclc: 'Small cell carcinoma is central too, but causes SIADH, Cushing and Lambert-Eaton, with small blue cells.',
      rs_adeno: 'Adenocarcinoma is PERIPHERAL, often in non-smokers and women, with mucin-positive glands.',
      rs_abscess: 'A lung abscess is a cavity from infection, with fever and foul sputum.',
    },
    vs: 'rs_sclc',
  },
  {
    id: 'rs_adeno', name: 'Adenocarcinoma of the lung', chapter: 'lungca', tag: 'Most common; peripheral; EGFR, ALK, KRAS',
    s: 'A 52-year-old woman who **has never smoked** has a cough. CT shows a **peripheral nodule** in the left upper lobe. She has **clubbing with painful, swollen wrists and ankles**. Biopsy shows **mucin-producing glands**, and the tumour has an **EGFR mutation**.',
    w: {
      'has never smoked': 'This is the most common lung cancer in people who do not smoke and is more common in women.',
      'peripheral nodule': 'It arises from glandular cells in the periphery of the lung.',
      'clubbing with painful, swollen wrists and ankles': 'Hypertrophic osteoarthropathy is linked to this cancer: clubbing plus new bone along the long bones.',
      'mucin-producing glands': 'The tumour forms glands that stain positive for mucin.',
      'EGFR mutation': 'Activating mutations in EGFR, ALK and KRAS drive this cancer and guide targeted treatment.',
    },
    x: 'Adenocarcinoma is the most common primary lung cancer and the most common type in non-smokers; it is more common in women. It is peripheral and forms mucin-positive glands. Activating mutations include KRAS, EGFR and ALK. It is linked to hypertrophic osteoarthropathy (clubbing).',
    hy: ['Lung adenocarcinoma: most common primary lung cancer, most common in non-smokers and women; peripheral; mucin-positive glands; KRAS, EGFR, ALK; hypertrophic osteoarthropathy.'],
    lookalikes: {
      rs_ais: 'Adenocarcinoma in situ grows along alveolar walls and looks like a hazy pneumonia on X-ray.',
      rs_squamous: 'Squamous cell carcinoma is CENTRAL in a heavy smoker, with high calcium and keratin pearls.',
      rs_hamartoma: 'A hamartoma is a benign coin lesion with popcorn calcification.',
    },
    vs: 'rs_ais',
  },
  {
    id: 'rs_ais', name: 'Adenocarcinoma in situ (bronchioloalveolar)', chapter: 'lungca', tag: 'Lepidic growth',
    s: 'A 60-year-old woman has a cough and **large amounts of watery sputum**. CT shows a **hazy ground-glass area that looks like pneumonia** but **has not cleared after 3 months and two courses of antibiotics**. Biopsy shows **tall columnar cells growing along intact alveolar walls**.',
    w: {
      'large amounts of watery sputum': 'The tumour cells make mucus that fills the airspaces.',
      'hazy ground-glass area that looks like pneumonia': 'Cells line the alveolar walls without destroying them, so the lung looks hazy rather than solid.',
      'has not cleared after 3 months and two courses of antibiotics': 'A "pneumonia" that will not resolve should raise suspicion of this tumour.',
      'tall columnar cells growing along intact alveolar walls': 'The cells creep along the alveolar septa (lepidic growth) like a lining, making the walls look thickened.',
    },
    x: 'Adenocarcinoma in situ (the bronchioloalveolar subtype) grows along the alveolar septa, so the walls look thickened, with tall columnar cells containing mucus. CXR often shows hazy infiltrates that look like pneumonia. It has a better prognosis than invasive adenocarcinoma.',
    hy: ['Adenocarcinoma in situ (bronchioloalveolar): grows along alveolar septa; hazy infiltrates like pneumonia on CXR; better prognosis.'],
    lookalikes: {
      rs_adeno: 'Invasive adenocarcinoma is a solid peripheral mass that destroys lung architecture.',
      rs_lobar: 'Lobar pneumonia comes on suddenly with fever and clears with antibiotics.',
      rs_cop: 'Cryptogenic organising pneumonia improves quickly with steroids and shows granulation plugs.',
    },
    vs: 'rs_adeno',
  },
  {
    id: 'rs_large', name: 'Large cell carcinoma of the lung', chapter: 'lungca', tag: 'Undifferentiated; hCG',
    s: 'A 58-year-old smoker has a **large peripheral lung mass** and has noticed **tender enlargement of both breasts**. **Serum beta-hCG is raised**. Biopsy shows **sheets of large, pleomorphic, giant cells** with no glands, keratin or neuroendocrine features.',
    w: {
      'large peripheral lung mass': 'It arises in the periphery and grows quickly.',
      'tender enlargement of both breasts': 'The tumour can secrete hCG, which causes gynaecomastia (enlarged breasts for large cell).',
      'Serum beta-hCG is raised': 'Ectopic hCG production by the tumour.',
      'sheets of large, pleomorphic, giant cells': 'The tumour is so undifferentiated that it shows no squamous, glandular or neuroendocrine features.',
    },
    x: 'Large cell carcinoma is a highly anaplastic, undifferentiated peripheral lung tumour strongly linked to smoking. It may produce hCG, causing gynaecomastia. Histology shows pleomorphic giant cells. It responds poorly to chemotherapy, is removed surgically and has a poor prognosis.',
    hy: ['Large cell carcinoma: peripheral, undifferentiated, smoking; pleomorphic giant cells; may secrete hCG (gynaecomastia); poor prognosis, removed surgically.'],
    lookalikes: {
      rs_adeno: 'Adenocarcinoma is peripheral too, but forms mucin-positive glands.',
      rs_sclc: 'Small cell carcinoma is CENTRAL with small blue neuroendocrine cells.',
      rs_squamous: 'Squamous cell carcinoma is central with keratin pearls and PTHrP.',
    },
    vs: 'rs_adeno',
  },
  {
    id: 'rs_carcinoid', name: 'Bronchial carcinoid tumor', chapter: 'lungca', tag: 'Low-grade neuroendocrine',
    s: 'A 35-year-old non-smoker has **recurrent pneumonia in the same lobe** and **wheeze on one side**. Bronchoscopy shows a **smooth, polypoid mass in a main bronchus**. Biopsy shows **nests of uniform neuroendocrine cells, chromogranin A positive**. Metastases are rare.',
    w: {
      'recurrent pneumonia in the same lobe': 'The tumour grows into the bronchus and blocks drainage of the lung beyond it.',
      'wheeze on one side': 'A mass in one airway causes a fixed, localised wheeze (mass effect).',
      'smooth, polypoid mass in a main bronchus': 'It grows as a slow polyp covered by intact lining.',
      'nests of uniform neuroendocrine cells, chromogranin A positive': 'Well-differentiated neuroendocrine cells in nests, unlike the sheets of small cells in small cell cancer.',
    },
    x: 'Bronchial carcinoid tumours are low-grade neuroendocrine tumours that can be central or peripheral. Symptoms come from mass effect (wheeze, obstruction) or, rarely, carcinoid syndrome (flushing, diarrhoea). Metastasis is rare, and the prognosis is excellent. Histology shows nests of neuroendocrine cells, chromogranin A positive.',
    hy: ['Bronchial carcinoid: excellent prognosis, rare metastasis; symptoms from mass effect (wheeze) or carcinoid syndrome (flushing, diarrhoea); nests of neuroendocrine cells, chromogranin A positive.'],
    lookalikes: {
      rs_sclc: 'Small cell carcinoma is a highly aggressive neuroendocrine tumour in a heavy smoker.',
      rs_hamartoma: 'A hamartoma is a benign peripheral coin lesion with popcorn calcification.',
      rs_asthma: 'Asthma causes wheeze on BOTH sides that comes and goes.',
    },
    vs: 'rs_sclc',
  },
  {
    id: 'rs_hamartoma', name: 'Pulmonary hamartoma', chapter: 'lungca', tag: 'Benign coin lesion',
    s: 'A routine chest X-ray in a healthy 45-year-old shows a **2 cm well-circumscribed coin lesion** in the periphery of the right lung. CT shows **popcorn-like calcification and fat** within it. It has **not changed in size over 3 years**.',
    w: {
      '2 cm well-circumscribed coin lesion': 'It is a benign mass with smooth margins, found by chance.',
      'popcorn-like calcification and fat': 'It is a disorganised mix of mature cartilage, fat and connective tissue native to the lung.',
      'not changed in size over 3 years': 'A lesion that has not grown for years is very unlikely to be malignant.',
    },
    x: 'Pulmonary hamartomas are benign masses of normal lung tissue (mostly cartilage, with fat and connective tissue) in a disorganised arrangement. They are usually found incidentally on imaging as well-circumscribed peripheral coin lesions, often with popcorn calcification.',
    hy: ['Pulmonary hamartoma: benign, found incidentally as a well-circumscribed coin lesion (popcorn calcification of cartilage).'],
    lookalikes: {
      rs_adeno: 'Adenocarcinoma is a growing peripheral mass with irregular edges.',
      rs_bronchogenic: 'A bronchogenic cyst is fluid-filled and lies near the carina.',
      rs_carcinoid: 'A carcinoid is a polypoid mass inside a bronchus that causes obstruction.',
    },
    vs: 'rs_adeno',
  },
  {
    id: 'rs_pancoast', name: 'Pancoast tumor', chapter: 'lungca', tag: 'Superior sulcus tumour',
    s: 'A 62-year-old smoker has **shoulder pain running down the inner arm with wasting of the small hand muscles**. On the same side he has **a drooping eyelid, a small pupil and no sweating**, and a **hoarse voice**. MRI shows a mass at the **apex of the lung**.',
    w: {
      'shoulder pain running down the inner arm with wasting of the small hand muscles': 'The tumour invades the lower brachial plexus (C8-T1).',
      'a drooping eyelid, a small pupil and no sweating': 'Horner syndrome: the tumour damages the stellate (sympathetic) ganglion.',
      'hoarse voice': 'The recurrent laryngeal nerve is compressed, paralysing a vocal cord.',
      'apex of the lung': 'The superior sulcus at the top of the lung lies right next to these nerves and vessels.',
    },
    x: 'A Pancoast (superior sulcus) tumour is a carcinoma, usually non-small cell, at the lung apex. It invades local structures: recurrent laryngeal nerve (hoarseness), stellate ganglion (Horner syndrome: ptosis, miosis, anhidrosis), SVC (SVC syndrome), brachiocephalic vein, brachial plexus (shoulder pain and hand weakness) and phrenic nerve (raised hemidiaphragm).',
    hy: ['Pancoast tumour: apical lung carcinoma compressing the recurrent laryngeal nerve, stellate ganglion (Horner), SVC, brachial plexus and phrenic nerve.'],
    lookalikes: {
      rs_svc: 'SVC syndrome is facial and arm swelling with distended veins, without Horner or hand wasting.',
      rs_sclc: 'Small cell carcinoma is central and presents with paraneoplastic syndromes.',
      rs_mesothelioma: 'Mesothelioma encases the whole lung in thick pleura with a bloody effusion.',
    },
    vs: 'rs_svc',
  },
  {
    id: 'rs_svc', name: 'Superior vena cava syndrome', chapter: 'lungca', tag: 'Medical emergency',
    s: 'A 60-year-old with a **mediastinal mass** has **a swollen, red face that blanches with pressure**, **distended neck veins and swollen arms**, and headaches that get worse when he bends over.',
    w: {
      'mediastinal mass': 'Malignancy (mediastinal mass, Pancoast tumour) and clots from indwelling catheters are the usual causes.',
      'a swollen, red face that blanches with pressure': 'Blood cannot drain from the head, giving facial plethora.',
      'distended neck veins and swollen arms': 'Blood backs up in all the veins that drain into the SVC: head, neck and upper limbs.',
    },
    x: 'Superior vena cava syndrome is obstruction of the SVC, usually by malignancy (mediastinal mass, Pancoast tumour) or thrombosis from indwelling catheters. It impairs drainage from the head (facial plethora), neck (jugular venous distension, laryngeal oedema) and arms (oedema). Severe obstruction can raise intracranial pressure, causing headache and dizziness. It is a medical emergency.',
    hy: ['SVC syndrome: facial plethora (blanches), JVD, upper limb oedema; caused by malignancy (mediastinal mass, Pancoast) or catheter thrombosis; can raise intracranial pressure; an emergency.'],
    lookalikes: {
      rs_pancoast: 'A Pancoast tumour causes Horner syndrome and shoulder pain from the lung apex.',
      rs_tension_ptx: 'A tension pneumothorax also distends neck veins, but with hypotension and a shifted trachea.',
      rs_ant_mediastinal: 'An anterior mediastinal mass is a possible CAUSE, often found incidentally or with myasthenia.',
    },
    vs: 'rs_pancoast',
  },
];
