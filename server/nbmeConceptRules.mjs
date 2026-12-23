// Each line is a concept name followed by its alternative focus patterns.
const groups = String.raw`
Sensitivity and specificity|sensitivity (?:and|of|or)|specificity (?:and|of|or)|false (?:negatives?|positives?)|true (?:positive|negative) rate|^sensitivity(?= )|^specificity(?= )
Predictive values|(?:positive|negative) predictive value|predictive value of a (?:positive|negative) test|ppv|npv
Relative risk|relative risk|risk ratio
Odds ratios|odds ratio
Absolute risk reduction and NNT|absolute risk reduction|number needed to (?:treat|harm)|nnt|attributable risk
Statistical power and errors|type (?:i{1,2}|[12]) error|statistical power|power of (?:the|this|a) study|beta error|alpha error
Confidence intervals|confidence interval
Study design — cohort studies|(?:prospective |retrospective )?cohort(?: study)?
Study design — case-control studies|case control(?: study)?
Study design — randomized trials|randomi[sz]ed (?:controlled |clinical )?trial|random allocation|randomization
Study design — cross-sectional studies|cross sectional study
Bias in research|lead time bias|selection bias|recall bias|measurement bias|length time bias|reporting bias|observer bias|sampling bias|survivorship bias
Confounding|confound(?:ing|er|ers)|confounding variables?
Normal distributions|standard deviation|standard error of the mean|normal distribution
Stages of change|precontemplation|pre contemplation|contemplation|stages? of change|transtheoretical model
Informed consent|informed consent|obtain consent|patient autonomy
Decision-making capacity|decision making capacity|capacity to (?:consent|make|refuse)|competence to
Surrogate decision-making|substituted judgment|surrogate decision|durable power of attorney|advance directive|living will
Confidentiality|confidentiality|patient privacy|breach of confidence
Medical error disclosure|medical error|disclose the error|disclosure of errors
Defense mechanisms|defense mechanism|reaction formation|sublimation|intellectualization|displacement of feelings|rationalization|repression|projecti(?:on|ng) of
Major depressive disorder|major depress(?:ion|ive disorder|ive episode)|mdd
Bipolar disorder|bipolar (?:i |ii )?disorder|manic episode|hypomania
Schizophrenia spectrum|schizophreni[ac]|schizophreniform|schizoaffective
Panic disorder|panic disorder|panic attacks?
Post-traumatic stress disorder|post ?traumatic stress|ptsd
Obsessive-compulsive disorder|obsessive compulsive disorder|ocd
ADHD|attention deficit|adhd
Autism spectrum disorder|autism|autistic disorder
Borderline personality disorder|borderline personality|^borderline(?= )
Anorexia nervosa|anorexia nervosa
Bulimia nervosa|bulimia nervosa
Opioid intoxication and withdrawal|heroin|opioid (?:overdose|intoxication|withdrawal|toxicity)|naloxone|methadone|buprenorphine
Alcohol withdrawal|alcohol withdrawal|delirium tremens|withdrawal from alcohol
Cocaine effects|cocaine
Antipsychotic adverse effects|tardive dyskinesia|neuroleptic malignant syndrome|akathisia|acute dystonia|extrapyramidal
Serotonergic antidepressants|selective serotonin reuptake|ssris?|fluoxetine|sertraline|paroxetine|citalopram
Tricyclic antidepressants|tricyclic antidepressants?|amitriptyline|imipramine
Benzodiazepines|benzodiazepines?|diazepam|lorazepam|alprazolam|flumazenil|midazolam
Parkinson disease|parkinsons? disease|substantia nigra|levodopa|carbidopa|bradykinesia
Alzheimer disease|alzheimers? disease|neurofibrillary tangles|beta amyloid|amyloid precursor protein
Huntington disease|huntingtons? disease|huntingtin|caudate atrophy
Multiple sclerosis|multiple sclerosis|oligoclonal bands
Myasthenia gravis|myasthenia gravis|pyridostigmine|edrophonium|antibodies (?:to|against) (?:the )?acetylcholine receptor
Guillain–Barré syndrome|guillain barr[eé]|acute inflammatory demyelinating
Amyotrophic lateral sclerosis|amyotrophic lateral sclerosis|motor neuron disease
Duchenne and Becker dystrophy|duchenne|becker muscular|dystrophin
Seizure disorders|absence seizures?|temporal lobe epilepsy|generalized tonic clonic seizure|status epilepticus|epilepsy
Antiseizure drugs|phenytoin|ethosuximide|valpro(?:ic acid|ate)|carbamazepine|lamotrigine|levetiracetam
Cerebral artery territories|(?:anterior|middle|posterior) cerebral(?: artery)?|posterior inferior cerebellar|lateral medullary syndrome|lenticulostriate
Intracranial hemorrhage|(?:subdural|epidural|subarachnoid|intracerebral) (?:hematoma|hemorrhage)|bridging veins|middle meningeal artery
Visual pathways|homonymous|hemianop(?:sia|ia)|optic (?:chiasm|tract|radiation)|quadrantanopia|bitemporal
Spinal cord tracts|spinothalamic|corticospinal|dorsal columns?|brown s[eé]quard|anterior white commissure|posterior columns?
Cerebellar function|cerebellum|cerebellar (?:vermis|hemisphere|ataxia)|purkinje cells
Hydrocephalus|hydrocephalus|cerebral aqueduct|aqueductal stenosis
Horner syndrome|horners? syndrome|ptosis.{0,30}miosis|miosis.{0,30}ptosis
Brachial plexus injury|brachial plexus|erbs? palsy|klumpke|upper trunk|lower trunk
Median nerve injury|median nerve|carpal tunnel|thenar eminence|opponens pollicis
Radial nerve injury|radial nerve|wrist drop|posterior interosseous nerve
Ulnar nerve injury|ulnar nerve|interossei|claw hand|guyon canal
Common fibular nerve injury|(?:common|deep|superficial) (?:peroneal|fibular)|foot drop
Rotator cuff|supraspinatus|infraspinatus|teres minor|subscapularis|rotator cuff
Inguinal and femoral hernias|(?:inguinal|femoral) hernia|inferior epigastric (?:artery|vessels)|processus vaginalis
Recurrent laryngeal nerve|recurrent laryngeal|posterior cricoarytenoid
Aortic stenosis|aortic (?:valve )?stenosis|calcific aortic|bicuspid aortic
Aortic regurgitation|aortic (?:valve )?(?:regurgitation|insufficiency)|water hammer pulse
Mitral stenosis|mitral (?:valve )?stenosis|opening snap
Mitral regurgitation and prolapse|mitral (?:valve )?(?:prolapse|regurgitation|insufficiency)|rupture of (?:the )?papillary
Infective endocarditis|(?:infective|infectious|bacterial|subacute) endocarditis|valvular vegetations
Rheumatic fever|rheumatic (?:fever|heart disease)|aschoff
Myocardial infarction|myocardial infarct(?:ion)?|postinfarction|stemi|coronary (?:artery )?occlusion
Heart failure|(?:congestive |left sided |right sided |systolic |diastolic )?heart failure|chf
Hypertrophic cardiomyopathy|hypertrophic (?:obstructive )?cardiomyopathy|asymmetric septal hypertrophy|hocm
Dilated cardiomyopathy|dilated cardiomyopathy
Pericarditis|pericarditis|pericardial friction rub
Cardiac tamponade|cardiac tamponade|pericardial tamponade|pulsus paradoxus
Aortic dissection|aortic dissection|dissection of the aorta
Aortic aneurysm|aortic aneurysm|aneurysm of the abdominal aorta
Atherosclerosis|atherosclero(?:sis|tic plaque)|foam cells|fatty streak
Ventricular septal defect|ventricular septal defect|vsd
Atrial septal defect|atrial septal defect|patent foramen ovale
Patent ductus arteriosus|patent ductus arteriosus|ductus arteriosus
Tetralogy of Fallot|tetralogy of fallot
Coarctation of the aorta|coarctation
Cardiac output and stroke volume|cardiac output|stroke volume|ejection fraction|frank starling
Preload and afterload|preload|afterload|end diastolic volume
Baroreceptor reflex|baroreceptor|carotid sinus|baroreflex
Atrial fibrillation|atrial fibrillation
Cardiac action potentials|phase [0-4] (?:depolarization|of the cardiac)|cardiac action potential|pacemaker potential
β-blockers|beta (?:adrenergic )?(?:receptor )?(?:blocker|antagonist)s?|propranolol|metoprolol|atenolol|labetalol|carvedilol
ACE inhibitors and ARBs|ace inhibitors?|angiotensin converting enzyme|lisinopril|enalapril|captopril|losartan|valsartan
Calcium channel blockers|calcium channel blockers?|amlodipine|nifedipine|verapamil|diltiazem
Digoxin|digoxin|digitalis|na.{0,4}k.{0,4}atpase inhibition
Antiarrhythmic drugs|amiodarone|flecainide|procainamide|quinidine|sotalol|antiarrhythmic
Statins|statins?|hmg coa reductase|atorvastatin|simvastatin|rosuvastatin
Venous thromboembolism|pulmonary embol(?:ism|us|i)|deep (?:vein|venous) thrombosis|venous thromboembolism|dvt
Asthma|asthma|bronchial hyperresponsiveness|albuterol|montelukast
COPD and emphysema|emphysema|chronic bronchitis|chronic obstructive pulmonary disease|copd
α₁-antitrypsin deficiency|alpha 1 antitrypsin|α1 antitrypsin|antitrypsin deficiency
Pulmonary fibrosis|pulmonary fibrosis|interstitial lung disease|usual interstitial pneumonia
Pneumoconioses|silicosis|asbestosis|pneumoconiosis|asbestos exposure|coal workers?
Sarcoidosis|sarcoidosis|noncaseating granulomas
Pulmonary surfactant|surfactant|type (?:ii|2) pneumocytes?|hyaline membrane disease
ARDS|acute respiratory distress syndrome|ards|diffuse alveolar damage
Ventilation and perfusion|ventilation perfusion|v/q|dead space|intrapulmonary shunt|alveolar ventilation
Oxygen–hemoglobin dissociation|oxygen (?:hemoglobin )?dissociation|oxyhemoglobin|2,3 (?:bpg|dpg)|bohr effect
Lung volumes and spirometry|forced expiratory volume|fev1|vital capacity|residual volume|total lung capacity|spirometry
Small cell lung cancer|small cell (?:lung|carcinoma of the lung)
Mesothelioma|mesothelioma
Renal clearance and GFR|glomerular filtration rate|creatinine clearance|inulin clearance|renal plasma flow|filtration fraction|gfr
Acid–base disorders|metabolic (?:acidosis|alkalosis)|respiratory (?:acidosis|alkalosis)|anion gap|acid base
Acute tubular necrosis|acute tubular (?:necrosis|injury)|muddy brown
Nephrotic syndrome|nephrotic syndrome|minimal change disease|focal segmental glomerulosclerosis|membranous nephropathy
Nephritic syndrome|glomerulonephritis|iga nephropathy|goodpasture|anti gbm
Kidney stones|renal calcul(?:us|i)|ureteral calcul(?:us|i)|nephrolithiasis|calcium oxalate|struvite stones
Renal cell carcinoma|renal cell carcinoma|clear cell carcinoma of the kidney
Polycystic kidney disease|polycystic kidney|adpkd|polycystin
Renal tubular acidosis|renal tubular acidosis
Renin–angiotensin–aldosterone system|renin|angiotensin ii|angiotensin 2|aldosterone|raas
ADH and water balance|antidiuretic hormone|vasopressin|siadh|diabetes insipidus|aquaporin
Loop diuretics|loop diuretics?|furosemide|bumetanide
Thiazide diuretics|thiazides?|hydrochlorothiazide|chlorthalidone
Potassium-sparing diuretics|spironolactone|eplerenone|amiloride|triamterene
Potassium homeostasis|hypokalemia|hyperkalemia|potassium secretion
Urinary tract infections|pyelonephritis|urinary tract infection|cystitis
Diabetic ketoacidosis|diabetic ketoacidosis|dka|ketoacidosis
Insulin action and secretion|insulin secretion|insulin receptor|insulin sensitivity|insulin resistance|glut ?4
Diabetes mellitus|type [12i]+ diabetes|diabetes mellitus|diabetic (?:nephropathy|neuropathy|retinopathy)|advanced glycation
Antidiabetic drugs|metformin|glipizide|glyburide|sulfonylureas?|pioglitazone|sglt2|glp 1
Hyperthyroidism and Graves disease|graves disease|thyrotoxicosis|hyperthyroidism|thyroid stimulating immunoglobulin
Hypothyroidism and Hashimoto thyroiditis|hashimotos?|hypothyroidism|thyroid peroxidase antibodies
Thyroid neoplasms|(?:papillary|medullary|follicular|anaplastic) thyroid|thyroid (?:cancer|carcinoma)|papillary carcinoma of the thyroid
Parathyroid hormone and calcium|hyperparathyroidism|hypoparathyroidism|parathyroid hormone|pth|hypercalcemia|hypocalcemia
Adrenal insufficiency|addisons? disease|adrenal insufficiency|adrenal crisis
Cushing syndrome|cushings? (?:syndrome|disease)|hypercortisolism
Congenital adrenal hyperplasia|congenital adrenal hyperplasia|21 hydroxylase|11 beta hydroxylase|17 alpha hydroxylase
Pheochromocytoma|pheochromocytoma|metanephrines
Growth hormone and acromegaly|growth hormone|acromegaly|igf 1
Prolactin regulation|prolactin|prolactinoma|hyperprolactinemia
Polycystic ovary syndrome|polycystic ovar(?:y|ian)|pcos
Menstrual cycle and ovulation|luteal phase|follicular phase|ovulation|corpus luteum|lh surge
Endometriosis|endometriosis|endometrioma
Uterine leiomyoma|leiomyoma|uterine fibroids?
Endometrial hyperplasia and cancer|endometrial (?:carcinoma|hyperplasia|cancer)|unopposed estrogen
Cervical dysplasia and HPV|human papillomavirus|hpv|cervical (?:dysplasia|cancer|intraepithelial)
Breast cancer|breast (?:cancer|carcinoma)|ductal carcinoma|lobular carcinoma|brca[12]?
Ectopic pregnancy|ectopic pregnancy|tubal pregnancy
Preeclampsia and eclampsia|preeclampsia|eclampsia|hellp syndrome
Placental disorders|placenta (?:previa|accreta)|placental abruption|abruptio placentae
Gestational trophoblastic disease|hydatidiform mole|molar pregnancy|choriocarcinoma
Androgen signaling|dihydrotestosterone|5α reductase|androgen insensitivity|testosterone|finasteride
Benign prostatic hyperplasia|benign prostatic hyperplasia|bph|tamsulosin
Prostate cancer|prostat(?:e|ic) (?:adenocarcinoma|cancer|carcinoma)
Testicular tumors|seminoma|yolk sac tumor|testicular cancer
Gastroesophageal reflux and Barrett esophagus|gastroesophageal reflux|gerd|barretts? esophagus
Achalasia|achalasia|lower esophageal sphincter
Peptic ulcers and H. pylori|peptic ulcer|duodenal ulcer|gastric ulcer|helicobacter pylori|h\. pylori
Acid suppression|proton pump inhibitor|omeprazole|pantoprazole|famotidine|cimetidine
Celiac disease|celiac (?:disease|sprue)|gluten sensitive|tissue transglutaminase
Inflammatory bowel disease|crohns?|ulcerative colitis|inflammatory bowel disease
Colorectal cancer and polyposis|colorectal (?:cancer|carcinoma)|colon (?:cancer|adenocarcinoma)|familial adenomatous polyposis|lynch syndrome|apc gene
Acute appendicitis|appendicitis
Hirschsprung disease|hirschsprung|aganglionosis
Pancreatitis|pancreatitis|pancreatic pseudocyst
Gallstones and cholecystitis|cholelithiasis|gallstones?|cholecystitis|choledocholithiasis
Portal hypertension and cirrhosis|portal hypertension|cirrhosis|esophageal varices|portosystemic
Bilirubin metabolism|bilirubin|gilbert syndrome|crigler najjar|udp glucuronosyltransferase
Hepatitis B|hepatitis b|hbv|hbsag
Hepatitis C|hepatitis c|hcv
Wilson disease|wilsons? disease|ceruloplasmin|atp7b
Hemochromatosis|hemochromatosis|hfe mutation
Iron deficiency anemia|iron deficiency|ferritin|total iron binding capacity
Vitamin B12 deficiency|vitamin b12|cobalamin|pernicious anemia|intrinsic factor|methylmalonic acid
Folate metabolism|folic acid|folate deficiency|dihydrofolate reductase|tetrahydrofolate
Sickle cell disease|sickle cell|hemoglobin s|sickling
Thalassemia|thalassemia
G6PD deficiency|g6pd|glucose 6 phosphate dehydrogenase|heinz bodies
Hereditary spherocytosis|hereditary spherocytosis|spectrin|ankyrin
Autoimmune hemolytic anemia|autoimmune hemolytic|direct coombs|cold agglutinin|warm agglutinin
Hemophilia|hemophilia|factor (?:viii|ix) deficiency
Von Willebrand disease|von willebrand|vwf
Thrombotic microangiopathy|thrombotic thrombocytopenic purpura|hemolytic uremic syndrome|adamts13
Disseminated intravascular coagulation|disseminated intravascular coagulation|dic
Platelet function|platelet (?:adhesion|aggregation)|glycoprotein iib|gp iib|thromboxane a2
Anticoagulants|warfarin|heparin|antithrombin|enoxaparin|rivaroxaban
Inherited thrombophilia|factor v leiden|protein [cs] deficiency|activated protein c resistance
Multiple myeloma|multiple myeloma|plasma cell myeloma|bence jones
Hodgkin lymphoma|hodgkins? (?:lymphoma|disease)|reed sternberg
Non-Hodgkin lymphoma|non hodgkin|burkitt|follicular lymphoma|diffuse large b cell|mantle cell lymphoma
Chronic myeloid leukemia|chronic myelo(?:genous|id) leukemia|bcr abl|philadelphia chromosome
Acute myeloid leukemia|acute (?:myeloid|myelogenous|promyelocytic) leukemia|auer rods
Lymphoid leukemias|(?:acute|chronic) lympho(?:blastic|cytic) leukemia
Polycythemia vera|polycythemia vera|jak2
Gout|gout|monosodium urate|allopurinol|colchicine|urate crystals
Rheumatoid arthritis|rheumatoid arthritis|rheumatoid factor|anti ccp
Osteoarthritis|osteoarthritis|degenerative joint disease
Osteoporosis|osteoporosis|bisphosphonates?|alendronate
Bone remodeling|osteoclasts?|osteoblasts?|rankl|osteoprotegerin
Osteogenesis imperfecta|osteogenesis imperfecta|type i collagen
Paget disease of bone|pagets? disease of bone|osteitis deformans
Systemic lupus erythematosus|systemic lupus|sle|anti double stranded|anti dsdna|anti smith
Sjögren syndrome|sj[oö]grens?|anti ro|anti la antibodies
Systemic sclerosis|scleroderma|systemic sclerosis|crest syndrome|anti centromere
Vasculitis|vasculitis|granulomatosis with polyangiitis|polyarteritis nodosa|giant cell arteritis|kawasaki disease|anca
Psoriasis|psoriasis|munro microabscess
Melanoma|melanoma|breslow
Basal cell carcinoma|basal cell carcinoma
Pemphigus and pemphigoid|pemphigus|pemphigoid|desmoglein|hemidesmosomes
Tuberculosis|tuberculosis|m tuberculosis|mycobacterium tuberculosis|isoniazid|rifampin|caseating granulomas
Leprosy|leprosy|mycobacterium leprae
Staphylococcus aureus|staphylococcus aureus|s\. aureus|mrsa
Streptococcus pneumoniae|streptococcus pneumoniae|s\. pneumoniae|pneumococc(?:us|al)
Group A streptococcus|streptococcus pyogenes|s\. pyogenes|group a streptococc\w*
Group B streptococcus|streptococcus agalactiae|group b streptococc\w*
Meningococcal infection|meningococc\w*|neisseria meningitidis
Gonorrhea|gonorrhoeae|gonorrhea|gonococcal
Chlamydia trachomatis|chlamydia trachomatis|c\. trachomatis
Syphilis|syphilis|treponema pallidum|t\. pallidum
Lyme disease|lyme disease|borrelia burgdorferi
Escherichia coli|escherichia coli|e\. coli|ehec|etec
Pseudomonas aeruginosa|pseudomonas|p\. aeruginosa
Clostridioides difficile|clostridi(?:um|oides) difficile|c\. difficile|pseudomembranous colitis
Botulinum toxin|botulism|botulinum|botox
Tetanus|tetanus|tetanospasmin|clostridium tetani
Legionella|legionella|legionnaires
Mycoplasma pneumoniae|mycoplasma pneumoniae
Candida infections|candida|candidiasis|thrush
Aspergillus infections|aspergill\w+
Histoplasmosis|histoplasm\w+
Cryptococcosis|cryptococc\w+
Pneumocystis pneumonia|pneumocystis
Toxoplasmosis|toxoplasma|toxoplasmosis
Malaria|malaria|plasmodium|primaquine|chloroquine
Giardiasis|giardia|giardiasis
HIV infection and treatment|hiv|human immunodeficiency virus|aids|reverse transcriptase inhibitors?|zidovudine
Epstein–Barr virus|epstein barr|ebv|infectious mononucleosis
Cytomegalovirus|cytomegalovirus|cmv
Herpes simplex|herpes simplex|hsv|acyclovir
Varicella-zoster virus|varicella|herpes zoster|shingles
Influenza virus|influenza virus|antigenic shift|antigenic drift|oseltamivir
Parvovirus B19|parvovirus|erythema infectiosum
Bacterial cell wall synthesis|peptidoglycan|transpeptidase|penicillin binding|beta lactamase|vancomycin
Antibiotics targeting ribosomes|30s|50s|aminoglycosides?|gentamicin|azithromycin|erythromycin|doxycycline|tetracycline|chloramphenicol|clindamycin
Antimicrobial resistance|drug resistance|antibiotic resistance|antimicrobial resistance|beta lactamase
Bacterial gene transfer|transduction|conjugation|bacterial transformation|plasmid
Type I hypersensitivity|type (?:1|i) hypersensitivity|anaphylaxis|ige|mast cells?
Type II hypersensitivity|type (?:2|ii) hypersensitivity|antibody mediated hypersensitivity
Type III hypersensitivity|type (?:3|iii) hypersensitivity|immune complex(?:es)?|serum sickness
Type IV hypersensitivity|type (?:4|iv) hypersensitivity|delayed type hypersensitivity|contact dermatitis
Complement pathway|complement (?:activation|deficiency|system|pathway)|c3b|c5a|membrane attack complex|c1 esterase
Antigen presentation|mhc|major histocompatibility|antigen presentation|hla class
T-cell immunity|t lymphocytes?|cd4|cd8|helper t cells?|cytotoxic t cells?|t cell receptor
Humoral immunity|b lymphocytes?|plasma cells?|class switching|immunoglobulin class|affinity maturation
Chronic granulomatous disease|chronic granulomatous disease|nadph oxidase|respiratory burst
Primary immunodeficiencies|agammaglobulinemia|selective iga deficiency|severe combined immunodeficiency|common variable immunodeficiency|digeorge syndrome
Transplant rejection|graft versus host|transplant rejection|hyperacute rejection|allograft rejection|acute rejection
Immunosuppressant mechanisms|cyclosporine|tacrolimus|sirolimus|calcineurin|azathioprine
Neutrophils and chemotaxis|neutrophils?|diapedesis|chemotaxis
Cell adhesion molecules|leukocyte adhesion|selectins?|integrins?|cadherins?
Wound healing|wound healing|granulation tissue|fibroblasts?|angiogenesis|transforming growth factor beta
Apoptosis|apoptosis|caspases?|bcl 2
Necrosis|coagulative necrosis|liquefactive necrosis|fat necrosis|caseous necrosis|fibrinoid necrosis
Amyloidosis|amyloid(?:osis)?|congo red
Collagen synthesis|collagen synthesis|hydroxylation of proline|lysyl oxidase|vitamin c|scurvy|ascorbic acid
Vitamin A|vitamin a|retinol|retinoic acid
Vitamin D and bone mineralization|vitamin d|rickets|osteomalacia|calcitriol|cholecalciferol|dihydroxycholecalciferol
Vitamin E|vitamin e|tocopherol
Vitamin K|vitamin k|gamma carboxylation
Thiamine deficiency|thiamine|vitamin b1|wernicke|korsakoff|beriberi
Niacin deficiency|niacin|pellagra|vitamin b3
Vitamin B6|pyridoxine|pyridoxal phosphate|vitamin b6
Glycogen storage diseases|glycogen storage|glucose 6 phosphatase|mcardle|von gierke|pompe disease|debranching enzyme
Gluconeogenesis|gluconeogenesis|pyruvate carboxylase|fructose 1,6 bisphosphatase
Glycolysis|glycolysis|phosphofructokinase|pyruvate kinase|glucokinase|hexokinase
Oxidative phosphorylation|electron transport chain|oxidative phosphorylation|atp synthase|cytochrome oxidase|uncoupling
Fatty acid oxidation|fatty acid oxidation|beta oxidation|carnitine|acyl coa dehydrogenase
Urea cycle|urea cycle|ornithine transcarbamylase|carbamoyl phosphate synthetase|hyperammonemia
Phenylketonuria|phenylketonuria|phenylalanine hydroxylase
Lysosomal storage diseases|tay sachs|gaucher|niemann pick|hurler|fabry|hexosaminidase|glucocerebrosidase
Lipoprotein metabolism|lipoprotein lipase|apolipoprotein|ldl receptor|familial hypercholesterolemia|chylomicrons?
Purine metabolism|purine synthesis|hgprt|hypoxanthine guanine|lesch nyhan|xanthine oxidase
Heme synthesis and porphyria|heme synthesis|porphyria|ferrochelatase|aminolevulinate
DNA repair|dna repair|nucleotide excision|mismatch repair|xeroderma pigmentosum|homologous recombination
DNA replication|dna replication|dna polymerase|topoisomerase|dna ligase|helicase
RNA processing and splicing|splicing|splice site|introns?|polyadenylation
Protein synthesis|translation initiation|protein synthesis|ribosomal subunit|aminoacyl|trna
Gene mutations|frameshift|nonsense mutation|missense mutation|point mutation|trinucleotide repeat
Tumor suppressors and cell cycle|tumor suppressor|p53|tp53|retinoblastoma|rb protein|cyclin|cell cycle
Autosomal dominant inheritance|autosomal dominant
Autosomal recessive inheritance|autosomal recessive
X-linked inheritance|x linked
Mitochondrial inheritance|mitochondrial (?:dna|inheritance)|maternal inheritance|heteroplasmy
Chromosomal nondisjunction|nondisjunction|trisomy 21|down syndrome|robertsonian translocation
Turner syndrome|turner syndrome|45,x
Klinefelter syndrome|klinefelter|47,xxy
Genomic imprinting|imprinting|uniparental disomy|prader willi|angelman syndrome
Hardy–Weinberg calculations|hardy weinberg|carrier frequency
Marfan syndrome|marfan|fibrillin
Neurofibromatosis|neurofibromatosis|neurofibromin
Cystic fibrosis|cystic fibrosis|cftr|chloride channel
Neural crest derivatives|neural crest
Neural tube defects|spina bifida|neural tube|anencephaly|myelomeningocele
Pharyngeal arch development|pharyngeal (?:arch|pouch)|branchial (?:arch|cleft)
Reproductive tract development|m[uü]llerian|wolffian|mesonephric duct|paramesonephric duct
G-protein signaling|cyclic amp|camp|g protein|adenylyl cyclase|adenylate cyclase|phospholipase c|inositol trisphosphate
Receptor tyrosine kinases|tyrosine kinase
Enzyme kinetics|competitive inhibition|noncompetitive inhibition|michaelis menten|vmax|km and
Drug potency and efficacy|potency|efficacy|partial agonist|competitive antagonist
Pharmacokinetics and dosing|half life|volume of distribution|steady state concentration|bioavailability|loading dose|first order kinetics
Cytochrome P450 interactions|cytochrome p450|cyp3a4|p450
Acetaminophen toxicity|acetaminophen|n acetylcysteine|napqi
NSAIDs and cyclooxygenase|cyclooxygenase|aspirin|ibuprofen|indomethacin|nsaid
Organophosphate poisoning|organophosphate|pralidoxime
Lead poisoning|lead poisoning|lead toxicity|lead exposure
Squamous cell carcinoma|squamous cell carcinoma
Adenocarcinoma|adenocarcinoma
Actinic keratosis|actinic keratos(?:is|es)
Smoking as a risk factor|^cigarette smoking|^tobacco use
Multifactorial inheritance|multifactorial inheritance|polygenic inheritance|^multifactorial(?= )
Cluster headache|cluster headaches?
Schizoid personality disorder|schizoid personality|^schizoid(?= )
Factitious disorder|factitious disorder|munchausen
Functional neurologic disorder|conversion disorder|functional neurologic(?:al)? (?:symptom )?disorder
Delirium|delirium
Psychogenic polydipsia|psychogenic polydipsia|primary polydipsia
Serotonin signaling|serotonin|5 hydroxytryptamine
Histamine signaling|histamine|h1 receptor|h2 receptor
Bradykinin|bradykinin
Pain transmission|substance p|nociceptors?|spinothalamic tract
Dextromethorphan|dextromethorphan
Peroxisomes|peroxisom(?:es?|al)|zellweger
Pleural effusion|pleural effusions?|pleural fluid
Collagen structure and synthesis|collagen|hydroxyproline
Tumor necrosis factor|tumor necrosis factor|tnf
Hyponatremia|hyponatremia
Intestinal blood supply|(?:inferior|superior) mesenteric|marginal artery of drummond
Anthelmintic therapy|mebendazole|albendazole|praziquantel|ivermectin
Cell junctions|tight junctions?|zonula occludens|desmosomes?|gap junctions?|hemidesmosomes?
Macrophage function|macrophages?|histiocytes?
Musculocutaneous nerve|musculocutaneous
Gastrin and acid secretion|gastrin|gastrinoma|zollinger ellison
Cardiac myxoma|myxoma
Enterococcal infections|enterococcus faecalis|enterococci
Listeriosis|listeria monocytogenes|listeriosis
Fibromuscular dysplasia|fibromuscular dysplasia
Study design — case series|case series
Metronidazole|metronidazole
Red cell fragmentation|schistocytes?|microangiopathic hemolytic anemia
Leukotrienes|leukotrienes?|montelukast|zileuton
Bleomycin|bleomycin
Hydronephrosis|hydronephrosis
Coxsackievirus|coxsackie ?virus
Endotoxin|lipid a|lipopolysaccharide|endotoxin
Pyloric stenosis|pyloric stenosis
Digestive enzyme activation|enteropeptidase|enterokinase|trypsinogen
Dermatomyositis|dermatomyositis|heliotrope rash
Meckel diverticulum|meckels? diverticulum|vitelline duct
Vagus nerve|vagus|vagal nerve
Coccidioidomycosis|coccidioides|coccidioidomycosis
Rubella|rubella
Immune thrombocytopenia|immune thrombocytopeni[ac]|idiopathic thrombocytopenic
Neuromuscular blockade|succinylcholine|rocuronium|tubocurarine|pancuronium
Tuberous sclerosis|tuberous sclerosis
Amebiasis|entamoeba histolytica|amebiasis
Hairy cell leukemia|hairy cell leukemia
Carbon monoxide poisoning|carbon monoxide|carboxyhemoglobin
`;

