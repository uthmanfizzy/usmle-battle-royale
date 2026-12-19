import reviewLabels from './optionLabels.json' with { type: 'json' };
const concise = {
  'Pus (abscesses)': 'Pus',
  'PCP (ketamine)': 'Phencyclidine',
  'Th1 cells (IFN-γ), macrophage IL-12 and TNF-α': 'Th1–macrophage signaling',
  'Small round blue cells, t(11;22)': 'Small round blue cells',
  'Direct (acquired)': 'Direct',
  'Restrictive disease (including poor muscle effort)': 'Restrictive pattern',
  'Attachment (separation anxiety, 7–9 months)': 'Attachment',
  'Gene rearrangement (V(D)J)': 'Gene rearrangement',
  'Diabetes (also alcoholism) – Dupuytren contracture': 'Diabetes mellitus',
  'Cyclosporine (also tacrolimus)': 'Cyclosporine',
  'V(D)J recombination and junctional diversity': 'Gene segment joining and junctional diversity',
  'V(D)J recombination': 'Antigen receptor gene rearrangement',
  'Mucor (Rhizopus)': 'Mucorales',
  'Iron (hemosiderin)': 'Iron',
  'Chromosomal translocation t(11;22)': 'EWSR1–FLI1 translocation',
  'Granuloma macrophages make 1,25-(OH)2 vitamin D': 'Macrophage calcitriol production',
  'Oxygen (toxicity at high pressure)': 'Oxygen',
  'J receptor (and hypoxemia) stimulation': 'J receptor stimulation',
  'Epinephrine (α1 and α2)': 'Epinephrine',
  'Vasoconstriction (Gq, IP3) before; vasodilation (β2, Gs, cAMP) after': 'Constriction then dilation',
  'Cilia (to the respiratory bronchioles)': 'Cilia',
  'Tertiary (neuro)syphilis': 'Neurosyphilis',
};


