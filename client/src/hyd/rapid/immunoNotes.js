/**
 * Medworld Rapid · Immunology: wrong-option notes, part 1. Keyed by Concise
 * case id, then by distractor text: [why it is wrong here, the scenario where
 * it WOULD be right]. An empty "why" keeps the Concise bank's own note.
 */
export default {
  uwc_im057: {
    'Positive selection': ['', 'Cortical thymocytes that bind self-MHC weakly and are rescued from death by neglect.'],
    'Clonal expansion': ['', 'A naive T cell meets its foreign antigen on a dendritic cell in a lymph node and proliferates.'],
    'Somatic hypermutation': ['', 'B cells in germinal centres mutating their antibody genes to raise affinity (affinity maturation).'],
  },
  uwc_im058: {
    'Mature helper T cells': ['', 'Single-positive CD4+ cells leaving the thymic medulla, which recognise peptide on MHC II.'],
    'Mature cytotoxic T cells': ['', 'Single-positive CD8+ cells that recognise peptide on MHC I and kill infected cells.'],
    'Natural killer cells': ['', 'CD56+ CD16+ lymphocytes that kill cells lacking MHC I, without a rearranged TCR.'],
  },
  uwc_im052: {
    'Antigen display on MHC II to CD4 cells': ['MHC II is loaded in endosomes with help from the invariant chain and HLA-DM, not TAP.', 'A defect in the invariant chain, HLA-DM or CIITA (bare lymphocyte syndrome type II).'],
    'Antibody class switching': ['', 'CD40 ligand or AID deficiency (hyper-IgM syndrome).'],
    'Complement activation': ['', 'A complement factor deficiency, eg C3 deficiency with recurrent pyogenic infections.'],
  },
  uwc_im088: {
    'Alpha + beta chains of equal size': ['That describes MHC II (and the alpha-beta TCR), not MHC I.', 'MHC class II on antigen-presenting cells, made of alpha and beta chains.'],
    'Four disulfide-linked chains': ['That is the structure of an antibody (two heavy, two light chains).', 'Describing a basic IgG molecule.'],
    'A gamma and a delta chain': ['', 'Gamma-delta T cells in skin and gut epithelium that recognise non-peptide antigens.'],
  },
  uwc_im097: {
    'MHC class I': ['', 'Blocking TAP or the proteasome, which stops peptide loading in the ER.'],
    'CD3': ['', 'A T-cell signalling defect, eg CD3 deficiency causing SCID.'],
    'CD28': ['', 'Co-stimulation questions: CD28 on T cells binding B7 (CD80/86) on APCs; blocked by abatacept.'],
  },
  uwc_im062: {
    'Neutrophils': ['', 'The first cells to arrive in acute bacterial infection and the main cells in pus.'],
    'B cells': ['', 'A test for antibody production, eg response to a vaccine or serology.'],
    'Eosinophils': ['', 'Helminth infection or allergy, with major basic protein and IL-5 drive.'],
  },
  uwc_im072: {
    'Positive selection of T cells': ['', 'Cortical thymocytes binding self-MHC weakly, in the thymus.'],
    'VDJ recombination': ['', 'Early B-cell development in the marrow (RAG enzymes); RAG defects cause SCID.'],
    'Negative selection of T cells': ['', 'Self-reactive thymocytes deleted in the medulla, helped by AIRE.'],
  },
  uwc_im092: {
    'Interferon-gamma': ['', 'Th1 responses switching B cells to opsonising IgG.'],
    'TGF-beta': ['', 'Mucosal B cells switching to IgA in gut-associated lymphoid tissue.'],
    'Interleukin-2': ['', 'Clonal expansion of activated T cells (blocked by tacrolimus or cyclosporine).'],
  },
  uwc_im086: {
    'Monomorphic lymphocyte sheets': ['Sheets of one cell type suggest lymphoma, not a reactive node.', 'Diffuse large B-cell lymphoma effacing a node.'],
    'Caseating granulomas': ['', 'Tuberculous lymphadenitis (scrofula), often cervical.'],
    'Reed-Sternberg cells': ['', 'Hodgkin lymphoma in a young adult with B symptoms.'],
  },
  uwc_im051: {
    'CD3': ['', 'Identifying T cells, eg the lymphocytes around a granuloma.'],
    'CD19': ['', 'Identifying B cells; absent in Bruton agammaglobulinemia.'],
    'CD56': ['', 'Identifying NK cells.'],
  },
  uwc_im061: {
    'Light chain variable region': ['Variable regions bind antigen, not Fc receptors on phagocytes.', 'The part of the Fab that forms the antigen-binding site.'],
    'Hypervariable loops': ['These are the antigen-binding loops (CDRs).', 'The site that gives each antibody its specificity.'],
    'J chain': ['The J chain links IgM and IgA polymers; it does not bind phagocytes.', 'Joining IgM pentamers and secretory IgA dimers.'],
  },
  uwc_im110: {
    'IgG': ['', 'Type O mother, whose anti-A/anti-B are often IgG, giving ABO hemolytic disease; or Rh disease.'],
    'IgA': ['', 'Mucosal immunity and breast milk protection.'],
    'IgE': ['', 'Allergy and helminth defence.'],
  },
  uwc_im112: {
    'Affinity of one binding site': ['The hinge does not change how tightly one site binds.', 'Affinity maturation by somatic hypermutation in germinal centres.'],
    'Class switching': ['', 'Change from IgM to IgG, IgA or IgE driven by CD40L and cytokines.'],
    'Plasma half-life': ['Half-life depends on FcRn binding by the Fc region, not the hinge.', 'IgG lasting about 3 weeks because FcRn recycles it.'],
  },
  uwc_im089: {
    'It cannot activate complement': ['', 'A monoclonal of a class that cannot fix complement (eg IgG4) or an Fab fragment.'],
    'It is cleared faster': ['', 'Fab fragments (eg CroFab, digoxin Fab) that are renally cleared within hours.'],
    'It is the wrong class': ['', 'An IgM or IgA antibody chosen where tissue penetration needs IgG.'],
  },
  uwc_im120: {
    'Longer half-life in blood': ['', 'A full IgG with an Fc region recycled by FcRn.'],
    'More complement activation': ['', 'A full IgG1 or IgM antibody bound to its antigen.'],
    'More Fc receptor binding': ['', 'A full antibody used to trigger ADCC, like rituximab.'],
  },
  uwc_im054: {
    'T-cell receptor': ['', 'Adaptive recognition of peptide on MHC by T cells.'],
    'Fc receptor': ['', 'Opsonised (antibody-coated) bacteria being eaten by phagocytes.'],
    'Complement receptor 2': ['', 'EBV entering B cells, or C3d boosting B-cell activation.'],
  },
  uwc_im032: {
    'Interleukin-4': ['', 'Th2 responses and class switching to IgE in allergy.'],
    'Interleukin-10': ['', 'Turning down inflammation; also made by Tregs.'],
    'Interferon-alpha': ['', 'Early antiviral defence, eg flu-like symptoms during viral infection.'],
  },
  uwc_im020: {
    'Interleukin-4': ['', 'IgE class switching and Th2 differentiation.'],
    'Interleukin-5': ['', 'Eosinophil growth and activation in asthma or helminths.'],
    'Interleukin-2': ['', 'T-cell proliferation after activation.'],
  },
  uwc_im116: {
    'Leukotriene D4': ['', 'Asthma attack with bronchoconstriction, blocked by montelukast.'],
    'Prostaglandin I2': ['', 'Endothelium keeping vessels open and platelets inactive.'],
    'Thromboxane A2': ['', 'Platelet aggregation, blocked by low-dose aspirin.'],
  },
  uwc_im037: {
    'Rolling': ['', 'Selectin defect, eg leukocyte adhesion deficiency type 2 (sialyl-Lewis X).'],
    'Tight adhesion': ['', 'CD18 integrin defect: leukocyte adhesion deficiency type 1.'],
    'Phagocytosis': ['', 'Unopsonised encapsulated bacteria, or an opsonin (antibody or C3b) deficiency.'],
  },
  uwc_im068: {
    'CD4 T cells': ['', 'Helping B cells and macrophages after seeing peptide on MHC II.'],
    'B cells': ['', 'Producing antibodies against extracellular pathogens.'],
    'Neutrophils': ['', 'Killing bacteria in acute infection.'],
  },
  uwc_im067: {
    'Phagocytosis': ['', 'Bacteria or small particles eaten by neutrophils and macrophages.'],
    'Complement lysis alone': ['', 'Neisseria killed by the membrane attack complex.'],
    'Cytotoxic T-cell killing': ['', 'Virus-infected or tumour cells displaying peptide on MHC I.'],
  },
  uwc_im103: {
    'More MHC II on all cells': ['', 'Interferon-gamma upregulating MHC II on macrophages and other cells.'],
    'Class switch to IgE': ['', 'Allergic sensitisation driven by IL-4 and IL-13.'],
    'Mast cell degranulation': ['', 'Anaphylaxis when allergen cross-links IgE on mast cells.'],
  },
  uwc_im038: {
    'Neutrophil infiltration': ['', 'Hours after injury, when pus or an acute exudate forms.'],
    'Antibody production': ['', 'Days to weeks after a new antigen, as in a vaccine response.'],
    'Platelet aggregation': ['', 'Primary hemostasis after a vessel is cut.'],
  },
  uwc_im083: {
    'C3a': ['', 'Anaphylatoxin effects: mast cell histamine release and vasodilation.'],
    'C5a': ['', 'Neutrophil chemotaxis to a site of infection.'],
    'C5b-9': ['', 'Lysis of Neisseria; deficiency causes recurrent Neisseria infections.'],
  },
  uwc_im048: {
    'CH50 low, AH50 normal': ['Terminal component loss lowers both tests.', 'Classical pathway defect (C1, C2 or C4 deficiency).'],
    'CH50 normal, AH50 low': ['Terminal component loss lowers both tests.', 'Alternative pathway defect (factor B, factor D or properdin).'],
    'Both high': ['Complement is low, not high.', 'Acute phase response during inflammation.'],
  },
  uwc_im095: {
    'Lacks C1 esterase inhibitor': ['That causes angioedema, not Neisseria infections.', 'Recurrent nonitchy swelling of the face, limbs or gut with low C4.'],
    'Lacks NADPH oxidase': ['That causes catalase-positive infections, not Neisseria.', 'Chronic granulomatous disease with Staph aureus or Aspergillus abscesses.'],
    'Lacks CD18': ['That causes infections without pus and delayed cord separation.', 'Leukocyte adhesion deficiency type 1.'],
  },
  uwc_im035: {
    'High IgE': ['', 'Allergic angioedema with hives and itching after a trigger.'],
    'Low C3 only': ['', 'Alternative pathway consumption, eg post-streptococcal or C3 glomerulopathy.'],
    'High tryptase': ['', 'Anaphylaxis or systemic mastocytosis.'],
  },
  uwc_im041: {
    'Calcium channel blockers': ['They do not raise bradykinin.', 'Ankle edema as a side effect of amlodipine, unrelated to bradykinin.'],
    'Thiazides': ['They do not affect bradykinin.', 'Avoid in gout or sulfa allergy, not angioedema.'],
    'Beta-blockers': ['They do not raise bradykinin.', 'Avoid in asthma or when using epinephrine for anaphylaxis.'],
  },
  uwc_im104: {
    'Alternative pathway on bacteria': ['That would lower factor B with C3, but C4 would be normal.', 'Low C3 with normal C4, eg C3 nephritic factor or post-streptococcal GN.'],
    'Mannose on bacteria': ['', 'MBL deficiency with recurrent infections in infancy.'],
    'C1 inhibitor deficiency': ['', 'Hereditary angioedema with low C4 and swelling without hives.'],
  },
  uwc_im039: {
    'Common gamma chain': ['Gene therapy here targets the enzyme; common gamma chain is a receptor.', 'X-linked SCID in a boy, the most common form.'],
    'Bruton tyrosine kinase': ['', 'X-linked agammaglobulinemia with no B cells.'],
    'CD40 ligand': ['', 'X-linked hyper-IgM syndrome with PCP.'],
  },
  uwc_im109: {
    'DiGeorge syndrome': ['', '22q11 deletion: hypocalcemic tetany, conotruncal heart defect and absent thymus.'],
    'Bruton agammaglobulinemia': ['Bruton spares T cells, so thrush and diarrhea from opportunists are not typical.', 'Boy with sinopulmonary bacterial infections after 6 months and no B cells.'],
    'Chronic granulomatous disease': ['', 'Catalase-positive abscesses with an abnormal DHR test.'],
  },
  uwc_im050: {
    'CD3': ['', 'SCID or DiGeorge, with absent T cells.'],
    'CD18': ['', 'Delayed umbilical cord separation and infections without pus.'],
    'CD40 ligand': ['', 'Boy with PCP, high IgM and low IgG/IgA.'],
  },
  uwc_im115: {
    'All immunoglobulins low': ['B cells still make IgM without CD40 signalling.', 'Bruton agammaglobulinemia or SCID.'],
    'Low IgA only': ['IgG is also low when switching fails.', 'Selective IgA deficiency: mostly well, with anaphylaxis to blood products.'],
    'High IgG and IgA, low IgM': ['The block is in switching, so IgM is the one that is high.', 'Never typical; selective IgM deficiency is rare.'],
  },
  uwc_im121: {
    'Large germinal centres': ['', 'Reactive follicular hyperplasia after infection.'],
    'Absent paracortex': ['', 'DiGeorge syndrome or SCID, with no T cells.'],
    'Granulomas': ['', 'TB, fungal infection, sarcoidosis or CGD.'],
  },
  uwc_im124: {
    'Myeloperoxidase': ['', 'Candida infections with a normal DHR test (MPO deficiency).'],
    'LYST': ['A lysosomal trafficking defect, with giant granules and albinism.', 'Chediak-Higashi syndrome.'],
    'Adenosine deaminase': ['', 'Autosomal recessive SCID.'],
  },
  uwc_im044: {
    'Streptococcus pyogenes': ['', 'Pharyngitis or impetigo in a healthy child.'],
    'Streptococcus pneumoniae': ['', 'Asplenia, sickle cell disease or antibody deficiency.'],
    'Haemophilus influenzae': ['', 'Bruton agammaglobulinemia or asplenia.'],
  },
  uwc_im090: {
    'Low neutrophil count': ['', 'Neutropenia from chemotherapy or cyclic neutropenia.'],
    'Low antibody levels': ['', 'Bruton agammaglobulinemia or CVID.'],
    'Giant neutrophil granules': ['That is a lysosomal trafficking defect, not CD18 loss.', 'Chediak-Higashi syndrome with albinism and neuropathy.'],
  },
  uwc_im055: {
    'Chronic granulomatous disease': ['', 'Catalase-positive abscesses with a negative DHR test.'],
    'Leukocyte adhesion deficiency': ['', 'Delayed cord separation and no pus.'],
    'Wiskott-Aldrich syndrome': ['', 'Boy with eczema, infections and small platelets.'],
  },
  uwc_im087: {
    'Immune thrombocytopenia': ['', 'Isolated low platelets with petechiae after a viral illness.'],
    'Hyper-IgE syndrome': ['', 'Cold abscesses, coarse face, retained teeth and eczema.'],
    'DiGeorge syndrome': ['', 'Hypocalcemia, heart defect and absent thymus.'],
  },
  uwc_im081: {
    'All immunoglobulins low': ['', 'Bruton agammaglobulinemia or SCID.'],
    'High IgM, others low': ['That is a class-switch defect.', 'Hyper-IgM syndrome (CD40L deficiency).'],
    'Absent IgA, others normal': ['That is selective IgA deficiency.', 'Anaphylaxis to blood products and sinopulmonary infections.'],
  },
  uwc_im091: {
    'Follicles': ['', 'Bruton agammaglobulinemia, with no B cells.'],
    'Germinal centres': ['', 'Hyper-IgM syndrome or Bruton agammaglobulinemia.'],
    'Medullary cords': ['', 'A question about where plasma cells sit in a node.'],
  },
  uwc_im071: {
    'MHC I presentation to CD8 cells': ['That is a TAP defect (bare lymphocyte type I), with low CD8 cells.', 'TAP deficiency with recurrent respiratory infections.'],
    'NADPH oxidase killing': ['', 'Chronic granulomatous disease.'],
    'Complement activation': ['', 'Complement factor deficiency.'],
  },
  uwc_im046: {
    'Terminal complement': ['Terminal complement loss causes Neisseria, not mycobacteria.', 'Recurrent meningococcal infections.'],
    'Antibody production': ['', 'Bruton agammaglobulinemia or CVID.'],
    'NADPH oxidase': ['', 'Chronic granulomatous disease.'],
  },
  uwc_im122: {
    'Interleukin-4': ['', 'Promoting allergy (IgE) and Th2 responses.'],
    'Interleukin-10': ['', 'Dampening inflammation.'],
    'Interleukin-12': ['', 'A patient lacking IL-12 itself, with an intact receptor.'],
  },
  uwc_im019: {
    'Thymic T-cell maturation': ['The thymus was not removed.', 'DiGeorge syndrome or thymectomy in infancy.'],
    'Marrow neutrophil production': ['Neutrophil production is unaffected by trauma surgery.', 'Neutropenia after chemotherapy.'],
    'Hepatic complement synthesis': ['The liver was not removed.', 'Liver failure lowering complement.'],
  },
};
