/**
 * Medworld Rapid · Hematology & Oncology: the longer explanation and the
 * wrong-answer notes, part 1 (cases 1-68). Keyed by the Concise case id.
 *   hy: full-sentence high-yield points, shown in order under the answer.
 *   n:  for each distractor, [why it is wrong here, the scenario where it WOULD be right].
 */
export default {
  uwc_ho001: {
    hy: [
      'Iron deficiency is the most common cause of microcytic, hypochromic anemia worldwide.',
      'Ferritin reflects iron stores, so a low ferritin is the single most specific test for iron deficiency.',
      'The full pattern is low iron, low ferritin, high TIBC (transferrin) and low transferrin saturation.',
      'In adult men and postmenopausal women, iron deficiency means occult GI blood loss until proven otherwise.',
    ],
    n: {
      'Anemia of chronic disease': ['Inflammation traps iron in stores, so ferritin is normal or high, not low.', 'Chronic inflammation (RA, lupus, cancer, infection) with low iron, LOW TIBC and normal or high ferritin.'],
      'Thalassemia trait': ['Iron stores are normal, so ferritin is not low.', 'Microcytosis out of proportion to a mild anemia, a high red cell count, normal ferritin and raised HbA2.'],
      'Sideroblastic anemia': ['Iron piles up in sideroblastic anemia, so ferritin and serum iron are high.', 'High iron and ferritin with ring sideroblasts on Prussian blue, eg on isoniazid, in alcohol use or lead poisoning.'],
    },
  },
  uwc_ho002: {
    hy: [
      'Each unit of blood adds about 200-250 mg of iron, and the body has no regulated way to excrete it.',
      'Excess iron is stored first as ferritin, then as clumped hemosiderin in macrophages such as Kupffer cells.',
      'Hemosiderin is golden-brown on H&E and stains blue with Prussian blue.',
      'Transfusion iron overload damages the heart, liver, pancreas and pituitary, and is prevented with chelators such as deferoxamine.',
    ],
    n: {
      'Bilirubin': ['Bilirubin from hemolysis is conjugated and excreted in bile; it does not form granules in macrophages.', 'Green-yellow bile plugs in canaliculi or jaundiced tissue in cholestasis.'],
      'Lipofuscin': ['Lipofuscin is a wear-and-tear pigment, not linked to transfusions, and is Prussian blue negative.', 'Golden-brown perinuclear granules in the heart or liver of an elderly or malnourished patient (brown atrophy).'],
      'Copper': ['Copper builds up in hepatocytes, not from transfusions.', 'Wilson disease: young patient with liver disease, Kayser-Fleischer rings, low ceruloplasmin and rhodanine-positive hepatocytes.'],
    },
  },
  uwc_ho003: {
    hy: [
      'Hepatitis B is a DNA virus that integrates into the host genome, so tumor nuclei carry viral DNA.',
      'Integration near growth genes and the HBx protein (which inactivates p53) drive hepatocellular carcinoma.',
      'HBV can cause HCC even without cirrhosis; HCV causes HCC mainly through cirrhosis.',
      'HCC raises AFP and can produce paraneoplastic effects and venous thrombosis.',
    ],
    n: {
      'Hepatitis C virus': ['HCV is an RNA virus with no reverse transcription step, so it cannot integrate into host DNA.', 'HCC arising on cirrhosis in a past injection drug user with anti-HCV antibodies.'],
      'Epstein-Barr virus': ['EBV stays as an episome in B cells and epithelium, and is not a cause of liver cancer.', 'Nasopharyngeal carcinoma, Burkitt or Hodgkin lymphoma, or lymphoma after transplant.'],
      'Human papillomavirus': ['HPV integrates, but into squamous epithelium of the cervix and oropharynx, not hepatocytes.', 'Squamous cell carcinoma of the cervix, anus or oropharynx (E6 degrades p53, E7 inactivates Rb).'],
    },
  },
  uwc_ho004: {
    hy: [
      'Multiple myeloma is a clonal plasma cell neoplasm: clock-face chromatin, eccentric nuclei and a perinuclear clear zone.',
      'The clone makes excess free light chains, which can misfold into AL amyloid.',
      'AL amyloid deposits in the kidney (nephrotic syndrome), heart (restrictive cardiomyopathy), nerves and tongue.',
      'Amyloid is Congo red positive with apple-green birefringence under polarized light.',
    ],
    n: {
      'Splenic rupture': ['Myeloma rarely enlarges the spleen, so rupture is not a typical risk.', 'Infectious mononucleosis with splenomegaly after contact sports, or massive splenomegaly after trauma.'],
      'Cardiac tamponade': ['Myeloma does not usually cause pericardial effusion.', 'Malignant effusion from lung or breast cancer, uremia, or chest trauma with Beck triad.'],
      'Hepatic failure': ['Myeloma spares liver function in nearly all cases.', 'Acetaminophen overdose, fulminant viral hepatitis or end-stage cirrhosis.'],
    },
  },
  uwc_ho005: {
    hy: [
      'Hypersegmented neutrophils (6 or more lobes) mean megaloblastic anemia from impaired DNA synthesis.',
      'Folate stores last only weeks to months, so heavy drinkers with poor diets run out quickly.',
      'Alcohol lowers folate intake, absorption and liver storage and recycling.',
      'Folate deficiency has no neurologic signs and a normal methylmalonic acid; homocysteine is high in both.',
    ],
    n: {
      'Vitamin B12 deficiency': ['B12 stores last years, and there are no neurologic signs to suggest it.', 'Vegan diet, pernicious anemia, gastrectomy or metformin, with neuropathy and a high methylmalonic acid.'],
      'Iron deficiency from bleeding': ['Iron deficiency gives small cells, not hypersegmented neutrophils.', 'Microcytic anemia with low ferritin from chronic GI bleeding (eg varices or ulcers).'],
      'Myelodysplastic syndrome': ['MDS gives hyposegmented (pseudo-Pelger) neutrophils, usually in older patients after chemo.', 'Older adult with cytopenias, oval macrocytes and dysplasia in two or more lineages on marrow.'],
    },
  },
  uwc_ho006: {
    hy: [
      'Follicular lymphoma is the most common indolent non-Hodgkin lymphoma in adults.',
      'It presents as painless nodes that wax and wane over months to years.',
      't(14;18) puts BCL2 next to the IgH gene, blocking apoptosis.',
      'It can transform into aggressive diffuse large B-cell lymphoma.',
    ],
    n: {
      'Diffuse large B-cell lymphoma': ['DLBCL grows fast over weeks and does not fluctuate for a year.', 'A rapidly enlarging node or extranodal mass with B symptoms in an older adult; sheets of large B cells.'],
      'Burkitt lymphoma': ['Burkitt doubles in a day or two and would not sit quietly for a year.', 'Rapid jaw or abdominal mass in a child or HIV patient with starry-sky histology and t(8;14).'],
      'Reactive lymphadenitis': ['A reactive node shrinks once the infection clears; this one persisted for a year.', 'A tender node that appears with a sore throat and resolves within weeks.'],
    },
  },
  uwc_ho007: {
    hy: [
      'Bruton (X-linked) agammaglobulinemia is a BTK defect that stops B cells at the pre-B stage.',
      'All immunoglobulin classes are very low, and there are almost no circulating B cells.',
      'Without B cells, lymph nodes and tonsils lack germinal centers and are tiny.',
      'Recurrent bacterial infections start after 6 months, once maternal IgG wanes; treat with IVIG.',
    ],
    n: {
      'Paracortex': ['The paracortex is the T-cell zone, and his T cells work (positive Candida skin test).', 'DiGeorge syndrome or severe combined immunodeficiency, with absent T cells.'],
      'Medullary cords': ['Medullary cords hold plasma cells and macrophages but are not the classic missing structure.', 'A question about where antibody-secreting plasma cells sit in a normal node.'],
      'Subcapsular sinus': ['The subcapsular sinus is lymph drainage, unaffected by B-cell loss.', 'Where afferent lymph and metastatic cancer cells first arrive in a node.'],
    },
  },
  uwc_ho008: {
    hy: [
      't(15;17) fuses PML with the retinoic acid receptor alpha (RARA).',
      'PML-RARA blocks retinoic acid signaling, so promyelocytes cannot mature and accumulate.',
      'APL granules release tissue factor and cause DIC, an emergency at diagnosis.',
      'All-trans retinoic acid (ATRA) and arsenic trioxide induce differentiation and cure most patients.',
    ],
    n: {
      'BCR-ABL tyrosine kinase': ['BCR-ABL comes from t(9;22), not t(15;17).', 'CML with maturing myeloid cells, basophilia and a low LAP score; treated with imatinib.'],
      'BCL2': ['BCL2 is overexpressed in t(14;18), not t(15;17).', 'Follicular lymphoma: waxing and waning nodes with t(14;18).'],
      'MYC': ['MYC is activated by t(8;14), not t(15;17).', 'Burkitt lymphoma: starry-sky pattern with t(8;14).'],
    },
  },
  uwc_ho009: {
    hy: [
      'Acute promyelocytic leukemia (APL, AML M3) is the leukemia that matures with a vitamin A derivative.',
      'ATRA overcomes the PML-RARA block so promyelocytes differentiate into granulocytes.',
      'APL presents with bleeding from DIC and promyelocytes full of Auer rods (faggot cells).',
      'Watch for differentiation syndrome after ATRA: fever, dyspnea, edema and pulmonary infiltrates.',
    ],
    n: {
      'Acute lymphoblastic leukemia': ['ALL blasts do not mature with retinoic acid.', 'Child with TdT-positive lymphoblasts, bone pain and lymphadenopathy.'],
      'Chronic myeloid leukemia': ['CML cells already mature; the treatment is a BCR-ABL kinase inhibitor.', 'Massive splenomegaly, very high WBC of all myeloid stages and t(9;22).'],
      'Hairy cell leukemia': ['Hairy cell leukemia is a B-cell disease treated with cladribine.', 'Middle-aged man, pancytopenia, massive spleen, dry tap and TRAP-positive cells with hair-like projections.'],
    },
  },
  uwc_ho010: {
    hy: [
      'Auer rods are crystallized azurophilic granules and prove the blasts are myeloid.',
      'Bundles of Auer rods in hypergranular promyelocytes (faggot cells) are typical of APL.',
      'APL is defined by t(15;17), the PML-RARA fusion.',
      'Bleeding in APL comes from DIC, so check fibrinogen and start ATRA immediately.',
    ],
    n: {
      't(9;22)': ['t(9;22) makes BCR-ABL in CML (and some ALL), not APL.', 'CML: huge spleen, high WBC with basophilia and a low LAP score.'],
      't(8;14)': ['t(8;14) activates MYC in Burkitt lymphoma.', 'Starry-sky lymphoma with a jaw or abdominal mass.'],
      't(14;18)': ['t(14;18) overexpresses BCL2 in follicular lymphoma.', 'Indolent waxing and waning nodes in an adult.'],
    },
  },
  uwc_ho011: {
    hy: [
      'Auer rods are fused primary (azurophilic) granules, rich in myeloperoxidase.',
      'MPO positivity proves myeloid lineage, separating AML from ALL.',
      'TdT marks lymphoblasts; MPO-negative, TdT-positive blasts mean ALL.',
      'AML is the most common acute leukemia of adults.',
    ],
    n: {
      'TdT': ['TdT is a lymphoblast marker, negative in myeloblasts.', 'Acute lymphoblastic leukemia in a child.'],
      'Tartrate-resistant acid phosphatase': ['TRAP stains hairy cells, not myeloblasts.', 'Hairy cell leukemia with a dry tap and massive splenomegaly.'],
      'Major basic protein': ['Major basic protein is in eosinophil granules.', 'Eosinophils attacking helminths or causing tissue damage in asthma.'],
    },
  },
  uwc_ho012: {
    hy: [
      'CML shows myeloid cells at every stage, with a myelocyte peak, basophilia and eosinophilia.',
      'The LAP score is low in CML because the neutrophils are clonal and functionally abnormal.',
      'A leukemoid reaction has a HIGH LAP score, toxic granulation and Döhle bodies.',
      'CML carries t(9;22) BCR-ABL and responds to imatinib.',
    ],
    n: {
      'Leukemoid reaction to sinusitis': ['A leukemoid reaction has a high LAP score and no basophilia.', 'Very high neutrophils with a left shift, high LAP and Döhle bodies during a severe infection.'],
      'Acute myeloid leukemia': ['AML has many blasts (20% or more); here blasts are only 1%.', 'Marrow or blood with 20% or more myeloblasts, often with Auer rods.'],
      'Chronic lymphocytic leukemia': ['CLL is a lymphocytosis of small mature B cells, not myeloid cells.', 'Older adult with lymphocytosis, smudge cells and CD5+ CD20+ B cells.'],
    },
  },
  uwc_ho013: {
    hy: [
      'Blasts with Auer rods mean acute myeloid leukemia.',
      'AML is the most common acute leukemia of adults, with a median age near 65.',
      'Blasts crowd out normal marrow, giving anemia, thrombocytopenia and infections.',
      'Acute leukemia shows blasts; chronic leukemia shows mostly mature cells.',
    ],
    n: {
      'Acute lymphoblastic leukemia': ['ALL blasts never contain Auer rods and ALL mostly affects children.', 'A child with TdT-positive, MPO-negative lymphoblasts.'],
      'Chronic myeloid leukemia': ['CML in chronic phase shows maturing cells, not sheets of blasts with Auer rods.', 'Massive spleen, high WBC with every myeloid stage, basophilia and t(9;22).'],
      'Chronic lymphocytic leukemia': ['CLL cells are small mature lymphocytes without Auer rods.', 'Older adult with lymphocytosis and smudge cells.'],
    },
  },
  uwc_ho014: {
    hy: [
      'B-ALL is the most common childhood cancer, peaking at ages 2-5.',
      'TdT marks lymphoblasts; CD10 and CD19 mark B lineage; MPO is negative.',
      'Marrow crowding causes anemia, bleeding and infections; infiltration causes bone pain, nodes and hepatosplenomegaly.',
      'Good prognosis: t(12;21) and hyperdiploidy; poor prognosis: t(9;22) Philadelphia chromosome.',
    ],
    n: {
      'T-lymphoblastic leukemia': ['T-ALL blasts are CD3+ and CD19 negative.', 'Adolescent boy with a mediastinal (thymic) mass and CD3+ TdT+ blasts.'],
      'Acute myeloid leukemia': ['AML blasts are MPO positive and lack CD10/CD19.', 'Adult with MPO-positive blasts and Auer rods.'],
      'Burkitt lymphoma': ['Burkitt cells are mature B cells and TdT negative.', 'Rapid jaw or abdominal mass with starry-sky histology and t(8;14).'],
    },
  },
  uwc_ho015: {
    hy: [
      'Reed-Sternberg cells (owl-eye nuclei, large nucleoli) in a reactive background define classic Hodgkin lymphoma.',
      'Reed-Sternberg cells are CD15+ and CD30+ and come from germinal center B cells.',
      'Hodgkin has a bimodal age peak (20s and over 55) and often presents with B symptoms and contiguous node spread.',
      'Eosinophils are recruited by IL-5 from the Reed-Sternberg cells.',
    ],
    n: {
      'Tuberculous lymphadenitis': ['TB shows caseating granulomas, not Reed-Sternberg cells.', 'Cervical node with caseating granulomas and acid-fast bacilli in someone from an endemic area.'],
      'Diffuse large B-cell lymphoma': ['DLBCL shows sheets of large B cells, without the reactive mix and owl-eye cells.', 'Rapidly growing mass of diffuse large CD20+ B cells in an older adult.'],
      'Follicular lymphoma': ['Follicular lymphoma shows packed follicles of small cleaved cells.', 'Waxing and waning nodes in an older adult with t(14;18).'],
    },
  },
  uwc_ho016: {
    hy: [
      'Back-to-back uniform follicles of centrocytes and centroblasts effacing a node are follicular lymphoma.',
      't(14;18) joins BCL2 to the IgH enhancer, so BCL2 is overexpressed.',
      'BCL2 blocks the mitochondrial pathway of apoptosis, so cells accumulate rather than divide fast.',
      'Reactive follicles are BCL2 negative, which helps tell them from lymphoma.',
    ],
    n: {
      'MYC overexpression': ['MYC defines Burkitt lymphoma, with a diffuse starry-sky pattern, not follicles.', 'Starry-sky lymphoma with t(8;14).'],
      'BCR-ABL fusion': ['BCR-ABL is the CML (and Ph+ ALL) lesion, not a lymphoma of follicles.', 'CML with t(9;22).'],
      'Cyclin D1 overexpression': ['Cyclin D1 marks mantle cell lymphoma, which is CD5+ and not follicular.', 'Older man with lymphadenopathy, CD5+ CD23− B cells and t(11;14).'],
    },
  },
  uwc_ho017: {
    hy: [
      'Rituximab is a monoclonal antibody against CD20, found on mature B cells.',
      'It kills B cells by complement activation, antibody-dependent cell cytotoxicity and apoptosis.',
      'Added to CHOP it makes R-CHOP, standard for diffuse large B-cell lymphoma.',
      'Risks include infusion reactions, hepatitis B reactivation and PML (JC virus).',
    ],
    n: {
      'Imatinib': ['Imatinib blocks BCR-ABL, not CD20.', 'CML with t(9;22), or GIST with c-KIT mutation.'],
      'Trastuzumab': ['Trastuzumab targets HER2 on breast or gastric cancer cells.', 'HER2-overexpressing breast cancer.'],
      'Infliximab': ['Infliximab blocks TNF-alpha in inflammatory disease, not lymphoma.', 'Crohn disease, ulcerative colitis or rheumatoid arthritis.'],
    },
  },
  uwc_ho018: {
    hy: [
      'Endemic Burkitt lymphoma affects the jaw of children and young adults in equatorial Africa and is EBV linked.',
      't(8;14) places MYC beside the IgH promoter, so MYC is always on.',
      'The tumor has a very high mitotic rate; tingible body macrophages create the starry-sky pattern.',
      'Burkitt responds to intensive chemotherapy but carries a high risk of tumor lysis syndrome.',
    ],
    n: {
      'BCL2 overexpression': ['BCL2 overexpression gives a slow follicular lymphoma, not a starry-sky tumor.', 'Follicular lymphoma with t(14;18).'],
      'BCR-ABL fusion': ['BCR-ABL drives CML, not a lymphoma of the jaw.', 'CML with t(9;22).'],
      'Cyclin D1 overexpression': ['Cyclin D1 marks mantle cell lymphoma, t(11;14).', 'Older man with CD5+ B-cell lymphoma.'],
    },
  },
  uwc_ho019: {
    hy: [
      'Burkitt lymphoma is strongly linked to EBV, especially the endemic African form.',
      'EBV enters B cells through CD21 and drives them to proliferate.',
      'Weak T-cell control (HIV, malaria) lets infected B cells divide and acquire t(8;14).',
      'Sporadic and HIV-associated Burkitt often present as abdominal masses (ileocecal region).',
    ],
    n: {
      'Human herpesvirus 8': ['HHV-8 causes Kaposi sarcoma and primary effusion lymphoma, not Burkitt.', 'Purple skin plaques in an HIV patient, or a lymphoma in a body cavity effusion.'],
      'Helicobacter pylori': ['H. pylori causes gastric MALT lymphoma, not small-bowel Burkitt.', 'Low-grade gastric lymphoma that regresses with H. pylori eradication.'],
      'HTLV-1': ['HTLV-1 causes adult T-cell leukemia/lymphoma.', 'Japanese or Caribbean adult with lytic bone lesions, hypercalcemia and flower-shaped CD4+ T cells.'],
    },
  },
  uwc_ho020: {
    hy: [
      'EBV lies latent in B cells and is kept in check by cytotoxic T cells.',
      'Advanced HIV removes that control, raising lymphoma risk many times.',
      'HIV-associated lymphomas include DLBCL, Burkitt, primary CNS lymphoma and primary effusion lymphoma.',
      'Primary CNS lymphoma in AIDS is EBV driven and occurs at very low CD4 counts.',
    ],
    n: {
      'Cigarette smoking': ['Smoking is not a major cause of EBV-positive lymphoma.', 'Risk factor for lung, bladder, head and neck or pancreatic cancer.'],
      'Radiation exposure': ['Radiation mainly raises leukemia and solid tumor risk, and would not explain an EBV-positive lymphoma.', 'Leukemia (AML, CML) or thyroid cancer after radiation exposure.'],
      'NSAID use': ['NSAIDs do not cause lymphoma.', 'Peptic ulcer disease or analgesic nephropathy.'],
    },
  },
  uwc_ho021: {
    hy: [
      'Clonality is the key to telling lymphoma from a reactive node.',
      'All cells of a lymphoma share one immunoglobulin or T-cell receptor gene rearrangement (monoclonal).',
      'Reactive nodes are polyclonal, with many different rearrangements.',
      'Light chain restriction (all kappa or all lambda) shows B-cell clonality.',
    ],
    n: {
      'Many mitotic figures': ['Mitoses are common in reactive germinal centers too.', 'Grading how aggressive a tumor already known to be malignant is.'],
      'Pleomorphic lymphocytes': ['Reactive nodes can contain lymphocytes of many shapes.', 'Supportive (not proof) in an already proven high-grade lymphoma.'],
      'Irregular lymphocyte nuclei': ['Irregular nuclei are seen in reactive and malignant nodes alike.', 'Describing centrocytes (cleaved cells) in follicular lymphoma, once clonality is shown.'],
    },
  },
  uwc_ho022: {
    hy: [
      'MYC is a nuclear transcription factor.',
      'It switches on genes for growth, glycolysis, ribosome biogenesis and cell cycle entry.',
      'In Burkitt lymphoma, t(8;14) places MYC under the IgH enhancer.',
      'Near 100% Ki-67 shows almost every cell is dividing.',
    ],
    n: {
      'Apoptosis inhibition': ['Blocked apoptosis is the BCL2 effect of t(14;18), not MYC.', 'Follicular lymphoma.'],
      'Tyrosine kinase activation': ['Constitutive tyrosine kinase activity is the BCR-ABL effect of CML.', 'CML with t(9;22).'],
      'G1 to S transition': ['Direct G1/S drive is the cyclin D1 effect of t(11;14).', 'Mantle cell lymphoma.'],
    },
  },
  uwc_ho023: {
    hy: [
      'The Monospot detects heterophile antibodies that agglutinate horse or sheep red cells in EBV mononucleosis.',
      'EBV is linked to nasopharyngeal carcinoma, Burkitt lymphoma, Hodgkin lymphoma and post-transplant lymphoma.',
      'Nasopharyngeal carcinoma is common in southern China and North Africa.',
      'Avoid contact sports for about 3-4 weeks in mono because of splenic rupture risk.',
    ],
    n: {
      'Kaposi sarcoma': ['Kaposi sarcoma is caused by HHV-8, not EBV.', 'Purple skin or mucosal plaques in an HIV patient or older Mediterranean man.'],
      'Cervical carcinoma': ['Cervical cancer is caused by HPV 16/18.', 'Postcoital bleeding with an abnormal Pap and high-risk HPV.'],
      'Hepatocellular carcinoma': ['HCC is linked to HBV and HCV, not EBV.', 'Cirrhosis with a rising AFP and a liver mass.'],
    },
  },
  uwc_ho024: {
    hy: [
      'BCL2 is an anti-apoptotic protein on the outer mitochondrial membrane.',
      'It blocks BAX and BAK from forming pores that release cytochrome c.',
      'Released cytochrome c forms the apoptosome and activates caspase 9, then caspase 3.',
      'Venetoclax inhibits BCL2 and is used in CLL and AML.',
    ],
    n: {
      'Caspase synthesis': ['BCL2 blocks caspase activation upstream; caspases are already made as inactive procaspases.', 'A question about the effector enzymes of apoptosis themselves.'],
      'MYC transcription': ['BCL2 does not regulate MYC.', 'Burkitt lymphoma, where t(8;14) drives MYC transcription.'],
      'Telomere shortening': ['Telomeres are maintained by telomerase, not BCL2.', 'Cellular aging, or cancers that reactivate telomerase.'],
    },
  },
  uwc_ho025: {
    hy: [
      'T-ALL typically affects adolescent boys and presents with a mediastinal (thymic) mass.',
      'The mass can compress the airway and superior vena cava.',
      'TdT marks immature lymphoblasts; CD3 (and CD7) mark T lineage.',
      'Large tumor burden means a high tumor lysis risk once chemotherapy starts.',
    ],
    n: {
      'CD10, CD19 and TdT': ['That is the B-ALL profile, which rarely gives a mediastinal mass.', 'A young child with pancytopenia and B-lymphoblasts in the marrow.'],
      'CD15 and CD30': ['CD15 and CD30 mark Reed-Sternberg cells of Hodgkin lymphoma.', 'Young adult with a mediastinal mass and Reed-Sternberg cells (nodular sclerosis Hodgkin).'],
      'CD33 and myeloperoxidase': ['These are myeloid markers of AML.', 'Adult AML with Auer rods.'],
    },
  },
  uwc_ho026: {
    hy: [
      'Owl-eye binucleated cells with large nucleoli are Reed-Sternberg cells.',
      'Reed-Sternberg cells come from germinal center B cells, so Hodgkin is a lymphoid neoplasm.',
      'The tumor is mostly a reactive background; the malignant cells are few.',
      'Classic Hodgkin is CD15+ CD30+ and often EBV associated in mixed cellularity type.',
    ],
    n: {
      'Myeloid precursors': ['Reed-Sternberg cells are B-cell derived, not myeloid.', 'AML or myeloproliferative disease.'],
      'Respiratory epithelium': ['Smoking is a distractor; the cells are lymphoid.', 'Lung carcinoma in a smoker with a hilar mass.'],
      'Thyroid gland': ['The neck swelling is a node, not thyroid.', 'Papillary thyroid cancer with Orphan Annie nuclei and psammoma bodies.'],
    },
  },
  uwc_ho027: {
    hy: [
      't(14;18) joins BCL2 (chr 18) to the IgH locus (chr 14).',
      'BCL2 overproduction blocks the intrinsic pathway of apoptosis.',
      'Follicular lymphoma grows slowly, so nodes wax and wane over years.',
      'About a third transform to diffuse large B-cell lymphoma.',
    ],
    n: {
      'MYC overexpression': ['MYC is the t(8;14) Burkitt lesion.', 'Rapid starry-sky lymphoma.'],
      'Cyclin D1 overexpression': ['Cyclin D1 is overexpressed by t(11;14) in mantle cell lymphoma.', 'CD5+ B-cell lymphoma in an older man.'],
      'BCR-ABL fusion': ['BCR-ABL is t(9;22) in CML.', 'CML with a huge spleen and basophilia.'],
    },
  },
  uwc_ho028: {
    hy: [
      'Promyelocytes packed with needle-like Auer rods are APL.',
      'APL granules release tissue factor and annexin II, causing DIC and fibrinolysis.',
      'Look for oozing from IV sites, low fibrinogen, high D-dimer and prolonged PT/aPTT.',
      'Start ATRA right away when APL is suspected, even before genetic confirmation.',
    ],
    n: {
      't(9;22)': ['t(9;22) is CML, which does not usually cause DIC at diagnosis.', 'CML in chronic phase.'],
      't(8;14)': ['t(8;14) is Burkitt lymphoma.', 'Starry-sky jaw or abdominal mass.'],
      't(14;18)': ['t(14;18) is follicular lymphoma.', 'Indolent waxing and waning nodes.'],
    },
  },
  uwc_ho029: {
    hy: [
      'Multiple myeloma: CRAB features (hyperCalcemia, Renal failure, Anemia, Bone lesions).',
      'One plasma cell clone makes one immunoglobulin, giving a sharp M spike on SPEP.',
      'Diagnosis requires 10% or more clonal plasma cells in the marrow plus end-organ damage.',
      'Back pain from lytic lesions and pathologic fractures is common.',
    ],
    n: {
      'Chronic lymphocytic leukemia': ['CLL causes lymphocytosis and often low (not high) gamma globulins.', 'Older adult with lymphocytosis, smudge cells and CD5+ B cells.'],
      'Iron deficiency': ['Iron deficiency gives a microcytic anemia and no M spike.', 'Microcytic anemia with low ferritin from blood loss.'],
      'Aplastic anemia': ['Aplastic anemia gives pancytopenia with an empty marrow, not a paraprotein.', 'Pancytopenia after a drug, virus or toxin with a fatty marrow.'],
    },
  },
  uwc_ho030: {
    hy: [
      'Rouleaux are red cells stacked like coins.',
      'Red cells normally repel each other through their negative surface charge (zeta potential).',
      'Positively charged paraproteins neutralize that charge so cells stack.',
      'Rouleaux raise the ESR and point to multiple myeloma or Waldenström macroglobulinemia.',
    ],
    n: {
      'Cold agglutinins': ['Cold agglutinins cause irregular clumps, not orderly stacks.', 'Mycoplasma infection or CLL with clumping that disappears on warming.'],
      'Mechanical red cell injury': ['Mechanical injury makes schistocytes, not rouleaux.', 'Prosthetic valve, TTP, HUS or DIC with fragmented cells.'],
      'Vitamin B12 deficiency': ['B12 deficiency gives macro-ovalocytes and hypersegmented neutrophils.', 'Macrocytic anemia with neuropathy.'],
    },
  },
  uwc_ho031: {
    hy: [
      'EBV infects B cells through CD21 (the CR2 complement receptor).',
      'Most atypical lymphocytes in mono are reactive CD8+ cytotoxic T cells (Downey cells).',
      'Their cytoplasm molds around red cells, giving a scalloped edge.',
      'Mono causes fever, pharyngitis, posterior cervical nodes and splenomegaly; ampicillin can trigger a rash.',
    ],
    n: {
      'CD21+ B cells': ['Infected B cells are under 5% of circulating atypical cells.', 'A question about which cells EBV infects and uses as a receptor.'],
      'CD4+ helper T cells': ['Helper T cells do not make up the expanded atypical population.', 'HIV infection, which depletes CD4+ cells.'],
      'NK cells': ['NK cells help, but the atypical cells are mostly CD8 T cells.', 'Early innate defense against virus-infected cells lacking MHC I.'],
    },
  },
  uwc_ho032: {
    hy: [
      'EML4-ALK is a fusion protein with constitutive tyrosine kinase activity.',
      'CML works the same way: BCR-ABL is a constitutively active tyrosine kinase.',
      'Both are treated with kinase inhibitors: crizotinib (ALK) and imatinib (BCR-ABL).',
      'ALK-positive lung cancer is typical in young never-smokers with adenocarcinoma.',
    ],
    n: {
      'Burkitt lymphoma': ['Burkitt involves MYC, a transcription factor, not a kinase.', 'Disease driven by transcription factor activation (t(8;14)).'],
      'Follicular lymphoma': ['Follicular lymphoma involves BCL2, an apoptosis blocker.', 'Disease driven by failed apoptosis (t(14;18)).'],
      'Mantle cell lymphoma': ['Mantle cell involves cyclin D1, a cell-cycle protein.', 'Disease driven by cyclin D1 and G1/S progression (t(11;14)).'],
    },
  },
  uwc_ho033: {
    hy: [
      'JAK2 V617F is shared by polycythemia vera, essential thrombocythemia and primary myelofibrosis.',
      'In myelofibrosis, megakaryocytes release PDGF and TGF-beta, which scar the marrow.',
      'Hematopoiesis moves to the spleen and liver, causing massive splenomegaly.',
      'The smear shows teardrop cells and a leukoerythroblastic picture; aspiration is a dry tap.',
    ],
    n: {
      'Chronic myeloid leukemia': ['CML is driven by BCR-ABL, not a JAK2 mutation.', 'Massive spleen with very high WBC, basophilia and t(9;22).'],
      'Polycythemia vera': ['PV raises the hematocrit; weight loss, cytopenias and a huge spleen suggest fibrosis.', 'JAK2-positive patient with high hemoglobin, itching after a hot shower and plethora.'],
      'Hairy cell leukemia': ['Hairy cell is a B-cell disease with BRAF V600E, not JAK2.', 'Pancytopenia, huge spleen, dry tap and TRAP-positive hairy cells.'],
    },
  },
  uwc_ho034: {
    hy: [
      'A leukemoid reaction is a very high, reactive neutrophil count with a left shift.',
      'Döhle bodies are pale blue patches of rough ER in activated neutrophils.',
      'Toxic granulation and cytoplasmic vacuoles often accompany them.',
      'The LAP score is high in leukemoid reactions and low in CML.',
    ],
    n: {
      'Auer rods': ['Auer rods mean AML, not infection.', 'Acute myeloid leukemia with myeloblasts.'],
      'Hypersegmented neutrophils': ['These mean B12 or folate deficiency.', 'Megaloblastic anemia.'],
      'Smudge cells': ['Smudge cells are fragile CLL lymphocytes.', 'Older adult with a lymphocytosis from CLL.'],
    },
  },
  uwc_ho035: {
    hy: [
      'Bortezomib is a proteasome inhibitor used in multiple myeloma.',
      'Myeloma cells make huge amounts of immunoglobulin and depend on the proteasome to clear misfolded protein.',
      'Blocking the proteasome causes ER stress, the unfolded protein response and apoptosis.',
      'Bortezomib side effects include peripheral neuropathy and herpes zoster reactivation.',
    ],
    n: {
      'Improved differentiation': ['Differentiation therapy is ATRA in APL, not proteasome inhibition.', 'APL treated with all-trans retinoic acid.'],
      'Stronger cytotoxic T-cell response': ['That is the effect of checkpoint inhibitors.', 'Melanoma or lung cancer treated with anti-PD-1 or anti-CTLA-4.'],
      'Less DNA methylation': ['Hypomethylating agents (azacitidine) do this.', 'Myelodysplastic syndrome treated with azacitidine or decitabine.'],
    },
  },
  uwc_ho036: {
    hy: [
      'Hairy cell leukemia: middle-aged man, pancytopenia, massive splenomegaly and no lymphadenopathy.',
      'Marrow fibrosis causes a dry tap.',
      'Cells have hair-like projections and are TRAP positive, CD11c+, CD103+ and BRAF V600E mutant.',
      'Treat with purine analogs such as cladribine.',
    ],
    n: {
      'Blasts with Auer rods': ['Auer rods mean AML, which does not usually cause massive splenomegaly and a dry tap.', 'Acute leukemia with myeloblasts.'],
      'Smudge cells': ['Smudge cells mean CLL, usually with lymphadenopathy and lymphocytosis.', 'CLL with high lymphocyte count.'],
      'Ring sideroblasts': ['Ring sideroblasts mean sideroblastic anemia or MDS.', 'Anemia with iron-loaded mitochondria, eg MDS with ring sideroblasts or isoniazid.'],
    },
  },
  uwc_ho037: {
    hy: [
      'Primary myelofibrosis shows a dry tap and marrow fibrosis with clusters of atypical megakaryocytes.',
      'Megakaryocytes secrete PDGF and TGF-beta, stimulating fibroblasts.',
      'Teardrop cells form as red cells squeeze out of the scarred marrow.',
      'Extramedullary hematopoiesis in the spleen and liver causes massive organomegaly.',
    ],
    n: {
      'Fat with very few cells': ['An empty fatty marrow is aplastic anemia, without a big spleen or teardrops.', 'Pancytopenia after a drug or virus with a hypocellular marrow.'],
      'Sheets of plasma cells': ['That is multiple myeloma, with an M spike and lytic lesions.', 'Myeloma with CRAB features.'],
      'Marrow packed with blasts': ['That is acute leukemia, which gives an aspirate full of blasts.', 'AML or ALL.'],
    },
  },
  uwc_ho038: {
    hy: [
      'CAR T cells combine an antibody-like binding domain with T-cell signaling domains.',
      'CD19 is on all B cells, so anti-CD19 CAR T cells destroy normal B cells too (B-cell aplasia).',
      'This causes long-term hypogammaglobulinemia, managed with IVIG.',
      'Acute toxicities include cytokine release syndrome and neurotoxicity.',
    ],
    n: {
      'Graft-versus-host disease': ['CAR T cells are the patient’s own cells, so GVHD is not expected.', 'Allogeneic stem cell transplant with donor T cells attacking skin, gut and liver.'],
      'Prolonged myelosuppression': ['CAR T cells are not a myelotoxic drug.', 'High-dose cytotoxic chemotherapy or conditioning before transplant.'],
      'Myelofibrosis': ['CAR T therapy does not scar the marrow.', 'JAK2-mutant myeloproliferative neoplasm.'],
    },
  },
  uwc_ho039: {
    hy: [
      'The urine dipstick detects albumin and misses free light chains.',
      'A negative dipstick with a high 24-hour protein suggests light chains (Bence Jones protein).',
      'Light chains (kappa or lambda) are small enough to be filtered and damage tubules (cast nephropathy).',
      'Urine protein electrophoresis with immunofixation identifies them.',
    ],
    n: {
      'Albumin': ['Albumin would turn the dipstick positive.', 'Nephrotic syndrome with a strongly positive dipstick.'],
      'Intact IgG': ['Intact IgG is too large to pass the glomerulus normally.', 'Serum electrophoresis in IgG myeloma.'],
      'Gamma heavy chains': ['Free heavy chains are rarely produced and not filtered as Bence Jones protein.', 'Rare heavy chain disease.'],
    },
  },
  uwc_ho040: {
    hy: [
      'Myeloma cells release RANKL, IL-6 and MIP-1 alpha, activating osteoclasts.',
      'They also release DKK1, which suppresses osteoblasts.',
      'So lesions are purely lytic ("punched out") and bone scans are often negative.',
      'Use skeletal survey, CT or MRI rather than bone scan; bisphosphonates reduce events.',
    ],
    n: {
      'High PTH secretion': ['PTH is suppressed by the hypercalcemia in myeloma.', 'Primary hyperparathyroidism with high calcium and high PTH.'],
      'High calcitriol production': ['Excess calcitriol is a lymphoma or granuloma mechanism.', 'Hodgkin lymphoma or sarcoidosis with hypercalcemia.'],
      'PTHrP from the tumor': ['PTHrP is the mechanism of squamous cell and renal carcinomas.', 'Squamous cell lung cancer with hypercalcemia.'],
    },
  },
  uwc_ho041: {
    hy: [
      'In myelofibrosis the spleen becomes the main site of blood production.',
      'Red pulp fills with islands of erythroid, myeloid and megakaryocytic precursors.',
      'Spleen enlargement can be massive and cause early satiety and infarcts.',
      'Ruxolitinib (JAK inhibitor) shrinks the spleen and eases symptoms.',
    ],
    n: {
      'Noncaseating granulomas': ['Granulomas mean sarcoidosis, not myelofibrosis.', 'Sarcoidosis with hilar nodes and splenic granulomas.'],
      'Gaucher cells': ['Gaucher cells are glucocerebroside-laden macrophages.', 'Child or Ashkenazi adult with glucocerebrosidase deficiency, crumpled tissue-paper cells.'],
      'Hemosiderin-laden nodules': ['Gamna-Gandy bodies form with portal hypertension or sickle cell, not myelofibrosis.', 'Congestive splenomegaly from portal hypertension.'],
    },
  },
  uwc_ho042: {
    hy: [
      'TdT+ CD3+ blasts that are CD19 negative and MPO negative are T-lymphoblasts.',
      'T-ALL classically presents in adolescent males with a thymic (mediastinal) mass.',
      'The mass may cause superior vena cava syndrome or airway compression.',
      'Mediastinal masses in this age group: T-ALL/lymphoblastic lymphoma, Hodgkin, germ cell tumors.',
    ],
    n: {
      'B-lymphoblastic leukemia': ['B-ALL is CD19 positive and CD3 negative.', 'Young child with CD10+ CD19+ TdT+ blasts.'],
      'Acute myeloid leukemia': ['AML is MPO positive.', 'Adult with MPO-positive myeloblasts.'],
      'Hodgkin lymphoma': ['Hodgkin does not produce circulating blasts.', 'Young adult with a mediastinal mass and Reed-Sternberg cells.'],
    },
  },
  uwc_ho043: {
    hy: [
      'FISH uses fluorescent probes for a specific chromosome or gene region.',
      'It counts chromosome copies (trisomy) in interphase nuclei without growing the cells.',
      'FISH also detects translocations and deletions such as 17p or 13q in CLL.',
      'Karyotyping also sees whole-chromosome changes but needs dividing cells.',
    ],
    n: {
      'Flow cytometry': ['Flow measures surface proteins, not chromosome number.', 'Identifying cell lineage, such as CD5+ CD23+ B cells in CLL.'],
      'Gene sequencing': ['Sequencing finds base changes, not an extra copy of a whole chromosome.', 'Detecting point mutations such as TP53 or IGHV mutation status.'],
      'Northern blot': ['Northern blot measures RNA expression.', 'Measuring the amount of a specific mRNA.'],
    },
  },
  uwc_ho044: {
    hy: [
      'Myeloma clones make one useless paraprotein and suppress normal plasma cells.',
      'Functional polyclonal immunoglobulin falls (immunoparesis).',
      'So patients get infections with encapsulated bacteria (pneumococcus, H. influenzae).',
      'Infection is the leading cause of death in myeloma.',
    ],
    n: {
      'Defective neutrophil adhesion': ['That is leukocyte adhesion deficiency, from infancy.', 'Delayed umbilical cord separation and no pus formation (CD18 defect).'],
      'No superoxide burst': ['That is chronic granulomatous disease, from childhood.', 'Catalase-positive infections with an abnormal DHR test.'],
      'Low T-cell count': ['Myeloma does not usually deplete T cells.', 'HIV, DiGeorge or SCID with opportunistic infections.'],
    },
  },
  uwc_ho045: {
    hy: [
      'Infection triggers IL-1, TNF, G-CSF and GM-CSF release.',
      'These release the marrow storage pool of neutrophils and bands into the blood.',
      'Demargination (eg from steroids or stress) also raises the count, but without many bands.',
      'C. difficile colitis can cause very high WBC counts.',
    ],
    n: {
      'Clonal myeloid proliferation': ['Her count was normal weeks ago and there is a clear infection.', 'CML with persistent leukocytosis, basophilia and BCR-ABL.'],
      'Demargination alone': ['Demargination does not produce bands and immature forms.', 'Leukocytosis right after glucocorticoids or epinephrine, without a left shift.'],
      'Failed neutrophil exit into tissue': ['That describes leukocyte adhesion deficiency.', 'Child with neutrophilia, no pus and delayed cord separation.'],
    },
  },
  uwc_ho046: {
    hy: [
      'CLL is the most common leukemia in adults in Western countries.',
      'It is a clonal expansion of small mature B cells (CD20+, CD5+, CD23+).',
      'Smudge cells are typical on the smear.',
      'Complications include autoimmune hemolytic anemia, hypogammaglobulinemia and Richter transformation.',
    ],
    n: {
      'Adult T-cell leukemia': ['ATL is CD4+ T cells, not CD20+ B cells.', 'HTLV-1 carrier with flower cells, hypercalcemia and skin lesions.'],
      'Chronic myeloid leukemia': ['CML expands myeloid cells, not B lymphocytes.', 'Neutrophilia with basophilia and t(9;22).'],
      'Aplastic anemia': ['Aplastic anemia gives pancytopenia, not lymphocytosis.', 'Empty fatty marrow after a drug or virus.'],
    },
  },
  uwc_ho047: {
    hy: [
      'Venetoclax binds BCL-2 directly and frees BAX and BAK.',
      'They form mitochondrial pores, cytochrome c is released and caspases activate.',
      'CLL cells depend heavily on BCL-2, so they die quickly.',
      'The main early risk is tumor lysis syndrome, so the dose is ramped up slowly.',
    ],
    n: {
      'Build-up of ubiquitinated proteins': ['That is proteasome inhibition (bortezomib).', 'Multiple myeloma treated with bortezomib.'],
      'Antibody-dependent cell killing': ['That is how anti-CD20 antibodies work.', 'CLL or lymphoma treated with rituximab or obinutuzumab.'],
      'S-phase arrest': ['That is the effect of antimetabolites.', 'Treatment with methotrexate, 5-FU or cytarabine.'],
    },
  },
  uwc_ho048: {
    hy: [
      'Supraclavicular nodes are the most concerning site for malignancy at any age.',
      'Right supraclavicular nodes drain the mediastinum and lungs.',
      'Left supraclavicular (Virchow) nodes drain the abdomen via the thoracic duct.',
      'Small anterior cervical nodes after a URI in a child are usually reactive.',
    ],
    n: {
      'Anterior cervical': ['Anterior cervical nodes usually react to throat and upper respiratory infections.', 'A tender node after strep pharyngitis or a cold.'],
      'Posterior cervical': ['Posterior nodes often enlarge with viral infections such as mono.', 'EBV mononucleosis or scalp infection.'],
      'Submandibular': ['Submandibular nodes drain the mouth and teeth and are usually reactive.', 'Dental abscess or oral infection.'],
    },
  },
  uwc_ho049: {
    hy: [
      'Therapy-related myelodysplastic syndrome follows alkylating agents (5-7 years) or topoisomerase II inhibitors.',
      'MDS is clonal ineffective hematopoiesis with dysplasia in one or more lineages.',
      'Oval macrocytes and pseudo-Pelger (hyposegmented) neutrophils are typical.',
      'MDS can progress to AML; 20% or more blasts defines the switch.',
    ],
    n: {
      'Fatty, empty marrow': ['That is aplastic anemia, with no dysplasia.', 'Pancytopenia after a drug or virus with normal-looking cells.'],
      'Collagen replacing the marrow': ['That is myelofibrosis, with teardrops and a big spleen.', 'JAK2-mutant myelofibrosis.'],
      'Sheets of plasma cells': ['That is multiple myeloma.', 'Bone pain, M spike and hypercalcemia.'],
    },
  },
  uwc_ho050: {
    hy: [
      'Cyclic neutropenia recurs about every 21 days, from an ELANE (neutrophil elastase) mutation.',
      'Mutant elastase misfolds and triggers apoptosis of myeloid precursors.',
      'Each nadir brings mouth ulcers, fever and infections.',
      'G-CSF reduces the depth and length of the nadirs.',
    ],
    n: {
      'Myeloblasts with nucleoli': ['Many blasts would mean acute leukemia, not a cyclic pattern.', 'AML with 20% or more blasts.'],
      'Megaloblastic precursors': ['Megaloblastic changes mean B12 or folate deficiency.', 'Macrocytic anemia with hypersegmented neutrophils.'],
      'Fat replacing blood cells': ['Fatty marrow is aplastic anemia, which does not cycle.', 'Persistent pancytopenia with an empty marrow.'],
    },
  },
  uwc_ho051: {
    hy: [
      'Neuroblastoma is the most common extracranial solid tumor of young children.',
      'It arises from neural crest cells of the adrenal medulla or sympathetic chain.',
      'It crosses the midline, raises urine VMA and HVA and may cause hypertension.',
      'MYCN amplification is a poor prognostic sign; opsoclonus-myoclonus is a paraneoplastic clue.',
    ],
    n: {
      'Wilms tumor': ['Wilms is a renal mass that usually does not cross the midline.', 'Child with a flank mass that stays on one side, hematuria and WT1 mutation.'],
      'Hepatoblastoma': ['Hepatoblastoma arises in the liver with a high AFP.', 'Infant with a right upper quadrant liver mass and very high AFP.'],
      'Burkitt lymphoma': ['Burkitt grows in days and does not cause hypertension.', 'Child with a rapidly growing abdominal mass and starry-sky histology.'],
    },
  },
  uwc_ho052: {
    hy: [
      'Neutropenic fever is a temperature of 38.3 C once, or 38.0 C sustained, with an ANC below 500.',
      'Empiric therapy depends on the neutrophil count and risk features.',
      'High-risk neutropenic fever: IV antipseudomonal beta-lactam (cefepime, piperacillin-tazobactam, meropenem).',
      'Add vancomycin only for specific indications such as catheter infection, MRSA or instability.',
    ],
    n: {
      'Fluoroquinolones': ['Oral fluoroquinolones suit only confirmed low-risk neutropenic fever.', 'Low-risk patient (MASCC high score) with neutropenia, managed as an outpatient with ciprofloxacin plus amoxicillin-clavulanate.'],
      'Third-generation cephalosporins': ['Most lack reliable Pseudomonas cover for neutropenic fever.', 'Community-acquired meningitis or pneumonia in a patient with normal neutrophils.'],
      'Vancomycin alone': ['Vancomycin misses gram-negative organisms, which cause the deadliest neutropenic infections.', 'Suspected MRSA infection with normal immunity.'],
    },
  },
  uwc_ho053: {
    hy: [
      'Desmopressin (a V2 agonist) releases von Willebrand factor and factor VIII from Weibel-Palade bodies.',
      'It works in type 1 von Willebrand disease and mild hemophilia A.',
      'Autosomal dominant mucosal bleeding in father and grandmother points to von Willebrand disease.',
      'Side effects include hyponatremia and tachyphylaxis with repeated doses.',
    ],
    n: {
      'Vasoconstriction': ['Desmopressin has little V1 (pressor) effect.', 'Vasopressin infusion for variceal bleeding or vasodilatory shock.'],
      'Blocking fibrinolysis': ['That is tranexamic acid or aminocaproic acid.', 'Adding tranexamic acid for dental bleeding or heavy periods.'],
      'More liver factor synthesis': ['That is vitamin K.', 'Bleeding from warfarin or vitamin K deficiency.'],
    },
  },
  uwc_ho054: {
    hy: [
      'Carbamazepine can cause aplastic anemia and agranulocytosis.',
      'Drug-induced marrow failure gives pancytopenia with normal-looking cells.',
      'Other culprits: chloramphenicol, sulfonamides, NSAIDs, antithyroid drugs and benzene.',
      'Stop the drug; severe aplastic anemia needs immunosuppression or a stem cell transplant.',
    ],
    n: {
      'Autoantibodies against stem cells': ['Immune aplasia is possible, but the drug history makes drug toxicity the best answer.', 'Idiopathic aplastic anemia with no drug exposure, treated with ATG and cyclosporine.'],
      'Leukemic infiltration': ['Leukemia shows blasts and often nodes or organomegaly.', 'Child with pancytopenia, blasts on smear and hepatosplenomegaly.'],
      'Vitamin deficiency': ['B12 or folate deficiency gives macrocytes and hypersegmented neutrophils.', 'Malnourished patient with megaloblastic pancytopenia.'],
    },
  },
  uwc_ho055: {
    hy: [
      'Foreign DNA inside tumor nuclei means an integrating DNA virus: hepatitis B.',
      'HBV-related HCC can arise without cirrhosis.',
      'Paraneoplastic hypercoagulability helps explain a fatal pulmonary embolus.',
      'HBV vaccination is the most effective way to prevent hepatocellular carcinoma worldwide.',
    ],
    n: {
      'Hepatitis C virus': ['HCV is an RNA virus that never integrates into host DNA.', 'HCC on cirrhosis in a patient with chronic HCV.'],
      'Epstein-Barr virus': ['EBV does not cause liver cancer.', 'Nasopharyngeal carcinoma or Burkitt lymphoma.'],
      'HHV-8': ['HHV-8 causes Kaposi sarcoma.', 'Purple vascular skin lesions in AIDS.'],
    },
  },
  uwc_ho056: {
    hy: [
      'Hemosiderin is aggregated, partly degraded ferritin.',
      'It is golden-brown on H&E and blue with Prussian blue stain.',
      'Transfusion iron loads macrophages first (Kupffer cells), then parenchymal cells.',
      'Chelation therapy (deferasirox, deferoxamine) prevents organ damage.',
    ],
    n: {
      'Glycolipid': ['Glycolipids build up in lysosomal storage disease (eg Gaucher), not from transfusions.', 'Gaucher disease with crinkled tissue-paper macrophages.'],
      'Bilirubin': ['Bilirubin is excreted in bile, not stored in Kupffer cells.', 'Cholestasis with bile plugs.'],
      'Lipofuscin': ['Lipofuscin is an aging pigment, Prussian blue negative.', 'Brown atrophy of the heart in old age.'],
    },
  },
  uwc_ho057: {
    hy: [
      'Ristocetin makes vWF bind platelet GP Ib; no agglutination means vWF or GP Ib is missing.',
      'If adding normal plasma fixes it, the defect is in the plasma: von Willebrand factor.',
      'If adding normal plasma does not fix it, the platelet receptor is missing: Bernard-Soulier.',
      'von Willebrand disease is the most common inherited bleeding disorder: menorrhagia, gum and nosebleeds.',
    ],
    n: {
      'GP Ib receptor': ['A platelet receptor defect would not be corrected by normal plasma.', 'Bernard-Soulier syndrome: giant platelets and ristocetin failure not corrected by plasma.'],
      'GP IIb/IIIa receptor': ['GP IIb/IIIa defects leave ristocetin agglutination normal.', 'Glanzmann thrombasthenia: no aggregation with ADP, collagen or epinephrine, normal ristocetin.'],
      'Factor VIII': ['Factor VIII deficiency does not affect ristocetin agglutination.', 'Hemophilia A in a boy with hemarthroses and a prolonged aPTT.'],
    },
  },
  uwc_ho058: {
    hy: [
      'HFE mutations (C282Y) cause hereditary hemochromatosis by lowering hepcidin.',
      'Low hepcidin lets ferroportin export too much iron from enterocytes.',
      'Iron deposits in liver, pancreas, heart, joints and skin (bronze diabetes).',
      'Cirrhosis raises the risk of hepatocellular carcinoma about 20-fold; treat with phlebotomy.',
    ],
    n: {
      'Iron deficiency anemia': ['HFE loss causes iron overload, not deficiency.', 'Chronic blood loss or poor intake.'],
      'Basal ganglia damage': ['That is copper overload in Wilson disease.', 'Wilson disease with tremor, Kayser-Fleischer rings and low ceruloplasmin.'],
      'Fat malabsorption': ['Pancreatic endocrine failure (diabetes) is more typical than exocrine loss.', 'Chronic pancreatitis or cystic fibrosis with steatorrhea.'],
    },
  },
  uwc_ho059: {
    hy: [
      'Activated protein C (APC) normally lengthens the PTT by cleaving factors Va and VIIIa.',
      'No lengthening means APC resistance, most often factor V Leiden.',
      'Factor V Leiden is the most common inherited thrombophilia in white people.',
      'Recurrent venous clots at a young age suggest an inherited cause.',
    ],
    n: {
      'Immune': ['Antiphospholipid antibodies usually prolong the baseline PTT.', 'Lupus anticoagulant: clots or miscarriages with a prolonged aPTT that does not correct on mixing.'],
      'Neoplastic': ['Cancer-related clots do not cause APC resistance.', 'Migratory thrombophlebitis in a patient with pancreatic cancer.'],
      'Nutritional': ['Vitamin deficiency does not cause APC resistance.', 'High homocysteine from B12, folate or B6 deficiency causing clots.'],
    },
  },
  uwc_ho060: {
    hy: [
      'Migratory superficial thrombophlebitis is Trousseau syndrome.',
      'It is a paraneoplastic hypercoagulable state from mucin-producing adenocarcinomas.',
      'Pancreatic cancer is the classic cause; also stomach and lung.',
      'Unexplained recurrent clots should prompt a search for occult cancer.',
    ],
    n: {
      'Celiac disease': ['Celiac does not cause migratory thrombophlebitis.', 'Iron deficiency, diarrhea and dermatitis herpetiformis.'],
      'Hyperthyroidism': ['Hyperthyroidism is not linked to migratory clots.', 'Weight loss, tremor and atrial fibrillation.'],
      'Chlamydia infection': ['Chlamydia causes genital infection, not thrombophlebitis.', 'Urethritis or cervicitis in a sexually active adult.'],
    },
  },
  uwc_ho061: {
    hy: [
      'Hemolytic disease of the fetus and newborn: maternal IgG crosses the placenta and coats fetal red cells.',
      'A positive direct Coombs test shows antibody on the infant’s cells.',
      'Severe anemia causes high-output failure and hydrops fetalis.',
      'Rh disease is prevented by anti-D immunoglobulin at 28 weeks and after delivery.',
    ],
    n: {
      'Absent alpha globin chains': ['Alpha thalassemia major causes hydrops with a NEGATIVE Coombs test.', 'Southeast Asian parents with alpha trait and Hb Barts (gamma4) hydrops.'],
      'G6PD deficiency': ['G6PD causes Coombs-negative episodic hemolysis.', 'Neonatal jaundice or hemolysis after oxidant drugs.'],
      'Sickle hemoglobin polymerizing': ['Sickling does not cause disease before birth because HbF protects.', 'Child over 6 months with pain crises and dactylitis.'],
    },
  },
  uwc_ho062: {
    hy: [
      'Warfarin blocks vitamin K epoxide reductase, lowering factors II, VII, IX and X.',
      'Life-threatening bleeding needs immediate factor replacement plus IV vitamin K.',
      'Four-factor prothrombin complex concentrate is fastest; FFP is used when PCC is unavailable.',
      'Vitamin K alone takes hours because the liver must make new factors.',
    ],
    n: {
      'Intravenous vitamin K alone': ['Vitamin K takes 12-24 hours to restore factors.', 'Raised INR with minor or no bleeding, where slower correction is fine.'],
      'Protamine': ['Protamine reverses heparin, not warfarin.', 'Bleeding on unfractionated heparin.'],
      'Cryoprecipitate': ['Cryo replaces fibrinogen and factor VIII, not the vitamin K factors.', 'DIC or massive transfusion with a low fibrinogen.'],
    },
  },
  uwc_ho063: {
    hy: [
      'Aspirin irreversibly acetylates COX-1 in platelets.',
      'Platelets have no nucleus and cannot make new enzyme, so the effect lasts their life span (7-10 days).',
      'Other NSAIDs inhibit COX reversibly, so their effect ends as the drug clears.',
      'Stop aspirin 5-7 days before high-bleeding-risk surgery when it is safe to do so.',
    ],
    n: {
      'Long-lived active metabolites': ['Aspirin is cleared quickly; the effect lasts because the enzyme is destroyed.', 'Drugs like diazepam whose active metabolites prolong their effect.'],
      'Selective COX-2 inhibition': ['Aspirin is not COX-2 selective, and COX-2 drugs hardly affect platelets.', 'Celecoxib, which spares platelets but raises cardiovascular risk.'],
      'Slow liver factor synthesis': ['That describes warfarin.', 'Why warfarin takes days to work and days to wear off.'],
    },
  },
  uwc_ho064: {
    hy: [
      'Antiphospholipid antibodies cause a false-positive RPR and a prolonged aPTT in vitro.',
      'In the body they cause venous and arterial clots.',
      'Antiphospholipid syndrome causes recurrent miscarriages from placental thrombosis.',
      'Treat pregnant patients with heparin plus low-dose aspirin.',
    ],
    n: {
      'Painful hemarthroses': ['A prolonged aPTT here reflects lupus anticoagulant, which causes clots, not bleeding.', 'Hemophilia A or B in a boy with a prolonged aPTT that corrects on mixing.'],
      'Heavy menstrual bleeding': ['Lupus anticoagulant causes clotting, not bleeding.', 'von Willebrand disease with menorrhagia since menarche.'],
      'Tabes dorsalis': ['The RPR is a false positive; the treponemal test is negative.', 'Tertiary syphilis with a positive treponemal test and loss of proprioception.'],
    },
  },
  uwc_ho065: {
    hy: [
      'Acute hemolytic transfusion reaction is usually ABO incompatibility.',
      'Preformed IgM anti-A or anti-B binds donor cells and activates complement.',
      'Intravascular hemolysis causes fever, flank pain, hypotension, hemoglobinuria and DIC.',
      'Stop the transfusion at once; give fluids to protect the kidneys.',
    ],
    n: {
      'IgE reaction to plasma proteins': ['That causes anaphylaxis with wheeze and hypotension, not hemoglobinuria.', 'IgA-deficient patient with anaphylaxis minutes into a transfusion.'],
      'Endotoxin TNF surge': ['Bacterial contamination causes fever and shock, typically from platelets, without hemoglobinuria.', 'High fever and septic shock from a contaminated platelet unit.'],
      'Immune complex deposition': ['Serum sickness occurs days later with rash and arthralgia.', 'Fever, rash and joint pain 1-2 weeks after antivenom or a chimeric antibody.'],
    },
  },
  uwc_ho066: {
    hy: [
      'Hepcidin is made by hepatocytes in response to high iron and inflammation (IL-6).',
      'Hepcidin binds ferroportin and causes it to be degraded.',
      'This blocks iron export from enterocytes and macrophages.',
      'High hepcidin causes anemia of chronic disease; low hepcidin causes hemochromatosis.',
    ],
    n: {
      'Intestinal epithelial cells': ['Enterocytes absorb iron but do not secrete hepcidin.', 'A question about where ferroportin exports dietary iron.'],
      'Renal tubular cells': ['The kidney makes erythropoietin, not hepcidin (peritubular interstitial cells).', 'Erythropoietin production in response to hypoxia.'],
      'Bone marrow macrophages': ['Macrophages store and recycle iron; they are a target of hepcidin.', 'Iron trapped in marrow macrophages in anemia of chronic disease.'],
    },
  },
  uwc_ho067: {
    hy: [
      'Clock-face plasma cells in the marrow mean multiple myeloma.',
      'Excess light chains can form AL amyloid.',
      'AL amyloid affects heart, kidneys, nerves, tongue (macroglossia) and skin (periorbital purpura).',
      'Renal involvement presents as nephrotic syndrome.',
    ],
    n: {
      'Splenic rupture': ['Myeloma does not cause massive splenomegaly.', 'EBV mononucleosis with splenomegaly and contact sports.'],
      'Hepatic failure': ['Myeloma rarely causes liver failure.', 'Acetaminophen overdose or fulminant hepatitis.'],
      'Cardiac tamponade': ['Pericardial effusion is not typical of myeloma.', 'Malignant pericardial effusion from lung or breast cancer.'],
    },
  },
  uwc_ho068: {
    hy: [
      'Hereditary spherocytosis comes from defects in spectrin, ankyrin, band 3 or protein 4.2.',
      'Cells lose membrane, become spheres and are trapped in the spleen.',
      'Infections (eg parvovirus or viral illness) can trigger hemolytic or aplastic crises.',
      'Labs: high MCHC, positive osmotic fragility or EMA binding test; treat severe disease with splenectomy.',
    ],
    n: {
      'G6PD deficiency': ['G6PD gives bite cells and Heinz bodies, not spherocytes after recovery.', 'Hemolysis after oxidant drugs or fava beans in a male.'],
      'Globin chain imbalance': ['Thalassemia gives microcytic target cells.', 'Mediterranean or Asian child with microcytosis and normal iron.'],
      'Defective DNA synthesis': ['That is megaloblastic anemia with macrocytes.', 'B12 or folate deficiency.'],
    },
  },
};