// Equivalent forms for balancing a group of choices. Only whole labels
// match, so "MS" inside another term or a drug regimen can't be changed.
const forms = [
  ['Neutrophils', 'Neutrophilic granulocytes'], ['Eosinophils', 'Eosinophilic granulocytes'],
  ['Basophils', 'Basophilic granulocytes'], ['Red blood cells', 'Erythrocytes'],
  ['Platelets', 'Thrombocytes'], ['NK cells', 'Natural killer cells'],
  ['Case-control', 'Case-control study'], ['Cohort', 'Cohort study'],
  ['Cross-sectional', 'Cross-sectional study'], ['RCT', 'Randomized controlled trial'],
  ['Down syndrome', 'Trisomy 21'], ['Edwards syndrome', 'Trisomy 18'],
  ['Asthma', 'Bronchial asthma'], ['Aortic stenosis', 'Aortic valve stenosis'],
  ['Mitral stenosis', 'Mitral valve stenosis'], ['Aortic regurgitation', 'Aortic valve regurgitation'],
  ['Mitral regurgitation', 'Mitral valve regurgitation'],
  ['Stroke', 'Cerebrovascular accident'],
  ['Hemolysis', 'Red cell destruction'],
  ['Hyperkalemia', 'Elevated blood potassium'], ['Hypokalemia', 'Low blood potassium'],
  ['Hypercalcemia', 'Elevated blood calcium'], ['Hypocalcemia', 'Low blood calcium'],
  ['Hypernatremia', 'Elevated blood sodium'], ['Hyponatremia', 'Low blood sodium'],
  ['Hypoglycemia', 'Low blood glucose'], ['Hyperglycemia', 'Elevated blood glucose'],
  ['Hyperlipidemia', 'Elevated blood lipids'], ['Hypotension', 'Low blood pressure'],
  ['Hypertension', 'High blood pressure'], ['Bradycardia', 'Slow heart rate'],
  ['Tachycardia', 'Rapid heart rate'], ['Thrombocytopenia', 'Low platelet count'],
  ['Acid maltase', 'Acid α-glucosidase'], ['Glycogen debranching enzyme', 'Debranching enzyme'],
  ['Vitamin C', 'Ascorbic acid'], ['Niacin', 'Vitamin B3'], ['Folate', 'Vitamin B9'],
  ['Biotin', 'Vitamin B7'], ['Riboflavin', 'Vitamin B2'],
  ['Cobalamin', 'B12', 'Vitamin B12'], ['Thiamine', 'B1', 'Vitamin B1'],
  ['NADPH', 'Reduced NADP'],
  ['IVIG', 'Intravenous immunoglobulin'],
  ['ACE', 'Angiotensin-converting enzyme'], ['ANP', 'Atrial natriuretic peptide'],
  ['BNP', 'B-type natriuretic peptide'], ['EPO', 'Erythropoietin'],
  ['Fibrinogen', 'Coagulation factor I'], ['Prothrombin', 'Coagulation factor II'],
  ['PTHrP', 'Parathyroid hormone-related peptide'],
  ['AICA', 'Anterior inferior cerebellar artery'], ['PICA', 'Posterior inferior cerebellar artery'],
  ['MCA', 'Middle cerebral artery'], ['ACA', 'Anterior cerebral artery'],
  ['PCA', 'Posterior cerebral artery'], ['LAD', 'Left anterior descending artery'],
  ['RCA', 'Right coronary artery'], ['IVC', 'Inferior vena cava'], ['SVC', 'Superior vena cava'],
  ['MAC','Membrane attack complex'], ['VPM','Ventral posteromedial'],
  ['M2','M2 receptors'], ['GIP','Glucose-dependent insulinotropic peptide'],
  ['LPS','Lipopolysaccharide'], ['SCID','Severe combined immunodeficiency'],
  ['CGD','Chronic granulomatous disease'], ['SHH','Sonic hedgehog'],
  ['GAA','GAA trinucleotide repeat'], ['VEGF','Vascular endothelial growth factor'],
  ['Krabbe','Krabbe disease'], ['Fabry','Fabry disease'], ['Hurler','Hurler syndrome'],
  ['Caudate','Caudate nucleus'], ['DiGeorge','DiGeorge syndrome'],
  ['No change','Remains unchanged'], ['Both fall','Both decrease'], ['Both rise','Both increase'],
  ['All low','All values are low'], ['All up','All values increase'], ['All down','All values decrease'],
  ['All normal','All values are normal'], ['No effect','No measurable effect'],
  ['CO × HR','Cardiac output × heart rate'], ['EDV + ESV','End-diastolic volume + end-systolic volume'],
  ['SV / HR','Stroke volume / heart rate'], ['HR × MAP','Heart rate × mean arterial pressure'],
  ['MAP × TPR','Mean arterial pressure × total peripheral resistance'],
  ['MAP ÷ TPR','Mean arterial pressure ÷ total peripheral resistance'],
  ['CMV','Cytomegalovirus'], ['EBV','Epstein-Barr virus'], ['HSV','Herpes simplex virus'],
  ['HSV-1','Herpes simplex virus type 1'], ['HSV-2','Herpes simplex virus type 2'],
  ['HPV','Human papillomavirus'], ['HIV','Human immunodeficiency virus'],
  ['RSV','Respiratory syncytial virus'], ['VZV','Varicella-zoster virus'],
  ['HTLV-1','Human T-cell lymphotropic virus type 1'], ['HHV-8','Human herpesvirus 8'],
  ...['A','B','C','D','E'].map(t => ['H'+t+'V','Hepatitis '+t+' virus']),
  ['E. coli','Escherichia coli'], ['S. aureus','Staphylococcus aureus','Staph aureus'],
  ['S. pneumoniae','Streptococcus pneumoniae'], ['S. pyogenes','Streptococcus pyogenes'],
  ['H. pylori','Helicobacter pylori'], ['C. difficile','Clostridioides difficile'],
  ['N. meningitidis','Neisseria meningitidis'], ['N. gonorrhoeae','Neisseria gonorrhoeae'],
  ['P. aeruginosa','Pseudomonas aeruginosa'], ['M. tuberculosis','Mycobacterium tuberculosis'],
  ['B cells','B lymphocytes'], ['T cells','T lymphocytes'], ['NK cells','Natural killer cells'],
  ...['A','G','E','M','D'].map(t=>['Ig'+t,'Immunoglobulin '+t]),
  ...[1,2,4,5,6,8,10,12,17,23].map(n=>['IL-'+n,'Interleukin-'+n]),
  ['IFN-γ','Interferon gamma'], ['TNF-α','Tumor necrosis factor alpha'],
  ['ANA','Antinuclear antibodies'], ['CD4+ T cells','CD4+ T lymphocytes'], ['CD8+ T cells','CD8+ T lymphocytes'],
  ['HUS','Hemolytic uremic syndrome'], ['TTP','Thrombotic thrombocytopenic purpura'],
  ['DIC','Disseminated intravascular coagulation'], ['ITP','Immune thrombocytopenia'],
  ['HIT','Heparin-induced thrombocytopenia'], ['AML','Acute myeloid leukemia'],
  ['CML','Chronic myeloid leukemia'], ['ALL','Acute lymphoblastic leukemia'],
  ['CLL','Chronic lymphocytic leukemia'], ['APL','Acute promyelocytic leukemia'],
  ['MDS','Myelodysplastic syndrome'], ['MGUS','Monoclonal gammopathy of undetermined significance'],
  ['G6PD deficiency','Glucose-6-phosphate dehydrogenase deficiency'],
  ['SLE','Systemic lupus erythematosus'], ['RA','Rheumatoid arthritis'],
  ['MI','Myocardial infarction'], ['SVT','Supraventricular tachycardia'],
  ['VSD','Ventricular septal defect'], ['PDA','Patent ductus arteriosus'],
  ['ASD','Atrial septal defect'], ['TOF','Tetralogy of Fallot'],
  ['CAD','Coronary artery disease'], ['CHF','Congestive heart failure'],
  ['DVT','Deep vein thrombosis'], ['ARDS','Acute respiratory distress syndrome'],
  ['COPD','Chronic obstructive pulmonary disease'], ['HCM','Hypertrophic cardiomyopathy'],
  ['GERD','Gastroesophageal reflux disease'], ['IBS','Irritable bowel syndrome'],
  ['UC','Ulcerative colitis'], ['ADPKD','Autosomal dominant polycystic kidney disease'],
  ['PCOS','Polycystic ovary syndrome'], ['BPH','Benign prostatic hyperplasia'],
  ['SIADH','Syndrome of inappropriate ADH secretion'], ['DKA','Diabetic ketoacidosis'],
  ['TSH','Thyroid-stimulating hormone'], ['PTH','Parathyroid hormone'],
  ['FSH','Follicle-stimulating hormone'], ['LH','Luteinizing hormone'],
  ['GH','Growth hormone'], ['ADH','Antidiuretic hormone'], ['ACTH','Adrenocorticotropic hormone'],
  ['GnRH','Gonadotropin-releasing hormone'], ['GHRH','Growth hormone-releasing hormone'],
  ['TRH','Thyrotropin-releasing hormone'], ['CRH','Corticotropin-releasing hormone'],
  ['IGF-1','Insulin-like growth factor 1'], ['hCG','Human chorionic gonadotropin'],
  ['GABA','Gamma-aminobutyric acid'], ['ACh','Acetylcholine'], ['cAMP','Cyclic AMP'],
  ['cGMP','Cyclic GMP'], ['ATP','Adenosine triphosphate'], ['CSF','Cerebrospinal fluid'],
  ['EEG','Electroencephalography'], ['ECG','Electrocardiography'], ['MRI','Magnetic resonance imaging'],
  ['CT','Computed tomography'], ['CBC','Complete blood count'], ['PCR','Polymerase chain reaction'],
  ['ELISA','Enzyme-linked immunosorbent assay'], ['ESR','Erythrocyte sedimentation rate'],
  ['GFR','Glomerular filtration rate'], ['RPF','Renal plasma flow'], ['RBF','Renal blood flow'],
  ['SSRI','Selective serotonin reuptake inhibitor'], ['TCA','Tricyclic antidepressant'],
  ['SNRI','Serotonin-norepinephrine reuptake inhibitor'], ['MAOI','Monoamine oxidase inhibitor'],
  ['NSAIDs','Nonsteroidal anti-inflammatory drugs'], ['NSAID','Nonsteroidal anti-inflammatory drug'],
  ['TMP-SMX','Trimethoprim-sulfamethoxazole'], ['ACE inhibitor','Angiotensin-converting enzyme inhibitor'],
  ['ARB','Angiotensin II receptor blocker'], ['PPI','Proton pump inhibitor'],
  ['B6','Vitamin B6'],
  ['Aspirin','Acetylsalicylic acid'], ['Golgi','Golgi apparatus'],
  ['Coarctation','Coarctation of the aorta'], ['Wilms tumor','Nephroblastoma'],
  ['Struvite','Magnesium ammonium phosphate'], ['OCD','Obsessive-compulsive disorder'],
  ['PTSD','Post-traumatic stress disorder'], ['ADHD','Attention-deficit/hyperactivity disorder'],
  ['ALS','Amyotrophic lateral sclerosis'], ['GAD','Generalized anxiety disorder'],
  ['EGPA','Eosinophilic granulomatosis with polyangiitis'], ['GPA','Granulomatosis with polyangiitis'],
  ['G6PD','Glucose-6-phosphate dehydrogenase'], ['HMG-CoA reductase','Hydroxymethylglutaryl-CoA reductase'],
];
const variants = new Map();
for (const group of forms) for (const term of group) variants.set(term, group);

