'use strict';
/**
 * The brief shown after a Gastrointestinal case is revealed, so a round teaches.
 * 'Diagnosis name': [what it is, high-yield point, high-yield point]
 * Names must match the bank exactly; check.js fails on a missing or stray one.
 * Written in our own words to First Aid's facts.
 */
module.exports = {
  // Congenital & pediatric
  'Gastroschisis': ['Abdominal contents herniate through a paraumbilical wall defect (lateral fold failure), with no covering sac.', 'Right of the umbilicus; bowel exposed to amniotic fluid; linked to jejunal/ileal atresia.', 'Rarely chromosomal; good prognosis (vs omphalocele).'],
  'Omphalocele': ['Abdominal contents herniate through the umbilical ring, covered by peritoneum and amnion.', 'Midline, membrane-covered ("m" for midline and membrane).', 'Linked to trisomy 13 and 18, Beckwith-Wiedemann, and cardiac, GU and neural tube defects.'],
  'Congenital umbilical hernia': ['The umbilical ring is slow to close after physiologic midgut herniation, leaving a skin-covered defect.', 'Reducible; bulges with crying or straining.', 'Linked to Down syndrome and congenital hypothyroidism; small ones close by themselves.'],
  'Esophageal atresia with tracheoesophageal fistula': ['Most common TEF type (85%): a blind upper esophageal pouch with the lower esophagus joined to the trachea.', 'Polyhydramnios; drooling, choking and vomiting with first feeds; NG tube will not pass; gastric bubble on CXR.', 'Linked to VACTERL; pure EA gives a gasless abdomen.'],
  'H-type tracheoesophageal fistula': ['An intact esophagus joined to the trachea by a fistula shaped like an H.', 'Presents later with recurrent aspiration pneumonia and coughing with feeds.', 'The NG tube passes, so it is easily missed.'],
  'Hypertrophic pyloric stenosis': ['Hypertrophy and hyperplasia of the pyloric muscle; the most common gastric outlet obstruction of infancy.', 'Nonbilious projectile vomiting at 2-6 weeks, palpable olive, visible peristalsis; firstborn males; macrolide exposure.', 'Hypokalemic hypochloremic metabolic alkalosis; ultrasound to diagnose; pyloromyotomy.'],
  'Duodenal atresia': ['The duodenal lumen fails to recanalize after its solid-cord stage.', 'Bilious vomiting in the first 1-2 days; "double bubble" on x-ray.', 'Strongly associated with Down syndrome; polyhydramnios.'],
  'Jejunal and ileal atresia': ['Disruption of a fetal mesenteric vessel (usually the SMA) causes ischemic necrosis and resorption of bowel.', '"Triple bubble" and a gasless colon; bilious vomiting and distension.', 'Linked to cystic fibrosis, gastroschisis, and maternal smoking or vasoconstrictors (cocaine).'],
  'Annular pancreas': ['The ventral pancreatic bud rotates abnormally and forms a ring around the 2nd part of the duodenum.', 'Duodenal narrowing and vomiting.', 'Associated with Down syndrome.'],
  'Pancreas divisum': ['The ventral and dorsal pancreatic ducts fail to fuse at about 7 weeks.', 'The dorsal duct drains most of the gland through the minor papilla.', 'Common and mostly silent, but can cause chronic pain or recurrent pancreatitis.'],
  'Meckel diverticulum': ['A true diverticulum from a persistent vitelline (omphalomesenteric) duct, which may hold gastric or pancreatic tissue.', 'Rule of 2s: 2× more in males, 2 inches, 2 feet from the ileocecal valve, 2% of people, under age 2.', 'Painless bleeding, intussusception, volvulus; diagnose with a 99mTc-pertechnetate scan.'],
  'Hirschsprung disease': ['Congenital megacolon from absent ganglion cells in the distal colon (failed neural crest migration).', 'No meconium by 48 hours, bilious vomiting, squirt sign, empty rectum; transition zone.', 'RET mutation; linked to Down syndrome; rectal suction biopsy; resection.'],
  'Malrotation with midgut volvulus': ['Incomplete rotation of the midgut leaves the small bowel on the right, the colon on the left, and Ladd bands across the duodenum.', 'Sudden bilious vomiting in an infant is a surgical emergency.', 'The narrow mesenteric base lets the midgut twist and infarct.'],
  'Intussusception': ['A proximal segment of bowel telescopes into a distal one, most often at the ileocecal junction.', 'Episodic colicky pain with knees drawn up, currant jelly stool, sausage-shaped mass, target sign.', 'Lead points: hypertrophied Peyer patches (viral, rotavirus vaccine), Meckel, IgA vasculitis; tumors in adults.'],
  'Necrotizing enterocolitis': ['Necrosis of the intestinal mucosa in premature, formula-fed infants.', 'Mostly terminal ileum and proximal colon.', 'Pneumatosis intestinalis, portal venous gas and pneumoperitoneum on x-ray.'],
  'Congenital diaphragmatic hernia': ['A defect of the pleuroperitoneal membrane lets abdominal organs into the chest.', 'Usually left-sided (the liver protects the right).', 'Scaphoid abdomen, bowel sounds in the chest, pulmonary hypoplasia.'],
  'Biliary atresia': ['Fibro-obliterative destruction of the extrahepatic bile ducts in infancy.', 'Jaundice past 2 weeks, dark urine, acholic stools; high direct bilirubin and GGT; absent or abnormal gallbladder.', 'The most common reason for pediatric liver transplant.'],

  // Hernias & anatomy
  'Indirect inguinal hernia': ['Bowel passes through the deep ring, the canal and the superficial ring, lateral to the inferior epigastric vessels.', 'Due to a patent processus vaginalis; seen in infants (often with hydrocele) and young males.', 'Covered by all three layers of spermatic fascia.'],
  'Direct inguinal hernia': ['Bowel bulges through Hesselbach triangle, medial to the inferior epigastric vessels.', 'Acquired weakness of the transversalis fascia in older men.', 'Passes only through the superficial ring; "MDs don\'t lie" — Medial = Direct.'],
  'Femoral hernia': ['Bowel herniates through the femoral canal below the inguinal ligament, below and lateral to the pubic tubercle.', 'More common in women (though inguinal hernias are still more common overall).', 'Highest risk of incarceration and strangulation.'],
  'Sliding hiatal hernia': ['The GE junction and cardia slide up through the esophageal hiatus.', 'The most common hiatal hernia; "hourglass stomach".', 'Associated with GERD.'],
  'Paraesophageal hiatal hernia': ['The fundus rolls up into the chest beside a GE junction that stays in place.', 'Less reflux than the sliding type.', 'Risk of gastric volvulus and strangulation.'],
  'Spigelian hernia': ['A lateral ventral hernia through the Spigelian aponeurosis along the semilunar line.', 'Most occur low, below the arcuate line where the posterior rectus sheath is missing.', 'Often hard to feel; diagnose with ultrasound or CT.'],
  'Superior mesenteric artery syndrome': ['The 3rd part of the duodenum is compressed between the SMA and the aorta.', 'Intermittent postprandial pain, early satiety, bilious vomiting.', 'Follows loss of mesenteric fat: rapid weight loss, low body weight, bariatric surgery.'],
  'Nutcracker syndrome': ['The left renal vein is compressed between the SMA and the aorta.', 'Flank pain and gross hematuria from ruptured renal varicosities.', 'Left-sided varicocele in males.'],
  'Internal hemorrhoids': ['Dilated anal venous plexus above the pectinate line.', 'Visceral innervation, so painless bleeding.', 'Drain via the superior rectal vein to the portal system; risks are age and constipation.'],
  'Thrombosed external hemorrhoid': ['Dilated veins below the pectinate line that have clotted.', 'Somatic innervation (inferior rectal branch of the pudendal nerve) makes them painful.', 'Drain to superficial inguinal nodes and the internal pudendal vein.'],
  'Anal fissure': ['A tear in the anoderm below the pectinate line.', 'Pain with defecation and blood on the toilet paper.', 'Posterior midline (poorly perfused); linked to low fiber and constipation.'],

  // Mouth & salivary glands
  'Aphthous ulcers': ['Painful, shallow, round ulcers with a yellowish base (canker sores).', 'Recur often and heal without scarring.', 'Recurrent ones are linked to celiac disease, IBD, SLE, Behçet syndrome and HIV.'],
  'Oral squamous cell carcinoma': ['The most common malignancy of the oral cavity, usually on the tongue.', 'Nonhealing ulcer with raised, irregular borders.', 'Risks: tobacco, alcohol, HPV-16; leukoplakia and erythroplakia are precursors.'],
  'Sialolithiasis': ['A stone in a major salivary duct (most often submandibular).', 'Recurrent pain and swelling around meals.', 'Linked to salivary stasis (dehydration) and trauma.'],
  'Sialadenitis': ['Inflammation of a salivary gland.', 'Causes: obstruction, infection (S aureus, mumps), Sjögren syndrome.', 'Dehydrated or postoperative older patients get suppurative parotitis.'],
  'Pleomorphic adenoma': ['The most common salivary gland tumor; benign, usually in the parotid.', 'Chondromyxoid stroma with epithelium.', 'Recurs if incompletely excised or ruptured; may become malignant.'],
  'Warthin tumor': ['A benign cystic salivary tumor with lymphoid germinal centers.', 'Often bilateral or multifocal in the parotid.', 'Linked to smoking: "Warriors from Germany love smoking".'],
  'Mucoepidermoid carcinoma': ['The most common malignant salivary gland tumor.', 'Mucinous and squamous components.', 'Pain or facial nerve palsy suggests malignancy.'],

  // Esophagus
  'Achalasia': ['The LES fails to relax because inhibitory (NO/VIP) neurons of the myenteric plexus are lost.', 'Dysphagia to solids AND liquids; bird\'s beak on barium; absent peristalsis with high LES pressure.', 'Secondary to Chagas disease or malignancy; raises esophageal cancer risk; botox, dilation or surgery.'],
  'Gastroesophageal reflux disease': ['Transient drops in LES tone let gastric acid into the esophagus.', 'Heartburn and regurgitation; also chronic cough, hoarseness and asthma.', 'Complications: erosive esophagitis, stricture, Barrett esophagus.'],
  'Eosinophilic esophagitis': ['Chronic immune-mediated, eosinophil-rich inflammation of the esophagus.', 'Dysphagia and food impaction in young atopic patients; poor response to PPIs.', 'Rings and linear furrows on endoscopy.'],
  'Pill-induced esophagitis': ['A tablet lodged against the mucosa causes a local ulcer.', 'Culprits: bisphosphonates, tetracyclines, NSAIDs, iron, potassium chloride.', 'Prevent by taking pills upright with plenty of water.'],
  'Candida esophagitis': ['The most common infectious esophagitis.', 'White pseudomembranes on endoscopy.', 'Seen with immunosuppression (eg, low CD4 in HIV).'],
  'Herpes esophagitis': ['Esophageal infection with HSV-1.', 'Small, round, punched-out ulcers.', 'Seen in immunosuppressed patients; multinucleated cells with inclusions.'],
  'CMV esophagitis': ['Esophageal infection with cytomegalovirus.', 'Long, shallow, linear ulcers.', 'Very low CD4 counts; owl\'s-eye intranuclear inclusions.'],
  'Mallory-Weiss syndrome': ['Partial-thickness longitudinal tears at the GE junction from forceful vomiting.', 'Hematemesis, sometimes with abdominal or back pain.', 'Alcohol use disorder and bulimia; vs Boerhaave, which is transmural.'],
  'Boerhaave syndrome': ['Transmural rupture of the distal esophagus from violent retching.', 'Pneumomediastinum and subcutaneous emphysema (crepitus).', 'Most esophageal perforations overall are iatrogenic (instrumentation).'],
  'Esophageal varices': ['Dilated submucosal veins of the lower esophagus from portal hypertension.', 'Left gastric (portal) ↔ esophageal veins draining to the azygos (systemic).', 'Life-threatening hematemesis; octreotide and banding; TIPS lowers portal pressure.'],
  'Distal esophageal spasm': ['Uncoordinated, nonperistaltic esophageal contractions with normal LES pressure.', 'Dysphagia and angina-like chest pain; corkscrew esophagus.', 'Manometry is diagnostic; treat with nitrates and CCBs.'],
  'Scleroderma esophagus': ['Smooth muscle atrophy and fibrosis of the esophagus in systemic sclerosis (CREST).', 'Low LES pressure and distal dysmotility → severe reflux and dysphagia.', 'Leads to strictures, Barrett esophagus and aspiration.'],
  'Barrett esophagus': ['Intestinal metaplasia: squamous epithelium replaced by columnar cells with goblet cells in the distal esophagus.', 'Caused by chronic GERD.', 'Raises the risk of esophageal adenocarcinoma.'],
  'Esophageal squamous cell carcinoma': ['Malignancy of the upper 2/3 of the esophagus; most common worldwide.', 'Risks: alcohol, smoking, hot liquids, caustic strictures, achalasia, nitrosamines, Plummer-Vinson.', 'Progressive dysphagia (solids then liquids) and weight loss; no serosa, so it spreads early.'],
  'Esophageal adenocarcinoma': ['Malignancy of the lower 1/3 of the esophagus; most common in America.', 'Risks: chronic GERD, Barrett esophagus, obesity, smoking.', 'Progressive dysphagia and weight loss; poor prognosis.'],
  'Zenker diverticulum': ['A pharyngoesophageal false diverticulum through Killian triangle (between thyropharyngeal and cricopharyngeal parts of the inferior constrictor).', 'Dysphagia, regurgitation of old food, gurgling, halitosis, aspiration, neck mass.', 'Most common in older men.'],
  'Corrosive esophagitis': ['Esophageal injury from swallowing a caustic acid or alkali.', 'Burns of the mouth, drooling and refusal to swallow.', 'Can lead to strictures and later squamous cell carcinoma.'],

  // Stomach
  'NSAID-induced gastritis': ['Acute erosive gastritis from NSAIDs, which reduce protective PGE2.', 'Common in alcohol use disorder and daily NSAID users (eg, rheumatoid arthritis).', 'Can bleed; misoprostol (PGE1 analog) prevents it.'],
  'Curling ulcer': ['Acute stress ulcer after severe burns.', 'Hypovolemia causes mucosal ischemia.', '"Burned by the Curling iron".'],
  'Cushing ulcer': ['Acute stress ulcer after brain injury.', 'Increased vagal tone raises ACh and acid secretion.', '"Always Cushion the brain".'],
  'H pylori gastritis': ['The most common chronic gastritis, starting in the antrum and spreading to the body.', 'Gram-negative, urease-positive curved rod; urea breath test or stool antigen.', 'Raises the risk of peptic ulcers, gastric adenocarcinoma and MALT lymphoma.'],
  'Autoimmune gastritis': ['T-cell–driven autoantibodies against parietal cell H+/K+-ATPase and intrinsic factor.', 'Affects the body and fundus; achlorhydria raises gastrin.', 'Leads to pernicious anemia (B12 deficiency); raises gastric cancer and carcinoid risk.'],
  'Ménétrier disease': ['Hyperplasia of the fundic and body mucosa with giant rugae, sparing the antrum.', 'Excess mucus with protein loss; parietal cell atrophy with low acid.', 'Weight loss, Anorexia, Vomiting, Epigastric pain, Edema (WAVEE); precancerous.'],
  'Intestinal-type gastric adenocarcinoma': ['Gastric cancer arising from intestinal metaplasia, often on the lesser curvature as an ulcer with raised margins.', 'Risks: H pylori, nitrosamines (smoked foods), smoking, achlorhydria, chronic gastritis.', 'Metastases: Virchow node, Sister Mary Joseph nodule, Irish node, Blumer shelf; acanthosis nigricans, Leser-Trélat.'],
  'Diffuse-type gastric adenocarcinoma': ['Gastric cancer of signet ring cells infiltrating the wall, giving a thick leathery stomach (linitis plastica).', 'Not linked to H pylori; usually due to E-cadherin mutation.', 'Krukenberg tumor (bilateral ovarian metastases of mucin-secreting signet ring cells).'],
  'Gastric ulcer': ['Peptic ulcer of the stomach from weakened mucosal protection (H pylori ~70%, NSAIDs).', 'Pain worse with meals, causing weight loss.', 'Biopsy margins to exclude cancer; lesser curvature bleeds from the left gastric artery.'],
  'Duodenal ulcer': ['Peptic ulcer of the duodenum from more acid or less protection; H pylori in ~90%.', 'Pain eases with meals (weight gain); Zollinger-Ellison if refractory or multiple.', 'Posterior ulcers bleed from the gastroduodenal artery; anterior ulcers perforate.'],
  'Perforated peptic ulcer': ['An ulcer (usually anterior duodenal) erodes through the wall into the peritoneal cavity.', 'Sudden severe pain, board-like rigidity, peritonitis.', 'Free air under the diaphragm; shoulder pain via phrenic nerve irritation.'],
  'Gastrointestinal stromal tumor': ['A mesenchymal tumor of the interstitial cells of Cajal, most often in the stomach.', 'Driven by KIT (CD117) or PDGFRA mutations.', 'Treated with surgery and imatinib.'],
  'Zollinger-Ellison syndrome': ['A gastrin-secreting tumor (gastrinoma) of the pancreas or duodenum.', 'Multiple, refractory or jejunal ulcers; diarrhea from acid inactivating lipase.', 'Gastrin rises with a secretin stimulation test; associated with MEN1; treat with PPIs.'],
  'Dumping syndrome': ['Hyperosmolar food moves too fast from the stomach into the small intestine.', 'Early: cramps, diarrhea, flushing, palpitations; late: reactive hypoglycemia.', 'After gastric or esophageal surgery; sugary meals worsen it.'],

  // Malabsorption
  'Celiac disease': ['Autoimmune intolerance of gliadin (wheat, barley, rye) affecting the distal duodenum and proximal jejunum.', 'HLA-DQ2/DQ8; IgA anti-tTG, anti-endomysial and anti-deamidated gliadin antibodies; check IgA level.', 'Villous atrophy, crypt hyperplasia, intraepithelial lymphocytes; dermatitis herpetiformis; risk of T-cell lymphoma.'],
  'Lactose intolerance': ['Lactase deficiency, primary or after mucosal injury (eg, viral enteritis).', 'Osmotic diarrhea with low stool pH; normal villi.', 'Positive hydrogen breath test (rise >20 ppm after lactose).'],
  'Exocrine pancreatic insufficiency': ['Too few pancreatic enzymes from chronic pancreatitis, cystic fibrosis or an obstructing cancer.', 'Malabsorption of fat, fat-soluble vitamins (A, D, E, K) and B12.', 'Low fecal elastase; D-xylose test is NORMAL (vs mucosal disease).'],
  'Tropical sprue': ['A celiac-like malabsorption in people living in or visiting the tropics.', 'Affects the duodenum and jejunum, later the ileum; megaloblastic anemia from folate then B12 deficiency.', 'Responds to antibiotics (and folate).'],
  'Whipple disease': ['Infection with Tropheryma whipplei, an intracellular gram-positive organism.', 'Cardiac symptoms, Arthralgias and Neurologic signs; diarrhea comes later; older men.', 'PAS-positive foamy macrophages in the lamina propria ("Whipped cream in a CAN").'],
  'Small intestinal bacterial overgrowth': ['Too many bacteria in the small intestine.', 'Risks: achlorhydria/PPIs, blind loops, adhesions, bypass surgery, dysmotility, IgA deficiency.', 'Bloating, watery diarrhea, B12 deficiency; diagnose by breath test or small bowel culture.'],
  'Short bowel syndrome': ['Malabsorption after large surgical resection of the small intestine.', 'Loss of the distal ileum means bile salts and fat are lost → voluminous diarrhea.', 'B12 deficiency, dehydration, weight loss and calcium oxalate kidney stones.'],

  // Inflammatory bowel disease
  'Crohn disease': ['Transmural IBD anywhere in the GI tract, usually terminal ileum and colon, with skip lesions and rectal sparing.', 'Cobblestone mucosa, creeping fat, string sign, noncaseating granulomas; fistulas, strictures, perianal disease.', 'Calcium oxalate stones and gallstones; ASCA; erythema nodosum, uveitis, arthritis.'],
  'Ulcerative colitis': ['Mucosal and submucosal IBD of the colon, continuous from the rectum.', 'Bloody diarrhea, crypt abscesses, no granulomas, lead-pipe colon; toxic megacolon.', 'Primary sclerosing cholangitis and p-ANCA; colectomy is curative.'],
  'Toxic megacolon': ['Acute, nonobstructive dilation of the colon with systemic toxicity.', 'A complication of fulminant ulcerative colitis or C difficile; triggered by antimotility drugs.', 'Colon >6 cm with fever and tachycardia; high risk of perforation.'],
  'Microscopic colitis': ['Inflammatory colitis causing chronic watery diarrhea in older women.', 'Colonoscopy looks normal.', 'Biopsy: intraepithelial lymphocytes (lymphocytic) or a thick subepithelial collagen band (collagenous).'],
  'Irritable bowel syndrome': ['Recurrent abdominal pain at least weekly for 3 months, linked to defecation or stool change.', 'No structural disease; middle-aged women; diarrhea-, constipation-predominant or mixed.', 'Associated with fibromyalgia, anxiety and depression; calprotectin is normal.'],

  // Appendix & diverticula
  'Appendicitis': ['Obstruction of the appendix (fecalith in adults, lymphoid hyperplasia in children) causes inflammation.', 'Periumbilical pain (T8-T10 visceral) migrating to McBurney point; nausea and fever.', 'Psoas, obturator and Rovsing signs; rebound; appendectomy.'],
  'Diverticulosis': ['Many false diverticula of the colon, mostly sigmoid, where the vasa recta pierce the muscle.', 'Common over 60; low fiber, high fat/red meat, obesity.', 'Often silent; painless hematochezia (diverticular bleeding).'],
  'Diverticulitis': ['Inflammation of colonic diverticula.', 'LLQ pain, fever and leukocytosis.', 'Complications: abscess, perforation, obstruction, colovesical fistula (pneumaturia).'],

  // Obstruction & motility
  'Small bowel obstruction': ['Blocked flow of intestinal contents, most often from adhesions, then tumors and hernias.', 'Colicky pain, vomiting, distension, obstipation.', 'Air-fluid levels on upright x-ray; decompression, fluids and bowel rest.'],
  'Ileus': ['Intestinal hypomotility WITHOUT a mechanical obstruction.', 'Causes: abdominal surgery, opioids, hypokalemia, sepsis.', 'Absent bowel sounds and no transition zone; bowel rest, correct electrolytes.'],
  'Sigmoid volvulus': ['The sigmoid colon twists around its mesentery.', 'Older adults, often with chronic constipation.', '"Coffee bean" sign on x-ray; risk of ischemia and perforation.'],
  'Gallstone ileus': ['A gallstone passes through a gallbladder-bowel fistula and obstructs the ileocecal valve.', 'Older women with long gallstone history.', 'Rigler triad: pneumobilia, small bowel obstruction, ectopic gallstone.'],

  // Vascular bowel disease
  'Acute mesenteric ischemia': ['Sudden blockage of intestinal blood flow, often an embolus to the SMA.', 'Pain out of proportion to the exam; currant jelly stool.', 'Risks: atrial fibrillation, recent MI, CHF, peripheral arterial disease.'],
  'Chronic mesenteric ischemia': ['Atherosclerosis of the celiac, SMA (most often) or IMA.', '"Intestinal angina": postprandial epigastric pain.', 'Food fear and weight loss.'],
  'Colonic ischemia': ['Hypoperfusion of the colon, usually at watershed areas.', 'Splenic flexure (SMA/IMA) and rectosigmoid junction.', 'Crampy pain then hematochezia in older adults; thumbprint sign.'],
  'Angiodysplasia': ['Tortuous, dilated vessels of the bowel wall, usually in the right colon.', 'Painless hematochezia and iron deficiency in older patients.', 'Linked to aortic stenosis (Heyde syndrome), ESRD and von Willebrand disease.'],

  // Anorectum
  'Proctitis': ['Inflammation of the rectal mucosa.', 'Causes: infection (gonorrhea, chlamydia, HSV, CMV, Shigella, Campylobacter), IBD, radiation.', 'Tenesmus, rectal pain and bleeding; swabs identify infection.'],

  // Polyps & colorectal cancer
  'Tubular adenoma': ['A neoplastic adenomatous polyp with tubular glands.', 'Chromosomal instability pathway: APC then KRAS.', 'Lower malignant potential than villous; usually silent or occult bleeding.'],
  'Villous adenoma': ['A neoplastic adenomatous polyp with finger-like villous fronds.', 'Highest malignant potential ("villous is villainous").', 'Large ones can secrete mucus and cause hypokalemia.'],
  'Sessile serrated lesion': ['A neoplastic polyp with a saw-tooth crypt pattern, often in the right colon.', 'CpG island methylator phenotype silences MLH1 → microsatellite instability, BRAF mutation.', 'Up to 20% of sporadic colorectal cancer.'],
  'Hyperplastic polyp': ['The most common colon polyp, usually small and in the rectosigmoid.', 'Generally non-neoplastic.', 'Occasionally evolves into serrated polyps.'],
  'Familial adenomatous polyposis': ['Autosomal dominant APC mutation (chromosome 5q21-22); two-hit hypothesis.', 'Thousands of polyps after puberty, always involving the rectum.', 'Prophylactic colectomy, or 100% progress to cancer.'],
  'Gardner syndrome': ['FAP plus osseous and soft tissue tumors.', 'Osteomas of the skull and jaw, desmoids, impacted or supernumerary teeth.', 'Congenital hypertrophy of the retinal pigment epithelium.'],
  'Turcot syndrome': ['FAP or Lynch syndrome plus a malignant CNS tumor.', 'Medulloblastoma or glioma.', '"Turcot = Turban".'],
  'Peutz-Jeghers syndrome': ['Autosomal dominant hamartomatous polyps throughout the GI tract.', 'Hyperpigmented macules on lips, mouth, hands and genitals.', 'Small bowel intussusception; raised risk of breast, colorectal, gastric, small bowel and pancreatic cancer.'],
  'Juvenile polyposis syndrome': ['Autosomal dominant hamartomatous polyps in children, usually under 5.', 'Polyps in the colon, stomach and small bowel; bleeding, prolapse.', 'Raised colorectal cancer risk.'],
  'MUTYH-associated polyposis': ['Autosomal RECESSIVE mutation in the MUTYH DNA repair gene.', 'Many adenomas (plus hyperplastic/serrated) and duodenal adenomas.', 'High colorectal cancer risk; also ovarian and bladder cancer.'],
  'Lynch syndrome': ['Autosomal dominant mismatch repair gene mutation (MLH1, MSH2) causing microsatellite instability.', '~80% develop colorectal cancer, always involving the proximal colon, with few polyps.', 'Colorectal, Endometrial, Ovarian, Stomach, Skin ("Merrill Lynch has CEOSS").'],
  'Colorectal cancer': ['Adenocarcinoma of the colon or rectum, usually over 50; rectosigmoid > ascending > descending.', 'Right-sided: occult bleeding and iron deficiency; left-sided: hematochezia, obstruction, thin stools, apple-core lesion.', 'S gallolyticus bacteremia; screen at 45; CEA for recurrence, not screening; APC/KRAS/TP53 or MSI pathways.'],

  // Liver
  'Alcohol-associated cirrhosis': ['Diffuse bridging fibrosis with regenerative nodules from chronic alcohol use.', 'Portal hypertension: varices, caput medusae, ascites (SAAG ≥1.1), splenomegaly.', 'Estrogen effects (spider angiomas, gynecomastia, testicular atrophy); risk of HCC.'],
  'Alcohol-associated hepatitis': ['Inflammation from sustained heavy drinking: swollen, necrotic hepatocytes with neutrophils.', 'Mallory bodies (damaged keratin filaments).', 'AST:ALT > 2:1 (AST rarely > 500); "make a toAST with alcohol".'],
  'Alcohol-associated hepatic steatosis': ['Macrovesicular fatty change from alcohol (excess NADH → less fat oxidation, more lipogenesis).', 'Usually silent; mild enzyme rise.', 'Reversible with abstinence.'],
  'Metabolic dysfunction-associated steatotic liver disease': ['Fatty liver from metabolic syndrome, without significant inflammation.', 'Obesity, insulin resistance, hypertension, high triglycerides, low HDL.', 'Usually asymptomatic; may persist or regress.'],
  'Metabolic dysfunction-associated steatohepatitis': ['Fatty liver with lobular inflammation and hepatocyte ballooning in metabolic syndrome.', 'ALT > AST usually.', 'Can progress to fibrosis, cirrhosis and HCC.'],
  'Autoimmune hepatitis': ['Chronic autoimmune inflammation of the liver, mostly in women.', 'Anti-smooth muscle or anti-LKM1 antibodies; high ALT/AST.', 'Portal and periportal lymphoplasmacytic infiltrate.'],
  'Hepatic encephalopathy': ['Reversible neuropsychiatric dysfunction as portosystemic shunting stops ammonia from being cleared.', 'Triggers: GI bleed, constipation, infection (↑ NH3); renal failure, diuretics, TIPS (↓ removal).', 'Asterixis to coma; lactulose and rifaximin.'],
  'Budd-Chiari syndrome': ['Obstruction of hepatic venous outflow (thrombosis or compression).', 'Hepatomegaly, ascites, varices and pain WITHOUT JVD; nutmeg liver.', 'Hypercoagulable states, polycythemia vera, postpartum, HCC.'],
  'Portal vein thrombosis': ['A clot in the portal vein before the liver.', 'Often silent; can cause portal hypertension, pain and fever; no hepatomegaly.', 'Causes: cirrhosis, cancer, pancreatitis, sepsis; can spread to the SMV and cause ischemia.'],
  'Spontaneous bacterial peritonitis': ['Infection of ascites without a surgical source in cirrhosis.', 'Gram-negatives (E coli, Klebsiella); often subtle — fever, pain, worse encephalopathy.', 'Ascitic neutrophils >250/mm³; treat with a 3rd-generation cephalosporin.'],
  'Reye syndrome': ['Rare, often fatal childhood hepatic encephalopathy after aspirin during a viral illness (VZV, flu).', 'Aspirin metabolites inhibit mitochondrial β-oxidation → microvesicular fatty liver.', 'Hypoglycemia, hyperammonemia, vomiting, coma, cerebral edema; avoid aspirin in children (except Kawasaki).'],

  // Liver tumors
  'Hepatic hemangioma': ['The most common benign liver tumor; a venous malformation.', 'Usually ages 30-50, incidental.', 'Do not biopsy — risk of hemorrhage.'],
  'Focal nodular hyperplasia': ['The 2nd most common benign liver tumor; a hyperplastic reaction to an aberrant artery.', 'Women aged 35-50; usually incidental.', 'Central stellate scar.'],
  'Hepatic adenoma': ['A rare benign tumor of hepatocytes.', 'Linked to oral contraceptives and anabolic steroids; may regress when stopped.', 'Can rupture and bleed (pain and shock).'],
  'Hepatocellular carcinoma': ['The most common primary malignant liver tumor in adults.', 'Risks: HBV (even without cirrhosis), any cirrhosis (HCV, alcohol, MASLD, hemochromatosis, Wilson, A1AT), aflatoxin.', 'Hematogenous spread; portal vein thrombosis; AFP; ultrasound screening, CT/MRI to confirm.'],
  'Hepatic angiosarcoma': ['A rare malignant tumor of endothelial origin in the liver.', 'Linked to vinyl chloride and arsenic.', 'Often multifocal and hemorrhagic.'],
  'Liver metastases': ['The most common malignant tumors in the liver overall.', 'Primary sources: GI, breast and lung cancers.', 'Rarely solitary.'],
  'Alpha-1 antitrypsin deficiency': ['Misfolded A1AT aggregates in hepatocyte ER, causing cirrhosis; codominant inheritance.', 'PAS-positive globules in the liver.', 'Too little A1AT in the lungs → panacinar emphysema in young nonsmokers.'],
  'Wilson disease': ['Autosomal recessive ATP7B mutation (chromosome 13): copper is not put into ceruloplasmin or excreted in bile.', 'Liver disease, basal ganglia signs (tremor, dystonia, parkinsonism), psychiatric change, Kayser-Fleischer rings, hemolysis, Fanconi syndrome.', 'Low ceruloplasmin, high urine copper; penicillamine, trientine, zinc.'],
  'Hemochromatosis': ['Autosomal recessive HFE mutation (chromosome 6) → low hepcidin and excess iron absorption; also from repeated transfusion.', 'Cirrhosis, diabetes, skin pigmentation ("bronze diabetes"), cardiomyopathy, hypogonadism, CPPD arthropathy (MCP joints).', 'Presents after 40 (later in women); HCC common cause of death; phlebotomy or chelation.'],

  // Jaundice
  'Benign neonatal hyperbilirubinemia': ['Mild unconjugated hyperbilirubinemia in nearly all newborns after 24 hours.', 'High fetal RBC turnover, immature UDP-glucuronosyltransferase, sterile gut → more enterohepatic recycling.', 'Resolves in 1-2 weeks; phototherapy if severe, to prevent kernicterus.'],
  'Breastfeeding failure jaundice': ['Too little breast milk intake slows bilirubin loss in stool.', 'Early in life; signs of poor intake (weight loss, few diapers).', 'More enterohepatic circulation of bilirubin.'],
  'Breast milk jaundice': ['β-glucuronidase in breast milk deconjugates bilirubin and raises enterohepatic recycling.', 'Later onset, in a thriving breastfed baby.', 'Unconjugated; usually benign.'],
  'Gilbert syndrome': ['Mildly reduced UDP-glucuronosyltransferase conjugation.', 'Mild unconjugated hyperbilirubinemia with stress, illness or fasting.', 'Common, benign, no hemolysis.'],
  'Crigler-Najjar syndrome type I': ['Absent UDP-glucuronosyltransferase.', 'Severe unconjugated hyperbilirubinemia early in life with kernicterus.', 'Phototherapy and plasmapheresis; liver transplant is curative; no response to phenobarbital.'],
  'Crigler-Najjar syndrome type II': ['Severely reduced (not absent) UDP-glucuronosyltransferase.', 'Less severe than type I.', 'Responds to phenobarbital, which induces liver enzyme synthesis.'],
  'Dubin-Johnson syndrome': ['Conjugated hyperbilirubinemia from defective hepatic excretion.', 'Grossly black ("Dark") liver from retained epinephrine metabolites.', 'Benign.'],
  'Rotor syndrome': ['Conjugated hyperbilirubinemia from impaired hepatic storage of conjugated bilirubin.', 'Milder than Dubin-Johnson.', 'Liver is not black ("Regular").'],

  // Biliary tract
  'Primary sclerosing cholangitis': ['Concentric onion-skin fibrosis of intra- and extrahepatic bile ducts, with beading on MRCP/ERCP.', 'Middle-aged men with ulcerative colitis; p-ANCA, high IgM.', 'Can cause secondary biliary cirrhosis; raises cholangiocarcinoma and gallbladder cancer risk.'],
  'Primary biliary cholangitis': ['Autoimmune lymphocytic destruction of small intrahepatic bile ducts, sometimes with granulomas.', 'Middle-aged women; antimitochondrial antibody, high IgM; pruritus, xanthelasma.', 'Linked to Hashimoto, RA, celiac, Sjögren; treat with ursodiol.'],
  'Secondary biliary cirrhosis': ['Extrahepatic obstruction raises intrahepatic duct pressure, causing injury, fibrosis and bile stasis.', 'Follows gallstones, biliary strictures or pancreatic cancer.', 'Can be complicated by acute cholangitis.'],
  'Biliary colic': ['Gallbladder contracts (CCK after a fatty meal) against a stone in the cystic duct.', 'Dull RUQ pain with nausea, settles in hours.', 'Labs normal; ultrasound shows stones.'],
  'Acute cholecystitis': ['Gallbladder inflammation, usually from a stone impacted in the cystic duct.', 'RUQ pain radiating to the right shoulder, fever, Murphy sign.', 'Ultrasound: thick wall; HIDA: gallbladder not seen; risk factors: female, fat, fertile, forty.'],
  'Acalculous cholecystitis': ['Gallbladder inflammation without stones.', 'Stasis, hypoperfusion or infection (CMV) in critically ill patients.', 'High mortality; TPN and fasting contribute.'],
  'Choledocholithiasis': ['A gallstone in the common bile duct.', 'Raised ALP, GGT, direct bilirubin and AST/ALT.', 'Can cause cholangitis or gallstone pancreatitis.'],
  'Acute cholangitis': ['Infection of an obstructed biliary tree.', 'Charcot triad: jaundice, fever, RUQ pain.', 'Reynolds pentad adds altered mental status and shock.'],
  'Porcelain gallbladder': ['A calcified gallbladder from chronic cholecystitis.', 'Usually incidental on imaging.', 'Prophylactic cholecystectomy because of gallbladder adenocarcinoma risk.'],
  'Cholangiocarcinoma': ['Malignancy of bile duct epithelium, most often at the hepatic duct confluence.', 'Risks: primary sclerosing cholangitis, liver flukes (Clonorchis).', 'Late jaundice and weight loss; infiltrating glands with desmoplastic stroma.'],

  // Pancreas
  'Acute pancreatitis': ['Autodigestion of the pancreas by its enzymes.', 'I GET SMASHED: Idiopathic, Gallstones, Ethanol, Trauma, Steroids, Mumps, Autoimmune, Scorpion, Hypercalcemia/Hypertriglyceridemia, ERCP, Drugs.', '2 of 3: epigastric pain to the back, lipase/amylase ≥3× normal, imaging; complications: pseudocyst, necrosis, ARDS, hypocalcemia.'],
  'Chronic pancreatitis': ['Chronic inflammation, atrophy and calcification of the pancreas.', 'Alcohol, cystic fibrosis, SPINK1 mutations, idiopathic.', 'Exocrine insufficiency (steatorrhea, fat-soluble vitamin loss) and diabetes; enzymes may be normal.'],
  'Pancreatic pseudocyst': ['A fluid collection after pancreatitis.', 'Lined by granulation tissue, NOT epithelium.', 'Can cause pain, early satiety, infection or rupture.'],
  'Pancreatic adenocarcinoma': ['Aggressive ductal tumor, usually in the head; often metastatic at diagnosis.', 'Risks: smoking (strongest), chronic pancreatitis, diabetes, age; KRAS; CA 19-9.', 'Pain to the back, weight loss, Trousseau migratory thrombophlebitis, Courvoisier sign.'],
  'VIPoma': ['A non-α, non-β islet cell tumor secreting VIP.', 'Watery Diarrhea, Hypokalemia, Achlorhydria (WDHA).', 'Octreotide controls symptoms.'],
};
