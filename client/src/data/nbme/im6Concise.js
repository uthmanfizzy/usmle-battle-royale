import original from './im6.js';
import { conciseOf } from './concise.js';

// Internal Medicine CMS Form 6 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-im6-1': {
    stem: "A 67-year-old has an old neck freckle that {{has grown over 6 months||Evolving pigmented lesion.}} and is now 3 cm and irregular. A photograph is shown.",
    explain: ["A large lesion that cannot be excised simply still needs full-thickness sampling (punch or incisional) to measure depth. Shave biopsy can miss the deepest part."],
    takeaway: "Breslow depth drives melanoma staging and margins.",
  },
  'cms-im6-2': {
    stem: "A woman with a palm-and-sole rash and patchy alopecia gets penicillin and {{2 hours later has rigors, fever and hypotension||Spirochete lysis.}}.",
    explain: ["Killing many treponemes releases lipoproteins that trigger a cytokine surge. It is self-limited within 24 hours."],
    takeaway: "Treat with antipyretics; do not stop penicillin.",
  },
  'cms-im6-3': {
    stem: "Five days after total thyroidectomy, a man has perioral tingling, {{stridor||Laryngospasm.}} and a positive Chvostek sign.",
    explain: ["Removal or bruising of the parathyroids drops calcium. Symptomatic hypocalcemia with airway signs needs IV calcium."],
    takeaway: "Then give oral calcium and calcitriol.",
  },
  'cms-im6-4': {
    stem: "A 77-year-old has hard stool, hemorrhoids and pain on defecation since {{verapamil was added 4 months ago||Slows gut smooth muscle.}}.",
    explain: ["Verapamil blocks L-type calcium channels in intestinal smooth muscle, slowing transit. A colonoscopy a year ago was normal."],
    takeaway: "Constipation is verapamil's most common side effect.",
  },
  'cms-im6-5': {
    stem: "A febrile 52-year-old has confusion and {{poor recall||Temporal lobe dysfunction.}}; MRI shows medial temporal T2 signal. The MRI is shown.",
    explain: ["HSV-1 encephalitis favours the temporal lobes. Untreated mortality is high, so start acyclovir before CSF PCR returns."],
    takeaway: "CSF HSV PCR confirms.",
  },
  'cms-im6-6': {
    stem: "A smoker has 6 months of cough with sputum and {{FEV₁:FVC 0.65||Obstruction.}}.",
    explain: ["Smoke-driven proteases destroy alveolar walls, losing elastic recoil. Airways collapse on expiration."],
    takeaway: "COPD diagnosis needs post-bronchodilator FEV₁:FVC below 0.7.",
  },
  'cms-im6-7': {
    stem: "A stable 22-year-old hit in the flank has {{a normal urinalysis||No hematuria.}}.",
    explain: ["Imaging after blunt renal trauma is for gross hematuria, or microscopic hematuria with shock. Neither is present."],
    takeaway: "Penetrating trauma always gets imaging.",
  },
  'cms-im6-8': {
    stem: "A tired 24-year-old after childbirth has hemoglobin 9 and {{small, pale red cells||Microcytic hypochromic.}}. A smear is shown.",
    explain: ["Pregnancy drains iron stores. Pencil cells and low ferritin confirm iron deficiency."],
    takeaway: "Give oral iron and check reticulocytes in 1–2 weeks.",
  },
  'cms-im6-9': {
    stem: "A smoker faints {{while combing her hair with her left arm||Arm exercise steals vertebral flow.}}; left radial and brachial pulses are absent.",
    explain: ["Proximal left subclavian stenosis makes the arm draw blood backward down the left vertebral artery. Exercise of that arm causes brainstem ischemia."],
    takeaway: "Look for a >20 mm Hg arm-to-arm BP difference.",
  },
  'cms-im6-10': {
    stem: "A 62-year-old with diabetes has BP 145/85 mm Hg despite salt restriction and {{urine protein 1+||Kidney involvement.}}. Labs are shown.",
    explain: ["In diabetes with albuminuria, ACE inhibitors slow nephropathy as well as lower BP. She is above goal on repeat readings."],
    takeaway: "Check potassium and creatinine 1–2 weeks after starting.",
  },
  'cms-im6-11': {
    stem: "A sexually active man has {{recurrent prostatitis with negative cultures||Nonbacterial organism.}}.",
    explain: ["Chlamydia does not grow on routine culture. NAAT detects it."],
    takeaway: "Treat with doxycycline.",
  },
  'cms-im6-12': {
    stem: "A man has hypothenar wasting, weak little-finger abduction, a positive Froment sign and {{numbness of the ring and little fingers only||Ulnar territory, not dermatome.}}.",
    explain: ["Ulnar compression (elbow or Guyon canal) weakens interossei and hypothenar muscles. Thenar muscles are spared, unlike C8 or lower trunk lesions."],
    takeaway: "Diabetes raises entrapment neuropathy risk.",
  },
  'cms-im6-13': {
    stem: "A 77-year-old with near-syncope on rising has {{atrial fibrillation at only 64/min on no rate control drugs||Conduction disease.}}.",
    explain: ["Slow AF without AV-blocking drugs suggests sick sinus or AV nodal disease. Holter monitoring catches pauses that cause symptoms."],
    takeaway: "Tachy-brady syndrome often needs a pacemaker.",
  },
  'cms-im6-14': {
    stem: "After {{BP 82/40 on admission||Prolonged hypoperfusion.}}, a woman's creatinine rises despite fluids; urine is dilute with granular casts. Labs are shown.",
    explain: ["Ischemia killed tubular cells, which slough into casts. Specific gravity falls toward 1.010 because the tubules cannot concentrate."],
    takeaway: "ATN: FENa above 2%, muddy brown casts.",
  },
  'cms-im6-15': {
    stem: "An alcoholic with pancreatitis has, at 48 hours, {{calcium 6 mg/dL||Fat saponification.}}. Labs are shown.",
    explain: ["Calcium binds necrotic fat. Ranson's 48-hour criteria include calcium below 8."],
    takeaway: "Amylase level does not predict severity.",
  },
  'cms-im6-16': {
    stem: "An asthmatic woman has recurrent fever, sputum, a nonresolving infiltrate and {{Aspergillus fumigatus in sputum||Hypersensitivity, not invasion.}}.",
    explain: ["ABPA is an IgE- and IgG-mediated response to Aspergillus colonizing airways. It causes central bronchiectasis and mucus plugs."],
    takeaway: "Treat with oral steroids ± itraconazole.",
  },
  'cms-im6-17': {
    stem: "A 37-year-old light smoker has severe obstruction, basal lucency, and {{a father with emphysema since his 40s||Inherited.}}. X-rays are shown.",
    explain: ["Low α1-antitrypsin fails to inhibit neutrophil elastase. Smoking accelerates destruction, most at the bases."],
    takeaway: "Check α1-antitrypsin level and phenotype (PiZZ).",
  },
  'cms-im6-18': {
    stem: "A man with {{metastatic lung cancer||Cancer-associated thrombosis.}} has a common femoral DVT. Labs are shown.",
    explain: ["LMWH outperforms warfarin in cancer. DOACs are also acceptable."],
    takeaway: "Continue at least 6 months or while cancer is active.",
  },
  'cms-im6-19': {
    stem: "A woman has {{recurrent, worsening axillary abscesses||Hidradenitis.}}.",
    explain: ["Follicular occlusion causes sinus tracts and scarring. Refractory disease needs wide excision."],
    takeaway: "Adalimumab is an option for moderate–severe disease.",
  },
  'cms-im6-20': {
    stem: "A 23-year-old has pleuritic chest pain {{relieved by sitting up||Positional.}} and a friction rub. The ECG is shown.",
    explain: ["Viral pericarditis causes diffuse ST elevation with PR depression. NSAIDs relieve pain."],
    takeaway: "Add colchicine to prevent recurrence.",
  },
  'cms-im6-21': {
    stem: "A confused woman treated for breast cancer has calcium 14.8 and {{multiple skull metastases||Lytic bone disease.}}.",
    explain: ["Bone metastases release calcium through osteoclast activation. Thiazides and supplements contribute far less."],
    takeaway: "Treat with saline and a bisphosphonate.",
  },
  'cms-im6-22': {
    stem: "A man vomits blood and has {{pulse 116/min||Volume loss.}} with a normal hematocrit.",
    explain: ["Hematocrit lags behind acute bleeding. Tachycardia shows hypovolemia, so start IV crystalloid."],
    takeaway: "Two large-bore IVs, then endoscopy.",
  },
  'cms-im6-23': {
    stem: "A woman with vomiting, diarrhea and {{orthostatic hypotension||Volume depletion.}} has BUN 72, creatinine 3.4 and urine Na⁺ 8. Labs are shown.",
    explain: ["BUN:Cr above 20 and urine Na below 20 show sodium-avid kidneys. Concentrated urine fits too."],
    takeaway: "Prerenal AKI reverses with fluids.",
  },
  'cms-im6-24': {
    stem: "A 62-year-old has back pain, anemia, calcium 12.4, creatinine 2.4 and {{punched-out skull lesions||Lytic plasma cell disease.}}. Labs are shown.",
    explain: ["CRAB features (calcium, renal, anemia, bone) suggest myeloma. SPEP shows an M spike."],
    takeaway: "Add serum free light chains and bone marrow biopsy.",
  },
  'cms-im6-25': {
    stem: "Two days after MI, a woman has pulmonary edema and {{a loud apical systolic murmur||Acute MR.}}, with no oxygen step-up.",
    explain: ["No right-side oxygen step-up rules out a VSD. Posteromedial papillary muscle rupture follows inferior MI."],
    takeaway: "Emergency surgery; intra-aortic balloon as a bridge.",
  },
  'cms-im6-26': {
    stem: "A man found down after barbiturates has potassium 6.1 and {{CK 10,000 U/L||Muscle breakdown.}}. Labs are shown.",
    explain: ["Compression during coma injures muscle. Heme-positive urine with few RBCs reflects myoglobin."],
    takeaway: "Give large-volume IV fluids; treat hyperkalemia.",
  },
  'cms-im6-27': {
    stem: "A woman has amenorrhea, hirsutism, weight gain, BP 160/100 and {{pink abdominal striae||Cortisol excess.}}.",
    explain: ["Screen with 24-hour urine cortisol, late-night salivary cortisol or overnight dexamethasone suppression. Then measure ACTH."],
    takeaway: "Exclude exogenous steroids first.",
  },
  'cms-im6-28': {
    stem: "After {{hours of kneeling||Prepatellar friction.}}, a febrile man has a fluctuant red swelling over the kneecap and full knee motion.",
    explain: ["The bursa lies in front of the patella; motion is preserved because the joint is spared. S. aureus is most common."],
    takeaway: "Aspirate the bursa for Gram stain and culture.",
  },
  'cms-im6-29': {
    stem: "Two days {{after gardening||Poison ivy contact.}}, a woman has itchy vesicles on exposed skin.",
    explain: ["Urushiol haptens are presented to T cells, which release cytokines 24–72 hours later. No antibodies are involved."],
    takeaway: "Treat with topical or oral corticosteroids.",
  },
  'cms-im6-30': {
    stem: "A man on glyburide and metformin has {{creatinine 2.8||Low eGFR.}}, A1c 9.2% and nausea with myalgias. Labs are shown.",
    explain: ["Metformin accumulates and risks lactic acidosis; glyburide metabolites cause prolonged hypoglycemia. Insulin is safest."],
    takeaway: "Stop metformin below eGFR 30.",
  },
  'cms-im6-31': {
    stem: "A man has dyspnea, crackles, {{EF 32% with LV dilation||HFrEF.}}, pulse 56 and BP 150/92.",
    explain: ["ACE inhibitors cut mortality in HFrEF. His pulse is too slow to start a β-blocker now."],
    takeaway: "Avoid diltiazem and verapamil in HFrEF.",
  },
  'cms-im6-32': {
    stem: "A woman with HIV has {{CD4 180/mm³||Below 200.}} and has not seen a doctor in 14 months.",
    explain: ["PJP prophylaxis starts below 200. Women with HIV need Pap smears at diagnosis and regularly."],
    takeaway: "TMP-SMX also prevents toxoplasmosis.",
  },
  'cms-im6-33': {
    stem: "A woman burns her fingers unawares; pain and temperature loss covers {{arms and neck in a cape||Central cord.}} with normal vibration.",
    explain: ["A syrinx disrupts crossing spinothalamic fibers at the anterior commissure. Dorsal columns are spared."],
    takeaway: "Associated with Chiari I; MRI confirms.",
  },
  'cms-im6-34': {
    stem: "A man with severe COPD has a loud P2, distended neck veins and {{plethora||Chronic hypoxemia.}}.",
    explain: ["Alveolar hypoxia constricts pulmonary arterioles. Long-term oxygen slows progression."],
    takeaway: "Oxygen for PaO2 ≤55 or SpO2 ≤88%.",
  },
  'cms-im6-35': {
    stem: "A man with {{creatinine 1.5||At-risk kidneys.}} has angiography; creatinine rises to 3.6 a day later.",
    explain: ["Contrast causes renal vasoconstriction and tubular toxicity. Isotonic fluids reduce risk."],
    takeaway: "Creatinine usually peaks at 3–5 days.",
  },
  'cms-im6-36': {
    stem: "A woman with Raynaud, GERD, telangiectasias and {{fingertip calcinosis||CREST.}} has sclerodactyly. X-rays are shown.",
    explain: ["Limited cutaneous systemic sclerosis is linked to anticentromere antibody. Diffuse disease is linked to anti-Scl-70."],
    takeaway: "Limited disease risks pulmonary hypertension.",
  },
  'cms-im6-37': {
    stem: "Before colectomy, a man with LBBB and mild MR {{climbs two flights carrying groceries||Over 4 METs.}}.",
    explain: ["Good functional capacity means further testing will not change management. LBBB was likely chronic."],
    takeaway: "Test only if results would change care.",
  },
  'cms-im6-38': {
    stem: "A {{52-year-old with BMI 29||Excess joint load.}} worries about arthritis.",
    explain: ["Weight loss relieves loading on the knees. Exercise helps fitness but adds less here."],
    takeaway: "Losing 5 kg cuts knee OA risk by about half.",
  },
  'cms-im6-39': {
    stem: "An emaciated smoker has a lower-lobe pneumonia with {{foul-smelling pleural pus||Anaerobes.}}.",
    explain: ["Aspiration of oral flora causes lower-lobe pneumonia; foul odor signals anaerobes. Empyema needs drainage."],
    takeaway: "Chest tube plus ampicillin-sulbactam or clindamycin.",
  },
  'cms-im6-40': {
    stem: "A septic man with pneumonia and {{creatinine 1.5||Reduced clearance.}} takes glipizide, metformin and rosiglitazone. Labs are shown.",
    explain: ["Sepsis and hypoxia increase lactate while metformin builds up. Hold it during acute illness."],
    takeaway: "Use insulin in hospitalized patients.",
  },
  'cms-im6-41': {
    stem: "A woman on {{long-term prednisone||Steroid risk.}} has hip pain and a normal x-ray. The MRI is shown.",
    explain: ["Steroids, alcohol and sickle cell cause femoral head osteonecrosis. MRI is most sensitive early."],
    takeaway: "Core decompression for early disease.",
  },
  'cms-im6-42': {
    stem: "Of {{100 biopsy-positive patients, 80 test positive on stool||Detection rate.}}.",
    explain: ["Sensitivity = 80 / 100 = 80%. False positives affect specificity, not sensitivity."],
    takeaway: "SnNout: a sensitive test, when negative, rules out.",
  },
  'cms-im6-43': {
    stem: "A woman has {{a swollen soft palate||Peritonsillar abscess.}} and pus from the right tonsil.",
    explain: ["Infection spreads to deep neck spaces and swells the airway. Drainage plus antibiotics."],
    takeaway: "Trismus and uvula deviation are classic.",
  },
  'cms-im6-44': {
    stem: "An intern sustains {{a needlestick||Wash first.}} from an HIV patient negative for HBsAg; she has HBsAb. Labs are shown.",
    explain: ["Washing with soap and water is the first step. She is immune and the source is HBsAg negative."],
    takeaway: "Start HIV PEP within hours.",
  },
  'cms-im6-45': {
    stem: "A 72-year-old {{smokes a pack a day||Biggest modifiable risk.}}, drinks, is overweight and has BP 156/88.",
    explain: ["Smoking doubles coronary risk and quitting cuts it quickly. Its effect exceeds the others here."],
    takeaway: "Risk drops by half within a year of quitting.",
  },
  'cms-im6-46': {
    stem: "A 24-year-old has nosebleeds, petechiae, {{platelets 20,000||Isolated thrombocytopenia.}} and megakaryocytes in marrow.",
    explain: ["Autoantibodies coat platelets, which the spleen removes. Steroids are first-line."],
    takeaway: "Add IVIG when bleeding is serious.",
  },
  'cms-im6-47': {
    stem: "A man with dementia has a second right middle lobe pneumonia and {{coughs after meals||Silent aspiration.}}.",
    explain: ["Dysarthria and cough after eating point to dysphagia. Videofluoroscopy guides diet changes."],
    takeaway: "Thicken liquids and use chin-tuck.",
  },
  'cms-im6-48': {
    stem: "A man with early gallstones has splenomegaly, {{high MCHC||Spherocytes.}} and a negative Coombs test.",
    explain: ["Spectrin or ankyrin defects create spherocytes removed by the spleen. Osmotic fragility testing confirms."],
    takeaway: "Splenectomy for severe anemia.",
  },
  'cms-im6-49': {
    stem: "A man with hepatitis C has edema, BP 160/99, 4+ protein and {{acanthocytes in urine||Glomerular bleeding.}}. Labs are shown.",
    explain: ["Hepatitis C causes membranoproliferative GN, often with cryoglobulins. Biopsy confirms."],
    takeaway: "Check complement, cryoglobulins and HCV RNA.",
  },
  'cms-im6-50': {
    stem: "A man with peptic ulcer disease has {{vomiting and early satiety||Pyloric obstruction.}} and dry mucosa.",
    explain: ["Loss of HCl raises bicarbonate; volume loss drives aldosterone, wasting potassium. Urine chloride is low."],
    takeaway: "Treat with saline and potassium.",
  },
};

export default conciseOf(original, concise);
