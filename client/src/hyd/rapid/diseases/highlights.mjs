// Match clinical phrases as units so the qualifier stays with the finding.
// Only the presentation layer uses these runs. Bank text stays plain.
const terms = [
  // Gastrointestinal anatomy, signs and complications
  /embryonic midgut|week 10|fetal vascular disruption|vitelline duct|true diverticulum|venous congestion|ileum|lateral tongue|tobacco|heavy alcohol use/,
  /submandibular gland|benign salivary tumor|parotid|facial weakness|left gastric vein|portal system|tropheryma whipplei|arthralgia|ileal loss|bile salts/,
  /patent processus vaginalis|transversalis fascia|pubic tubercle|early satiety|third duodenum|somatic nerves|anoderm|ballooned hepatocytes|low hepcidin/,
  /smoking and alcohol|upper and middle esophageal sites|appendicolith|noncompressible enlarged appendix|subepithelial collagen band|sphincter spasm|portosystemic shunting|asterixis/,
  /vinyl chloride|arsenic|small intrahepatic ducts|IgM|gallbladder contraction/,
  /mucosa and submucosa|through muscle|without inflammation|sigmoid|outpouchings|painless bleeding|bleeding|hematochezia|melena|hematemesis/,
  /crypt abscesses|toxic megacolon|colorectal cancer|skip lesions|transmural inflammation|terminal ileum|cobblestoning|villous atrophy|gluten|steatorrhea/,
  /portal hypertension|portal vein|esophageal varices|ascites|jaundice|(?:un)?conjugated bilirubin|bilirubin|gallstones|bile ducts?|pancreatic enzymes/,
  /amniotic fluid|intestinal atresia|exposed bowel|bowel obstruction|perforation|free air|reflux|dysphagia|(?:non)?bilious vomiting|projectile vomiting|dehydration/,
  /colonoscopy|endoscopy|ultrasound|biopsy|malignant potential|dysplasia|fibrosis|strictures?|fistulas?|ulcers?|abscess(?:es)?|necrosis|cancer/,
  // Inheritance, biochemical findings and therapy
  /pseudotumor cerebri|teratogenic|isotretinoin|no neurological signs|methotrexate|phenytoin|muscle wasting|no oedema|kwashiorkor/,
  /autosomal (?:dominant|recessive)|X-linked(?: recessive| dominant)?|mitochondrial inheritance|anticipation|imprinting|trisomy \d+|chromosome \d+|ΔF508/,
  /no live vaccines|stem cell transplant|gene therapy|sweat chloride|absent vas deferens|low-phenylalanine diet|no aspartame|tyrosine|thiamine|vitamin [A-EK]\d*|folate/,
  /intellectual disability|cherry-red spot|developmental delay|failure to thrive|hepatosplenomegaly|cataracts|corneal clouding|hepatomegaly|renal failure/,
  // Microbiology and antimicrobial therapy
  /preformed cereulide|rapid vomiting|airway emergency|thumb sign|rose spots|relative bradycardia|shiga toxin|tiny infectious dose|struvite|staghorn calculi/,
  /francisella tularensis|aminoglycoside|dermatomal vesicular rash|post-herpetic neuralgia|aplastic crisis|hydrops fetalis|coxsackie A virus|palms, soles and mouth/,
  /wheel-shaped capsid|live oral vaccine|parainfluenza virus|steeple sign|negri bodies|dynein|aedes|councilman bodies|microcephaly|filovirus|haemorrhagic fever/,
  /food and water|faecal-oral|pregnant women|prion|spongiform change|broad-based bud|captain's wheel budding|pseudohyphae|budding yeast/,
  /cerebral malaria|banana-shaped gametocytes|hypnozoites|primaquine|hyperinfection|ivermectin|river blindness|simulium black fly|elephantiasis|sarcoptes scabiei|permethrin/,
  /gram-(?:positive|negative)|acid-fast|(?:coagulase|catalase|oxidase)-(?:positive|negative)|comma-shaped|diplococci|encapsulated|exotoxin|endotoxin|cytokine storm|desquamation/,
  /guillain-barré|reactive arthritis|roma[ñn]a sign|trypanosoma cruzi|hemagglutinin|neuraminidase|reassortment|antigenic (?:shift|drift)|pneumonia|sepsis/,
  /benznidazole|nifurtimox|metronidazole|doxycycline|albendazole|penicillin|rifampin|macrolides?|amphotericin B|praziquantel|vancomycin|acyclovir|ceftriaxone/,
  // Neurologic localization
  /cerebellar tonsils|foramen magnum|basilar artery occlusion|corticospinal|shock-like pain|crosses suture lines|above the red nucleus|akathisia|urge to move|transtentorial|brainstem|inferior frontal gyrus/,
  /arcuate fasciculus|parietal cortex|high-frequency tremor|dystonia|involuntary muscle contraction|axons degenerate|pituitary adenomas|supratentorial tumour/,
  /middle ear infection|organ of corti|adenovirus|loss of accommodation|orbital septum|sebaceous|granulomatous inflammation|visual acuity|visual cortex/,
  /macular degeneration|central scotomas|neurosensory retina|pigment epithelium|orbital floor|light-near dissociation/,
  /posterior vertebral arch|tuft of hair|skin dimple|not raised|emissary veins|galeal aponeurosis|retinal detachment|white matter|oligodendrocytes/,
  /anterior spinal artery|dorsal columns|pain and temperature|(?:contra|ipsi)lateral(?: weakness)?|bilateral|cerebellum|basal ganglia|substantia nigra|temporal lobe/,
  /seizures?|dementia|ataxia|nystagmus|vertigo|hearing loss|vision loss|hydrocephalus|horner syndrome|paralysis|stroke|heat stroke|rapid external cooling/,
  // Cardiovascular findings
  /septum primum|sudden deceleration|aortic isthmus|at rest|early morning|tricuspid annulus|atrial rate|S aureus|tricuspid valve|S epidermidis|biofilm|apical ballooning/,
  /aorticopulmonary septum|22q11 deletion|neural crest|right-to-left|left-to-right|cyanosis|fixed split|holosystolic|diastolic murmur|systolic murmur/,
  /ST (?:elevation|depression)|anterior wall infarction|septal rupture|mitral valve prolapse|aortic stenosis|atrial fibrillation|heart failure|sudden death|troponin|syncope/,
  /pulmonary hypertension|hypotension|hypovolemic shock|shock|ischa?emia|infarction|aneurysm|regurgitation|vegetations|pacemaker|cardiac tamponade/,
  /(?!(?:disease|diagnosis|prognosis|release|increase|decrease|because)\b)[a-z-]{3,}(?:itis|opathy|emia|uria|plasia|stenosis|ectomy|oma|osis|philia|paresis|plegia|mycin|azole|cillin|ase)/,
];

const clinical = new RegExp('(?<![\\w-])(?:' + terms.map(t => t.source).join('|') + ')(?![\\w-])', 'gi');
const abbreviation = /\b[A-Z]{2,}[A-Z0-9]*(?:-[A-Z0-9α-ω]+)?\b/g;

export function diseasePointRuns(text) {
  const matches = [...text.matchAll(clinical)];
  // Prefer a specific phrase over an abbreviation contained in it.
  for (const match of text.matchAll(abbreviation)) {
    if (!matches.some(m => match.index >= m.index && match.index < m.index + m[0].length)) matches.push(match);
  }
  const runs = [];
  let cursor = 0;
  for (const { index, 0: phrase } of matches.slice(0, 2).sort((a, b) => a.index - b.index)) {
    if (index > cursor) runs.push({ text: text.slice(cursor, index) });
    runs.push({ text: phrase, highlight: true });
    cursor = index + phrase.length;
  }
  if (cursor < text.length) runs.push({ text: text.slice(cursor) });
  return runs;
}