// Some short forms have multiple meanings. Only use these forms when the
// other choices establish the intended context.
function alternatives(label, choices) {
  const group = variants.get(label);
  if (!group) return [label];
  const context = choices.filter(s => s !== label).join(' ');
  const short = group[0];
  if (['MAC','GIP','VPM','M2','SHH','GAA','CGD','LPS','SCID'].includes(short) && label === short) return [label];
  if (short === 'PDA' && !/VSD|ASD|septal defect|coarctation|Fallot/i.test(context)) return [label];
  if (short === 'TCA' && !/SSRI|SNRI|MAOI|antidepressant/i.test(context)) return [label];
  if (short === 'RA' && !/gout|arthritis|lupus|SLE|scleroderma/i.test(context)) return [label];
  if (short === 'ASD' && !/VSD|PDA|septal defect|coarctation|Fallot/i.test(context)) return [label];
  return group;
}

// Pick the closest equivalent wording to a shared target length. Compare
// each possible target without using the answer index or the shuffled order.
export function optionDisplay(options) {
  const labels = options.map(s => {
    if (s === 'Primary' || s === 'Tertiary') {
      if (options.includes('Secondary hyperparathyroidism')) return s + ' hyperparathyroidism';
    }
    const label = Object.hasOwn(reviewLabels, s) ? reviewLabels[s] : s;
    return Object.hasOwn(concise, label) ? concise[label] : label;
  });
  const normalized = s => s.trim().toLowerCase().replace(/[\s-]+/g, ' ');
  const distinct = list => new Set(list.map(normalized)).size === list.length;
  if (!distinct(labels)) return options;
  const choices = labels.map(label => alternatives(label, labels));
  if (choices.every(group => group.length === 1)) return labels;
  const spread = list => Math.log(Math.max(...list.map(s => s.length)) / Math.min(...list.map(s => s.length)));
  let best = labels;
  let cost = spread(best);
  if (cost < Math.log(1.5)) return best;
  for (const target of [...new Set(choices.flat().map(s => s.length))].sort((a, b) => a - b)) {
    const attempt = choices.map((group, i) => {
      const distance = s => Math.abs(Math.log(s.length / target)) + (s === labels[i] ? 0 : 0.12);
      return group.reduce((a,b) => distance(a) <= distance(b) ? a : b);
    });
    const score = spread(attempt) + 0.09 * attempt.filter((s,i) => s !== labels[i]).length;
    if (score < cost && distinct(attempt)) {
      best = attempt;
      cost = score;
    }
  }
  return best;
}
