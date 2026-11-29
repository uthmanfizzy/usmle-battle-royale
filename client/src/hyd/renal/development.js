/**
 * HY Diseases · Renal — congenital anomalies of the kidney and urinary tract,
 * and the cystic kidney diseases. Case format: see hyd/immuno/immunoCases.js.
 * Original wording.
 */
export default [
  {
    id: 'rn_potter', name: 'Potter sequence', chapter: 'cong', tag: 'Oligohydramnios sequence',
    s: 'A newborn has **flattened nose, low-set ears and a receding chin**, with **club feet**. He develops **severe respiratory distress** within minutes of birth and dies. The pregnancy was marked by **very little amniotic fluid**, and autopsy shows no kidneys.',
    w: {
      'flattened nose, low-set ears and a receding chin': 'With almost no fluid around it, the fetus is squashed against the uterine wall, which moulds the face.',
      'club feet': 'The same compression in a tight uterus fixes the limbs in abnormal positions.',
      'severe respiratory distress': 'The lungs need amniotic fluid breathed in and out to grow. Without it they stay hypoplastic, and this is what kills the baby.',
      'very little amniotic fluid': 'In the second half of pregnancy most amniotic fluid is fetal urine. No kidneys means no urine, so the fluid runs out.',
    },
    x: 'Potter sequence is what happens to a fetus when there is too little amniotic fluid. The usual cause is that the fetus makes little or no urine (bilateral renal agenesis, ARPKD, or obstruction such as posterior urethral valves). The squeezed fetus gets a flattened face and limb deformities, and its lungs fail to develop, which is the cause of death.',
    hy: ['Babies who cannot pee in utero develop Potter sequence: oligohydramnios leads to pulmonary hypoplasia (cause of death), twisted face and limb defects.', 'Causes include bilateral renal agenesis, ARPKD, posterior urethral valves, chronic placental insufficiency and maternal ACE inhibitor use.'],
    lookalikes: {
      rn_agenesis: 'Unilateral renal agenesis leaves one working kidney, so amniotic fluid and lungs are normal.',
      rn_arpkd: 'ARPKD is one cause of this sequence, but the baby has huge cystic kidneys rather than none.',
      rn_puv: 'Posterior urethral valves can also cause it, but a boy has a distended bladder and bilateral hydronephrosis.',
    },
    vs: 'rn_arpkd',
  },
  {
    id: 'rn_horseshoe', name: 'Horseshoe kidney', chapter: 'cong', tag: 'Fused lower poles, trapped by the IMA',
    s: 'A 14-year-old girl with **short stature and a webbed neck** has CT for abdominal pain. Her kidneys **sit unusually low** and are **joined across the midline at their lower poles**, in front of the aorta. She has had two urinary infections.',
    w: {
      'short stature and a webbed neck': 'These point to Turner syndrome, and this anomaly is more common in aneuploidies such as Turner and trisomies 13, 18 and 21.',
      'sit unusually low': 'The kidneys start in the pelvis and climb. Once the lower poles are fused, the bridge catches under the inferior mesenteric artery and stops the climb.',
      'joined across the midline at their lower poles': 'The lower poles fuse during development, making one U-shaped kidney.',
    },
    x: 'In a horseshoe kidney the lower poles of the two kidneys fuse in early development. As the fused kidney rises from the pelvis, it gets caught under the inferior mesenteric artery and stays low. Kidney function is usually normal, but there is more hydronephrosis (often from UPJ obstruction), stones, infection and renal cancer.',
    hy: ['Horseshoe kidney: inferior poles fuse and the kidney is trapped under the inferior mesenteric artery; linked to Turner syndrome and trisomies 13, 18 and 21.'],
    lookalikes: {
      rn_duplex: 'A duplex collecting system has two ureters draining one kidney, with the kidneys in normal positions.',
      rn_upj: 'UPJ obstruction gives a dilated renal pelvis with a narrow ureter, in a kidney that is otherwise normally placed.',
      rn_agenesis: 'Unilateral renal agenesis is one kidney missing altogether, with the other one enlarged.',
    },
    vs: 'rn_upj',
  },
  {
    id: 'rn_agenesis', name: 'Unilateral renal agenesis', chapter: 'cong', tag: 'Ureteric bud never forms',
    s: 'A healthy 30-year-old man has an ultrasound after a sports injury. **No kidney or ureter is found on the left**, and the right kidney is **larger than normal** but works well. Amniotic fluid was normal in his mother\'s pregnancy.',
    w: {
      'No kidney or ureter is found on the left': 'The ureteric bud never developed on that side, so it never induced the metanephric mesenchyme. With no bud there is no ureter and no kidney.',
      'larger than normal': 'The single kidney does all the work, so it grows (compensatory hypertrophy).',
    },
    x: 'In unilateral renal agenesis, the ureteric bud fails to form on one side, so neither a ureter nor a kidney develops there. Because the other kidney makes urine, amniotic fluid is normal and the lungs develop. Most people have no symptoms, and the single kidney enlarges to compensate.',
    hy: ['Unilateral renal agenesis: the ureteric bud fails to develop and induce the metanephric mesenchyme, so kidney and ureter are both absent.', 'Bilateral agenesis causes oligohydramnios and Potter sequence.'],
    lookalikes: {
      rn_mcdk: 'Multicystic dysplastic kidney has a ureteric bud but a kidney made of useless cysts and connective tissue.',
      rn_potter: 'Potter sequence follows BILATERAL agenesis, with oligohydramnios and fatal lung hypoplasia.',
      rn_horseshoe: 'A horseshoe kidney is two fused kidneys sitting low in the abdomen, not a missing one.',
    },
    vs: 'rn_mcdk',
  },
  {
    id: 'rn_mcdk', name: 'Multicystic dysplastic kidney', chapter: 'cong', tag: 'Bud forms but fails to induce',
    s: 'A prenatal ultrasound shows one fetal kidney replaced by **many non-communicating cysts of different sizes**, with **no normal renal tissue**. The ureter on that side is present but thin. The other kidney looks normal and **amniotic fluid volume is normal**.',
    w: {
      'many non-communicating cysts of different sizes': 'The kidney forms as a bag of cysts and connective tissue because nephrons were never properly induced.',
      'no normal renal tissue': 'The ureteric bud formed but failed to induce the metanephric mesenchyme to make glomeruli and tubules.',
      'amniotic fluid volume is normal': 'It is usually one-sided, so the other kidney makes enough urine to keep the fluid normal.',
    },
    x: 'In multicystic dysplastic kidney the ureteric bud develops but fails to induce the metanephric mesenchyme properly. The result is a non-functioning kidney made of cysts and connective tissue. It is usually unilateral and not inherited, though it can run in families. If both sides are affected, Potter sequence follows.',
    hy: ['Multicystic dysplastic kidney: ureteric bud forms but fails to induce the metanephric mesenchyme, giving a nonfunctional kidney of cysts and connective tissue; usually unilateral.'],
    lookalikes: {
      rn_agenesis: 'In renal agenesis the bud never forms, so the kidney AND ureter are simply absent.',
      rn_arpkd: 'ARPKD affects BOTH kidneys, which are large and spongy with dilated collecting ducts, plus liver fibrosis.',
      rn_adpkd: 'ADPKD gives bilateral cysts that appear in adulthood, in kidneys that were normal at birth.',
    },
    vs: 'rn_agenesis',
  },
  {
    id: 'rn_duplex', name: 'Duplex collecting system', chapter: 'cong', tag: 'Bifid ureteric bud',
    s: 'A 4-year-old girl has had three urinary infections. Imaging shows **two ureters leaving the left kidney**, and a voiding cystourethrogram shows **urine flowing back up into one of them** when she voids. The upper part of that kidney is dilated.',
    w: {
      'two ureters leaving the left kidney': 'The ureteric bud split before reaching the metanephric blastema (or two buds formed), giving a Y-shaped or doubled ureter.',
      'urine flowing back up into one of them': 'The extra ureter often enters the bladder at an abnormal angle, so it refluxes. Reflux and obstruction cause the repeated infections.',
    },
    x: 'A duplex collecting system forms when the ureteric bud splits before it reaches the metanephric blastema, or when two buds form. The kidney then drains through two ureters or a bifid one. It is strongly linked with vesicoureteral reflux and ureteral obstruction, which cause hydronephrosis and recurrent UTIs.',
    hy: ['Duplex collecting system: bifurcation of the ureteric bud (or two buds) before it enters the metanephric blastema; associated with vesicoureteral reflux, obstruction and UTIs.'],
    lookalikes: {
      rn_vur: 'Primary vesicoureteral reflux has a single normal-looking ureter with a short tunnel through the bladder wall.',
      rn_upj: 'UPJ obstruction is a single ureter that is narrowed where it leaves the renal pelvis.',
      rn_horseshoe: 'A horseshoe kidney is fused lower poles in a low position, with one ureter per side.',
    },
    vs: 'rn_vur',
  },
  {
    id: 'rn_puv', name: 'Posterior urethral valves', chapter: 'cong', tag: 'Most common bladder outlet obstruction in boys',
    s: 'A 20-week ultrasound of a **male** fetus shows **bilateral hydronephrosis**, dilated ureters and a **thick-walled, distended bladder**. Amniotic fluid is low. After birth he has a weak urinary stream.',
    w: {
      'male': 'A membrane left over in the posterior (prostatic) urethra only occurs in boys.',
      'bilateral hydronephrosis': 'The block is below the bladder, so back-pressure dilates both ureters and both kidneys.',
      'thick-walled, distended bladder': 'The bladder pushes against the blockage, so its wall thickens while it fills and stretches.',
    },
    x: 'Posterior urethral valves are a leftover membrane in the posterior urethra of boys. They block urine leaving the bladder, causing a thick-walled distended bladder, hydroureter and bilateral hydronephrosis. Severe cases cause oligohydramnios in the fetus. It is the most common cause of bladder outlet obstruction in male infants.',
    hy: ['Posterior urethral valves: most common cause of bladder outlet obstruction in male infants; diagnosed prenatally by bilateral hydronephrosis and a dilated or thick-walled bladder.', 'Severe obstruction causes oligohydramnios and Potter sequence.'],
    lookalikes: {
      rn_upj: 'UPJ obstruction dilates the renal pelvis on one side with a normal ureter and bladder.',
      rn_vur: 'Vesicoureteral reflux dilates the ureter from backflow, but the bladder is not obstructed or thick-walled.',
      rn_potter: 'Potter sequence is the consequence of severe oligohydramnios: the face, limb and lung findings.',
    },
    vs: 'rn_upj',
  },
  {
    id: 'rn_vur', name: 'Vesicoureteral reflux', chapter: 'cong', tag: 'Abnormal ureterovesical junction',
    s: 'A 2-year-old girl has her **third febrile urinary infection** this year. A voiding cystourethrogram shows **contrast running up from the bladder into both ureters and renal pelves** during voiding. Ultrasound shows early **scarring of the upper poles** of the kidneys.',
    w: {
      'third febrile urinary infection': 'Urine that goes back up the ureter carries bladder bacteria to the kidney, so infections keep reaching the upper tract.',
      'contrast running up from the bladder into both ureters and renal pelves': 'The ureter enters the bladder wall too short or too straight. Normally the bladder squeezes that tunnel shut when it contracts; here it does not.',
      'scarring of the upper poles': 'Repeated infected reflux damages the kidney. This is how chronic pyelonephritis develops, with scars at the poles.',
    },
    x: 'In vesicoureteral reflux, urine flows backward from the bladder toward the kidney. Primary reflux is due to a short or abnormal insertion of the ureter through the bladder wall at the ureterovesical junction. Secondary reflux comes from high bladder pressure, for example behind an obstruction. It causes recurrent UTIs and can scar the kidneys.',
    hy: ['Vesicoureteral reflux is primary (abnormal or insufficient ureter insertion at the UVJ) or secondary (high bladder pressure); it raises the risk of recurrent UTIs and chronic pyelonephritis.'],
    lookalikes: {
      rn_duplex: 'A duplex system has TWO ureters from one kidney, one of which often refluxes.',
      rn_puv: 'Posterior urethral valves obstruct a boy\'s urethra, with a thick-walled distended bladder.',
      rn_chronic_pyelo: 'Chronic pyelonephritis is the scarred end result, with blunted calyces and thyroid-like tubules.',
    },
    vs: 'rn_duplex',
  },
  {
    id: 'rn_upj', name: 'Ureteropelvic junction obstruction', chapter: 'cong', tag: 'Last part of the ureter to canalise',
    s: 'A prenatal ultrasound shows a **dilated renal pelvis and calyces on the left** with a **normal-calibre ureter** and a normal bladder. After birth, a renal scan shows the left kidney drains slowly through a **narrow segment where the pelvis meets the ureter**.',
    w: {
      'dilated renal pelvis and calyces on the left': 'Urine backs up behind the narrowing, so the collecting system of that kidney swells.',
      'normal-calibre ureter': 'The block is at the very top of the ureter, so the ureter below it is not dilated.',
      'narrow segment where the pelvis meets the ureter': 'This junction is the last part of the ureter to open up (canalise) in development. If it does not open fully, it stays narrow.',
    },
    x: 'The ureteropelvic junction is the last part of the ureter to canalise during development. If it does not open fully, urine is obstructed where the renal pelvis joins the ureter. The pelvis and calyces dilate while the ureter stays normal. It can be unilateral or bilateral and is the most common pathological cause of prenatal hydronephrosis.',
    hy: ['UPJ obstruction is the most common pathological cause of prenatal hydronephrosis; the UPJ is the last part of the ureter to canalise.'],
    lookalikes: {
      rn_puv: 'Posterior urethral valves dilate BOTH ureters and kidneys, with a thick-walled bladder in a boy.',
      rn_vur: 'Vesicoureteral reflux dilates the ureter as well as the pelvis, from urine flowing back up.',
      rn_hydronephrosis: 'Acquired hydronephrosis in an adult follows a stone, an enlarged prostate or a tumour.',
    },
    vs: 'rn_vur',
  },
  {
    id: 'rn_adpkd', name: 'Autosomal dominant polycystic kidney disease', chapter: 'cong', tag: 'PKD1 (chr 16) or PKD2 (chr 4)',
    s: 'A 38-year-old man has **flank pain, blood in the urine and high blood pressure**. Both flanks have **large, knobbly masses**. CT shows cysts throughout both kidneys and the **liver**. His father died suddenly from a **brain haemorrhage** at 50.',
    w: {
      'flank pain, blood in the urine and high blood pressure': 'Cysts bleed and stretch the capsule; they also compress vessels, which raises renin and blood pressure.',
      'large, knobbly masses': 'Countless cysts in the cortex and medulla make both kidneys huge.',
      'liver': 'Hepatic cysts are the most common extrarenal finding.',
      'brain haemorrhage': 'Berry aneurysms are more common in this disease and can rupture, causing subarachnoid haemorrhage.',
    },
    x: 'ADPKD is caused by mutations in the genes for polycystin: PKD1 on chromosome 16 (most cases) or PKD2 on chromosome 4. Cysts grow in both kidneys through adulthood and slowly destroy them, causing flank pain, haematuria, hypertension, infections and kidney failure in about half. It is linked with berry aneurysms, mitral valve prolapse, liver cysts and diverticulosis.',
    hy: ['ADPKD: bilateral enlarged cystic kidneys in adults; PKD1 (chromosome 16, 85%) or PKD2 (chromosome 4).', 'Associated with berry aneurysms, mitral valve prolapse, benign hepatic cysts and diverticulosis; treat hypertension or proteinuria with ACE inhibitors or ARBs.'],
    lookalikes: {
      rn_arpkd: 'ARPKD presents in infancy with collecting duct cysts and congenital hepatic fibrosis.',
      rn_simple_cyst: 'A simple renal cyst is a single smooth fluid-filled cyst, found by chance, with normal kidneys.',
      rn_rcc: 'Renal cell carcinoma is a solid mass in one kidney, often with polycythaemia and weight loss.',
    },
    vs: 'rn_arpkd',
  },
  {
    id: 'rn_arpkd', name: 'Autosomal recessive polycystic kidney disease', chapter: 'cong', tag: 'PKHD1 (fibrocystin)',
    s: 'A newborn has **massively enlarged kidneys on both sides** and a history of **oligohydramnios**. Ultrasound shows enlarged echogenic kidneys from **dilated collecting ducts**. At age 6 he develops **splenomegaly and oesophageal varices**.',
    w: {
      'massively enlarged kidneys on both sides': 'Every collecting duct dilates into a small cyst, so both kidneys swell evenly.',
      'oligohydramnios': 'The fetal kidneys make little urine, so amniotic fluid is low; severe cases cause Potter sequence.',
      'dilated collecting ducts': 'Fibrocystin (PKHD1) is needed for normal tubules; without it, collecting ducts widen into cysts.',
      'splenomegaly and oesophageal varices': 'Congenital hepatic fibrosis comes with this disease and causes portal hypertension.',
    },
    x: 'ARPKD is caused by mutations in PKHD1, which codes for fibrocystin. The collecting ducts dilate into cysts, so both kidneys are hugely enlarged from birth, and renal failure in utero can cause Potter sequence. It always comes with congenital hepatic fibrosis. Children who survive the newborn period face hypertension, kidney failure and portal hypertension.',
    hy: ['ARPKD: PKHD1 (fibrocystin) mutation; cystic dilation of collecting ducts, presenting in infancy, with congenital hepatic fibrosis and portal hypertension.'],
    lookalikes: {
      rn_adpkd: 'ADPKD presents in adults, with berry aneurysms and liver cysts rather than hepatic fibrosis.',
      rn_mcdk: 'Multicystic dysplastic kidney is usually one-sided, with irregular cysts and no liver disease.',
      rn_wilms: 'Wilms tumour is a solid mass in ONE kidney of a child aged 2 to 4.',
    },
    vs: 'rn_adpkd',
  },
  {
    id: 'rn_adtkd', name: 'Autosomal dominant tubulointerstitial kidney disease (medullary cystic kidney disease)', chapter: 'cong', tag: 'Tubulointerstitial fibrosis',
    s: 'A 32-year-old woman has **slowly worsening kidney function** and **passes large volumes of dilute urine**, even when thirsty. Ultrasound shows **small kidneys** with no cysts seen. Her mother and uncle both needed dialysis in their 40s.',
    w: {
      'slowly worsening kidney function': 'Progressive tubulointerstitial fibrosis steadily destroys nephrons.',
      'passes large volumes of dilute urine': 'The scarred tubules and medulla cannot concentrate urine.',
      'small kidneys': 'Fibrosis shrinks the kidneys. The medullary cysts are usually too small to see on ultrasound.',
    },
    x: 'ADTKD, also called medullary cystic kidney disease, is an inherited disease of tubulointerstitial fibrosis. The tubules can no longer concentrate urine, and kidney function declines steadily. Unlike polycystic kidney disease, the kidneys are SMALL and the cysts are usually not visible. The prognosis is poor.',
    hy: ['ADTKD (medullary cystic kidney disease): tubulointerstitial fibrosis, inability to concentrate urine, small kidneys on ultrasound; poor prognosis.'],
    lookalikes: {
      rn_adpkd: 'ADPKD makes the kidneys LARGE, with many visible cysts.',
      rn_ckd: 'Ordinary chronic kidney disease from hypertension or diabetes has no family pattern of young-adult kidney failure.',
      rn_chronic_pyelo: 'Chronic pyelonephritis gives coarse, uneven scars over blunted calyces after repeated infections.',
    },
    vs: 'rn_adpkd',
  },
  {
    id: 'rn_simple_cyst', name: 'Simple renal cyst', chapter: 'cong', tag: 'Benign, anechoic',
    s: 'A 60-year-old man has an ultrasound for gallstones. It shows a **single round, thin-walled, anechoic lesion** in one kidney, with **no septations or solid parts**. He has no symptoms and normal kidney function.',
    w: {
      'single round, thin-walled, anechoic lesion': 'It is filled with clear ultrafiltrate, so sound passes straight through it and it looks black.',
      'no septations or solid parts': 'Septations, enhancement or solid components would make it a complex cyst that could hide a cancer.',
    },
    x: 'Simple renal cysts are very common and make up most renal masses. They are filled with ultrafiltrate, look anechoic on ultrasound, and are usually found by chance. They cause no symptoms. A cyst with septations, enhancement or solid parts is complex and needs follow-up or removal because it may be renal cell carcinoma.',
    hy: ['Simple renal cysts are anechoic, common and incidental; complex cysts (septated, enhancing, solid parts) need follow-up or removal because of renal cell carcinoma risk.'],
    lookalikes: {
      rn_rcc: 'Renal cell carcinoma is a solid or complex enhancing mass, often with haematuria and flank pain.',
      rn_adpkd: 'ADPKD has many cysts in both kidneys, which are huge, with hypertension.',
      rn_oncocytoma: 'An oncocytoma is a solid, well-circumscribed mass with a central scar.',
    },
    vs: 'rn_rcc',
  },
];
