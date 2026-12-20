// Original Step 1 questions. Pages refer to related concepts in Gastro.pdf. Clinical examples extend the chapter.
export default [
  {
    "id": "acid",
    "name": "Acid suppression & protection",
    "pages": "405–406",
    "rows": [
      {
        "id": "cimetidine",
        "drug": "Cimetidine",
        "target": "H2 receptor antagonist",
        "stem": "A patient taking a reflux medication develops **gynecomastia and an increased INR on a stable warfarin dose**. Serum creatinine also rises slightly without a change in filtration.",
        "rapid": "Which H2 blocker inhibits multiple CYP enzymes and decreases tubular creatinine secretion?",
        "why": "Antiandrogenic activity explains breast enlargement, while hepatic enzyme inhibition can increase warfarin exposure.",
        "pearl": "Reduced tubular secretion can raise measured creatinine without reducing GFR."
      },
      {
        "id": "famotidine",
        "drug": "Famotidine",
        "target": "H2 receptor antagonist",
        "stem": "A patient with intermittent nocturnal heartburn takes an agent that **reversibly blocks histamine signaling on parietal cells** with minimal CYP inhibition and no prominent antiandrogen effect.",
        "rapid": "Which H2 antagonist reduces nocturnal acid secretion with fewer CYP interactions than cimetidine?",
        "why": "Blocking Gs-coupled H2 receptors decreases cAMP and suppresses histamine-driven acid secretion.",
        "pearl": "Repeated daily exposure can lead to tolerance."
      },
      {
        "id": "omeprazole",
        "drug": "Omeprazole",
        "target": "Proton pump inhibitor",
        "stem": "A patient with erosive esophagitis takes a prodrug before breakfast. It is activated in acidic canaliculi and **forms covalent bonds with the parietal cell proton pump**.",
        "rapid": "Which acid-activated prodrug irreversibly inhibits gastric H+/K+-ATPase and can cause hypomagnesemia?",
        "why": "Covalent inhibition blocks the final acid secretion step even after the drug has left plasma.",
        "pearl": "Acid secretion recovers as functioning pumps become available."
      },
      {
        "id": "misoprostol",
        "drug": "Misoprostol",
        "target": "Prostaglandin E1 analogue",
        "stem": "A patient at high risk of NSAID ulcers starts a drug that **restores prostaglandin-mediated mucus and bicarbonate secretion** but develops cramping and diarrhea.",
        "rapid": "Which gastric protective agent stimulates uterine contractions and is avoided for ulcer prevention in pregnancy?",
        "why": "The analogue reinforces mucosal defenses and reduces parietal cell acid production while increasing intestinal motility.",
        "pearl": "Uterine stimulation explains the pregnancy warning for the ulcer-prevention indication."
      }
    ]
  },
  {
    "id": "antacids",
    "name": "Antacids & mucosal coatings",
    "pages": "406",
    "rows": [
      {
        "id": "aluminum_hydroxide",
        "drug": "Aluminum hydroxide",
        "target": "Phosphate-binding antacid",
        "stem": "An older patient using large amounts of an antacid develops **constipation, low serum phosphate and proximal muscle weakness**. Calcium is normal.",
        "rapid": "Which antacid can cause phosphate depletion and impaired bone mineralization with prolonged use?",
        "why": "Luminal phosphate binding reduces absorption, while the aluminum salt slows intestinal transit.",
        "pearl": "Severe phosphate depletion can contribute to osteomalacia."
      },
      {
        "id": "magnesium_hydroxide",
        "drug": "Magnesium hydroxide",
        "target": "Magnesium-containing antacid",
        "stem": "A patient with severe renal impairment develops loose stools followed by **hyporeflexia and hypotension** after repeated doses of an antacid that also acts as a laxative.",
        "rapid": "Which antacid draws water into bowel and can cause neuromuscular depression when renal clearance is poor?",
        "why": "Unabsorbed magnesium retains water in the lumen, while systemic accumulation suppresses neuromuscular transmission.",
        "pearl": "Advanced kidney dysfunction increases the risk of symptomatic hypermagnesemia."
      },
      {
        "id": "calcium_carbonate",
        "drug": "Calcium carbonate",
        "target": "Absorbable calcium antacid",
        "stem": "A patient who frequently chews tablets for reflux develops nausea and confusion. Testing shows **hypercalcemia, metabolic alkalosis and acute kidney injury**.",
        "rapid": "Which chewable antacid can cause calcium-alkali syndrome and reduce tetracycline absorption by chelation?",
        "why": "Excess calcium and absorbable alkali can produce hypercalcemia and alkalosis, with reduced filtration sustaining both.",
        "pearl": "Calcium also forms poorly absorbed complexes with several medications."
      },
      {
        "id": "sucralfate",
        "drug": "Sucralfate",
        "target": "Mucosal barrier agent",
        "stem": "A patient with a duodenal ulcer takes a sulfated sucrose complex that **polymerizes in acid and adheres to proteins at the ulcer base** without suppressing proton pumps.",
        "rapid": "Which aluminum-containing ulcer coating requires low gastric pH to form a sticky protective barrier?",
        "why": "An acidic environment promotes formation of a viscous barrier that shields injured mucosa from acid and pepsin.",
        "pearl": "Binding of other oral medications can reduce their absorption."
      }
    ]
  },
  {
    "id": "nausea",
    "name": "Antiemetics & gastric motility",
    "pages": "407",
    "rows": [
      {
        "id": "ondansetron",
        "drug": "Ondansetron",
        "target": "5-HT3 antagonist",
        "stem": "A patient receiving chemotherapy develops constipation and QT prolongation after an antiemetic that **blocks serotonin-gated ion channels on vagal afferents**.",
        "rapid": "Which antiemetic blocks 5-HT3 receptors centrally and peripherally and commonly causes headache or constipation?",
        "why": "Blocking vagal and central serotonin signals suppresses acute chemotherapy-related nausea and vomiting.",
        "pearl": "QT prolongation is especially relevant when potassium or magnesium is low."
      },
      {
        "id": "metoclopramide",
        "drug": "Metoclopramide",
        "target": "Dopamine antagonist with prokinetic activity",
        "stem": "A patient with diabetic gastroparesis takes an antiemetic that **accelerates gastric emptying and raises lower esophageal sphincter tone**. Galactorrhea develops.",
        "rapid": "Which D2 blocker treats gastroparesis but can cause tardive dyskinesia and elevated prolactin?",
        "why": "Enhanced enteric cholinergic activity promotes motility, while pituitary dopamine blockade releases prolactin from inhibition.",
        "pearl": "Prolonged exposure increases the risk of tardive dyskinesia."
      },
      {
        "id": "prochlorperazine",
        "drug": "Prochlorperazine",
        "target": "Phenothiazine antiemetic",
        "stem": "After treatment for severe nausea, a patient develops painful neck deviation and upward eye movements. The medication is **a phenothiazine blocking central dopamine receptors**.",
        "rapid": "Which phenothiazine antiemetic can cause acute dystonia through nigrostriatal D2 blockade?",
        "why": "Dopamine blockade in the chemoreceptor trigger zone reduces vomiting but can also disturb motor pathways.",
        "pearl": "An acute dystonic reaction can appear shortly after exposure."
      },
      {
        "id": "aprepitant",
        "drug": "Aprepitant",
        "target": "NK1 receptor antagonist",
        "stem": "A patient still vomits two days after cisplatin. The next preventive regimen adds an oral agent that **blocks substance P signaling in brainstem emetic pathways**.",
        "rapid": "Which oral neurokinin antagonist is used to prevent delayed chemotherapy-induced vomiting?",
        "why": "Antagonism at NK1 receptors reduces the substance P signal that contributes to delayed emesis.",
        "pearl": "The drug can alter exposure to CYP3A4 substrates including dexamethasone."
      }
    ]
  },
  {
    "id": "diarrhea",
    "name": "Diarrhea, colitis & portal bleeding",
    "pages": "406–407",
    "rows": [
      {
        "id": "bismuth_subsalicylate",
        "drug": "Bismuth subsalicylate",
        "target": "Bismuth-containing mucosal protectant",
        "stem": "A traveler treats watery diarrhea and notices **a dark tongue and black stools** without anemia. The same compound can be included in a multidrug H. pylori regimen.",
        "rapid": "Which salicylate-containing diarrhea remedy forms a dark sulfide and can be used in quadruple ulcer therapy?",
        "why": "Bismuth reacts with sulfur compounds to produce a black pigment on the tongue and in stool.",
        "pearl": "Its salicylate component matters in patients with aspirin hypersensitivity."
      },
      {
        "id": "loperamide",
        "drug": "Loperamide",
        "target": "Peripheral mu-opioid agonist",
        "stem": "An adult with uncomplicated watery diarrhea uses a medication that **slows intestinal propulsion with little brain penetration at usual doses**. Constipation follows.",
        "rapid": "Which peripheral opioid reduces stool frequency by prolonging transit and allowing more water absorption?",
        "why": "Enteric mu-receptor activation reduces propulsive contractions and increases time for fluid absorption.",
        "pearl": "Avoid antimotility therapy when invasive bloody diarrhea or severe inflammatory colitis is suspected."
      },
      {
        "id": "sulfasalazine",
        "drug": "Sulfasalazine",
        "target": "Colon-activated aminosalicylate",
        "stem": "A man treated for ulcerative colitis develops reversible oligospermia. His medication **releases 5-ASA and sulfapyridine after bacterial cleavage of an azo bond**.",
        "rapid": "Which colitis prodrug relies on intestinal bacteria and may cause reversible impairment of sperm production?",
        "why": "Colonic bacteria free the locally active aminosalicylate from its sulfapyridine carrier.",
        "pearl": "The carrier contributes to systemic adverse effects including sulfonamide hypersensitivity."
      },
      {
        "id": "octreotide",
        "drug": "Octreotide",
        "target": "Somatostatin analogue",
        "stem": "A patient with cirrhosis and hematemesis receives an infusion that **reduces splanchnic inflow by inhibiting vasodilator peptides** while endoscopy is arranged.",
        "rapid": "Which somatostatin analogue is used in variceal bleeding and can promote gallstones during prolonged therapy?",
        "why": "Inhibition of splanchnic vasodilators reduces portal inflow and pressure during active variceal bleeding.",
        "pearl": "Reduced gallbladder emptying helps explain the gallstone risk."
      }
    ]
  },
  {
    "id": "laxative",
    "name": "Classic laxatives",
    "pages": "399, 408",
    "rows": [
      {
        "id": "psyllium",
        "drug": "Psyllium",
        "target": "Bulk-forming fiber",
        "stem": "A patient with chronic constipation starts a soluble seed husk preparation. **A water-retaining gel increases stool bulk** and mild bloating occurs.",
        "rapid": "Which soluble fiber forms a viscous gel to promote peristalsis and requires adequate fluid intake?",
        "why": "Hydrated fiber increases stool volume and distension stimulates propulsion.",
        "pearl": "Taking the fiber with insufficient fluid increases the risk of impaction."
      },
      {
        "id": "lactulose",
        "drug": "Lactulose",
        "target": "Fermentable osmotic disaccharide",
        "stem": "A patient with cirrhosis and confusion improves after taking a nonabsorbed sugar. Bacterial fermentation **lowers colonic pH and traps ammonia as ammonium**.",
        "rapid": "Which laxative treats hepatic encephalopathy by acidifying the colon and increasing fecal nitrogen loss?",
        "why": "Organic acids generated by colonic bacteria protonate diffusible ammonia into less readily absorbed ammonium.",
        "pearl": "Excessive catharsis can cause dehydration and electrolyte disturbances."
      },
      {
        "id": "bisacodyl",
        "drug": "Bisacodyl",
        "target": "Stimulant laxative",
        "stem": "A patient needs short-term relief of constipation. An enteric-coated diphenylmethane derivative **stimulates colonic motor activity directly** and causes cramps.",
        "rapid": "Which stimulant laxative is available as both a delayed-release tablet and a rectal suppository?",
        "why": "The active metabolite stimulates colonic propulsion and promotes secretion into the lumen.",
        "pearl": "Abdominal cramping and loose stools reflect its stimulant action."
      },
      {
        "id": "docusate",
        "drug": "Docusate",
        "target": "Surfactant stool softener",
        "stem": "A patient asks how a prescribed stool softener works. The agent **lowers surface tension so water can penetrate dry stool** without directly stimulating enteric nerves.",
        "rapid": "Which emollient laxative permits water and lipid to mix into stool through detergent activity?",
        "why": "Surfactant action improves wetting of stool and is distinct from an osmotic load or direct enteric stimulation.",
        "pearl": "Clinical benefit for established constipation is variable."
      }
    ]
  },
  {
    "id": "secretory",
    "name": "Constipation signaling pathways",
    "pages": "408",
    "rows": [
      {
        "id": "lubiprostone",
        "drug": "Lubiprostone",
        "target": "Chloride channel activator",
        "stem": "A patient with chronic constipation begins a prostaglandin-derived agent that **promotes chloride secretion through epithelial chloride channels**. Nausea develops.",
        "rapid": "Which bicyclic fatty acid derivative improves constipation by increasing intestinal chloride and water secretion?",
        "why": "Increased luminal chloride draws sodium and water into the intestine, softening stool.",
        "pearl": "Nausea and diarrhea are common adverse effects."
      },
      {
        "id": "linaclotide",
        "drug": "Linaclotide",
        "target": "Guanylate cyclase C agonist",
        "stem": "A patient with constipation-predominant IBS receives a peptide that **raises epithelial cGMP and activates CFTR-mediated secretion**. Stool frequency improves.",
        "rapid": "Which intestinal GC-C agonist can improve constipation with abdominal pain but cause significant diarrhea?",
        "why": "Increased cGMP promotes chloride and bicarbonate secretion into the lumen, followed by water.",
        "pearl": "Extracellular cGMP signaling may also reduce visceral pain."
      },
      {
        "id": "prucalopride",
        "drug": "Prucalopride",
        "target": "Selective 5-HT4 agonist",
        "stem": "After inadequate relief with standard laxatives, a patient begins therapy that **stimulates serotonin receptors on enteric neurons to promote propulsive contractions**.",
        "rapid": "Which selective serotonergic prokinetic increases colonic propulsion in chronic idiopathic constipation?",
        "why": "Activation of enteric 5-HT4 receptors enhances neurotransmission and coordinated intestinal propulsion.",
        "pearl": "Headache, nausea and diarrhea can occur."
      },
      {
        "id": "tenapanor",
        "drug": "Tenapanor",
        "target": "NHE3 inhibitor",
        "stem": "A patient with IBS and constipation takes a minimally absorbed drug that **reduces intestinal sodium uptake by blocking apical sodium-hydrogen exchange**.",
        "rapid": "Which drug retains water in the intestinal lumen by inhibiting the epithelial NHE3 transporter?",
        "why": "Less sodium enters epithelial cells, so more sodium and water remain in the intestinal lumen.",
        "pearl": "Diarrhea is a predictable consequence of reduced sodium absorption."
      }
    ]
  },
  {
    "id": "digestion",
    "name": "Digestion & luminal therapy",
    "pages": "380–382, 388–389, 404, 407–408",
    "rows": [
      {
        "id": "orlistat",
        "drug": "Orlistat",
        "target": "Gastrointestinal lipase inhibitor",
        "stem": "A patient taking a weight-loss medication develops urgency and oily spotting after fatty meals. The drug **prevents triglyceride hydrolysis in the gut**.",
        "rapid": "Which antiobesity agent inhibits gastric and pancreatic lipases and can reduce absorption of vitamins A, D, E and K?",
        "why": "Inhibition of luminal lipases leaves more dietary triglyceride undigested and unavailable for absorption.",
        "pearl": "The adverse effects are more prominent with high dietary fat intake."
      },
      {
        "id": "pancrelipase",
        "drug": "Pancrelipase",
        "target": "Pancreatic enzyme replacement",
        "stem": "A patient with chronic pancreatitis and weight loss starts capsules with meals that **supply lipase, protease and amylase**. Oily stools improve.",
        "rapid": "Which oral enzyme combination restores digestion in pancreatic exocrine insufficiency after chronic pancreatic injury?",
        "why": "Replacement enzymes break down fat, protein and carbohydrate in the intestinal lumen despite poor acinar output.",
        "pearl": "Taking the preparation with food allows the enzymes to mix with nutrients."
      },
      {
        "id": "cholestyramine",
        "drug": "Cholestyramine",
        "target": "Bile acid sequestrant",
        "stem": "After a limited terminal ileal resection a patient develops watery diarrhea. A nonabsorbed resin **binds excess bile acids before they stimulate colonic secretion**.",
        "rapid": "Which anion exchange resin can reduce bile acid diarrhea and also interfere with absorption of oral drugs?",
        "why": "Binding free bile acids limits their secretory effect on the colon when ileal reclamation is impaired.",
        "pearl": "Extensive ileal loss can instead deplete the bile acid pool, making additional binding worsen steatorrhea."
      },
      {
        "id": "polyethylene_glycol",
        "drug": "Polyethylene glycol",
        "target": "Nonfermentable osmotic polymer",
        "stem": "Before colonoscopy a patient drinks an electrolyte solution containing **a minimally absorbed polymer that retains water without bacterial fermentation**.",
        "rapid": "Which nonabsorbed osmotic polymer is used for both chronic constipation and high-volume bowel preparation?",
        "why": "The polymer retains luminal water through osmotic activity without requiring conversion to organic acids by bacteria.",
        "pearl": "Unlike lactulose, it does not depend on colonic acidification to produce its effect."
      }
    ]
  }
];
