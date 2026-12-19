// Original Step 1 questions. Pages refer to related concepts in immuno.pdf. Clinical examples extend the chapter.
export default [
  {
    "id": "antibody",
    "name": "Antibody deficiencies",
    "pages": "101–103, 114–115",
    "rows": [
      {
        "id": "x_linked_agammaglobulinemia",
        "dx": "X-linked agammaglobulinemia",
        "mechanism": "BTK-dependent maturation arrest",
        "word": "Absent tonsils after maternal IgG wanes",
        "diagnosis": "An 8-month-old boy has recurrent otitis, nearly absent CD19 cells and very low levels of all antibodies. Diagnosis?",
        "process": "Which defect arrests pre-B cells in a boy with absent follicles and normal T-cell counts?",
        "why": "Failure of pre-B receptor signaling prevents development of mature circulating B cells.",
        "pearl": "Maternal IgG can mask the deficiency during the first months of life."
      },
      {
        "id": "selective_iga_deficiency",
        "dx": "Selective IgA deficiency",
        "mechanism": "Isolated failure of IgA production",
        "word": "Undetectable mucosal isotype with preserved IgG and IgM",
        "diagnosis": "A child has giardiasis, normal IgG and IgM and a false-negative IgA-based celiac screen. Likely deficiency?",
        "process": "What immune defect impairs mucosal neutralization despite normal serum IgG and IgM?",
        "why": "Secretory IgA normally limits microbial attachment to mucosal surfaces.",
        "pearl": "Some affected patients form anti-IgA antibodies and can react to plasma-containing blood products."
      },
      {
        "id": "common_variable_immunodeficiency",
        "dx": "Common variable immunodeficiency",
        "mechanism": "Poor plasma cell differentiation",
        "word": "Low IgG and IgA despite circulating B cells in adulthood",
        "diagnosis": "An adult has bronchiectasis, poor vaccine responses and low IgG and IgA despite circulating B cells. Cause?",
        "process": "What explains poor antibody output in an adult with preserved B-cell numbers but few plasma cells?",
        "why": "Many affected patients cannot efficiently differentiate mature B cells into antibody-secreting cells.",
        "pearl": "Secondary causes of low immunoglobulins must be excluded before diagnosis."
      },
      {
        "id": "x_linked_hyper_igm_syndrome",
        "dx": "X-linked hyper-IgM syndrome",
        "mechanism": "Defective CD40 ligand on helper T cells",
        "word": "Abundant IgM but absent germinal centers",
        "diagnosis": "A boy with Pneumocystis pneumonia has very low IgG and IgA but elevated IgM and normal B-cell numbers. Syndrome?",
        "process": "Why can B cells make IgM but fail to switch classes in a boy whose helper T cells lack CD154?",
        "why": "Loss of the CD40 signal disrupts class switching and germinal center formation.",
        "pearl": "Impaired T-cell help also contributes to susceptibility to opportunistic infections."
      }
    ]
  },
  {
    "id": "cellular",
    "name": "T-cell development & function",
    "pages": "100–101, 114–115",
    "rows": [
      {
        "id": "digeorge_syndrome",
        "dx": "DiGeorge syndrome",
        "mechanism": "Third and fourth pouch maldevelopment",
        "word": "Absent thymic shadow with hypocalcemic tetany",
        "diagnosis": "An infant with truncus arteriosus, low calcium and low T cells has a 22q11.2 deletion. Syndrome?",
        "process": "Which developmental error links deficient T-cell maturation to low PTH and a conotruncal anomaly?",
        "why": "Abnormal pharyngeal pouch development impairs formation of the thymus and parathyroids.",
        "pearl": "The extent of T-cell deficiency varies with residual thymic tissue."
      },
      {
        "id": "autosomal_dominant_hyper_ige_syndrome",
        "dx": "Autosomal dominant hyper-IgE syndrome",
        "mechanism": "Impaired STAT3-dependent Th17 development",
        "word": "Cold staphylococcal abscesses and retained primary teeth",
        "diagnosis": "A child has coarse features, eczema, fractures and recurrent abscesses with little redness. IgE is very high. Diagnosis?",
        "process": "Why does a dominant-negative STAT3 variant impair neutrophil recruitment at epithelial surfaces?",
        "why": "Reduced Th17 differentiation limits IL-17 signaling and local recruitment of neutrophils.",
        "pearl": "Retained primary teeth and skeletal findings distinguish the classic dominant form."
      },
      {
        "id": "il_12_receptor_deficiency",
        "dx": "IL-12 receptor deficiency",
        "mechanism": "Reduced Th1 induction of interferon gamma",
        "word": "Disseminated disease after BCG with poor IL-12 response",
        "diagnosis": "A child has recurrent disseminated mycobacterial infections and low IFN-gamma after IL-12 stimulation. Receptor defect?",
        "process": "How does a defective IL-12 receptor weaken macrophage activation by lymphocytes?",
        "why": "Poor IL-12 signaling reduces production of interferon gamma by T cells and NK cells.",
        "pearl": "The affected axis links innate recognition to macrophage activation."
      },
      {
        "id": "chronic_mucocutaneous_candidiasis",
        "dx": "Chronic mucocutaneous candidiasis",
        "mechanism": "Impaired IL-17 mucosal signaling",
        "word": "Persistent Candida of nails, mouth and skin",
        "diagnosis": "A child has chronic oral thrush, nail candidiasis and skin plaques without invasive fungal disease. Syndrome?",
        "process": "Which epithelial defense pathway can fail in persistent superficial Candida infection with normal neutrophil counts?",
        "why": "IL-17 normally promotes epithelial antimicrobial defenses and recruits neutrophils to mucosa.",
        "pearl": "Some forms accompany autoimmune endocrine disease."
      }
    ]
  },
  {
    "id": "combined",
    "name": "Combined immunodeficiencies",
    "pages": "100–101, 115",
    "rows": [
      {
        "id": "x_linked_scid",
        "dx": "X-linked SCID",
        "mechanism": "Common gamma chain deficiency",
        "word": "Very low T and NK cells with B cells present in a boy",
        "diagnosis": "An infant boy has thrush, diarrhea, low TRECs, absent T and NK cells and preserved B-cell numbers. Diagnosis?",
        "process": "Why does an IL2RG mutation block development of both T cells and NK cells?",
        "why": "Several cytokine receptors share the affected chain, including receptors for IL-7 and IL-15.",
        "pearl": "B cells may be present but lack effective T-cell help."
      },
      {
        "id": "ada_deficient_scid",
        "dx": "ADA-deficient SCID",
        "mechanism": "Toxic deoxyadenosine metabolite buildup",
        "word": "Elevated dATP with loss of T, B and NK cells",
        "diagnosis": "An infant has severe lymphopenia across all three major lineages and excess deoxyadenosine. Cause?",
        "process": "How does a purine degradation defect damage developing lymphocytes in autosomal recessive SCID?",
        "why": "Excess dATP inhibits ribonucleotide reductase and disrupts DNA synthesis in developing lymphocytes.",
        "pearl": "Both cellular and humoral immunity are profoundly impaired."
      },
      {
        "id": "wiskott_aldrich_syndrome",
        "dx": "Wiskott-Aldrich syndrome",
        "mechanism": "Impaired actin remodeling in leukocytes",
        "word": "Eczema with tiny platelets",
        "diagnosis": "A boy has bloody stools, recurrent ear infections, eczema and thrombocytopenia with low platelet volume. Diagnosis?",
        "process": "What cellular defect links microthrombocytopenia and faulty immune synapse formation in a boy with eczema?",
        "why": "WAS protein regulates the actin cytoskeleton in hematopoietic cells.",
        "pearl": "IgM is often low while IgA and IgE can be elevated."
      },
      {
        "id": "ataxia_telangiectasia",
        "dx": "Ataxia-telangiectasia",
        "mechanism": "Defective ATM damage response",
        "word": "Ocular telangiectasias with high AFP and ataxia",
        "diagnosis": "A child with a progressive unsteady gait has conjunctival vessels, recurrent sinusitis and low IgA. Diagnosis?",
        "process": "What defect accounts for radiation sensitivity and lymphoma risk in a child with cerebellar degeneration?",
        "why": "Impaired detection of DNA double-strand breaks compromises checkpoint signaling and genomic stability.",
        "pearl": "Elevated alpha-fetoprotein supports the diagnosis."
      }
    ]
  },
  {
    "id": "phagocyte",
    "name": "Phagocyte disorders",
    "pages": "107, 115–116",
    "rows": [
      {
        "id": "chronic_granulomatous_disease",
        "dx": "Chronic granulomatous disease",
        "mechanism": "NADPH oxidase dysfunction",
        "word": "Absent dihydrorhodamine fluorescence shift",
        "diagnosis": "Deep abscesses and Aspergillus pneumonia accompany an absent neutrophil oxidative burst. Diagnosis?",
        "process": "Which defect prevents superoxide production despite intact bacterial engulfment by neutrophils?",
        "why": "Failure of the respiratory burst limits generation of reactive oxygen intermediates within phagocytes.",
        "pearl": "Persistent inflammation may produce obstructing granulomas."
      },
      {
        "id": "myeloperoxidase_deficiency",
        "dx": "Myeloperoxidase deficiency",
        "mechanism": "Impaired hypochlorous acid generation",
        "word": "Preserved superoxide but absent bleach production",
        "diagnosis": "A patient with diabetes and recurrent Candida has normal neutrophil superoxide but impaired chloride oxidation. Defect?",
        "process": "Which oxidative defect follows when neutrophils make peroxide but cannot oxidize chloride?",
        "why": "Myeloperoxidase uses peroxide and chloride to generate hypochlorous acid within granules.",
        "pearl": "Many affected individuals remain asymptomatic."
      },
      {
        "id": "leukocyte_adhesion_deficiency_type_1",
        "dx": "Leukocyte adhesion deficiency type 1",
        "mechanism": "Loss of CD18-dependent firm adhesion",
        "word": "Delayed cord separation with little pus",
        "diagnosis": "A newborn has persistent umbilical infection, marked blood neutrophilia and few neutrophils in tissue. Diagnosis?",
        "process": "What prevents tissue entry by neutrophils that roll normally but cannot bind endothelial ICAM tightly?",
        "why": "Without firm adhesion neutrophils remain in the circulation rather than entering inflamed tissue.",
        "pearl": "Poor wound healing is typical despite a high circulating neutrophil count."
      },
      {
        "id": "chediak_higashi_syndrome",
        "dx": "Chediak-Higashi syndrome",
        "mechanism": "Defective lysosomal trafficking",
        "word": "Giant leukocyte granules with partial albinism",
        "diagnosis": "A child with silvery hair, neuropathy and recurrent pyogenic infections has giant granulocyte inclusions. Syndrome?",
        "process": "How does a LYST variant affect both phagocyte granules and pigment distribution?",
        "why": "Disordered trafficking of lysosome-related organelles alters granule size and melanosome function.",
        "pearl": "Cytotoxic lymphocyte function may also be impaired."
      }
    ]
  },
  {
    "id": "complement",
    "name": "Complement pathways",
    "pages": "104–105",
    "rows": [
      {
        "id": "classical_pathway_deficiency",
        "dx": "Classical pathway deficiency",
        "mechanism": "Loss of early C1, C2 or C4 activity",
        "word": "Low CH50 with normal AH50",
        "diagnosis": "A child with early lupus-like disease has undetectable classical activity but normal alternative activity. Defect?",
        "process": "Which complement defect reduces antibody-triggered activation while sparing alternative pathway function?",
        "why": "The classical pathway requires early components that the alternative pathway bypasses.",
        "pearl": "Poor immune complex clearance increases the risk of lupus-like disease."
      },
      {
        "id": "properdin_deficiency",
        "dx": "Properdin deficiency",
        "mechanism": "Unstable alternative C3 convertase",
        "word": "Isolated low AH50 in an X-linked pedigree",
        "diagnosis": "Several maternally related boys develop meningococcal sepsis with normal CH50 and low AH50. Likely defect?",
        "process": "Which alternative complement complex becomes unstable when the regulator encoded by CFP is absent?",
        "why": "Properdin normally stabilizes the alternative pathway C3 convertase and sustains amplification.",
        "pearl": "An intact classical pathway can preserve CH50."
      },
      {
        "id": "c3_deficiency",
        "dx": "C3 deficiency",
        "mechanism": "Failure of central opsonization",
        "word": "Severe early pyogenic infections with absent C3",
        "diagnosis": "A child with recurrent pneumococcal sepsis has no measurable C3 and loss of both hemolytic pathways. Diagnosis?",
        "process": "Why does inherited absence of C3 impair phagocytosis even when antibody binding is intact?",
        "why": "Loss of C3b leaves microbes poorly coated for recognition by complement receptors.",
        "pearl": "All three major activation routes converge on C3."
      },
      {
        "id": "terminal_complement_deficiency",
        "dx": "Terminal complement deficiency",
        "mechanism": "Failed membrane attack complex assembly",
        "word": "Recurrent Neisseria with normal C3 and absent CH50 and AH50",
        "diagnosis": "Recurrent meningococcal bacteremia occurs despite intact C3 cleavage and no terminal lytic activity. Defect?",
        "process": "Which function is lost with C8 deficiency even though C3b coating remains intact?",
        "why": "C5b through C9 assemble a pore that disrupts susceptible bacterial membranes.",
        "pearl": "Both classical and alternative hemolytic assays depend on an intact terminal pathway."
      }
    ]
  },
  {
    "id": "swelling",
    "name": "Complement regulation & immediate reactions",
    "pages": "105, 110, 112",
    "rows": [
      {
        "id": "hereditary_angioedema",
        "dx": "Hereditary angioedema",
        "mechanism": "Unrestrained kallikrein activity",
        "word": "Nonpruritic swelling with low C4 and low C1 inhibitor function",
        "diagnosis": "A family has episodic abdominal pain and lip swelling without hives. C4 is low and C1q normal. Diagnosis?",
        "process": "How does loss of C1 inhibitor cause edema that responds poorly to antihistamines?",
        "why": "Excess kallikrein generates bradykinin, increasing vascular permeability independently of mast cell histamine.",
        "pearl": "C4 is often low even between attacks."
      },
      {
        "id": "ace_inhibitor_angioedema",
        "dx": "ACE inhibitor angioedema",
        "mechanism": "Reduced bradykinin breakdown",
        "word": "Tongue swelling without hives during lisinopril therapy",
        "diagnosis": "A patient develops isolated tongue edema after years on enalapril. C4 and C1 inhibitor function are normal. Cause?",
        "process": "Why can a blood pressure drug increase bradykinin despite normal C1 inhibitor activity?",
        "why": "ACE normally degrades bradykinin, so blocking it allows the peptide to accumulate.",
        "pearl": "The reaction can begin long after the medication was started."
      },
      {
        "id": "anaphylaxis",
        "dx": "Anaphylaxis",
        "mechanism": "Systemic mast cell degranulation",
        "word": "Urticaria, bronchospasm and shock after allergen exposure",
        "diagnosis": "Minutes after a bee sting, diffuse itching, stridor and hypotension develop. Diagnosis?",
        "process": "What immediate event follows cross-linking of Fc epsilon RI-bound IgE during a systemic allergic response?",
        "why": "Mast cells rapidly release vasoactive mediators that cause vascular leakage and bronchoconstriction.",
        "pearl": "Acute serum tryptase elevation can support the diagnosis."
      },
      {
        "id": "paroxysmal_nocturnal_hemoglobinuria",
        "dx": "Paroxysmal nocturnal hemoglobinuria",
        "mechanism": "Acquired loss of GPI anchors",
        "word": "CD55 and CD59 loss with hepatic vein thrombosis",
        "diagnosis": "An adult has Coombs-negative hemolysis, dark urine, cytopenias and an acquired PIGA mutation. Diagnosis?",
        "process": "Why are blood cells vulnerable to complement after a somatic PIGA mutation in a marrow stem cell?",
        "why": "Loss of membrane anchors removes surface proteins that normally restrain complement activation.",
        "pearl": "Thrombosis can involve unusual sites including abdominal veins."
      }
    ]
  },
  {
    "id": "allergy",
    "name": "Hypersensitivity patterns",
    "pages": "110–111",
    "rows": [
      {
        "id": "allergic_rhinitis",
        "dx": "Allergic rhinitis",
        "mechanism": "IgE-mediated immediate response",
        "word": "Sneezing and itchy eyes within minutes of pollen exposure",
        "diagnosis": "Each spring a patient has clear rhinorrhea, itchy eyes and pale boggy turbinates after mowing grass. Diagnosis?",
        "process": "Which mechanism produces immediate nasal itching after pollen re-exposure in a sensitized patient?",
        "why": "Allergen cross-links IgE on mucosal mast cells and releases histamine.",
        "pearl": "Eosinophils contribute to the later inflammatory phase."
      },
      {
        "id": "warm_autoimmune_hemolytic_anemia",
        "dx": "Warm autoimmune hemolytic anemia",
        "mechanism": "IgG coating with splenic clearance",
        "word": "Spherocytes with a positive IgG direct antiglobulin test",
        "diagnosis": "Jaundice, splenomegaly and reticulocytosis accompany RBC-bound IgG reactive at body temperature. Diagnosis?",
        "process": "How do antibodies against red cell surface antigens produce spherocytes during warm hemolysis?",
        "why": "Splenic macrophages recognize IgG Fc regions and remove portions of the red cell membrane.",
        "pearl": "This is an antibody-mediated type II hypersensitivity reaction."
      },
      {
        "id": "serum_sickness",
        "dx": "Serum sickness",
        "mechanism": "Circulating immune complex deposition",
        "word": "Fever, rash and arthralgia with low complement after antiserum",
        "diagnosis": "Nine days after equine antivenom, a patient has fever, hives, joint pain and low C3. Diagnosis?",
        "process": "What causes delayed systemic vasculitis and complement consumption after exposure to foreign serum proteins?",
        "why": "Soluble antigen binds newly formed antibody and the complexes deposit in vessels and tissues.",
        "pearl": "The reaction is systemic, unlike a localized Arthus response."
      },
      {
        "id": "allergic_contact_dermatitis",
        "dx": "Allergic contact dermatitis",
        "mechanism": "Delayed T-cell response to a hapten",
        "word": "Vesicular eczema under a nickel buckle after two days",
        "diagnosis": "An itchy rash appears 48 hours after wearing a metal watch and recurs with a positive patch test. Diagnosis?",
        "process": "Why does dermatitis after nickel re-exposure peak days after skin contact rather than immediately?",
        "why": "Sensitized T cells recognize altered self proteins and recruit inflammatory cells over time.",
        "pearl": "Patch testing evaluates delayed type IV responses."
      }
    ]
  },
  {
    "id": "transfusion",
    "name": "Transfusion complications",
    "pages": "112",
    "rows": [
      {
        "id": "acute_hemolytic_transfusion_reaction",
        "dx": "Acute hemolytic transfusion reaction",
        "mechanism": "Preformed ABO antibodies activating complement",
        "word": "Flank pain and hemoglobinuria minutes into transfusion",
        "diagnosis": "A mismatched RBC unit is followed by fever, hypotension, red urine and falling haptoglobin. Reaction?",
        "process": "What destroys donor red cells within minutes after a major ABO mismatch?",
        "why": "Recipient antibodies activate complement on donor erythrocytes, producing intravascular hemolysis.",
        "pearl": "Severe reactions can trigger disseminated intravascular coagulation."
      },
      {
        "id": "febrile_nonhemolytic_reaction",
        "dx": "Febrile nonhemolytic reaction",
        "mechanism": "Leukocyte-associated cytokine release",
        "word": "Isolated posttransfusion fever without hemolysis",
        "diagnosis": "During transfusion a patient has chills and fever. Hemolysis and bacterial contamination have been excluded. Cause?",
        "process": "Why does prestorage leukoreduction reduce isolated febrile transfusion reactions?",
        "why": "Removing donor leukocytes reduces cytokine accumulation and targets for recipient antileukocyte antibodies.",
        "pearl": "This diagnosis requires exclusion of dangerous alternative causes of fever."
      },
      {
        "id": "trali",
        "dx": "TRALI",
        "mechanism": "Pulmonary neutrophil activation",
        "word": "Acute noncardiogenic edema within six hours of transfusion",
        "diagnosis": "After plasma transfusion a patient develops hypoxemia, bilateral opacities and hypotension without congestion. Cause?",
        "process": "How can donor anti-HLA antibodies produce lung edema despite normal left atrial pressure?",
        "why": "Activated recipient neutrophils injure pulmonary endothelium and increase capillary permeability.",
        "pearl": "Transfusion-related acute lung injury can also occur without demonstrable donor antibodies."
      },
      {
        "id": "taco",
        "dx": "TACO",
        "mechanism": "Increased pulmonary hydrostatic pressure",
        "word": "Posttransfusion pulmonary edema with JVD and high BNP",
        "diagnosis": "After several RBC units an older adult develops hypertension, dyspnea, an S3 and raised neck veins. Cause?",
        "process": "Why can rapid transfusion produce bilateral edema and elevated BNP in a patient with limited cardiac reserve?",
        "why": "Volume delivery exceeds cardiac capacity and raises pulmonary venous pressure.",
        "pearl": "Transfusion-associated circulatory overload often improves with diuresis."
      }
    ]
  },
  {
    "id": "graft",
    "name": "Transplant complications",
    "pages": "117",
    "rows": [
      {
        "id": "hyperacute_rejection",
        "dx": "Hyperacute rejection",
        "mechanism": "Preexisting donor-reactive antibodies",
        "word": "Cyanotic graft within minutes of reperfusion",
        "diagnosis": "A new kidney immediately becomes mottled and anuric. Biopsy shows diffuse small-vessel thrombosis. Diagnosis?",
        "process": "What activates complement on donor endothelium immediately after an incompatible organ is perfused?",
        "why": "Recipient antibodies already recognize donor ABO or HLA antigens and trigger endothelial injury and thrombosis.",
        "pearl": "Pretransplant crossmatching helps prevent this complication."
      },
      {
        "id": "acute_cellular_rejection",
        "dx": "Acute cellular rejection",
        "mechanism": "Recipient T cells attacking the graft",
        "word": "Lymphocytic tubulitis after renal transplant",
        "diagnosis": "Six weeks after transplant, creatinine rises and lymphocytes invade tubular epithelium without donor antibodies. Cause?",
        "process": "Which immune cells mediate graft tubulitis and endotheliitis after immunosuppression is interrupted?",
        "why": "Host T lymphocytes recognize donor antigens and directly damage graft cells or recruit inflammatory effectors.",
        "pearl": "Antibody-mediated rejection instead often features donor-specific antibodies and microvascular inflammation."
      },
      {
        "id": "chronic_rejection",
        "dx": "Chronic rejection",
        "mechanism": "Progressive graft intimal fibrosis",
        "word": "Concentric transplant arteriopathy",
        "diagnosis": "Years after heart transplant, diffuse coronary narrowing progresses without focal atherosclerotic plaques. Diagnosis?",
        "process": "How does repeated alloimmune endothelial injury gradually narrow the lumen of graft arteries?",
        "why": "Persistent immune injury promotes smooth muscle growth and matrix deposition within the intima.",
        "pearl": "Longstanding ischemia contributes to parenchymal atrophy and scarring."
      },
      {
        "id": "graft_versus_host_disease",
        "dx": "Graft-versus-host disease",
        "mechanism": "Donor T cells attacking recipient tissues",
        "word": "Rash, watery diarrhea and jaundice after marrow transplant",
        "diagnosis": "A stem cell recipient has diffuse rash, cholestasis and apoptotic intestinal crypt cells. Diagnosis?",
        "process": "Which lymphocytes damage intestinal crypts and skin after allogeneic hematopoietic transplantation?",
        "why": "Immunocompetent donor lymphocytes recognize host antigens as foreign and attack recipient tissues.",
        "pearl": "The direction of the immune attack is opposite to conventional solid organ rejection."
      }
    ]
  },
  {
    "id": "connective",
    "name": "Systemic autoantibodies",
    "pages": "99, 111, 113",
    "rows": [
      {
        "id": "systemic_lupus_erythematosus",
        "dx": "Systemic lupus erythematosus",
        "mechanism": "Deposition of nuclear antigen complexes",
        "word": "Anti-Smith with anti-double-stranded DNA",
        "diagnosis": "Photosensitivity, oral ulcers, arthritis, low C3 and proteinuria occur with anti-dsDNA antibodies. Diagnosis?",
        "process": "What produces granular glomerular staining and complement depletion in a patient with anti-Smith antibodies?",
        "why": "Antibodies bind nuclear material and the resulting complexes activate complement in tissues.",
        "pearl": "Anti-dsDNA titers can track activity, particularly with renal involvement."
      },
      {
        "id": "drug_induced_lupus",
        "dx": "Drug-induced lupus",
        "mechanism": "Loss of tolerance to histone antigens",
        "word": "Antihistone antibodies after procainamide",
        "diagnosis": "A patient on hydralazine develops pleuritic pain and arthralgia with normal complement and negative anti-dsDNA. Cause?",
        "process": "Which antibody response typically accompanies a reversible lupus-like illness after prolonged procainamide use?",
        "why": "Exposure can provoke autoreactivity to chromatin proteins, especially histones.",
        "pearl": "Kidney and central nervous system disease are less typical in classic drug-induced cases."
      },
      {
        "id": "mixed_connective_tissue_disease",
        "dx": "Mixed connective tissue disease",
        "mechanism": "Autoimmunity to U1 ribonucleoprotein",
        "word": "High-titer anti-U1 RNP with puffy fingers",
        "diagnosis": "Raynaud episodes, swollen hands, myositis and lupus-like arthritis coexist with high anti-RNP. Diagnosis?",
        "process": "Which nuclear target is characteristic of overlapping scleroderma, lupus and inflammatory muscle findings?",
        "why": "Antibodies recognize a small nuclear ribonucleoprotein involved in pre-mRNA splicing.",
        "pearl": "Pulmonary hypertension is an important complication."
      },
      {
        "id": "antiphospholipid_syndrome",
        "dx": "Antiphospholipid syndrome",
        "mechanism": "Antibodies to phospholipid-binding proteins",
        "word": "Thrombosis with a paradoxically prolonged aPTT",
        "diagnosis": "Recurrent fetal losses and a DVT accompany persistent anti-beta-2 glycoprotein I antibodies. Diagnosis?",
        "process": "What can prolong a phospholipid-dependent clotting assay despite a clinical tendency to form thrombi?",
        "why": "Antibodies interfere with reagent-dependent clotting in vitro while promoting thrombosis in vivo.",
        "pearl": "Persistent positivity on tests at least 12 weeks apart supports classification."
      }
    ]
  },
  {
    "id": "rheum",
    "name": "Rheumatologic patterns",
    "pages": "99, 113",
    "rows": [
      {
        "id": "rheumatoid_arthritis",
        "dx": "Rheumatoid arthritis",
        "mechanism": "Synovitis with citrullinated peptide reactivity",
        "word": "Anti-CCP with symmetric MCP erosions",
        "diagnosis": "A patient has prolonged morning stiffness, bilateral swollen wrists and erosive MCP disease sparing the DIPs. Diagnosis?",
        "process": "Which immune pattern is more specific than rheumatoid factor in chronic erosive small-joint synovitis?",
        "why": "Antibodies to citrullinated peptides accompany immune-mediated synovial inflammation and pannus formation.",
        "pearl": "Classic rheumatoid factor is IgM directed against the Fc region of IgG."
      },
      {
        "id": "sjogren_syndrome",
        "dx": "Sjogren syndrome",
        "mechanism": "Lymphocytic exocrine gland injury",
        "word": "Anti-Ro and anti-La with sicca symptoms",
        "diagnosis": "Dry eyes, dental caries and parotid enlargement accompany focal lymphocytic sialadenitis. Diagnosis?",
        "process": "What process reduces lacrimal and salivary output in a patient with SSA antibodies?",
        "why": "Lymphocytes infiltrate and damage secretory glands, reducing tears and saliva.",
        "pearl": "Persistent gland enlargement warrants attention because lymphoma risk is increased."
      },
      {
        "id": "limited_systemic_sclerosis",
        "dx": "Limited systemic sclerosis",
        "mechanism": "Distal fibrosis with centromere reactivity",
        "word": "Anticentromere antibodies and telangiectasias",
        "diagnosis": "Calcinosis, Raynaud episodes, reflux and sclerodactyly occur without truncal thickening. Subtype?",
        "process": "Which serologic and tissue pattern fits skin tightening restricted to the face and distal limbs in CREST?",
        "why": "Small-vessel injury and collagen deposition affect distal skin, often with anticentromere antibodies.",
        "pearl": "Pulmonary arterial hypertension may emerge later."
      },
      {
        "id": "diffuse_systemic_sclerosis",
        "dx": "Diffuse systemic sclerosis",
        "mechanism": "Widespread fibrosis with topoisomerase I reactivity",
        "word": "Anti-Scl-70 with proximal skin thickening",
        "diagnosis": "Rapid truncal skin tightening, Raynaud symptoms and interstitial lung disease accompany anti-Scl-70. Subtype?",
        "process": "Which autoimmune profile is associated with extensive dermal fibrosis and a high risk of interstitial lung disease?",
        "why": "Antibodies against DNA topoisomerase I often accompany extensive collagen deposition in skin and lung.",
        "pearl": "Skin involvement proximal to the elbows or knees supports this subtype."
      }
    ]
  },
  {
    "id": "junction",
    "name": "Receptors & cell junctions",
    "pages": "110, 113",
    "rows": [
      {
        "id": "myasthenia_gravis",
        "dx": "Myasthenia gravis",
        "mechanism": "Postsynaptic acetylcholine receptor loss",
        "word": "Fatigable ptosis with anti-AChR antibodies",
        "diagnosis": "Diplopia and chewing fatigue worsen by evening. Reflexes and sensation are intact. Diagnosis?",
        "process": "Why do repeated nerve impulses produce progressively smaller muscle responses in AChR-positive weakness?",
        "why": "Antibody-mediated receptor loss reduces the safety margin for transmission at the motor end plate.",
        "pearl": "The thymus may show follicular hyperplasia or a thymoma."
      },
      {
        "id": "lambert_eaton_syndrome",
        "dx": "Lambert-Eaton syndrome",
        "mechanism": "Presynaptic calcium channel blockade",
        "word": "Facilitation with P/Q-type calcium channel antibodies",
        "diagnosis": "A smoker has dry mouth, weak hip flexion and diminished reflexes that improve after brief exercise. Diagnosis?",
        "process": "What impairs acetylcholine release in paraneoplastic weakness that briefly improves with repeated effort?",
        "why": "Antibodies limit calcium entry into the nerve terminal and reduce vesicle fusion.",
        "pearl": "Residual calcium during repetitive stimulation can transiently improve transmission."
      },
      {
        "id": "pemphigus_vulgaris",
        "dx": "Pemphigus vulgaris",
        "mechanism": "Disrupted desmosomal adhesion",
        "word": "Intercellular fishnet IgG with painful oral erosions",
        "diagnosis": "Flaccid bullae rupture easily. Biopsy reveals suprabasal acantholysis and basal cells still attached. Diagnosis?",
        "process": "How do anti-desmoglein antibodies create an intraepidermal cleft above the basal layer?",
        "why": "Loss of adhesion between keratinocytes produces fragile superficial blisters.",
        "pearl": "The basal layer remains anchored to the basement membrane."
      },
      {
        "id": "bullous_pemphigoid",
        "dx": "Bullous pemphigoid",
        "mechanism": "Loss of hemidesmosomal anchoring",
        "word": "Linear IgG and C3 at the dermal junction",
        "diagnosis": "An older patient has intensely itchy tense blisters, eosinophils and subepidermal separation. Diagnosis?",
        "process": "What structural defect produces a sturdy epidermal roof over blisters in an older patient with BP180 antibodies?",
        "why": "Antibodies target proteins that anchor basal keratinocytes to the underlying basement membrane.",
        "pearl": "Mucosal involvement is less common than in pemphigus vulgaris."
      }
    ]
  },
  {
    "id": "gut",
    "name": "Gastrointestinal autoimmunity",
    "pages": "99, 103, 113",
    "rows": [
      {
        "id": "celiac_disease",
        "dx": "Celiac disease",
        "mechanism": "DQ2 or DQ8 presentation of gliadin",
        "word": "IgA anti-endomysial antibodies with villous atrophy",
        "diagnosis": "Iron deficiency, diarrhea and blunted duodenal villi accompany positive tissue transglutaminase IgA. Diagnosis?",
        "process": "How do deamidated gluten peptides activate intestinal CD4 cells in a genetically susceptible host?",
        "why": "HLA-DQ2 or DQ8 presents modified gliadin peptides and initiates inflammation that damages villi.",
        "pearl": "Check total IgA when an IgA-based test is unexpectedly negative."
      },
      {
        "id": "pernicious_anemia",
        "dx": "Pernicious anemia",
        "mechanism": "Impaired intrinsic factor function",
        "word": "Anti-intrinsic factor with hypersegmented neutrophils",
        "diagnosis": "A patient with autoimmune gastritis has macrocytosis, glossitis, numb feet and high methylmalonate. Diagnosis?",
        "process": "Why can autoimmune injury in the stomach impair vitamin B12 uptake in an anatomically normal terminal ileum?",
        "why": "Antibodies and parietal cell loss reduce formation or uptake of the intrinsic factor and cobalamin complex.",
        "pearl": "Neurologic manifestations may occur before severe anemia."
      },
      {
        "id": "primary_biliary_cholangitis",
        "dx": "Primary biliary cholangitis",
        "mechanism": "Immune injury to small intrahepatic ducts",
        "word": "Antimitochondrial antibodies with cholestasis",
        "diagnosis": "A woman has intense itching, elevated alkaline phosphatase, normal large ducts and positive AMA. Diagnosis?",
        "process": "Which tissue is progressively destroyed in cholestatic disease associated with mitochondrial M2 antibodies?",
        "why": "Inflammatory injury targets small bile ducts within portal tracts and impairs bile flow.",
        "pearl": "Alkaline phosphatase usually rises out of proportion to aminotransferases."
      },
      {
        "id": "autoimmune_hepatitis",
        "dx": "Autoimmune hepatitis",
        "mechanism": "Lymphoplasmacytic interface injury",
        "word": "Anti-smooth muscle antibodies with elevated IgG",
        "diagnosis": "A young adult has marked transaminase elevation, high IgG, negative viral testing and portal plasma cells. Cause?",
        "process": "What lesion appears where portal inflammation extends into adjacent hepatocytes in anti-smooth muscle positive disease?",
        "why": "Immune cells cross the limiting plate and injure hepatocytes at the portal interface.",
        "pearl": "Anti-liver kidney microsomal type 1 antibodies characterize a different serologic subtype."
      }
    ]
  },
  {
    "id": "vasculitis",
    "name": "Pulmonary–renal autoimmunity",
    "pages": "110–113",
    "rows": [
      {
        "id": "granulomatosis_with_polyangiitis",
        "dx": "Granulomatosis with polyangiitis",
        "mechanism": "PR3-associated granulomatous vasculitis",
        "word": "Cytoplasmic ANCA with destructive sinus disease",
        "diagnosis": "Nasal crusting, cavitary lung nodules and RBC casts accompany proteinase 3 antibodies. Diagnosis?",
        "process": "Which pattern of inflammation links necrotizing upper airway granulomas to pauci-immune glomerulonephritis?",
        "why": "PR3-associated neutrophil activation damages small vessels alongside granulomatous respiratory inflammation.",
        "pearl": "Kidney biopsy may show crescents with scant immune staining."
      },
      {
        "id": "microscopic_polyangiitis",
        "dx": "Microscopic polyangiitis",
        "mechanism": "Nongranulomatous small-vessel injury",
        "word": "MPO-ANCA with pauci-immune crescents and no granulomas",
        "diagnosis": "Pulmonary bleeding and rapidly rising creatinine accompany MPO antibodies without asthma or sinus disease. Diagnosis?",
        "process": "Which vascular lesion causes MPO-associated renal and pulmonary capillaritis without eosinophilia or granulomas?",
        "why": "Activated neutrophils injure small vessels with little deposition of immunoglobulin.",
        "pearl": "Absence of granulomatous inflammation helps distinguish this from granulomatosis with polyangiitis."
      },
      {
        "id": "eosinophilic_granulomatosis_with_polyangiitis",
        "dx": "Eosinophilic granulomatosis with polyangiitis",
        "mechanism": "Eosinophil-rich granulomatous vasculitis",
        "word": "Adult asthma with eosinophilia and mononeuritis multiplex",
        "diagnosis": "Nasal polyps, worsening asthma, marked eosinophilia and foot drop occur with palpable purpura. Diagnosis?",
        "process": "What tissue pattern links systemic vasculitis to asthma, neuropathy and high circulating eosinophils?",
        "why": "Eosinophils infiltrate tissues and participate in necrotizing vascular and granulomatous inflammation.",
        "pearl": "Only a subset of patients have detectable MPO-ANCA."
      },
      {
        "id": "anti_gbm_disease",
        "dx": "Anti-GBM disease",
        "mechanism": "Direct antibody binding to basement membrane",
        "word": "Linear capillary IgG against the alpha-3 collagen chain",
        "diagnosis": "Hemoptysis accompanies crescentic renal failure and continuous IgG staining along capillary walls. Diagnosis?",
        "process": "Why does lung and kidney injury from anti-type IV collagen produce linear rather than granular staining?",
        "why": "Antibodies bind a uniformly distributed fixed antigen within the basement membrane.",
        "pearl": "The shared target explains simultaneous alveolar bleeding and nephritis."
      }
    ]
  },
  {
    "id": "hla",
    "name": "HLA-associated disorders",
    "pages": "98–99, 113",
    "rows": [
      {
        "id": "ankylosing_spondylitis",
        "dx": "Ankylosing spondylitis",
        "mechanism": "HLA-B27-associated axial inflammation",
        "word": "Bamboo spine with bilateral sacroiliitis",
        "diagnosis": "A young adult has back stiffness relieved by exercise, recurrent anterior uveitis and fused sacroiliac joints. Cause?",
        "process": "What HLA-associated inflammatory process leads to bridging syndesmophytes in chronic inflammatory back pain?",
        "why": "Inflammation at axial entheses followed by new bone formation can fuse adjacent vertebrae.",
        "pearl": "HLA-B27 is a class I molecule and its presence alone is not diagnostic."
      },
      {
        "id": "reactive_arthritis",
        "dx": "Reactive arthritis",
        "mechanism": "Sterile synovitis after distant infection",
        "word": "Asymmetric arthritis after urethritis with conjunctivitis",
        "diagnosis": "A swollen knee, heel pain and red eyes follow diarrhea by three weeks. Joint cultures are sterile. Cause?",
        "process": "What mechanism accounts for sterile joint inflammation several weeks after a gastrointestinal infection?",
        "why": "An immune response triggered outside the joint can persist after the initial infection resolves.",
        "pearl": "HLA-B27 is associated with this form of spondyloarthritis."
      },
      {
        "id": "psoriatic_arthritis",
        "dx": "Psoriatic arthritis",
        "mechanism": "Inflammation of entheses and distal joints",
        "word": "Nail pitting with dactylitis and scaly plaques",
        "diagnosis": "A patient with extensor plaques has swollen whole fingers and erosive DIP changes. Diagnosis?",
        "process": "What inflammatory pattern explains painful tendon insertions and DIP arthritis beneath pitted nails?",
        "why": "Inflammation involves joints, tendon sheaths and entheses near the nail apparatus.",
        "pearl": "HLA-B27 is especially associated with axial involvement."
      },
      {
        "id": "enteropathic_arthritis",
        "dx": "Enteropathic arthritis",
        "mechanism": "Gut-associated inflammatory arthropathy",
        "word": "Sterile large-joint flares accompanying active colitis",
        "diagnosis": "Recurrent knee and ankle inflammation parallels Crohn disease activity without a recent acute infection. Diagnosis?",
        "process": "What links recurrent asymmetric large-joint inflammation to relapses of chronic inflammatory bowel disease?",
        "why": "Immune responses involving the inflamed gut and joints can produce peripheral arthritis during bowel flares.",
        "pearl": "Axial symptoms can follow a course independent of intestinal activity."
      }
    ]
  }
];
