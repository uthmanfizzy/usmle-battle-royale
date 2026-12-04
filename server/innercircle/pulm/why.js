'use strict';

// Why each option is wrong, shown when an option is opened after answering
// (and under a wrong pick in "Keep trying" mode). ==Term== marks a key term.
// Keyed by question id, then by the wrong option's exact text (see index.js).
// Edit freely, then run check.js.

module.exports = {
  'ic_pulm-5177c09ae2': {
    "Type 1 pneumocyte":
      "==Type 1 pneumocytes== line most of the alveolar surface for gas exchange. They do not make or clear surfactant.",
    "Type 2 pneumocyte":
      "==Type 2 pneumocytes== make surfactant, but the disease here is a failure to clear it. Macrophages need GM-CSF signaling to break surfactant down.",
    "Club cell":
      "==Club cells== in the bronchioles secrete protective proteins and detoxify inhaled substances. They do not clear alveolar surfactant.",
    "Goblet cell":
      "==Goblet cells== secrete mucus in the larger airways. PAS-positive milky lavage is surfactant protein, not mucus.",
  },
  'ic_pulm-d45c39a0c9': {
    "Dead-space ventilation":
      "==Dead-space ventilation== means ventilated alveoli without blood flow, as in PE. It mainly raises CO2, and oxygen improves hypoxemia.",
    "Hypoventilation":
      "==Hypoventilation== causes hypoxemia with high CO2 and a normal A-a gradient. It corrects readily with oxygen.",
    "Low inspired oxygen":
      "==Low inspired oxygen== occurs at altitude. It has a normal A-a gradient and corrects with oxygen.",
    "Diffusion limitation":
      "==Diffusion limitation== is seen in fibrosis and mostly with exercise. It improves with supplemental oxygen.",
  },
  'ic_pulm-c1ab919dfc': {
    "Right-to-left shunt":
      "==Right-to-left shunt== raises the A-a gradient and does not correct with oxygen. Her A-a gradient is normal.",
    "Diffusion limitation":
      "==Diffusion limitation== raises the A-a gradient, as in fibrosis. It does not raise PaCO2 this much.",
    "Dead-space ventilation":
      "==Dead-space ventilation== raises the A-a gradient, as in pulmonary embolism. Slow breathing from opioids is hypoventilation.",
    "Low inspired oxygen":
      "==Low inspired oxygen== occurs at altitude, where PaCO2 is low from compensatory breathing. Her PaCO2 is high.",
  },
  'ic_pulm-ac0e6d0ed3': {
    "Increase the FiO2 to 100%":
      "==FiO2 100%== may raise saturation briefly but risks oxygen toxicity and absorption atelectasis. PEEP recruits collapsed alveoli instead.",
    "Increase the respiratory rate":
      "==A higher respiratory rate== removes more CO2 but does little for oxygenation.",
    "Increase the tidal volume to 12 mL/kg":
      "==Tidal volume of 12 mL/kg== causes volutrauma and worsens lung injury. Lung-protective ventilation uses 6 mL/kg.",
    "Decrease the inspiratory flow":
      "==Lower inspiratory flow== changes airway pressures and comfort, not oxygenation.",
  },
  'ic_pulm-691a4872ed': {
    "Increase the PEEP":
      "==More PEEP== improves oxygenation by recruiting alveoli. Her problem is CO2 retention, which needs more minute ventilation.",
    "Increase the FiO2":
      "==More FiO2== raises oxygen, which is already good. It does not remove CO2.",
    "Increase tidal volume to 900 mL":
      "==Tidal volume of 900 mL== (about 13 mL/kg) causes barotrauma and volutrauma. Rate is raised instead.",
    "Start IV sodium bicarbonate":
      "==IV bicarbonate== masks a respiratory acidosis without fixing it and adds CO2 load. Ventilation should be adjusted first.",
  },
  'ic_pulm-ec88dbc6ac': {
    "Right mainstem intubation":
      "==Right mainstem intubation== reduces left breath sounds but does not shift the trachea away or cause sudden shock.",
    "Mucus plugging of the left main bronchus":
      "==Mucus plugging of the left bronchus== causes left lung collapse with the trachea pulled toward the left, not pushed right.",
    "Pulmonary embolism":
      "==Pulmonary embolism== causes hypotension and hypoxia but leaves breath sounds and tracheal position normal.",
    "Oxygen toxicity":
      "==Oxygen toxicity== develops over days with high FiO2. It does not cause sudden shock with tracheal shift.",
  },
  'ic_pulm-75941b279b': {
    "Cardiac arrest during ambulance transport":
      "==Cardiac arrest== needs intubation and CPR. BiPAP needs a breathing, cooperative patient.",
    "Upper GI bleed with hematemesis":
      "==Upper GI bleed with hematemesis== risks aspiration under a mask. BiPAP is contraindicated with vomiting or bleeding.",
    "Glasgow Coma Score of 7":
      "==GCS of 7== cannot protect the airway. These patients need intubation.",
    "Recent esophageal anastomosis":
      "==A recent esophageal anastomosis== can be disrupted by air forced into the esophagus. It is a contraindication.",
  },
  'ic_pulm-23d5e14f63': {
    "Increased left ventricular afterload":
      "==Increased LV afterload== is the opposite effect. Positive pressure lowers LV afterload, which helps heart failure.",
    "Coronary artery spasm":
      "==Coronary spasm== is not caused by intubation and would not explain arrest in a bleeding patient.",
    "Air embolism to the brain":
      "==Cerebral air embolism== follows lung injury or central line misuse. It is not the typical cause of post-intubation arrest.",
    "Vagal reflex from intubation":
      "==A vagal reflex== can cause bradycardia, mainly in children. In hemorrhagic shock, raised chest pressure cuts venous return.",
  },
  'ic_pulm-f446f66743': {
    "It raises LV preload and contractility":
      "==Raising LV preload== is the opposite. Positive pressure reduces venous return, which helps a congested heart.",
    "It raises RV preload":
      "==Raising RV preload== is wrong; positive pressure lowers venous return to the right heart.",
    "It dilates the coronary arteries":
      "==Coronary dilation== is not a mechanism of CPAP.",
    "It slows the heart rate directly":
      "==Directly slowing the heart== is not a CPAP effect. Any slowing reflects better oxygenation and less work.",
  },
  'ic_pulm-9ee8b18da6': {
    "Esophageal intubation":
      "==Esophageal intubation== gives no breath sounds over either lung and gurgling over the stomach, with no end-tidal CO2.",
    "Left tension pneumothorax":
      "==Left tension pneumothorax== causes shock and tracheal shift to the right. Quiet left sounds right after intubation suggest the tube went too far.",
    "Left lower lobe pneumonia":
      "==Left lower lobe pneumonia== does not appear suddenly after intubation.",
    "Overinflated tube cuff pressing on the trachea":
      "==An overinflated cuff== can damage the trachea over time but does not cause one-sided breath sounds.",
  },
  'ic_pulm-eb33a4b3ba': {
    "Extubate now":
      "==Extubating now== would likely fail. A rapid shallow breathing index of 160 (40/0.25) is well above 105.",
    "Perform a tracheostomy today":
      "==Tracheostomy today== is premature after 4 days. It is considered after about 10-14 days of ventilation.",
    "Increase sedation and recheck tomorrow":
      "==More sedation== delays weaning. She is alert; she simply is not strong enough yet.",
    "Extubate to room air":
      "==Extubation to room air== ignores both her failed trial and her oxygen need.",
  },
  'ic_pulm-002dafd0b8': {
    "To lower the risk of pneumothorax":
      "==Lower pneumothorax risk== is not a reason for tracheostomy. Pneumothorax relates to airway pressure.",
    "To allow higher PEEP":
      "==Allowing higher PEEP== is not a reason. PEEP can be set with either tube.",
    "Because oral tubes cannot be suctioned properly":
      "==Poor suctioning through oral tubes== is not the main reason. The tube's pressure on the larynx causes stenosis and injury over time.",
    "To prevent oxygen toxicity":
      "==Preventing oxygen toxicity== is not related to the airway type.",
  },
  'ic_pulm-01150d967a': {
    "Asthma":
      "==Asthma== usually improves with bronchodilator and has a normal or high DLCO.",
    "Chronic bronchitis":
      "==Chronic bronchitis== is obstructive but has a normal DLCO, because alveoli are preserved.",
    "Idiopathic pulmonary fibrosis":
      "==Idiopathic pulmonary fibrosis== is restrictive, with a normal or high FEV1/FVC and low TLC.",
    "Kyphoscoliosis":
      "==Kyphoscoliosis== causes restriction with low TLC and a normal DLCO.",
  },
  'ic_pulm-c44e21f37b': {
    "Asthma":
      "==Asthma== causes obstruction on spirometry and a normal or high DLCO.",
    "Chronic bronchitis":
      "==Chronic bronchitis== causes obstruction on spirometry with a normal DLCO.",
    "Myasthenia gravis":
      "==Myasthenia gravis== causes restriction from muscle weakness with a normal DLCO.",
    "Morbid obesity":
      "==Morbid obesity== reduces lung volumes and can raise DLCO slightly. Isolated low DLCO suggests pulmonary vascular disease.",
  },
  'ic_pulm-3353fc0431': {
    "Airway narrowing traps gas":
      "==Airway narrowing== is obstruction, which does not raise DLCO.",
    "Weak respiratory muscles":
      "==Weak respiratory muscles== reduce lung volumes with a normal DLCO.",
    "Fibrosis thickens the alveolar-capillary membrane":
      "==Fibrosis== thickens the membrane and lowers DLCO.",
    "Loss of the capillary bed":
      "==Loss of the capillary bed== lowers DLCO, as in emphysema or pulmonary hypertension.",
  },
  'ic_pulm-7f38f9245c': {
    "Large pleural effusion on the right":
      "==A large right effusion== causes dullness and low fremitus but pushes the trachea away, to the left.",
    "Tension pneumothorax":
      "==Tension pneumothorax== causes hyperresonance and pushes the trachea away.",
    "Lobar pneumonia":
      "==Lobar pneumonia== causes dullness with increased fremitus and no tracheal shift.",
    "Emphysema":
      "==Emphysema== causes hyperresonance on both sides with no shift.",
  },
  'ic_pulm-107b1bc946': {
    "Pulse oximetry":
      "==Pulse oximetry== stays normal until late in neuromuscular failure. Falling vital capacity warns earlier.",
    "Peak expiratory flow every 4 hours":
      "==Peak expiratory flow== is effort-dependent and tracks airway obstruction, not respiratory muscle strength.",
    "Chest x-ray":
      "==A chest x-ray== shows aspiration or atelectasis but not muscle strength.",
    "Arterial PaO2":
      "==PaO2== falls late. An FVC under about 20 mL/kg signals impending failure.",
  },
  'ic_pulm-9d0946c590': {
    "Bronchospasm":
      "==Bronchospasm== gives a shark-fin capnogram, not a flat line.",
    "Hyperventilation":
      "==Hyperventilation== lowers end-tidal CO2 but does not abolish it.",
    "Tube advanced into the right mainstem bronchus":
      "==Right mainstem intubation== still gives a CO2 trace, as one lung is ventilated.",
    "Pulmonary embolism":
      "==Pulmonary embolism== lowers end-tidal CO2 but does not make it flat with a pulse present.",
  },
  'ic_pulm-bb6d0e3c74': {
    "Esophageal intubation":
      "==Esophageal intubation== gives no CO2 waveform at all.",
    "Apnea":
      "==Apnea== gives a flat line.",
    "Hyperventilation":
      "==Hyperventilation== lowers the height of the waveform but keeps its rectangular shape.",
    "Rebreathing of carbon dioxide":
      "==Rebreathing CO2== raises the baseline above zero. It does not change the shape into a shark fin.",
  },
  'ic_pulm-55042b67e1': {
    "Pneumothorax":
      "==Pneumothorax== stiffens the lung and raises both peak and plateau pressures.",
    "Worsening pulmonary edema in both lungs":
      "==Pulmonary edema== lowers compliance and raises both pressures.",
    "Right mainstem intubation":
      "==Right mainstem intubation== puts the whole volume into one lung, raising plateau pressure too.",
    "Large atelectasis":
      "==Large atelectasis== reduces compliance and raises plateau pressure. A rise in peak alone means airway resistance.",
  },
  'ic_pulm-f4ccc1eff3': {
    "Tension pneumothorax":
      "==Tension pneumothorax== causes shock with absent breath sounds and rising plateau pressure. The end-expiratory hold reveals trapped air.",
    "Leak around the endotracheal tube cuff":
      "==A cuff leak== lowers pressures and delivered volume. It does not raise end-expiratory pressure.",
    "Overly low tidal volume":
      "==Low tidal volume== does not cause air trapping. High volumes and fast rates do.",
    "Pulmonary embolism":
      "==Pulmonary embolism== causes hypotension and hypoxia without raising end-expiratory pressure.",
  },
  'ic_pulm-ead775e712': {
    "Carbon monoxide poisoning":
      "==Carbon monoxide poisoning== gives a normal SpO2 reading and cherry-red blood, not brown.",
    "Cyanide poisoning":
      "==Cyanide poisoning== causes lactic acidosis and shock with normal oxygen saturation and bright red venous blood.",
    "Right-to-left shunt":
      "==A right-to-left shunt== lowers PaO2. Her PaO2 is 240.",
    "Aspiration pneumonitis":
      "==Aspiration pneumonitis== lowers PaO2 and causes infiltrates. It does not cause chocolate-brown blood.",
  },
  'ic_pulm-baa03fb105': {
    "Methylene blue":
      "==Methylene blue== treats methemoglobinemia. Lactic acidosis after a plastics fire is cyanide.",
    "Sodium nitrite alone":
      "==Sodium nitrite alone== creates methemoglobin, which worsens oxygen delivery in a patient who may also have CO poisoning.",
    "Atropine":
      "==Atropine== treats organophosphate poisoning.",
    "Fomepizole":
      "==Fomepizole== treats methanol and ethylene glycol poisoning.",
  },
  'ic_pulm-f1c97afa25': {
    "Thiocyanate-induced hypothyroidism":
      "==Thiocyanate toxicity== causes confusion and psychosis over days, but not a worsening anion gap acidosis. Cyanide does.",
    "Methemoglobinemia":
      "==Methemoglobinemia== causes cyanosis with chocolate-brown blood, not lactic acidosis.",
    "Hypertensive encephalopathy":
      "==Hypertensive encephalopathy== occurs with uncontrolled BP. His BP is being treated.",
    "Lactic acidosis from hypotension":
      "==Hypotensive lactic acidosis== would need low blood pressure.",
  },
  'ic_pulm-0478257668': {
    "Polycythemia vera":
      "==Polycythemia vera== raises all cell lines, with splenomegaly, itching after bathing and a JAK2 mutation. It does not cause headaches tied to a basement room.",
    "Migraine without aura":
      "==Migraine without aura== causes recurrent headaches but does not raise hemoglobin or impair concentration for months.",
    "Obstructive sleep apnea with polycythemia":
      "==Sleep apnea with polycythemia== causes snoring and daytime sleepiness, usually in heavier adults. A normal SpO2 does not exclude CO.",
    "Methemoglobinemia":
      "==Methemoglobinemia== reads about 85% on pulse oximetry with brown blood. His SpO2 reads 99%, which CO falsely produces.",
  },
  'ic_pulm-668d31d4f1': {
    "Room air and observation":
      "==Room air and observation== is dangerous. CO binds hemoglobin 200 times more tightly than oxygen, and its half-life on room air is about 5 hours.",
    "Hydroxocobalamin alone":
      "==Hydroxocobalamin alone== treats cyanide. It does not displace CO from hemoglobin.",
    "Methylene blue":
      "==Methylene blue== treats methemoglobinemia by reducing iron. It has no role in CO poisoning.",
    "Nasal cannula oxygen at 2 L/min and observation":
      "==Low-flow oxygen== barely shortens CO half-life. Seizure and cardiac ischemia are indications for hyperbaric oxygen.",
  },
  'ic_pulm-f97721516b': {
    "Observation with nasal cannula":
      "==Observation with nasal cannula== risks sudden airway loss. Swelling builds over hours, and intubation later becomes impossible.",
    "Bedside fiberoptic laryngoscopy only":
      "==Laryngoscopy only== confirms injury but delays the airway when hoarseness and oral blistering already show it is threatened.",
    "Chest x-ray before any airway step":
      "==A chest x-ray first== is usually normal early in inhalation injury and delays securing the airway.",
    "High-dose inhaled steroids":
      "==High-dose inhaled steroids== do not prevent upper airway swelling after burns.",
  },
  'ic_pulm-c84a573981': {
    "Lying on his left side":
      "==Lying on his left side== puts the healthy left lung down, so blood from the right drains into it.",
    "Flat on his back":
      "==Lying flat on his back== lets blood spill into both lungs.",
    "Prone":
      "==Prone positioning== does not keep blood out of the healthy lung and hinders airway access.",
    "Sitting upright leaning forward":
      "==Sitting upright leaning forward== helps coughing but does not keep blood away from the left lung. Bleeding side down protects the good lung.",
  },
  'ic_pulm-4703c286bc': {
    "Wilson disease":
      "==Wilson disease== damages the basal ganglia in young people with liver disease and Kayser-Fleischer rings. It is not acute after a heater exposure.",
    "Methanol poisoning":
      "==Methanol poisoning== damages the putamen with blindness after drinking contaminated alcohol.",
    "Hypoglycemic coma":
      "==Hypoglycemic coma== mainly injures the cortex, hippocampus and basal ganglia without the globus pallidus pattern of CO.",
    "Herpes encephalitis":
      "==Herpes encephalitis== affects the temporal lobes with fever, seizures and behavior change. CO causes delayed injury to the globus pallidus.",
  },
  'ic_pulm-af60fa3bb2': {
    "Chronic obstructive pulmonary disease":
      "==COPD== shows a scooped expiratory curve with normal inspiration. This loop is flattened on both limbs.",
    "Interstitial lung disease":
      "==Interstitial lung disease== shows a small, narrow but normally shaped loop.",
    "Vocal cord paralysis on one side":
      "==Unilateral vocal cord paralysis== causes a variable extrathoracic pattern, flattening inspiration only.",
    "Exercise-induced bronchospasm":
      "==Exercise-induced bronchospasm== shows obstruction after exercise, not a fixed flattened loop at rest.",
  },
  'ic_pulm-44fd3fd1f6': {
    "Restriction with low lung volumes":
      "==Restriction== shows a narrow, tall loop shifted to lower volumes.",
    "Fixed upper airway obstruction":
      "==Fixed upper airway obstruction== flattens both limbs of the loop.",
    "Variable intrathoracic tracheal obstruction":
      "==Variable intrathoracic obstruction== flattens only the expiratory limb, without scooping.",
    "Normal study":
      "==A normal study== has a straight downward slope on expiration.",
  },
  'ic_pulm-a7d4ab6d6d': {
    "Vascular ring":
      "==Vascular ring== compresses the trachea and esophagus, causing stridor with feeding problems that does not change with position.",
    "Viral croup":
      "==Viral croup== causes an acute barking cough and stridor with fever, usually from 6 months to 3 years. It does not last since early infancy.",
    "Foreign body aspiration":
      "==Foreign body aspiration== causes sudden choking and wheeze or stridor. It is rare at 7 months and not lifelong.",
    "Airway hemangioma":
      "==Airway hemangioma== causes progressive biphasic stridor, often with a skin hemangioma. It worsens over the first months.",
  },
  'ic_pulm-cbfe63ee48': {
    "Supraglottoplasty now":
      "==Supraglottoplasty== is for severe laryngomalacia with poor feeding, poor growth or apnea. She is thriving.",
    "Tracheostomy":
      "==Tracheostomy== is for life-threatening airway obstruction, not mild laryngomalacia.",
    "Daily oral prednisolone":
      "==Daily prednisolone== does not treat a floppy larynx, which is structural.",
    "Nebulized racemic epinephrine twice daily":
      "==Nebulized racemic epinephrine== reduces swelling in croup. It does not help laryngomalacia.",
  },
  'ic_pulm-72a1f22ec6': {
    "Laryngomalacia":
      "==Laryngomalacia== causes inspiratory stridor from birth that improves prone. Biphasic stridor with a beard-area hemangioma is a subglottic hemangioma.",
    "Vascular ring":
      "==Vascular ring== causes stridor with feeding problems from birth. It is not linked to skin hemangiomas.",
    "Croup":
      "==Croup== is a viral illness with barking cough and fever, usually after 6 months.",
    "Laryngeal papillomas":
      "==Laryngeal papillomas== from HPV cause hoarseness in older children.",
  },
  'ic_pulm-13b90ff45f': {
    "Daily inhaled corticosteroid":
      "==Inhaled corticosteroids== treat asthma. Vocal cords closing on inspiration is a laryngeal problem that does not respond to asthma drugs.",
    "Leukotriene receptor antagonist":
      "==A leukotriene receptor antagonist== is an asthma controller. It does not change vocal cord behavior.",
    "Endotracheal intubation during each episode":
      "==Intubation for each episode== is far too aggressive. Episodes resolve with breathing techniques.",
    "Montelukast before running":
      "==Montelukast before running== prevents exercise-induced bronchospasm, not paradoxical vocal fold motion.",
  },
  'ic_pulm-dfc35b98ff': {
    "Excisional biopsy":
      "==Excisional biopsy== is not needed for a torus palatinus, a benign bony overgrowth present for years.",
    "CT of the head and neck":
      "==CT of the head and neck== is unnecessary for a classic, painless midline torus.",
    "Oral antibiotics":
      "==Oral antibiotics== treat infection. A hard, painless, lifelong lump is bone.",
    "Referral for radiation therapy to the palate":
      "==Radiation therapy== is for cancer. A torus is benign and needs no treatment.",
  },
  'ic_pulm-8a21fe6aa9': {
    "Start amoxicillin now without testing":
      "==Amoxicillin without testing== overtreats viral pharyngitis. Testing confirms strep first.",
    "Monospot test":
      "==Monospot== tests for mononucleosis, which causes posterior nodes, fatigue and splenomegaly.",
    "Throat culture only":
      "==Throat culture only== takes 1-2 days. A rapid test comes first, with culture backup in children if negative.",
    "Supportive care only":
      "==Supportive care only== risks missing strep, which can cause rheumatic fever if untreated.",
  },
  'ic_pulm-460c7bf43a': {
    "Amoxicillin for 10 days":
      "==Amoxicillin== is a penicillin. It is unsafe after anaphylaxis.",
    "Cephalexin for 10 days":
      "==Cephalexin== is avoided after penicillin anaphylaxis because of cross-reactivity.",
    "No antibiotics; symptoms only":
      "==No antibiotics== leaves confirmed strep untreated, risking rheumatic fever and abscess.",
    "Penicillin G benzathine injection":
      "==Penicillin G benzathine== is a penicillin and unsafe after anaphylaxis.",
  },
  'ic_pulm-e2fe9fe2dd': {
    "Parainfluenza virus":
      "==Parainfluenza virus== causes croup, with barking cough and a steeple sign. The child is not drooling or toxic.",
    "Respiratory syncytial virus":
      "==RSV== causes bronchiolitis in infants with wheeze and crackles.",
    "Staphylococcus aureus":
      "==Staphylococcus aureus== causes bacterial tracheitis or retropharyngeal abscess, not the classic thumb sign in an unvaccinated child.",
    "Corynebacterium diphtheriae":
      "==Corynebacterium diphtheriae== causes a gray pharyngeal membrane and bull neck, with a slower onset.",
  },
  'ic_pulm-d2bc0f93e0': {
    "Oral amoxicillin at home":
      "==Oral amoxicillin at home== is unsafe. Adult epiglottitis can suddenly close the airway, so admission and IV antibiotics are needed.",
    "Nebulized racemic epinephrine":
      "==Racemic epinephrine== helps croup but not bacterial epiglottitis.",
    "Oral dexamethasone alone":
      "==Oral dexamethasone alone== does not treat the infection.",
    "Throat culture and wait for results":
      "==Waiting for culture results== delays treatment of a dangerous airway infection.",
  },
  'ic_pulm-b273567f97': {
    "Second and third intubation attempts":
      "==Repeated intubation attempts== worsen swelling and can cause complete obstruction. After a failed attempt in a hypoxic child, a surgical airway is next.",
    "Nebulized epinephrine":
      "==Nebulized epinephrine== does not reduce bacterial epiglottic swelling.",
    "Lateral neck x-ray":
      "==A lateral neck x-ray== wastes time in a hypoxic child.",
    "IV dexamethasone and wait":
      "==IV dexamethasone and waiting== does not secure the airway.",
  },
  'ic_pulm-b37fe73e12': {
    "Epiglottitis":
      "==Epiglottitis== causes sudden high fever with a thumb sign. Widened prevertebral tissue after a week of sore throat is a retropharyngeal abscess.",
    "Peritonsillar abscess":
      "==Peritonsillar abscess== causes trismus, a hot-potato voice and uvular deviation in teens, with normal prevertebral tissue.",
    "Bacterial tracheitis":
      "==Bacterial tracheitis== follows croup, with a toxic child and a ragged tracheal outline.",
    "Croup":
      "==Croup== causes a barking cough with a steeple sign. It does not limit neck extension.",
  },
  'ic_pulm-02f4d9055d': {
    "Esophageal varices":
      "==Esophageal varices== occur with portal hypertension. They do not follow a fish bone with fever.",
    "Aortic dissection":
      "==Aortic dissection== causes tearing pain in hypertensive patients, not fever after a pharyngeal injury.",
    "Spontaneous pneumothorax from coughing":
      "==A spontaneous pneumothorax== causes sudden dyspnea. It does not cause fever and a widened mediastinum.",
    "Pericardial tamponade":
      "==Pericardial tamponade== causes hypotension and raised neck veins, not mediastinal widening from infection.",
  },
  'ic_pulm-c08f64e2cd': {
    "Oral penicillin alone":
      "==Oral penicillin alone== does not drain an abscess.",
    "Emergency tracheostomy":
      "==Emergency tracheostomy== is for airway compromise. He is breathing comfortably.",
    "Elective tonsillectomy in a month":
      "==Elective tonsillectomy in a month== leaves the abscess untreated now.",
    "Oral prednisone alone":
      "==Oral prednisone alone== may reduce swelling but does not treat the infection.",
  },
  'ic_pulm-295cb3e1fd': {
    "Azithromycin":
      "==Azithromycin== has high pneumococcal resistance and is not recommended for sinusitis.",
    "Trimethoprim-sulfamethoxazole":
      "==TMP-SMX== has high resistance among the usual sinus bacteria.",
    "Cefuroxime":
      "==Cefuroxime== is a second-line choice for penicillin allergy.",
    "No antibiotics regardless of duration":
      "==No antibiotics== is wrong. Symptoms over 10 days without improvement suggest bacterial sinusitis.",
  },
  'ic_pulm-d084e3a137': {
    "S aureus and Pseudomonas aeruginosa":
      "==S aureus and Pseudomonas== cause sinusitis in hospitalized, intubated or immunocompromised patients.",
    "Moraxella catarrhalis and group A strep":
      "==Moraxella and group A strep== are less common. Moraxella is third; group A strep is a throat pathogen.",
    "Anaerobes and Klebsiella":
      "==Anaerobes and Klebsiella== cause chronic or dental-origin sinusitis.",
    "Rhinovirus and adenovirus":
      "==Rhinovirus and adenovirus== cause viral sinusitis, which is far more common but not bacterial.",
  },
  'ic_pulm-5c9b31c9c9': {
    "Aspiration of gastric contents":
      "==Aspiration of gastric contents== causes lung infiltrates, not opacified sinuses.",
    "Ventilator-associated pneumonia":
      "==Ventilator-associated pneumonia== needs a new lung infiltrate.",
    "Invasive fungal infection from steroids":
      "==Invasive fungal sinusitis== occurs in neutropenia or poorly controlled diabetes, with black necrotic tissue.",
    "Allergic rhinitis":
      "==Allergic rhinitis== does not cause fever and purulent drainage in the ICU.",
  },
  'ic_pulm-614ddb9ff7': {
    "Parainfluenza virus":
      "==Parainfluenza virus== causes croup, which improves with racemic epinephrine and is not this toxic.",
    "Haemophilus influenzae":
      "==Haemophilus influenzae== causes epiglottitis, with drooling and no barking cough.",
    "Respiratory syncytial virus":
      "==RSV== causes bronchiolitis with wheeze in infants.",
    "Mycoplasma pneumoniae":
      "==Mycoplasma== causes atypical pneumonia in older children, not toxic croup.",
  },
  'ic_pulm-532eb80e00': {
    "HPV types 16 and 18":
      "==HPV 16 and 18== are high-risk types that cause cervical and oropharyngeal cancer. Laryngeal papillomas come from low-risk 6 and 11.",
    "Epstein-Barr virus":
      "==Epstein-Barr virus== causes mononucleosis and nasopharyngeal carcinoma.",
    "Herpes simplex virus":
      "==Herpes simplex== causes painful oral ulcers.",
    "Candida albicans":
      "==Candida albicans== causes white plaques, not wart-like masses on the cords.",
  },
  'ic_pulm-8fdc5f2d02': {
    "Oral amoxicillin":
      "==Oral amoxicillin== treats bacterial sinusitis. Seasonal sneezing with itchy eyes and an allergic salute is allergic rhinitis, not infection.",
    "Oxymetazoline spray daily":
      "==Daily oxymetazoline== works fast but causes rebound congestion (rhinitis medicamentosa) after about 3 days of use.",
    "Oral prednisone for a month":
      "==A month of oral prednisone== suppresses growth and causes many side effects in a child. It is never maintenance therapy for allergic rhinitis.",
    "Nasal saline only":
      "==Nasal saline only== rinses out allergens and may help mild symptoms, but it is far weaker than an intranasal steroid.",
  },
  'ic_pulm-def75c3735': {
    "Use the spray more often for a week":
      "==Using the spray more== deepens the cycle. Topical decongestants cause rebound vasodilation, so more spray means more blockage.",
    "Add an oral decongestant":
      "==An oral decongestant== does not reverse rebound swelling and adds a fast heart rate, high blood pressure and insomnia.",
    "Start oral antibiotics":
      "==Oral antibiotics== treat bacterial sinusitis, with facial pain and purulent discharge. Beefy red mucosa after spray overuse is drug-induced.",
    "Septoplasty":
      "==Septoplasty== corrects a deviated septum. This blockage is swollen mucosa from the spray and settles once it is stopped.",
  },
  'ic_pulm-a37f32c96d': {
    "Allergic rhinitis":
      "==Allergic rhinitis== causes sneezing, itchy eyes and pale, boggy mucosa with clear triggers. She has none of these.",
    "Rhinitis medicamentosa":
      "==Rhinitis medicamentosa== follows overuse of decongestant sprays. Nothing in her history mentions sprays.",
    "Acute bacterial sinusitis":
      "==Acute bacterial sinusitis== causes facial pain and purulent discharge for over 10 days, not years of congestion.",
    "Nasal polyposis":
      "==Nasal polyposis== shows pale, grape-like polyps on exam with loss of smell. Her mucosa is simply red.",
  },
  'ic_pulm-dd0df35ab7': {
    "Ice and review in 2 weeks":
      "==Ice and review in 2 weeks== risks cartilage necrosis. The septal cartilage gets its blood from the lining that the hematoma lifts away, leading to a saddle nose.",
    "Oral antibiotics only":
      "==Oral antibiotics only== do not drain the collection. An undrained hematoma can become a septal abscess.",
    "Nasal packing without drainage":
      "==Packing without drainage== leaves the blood in place. Packing is placed after drainage to stop it from reforming.",
    "Elective rhinoplasty in 6 months":
      "==Rhinoplasty in 6 months== repairs a saddle nose after the cartilage is lost. Drainage today prevents that loss.",
  },
  'ic_pulm-a6dfe19af7': {
    "Deviated septum":
      "==Deviated septum== causes one-sided blockage. It does not let air whistle through a hole.",
    "Nasal polyps":
      "==Nasal polyps== cause blockage, a runny nose and loss of smell, not a whistle.",
    "Allergic rhinitis":
      "==Allergic rhinitis== causes sneezing, itching and clear discharge. It does not create a hole in the septum.",
    "Choanal atresia":
      "==Choanal atresia== is congenital and presents in newborns. A whistle after nasal surgery means a small septal perforation.",
  },
  'ic_pulm-03349daf73': {
    "Serum calcitonin level":
      "==Serum calcitonin== is a marker for medullary thyroid cancer. It is not needed for a benign thyroglossal cyst.",
    "Chest x-ray for metastases":
      "==A chest x-ray for metastases== is not needed; a thyroglossal cyst is benign in children.",
    "Fine-needle aspiration of the cyst":
      "==Fine-needle aspiration== is not needed for a classic cyst, and it can cause infection.",
    "Branchial sinus tract on CT":
      "==A branchial sinus CT== is for lateral neck masses. The key risk is that the cyst holds the only thyroid tissue, so normal thyroid must be confirmed before removal.",
  },
  'ic_pulm-8a732b6178': {
    "Thyroglossal duct cyst":
      "==Thyroglossal duct cyst== is midline and moves upward with swallowing or tongue protrusion. This swelling is lateral and does not move.",
    "Cystic hygroma":
      "==Cystic hygroma== is a soft, compressible, transilluminating mass, often in the posterior neck from birth.",
    "Dermoid cyst":
      "==Dermoid cyst== is a firm midline mass that does not move with the tongue.",
    "Reactive lymph node":
      "==A reactive lymph node== is usually smaller and comes with an infection. A smooth swelling along the sternocleidomastoid that flares after colds is a branchial cyst.",
  },
  'ic_pulm-64c71a0fe9': {
    "Remnant of the thyroid descent tract":
      "==A thyroid descent remnant== is a thyroglossal duct cyst: small, midline and moves with the tongue.",
    "Failure of the second branchial cleft to close":
      "==Failed second branchial cleft closure== causes a smooth lateral cyst along the sternocleidomastoid.",
    "Trapped skin epithelium at a fusion plane":
      "==Trapped skin epithelium== forms a dermoid cyst, which is firm and usually midline.",
    "Atypical mycobacterial infection":
      "==Atypical mycobacteria== cause a violet, draining node in toddlers. A large soft transilluminating mass at birth is a lymphatic malformation.",
  },
  'ic_pulm-315d02e185': {
    "Group A streptococcus":
      "==Group A strep== causes acute, painful, red lymphadenitis with fever.",
    "Branchial cleft cyst infection":
      "==An infected branchial cleft cyst== is a smooth lateral swelling along the sternocleidomastoid that becomes red and tender.",
    "Hodgkin lymphoma":
      "==Hodgkin lymphoma== causes firm, rubbery, painless nodes in teenagers and young adults, often with B symptoms.",
    "Epstein-Barr virus":
      "==Epstein-Barr virus== causes bilateral posterior nodes with fever, sore throat and fatigue.",
  },
  'ic_pulm-cbd874c057': {
    "Branchial cleft cyst":
      "==Branchial cleft cyst== is lateral, along the sternocleidomastoid, and does not move with tongue protrusion.",
    "Cystic hygroma":
      "==Cystic hygroma== is soft, compressible and transilluminates, usually in the posterior triangle.",
    "Lingual thyroid only":
      "==Lingual thyroid only== sits at the base of the tongue, not as a midline neck mass.",
    "Reactive lymphadenopathy":
      "==Reactive lymphadenopathy== is usually lateral and does not rise when the tongue is pushed out.",
  },
  'ic_pulm-08087edb94': {
    "Neurogenic tumor":
      "==Neurogenic tumors== arise from nerve roots in the posterior mediastinum, the most common posterior mass.",
    "Bronchogenic cyst":
      "==Bronchogenic cysts== sit in the middle mediastinum near the carina.",
    "Esophageal tumor":
      "==Esophageal tumors== are in the posterior mediastinum and cause dysphagia.",
    "Pericardial cyst":
      "==Pericardial cysts== sit at the cardiophrenic angle in the middle mediastinum. An anterior mass with a testicular lump is a germ cell tumor.",
  },
  'ic_pulm-be42f81770': {
    "CT chest with contrast":
      "==CT chest with contrast== adds radiation and contrast for a normal infant thymus.",
    "Biopsy of the mass":
      "==Biopsy== is not needed. The thymus is large in infants and forms a sail sign on x-ray.",
    "Start chemotherapy":
      "==Chemotherapy== is for malignancy, which is not suggested in a well infant.",
    "Check for DiGeorge syndrome":
      "==DiGeorge syndrome== causes an absent thymus. A visible thymus argues against it.",
  },
  'ic_pulm-88a45347b1': {
    "Oral antibiotics alone for two weeks":
      "==Oral antibiotics alone== do not clear infected sternal bone and mediastinal tissue. Debridement is needed.",
    "Pericardiocentesis":
      "==Pericardiocentesis== drains pericardial fluid. Mediastinitis is infection of the surrounding tissue and sternum.",
    "High-dose aspirin":
      "==High-dose aspirin== treats post-pericardiotomy syndrome, which causes pericarditis without sternal drainage and high white count.",
    "Observation and repeat chest x-ray tomorrow":
      "==Observation== risks sepsis. Sternal drainage with fever after sternotomy is mediastinitis.",
  },
  'ic_pulm-63ac89ba67': {
    "Reassure; clubbing is part of COPD":
      "==Clubbing in COPD== is a myth. COPD itself does not cause clubbing, so new clubbing in a smoker means lung cancer until proven otherwise.",
    "Start home oxygen":
      "==Home oxygen== is for resting hypoxemia (PaO2 55 mm Hg or less). It does nothing to explain new clubbing.",
    "Echocardiogram for cor pulmonale":
      "==Echocardiogram for cor pulmonale== looks for right heart strain from chronic hypoxia. Cor pulmonale causes edema and a loud P2, not clubbing.",
    "Check alpha-1 antitrypsin level":
      "==Alpha-1 antitrypsin testing== is for early or basal emphysema in young or non-smoking patients. It is not the next step for a new clubbing sign.",
  },
  'ic_pulm-257300e892': {
    "Azithromycin for 5 days":
      "==Azithromycin== is not needed. Acute bronchitis after a cold is viral in about 90% of cases, and yellow sputum does not mean bacterial infection.",
    "Chest x-ray before any treatment":
      "==A chest x-ray== is only needed when vital signs or the exam suggest pneumonia: fever, fast heart rate, fast breathing or focal signs. She has none.",
    "Amoxicillin-clavulanate":
      "==Amoxicillin-clavulanate== is for bacterial sinusitis or pneumonia. Antibiotics do not shorten viral bronchitis and add side effects.",
    "Sputum culture":
      "==Sputum culture== adds nothing in uncomplicated acute bronchitis. Colored sputum reflects inflammation, not bacteria.",
  },
  'ic_pulm-ac8ecbc03c': {
    "Bronchodilators and inhaled steroid only":
      "==Bronchodilators with an inhaled steroid== leaves out systemic steroids and antibiotics. Inhaled steroids are a maintenance drug, not acute treatment.",
    "Antibiotics alone":
      "==Antibiotics alone== miss the bronchodilators and systemic steroids that shorten recovery and reduce treatment failure.",
    "Bronchodilators and 100% oxygen by face mask":
      "==100% oxygen by face mask== risks CO2 retention in COPD. The target is an SpO2 of 88-92% with controlled oxygen.",
    "Oral steroids and a LABA alone":
      "==Oral steroids with a LABA== is not acute therapy. Exacerbations need short-acting bronchodilators, and purulent sputum calls for antibiotics too.",
  },
  'ic_pulm-4184adb037': {
    "Immediate endotracheal intubation in the ED":
      "==Immediate intubation== is for patients who cannot protect their airway, are confused, vomiting or failing NIPPV. He is awake and cooperative.",
    "High-flow 100% oxygen by mask":
      "==High-flow 100% oxygen== worsens hypercapnia in COPD by blunting hypoxic drive and worsening V/Q mismatch.",
    "IV sodium bicarbonate":
      "==IV sodium bicarbonate== does not treat respiratory acidosis. It can raise CO2 further; the fix is better ventilation.",
    "Observation on nasal cannula":
      "==Observation on nasal cannula== ignores a pH of 7.27, a clear indication for NIPPV, which lowers intubation rates and mortality.",
  },
  'ic_pulm-6ab9c6d006': {
    "Hypoglycemia from poor intake":
      "==Hypoglycemia== can cause drowsiness, but the timing right after high-flow oxygen with headache points to CO2 retention.",
    "Posterior circulation stroke":
      "==Posterior circulation stroke== causes vertigo, ataxia and cranial nerve signs, not gradual drowsiness after oxygen.",
    "Hyponatremia from SIADH":
      "==Hyponatremia from SIADH== develops over days, not minutes after oxygen is started.",
    "Steroid-induced psychosis":
      "==Steroid-induced psychosis== causes agitation or mania. Headache and drowsiness after high-flow oxygen is CO2 narcosis.",
  },
  'ic_pulm-266c99e34f': {
    "COPD exacerbation":
      "==COPD exacerbation== usually raises PaCO2 and causes more sputum. Bilateral crackles in a patient with heart disease suggest fluid.",
    "Asthma exacerbation":
      "==Asthma exacerbation== is unlikely to start at 69 and does not cause bilateral crackles.",
    "Acute pulmonary embolism":
      "==Acute pulmonary embolism== causes sudden dyspnea and a clear chest. It does not cause a week of gradual worsening with crackles.",
    "Hypersensitivity pneumonitis":
      "==Hypersensitivity pneumonitis== follows an exposure such as birds or mold. Wheeze with crackles in a cardiac patient is cardiac asthma.",
  },
  'ic_pulm-84846dfcfe': {
    "Loud pulmonary component of S2 only":
      "==Loud P2 only== reflects pulmonary hypertension. Hyperinflated lungs usually muffle heart sounds rather than make them louder.",
    "Bronchial breath sounds":
      "==Bronchial breath sounds== are heard over consolidation. Emphysema causes reduced breath sounds.",
    "Dullness at both bases":
      "==Dullness at both bases== suggests effusions. Hyperinflated lungs are hyperresonant with low, flat diaphragms.",
    "Increased tactile fremitus":
      "==Increased tactile fremitus== is a sign of consolidation. Air trapping in emphysema reduces fremitus.",
  },
  'ic_pulm-f1ca3ee3e6': {
    "Inhaled tiotropium":
      "==Tiotropium== reduces exacerbations and improves symptoms, but it has not been shown to improve survival.",
    "Inhaled salmeterol":
      "==Salmeterol== improves symptoms and lung function. It does not prolong life.",
    "Pulmonary rehabilitation three times a week":
      "==Pulmonary rehabilitation== improves exercise tolerance and quality of life, and lowers readmissions, but does not prove survival benefit in stable COPD.",
    "Low-dose daily oral prednisone":
      "==Long-term oral prednisone== causes osteoporosis, diabetes and infection without survival benefit. Only oxygen (for PaO2 55 or less) and quitting smoking prolong life.",
  },
  'ic_pulm-787505ce56': {
    "Inhaled corticosteroid as the only addition":
      "==An inhaled corticosteroid alone== is not recommended in COPD. It increases pneumonia risk and is added only with frequent exacerbations or high eosinophils.",
    "Oral theophylline":
      "==Oral theophylline== has a narrow therapeutic window, many drug interactions and toxicity. It is not a first-line addition.",
    "Daily oral prednisone":
      "==Daily oral prednisone== has no role in stable COPD and causes major side effects.",
    "Montelukast":
      "==Montelukast== is an asthma drug. It has no proven benefit in COPD.",
  },
  'ic_pulm-244515583c': {
    "Chest CT":
      "==Chest CT== looks for structural lung disease. It does not show airway hyperreactivity.",
    "Repeat spirometry in a year":
      "==Repeat spirometry in a year== delays the diagnosis. Normal spirometry between episodes does not exclude asthma.",
    "Sputum eosinophil count":
      "==Sputum eosinophil count== can guide treatment but is not the standard diagnostic test.",
    "Exercise echocardiogram":
      "==Exercise echocardiogram== looks for cardiac ischemia. A methacholine challenge is very sensitive, so a negative test essentially rules out asthma.",
  },
  'ic_pulm-31e2141944': {
    "Simple asthma exacerbation":
      "==A simple asthma exacerbation== does not cause hives. Rapid breathlessness with skin signs points to anaphylaxis.",
    "Pneumothorax":
      "==Pneumothorax== causes sudden one-sided chest pain and absent breath sounds, not hives.",
    "Pulmonary embolism":
      "==Pulmonary embolism== causes dyspnea and tachycardia, but not hives or wheeze after a drug.",
    "Vocal cord dysfunction":
      "==Vocal cord dysfunction== causes inspiratory stridor and throat tightness without hypoxia or hives.",
  },
  'ic_pulm-6c14eb24d8': {
    "Add oral prednisone":
      "==Oral prednisone== treats an exacerbation. It does not fix the reflux that is driving her symptoms.",
    "Add a long-acting beta agonist alone":
      "==A LABA alone== is dangerous in asthma without an inhaled steroid and does not treat reflux.",
    "Start azithromycin":
      "==Azithromycin== treats infection or is used in some severe asthma, but morning hoarseness and worse symptoms after meals point to GERD.",
    "Order a chest CT":
      "==Chest CT== is not needed. The clue is reflux, a common trigger of poorly controlled asthma.",
  },
  'ic_pulm-91d639b22e': {
    "Discharge with oral steroids":
      "==Discharge with oral steroids== is dangerous. A quiet chest with drowsiness and rising CO2 means respiratory failure.",
    "Add montelukast":
      "==Montelukast== works too slowly and is too weak for a life-threatening attack.",
    "Repeat nebulizers and recheck tomorrow":
      "==Repeating nebulizers and waiting== ignores impending arrest. A normal or high PaCO2 in an asthma attack means fatigue.",
    "Chest physiotherapy":
      "==Chest physiotherapy== does not help acute bronchospasm and can make it worse. He needs intubation now.",
  },
  'ic_pulm-949a8ec986': {
    "Inhaled corticosteroid":
      "==An inhaled corticosteroid== works too slowly in a severe attack. She already has IV steroids.",
    "IV aminophylline as first choice":
      "==IV aminophylline== has a narrow therapeutic window and more toxicity than benefit. It is not preferred over magnesium.",
    "Oral montelukast":
      "==Oral montelukast== has no role in acute severe asthma.",
    "Nebulized acetylcysteine":
      "==Nebulized acetylcysteine== can cause bronchospasm. IV magnesium relaxes bronchial smooth muscle in refractory attacks.",
  },
  'ic_pulm-f96503672e': {
    "Subcutaneous epinephrine":
      "==Subcutaneous epinephrine== is reserved for anaphylaxis or when inhalers fail. It can reduce uterine blood flow.",
    "Withhold all steroids until after delivery":
      "==Withholding steroids== is dangerous. Maternal hypoxia harms the fetus far more than a short steroid course.",
    "Inhaled steroid only":
      "==An inhaled steroid alone== is maintenance therapy. It does not treat an acute attack.",
    "Immediate cesarean delivery":
      "==Immediate cesarean delivery== is not indicated. The aim is to treat the mother; keeping SpO2 above 95% protects the fetus.",
  },
  'ic_pulm-9d7fa3c90f': {
    "Bacterial pneumonia":
      "==Bacterial pneumonia== would cause fever and new findings. He is afebrile and improving.",
    "Allergic bronchopulmonary aspergillosis":
      "==Allergic bronchopulmonary aspergillosis== raises eosinophils and IgE, not neutrophils.",
    "Drug reaction to albuterol":
      "==A drug reaction to albuterol== causes tremor, fast heart rate and low potassium, not neutrophilia.",
    "Early sepsis":
      "==Early sepsis== would cause fever, hypotension and worsening. Steroids release marginated neutrophils into the blood.",
  },
  'ic_pulm-700de0ad48': {
    "Chest CT":
      "==Chest CT== is usually normal in occupational asthma and does not link symptoms to work.",
    "Skin prick test for house dust mites":
      "==Skin prick for dust mites== tests for common allergens, not the flour exposure at work.",
    "Bronchoscopy with bronchoalveolar lavage":
      "==Bronchoscopy with lavage== is invasive and does not show a link to the workplace.",
    "Methacholine test at home":
      "==Methacholine at home== is not possible; it is a lab test. Serial peak flows at home and at work show the pattern.",
  },
  'ic_pulm-9b963b003e': {
    "Oral prednisone on the morning of each game":
      "==Oral prednisone on game days== is not appropriate for exercise symptoms and has side effects.",
    "Stop all sport":
      "==Stopping all sport== is unnecessary. Exercise-induced bronchoconstriction can be prevented.",
    "Antibiotic course":
      "==An antibiotic course== does not treat bronchoconstriction from cold, dry air during exercise.",
    "Salmeterol alone daily":
      "==Daily salmeterol alone== is LABA monotherapy, which increases asthma deaths, and tolerance develops.",
  },
  'ic_pulm-7ee9e53565': {
    "Intermittent":
      "==Intermittent asthma== means symptoms 2 days a week or less and night waking 2 times a month or less. She exceeds both.",
    "Moderate persistent":
      "==Moderate persistent asthma== means daily symptoms and night waking more than once a week.",
    "Severe persistent":
      "==Severe persistent asthma== means symptoms throughout the day and night waking nightly.",
    "Exercise-induced only":
      "==Exercise-induced only== occurs just with exercise. She has symptoms on most days without exercise.",
  },
  'ic_pulm-15c804493a': {
    "LABAs work only in COPD":
      "==LABAs only in COPD== is false. LABAs are used in asthma, but always with an inhaled steroid.",
    "LABAs cause hypoglycemia":
      "==LABAs causing hypoglycemia== is wrong. Beta agonists raise glucose and lower potassium.",
    "LABAs must be taken with a SAMA":
      "==LABA with a SAMA== is not the rule. In asthma a LABA must be combined with an inhaled corticosteroid.",
    "Nothing; it is the first-line controller for asthma":
      "==LABA as first-line controller== is wrong. Inhaled steroids are the first-line controller in asthma.",
  },
  'ic_pulm-9acf908888': {
    "Stop the inhaler completely":
      "==Stopping the inhaler== risks losing asthma control. Oral thrush is preventable.",
    "Switch to oral prednisone":
      "==Switching to oral prednisone== causes far more side effects than inhaled steroids.",
    "Take the inhaler with food":
      "==Taking it with food== does not stop the drug from landing in the mouth and throat.",
    "Add a weekly oral antifungal tablet long term":
      "==Weekly oral antifungal long term== is unnecessary. A spacer and rinsing the mouth prevent thrush.",
  },
  'ic_pulm-99e56dfe10': {
    "Plain chest x-ray only":
      "==Plain chest x-ray only== can be normal or show subtle tram-track lines. It cannot confirm bronchiectasis.",
    "Spirometry with bronchodilator":
      "==Spirometry with bronchodilator== may show obstruction but cannot show dilated airways.",
    "Sputum culture for Pseudomonas":
      "==Sputum culture== finds organisms that colonize bronchiectasis but does not diagnose the structural change.",
    "Bronchoscopy with lavage":
      "==Bronchoscopy with lavage== is invasive. High-resolution CT shows airways wider than the adjacent artery (signet ring sign).",
  },
  'ic_pulm-88de06c170': {
    "Sweat chloride test":
      "==Sweat chloride== tests for cystic fibrosis, which causes diffuse upper lobe bronchiectasis in young people.",
    "Immunoglobulin levels only":
      "==Immunoglobulin levels== look for immune deficiency, which causes diffuse disease.",
    "Start long-term azithromycin":
      "==Long-term azithromycin== reduces exacerbations but does not find the cause of a localized problem.",
    "Genetic testing for primary ciliary dyskinesia":
      "==Testing for primary ciliary dyskinesia== fits diffuse disease with sinusitis and infertility. Bronchiectasis in one lobe suggests an obstruction such as a tumor or foreign body.",
  },
  'ic_pulm-cfba52b5d9': {
    "IV amphotericin B alone":
      "==IV amphotericin alone== treats invasive aspergillosis. ABPA is a hypersensitivity reaction that needs steroids.",
    "Surgical resection":
      "==Surgical resection== does not help. ABPA affects the central airways diffusely and responds to medical treatment.",
    "Inhaled steroids alone":
      "==Inhaled steroids alone== do not control the inflammation in ABPA. Systemic steroids are needed.",
    "Broad-spectrum IV antibiotics for two weeks":
      "==Broad-spectrum antibiotics== do not treat an allergic fungal reaction. Itraconazole lowers the fungal load and steroid need.",
  },
  'ic_pulm-ecd1bd5f02': {
    "Bronchoscopy with biopsy":
      "==Bronchoscopy with biopsy== takes tiny samples that rarely diagnose usual interstitial pneumonia. A typical HRCT pattern is enough on its own.",
    "Ventilation-perfusion scan":
      "==Ventilation-perfusion scan== looks for pulmonary embolism. It does not show fibrosis, and his slow course with crackles is interstitial.",
    "Echocardiogram":
      "==Echocardiogram== can show pulmonary hypertension as a late result, but it does not diagnose the lung disease causing it.",
    "Sputum cytology":
      "==Sputum cytology== looks for cancer cells. Velcro crackles and clubbing with a near-normal x-ray call for HRCT to show honeycombing.",
  },
  'ic_pulm-40920cebf2': {
    "Chronic hypercapnia at rest":
      "==Chronic hypercapnia at rest== is a feature of COPD or hypoventilation. IPF patients breathe fast and usually have a low or normal PaCO2.",
    "Normal oxygen saturation during exercise":
      "==Normal saturation during exercise== is the opposite of IPF. Thickened membranes slow diffusion, and less transit time with exercise drops SpO2.",
    "Respiratory acidosis":
      "==Respiratory acidosis== needs CO2 retention, which is a late, end-stage finding in IPF. Early disease causes mild respiratory alkalosis.",
    "High DLCO":
      "==A high DLCO== occurs with alveolar hemorrhage or polycythemia. Fibrosis thickens the membrane and lowers DLCO.",
  },
  'ic_pulm-def857043f': {
    "Long-term antibiotics":
      "==Long-term antibiotics== do not help. Hypersensitivity pneumonitis is an immune reaction to inhaled bird proteins, not infection.",
    "Inhaled bronchodilators only":
      "==Inhaled bronchodilators== treat airway narrowing. This disease inflames the alveoli, and the episodes recur as long as exposure continues.",
    "Isoniazid for latent TB":
      "==Isoniazid for latent TB== treats a positive TB test. Fever hours after each loft cleaning is an antigen exposure pattern.",
    "Antifungal therapy":
      "==Antifungal therapy== treats invasive fungal infection. Removing the antigen is the key step and can reverse early disease.",
  },
  'ic_pulm-7d93fc3f35': {
    "Tuberculosis":
      "==Tuberculosis== can cause erythema nodosum, but hilar nodes with ankle arthritis in a young woman is Lofgren syndrome.",
    "Hodgkin lymphoma":
      "==Hodgkin lymphoma== causes mediastinal nodes with B symptoms. It does not cause erythema nodosum with ankle arthritis.",
    "Histoplasmosis":
      "==Histoplasmosis== can cause hilar nodes and erythema nodosum after cave or bird exposure, but the classic triad here is sarcoidosis.",
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== affects small hand joints symmetrically and does not cause bilateral hilar adenopathy.",
  },
  'ic_pulm-cfdafc28f1': {
    "Oral prednisone for 6 months":
      "==Oral prednisone== is for symptomatic sarcoidosis, falling lung function or eye, heart, nerve or kidney involvement. Stage I disease often resolves alone.",
    "Methotrexate":
      "==Methotrexate== is a steroid-sparing drug for chronic disease that needs treatment. He needs none.",
    "Four-drug antituberculous therapy":
      "==Four-drug TB therapy== treats active tuberculosis. Bilateral hilar nodes in a well young adult are classic sarcoidosis.",
    "Mediastinal radiation":
      "==Mediastinal radiation== treats lymphoma. Sarcoidosis is a benign granulomatous disease.",
  },
  'ic_pulm-f4e807a355': {
    "Right heart catheterization first":
      "==Right heart catheterization first== confirms pulmonary hypertension, but it is invasive and comes after echocardiography suggests the diagnosis.",
    "Ventilation-perfusion scan":
      "==Ventilation-perfusion scan== looks for chronic thromboembolic disease once pulmonary hypertension is found. It is not the first test.",
    "High-resolution CT":
      "==High-resolution CT== looks for interstitial lung disease as a cause. Echo comes first to estimate pressure and right heart function.",
    "Lung biopsy":
      "==Lung biopsy== is dangerous in pulmonary hypertension and rarely needed. Loud P2 and a heave are first evaluated with echo.",
  },
  'ic_pulm-f51b74694c': {
    "Polysomnography":
      "==Polysomnography== looks for sleep apnea, another cause of pulmonary hypertension. Prior PE makes chronic thromboembolic disease the curable one.",
    "Methacholine challenge":
      "==Methacholine challenge== tests for asthma. It has no role in pulmonary hypertension.",
    "Anti-GBM antibodies":
      "==Anti-GBM antibodies== test for Goodpasture disease, which causes lung hemorrhage, not pulmonary hypertension.",
    "Exercise stress ECG":
      "==Exercise stress ECG== looks for coronary ischemia. A V/Q scan is more sensitive than CT for CTEPH, which surgery can cure.",
  },
  'ic_pulm-48c62cf5ab': {
    "Start a pulmonary vasodilator":
      "==A pulmonary vasodilator== is for pulmonary arterial hypertension (group 1). Group 3 hypertension from hypoxia is treated by fixing the hypoxia.",
    "Lung transplantation":
      "==Lung transplantation== is a last resort for end-stage lung disease, not for pulmonary hypertension from treatable sleep apnea.",
    "Warfarin":
      "==Warfarin== is for chronic thromboembolic disease. Nightly hypoxia from apnea is the cause here.",
    "Pulmonary thromboendarterectomy":
      "==Pulmonary thromboendarterectomy== removes old clots in CTEPH. He has no history of clots, and CPAP can reverse the pressure.",
  },
  'ic_pulm-d7a67b1501': {
    "Higher risk of malignant hyperthermia":
      "==Malignant hyperthermia== is a genetic reaction to volatile anesthetics and succinylcholine. Sleep apnea does not raise the risk.",
    "Higher risk of postoperative bleeding":
      "==Postoperative bleeding== depends on clotting and surgical factors, not on sleep apnea.",
    "Higher risk of wound infection only":
      "==Wound infection only== is the wrong focus. Obesity raises infection risk, but the main danger of apnea is airway collapse with opioids and sedatives.",
    "It does not change his risk":
      "==No change in risk== is wrong. Untreated sleep apnea raises the risk of hypoxia, hypoventilation and difficult intubation after surgery.",
  },
  'ic_pulm-fb9f98f8cb': {
    "Overnight polysomnography in a sleep lab":
      "==Lab polysomnography== is for suspected sleep apnea, such as daytime sleepiness, witnessed apneas or hypertension. Simple snoring needs none.",
    "Start CPAP every night":
      "==Nightly CPAP== treats proven obstructive sleep apnea. He has no features of apnea.",
    "Uvulopalatopharyngoplasty":
      "==Uvulopalatopharyngoplasty== is surgery with modest results. It is not for simple snoring without sleep apnea.",
    "Home oxygen at night":
      "==Home oxygen at night== is for proven nocturnal hypoxemia. Simple snoring improves with weight control, no alcohol and quitting smoking.",
  },
  'ic_pulm-2d3931f28a': {
    "Amoxicillin":
      "==Amoxicillin== covers S pneumoniae but not Mycoplasma, which has no cell wall. A slow \"walking pneumonia\" in a school-age child is atypical.",
    "Ceftriaxone":
      "==Ceftriaxone== is an IV drug for admitted patients. Like all beta-lactams it misses cell wall-free Mycoplasma.",
    "Vancomycin":
      "==Vancomycin== covers MRSA only. It has no activity against atypical organisms.",
    "No antibiotics":
      "==No antibiotics== fits viral infection, but 10 days of illness with crackles and wheezes in a school-age child suggests Mycoplasma.",
  },
  'ic_pulm-233163526e': {
    "Outpatient treatment":
      "==Outpatient treatment== is for a CURB-65 score of 0-1. He scores 5: confusion, BUN over 19, RR 30 or more, low BP and age 65 or older.",
    "Short observation then discharge":
      "==Short observation then discharge== suits a score of 2 at most. Hypotension and confusion mean high mortality.",
    "Home oral antibiotics with clinic follow-up":
      "==Home oral antibiotics== are unsafe with a score of 5 and shock. Mortality exceeds 20% in this range.",
    "Outpatient IV antibiotics":
      "==Outpatient IV antibiotics== do not provide the monitoring and support a hypotensive, confused patient needs.",
  },
  'ic_pulm-863b7414f0': {
    "Oral amoxicillin alone":
      "==Oral amoxicillin alone== is for healthy outpatients. An admitted patient needs atypical coverage too.",
    "IV vancomycin plus piperacillin-tazobactam":
      "==Vancomycin plus piperacillin-tazobactam== is for hospital-acquired or ventilator pneumonia, or known MRSA or Pseudomonas risk. He has none.",
    "Oral doxycycline alone":
      "==Oral doxycycline alone== is an outpatient option for healthy adults. It is not enough for an admitted older patient.",
    "IV metronidazole alone":
      "==IV metronidazole alone== covers only anaerobes. It misses S pneumoniae and the atypicals.",
  },
  'ic_pulm-5c3754a2d8': {
    "Amoxicillin plus azithromycin":
      "==Amoxicillin plus azithromycin== is a good choice for a comorbid outpatient, but her hives with penicillin rule out amoxicillin.",
    "Azithromycin alone":
      "==Azithromycin alone== is only for healthy outpatients where resistance is low. Diabetes counts as a comorbidity.",
    "Oral vancomycin":
      "==Oral vancomycin== is not absorbed. It is used only for C difficile colitis.",
    "Clindamycin alone":
      "==Clindamycin alone== misses atypical organisms and some pneumococci and raises C difficile risk.",
  },
  'ic_pulm-7d93e168a0': {
    "They do not cover S pneumoniae":
      "==Not covering S pneumoniae== is wrong. Respiratory fluoroquinolones like levofloxacin and moxifloxacin cover pneumococcus well.",
    "They cause severe hyperkalemia":
      "==Severe hyperkalemia== is linked to trimethoprim, not fluoroquinolones. Fluoroquinolones can cause blood sugar swings.",
    "They are only available IV":
      "==IV-only availability== is wrong. Fluoroquinolones are almost fully absorbed when taken by mouth.",
    "They cannot be combined with any macrolide":
      "==Never combining with macrolides== is not the issue. Both prolong the QT, but the main concerns in older adults are C difficile, tendon rupture and aortic aneurysm.",
  },
  'ic_pulm-f314d967b2': {
    "Pseudomonas":
      "==Pseudomonas== colonizes CF lungs later, usually in older children and adults. S aureus is the main organism in early childhood.",
    "Burkholderia cepacia":
      "==Burkholderia cepacia== is a later, rarer colonizer linked to rapid decline. It is not the first organism to cover in a toddler.",
    "Mycoplasma pneumoniae":
      "==Mycoplasma pneumoniae== causes walking pneumonia in school-age children. It is not the key pathogen in CF.",
    "Legionella":
      "==Legionella== is acquired from water systems by older adults and smokers. It is not typical of CF.",
  },
  'ic_pulm-f63f89f252': {
    "Repeat chest x-ray in 6 weeks":
      "==A repeat chest x-ray in 6 weeks== would delay the workup. Recurrent pneumonia in the same lobe of a smoker suggests an obstructing tumor.",
    "Immunoglobulin levels":
      "==Immunoglobulin levels== look for immune deficiency, which causes pneumonia in different lobes rather than the same one.",
    "Sweat chloride test":
      "==Sweat chloride== tests for cystic fibrosis in young patients. It does not fit a 63-year-old smoker.",
    "Barium swallow":
      "==Barium swallow== looks for aspiration or a fistula. Repeated pneumonia in the same lobe needs CT, then bronchoscopy, to find an obstruction.",
  },
  'ic_pulm-938d1384e2': {
    "His right hemidiaphragm becomes paralyzed when he turns":
      "==Diaphragm paralysis with turning== does not happen. Gravity shifts blood flow, not nerve function.",
    "Fluid shifts into the left lung":
      "==Fluid shifting into the left lung== is not a real mechanism. Consolidation stays where it is when he turns.",
    "His airway is compressed by the heart":
      "==Heart compressing the airway== is not the cause. Lying right side down sends more blood to the consolidated lung, worsening the shunt.",
    "He hypoventilates when lying down":
      "==Hypoventilation lying down== would cause hypoxia in any position. The worsening is specific to the side of the pneumonia.",
  },
  'ic_pulm-961634888e': {
    "Repeat chest x-ray in a week":
      "==A repeat x-ray in a week== delays treatment. The x-ray can be normal early in pneumonia, especially Pneumocystis.",
    "Treat as viral bronchitis":
      "==Treating as viral bronchitis== is risky in advanced HIV. Opportunistic infections can be missed.",
    "Pulmonary function tests":
      "==Pulmonary function tests== measure lung volumes and flows but do not show infection.",
    "Sputum Gram stain only":
      "==Sputum Gram stain only== misses Pneumocystis and many pathogens. CT shows ground-glass changes that x-ray misses.",
  },
  'ic_pulm-5e8c88dcb2': {
    "Multifocal bacterial pneumonia":
      "==Multifocal bacterial pneumonia== does not improve within an hour of oxygen and usually raises procalcitonin.",
    "Pulmonary embolism":
      "==Pulmonary embolism== causes sudden dyspnea and a clear chest. It does not cause crackles that clear quickly with oxygen.",
    "Acute mountain sickness only":
      "==Acute mountain sickness only== causes headache, nausea and fatigue, without crackles or low oxygen.",
    "Spontaneous pneumothorax":
      "==Spontaneous pneumothorax== causes sudden one-sided chest pain and absent breath sounds, not bilateral crackles.",
  },
  'ic_pulm-c953e07b5f': {
    "Anaerobic coverage only":
      "==Anaerobic coverage only== misses Pseudomonas and MRSA, the main concerns in ventilator-associated pneumonia.",
    "Atypical coverage only":
      "==Atypical coverage only== is for community-acquired pneumonia. VAP is caused by hospital organisms.",
    "Antifungal therapy":
      "==Antifungal therapy== is not empiric treatment for VAP. Candida in respiratory samples usually means colonization.",
    "No antibiotics until all culture results return":
      "==Waiting for cultures== increases mortality. Start empiric treatment, then narrow it when results return.",
  },
  'ic_pulm-8f2001585a': {
    "Raising the head of the bed":
      "==Raising the head of the bed== to 30-45 degrees reduces aspiration of stomach contents and lowers VAP risk.",
    "Draining pooled subglottic secretions":
      "==Subglottic secretion drainage== removes pooled secretions above the cuff before they leak into the lungs.",
    "Daily sedation breaks":
      "==Daily sedation breaks== shorten ventilation time and lower VAP risk.",
    "Infrequent circuit changes":
      "==Infrequent circuit changes== reduce contamination. Routine acid suppression lets bacteria grow in the stomach and raises the risk.",
  },
  'ic_pulm-b11a33ca8d': {
    "Metronidazole alone":
      "==Metronidazole alone== misses the aerobic streptococci in mouth flora that also cause aspiration pneumonia.",
    "IV vancomycin plus meropenem":
      "==Vancomycin plus meropenem== is far too broad for community aspiration without MRSA or Pseudomonas risk.",
    "Antifungal therapy":
      "==Antifungal therapy== does not treat bacterial aspiration from mouth flora.",
    "Bronchoscopy with lavage before any antibiotic":
      "==Bronchoscopy before antibiotics== delays treatment. Aspiration without abscess or empyema is treated as community-acquired pneumonia.",
  },
  'ic_pulm-2d94b75faa': {
    "Placing a nasogastric tube for all feeds":
      "==A nasogastric tube for all feeds== does not prevent aspiration of saliva or refluxed feeds.",
    "A prokinetic agent":
      "==A prokinetic agent== speeds gastric emptying but does not fix swallowing after a stroke.",
    "Lying flat after meals":
      "==Lying flat after meals== increases reflux and aspiration. She should sit upright.",
    "Probiotic medication":
      "==Probiotic medication== has no effect on swallowing safety.",
  },
  'ic_pulm-49389e07ae': {
    "Antibiotics alone":
      "==Antibiotics alone== do not clear a complicated effusion. Low pH, low glucose and loculation mean the fluid must be drained.",
    "Repeat diagnostic thoracentesis in a week":
      "==Repeat thoracentesis in a week== delays care while the effusion organizes into a thick peel.",
    "Diuretics":
      "==Diuretics== treat transudates from heart failure. This is an infected exudate.",
    "Pleurodesis":
      "==Pleurodesis== fuses the pleura for recurrent malignant effusions. It is not for infection.",
  },
  'ic_pulm-9e913df023': {
    "Trial of furosemide":
      "==A furosemide trial== fits heart failure, which causes bilateral effusions. He has no signs of heart failure.",
    "Start antibiotics":
      "==Starting antibiotics== assumes infection, but there is no fever and the weight loss suggests cancer.",
    "Chest tube for drainage only":
      "==Chest tube for drainage only== relieves symptoms but skips the fluid analysis needed for diagnosis.",
    "Repeat chest x-ray in a month":
      "==Repeat x-ray in a month== delays the diagnosis of a likely malignant effusion.",
  },
  'ic_pulm-3944cd30a4': {
    "Bacterial empyema":
      "==Bacterial empyema== has mostly neutrophils, low pH and often a positive Gram stain or culture.",
    "Heart failure":
      "==Heart failure== causes transudates, usually bilateral.",
    "Rheumatoid pleurisy":
      "==Rheumatoid pleurisy== has very low glucose, usually in men with known rheumatoid arthritis.",
    "Pancreatitis":
      "==Pancreatitis== causes a left exudate with high amylase. A smear is often negative in TB pleuritis; high ADA with lymphocytes is the clue.",
  },
  'ic_pulm-5aeb207f68': {
    "Immediate thoracotomy":
      "==Immediate thoracotomy== is not first-line. A pancreaticopleural fistula usually closes with bowel rest or ductal stenting.",
    "Four-drug antituberculous therapy":
      "==Four-drug TB therapy== treats tuberculous pleuritis, which has lymphocytes and a high ADA, not high amylase.",
    "Pleurodesis with talc":
      "==Talc pleurodesis== is for recurrent malignant effusions and does not stop pancreatic fluid leaking.",
    "IV antifungals":
      "==IV antifungals== are not indicated. High amylase points to a pancreatic leak.",
  },
  'ic_pulm-293255c721': {
    "Oral amoxicillin and observation":
      "==Oral amoxicillin and observation== fails a loculated effusion with ongoing fever. Thick fluid must be drained.",
    "Switch to azithromycin":
      "==Switching to azithromycin== does not treat empyema. The problem is undrained pus, not the wrong drug.",
    "Bronchoscopy":
      "==Bronchoscopy== looks inside the airways. Empyema is in the pleural space.",
    "Repeat x-ray in 2 weeks":
      "==Repeat x-ray in 2 weeks== delays drainage of infected fluid.",
  },
  'ic_pulm-c48a12b70e': {
    "Azithromycin":
      "==Azithromycin== does not cover the anaerobes of a lung abscess after aspiration.",
    "Isoniazid, rifampin, pyrazinamide and ethambutol":
      "==Four-drug TB therapy== treats tuberculosis. Putrid sputum after seizures and alcohol points to an anaerobic abscess.",
    "Fluconazole":
      "==Fluconazole== treats Candida and Cryptococcus. Fungi are not the cause of a putrid aspiration abscess.",
    "Surgical lobectomy now":
      "==Surgical lobectomy now== is for abscesses that fail long antibiotic therapy. Most heal with antibiotics alone.",
  },
  'ic_pulm-c9d4c2474f': {
    "Immediate large-bore chest tube":
      "==A large-bore chest tube== is for large or unstable pneumothoraces. A rim under 2 cm in a stable patient can be observed.",
    "Needle decompression in the second space":
      "==Needle decompression== is for tension pneumothorax with hypotension. He is stable.",
    "Pleurodesis":
      "==Pleurodesis== prevents recurrence after a second episode or ongoing air leak. It is not for a first small pneumothorax.",
    "Thoracotomy":
      "==Thoracotomy== is open surgery. Persistent leaks are treated by VATS, not this.",
  },
  'ic_pulm-74560ba6c7': {
    "Portable chest x-ray before anything else":
      "==An x-ray before anything else== delays treatment. A bright transilluminated chest with mediastinal shift means tension pneumothorax.",
    "Increase ventilator pressures":
      "==Increasing ventilator pressures== pumps more air into the pleural space and worsens the tension.",
    "Give surfactant":
      "==Surfactant== treats respiratory distress syndrome. It does not relieve trapped pleural air.",
    "Reintubate the infant":
      "==Reintubating== addresses tube problems. Breath sounds absent on one side with shifted heart sounds point to the pleura.",
  },
  'ic_pulm-7a9258ef4a': {
    "CT of the chest":
      "==CT of the chest== is accurate but needs a stable patient. She is hypotensive.",
    "Arterial blood gas":
      "==Arterial blood gas== shows hypoxia but cannot locate a pneumothorax.",
    "Upright chest x-ray in radiology":
      "==An upright x-ray in radiology== means moving an unstable patient. Ultrasound shows absent lung sliding at the bedside.",
    "Ventilation-perfusion scan":
      "==Ventilation-perfusion scan== looks for pulmonary embolism. It takes time and does not show pneumothorax.",
  },
  'ic_pulm-30cc974039': {
    "Emergency thoracotomy":
      "==Emergency thoracotomy== is for massive bleeding or trauma. Spontaneous pneumomediastinum is benign and resolves.",
    "Chest tubes placed on both sides of the chest":
      "==Bilateral chest tubes== drain the pleural space. Air in the mediastinum does not need drainage.",
    "Urgent esophagogastroduodenoscopy":
      "==Urgent endoscopy== looks for esophageal rupture after vomiting, with fever and pain. An asthma attack with neck crepitus is airway leak.",
    "Pericardiocentesis":
      "==Pericardiocentesis== drains pericardial fluid. The crunching sound (Hamman sign) comes from mediastinal air.",
  },
  'ic_pulm-bd3bc91b70': {
    "Give systemic thrombolysis":
      "==Systemic thrombolysis== is for PE with hypotension. His blood pressure is normal, so the bleeding risk outweighs the benefit.",
    "Place an IVC filter":
      "==An IVC filter== is only for patients who cannot be anticoagulated. He has no bleeding risk.",
    "Check a D-dimer":
      "==A D-dimer== is for low-probability patients. After surgery with a swollen calf and hypoxia, the probability is high and D-dimer is already raised.",
    "Order a V/Q scan first":
      "==A V/Q scan first== delays treatment. When suspicion is high and bleeding risk low, start anticoagulation while waiting for imaging.",
  },
  'ic_pulm-3557f9dff0': {
    "CT pulmonary angiography":
      "==CT pulmonary angiography== is for intermediate or high probability. Her Wells score is low, so a negative D-dimer can rule out PE without radiation.",
    "Ventilation-perfusion scan":
      "==A V/Q scan== is for patients who cannot have contrast. It is not the first step at low probability.",
    "Lower limb ultrasound":
      "==Lower limb ultrasound== looks for DVT. She has no leg swelling.",
    "Echocardiogram":
      "==Echocardiogram== shows right heart strain in large PEs. It cannot rule out PE at low probability.",
  },
  'ic_pulm-ef947d0caa': {
    "CT pulmonary angiography":
      "==CT pulmonary angiography== needs IV contrast, which risks worsening her kidney injury.",
    "D-dimer alone":
      "==D-dimer alone== can rule out PE at low probability but cannot confirm it, and it is often raised in older adults.",
    "Chest x-ray alone":
      "==A chest x-ray alone== is usually normal or nonspecific in PE. It cannot diagnose it.",
    "Pulmonary angiography with contrast":
      "==Contrast pulmonary angiography== is invasive and also needs contrast. A V/Q scan uses no contrast.",
  },
  'ic_pulm-de0964dfa3': {
    "Lobar pneumonia":
      "==Lobar pneumonia== causes fever and consolidation with air bronchograms, not a filling defect in a pulmonary artery.",
    "Lung metastasis from breast cancer":
      "==Lung metastasis== appears as round nodules. The arrow marks a clot in the artery, and the wedge-shaped opacity is the infarct.",
    "Malignant pleural mesothelioma":
      "==Malignant mesothelioma== causes pleural thickening after asbestos exposure, not an artery filling defect.",
    "Pneumothorax":
      "==Pneumothorax== shows air in the pleural space without lung markings. Cancer raises clot risk, and this is PE with infarction.",
  },
  'ic_pulm-7a28fe5c52': {
    "Right middle lobe bacterial pneumonia":
      "==Right middle lobe pneumonia== causes high fever and cough. A wedge-shaped pleural-based opacity after surgery is a Hampton hump.",
    "Congestive heart failure":
      "==Heart failure== causes bilateral edema, effusions and an enlarged heart, not a single wedge-shaped opacity.",
    "Lung abscess":
      "==Lung abscess== has a cavity with an air-fluid level after aspiration.",
    "Tension pneumothorax":
      "==Tension pneumothorax== causes collapse with mediastinal shift and shock, not a peripheral opacity with fever.",
  },
  'ic_pulm-6e527aac97': {
    "S1Q3T3 pattern":
      "==S1Q3T3== is classic for PE, but it appears in only about 10-20% of cases. It is not the most common finding.",
    "New right bundle branch block":
      "==New right bundle branch block== reflects right heart strain in large PEs. It is much less common than tachycardia.",
    "ST elevation in V1-V4":
      "==ST elevation in V1-V4== suggests an anterior MI. PE can cause T inversions in these leads, not ST elevation.",
    "Atrial flutter":
      "==Atrial flutter== can occur in PE but is uncommon. Sinus tachycardia is the most common ECG finding.",
  },
  'ic_pulm-09989c7fde': {
    "Anticoagulation alone":
      "==Anticoagulation alone== stops new clot but does not dissolve existing clot fast enough to save a patient in shock.",
    "IVC filter only":
      "==An IVC filter only== prevents new emboli from the legs. It does not relieve the clot already blocking the lungs.",
    "Aspirin":
      "==Aspirin== is an antiplatelet drug. It does not treat venous clot.",
    "Observation in the ward":
      "==Observation on the ward== is unsafe. Massive PE with hypotension carries high mortality and needs thrombolysis.",
  },
  'ic_pulm-83f0d57159': {
    "Full-dose heparin":
      "==Full-dose heparin== is contraindicated 10 days after a hemorrhagic stroke. It risks fatal rebleeding.",
    "Systemic thrombolysis":
      "==Systemic thrombolysis== is absolutely contraindicated after recent intracranial bleeding.",
    "Warfarin alone":
      "==Warfarin alone== is still anticoagulation, with the same bleeding risk.",
    "No treatment":
      "==No treatment== leaves a proximal DVT that can send a fatal PE. A filter protects him until anticoagulation is safe.",
  },
  'ic_pulm-471b89574e': {
    "Inferior wall myocardial infarction":
      "==Inferior MI== can cause hypotension, but a new right bundle branch block with distended neck veins after surgery points to PE.",
    "Cardiac tamponade from surgery":
      "==Cardiac tamponade== causes hypotension and distended neck veins, but hip surgery does not put blood around the heart.",
    "Fat embolism syndrome":
      "==Fat embolism syndrome== causes hypoxia, confusion and a petechial rash 1-3 days after long bone fracture, not sudden collapse with RBBB.",
    "Septic shock":
      "==Septic shock== causes warm extremities, fever and low neck veins. Distended neck veins mean right heart failure.",
  },
  'ic_pulm-c17686955c': {
    "D-dimer alone":
      "==D-dimer alone== is for low-probability patients. He has a high probability, and only imaging can confirm DVT.",
    "Venography":
      "==Venography== is invasive and uses contrast. Ultrasound has replaced it.",
    "CT of the leg":
      "==CT of the leg== is not the standard test for DVT.",
    "Ankle-brachial index of both legs":
      "==Ankle-brachial index== tests arterial disease. A swollen, tender calf after bed rest suggests venous clot.",
  },
  'ic_pulm-fbc01748f2': {
    "Arm x-ray":
      "==Arm x-ray== shows bones. It can show a cervical rib, but it does not show the clot.",
    "D-dimer only":
      "==D-dimer only== cannot confirm the diagnosis when suspicion is high.",
    "Nerve conduction study of the arm":
      "==Nerve conduction study== tests neurogenic thoracic outlet syndrome, which causes numbness and weakness, not swelling.",
    "MRI of the shoulder and rotator cuff":
      "==Shoulder MRI== looks at the rotator cuff. A swollen, dusky arm in a thrower is Paget-Schroetter syndrome, an effort-induced vein clot.",
  },
  'ic_pulm-7350ea0acb': {
    "2 weeks":
      "==2 weeks== is too short. Recurrence is high if treatment stops before 3 months.",
    "6 weeks":
      "==6 weeks== is shorter than the minimum standard of 3 months for DVT.",
    "Lifelong":
      "==Lifelong treatment== is for unprovoked or recurrent clots or ongoing risk. Her clot was provoked by temporary factors that are now gone.",
    "Until the D-dimer is normal":
      "==Until D-dimer is normal== is not the standard guide to treatment length.",
  },
  'ic_pulm-48bbc68a63': {
    "Factor V Leiden":
      "==Factor V Leiden== is the most common inherited clotting disorder, but a first clot at 68 makes hidden cancer more likely.",
    "Antiphospholipid syndrome":
      "==Antiphospholipid syndrome== causes clots and miscarriages, usually in younger patients.",
    "Nephrotic syndrome":
      "==Nephrotic syndrome== causes clots through urine protein loss with edema. Nothing suggests it here.",
    "Heparin-induced thrombocytopenia":
      "==Heparin-induced thrombocytopenia== needs recent heparin exposure, which he does not have.",
  },
  'ic_pulm-10f605cb64': {
    "Oral apixaban at home":
      "==Oral apixaban at home== is for uncomplicated DVT. A blue, blistered leg is phlegmasia cerulea dolens, which threatens the limb.",
    "Compression stockings and leg elevation":
      "==Compression and elevation== do not relieve a massive clot that is cutting off venous outflow.",
    "Aspirin":
      "==Aspirin== is too weak to treat venous clot.",
    "IVC filter alone":
      "==An IVC filter alone== prevents PE but does nothing for the limb at risk of gangrene.",
  },
  'ic_pulm-782b27e38f': {
    "Right lateral decubitus":
      "==Right lateral decubitus== moves the air bubble toward the right ventricular outflow tract. Left side down traps it in the right atrium.",
    "Sitting upright":
      "==Sitting upright== lets more air rise toward the right heart outflow and brain, and worsens the embolism.",
    "Prone":
      "==Prone positioning== does not trap the air away from the outflow tract.",
    "Flat on the back with both legs raised":
      "==Flat with legs raised== does not keep air away from the pulmonary outflow. Left side down with head down is standard.",
  },
  'ic_pulm-3b28e01566': {
    "Pulmonary embolism from a DVT":
      "==PE from a DVT== causes sudden hypoxia but not petechiae or confusion so early after injury.",
    "Hospital-acquired pneumonia":
      "==Hospital-acquired pneumonia== causes fever and a productive cough, not petechiae or confusion 2 days after a fracture.",
    "Head injury with bleeding":
      "==Head injury with bleeding== would cause confusion but not hypoxia and petechiae, and would appear earlier.",
    "Thrombotic thrombocytopenic purpura":
      "==TTP== causes fever, low platelets and hemolysis, not the timing after a long bone fracture.",
  },
  'ic_pulm-4bc69c857a': {
    "Cardiogenic pulmonary edema from fluids":
      "==Cardiogenic edema from fluids== would show poor heart function on echo. Hers is normal.",
    "Bilateral lobar pneumonia":
      "==Bilateral lobar pneumonia== causes fever and focal consolidation, not diffuse edema after pancreatitis.",
    "Pulmonary embolism":
      "==Pulmonary embolism== usually gives a near-normal x-ray, not bilateral opacities.",
    "Pleural effusions":
      "==Pleural effusions== blunt the angles but do not cause bilateral alveolar opacities with a PaO2/FiO2 of 140.",
  },
  'ic_pulm-5de56853b3': {
    "Tidal volume 12 mL/kg to keep the CO2 normal":
      "==12 mL/kg tidal volume== overstretches the lungs and raises mortality. Permissive hypercapnia is accepted.",
    "Zero PEEP to avoid barotrauma":
      "==Zero PEEP== lets alveoli collapse and reopen, damaging the lung and worsening hypoxia.",
    "FiO2 100% for the whole stay":
      "==FiO2 100% for the whole stay== causes oxygen toxicity. FiO2 should be lowered as soon as possible.",
    "High tidal volume with low PEEP":
      "==High tidal volume with low PEEP== is the most damaging combination in ARDS.",
  },
  'ic_pulm-225b7e951b': {
    "Higher tidal volume":
      "==Higher tidal volume== worsens lung injury and raises mortality in ARDS.",
    "Aggressive fluid loading":
      "==Aggressive fluid loading== worsens pulmonary edema. A conservative fluid strategy is preferred once shock resolves.",
    "Stopping PEEP":
      "==Stopping PEEP== collapses alveoli and worsens hypoxia.",
    "Daily chest physiotherapy alone":
      "==Chest physiotherapy alone== does not improve oxygenation or survival in ARDS. Prone positioning recruits the back of the lung.",
  },
  'ic_pulm-15daab6170': {
    "Chest x-ray and ECG":
      "==Chest x-ray and ECG== are part of preop assessment, but they do not predict how much lung function will remain after resection.",
    "Arterial PaCO2 alone":
      "==PaCO2 alone== is an outdated measure. Predicted postoperative FEV1 and DLCO are the standard.",
    "Peak flow and SpO2":
      "==Peak flow and SpO2== are too crude to predict breathing after a lobectomy.",
    "Hemoglobin and albumin":
      "==Hemoglobin and albumin== reflect nutrition and general fitness, not lung reserve.",
  },
  'ic_pulm-630d26210f': {
    "Adenocarcinoma":
      "==Adenocarcinoma== is usually peripheral and is the most common type in non-smokers. It does not usually cause hypercalcemia.",
    "Small cell carcinoma":
      "==Small cell carcinoma== is central but causes SIADH or Cushing syndrome, not PTHrP hypercalcemia.",
    "Large cell carcinoma":
      "==Large cell carcinoma== is peripheral and can make hCG. It is not the classic cause of hypercalcemia.",
    "Bronchial carcinoid":
      "==Bronchial carcinoid== causes wheeze and recurrent pneumonia in younger patients. A central mass with PTHrP points to squamous.",
  },
  'ic_pulm-c46200648d': {
    "CT-guided biopsy":
      "==CT-guided biopsy== is risky and unnecessary. A nodule unchanged for 2 years or more is benign.",
    "PET scan":
      "==A PET scan== is for indeterminate nodules over 8 mm without stability. This one is proven stable.",
    "Surgical excision":
      "==Surgical excision== is for suspicious nodules. Three years without growth means benign.",
    "CT every 3 months":
      "==CT every 3 months== adds radiation without benefit. Stability over 2 years ends follow-up for solid nodules.",
  },
  'ic_pulm-b9c886d596': {
    "Repeat CT in 12 months":
      "==Repeat CT in 12 months== delays treatment of a likely cancer. A large spiculated nodule in a smoker has a high cancer risk.",
    "No follow-up needed":
      "==No follow-up== ignores a high-risk nodule.",
    "Sputum cytology only":
      "==Sputum cytology only== has low sensitivity for peripheral nodules and cannot rule out cancer.",
    "Course of antibiotics and repeat x-ray":
      "==Antibiotics and repeat x-ray== fit an infection. A spiculated nodule in a smoker with no symptoms is cancer until proven otherwise.",
  },
  'ic_pulm-a3c16b8869': {
    "Adenocarcinoma":
      "==Adenocarcinoma== has spiculated margins, without benign calcification.",
    "Metastasis":
      "==Metastasis== appears as several round nodules, usually without popcorn calcification.",
    "Squamous cell carcinoma":
      "==Squamous cell carcinoma== is central and can cavitate, without popcorn calcification.",
    "Lung abscess":
      "==Lung abscess== has a cavity with an air-fluid level after aspiration. Popcorn calcification is a hamartoma, from cartilage.",
  },
  'ic_pulm-059a383931': {
    "Phrenic nerve":
      "==The phrenic nerve== causes diaphragm paralysis, not Horner syndrome or hand weakness.",
    "Left recurrent laryngeal nerve in the chest":
      "==The left recurrent laryngeal nerve== causes hoarseness. It loops under the aortic arch, far from a right apical tumor.",
    "Superior vena cava":
      "==The superior vena cava== causes facial swelling and dilated chest veins, not Horner syndrome.",
    "Upper trunk of the brachial plexus (C5-C6)":
      "==Upper trunk (C5-C6)== injury weakens the shoulder and biceps. Ulnar-side hand symptoms point to C8-T1, the lower plexus.",
  },
  'ic_pulm-5974cc9c00': {
    "Small cell carcinoma":
      "==Small cell carcinoma== occurs almost only in heavy smokers and spreads early. It is not typical in a young non-smoker.",
    "Hamartoma":
      "==Hamartoma== is usually peripheral with popcorn calcification, and rarely blocks a bronchus.",
    "Foreign body":
      "==A foreign body== does not enhance on CT and is unlikely in a young adult without a choking episode.",
    "Asthma":
      "==Asthma== causes diffuse wheeze, not a single enhancing mass or pneumonia in the same lobe.",
  },
  'ic_pulm-b0df747851': {
    "Radical neck dissection immediately":
      "==Immediate radical neck dissection== skips finding the primary tumor, which changes the whole treatment plan.",
    "Chemotherapy without further work-up":
      "==Chemotherapy without work-up== is premature. Most hidden primaries are found in the tonsils or tongue base.",
    "Thyroid ultrasound and fine-needle aspiration":
      "==Thyroid ultrasound with FNA== looks for thyroid cancer. Squamous cell carcinoma comes from the upper aerodigestive tract.",
    "PET scan alone and observe":
      "==PET alone and observe== may help, but panendoscopy with directed biopsies is needed.",
  },
  'ic_pulm-f79a96704f': {
    "Peritonsillar abscess":
      "==Peritonsillar abscess== causes fever, trismus and a hot potato voice with uvula deviation, not a painless ulcer.",
    "Infectious mononucleosis":
      "==Infectious mononucleosis== causes bilateral tonsil enlargement with fever and fatigue in teenagers.",
    "Nasopharyngeal carcinoma":
      "==Nasopharyngeal carcinoma== starts behind the nose with nosebleeds and middle ear fluid, not in the tonsil.",
    "Tonsillar lymphoma from Epstein-Barr virus":
      "==Tonsillar lymphoma== causes a smooth, enlarged tonsil, usually without an ulcer. HPV oropharyngeal cancer affects younger non-smokers.",
  },
  'ic_pulm-cbd15a8c58': {
    "Voice rest and review in 3 months":
      "==Voice rest for 3 months== delays diagnosis. Hoarseness over 3 weeks in a smoker needs the larynx examined.",
    "Course of antibiotics":
      "==Antibiotics== treat bacterial infection, which does not cause 6 weeks of hoarseness.",
    "Proton pump inhibitor trial only":
      "==A PPI trial only== is not appropriate before cancer is excluded in a smoker.",
    "Chest x-ray only":
      "==Chest x-ray only== looks for a lung tumor affecting the recurrent laryngeal nerve, but it misses vocal cord cancer.",
  },
  'ic_pulm-4353d2c43d': {
    "Human papillomavirus 16":
      "==HPV 16== causes oropharyngeal cancer of the tonsils and tongue base, not the nasopharynx.",
    "Cytomegalovirus":
      "==Cytomegalovirus== causes infections in immunocompromised patients, not head and neck cancers.",
    "Human herpesvirus 8":
      "==HHV-8== causes Kaposi sarcoma, usually in HIV.",
    "Hepatitis B virus":
      "==Hepatitis B== causes liver cancer, not tumors of the nasopharynx.",
  },
  'ic_pulm-939c80fb8f': {
    "Oral nystatin":
      "==Oral nystatin== treats thrush, which scrapes off. A patch that does not scrape off is leukoplakia.",
    "Reassurance":
      "==Reassurance== risks missing cancer. Leukoplakia on the floor of the mouth has a high risk of becoming malignant.",
    "HIV test only":
      "==HIV test only== fits hairy leukoplakia on the sides of the tongue. Smoking and drinking point to precancer.",
    "Topical steroid":
      "==A topical steroid== treats lichen planus or ulcers. It does not treat a premalignant patch.",
  },
  'ic_pulm-876a18717d': {
    "Biopsy for squamous cancer":
      "==Biopsy for squamous cancer== is not first. Corrugated plaques on the sides of the tongue are oral hairy leukoplakia, linked to HIV.",
    "Fungal culture":
      "==Fungal culture== looks for thrush, which scrapes off. These plaques do not.",
    "Vitamin B12 level":
      "==Vitamin B12== deficiency causes a smooth, red, sore tongue, not white plaques.",
    "Iron studies":
      "==Iron studies== look for iron deficiency, which causes a smooth tongue and angular cheilitis, not hairy leukoplakia.",
  },
  'ic_pulm-9066e1631b': {
    "Chest CT":
      "==Chest CT== is not needed. Postnasal drip, the most common cause of chronic cough, is treated empirically first.",
    "Proton pump inhibitor":
      "==A proton pump inhibitor== treats reflux cough. Throat drip with cobblestoning points to upper airway cough syndrome.",
    "Inhaled corticosteroid for cough-variant asthma":
      "==An inhaled steroid for cough-variant asthma== is a reasonable next step if antihistamines fail. The clues here point to postnasal drip.",
    "Bronchoscopy":
      "==Bronchoscopy== is invasive. It is reserved for when common causes have been treated without success.",
  },
  'ic_pulm-5615b43359': {
    "Chest CT":
      "==Chest CT== is not needed. Reversible obstruction on spirometry confirms asthma.",
    "Sweat chloride test for cystic fibrosis":
      "==Sweat chloride== tests for cystic fibrosis, which causes failure to thrive and recurrent infections, not reversible obstruction.",
    "Amoxicillin-clavulanate for two weeks":
      "==Amoxicillin-clavulanate== treats bacterial sinusitis or protracted bacterial bronchitis. Reversible obstruction is asthma.",
    "Watchful waiting only":
      "==Watchful waiting== leaves confirmed asthma untreated.",
  },
  'ic_pulm-d82969300d': {
    "Rebreathing into a paper bag during attacks":
      "==Rebreathing into a paper bag== can cause dangerous hypoxia and is no longer recommended.",
    "High-dose benzodiazepine":
      "==A high-dose benzodiazepine== risks oversedation and respiratory depression. A small dose is enough.",
    "IV calcium":
      "==IV calcium== is not needed. Tingling and carpal spasm come from respiratory alkalosis lowering ionized calcium, which corrects when breathing slows.",
    "Albuterol inhaler":
      "==Albuterol== treats bronchospasm. It worsens anxiety and fast breathing.",
  },
  'ic_pulm-16f80271c3': {
    "Oral NSAIDs and rest":
      "==NSAIDs and rest== may ease pain but do not remove nitrogen bubbles. Confusion and ataxia mean serious decompression sickness.",
    "Acetazolamide":
      "==Acetazolamide== prevents altitude sickness. It does not treat decompression sickness.",
    "Thrombolysis":
      "==Thrombolysis== dissolves blood clots. The problem is nitrogen gas bubbles.",
    "Commercial flight home for care":
      "==Flying home== lowers cabin pressure and expands the bubbles, worsening symptoms.",
  },
  'ic_pulm-1418293a8c': {
    "Acetazolamide alone":
      "==Acetazolamide alone== prevents and treats mild altitude sickness. Confusion and ataxia mean cerebral edema, which needs dexamethasone.",
    "Nifedipine":
      "==Nifedipine== treats high-altitude pulmonary edema, not cerebral edema.",
    "Furosemide":
      "==Furosemide== is not recommended. It can cause dehydration and low blood pressure.",
    "Morphine":
      "==Morphine== can cause respiratory depression and make hypoxia worse.",
  },
  'ic_pulm-47c68599b7': {
    "Pneumocystis pneumonia":
      "==Pneumocystis pneumonia== causes ground glass in the immunocompromised, but it does not cause hemoptysis or bloodier lavage.",
    "Acute pulmonary embolism":
      "==Acute pulmonary embolism== can cause hemoptysis, but it does not cause diffuse ground glass or falling hemoglobin with bloody lavage.",
    "Lupus pleuritis":
      "==Lupus pleuritis== causes pleuritic pain and effusions, not diffuse opacities with hemoptysis.",
    "Cardiogenic pulmonary edema":
      "==Cardiogenic edema== causes frothy pink sputum and heart failure signs. Lavage does not get progressively bloodier.",
  },
  'ic_pulm-870a84124f': {
    "Nasal CPAP":
      "==Nasal CPAP== needs open nasal passages. Bilateral choanal atresia blocks both nostrils, so the air cannot get through.",
    "Prostaglandin E1 infusion":
      "==Prostaglandin E1== keeps the ductus open in duct-dependent heart disease. Her heart exam is normal, and crying relieves her cyanosis.",
    "Supplemental oxygen by nasal cannula":
      "==Oxygen by nasal cannula== cannot pass blocked choanae. Newborns breathe through the nose, so the mouth must be held open.",
    "Emergency echocardiogram only":
      "==Echocardiogram only== looks for heart disease. Cyanosis that improves with crying is the classic sign of choanal atresia.",
  },
  'ic_pulm-8f75fa6d17': {
    "TBX1":
      "==TBX1== is deleted in DiGeorge syndrome: thymic aplasia, low calcium and conotruncal defects, not coloboma with choanal atresia.",
    "FBN1":
      "==FBN1== causes Marfan syndrome, with lens dislocation and aortic root dilation, not coloboma.",
    "PAX6":
      "==PAX6== causes aniridia, with missing iris tissue and WAGR. It is not linked to choanal atresia.",
    "COL4A5":
      "==COL4A5== causes Alport syndrome, with hearing loss and nephritis. Coloboma, heart defects and choanal atresia are CHARGE syndrome.",
  },
  'ic_pulm-4cb194d63e': {
    "Reassurance and discharge":
      "==Reassurance and discharge== misses an aspirated foreign body. Choking followed by one-sided wheeze is aspiration until proven otherwise.",
    "Repeat x-ray in a week":
      "==A repeat x-ray in a week== delays removal. Peanuts are usually radiolucent, so a normal x-ray does not rule them out.",
    "Inhaled albuterol trial":
      "==An albuterol trial== treats asthma. One-sided wheeze after choking is a mechanical blockage.",
    "Oral antibiotics":
      "==Oral antibiotics== treat post-obstructive pneumonia but leave the foreign body in place.",
  },
  'ic_pulm-71e6dc787e': {
    "Acute bacterial sinusitis":
      "==Acute bacterial sinusitis== is usually bilateral with fever, congestion and cough, not a foul discharge from one side in a well child.",
    "Allergic rhinitis":
      "==Allergic rhinitis== causes clear, bilateral discharge with sneezing and itch.",
    "Nasopharyngeal carcinoma":
      "==Nasopharyngeal carcinoma== is extremely rare in a 3-year-old and affects adults from endemic areas.",
    "Juvenile angiofibroma":
      "==Juvenile angiofibroma== causes nosebleeds and obstruction in adolescent boys, not a foul discharge in a toddler.",
  },
  'ic_pulm-a405f152b2': {
    "Antibiotics alone":
      "==Antibiotics alone== may be started for possible sepsis, but they do not treat surfactant deficiency, which causes the ground-glass lungs.",
    "Inhaled nitric oxide":
      "==Inhaled nitric oxide== treats persistent pulmonary hypertension. It is not first-line for preterm respiratory distress syndrome.",
    "Observation in room air":
      "==Room air observation== is unsafe. A 29-week baby with grunting and cyanosis needs respiratory support.",
    "Diuretics":
      "==Diuretics== treat fluid overload. RDS comes from a lack of surfactant, not excess fluid.",
  },
  'ic_pulm-4c3b0d1518': {
    "Surfactant given through an endotracheal tube":
      "==Surfactant by endotracheal tube== treats preterm RDS. Transient tachypnea is fluid in the lungs of a term baby.",
    "IV antibiotics for 10 days":
      "==10 days of IV antibiotics== are not indicated. He is mildly ill with no sepsis risk factors.",
    "Inhaled nitric oxide":
      "==Inhaled nitric oxide== treats pulmonary hypertension with severe hypoxia. His SpO2 is 95% on room air.",
    "Emergency surgery":
      "==Emergency surgery== is for structural problems like a diaphragmatic hernia. The x-ray shows fluid in the fissures, typical of retained lung fluid after cesarean.",
  },
  'ic_pulm-60e99abe05': {
    "Prostaglandin E1 infusion":
      "==Prostaglandin E1== keeps the ductus open for duct-dependent heart lesions. The echo shows a normal heart.",
    "Indomethacin":
      "==Indomethacin== closes the ductus. It does not lower pulmonary pressure.",
    "Surfactant alone":
      "==Surfactant alone== helps meconium aspiration, but clear lungs with a pre/post-ductal SpO2 gap point to pulmonary hypertension.",
    "Fluid restriction with diuretics":
      "==Fluid restriction with diuretics== does not relax constricted pulmonary arteries.",
  },
  'ic_pulm-c48e750043': {
    "Bag-mask ventilation for several minutes":
      "==Bag-mask ventilation== pushes air into the stomach and bowel in the chest, compressing the lungs further.",
    "Chest x-ray before anything else":
      "==A chest x-ray first== delays airway control in a baby with severe distress and a likely diaphragmatic hernia.",
    "Immediate surgery":
      "==Immediate surgery== is not done first. The baby is stabilized for days before repair.",
    "Nasal CPAP":
      "==Nasal CPAP== also pushes air into the herniated bowel. Intubation with a gastric tube is required.",
  },
  'ic_pulm-d14710b89b': {
    "Cystic fibrosis":
      "==Cystic fibrosis== is a genetic disease. Prematurity does not cause it.",
    "Choanal atresia":
      "==Choanal atresia== is a congenital blockage of the nasal passages, not a result of prematurity.",
    "Laryngomalacia":
      "==Laryngomalacia== is a soft larynx that causes stridor in infants. It is not linked to oxygen need after prematurity.",
    "Neonatal diabetes":
      "==Neonatal diabetes== is rare and genetic. Bronchopulmonary dysplasia damages the lung vessels and causes pulmonary hypertension.",
  },
  'ic_pulm-51ffe75ebc': {
    "Neonatal sepsis":
      "==Neonatal sepsis== causes temperature instability and poor feeding. It does not explain a hematocrit of 69%.",
    "Respiratory distress syndrome alone":
      "==RDS alone== can occur in infants of diabetic mothers, but it does not cause plethora and a high hematocrit.",
    "Congenital heart disease":
      "==Congenital heart disease== can occur with maternal diabetes, but plethora and a hematocrit of 69% point to polycythemia.",
    "Hemolytic disease of the newborn from Rh":
      "==Rh hemolytic disease== causes anemia and jaundice, the opposite of polycythemia.",
  },
  'ic_pulm-5cbeb46bba': {
    "Methylphenidate":
      "==Methylphenidate== treats ADHD. His inattention comes from poor sleep, which surgery can fix.",
    "Desmopressin at night for the wetting":
      "==Desmopressin for wetting== treats the symptom, not the sleep apnea causing it.",
    "Nasal steroid only":
      "==A nasal steroid only== may help mild adenoid enlargement, but large tonsils with apneas need surgery.",
    "Home oxygen":
      "==Home oxygen== does not relieve the obstruction. Tonsillectomy and adenoidectomy cures most childhood sleep apnea.",
  },
  'ic_pulm-352e288eb5': {
    "EEG and start an antiseizure drug today":
      "==EEG and an antiseizure drug== treat epilepsy. Breath-holding spells start with crying and are not seizures.",
    "Echocardiogram":
      "==Echocardiogram== is not needed with a normal exam and a classic history triggered by emotion.",
    "Brain MRI":
      "==Brain MRI== is not needed for breath-holding spells, which are benign and outgrown.",
    "Holter monitor":
      "==Holter monitor== is reserved for pallid spells with unclear history. Iron deficiency worsens spells, and iron reduces them.",
  },
  'ic_pulm-09af76abf5': {
    "Place the baby on the side to sleep":
      "==Side sleeping== is unstable, and babies can roll onto their stomachs.",
    "Share the bed with the baby":
      "==Bed sharing== raises the risk of suffocation. Room sharing without bed sharing is advised.",
    "Use soft pillows and bumpers":
      "==Soft pillows and bumpers== raise the risk of suffocation and rebreathing.",
    "Keep the room warm with heavy blankets":
      "==Overheating with heavy blankets== raises SIDS risk. Keep the room comfortable without loose bedding.",
  },
  'ic_pulm-bfc6ea4624': {
    "Discharge home now":
      "==Discharge now== risks missing delayed pulmonary edema, which can appear hours after submersion.",
    "Intubate to protect the lungs":
      "==Intubation== is for those with poor breathing or a falling consciousness level. He is well.",
    "Start prophylactic antibiotics for aspiration":
      "==Prophylactic antibiotics== are not recommended after drowning without signs of infection.",
    "Give IV furosemide":
      "==IV furosemide== does not treat drowning-related lung injury.",
  },
  'ic_pulm-0283341390': {
    "Submersion for more than 5 minutes":
      "==Submersion over 5 minutes== predicts a poor outcome. The brain tolerates only minutes of hypoxia.",
    "Arterial pH of 6.9":
      "==An arterial pH of 6.9== reflects severe acidosis from prolonged hypoxia and predicts a poor prognosis.",
    "Prolonged CPR before return of pulse":
      "==Prolonged CPR before a pulse== (over 25 minutes) predicts poor neurologic recovery.",
    "Delayed start of CPR":
      "==Delayed start of CPR== lengthens brain hypoxia. Purposeful movement on arrival shows the brain is working.",
  },
  'ic_pulm-ab66eb19af': {
    "The night before surgery":
      "==The night before surgery== is too late to help the airways, and carbon monoxide only begins to clear.",
    "Only after surgery":
      "==Only after surgery== misses the chance to lower risk. Quitting before improves mucus clearance.",
    "One week before surgery":
      "==One week before== is not long enough for full airway recovery, though even short stops help.",
    "Stopping before surgery makes no difference":
      "==No difference== is wrong. Quitting 4-8 weeks before cuts pulmonary complications.",
  },
  'ic_pulm-699d677a52': {
    "Pulmonary embolism":
      "==Pulmonary embolism== can cause hypoxia and alkalosis, but reduced breath sounds at both bases 2 days after upper abdominal surgery points to collapse.",
    "Aspiration pneumonia":
      "==Aspiration pneumonia== causes fever and focal consolidation, usually right-sided, not bilateral basal changes.",
    "Residual anesthetic effect":
      "==Residual anesthetic effect== would cause hypoventilation, not respiratory alkalosis 2 days later.",
    "Bronchospasm":
      "==Bronchospasm== causes wheeze. Atelectasis is the most common cause of low-grade fever early after surgery.",
  },
  'ic_pulm-082585761b': {
    "Measure his peak expiratory flow each day":
      "==Measuring daily peak flow== uses a peak flow meter, which tracks asthma. It does not keep alveoli open.",
    "Deliver bronchodilators":
      "==Delivering bronchodilators== uses a nebulizer or inhaler. This device has no medicine in it.",
    "Diagnose pulmonary embolism":
      "==Diagnosing PE== needs CT angiography or a V/Q scan. A breathing device cannot show clots.",
    "Provide supplemental oxygen":
      "==Supplemental oxygen== comes from a cannula or mask. An incentive spirometer encourages slow deep breaths to reopen collapsed alveoli.",
  },
  'ic_pulm-b0cf00c136': {
    "CPAP as the main treatment for collapse":
      "==CPAP as the main treatment== holds alveoli open but cannot clear the thick secretions blocking the airways.",
    "Immediate intubation":
      "==Immediate intubation== is for respiratory failure. A stable patient with retained secretions needs clearance, not a tube.",
    "IV antibiotics":
      "==IV antibiotics== treat pneumonia with fever and purulent sputum. White sputum with a weak cough means retained secretions.",
    "Bronchodilators only":
      "==Bronchodilators only== relax airway smooth muscle but do not clear mucus plugs from a collapsed segment.",
  },
  'ic_pulm-ff7626488d': {
    "Surgical rib fixation now":
      "==Surgical rib fixation== may be done later in some cases, but it is not first.",
    "Immediate intubation in all flail chest cases":
      "==Intubation in all flail chest== is not needed. Many do well with pain control and oxygen.",
    "Chest wall strapping":
      "==Chest wall strapping== restricts breathing and raises pneumonia risk.",
    "Bed rest without analgesia":
      "==Bed rest without analgesia== leads to shallow breathing, atelectasis and pneumonia.",
  },
  'ic_pulm-844b6f0f4b': {
    "Chest tube":
      "==Chest tube== is for a pneumothorax or hemothorax. She has neither, so a tube adds only risk.",
    "Rib binding":
      "==Rib binding== stops the chest from expanding, which causes atelectasis and pneumonia.",
    "Prophylactic antibiotics":
      "==Prophylactic antibiotics== do not prevent pneumonia after rib fractures. Pain-free deep breathing does.",
    "Bed rest for 2 weeks":
      "==Bed rest for 2 weeks== causes atelectasis, clots and deconditioning. Pain control lets her breathe deeply and cough.",
  },
  'ic_pulm-192862b762': {
    "Observe and repeat x-ray":
      "==Observation and repeat x-ray== is unsafe. Over 1,500 mL of immediate drainage means major bleeding.",
    "Second chest tube only":
      "==A second chest tube only== does not stop the bleeding source.",
    "Needle decompression":
      "==Needle decompression== is for tension pneumothorax. This is massive hemothorax.",
    "Pleurodesis":
      "==Pleurodesis== is for recurrent effusions. It has no role in acute bleeding.",
  },
  'ic_pulm-6c8a2e06bd': {
    "CT of the chest and abdomen before anything":
      "==CT before anything== takes an unstable patient into the scanner. Hypotension needs bedside assessment first.",
    "Discharge after observation":
      "==Discharge after observation== ignores hypotension after a high-speed crash, which means bleeding until proven otherwise.",
    "Bronchoscopy":
      "==Bronchoscopy== is used later for suspected airway injury. It is not part of the primary survey.",
    "Ventilation-perfusion scan":
      "==V/Q scan== looks for PE. eFAST, a chest x-ray and an ECG at the bedside find blood, pneumothorax and cardiac injury.",
  },
  'ic_pulm-a89c72a50a': {
    "Tension pneumothorax":
      "==Tension pneumothorax== would be relieved by the chest tube. A persistent leak with failure to re-expand points to an airway tear.",
    "Esophageal rupture":
      "==Esophageal rupture== causes pneumomediastinum but not a large air leak through a chest tube.",
    "Diaphragmatic rupture":
      "==Diaphragmatic rupture== shows bowel in the chest, not a continuous air leak.",
    "Pulmonary contusion":
      "==Pulmonary contusion== causes hypoxia and patchy opacities, not a massive air leak.",
  },
  'ic_pulm-cc10c29a27': {
    "High-volume IV crystalloid to keep pressure up":
      "==High-volume crystalloid== worsens edema in bruised lung. Fluids should be careful.",
    "Immediate thoracotomy":
      "==Immediate thoracotomy== is for massive bleeding or cardiac injury. Contusion heals with supportive care.",
    "Chest tube":
      "==A chest tube== drains air or blood. Contusion is bleeding within the lung tissue.",
    "IV antibiotics":
      "==IV antibiotics== are not needed without infection.",
  },
  'ic_pulm-247766af8f': {
    "Ventilation-perfusion scan":
      "==V/Q scan== looks for PE. It does not show the diaphragm.",
    "Echocardiogram":
      "==Echocardiogram== looks at the heart, not a diaphragmatic hernia.",
    "Bronchoscopy":
      "==Bronchoscopy== examines the airways. An NG tube above the diaphragm means the stomach is in the chest.",
    "Barium swallow alone":
      "==Barium swallow alone== shows the stomach position but not associated injuries.",
  },
  'ic_pulm-5c21e0885c': {
    "Methacholine challenge":
      "==Methacholine challenge== tests for asthma. Paradoxical abdominal motion is a diaphragm problem.",
    "Bronchoscopy":
      "==Bronchoscopy== examines the airways. Phrenic nerve injury after heart surgery weakens the diaphragm.",
    "Ventilation-perfusion scan":
      "==V/Q scan== looks for PE. It does not assess diaphragm movement.",
    "Sweat chloride test":
      "==Sweat chloride== tests for cystic fibrosis. It has nothing to do with dyspnea after surgery.",
  },
};
