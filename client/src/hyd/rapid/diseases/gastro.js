// One rapid vignette per HY Diseases GI case. Reuse the full bank's differential
// and show the alternate diagnosis's own vignette under "It would be right if".
import { GI_BY_ID, GI_CHAPTERS } from '../../gi/giCases.js';
import { row } from './row.js';

const cases = {
  gi_gastroschisis: [
    "Newborn with exposed bowel to the right of a normally inserted umbilical cord. No sac is visible.",
    "The defect lies beside the umbilicus and leaves bowel uncovered.",
    ["Amniotic fluid irritates the exposed bowel.", "Associated intestinal atresia can delay feeding.", "Chromosomal abnormalities are less common than in omphalocele."],
  ],
  gi_omphalocele: [
    "At birth, bowel and liver protrude in a midline sac with the umbilical cord attached to its apex.",
    "A membrane surrounds organs herniating through the umbilical ring.",
    ["The embryonic midgut normally returns to the abdomen by week 10.", "The sac contains amnion and peritoneum.", "Look for cardiac defects and trisomies 13 and 18."],
  ],
  gi_tef: [
    "Newborn coughs and turns blue during feeds. An orogastric tube coils in the chest and the stomach contains air.",
    "A blind upper esophagus traps the tube while a distal fistula lets air reach the stomach.",
    ["Impaired fetal swallowing can cause polyhydramnios.", "Secretions pool above the atresia.", "Check for other VACTERL anomalies."],
  ],
  gi_pyloric: [
    "Hungry 5-week-old with projectile nonbilious vomiting and a small olive-shaped epigastric mass.",
    "Obstruction before the bile duct opening keeps vomit free of bile.",
    ["Pyloric muscle thickens during early infancy.", "Gastric acid loss causes hypochloremic metabolic alkalosis.", "Ultrasound shows an elongated, thickened pylorus."],
  ],
  gi_duod_atresia: [
    "Newborn with trisomy 21 and a double bubble. Surgery finds a blind-ending duodenum with no pancreatic ring.",
    "Two gas bubbles mark a stomach and proximal duodenum above a complete obstruction.",
    ["Failure of duodenal recanalization causes atresia.", "Prenatal ultrasound may show polyhydramnios.", "Vomiting is bilious when the block is distal to the ampulla."],
  ],
  gi_jejunal_atresia: [
    "Neonate with bilious vomiting and three dilated upper abdominal loops. Surgery shows a gap beyond the duodenum.",
    "The third bubble localizes the obstruction to the proximal jejunum.",
    ["A fetal vascular disruption can destroy a segment of bowel.", "The disconnected ends are blind.", "A severe form leaves distal bowel coiled around a feeding vessel."],
  ],
  gi_annular: [
    "Infant has bilious emesis and a double bubble. Imaging shows pancreatic tissue encircling the second duodenum.",
    "A ring of pancreatic tissue narrows the duodenal lumen.",
    ["Abnormal migration of the ventral pancreatic bud produces the ring.", "Partial obstruction can present in adulthood.", "Adults can develop pancreatitis."],
  ],
  gi_malrotation: [
    "Newborn with sudden bilious vomiting and shock. Ultrasound shows mesenteric vessels spiraling around the SMA.",
    "A narrow mesenteric base lets the midgut twist around its blood supply.",
    ["Abnormal rotation leaves the bowel poorly fixed.", "Venous obstruction can progress to arterial ischemia.", "Bilious vomiting in a neonate requires urgent evaluation."],
  ],
  gi_hirschsprung: [
    "No meconium by 48 hours. Rectal exam triggers explosive stool and biopsy shows absent ganglion cells.",
    "The aganglionic distal colon cannot relax.",
    ["Neural crest cells fail to colonize the distal gut.", "The proximal colon dilates behind the obstruction.", "Enterocolitis is a serious complication."],
  ],
  gi_nec: [
    "Premature infant develops bloody stools and abdominal distension after feeds. X-ray shows gas in the bowel wall.",
    "Pneumatosis intestinalis in a sick premature infant points to necrotizing enterocolitis.",
    ["Intestinal immaturity increases susceptibility to injury.", "Gas may enter the portal venous system.", "Free intraperitoneal air suggests perforation."],
  ],
  gi_meckel: [
    "A well toddler passes painless maroon stool. A technetium scan shows ectopic gastric mucosa near the distal ileum.",
    "Acid from ectopic gastric tissue ulcerates neighboring ileum.",
    ["The vitelline duct normally disappears.", "This true diverticulum includes all bowel wall layers.", "It arises on the antimesenteric border."],
  ],
  gi_intussusception: [
    "A 9-month-old repeatedly screams and draws up her knees between quiet spells. Ultrasound shows a target sign.",
    "Telescoping bowel produces concentric rings on ultrasound.",
    ["The ileum commonly enters the colon.", "Venous congestion can cause bloody mucus late in the course.", "An enema can reduce uncomplicated ileocolic cases."],
  ],
  gi_aphthous: [
    "Recurrent painful round ulcers with yellow centers inside the lower lip heal within ten days without scarring.",
    "Minor aphthae favor mobile, nonkeratinized oral mucosa.",
    ["A red halo surrounds a shallow ulcer.", "Vesicles usually do not precede the ulcers.", "Genital ulcers and uveitis suggest Behçet disease."],
  ],
  gi_oral_scc: [
    "A smoker has an indurated lateral tongue ulcer persisting six weeks. Biopsy shows invading nests with keratin pearls.",
    "Keratin pearls in an invasive oral lesion indicate squamous differentiation.",
    ["Tobacco and heavy alcohol use act synergistically.", "The lateral tongue and mouth floor are high-risk sites.", "Cervical lymph nodes can harbor metastases."],
  ],
  gi_sialadenitis: [
    "Meals trigger painful swelling below the jaw. A hard calculus is palpable in the floor of the mouth.",
    "Salivation against an obstructed duct causes meal-related pain.",
    ["The submandibular gland is most often affected.", "Its secretion travels through Wharton duct.", "Stasis can lead to bacterial infection."],
  ],
  gi_pleomorphic: [
    "A slow-growing painless mobile parotid mass contains epithelial and myoepithelial cells in cartilage-like stroma.",
    "Mixed epithelial and chondromyxoid tissue identifies pleomorphic adenoma.",
    ["It is the most common benign salivary tumor.", "Incomplete excision can lead to recurrence.", "Sudden growth raises concern for malignant transformation."],
  ],
  gi_warthin: [
    "An older smoker has bilateral parotid nodules with cystic spaces lined by oncocytes over lymphoid follicles.",
    "Oncocytic epithelium over lymphoid stroma is characteristic of Warthin tumor.",
    ["The tumor favors the parotid tail.", "Smoking is strongly associated.", "Multifocal and bilateral lesions occur."],
  ],
  gi_mucoepidermoid: [
    "A painful parotid mass causes facial weakness. Histology shows mucous, intermediate and squamous cells.",
    "Mixed mucous and epidermoid cells identify this salivary malignancy.",
    ["The parotid is a common site.", "Facial weakness suggests local invasion.", "High-grade tumors have more solid areas and greater atypia."],
  ],
  gi_achalasia: [
    "Solids and liquids stick from onset. Manometry shows absent peristalsis and impaired lower sphincter relaxation.",
    "Failure of lower esophageal sphincter relaxation distinguishes achalasia from scleroderma.",
    ["Inhibitory myenteric neurons are lost.", "A barium swallow may show a bird-beak taper.", "Endoscopy helps exclude an obstructing tumor."],
  ],
  gi_gerd: [
    "Burning behind the sternum with sour regurgitation when lying down after meals improves with acid suppression.",
    "Postprandial reflux produces heartburn and a sour taste.",
    ["Transient lower sphincter relaxation allows reflux.", "Endoscopy can be normal.", "Chronic injury may lead to a peptic stricture or Barrett esophagus."],
  ],
  gi_eoe: [
    "A young man with asthma has recurrent meat impactions, esophageal rings and 45 eosinophils per high-power field.",
    "Food impaction with dense esophageal eosinophilia suggests eosinophilic esophagitis.",
    ["Type 2 inflammation drives mucosal injury.", "Biopsies from multiple levels help detect patchy disease.", "Fibrosis can cause fixed strictures."],
  ],
  gi_plummer: [
    "A woman with iron deficiency, spoon nails and solid-food dysphagia has a thin cervical esophageal web.",
    "An upper esophageal web plus iron deficiency explains the dysphagia.",
    ["Glossitis can accompany iron deficiency.", "Webs narrow the proximal lumen.", "Upper aerodigestive squamous cancer risk increases."],
  ],
  gi_mallory: [
    "Repeated retching is followed by hematemesis. Endoscopy shows a linear mucosal split at the gastroesophageal junction.",
    "Retching can tear the mucosa at the gastric cardia.",
    ["A sudden pressure gradient produces the tear.", "Bleeding often stops spontaneously.", "A full-thickness rupture instead risks mediastinitis."],
  ],
  gi_boerhaave: [
    "After forceful vomiting, a man develops severe chest pain, neck crepitus and a left pleural effusion.",
    "Air escaping through a transmural esophageal rupture can track into the neck.",
    ["The distal left posterolateral wall is a typical site.", "Mediastinal contamination can cause sepsis.", "Urgent specialist evaluation is essential."],
  ],
  gi_varices: [
    "A patient with cirrhosis vomits large amounts of blood. Endoscopy shows tortuous submucosal veins distally.",
    "Portal hypertension dilates distal esophageal venous collaterals.",
    ["The left gastric vein drains into the portal system.", "Esophageal veins communicate with the azygos system.", "Rupture can cause rapid blood loss."],
  ],
  gi_des: [
    "Intermittent chest pain and dysphagia. Manometry shows premature distal contractions with normal sphincter relaxation.",
    "Premature contractions with preserved junctional relaxation favor distal esophageal spasm.",
    ["Symptoms can involve both solids and liquids.", "Barium studies may show a corkscrew pattern.", "Manometry distinguishes spasm from type III achalasia."],
  ],
  gi_scleroderma_eso: [
    "Raynaud phenomenon, tight fingers and severe reflux. Manometry shows absent distal contractions and a weak LES.",
    "A hypotensive lower sphincter and poor distal clearance promote reflux in systemic sclerosis.",
    ["The distal esophagus contains smooth muscle.", "Atrophy and fibrosis reduce contractility.", "Chronic reflux can produce strictures."],
  ],
  gi_barrett: [
    "Longstanding reflux. Salmon-colored mucosa extends 4 cm above the gastric folds and biopsy shows goblet cells.",
    "Distal esophageal intestinal metaplasia marks Barrett esophagus.",
    ["Normal esophageal lining is stratified squamous epithelium.", "Chronic acid exposure promotes columnar replacement.", "Dysplasia may precede adenocarcinoma."],
  ],
  gi_eso_scc: [
    "A heavy smoker with progressive dysphagia has a mid-esophageal mass containing keratin pearls and cell bridges.",
    "Intercellular bridges and keratinization indicate squamous carcinoma.",
    ["Smoking and alcohol increase risk.", "Upper and middle esophageal sites are common.", "Progressive luminal narrowing affects solids first."],
  ],
  gi_eso_adeno: [
    "A man with chronic reflux now has weight loss and progressive dysphagia. Distal biopsy shows invasive malignant glands.",
    "Invasive glands in the distal esophagus indicate adenocarcinoma.",
    ["Obesity increases reflux risk.", "Barrett metaplasia is a precursor.", "Invasion separates carcinoma from mucosal dysplasia."],
  ],
  gi_zenker: [
    "Halitosis and regurgitation of old food. Contrast fills a posterior pouch above the upper esophageal sphincter.",
    "Retained food in a pharyngoesophageal pouch causes delayed regurgitation.",
    ["Impaired cricopharyngeal opening raises pressure.", "Mucosa protrudes through Killian dehiscence.", "Aspiration can cause recurrent pneumonia."],
  ],
  gi_curling: [
    "After extensive burns and hypovolemic shock, a patient develops upper GI bleeding from acute duodenal ulcers.",
    "Burn-related hypoperfusion can cause Curling ulcers.",
    ["Fluid shifts reduce effective circulating volume.", "Ischemia impairs mucosal defenses.", "Ulcers can bleed even without prior dyspepsia."],
  ],
  gi_cushing_ulcer: [
    "A patient with raised intracranial pressure after head trauma develops gastric acid hypersecretion and a bleeding ulcer.",
    "Brain injury can increase vagal stimulation of gastric acid secretion.",
    ["Vagal output stimulates parietal cells.", "Ulceration can affect the stomach or duodenum.", "Perforation is a serious complication."],
  ],
  gi_autoimmune_gastritis: [
    "Macrocytosis, numb feet and high gastrin accompany body-predominant gastric atrophy and intrinsic factor antibodies.",
    "Loss of parietal cells reduces both intrinsic factor and acid.",
    ["Vitamin B12 absorption falls.", "Reduced acid feedback raises gastrin.", "Antral mucosa is relatively spared."],
  ],
  gi_menetrier: [
    "Edema and hypoalbuminemia accompany giant gastric body folds, foveolar hyperplasia and reduced acid output.",
    "Protein loss through hypertrophic gastric mucosa causes edema.",
    ["Excess TGF-alpha signaling stimulates mucus cells.", "Parietal cells become less abundant.", "The antrum is often spared."],
  ],
  gi_gastric_intestinal: [
    "An older man has weight loss and an ulcerated antral mass with malignant glands beside intestinal metaplasia.",
    "A gland-forming cancer arising in metaplastic stomach favors the intestinal subtype.",
    ["Chronic H. pylori infection increases risk.", "Atrophy can precede intestinal metaplasia.", "Dysplasia precedes invasive cancer."],
  ],
  gi_gastric_diffuse: [
    "Early satiety and a rigid, nondistensible stomach. Biopsy shows scattered signet-ring cells infiltrating the wall.",
    "Poorly cohesive cells diffusely stiffen the stomach in linitis plastica.",
    ["Intracellular mucin displaces the nucleus.", "Loss of E-cadherin impairs adhesion.", "Inherited CDH1 variants predispose to this subtype."],
  ],
  gi_gastric_ulcer: [
    "Epigastric pain worsens soon after meals in a frequent NSAID user. Endoscopy shows a benign crater on the lesser curve.",
    "A lesser-curvature mucosal crater localizes the ulcer to the stomach.",
    ["NSAIDs reduce protective prostaglandins.", "H. pylori is another major cause.", "Biopsy helps exclude an ulcerated malignancy."],
  ],
  gi_duodenal_ulcer: [
    "Nocturnal epigastric pain improves briefly with food. Endoscopy shows a crater just beyond the pylorus.",
    "A crater in the bulb beyond the pylorus is a duodenal ulcer.",
    ["Antral H. pylori can increase acid delivery.", "Posterior ulcers can erode the gastroduodenal artery.", "Anterior ulcers can perforate."],
  ],
  gi_perforation: [
    "Sudden severe epigastric pain, a rigid abdomen and free air beneath the diaphragm follow weeks of ulcer symptoms.",
    "Air under the diaphragm with peritonitis suggests a perforated hollow organ.",
    ["An anterior duodenal ulcer can open into the peritoneum.", "Leaking gastric contents cause chemical peritonitis.", "Urgent surgical assessment is needed."],
  ],
  gi_vipoma: [
    "Watery diarrhea persists with fasting. Low potassium, absent gastric acid and a pancreatic mass.",
    "Watery diarrhea, hypokalemia and achlorhydria suggest VIP excess.",
    ["VIP raises intestinal cyclic AMP.", "Stool bicarbonate loss causes metabolic acidosis.", "The stool osmotic gap is low."],
  ],
  gi_celiac: [
    "Iron deficiency, bloating and itchy grouped elbow vesicles accompany positive IgA tissue transglutaminase antibodies.",
    "Malabsorption and dermatitis herpetiformis point to gluten-sensitive enteropathy.",
    ["HLA-DQ2 or DQ8 confers susceptibility.", "Duodenal biopsy shows villous atrophy and crypt hyperplasia.", "Total IgA helps interpret IgA-based screening."],
  ],
  gi_lactose: [
    "Milk triggers bloating and watery diarrhea that stops with fasting. Breath hydrogen rises after a lactose load.",
    "Undigested lactose draws water into the bowel and undergoes fermentation.",
    ["Lactase sits on the brush border.", "Colonic bacteria generate hydrogen.", "Symptoms may follow temporary villous injury."],
  ],
  gi_tropical: [
    "Years in the tropics, steatorrhea, low folate and B12, negative celiac tests and villous atrophy.",
    "Diffuse malabsorption after prolonged tropical residence suggests tropical sprue.",
    ["Proximal involvement impairs folate absorption.", "Distal involvement impairs B12 absorption.", "Symptoms can improve with antibiotics and folate."],
  ],
  gi_whipple: [
    "Migratory arthritis precedes weight loss and diarrhea. Small bowel macrophages are PAS-positive and acid-fast negative.",
    "Foamy macrophages containing bacterial material expand the villi in Whipple disease.",
    ["Tropheryma whipplei causes systemic infection.", "Arthralgia can precede digestive symptoms by years.", "Neurologic and cardiac involvement can occur."],
  ],
  gi_sibo: [
    "After blind-loop surgery a patient develops bloating, steatorrhea, low B12 and high folate.",
    "Stagnant small bowel allows excess bacteria to consume B12 and produce folate.",
    ["Bacteria deconjugate bile salts.", "Impaired micelle formation reduces fat absorption.", "A glucose breath test can support the diagnosis."],
  ],
  gi_short_bowel: [
    "After massive small bowel resection, a patient has persistent high-output diarrhea and needs parenteral nutrition.",
    "Loss of absorptive surface leaves too little bowel to maintain nutrition.",
    ["Remaining bowel can adapt over time.", "Ileal loss impairs B12 and bile salt absorption.", "Fluid and electrolyte depletion are common."],
  ],
  gi_sbo: [
    "After laparotomy, a fibrous band pinches the ileum. CT shows dilated small bowel upstream and collapsed bowel beyond.",
    "A discrete transition point favors mechanical obstruction.",
    ["Postoperative adhesions are a common cause.", "Proximal fluid accumulation causes vomiting.", "Continuous pain and peritoneal signs raise concern for ischemia."],
  ],
  gi_ileus: [
    "On opioids after surgery, a patient has a silent distended abdomen and diffuse bowel dilation with gas to the rectum.",
    "Diffuse dilation without a transition point suggests impaired motility.",
    ["Bowel handling suppresses peristalsis.", "Opioids slow intestinal transit.", "Hypokalemia can prolong symptoms."],
  ],
  gi_sigmoid_volvulus: [
    "A chronically constipated older adult has obstipation and a giant coffee-bean loop pointing toward the right diaphragm.",
    "A redundant sigmoid twists around its mesentery and balloons with gas.",
    ["The twist creates a closed loop.", "Ischemia can lead to perforation.", "Uncomplicated cases usually undergo endoscopic detorsion."],
  ],
  gi_appendicitis: [
    "Periumbilical pain migrates to the right lower quadrant with anorexia and fever. Ultrasound shows a blind 9-mm tube.",
    "Pain localizes as inflammation reaches the parietal peritoneum.",
    ["Early visceral pain refers to T10.", "An appendicolith can obstruct the lumen.", "A noncompressible enlarged appendix supports the diagnosis."],
  ],
  gi_indirect_hernia: [
    "A boy has a scrotal bulge entering the deep inguinal ring lateral to the inferior epigastric vessels.",
    "The deep ring lies lateral to the inferior epigastric vessels.",
    ["A patent processus vaginalis provides the route.", "The sac follows the spermatic cord.", "The bulge can enlarge with crying."],
  ],
  gi_direct_hernia: [
    "An older man has a groin bulge above the ligament that protrudes medial to the inferior epigastric vessels.",
    "A direct hernia pushes through the posterior inguinal wall in Hesselbach triangle.",
    ["Weak transversalis fascia predisposes to this defect.", "The sac bypasses the deep ring.", "Scrotal extension is uncommon."],
  ],
  gi_femoral_hernia: [
    "An older woman has a tender groin mass below the inguinal ligament and medial to the femoral vein.",
    "The femoral canal lies just medial to the femoral vein.",
    ["The bulge is typically lateral to the pubic tubercle.", "The rigid neck limits expansion.", "Strangulation risk is high."],
  ],
  gi_hiatal_sliding: [
    "Reflux worsens when supine. Barium imaging shows the gastroesophageal junction and cardia above the diaphragm.",
    "Upward displacement of the gastroesophageal junction defines a sliding hernia.",
    ["This is the most common hiatal hernia.", "Separation from the diaphragmatic crura weakens the reflux barrier.", "Position can change with straining."],
  ],
  gi_paraeso: [
    "Imaging shows the gastric fundus beside the thoracic esophagus while the gastroesophageal junction remains abdominal.",
    "The fundus rolls through the hiatus beside a normally positioned junction.",
    ["A large hernia can cause early satiety.", "Rotation can obstruct the stomach.", "Acute pain with unproductive retching suggests volvulus."],
  ],
  gi_sma_syndrome: [
    "After rapid weight loss, bilious vomiting improves prone. CT shows the third duodenum compressed against the aorta.",
    "Loss of the mesenteric fat cushion narrows the aortomesenteric angle.",
    ["The third duodenum crosses between the vessels.", "Proximal dilation causes postprandial fullness.", "Vomiting can worsen weight loss."],
  ],
  gi_ami: [
    "Atrial fibrillation and sudden severe abdominal pain despite minimal tenderness. CTA shows an SMA embolus.",
    "Early intestinal ischemia produces pain out of proportion to examination findings.",
    ["Cardiac emboli often lodge in the SMA.", "Normal early lactate cannot exclude ischemia.", "Peritoneal signs suggest advanced injury."],
  ],
  gi_chronic_ischemia: [
    "A smoker with peripheral artery disease loses weight by avoiding meals that predictably cause abdominal pain.",
    "Postprandial blood flow demand exceeds supply through stenotic mesenteric arteries.",
    ["Atherosclerosis is the usual cause.", "Collateral vessels may delay symptoms.", "CT angiography can show ostial stenoses."],
  ],
  gi_colonic_ischemia: [
    "After prolonged hypotension, an older adult develops left abdominal cramps and bloody stools with splenic flexure edema.",
    "Low flow injures vulnerable colonic watershed zones.",
    ["The splenic flexure lies between SMA and IMA territories.", "The rectosigmoid junction is another watershed.", "Rectal sparing is common."],
  ],
  gi_angiodysplasia: [
    "An older adult with aortic stenosis has intermittent painless bleeding. Colonoscopy shows flat branching cecal vessels.",
    "Fragile dilated mucosal vessels can bleed intermittently.",
    ["Lesions favor the right colon.", "Severe aortic stenosis promotes loss of large von Willebrand multimers.", "Chronic blood loss may cause iron deficiency."],
  ],
  gi_crohn: [
    "Chronic diarrhea and a draining perianal fistula accompany skip lesions and deep linear terminal ileal ulcers.",
    "Transmural inflammation explains fistulas and strictures.",
    ["Any GI segment can be affected.", "Noncaseating granulomas can support the diagnosis.", "Ileal disease can impair B12 absorption."],
  ],
  gi_uc: [
    "Bloody diarrhea and urgency. Colonoscopy shows continuous friable mucosa extending proximally from the rectum.",
    "Continuous distal mucosal inflammation favors ulcerative colitis.",
    ["Biopsy may show crypt abscesses.", "Severe disease can cause toxic megacolon.", "Extensive longstanding colitis raises colorectal cancer risk."],
  ],
  gi_microscopic: [
    "An older woman has chronic watery nocturnal diarrhea. Colonoscopy looks normal but biopsy shows a thick collagen band.",
    "Microscopic colitis can be invisible on gross examination.",
    ["A thick subepithelial collagen band defines the collagenous subtype.", "The lymphocytic subtype has increased intraepithelial lymphocytes.", "Diagnosis requires colonic biopsies."],
  ],
  gi_ibs: [
    "Recurrent abdominal pain related to defecation with changing stool frequency and form for a year. No alarm features.",
    "Pain linked to altered bowel habits is central to irritable bowel syndrome.",
    ["Visceral hypersensitivity can amplify discomfort.", "Constipation and diarrhea can alternate.", "Bleeding or weight loss warrants further evaluation."],
  ],
  gi_diverticulosis: [
    "Painless large-volume hematochezia. Colonoscopy shows a bleeding vessel at the neck of a colonic outpouching.",
    "A diverticulum can expose and injure a penetrating artery.",
    ["Mucosa and submucosa protrude through muscle.", "These outpouchings often involve the sigmoid.", "Bleeding can occur without inflammation."],
  ],
  gi_diverticulitis: [
    "Fever and focal left lower quadrant tenderness. CT shows fat stranding around an inflamed sigmoid outpouching.",
    "Pericolic inflammation distinguishes diverticulitis from uncomplicated diverticulosis.",
    ["Localized perforation can form an abscess.", "A bladder fistula can cause pneumaturia.", "Colonoscopy is generally deferred during acute inflammation."],
  ],
  gi_int_hemorrhoid: [
    "Painless bright red blood after defecation. Anoscopy shows prolapsing vascular cushions above the dentate line.",
    "Internal hemorrhoids originate above the dentate line.",
    ["Visceral innervation explains the usual lack of sharp pain.", "Straining promotes cushion prolapse.", "Bleeding often coats the stool."],
  ],
  gi_ext_hemorrhoid: [
    "After straining, a patient develops a sudden exquisitely painful blue lump beneath the skin at the anal verge.",
    "A clot below the dentate line creates a tense tender nodule.",
    ["Somatic nerves convey sharp pain.", "The lump is covered by anoderm.", "Pain often peaks within the first few days."],
  ],
  gi_fissure: [
    "Hard stool triggers tearing pain lasting an hour and blood on wiping. A posterior midline linear split is visible.",
    "A split in sensitive anoderm causes intense pain during and after defecation.",
    ["Constipation is a common trigger.", "Sphincter spasm impairs healing.", "Multiple lateral lesions suggest secondary disease."],
  ],
  gi_villous: [
    "An older adult has mucus-rich diarrhea and hypokalemia. A large sessile rectal polyp has fingerlike dysplastic fronds.",
    "Large villous adenomas can secrete fluid and electrolytes.",
    ["The fronds contain fibrovascular cores.", "Size and high-grade dysplasia increase cancer risk.", "Severe losses can cause prerenal kidney injury."],
  ],
  gi_fap: [
    "A teenager has over 1,000 colorectal adenomas and a germline APC variant. No extraintestinal findings are present.",
    "Classic APC-associated polyposis produces countless adenomas early in life.",
    ["Inheritance is autosomal dominant.", "APC normally limits beta-catenin signaling.", "Untreated lifetime colorectal cancer risk approaches 100%."],
  ],
  gi_gardner: [
    "Hundreds of colonic adenomas accompany mandibular osteomas, extra teeth and epidermoid cysts.",
    "Jaw osteomas and dental anomalies identify the Gardner phenotype of APC-associated polyposis.",
    ["Inheritance is autosomal dominant.", "Desmoid tumors may complicate disease.", "Skin and skeletal clues can precede intestinal symptoms."],
  ],
  gi_turcot: [
    "A teenager with familial adenomatous polyposis develops a cerebellar medulloblastoma. Which named association fits?",
    "Colorectal neoplasia with a primary brain tumor is the Turcot phenotype.",
    ["APC-associated cases favor medulloblastoma.", "Mismatch repair defects can be associated with gliomas.", "The name describes more than one genetic pathway."],
  ],
  gi_pjs: [
    "Mottled dark macules on the lips and buccal mucosa accompany jejunal polyps with branching smooth muscle cores.",
    "Mucocutaneous pigmentation and arborizing hamartomas suggest Peutz-Jeghers syndrome.",
    ["Germline STK11 variants are typical.", "Small bowel polyps can cause intussusception.", "Pancreatic and breast cancer risks increase."],
  ],
  gi_juvenile: [
    "A child with recurrent rectal bleeding has eight hamartomatous colorectal polyps with cystically dilated glands.",
    "Multiple juvenile-type colorectal polyps suggest a hereditary syndrome.",
    ["SMAD4 and BMPR1A variants are implicated.", "A single sporadic juvenile polyp has different implications.", "The syndrome increases colorectal cancer risk."],
  ],
  gi_mutyh: [
    "Two siblings have dozens of adenomas despite unaffected parents. Testing shows biallelic base excision repair defects.",
    "Recessive inheritance and defective base excision repair suggest MUTYH polyposis.",
    ["MUTYH encodes a DNA glycosylase.", "Adenoma counts vary widely.", "Affected siblings can lack a vertical family history."],
  ],
  gi_lynch: [
    "Early colon and endometrial cancers span generations. A tumor has microsatellite instability and few precursor polyps.",
    "Inherited mismatch repair failure can cause early cancers without diffuse polyposis.",
    ["MLH1 and MSH2 are common implicated genes.", "Proximal colon cancers are frequent.", "Endometrial cancer can be the first presentation."],
  ],
  gi_crc_right: [
    "Fatigue and iron deficiency without obstruction. Colonoscopy reveals a friable exophytic mass in the cecum.",
    "A proximal colonic tumor can bleed silently for months.",
    ["The proximal colon has a wide lumen.", "Liquid contents can pass a bulky lesion.", "Occult blood loss causes microcytosis."],
  ],
  gi_crc_left: [
    "Progressive constipation and narrow bloody stools. Imaging shows an annular apple-core mass in the descending colon.",
    "A distal circumferential carcinoma can obstruct passage of formed stool.",
    ["The distal lumen is relatively narrow.", "Cramping can accompany progressive narrowing.", "Biopsy establishes the histologic diagnosis."],
  ],
  gi_alcoholic_hep: [
    "Heavy drinking, new jaundice, tender hepatomegaly, AST 210 and ALT 85. Biopsy shows neutrophils and Mallory-Denk bodies.",
    "Recent jaundice with AST predominance after heavy alcohol use suggests alcohol-associated hepatitis.",
    ["Both enzymes are typically below 400 U/L.", "Ballooned hepatocytes reflect cell injury.", "Mallory-Denk bodies contain damaged intermediate filaments."],
  ],
  gi_masld: [
    "Obesity, type 2 diabetes and a diffusely bright liver on ultrasound. Minimal alcohol use and no other cause identified.",
    "Metabolic dysfunction-associated steatotic liver disease (MASLD) combines liver fat with cardiometabolic risk.",
    ["Insulin resistance promotes hepatic fat accumulation.", "Steatohepatitis adds inflammation and ballooning.", "Fibrosis stage strongly predicts liver outcomes."],
  ],
  gi_autoimmune_hep: [
    "A young woman has markedly high aminotransferases, elevated IgG, smooth muscle antibodies and interface hepatitis.",
    "High IgG with interface inflammation and compatible antibodies suggests autoimmune hepatitis.",
    ["Type 1 disease often features ANA or smooth muscle antibodies.", "Portal infiltrates may contain plasma cells.", "Untreated inflammation can progress to cirrhosis."],
  ],
  gi_cirrhosis: [
    "Ascites, splenomegaly and esophageal varices accompany a nodular liver with bridging fibrosis and regenerative nodules.",
    "Fibrous septa and regenerative nodules distort hepatic blood flow.",
    ["Increased portal resistance causes collateral veins.", "Splenic sequestration lowers platelet counts.", "Reduced synthetic function can prolong the INR."],
  ],
  gi_sbp: [
    "A patient with cirrhosis develops fever and diffuse tenderness. Ascites has 620 neutrophils/mm³ with no surgical source.",
    "An ascitic neutrophil count of at least 250/mm³ supports spontaneous bacterial peritonitis.",
    ["Symptoms can be subtle.", "Diagnostic paracentesis identifies neutrocytic ascites.", "A negative culture does not exclude infection."],
  ],
  gi_hep_enceph: [
    "After a GI bleed, a patient with cirrhosis develops sleep reversal, confusion and flapping hands on wrist extension.",
    "A nitrogen load from digested blood can precipitate hepatic encephalopathy.",
    ["Portosystemic shunting reduces toxin clearance.", "Asterixis is a brief loss of sustained posture.", "Ammonia levels alone cannot establish the diagnosis."],
  ],
  gi_budd: [
    "A woman with polycythemia vera develops painful hepatomegaly and ascites. Doppler shows occluded hepatic veins.",
    "Obstruction of hepatic venous outflow causes congestive liver injury.",
    ["Myeloproliferative disease increases thrombosis risk.", "Centrilobular hepatocytes are vulnerable to congestion.", "The caudate lobe can enlarge through separate venous drainage."],
  ],
  gi_pvt: [
    "After pancreatitis, imaging shows thrombus in the vessel bringing splenic and mesenteric blood into the liver.",
    "Portal vein thrombosis obstructs hepatic inflow.",
    ["Local inflammation can promote thrombosis.", "Chronic obstruction can produce cavernous transformation.", "Portal hypertension can occur with preserved liver function."],
  ],
  gi_reye: [
    "A child given aspirin during influenza develops vomiting, confusion, hyperammonemia and microvesicular fatty liver.",
    "Acute encephalopathy and hepatic mitochondrial injury after viral illness suggest Reye syndrome.",
    ["Impaired fatty acid oxidation causes small lipid droplets.", "Hypoglycemia can occur.", "Cerebral edema is a serious complication."],
  ],
  gi_wilson: [
    "A teenager with hepatitis, tremor and personality changes has golden-brown corneal rings and low ceruloplasmin.",
    "Liver and neurologic disease with corneal copper deposition suggests Wilson disease.",
    ["ATP7B dysfunction impairs biliary copper excretion.", "Urinary copper is often elevated.", "Coombs-negative hemolysis can occur."],
  ],
  gi_hemochromatosis: [
    "Bronze skin, diabetes and second MCP joint pain accompany high transferrin saturation and homozygous HFE C282Y.",
    "Increased intestinal iron absorption causes progressive tissue iron overload.",
    ["Low hepcidin activity permits excess iron export.", "Iron can injure liver, pancreas and heart.", "Ferritin alone is nonspecific because inflammation also raises it."],
  ],
  gi_hemangioma: [
    "An incidental liver lesion shows discontinuous peripheral nodular enhancement with progressive inward fill-in.",
    "Contrast slowly fills vascular spaces from the periphery inward.",
    ["This is a common benign liver lesion.", "T2-weighted MRI often shows high signal.", "Typical asymptomatic lesions usually need no treatment."],
  ],
  gi_fnh: [
    "Incidental hypervascular liver mass with a central stellate scar and hepatobiliary contrast uptake.",
    "Functioning hepatocytes that retain contrast favor focal nodular hyperplasia.",
    ["The lesion reflects a hyperplastic response to abnormal blood flow.", "A central fibrous scar may enhance late.", "Typical lesions have negligible malignant potential."],
  ],
  gi_adenoma: [
    "Estrogen use and acute pain from a bleeding liver mass. Biopsy shows bland hepatocytes without portal tracts.",
    "Estrogen exposure and hemorrhage suggest hepatocellular adenoma.",
    ["Anabolic steroids are another risk factor.", "Large lesions carry greater bleeding risk.", "Beta-catenin activation increases malignant potential."],
  ],
  gi_hcc: [
    "A cirrhotic patient has a new 4-cm liver mass with arterial enhancement and portal venous washout on multiphasic CT.",
    "Arterial enhancement followed by washout is characteristic of HCC in an at-risk liver.",
    ["Chronic hepatitis B can cause HCC without cirrhosis.", "AFP can remain normal.", "Tumor invasion of the portal vein can occur."],
  ],
  gi_angiosarcoma: [
    "A vinyl chloride worker has multiple hemorrhagic liver masses with atypical malignant cells lining vascular channels.",
    "Malignant endothelium in a vascular liver tumor suggests angiosarcoma.",
    ["Vinyl chloride exposure is a classic association.", "Arsenic exposure also increases risk.", "Rupture can cause hemoperitoneum."],
  ],
  gi_gilbert: [
    "Mild intermittent indirect jaundice during fasting in a healthy student. Liver enzymes and hemolysis tests are normal.",
    "Reduced bilirubin conjugation becomes evident during fasting or illness.",
    ["UGT1A1 activity is mildly decreased.", "Unconjugated bilirubin is albumin bound.", "The condition is benign."],
  ],
  gi_crigler: [
    "A neonate has severe persistent unconjugated jaundice, absent UGT1A1 activity and no response to phenobarbital.",
    "Complete loss of bilirubin conjugation distinguishes type I from type II.",
    ["Unconjugated bilirubin can enter the brain.", "Kernicterus can result.", "Type II retains some inducible enzyme activity."],
  ],
  gi_dubin: [
    "A healthy adult has isolated conjugated hyperbilirubinemia and a darkly pigmented liver with coarse brown granules.",
    "Black liver pigmentation distinguishes Dubin-Johnson from Rotor syndrome.",
    ["MRP2 dysfunction impairs canalicular transport.", "Urine contains predominantly coproporphyrin isomer I.", "The disorder is usually benign."],
  ],
  gi_rotor: [
    "Mild isolated conjugated hyperbilirubinemia with normal liver pigmentation and increased total urinary coproporphyrins.",
    "Impaired hepatic uptake and storage cause benign conjugated jaundice without dark pigment.",
    ["OATP1B1 and OATP1B3 transporters are deficient.", "Other liver tests are usually normal.", "Total urinary coproporphyrins rise severalfold."],
  ],
  gi_neonatal: [
    "A thriving term baby has mild indirect jaundice starting on day 3 and resolving by day 10 with normal stool color.",
    "Physiologic jaundice starts after the first 24 hours and resolves as conjugation matures.",
    ["Newborn red cells have shorter lifespans.", "Hepatic UGT activity is initially low.", "Jaundice on the first day warrants prompt evaluation."],
  ],
  gi_biliary_atresia: [
    "A 5-week-old has progressive jaundice, white stools, dark urine and high direct bilirubin with a firm enlarged liver.",
    "Acholic stools and conjugated jaundice in infancy demand urgent evaluation for biliary atresia.",
    ["Progressive duct obliteration blocks bile flow.", "Conjugated bilirubin enters urine.", "Earlier Kasai portoenterostomy improves the chance of bile drainage."],
  ],
  gi_psc: [
    "A man with ulcerative colitis has pruritus and high ALP. MRCP shows beading of intrahepatic and extrahepatic ducts.",
    "Alternating strictures and dilation create a beaded biliary tree.",
    ["Concentric periductal fibrosis may be seen.", "Inflammatory bowel disease is strongly associated.", "Cholangiocarcinoma risk increases."],
  ],
  gi_pbc: [
    "A middle-aged woman has fatigue, itching, elevated ALP and antimitochondrial antibodies without duct dilation.",
    "Antimitochondrial antibodies and small duct injury suggest primary biliary cholangitis.",
    ["Autoimmune injury targets small intrahepatic ducts.", "IgM is often elevated.", "Chronic cholestasis can impair fat-soluble vitamin absorption."],
  ],
  gi_cholangiocarcinoma: [
    "A patient with PSC develops progressive jaundice and weight loss. Biopsy of a hilar stricture shows malignant glands.",
    "An adenocarcinoma centered on the hepatic duct confluence is a perihilar cholangiocarcinoma.",
    ["Chronic biliary inflammation increases risk.", "The tumor can obstruct both hepatic ducts.", "CA 19-9 can rise in benign obstruction as well."],
  ],
  gi_biliary_colic: [
    "After a fatty meal, steady RUQ pain lasts 90 minutes and resolves. Gallstones are seen without wall thickening or fever.",
    "Transient cystic duct obstruction causes self-limited pain without inflammation.",
    ["Gallbladder contraction increases pressure against the stone.", "Liver tests are often normal.", "Persistent pain with fever suggests a complication."],
  ],
  gi_choledocho: [
    "RUQ pain and jaundice without fever. Direct bilirubin and ALP are high and MRCP shows a distal common duct stone.",
    "A common bile duct stone obstructs drainage from the liver.",
    ["Conjugated bilirubin can darken urine.", "Duct dilation may be visible on ultrasound.", "An impacted stone can precipitate pancreatitis."],
  ],
  gi_cholecystitis: [
    "RUQ pain persists for 12 hours with fever and inspiratory arrest on palpation. Ultrasound shows stones and wall edema.",
    "Persistent cystic duct obstruction inflames the gallbladder.",
    ["Murphy sign reflects focal tenderness.", "Pericholecystic fluid supports inflammation.", "Failure of gallbladder filling on HIDA suggests cystic duct obstruction."],
  ],
  gi_gallstone_ileus: [
    "An older woman has vomiting and obstipation. CT shows pneumobilia, dilated small bowel and a calcified ileal stone.",
    "Mechanical obstruction, biliary gas and an ectopic stone form Rigler triad.",
    ["A cholecystoenteric fistula allows passage of the stone.", "The distal ileum is a common impaction site.", "Despite the name, obstruction is mechanical."],
  ],
  gi_porcelain: [
    "Imaging for unrelated symptoms shows dense curvilinear calcification outlining the entire gallbladder wall.",
    "Mural calcification gives the gallbladder its porcelain appearance.",
    ["Chronic inflammation is associated.", "The calcification lies in the wall rather than a mobile stone.", "Cancer risk varies with the pattern of calcification."],
  ],
  gi_cholangitis: [
    "Fever with rigors, jaundice and RUQ pain accompany a dilated common bile duct containing a stone.",
    "Fever, right upper quadrant pain and jaundice form Charcot triad.",
    ["Biliary obstruction favors ascending infection.", "Hypotension and confusion indicate severe illness.", "Treatment includes antibiotics and prompt biliary drainage."],
  ],
  gi_acute_panc: [
    "Severe persistent epigastric pain radiates to the back with vomiting and lipase eight times the upper limit of normal.",
    "Typical pain and lipase over three times normal meet two diagnostic criteria.",
    ["Imaging is the third criterion when diagnosis is uncertain.", "Gallstones and alcohol are common causes.", "Systemic inflammation can cause early organ failure."],
  ],
  gi_chronic_panc: [
    "Years of recurrent epigastric pain progress to oily stools and diabetes. CT shows a calcified atrophic pancreas.",
    "Calcification with exocrine and endocrine failure suggests chronic pancreatitis.",
    ["Fibrosis progressively destroys acinar tissue.", "Fecal elastase can be low.", "Serum lipase may be normal in advanced disease."],
  ],
  gi_pancreatic_ca: [
    "Painless progressive jaundice, weight loss and a palpable gallbladder accompany a hypovascular pancreatic head mass.",
    "A pancreatic head tumor can obstruct the distal common bile duct.",
    ["Ductal adenocarcinoma is the commonest pancreatic malignancy.", "Smoking increases risk.", "CA 19-9 can help monitor treatment but is unsuitable for population screening."],
  ],
};

