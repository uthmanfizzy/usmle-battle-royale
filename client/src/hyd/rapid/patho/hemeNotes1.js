/**
 * HY Pathology Rapid · Heme & Onc: the longer explanation, part 1 (smear,
 * anaemias, marrow, intrinsic haemolysis). Keyed by item id:
 *   hy   — full-sentence high-yield points, shown in order under the answer,
 *   when — per distractor (exact option text): the scenario where it WOULD
 *          be the right answer ("It would be right if…").
 * Original wording. Run `node tools/hy-rapid-check.mjs`.
 */
export default {
  ph_spur: {
    hy: [
      'Abetalipoproteinemia is an autosomal recessive loss of microsomal triglyceride transfer protein (MTP), so apoB-containing lipoproteins cannot be assembled.',
      'Without chylomicrons and VLDL, fat and the fat-soluble vitamins A, D, E and K are poorly absorbed.',
      'The red cell membrane gains cholesterol relative to phospholipid, giving acanthocytes with irregular spiky projections.',
      'Vitamin E deficiency causes spinocerebellar ataxia and retinitis pigmentosa; serum cholesterol and triglycerides are very low.',
    ],
    when: {
      'Splenic loss of nuclear remnants': 'The smear showed Howell-Jolly bodies after splenectomy or sickle cell autosplenectomy.',
      'Shearing on a prosthetic valve': 'The smear showed schistocytes (helmet cells) in a patient with a mechanical heart valve.',
      'Oxidized hemoglobin precipitates': 'The smear showed Heinz bodies and bite cells after fava beans or a sulfa drug.',
    },
  },
  ph_howell: {
    hy: [
      'Howell-Jolly bodies are small round nuclear (DNA) remnants left inside red cells after the nucleus is expelled.',
      'Splenic macrophages normally pit these remnants out as cells pass through the red pulp.',
      'Their presence signals absent or non-functioning spleen: splenectomy, congenital asplenia or sickle cell autosplenectomy.',
      'Asplenic patients are at risk from encapsulated bacteria (pneumococcus, Hib, meningococcus) and need vaccination.',
    ],
    when: {
      'Lead blocking RNA breakdown': 'The smear showed coarse blue basophilic stippling in a child with lead exposure.',
      'Iron trapped in mitochondria': 'A Prussian blue marrow stain showed ring sideroblasts.',
      'Denatured hemoglobin clumps': 'Supravital staining showed Heinz bodies in G6PD deficiency.',
    },
  },
  ph_leukoerythro: {
    hy: [
      'A leukoerythroblastic reaction is immature granulocytes plus nucleated red cells in the blood.',
      'It is caused by space-occupying marrow disease that displaces normal hematopoiesis and breaks the marrow-blood barrier.',
      'Causes include metastatic carcinoma (breast, prostate, lung), myelofibrosis, granulomas and leukemia.',
      'Teardrop cells (dacrocytes) are squeezed out of the fibrotic or crowded marrow; a biopsy finds the cause.',
    ],
    when: {
      'Reactive cytokine-driven neutrophilia': 'A severe infection raised the WBC with toxic granulation and a high LAP, without nucleated red cells.',
      'Steroid demargination of neutrophils': 'The patient had just started high-dose glucocorticoids and had only mature neutrophils.',
      'BCR-ABL driven granulocyte growth': 'The patient had a huge spleen, basophilia and a low LAP score (CML).',
    },
  },
  ph_steroid: {
    hy: [
      'Glucocorticoids release neutrophils from the marginated pool on vessel walls into the circulating pool, raising the count.',
      'They also reduce neutrophil adhesion (less L-selectin and integrin expression), so cells stay in the blood.',
      'Lymphocytes and eosinophils fall through apoptosis and redistribution to lymphoid tissue.',
      'The neutrophilia has no left shift or toxic changes and resolves when the steroid is stopped.',
    ],
    when: {
      'Tumor infiltrating the bone marrow': 'The smear showed nucleated red cells, myelocytes and teardrop cells in a patient with metastatic cancer.',
      'Clonal myeloid cell proliferation': 'The leukocytosis was persistent with basophilia and splenomegaly (an MPN such as CML).',
      'Infection-driven G-CSF release': 'There was fever, a left shift with bands and toxic granulation.',
    },
  },
  ph_leukemoid: {
    hy: [
      'A leukemoid reaction is a reactive leukocytosis above about 50,000/µL, usually from severe infection, inflammation or tissue necrosis.',
      'Cytokines such as G-CSF drive marrow output, so there is a left shift with bands and metamyelocytes.',
      'Neutrophils show toxic granulation, Dohle bodies and cytoplasmic vacuoles.',
      'The leukocyte alkaline phosphatase (LAP) score is high, unlike CML where it is low; there is no basophilia.',
    ],
    when: {
      'BCR-ABL tyrosine kinase activity': 'The LAP score was low, basophils were raised and the Philadelphia chromosome was present.',
      'Marrow fibrosis pushing cells out': 'The smear showed teardrop cells and the marrow aspirate was a dry tap.',
      'JAK2 V617F growth factor signaling': 'The hematocrit was high with a low EPO level (polycythemia vera).',
    },
  },
  ph_irondef: {
    hy: [
      'Ferrochelatase inserts iron into protoporphyrin IX in the final step of heme synthesis; without iron, heme and hemoglobin fall.',
      'Red cells keep dividing until hemoglobin is adequate, so they become small and pale (microcytic, hypochromic) with a high RDW.',
      'Labs show low ferritin, low serum iron, high TIBC (transferrin) and low transferrin saturation.',
      'In adults, look for blood loss: menstruation in young women, colon cancer in older adults; pica, koilonychia and Plummer-Vinson are clues.',
    ],
    when: {
      'Hepcidin locking iron in macrophages': 'The patient had chronic inflammation with HIGH ferritin and LOW TIBC.',
      'ALA synthase failure (low B6)': 'The patient was on isoniazid with high serum iron and ring sideroblasts.',
      'Reduced globin chain synthesis': 'Iron studies were normal and the Mentzer index (MCV/RBC) was under 13 (thalassemia).',
    },
  },
  ph_hbh: {
    hy: [
      'HbH disease is deletion of three of the four alpha-globin genes, most often in Southeast Asian families.',
      'Too few alpha chains leave excess beta chains, which form beta-4 tetramers (HbH).',
      'HbH is unstable and precipitates in older red cells, causing a moderate chronic hemolytic anemia with splenomegaly.',
      'In the newborn, excess gamma chains form gamma-4 tetramers (Hb Barts); HbH inclusions look like golf balls on supravital stain.',
    ],
    when: {
      'All four alpha genes deleted': 'The fetus was hydropic and all hemoglobin was Hb Barts (gamma-4).',
      'No beta-chain production': 'The child had severe anemia from 6 months with high HbF and HbA2.',
      'Glu to Lys in beta-globin': 'The smear showed target cells and rod-shaped HbC crystals.',
    },
  },
  ph_barts: {
    hy: [
      'Deletion of all four alpha-globin genes (--/--) means no alpha chain is made at all.',
      'Excess gamma chains form gamma-4 tetramers (Hb Barts), which bind oxygen so tightly that it is not released to tissues.',
      'Severe tissue hypoxia causes high-output heart failure and hydrops fetalis, usually fatal in utero or soon after birth.',
      'The cis deletion (--/aa) common in Asian populations is the parental trait that allows this outcome.',
    ],
    when: {
      'Three alpha-globin genes deleted': 'The child survived with moderate hemolytic anemia and beta-4 tetramers (HbH disease).',
      'Maternal anti-D IgG in the fetus': 'The mother was Rh-negative, sensitized earlier, and the baby was Coombs positive.',
      'Parvovirus B19 in fetal marrow': 'The mother had a recent slapped-cheek infection and fetal globin genes were normal.',
    },
  },
  ph_bmajor: {
    hy: [
      'In beta-thalassemia major, both beta-globin genes make no (beta-0) or very little beta chain.',
      'Unpaired alpha chains precipitate inside red cell precursors, which die in the marrow (ineffective erythropoiesis).',
      'Massive marrow expansion gives the crew-cut skull and chipmunk face, and extramedullary hematopoiesis enlarges the liver and spleen.',
      'Symptoms start around 6 months as HbF falls; HbF and HbA2 are raised, and lifelong transfusions cause iron overload.',
    ],
    when: {
      'One beta-globin gene mutated': 'The adult was well with mild microcytosis and HbA2 slightly over 3.5% (beta-thal minor).',
      'HbS polymerizing when deoxygenated': 'The child had painful vaso-occlusive crises and sickle cells on the smear.',
      'Three alpha-globin genes deleted': 'Electrophoresis showed beta-4 tetramers (HbH).',
    },
  },
  ph_bminor: {
    hy: [
      'Beta-thalassemia minor (trait) is one abnormal beta-globin gene with one normal gene.',
      'Patients are usually asymptomatic with a mild microcytic anemia that is out of proportion to the low MCV.',
      'Delta chains pair with alpha chains, so HbA2 (alpha2 delta2) rises above 3.5%, the diagnostic clue.',
      'Ferritin is normal, the RBC count is often high, and iron supplements should not be given.',
    ],
    when: {
      'Too little iron for heme synthesis': 'Ferritin was low and TIBC was high.',
      'No beta chains made from either gene': 'The child was transfusion-dependent from infancy with marked HbF.',
      'Two alpha genes deleted on one chromosome': 'HbA2 was normal and the patient had Asian ancestry with a similar mild microcytosis.',
    },
  },
  ph_lead: {
    hy: [
      'Lead inhibits two heme-synthesis enzymes: ALA dehydratase (cytosol) and ferrochelatase (mitochondria).',
      'ALA and zinc protoporphyrin build up, and the microcytic anemia may show ring sideroblasts.',
      'Lead also inhibits rRNA degradation, so ribosomes clump as basophilic stippling.',
      'Other features: abdominal colic, peripheral neuropathy (wrist or foot drop), encephalopathy and lead lines on gums and bone x-rays; chelate with succimer, dimercaprol or EDTA.',
    ],
    when: {
      'ALA synthase deficiency': 'The anemia was X-linked or from isoniazid and responded to pyridoxine.',
      'Porphobilinogen deaminase deficiency': 'The patient had acute abdominal pain and neuropsychiatric attacks with no anemia (AIP).',
      'Uroporphyrinogen decarboxylase deficiency': 'The patient had blistering skin on sun-exposed areas (PCT).',
    },
  },
  ph_sidero: {
    hy: [
      'ALA synthase is the first, rate-limiting step of heme synthesis and needs pyridoxal phosphate (vitamin B6).',
      'Without heme, iron keeps entering mitochondria and accumulates around the nucleus as ring sideroblasts.',
      'Causes: X-linked ALAS2 mutations, isoniazid (B6 depletion), alcohol, lead, copper deficiency and myelodysplasia.',
      'Iron studies show iron overload (high iron, high ferritin, low TIBC); many cases respond to pyridoxine.',
    ],
    when: {
      'Too little iron for ferrochelatase': 'Ferritin was low and TIBC high after chronic blood loss.',
      'Hepcidin traps iron in macrophages': 'The patient had rheumatoid arthritis with low serum iron and high ferritin.',
      'Lead blocks ALA dehydratase': 'A child in an old house had abdominal colic and basophilic stippling.',
    },
  },
  ph_b12: {
    hy: [
      'Pernicious anemia is autoimmune destruction of gastric parietal cells with antibodies to parietal cells and intrinsic factor.',
      'Without intrinsic factor, B12 cannot be absorbed in the terminal ileum.',
      'B12 is needed for DNA synthesis (methionine synthase, folate recycling) and for methylmalonyl-CoA mutase.',
      'Both homocysteine and methylmalonic acid rise; abnormal myelin causes subacute combined degeneration (dorsal columns, corticospinal tracts).',
    ],
    when: {
      'Too little folate for thymidine': 'The patient had megaloblastic anemia with normal MMA and no neurologic signs.',
      'DHFR blocked by a drug': 'The patient was on methotrexate or trimethoprim and improved with leucovorin.',
      'Extra lipid in RBC membranes': 'The macrocytes were round with no hypersegmented neutrophils, in a heavy drinker.',
    },
  },
  ph_folate: {
    hy: [
      'Folate (as tetrahydrofolate) donates the one-carbon unit thymidylate synthase needs to make dTMP for DNA.',
      'Without it, DNA synthesis lags behind cytoplasmic growth, giving large megaloblastic precursors and hypersegmented neutrophils.',
      'Body stores last only about 3-4 months, so poor diet (alcoholism), pregnancy, hemolysis and drugs cause deficiency quickly.',
      'Homocysteine is raised but methylmalonic acid is normal, and there are no neurologic signs.',
    ],
    when: {
      'No intrinsic factor to absorb B12': 'MMA was also high and there was loss of vibration sense.',
      'UMP synthase defect in pyrimidines': 'An infant had orotic acid in the urine and did not respond to folate.',
      'Intrinsic erythroid progenitor defect': 'An infant had pure red cell aplasia with thumb anomalies (Diamond-Blackfan).',
    },
  },
  ph_dhfr: {
    hy: [
      'Dihydrofolate reductase regenerates tetrahydrofolate (THF) from dihydrofolate after each round of thymidylate synthesis.',
      'Methotrexate (human DHFR), trimethoprim (bacterial) and pyrimethamine (protozoal) inhibit it.',
      'The block depletes THF and causes megaloblastic anemia, mucositis and pancytopenia.',
      'Leucovorin (folinic acid) bypasses DHFR and rescues normal cells.',
    ],
    when: {
      'Thymidylate synthase blocked by 5-FU': 'The patient was on 5-fluorouracil for colon cancer; leucovorin worsens its toxicity.',
      'Ribonucleotide reductase blocked': 'The patient took hydroxyurea for sickle cell disease or an MPN.',
      'Intrinsic factor antibodies': 'The patient had atrophic gastritis and neurologic signs.',
    },
  },
  ph_orotic: {
    hy: [
      'Hereditary orotic aciduria is an autosomal recessive defect in UMP synthase, the enzyme that turns orotic acid into UMP.',
      'Pyrimidines cannot be made, so DNA synthesis fails and megaloblastic anemia does not respond to B12 or folate.',
      'Orotic acid crystals appear in the urine and the child fails to thrive.',
      'Ammonia is NORMAL, unlike OTC deficiency; treatment is oral uridine, which bypasses the block.',
    ],
    when: {
      'OTC deficiency': 'The infant had high ammonia, encephalopathy and orotic aciduria without megaloblastic anemia.',
      'Folate malabsorption': 'The anemia corrected once folate was given.',
      'Adenosine deaminase defect': 'The infant had severe combined immunodeficiency with recurrent infections.',
    },
  },
  ph_dba: {
    hy: [
      'Diamond-Blackfan anemia is a congenital pure red cell aplasia from ribosomal protein gene mutations (often RPS19).',
      'Erythroid progenitors die by apoptosis, so anemia presents within the first year with very low reticulocytes.',
      'The anemia is macrocytic with raised HbF and erythrocyte adenosine deaminase; white cells and platelets are normal.',
      'Associated anomalies include triphalangeal thumbs, short stature and craniofacial changes; steroids are first-line.',
    ],
    when: {
      'Defective DNA cross-link repair': 'All three cell lines fell later in childhood, with absent thumbs and DEB chromosome breaks.',
      'Parvovirus infecting progenitors': 'A child with a hemolytic anemia had a brief aplastic crisis after a viral rash.',
      'Autoimmune stem cell destruction': 'The patient had pancytopenia with an empty, fatty marrow.',
    },
  },
  ph_nonmegalo: {
    hy: [
      'Nonmegaloblastic macrocytosis has normal DNA synthesis, so there are no hypersegmented neutrophils.',
      'Alcohol and liver disease load extra cholesterol and phospholipid into the red cell membrane, enlarging the cell.',
      'The macrocytes are round rather than oval and the MCV is usually modestly raised (100-110 fL).',
      'Other causes include hypothyroidism, reticulocytosis and some drugs; B12 and folate levels are normal.',
    ],
    when: {
      'Too little folate for thymidine': 'The smear showed oval macrocytes and hypersegmented neutrophils.',
      'Ring sideroblast formation': 'The anemia was microcytic with iron overload.',
      'Hepcidin-driven iron lock': 'The anemia was normocytic or microcytic with high ferritin in chronic inflammation.',
    },
  },
  ph_acd: {
    hy: [
      'In chronic inflammation, IL-6 makes the liver produce hepcidin.',
      'Hepcidin degrades ferroportin, so iron stays inside enterocytes and macrophages and cannot reach the marrow.',
      'Labs show low serum iron, LOW TIBC and HIGH ferritin (ferritin is also an acute phase reactant).',
      'The anemia is usually normocytic, sometimes microcytic; treat the underlying disease and consider EPO.',
    ],
    when: {
      'Too little dietary iron to absorb': 'Ferritin was low and TIBC was high.',
      'Too little erythropoietin from kidneys': 'The patient had advanced chronic kidney disease with normal iron studies.',
      'Pyridoxine-dependent ALA synthase failure': 'Serum iron was high with ring sideroblasts on isoniazid.',
    },
  },
  ph_aplastic: {
    hy: [
      'Aplastic anemia is failure of hematopoietic stem cells, usually from cytotoxic T-cell attack.',
      'Triggers: idiopathic, drugs (chloramphenicol, benzene, chemotherapy), viruses (seronegative hepatitis, EBV, HIV), radiation, Fanconi anemia.',
      'All three lines fall, giving fatigue, infections and bleeding; reticulocytes are low.',
      'The marrow is empty and fatty, with no splenomegaly; treat with immunosuppression or stem cell transplant.',
    ],
    when: {
      'Marrow replaced by fibrosis': 'The patient had massive splenomegaly, teardrop cells and a dry tap.',
      'Clonal ineffective hematopoiesis': 'The marrow was hypercellular and dysplastic with ring sideroblasts (MDS).',
      'Splenic sequestration of cells': 'A big spleen from portal hypertension trapped cells while the marrow stayed full.',
    },
  },
  ph_fanconi: {
    hy: [
      'Fanconi anemia is mostly autosomal recessive mutation of FANC genes that repair DNA interstrand cross-links.',
      'Breaks accumulate, especially with DEB or mitomycin C, which is the diagnostic test.',
      'Children develop progressive pancytopenia (aplastic anemia), short stature, absent or abnormal thumbs and radii, and cafe-au-lait spots.',
      'There is a high risk of AML and squamous cell cancers of the head, neck and genitals.',
    ],
    when: {
      'Ribosomal protein defect': 'Only red cells were low in infancy with triphalangeal thumbs (Diamond-Blackfan).',
      'Telomerase defect': 'The child had nail dystrophy, oral leukoplakia and reticular skin pigmentation (dyskeratosis congenita).',
      'PIGA mutation in stem cells': 'The patient had dark morning urine, hemolysis and thrombosis (PNH).',
    },
  },
  ph_parvo: {
    hy: [
      'Parvovirus B19 infects erythroid progenitors through the P antigen and halts red cell production for about a week.',
      'Normal people barely notice, because red cells live 120 days.',
      'In chronic hemolysis (HS, sickle cell, thalassemia), red cells live only weeks, so hemoglobin crashes: transient aplastic crisis.',
      'Reticulocytes fall to near zero; in immunocompromised patients the infection can persist as pure red cell aplasia.',
    ],
    when: {
      'Spleen sequestering a third of RBCs': 'A young sickle cell child had a rapidly enlarging spleen with a HIGH reticulocyte count.',
      'Autoantibodies coating red cells': 'The direct Coombs test was positive with spherocytes and a high reticulocyte count.',
      'Folate used up by brisk hemolysis': 'The anemia developed slowly with macrocytes and hypersegmented neutrophils.',
    },
  },
  ph_ckd: {
    hy: [
      'Erythropoietin is made by peritubular interstitial fibroblasts in the renal cortex in response to hypoxia.',
      'In chronic kidney disease, EPO production falls, causing a normocytic, normochromic anemia with low reticulocytes.',
      'Iron studies are normal unless iron deficiency or inflammation coexists.',
      'Treat with an erythropoiesis-stimulating agent and replete iron; overshooting the hemoglobin raises the risk of hypertension and thrombosis.',
    ],
    when: {
      'Hepcidin-driven iron lock': 'Ferritin was high and TIBC low from chronic inflammation.',
      'Uremic hemolysis of RBCs': 'The reticulocyte count was high with schistocytes from a microangiopathy.',
      'Marrow fibrosis from PTH': 'Severe secondary hyperparathyroidism caused osteitis fibrosa and an EPO-resistant anemia.',
    },
  },
  ph_hs: {
    hy: [
      'Hereditary spherocytosis is usually autosomal dominant mutation of ankyrin, spectrin, band 3 or protein 4.2.',
      'Weak links between the membrane and its skeleton make the cell lose membrane, so it becomes a rigid sphere.',
      'The spleen traps and destroys spherocytes (extravascular hemolysis), giving anemia, jaundice, pigment gallstones and splenomegaly.',
      'MCHC is high, the Coombs test is negative, the EMA binding test is reduced; splenectomy cures the anemia.',
    ],
    when: {
      'No GPI anchor for CD55/CD59': 'The patient had dark morning urine, pancytopenia and venous thrombosis.',
      'No NADPH to reduce glutathione': 'Episodic hemolysis followed an oxidant drug, with bite cells and Heinz bodies.',
      'IgG coating the red cells': 'The direct Coombs test was positive in a patient with lupus.',
    },
  },
  ph_pnh: {
    hy: [
      'PNH is an acquired PIGA mutation in a hematopoietic stem cell, so cells cannot make GPI anchors.',
      'The GPI-anchored complement regulators CD55 (DAF) and CD59 (MIRL) are lost from the cell surface.',
      'Complement lyses red cells in the vessels, giving hemoglobinuria (often worst in the morning), and activated platelets cause thrombosis.',
      'Thrombosis in unusual sites (hepatic vein, Budd-Chiari) is the main cause of death; flow cytometry confirms it and eculizumab blocks C5.',
    ],
    when: {
      'Defective spectrin skeleton': 'A family had spherocytes and a positive EMA test with no thrombosis.',
      'Cold-reacting IgM on RBCs': 'Fingers turned blue in the cold after Mycoplasma pneumonia.',
      'ADAMTS13 enzyme deficiency': 'The patient had schistocytes, very low platelets and confusion (TTP).',
    },
  },
  ph_g6pd: {
    hy: [
      'G6PD is the first enzyme of the pentose phosphate pathway, the only source of NADPH in red cells.',
      'NADPH keeps glutathione reduced; reduced glutathione neutralizes hydrogen peroxide.',
      'Oxidant stress (fava beans, sulfonamides, primaquine, dapsone, nitrofurantoin, infection) denatures hemoglobin into Heinz bodies.',
      'Splenic macrophages bite the Heinz bodies out (bite cells); inheritance is X-linked, and testing is best done weeks after an episode.',
    ],
    when: {
      'No ATP from glycolysis in RBCs': 'A newborn had chronic hemolysis with burr cells and normal G6PD activity.',
      'Defective spectrin membrane skeleton': 'The smear showed spherocytes with a family history of splenectomy.',
      'Complement lysis of unanchored RBCs': 'The patient had dark morning urine and a hepatic vein thrombosis.',
    },
  },
  ph_pk: {
    hy: [
      'Pyruvate kinase deficiency is the commonest glycolytic enzyme defect, autosomal recessive.',
      'Red cells depend entirely on glycolysis for ATP, so they cannot run their ion pumps and become rigid.',
      'Rigid cells are trapped and destroyed in the spleen, causing chronic hemolysis from the newborn period.',
      'Upstream 2,3-BPG builds up, shifting the oxygen curve right so the anemia is well tolerated; burr cells (echinocytes) may be seen.',
    ],
    when: {
      'No NADPH to keep glutathione': 'Hemolysis was episodic after an oxidant drug with bite cells.',
      'HbS polymerizing in hypoxia': 'The child had dactylitis and sickle cells after 6 months of age.',
      'Defective spectrin skeleton': 'The smear showed spherocytes with a high MCHC.',
    },
  },
  ph_sickle: {
    hy: [
      'Sickle cell disease is a point mutation in beta-globin replacing glutamate with valine at position 6.',
      'Deoxygenated HbS polymerizes into long fibres that deform the cell into a rigid sickle.',
      'Hypoxia, acidosis, dehydration, cold and infection trigger vaso-occlusion: pain crises, dactylitis, acute chest syndrome, stroke and priapism.',
      'Hydroxyurea raises HbF, which does not polymerize; autosplenectomy brings Howell-Jolly bodies and infection risk.',
    ],
    when: {
      'Hb crystallizes (Glu to Lys)': 'The smear showed target cells and rod crystals with mild hemolysis (HbC).',
      'Alpha chains precipitate': 'A Mediterranean child had severe anemia, chipmunk face and high HbF (beta-thal major).',
      'RBCs lose membrane': 'The smear showed spherocytes with a positive EMA test.',
    },
  },
  ph_hbc: {
    hy: [
      'HbC is a point mutation in beta-globin replacing glutamate with lysine at position 6.',
      'HbC tends to crystallize inside red cells, which become less deformable.',
      'Homozygous HbC disease gives a mild chronic hemolytic anemia with splenomegaly, target cells and rod or bar-shaped crystals.',
      'HbSC disease is milder than sickle cell anemia but has more proliferative retinopathy and avascular necrosis.',
    ],
    when: {
      'Glu to Val in beta-globin': 'The cells sickled when deoxygenated and caused vaso-occlusive crises.',
      'Three alpha genes deleted': 'Electrophoresis showed beta-4 tetramers in a Southeast Asian adult.',
      'Defective band 3': 'The smear showed spherocytes and the EMA test was reduced.',
    },
  },
  ph_papillary: {
    hy: [
      'The renal medulla has low oxygen, high osmolality and slow blood flow, all of which promote HbS polymerization.',
      'Even sickle cell TRAIT can sickle in the vasa recta and infarct the renal papillae.',
      'The result is painless gross hematuria, often from the left kidney, and loss of urine concentrating ability (isosthenuria).',
      'Sickle trait also raises the risk of renal medullary carcinoma, an aggressive tumour of young people.',
    ],
    when: {
      'IgA immune deposits in glomeruli': 'Hematuria came 1-2 days after an upper respiratory infection.',
      'Urothelial carcinoma of the pelvis': 'An older smoker or aniline dye worker had painless hematuria.',
      'Pigment kidney stone from hemolysis': 'The patient had colicky flank pain; pigment stones form mainly in the gallbladder.',
    },
  },
};
