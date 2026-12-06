/**
 * HY Anatomy rows, concepts 43–62 (abdominal aorta to pudendal nerve).
 * Row format: see anatomyCases.js.
 */
export const ROWS_2 = [
  // ── 43. Abdominal aorta and mesenteric ischemia ────────────────────────
  ['aabdo', 'land', 'Vertebral level of the **superior mesenteric artery** origin?', 'L1', ['T12', 'L2', 'L3'], 'Celiac T12, SMA L1, renal arteries L2, IMA L3, bifurcation L4.'],
  ['aabdo', 'land', 'Vertebral level of the **aortic bifurcation**?', 'L4', ['L3', 'L5', 'L2'], 'At the level of the iliac crests.'],
  ['aabdo', 'vessel', 'Three branches of the **celiac trunk**?', 'Left gastric, common hepatic, splenic', ['Left gastric, right gastric, splenic', 'Common hepatic, gastroduodenal, splenic', 'Left gastric, splenic, superior mesenteric'], 'It arises at T12 and branches above the pancreas.'],
  ['aabdo', 'vessel', '**Lesser curvature** ulcer that bleeds: which artery?', 'Left gastric artery', ['Gastroduodenal artery', 'Splenic artery', 'Right gastroepiploic artery'], 'It anastomoses with the right gastric along the lesser curvature.'],
  ['aabdo', 'vessel', '**Posterior duodenal bulb** ulcer that bleeds: which artery?', 'Gastroduodenal artery', ['Left gastric artery', 'Splenic artery', 'Superior pancreaticoduodenal artery'], 'It runs behind the first part of the duodenum.'],
  ['aabdo', 'vessel', 'The **cystic artery** usually comes from?', 'Right hepatic artery', ['Left hepatic artery', 'Gastroduodenal artery', 'Common hepatic artery'], 'Found in Calot triangle; the right hepatic artery can be tied by mistake in cholecystectomy (right lobe necrosis).'],
  ['aabdo', 'vessel', 'The **short gastric arteries** to the fundus come from?', 'Splenic artery', ['Left gastric artery', 'Left gastroepiploic artery', 'Common hepatic artery'], 'Splenic artery also gives the left gastroepiploic and pancreatic branches.'],
  ['aabdo', 'vessel', 'The **appendicular artery** comes from?', 'Ileocolic artery (SMA)', ['Right colic artery', 'Middle colic artery', 'Inferior mesenteric artery'], 'SMA branches: inferior pancreaticoduodenal, jejunal, ileal, ileocolic, right colic, middle colic.'],
  ['aabdo', 'vessel', 'Arterial arcade linking **SMA and IMA** along the colon?', 'Marginal artery of Drummond', ['Arc of Riolan only', 'Pancreaticoduodenal arcade', 'Vasa recta'], 'Collateral flow that protects against colonic ischemia.'],
  ['aabdo', 'clin', 'Chronic **mesenteric ischemia** most affects?', 'Jejunum and ileum (SMA territory)', ['Stomach', 'Sigmoid colon', 'Rectum'], 'Far from the celiac and IMA anastomoses; older smokers with atherosclerosis.'],

  // ── 44. Biliary system ─────────────────────────────────────────────────
  ['aabdo', 'land', 'Most common site of **gallstone impaction**?', 'Hepatopancreatic ampulla', ['Cystic duct', 'Common hepatic duct', 'Neck of the gallbladder'], 'The narrowest part of the biliary tree: jaundice.'],
  ['aabdo', 'clin', 'A stone in the **cystic duct** causes?', 'Biliary colic without jaundice', ['Obstructive jaundice', 'Pancreatitis', 'Painless jaundice'], 'Bile still flows down the common bile duct.'],
  ['aabdo', 'clin', 'Gallstone eroding from the gallbladder body into the duodenum, stuck at the **ileocecal junction**?', 'Gallstone ileus', ['Mirizzi syndrome', 'Choledocholithiasis', 'Bouveret syndrome'], 'Small bowel obstruction from a cholecystoduodenal fistula.'],
  ['aabdo', 'nerve', 'Liver or gallbladder pain referred to the **right shoulder** via?', 'Right phrenic nerve (C3–C5)', ['Right vagus nerve', 'Greater splanchnic nerve', 'Right intercostal nerves'], 'Diaphragmatic irritation shares C3–C5 with the shoulder.'],

  // ── 45. Portal hypertension ────────────────────────────────────────────
  ['aabdo', 'vessel', 'Esophageal varices connect the **left gastric vein** with?', 'Azygos (esophageal) veins', ['Inferior phrenic veins', 'Superior epigastric veins', 'Splenic vein'], 'Portal to SVC system at the lower esophagus; rupture causes hematemesis.'],
  ['aabdo', 'vessel', '**Caput medusae** connects paraumbilical veins with?', 'Epigastric veins of the abdominal wall', ['Azygos veins', 'Rectal veins', 'Renal veins'], 'Paraumbilical (portal) to superior and inferior epigastric (caval).'],
  ['aabdo', 'vessel', '**Rectal portocaval anastomosis**: superior rectal vein with?', 'Middle and inferior rectal veins', ['Inferior mesenteric vein', 'Sigmoid veins', 'Internal pudendal artery'], 'Superior rectal (IMV, portal) to inferior rectal (internal iliac, caval).'],
  ['aabdo', 'vessel', 'Route of **colon cancer metastasis** to the liver?', 'Inferior mesenteric vein, splenic vein, portal vein', ['Lymphatics to the thoracic duct', 'IVC to the hepatic veins', 'Superior rectal artery'], 'Through the portal system.'],
  ['aabdo', 'vessel', 'Surgical **distal splenorenal shunt** joins the splenic vein to?', 'Left renal vein', ['IVC', 'Superior mesenteric vein', 'Left gonadal vein'], 'Decompresses the portal system; TIPS joins portal and hepatic veins inside the liver.'],

  // ── 46. Pancreas ───────────────────────────────────────────────────────
  ['aabdo', 'clin', 'Painless **obstructive jaundice** without fever, palpable gallbladder?', 'Carcinoma of the head of the pancreas', ['Hepatitis', 'Cholecystitis', 'Pancreatic tail tumor'], 'Compresses the bile duct. Pain relief: celiac plexus block (alcohol).'],
  ['aabdo', 'land', 'The **portal vein** forms behind?', 'Neck of the pancreas', ['Head of the pancreas', 'First part of the duodenum', 'Body of the pancreas'], 'Splenic vein plus superior mesenteric vein.'],
  ['aabdo', 'land', 'Which part of the pancreas is **intraperitoneal**?', 'Tail', ['Head', 'Neck', 'Uncinate process'], 'It lies in the splenorenal ligament and can be injured in splenectomy (diabetes).'],
  ['aabdo', 'land', 'Vessels crossing the **uncinate process**?', 'Superior mesenteric vessels', ['Splenic vessels', 'Gastroduodenal artery', 'Left renal vein'], 'The head sits in the C of the duodenum.'],
  ['aabdo', 'dev', 'Newborn with polyhydramnios and **bilious vomiting** from a ring around the duodenum?', 'Annular pancreas', ['Pyloric stenosis', 'Hirschsprung disease', 'Meckel diverticulum'], 'Ventral and dorsal pancreatic buds encircle the duodenum.'],

  // ── 47. Spleen ─────────────────────────────────────────────────────────
  ['aabdo', 'clin', 'Fractured **left 9th–10th ribs** with hypotension and left shoulder pain?', 'Splenic rupture', ['Left kidney laceration', 'Diaphragmatic rupture', 'Pneumothorax'], 'Blood under the diaphragm irritates the phrenic nerve (Kehr sign). The spleen lies along rib 10.'],

  // ── 48–51. Kidney, ureter, adrenal ─────────────────────────────────────
  ['aabdo', 'land', 'Which **kidney lies lower**?', 'Right kidney', ['Left kidney', 'They are level', 'It varies with posture only'], 'The liver pushes the right kidney 2–3 cm lower; kidneys span T12–L3, hilum at L1.'],
  ['aabdo', 'land', 'Anterior relation of the **right kidney**?', 'Second part of the duodenum', ['Stomach', 'Spleen', 'Body of the pancreas'], 'Left kidney: stomach, spleen, pancreas body and splenic vessels, descending colon.'],
  ['aabdo', 'clin', 'A **perinephric abscess** tracks down along?', 'Psoas major', ['Quadratus lumborum', 'Iliacus', 'Rectus abdominis'], 'Between the layers of renal (Gerota) fascia; up to the diaphragm gives shoulder pain.'],
  ['aabdo', 'clin', '**Staghorn calculus** in alkaline urine: which organism?', 'Proteus mirabilis', ['Escherichia coli', 'Staphylococcus saprophyticus', 'Enterococcus faecalis'], 'Urease → ammonia → struvite (magnesium ammonium phosphate) at pH above 7.2.'],
  ['aabdo', 'dev', 'A **horseshoe kidney** is trapped by?', 'Inferior mesenteric artery', ['Superior mesenteric artery', 'Renal arteries', 'Aortic bifurcation'], 'The fused lower poles cannot ascend past the IMA.'],
  ['aabdo', 'land', 'Narrowest point of the **ureter** where it enters the bladder?', 'Ureterovesical junction (ischial spine level)', ['Pelviureteric junction (L1)', 'Pelvic brim (sacroiliac joint)', 'Crossing of the gonadal vessels'], 'Three constrictions: pelviureteric junction, pelvic brim, bladder wall.'],
  ['aabdo', 'clin', 'Episodes of **tachycardia, sweating and high blood pressure** from an adrenal mass?', 'Pheochromocytoma', ['Conn syndrome', 'Cushing syndrome', 'Neuroblastoma'], 'Chromaffin cells of the medulla secrete epinephrine and norepinephrine.'],
  ['aabdo', 'vessel', 'The **left gonadal vein** drains into?', 'Left renal vein', ['IVC', 'Left common iliac vein', 'Inferior mesenteric vein'], 'The right gonadal and right suprarenal veins drain straight into the IVC.'],

  // ── 52–54. Scrotum and anus ────────────────────────────────────────────
  ['apelvis', 'clin', 'Why are **varicoceles** usually left-sided?', 'Left testicular vein enters the left renal vein at a right angle', ['Left testis descends later', 'Left spermatic cord is longer', 'Left testicular artery is larger'], '"Bag of worms" that empties lying down. A new right varicocele or one that does not empty suggests a retroperitoneal mass.'],
  ['apelvis', 'clin', 'Scrotal mass that **transilluminates**?', 'Hydrocele', ['Varicocele', 'Testicular tumor', 'Inguinal hernia'], 'Fluid in the tunica vaginalis or a processus vaginalis remnant.'],
  ['apelvis', 'clin', '**Painful hemorrhoids** below the pectinate line drain to?', 'Inferior rectal veins', ['Superior rectal veins', 'Middle rectal veins', 'Inferior mesenteric vein'], 'External hemorrhoids hurt (somatic, pudendal). Internal ones, above the line (superior rectal veins), are painless.'],

  // ── 55–57. Perineum and bladder ────────────────────────────────────────
  ['apelvis', 'land', 'The **bulbourethral (Cowper) glands** lie in?', 'Deep perineal pouch', ['Superficial perineal pouch', 'Prostate', 'Ischiorectal fossa'], 'With the sphincter urethrae and deep transverse perineal muscles; ducts open into the bulbar urethra.'],
  ['apelvis', 'clin', 'Straddle injury: urine spreads into the scrotum, penis and **lower abdominal wall but not the thigh**?', 'Rupture of the spongy urethra in the bulb', ['Rupture of the membranous urethra', 'Bladder rupture', 'Rupture of the prostatic urethra'], 'Urine fills the superficial perineal pouch; Colles fascia blocks the thigh and anal triangle.'],
  ['apelvis', 'nerve', 'When draining an **ischiorectal abscess**, avoid the lateral wall because of?', 'Pudendal canal (pudendal nerve and internal pudendal artery)', ['Inferior gluteal artery', 'Sciatic nerve', 'Obturator nerve'], 'Alcock canal lies on the lateral wall of the fossa.'],
  ['apelvis', 'clin', 'After childbirth, bladder bulging into the **anterior vaginal wall** with stress leakage?', 'Cystocele', ['Rectocele', 'Uterine prolapse', 'Enterocele'], 'Pelvic floor (levator ani) damage.'],
  ['apelvis', 'dev', 'Infant with **urine leaking from the umbilicus**?', 'Patent urachus', ['Patent vitelline duct', 'Omphalocele', 'Bladder exstrophy'], 'The allantois remnant stays open (fistula); also cyst or sinus forms.'],
  ['apelvis', 'clin', '**Suprapubic bladder aspiration** avoids the peritoneum by entering?', 'Just above the pubic symphysis', ['At the umbilicus', 'Midway between umbilicus and pubis', 'Lateral to the rectus sheath'], 'A full bladder lifts the peritoneum off the anterior wall.'],

  // ── 58. Urogenital development ─────────────────────────────────────────
  ['apelvis', 'dev', 'The **paramesonephric (Müllerian) ducts** form?', 'Uterine tubes, uterus, cervix and upper vagina', ['Epididymis and ductus deferens', 'Ovaries', 'Lower vagina'], 'Mesonephric (Wolffian) ducts form the epididymis, ductus deferens, seminal vesicle and ejaculatory duct.'],
  ['apelvis', 'dev', 'Male homolog of the **labia majora**?', 'Scrotum', ['Ventral penis', 'Glans penis', 'Corpus spongiosum'], 'Labioscrotal swellings; urogenital folds → labia minora / ventral penis.'],
  ['apelvis', 'dev', 'Urethral opening on the **ventral** penis with chordee?', 'Hypospadias', ['Epispadias', 'Phimosis', 'Bladder exstrophy'], 'Urethral folds fail to fuse. Epispadias (dorsal) goes with bladder exstrophy.'],

  // ── 59–61. Prostate and urethra ────────────────────────────────────────
  ['apelvis', 'clin', '**Prostate cancer** starts in which lobe?', 'Posterior lobe (peripheral zone)', ['Median lobe', 'Anterior lobe', 'Transition zone'], 'Felt on digital rectal exam. Spreads to the vertebrae via the vertebral (Batson) venous plexus.'],
  ['apelvis', 'clin', '**BPH** typically involves which lobe?', 'Median lobe', ['Posterior lobe', 'Lateral lobes only', 'Anterior lobe'], 'Obstructs the urethra: nocturia, hesitancy, urgency.'],
  ['apelvis', 'nerve', 'Impotence after **prostatectomy** from damage to?', 'Cavernous nerves (pelvic splanchnic fibers)', ['Pudendal nerve', 'Genitofemoral nerve', 'Ilioinguinal nerve'], 'Parasympathetic nerves for erection run beside the prostate capsule.'],
  ['apelvis', 'land', 'Widest and most dilatable part of the **male urethra**?', 'Prostatic urethra', ['Membranous urethra', 'Spongy urethra', 'Navicular fossa'], 'Ejaculatory ducts open on the seminal colliculus. The membranous part is the shortest and narrowest.'],
  ['apelvis', 'nerve', 'Nerve supply of the **external urethral sphincter**?', 'Perineal branch of the pudendal nerve', ['Pelvic splanchnic nerves', 'Hypogastric (sympathetic) nerves', 'Genitofemoral nerve'], 'Skeletal muscle, voluntary. The internal sphincter is smooth muscle with sympathetic supply.'],
  ['apelvis', 'land', 'The **ejaculatory duct** is formed by?', 'Ductus deferens and seminal vesicle duct', ['Ductus deferens and prostatic ducts', 'Epididymis and ductus deferens', 'Seminal vesicle and bulbourethral duct'], 'It opens into the prostatic urethra.'],

  // ── 62. Pudendal nerve ─────────────────────────────────────────────────
  ['apelvis', 'nerve', 'Landmark for a **pudendal nerve block**?', 'Ischial spine', ['Ischial tuberosity only', 'Pubic tubercle', 'Anterior superior iliac spine'], 'Through the posterolateral vaginal wall near the ischial spine; it numbs the perineum but not uterine contractions (visceral, T10–L1).'],
  ['apelvis', 'nerve', 'Roots of the **pudendal nerve**?', 'S2–S4', ['L4–S1', 'L1–L2', 'S1–S3'], 'Principal somatic nerve of the perineum: inferior rectal, perineal and dorsal nerve of the penis or clitoris.'],
];
