/**
 * Medworld Rapid · Hematology & Oncology: longer explanation and wrong-answer
 * notes, part 4 (cases 205-272). Same shape as hemoncMore1.js.
 */
export default {
  uwc_ho205: {
    hy: [
      'Chemotherapy triggers vomiting through the chemoreceptor trigger zone (area postrema) and gut 5-HT3 receptors.',
      'Acute vomiting (first 24 h) is mainly serotonin driven; delayed vomiting is mainly substance P driven.',
      'Substance P acts on neurokinin-1 (NK1) receptors; aprepitant and fosaprepitant block them.',
      'Highly emetogenic regimens (eg cisplatin) get a 5-HT3 blocker, an NK1 blocker and dexamethasone together.',
    ],
    n: {
      'Endogenous opioid': ['Opioids cause nausea; blocking opioid receptors is not an antiemetic strategy.', 'Reversing opioid overdose or opioid-induced constipation (naloxone, methylnaltrexone).'],
      'Motilin': ['Motilin drives gut motility; blocking it would not stop chemo vomiting.', 'Using erythromycin as a motilin AGONIST for gastroparesis.'],
      'Neuropeptide Y': ['NPY regulates appetite, not the vomiting reflex.', 'Hypothalamic control of hunger and feeding behaviour.'],
    },
  },
  uwc_ho206: {
    hy: [
      'Rivaroxaban and apixaban directly bind and inhibit factor Xa (the "-xaban" drugs).',
      'They need no antithrombin and no routine monitoring.',
      'They are first-line for DVT, PE and stroke prevention in atrial fibrillation.',
      'Andexanet alfa reverses them; avoid in mechanical valves and severe kidney failure.',
    ],
    n: {
      'Factor VIII': ['No oral anticoagulant targets factor VIII.', 'Hemophilia A, where factor VIII is the missing factor to replace.'],
      'Glycoprotein IIb/IIIa': ['GP IIb/IIIa blockers are IV antiplatelet drugs, not DVT treatment.', 'High-risk PCI treated with abciximab or eptifibatide.'],
      'Platelet P2Y12': ['P2Y12 blockers are antiplatelet drugs, weak for venous clots.', 'Clopidogrel or ticagrelor after a coronary stent.'],
    },
  },
  uwc_ho207: {
    hy: [
      'Isoniazid lowers active vitamin B6 (pyridoxal 5′-phosphate).',
      'B6 is the cofactor for ALA synthase, the first and rate-limiting step of heme synthesis.',
      'Low heme leaves iron stuck in mitochondria: sideroblastic anemia with ring sideroblasts.',
      'Give pyridoxine with isoniazid to prevent anemia and neuropathy.',
    ],
    n: {
      'ALA dehydratase': ['ALA dehydratase is blocked by lead, not isoniazid.', 'Lead poisoning with basophilic stippling and abdominal colic.'],
      'Cystathionine synthase': ['That B6 enzyme is in homocysteine metabolism and does not cause anemia.', 'Homocystinuria: tall stature, lens dislocation downward and clots.'],
      'G6PD': ['Isoniazid does not reduce G6PD activity, and the anemia is microcytic, not hemolytic.', 'Hemolysis with bite cells after primaquine or dapsone in a G6PD-deficient man.'],
    },
  },
  uwc_ho208: {
    hy: [
      'PNH causes chronic intravascular hemolysis through complement.',
      'Free hemoglobin is filtered and taken up by proximal tubule cells.',
      'Tubular cells store the iron as hemosiderin (renal hemosiderosis); urine shows hemosiderinuria.',
      'PNH also causes thrombosis at unusual sites (hepatic, mesenteric, cerebral veins).',
    ],
    n: {
      'Cast nephropathy': ['Cast nephropathy comes from light chains in myeloma.', 'Myeloma with a negative dipstick but high 24-h urine protein.'],
      'Interstitial nephritis': ['That is an allergic drug reaction in the kidney.', 'Fever, rash and urine eosinophils after a penicillin or NSAID.'],
      'Membranous glomerulonephritis': ['Membranous GN is an immune complex nephrotic syndrome.', 'Nephrotic syndrome with anti-PLA2R antibodies, or in hepatitis B, lupus or solid cancers.'],
    },
  },
  uwc_ho209: {
    hy: [
      'The sickle mutation changes the beta-globin codon GAG (glutamate) to GTG (valine).',
      'It is a single base substitution (A to T) — a missense mutation.',
      'DNA contains thymine, not uracil, so any answer with U is RNA.',
      'The mutation destroys an MstII restriction site, once used for diagnosis.',
    ],
    n: {
      'CAA to GTT': ['CAA codes glutamine, not glutamate, and this needs three base changes.', 'Never right: it is neither a glutamate codon nor a single substitution.'],
      'CAT to CTT': ['CAT codes histidine and CTT codes leucine.', 'A histidine-to-leucine missense mutation question.'],
      'GAA to GUA': ['U appears only in RNA, so this cannot be a DNA sequence.', 'Describing the same change in mRNA (GAG to GUG) rather than DNA.'],
    },
  },
  uwc_ho210: {
    hy: [
      'Howell-Jolly bodies are nuclear (DNA) remnants in red cells.',
      'The spleen normally pits them out, so seeing them means hyposplenism or asplenia.',
      'In sickle cell disease, repeated infarction causes autosplenectomy.',
      'Asplenia raises the risk of sepsis from encapsulated bacteria.',
    ],
    n: {
      'Bone marrow suppression': ['Marrow suppression lowers counts but does not create nuclear remnants.', 'Pancytopenia after chemotherapy or in aplastic anemia.'],
      'Intracellular parasitic infection': ['Parasites look like rings or Maltese crosses, not single dense dots.', 'Malaria ring forms or Babesia tetrads in red cells.'],
      'Leukemic infiltration': ['Leukemia shows blasts, not red cell inclusions.', 'Acute leukemia with circulating blasts.'],
    },
  },
  uwc_ho211: {
    hy: [
      'Apixaban directly inhibits factor Xa.',
      'Factor Xa (with Va) converts prothrombin to thrombin.',
      'Less thrombin means less fibrin and less clotting.',
      'Apixaban is used for stroke prevention in nonvalvular atrial fibrillation.',
    ],
    n: {
      'Fibrinogen → fibrin': ['That step is done by thrombin; apixaban acts one step earlier.', 'A direct thrombin inhibitor such as dabigatran or argatroban.'],
      'Plasminogen → plasmin': ['That is fibrinolysis, sped up by thrombolytics.', 'Alteplase (tPA) for acute ischemic stroke or STEMI.'],
      'Factor gamma-carboxylation': ['That is the warfarin mechanism (vitamin K epoxide reductase).', 'Warfarin for a mechanical heart valve.'],
    },
  },
  uwc_ho212: {
    hy: [
      'HIT type 2 begins 5-10 days after heparin exposure.',
      'IgG binds heparin-PF4 complexes on platelets.',
      'Antibody-coated platelets are activated (causing clots) and removed by splenic macrophages.',
      'Stop all heparin and start a non-heparin anticoagulant such as argatroban.',
    ],
    n: {
      'Low marrow production': ['HIT destroys platelets; marrow production is normal.', 'Chemotherapy, aplastic anemia or marrow infiltration.'],
      'Mechanical destruction': ['Mechanical shearing destroys red cells mainly, not this pattern.', 'Prosthetic valve hemolysis with schistocytes.'],
      'Uncontrolled coagulation': ['Consumption with bleeding and long PT/PTT is DIC, not HIT.', 'Sepsis or trauma with DIC: low fibrinogen and high D-dimer.'],
    },
  },
  uwc_ho213: {
    hy: [
      'MSI-high tumors have defective mismatch repair (eg Lynch syndrome).',
      'They accumulate many mutations, creating many neoantigens.',
      'Neoantigens make tumors visible to T cells once PD-1 brakes are released.',
      'MSI-high status predicts response to checkpoint inhibitors such as pembrolizumab.',
    ],
    n: {
      'Higher rate of p53 mutations': ['p53 mutations do not explain checkpoint sensitivity.', 'Li-Fraumeni syndrome or most chromosomally unstable cancers.'],
      'More intense desmoplastic reaction': ['Dense stroma tends to exclude T cells and reduce response.', 'Pancreatic cancer, with fibrous stroma and poor immunotherapy response.'],
      'Higher P-glycoprotein expression': ['P-glycoprotein pumps out chemo drugs and does not affect antibodies.', 'Tumor resistance to doxorubicin or vincristine.'],
    },
  },
  uwc_ho214: {
    hy: [
      'Myeloma cells release RANKL and IL-6, activating osteoclasts.',
      'They also release DKK1, which blocks osteoblasts.',
      'Result: purely lytic lesions, hypercalcemia and fractures.',
      'Bone scans miss these lesions; use skeletal survey, CT or MRI.',
    ],
    n: {
      'Increased calcitriol production': ['Excess calcitriol is a lymphoma and granuloma mechanism.', 'Hodgkin lymphoma or sarcoidosis with hypercalcemia.'],
      'Increased PTH secretion': ['PTH is suppressed by high calcium in myeloma.', 'Primary hyperparathyroidism with high calcium and high PTH.'],
      'Tumor-driven osteoblast activation': ['Osteoblastic lesions are sclerotic, not lytic.', 'Prostate cancer metastases with sclerotic bone lesions.'],
    },
  },
  uwc_ho215: {
    hy: [
      'In myelofibrosis, the scarred marrow cannot make blood.',
      'Hematopoiesis moves to the spleen and liver (extramedullary hematopoiesis).',
      'The spleen shows islands of erythroid, myeloid and megakaryocytic precursors.',
      'Teardrop cells and a leukoerythroblastic smear complete the picture.',
    ],
    n: {
      'Macrophages with fibrillary cytoplasm': ['Tissue-paper macrophages are Gaucher cells.', 'Gaucher disease: glucocerebrosidase deficiency with bone crises.'],
      'Noncaseating granulomas': ['Granulomas mean sarcoidosis or similar.', 'Sarcoidosis with hilar nodes and splenic granulomas.'],
      'Hemosiderin-laden fibrous nodules': ['Gamna-Gandy bodies form in congestive splenomegaly.', 'Portal hypertension with a congested spleen.'],
    },
  },
  uwc_ho216: {
    hy: [
      'Reactive thrombocytosis follows infection, inflammation, iron deficiency or splenectomy.',
      'IL-6 makes the liver produce more thrombopoietin.',
      'Thrombopoietin drives megakaryocyte growth and platelet release.',
      'It resolves with the cause and rarely causes clots, unlike essential thrombocythemia.',
    ],
    n: {
      'Clonal megakaryocyte growth': ['Clonal growth is essential thrombocythemia, not a response to empyema.', 'Persistent platelets over 450,000 with a JAK2, CALR or MPL mutation.'],
      'Less splenic sequestration': ['Her spleen is intact.', 'Thrombocytosis after splenectomy.'],
      'Extramedullary hematopoiesis': ['That happens in marrow failure, not infection.', 'Myelofibrosis or thalassemia major.'],
    },
  },
  uwc_ho217: {
    hy: [
      'Target cells have excess membrane relative to volume (high surface area-to-volume ratio).',
      'The spleen normally trims excess membrane, so they increase after splenectomy.',
      'Other causes: thalassemia, HbC disease, liver disease.',
      'Spherocytes are the opposite: low surface area-to-volume ratio.',
    ],
    n: {
      'Aggregated iron deposits': ['Iron aggregates are Pappenheimer bodies.', 'Sideroblastic anemia or post-splenectomy siderocytes.'],
      'Clusters of remnant DNA': ['DNA remnants are Howell-Jolly bodies.', 'Asplenia: dense purple dots in red cells.'],
      'Denatured hemoglobin': ['Denatured hemoglobin forms Heinz bodies.', 'G6PD deficiency after oxidant drugs.'],
    },
  },
  uwc_ho218: {
    hy: [
      'CD19 is expressed on all B cells, normal and malignant.',
      'Anti-CD19 CAR T cells destroy normal B cells too (B-cell aplasia).',
      'This causes long-term hypogammaglobulinemia; replace with IVIG.',
      'Acute risks: cytokine release syndrome and neurotoxicity.',
    ],
    n: {
      'Autoimmune endocrinopathy': ['That follows checkpoint inhibitors.', 'Thyroiditis or hypophysitis on ipilimumab or nivolumab.'],
      'Graft-versus-host disease': ['CAR T cells are the patient’s own (autologous).', 'Allogeneic stem cell transplant with donor T cells.'],
      'Myelofibrosis': ['CAR T therapy does not scar the marrow.', 'JAK2-mutant myeloproliferative neoplasm.'],
    },
  },
  uwc_ho219: {
    hy: [
      'HIT: platelet fall and new thrombosis 5-10 days after heparin.',
      'IgG against heparin-PF4 complexes activates platelets.',
      'Thrombosis (venous or arterial) is the main danger, not bleeding.',
      'Stop all heparin; in pregnancy fondaparinux is often used.',
    ],
    n: {
      'Acquired protein C deficiency': ['Protein C falls on warfarin, not heparin.', 'Warfarin skin necrosis in the first days of therapy.'],
      'Antibodies to GP IIb/IIIa': ['GP IIb/IIIa antibodies cause ITP, with bleeding, not clots.', 'Isolated thrombocytopenia with petechiae in a young woman.'],
      'Low ADAMTS13': ['Low ADAMTS13 is TTP, with MAHA and neurologic signs.', 'Fever, confusion, schistocytes and low platelets.'],
    },
  },
  uwc_ho220: {
    hy: [
      'Urine dipsticks detect albumin and miss light chains.',
      'A negative dipstick with high 24-h protein means light chains.',
      'Lambda and kappa free light chains are small enough to filter.',
      'They form casts in distal tubules (myeloma kidney).',
    ],
    n: {
      'Gamma heavy chains': ['Free heavy chains are not filtered as Bence Jones protein.', 'Rare heavy chain disease.'],
      'Immunoglobulin A': ['Intact IgA is too large to filter normally.', 'Serum M spike in IgA myeloma.'],
      'Immunoglobulin G': ['Intact IgG is too large to filter normally.', 'Serum M spike in IgG myeloma.'],
    },
  },
  uwc_ho221: {
    hy: [
      'T-ALL: TdT+ (immature) and CD3+ (T lineage) blasts.',
      'Typical patient: adolescent boy with a mediastinal mass.',
      'The mass can cause stridor, dysphagia or SVC syndrome.',
      'MPO negativity rules out AML.',
    ],
    n: {
      'Acute myeloid leukemia': ['AML blasts are MPO positive and CD3 negative.', 'Adult with MPO-positive blasts and Auer rods.'],
      'B-lymphoblastic leukemia': ['B-ALL is CD19+ and CD10+, not CD3+.', 'Young child with CD10+ CD19+ TdT+ blasts.'],
      'Burkitt lymphoma': ['Burkitt cells are mature B cells, TdT negative.', 'Jaw or abdominal mass with starry-sky histology.'],
    },
  },
  uwc_ho222: {
    hy: [
      'Trastuzumab is IgG1 against HER2.',
      'NK cells bind its Fc portion via CD16 (FcγRIII).',
      'NK cells release perforin and granzymes, killing the tumor cell (ADCC).',
      'Trastuzumab also blocks HER2 signaling; main toxicity is cardiomyopathy.',
    ],
    n: {
      'CD8 T cells and interferon gamma': ['CD8 T cells recognize MHC I peptides, not antibodies.', 'Checkpoint inhibitor responses or viral clearance.'],
      'Neutrophils and lysosomes': ['Neutrophils mainly kill bacteria by phagocytosis.', 'Acute bacterial infection.'],
      'B cells and IgM': ['B cells make antibodies; they do not mediate ADCC.', 'Primary immune response with IgM.'],
    },
  },
  uwc_ho223: {
    hy: [
      'CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) block the G1-to-S transition.',
      'They keep Rb unphosphorylated, halting proliferation.',
      'They are used with endocrine therapy in HR+ HER2− metastatic breast cancer.',
      'Neutropenia is the main dose-limiting toxicity.',
    ],
    n: {
      'Cardiomyopathy': ['Cardiomyopathy is the trastuzumab and anthracycline toxicity.', 'Doxorubicin or trastuzumab therapy.'],
      'Immune-mediated toxicity': ['That follows checkpoint inhibitors.', 'Colitis or pneumonitis on anti-PD-1 therapy.'],
      'Peripheral neuropathy': ['That follows vinca alkaloids, taxanes or platinum drugs.', 'Vincristine or paclitaxel therapy.'],
    },
  },
  uwc_ho224: {
    hy: [
      'FISH uses fluorescent DNA probes for specific chromosomes or genes.',
      'It counts chromosome copies (trisomy 12) in interphase nuclei.',
      'It also detects CLL deletions (13q, 11q, 17p).',
      '17p deletion (TP53 loss) predicts a poor prognosis.',
    ],
    n: {
      'Flow cytometry': ['Flow measures surface proteins, not chromosome number.', 'Confirming CD5+ CD23+ B cells in CLL.'],
      'Gene sequencing': ['Sequencing detects base changes, not whole chromosome copies.', 'Finding TP53 point mutations or IGHV status.'],
      'Western blot': ['Western blot detects proteins.', 'Confirming a specific protein, eg HIV antibodies (historically).'],
    },
  },
  uwc_ho225: {
    hy: [
      'EPO is made by peritubular interstitial cells of the renal cortex.',
      'CKD lowers EPO, causing normocytic anemia.',
      'EPO prevents apoptosis of erythroid progenitors (CFU-E) and drives differentiation.',
      'Check iron first, because EPO fails without iron; risks include hypertension and clots.',
    ],
    n: {
      'Less free protoporphyrin': ['Free protoporphyrin falls when iron is given, not EPO.', 'Iron deficiency or lead poisoning improving with treatment.'],
      'Switch to fetal hemoglobin': ['That is a hydroxyurea effect.', 'Sickle cell disease on hydroxyurea.'],
      'Less splenic destruction': ['EPO does not change red cell destruction.', 'Splenectomy for hereditary spherocytosis.'],
    },
  },
  uwc_ho226: {
    hy: [
      'The EPO receptor has no intrinsic kinase.',
      'It uses JAK2, which phosphorylates STAT5.',
      'STAT5 enters the nucleus to drive erythroid genes.',
      'JAK2 V617F makes this signal constant in polycythemia vera.',
    ],
    n: {
      'Adenylate cyclase/cAMP': ['That is the pathway of Gs-coupled receptors.', 'Glucagon, TSH or beta-adrenergic signaling.'],
      'Phospholipase A2/arachidonic acid': ['That generates prostaglandins and leukotrienes.', 'Inflammation targeted by glucocorticoids.'],
      'Nuclear receptor': ['Nuclear receptors bind lipid-soluble hormones.', 'Steroid, thyroid hormone or vitamin D signaling.'],
    },
  },
  uwc_ho227: {
    hy: [
      'Myeloma bone lesions are sheets of clonal plasma cells.',
      'Plasma cells have clock-face chromatin and a perinuclear halo.',
      'Light chain casts cause waxy casts and renal failure.',
      'Lesions are purely lytic, so bone scan is often negative.',
    ],
    n: {
      'Glands with adjacent osteoblasts': ['That is metastatic adenocarcinoma with osteoblastic response.', 'Prostate cancer metastases to the spine.'],
      'Keratin and intercellular bridges': ['That is squamous cell carcinoma.', 'Metastatic squamous lung or head and neck cancer.'],
      'Sheets of clear cells': ['That is renal cell carcinoma.', 'Metastatic clear cell renal carcinoma (lytic, vascular).'],
    },
  },
  uwc_ho228: {
    hy: [
      'TTP is caused by low ADAMTS13, usually from autoantibodies.',
      'Ultra-large vWF multimers build platelet microthrombi.',
      'MAHA with schistocytes and severe thrombocytopenia; PT/PTT normal.',
      'Treat urgently with plasma exchange, steroids and caplacizumab.',
    ],
    n: {
      'Bacterial toxin activating coagulation': ['Shiga toxin causes HUS, mostly in children after bloody diarrhea.', 'Child with renal failure after E. coli O157:H7 diarrhea.'],
      'Inherited G6PD deficiency': ['G6PD causes episodic hemolysis without low platelets.', 'Hemolysis with bite cells after an oxidant drug.'],
      'Beta-globin missense mutation': ['That is sickle cell disease, not a microangiopathy.', 'Pain crises and dactylitis in a child with HbSS.'],
    },
  },
  uwc_ho229: {
    hy: [
      'Andexanet alfa is an inactive factor Xa decoy.',
      'It binds factor Xa inhibitors (apixaban, rivaroxaban).',
      'Idarucizumab reverses dabigatran.',
      'Protamine reverses heparin; PCC and vitamin K reverse warfarin.',
    ],
    n: {
      'Aspirin': ['Aspirin is reversed with platelet transfusion (if at all).', 'Bleeding on aspirin managed with platelets.'],
      'Dabigatran': ['Dabigatran is a thrombin inhibitor reversed by idarucizumab.', 'Bleeding on dabigatran.'],
      'Ticagrelor': ['Ticagrelor is a P2Y12 blocker, not a Xa inhibitor.', 'Bleeding on ticagrelor after stenting.'],
    },
  },
  uwc_ho230: {
    hy: [
      'Myeloma plasma cells make one useless paraprotein.',
      'Normal polyclonal antibody production falls.',
      'Patients get infections with encapsulated bacteria.',
      'Infection is a leading cause of death in myeloma.',
    ],
    n: {
      'Defective leukocyte adhesion': ['That is LAD (CD18 defect) from infancy.', 'Delayed umbilical cord separation and no pus.'],
      'Impaired membrane attack complex': ['That is C5-C9 deficiency.', 'Recurrent Neisseria infections.'],
      'Impaired superoxide generation': ['That is chronic granulomatous disease.', 'Child with catalase-positive infections.'],
    },
  },
  uwc_ho231: {
    hy: [
      'Factor VIIIa normally bridges factor IXa to factor X.',
      'Emicizumab is a bispecific antibody that does the same.',
      'Inhibitors (antibodies against factor VIII) do not affect it.',
      'It is given subcutaneously as prophylaxis.',
    ],
    n: {
      'Binds VIIa to activate X': ['That is recombinant factor VIIa.', 'Bypassing therapy for hemophilia with inhibitors during acute bleeding.'],
      'Anchors platelets to collagen': ['That is the role of vWF.', 'von Willebrand factor replacement.'],
      'Cross-links fibrin': ['That is factor XIII.', 'Factor XIII deficiency.'],
    },
  },
  uwc_ho232: {
    hy: [
      'Infection releases cytokines (IL-1, TNF, G-CSF).',
      'These release the marrow reserve of neutrophils and bands.',
      'The left shift shows real marrow mobilization.',
      'C. difficile colitis can cause very high WBC counts.',
    ],
    n: {
      'Autonomous myeloid proliferation': ['That is CML, persistent and BCR-ABL positive.', 'CML with basophilia.'],
      'Demargination alone': ['Demargination does not produce bands.', 'Leukocytosis right after steroids or epinephrine.'],
      'Lymphoid-to-myeloid switch': ['That is not a mechanism of leukocytosis.', 'Mixed-phenotype or lineage-switch leukemia.'],
    },
  },
  uwc_ho233: {
    hy: [
      'Most aplastic anemia is immune mediated: T cells attack stem cells.',
      'Pancytopenia with no organomegaly and normal-looking cells.',
      'Marrow is hypocellular and fatty.',
      'Treat with ATG and cyclosporine or a stem cell transplant.',
    ],
    n: {
      'Splenic trapping': ['That needs splenomegaly.', 'Hypersplenism in cirrhosis.'],
      'GP IIb/IIIa autoantibodies': ['That is ITP, affecting only platelets.', 'Isolated thrombocytopenia.'],
      'Vitamin deficiency': ['That gives macrocytes.', 'B12 or folate deficiency.'],
    },
  },
  uwc_ho234: {
    hy: [
      'Inflammation (IL-6) raises hepcidin.',
      'Hepcidin degrades ferroportin, trapping iron in macrophages.',
      'Labs: low iron, low TIBC, normal or high ferritin.',
      'Treat the underlying disease.',
    ],
    n: {
      'Immune hemolysis': ['That gives high retics and low haptoglobin.', 'Lupus with Coombs-positive hemolysis.'],
      'Increased folate use': ['That causes macrocytosis.', 'Chronic hemolysis or pregnancy.'],
      'Intrinsic factor antibodies': ['That is pernicious anemia.', 'B12 deficiency with neuropathy.'],
    },
  },
  uwc_ho235: {
    hy: [
      'DIC consumes clotting factors, natural anticoagulants and fibrinogen.',
      'Fibrinogen, protein C, antithrombin and factor VII all fall.',
      'D-dimer rises from fibrinolysis.',
      'Treat the cause and replace products if bleeding.',
    ],
    n: {
      'Low fibrinogen, high factor VII': ['Factors are consumed, not raised.', 'Not a typical pattern.'],
      'Low fibrinogen, high protein C': ['Protein C is consumed too.', 'Not a typical pattern.'],
      'High fibrinogen, protein C and VII': ['That fits an acute phase response.', 'Inflammation without DIC.'],
    },
  },
  uwc_ho236: {
    hy: [
      'Therapy-related MDS appears 5-7 years after alkylating agents.',
      'Dysplasia: oval macrocytes, pseudo-Pelger-Huet neutrophils.',
      'Marrow is usually hypercellular with ineffective hematopoiesis.',
      'It can progress to AML.',
    ],
    n: {
      'Sheets of plasma cells': ['That is myeloma.', 'Bone pain and M spike.'],
      'Collagen replacing the marrow': ['That is myelofibrosis.', 'Teardrop cells and a huge spleen.'],
      'Increased macrophage iron': ['That is anemia of chronic disease.', 'Chronic inflammation.'],
    },
  },
  uwc_ho237: {
    hy: [
      'Parvovirus B19 infects erythroid precursors.',
      'Giant pronormoblasts with glassy inclusions are typical.',
      'In chronic hemolysis, it causes aplastic crisis.',
      'Reticulocytes are very low; treat with transfusion.',
    ],
    n: {
      'Dietary folate deficiency': ['That gives megaloblasts, not viral inclusions.', 'Megaloblastic anemia.'],
      'Medication adverse effect': ['Drugs do not cause viral inclusions.', 'Drug-induced aplastic anemia.'],
      'Secondary iron overload': ['That causes organ damage, not aplasia.', 'Transfusion hemosiderosis.'],
    },
  },
  uwc_ho238: {
    hy: [
      'Most enlarged neck nodes in children are reactive to throat and respiratory infections.',
      'Supraclavicular nodes drain the chest (right) and abdomen (left, Virchow node).',
      'A supraclavicular node carries the highest risk of malignancy at any age.',
      'Biopsy early if supraclavicular, hard, fixed, over 2 cm or with B symptoms.',
    ],
    n: {
      'Anterior cervical': ['Anterior cervical nodes are usually reactive to throat infections.', 'Tender node with streptococcal pharyngitis or a cold.'],
      'Posterior cervical': ['Posterior nodes commonly enlarge with viral illness.', 'EBV mononucleosis or scalp infection.'],
      'Submandibular': ['Submandibular nodes drain the mouth and teeth.', 'Dental abscess or oral infection.'],
    },
  },
  uwc_ho239: {
    hy: [
      'Sickle cell anemia: valine replaces glutamic acid at position 6 of beta globin.',
      'Hydrophobic valine lets deoxygenated HbS polymerize.',
      'Sickled cells hemolyse and block small vessels, causing pain crises.',
      'Splenic infarction leads to functional asplenia and infections.',
    ],
    n: {
      'Phenylalanine deletion': ['That is the CFTR ΔF508 mutation.', 'Cystic fibrosis with recurrent lung infections and pancreatic insufficiency.'],
      'Phenylalanine for proline': ['That is not a hemoglobin mutation.', 'Never the sickle answer; a distractor for missense mutations in general.'],
      'Valine for lysine': ['Lysine is not at beta-6 in normal hemoglobin; lysine is the HbC substitution there.', 'Never right; HbC has lysine REPLACING glutamate.'],
    },
  },
  uwc_ho240: {
    hy: [
      'Pure red cell aplasia: severe anemia, very low reticulocytes, absent red cell precursors.',
      'White cells and platelets are normal.',
      'Thymoma is the classic associated tumor; parvovirus B19 is another cause.',
      'Thymoma is also linked to myasthenia gravis; thymectomy may help.',
    ],
    n: {
      'Hepatocellular carcinoma': ['HCC can secrete EPO and raise red cells.', 'Paraneoplastic erythrocytosis with a liver mass and high AFP.'],
      'Renal cell carcinoma': ['RCC causes erythrocytosis via EPO.', 'Flank mass, hematuria and a high hematocrit.'],
      'Cerebellar hemangioblastoma': ['Hemangioblastoma causes erythrocytosis via EPO.', 'Von Hippel-Lindau disease with a cerebellar tumor.'],
    },
  },
  uwc_ho241: {
    hy: [
      'Gaucher disease: autosomal recessive beta-glucocerebrosidase deficiency.',
      'Glucocerebroside builds up in macrophages with crinkled tissue-paper cytoplasm.',
      'Massive hepatosplenomegaly, pancytopenia, bone pain and Erlenmeyer flask femurs.',
      'Most common in Ashkenazi Jewish people; treat with enzyme replacement (imiglucerase).',
    ],
    n: {
      'Acute lymphoblastic leukemia': ['ALL fills the marrow with blasts, not lipid-laden macrophages.', 'Child with TdT+ blasts and bone pain.'],
      'Epstein-Barr virus': ['EBV causes atypical lymphocytes, not storage cells.', 'Teen with fever, sore throat and posterior nodes.'],
      'Fanconi anemia': ['Fanconi anemia causes an empty marrow.', 'Child with short stature, thumb anomalies and pancytopenia.'],
    },
  },
  uwc_ho242: {
    hy: [
      'G6PD deficiency: oxidant drugs cause hemolysis 2-4 days after exposure.',
      'Triggers: dapsone, primaquine, sulfonamides, nitrofurantoin, fava beans, infection.',
      'Heinz bodies are pitted by the spleen, leaving bite cells.',
      'X-linked recessive; check G6PD after the episode, when older cells have recovered.',
    ],
    n: {
      'Drug-induced sickling': ['Drugs do not cause sickling; it depends on HbS.', 'Patient with sickle cell disease in a pain crisis.'],
      'Red cell cytoskeleton defect': ['Cytoskeleton defects cause spherocytes, not bite cells.', 'Hereditary spherocytosis with high MCHC.'],
      'Disseminated intravascular coagulation': ['DIC shows schistocytes and bleeding.', 'Sepsis with oozing and low fibrinogen.'],
    },
  },
  uwc_ho243: {
    hy: [
      'Fanconi anemia is an inherited DNA repair defect present in every cell.',
      'An identical twin carries the same defect, so a syngeneic graft would fail.',
      'His own (autologous) stem cells carry the defect too.',
      'A healthy HLA-matched donor (unaffected sibling or unrelated) is needed.',
    ],
    n: {
      'Fresh autologous transplant': ['His own stem cells carry the defect.', 'Myeloma or relapsed lymphoma, where the patient’s stem cells are healthy.'],
      'Stored autologous cord cells': ['His cord blood carries the same inherited defect.', 'Acquired disease in a child with stored healthy cord blood.'],
      'Twin syngeneic transplant': ['His identical twin shares the defect.', 'Acquired aplastic anemia with a healthy identical twin.'],
    },
  },
  uwc_ho244: {
    hy: [
      'Anemia of chronic disease: inflammation raises hepcidin.',
      'Hepcidin degrades ferroportin, trapping iron in macrophages.',
      'Serum iron is low but marrow (macrophage) iron is high.',
      'TIBC is low and ferritin normal or high.',
    ],
    n: {
      'Circulating low, marrow low': ['Low iron everywhere is iron deficiency.', 'Microcytic anemia from chronic blood loss.'],
      'Circulating high, marrow low': ['This pattern does not match a common anemia.', 'Never typical; possibly confused with sideroblastic anemia, where both are high.'],
      'Circulating high, marrow high': ['High iron everywhere is overload.', 'Hemochromatosis or transfusion iron overload.'],
    },
  },
  uwc_ho245: {
    hy: [
      'Iron deficiency lowers hemoglobin and tissue oxygen.',
      'Renal peritubular fibroblasts sense hypoxia and raise EPO.',
      'Hepcidin is low in iron deficiency, to increase absorption.',
      'Heavy periods are a common cause in young women.',
    ],
    n: {
      'Serum hepcidin': ['Hepcidin falls in iron deficiency.', 'Anemia of chronic disease, where inflammation raises hepcidin.'],
      'Serum cytokines': ['There is no inflammation here.', 'Anemia of chronic disease from RA or chronic infection.'],
      'Macrophage iron retention': ['Macrophage iron is depleted.', 'Anemia of chronic disease, with iron trapped in macrophages.'],
    },
  },
  uwc_ho246: {
    hy: [
      'Tumor lysis: high potassium, uric acid, phosphate and LDH.',
      'Calcium falls as it binds the excess phosphate.',
      'Risk is highest with large, fast-growing tumors (ALL, Burkitt).',
      'Prevent with IV fluids and allopurinol or rasburicase.',
    ],
    n: {
      'Low K, high urate, high phosphate': ['Cell lysis releases potassium, so it rises.', 'Never the TLS pattern; low K suggests diuretics or vomiting.'],
      'High K, low urate, low phosphate': ['Urate and phosphate rise when nucleic acids are released.', 'Never the TLS pattern; would fit isolated hyperkalemia.'],
      'High K, high urate, low LDH': ['LDH rises with cell destruction.', 'Never the TLS pattern.'],
    },
  },
  uwc_ho247: {
    hy: [
      'Lenalidomide binds cereblon, part of an E3 ubiquitin ligase.',
      'The ligase then tags Ikaros and Aiolos for proteasomal degradation.',
      'Losing these transcription factors kills myeloma cells and boosts T cells.',
      'Lenalidomide is teratogenic and raises VTE risk; give prophylaxis.',
    ],
    n: {
      'Decreased surface expression': ['Ikaros and Aiolos are nuclear proteins.', 'A drug that downregulates a surface receptor.'],
      'Decreased lysosomal proteolysis': ['Degradation is proteasomal, and it increases.', 'Lysosomal storage diseases.'],
      'Increased promoter binding': ['The factors are destroyed, not activated.', 'A drug that activates transcription factors.'],
    },
  },
  uwc_ho248: {
    hy: [
      'Megaloblastic anemia: impaired DNA synthesis with normal RNA synthesis.',
      'Long-term PPIs lower acid and B12 release from food.',
      'Oval macrocytes and hypersegmented neutrophils.',
      'Severe cases cause pancytopenia.',
    ],
    n: {
      'Impaired heme production': ['Heme defects give small cells.', 'Lead poisoning or sideroblastic anemia.'],
      'Inadequate erythropoietin': ['Low EPO gives normocytic anemia.', 'Chronic kidney disease.'],
      'Marrow replaced by fat': ['That is aplastic anemia.', 'Pancytopenia after a drug or virus.'],
    },
  },
  uwc_ho249: {
    hy: [
      'Obesity is a chronic low-grade inflammatory state.',
      'Adipose tissue releases IL-6, raising hepcidin.',
      'Anemia of chronic inflammation is normocytic with low reticulocytes.',
      'Iron is trapped in macrophages.',
    ],
    n: {
      'Extravascular hemolysis': ['Hemolysis gives high reticulocytes.', 'Hereditary spherocytosis or warm AIHA.'],
      'Microangiopathic hemolysis': ['That gives schistocytes and low platelets.', 'TTP, HUS or DIC.'],
      'Occult blood loss': ['Chronic blood loss gives microcytosis.', 'GI bleeding from colon cancer.'],
    },
  },
  uwc_ho250: {
    hy: [
      'Carcinomas usually spread first through lymphatics to regional nodes.',
      'Floor-of-mouth cancer drains to submandibular and upper cervical nodes.',
      'Sarcomas usually spread through blood (often to lungs).',
      'Tobacco and alcohol are the main risk factors for oral SCC.',
    ],
    n: {
      'Direct invasion': ['A separate node shows lymphatic spread, not continuous invasion.', 'Tumor growing directly into the mandible or tongue.'],
      'Perineural invasion': ['That causes pain or numbness along a nerve.', 'Adenoid cystic carcinoma of salivary glands.'],
      'Venous spread': ['That is typical of sarcomas and some carcinomas (RCC, HCC).', 'Sarcoma metastasis to the lungs.'],
    },
  },
  uwc_ho251: {
    hy: [
      'NK1 antagonists (aprepitant) block substance P.',
      'They prevent acute and especially delayed chemotherapy nausea.',
      'Used with 5-HT3 blockers and dexamethasone.',
      'Cisplatin is highly emetogenic.',
    ],
    n: {
      'Malignancy-related anorexia': ['NK1 blockers do not treat anorexia.', 'Cancer cachexia treated with megestrol or steroids.'],
      'Metastasis-related hypercalcemia': ['NK1 blockers do not lower calcium.', 'Hypercalcemia treated with fluids, calcitonin and bisphosphonates.'],
      'Opioid-induced constipation': ['NK1 blockers do not treat constipation.', 'Methylnaltrexone or laxatives for opioid constipation.'],
    },
  },
  uwc_ho252: {
    hy: [
      'Hydroxyurea inhibits ribonucleotide reductase.',
      'Less deoxyribonucleotide slows DNA synthesis, causing macrocytosis.',
      'Higher doses suppress the marrow, causing pancytopenia.',
      'Monitor blood counts on hydroxyurea.',
    ],
    n: {
      'Antibiotic autoimmune hemolysis': ['Hemolysis raises reticulocytes.', 'Positive Coombs after ceftriaxone or penicillin.'],
      'Too few methyl donors': ['That suggests B12 or folate deficiency.', 'Megaloblastic anemia with hypersegmented neutrophils.'],
      'Splenic sequestration': ['Sequestration raises reticulocytes and enlarges the spleen.', 'Toddler with sickle cell and a sudden big spleen.'],
    },
  },
  uwc_ho253: {
    hy: [
      'Aspirin irreversibly acetylates COX-1 and COX-2.',
      'High-dose aspirin is preferred for post-MI pericarditis.',
      'Other NSAIDs may impair myocardial scar healing after MI.',
      'Colchicine is added to prevent recurrence.',
    ],
    n: {
      'Acetaminophen': ['Acetaminophen has little anti-inflammatory action and does not acetylate COX.', 'Pain or fever when NSAIDs are contraindicated.'],
      'Celecoxib': ['Celecoxib is a reversible COX-2 inhibitor.', 'Arthritis pain in a patient at GI bleeding risk.'],
      'Colchicine': ['Colchicine inhibits microtubules, not COX.', 'Gout flare or recurrent pericarditis prevention.'],
    },
  },
  uwc_ho254: {
    hy: [
      'Vincristine binds beta-tubulin and blocks microtubule polymerization.',
      'Without a mitotic spindle, cells arrest in M phase.',
      'Neurons depend on microtubules, so neuropathy develops.',
      'Vincristine is the "O" (Oncovin) in R-CHOP.',
    ],
    n: {
      'G1 phase': ['G1 arrest is caused by CDK4/6 inhibitors.', 'Palbociclib in HR+ breast cancer.'],
      'S phase': ['S-phase drugs are antimetabolites.', 'Methotrexate, 5-FU or cytarabine.'],
      'G2 phase': ['G2 arrest is caused by bleomycin.', 'Bleomycin in ABVD for Hodgkin lymphoma.'],
    },
  },
  uwc_ho255: {
    hy: [
      'Ceftriaxone is a common cause of drug-induced immune hemolytic anemia.',
      'Antibodies form against drug–red cell complexes.',
      'Hemolysis is rapid and resolves when the drug stops.',
      'Coombs test is positive.',
    ],
    n: {
      'Anemia of chronic disease': ['ACD develops slowly over weeks to months.', 'Gradual mild anemia in chronic inflammation.'],
      'Antibiotic marrow suppression': ['Marrow suppression gives low reticulocytes.', 'Chloramphenicol or linezolid with cytopenias.'],
      'Disseminated intravascular coagulation': ['DIC causes bleeding and long PT/PTT.', 'Sepsis with oozing and low fibrinogen.'],
    },
  },
  uwc_ho256: {
    hy: [
      'T-ALL arises from pre-T lymphoblasts.',
      'They normally mature in the thymus into T lymphocytes.',
      'A thymic mass can cause stridor, dysphagia or SVC syndrome.',
      'Blasts are TdT+ and CD3+.',
    ],
    n: {
      'B lymphocytes': ['B lymphoblasts cause B-ALL, rarely with a mediastinal mass.', 'Young child with CD10+ CD19+ blasts.'],
      'Monocytes': ['Monocytic precursors cause monocytic AML.', 'AML with gum infiltration and skin involvement.'],
      'Erythrocytes': ['Erythroid precursors cause rare erythroid leukemia.', 'Rare AML with erythroid blasts.'],
    },
  },
  uwc_ho257: {
    hy: [
      'Myeloablative chemotherapy suppresses T cells for months.',
      'Latent EBV can reactivate.',
      'This can cause post-transplant lymphoproliferative disorder.',
      'Autologous transplants do not cause GVHD or rejection.',
    ],
    n: {
      'Acute transplant rejection': ['His own cells are not rejected.', 'Kidney or heart transplant from a donor.'],
      'Chronic transplant rejection': ['Autologous cells are not rejected.', 'Chronic allograft nephropathy after kidney transplant.'],
      'Graft-versus-host disease': ['His own cells do not attack him.', 'Allogeneic stem cell transplant.'],
    },
  },
  uwc_ho258: {
    hy: [
      'G6PD hemolysis raises reticulocytes and LDH.',
      'Haptoglobin falls.',
      'Indirect bilirubin rises.',
      'Smear shows Heinz bodies and bite cells.',
    ],
    n: {
      'Low retics and LDH, normal haptoglobin': ['That is not hemolysis.', 'Marrow failure such as aplastic anemia.'],
      'High retics, normal LDH': ['LDH rises when red cells lyse.', 'Recovery after bleeding, where retics rise without hemolysis.'],
      'Normal retics, high LDH': ['Retics rise within days of hemolysis.', 'Very early hemolysis, or hemolysis with a suppressed marrow.'],
    },
  },
  uwc_ho259: {
    hy: [
      'Venetoclax blocks BCL-2 directly.',
      'BAX and BAK form mitochondrial pores.',
      'Cytochrome c is released and caspases activate.',
      'CLL cells die quickly; ramp dose to avoid tumor lysis.',
    ],
    n: {
      'Buildup of ubiquitin-tagged proteins': ['That is proteasome inhibition.', 'Bortezomib in multiple myeloma.'],
      'Greater vulnerability to cytotoxic T cells': ['That is checkpoint inhibitors.', 'Anti-PD-1 therapy in melanoma.'],
      'Increased single-strand DNA breaks': ['That is topoisomerase I inhibitors.', 'Irinotecan in colon cancer.'],
    },
  },
  uwc_ho260: {
    hy: [
      'Polychromasia and nucleated red cells show a strong marrow response.',
      'Spherocytes show red cell membrane damage.',
      'Together they mean hemolytic anemia.',
      'Coombs test separates immune from hereditary spherocytosis.',
    ],
    n: {
      'Erythropoietin deficiency': ['Low EPO gives low reticulocytes.', 'Chronic kidney disease.'],
      'Iron deficiency anemia': ['Iron deficiency gives small pale cells.', 'Microcytic anemia from blood loss.'],
      'Thrombotic microangiopathy': ['That gives schistocytes and low platelets.', 'TTP or HUS.'],
    },
  },
  uwc_ho261: {
    hy: [
      'Chronic infection (HIV) causes anemia of chronic disease.',
      'Hepcidin traps iron in macrophages.',
      'Low iron and low TIBC; ferritin normal or high.',
      'Iron cannot be used for heme synthesis.',
    ],
    n: {
      'Decreased globin chain synthesis': ['That is thalassemia, with normal iron studies.', 'Microcytosis with high RBC count and raised HbA2.'],
      'Heme synthesis enzyme deficiency': ['That is sideroblastic anemia, with high iron.', 'Ring sideroblasts after isoniazid or alcohol.'],
      'Fibrin in the microcirculation': ['That is microangiopathic hemolysis.', 'TTP, HUS or DIC with schistocytes.'],
    },
  },
  uwc_ho262: {
    hy: [
      'G6PD makes NADPH in red cells.',
      'NADPH keeps glutathione reduced to neutralize oxidants.',
      'Sulfa drugs trigger hemolysis in G6PD deficiency.',
      'It is X-linked recessive.',
    ],
    n: {
      'Antibody red cell destruction': ['Antibody hemolysis is Coombs positive.', 'Warm AIHA in lupus or CLL.'],
      'Inherited membrane defect': ['Membrane defects cause chronic spherocytic hemolysis.', 'Hereditary spherocytosis.'],
      'Abnormal hemoglobin structure': ['Abnormal hemoglobins cause chronic disease, not drug-triggered episodes.', 'Sickle cell disease.'],
    },
  },
  uwc_ho263: {
    hy: [
      'vWD: platelet count and PT are normal.',
      'Low vWF lowers factor VIII, so aPTT may be prolonged.',
      'Bleeding time is prolonged.',
      'Ristocetin cofactor activity is low.',
    ],
    n: {
      'Low platelets, normal PT and aPTT': ['vWD does not lower platelet count (except type 2B).', 'ITP with isolated thrombocytopenia.'],
      'Only the PT prolonged': ['PT is normal in vWD.', 'Factor VII deficiency or early warfarin.'],
      'PT and aPTT both prolonged': ['PT is normal in vWD.', 'DIC, liver disease or vitamin K deficiency.'],
    },
  },
  uwc_ho264: {
    hy: [
      'Bleomycin binds iron and oxygen to form free radicals.',
      'Free radicals break DNA strands.',
      'Lungs lack bleomycin hydrolase, so they develop fibrosis.',
      'Bleomycin is part of ABVD.',
    ],
    n: {
      'Blocks microtubules': ['That is vinca alkaloids.', 'Vincristine causing neuropathy.'],
      'Inhibits thymidylate synthase': ['That is 5-FU.', '5-FU causing mucositis.'],
      'Inhibits topoisomerase II': ['That is etoposide or doxorubicin.', 'Doxorubicin causing cardiomyopathy.'],
    },
  },
  uwc_ho265: {
    hy: [
      'Plummer-Vinson syndrome: iron deficiency, esophageal webs and atrophic glossitis.',
      'Spoon nails (koilonychia) are common.',
      'Iron treats the anemia and often improves swallowing.',
      'It raises the risk of esophageal squamous cell carcinoma.',
    ],
    n: {
      'Erythropoietin': ['EPO does not correct iron deficiency.', 'Anemia of chronic kidney disease.'],
      'Folic acid': ['Folate treats megaloblastic anemia.', 'Folate deficiency in alcohol use or pregnancy.'],
      'Pyridoxine': ['B6 treats sideroblastic anemia.', 'Isoniazid-induced sideroblastic anemia.'],
    },
  },
  uwc_ho266: {
    hy: [
      'Lupus can cause warm autoimmune hemolytic anemia.',
      'IgG coats red cells.',
      'Splenic macrophages remove them (extravascular hemolysis).',
      'Coombs positive; treat with steroids.',
    ],
    n: {
      'Bone marrow suppression': ['Marrow suppression gives low reticulocytes.', 'Aplastic anemia or chemotherapy.'],
      'Intrinsic factor antibodies': ['That is pernicious anemia.', 'B12 deficiency with neuropathy.'],
      'Thrombotic microangiopathy': ['That gives schistocytes and low platelets.', 'TTP, including in lupus.'],
    },
  },
  uwc_ho267: {
    hy: [
      'Bevacizumab binds VEGF-A.',
      'It blocks new vessel formation.',
      'Wound healing needs angiogenesis, so wounds reopen.',
      'Other risks: hypertension, proteinuria, bleeding and GI perforation.',
    ],
    n: {
      'Arteriole wall thickening': ['That is hyaline arteriolosclerosis.', 'Long-standing hypertension or diabetes.'],
      'Impaired inflammatory cell migration': ['That is glucocorticoid effect.', 'Poor healing on long-term steroids.'],
      'Poor collagen hydroxylation': ['That is vitamin C deficiency.', 'Scurvy with bleeding gums.'],
    },
  },
  uwc_ho268: {
    hy: [
      'Delayed hemolytic reactions occur 3-14 days after transfusion.',
      'Past pregnancy or transfusion sensitized her to a minor antigen (Kidd, Rh, Duffy).',
      'Antibody levels rise (anamnestic response) and cause extravascular hemolysis.',
      'Direct Coombs becomes positive; screen future units.',
    ],
    n: {
      'Donor antibodies to her ABO antigen': ['Donor plasma antibodies cause mild immediate hemolysis.', 'Transfusing O platelets with high anti-A to a type A patient.'],
      'Her antibodies to donor ABO antigen': ['ABO mismatch causes immediate intravascular hemolysis.', 'Acute hemolytic reaction minutes after starting.'],
      'Her antibodies to donor IgA': ['Anti-IgA causes anaphylaxis.', 'IgA-deficient patient with anaphylaxis during transfusion.'],
    },
  },
  uwc_ho269: {
    hy: [
      'Heparin activates antithrombin III about 1000-fold.',
      'Antithrombin inhibits thrombin and factor Xa.',
      'Thrombin time and PTT are prolonged; Xa activity falls.',
      'Monitor with aPTT.',
    ],
    n: {
      'TT unchanged, PTT prolonged, Xa down': ['Heparin also inhibits thrombin, so TT rises.', 'Fondaparinux-like pure anti-Xa effect.'],
      'TT prolonged, PTT unchanged, Xa up': ['Heparin prolongs the PTT and lowers Xa activity.', 'Never a drug effect; an isolated long TT suggests low or abnormal fibrinogen.'],
      'TT and PTT prolonged, Xa unchanged': ['Heparin also inhibits Xa.', 'Direct thrombin inhibitor such as argatroban.'],
    },
  },
  uwc_ho270: {
    hy: [
      'Nephrotic glomeruli leak antithrombin III.',
      'This causes a hypercoagulable state.',
      'Renal vein thrombosis is typical in membranous nephropathy.',
      'A new left varicocele can be a clue (left gonadal vein drains into left renal vein).',
    ],
    n: {
      'Albumin': ['Albumin loss causes edema, not clots.', 'Edema and hyperlipidemia in nephrotic syndrome.'],
      'Alpha-1 antitrypsin': ['Losing it does not cause clots.', 'Alpha-1 antitrypsin deficiency with emphysema and liver disease.'],
      'Immunoglobulins': ['Loss raises infection risk, not clots.', 'Infections in nephrotic syndrome.'],
    },
  },
  uwc_ho271: {
    hy: [
      'Donor T cells cause GVHD.',
      'Removing CD3+ cells lowers GVHD risk.',
      'But it raises relapse and infection risk (loss of graft-versus-leukemia).',
      'GVHD affects skin, liver and gut.',
    ],
    n: {
      'Cytomegalovirus infection': ['T-cell depletion raises CMV risk.', 'Viral reactivation after T-cell-depleted transplant.'],
      'Immunoglobulin deficiency': ['That is a B-cell problem.', 'Rituximab or CD19 CAR T therapy.'],
      'Leukemia relapse': ['T-cell depletion raises relapse risk.', 'Loss of graft-versus-leukemia effect.'],
    },
  },
  uwc_ho272: {
    hy: [
      'Warfarin blocks new gamma-carboxylation of factors II, VII, IX and X.',
      'Already-made factors persist until cleared.',
      'Factor II has the longest half-life (about 60 hours).',
      'Full anticoagulation takes several days; bridge with heparin.',
    ],
    n: {
      'Antibodies to PF4-heparin': ['That is HIT.', 'Platelet fall 5-10 days into heparin.'],
      'High vitamin K stores': ['Vitamin K is stored poorly; high intake causes warfarin resistance.', 'Patient eating lots of leafy greens with a low INR.'],
      'Slow gut absorption': ['Warfarin is absorbed rapidly and completely.', 'Drugs with poor oral absorption.'],
    },
  },
};