// These clues can identify what an older or unkeyed item tests even when its
// correct response is a number, a graph label or a mechanism.
const clues = {
  'Sensitivity and specificity':'sensitivity.{0,80}specificity|specificity.{0,80}sensitivity|false positive rate|false negative rate',
  'Predictive values':'predictive value|probability that.{0,65}(?:positive|negative) test',
  'Confidence intervals':'confidence interval',
  'Statistical power and errors':'statistical power|type (?:i{1,2}|[12]) error',
  'Relative risk':'relative risk|risk ratio',
  'Odds ratios':'odds ratio',
  'Absolute risk reduction and NNT':'number needed to (?:treat|harm)|absolute risk reduction',
  'Normal distributions':'normally distributed|normal distribution|standard deviations?',
  'Renal clearance and GFR':'inulin|glomerular filtration rate|renal plasma flow|creatinine clearance',
  'Acid–base disorders':'acid base|anion gap|arterial blood gas.{0,120}ph',
  'Lung volumes and spirometry':'spirometry|fev1|forced expiratory volume',
  'Oxygen–hemoglobin dissociation':'oxygen dissociation|oxyhemoglobin dissociation|2,3 (?:bpg|dpg)',
  'Cardiac output and stroke volume':'stroke volume|cardiac output|end systolic volume',
  'Pharmacokinetics and dosing':'volume of distribution|bioavailability|elimination half life|steady state plasma',
  'Enzyme kinetics':'michaelis menten|lineweaver burk|vmax',
  'Hardy–Weinberg calculations':'hardy weinberg|carrier frequency',
  'Myasthenia gravis':'myasthenia gravis|edrophonium',
  'Cystic fibrosis':'cystic fibrosis|cftr',
  'Sickle cell disease':'sickle cell',
  'Huntington disease':'huntington[s]? disease',
  'Parkinson disease':'parkinsons? disease',
  'Multiple sclerosis':'multiple sclerosis',
  'Marfan syndrome':'marfan syndrome',
  'Duchenne and Becker dystrophy':'duchenne|dystrophin',
  'Rheumatoid arthritis':'rheumatoid arthritis',
  'Systemic lupus erythematosus':'systemic lupus erythematosus',
  'G6PD deficiency':'glucose 6 phosphate dehydrogenase|g6pd',
  'Hemophilia':'hemophilia',
  'Phenylketonuria':'phenylketonuria',
  'Guillain–Barré syndrome':'guillain barr[eé]',
  'Coarctation of the aorta':'coarctation',
  'Recurrent laryngeal nerve':'hoarseness.{0,80}thyroidectomy|thyroidectomy.{0,80}hoarseness',
  'Median nerve injury':'carpal tunnel|thenar eminence',
  'Horner syndrome':'ptosis.{0,35}miosis|miosis.{0,35}ptosis',
  'Visual pathways':'hemianop(?:sia|ia)|quadrantanopia|visual field defect',
  'Preload and afterload':'preload|afterload',
  'Tuberculosis':'mycobacterium tuberculosis|tuberculin skin test',
  'Diabetic ketoacidosis':'diabetic ketoacidosis',
  'Renin–angiotensin–aldosterone system':'plasma renin|angiotensin ii|serum aldosterone',
  'Adrenal insufficiency':'adrenal insufficiency|addisons? disease',
  'Parathyroid hormone and calcium':'parathyroid hormone|hyperparathyroidism',
  'Hyperthyroidism and Graves disease':'graves disease',
  'Gout':'monosodium urate|negatively birefringent',
  'X-linked inheritance':'x linked (?:recessive|dominant)',
  'Mitochondrial inheritance':'mitochondrial dna|heteroplasmy',
  'Autosomal recessive inheritance':'autosomal recessive',
  'Autosomal dominant inheritance':'autosomal dominant',
  'Gene mutations':'frameshift mutation|trinucleotide repeat|missense mutation',
};

export const concepts = groups.trim().split('\n').map(line=>{
  const [name,...patterns] = line.split('|');
  return [name,patterns.join('|'),clues[name]];
});
