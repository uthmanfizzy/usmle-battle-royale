'use strict';

// Inner Circle · Challenge · GI · Salivary Glands & Esophagus (notes pp. 469-476).
// Row shape: see ../../challenge.js.

module.exports = [
  {
    c: 'pseudoachalasia', topic: 'Pseudoachalasia', page: 472,
    stem: "A 71-year-old man has 3 months of progressive difficulty swallowing both solids and liquids, with regurgitation of undigested food at night. He has lost 11 kg. He smoked 40 pack-years. Barium swallow shows a dilated esophagus that tapers smoothly to a narrow gastroesophageal junction. Manometry shows absent peristalsis and incomplete relaxation of the lower esophageal sphincter. Upper endoscopy shows retained food in a dilated esophagus and a tight gastroesophageal junction that the scope passes with resistance; the mucosa looks normal and biopsies are benign.",
    options: ["CT of the chest and abdomen and endoscopic ultrasound", "Pneumatic dilation", "Laparoscopic Heller myotomy with partial fundoplication", "Botulinum toxin injection into the lower esophageal sphincter", "Nifedipine before meals"],
    why: [
      "Dilation treats primary achalasia, but here a hidden tumor has not been excluded; it would be right in a younger patient with a long history and a normal workup.",
      "Myotomy is definitive therapy for confirmed primary achalasia; operating before excluding a cardia cancer could miss a malignancy.",
      "Botox is for frail patients with primary achalasia who cannot have dilation or surgery; it does nothing for a submucosal cancer.",
      "Calcium channel blockers are a weak, last-resort option in primary achalasia, not a step that answers the real question here.",
    ],
    steps: [
      "Manometry pattern = achalasia physiology (absent peristalsis, LES fails to relax).",
      "But: age over 60, symptoms under 6 months, rapid weight loss, and resistance at the GE junction.",
      "Those features point to pseudoachalasia from a cancer at the cardia that endoscopic biopsies can miss.",
      "So image beyond the mucosa (CT, EUS) before any achalasia treatment.",
    ],
    reason: "The manometry looks like achalasia, but the story does not. An older smoker with a short history, marked weight loss and resistance to the scope at the gastroesophageal junction has pseudoachalasia until proven otherwise. A cancer at the cardia can infiltrate the sphincter from below the mucosa, so normal endoscopic biopsies do not exclude it. CT and endoscopic ultrasound look through the wall and around it.",
    clue: "Older age, symptoms under 6 months and rapid weight loss with achalasia physiology.",
    trap: "Treating the manometry result instead of the patient: normal superficial biopsies do not rule out an infiltrating cardia cancer.",
    take: "Achalasia picture + age over 60, short history, weight loss: exclude pseudoachalasia (CT, EUS) before treating.",
  },
  {
    c: 'boerhaave', topic: 'Esophageal perforation', page: 475,
    stem: "A 49-year-old man comes to the emergency department 4 hours after a night of heavy drinking. He vomited forcefully several times and then developed severe retrosternal pain radiating to his back. Temperature is 38.1 C, pulse 112/min, blood pressure 118/74 mm Hg and respirations 24/min. There is crepitus over the left supraclavicular area, and a crunching sound is heard with each heartbeat. Chest x-ray shows a small left pleural effusion and air outlining the mediastinum.\nECG: sinus tachycardia, no ST changes. Troponin: normal.",
    options: ["Water-soluble contrast esophagram", "Upper endoscopy", "Barium esophagram", "Coronary angiography", "Left chest tube and observation"],
    why: [
      "Endoscopy insufflates air and can enlarge a tear; it is used only when contrast studies are unclear or in the operating room.",
      "Barium causes a severe mediastinitis if it leaks; it is used only if the water-soluble study is negative and suspicion stays high.",
      "The ECG and troponin are normal and the findings point to the esophagus, not the coronaries.",
      "A chest tube drains the effusion but does not diagnose or close the perforation; it can be part of later management.",
    ],
    steps: [
      "Forceful vomiting, then chest pain: think Boerhaave.",
      "Subcutaneous emphysema, Hamman crunch, pneumomediastinum and a left effusion support a full-thickness tear.",
      "Confirm with a contrast study that is safe if it leaks: water-soluble (Gastrografin) first.",
      "Then NPO, broad-spectrum antibiotics and surgical consultation.",
    ],
    reason: "Retching followed by chest pain, fever, neck crepitus and a mediastinal crunch is spontaneous esophageal perforation. The left lower esophagus is the usual site, which is why the effusion is on the left. The diagnosis is confirmed with a water-soluble contrast esophagram, or CT with oral contrast, because water-soluble contrast is harmless to the mediastinum if it leaks.",
    clue: "Vomiting followed by chest pain with subcutaneous emphysema and pneumomediastinum.",
    trap: "Choosing endoscopy because it 'looks' directly: air insufflation can widen the tear.",
    take: "Suspected Boerhaave: water-soluble contrast esophagram (or CT with oral contrast), never endoscopy first.",
  },
  {
    c: 'eoe', topic: 'Eosinophilic esophagitis', page: 476,
    stem: "A 23-year-old man has had a piece of steak removed endoscopically from his esophagus for the second time in a year. He has asthma and seasonal allergies. Between episodes he eats slowly and drinks water with every bite. Endoscopy showed stacked concentric rings and linear furrows, with no tight stricture. He then took omeprazole 20 mg twice daily for 8 weeks. Repeat biopsies show 42 eosinophils per high-power field in the mid and distal esophagus. He asks what to do next.",
    options: ["Swallowed topical corticosteroid, such as budesonide", "Esophageal dilation of all the rings", "Laparoscopic Nissen fundoplication", "Oral prednisone 40 mg daily", "Double the dose of omeprazole for another 8 weeks"],
    why: [
      "Dilation treats a fixed stricture or persistent narrowing; it does not treat the inflammation and is not first-line without a tight stricture.",
      "Fundoplication treats refractory GERD with documented reflux, not eosinophilic inflammation.",
      "Systemic steroids work but have systemic side effects; topical swallowed steroids are as effective for the esophagus.",
      "He has already failed an adequate twice-daily PPI trial; more PPI is unlikely to help.",
    ],
    steps: [
      "Young atopic man + food impaction + rings and furrows = eosinophilic esophagitis.",
      "15 or more eosinophils per HPF confirms it.",
      "PPI is one first-line option; he failed it.",
      "Next: swallowed topical steroid or an elimination diet; dilation only for strictures.",
    ],
    reason: "Recurrent food impaction in an atopic young man with esophageal rings and furrows is eosinophilic esophagitis. The diagnosis is confirmed by 15 or more eosinophils per high-power field. First-line options are a PPI, a swallowed topical steroid, or dietary elimination. Since twice-daily PPI failed, a swallowed topical steroid is next.",
    clue: "Over 15 eosinophils per HPF persisting after an 8-week twice-daily PPI trial.",
    trap: "Dilating every ring: dilation relieves narrowing but leaves the inflammation untreated.",
    take: "EoE not responding to PPI: swallowed budesonide or fluticasone (or elimination diet); dilate only strictures.",
  },
  {
    c: 'hiv-esophagitis', topic: 'Infectious esophagitis', page: 474,
    stem: "A 36-year-old man with HIV who stopped his antiretroviral therapy a year ago has severe pain on swallowing for 3 weeks. His CD4 count is 38/mm3. He was given fluconazole 200 mg daily 14 days ago, which he took as directed, but the pain is unchanged and he can barely drink. There is no oral thrush. He has lost 4 kg. Temperature is 37.9 C. The rest of the examination is unremarkable.",
    options: ["Upper endoscopy with biopsies", "Increase fluconazole to 800 mg daily", "Start ganciclovir empirically", "Barium swallow", "Start oral prednisone"],
    why: [
      "Higher-dose fluconazole would be reasonable only for proven azole-sensitive Candida; failure of an adequate trial means another cause is likely.",
      "Empiric antivirals expose him to toxicity without knowing whether CMV, HSV or an idiopathic ulcer is the cause.",
      "Barium shows ulcers but cannot tell CMV from HSV or idiopathic ulcers, and cannot take a biopsy.",
      "Steroids treat idiopathic (aphthous) HIV ulcers, but only after biopsy excludes CMV and HSV.",
    ],
    steps: [
      "Odynophagia in advanced HIV: Candida is most common, so empiric fluconazole is the first step.",
      "No response after an adequate trial (7-14 days) means it is probably not Candida.",
      "CMV, HSV and idiopathic ulcers each need different treatment.",
      "Only endoscopy with biopsy distinguishes them.",
    ],
    reason: "Empiric fluconazole is the right first step for esophageal symptoms in advanced HIV because Candida is the most common cause. When an adequate trial fails, the likely causes are CMV (large shallow ulcers), HSV (small deep ulcers) or idiopathic ulcers. Their treatments differ (ganciclovir, acyclovir, steroids), so endoscopy with biopsy is needed.",
    clue: "No response after 2 weeks of fluconazole in a patient with a CD4 count under 50.",
    trap: "Escalating the antifungal or guessing an antiviral instead of getting tissue.",
    take: "HIV odynophagia not better after empiric fluconazole: endoscopy with biopsy.",
  },
  {
    c: 'oropharyngeal-dysphagia', topic: 'Dysphagia evaluation', page: 472,
    stem: "A 77-year-old woman had a left middle cerebral artery stroke 3 weeks ago and is in a rehabilitation unit. Since then she coughs and sometimes chokes when drinking water, and food occasionally comes out of her nose. She had right lower lobe pneumonia last week. She has no chest pain or regurgitation of old food. Her speech is slurred. A bedside water swallow test triggered coughing. Her family asks whether she needs a camera test of her stomach.",
    options: ["Videofluoroscopic swallow study", "Upper endoscopy", "Esophageal manometry", "Barium swallow of the esophagus", "Percutaneous gastrostomy tube placement now"],
    why: [
      "Endoscopy examines the esophagus and stomach; it is the first test for esophageal (not oropharyngeal) dysphagia.",
      "Manometry studies esophageal motility, such as achalasia, not the transfer of food from mouth to esophagus.",
      "A standard barium swallow focuses on the esophagus; it would be right for suspected esophageal dysphagia.",
      "A feeding tube may be needed later, but the swallow should be assessed first; many patients can eat safely with diet changes.",
    ],
    steps: [
      "Coughing, choking, nasal regurgitation right after swallowing = oropharyngeal (transfer) dysphagia.",
      "After a stroke this is neurogenic, with aspiration risk (she already had pneumonia).",
      "Test: modified barium (videofluoroscopic) swallow, which shows the oral and pharyngeal phases.",
      "It also guides safe diet textures and swallow therapy.",
    ],
    reason: "Coughing, choking and nasal regurgitation right after swallowing indicate oropharyngeal dysphagia, which is usually neurological, as after a stroke. The best test is a videofluoroscopic (modified barium) swallow study with a speech therapist. It shows aspiration and guides diet texture changes and swallow therapy.",
    clue: "Choking and nasal regurgitation right after swallowing following a stroke.",
    trap: "Reaching for endoscopy: it is the test for esophageal dysphagia, not oropharyngeal transfer problems.",
    take: "Oropharyngeal dysphagia: videofluoroscopic swallow study; esophageal dysphagia: endoscopy.",
  },
];
