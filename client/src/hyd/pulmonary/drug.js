// Original Step 1 questions. Page references use the printed pages in pulmo.pdf.
export default [
  {
    "id": "allergy",
    "name": "Histamine & congestion",
    "pages": "704",
    "rows": [
      {
        "id": "diphenhydramine",
        "drug": "Diphenhydramine",
        "target": "First-generation H1 blocker",
        "stem": "A traveler treats allergies with an over-the-counter tablet. She develops **drowsiness, blurry vision and urinary retention**.",
        "rapid": "Which sedating H1 blocker can also relieve acute dystonia through antimuscarinic activity?",
        "why": "This lipophilic antihistamine enters the brain and also blocks muscarinic receptors.",
        "pearl": "Older adults are especially vulnerable to confusion and falls."
      },
      {
        "id": "fexofenadine",
        "drug": "Fexofenadine",
        "target": "Peripheral H1 blocker",
        "stem": "A driver takes a daily tablet for seasonal sneezing. The drug is an **H1 inverse agonist with minimal brain penetration**.",
        "rapid": "Which second-generation allergy drug has little sedation and reduced absorption with fruit juice?",
        "why": "Limited access to central histamine receptors reduces sedation while peripheral H1 blockade relieves itching.",
        "pearl": "Apple and grapefruit juice can reduce intestinal uptake."
      },
      {
        "id": "pseudoephedrine",
        "drug": "Pseudoephedrine",
        "target": "Oral sympathomimetic",
        "stem": "A patient buys an oral decongestant from behind the pharmacy counter. Nasal airflow improves but **insomnia, jitteriness and elevated blood pressure** follow.",
        "rapid": "Which oral decongestant can release norepinephrine and cause troublesome CNS stimulation?",
        "why": "Adrenergic stimulation constricts nasal vessels but can also raise systemic blood pressure and cause restlessness.",
        "pearl": "Use warrants caution in people with uncontrolled hypertension."
      },
      {
        "id": "phenylephrine",
        "drug": "Phenylephrine",
        "target": "Direct alpha-1 agonist",
        "stem": "A patient has used a nasal spray for ten days. A **selective alpha-1 agonist** now gives only brief relief before worse congestion.",
        "rapid": "Which topical decongestant can cause rebound stuffiness and is also used to dilate pupils without cycloplegia?",
        "why": "Direct vascular smooth muscle contraction temporarily reduces nasal mucosal swelling.",
        "pearl": "Repeated topical dosing can cause rhinitis medicamentosa."
      }
    ]
  },
  {
    "id": "bronchi",
    "name": "Inhaled bronchodilators",
    "pages": "704–706",
    "rows": [
      {
        "id": "albuterol",
        "drug": "Albuterol",
        "target": "Short-acting beta-2 agonist",
        "stem": "A patient with episodic wheeze uses a rescue inhaler. Breathing improves within minutes, but repeated doses cause **tremor and transient hypokalemia**.",
        "rapid": "Which short-acting inhaled beta agonist also shifts potassium into skeletal muscle?",
        "why": "Beta-2 stimulation raises smooth muscle cAMP and increases cellular potassium uptake.",
        "pearl": "Frequent reliever use should prompt a review of asthma control."
      },
      {
        "id": "salmeterol",
        "drug": "Salmeterol",
        "target": "Long-acting beta-2 agonist",
        "stem": "An asthma inhaler combines fluticasone with a **slow-onset beta agonist lasting about 12 hours**. The patient is told to keep a separate reliever.",
        "rapid": "Which LABA has a slower onset than formoterol and is paired with fluticasone for maintenance?",
        "why": "Prolonged beta-2 receptor stimulation maintains bronchodilation but onset is too slow for rescue.",
        "pearl": "In asthma this drug requires concurrent inhaled corticosteroid therapy."
      },
      {
        "id": "ipratropium",
        "drug": "Ipratropium",
        "target": "Short-acting muscarinic blocker",
        "stem": "During a severe asthma attack, the emergency team adds a nebulized drug to albuterol. It **blocks vagal bronchoconstriction for several hours**.",
        "rapid": "Which short-acting inhaled antimuscarinic is often combined with albuterol during a COPD flare?",
        "why": "Transient muscarinic blockade reduces acetylcholine-mediated airway smooth muscle contraction.",
        "pearl": "A dry mouth can occur despite limited systemic absorption."
      },
      {
        "id": "tiotropium",
        "drug": "Tiotropium",
        "target": "Long-acting muscarinic blocker",
        "stem": "A patient with COPD starts a maintenance inhaler. It **dissociates slowly from airway M3 receptors** and is taken once daily.",
        "rapid": "Which once-daily LAMA provides prolonged protection from vagally mediated bronchospasm?",
        "why": "Sustained M3 receptor blockade reduces bronchoconstriction throughout the day.",
        "pearl": "A LAMA can be combined with a LABA and inhaled steroid in selected patients with COPD."
      }
    ]
  },
  {
    "id": "control",
    "name": "Inflammation & leukotrienes",
    "pages": "704–705",
    "rows": [
      {
        "id": "budesonide",
        "drug": "Budesonide",
        "target": "Inhaled glucocorticoid",
        "stem": "A patient using a combination inhaler with formoterol develops removable white oral plaques. The second ingredient **suppresses inflammatory gene transcription**.",
        "rapid": "Which inhaled steroid is paired with formoterol in asthma maintenance and reliever regimens?",
        "why": "Glucocorticoid receptor activation suppresses inflammatory signaling but can weaken local defense against Candida.",
        "pearl": "Rinsing and spitting after inhalation reduces thrush risk."
      },
      {
        "id": "montelukast",
        "drug": "Montelukast",
        "target": "CysLT1 antagonist",
        "stem": "A teenager takes a once-daily tablet to prevent exercise-related wheezing. It **blocks the airway receptor for LTD4** without inhibiting leukotriene synthesis.",
        "rapid": "Which leukotriene receptor blocker carries a boxed warning for serious neuropsychiatric effects?",
        "why": "Blocking cysteinyl leukotriene receptors reduces bronchoconstriction and mucosal edema.",
        "pearl": "This preventive agent cannot reverse an acute attack."
      },
      {
        "id": "zileuton",
        "drug": "Zileuton",
        "target": "5-lipoxygenase inhibitor",
        "stem": "An adult with asthma and nasal polyps starts an oral agent that **lowers both LTB4 and LTC4 production**. Liver enzymes are monitored.",
        "rapid": "Which asthma drug prevents leukotriene synthesis upstream of both LTB4 and the cysteinyl leukotrienes?",
        "why": "Inhibiting 5-lipoxygenase prevents conversion of arachidonic acid into leukotriene precursors.",
        "pearl": "Hepatotoxicity limits use and warrants liver monitoring."
      },
      {
        "id": "cromolyn",
        "drug": "Cromolyn",
        "target": "Mast cell stabilizer",
        "stem": "Before an anticipated allergen exposure, a patient uses a preventive drug that **limits mast cell granule release** without directly relaxing bronchi.",
        "rapid": "Which inhaled prophylactic agent stabilizes mast cells but cannot relieve established bronchospasm?",
        "why": "Preventing degranulation reduces immediate release of histamine and other allergic mediators.",
        "pearl": "Its preventive effect depends on use before the trigger."
      }
    ]
  },
  {
    "id": "immune",
    "name": "Asthma biologics",
    "pages": "704–705",
    "rows": [
      {
        "id": "omalizumab",
        "drug": "Omalizumab",
        "target": "Anti-IgE antibody",
        "stem": "A patient has severe allergic asthma and perennial allergen sensitization. The new antibody **keeps free IgE from binding Fc epsilon RI**.",
        "rapid": "Which asthma biologic binds circulating IgE and can also treat chronic spontaneous urticaria?",
        "why": "Binding free IgE reduces loading of high-affinity receptors on mast cells and basophils.",
        "pearl": "Dose selection in allergic asthma considers pretreatment IgE and body weight."
      },
      {
        "id": "mepolizumab",
        "drug": "Mepolizumab",
        "target": "Anti-IL-5 antibody",
        "stem": "Despite high-dose inhaled therapy, an adult has eosinophilic exacerbations. A subcutaneous antibody **neutralizes the IL-5 ligand itself**.",
        "rapid": "Which subcutaneous anti-IL-5 therapy is also used in eosinophilic granulomatosis with polyangiitis?",
        "why": "Sequestering IL-5 reduces signaling required for eosinophil growth and survival.",
        "pearl": "Reslizumab also binds the ligand but is given intravenously."
      },
      {
        "id": "benralizumab",
        "drug": "Benralizumab",
        "target": "Anti-IL-5 receptor antibody",
        "stem": "A patient with severe asthma shows profound eosinophil depletion. The antibody **binds IL-5 receptor alpha and recruits natural killer cells**.",
        "rapid": "Which biologic targets the eosinophil surface receptor for IL-5 and triggers antibody-dependent cytotoxicity?",
        "why": "Receptor binding marks eosinophils for destruction by immune effector cells.",
        "pearl": "Direct receptor targeting distinguishes this drug from IL-5 ligand neutralizers."
      },
      {
        "id": "dupilumab",
        "drug": "Dupilumab",
        "target": "Anti-IL-4 receptor antibody",
        "stem": "An adult with eczema, nasal polyps and uncontrolled asthma receives an antibody that **interrupts both IL-4 and IL-13 signaling**.",
        "rapid": "Which biologic targets a shared receptor subunit in asthma and atopic dermatitis?",
        "why": "The IL-4 receptor alpha chain participates in signaling by both type 2 cytokines.",
        "pearl": "Blocking this pathway also benefits some patients with eosinophilic esophagitis."
      }
    ]
  },
  {
    "id": "other",
    "name": "Oral drugs & cough remedies",
    "pages": "688, 704–705",
    "rows": [
      {
        "id": "theophylline",
        "drug": "Theophylline",
        "target": "Methylxanthine",
        "stem": "A patient on an older oral bronchodilator develops vomiting and tachyarrhythmia after starting ciprofloxacin. The drug has **a narrow therapeutic range and antagonizes adenosine**.",
        "rapid": "Which methylxanthine can cause seizures when CYP1A2 inhibition raises its serum concentration?",
        "why": "Reduced hepatic clearance can cause toxic accumulation with both cardiac and neurologic effects.",
        "pearl": "Phosphodiesterase inhibition contributes to its bronchodilator activity."
      },
      {
        "id": "roflumilast",
        "drug": "Roflumilast",
        "target": "Selective PDE4 inhibitor",
        "stem": "A patient with severe COPD, chronic bronchitis and frequent exacerbations starts an oral add-on. The agent **increases cAMP in inflammatory cells** and causes weight loss.",
        "rapid": "Which oral PDE4 inhibitor reduces exacerbations in selected patients with severe chronic bronchitic COPD?",
        "why": "Selective PDE4 inhibition limits cAMP breakdown and suppresses inflammatory activity.",
        "pearl": "Diarrhea and weight loss can limit use."
      },
      {
        "id": "dextromethorphan",
        "drug": "Dextromethorphan",
        "target": "Central antitussive",
        "stem": "A patient taking an SSRI develops agitation, sweating and clonus after excessive cough syrup. Its active ingredient **antagonizes NMDA receptors at high doses**.",
        "rapid": "Which nonprescription cough suppressant can cause dissociation and serotonergic toxicity when misused?",
        "why": "This antitussive has serotonergic activity and can produce dissociation through NMDA antagonism.",
        "pearl": "Clonus and hyperreflexia help identify serotonin toxicity."
      },
      {
        "id": "methylene_blue",
        "drug": "Methylene blue",
        "target": "Redox antidote",
        "stem": "After benzocaine exposure, a patient has cyanosis and chocolate-colored blood. An IV drug **uses NADPH to restore functional ferrous heme**.",
        "rapid": "Which antidote for symptomatic acquired methemoglobinemia can cause hemolysis in G6PD deficiency?",
        "why": "NADPH reduces the drug to an electron donor that converts ferric heme back to ferrous heme.",
        "pearl": "In G6PD deficiency insufficient NADPH can impair treatment and increase hemolysis risk."
      }
    ]
  },
  {
    "id": "pah",
    "name": "Pulmonary arterial hypertension",
    "pages": "706",
    "rows": [
      {
        "id": "bosentan",
        "drug": "Bosentan",
        "target": "Endothelin receptor antagonist",
        "stem": "A patient with pulmonary arterial hypertension starts an oral drug that **blocks both ETA and ETB receptors**. Monthly liver testing is arranged.",
        "rapid": "Which dual endothelin antagonist used in PAH requires regular aminotransferase monitoring?",
        "why": "Blocking endothelin signaling reduces pulmonary vasoconstriction and vascular resistance.",
        "pearl": "Hepatotoxicity and embryo-fetal toxicity are important safety concerns."
      },
      {
        "id": "sildenafil",
        "drug": "Sildenafil",
        "target": "PDE5 inhibitor",
        "stem": "A patient with PAH takes an oral drug that **prolongs nitric oxide signaling by reducing cGMP breakdown**. The clinician warns against nitrates.",
        "rapid": "Which pulmonary vasodilator also treats erectile dysfunction and can cause profound hypotension with nitrates?",
        "why": "Inhibiting PDE5 preserves cGMP in vascular smooth muscle and promotes relaxation.",
        "pearl": "Nitrates increase cGMP synthesis, making the combination dangerous."
      },
      {
        "id": "epoprostenol",
        "drug": "Epoprostenol",
        "target": "Prostacyclin therapy",
        "stem": "A patient with advanced PAH starts a continuous IV infusion that causes **jaw pain, flushing and reduced platelet aggregation**.",
        "rapid": "Which very short-lived prostacyclin therapy for PAH requires uninterrupted intravenous infusion?",
        "why": "Activation of prostacyclin receptors raises cAMP and relaxes pulmonary arterial smooth muscle.",
        "pearl": "Sudden interruption can cause rapid rebound pulmonary hypertension."
      },
      {
        "id": "sotatercept",
        "drug": "Sotatercept",
        "target": "Activin ligand trap",
        "stem": "A patient with PAH starts an injected fusion protein. Follow-up shows **higher hemoglobin, falling platelets and epistaxis**.",
        "rapid": "Which PAH drug traps activin-family ligands to counter pulmonary vascular remodeling?",
        "why": "An activin receptor domain fused to an antibody fragment binds selected ligands that promote remodeling.",
        "pearl": "Hemoglobin and platelets require monitoring during treatment."
      }
    ]
  }
];
