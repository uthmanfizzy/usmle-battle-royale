'use strict';
/**
 * Clue Ladder — Immunology: immunodeficiencies, complement and tolerance
 * disorders, hypersensitivity, transfusion reactions and transplant rejection.
 * (PNH, TRALI and TACO live in Hematology.)
 *
 * Row: [diagnosis, [also accepted], group, [6 clues, vague → specific]]
 * Written in our own words to First Aid's facts. A clue must never name its
 * own diagnosis — run `node server/clueladder/check.js` after editing.
 */
module.exports = [
  // ── B-cell disorders ──────────────────────────────────────────────────────
  ['X-linked agammaglobulinemia', ['Bruton agammaglobulinemia', 'Bruton\'s agammaglobulinemia', 'XLA', 'Bruton disease'], 'B-cell disorders', [
    'A 1-year-old boy has had his fourth ear infection and two pneumonias.',
    'He was well until about 6 months of age.',
    'His maternal uncle died of infections as a child.',
    'His tonsils are tiny and no lymph nodes can be felt.',
    'All immunoglobulin classes are very low, and there are no B cells in his blood.',
    'A BTK tyrosine kinase mutation stops B cells maturing; live vaccines are contraindicated.',
  ]],
  ['Selective IgA deficiency', ['IgA deficiency'], 'B-cell disorders', [
    'A 30-year-old woman receives her first blood transfusion after childbirth.',
    'Within minutes she has hives, wheezing and her blood pressure falls.',
    'Looking back, she has had frequent sinus infections and once had giardiasis.',
    'She has celiac disease, which was hard to diagnose because the screening test was negative.',
    'IgG and IgM levels are normal.',
    'She has the most common primary immunodeficiency; one immunoglobulin class is nearly absent.',
  ]],
  ['Common variable immunodeficiency', ['CVID'], 'B-cell disorders', [
    'A 25-year-old man has had pneumonia three times in two years.',
    'He also has chronic sinusitis and recurrent diarrhea.',
    'He was healthy as a child.',
    'CT of his chest shows bronchiectasis; he also has immune thrombocytopenia.',
    'B-cell numbers are normal, but plasma cells and all immunoglobulins are low.',
    'A defect in B-cell differentiation; it raises the risk of autoimmune disease and lymphoma.',
  ]],

  // ── T-cell disorders ──────────────────────────────────────────────────────
  ['DiGeorge syndrome', ['thymic aplasia', '22q11 deletion syndrome', '22q11.2 deletion syndrome', 'velocardiofacial syndrome'], 'T-cell disorders', [
    'A newborn has a seizure on the second day of life.',
    'The baby is blue, and echocardiogram shows truncus arteriosus.',
    'The baby has a cleft palate, small jaw and low-set ears.',
    'Calcium is low and PTH is undetectable.',
    'Chest film shows no thymic shadow; T cells are very low.',
    'The 3rd and 4th pharyngeal pouches failed to develop because of a 22q11 microdeletion.',
  ]],
  ['IL-12 receptor deficiency', ['interleukin-12 receptor deficiency', 'MSMD'], 'T-cell disorders', [
    'A 1-year-old boy was given a BCG vaccine as a baby.',
    'He now has fevers, weight loss and swollen lymph nodes.',
    'Biopsy shows acid-fast bacilli throughout his tissues.',
    'He had a severe Salmonella infection earlier this year.',
    'His IFN-γ levels are low.',
    'An autosomal recessive defect blunts the Th1 response; the most common cause of Mendelian susceptibility to mycobacterial disease.',
  ]],
  ['Hyper-IgE syndrome', ['Job syndrome', 'autosomal dominant hyper-IgE syndrome', 'STAT3 deficiency', 'AD-HIES'], 'T-cell disorders', [
    'A 10-year-old girl has had many boils that were never red, hot or painful.',
    'She has had severe eczema since infancy.',
    'Her face is coarse, with a broad nose.',
    'She still has many baby teeth, and has broken bones after minor falls.',
    'IgE is very high and eosinophils are raised.',
    'A STAT3 mutation leaves her without Th17 cells, so neutrophils are not recruited.',
  ]],
  ['Chronic mucocutaneous candidiasis', ['CMC'], 'T-cell disorders', [
    'A 7-year-old boy has white plaques in his mouth that keep coming back.',
    'His nails are thick and crumbling, and he has scaly skin patches.',
    'Treatment clears them, but they return within weeks.',
    'The infections never spread into the blood or organs.',
    'Skin testing to a common yeast antigen gives no reaction.',
    'T cells do not respond to Candida in vitro; the classic form is caused by an AIRE defect.',
  ]],
  ['Autoimmune polyendocrine syndrome type 1', ['APS-1', 'APECED', 'AIRE deficiency', 'autoimmune polyglandular syndrome type 1'], 'T-cell disorders', [
    'A 9-year-old girl has had thrush and nail infections for years.',
    'She now has muscle cramps and tingling around her mouth.',
    'Her calcium is low and her PTH is low.',
    'A year later she becomes tired and darkly tanned, with low blood pressure.',
    'Cortisol is low and ACTH is very high.',
    'A defect in the autoimmune regulator protein stops negative selection in the thymus ("Without AIRE, your body will CHAR").',
  ]],
  ['IPEX syndrome', ['IPEX', 'FOXP3 deficiency'], 'T-cell disorders', [
    'A 2-month-old boy has severe watery diarrhea and is failing to thrive.',
    'He has had severe eczema since birth.',
    'His blood glucose is very high; he has diabetes already.',
    'His thyroid is also underactive and his nails are dystrophic.',
    'Regulatory T cells are missing from his blood.',
    'An X-linked FOXP3 mutation causes immune dysregulation, polyendocrinopathy and enteropathy.',
  ]],
  ['Bare lymphocyte syndrome', ['MHC class II deficiency', 'MHC class I deficiency', 'TAP deficiency'], 'T-cell disorders', [
    'An 8-month-old girl has had pneumonia, thrush and chronic diarrhea.',
    'She is failing to thrive.',
    'Her parents are first cousins.',
    'CD4+ T cells are very low, and immunoglobulins are low.',
    'Her cells do not display MHC class II on their surface.',
    'An autosomal recessive transcription factor defect; treated with stem cell transplant and IVIG.',
  ]],

  // ── Combined disorders ────────────────────────────────────────────────────
  ['Severe combined immunodeficiency', ['SCID', 'bubble boy disease'], 'Combined B- and T-cell disorders', [
    'A newborn screening test comes back abnormal.',
    'By 4 months the baby has thrush that will not go away and chronic diarrhea.',
    'The baby is failing to thrive and has Pneumocystis pneumonia.',
    'Chest film shows no thymic shadow.',
    'T-cell receptor excision circles (TRECs) are very low, and T cells are absent.',
    'The most common cause is an X-linked IL-2 receptor γ-chain defect; ADA deficiency is another.',
  ]],
  ['Adenosine deaminase deficiency', ['ADA deficiency', 'ADA-SCID'], 'Combined B- and T-cell disorders', [
    'A 3-month-old girl has severe thrush, diarrhea and pneumonia.',
    'Her parents are healthy carriers, and she is their second affected child.',
    'She has almost no T, B or NK cells.',
    'Her ribs flare at the ends, and her chest film shows no thymus.',
    'Toxic deoxyadenosine and dATP build up in her lymphocytes and block ribonucleotide reductase.',
    'An autosomal recessive purine salvage enzyme defect causing severe combined immunodeficiency.',
  ]],
  ['Ataxia-telangiectasia', ['ATM mutation', 'Louis-Bar syndrome'], 'Combined B- and T-cell disorders', [
    'A 4-year-old boy is clumsy and has started falling a lot.',
    'His gait has become wide and unsteady.',
    'He has had many sinus and lung infections.',
    'Small dilated blood vessels have appeared on the whites of his eyes and his ears.',
    'AFP is high, IgA and IgG are low, and MRI shows cerebellar atrophy.',
    'An ATM defect means DNA damage goes undetected; he is very sensitive to radiation and prone to lymphoma.',
  ]],
  ['Hyper-IgM syndrome', ['CD40 ligand deficiency', 'X-linked hyper-IgM syndrome', 'hyper IgM'], 'Combined B- and T-cell disorders', [
    'A 1-year-old boy has had several severe bacterial pneumonias.',
    'He now has Pneumocystis pneumonia.',
    'He also has chronic watery diarrhea from Cryptosporidium.',
    'Lymph node biopsy shows no germinal centers.',
    'IgG, IgA and IgE are almost absent while one class is normal or high.',
    'Defective CD40L on helper T cells means B cells cannot class switch; X-linked recessive.',
  ]],
  ['Wiskott-Aldrich syndrome', ['WAS'], 'Combined B- and T-cell disorders', [
    'A 1-year-old boy has bloody diarrhea and nosebleeds.',
    'He has had eczema since early infancy.',
    'He has had recurrent ear infections and pneumonia.',
    'His platelet count is low and the platelets are unusually small.',
    'IgE and IgA are high; IgM is low.',
    'An X-linked mutation stops leukocytes and platelets reorganizing their actin cytoskeleton (WATER).',
  ]],

  // ── Phagocyte disorders ───────────────────────────────────────────────────
  ['Leukocyte adhesion deficiency', ['LAD', 'leukocyte adhesion deficiency type 1', 'LAD1', 'CD18 deficiency'], 'Phagocyte disorders', [
    'A 5-week-old baby still has the umbilical cord attached.',
    'The stump is now red and infected.',
    'The baby has skin infections that do not form pus.',
    'Wounds heal poorly.',
    'Blood neutrophil count is very high, but no neutrophils are seen at the infection sites.',
    'An autosomal recessive defect in the LFA-1 integrin (CD18) blocks neutrophil migration.',
  ]],
  ['Chédiak-Higashi syndrome', ['Chediak-Higashi syndrome', 'LYST mutation'], 'Phagocyte disorders', [
    'A 3-year-old boy has had many skin and lung infections.',
    'He has silvery hair and very pale skin and eyes.',
    'He bruises and bleeds easily.',
    'He has numbness in his feet and is losing developmental skills.',
    'Smear shows giant granules in his neutrophils and platelets.',
    'A defect in lysosomal trafficking (LYST) impairs phagosome-lysosome fusion (PLAIN).',
  ]],
  ['Chronic granulomatous disease', ['CGD', 'NADPH oxidase deficiency'], 'Phagocyte disorders', [
    'A 4-year-old boy has had several deep abscesses.',
    'He has had Staphylococcus aureus liver abscesses and Serratia pneumonia.',
    'He has now developed Aspergillus pneumonia.',
    'Biopsies show granulomas in his lymph nodes and gut.',
    'Dihydrorhodamine test shows reduced green fluorescence.',
    'NADPH oxidase is defective, so neutrophils have no respiratory burst against catalase-positive organisms.',
  ]],

  // ── Complement & tolerance ────────────────────────────────────────────────
  ['Hereditary angioedema', ['C1 inhibitor deficiency', 'C1 esterase inhibitor deficiency', 'HAE'], 'Complement disorders', [
    'A 20-year-old woman has episodes of swelling of her face, lips and hands.',
    'The swelling is not itchy, and she has no hives.',
    'She also has attacks of severe abdominal pain with vomiting.',
    'Antihistamines and epinephrine do not help; her father has the same problem.',
    'Swelling became much worse after she was put on an ACE inhibitor.',
    'C4 is low; unregulated kallikrein raises bradykinin; treat with icatibant or ecallantide.',
  ]],
  ['Terminal complement deficiency', ['C5-C9 deficiency', 'membrane attack complex deficiency', 'late complement deficiency', 'MAC deficiency'], 'Complement disorders', [
    'A 19-year-old college student has meningitis.',
    'Gram-negative diplococci are seen in his CSF.',
    'He had the same infection 2 years ago.',
    'His brother had Neisseria bacteremia too.',
    'CH50 and AH50 are both very low.',
    'He cannot form the membrane attack complex.',
  ]],
  ['Early complement deficiency', ['C2 deficiency', 'C1q deficiency', 'C4 deficiency', 'C1-C4 deficiency', 'C3 deficiency'], 'Complement disorders', [
    'A 12-year-old girl has had many sinus infections and pneumonias.',
    'They are caused by encapsulated bacteria.',
    'She now has a malar rash, joint pain and protein in her urine.',
    'Her ANA is positive.',
    'CH50 is low and AH50 is normal.',
    'Immune complexes are not cleared because of a missing classical-pathway component.',
  ]],

  // ── Hypersensitivity ──────────────────────────────────────────────────────
  ['Anaphylaxis', ['anaphylactic reaction', 'anaphylactic shock'], 'Hypersensitivity', [
    'A 25-year-old man eats a cookie at a party.',
    'Within minutes his lips swell and he has hives all over.',
    'He is wheezing and his voice is hoarse.',
    'His blood pressure falls and he feels faint.',
    'Serum tryptase is high.',
    'Allergen crosslinks preformed IgE on mast cells; give intramuscular epinephrine.',
  ]],
  ['Serum sickness', [], 'Hypersensitivity', [
    'A 40-year-old man is treated with a chimeric monoclonal antibody.',
    'Ten days later he has fever and an itchy rash.',
    'His joints ache and his lymph nodes are swollen.',
    'Urine shows protein.',
    'C3 and C4 are low.',
    'Antibodies to the foreign protein formed immune complexes that deposited in tissues (type III).',
  ]],
  ['Arthus reaction', [], 'Hypersensitivity', [
    'A 30-year-old woman receives a tetanus booster.',
    'She has had several boosters in recent years.',
    'Six hours later her arm is swollen, red and painful at the injection site.',
    'The area becomes firm, and there is a small central patch of dead skin.',
    'Biopsy shows fibrinoid necrosis of small vessels with complement deposition.',
    'A local immune complex reaction in someone with circulating IgG.',
  ]],
  ['Allergic contact dermatitis', ['contact dermatitis', 'poison ivy dermatitis', 'nickel allergy'], 'Hypersensitivity', [
    'A 35-year-old man has an itchy rash on his arms.',
    'It appeared two days after he cleared brush in the woods.',
    'It is red, with blisters arranged in straight lines.',
    'His wife has a similar rash under the buckle of her new belt.',
    'A patch test reproduces the rash after 48 hours.',
    'Sensitized T cells release cytokines — a delayed (type IV) reaction.',
  ]],
  ['DRESS syndrome', ['drug reaction with eosinophilia and systemic symptoms', 'DRESS', 'drug-induced hypersensitivity syndrome'], 'Hypersensitivity', [
    'A 45-year-old man started a new medicine 4 weeks ago.',
    'He now has a high fever and a widespread red rash.',
    'His face is swollen and he has enlarged lymph nodes.',
    'Liver enzymes are high.',
    'Blood count shows marked eosinophilia and atypical lymphocytes.',
    'A delayed T-cell drug reaction, often from anticonvulsants or allopurinol.',
  ]],

  // ── Transfusion reactions ─────────────────────────────────────────────────
  ['Acute hemolytic transfusion reaction', ['acute hemolytic reaction', 'ABO incompatible transfusion', 'AHTR'], 'Transfusion reactions', [
    'A 60-year-old woman starts a blood transfusion after surgery.',
    'Within 15 minutes she has fever and chills.',
    'She has back and flank pain, and her blood pressure falls.',
    'Her urine turns red-brown, and she begins oozing from her IV sites.',
    'Direct Coombs test is positive; haptoglobin is low.',
    'The unit was labeled for another patient; her anti-A antibodies destroyed the donor cells in the blood.',
  ]],
  ['Febrile nonhemolytic transfusion reaction', ['FNHTR', 'febrile transfusion reaction', 'febrile nonhemolytic reaction'], 'Transfusion reactions', [
    'A 55-year-old man is receiving a unit of red cells.',
    'An hour in, he spikes a fever and has chills.',
    'His blood pressure is normal and he is breathing comfortably.',
    'He has no rash, no back pain and his urine is clear.',
    'Coombs test is negative, and there is no evidence of hemolysis.',
    'Cytokines from donor white cells caused it; leukoreduced blood prevents it.',
  ]],
  ['Allergic transfusion reaction', ['urticarial transfusion reaction', 'allergic reaction to transfusion'], 'Transfusion reactions', [
    'A 50-year-old woman is getting a plasma transfusion.',
    'Halfway through she becomes very itchy.',
    'Raised, red, itchy wheals appear on her trunk.',
    'She has no fever and her blood pressure is normal.',
    'There is no hemolysis.',
    'IgE in her blood reacted to donor plasma proteins (type I); antihistamines help.',
  ]],

  // ── Transplant ────────────────────────────────────────────────────────────
  ['Hyperacute transplant rejection', ['hyperacute rejection'], 'Transplant', [
    'A 45-year-old man receives a kidney transplant.',
    'The kidney pinks up when the clamps come off.',
    'Within minutes it turns blue and mottled.',
    'It makes no urine.',
    'Biopsy shows widespread thrombosis of graft vessels with fibrinoid necrosis.',
    'Pre-existing recipient antibodies to donor antigens fixed complement (type II); the graft must be removed.',
  ]],
  ['Acute transplant rejection', ['acute rejection', 'acute cellular rejection', 'acute humoral rejection'], 'Transplant', [
    'A 50-year-old woman had a kidney transplant 6 weeks ago.',
    'She missed several doses of her medicines.',
    'Her creatinine is rising and she makes less urine.',
    'The graft is tender and she has a low fever.',
    'Biopsy shows a dense lymphocytic infiltrate with vasculitis of graft vessels.',
    'CD8+ T cells are reacting to donor MHC (type IV); it can be reversed with immunosuppressants.',
  ]],
  ['Chronic transplant rejection', ['chronic rejection', 'chronic allograft nephropathy', 'chronic allograft rejection'], 'Transplant', [
    'A 55-year-old man had a lung transplant 4 years ago.',
    'He has slowly become more short of breath.',
    'He has a dry cough, and his spirometry shows obstruction that is getting worse.',
    'There is no infection.',
    'Biopsy shows the small airways are scarred shut (bronchiolitis obliterans).',
    'Recipient T cells respond to donor peptides over years, causing vascular smooth muscle growth and fibrosis.',
  ]],
  ['Graft-versus-host disease', ['GVHD', 'graft versus host disease'], 'Transplant', [
    'A 30-year-old man had a bone marrow transplant for leukemia.',
    'A month later he has a red, itchy rash on his palms, soles and ears.',
    'He has profuse watery diarrhea.',
    'He is jaundiced and his liver tests are high.',
    'Skin biopsy shows dying keratinocytes with lymphocytes around them.',
    'Donor T cells are attacking his tissues (type IV); irradiating blood products prevents it after transfusion.',
  ]],

  // ── Lymphoid organs ───────────────────────────────────────────────────────
  ['Thymoma', [], 'Lymphoid organs', [
    'A 55-year-old woman has a chest film for a cough.',
    'It shows a mass in the anterior mediastinum.',
    'She has double vision and droopy eyelids by the end of each day.',
    'She is also anemic with almost no reticulocytes.',
    'Her immunoglobulins are low and she keeps getting infections (Good syndrome).',
    'A neoplasm of thymic epithelium.',
  ]],
  ['Asplenia', ['postsplenectomy infection', 'overwhelming post-splenectomy infection', 'OPSI', 'functional asplenia'], 'Lymphoid organs', [
    'A 30-year-old man had his spleen removed after a car crash.',
    'He did not get the recommended vaccines.',
    'He now has a high fever and feels very ill.',
    'Within hours he is in septic shock with a purpuric rash.',
    'Smear shows Howell-Jolly bodies and target cells.',
    'Blood culture grows S pneumoniae; he cannot clear encapsulated bacteria.',
  ]],
];
