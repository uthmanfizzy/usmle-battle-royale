/**
 * Medworld Rapid · Hematology & Oncology: longer explanation and wrong-answer
 * notes, part 2 (cases 69-136). Same shape as hemoncMore1.js.
 */
export default {
  uwc_ho069: {
    hy: [
      'Megaloblastic anemia with neurologic signs means vitamin B12 deficiency until proven otherwise.',
      'B12 lack causes subacute combined degeneration of the dorsal columns and lateral corticospinal tracts.',
      'Methylmalonic acid and homocysteine are both high; folate deficiency raises only homocysteine.',
      'Giving folate alone corrects the anemia but lets the nerve damage progress, so replace B12.',
    ],
    n: {
      'Folic acid alone': ['Folate fixes the blood count but not the neurologic damage, which can worsen.', 'Megaloblastic anemia with normal methylmalonic acid and no neurologic signs (eg alcohol use or pregnancy).'],
      'Iron': ['Iron treats microcytic anemia, not megaloblastic anemia.', 'Microcytic anemia with low ferritin.'],
      'Pyridoxine': ['B6 does not cause megaloblastic anemia.', 'Sideroblastic anemia or neuropathy from isoniazid.'],
    },
  },
  uwc_ho070: {
    hy: [
      'Prosthetic valves shear red cells, producing schistocytes and intravascular hemolysis.',
      'Free hemoglobin binds haptoglobin, so haptoglobin falls.',
      'LDH, indirect bilirubin and reticulocytes rise; hemoglobinuria and hemosiderinuria may appear.',
      'Chronic urinary iron loss can eventually cause iron deficiency.',
    ],
    n: {
      'Low reticulocyte count': ['The marrow responds to hemolysis with a HIGH reticulocyte count.', 'Marrow failure, such as aplastic anemia or parvovirus aplastic crisis.'],
      'High MCV': ['Valve hemolysis is normocytic; reticulocytosis raises MCV only slightly.', 'B12 or folate deficiency, or alcohol use.'],
      'High serum iron': ['Iron is lost in the urine, so it tends to fall, not rise.', 'Hemochromatosis or transfusion iron overload.'],
    },
  },
  uwc_ho071: {
    hy: [
      'Fetal hemoglobin (α2γ2) predominates from mid-gestation until a few months after birth.',
      'HbF binds 2,3-BPG poorly, so it has higher oxygen affinity than HbA.',
      'The switch from gamma to beta chains is mostly complete by 6 months.',
      'So beta-chain diseases (sickle cell, beta thalassemia) appear after about 6 months.',
    ],
    n: {
      'α2β2': ['HbA is still a minority at 2 days of age.', 'Hemoglobin of an infant over 6 months or an adult.'],
      'α2δ2': ['HbA2 is only about 2% of adult hemoglobin.', 'Raised HbA2 in beta thalassemia trait.'],
      'γ4': ['Hb Barts forms only when alpha chains are missing.', 'Alpha thalassemia, especially hydrops fetalis with no alpha genes.'],
    },
  },
  uwc_ho072: {
    hy: [
      'Alcohol is a leading cause of folate deficiency: poor intake, malabsorption and poor storage.',
      'Folate stores last only months, so deficiency develops quickly.',
      'Without tetrahydrofolate, thymidine synthesis fails, giving megaloblasts and hypersegmented neutrophils.',
      'No neurologic signs and normal methylmalonic acid favor folate over B12.',
    ],
    n: {
      'Vitamin B12 deficiency': ['B12 deficiency takes years and usually brings neurologic signs.', 'Vegan, pernicious anemia or post-gastrectomy patient with neuropathy and high MMA.'],
      'Chronic blood loss': ['Blood loss gives microcytic iron deficiency.', 'Microcytic anemia with low ferritin from GI bleeding.'],
      'Myelodysplasia': ['MDS gives hyposegmented, not hypersegmented, neutrophils.', 'Older adult with cytopenias and dysplasia, often after chemotherapy.'],
    },
  },
  uwc_ho073: {
    hy: [
      'Hereditary spherocytosis: Coombs-negative hemolysis with spherocytes and high osmotic fragility.',
      'Chronic hemolysis raises bilirubin excretion, causing pigmented (calcium bilirubinate) gallstones.',
      'Other risks: splenomegaly and aplastic crisis with parvovirus B19.',
      'Splenectomy reduces hemolysis but raises encapsulated organism risk.',
    ],
    n: {
      'Splenic autoinfarction': ['Autosplenectomy happens in sickle cell disease; HS spleens are big.', 'Child with sickle cell anemia and Howell-Jolly bodies.'],
      'Avascular necrosis of the femur': ['AVN is a sickle cell (or steroid) complication.', 'Sickle cell disease with hip pain.'],
      'Autoimmune disease': ['HS is a membrane defect, not autoimmune; Coombs is negative.', 'Warm autoimmune hemolytic anemia in lupus or CLL, with a positive Coombs.'],
    },
  },
  uwc_ho074: {
    hy: [
      'Hydroxyurea raises fetal hemoglobin (HbF) in sickle cell disease.',
      'HbF has no beta chains, so it does not sickle and dilutes HbS.',
      'It also lowers neutrophil and platelet counts and adhesion, reducing vaso-occlusion.',
      'It reduces pain crises, acute chest syndrome and transfusions; monitor for myelosuppression.',
    ],
    n: {
      'Blocks HbS polymerization directly': ['That is voxelotor, which raises HbS oxygen affinity.', 'A drug that binds HbS to keep it in the oxygenated state (voxelotor).'],
      'Raises HbA2 synthesis': ['HbA2 is not the protective hemoglobin raised by hydroxyurea.', 'Beta thalassemia trait, where HbA2 rises.'],
      'Adds red cell antioxidants': ['That is L-glutamine therapy, a different drug.', 'L-glutamine to reduce oxidative stress in sickle cells.'],
    },
  },
  uwc_ho075: {
    hy: [
      'G6PD deficiency is X-linked recessive and common in African, Mediterranean and Asian men.',
      'Without NADPH, glutathione cannot be regenerated, so oxidants damage hemoglobin.',
      'Triggers: primaquine, dapsone, sulfonamides, nitrofurantoin, fava beans, infection.',
      'Heinz bodies are removed by splenic macrophages, leaving bite cells.',
    ],
    n: {
      'Autosomal recessive': ['G6PD is on the X chromosome.', 'Pyruvate kinase deficiency or sickle cell disease.'],
      'Autosomal dominant': ['G6PD deficiency is not dominant.', 'Hereditary spherocytosis (usually dominant).'],
      'Mitochondrial': ['Red cells have no mitochondria and G6PD is nuclear encoded.', 'MELAS or Leber hereditary optic neuropathy, passed only from the mother.'],
    },
  },
  uwc_ho076: {
    hy: [
      'More HbA than HbS means sickle cell trait (HbAS).',
      'Trait carriers have normal counts and life span.',
      'Trait protects against severe falciparum malaria.',
      'Trait risks: hematuria (renal papillary necrosis), renal medullary carcinoma, exertional rhabdomyolysis.',
    ],
    n: {
      'Frequent painful crises': ['Pain crises belong to sickle cell disease, not trait.', 'HbSS: newborn screen with HbF and HbS but no HbA.'],
      'Shorter life expectancy': ['Trait does not shorten life.', 'Sickle cell disease (HbSS).'],
      'High reticulocyte count': ['Trait causes no chronic hemolysis.', 'Sickle cell disease or another chronic hemolytic anemia.'],
    },
  },
  uwc_ho077: {
    hy: [
      'Spherocytes lack central pallor because they have lost membrane.',
      'They are relatively dehydrated, so MCHC is high.',
      'Spherocytes occur in hereditary spherocytosis and warm autoimmune hemolysis.',
      'A Coombs test tells autoimmune from hereditary spherocytosis.',
    ],
    n: {
      'High MCV': ['Spherocytes are small, not large.', 'Macrocytic anemia from B12, folate or alcohol.'],
      'High haptoglobin': ['Hemolysis lowers haptoglobin.', 'Acute phase response in inflammation.'],
      'Low LDH': ['LDH rises when red cells are destroyed.', 'Normal red cell turnover without hemolysis.'],
    },
  },
  uwc_ho078: {
    hy: [
      'Sickle cell disease causes functional asplenia by early childhood.',
      'Howell-Jolly bodies (nuclear remnants) show the spleen is not working.',
      'Asplenic patients are at high risk of sepsis from encapsulated organisms, especially S. pneumoniae.',
      'Prevent with penicillin prophylaxis to age 5 and pneumococcal vaccines.',
    ],
    n: {
      'Staphylococcus aureus': ['S. aureus is not encapsulated in the way asplenia predisposes to.', 'Osteomyelitis in a patient without sickle cell disease.'],
      'Salmonella': ['Salmonella causes osteomyelitis in sickle cell, not the main sepsis risk.', 'Sickle cell child with osteomyelitis.'],
      'Escherichia coli': ['E. coli is not the leading cause of sepsis in asplenia.', 'Urinary tract infection or neonatal sepsis.'],
    },
  },
  uwc_ho079: {
    hy: [
      'Paroxysmal nocturnal hemoglobinuria comes from an acquired PIGA mutation.',
      'No GPI anchor means no CD55 (DAF) or CD59 (MIRL) on blood cells.',
      'Complement lyses red cells intravascularly; free hemoglobin scavenges nitric oxide.',
      'PNH causes hemolysis, thrombosis (eg Budd-Chiari) and cytopenias; treat with eculizumab.',
    ],
    n: {
      'Factor V mutation': ['Factor V Leiden causes clots but not hemolysis or pancytopenia.', 'Young patient with recurrent venous clots and APC resistance.'],
      'Splenic sequestration': ['Sequestration does not explain CD55/CD59 loss.', 'Sickle cell child with a sudden big spleen and falling hemoglobin.'],
      'Beta globin mutation': ['Globin defects do not remove GPI-anchored proteins.', 'Sickle cell disease or beta thalassemia.'],
    },
  },
  uwc_ho080: {
    hy: [
      'Hemophilia A (VIII) and B (IX) are X-linked recessive.',
      'They cause deep tissue bleeding and hemarthroses with a prolonged PTT.',
      'The common pathway ends with thrombin turning fibrinogen into fibrin.',
      'Thrombin is the final enzyme of hemostasis; replace the missing factor to treat.',
    ],
    n: {
      'Platelets': ['Platelets form the first plug but cannot stabilize it alone.', 'Primary hemostasis question, or bleeding from thrombocytopenia.'],
      'Factor XII': ['Factor XII is not needed for bleeding control in the body.', 'Prolonged PTT without any bleeding.'],
      'Protein C': ['Protein C is an anticoagulant.', 'Warfarin skin necrosis or inherited clotting tendency.'],
    },
  },
  uwc_ho081: {
    hy: [
      'Desmopressin releases vWF and factor VIII from endothelial Weibel-Palade bodies.',
      'vWF bridges platelet GP Ib to exposed collagen.',
      'vWF also carries and protects factor VIII.',
      'Desmopressin works for type 1 vWD; type 3 needs vWF concentrate.',
    ],
    n: {
      'More factor IX': ['Desmopressin does not raise factor IX.', 'Hemophilia B treated with factor IX concentrate.'],
      'More platelets': ['Desmopressin does not raise the platelet count.', 'Platelet transfusion in severe thrombocytopenia.'],
      'Vasoconstriction': ['Desmopressin is V2 selective and hardly constricts vessels.', 'Vasopressin for variceal bleeding.'],
    },
  },
  uwc_ho082: {
    hy: [
      'Mycoplasma pneumoniae triggers IgM cold agglutinins against the I antigen.',
      'IgM fixes complement at cool body sites, causing hemolysis.',
      'The antibody response fades as the infection clears, usually within weeks to months.',
      'EBV and CLL can also cause cold agglutinin disease.',
    ],
    n: {
      'Iron stores were replenished': ['The anemia was hemolytic, not iron deficient.', 'Iron deficiency improving with iron replacement.'],
      'Red cell enzymes recovered': ['Enzyme defects are inherited and permanent.', 'G6PD hemolysis subsiding once young red cells replace older cells.'],
      'Organisms in red cells cleared': ['Mycoplasma does not live inside red cells.', 'Malaria or Babesia cleared from red cells by treatment.'],
    },
  },
  uwc_ho083: {
    hy: [
      'Pyruvate kinase deficiency is the commonest glycolytic enzyme defect causing hemolysis.',
      'Red cells lack mitochondria, so low ATP makes them rigid echinocytes.',
      'Splenic macrophages remove them, causing red pulp hyperplasia.',
      'Inheritance is autosomal recessive; 2,3-BPG is high, easing oxygen release.',
    ],
    n: {
      'Passive congestion': ['Congestion follows portal hypertension or heart failure, not hemolysis.', 'Cirrhosis or right heart failure with congestive splenomegaly.'],
      'Myeloproliferative disease': ['MPN gives extramedullary hematopoiesis, not macrophage hyperplasia.', 'Myelofibrosis with massive splenomegaly.'],
      'Storage of undegraded metabolites': ['That describes lysosomal storage disorders.', 'Gaucher or Niemann-Pick disease.'],
    },
  },
  uwc_ho084: {
    hy: [
      'Red cells use the Rapoport-Luebering shunt to make 2,3-BPG.',
      'This bypasses phosphoglycerate kinase, losing one ATP per triose.',
      'If all flux goes through the shunt, net ATP from glycolysis can be zero.',
      '2,3-BPG lowers hemoglobin oxygen affinity, easing oxygen release.',
    ],
    n: {
      'Hepatocytes': ['Hepatocytes have mitochondria and do not run the 2,3-BPG shunt.', 'A question about gluconeogenesis or glycogen storage.'],
      'Neurons': ['Neurons rely on oxidative metabolism with full ATP yield.', 'Cells most dependent on glucose and oxygen.'],
      'Skeletal muscle cells': ['Muscle makes net ATP anaerobically.', 'Anaerobic glycolysis during sprinting, producing lactate.'],
    },
  },
  uwc_ho085: {
    hy: [
      'G6PD makes NADPH in the pentose phosphate pathway.',
      'Glutathione reductase uses NADPH to regenerate reduced glutathione.',
      'Reduced glutathione clears hydrogen peroxide via glutathione peroxidase.',
      'A defect at either step causes oxidant-triggered hemolysis with Heinz bodies.',
    ],
    n: {
      'Pyruvate kinase': ['PK deficiency causes chronic hemolysis, not oxidant-triggered episodes.', 'Chronic hemolysis with echinocytes and splenomegaly.'],
      'Hexokinase': ['Hexokinase deficiency causes chronic hemolysis from low glycolysis.', 'Rare chronic nonspherocytic hemolysis with low 2,3-BPG.'],
      'Transketolase': ['Transketolase is in the non-oxidative pentose pathway and makes no NADPH.', 'Thiamine deficiency (transketolase needs thiamine).'],
    },
  },
  uwc_ho086: {
    hy: [
      'Tumor lysis releases uric acid, potassium and phosphate.',
      'Uric acid (pKa 5.4) precipitates in acidic urine in the distal tubules and collecting ducts.',
      'This causes acute kidney injury from obstruction.',
      'Prevent with IV fluids, allopurinol or rasburicase.',
    ],
    n: {
      'Proximal tubules (solute load)': ['Urine there is not acidic enough for uric acid to precipitate.', 'Acute tubular necrosis from ischemia or toxins.'],
      'Loop of Henle (dilute urine)': ['Dilute urine dissolves crystals rather than forming them.', 'Myoglobin casts in rhabdomyolysis (still distal).'],
      'Glomerulus (high pressure)': ['Crystals do not deposit in glomeruli.', 'Glomerulonephritis with immune complex deposition.'],
    },
  },
  uwc_ho087: {
    hy: [
      'Low-molecular-weight heparin binds antithrombin III via a pentasaccharide.',
      'Activated antithrombin mainly inhibits factor Xa.',
      'LMWH has predictable dosing and needs no routine monitoring (anti-Xa if needed).',
      'It is renally cleared and less likely than heparin to cause HIT.',
    ],
    n: {
      'Binds the thrombin active site': ['That is a direct thrombin inhibitor.', 'Argatroban, bivalirudin or dabigatran.'],
      'Blocks ADP receptors': ['That is clopidogrel, an antiplatelet drug.', 'Clopidogrel after coronary stenting.'],
      'Blocks vitamin K recycling': ['That is warfarin.', 'Long-term warfarin for a mechanical valve.'],
    },
  },
  uwc_ho088: {
    hy: [
      'HIT: antibodies against heparin-PF4 complexes activate platelets 5-10 days after heparin.',
      'It causes thrombocytopenia with arterial and venous clots.',
      'Stop all heparin, including LMWH.',
      'Give a direct thrombin inhibitor (argatroban) or fondaparinux.',
    ],
    n: {
      'Activates antithrombin III': ['That is heparin itself, which must be stopped in HIT.', 'Heparin or LMWH for a DVT without HIT.'],
      'Blocks platelet ADP receptors': ['That is clopidogrel, which does not treat HIT clots.', 'Antiplatelet therapy after stenting.'],
      'Blocks GP IIb/IIIa': ['That is abciximab, used in coronary procedures.', 'High-risk percutaneous coronary intervention.'],
    },
  },
  uwc_ho089: {
    hy: [
      'Glanzmann thrombasthenia is an inherited GP IIb/IIIa deficiency.',
      'Platelets cannot bind fibrinogen to aggregate.',
      'Aggregation fails with all agonists except ristocetin.',
      'Abciximab, eptifibatide and tirofiban block GP IIb/IIIa in coronary interventions.',
    ],
    n: {
      'Clopidogrel': ['Clopidogrel blocks P2Y12 ADP receptors.', 'Dual antiplatelet therapy after a stent.'],
      'Aspirin': ['Aspirin blocks COX-1 and thromboxane A2.', 'Secondary prevention after MI or stroke.'],
      'Argatroban': ['Argatroban inhibits thrombin directly.', 'Heparin-induced thrombocytopenia.'],
    },
  },
  uwc_ho090: {
    hy: [
      'Follicular lymphoma: painless nodes that wax and wane over months to years.',
      'It comes from germinal center B cells, with t(14;18) and BCL2 overexpression.',
      'It is indolent but hard to cure, and can transform to DLBCL.',
      'An infection before the node is a coincidence, not the cause.',
    ],
    n: {
      'Diffuse large B-cell lymphoma': ['DLBCL grows steadily and fast; it does not wax and wane.', 'Rapid growth of a node over weeks in an older adult.'],
      'Burkitt lymphoma': ['Burkitt grows in days.', 'Child with a jaw or abdominal mass.'],
      'Reactive lymphadenitis': ['Reactive nodes shrink within weeks, not persist a year.', 'A node that resolves after the infection.'],
    },
  },
  uwc_ho091: {
    hy: [
      'Protamine sulfate is positively charged and binds negatively charged heparin.',
      'It reverses unfractionated heparin almost immediately.',
      'It only partly reverses LMWH.',
      'Risks: hypotension and anaphylaxis, especially in fish allergy or prior protamine insulin.',
    ],
    n: {
      'Vitamin K': ['Vitamin K reverses warfarin, not heparin.', 'Warfarin overdose with a high INR.'],
      'Prothrombin complex concentrate': ['PCC replaces vitamin K factors for warfarin reversal.', 'Life-threatening bleeding on warfarin or a factor Xa inhibitor.'],
      'Idarucizumab': ['Idarucizumab reverses dabigatran.', 'Bleeding on dabigatran.'],
    },
  },
  uwc_ho092: {
    hy: [
      'Warfarin lowers factors II, VII, IX, X and proteins C and S.',
      'Protein C has the shortest half-life, so it falls first.',
      'For a few days the blood is hypercoagulable, risking skin necrosis.',
      'Bridge with heparin until the INR is therapeutic.',
    ],
    n: {
      'Fall in factor IX synthesis': ['Lower factor IX reduces clotting, not causes thrombosis.', 'Why warfarin prolongs clotting over days.'],
      'Less prothrombin conversion': ['That is an anticoagulant effect.', 'The main therapeutic effect of warfarin.'],
      'Less antithrombin activity': ['Warfarin does not affect antithrombin.', 'Inherited antithrombin deficiency, with heparin resistance.'],
    },
  },
  uwc_ho093: {
    hy: [
      'Warfarin is metabolized by CYP2C9.',
      'CYP inducers (phenytoin, rifampin, carbamazepine, St John’s wort) lower the INR.',
      'CYP inhibitors (amiodarone, metronidazole, fluconazole, cimetidine) raise the INR.',
      'Check the INR closely when starting or stopping interacting drugs.',
    ],
    n: {
      'Amiodarone': ['Amiodarone inhibits CYP and raises the INR.', 'High INR and bleeding after starting amiodarone.'],
      'Metronidazole': ['Metronidazole raises the INR.', 'Bleeding on warfarin during treatment for C. difficile.'],
      'Cimetidine': ['Cimetidine inhibits CYP and raises the INR.', 'Supratherapeutic INR after adding cimetidine.'],
    },
  },
  uwc_ho094: {
    hy: [
      'Lead poisoning comes from old paint, renovation, batteries and some imported remedies.',
      'Lead inhibits ALA dehydratase and ferrochelatase, causing microcytic sideroblastic anemia.',
      'It inhibits pyrimidine 5′-nucleotidase, so ribosomes clump as basophilic stippling.',
      'Other signs: abdominal pain, constipation, neuropathy (wrist drop), cognitive change and gum lead lines.',
    ],
    n: {
      'Ring sideroblasts': ['Ring sideroblasts are seen in the marrow, not on the peripheral smear.', 'Marrow aspirate in sideroblastic anemia.'],
      'Heinz bodies': ['Heinz bodies come from oxidant damage.', 'G6PD deficiency after primaquine.'],
      'Schistocytes': ['Schistocytes come from mechanical shearing.', 'TTP, HUS, DIC or a prosthetic valve.'],
    },
  },
  uwc_ho095: {
    hy: [
      'Before birth, gamma chains pair with alpha chains as HbF.',
      'Beta thalassemia major appears around 6 months, as gamma production falls.',
      'Excess alpha chains precipitate and destroy red cell precursors (ineffective erythropoiesis).',
      'This causes severe anemia, marrow expansion (chipmunk face) and transfusion dependence.',
    ],
    n: {
      'Beta globin': ['Beta chains are what he cannot make.', 'Normal adult hemoglobin.'],
      'Delta globin': ['Delta chains make up only about 2% of adult hemoglobin (HbA2).', 'Raised HbA2 in beta thalassemia trait.'],
      'Zeta globin': ['Zeta chains are made only in the early embryo.', 'Embryonic hemoglobins of the first trimester.'],
    },
  },
  uwc_ho096: {
    hy: [
      'X-linked agammaglobulinemia: BTK mutation blocks pre-B cell maturation.',
      'No B cells means no follicles or germinal centers, and tiny tonsils.',
      'All antibody classes are low; T cells are normal.',
      'Infections start after 6 months, when maternal IgG fades; give IVIG.',
    ],
    n: {
      'Paracortex': ['The paracortex is the T-cell zone, intact here.', 'DiGeorge or SCID, with absent T cells.'],
      'Medullary sinuses': ['Sinuses carry lymph and are not B-cell dependent.', 'Lymph drainage within the node.'],
      'Trabeculae': ['Trabeculae are connective tissue framework.', 'Node structure, unaffected by immune disease.'],
    },
  },
  uwc_ho097: {
    hy: [
      'Heparins do not cross the placenta and are the anticoagulants of choice in pregnancy.',
      'LMWH (enoxaparin) is preferred: predictable dosing and no routine monitoring.',
      'Switch to unfractionated heparin near term because it can be stopped quickly.',
      'Warfarin crosses the placenta and is teratogenic; DOACs are avoided.',
    ],
    n: {
      'Warfarin': ['Warfarin crosses the placenta and causes embryopathy (nasal hypoplasia, stippled epiphyses).', 'Nonpregnant patient with a mechanical heart valve.'],
      'Apixaban': ['DOACs are not recommended in pregnancy.', 'Nonpregnant adult with DVT or atrial fibrillation.'],
      'Dabigatran': ['DOACs are avoided in pregnancy.', 'Nonpregnant adult with atrial fibrillation.'],
    },
  },
  uwc_ho098: {
    hy: [
      'Warfarin is monitored with the PT, reported as INR.',
      'Factor VII has the shortest half-life, so the PT changes first.',
      'Target INR is usually 2-3 for atrial fibrillation.',
      'Unfractionated heparin is monitored with the aPTT.',
    ],
    n: {
      'Activated partial thromboplastin time': ['The aPTT tracks unfractionated heparin.', 'Patient on a heparin infusion.'],
      'Bleeding time': ['Bleeding time tests platelet function.', 'Suspected von Willebrand disease or uremic platelet dysfunction.'],
      'Anti-Xa level': ['Anti-Xa tracks LMWH when monitoring is needed.', 'LMWH in pregnancy, obesity or renal failure.'],
    },
  },
  uwc_ho099: {
    hy: [
      'In US women, breast cancer has the highest incidence.',
      'Lung cancer causes the most cancer deaths in both sexes.',
      'Colorectal cancer is third in both incidence and deaths.',
      'Breast cancer mortality is lower because of screening and treatment.',
    ],
    n: {
      'Lung, breast, colorectal': ['Lung is not the most common cancer in women.', 'Ranking cancers by deaths: lung first.'],
      'Breast, colorectal, lung': ['Breast does not cause the most deaths.', 'Not a correct ranking by deaths or incidence.'],
      'Breast, ovary, lung': ['Ovarian cancer is less common than lung or colorectal.', 'Gynecologic cancer deaths, where ovarian leads.'],
    },
  },
  uwc_ho100: {
    hy: [
      'Carbon monoxide binds heme about 200-250 times more avidly than oxygen.',
      'It lowers oxygen content and shifts the dissociation curve left.',
      'PaO2 and pulse oximetry can look normal; use CO-oximetry.',
      'Treat with 100% oxygen or hyperbaric oxygen.',
    ],
    n: {
      'Oxidizing heme iron': ['That is methemoglobinemia.', 'Cyanosis after nitrites, dapsone or local anesthetics.'],
      'Lowering arterial PO2': ['CO does not lower the dissolved oxygen in plasma.', 'Hypoventilation or high altitude.'],
      'Denaturing globin chains': ['That describes oxidant damage forming Heinz bodies.', 'G6PD deficiency.'],
    },
  },
  uwc_ho101: {
    hy: [
      'HbS has valine in place of glutamate at beta position 6.',
      'Deoxygenated HbS polymerizes, sickling the cell.',
      'Sickling worsens with low oxygen, acidosis, dehydration and high 2,3-BPG.',
      'HbF inhibits polymerization, so high HbF protects.',
    ],
    n: {
      'Capillary pH above 7.4': ['Acidosis, not alkalosis, promotes sickling.', 'Conditions that reduce sickling.'],
      '2,3-BPG depletion': ['Lower 2,3-BPG holds oxygen tighter and reduces sickling.', 'Stored blood with low 2,3-BPG.'],
      'Interaction with fetal hemoglobin': ['HbF blocks polymerization rather than causing it.', 'Why sickle cell disease is silent in early infancy.'],
    },
  },
  uwc_ho102: {
    hy: [
      'HbS (valine) creates a hydrophobic patch that binds other hemoglobin when deoxygenated.',
      'HbC (lysine) stays charged, so it forms crystals but not polymers.',
      'HbC disease causes mild hemolysis and target cells.',
      'HbSC disease is milder than HbSS but has more retinopathy and avascular necrosis.',
    ],
    n: {
      'HbS keeps heme iron ferric': ['That describes methemoglobin.', 'Methemoglobinemia from nitrites or HbM variants.'],
      'HbS blocks 2,3-BPG binding': ['HbS binds 2,3-BPG normally.', 'HbF, which binds 2,3-BPG poorly.'],
      'HbS holds oxygen too tightly': ['HbS has slightly lower affinity, not higher.', 'High-affinity hemoglobin variants causing erythrocytosis.'],
    },
  },
  uwc_ho103: {
    hy: [
      'Placental abruption releases decidual tissue factor into maternal blood.',
      'Tissue factor triggers the extrinsic pathway and DIC.',
      'DIC consumes platelets, factors and fibrinogen, causing oozing.',
      'Labs: low platelets and fibrinogen, high PT/PTT and D-dimer.',
    ],
    n: {
      'Amniotic fluid embolism': ['AFE causes sudden respiratory failure and collapse at delivery.', 'Sudden hypoxia, hypotension and DIC during labor or right after.'],
      'Acute fatty liver of pregnancy': ['AFLP causes liver failure in the third trimester.', 'Third trimester with nausea, hypoglycemia and liver failure.'],
      'Uterine rupture': ['Rupture causes pain and fetal distress, usually after a prior cesarean.', 'Labor after a prior cesarean with sudden loss of fetal station.'],
    },
  },
  uwc_ho104: {
    hy: [
      'Sepsis is the commonest cause of DIC.',
      'Endotoxin and cytokines trigger widespread clotting.',
      'Platelets and factors are consumed, causing bleeding from lines.',
      'Treat the cause; replace platelets, plasma or cryo if bleeding.',
    ],
    n: {
      'Immune platelet destruction': ['ITP lowers platelets but not clotting factors.', 'Isolated low platelets after a viral illness.'],
      'Low liver factor synthesis': ['Liver failure lowers factors but not via consumption.', 'Cirrhosis with a long PT and normal D-dimer.'],
      'Ultra-large vWF multimers': ['That is TTP, with normal PT/PTT.', 'Fever, confusion, renal failure and schistocytes with low ADAMTS13.'],
    },
  },
  uwc_ho105: {
    hy: [
      'Lung cancer mortality follows smoking trends by 20-30 years.',
      'Women’s smoking peaked around the 1960s, so deaths rose until about 2000.',
      'Lung cancer deaths in women have since fallen.',
      'Lung cancer overtook breast cancer as the top cause of cancer death in women in the late 1980s.',
    ],
    n: {
      'Declining since the 1950s': ['Women’s lung cancer deaths were still rising then.', 'Stomach cancer deaths, which have fallen steadily.'],
      'Declining since the 1990s only': ['In women the fall began after 2000.', 'Lung cancer deaths in men, which fell from the 1990s.'],
      'Rising gradually for a century': ['The rise was steep and then reversed.', 'A cancer with steadily rising incidence (eg liver cancer).'],
    },
  },
  uwc_ho106: {
    hy: [
      'The liver makes most clotting factors.',
      'Factor VII has the shortest half-life, so the PT rises first.',
      'Vitamin K does not help if the liver cannot make factors.',
      'Factor VIII is made by endothelium, so it stays normal or high in liver disease.',
    ],
    n: {
      'Dietary vitamin K deficiency': ['Vitamin K deficiency corrects with vitamin K.', 'Malnourished patient or one on antibiotics whose INR corrects with vitamin K.'],
      'Factor VIII deficiency': ['Factor VIII is made outside the liver and prolongs PTT, not PT.', 'Hemophilia A.'],
      'von Willebrand factor deficiency': ['vWF deficiency prolongs bleeding time, not PT.', 'Mucosal bleeding with a normal PT.'],
    },
  },
  uwc_ho107: {
    hy: [
      'Warfarin skin necrosis occurs early in therapy.',
      'Protein C falls before factors II, IX and X.',
      'Inherited protein C deficiency raises the risk greatly.',
      'Prevent by bridging with heparin.',
    ],
    n: {
      'Allergic drug reaction': ['This is a thrombotic necrosis, not an allergy.', 'Rash or urticaria after a new drug.'],
      'Antithrombin deficiency': ['Antithrombin deficiency causes heparin resistance, not warfarin necrosis.', 'Clotting with heparin that does not raise the aPTT.'],
      'Vitamin K deficiency': ['Vitamin K deficiency causes bleeding, not clotting.', 'Bleeding with a long PT that corrects with vitamin K.'],
    },
  },
  uwc_ho108: {
    hy: [
      'Uremic toxins impair platelet adhesion and aggregation.',
      'Platelet count, PT and aPTT are normal; bleeding time is prolonged.',
      'Treat with dialysis, desmopressin, or estrogen.',
      'Anemia also worsens uremic bleeding.',
    ],
    n: {
      'PT, aPTT and bleeding time all prolonged': ['That pattern fits DIC or liver failure.', 'DIC with factor consumption.'],
      'Prolonged aPTT, normal bleeding time': ['That fits hemophilia.', 'Hemophilia A or B.'],
      'Prolonged PT and aPTT, normal bleeding time': ['That fits factor deficiency, eg vitamin K or warfarin.', 'Vitamin K deficiency or warfarin overdose.'],
    },
  },
  uwc_ho109: {
    hy: [
      'HUS follows Shiga toxin E. coli (O157:H7) diarrhea in children.',
      'Toxin injures endothelium, forming platelet microthrombi.',
      'Triad: microangiopathic hemolytic anemia, thrombocytopenia, acute kidney injury.',
      'Avoid antibiotics in STEC diarrhea; support with fluids and dialysis.',
    ],
    n: {
      'Autoimmune hemolytic anemia': ['AIHA is Coombs positive and does not cause renal failure.', 'Positive Coombs with spherocytes, eg in lupus or CLL.'],
      'Erythropoietin deficiency': ['EPO deficiency causes chronic anemia without schistocytes.', 'Chronic kidney disease with normocytic anemia.'],
      'Oxidative stress hemolysis': ['That is G6PD deficiency.', 'Hemolysis with bite cells after oxidant drugs.'],
    },
  },
  uwc_ho110: {
    hy: [
      'Meningococcemia commonly causes DIC and purpura fulminans.',
      'Fibrin strands in small vessels shear red cells into schistocytes.',
      'DIC labs: low platelets, low fibrinogen, high PT/PTT and D-dimer.',
      'Waterhouse-Friderichsen syndrome is adrenal hemorrhage in meningococcemia.',
    ],
    n: {
      'Atypical lymphocytes': ['Atypical lymphocytes mean viral infection like mono.', 'EBV mononucleosis.'],
      'Howell-Jolly bodies': ['These mean asplenia.', 'After splenectomy or in sickle cell disease.'],
      'Hypersegmented neutrophils': ['These mean megaloblastic anemia.', 'B12 or folate deficiency.'],
    },
  },
  uwc_ho111: {
    hy: [
      'Mechanical valves cause shear hemolysis with schistocytes (helmet cells).',
      'Platelets are normal, which separates it from TTP, HUS and DIC.',
      'Labs: high LDH, low haptoglobin, high reticulocytes.',
      'Chronic hemoglobinuria can cause iron deficiency.',
    ],
    n: {
      'Microvascular thrombi': ['Microthrombi consume platelets, but platelets are normal here.', 'TTP or HUS with low platelets.'],
      'Cytoskeleton abnormality': ['That is hereditary spherocytosis or elliptocytosis.', 'Family history of hemolysis with spherocytes.'],
      'Impaired DNA synthesis': ['That is megaloblastic anemia.', 'B12 or folate deficiency.'],
    },
  },
  uwc_ho112: {
    hy: [
      'Porphyria cutanea tarda is the commonest porphyria.',
      'It is caused by uroporphyrinogen decarboxylase deficiency.',
      'Triggers: alcohol, hepatitis C, estrogen, iron overload.',
      'Treat with phlebotomy or low-dose hydroxychloroquine; avoid sun.',
    ],
    n: {
      'ALA dehydratase': ['ALA dehydratase is inhibited in lead poisoning, without blisters.', 'Lead poisoning with anemia and stippling.'],
      'ALA synthase': ['ALA synthase defects cause sideroblastic anemia.', 'X-linked sideroblastic anemia responsive to B6.'],
      'Bilirubin glucuronyl transferase': ['That is Gilbert or Crigler-Najjar syndrome.', 'Unconjugated hyperbilirubinemia with stress or fasting.'],
    },
  },
  uwc_ho113: {
    hy: [
      'HbF binds 2,3-BPG poorly because gamma chains have serine in place of histidine.',
      'So HbF has high oxygen affinity, helping the fetus take oxygen from the mother.',
      'A beta mutation that weakens 2,3-BPG binding mimics HbF.',
      'High-affinity hemoglobin causes tissue hypoxia, more erythropoietin and erythrocytosis.',
    ],
    n: {
      'Hemoglobin A1c': ['HbA1c is glycated HbA, used to monitor diabetes.', 'Long-term glucose control in diabetes.'],
      'Hemoglobin C': ['HbC has a lysine substitution causing crystals, not high affinity.', 'Target cells and mild hemolysis.'],
      'Hemoglobin H': ['HbH (beta4) has high affinity but forms in alpha thalassemia, from missing alpha chains.', 'Alpha thalassemia with three alpha genes deleted.'],
    },
  },
  uwc_ho114: {
    hy: [
      'Acute intermittent porphyria is PBG deaminase deficiency, autosomal dominant.',
      'Attacks: abdominal pain, neuropathy, psychiatric symptoms and dark urine.',
      'Triggers induce ALA synthase: fasting, alcohol, CYP inducers, progesterone.',
      'Hemin and glucose suppress ALA synthase.',
    ],
    n: {
      'Aminolevulinate dehydratase': ['ALA dehydratase is inhibited by lead.', 'Lead poisoning.'],
      'Bilirubin glucuronyl transferase': ['That is bilirubin conjugation, unrelated to AIP.', 'Gilbert syndrome.'],
      'Ferrochelatase': ['Ferrochelatase deficiency causes erythropoietic protoporphyria.', 'Painful photosensitivity in a child, or lead poisoning.'],
    },
  },
  uwc_ho115: {
    hy: [
      'AIP attacks follow fasting, alcohol or certain drugs.',
      'PBG and ALA build up and are neurotoxic.',
      'Glucose and hemin reduce ALA synthase activity.',
      'Avoid triggers such as barbiturates and sulfonamides.',
    ],
    n: {
      'Gluconeogenesis': ['Glucose helps by suppressing ALA synthase, not by fixing gluconeogenesis.', 'Hypoglycemia from a gluconeogenesis defect such as von Gierke disease.'],
      'Fatty acid synthesis': ['Fatty acid synthesis is unrelated.', 'Malonyl-CoA and acetyl-CoA carboxylase questions.'],
      'Ketone body formation': ['Ketones are not the problem in AIP.', 'Diabetic or starvation ketoacidosis.'],
    },
  },
  uwc_ho116: {
    hy: [
      'P50 is the PO2 at which hemoglobin is 50% saturated (normal about 26 mm Hg).',
      'A lower P50 means higher affinity and less oxygen release.',
      'Tissue hypoxia raises erythropoietin.',
      'Erythrocytosis compensates to keep delivery normal.',
    ],
    n: {
      'Hypoxia-induced hemolysis': ['High affinity does not lyse red cells.', 'Sickle cell disease, where low oxygen causes sickling.'],
      'Increased osmotic fragility': ['That is hereditary spherocytosis.', 'Spherocytes with a high MCHC.'],
      'Megaloblastic changes': ['That is B12 or folate deficiency.', 'Macrocytic anemia with hypersegmented neutrophils.'],
    },
  },
  uwc_ho117: {
    hy: [
      'Left shift means higher oxygen affinity and lower P50.',
      'Causes: low temperature, low CO2, high pH, low 2,3-BPG, HbF, CO, methemoglobin.',
      'Right shift causes: high temperature, acidosis, high CO2, high 2,3-BPG, exercise, altitude.',
      'Mnemonic: CADET face right (CO2, acid, 2,3-DPG, exercise, temperature).',
    ],
    n: {
      'Chronic altitude adaptation': ['Altitude raises 2,3-BPG, shifting the curve right.', 'Right shift that eases oxygen release.'],
      'Hypoventilation': ['Hypoventilation raises CO2 and acidosis, shifting right.', 'Respiratory acidosis causing a right shift.'],
      'Severe anemia': ['Anemia raises 2,3-BPG, shifting right.', 'Right shift to improve tissue oxygen delivery.'],
    },
  },
  uwc_ho118: {
    hy: [
      't(15;17) fuses PML with RARA, the retinoic acid receptor alpha.',
      'The fusion protein blocks transcription of genes needed for maturation.',
      'Promyelocytes accumulate and release procoagulants, causing DIC.',
      'ATRA and arsenic trioxide degrade PML-RARA and drive maturation.',
    ],
    n: {
      'EGF receptor': ['EGFR mutations drive lung adenocarcinoma, not APL.', 'Nonsmoker with lung adenocarcinoma treated with erlotinib.'],
      'GTP-binding protein': ['RAS is a GTP-binding oncogene.', 'KRAS-mutant pancreatic or colon cancer.'],
      'PDGF receptor': ['PDGFR mutations occur in GIST and some MPNs.', 'GIST without KIT mutation, or eosinophilic MPN.'],
    },
  },
  uwc_ho119: {
    hy: [
      'APL (AML M3) is the subtype that matures with ATRA.',
      'ATRA overcomes the PML-RARA repression and induces differentiation.',
      'Arsenic trioxide also degrades PML-RARA.',
      'APL now has a cure rate above 90%.',
    ],
    n: {
      'Acute lymphocytic leukemia': ['ALL blasts do not respond to ATRA.', 'Child with TdT-positive blasts.'],
      'Chronic lymphocytic leukemia': ['CLL cells are already mature B cells.', 'Older adult with smudge cells.'],
      'Chronic myeloid leukemia': ['CML is treated with tyrosine kinase inhibitors.', 'BCR-ABL positive leukemia.'],
    },
  },
  uwc_ho120: {
    hy: [
      'Promyelocytes with many Auer rods (faggot cells) are typical of APL.',
      'APL presents with bleeding from DIC and marrow failure.',
      't(15;17) fuses PML and RARA.',
      'Start ATRA as soon as APL is suspected.',
    ],
    n: {
      't(8;14)': ['t(8;14) is Burkitt lymphoma.', 'Rapid jaw or abdominal mass with a starry-sky pattern.'],
      't(9;22)': ['t(9;22) is CML or Ph+ ALL.', 'CML with basophilia.'],
      't(11;14)': ['t(11;14) is mantle cell lymphoma.', 'Older man with a CD5+ cyclin D1+ B-cell lymphoma.'],
    },
  },
  uwc_ho121: {
    hy: [
      'Auer rods are fused azurophilic granules.',
      'They stain with myeloperoxidase, confirming myeloid lineage.',
      'They are found in AML, not ALL.',
      'They are most abundant in APL.',
    ],
    n: {
      'Major basic protein': ['That is in eosinophil granules.', 'Eosinophils in helminth infection.'],
      'Platelet-derived growth factor': ['PDGF is in platelet alpha granules.', 'Platelet granule contents or myelofibrosis.'],
      'TRAP': ['TRAP stains hairy cells, not Auer rods.', 'Hairy cell leukemia with a dry tap and massive spleen.'],
    },
  },
  uwc_ho122: {
    hy: [
      'Cooperative binding between four subunits gives hemoglobin a sigmoid curve.',
      'A single subunit has one heme and cannot cooperate.',
      'Single chains behave like myoglobin: hyperbolic curve, high affinity.',
      'Beta4 tetramers (HbH) also lack cooperativity and have high affinity.',
    ],
    n: {
      'Sigmoid, high affinity': ['A sigmoid curve needs cooperativity, which one subunit lacks.', 'A high-affinity tetrameric hemoglobin variant.'],
      'Sigmoid, normal affinity': ['That describes normal HbA.', 'Normal adult hemoglobin.'],
      'Sigmoid, low affinity': ['That describes a right-shifted HbA.', 'Hemoglobin in acidosis or high 2,3-BPG.'],
    },
  },
  uwc_ho123: {
    hy: [
      'B-ALL is the most common cancer of childhood.',
      'Blasts are TdT+, CD10+, CD19+ and MPO negative.',
      'It presents with marrow failure, bone pain, nodes and hepatosplenomegaly.',
      'CNS and testes are sanctuary sites; prognosis is good in children.',
    ],
    n: {
      'Acute promyelocytic leukemia': ['APL blasts are MPO positive and TdT negative.', 'Adult with DIC and promyelocytes full of Auer rods.'],
      'Disseminated Burkitt lymphoma': ['Burkitt cells are mature B cells, TdT negative.', 'Starry-sky lymphoma with t(8;14).'],
      'Mature T-cell leukemia': ['Mature T cells are TdT negative and CD19 negative.', 'Adult T-cell leukemia from HTLV-1.'],
    },
  },
  uwc_ho124: {
    hy: [
      'Cyanide binds ferric iron in cytochrome c oxidase (complex IV).',
      'Oxygen cannot be used, causing lactic acidosis and bright red venous blood.',
      'Hydroxocobalamin binds cyanide to form cyanocobalamin, excreted in urine.',
      'Sodium thiosulfate donates sulfur to make thiocyanate.',
    ],
    n: {
      'Increases anaerobic glycolysis': ['Anaerobic glycolysis is the problem, not the cure.', 'Lactate rise from tissue hypoxia.'],
      'Provides sulfur donors': ['That is sodium thiosulfate, not hydroxocobalamin.', 'Thiosulfate used with hydroxocobalamin for cyanide.'],
      'Induces methemoglobin': ['That is how nitrites work in cyanide treatment.', 'Amyl or sodium nitrite in cyanide poisoning.'],
    },
  },
  uwc_ho125: {
    hy: [
      'Methemoglobin has ferric iron, which cannot carry oxygen.',
      'PaO2 measures dissolved oxygen, which stays normal.',
      'Saturation and oxygen content fall; pulse oximetry reads about 85%.',
      'Treat with methylene blue (avoid in G6PD deficiency).',
    ],
    n: {
      'Oxygen saturation': ['Saturation falls because heme cannot bind oxygen.', 'Normal only in pure dissolved-oxygen problems.'],
      'Oxygen content': ['Content falls as functional hemoglobin falls.', 'Normal in normal hemoglobin and lungs.'],
      'Oxygen delivery': ['Delivery falls with content and the left shift.', 'Normal oxygen transport.'],
    },
  },
  uwc_ho126: {
    hy: [
      'Heme synthesis starts and ends in mitochondria.',
      'Mature red cells lose nucleus and mitochondria.',
      'So they cannot make heme or new hemoglobin.',
      'They rely on glycolysis for ATP.',
    ],
    n: {
      'Endoplasmic reticulum': ['Heme synthesis is not in the ER.', 'Protein or lipid synthesis.'],
      'Golgi apparatus': ['The Golgi processes proteins, not heme.', 'Protein glycosylation and sorting.'],
      'Nucleus': ['Lacking a nucleus stops globin gene expression, not heme synthesis directly.', 'Why mature red cells cannot make new proteins.'],
    },
  },
  uwc_ho127: {
    hy: [
      'Macrophages break down heme in a bruise.',
      'Heme oxygenase makes biliverdin (green), CO and iron.',
      'Biliverdin reductase makes bilirubin (yellow).',
      'Bilirubin travels to the liver bound to albumin.',
    ],
    n: {
      'Bilirubin glucuronyl transferase': ['That conjugates bilirubin in the liver.', 'Gilbert or Crigler-Najjar syndrome.'],
      'Ferrochelatase': ['Ferrochelatase adds iron to make heme, not break it down.', 'Lead poisoning or erythropoietic protoporphyria.'],
      'PBG deaminase': ['PBG deaminase is in heme synthesis.', 'Acute intermittent porphyria.'],
    },
  },
  uwc_ho128: {
    hy: [
      'A missense mutation changes one amino acid.',
      'HbC: glutamate to lysine at beta-6.',
      'HbS: glutamate to valine at beta-6.',
      'On electrophoresis HbC moves slowest toward the anode.',
    ],
    n: {
      'Alpha globin gene deletion': ['Deletion causes alpha thalassemia.', 'Microcytic anemia in Southeast Asian patients.'],
      'Nonsense mutation': ['Nonsense creates a stop codon and truncated protein.', 'Beta zero thalassemia.'],
      'Silent mutation': ['Silent mutations do not change the amino acid.', 'A change in the third base of a codon.'],
    },
  },
  uwc_ho129: {
    hy: [
      'Parvovirus B19 is a nonenveloped single-stranded DNA virus.',
      'It infects erythroid precursors through the P antigen.',
      'In chronic hemolysis, it causes aplastic crisis with very low reticulocytes.',
      'It also causes fifth disease and hydrops fetalis.',
    ],
    n: {
      'Enveloped double-stranded DNA': ['That describes herpesviruses.', 'EBV or CMV infection.'],
      'Enveloped negative-sense RNA': ['That describes influenza or measles.', 'Respiratory viral illness.'],
      'Nonenveloped positive-sense RNA': ['That describes picornaviruses.', 'Enterovirus or hepatitis A.'],
    },
  },
  uwc_ho130: {
    hy: [
      'CO poisoning: high COHb with normal PaO2.',
      'Pulse oximetry falsely reads normal.',
      'Methemoglobin is unaffected.',
      'Give 100% oxygen; hyperbaric for severe cases.',
    ],
    n: {
      'COHb 2%, PaO2 95, MetHb 30%': ['That pattern is methemoglobinemia.', 'Cyanosis after nitrites or dapsone.'],
      'COHb 35%, PaO2 45, MetHb 1%': ['CO does not lower PaO2.', 'CO poisoning plus lung injury or hypoventilation.'],
      'COHb 40%, PaO2 95, MetHb 25%': ['MetHb should be normal in CO poisoning.', 'Combined CO and nitrite exposure.'],
    },
  },
  uwc_ho131: {
    hy: [
      'CML shows high WBC with all stages of myeloid cells.',
      'Low LAP score, basophilia and eosinophilia support CML.',
      'Confirm with BCR-ABL (t(9;22)).',
      'Treat with imatinib or other tyrosine kinase inhibitors.',
    ],
    n: {
      'Acute myelogenous leukemia': ['AML has 20% or more blasts.', 'Blasts with Auer rods.'],
      'Chronic lymphocytic leukemia': ['CLL expands lymphocytes, not myelocytes.', 'Lymphocytosis with smudge cells.'],
      'Fungal superinfection': ['Infection causes a leukemoid reaction with a high LAP.', 'Leukemoid reaction with toxic granulation.'],
    },
  },
  uwc_ho132: {
    hy: [
      'Auer rods prove myeloid blasts: AML.',
      'AML is mainly a disease of older adults.',
      'It presents with fatigue, bleeding and infection.',
      'Nodes and organomegaly are less common than in ALL.',
    ],
    n: {
      'Acute lymphoblastic leukemia': ['ALL blasts never have Auer rods.', 'Child with TdT-positive blasts.'],
      'Chronic lymphocytic leukemia': ['CLL cells are mature, without blasts.', 'Older adult with lymphocytosis.'],
      'Chronic myeloid leukemia': ['CML has mainly maturing cells.', 'High WBC with basophilia and BCR-ABL.'],
    },
  },
  uwc_ho133: {
    hy: [
      'Relative erythrocytosis: plasma volume falls, red cell mass normal.',
      'Causes: dehydration, diuretics, burns, vomiting.',
      'Absolute erythrocytosis has a high red cell mass.',
      'Absolute causes: polycythemia vera, hypoxia, EPO-secreting tumors.',
    ],
    n: {
      'Polycythemia vera': ['PV raises red cell mass.', 'JAK2-positive patient with high red cell mass and low EPO.'],
      'Hypoxic erythrocytosis': ['Hypoxia raises red cell mass.', 'COPD or high altitude with high EPO.'],
      'Renal disease': ['EPO-secreting renal disease raises red cell mass.', 'Renal cell carcinoma or cysts with high EPO.'],
    },
  },
  uwc_ho134: {
    hy: [
      'Folate (as N5,N10-methylene THF) is needed for thymidylate synthesis.',
      'Without thymidine, DNA synthesis slows and megaloblasts form.',
      'Alcohol causes folate deficiency; pancreatic insufficiency can add B12 deficiency.',
      'Pancreatic proteases free B12 from R-binder so intrinsic factor can bind it.',
    ],
    n: {
      'Impaired globin chain synthesis': ['That is thalassemia, with microcytosis.', 'Microcytic anemia with target cells.'],
      'Impaired pyruvate decarboxylation': ['That is thiamine deficiency, not anemia.', 'Wernicke encephalopathy or beriberi.'],
      'Reduced transamination': ['That is vitamin B6 function.', 'Sideroblastic anemia or neuropathy.'],
    },
  },
  uwc_ho135: {
    hy: [
      'Reed-Sternberg cells mean classic Hodgkin lymphoma.',
      'They are CD15+ CD30+, derived from B cells.',
      'B symptoms (fever, night sweats, weight loss) worsen the prognosis.',
      'Hodgkin spreads to adjacent nodes in order.',
    ],
    n: {
      'Burkitt lymphoma': ['Burkitt shows starry-sky sheets of B cells.', 'Child with a jaw or abdominal mass.'],
      'Follicular lymphoma': ['Follicular shows packed follicles.', 'Indolent waxing nodes.'],
      'Diffuse large B-cell lymphoma': ['DLBCL shows sheets of large B cells.', 'Rapid node enlargement in an older adult.'],
    },
  },
  uwc_ho136: {
    hy: [
      'Uniform back-to-back follicles without polarity mean follicular lymphoma.',
      'About 85% carry t(14;18), overexpressing BCL2.',
      'BCL2 is a mitochondrial anti-apoptotic protein.',
      'Follicular lymphoma can transform to DLBCL.',
    ],
    n: {
      'BCR-ABL1 fusion': ['That is CML.', 'Chronic myeloid leukemia.'],
      'HER2 overexpression': ['HER2 is a breast and gastric cancer marker.', 'HER2-positive breast cancer.'],
      'MYC overexpression': ['MYC is Burkitt lymphoma.', 'Starry-sky lymphoma.'],
    },
  },
};
