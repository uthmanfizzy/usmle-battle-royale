/**
 * Medworld Rapid · Gastroenterology: wrong-option notes, part 1 (gi001-gi075).
 * Keyed by item id, then distractor text: [why it is wrong here, the scenario
 * where it WOULD be right].
 */
export default {
  gi001: {
    'APC': ['APC loss starts colorectal, not pancreatic, cancer.', 'Colorectal adenoma-carcinoma sequence or familial adenomatous polyposis.'],
    'BRAF': ['BRAF is rare in pancreatic cancer.', 'Melanoma, papillary thyroid cancer, hairy cell leukemia or serrated colon polyps.'],
    'c-MYC': ['MYC amplification is a late event, not the earliest driver.', 'Burkitt lymphoma with t(8;14).'],
  },
  gi002: {
    'Kupffer cells': ['Kupffer cells are macrophages that release signals but do not lay down collagen.', 'Clearing bacteria and old red cells from portal blood.'],
    'Hepatocytes': ['Hepatocytes are the injured cells, not the source of scar.', 'Mallory bodies or ballooning in alcoholic hepatitis.'],
    'Cholangiocytes': ['Cholangiocytes line bile ducts and are not the main fibrogenic cell.', 'Primary biliary cholangitis or sclerosing cholangitis, where ducts are attacked.'],
  },
  gi003: {
    'Direct viral cytotoxicity': ['HBV is not cytopathic; the immune response does the damage.', 'Cytopathic viruses such as hepatitis A in cell culture or herpes simplex.'],
    'Immune complex vasculitis': ['Immune complexes cause extrahepatic disease, not hepatocyte death.', 'Polyarteritis nodosa or membranous nephropathy in hepatitis B.'],
    'Molecular mimicry autoantibodies': ['Autoantibodies are not how HBV kills hepatocytes.', 'Rheumatic fever after strep, or Guillain-Barré after Campylobacter.'],
  },
  gi004: {
    'VIP': ['VIPoma causes watery diarrhea with low potassium but no ulcers.', 'WDHA: watery diarrhea, hypokalemia, achlorhydria.'],
    'Somatostatin': ['Somatostatinoma causes diabetes, gallstones and steatorrhea, with low acid.', 'Diabetes, gallstones and steatorrhea with a pancreatic tumour.'],
    'Glucagon': ['Glucagonoma causes rash, diabetes and weight loss, not ulcers.', 'Necrolytic migratory erythema with diabetes and DVT.'],
  },
  gi005: {
    'Supplies daily calories': ['The glucose amount is too small to provide real nutrition.', 'Total parenteral nutrition or dextrose infusions for calories.'],
    'Buffers metabolic acidosis': ['Citrate or bicarbonate in ORS buffers acid, not glucose.', 'Why citrate is included in oral rehydration solution.'],
    'Raises luminal osmolarity': ['ORS is low-osmolar; high osmolarity would worsen diarrhea.', 'Osmotic laxatives such as lactulose or PEG.'],
  },
  gi006: {
    'Liver': ['Liver parenchyma comes from endoderm.', 'Organs derived from foregut endoderm (liver, pancreas).'],
    'Thymus': ['Thymic epithelium is endoderm from the third pouch.', 'Third pharyngeal pouch derivatives with the inferior parathyroids.'],
    'Adrenal medulla': ['The adrenal medulla is neural crest.', 'Neural crest derivatives such as melanocytes or pheochromocytoma.'],
  },
  gi007: {
    'Genome integration': ['H pylori is a bacterium; it does not integrate DNA.', 'HBV or HPV causing cancer through viral integration.'],
    'E6-mediated p53 loss': ['E6 is an HPV protein.', 'HPV-related cervical or oropharyngeal cancer.'],
    'Immune evasion': ['The lymphoma comes from too much immune stimulation, not evasion.', 'Tumours that lose MHC I or express PD-L1.'],
  },
  gi008: {
    'Liver blood flow': ['Hepatic blood flow falls with age.', 'Explaining slower first-pass clearance of drugs in the elderly.'],
    'Cytochrome P450 content': ['P450 activity falls with age.', 'Explaining why older adults need lower doses of some drugs.'],
    'Liver mass': ['Liver mass shrinks with age.', 'Describing normal age-related changes of the liver.'],
  },
  gi009: {
    'Antidiuretic hormone': ['ADH antagonists (vaptans) are not first-line for ascites.', 'Hyponatremia from SIADH treated with tolvaptan.'],
    'Angiotensin': ['ACE inhibitors and ARBs lower BP dangerously in cirrhosis.', 'Hypertension or heart failure in a patient without cirrhosis.'],
    'Prostaglandins': ['Blocking prostaglandins (NSAIDs) worsens kidney function in cirrhosis.', 'Pain or inflammation in a patient with normal kidneys.'],
  },
  gi010: {
    'Absent': ['Absent leptin means the leptin gene is defective, not the receptor.', 'ob/ob mouse or congenital leptin deficiency, treated with leptin.'],
    'Normal': ['Fat mass is high, so leptin should be high.', 'Lean animal with normal fat mass.'],
    'Low': ['Low leptin follows low fat mass.', 'Starvation, anorexia nervosa or lipodystrophy.'],
  },
  gi011: {
    'Rising blood urea': ['Urea is not the neurotoxin in hepatic encephalopathy.', 'Uremic encephalopathy in kidney failure.'],
    'Meningitis': ['There is no fever or neck stiffness here.', 'Fever, headache and neck stiffness with abnormal CSF.'],
    'Cerebral infarction': ['A stroke causes focal deficits, not diffuse confusion with asterixis.', 'Sudden hemiparesis or aphasia.'],
  },
  gi012: {
    'Gluten-free diet': ['Gluten diet treats celiac disease, not pancreatic insufficiency.', 'Celiac disease with anti-TTG antibodies and villous atrophy.'],
    'Octreotide': ['Octreotide reduces secretion and would worsen malabsorption.', 'Carcinoid syndrome, VIPoma or variceal bleeding.'],
    'Metronidazole': ['Antibiotics do not replace missing enzymes.', 'Small intestinal bacterial overgrowth or Giardia.'],
  },
  gi013: {
    'Gastric antrum': ['The antrum has G cells and mucus glands, not Brunner glands.', 'Antral gastritis from H pylori.'],
    'Terminal ileum': ['The ileum has Peyer patches, not Brunner glands.', 'Crohn disease or B12 absorption.'],
    'Mid jejunum': ['The jejunum has tall villi and plicae, not Brunner glands.', 'Nutrient absorption or celiac disease changes.'],
  },
  gi014: {
    'Ribosomes': ['Ribosome-inactivating toxins act differently.', 'Shiga toxin or diphtheria toxin halting protein synthesis.'],
    'Mitochondria': ['C difficile toxins do not target mitochondria.', 'Cyanide poisoning or mitochondrial myopathies.'],
    'Apical ion pumps': ['Ion channel activation is the cholera or ETEC mechanism.', 'Cholera toxin raising cAMP and CFTR chloride secretion.'],
  },
  gi015: {
    'Less parasympathetic tone': ['Parasympathetic tone does not fall in pregnancy.', 'Anticholinergic drugs causing constipation.'],
    'Pelvic floor spasm': ['Pelvic floor dyssynergia is not the pregnancy mechanism.', 'Chronic constipation from dyssynergic defecation.'],
    'Thicker intestinal mucus': ['Mucus thickness does not slow transit.', 'Cystic fibrosis with meconium ileus.'],
  },
  gi016: {
    'Gallstones on ultrasound': ['Stones are common and do not prove inflammation.', 'Biliary colic or incidental cholelithiasis.'],
    'Raised aminotransferases': ['ALT and AST are not specific for cholecystitis.', 'Hepatitis or passage of a common bile duct stone.'],
    'Opacities on x-ray': ['Most gallstones are not radiopaque.', 'Pigment stones or porcelain gallbladder seen on plain film.'],
  },
  gi017: {
    'Celiac trunk': ['The celiac supplies the foregut, not the colon.', 'Pancreaticoduodenal collateral when the SMA is narrowed.'],
    'Internal iliac artery': ['Internal iliac collaterals supply the rectum, not the descending colon.', 'Rectal survival after IMA ligation via middle and inferior rectal arteries.'],
    'Renal artery': ['Renal arteries do not supply the colon.', 'Kidney perfusion.'],
  },
  gi018: {
    'IL-12': ['IL-12 drives Th1 inflammation in Crohn disease.', 'Driving Th1 granulomatous responses.'],
    'TNF-alpha': ['TNF drives inflammation; blocking it treats IBD.', 'Target of infliximab or adalimumab.'],
    'Interferon gamma': ['Interferon gamma activates macrophages and worsens inflammation.', 'Th1 activation in granuloma formation.'],
  },
  gi019: {
    'Omphalocele': ['An omphalocele is covered by a membrane sac and sits in the midline.', 'Midline defect with a sac, linked to trisomies and Beckwith-Wiedemann.'],
    'Umbilical hernia': ['A hernia is skin-covered and reducible.', 'Soft reducible bulge at the umbilicus in an infant.'],
    'Meckel diverticulum': ['A Meckel diverticulum is inside the abdomen.', 'Painless rectal bleeding in a toddler.'],
  },
  gi020: {
    'Barrett metaplasia': ['Barrett is columnar metaplasia, not keratin pearls.', 'Long-standing GERD with goblet cells in the distal esophagus.'],
    'Leiomyoma': ['A leiomyoma is a benign smooth muscle tumour.', 'Smooth submucosal mass with spindle cells.'],
    'Achalasia': ['Achalasia is a motility disorder without keratin pearls.', 'Dysphagia to solids and liquids with a bird beak.'],
  },
  gi021: {
    'Eosinophil infiltration': ['That is eosinophilic esophagitis, with rings and food impaction.', 'Young atopic man with food impaction and ringed esophagus.'],
    'Smooth muscle fibrosis': ['That is scleroderma, with weak LES and reflux.', 'Systemic sclerosis with severe GERD.'],
    'Mucosal outpouching': ['That is a diverticulum.', 'Zenker diverticulum with halitosis and regurgitation.'],
  },
  gi022: {
    'Gastric G cells': ['G cells make gastrin, which stimulates acid.', 'Gastrin release after a protein meal.'],
    'Duodenal I cells': ['I cells make CCK, which stimulates enzymes and gallbladder.', 'Fatty meal triggering gallbladder contraction.'],
    'Pancreatic alpha cells': ['Alpha cells make glucagon.', 'Hypoglycemia triggering glucagon release.'],
  },
  gi023: {
    'Superior mesenteric artery': ['The SMA supplies the midgut, not the liver (unless aberrant).', 'Replaced right hepatic artery arising from the SMA.'],
    'Splenic artery': ['The splenic artery supplies the spleen and pancreas.', 'Splenic embolization after trauma.'],
    'Gastroduodenal artery': ['The GDA arises after the common hepatic, beyond the hepatic artery takeoff.', 'Bleeding posterior duodenal ulcer.'],
  },
  gi024: {
    'Gluten sensitivity': ['Celiac shows villous atrophy and lymphocytes, not PAS+ macrophages.', 'Celiac disease with anti-TTG antibodies.'],
    'Lactase deficiency': ['Lactase deficiency has normal histology.', 'Bloating after dairy with a positive hydrogen breath test.'],
    'Lipoprotein defect': ['Abetalipoproteinemia shows lipid-filled enterocytes, not macrophages.', 'Acanthocytes and fat-laden enterocytes in a child.'],
  },
  gi025: {
    'Cytosine': ['Cytosine synthesis does not need folate.', 'Never a folate rescue.'],
    'Cobalamin': ['B12 cannot fix a lack of folate itself.', 'B12 deficiency causing folate trapping.'],
    'Glutamine': ['Glutamine does not bypass the folate step.', 'Nitrogen donor in purine synthesis.'],
  },
  gi026: {
    'Bulimia nervosa': ['Bulimia patients are usually normal weight.', 'Normal-weight patient with binging, purging and parotid swelling.'],
    'Celiac disease': ['Celiac does not explain amenorrhea with fear of weight gain.', 'Weight loss with iron deficiency and anti-TTG antibodies.'],
    'Hyperthyroidism': ['Hyperthyroidism causes tachycardia, not bradycardia.', 'Weight loss with tremor, heat intolerance and tachycardia.'],
  },
  gi027: {
    'Patent processus vaginalis': ['That causes an indirect hernia, lateral to the vessels.', 'Infant or young man with an indirect inguinal hernia.'],
    'Wide femoral ring': ['That causes a femoral hernia below the ligament.', 'Older woman with a bulge below the inguinal ligament.'],
    'Open internal ring': ['That causes an indirect hernia.', 'Indirect hernia lateral to the inferior epigastric vessels.'],
  },
  gi028: {
    'Spleen': ['The spleen is intraperitoneal.', 'Left upper quadrant pain and Kehr sign after trauma.'],
    'Stomach': ['The stomach is intraperitoneal.', 'Free air after gastric perforation.'],
    'Transverse colon': ['The transverse colon is intraperitoneal.', 'Free intraperitoneal injury from blunt trauma.'],
  },
  gi029: {
    'Acute hepatitis C': ['Acute HCV is usually silent, without serum-sickness features.', 'Injection drug user with chronic hepatitis found incidentally.'],
    'Wilson disease': ['Wilson does not cause fever, rash and arthralgia.', 'Teen with liver disease, neuropsychiatric signs and Kayser-Fleischer rings.'],
    'Hemochromatosis': ['Hemochromatosis is chronic, not an acute serum-sickness illness.', 'Middle-aged man with bronze skin, diabetes and arthropathy.'],
  },
  gi030: {
    'Blind loop overgrowth': ['Bacterial overgrowth causes bloating and B12 deficiency, not rapid post-meal symptoms.', 'Afferent loop after Billroth II with low B12 and high folate.'],
    'Pyloric spasm': ['Spasm would delay, not speed, emptying.', 'Gastric outlet obstruction with early satiety.'],
    'Anastomotic stricture': ['A stricture causes vomiting and obstruction.', 'Postoperative vomiting with a narrowed anastomosis.'],
  },
  gi031: {
    'Acinar cells': ['Acinar carcinoma is rare.', 'Rare acinar cell carcinoma with lipase hypersecretion and fat necrosis.'],
    'Bile duct epithelium': ['Cholangiocarcinoma arises in bile ducts.', 'Klatskin tumour with jaundice.'],
    'Islet cells': ['Islet tumours are neuroendocrine.', 'Insulinoma or gastrinoma.'],
  },
  gi032: {
    'Midgut malrotation': ['Malrotation causes bilious vomiting.', 'Infant with bilious vomiting and volvulus.'],
    'Biliary atresia': ['Biliary atresia causes jaundice and pale stools.', 'Infant with persistent conjugated jaundice and acholic stools.'],
    'Duodenal atresia': ['Duodenal atresia presents in the first day with bilious vomiting.', 'Newborn with Down syndrome and double bubble sign.'],
  },
  gi033: {
    'Crypt abscesses': ['Crypt abscesses mean ulcerative colitis or infection.', 'Ulcerative colitis with continuous colonic inflammation.'],
    'Transmural necrosis': ['That is necrotising enterocolitis in a sick preterm baby.', 'Preterm infant with distension and pneumatosis.'],
    'Ectopic gastric mucosa': ['That is Meckel diverticulum.', 'Painless rectal bleeding in a 2-year-old.'],
  },
  gi034: {
    'H pylori infection': ['H pylori causes chronic ulcers, not acute stress erosions.', 'Chronic duodenal ulcer in an outpatient.'],
    'Gastrinoma': ['Gastrinoma causes recurrent distal ulcers.', 'Ulcers beyond the bulb with diarrhea and high gastrin.'],
    'Autoimmune gastritis': ['Autoimmune gastritis causes atrophy and low acid.', 'Pernicious anemia with B12 deficiency.'],
  },
  gi035: {
    'Paneth cells': ['Paneth cells secrete defensins and lysozyme.', 'Innate defence in the crypts of the small bowel.'],
    'Goblet cells': ['Goblet cells make mucus.', 'Barrett esophagus intestinal metaplasia.'],
    'Enteroendocrine cells': ['These secrete hormones.', 'Carcinoid tumours arise from them.'],
  },
  gi036: {
    'Ethanol induces CYP2E1': ['Chronic drinking induces CYP2E1 and worsens toxicity.', 'Chronic alcohol user with acetaminophen overdose.'],
    'Less glucuronidation': ['Less glucuronidation would worsen toxicity.', 'Gilbert syndrome or neonates with reduced conjugation.'],
    'Less acetaminophen absorbed': ['Ethanol does not block absorption.', 'Activated charcoal given early after ingestion.'],
  },
  gi037: {
    'Acute pancreatitis': ['Pancreatitis does not cause free air.', 'Epigastric pain to the back with high lipase.'],
    'Cholecystitis': ['Cholecystitis rarely perforates freely.', 'RUQ pain with Murphy sign and fever.'],
    'Small bowel obstruction': ['Obstruction causes dilated loops, not free air unless perforated.', 'Vomiting, distension and air-fluid levels.'],
  },
  gi038: {
    'Glucose-6-phosphate': ['Glucose must pass PFK-1, the rate-limiting step.', 'Normal glycolysis regulated by PFK-1.'],
    'Galactose-1-phosphate': ['Galactose must first become glucose-1-phosphate.', 'Classic galactosemia with buildup of galactose-1-phosphate.'],
    'Mannose-6-phosphate': ['Mannose-6-phosphate is mainly a lysosomal targeting tag.', 'I-cell disease from failed mannose-6-phosphate tagging.'],
  },
  gi039: {
    'Gut failed to return': ['That causes an omphalocele.', 'Midline defect covered with a membrane at birth.'],
    'Midgut malrotation': ['Malrotation causes bilious vomiting.', 'Infant with bilious vomiting and volvulus.'],
    'Patent processus vaginalis': ['That causes inguinal hernia or hydrocele.', 'Groin bulge or scrotal swelling in an infant.'],
  },
  gi040: {
    'Brush border enzyme loss': ['Lactase loss has normal histology.', 'Lactose intolerance with bloating after milk.'],
    'H pylori infection': ['H pylori does not cause villous atrophy.', 'Peptic ulcer or gastritis.'],
    'NSAID injury': ['NSAIDs cause ulcers, not intraepithelial lymphocytosis.', 'Gastric ulcer in a chronic NSAID user.'],
  },
  gi041: {
    'Folic acid': ['Plant foods are rich in folate.', 'Alcohol use or a diet without vegetables.'],
    'Thiamine': ['Thiamine is plentiful in grains and legumes.', 'Alcohol use disorder with Wernicke encephalopathy.'],
    'Niacin': ['Niacin is found in grains and legumes.', 'Pellagra in corn-based diets or Hartnup disease.'],
  },
  gi042: {
    'Octreotide': ['Octreotide is a somatostatin analog.', 'Carcinoid diarrhea, VIPoma or variceal bleeding.'],
    'Bismuth subsalicylate': ['Bismuth coats the mucosa and binds toxins.', 'Traveler’s diarrhea or H pylori quadruple therapy.'],
    'Neostigmine': ['Neostigmine increases gut motility.', 'Acute colonic pseudo-obstruction (Ogilvie syndrome).'],
  },
  gi043: {
    'Ulcerative colitis': ['UC is mucosal, without granulomas.', 'Continuous colitis from the rectum with crypt abscesses.'],
    'Ischemic colitis': ['Ischemia gives mucosal necrosis at watershed areas.', 'Older vascular patient with pain and bloody stool at the splenic flexure.'],
    'Collagenous colitis': ['Collagenous colitis shows a thick subepithelial collagen band.', 'Older woman with watery diarrhea and normal colonoscopy.'],
  },
  gi044: {
    'Diffuse esophageal spasm': ['DES has normal LES relaxation with disorganised contractions.', 'Chest pain and dysphagia with a corkscrew esophagus.'],
    'Systemic sclerosis': ['Scleroderma gives a weak LES that relaxes too much.', 'Raynaud and tight skin with severe reflux.'],
    'Esophageal stricture': ['A stricture is a fixed narrowing with normal peristalsis.', 'Long-standing GERD with dysphagia to solids.'],
  },
  gi045: {
    'Gastroduodenal artery': ['The GDA bleeds from posterior duodenal ulcers.', 'Posterior duodenal bulb ulcer with massive bleeding.'],
    'Splenic artery': ['The splenic artery lies behind the stomach body, not the lesser curvature.', 'Posterior gastric ulcer or splenic artery aneurysm.'],
    'Right gastroepiploic': ['That artery runs along the greater curvature.', 'Bleeding from a greater curvature lesion.'],
  },
  gi046: {
    'Up, up, up': ['Conjugation is low in newborns.', 'Never in physiologic jaundice.'],
    'Down, up, down': ['Production is high, not low.', 'Never in physiologic jaundice.'],
    'Up, down, down': ['Enterohepatic cycling is high because gut flora are few.', 'Never in physiologic jaundice.'],
  },
  gi047: {
    'Vibrio vulnificus': ['Vibrio vulnificus causes wound infection or sepsis after raw oysters.', 'Liver disease patient with sepsis after eating raw oysters.'],
    'Taenia solium': ['Tapeworms do not cause watery diarrhea after antibiotics.', 'Neurocysticercosis with seizures.'],
    'Clostridium botulinum': ['Botulism causes paralysis, not diarrhea.', 'Descending flaccid paralysis after canned food.'],
  },
  gi048: {
    'Inferior mesenteric artery': ['The IMA supplies the hindgut, not the midgut.', 'Ischemic colitis at the splenic flexure.'],
    'Celiac trunk': ['The celiac supplies the foregut.', 'Median arcuate ligament syndrome.'],
    'Splenic artery': ['The splenic artery does not supply the midgut.', 'Splenic infarct or aneurysm.'],
  },
  gi049: {
    'Secretin': ['Secretin releases bicarbonate, not gallbladder contraction.', 'Acid in the duodenum triggering pancreatic bicarbonate.'],
    'Somatostatin': ['Somatostatin inhibits gallbladder contraction.', 'Somatostatinoma causing gallstones.'],
    'Serotonin': ['Serotonin affects motility, not biliary colic.', 'Carcinoid syndrome with flushing and diarrhea.'],
  },
  gi050: {
    'Neostigmine': ['Neostigmine increases contraction and would worsen achalasia.', 'Myasthenia gravis or Ogilvie syndrome.'],
    'Phenylephrine': ['Phenylephrine constricts smooth muscle.', 'Hypotension or ischemic priapism.'],
    'Corticosteroids': ['Steroids do not relax the LES.', 'Eosinophilic esophagitis (swallowed fluticasone).'],
  },
  gi051: {
    'Splenic vein': ['Splenic vein thrombosis causes isolated gastric varices.', 'Pancreatitis followed by fundal varices.'],
    'Paraumbilical vein': ['It causes caput medusae.', 'Dilated veins around the umbilicus in portal hypertension.'],
    'Middle colic vein': ['It drains the transverse colon.', 'Portal drainage of the transverse colon.'],
  },
  gi052: {
    'Better absorption': ['These antacids are meant to stay in the gut.', 'Never the reason for combining them.'],
    'Prevent rebound acid': ['Rebound acid is a calcium carbonate issue.', 'Calcium carbonate causing acid rebound.'],
    'Fewer drug interactions': ['Both still bind other drugs.', 'Never the reason for combining them.'],
  },
  gi053: {
    'No primase activity in replication': ['RNA viruses copy RNA directly with RNA-dependent RNA polymerase and never need a primer.', 'Never the reason; primase lays RNA primers for DNA replication.'],
    'No ligase to seal its genome': ['HCV never joins DNA fragments; a missing ligase does not create new variants.', 'Never the reason; ligase seals Okazaki fragments in DNA replication.'],
    'No 5\'→3\' exonuclease activity': ['5\'→3\' exonuclease removes RNA primers in DNA replication; proofreading is 3\'→5\'.', 'Asked which activity DNA polymerase I uses to remove primers.'],
  },
  gi054: {
    'Recent tattoo': ['Tattoo needles spread blood-borne hepatitis B or C, not hepatitis A.', 'New hepatitis C after an unlicensed tattoo.'],
    'Needlestick': ['Needlesticks spread blood-borne viruses (HBV, HCV, HIV), not fecal-oral HAV.', 'Health worker with hepatitis B or C months after a needlestick.'],
    'New sexual partner': ['Sexual spread is mainly hepatitis B; HAV spreads by contaminated food and water.', 'Acute hepatitis B with HBsAg after unprotected sex.'],
  },
  gi055: {
    'Soft palate elevation': ['The soft palate seals the nasopharynx; it stops nasal regurgitation, not aspiration.', 'Food coming out of the nose after palatal weakness.'],
    'Vocal fold adduction': ['Vocal fold closure helps, but chin-tuck mainly narrows the airway entrance and aids laryngeal elevation.', 'Supraglottic swallow technique, which holds the breath to close the folds.'],
    'Tongue base contraction': ['Tongue base retraction pushes the bolus down; it does not protect the airway.', 'Pharyngeal residue treated with tongue base exercises.'],
  },
  gi056: {
    'Pyloric hypertrophy': ['Pyloric stenosis causes forceful projectile vomiting and poor weight gain, not happy spitting.', 'Firstborn boy of 2 to 6 weeks with projectile vomiting and an olive mass.'],
    'Tracheoesophageal fistula': ['TEF shows at the first feed with choking, drooling and cyanosis.', 'Newborn who coughs and turns blue with each feed.'],
    'Milk protein allergy': ['Allergy usually brings blood in the stool, eczema or poor growth.', 'Infant with blood-streaked stools on cow milk formula.'],
  },
  gi057: {
    'More cholesterol made': ['Excess biliary cholesterol forms yellow cholesterol stones, not black ones.', 'Obese woman on estrogen with yellow cholesterol stones.'],
    'Less bile acid made': ['Too little bile acid lets cholesterol precipitate, forming cholesterol stones.', 'Ileal resection or fibrate use with cholesterol stones.'],
    'Denervated gallbladder': ['Stasis after vagotomy favours cholesterol stones and sludge.', 'Gallbladder sludge after truncal vagotomy or long TPN.'],
  },
  gi058: {
    'Folate and thiamine': ['Plant foods are rich in folate and thiamine; vegans lack B12, and menstruation drains iron.', 'Alcohol use disorder with poor intake.'],
    'Folate and iron': ['Folate is plentiful in a vegan diet, unlike B12.', 'Pregnancy without prenatal supplements.'],
    'Thiamine and B12': ['Thiamine is plentiful in grains and legumes.', 'Bariatric surgery patient with vomiting and poor intake.'],
  },
  gi059: {
    'Sinusoidal dilation': ['Dilated sinusoids are congestion from venous outflow block, not cirrhosis.', 'Nutmeg liver in right heart failure or Budd-Chiari.'],
    'Granulomatous bile duct loss': ['Granulomas destroying small ducts are primary biliary cholangitis.', 'Middle-aged woman with itch, high ALP and AMA.'],
    'Hepatocyte pigment storage': ['Pigment in hepatocytes means iron overload or Dubin-Johnson.', 'Hemochromatosis with bronze skin and diabetes.'],
  },
  gi060: {
    'Duodenum': ['The duodenum does not calcify or cause steatorrhea from enzyme loss.', 'Duodenal ulcer pain relieved by food.'],
    'Left adrenal': ['Adrenal calcification follows old hemorrhage or TB, without steatorrhea.', 'Old adrenal TB with Addison disease.'],
    'Gallbladder': ['A calcified gallbladder (porcelain) does not cause steatorrhea.', 'Porcelain gallbladder with raised cancer risk.'],
  },
  gi061: {
    'Left gastric vein': ['Left gastric vein back-pressure causes esophageal varices in portal hypertension.', 'Cirrhosis with esophageal varices.'],
    'Superior mesenteric vein': ['SMV thrombosis causes small bowel ischemia, not isolated fundal varices.', 'Hypercoagulable patient with pain out of proportion to exam.'],
    'Azygos vein': ['The azygos is a systemic vein that receives variceal blood, not the blocked vessel.', 'Esophageal varices draining to the SVC via the azygos.'],
  },
  gi062: {
    'Chymotrypsinogen': ['Chymotrypsinogen is switched on BY trypsin, downstream of the first step.', 'Asked which enzyme trypsin activates to digest protein.'],
    'Proelastase': ['Proelastase is activated by trypsin and then damages vessel walls.', 'Hemorrhage in necrotising pancreatitis.'],
    'Prophospholipase': ['Prophospholipase is activated by trypsin and then injures membranes and fat.', 'Fat necrosis and lung injury in pancreatitis.'],
  },
  gi063: {
    'H pylori': ['Secretin suppresses normal gastrin; only a gastrinoma rises paradoxically.', 'Duodenal ulcer with a positive urea breath test.'],
    'NSAID use': ['NSAID ulcers come with normal gastrin and no secretin response.', 'Gastric ulcer in a chronic NSAID user.'],
    'Autoimmune gastritis': ['Gastrin is high from achlorhydria but does not rise with secretin.', 'Pernicious anemia with low acid and high gastrin.'],
  },
  gi064: {
    'Giardia lamblia': ['Giardia shows pear-shaped trophozoites and cysts, not acid-fast oocysts.', 'Camper with foul greasy diarrhea after stream water.'],
    'Entamoeba histolytica': ['Amebiasis causes bloody diarrhea with flask ulcers and liver abscess.', 'Traveler with bloody diarrhea and a right-lobe liver abscess.'],
    'Cytomegalovirus': ['CMV colitis is diagnosed by owl-eye inclusions on biopsy, not stool oocysts.', 'Advanced HIV with bloody diarrhea and colonic ulcers.'],
  },
  gi065: {
    'Intestinal copper uptake': ['Failed uptake (ATP7A) is Menkes disease, with LOW body copper.', 'Infant boy with kinky hair, seizures and low copper.'],
    'Renal copper loss': ['Urine copper is high in Wilson because blood copper overflows, not because the kidney fails.', 'Never the primary defect.'],
    'Ceruloplasmin breakdown': ['Ceruloplasmin is low because copper is not loaded onto it, not because it breaks down faster.', 'Never the primary defect.'],
  },
  gi066: {
    'Failed recanalization': ['Failed recanalization causes duodenal atresia, often in Down syndrome.', 'Down syndrome newborn with a double bubble.'],
    'Amniotic band': ['Bands constrict limbs and digits, not bowel.', 'Limb constriction rings and amputated fingers.'],
    'Neural crest migration failure': ['Neural crest failure is Hirschsprung disease, not atresia.', 'Newborn with delayed meconium and a narrow rectum.'],
  },
  gi067: {
    'Pancreatic enzyme loss': ['Pancreatic insufficiency does not RAISE folate.', 'Chronic pancreatitis with steatorrhea and low elastase.'],
    'Apoprotein defect': ['Absent apoB-48 is abetalipoproteinemia, seen in infants with acanthocytes.', 'Child with acanthocytes and fat-filled enterocytes.'],
    'Brush border loss': ['Brush border loss is celiac disease, which lowers folate rather than raising it.', 'Villous atrophy with positive anti-TTG.'],
  },
  gi068: {
    'Signet ring cells': ['Signet ring cells mean diffuse gastric cancer, not mid-esophageal SCC.', 'Linitis plastica with a leather-bottle stomach.'],
    'CD117+ spindle cells': ['CD117 (c-KIT) spindle cells are a GIST.', 'Gastric submucosal mass treated with imatinib.'],
    'Intestinal metaplasia': ['Intestinal metaplasia is Barrett in the distal esophagus.', 'Long-standing reflux with goblet cells on biopsy.'],
  },
  gi069: {
    'Rapid intraluminal polyp': ['A polypoid mass is intestinal-type cancer, not signet ring diffuse cancer.', 'Intestinal-type gastric cancer in chronic H pylori gastritis.'],
    'Progressive mucosal atrophy': ['Atrophy is autoimmune gastritis, a precursor state, not the tumour itself.', 'Pernicious anemia with body-predominant atrophy.'],
    'Rugal hypertrophy with acid': ['Thick folds with acid excess mean Zollinger-Ellison.', 'Gastrinoma with multiple distal ulcers.'],
  },
  gi070: {
    'Vinyl chloride': ['Vinyl chloride causes hepatic angiosarcoma, not HCC.', 'PVC plant worker with a CD31-positive liver tumour.'],
    'Liver fluke': ['Clonorchis causes cholangiocarcinoma, not HCC.', 'Southeast Asian patient who eats raw fish with a bile duct cancer.'],
    'Methotrexate': ['Methotrexate causes fibrosis and steatosis, not a classic HCC link.', 'RA patient on methotrexate with liver fibrosis.'],
  },
  gi071: {
    'Small-caliber stools': ['Thin stools come from narrowed left colon, where stool is solid.', 'Annular left-sided colon cancer.'],
    'Obstruction': ['Right colon is wide and stool liquid, so it rarely obstructs.', 'Left-sided apple-core lesion causing obstruction.'],
    'Bright red blood': ['Bright red blood comes from rectal or left-sided sources.', 'Rectal cancer or internal hemorrhoids.'],
  },
  gi072: {
    'Portal venous pressure': ['Portal pressure causes variceal bleeding, not a retching tear.', 'Cirrhotic with massive hematemesis from varices.'],
    'Acid reflux': ['Reflux causes erosive esophagitis, not an acute longitudinal tear.', 'Chronic heartburn with distal erosions on endoscopy.'],
    'Mucosal ischemia': ['Ischemia is not how a Mallory-Weiss tear forms.', 'Acute mesenteric ischemia with pain out of proportion.'],
  },
  gi073: {
    'Acid hypersecretion': ['Acid output is normal; the barrier fails, not the acid amount.', 'Zollinger-Ellison syndrome with ulcers and diarrhea.'],
    'High LES tone': ['High LES tone is achalasia, the opposite of scleroderma.', 'Bird-beak esophagus with dysphagia to solids and liquids.'],
    'Hiatal hernia': ['A hernia can cause reflux, but not the smooth muscle fibrosis of scleroderma.', 'Obese patient with a sliding hiatal hernia and GERD.'],
  },
  gi074: {
    'Hepatic iron excretion': ['The body has no regulated way to excrete iron.', 'Never; iron is controlled only at absorption.'],
    'Iron transport in blood': ['Transferrin works normally; it is just over-saturated.', 'Rare atransferrinemia with anemia and iron overload.'],
    'Heme synthesis': ['Heme synthesis is normal in hemochromatosis.', 'Sideroblastic anemia from lead or B6 deficiency.'],
  },
  gi075: {
    'Pyruvate to acetyl-CoA': ['Pyruvate dehydrogenase needs thiamine, lipoate, CoA, FAD and NAD, not biotin.', 'Thiamine deficiency with lactic acidosis.'],
    'Succinate to oxaloacetate': ['Those TCA steps use FAD and NAD, not biotin.', 'Asked which TCA enzyme is also complex II.'],
    'Pyruvate to alanine': ['Transamination uses vitamin B6, not biotin.', 'B6-dependent transamination in the Cahill cycle.'],
  },
};