const labels = {
  gi_tef: 'Esophageal atresia with distal TEF',
  gi_masld: 'MASLD',
  gi_sbo: 'Adhesive bowel obstruction',
};

// Distinctions specific to the shortened cases.
const contrasts = {
  gi_duod_atresia: {
    gi_jejunal_atresia: 'A jejunal obstruction would leave the duodenum patent and dilate bowel beyond it.',
    gi_annular: 'An annular pancreas compresses the duodenum from outside. No ring was found.',
  },
  gi_gastric_ulcer: {
    gi_duodenal_ulcer: 'Duodenal ulcers lie beyond the pylorus. The lesser curvature is part of the stomach.',
  },
  gi_turcot: {
    gi_fap: 'FAP explains the adenomas, but the accompanying brain tumor points to a more specific association.',
    gi_lynch: 'Lynch syndrome involves mismatch repair deficiency. Medulloblastoma with extensive polyposis favors an APC-associated syndrome.',
  },
  gi_cirrhosis: {
    gi_hcc: 'HCC can complicate cirrhosis, but the stem describes diffuse scarring without a focal tumor.',
  },
};

export const gastro = {
  id: 'gi', name: 'Gastroenterology', icon: '🍽️', chapters: GI_CHAPTERS,
  items: Object.entries(cases).map(([id, [q, k, hy]]) => {
    const { name, chapter, lookalikes } = GI_BY_ID[id];
    const options = Object.entries(lookalikes).map(([other, why]) => [
      labels[other] || GI_BY_ID[other].name, contrasts[id]?.[other] || why, cases[other][0],
    ]);
    return row(id, chapter, q, labels[id] || name, k, hy, ...options);
  }),
};
