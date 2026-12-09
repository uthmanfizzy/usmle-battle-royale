/**
 * HY Pathology Rapid · Heme & Onc: the longer explanation, part 3
 * (lymphomas, plasma cells, leukaemias, MPNs, MDS, histiocytes and
 * emergencies). Shape: see ./hemeNotes1.js.
 */
export default {
  ph_hodgkin: {
    hy: [
      'Reed-Sternberg cells are large binucleate "owl-eye" cells that come from germinal center B cells.',
      'They have lost most B-cell markers and express CD15 and CD30; most of the tumor is reactive inflammatory cells.',
      'Nodular sclerosis is the commonest subtype: young women with a mediastinal mass and fibrous bands.',
      'Spread is contiguous; B symptoms (fever, night sweats, weight loss) and EBV are linked; prognosis is good.',
    ],
    when: {
      'T helper cell': 'The question was about mycosis fungoides or adult T-cell leukemia.',
      'Plasma cell': 'The patient had lytic bone lesions and an M spike (myeloma).',
      'Langerhans cell': 'A child had lytic skull lesions with CD1a+ cells and Birbeck granules.',
    },
  },
  ph_burkitt: {
    hy: [
      'Burkitt lymphoma carries t(8;14), placing c-MYC beside the immunoglobulin heavy chain promoter.',
      'MYC drives relentless proliferation, so Ki-67 is near 100% and the tumour can double in a day.',
      'Sheets of medium B cells with scattered tingible-body macrophages give the starry-sky pattern.',
      'Endemic (African) form hits the jaw and is EBV-linked; sporadic form hits the ileocecum; high risk of tumor lysis syndrome.',
    ],
    when: {
      't(14;18): BCL-2 overexpressed': 'An older adult had painless waxing and waning nodes (follicular lymphoma).',
      't(11;14): cyclin D1 overexpressed': 'An older man had CD5+ CD23- B cells (mantle cell lymphoma).',
      't(9;22): BCR-ABL kinase': 'The patient had a huge spleen and very high WBC with basophils (CML).',
    },
  },
  ph_follicular: {
    hy: [
      'Follicular lymphoma carries t(14;18), placing BCL-2 beside the immunoglobulin heavy chain promoter.',
      'BCL-2 blocks apoptosis, so neoplastic B cells accumulate rather than divide fast.',
      'Older adults have painless lymph nodes that wax and wane; nodes show back-to-back follicles without tingible-body macrophages.',
      'It is indolent and hard to cure, and can transform into diffuse large B-cell lymphoma.',
    ],
    when: {
      't(8;14): c-myc activation': 'A boy had a fast-growing ileocecal mass with a starry-sky pattern.',
      't(11;14): cyclin D1 activation': 'The B cells were CD5 positive and CD23 negative.',
      'BRAF V600E mutation': 'A man had a huge spleen and TRAP-positive cells with hair-like projections.',
    },
  },
  ph_mantle: {
    hy: [
      'Mantle cell lymphoma carries t(11;14), placing cyclin D1 beside the immunoglobulin heavy chain promoter.',
      'Cyclin D1 activates CDK4/6, pushing cells from G1 into S phase.',
      'Small B cells are CD5+ and CD23-, and stain for cyclin D1 (and SOX11).',
      'Older men present with widespread nodes, marrow involvement and GI polyps (lymphomatous polyposis); it is aggressive.',
    ],
    when: {
      't(14;18): BCL-2 blocks apoptosis': 'The B cells were CD5 negative and CD10 positive in back-to-back follicles.',
      'Mature CD5+ CD23+ cells failing to die': 'A well older adult had marked lymphocytosis with smudge cells (CLL).',
      'Chronic antigen drive of marginal B cells': 'The lymphoma was in the stomach of a patient with H pylori.',
    },
  },
  ph_malt: {
    hy: [
      'MALT lymphoma is an extranodal marginal zone B-cell lymphoma driven by chronic antigen stimulation.',
      'In the stomach, the drive is H pylori; in the parotid, Sjogren syndrome; in the thyroid, Hashimoto thyroiditis.',
      'Early gastric MALT lymphoma regresses after H pylori is eradicated.',
      'Translocation t(11;18) predicts that the tumour will NOT respond to eradication therapy.',
    ],
    when: {
      'EBV-driven transformation of B cells': 'The tumour was Burkitt, Hodgkin or a brain lymphoma in AIDS.',
      'Cyclin D1 pushing B cells through G1': 'The cells were CD5+ CD23- with t(11;14).',
      'HTLV-1 transformation of CD4+ T cells': 'A Japanese or Caribbean patient had hypercalcemia and flower cells.',
    },
  },
  ph_dlbcl: {
    hy: [
      'DLBCL is the most common non-Hodgkin lymphoma in adults.',
      'It is a sheet of large B cells (CD20+) and often carries BCL-2 or BCL-6 rearrangements.',
      'It presents as a fast-growing nodal or extranodal mass, often in older adults, and may arise from follicular lymphoma or CLL.',
      'It is aggressive but often curable with R-CHOP (rituximab plus chemotherapy).',
    ],
    when: {
      'c-myc with near 100% Ki-67': 'A child had a jaw or ileocecal mass with a starry-sky pattern.',
      'Reed-Sternberg cells in reactive cells': 'A young woman had a mediastinal mass with CD15+ CD30+ cells.',
      'Clonal skin-homing T cells': 'The patient had years of skin patches with Pautrier microabscesses.',
    },
  },
  ph_pcnsl: {
    hy: [
      'Primary CNS lymphoma is usually a diffuse large B-cell lymphoma confined to the brain, eyes or spinal cord.',
      'In AIDS (CD4 below 50), it is almost always driven by EBV.',
      'Imaging shows a single ring-enhancing lesion, often periventricular or crossing the corpus callosum.',
      'EBV DNA in the CSF supports it; toxoplasmosis is usually multiple lesions and responds to treatment within 2 weeks.',
    ],
    when: {
      'Toxoplasma cysts in the brain': 'There were multiple ring-enhancing lesions and toxoplasma IgG was positive.',
      'JC virus destroying oligodendrocytes': 'MRI showed non-enhancing white matter lesions (PML).',
      'HHV-8 driving spindle cell growth': 'The patient had purple skin plaques (Kaposi sarcoma).',
    },
  },
  ph_atl: {
    hy: [
      'Adult T-cell leukemia/lymphoma is caused by HTLV-1, a retrovirus endemic to Japan, the Caribbean and West Africa.',
      'The viral Tax protein drives clonal expansion of CD4+ T cells.',
      'Features: skin lesions, lymphadenopathy, hepatosplenomegaly, lytic bone lesions and hypercalcemia.',
      'The smear shows cells with flower- or cloverleaf-shaped nuclei; prognosis is poor.',
    ],
    when: {
      'Clonal skin-homing CD4+ T cells': 'There was no virus or hypercalcemia, just years of skin plaques (mycosis fungoides).',
      'Plasma cells activating osteoclasts': 'An older adult had an M spike with rouleaux.',
      'EBV-transformed B cells': 'The lymphoma was B-cell, such as Burkitt or PCNSL.',
    },
  },
  ph_mf: {
    hy: [
      'Mycosis fungoides is a cutaneous T-cell lymphoma of CD4+ skin-homing T cells.',
      'It progresses slowly from scaly patches to plaques and then tumours over years.',
      'Atypical cells with cerebriform nuclei cluster in the epidermis (Pautrier microabscesses).',
      'Spread to the blood is Sezary syndrome: erythroderma with circulating cerebriform Sezary cells.',
    ],
    when: {
      'HTLV-1 infection of T cells': 'The patient had hypercalcemia and flower cells from an endemic region.',
      'Clonal Langerhans cells': 'A child had lytic bone lesions with CD1a+ S-100+ cells.',
      'KIT-mutant mast cells': 'Brown macules urticated when rubbed and tryptase was high.',
    },
  },
  ph_myeloma: {
    hy: [
      'Multiple myeloma is a clonal proliferation of plasma cells in the marrow, usually making an IgG or IgA M protein.',
      'IL-6 supports the clone, and RANKL, IL-1 and TNF from the tumour activate osteoclasts.',
      'CRAB features: hyperCalcemia, Renal failure, Anemia (rouleaux) and Bone lytic lesions; infections from low normal antibodies.',
      'Punched-out lesions are cold on bone scan, so use skeletal survey or MRI; serum free light chains and protein electrophoresis confirm.',
    ],
    when: {
      'PTHrP from a squamous cell tumor': 'An older smoker had hypercalcemia from lung squamous cell carcinoma, with no M spike.',
      'Osteoblastic bone metastases': 'An older man had prostate cancer with sclerotic bone lesions and high ALP.',
      'Excess calcitriol from granulomas': 'The patient had bilateral hilar nodes and noncaseating granulomas (sarcoidosis).',
    },
  },
  ph_castneph: {
    hy: [
      'Excess free light chains (Bence Jones proteins) are filtered into the urine.',
      'In the distal tubule they bind Tamm-Horsfall protein (uromodulin) and form obstructing casts.',
      'This myeloma kidney causes acute or chronic kidney injury; dehydration, hypercalcemia, NSAIDs and contrast make it worse.',
      'Urine dipsticks detect albumin, not light chains, so the dipstick is negative while 24-hour urine protein is high.',
    ],
    when: {
      'Amyloid in glomeruli': 'The patient had nephrotic syndrome with a positive dipstick and apple-green birefringence.',
      'IgM immune complexes': 'The patient had hepatitis C with purpura and low complement (cryoglobulinemia).',
      'Hypercalcemic stones only': 'The patient had colicky flank pain from calcium stones without casts.',
    },
  },
  ph_amyloid: {
    hy: [
      'In AL amyloidosis, a plasma cell clone makes light chains that misfold into beta-pleated sheet fibrils.',
      'Fibrils deposit in the kidney (nephrotic syndrome), heart (restrictive cardiomyopathy), tongue, nerves and gut.',
      'Macroglossia and periorbital purpura are classic; Congo red shows apple-green birefringence under polarized light.',
      'AA (serum amyloid A) amyloid follows chronic inflammation; ATTR is transthyretin in the elderly heart or familial neuropathy.',
    ],
    when: {
      'Serum amyloid A from inflammation': 'The patient had long-standing rheumatoid arthritis or familial Mediterranean fever.',
      'Misfolded transthyretin deposits': 'An elderly man had heart failure without a plasma cell clone.',
      'Beta-2 microglobulin from dialysis': 'A long-term dialysis patient had carpal tunnel syndrome.',
    },
  },
  ph_waldenstrom: {
    hy: [
      'Waldenstrom macroglobulinemia is a lymphoplasmacytic lymphoma that makes monoclonal IgM; most carry MYD88 L265P.',
      'IgM is a large pentamer, so high levels make the blood viscous.',
      'Hyperviscosity causes headache, blurred vision, retinal vein engorgement, nosebleeds and confusion.',
      'Unlike myeloma there are no lytic bone lesions or hypercalcemia; urgent plasmapheresis relieves hyperviscosity.',
    ],
    when: {
      'IgG paraprotein activating osteoclasts': 'The patient had lytic lesions and hypercalcemia with an IgG spike.',
      'Light chains blocking tubules': 'The patient had kidney failure with a negative dipstick.',
      'EPO-driven red cell mass': 'A raised hematocrit from hypoxia or an EPO-secreting tumour thickened the blood.',
    },
  },
  ph_mgus: {
    hy: [
      'MGUS is a small plasma cell clone found by chance on protein electrophoresis.',
      'Criteria: M protein under 3 g/dL, marrow plasma cells under 10% and no CRAB end-organ damage.',
      'It is common in older adults and progresses to myeloma or related disorders at about 1% per year.',
      'No treatment is needed, only periodic monitoring.',
    ],
    when: {
      'Plasma cells activating osteoclasts': 'The patient had lytic lesions, anemia and hypercalcemia.',
      'IgM pentamer hyperviscosity': 'An IgM spike caused visual blurring and nosebleeds.',
      'Light-chain amyloid fibrils': 'The patient had macroglossia, nephrotic syndrome and restrictive cardiomyopathy.',
    },
  },
  ph_all: {
    hy: [
      'B-ALL is a proliferation of precursor B lymphoblasts and is the most common cancer of childhood.',
      'Blasts are TdT+ (a marker of immature lymphocytes) and CD10+ and CD19+.',
      'Marrow replacement causes anemia, infection, bleeding and bone pain; spread to the CNS and testes is common.',
      't(12;21) carries a good prognosis; t(9;22) (Philadelphia) a poor one; Down syndrome raises the risk.',
    ],
    when: {
      'Mature CD5+ B cells that fail to die': 'A well older adult had lymphocytosis with smudge cells.',
      'MPO+ myeloblasts that fail to mature': 'The blasts were MPO positive with Auer rods (AML).',
      'Precursor T cells grow in the thymus': 'A teen boy had a mediastinal mass and CD3+ blasts.',
    },
  },
  ph_tall: {
    hy: [
      'T-ALL is a proliferation of precursor T lymphoblasts (TdT+, CD3+, CD7+) that arise in the thymus.',
      'It typically affects adolescent males and presents with a large anterior mediastinal mass.',
      'The mass can compress the superior vena cava (facial swelling) and trachea (stridor).',
      'When the marrow is mostly spared, it is called T-lymphoblastic lymphoma.',
    ],
    when: {
      'Precursor B lymphoblasts in marrow': 'A young child had bone pain and CD10+ CD19+ blasts without a mediastinal mass.',
      'Reed-Sternberg B cells': 'A young woman had a mediastinal mass with CD15+ CD30+ cells.',
      'Mature CD4+ skin-homing T cells': 'An older adult had skin plaques with Pautrier microabscesses.',
    },
  },
  ph_cll: {
    hy: [
      'CLL is a clone of mature naive B cells that express CD5 and CD23 and resist apoptosis.',
      'It is the most common adult leukemia and is often found on routine bloods in an older person.',
      'Fragile cells smear on the slide (smudge cells); spread to nodes is called small lymphocytic lymphoma.',
      'Complications: hypogammaglobulinemia (infections), warm AIHA, and Richter transformation into DLBCL.',
    ],
    when: {
      'Cyclin D1 pushes the cell cycle': 'The CD5+ cells were CD23 negative with GI polyps.',
      'Immature lymphoblasts proliferate': 'A child had bone pain with TdT+ blasts.',
      'BRAF-mutant B cells in red pulp': 'A middle-aged man had pancytopenia, a huge spleen and TRAP+ cells.',
    },
  },
  ph_hcl: {
    hy: [
      'Hairy cell leukemia is a clone of mature B cells with hair-like cytoplasmic projections, driven by BRAF V600E.',
      'Cells are TRAP+ and express CD11c, CD25 and CD103.',
      'They fill the marrow (dry tap from reticulin fibrosis) and the splenic red pulp, giving massive splenomegaly and pancytopenia.',
      'Lymph nodes are usually spared; cladribine gives long remissions.',
    ],
    when: {
      'JAK2-driven megakaryocyte fibrosis': 'The smear showed teardrop cells and nucleated red cells without hairy cells.',
      'Mature CD5+ B cells that fail to die': 'The patient had marked lymphocytosis with smudge cells.',
      'BCR-ABL kinase driving granulocytes': 'The WBC was very high with basophils.',
    },
  },
  ph_aml: {
    hy: [
      'AML is an accumulation of myeloblasts (20% or more of marrow cells) that cannot mature.',
      'Blasts are MPO+ and may contain Auer rods (crystallized MPO granules).',
      'Marrow failure causes anemia, infection and bleeding; monocytic types infiltrate gums and skin.',
      'Risks: prior alkylating agents or topoisomerase II inhibitors, radiation, benzene, MDS, MPNs and Down syndrome.',
    ],
    when: {
      'PML-RARA blocking promyelocytes': 'The patient had DIC with promyelocytes full of Auer rods.',
      'TdT+ lymphoblasts proliferating': 'A child had MPO-negative, TdT-positive blasts.',
      'BCR-ABL driving mature granulocytes': 'The patient had a huge spleen and a high WBC of maturing cells.',
    },
  },
  ph_apl: {
    hy: [
      'Acute promyelocytic leukemia carries t(15;17), fusing PML with the retinoic acid receptor alpha gene.',
      'The fusion protein blocks maturation at the promyelocyte stage.',
      'Promyelocytes are packed with Auer rods and release procoagulants, so DIC is common at presentation.',
      'ATRA and arsenic trioxide force the cells to mature; watch for differentiation syndrome.',
    ],
    when: {
      't(9;22): BCR-ABL kinase always on': 'The patient had CML with a huge spleen and basophilia.',
      't(8;21): RUNX1 fusion transcription': 'The patient had AML with maturation, a good prognosis and no DIC.',
      'JAK2 V617F: growth without EPO': 'The patient had polycythemia vera with itching after showers.',
    },
  },
  ph_cml: {
    hy: [
      'CML carries t(9;22), the Philadelphia chromosome, creating the BCR-ABL fusion gene.',
      'BCR-ABL is a constitutively active tyrosine kinase that drives myeloid proliferation at all stages.',
      'Very high WBC with maturing granulocytes and basophils, massive splenomegaly and a LOW LAP score.',
      'Imatinib and other tyrosine kinase inhibitors control it; untreated it accelerates into blast crisis (AML or ALL).',
    ],
    when: {
      'JAK2 V617F': 'The hematocrit or platelets were high with a low EPO.',
      'Reactive cytokine neutrophilia': 'A patient with severe infection had a HIGH LAP score.',
      'PML-RARA fusion': 'The patient had promyelocytes with Auer rods and DIC.',
    },
  },
  ph_pv: {
    hy: [
      'Polycythemia vera is an MPN driven by JAK2 V617F in almost all cases.',
      'Constant JAK2 signaling makes red cells without needing EPO, so serum EPO is low.',
      'Usually all three lines rise; symptoms include plethora, itching after a hot bath (histamine from basophils) and erythromelalgia.',
      'Hyperviscosity raises the risk of clots, including Budd-Chiari; treat with phlebotomy, aspirin and hydroxyurea.',
    ],
    when: {
      'Chronic hypoxia raising EPO': 'A COPD patient had low oxygen saturation and high EPO.',
      'Tumor secreting EPO': 'A patient with a renal mass had normal oxygen saturation and high EPO.',
      'Dehydration shrinking plasma': 'The red cell mass was normal and the hematocrit fell with fluids.',
    },
  },
  ph_et: {
    hy: [
      'Essential thrombocythemia is an MPN of megakaryocytes, driven by JAK2, CALR or MPL mutations.',
      'Platelets are very high (often above 1 million) but other lines are normal.',
      'Features: erythromelalgia (burning red fingers and toes), clots and paradoxical bleeding (acquired von Willebrand).',
      'Exclude reactive thrombocytosis (iron deficiency, inflammation, splenectomy); treat with aspirin and hydroxyurea.',
    ],
    when: {
      'Reactive thrombocytosis': 'The patient had iron deficiency or active inflammation with a high CRP.',
      'Megakaryocyte TGF-beta fibrosis': 'The patient had massive splenomegaly and teardrop cells.',
      'BCR-ABL kinase': 'The WBC was very high with basophils.',
    },
  },
  ph_myelofib: {
    hy: [
      'Primary myelofibrosis is an MPN driven by JAK2, CALR or MPL mutations.',
      'Clonal megakaryocytes release TGF-beta and PDGF, which make fibroblasts lay down collagen in the marrow.',
      'Hematopoiesis moves to the spleen and liver (extramedullary), giving massive splenomegaly.',
      'The smear is leukoerythroblastic with teardrop cells, and the aspirate is a dry tap.',
    ],
    when: {
      'Tumor cells infiltrate the marrow': 'The patient had known metastatic breast or prostate cancer.',
      'BRAF-mutant B cells in marrow': 'The cells were TRAP+ with hair-like projections.',
      'Stem cells destroyed by T cells': 'The marrow was empty and fatty with no splenomegaly.',
    },
  },
  ph_secpoly: {
    hy: [
      'Secondary polycythemia is a raised red cell mass driven by EPO.',
      'Appropriate polycythemia is a response to tissue hypoxia: COPD, high altitude, cyanotic heart disease, sleep apnea or smoking (carbon monoxide).',
      'EPO is HIGH and oxygen saturation is LOW, while WBC and platelets are normal.',
      'There is no splenomegaly or itching; treat the cause of hypoxia.',
    ],
    when: {
      'JAK2 V617F: RBCs made without EPO': 'EPO was low with raised WBC and platelets.',
      'A tumor secreting erythropoietin': 'Oxygen saturation was normal and there was a renal or liver mass.',
      'Low plasma volume from dehydration': 'The red cell mass was normal and the hematocrit fell after fluids.',
    },
  },
  ph_inapp: {
    hy: [
      'Inappropriate secondary polycythemia is EPO made by a tumour with no tissue hypoxia.',
      'Causes: renal cell carcinoma, hepatocellular carcinoma, hemangioblastoma (von Hippel-Lindau), uterine leiomyoma and pheochromocytoma.',
      'EPO is HIGH and oxygen saturation is NORMAL.',
      'Renal cell carcinoma classically adds hematuria, flank pain and a flank mass.',
    ],
    when: {
      'Hypoxia appropriately raises EPO': 'Oxygen saturation was low from COPD or high altitude.',
      'JAK2 V617F': 'EPO was low with itching after showers.',
      'Testosterone use': 'A man taking anabolic steroids had a high hematocrit without a mass.',
    },
  },
  ph_mds: {
    hy: [
      'Myelodysplastic syndromes are clonal stem cell disorders with ineffective, dysplastic hematopoiesis.',
      'The marrow is hypercellular but cells die before release, so the blood shows cytopenias.',
      'Dysplasia includes pseudo-Pelger-Huet neutrophils (bilobed nuclei), ring sideroblasts and small megakaryocytes.',
      'Risk factors are older age, prior chemotherapy and radiation; under 20% blasts, and 20% or more means AML.',
    ],
    when: {
      'T-cell destruction of stem cells': 'The marrow was empty and fatty (aplastic anemia).',
      'B12-deficient DNA synthesis': 'B12 was low with neurologic signs and no blasts.',
      'Megakaryocyte-driven fibrosis': 'The marrow was a dry tap with teardrop cells and a huge spleen.',
    },
  },
  ph_mast: {
    hy: [
      'Systemic mastocytosis is a clonal mast cell proliferation, usually with the KIT D816V mutation.',
      'Mast cells release histamine, tryptase and other mediators, causing flushing, itching, diarrhea and hypotension.',
      'Brown skin macules (urticaria pigmentosa) swell when rubbed (Darier sign).',
      'Histamine increases gastric acid and causes peptic ulcers; serum tryptase is raised.',
    ],
    when: {
      'Clonal Langerhans cells': 'A child had lytic skull lesions with CD1a+ cells.',
      'Carcinoid serotonin release': 'Urine 5-HIAA was high with right heart valve disease.',
      'IgE-mediated allergy': 'Symptoms only came after a specific trigger and tryptase was normal between attacks.',
    },
  },
  ph_lch: {
    hy: [
      'Langerhans cell histiocytosis is a clonal proliferation of immature Langerhans cells, often with BRAF V600E.',
      'Cells are CD1a+, S-100+ and langerin (CD207)+, and contain tennis-racket Birbeck granules on electron microscopy.',
      'Children get lytic bone lesions (often the skull), skin rash and, with pituitary involvement, diabetes insipidus.',
      'The triad of lytic skull lesions, diabetes insipidus and exophthalmos is classic.',
    ],
    when: {
      'Clonal KIT-mutant mast cells': 'Brown macules urticated when rubbed and tryptase was high.',
      'Hemophagocytic macrophages': 'The patient had fever, cytopenias and very high ferritin (HLH).',
      'Small round blue neuroblasts': 'A child had an adrenal mass with high urine VMA and HVA.',
    },
  },
  ph_tls: {
    hy: [
      'Tumor lysis syndrome follows rapid killing of large, fast-growing tumours (Burkitt, ALL, high-grade lymphomas).',
      'Dying cells release potassium, phosphate and nucleic acids, which are broken down to uric acid.',
      'Phosphate binds calcium, causing hypocalcemia; uric acid and calcium phosphate crystals cause acute kidney injury.',
      'Prevent with IV fluids plus allopurinol (blocks xanthine oxidase) or rasburicase (breaks down uric acid).',
    ],
    when: {
      'Hemorrhagic cystitis from acrolein': 'The patient on cyclophosphamide had blood in the urine; mesna prevents it.',
      'Paraneoplastic PTHrP': 'Calcium was HIGH in a patient with squamous cell carcinoma.',
      'Light-chain cast nephropathy': 'A myeloma patient had kidney failure with a negative dipstick.',
    },
  },
};
