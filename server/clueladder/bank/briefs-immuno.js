'use strict';
/**
 * The brief shown after an Immunology case is revealed, so a round teaches.
 * 'Diagnosis name': [what it is, high-yield point, high-yield point]
 * Names must match the bank exactly; check.js fails on a missing or stray one.
 * Written in our own words to First Aid's facts.
 */
module.exports = {
  // B-cell disorders
  'X-linked agammaglobulinemia': ['A BTK tyrosine kinase defect stops B-cell maturation; X-linked recessive (boys).', 'Recurrent bacterial and enteroviral infections after 6 months, when maternal IgG wanes.', 'No B cells, all Ig classes low, absent tonsils and lymph nodes; no live vaccines.'],
  'Selective IgA deficiency': ['The most common primary immunodeficiency; low IgA with normal IgG and IgM.', 'Mostly asymptomatic; Airway and GI infections (giardiasis), Autoimmunity (celiac), Atopy.', 'Anaphylaxis to IgA in blood products; false-negative IgA celiac tests.'],
  'Common variable immunodeficiency': ['A defect in B-cell differentiation; cause usually unknown.', 'Usually diagnosed after puberty: sinopulmonary infections, bronchiectasis.', 'Low plasma cells and immunoglobulins; raised risk of autoimmunity and lymphoma.'],

  // T-cell disorders
  'DiGeorge syndrome': ['22q11 microdeletion: the 3rd and 4th pharyngeal pouches fail → no thymus or parathyroids.', 'CATCH-22: Cardiac (conotruncal), Abnormal facies, Thymic hypoplasia, Cleft palate, Hypocalcemia.', 'Low T cells, PTH and calcium (tetany); no thymic shadow on CXR.'],
  'IL-12 receptor deficiency': ['Autosomal recessive; a weak Th1 response with low IFN-γ.', 'Disseminated mycobacterial and fungal infections, sometimes after BCG.', 'The most common cause of Mendelian susceptibility to mycobacterial disease.'],
  'Hyper-IgE syndrome': ['Autosomal dominant STAT3 mutation → no Th17 cells → neutrophils are not recruited.', 'ABCDEF: cold staph Abscesses, retained Baby teeth, Coarse facies, Dermatologic (eczema), high IgE, Fractures.', 'High IgE and eosinophils ("Job STAT!").'],
  'Chronic mucocutaneous candidiasis': ['T-cell dysfunction against Candida.', 'Persistent noninvasive Candida of skin, nails and mucous membranes.', 'No skin reaction or in-vitro T-cell response to Candida; classic form from AIRE defects.'],
  'Autoimmune polyendocrine syndrome type 1': ['AIRE deficiency → failed negative selection in the thymic medulla.', 'Chronic mucocutaneous candidiasis, Hypoparathyroidism, Adrenal insufficiency, Recurrent Candida.', '"Without AIRE, your body will CHAR".'],
  'IPEX syndrome': ['X-linked FOXP3 deficiency → no regulatory T cells → autoimmunity.', 'Immune dysregulation, Polyendocrinopathy, Enteropathy.', 'Diabetes in male infants, eczema-like dermatitis, nail dystrophy.'],
  'Bare lymphocyte syndrome': ['Autosomal recessive loss of MHC expression.', 'Type I (TAP): low MHC I and CD8 cells, chronic respiratory infections, normal Ig.', 'Type II: low MHC II and CD4 cells, SCID-like infections, low Ig; stem cell transplant.'],

  // Combined
  'Severe combined immunodeficiency': ['Absent T cells and dysfunctional B cells.', 'Causes: IL-2R γ-chain (X-linked, most common), ADA deficiency (AR), RAG (VDJ recombination).', 'Thrush, diarrhea, failure to thrive, opportunistic infections; low TRECs on newborn screen; no thymic shadow.'],
  'Adenosine deaminase deficiency': ['An autosomal recessive form of SCID.', 'Toxic dATP accumulates in lymphocytes and inhibits ribonucleotide reductase.', 'Absent T, B and NK cells; treated with stem cell transplant, enzyme replacement or gene therapy.'],
  'Ataxia-telangiectasia': ['Autosomal recessive ATM defect: DNA damage is not detected, so the cell cycle does not halt.', 'Triad: cerebellar Ataxia, spider Angiomas (telangiectasias), IgA deficiency.', 'High AFP, low IgA/IgG/IgE; radiation sensitivity; lymphoma and leukemia risk.'],
  'Hyper-IgM syndrome': ['Usually defective CD40L on helper T cells → B cells cannot class switch; X-linked recessive.', 'Severe pyogenic infections plus Pneumocystis, Cryptosporidium, CMV.', 'Normal or high IgM, very low IgG/IgA/IgE; no germinal centers.'],
  'Wiskott-Aldrich syndrome': ['X-linked WAS mutation: leukocytes and platelets cannot reorganize actin.', 'WATER: Wiskott-Aldrich, Thrombocytopenia, Eczema, Recurrent infections.', 'Small, few platelets; high IgE and IgA, low IgM; risk of autoimmunity and malignancy.'],

  // Phagocyte
  'Leukocyte adhesion deficiency': ['Autosomal recessive defect of the LFA-1 integrin (CD18) → neutrophils cannot migrate.', 'Delayed umbilical cord separation (>30 days), no pus, poor wound healing.', 'Neutrophilia in blood but none at infection sites.'],
  'Chédiak-Higashi syndrome': ['Autosomal recessive LYST defect: microtubules fail and phagosomes cannot fuse with lysosomes.', 'PLAIN: Progressive neurodegeneration, Lymphohistiocytosis, Albinism, Infections, Neuropathy.', 'Giant granules in neutrophils and platelets; pancytopenia; mild bleeding.'],
  'Chronic granulomatous disease': ['NADPH oxidase defect → no respiratory burst in neutrophils; X-linked most common.', 'Infections with catalase-positive organisms (S aureus, Serratia, Nocardia, Burkholderia, Aspergillus).', 'Abnormal dihydrorhodamine test; nitroblue tetrazolium stays yellow; granulomas.'],

  // Complement
  'Hereditary angioedema': ['C1 inhibitor deficiency → unregulated kallikrein → excess bradykinin.', 'Nonitchy swelling of face, airway and gut without hives; low C4.', 'ACE inhibitors are contraindicated; ecallantide, icatibant.'],
  'Terminal complement deficiency': ['Deficiency of C5-C9, so no membrane attack complex.', 'Recurrent Neisseria bacteremia and meningitis.', 'CH50 and AH50 both low.'],
  'Early complement deficiency': ['Deficiency of C1-C4.', 'Recurrent pyogenic sinus and respiratory infections.', 'Immune complexes are not cleared → raised SLE risk ("SLEarly"); CH50 low.'],

  // Hypersensitivity
  'Anaphylaxis': ['Type I hypersensitivity: allergen crosslinks preformed IgE on mast cells → immediate degranulation.', 'Histamine, tryptase (a marker of mast cell activation), leukotrienes; later eosinophils.', 'Urticaria, angioedema, bronchospasm, hypotension; IM epinephrine.'],
  'Serum sickness': ['The prototypic type III (immune complex) reaction, 1-2 weeks after a foreign protein.', 'Fever, urticaria, arthralgia, proteinuria, lymphadenopathy.', 'Low C3/C4; drugs (penicillin, monoclonal antibodies) and hepatitis B.'],
  'Arthus reaction': ['A local type III reaction when antigen is injected into someone with circulating IgG.', 'Swelling and necrosis at a booster injection site hours later.', 'Fibrinoid necrosis with complement activation.'],
  'Allergic contact dermatitis': ['Type IV (delayed, T-cell) hypersensitivity to a touched antigen.', 'Poison ivy, nickel; appears 48-72 hours after contact.', 'Diagnosed by patch test ("4 T\'s: T cells, Transplant, TB test, Touching").'],
  'DRESS syndrome': ['A severe delayed (type IV) drug reaction with eosinophilia and systemic symptoms.', 'Fever, rash, facial edema, lymphadenopathy, hepatitis weeks after starting the drug.', 'Anticonvulsants, allopurinol (HLA-B*58:01), sulfonamides.'],

  // Transfusion
  'Acute hemolytic transfusion reaction': ['Type II: recipient anti-A/anti-B destroy donor red cells with complement.', 'Minutes to 24 h: fever, hypotension, flank pain, hemoglobinuria, DIC.', 'Positive direct Coombs, low haptoglobin; usually clerical error.'],
  'Febrile nonhemolytic transfusion reaction': ['Cytokines from donor white cells (released in storage or by recipient anti-HLA).', 'Fever and chills within 4 hours with no hemolysis.', 'A diagnosis of exclusion; prevented with leukoreduced blood.'],
  'Allergic transfusion reaction': ['Type I: recipient IgE against donor plasma proteins.', 'Urticaria, pruritus, wheezing during or within 4 hours; no fever.', 'Anti-IgA in IgA-deficient recipients can cause anaphylaxis.'],

  // Transplant
  'Hyperacute transplant rejection': ['Pre-existing recipient antibodies against donor antigens (type II) within minutes.', 'Complement activation → widespread graft thrombosis, ischemia, fibrinoid necrosis.', 'The graft must be removed.'],
  'Acute transplant rejection': ['Weeks to months: CD8+/CD4+ T cells against donor MHC (cellular, type IV) or new antibodies (humoral, C4d).', 'Vasculitis of graft vessels with a dense lymphocytic infiltrate.', 'Prevented and reversed with immunosuppressants.'],
  'Chronic transplant rejection': ['Months to years: recipient T cells respond to donor peptides; type II and IV.', 'Arteriosclerosis, vascular smooth muscle proliferation, atrophy, fibrosis.', 'Chronic allograft nephropathy, bronchiolitis obliterans, accelerated atherosclerosis (heart), vanishing bile ducts.'],
  'Graft-versus-host disease': ['Donor immunocompetent T cells attack host tissues (type IV).', 'Rash, jaundice, diarrhea, hepatosplenomegaly; after bone marrow or liver transplant.', 'Graft-versus-tumor benefit in leukemia; irradiate blood for immunocompromised patients.'],

  // Lymphoid organs
  'Thymoma': ['A neoplasm of thymic epithelium in the anterior mediastinum.', 'Associated with myasthenia gravis and pure red cell aplasia.', 'Also SVC syndrome and Good syndrome (hypogammaglobulinemia).'],
  'Asplenia': ['Loss of the spleen (surgery or autosplenectomy in sickle cell) impairs clearance of encapsulated bacteria.', 'Risk of overwhelming sepsis from S pneumoniae, H influenzae, N meningitidis.', 'Howell-Jolly bodies, target cells; vaccinate against encapsulated organisms.'],
};
