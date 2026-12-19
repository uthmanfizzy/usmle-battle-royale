// Original Step 1 questions. Pages refer to related concepts in immuno.pdf. Clinical examples extend the chapter.
export default [
  {
    "id": "transplant",
    "name": "T-cell signaling",
    "pages": "101, 118",
    "rows": [
      {
        "id": "cyclosporine",
        "drug": "Cyclosporine",
        "target": "Cyclophilin-binding calcineurin inhibitor",
        "stem": "A kidney recipient develops hypertension and a creatinine rise with **gingival enlargement and excess facial hair**. The medication reduces IL-2 transcription.",
        "rapid": "Which calcineurin inhibitor forms a complex with cyclophilin before blocking NFAT activation?",
        "why": "Gingival overgrowth and hirsutism favor cyclosporine among the calcineurin inhibitors. Its cyclophilin complex blocks NFAT dephosphorylation.",
        "pearl": "Renal vasoconstriction can reduce filtration during treatment."
      },
      {
        "id": "tacrolimus",
        "drug": "Tacrolimus",
        "target": "FKBP-binding calcineurin inhibitor",
        "stem": "After liver transplantation a patient develops tremor and hyperglycemia. The drug binds FKBP and **prevents nuclear entry of NFAT**.",
        "rapid": "Which FKBP-binding agent suppresses IL-2 synthesis and can cause posttransplant diabetes?",
        "why": "The drug-protein complex inhibits calcineurin, leaving NFAT phosphorylated outside the nucleus.",
        "pearl": "Nephrotoxicity is shared with cyclosporine, while new diabetes is particularly associated with this agent."
      },
      {
        "id": "sirolimus",
        "drug": "Sirolimus",
        "target": "mTOR inhibitor",
        "stem": "A transplant medication binds FKBP but **blocks proliferation in response to IL-2 despite intact cytokine transcription**. Triglycerides increase and wound healing slows.",
        "rapid": "Which drug-eluting stent agent limits T-cell growth by inhibiting mTOR after binding FKBP?",
        "why": "The FKBP complex inhibits mTOR signaling downstream of the cytokine receptor and slows cell cycle progression.",
        "pearl": "Cytopenias and hyperlipidemia can limit therapy."
      },
      {
        "id": "basiliximab",
        "drug": "Basiliximab",
        "target": "IL-2 receptor antibody",
        "stem": "A kidney transplant recipient receives induction therapy with a monoclonal antibody that **binds CD25 on activated T cells**.",
        "rapid": "Which transplant induction antibody blocks the alpha chain of the high-affinity IL-2 receptor?",
        "why": "CD25 is the alpha subunit of the IL-2 receptor. Blocking it reduces expansion of activated lymphocytes.",
        "pearl": "Its extracellular receptor target distinguishes it from drugs that inhibit intracellular calcineurin."
      }
    ]
  },
  {
    "id": "antimetabolites",
    "name": "Immune suppression & nucleotides",
    "pages": "118–119",
    "rows": [
      {
        "id": "azathioprine",
        "drug": "Azathioprine",
        "target": "Thiopurine prodrug",
        "stem": "A patient with Crohn disease develops severe pancytopenia after allopurinol is added. The immunosuppressant **releases 6-mercaptopurine**.",
        "rapid": "Which immunosuppressive thiopurine becomes more toxic when xanthine oxidase is inhibited?",
        "why": "Xanthine oxidase helps inactivate 6-mercaptopurine. Inhibition can increase exposure to active thiopurine metabolites and suppress marrow.",
        "pearl": "Reduced TPMT or NUDT15 activity also increases the risk of myelosuppression."
      },
      {
        "id": "mycophenolate_mofetil",
        "drug": "Mycophenolate mofetil",
        "target": "IMP dehydrogenase inhibitor",
        "stem": "A transplant recipient develops diarrhea and leukopenia. An antimetabolite **limits de novo guanine synthesis in both B and T lymphocytes**.",
        "rapid": "Which transplant prodrug is converted to a reversible inhibitor of inosine monophosphate dehydrogenase?",
        "why": "The active metabolite blocks conversion of IMP toward guanine nucleotides, a pathway heavily used by activated lymphocytes.",
        "pearl": "Gastrointestinal toxicity and increased susceptibility to CMV are recognized concerns."
      },
      {
        "id": "prednisone",
        "drug": "Prednisone",
        "target": "Systemic glucocorticoid",
        "stem": "After treatment for an autoimmune flare, blood neutrophils rise despite clinical improvement. The drug **induces demargination and suppresses NF-kappa B signaling**.",
        "rapid": "Which oral steroid reduces cytokine transcription and can suppress adrenal function with prolonged therapy?",
        "why": "Glucocorticoids move neutrophils into circulating blood while reducing inflammatory gene expression through intracellular receptors.",
        "pearl": "Prolonged exposure can lead to osteoporosis and adrenal suppression."
      },
      {
        "id": "methotrexate",
        "drug": "Methotrexate",
        "target": "Folate antagonist",
        "stem": "A patient taking weekly medication for rheumatoid arthritis develops oral ulcers after a dosing error. The drug **impairs folate-dependent nucleotide synthesis**.",
        "rapid": "Which conventional weekly arthritis drug inhibits dihydrofolate reductase and can cause mucositis and cytopenias?",
        "why": "Antifolate activity injures rapidly dividing mucosal and marrow cells when exposure is excessive.",
        "pearl": "Increased extracellular adenosine contributes to its anti-inflammatory effects at low doses."
      }
    ]
  },
  {
    "id": "complement",
    "name": "Complement & angioedema",
    "pages": "104–105",
    "rows": [
      {
        "id": "eculizumab",
        "drug": "Eculizumab",
        "target": "Terminal complement inhibitor",
        "stem": "A patient with hemoglobinuria and absent CD55 and CD59 receives an antibody that **prevents cleavage of C5**. Intravascular hemolysis falls.",
        "rapid": "Which PNH antibody blocks membrane attack complex formation while leaving upstream C3 coating possible?",
        "why": "Binding C5 prevents generation of C5b and assembly of the terminal pore on red cells.",
        "pearl": "Terminal complement inhibition increases the risk of invasive meningococcal infection."
      },
      {
        "id": "icatibant",
        "drug": "Icatibant",
        "target": "Bradykinin B2 receptor antagonist",
        "stem": "A patient with hereditary angioedema develops painful abdominal swelling without hives. A peptide **blocks the endothelial receptor for bradykinin**.",
        "rapid": "Which acute angioedema drug directly competes at the B2 receptor after bradykinin has already formed?",
        "why": "Receptor antagonism prevents bradykinin from increasing endothelial permeability without reducing its synthesis.",
        "pearl": "The target differs from the histamine receptors involved in typical urticaria."
      },
      {
        "id": "ecallantide",
        "drug": "Ecallantide",
        "target": "Plasma kallikrein inhibitor",
        "stem": "An acute hereditary angioedema treatment **prevents cleavage of high-molecular-weight kininogen into bradykinin**. Observation is required because of anaphylaxis risk.",
        "rapid": "Which drug reduces bradykinin generation during a hereditary angioedema attack by directly inhibiting kallikrein?",
        "why": "Plasma kallikrein normally releases bradykinin from its precursor. Inhibiting the enzyme reduces production of the edema mediator.",
        "pearl": "Serious hypersensitivity to the drug can resemble worsening angioedema."
      },
      {
        "id": "c1_inh_concentrate",
        "drug": "C1-INH concentrate",
        "target": "Regulatory protein replacement",
        "stem": "A patient with hereditary angioedema receives a plasma-derived product that **restores the missing serine protease inhibitor** instead of blocking a single receptor.",
        "rapid": "Which replacement product restores regulation of both activated factor XII and kallikrein in hereditary angioedema?",
        "why": "Replacing C1 inhibitor limits excessive contact system activation and bradykinin generation.",
        "pearl": "The same protein also regulates the early classical complement pathway."
      }
    ]
  },
  {
    "id": "marrow",
    "name": "Blood cell growth factors",
    "pages": "119",
    "rows": [
      {
        "id": "epoetin_alfa",
        "drug": "Epoetin alfa",
        "target": "Erythropoietin analogue",
        "stem": "An iron-replete dialysis patient has low reticulocytes and fatigue. A recombinant hormone **promotes survival of erythroid progenitors** and hematocrit rises.",
        "rapid": "Which recombinant cytokine supports red cell production in renal failure and can worsen hypertension?",
        "why": "Erythropoietin receptor signaling prevents apoptosis of erythroid precursors and promotes differentiation.",
        "pearl": "Excessive increases in hemoglobin can increase thromboembolic risk."
      },
      {
        "id": "filgrastim",
        "drug": "Filgrastim",
        "target": "Granulocyte colony-stimulating factor",
        "stem": "After chemotherapy a patient receives a short-acting recombinant cytokine that **preferentially accelerates neutrophil recovery**. Bone pain develops.",
        "rapid": "Which short-acting G-CSF analogue is used to reduce the duration of chemotherapy-associated neutropenia?",
        "why": "G-CSF drives granulocyte precursor proliferation, maturation and release of neutrophils.",
        "pearl": "Increased marrow activity can cause bone pain."
      },
      {
        "id": "sargramostim",
        "drug": "Sargramostim",
        "target": "Granulocyte-macrophage colony-stimulating factor",
        "stem": "Following marrow transplantation a patient receives a recombinant factor that **stimulates both granulocyte and monocyte lineages**.",
        "rapid": "Which recombinant GM-CSF aids myeloid recovery and has a broader lineage effect than filgrastim?",
        "why": "GM-CSF promotes growth and differentiation of progenitors that give rise to granulocytes and monocytes.",
        "pearl": "Fluid retention and fever can complicate therapy."
      },
      {
        "id": "romiplostim",
        "drug": "Romiplostim",
        "target": "Thrombopoietin receptor agonist",
        "stem": "A patient with persistent immune thrombocytopenia receives a **weekly injectable peptide-Fc fusion that stimulates megakaryocytes**.",
        "rapid": "Which injectable thrombopoietin receptor agonist uses an Fc-containing peptibody to increase platelet production?",
        "why": "Binding the thrombopoietin receptor promotes megakaryocyte maturation and platelet release despite ongoing immune destruction.",
        "pearl": "The goal is a platelet count sufficient to reduce bleeding risk."
      }
    ]
  },
  {
    "id": "cytokine",
    "name": "Therapeutic cytokines",
    "pages": "106–107, 119",
    "rows": [
      {
        "id": "aldesleukin",
        "drug": "Aldesleukin",
        "target": "Recombinant IL-2",
        "stem": "During historical high-dose immunotherapy for metastatic renal cancer, a patient develops **capillary leak, edema and hypotension** after a T-cell growth factor.",
        "rapid": "Which recombinant interleukin expands cytotoxic lymphocytes and can cause a severe vascular leak syndrome?",
        "why": "High-dose IL-2 activates T cells and NK cells, and intense cytokine signaling can increase vascular permeability.",
        "pearl": "Use in metastatic melanoma and renal cell carcinoma is limited by substantial toxicity."
      },
      {
        "id": "interferon_alfa",
        "drug": "Interferon alfa",
        "target": "Type I interferon therapy",
        "stem": "A patient with chronic hepatitis B starts a **pegylated antiviral cytokine** and develops flu-like symptoms, neutropenia and depressed mood.",
        "rapid": "Which type I interferon has a pegylated formulation used in selected patients with chronic hepatitis B?",
        "why": "Type I interferon signaling induces an antiviral state in neighboring cells and can cause systemic inflammatory symptoms.",
        "pearl": "Mood changes and marrow suppression are important adverse effects."
      },
      {
        "id": "interferon_beta",
        "drug": "Interferon beta",
        "target": "Immunomodulatory type I interferon",
        "stem": "A patient with **relapsing multiple sclerosis** receives an injectable type I cytokine and experiences flu-like symptoms after treatment.",
        "rapid": "Which injectable interferon can reduce relapses in multiple sclerosis and cause injection-site symptoms?",
        "why": "This type I interferon modulates inflammatory signaling and immune cell trafficking in relapsing demyelinating disease.",
        "pearl": "Liver enzyme elevations and cytopenias can occur."
      },
      {
        "id": "interferon_gamma",
        "drug": "Interferon gamma",
        "target": "Type II interferon therapy",
        "stem": "A child with an inherited oxidative burst defect receives a **macrophage-activating cytokine** as an adjunct to reduce serious infections.",
        "rapid": "Which recombinant type II interferon is used for infection prevention in chronic granulomatous disease?",
        "why": "This cytokine enhances phagocyte antimicrobial activity and promotes antigen presentation.",
        "pearl": "NK cells and Th1 cells are important physiologic sources."
      }
    ]
  },
  {
    "id": "target",
    "name": "Targeted immune therapies",
    "pages": "101, 108, 110, 119",
    "rows": [
      {
        "id": "eltrombopag",
        "drug": "Eltrombopag",
        "target": "Oral thrombopoietin receptor agonist",
        "stem": "A patient with chronic immune thrombocytopenia starts an **oral small molecule that promotes megakaryocyte growth**. Calcium supplements interfere with absorption.",
        "rapid": "Which oral platelet production stimulant can bind polyvalent dietary cations and requires liver monitoring?",
        "why": "The drug engages the thrombopoietin receptor to stimulate platelet production. Polyvalent cations can reduce absorption.",
        "pearl": "It acts on production of platelets rather than directly depleting antibody-producing cells."
      },
      {
        "id": "rituximab",
        "drug": "Rituximab",
        "target": "CD20-directed antibody",
        "stem": "A patient with refractory autoimmune cytopenia has **depletion of circulating mature B cells with relative sparing of long-lived plasma cells** after an infusion.",
        "rapid": "Which antibody targets CD20 and can reactivate hepatitis B during B-cell depletion?",
        "why": "CD20 is expressed on most mature B cells but is largely absent from terminally differentiated plasma cells.",
        "pearl": "Existing antibody concentrations may initially persist despite depletion of circulating B cells."
      },
      {
        "id": "abatacept",
        "drug": "Abatacept",
        "target": "CTLA-4 fusion protein",
        "stem": "A patient with rheumatoid arthritis receives a fusion protein that **binds CD80 and CD86 on antigen-presenting cells** and reduces T-cell activation.",
        "rapid": "Which CTLA-4 fusion drug limits CD28 costimulation in rheumatoid arthritis?",
        "why": "The CTLA-4 domain occupies B7 molecules and prevents the second signal needed for full naive T-cell activation.",
        "pearl": "Antigen recognition by the T-cell receptor alone can lead to anergy."
      },
      {
        "id": "omalizumab",
        "drug": "Omalizumab",
        "target": "Free IgE-binding antibody",
        "stem": "A patient with recurrent chronic spontaneous urticaria despite antihistamines receives an antibody that **prevents free IgE from loading onto high-affinity receptors**.",
        "rapid": "Which anti-IgE biologic reduces mast cell sensitization in allergic asthma and chronic spontaneous urticaria?",
        "why": "Sequestration of free IgE limits binding to Fc epsilon RI and reduces receptor expression on effector cells.",
        "pearl": "The drug is used for ongoing control and does not reverse acute anaphylaxis."
      }
    ]
  }
];
