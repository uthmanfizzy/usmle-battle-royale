import { HEME_CASES, HEME_BY_ID, HEME_CHAPTERS } from '../../heme/hemeCases.js';
import { fromBank } from '../fromBank.js';

// Short stems and takeaways, keyed to the full diagnosis and its differential.
const prompts = {
  hm_iron_def: ["Heavy menses, ice craving, spoon-shaped nails and microcytosis with low ferritin and high TIBC.","Chronic blood loss depletes iron stores and increases transferrin production."],
  hm_beta_thal: ["After six months of age an infant develops profound microcytosis, frontal bossing, high HbF and absent HbA.","Symptoms emerge as fetal gamma chain production falls and beta chains cannot replace it."],
  hm_alpha_thal: ["A child has microcytic hemolysis, splenomegaly and red cell inclusions composed of beta-chain tetramers.","Loss of three alpha-globin genes leaves excess beta chains that form HbH."],
  hm_lead: ["A child living in an old home has colicky pain, developmental regression and coarse basophilic stippling.","Inhibition of ALA dehydratase and ferrochelatase impairs heme synthesis."],
  hm_sideroblastic: ["Microcytosis with high iron saturation and a ring of iron-laden mitochondria around erythroblast nuclei.","Iron accumulates in mitochondria when developing red cells cannot incorporate it into heme."],
  hm_aip: ["After fasting, an adult has abdominal pain, agitation, neuropathy and high urinary porphobilinogen without blisters.","Low porphobilinogen deaminase activity causes attacks with neurologic and abdominal symptoms."],
  hm_pct: ["Fragile skin blisters on sun-exposed hands. Urine contains excess uroporphyrin and there is no abdominal pain.","Reduced hepatic uroporphyrinogen decarboxylase activity leads to photosensitive porphyrin accumulation."],
  hm_iron_poison: ["A toddler develops bloody emesis, shock and anion gap acidosis after swallowing prenatal vitamins.","Unbound iron injures the GI lining and disrupts cellular energy production."],
  hm_acd: ["Active rheumatoid arthritis, fatigue, low serum iron, low TIBC and elevated ferritin.","Hepcidin reduces ferroportin activity and restricts iron availability despite adequate stores."],
  hm_aplastic: ["Pancytopenia with low reticulocytes, no splenomegaly and a markedly hypocellular marrow replaced by fat.","Loss of hematopoietic precursors impairs production of all three blood cell lines."],
  hm_fanconi: ["A child with absent thumbs, short stature and café-au-lait spots develops pancytopenia and chromosomal fragility.","Defective DNA cross-link repair leads to congenital anomalies and progressive marrow failure."],
  hm_spherocytosis: ["Parent and child have jaundice and pigment stones. Smear shows dense round cells, high MCHC and a negative DAT.","Membrane skeleton defects cause surface loss and splenic trapping of poorly deformable cells."],
  hm_sickle: ["An infant develops painful puffy hands and feet as HbF falls. Infections follow loss of splenic function.","Deoxygenation promotes HbS polymerization, vascular obstruction and hemolysis."],
  hm_hbc: ["Mild chronic hemolysis with target cells and hexagonal red cell crystals. Beta-globin residue 6 is lysine.","A glutamate-to-lysine substitution favors hemoglobin crystallization."],
  hm_warm_aiha: ["Lupus, anemia, reticulocytosis and spherocytes with a direct antiglobulin test positive for IgG at body temperature.","Splenic macrophages remove IgG-coated red cells or portions of their membrane."],
  hm_cold_aiha: ["After atypical pneumonia, fingers turn dusky outdoors. Red cells clump at low temperatures and DAT detects C3.","Cold-reactive IgM fixes complement on red cells."],
  hm_hdn: ["A sensitized Rh-negative mother delivers an Rh-positive infant with early jaundice, anemia and a positive DAT.","Maternal IgG crosses the placenta and binds fetal red cell antigens."],
  hm_hemophilia_a: ["A boy has recurrent joint bleeds, normal PT and low factor VIII activity. Mixing corrects his prolonged aPTT.","An inherited intrinsic pathway factor deficiency impairs formation of stable clots."],
  hm_vwd: ["A woman with lifelong nosebleeds and heavy menses has normal platelets. Normal plasma corrects poor ristocetin response.","A plasma adhesion protein bridges platelet GPIb to exposed subendothelial collagen."],
  hm_itp: ["A well child develops petechiae after a viral illness. Platelets are 12,000/µL with normal hemoglobin, PT and aPTT.","Isolated platelet loss after infection suggests immune-mediated platelet destruction."],
  hm_ttp: ["Confusion, thrombocytopenia, schistocytes and normal coagulation times accompany severely reduced ADAMTS13 activity.","Uncleaved large vWF multimers promote platelet-rich microthrombi."],
  hm_hus: ["A child develops oliguria, fragmented red cells and thrombocytopenia a week after bloody diarrhea.","Shiga toxin can damage renal endothelium and trigger a thrombotic microangiopathy."],
  hm_bernard: ["A child has giant platelets and poor ristocetin-induced agglutination that persists with normal plasma.","Defective platelet GPIb prevents adhesion even when normal vWF is supplied."],
  hm_glanzmann: ["Mucosal bleeding with normal platelet count and ristocetin response but absent aggregation to ADP and collagen.","Defective GPIIb/IIIa prevents fibrinogen from linking adjacent platelets."],
  hm_dic: ["Septic shock with oozing from IV sites, low platelets and fibrinogen, prolonged PT and aPTT and high D-dimer.","Systemic clotting consumes platelets and coagulation factors while generating fibrin breakdown products."],
  hm_hit: ["A postoperative patient on unfractionated heparin develops a new DVT and a 60% platelet fall on day seven.","Antibodies against platelet factor 4 complexes activate platelets and cause thrombosis."],
  hm_fvl: ["A young adult with recurrent venous thrombosis has normal protein C levels but resistance to activated protein C.","Impaired cleavage of activated factor V prolongs thrombin generation."],
  hm_protein_c: ["Recurrent DVTs and painful necrotic skin after starting warfarin. An inherited anticoagulant defect is suspected.","Warfarin rapidly reduces this short-lived vitamin K-dependent anticoagulant."],
  hm_antithrombin: ["A patient with familial venous thrombosis needs high heparin doses and has low activity of a thrombin inhibitor.","Heparin depends on this plasma inhibitor to accelerate inactivation of thrombin and factor Xa."],
  hm_hodgkin: ["A cervical node contains large binucleate CD15-positive, CD30-positive cells among many reactive inflammatory cells.","Classic Reed-Sternberg cells are malignant B cells in a rich inflammatory background."],
  hm_burkitt: ["A child has a rapidly growing jaw mass with a starry-sky pattern and a MYC rearrangement involving chromosome 14.","The classic t(8,14) places MYC under immunoglobulin heavy chain regulation."],
  hm_dlbcl: ["An older adult has a rapidly enlarging neck mass. Sheets of large atypical CD20-positive cells efface the node.","A rapidly growing mass with diffuse large malignant B cells suggests an aggressive lymphoma."],
  hm_follicular: ["Painless nodes wax and wane over years. Crowded neoplastic follicles express BCL2 and carry t(14,18).","Excess BCL2 promotes survival by inhibiting apoptosis in germinal center cells."],
  hm_mantle: ["An older man has multiple intestinal polyps of CD5-positive, CD23-negative B cells overexpressing cyclin D1.","The t(11,14) rearrangement promotes progression through the G1 checkpoint."],
  hm_malt: ["H. pylori gastritis with clonal small B cells infiltrating gastric glands. The lesion regresses after antibiotics.","Chronic antigenic stimulation can sustain an early gastric marginal zone tumor."],
  hm_pcnsl: ["Advanced HIV with one periventricular enhancing mass. Biopsy reveals EBV-positive malignant B cells confined to brain.","Severe immunosuppression predisposes to EBV-associated B-cell tumors within the CNS."],
  hm_atll: ["An adult from the Caribbean has hypercalcemia, skin lesions, flower-shaped CD4 cells and HTLV-1 infection.","HTLV-1 can transform mature helper T cells after a long latent period."],
  hm_mycosis: ["Itchy scaly patches evolve into plaques. Biopsy shows epidermal clusters of atypical CD4 cells with folded nuclei.","Epidermotropism of malignant T cells creates Pautrier microabscesses."],
  hm_myeloma: ["Back pain, punched-out lytic lesions, anemia, kidney injury and a monoclonal spike with clonal plasma cells in marrow.","Clonal plasma cells can drive osteolysis and release nephrotoxic free light chains."],
  hm_waldenstrom: ["Blurred vision, nosebleeds, monoclonal IgM and lymphoplasmacytic marrow infiltration without lytic lesions.","Large pentameric IgM molecules raise serum viscosity."],
  hm_mgus: ["An IgG spike of 1 g/dL and 4% clonal marrow plasma cells are found without organ injury or myeloma-defining events.","A small asymptomatic plasma cell clone below smoldering disease thresholds warrants surveillance."],
  hm_all: ["A child has bone pain, bruising and marrow replacement by TdT-positive, CD10-positive, CD19-positive blasts.","TdT indicates immature lymphoid cells, while CD19 supports B lineage."],
  hm_cll: ["An older adult has persistent lymphocytosis with 15,000 clonal CD5-positive, CD23-positive B cells/µL and smudge cells.","The circulating clone consists of fragile mature-appearing B lymphocytes."],
  hm_hairy: ["A man with splenomegaly and pancytopenia has a dry marrow tap and B cells with fine projections and BRAF V600E.","Marrow fibrosis impedes aspiration in this indolent mature B-cell neoplasm."],
  hm_aml: ["A patient with severe bleeding and low fibrinogen has abnormal promyelocytes with bundles of Auer rods and t(15,17).","PML-RARA blocks myeloid maturation. Associated coagulopathy makes this an emergency."],
  hm_cml: ["Marked leukocytosis with basophilia, granulocytes at all stages of maturation, splenomegaly and BCR-ABL1.","The Philadelphia chromosome produces a constitutively active tyrosine kinase."],
  hm_leukemoid: ["Severe pneumonia with 58,000 leukocytes/µL, toxic granulation, high neutrophil alkaline phosphatase and no BCR-ABL1.","A marked reactive neutrophilia can mimic myeloid leukemia during severe infection."],
  hm_pv: ["After hot showers a patient develops intense itching. Hematocrit is 61% with low erythropoietin and a JAK2 mutation.","Autonomous marrow production of red cells suppresses renal erythropoietin release."],
  hm_et: ["Persistent isolated platelets above one million/µL, burning red feet and large mature hyperlobulated megakaryocytes.","Clonal megakaryocyte proliferation can lead to both microvascular thrombosis and bleeding."],
  hm_myelofibrosis: ["Massive splenomegaly, teardrop cells, immature myeloid cells and nucleated red cells with a fibrotic marrow and dry tap.","Abnormal megakaryocyte signaling promotes fibrosis and extramedullary hematopoiesis."],
  hm_mds: ["An older adult has macrocytic cytopenias despite normal B12 and folate, hypolobated neutrophils and 4% marrow blasts.","Ineffective clonal hematopoiesis produces dysplastic cells and peripheral cytopenias."],
  hm_lch: ["A child with lytic skull lesions and dilute polyuria has grooved CD1a-positive, langerin-positive cells on biopsy.","The lesional dendritic cells can infiltrate bone and disrupt posterior pituitary function."],
  hm_tls: ["Hours after chemotherapy for bulky lymphoma, potassium, phosphate, creatinine and uric acid rise while calcium falls.","Rapid cell breakdown releases potassium, phosphate and nucleic acids that are converted to uric acid."],
};

const cases = Object.fromEntries(HEME_CASES.map(c => {
  const [q, takeaway] = prompts[c.id];
  return [c.id, [q, takeaway, [c.x, ...c.hy, HEME_BY_ID[c.vs].name + ' — ' + c.lookalikes[c.vs]]]];
}));

const labels = {
  hm_mgus: 'MGUS', hm_mycosis: 'Mycosis fungoides', hm_pcnsl: 'Primary CNS lymphoma',
  hm_alpha_thal: 'HbH disease', hm_aml: 'Acute promyelocytic leukemia',
  hm_malt: 'MALT lymphoma', hm_ttp: 'TTP', hm_dic: 'DIC',
};

export default {
  id: 'heme', name: 'Heme & Onc', icon: '🩸', chapters: HEME_CHAPTERS,
  items: fromBank(HEME_BY_ID, cases, labels),
};
