/**
 * Medworld Rapid · Hematology & Oncology: longer explanation and wrong-answer
 * notes, part 3 (cases 137-204). Same shape as hemoncMore1.js.
 */
export default {
  uwc_ho140: {
    hy: [
      'Stored blood contains citrate as an anticoagulant.',
      'Rapid transfusion overwhelms liver metabolism of citrate.',
      'Citrate chelates ionized calcium, causing tingling, tetany and arrhythmias.',
      'Give IV calcium during massive transfusion.',
    ],
    n: {
      'Antibody red cell damage': ['Hemolytic reactions cause fever and hemoglobinuria, not low calcium.', 'ABO-incompatible transfusion reaction.'],
      'Potassium leak in storage': ['Stored blood can raise potassium, not lower calcium.', 'Hyperkalemia after massive transfusion of old blood.'],
      'Renal calcium wasting': ['Kidneys are not the cause in acute transfusion.', 'Loop diuretic use or tubular disorders.'],
    },
  },
  uwc_ho141: {
    hy: [
      'Anti-D immunoglobulin (RhoGAM) is IgG.',
      'It coats fetal Rh+ cells in maternal blood so they are cleared.',
      'This prevents maternal sensitization to Rh(D).',
      'Give at 28 weeks and within 72 hours of delivery or any bleeding event.',
    ],
    n: {
      'IgM': ['IgM is too large to cross the placenta and is not used.', 'First antibody response or ABO isoagglutinins.'],
      'IgA': ['IgA is mucosal and not used for Rh prophylaxis.', 'Secretory immunity in breast milk.'],
      'IgD': ['IgD is a B-cell receptor, not a therapy.', 'Naive B-cell surface marker.'],
    },
  },
  uwc_ho142: {
    hy: [
      'Advanced HIV raises EBV-related lymphoma risk up to 60-fold.',
      'Low CD4 counts allow EBV-infected B cells to grow unchecked.',
      'DLBCL is the most common HIV-associated lymphoma.',
      'Antiretroviral therapy reduces the risk.',
    ],
    n: {
      'Aspirin and NSAID use': ['NSAIDs do not cause lymphoma.', 'Peptic ulcers or kidney injury.'],
      'Cigarette smoking': ['Smoking is not a major lymphoma risk.', 'Lung or bladder cancer.'],
      'Radiation exposure': ['Radiation is more linked to leukemia and solid tumors.', 'Leukemia after nuclear exposure.'],
    },
  },
  uwc_ho143: {
    hy: [
      'Malignant lymphoid proliferations are monoclonal.',
      'A single TCR or Ig gene rearrangement proves clonality.',
      'Reactive hyperplasia is polyclonal.',
      'Pleomorphism and mitoses occur in both reactive and malignant nodes.',
    ],
    n: {
      'Marked lymphocyte pleomorphism': ['Reactive nodes can also be pleomorphic.', 'Supporting a high-grade lymphoma already proven clonal.'],
      'Abundant mitotic figures': ['Active germinal centers have many mitoses.', 'Grading a known malignancy.'],
      'Mixture of lymphoid cell types': ['A mixed population suggests a reactive node.', 'Reactive lymphadenitis.'],
    },
  },
  uwc_ho144: {
    hy: [
      'Aplastic anemia causes pancytopenia because fat replaces much of the normal blood-forming marrow.',
      'Immune injury, drugs, toxins and some viral infections can damage marrow stem cells.',
      'Cells look normal; no splenomegaly.',
      'Treat with immunosuppression (ATG, cyclosporine) or stem cell transplant.',
    ],
    n: {
      'Hypercellular marrow of blasts': ['Blasts would be seen on the smear, and cells here look normal.', 'Acute leukemia with circulating blasts and bone pain.'],
      'Hypocellular marrow with fibrosis': ['Fibrosis suggests myelofibrosis with a big spleen.', 'Myelofibrosis with teardrop cells.'],
      'Promyelocytes with Auer rods': ['That is APL with DIC.', 'Acute promyelocytic leukemia.'],
    },
  },
  uwc_ho145: {
    hy: [
      'Pure red cell aplasia causes isolated anemia with a markedly reduced reticulocyte count.',
      'Thymoma (anterior mediastinal mass) is a classic cause.',
      'It is immune mediated, with T cells or antibodies attacking erythroid precursors.',
      'Thymoma is also linked to myasthenia gravis and hypogammaglobulinemia.',
    ],
    n: {
      'Plasma cells filling the marrow': ['Myeloma does not cause a mediastinal mass and usually causes more than anemia.', 'Myeloma with CRAB features.'],
      'Low renal erythropoietin': ['Kidney function is normal here.', 'Chronic kidney disease.'],
      'Splenic destruction of red cells': ['That is hemolysis, with high reticulocytes.', 'Hereditary spherocytosis.'],
    },
  },
  uwc_ho146: {
    hy: [
      't(8;14) moves MYC next to the IgH promoter.',
      'MYC is a transcription factor that drives growth and proliferation.',
      'This causes Burkitt lymphoma.',
      'Endemic Burkitt involves the jaw and is EBV linked.',
    ],
    n: {
      'Apoptosis inhibition': ['That is BCL2 in follicular lymphoma.', 'Follicular lymphoma.'],
      'DNA repair': ['MYC does not repair DNA.', 'BRCA or mismatch repair defects.'],
      'G1-to-S transition': ['That is cyclin D1 in mantle cell lymphoma.', 'Mantle cell lymphoma.'],
    },
  },
  uwc_ho149: {
    hy: [
      'Enoxaparin binds and activates antithrombin III.',
      'Activated antithrombin mainly inhibits factor Xa.',
      'It is used in acute coronary syndrome and DVT.',
      'It is renally cleared; adjust dose in kidney failure.',
    ],
    n: {
      'Fibrin': ['Fibrin is the clot itself.', 'Target of thrombolytic drugs indirectly.'],
      'Plasminogen': ['Plasminogen is activated by alteplase.', 'Thrombolysis for STEMI or stroke.'],
      'Protein C': ['Protein C is a natural anticoagulant not bound by enoxaparin.', 'Warfarin skin necrosis.'],
    },
  },
  uwc_ho150: {
    hy: [
      'Pancytopenia with hypocellular marrow largely replaced by fat suggests aplastic anemia.',
      'Causes include idiopathic immune attack, drugs, viruses and inherited syndromes (Fanconi).',
      'Children with aplastic anemia should be checked for Fanconi anemia.',
      'Stem cell transplant can cure young patients.',
    ],
    n: {
      'Acute lymphoblastic leukemia': ['ALL fills the marrow with blasts.', 'Child with blasts and bone pain.'],
      'Myelodysplastic syndrome': ['MDS usually has a cellular, dysplastic marrow.', 'Older adult after chemotherapy.'],
      'Myelofibrosis': ['Myelofibrosis shows fibrosis and a big spleen.', 'Older adult with a dry tap and teardrops.'],
    },
  },
  uwc_ho151: {
    hy: [
      'Iron deficiency in a postmenopausal woman means blood loss until proven otherwise.',
      'The usual source is the GI tract.',
      'Evaluate with colonoscopy and upper endoscopy.',
      'Colorectal cancer must be ruled out.',
    ],
    n: {
      'Substance use disorder': ['Alcohol use causes macrocytosis, not iron deficiency.', 'Macrocytic anemia in heavy drinkers.'],
      'Hematologic malignancy': ['Blood cancers do not usually cause iron deficiency.', 'Pancytopenia with blasts.'],
      'Hemolysis': ['Hemolysis keeps iron in the body.', 'Anemia with high LDH and low haptoglobin.'],
    },
  },
  uwc_ho152: {
    hy: [
      'Iron deficiency typically lowers ferritin and transferrin saturation while raising total iron-binding capacity.',
      'Ferritin is the first value to fall.',
      'Menstrual blood loss, rapid growth and inadequate dietary iron increase the risk of deficiency.',
      'Non-heme iron is absorbed less well; vitamin C helps absorption.',
    ],
    n: {
      'Normal ferritin, low MCV': ['Normal ferritin suggests thalassemia trait.', 'Thalassemia trait with high RBC count.'],
      'Normal ferritin, high MCV': ['That suggests B12 or folate deficiency.', 'Megaloblastic anemia.'],
      'High ferritin, low transferrin': ['That is anemia of chronic disease.', 'Chronic inflammation.'],
    },
  },
  uwc_ho153: {
    hy: [
      'Reticulocytes are young red cells with residual ribosomal RNA.',
      'RNA stains blue-gray (polychromasia) on Wright stain.',
      'Supravital stains (new methylene blue) show reticulum.',
      'Reticulocytosis peaks about 7-10 days after starting iron.',
    ],
    n: {
      'Golgi apparatus': ['Reticulocytes lack a Golgi.', 'Plasma cell perinuclear clear zone.'],
      'Hemoglobin precipitates': ['Precipitates are Heinz bodies.', 'G6PD deficiency.'],
      'Histones': ['Reticulocytes have no nucleus.', 'Nuclear proteins in nucleated cells.'],
    },
  },
  uwc_ho154: {
    hy: [
      'T-ALL often presents in teenage boys with a mediastinal mass.',
      'TdT marks immature lymphoblasts; CD3 marks T cells.',
      'Pleural effusion with blasts is common.',
      'Mediastinal masses can compress airway and SVC.',
    ],
    n: {
      'CD15 and CD30': ['CD15 and CD30 mark Reed-Sternberg cells, not blasts.', 'Young adult with a mediastinal mass and Reed-Sternberg cells (nodular sclerosis Hodgkin).'],
      'CD20 and surface immunoglobulin': ['That marks mature B cells.', 'B-cell lymphoma or CLL.'],
      'CD33 and myeloperoxidase': ['These mark myeloid blasts, and AML rarely makes a mediastinal mass.', 'Older adult with MPO-positive blasts and Auer rods (AML).'],
    },
  },
  uwc_ho155: {
    hy: [
      'P-glycoprotein (encoded by MDR1/ABCB1) is an ATP-dependent efflux pump in the cell membrane.',
      'It pumps many unrelated drugs out of cancer cells, so one pump causes multidrug resistance.',
      'Substrates include anthracyclines (doxorubicin), vinca alkaloids, taxanes and etoposide.',
      'It is also normally found in gut, kidney, liver and the blood-brain barrier.',
    ],
    n: {
      'Apoptosis regulator': ['BCL2-type proteins block cell death but do not lower drug levels inside the cell.', 'Resistance with normal intracellular drug levels, eg BCL2 overexpression in follicular lymphoma.'],
      'Cell adhesion molecule': ['Adhesion molecules affect invasion and metastasis, not drug efflux.', 'Loss of E-cadherin allowing carcinoma cells to detach and invade.'],
      'DNA repair enzyme': ['Repair enzymes undo drug damage but do not pump drug out.', 'Resistance to alkylating agents or cisplatin through raised DNA repair (eg MGMT).'],
    },
  },
  uwc_ho156: {
    hy: [
      'Sickled cells get trapped in the splenic cords and block its vessels.',
      'Repeated infarction scars the spleen until it is small, fibrotic and calcified (autosplenectomy).',
      'Function is lost in early childhood, often before the spleen shrinks.',
      'Asplenia leaves patients at risk from encapsulated bacteria; give vaccines and penicillin prophylaxis.',
    ],
    n: {
      'Extramedullary hematopoiesis': ['Blood production in the spleen enlarges it rather than shrinking it.', 'Big spleen in beta thalassemia major or myelofibrosis.'],
      'Follicular hyperplasia': ['Reactive follicles enlarge the spleen.', 'Splenomegaly from chronic infection or autoimmune disease such as lupus.'],
      'Lipid accumulation': ['Stored lipid makes the spleen huge, not small.', 'Gaucher or Niemann-Pick disease with massive splenomegaly.'],
    },
  },
  uwc_ho157: {
    hy: [
      'Hemolytic uremic syndrome combines microangiopathic hemolytic anemia, thrombocytopenia and acute kidney injury.',
      'Hemolysis raises LDH and indirect (unconjugated) bilirubin and lowers haptoglobin.',
      'Clotting factors are not consumed, so PT, PTT and fibrinogen are normal.',
      'Normal clotting tests separate HUS and TTP from DIC.',
    ],
    n: {
      'Elevated haptoglobin': ['Free hemoglobin binds and depletes haptoglobin in hemolysis.', 'Acute inflammation without hemolysis (haptoglobin is an acute phase protein).'],
      'Prolonged thrombin and prothrombin times': ['Factors are not used up in HUS.', 'DIC from sepsis or trauma, with factor consumption.'],
      'Low fibrinogen, high D-dimer': ['That shows widespread clotting and fibrinolysis.', 'DIC, eg from sepsis, abruption or APL.'],
    },
  },
  uwc_ho158: {
    hy: [
      'Dactylitis (hand-foot syndrome) is often the first sign of sickle cell disease, at 6-24 months.',
      'Ongoing hemolysis lowers haptoglobin and raises LDH, indirect bilirubin and reticulocytes.',
      'Functional asplenia explains the sibling’s death from pneumococcal sepsis.',
      'Start penicillin prophylaxis and vaccines; hydroxyurea is offered from 9 months.',
    ],
    n: {
      'Left ventricular systolic function': ['Systolic function is preserved in young children with sickle cell.', 'Older transfused patient with cardiac iron overload, or a child after doxorubicin.'],
      'Serum albumin': ['Albumin is normal in sickle cell disease.', 'Nephrotic syndrome, liver failure or malnutrition.'],
      'Serum C4': ['Complement levels are normal.', 'Hereditary angioedema (C1 inhibitor deficiency) or active lupus.'],
    },
  },
  uwc_ho159: {
    hy: [
      'Methotrexate inhibits dihydrofolate reductase (DHFR).',
      'Dihydrofolate (stored as polyglutamates) builds up, and tetrahydrofolate runs out.',
      'Without THF, thymidylate and purine synthesis stop, so dividing trophoblast cells die.',
      'Leucovorin (folinic acid) bypasses DHFR to rescue normal cells.',
    ],
    n: {
      'Folinic acid': ['Folinic acid is the rescue drug, not something that builds up.', 'Leucovorin given after high-dose methotrexate to protect normal cells.'],
      'Para-aminobenzoic acid': ['PABA is a bacterial folate precursor, not used by human cells.', 'Sulfonamides competing with PABA in bacterial folate synthesis.'],
      'Tetrahydrofolate': ['THF falls, because its production by DHFR is blocked.', 'Normal folate cycle without a DHFR inhibitor.'],
    },
  },
  uwc_ho160: {
    hy: [
      'Extramedullary hematopoiesis means blood made outside the marrow, mainly in liver and spleen.',
      'It occurs when severe chronic hemolysis pushes erythropoietin very high.',
      'Beta thalassemia major is the classic cause; sickle cell disease can do it too.',
      'Marrow expansion also thins and widens skull and facial bones (crew-cut, chipmunk face).',
    ],
    n: {
      'Cobalamin deficiency': ['B12 deficiency causes ineffective erythropoiesis inside the marrow, not in liver and spleen.', 'Megaloblastic marrow with hypersegmented neutrophils.'],
      'Erythropoietin deficiency': ['Low EPO reduces red cell production everywhere.', 'Anemia of chronic kidney disease.'],
      'Frequent transfusions': ['Transfusion suppresses EPO and so reduces extramedullary hematopoiesis.', 'Well-transfused thalassemia with iron overload but little marrow expansion.'],
    },
  },
  uwc_ho161: {
    hy: [
      'In aplastic anemia, healthy kidneys sense hypoxia and raise EPO.',
      'The empty marrow cannot respond, so reticulocytes are very low.',
      'Red cells are normocytic (sometimes slightly macrocytic).',
      'Hemolysis markers are normal; marrow is fatty with few cells.',
    ],
    n: {
      'High EPO, high retics, low haptoglobin': ['A high reticulocyte count shows a working marrow, as in hemolysis.', 'Hemolytic anemia, eg hereditary spherocytosis or AIHA.'],
      'Low EPO, high retics, low MCV': ['Retics cannot be high without EPO drive and a working marrow.', 'Never a single cause; small cells with good retics suggest thalassemia with hemolysis.'],
      'Low EPO, low retics, normal MCV': ['EPO is high, not low, in aplastic anemia.', 'Anemia of chronic kidney disease.'],
    },
  },
  uwc_ho163: {
    hy: [
      'Lead poisoning can cause abdominal colic, constipation, neuropathy, cognitive changes and anemia.',
      'Lead blocks pyrimidine 5′-nucleotidase, so ribosomes clump as coarse basophilic stippling.',
      'It also blocks ALA dehydratase and ferrochelatase, giving a microcytic, sideroblastic anemia.',
      'Ask about exposure to old paint, renovation dust, battery manufacturing and metal smelting.',
    ],
    n: {
      'Acute intermittent porphyria': ['AIP causes pain but no anemia or basophilic stippling.', 'Young woman with pain, neuropsychiatric signs and dark urine after fasting or a CYP inducer.'],
      'Acute leukemia': ['Leukemia shows blasts, not stippled small red cells.', 'Fatigue, bleeding and infection with blasts on the smear.'],
      'Atrophic gastritis': ['Atrophic gastritis causes B12 deficiency with large cells.', 'Pernicious anemia with macrocytes and neuropathy.'],
    },
  },
  uwc_ho165: {
    hy: [
      'Beta thalassemia trait typically causes mild microcytic anemia with a relatively high red cell count and elevated HbA2.',
      'Most beta-globin mutations are point mutations, many affecting mRNA splicing.',
      'Alpha thalassemia, by contrast, is mostly caused by whole gene deletions.',
      'Iron studies are normal, which separates it from iron deficiency.',
    ],
    n: {
      'Membrane instability': ['Membrane defects cause spherocytes, not microcytosis with high HbA2.', 'Hereditary spherocytosis with high MCHC and osmotic fragility.'],
      'Whole gene deletion': ['Deletions are typical of alpha, not beta, thalassemia.', 'Alpha thalassemia in a Southeast Asian or African patient with normal HbA2.'],
      'Insoluble protein formation': ['That describes HbS polymers or HbC crystals.', 'Sickle cell disease or HbC disease.'],
    },
  },
  uwc_ho166: {
    hy: [
      'Factor V Leiden (Arg506Gln) resists cleavage by activated protein C.',
      'Factor Va stays active, so thrombin generation continues.',
      'It is the most common inherited thrombophilia in people of European descent.',
      'It causes venous clots (DVT, PE); estrogen, pregnancy and immobility add risk.',
    ],
    n: {
      'Petechiae and ecchymoses': ['These are bleeding signs; factor V Leiden causes clotting.', 'Thrombocytopenia (eg ITP) or a platelet function disorder.'],
      'Recurrent hemarthroses': ['Joint bleeds come from factor VIII or IX deficiency.', 'Boy with hemophilia A or B.'],
      'Renal artery stenosis': ['That is an arterial narrowing, not a venous clot.', 'Older smoker with atherosclerosis, or young woman with fibromuscular dysplasia.'],
    },
  },
  uwc_ho167: {
    hy: [
      'Cancer creates a hypercoagulable state (Virchow triad).',
      'Tumor cells release tissue factor and other procoagulants.',
      'Venous thromboembolism is a common complication and cause of death in cancer.',
      'LMWH or a DOAC is used for cancer-associated VTE.',
    ],
    n: {
      'Atherosclerosis': ['Atherosclerosis causes arterial clots, not PE.', 'MI or ischemic stroke from plaque rupture.'],
      'Intimal tear': ['An intimal tear is aortic dissection.', 'Tearing chest pain radiating to the back with unequal arm pressures.'],
      'Pulmonary bleb rupture': ['Bleb rupture causes pneumothorax, not PE.', 'Tall thin young man with sudden pleuritic pain and absent breath sounds.'],
    },
  },
  uwc_ho168: {
    hy: [
      '6-MP is activated by HGPRT and inactivated by xanthine oxidase and TPMT.',
      'Allopurinol and febuxostat block xanthine oxidase, raising 6-MP levels.',
      'Cut the 6-MP (or azathioprine) dose by about 75% when giving allopurinol.',
      'TPMT deficiency also causes severe myelosuppression; test before starting.',
    ],
    n: {
      'Adenosine deaminase': ['ADA breaks down adenosine, not 6-MP.', 'ADA deficiency causing SCID; pentostatin inhibits ADA.'],
      'Dihydrofolate reductase': ['DHFR is inhibited by methotrexate; it does not break down 6-MP.', 'Methotrexate mechanism.'],
      'HGPRT': ['HGPRT ACTIVATES 6-MP into its nucleotide.', 'Resistance to 6-MP from HGPRT loss, or Lesch-Nyhan syndrome.'],
    },
  },
  uwc_ho169: {
    hy: [
      'Methotrexate inhibits DHFR, depleting reduced folates.',
      'Leucovorin is already reduced, so it bypasses DHFR and rescues normal cells.',
      '5-FU (as FdUMP) inhibits thymidylate synthase directly.',
      'Leucovorin stabilizes the 5-FU–enzyme complex, so it ENHANCES 5-FU rather than rescuing it.',
    ],
    n: {
      'X cytarabine, Y gemcitabine': ['Neither blocks thymidylate synthesis, and leucovorin rescues neither.', 'Cytarabine for AML, gemcitabine for pancreatic cancer.'],
      'X 5-FU, Y methotrexate': ['This reverses the pair: leucovorin rescues methotrexate and enhances 5-FU.', 'Asking which drug leucovorin potentiates: 5-FU in FOLFOX.'],
      'X fludarabine, Y gemcitabine': ['Neither is rescued by leucovorin.', 'Fludarabine in CLL; gemcitabine in pancreatic cancer.'],
    },
  },
  uwc_ho170: {
    hy: [
      'Vincristine binds beta-tubulin and blocks microtubule polymerization (M-phase arrest).',
      'Axons depend on microtubules, so peripheral neuropathy is dose limiting.',
      'It also causes constipation and paralytic ileus (autonomic neuropathy).',
      'It is relatively marrow sparing; it is in R-CHOP and ALL regimens.',
    ],
    n: {
      'Abdominal pain and jaundice': ['Vincristine is not mainly hepatotoxic.', 'Asparaginase (pancreatitis, liver injury) or methotrexate hepatotoxicity.'],
      'Burning on urination and urgency': ['That is hemorrhagic cystitis from acrolein.', 'Cyclophosphamide or ifosfamide without mesna.'],
      'Dry cough and exertional dyspnea': ['That is pulmonary fibrosis.', 'Bleomycin, busulfan or methotrexate.'],
    },
  },
  uwc_ho171: {
    hy: [
      'Isolated prolonged PT means a defect in the extrinsic pathway.',
      'Factor VII is the only factor unique to the extrinsic pathway.',
      'Congenital factor VII deficiency is rare and autosomal recessive.',
      'Early warfarin, vitamin K deficiency and early liver disease also lower factor VII first.',
    ],
    n: {
      'Factor VIII': ['VIII deficiency prolongs the aPTT, not the PT.', 'Hemophilia A in a boy with hemarthroses.'],
      'Factor XI': ['XI deficiency prolongs the aPTT.', 'Hemophilia C, often in Ashkenazi Jewish patients, with bleeding after surgery.'],
      'Hageman factor (XII)': ['XII deficiency prolongs the aPTT and causes no bleeding.', 'Very long aPTT found incidentally before surgery in someone who never bleeds.'],
    },
  },
  uwc_ho172: {
    hy: [
      'Impaired platelet adhesion in von Willebrand disease leads to mucosal bleeding and prolonged bleeding after minor injuries.',
      'vWF carries factor VIII, so low vWF lowers VIII and can prolong the PTT.',
      'PT and thrombin time are normal.',
      'Ristocetin cofactor activity is low; treat with desmopressin or vWF concentrate.',
    ],
    n: {
      'Disseminated intravascular coagulation': ['DIC prolongs the PT and thrombin time too.', 'Sepsis or obstetric emergency with low fibrinogen and high D-dimer.'],
      'Dysfibrinogenemia': ['Abnormal fibrinogen prolongs PT, PTT and thrombin time.', 'Prolonged thrombin time with normal fibrinogen antigen.'],
      'Hemophilia A': ['Hemophilia A has a normal bleeding time and mostly affects boys.', 'Boy with hemarthroses and a long PTT only.'],
    },
  },
  uwc_ho173: {
    hy: [
      'Hemophilia A (VIII) and B (IX) are X-linked recessive; mothers carry it.',
      'Only the PTT is prolonged.',
      'Platelet count, PT and bleeding time are normal.',
      'Bleeding often involves joints and muscles and can begin hours after a procedure.',
    ],
    n: {
      'Haptoglobin level': ['Haptoglobin measures hemolysis, not clotting.', 'Suspected hemolytic anemia.'],
      'Platelet count': ['Platelet number is normal in hemophilia.', 'ITP, aplastic anemia or leukemia with petechiae.'],
      'Platelet function analyzer': ['Platelet function is normal.', 'von Willebrand disease or aspirin effect.'],
    },
  },
  uwc_ho174: {
    hy: [
      'Immune thrombocytopenia typically lowers the platelet count while leaving other blood cell counts and coagulation tests normal.',
      'IgG against GP IIb/IIIa marks platelets for removal by splenic macrophages.',
      'The marrow has plenty of megakaryocytes; the spleen is not enlarged.',
      'Treat with steroids or IVIG; rituximab, TPO agonists or splenectomy if refractory.',
    ],
    n: {
      'Bone marrow aplasia': ['Aplasia lowers all three cell lines.', 'Pancytopenia with a fatty marrow.'],
      'Marrow infiltration by malignant cells': ['Infiltration lowers several lines and shows abnormal cells.', 'Leukemia or metastatic cancer with a leukoerythroblastic smear.'],
      'Disseminated intravascular coagulation': ['DIC prolongs the PT and PTT.', 'Septic patient oozing with low fibrinogen.'],
    },
  },
  uwc_ho176: {
    hy: [
      'Renal cortical peritubular fibroblasts sense oxygen and make erythropoietin.',
      'Hypoxia stabilizes HIF-1 alpha, which switches on the EPO gene.',
      'Chronic hypoxia (sleep apnea, COPD, altitude, cyanotic heart disease) causes secondary erythrocytosis.',
      'EPO is high in secondary erythrocytosis and low in polycythemia vera.',
    ],
    n: {
      'Bone marrow': ['The marrow responds to EPO but does not sense oxygen.', 'A question about where EPO acts (CFU-E in the marrow).'],
      'Brain': ['The brainstem senses CO2 to drive breathing, not EPO release.', 'Central chemoreceptor control of ventilation.'],
      'Liver': ['The liver is the main EPO source only in the fetus.', 'Fetal erythropoietin production, or EPO from hepatocellular carcinoma.'],
    },
  },
  uwc_ho178: {
    hy: [
      'Topoisomerase II cuts both DNA strands to untangle supercoils, then reseals them.',
      'Etoposide traps the enzyme on DNA, leaving double-strand breaks.',
      'It is used in testicular cancer and small cell lung cancer.',
      'A late complication is secondary acute myeloid leukemia with a KMT2A rearrangement at 11q23.',
    ],
    n: {
      'Thymidylate synthase': ['That is the 5-FU target.', 'Colorectal cancer treated with 5-FU (FOLFOX).'],
      'Topoisomerase I': ['Topo I inhibitors cause single-strand breaks.', 'Irinotecan or topotecan for colon or ovarian cancer.'],
      'Microtubules': ['Microtubule drugs arrest cells in M phase.', 'Vincristine, vinblastine or paclitaxel.'],
    },
  },
  uwc_ho179: {
    hy: [
      'Sickle cell disease is autosomal recessive.',
      'Her affected child proves she carries HbS.',
      'Her new partner’s carrier status decides the risk, so test him first.',
      'If he carries HbS, each pregnancy has a 1 in 4 risk of HbSS.',
    ],
    n: {
      'Hemoglobin electrophoresis of the mother': ['Her HbSS child already proves she is a carrier.', 'Couple with no affected child and unknown status in both partners.'],
      'Chorionic villus sampling': ['Invasive fetal testing comes only after both parents are known carriers.', 'Both partners confirmed carriers and the couple want prenatal diagnosis.'],
      'Karyotype of the father': ['A karyotype cannot detect a point mutation.', 'Suspected chromosomal disease such as a balanced translocation causing recurrent miscarriage.'],
    },
  },
  uwc_ho180: {
    hy: [
      'PCR needs primers complementary to sequences flanking the target.',
      'It also needs template DNA, a heat-stable DNA polymerase and dNTPs.',
      'Cycles of denaturation, annealing and extension double the product each cycle.',
      'Products can be sized on a gel to detect deletions or insertions.',
    ],
    n: {
      'Restriction sites in the exon': ['Restriction sites are needed for RFLP digestion, not PCR.', 'Detecting the sickle mutation by loss of an MstII site.'],
      'The full BRCA1 cDNA': ['Only the flanking primer sequences are required.', 'Cloning the whole coding sequence into an expression vector.'],
      'The mutant protein sequence': ['PCR copies DNA; protein sequence is not used.', 'Designing an antibody or a Western blot.'],
    },
  },
  uwc_ho181: {
    hy: [
      'In sickle cell disease, repeated splenic infarction begins in infancy.',
      'By adolescence the spleen is small, fibrotic, atrophic and often calcified.',
      'The smear shows Howell-Jolly bodies from loss of splenic filtering.',
      'Lifelong risk of sepsis from encapsulated bacteria.',
    ],
    n: {
      'Congestion': ['Congestion with enlargement occurs in young children during sequestration crisis.', 'Toddler with sickle cell disease, sudden big spleen and falling hemoglobin.'],
      'Cyst formation': ['Cysts are not part of sickle cell disease.', 'Echinococcal (hydatid) cyst in a sheep farmer.'],
      'Infiltration': ['Infiltration enlarges the spleen.', 'Leukemia, lymphoma or Gaucher cells filling the spleen.'],
    },
  },
  uwc_ho182: {
    hy: [
      'Chronic hemolysis raises red cell turnover and folate use.',
      'Without supplements, folate runs out, causing megaloblastic anemia.',
      'A low reticulocyte index shows the marrow can no longer keep up.',
      'Patients with chronic hemolysis take daily folic acid.',
    ],
    n: {
      'Extramedullary erythropoiesis': ['That does not make cells megaloblastic.', 'Thalassemia major with hepatosplenomegaly.'],
      'Transfusion-related iron overload': ['Iron overload damages organs but does not enlarge red cells.', 'Heart failure or diabetes in a chronically transfused patient.'],
      'Liver disease': ['Liver disease causes only mild macrocytosis with target cells, not an MCV over 110.', 'Cirrhosis with target cells and an MCV near 100.'],
    },
  },
  uwc_ho183: {
    hy: [
      'Scurvy is vitamin C deficiency.',
      'Vitamin C is the cofactor for prolyl and lysyl hydroxylase in collagen synthesis.',
      'Weak vessel walls cause gum bleeding, perifollicular hemorrhage and corkscrew hairs.',
      'Platelet count, PT and PTT are normal.',
    ],
    n: {
      'Vitamin K deficiency': ['Vitamin K deficiency prolongs the PT.', 'Malnourished patient on antibiotics with a long PT that corrects with vitamin K.'],
      'Liver dysfunction': ['Liver disease prolongs the PT.', 'Cirrhosis with a long PT not corrected by vitamin K.'],
      'Platelet dysfunction': ['Platelet defects cause a long bleeding time or PFA.', 'Uremia, aspirin use or von Willebrand disease.'],
    },
  },
  uwc_ho184: {
    hy: [
      'The 40S subunit scans from the 5′ cap to the AUG start codon.',
      'The Kozak sequence around AUG helps the ribosome recognize the start.',
      'Mutations there lower translation initiation and beta-globin output (beta+ thalassemia).',
      'Other beta-thalassemia mutations hit splicing, the promoter or create stop codons.',
    ],
    n: {
      'Cotranslational ER targeting': ['Globin is a cytosolic protein with no signal peptide.', 'Mutation in the signal peptide of a secreted or membrane protein.'],
      'Peptide bond formation': ['Peptide bonds form at the peptidyl transferase site, unaffected here.', 'Chloramphenicol blocking bacterial peptidyl transferase.'],
      'Ribosomal translocation': ['Translocation is driven by EF-2, unaffected by a start-site mutation.', 'Diphtheria or Pseudomonas exotoxin A inactivating EF-2.'],
    },
  },
  uwc_ho185: {
    hy: [
      'Less beta chain means less hemoglobin per cell.',
      'Cells are microcytic and hypochromic (MCV under 80).',
      'Unpaired alpha chains precipitate and damage precursors.',
      'Iron studies are normal; target cells are common.',
    ],
    n: {
      'Hyperchromia': ['Cells are pale (hypochromic), not hyperchromic.', 'Spherocytes with a high MCHC.'],
      'Iron deficiency': ['Iron stores are normal in thalassemia.', 'Microcytosis with low ferritin from blood loss.'],
      'Sickled red cells': ['Sickling needs HbS, not reduced beta output.', 'Sickle cell disease, or sickle beta-thalassemia.'],
    },
  },
  uwc_ho186: {
    hy: [
      'von Willebrand disease is the most common inherited bleeding disorder.',
      'Menorrhagia since menarche and childhood nosebleeds are classic.',
      'Chronic heavy periods cause iron deficiency anemia.',
      'Treat with desmopressin, tranexamic acid or hormonal therapy.',
    ],
    n: {
      'Hemophilia A': ['Hemophilia is X-linked, mostly in males, with joint and muscle bleeding.', 'Boy with hemarthroses and a long PTT.'],
      'Immune thrombocytopenia': ['ITP would show a low platelet count, usually acquired, not lifelong.', 'New petechiae with an isolated low platelet count.'],
      'Factor XIII deficiency': ['Factor XIII deficiency causes delayed bleeding and normal routine tests.', 'Newborn with bleeding from the umbilical stump.'],
    },
  },
  uwc_ho187: {
    hy: [
      'vWF binds exposed subendothelial collagen.',
      'It links collagen to platelet GP Ib, starting platelet adhesion.',
      'This matters most under high shear in small vessels.',
      'vWF also carries and protects factor VIII.',
    ],
    n: {
      'Fibrin polymer': ['Fibrin is cross-linked by factor XIII, not bound by vWF at injury.', 'Factor XIII stabilizing the fibrin clot.'],
      'Prostacyclin': ['Prostacyclin is an endothelial platelet inhibitor.', 'Endothelial signals that keep platelets inactive in healthy vessels.'],
      'Protein C': ['Protein C binds thrombomodulin-thrombin and EPCR.', 'Natural anticoagulant pathway inactivating Va and VIIIa.'],
    },
  },
  uwc_ho188: {
    hy: [
      'All heparins carry the pentasaccharide that activates antithrombin against Xa.',
      'To inhibit thrombin, the chain must also bind thrombin (at least 18 sugars).',
      'Unfractionated heparin has long chains, inhibiting Xa and thrombin equally.',
      'LMWH is mostly anti-Xa; fondaparinux is purely anti-Xa.',
    ],
    n: {
      'Enoxaparin': ['Most LMWH chains are too short to bridge thrombin.', 'Choosing an anticoagulant with predictable anti-Xa effect and no routine monitoring.'],
      'Fondaparinux': ['Fondaparinux is only the pentasaccharide, so it has no anti-thrombin effect.', 'Anticoagulation in HIT, or a purely anti-Xa drug.'],
      'Dalteparin': ['Dalteparin is an LMWH, mainly anti-Xa.', 'Cancer-associated VTE treated with LMWH.'],
    },
  },
  uwc_ho189: {
    hy: [
      'Factor Xa lies in the common pathway, so blocking it can prolong PT and aPTT.',
      'Thrombin time tests only the thrombin-to-fibrin step, so Xa inhibitors leave it normal.',
      'Direct thrombin inhibitors (dabigatran) prolong the thrombin time.',
      'Rivaroxaban and apixaban are reversed with andexanet alfa.',
    ],
    n: {
      'Cyclooxygenase inhibitor': ['Aspirin and NSAIDs do not change PT or aPTT.', 'Antiplatelet therapy with a normal coagulation panel.'],
      'Direct factor VIIa inhibitor': ['A VIIa blocker would prolong the PT alone, and none is used for DVT.', 'Isolated long PT pattern, as in factor VII deficiency.'],
      'Direct thrombin inhibitor': ['Thrombin inhibitors prolong the thrombin time.', 'Dabigatran or argatroban with a long thrombin time.'],
    },
  },
  uwc_ho191: {
    hy: [
      'Each unit transfused adds iron that the body cannot excrete.',
      'Iron loads the liver, pancreas, pituitary and heart.',
      'Cardiac iron causes arrhythmias and heart failure, the main cause of death in thalassemia major.',
      'Chelate with deferoxamine (parenteral), deferasirox or deferiprone (oral).',
    ],
    n: {
      'Erythropoietin': ['EPO is already very high in thalassemia; more does not remove iron.', 'Anemia of chronic kidney disease.'],
      'Cobalamin': ['B12 treats megaloblastic anemia, not iron overload.', 'Pernicious anemia with neuropathy.'],
      'Ascorbic acid': ['Vitamin C increases iron absorption and can worsen overload.', 'Scurvy, or helping iron absorption in iron deficiency.'],
    },
  },
  uwc_ho194: {
    hy: [
      'About 95% of people with polycythemia vera carry the JAK2 V617F mutation.',
      'Precursors grow without erythropoietin, so EPO is low.',
      'All three lines rise; aquagenic pruritus and plethora are classic.',
      'Treat with phlebotomy, low-dose aspirin and hydroxyurea.',
    ],
    n: {
      'Decreased plasma volume': ['That is relative erythrocytosis, without high platelets or WBC.', 'Dehydrated patient with a high hematocrit but normal red cell mass.'],
      'Low oxygen saturation': ['Hypoxia raises only red cells, with high EPO.', 'COPD or sleep apnea with secondary erythrocytosis.'],
      'High serum erythropoietin': ['EPO is low in PV.', 'Secondary erythrocytosis from hypoxia or an EPO-secreting tumor.'],
    },
  },
  uwc_ho195: {
    hy: [
      'In acquired immune TTP, autoantibodies inhibit ADAMTS13, the enzyme that cleaves large von Willebrand factor multimers.',
      'Ultra-large vWF multimers build platelet microthrombi.',
      'MAHA with schistocytes and low platelets; PT and PTT normal.',
      'Emergency plasma exchange; add steroids, rituximab or caplacizumab.',
    ],
    n: {
      'IgA immune complex deposits': ['That is IgA vasculitis, with normal platelets.', 'Child with palpable purpura on the legs, arthritis and abdominal pain.'],
      'Systemic coagulation activation': ['That is DIC, which prolongs PT and PTT.', 'Sepsis or abruption with low fibrinogen.'],
      'Clonal plasma cells': ['That is myeloma.', 'Older adult with an M spike, bone pain and renal failure.'],
    },
  },
  uwc_ho197: {
    hy: [
      'Rasburicase is recombinant urate oxidase.',
      'It converts uric acid into allantoin, which is very soluble and excreted easily.',
      'It lowers existing uric acid quickly, unlike allopurinol.',
      'Rasburicase generates hydrogen peroxide and can cause severe hemolysis in patients with G6PD deficiency.',
    ],
    n: {
      'Binds phosphate': ['Phosphate binders treat hyperphosphatemia, not uric acid.', 'Sevelamer or calcium acetate in CKD or TLS with high phosphate.'],
      'Blocks uric acid formation': ['That is allopurinol or febuxostat (xanthine oxidase inhibitors).', 'Preventing TLS before chemo, or gout prevention.'],
      'Supplies a thiol group': ['That is mesna (or acetylcysteine).', 'Mesna preventing hemorrhagic cystitis from cyclophosphamide.'],
    },
  },
  uwc_ho198: {
    hy: [
      'JAK2 is a cytoplasmic (nonreceptor) tyrosine kinase.',
      'It signals for EPO, thrombopoietin and G-CSF receptors.',
      'V617F makes it constantly active.',
      'JAK2 mutations drive PV, essential thrombocythemia and primary myelofibrosis.',
    ],
    n: {
      'Growth-stimulating transcription factor': ['That is MYC.', 'Burkitt lymphoma or neuroblastoma (MYCN).'],
      'Receptor tyrosine kinase': ['JAK2 has no extracellular domain.', 'HER2, EGFR, c-KIT or RET mutations.'],
      'Tumor suppressor protein': ['JAK2 is an oncogene, activated by gain-of-function.', 'TP53, RB or APC loss.'],
    },
  },
  uwc_ho201: {
    hy: [
      'HER2 is a transmembrane receptor tyrosine kinase of the EGFR family.',
      'Trastuzumab binds its extracellular domain and blocks signaling.',
      'It also triggers antibody-dependent cell killing by NK cells.',
      'Cardiac dysfunction can be reversible, so monitoring left ventricular ejection fraction helps detect toxicity.',
    ],
    n: {
      'Estrogen receptor': ['ER is a nuclear receptor targeted by tamoxifen.', 'ER-positive breast cancer on tamoxifen.'],
      'Peripheral aromatase': ['Aromatase is blocked by anastrozole or letrozole.', 'Postmenopausal ER-positive breast cancer.'],
      'RANKL': ['RANKL is targeted by denosumab.', 'Bone metastases or osteoporosis.'],
    },
  },
  uwc_ho202: {
    hy: [
      'TTP diagnosis needs only thrombocytopenia plus MAHA.',
      'The classic pentad is seen in few patients.',
      'Do not wait for fever, neuro signs or kidney injury to start treatment.',
      'Untreated TTP is often fatal; start plasma exchange.',
    ],
    n: {
      'Abnormal neurologic exam': ['Neuro signs are common but not required.', 'Part of the classic pentad.'],
      'Elevated aminotransferases': ['Liver injury is not a feature of TTP.', 'HELLP syndrome in pregnancy.'],
      'Fever': ['Fever is part of the pentad but not required.', 'Part of the classic pentad.'],
    },
  },
};
