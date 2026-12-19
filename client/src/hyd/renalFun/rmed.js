// Original Step 1 questions. Page references use the printed pages in Renal.pdf.
export default [
  {
    "id": "diuresis",
    "name": "Osmotic, proximal & loop agents",
    "pages": "625–626",
    "rows": [
      {
        "id": "mannitol",
        "drug": "Mannitol",
        "target": "Osmotic diuretic",
        "stem": "After a head injury, an IV solute lowers intracranial pressure but initially worsens pulmonary congestion. It is **freely filtered and minimally reabsorbed**.",
        "rapid": "Which IV diuretic raises plasma osmolality and retains water in the descending limb without blocking a transporter?",
        "why": "The filtered solute retains tubular water while its initial osmotic effect expands extracellular volume.",
        "pearl": "Severe pulmonary edema and established anuria are important contraindications."
      },
      {
        "id": "acetazolamide",
        "drug": "Acetazolamide",
        "target": "Carbonic anhydrase inhibitor",
        "stem": "A climber starts prophylaxis before ascent and develops tingling. Urine becomes alkaline as **plasma bicarbonate falls**.",
        "rapid": "Which altitude medication causes proximal bicarbonate wasting and can promote calcium phosphate stones?",
        "why": "Inhibiting proximal carbonic anhydrase reduces bicarbonate reclamation and creates a mild metabolic acidosis.",
        "pearl": "The fall in blood pH stimulates ventilation at altitude."
      },
      {
        "id": "furosemide",
        "drug": "Furosemide",
        "target": "Sulfonamide loop diuretic",
        "stem": "A patient with pulmonary edema receives an IV sulfonamide diuretic. Urine calcium rises and **the medullary concentration gradient weakens**.",
        "rapid": "Which sulfonamide loop agent blocks NKCC2 and can cause hearing changes after a rapid high IV dose?",
        "why": "Blocking salt uptake in the thick ascending limb weakens the medullary gradient and reduces the lumen-positive voltage.",
        "pearl": "Potassium and magnesium depletion can increase arrhythmia risk."
      },
      {
        "id": "ethacrynic_acid",
        "drug": "Ethacrynic acid",
        "target": "Nonsulfonamide loop diuretic",
        "stem": "A patient with a severe prior reaction to furosemide receives a **loop diuretic without a sulfonamide group** and develops tinnitus.",
        "rapid": "Which nonsulfonamide NKCC2 inhibitor carries a prominent risk of ototoxicity?",
        "why": "This structurally distinct loop agent blocks the same thick ascending limb transporter as furosemide.",
        "pearl": "Concurrent aminoglycoside exposure can increase hearing injury."
      }
    ]
  },
  {
    "id": "distal",
    "name": "Distal salt & glucose transport",
    "pages": "602–603, 627",
    "rows": [
      {
        "id": "hydrochlorothiazide",
        "drug": "Hydrochlorothiazide",
        "target": "Thiazide diuretic",
        "stem": "A patient with recurrent calcium stones starts a short-acting antihypertensive. **Urine calcium falls while serum urate rises** and potassium drops.",
        "rapid": "Which conventional thiazide is often paired with triamterene and can reduce polyuria in nephrogenic DI?",
        "why": "Distal sodium chloride blockade increases renal calcium conservation and can reduce urate clearance.",
        "pearl": "Mild volume contraction increases proximal water uptake in nephrogenic diabetes insipidus."
      },
      {
        "id": "metolazone",
        "drug": "Metolazone",
        "target": "Thiazide-like diuretic",
        "stem": "A patient with advanced CKD and resistant edema receives a **thiazide-like add-on that retains activity at low GFR** with a loop diuretic.",
        "rapid": "Which thiazide-like drug is used for sequential nephron blockade in loop-resistant edema at low GFR?",
        "why": "Inhibiting distal sodium recovery prevents compensation for the extra sodium delivered by a loop agent.",
        "pearl": "Combined blockade can cause marked hyponatremia and hypokalemia."
      },
      {
        "id": "empagliflozin",
        "drug": "Empagliflozin",
        "target": "SGLT2 inhibitor",
        "stem": "An adult with diabetes and albuminuria starts a kidney-protective tablet. **Urinary glucose increases despite falling blood glucose** and genital candidiasis develops.",
        "rapid": "Which proximal glucose transport inhibitor can cause ketoacidosis with only mildly elevated serum glucose?",
        "why": "Reduced proximal sodium-glucose uptake causes glycosuria and increases salt delivery to the macula densa.",
        "pearl": "Restoring tubuloglomerular feedback can cause an initial dip in filtration."
      },
      {
        "id": "bumetanide",
        "drug": "Bumetanide",
        "target": "High-potency loop diuretic",
        "stem": "A patient with edema is switched to a drug with reliable oral absorption. **About 1 mg orally replaces 40 mg of oral furosemide** for comparable diuresis.",
        "rapid": "Which potent loop drug is dosed at roughly one fortieth the oral milligram dose of furosemide?",
        "why": "High potency per milligram allows a small oral dose to inhibit the thick ascending limb sodium-potassium-chloride transporter.",
        "pearl": "Like other loop diuretics it increases urinary calcium loss."
      }
    ]
  },
  {
    "id": "spare",
    "name": "Potassium-sparing drugs",
    "pages": "604, 627",
    "rows": [
      {
        "id": "spironolactone",
        "drug": "Spironolactone",
        "target": "Steroidal mineralocorticoid antagonist",
        "stem": "A patient taking a diuretic for cirrhotic ascites develops **tender breast enlargement and hyperkalemia**. The drug competes with aldosterone.",
        "rapid": "Which ascites drug also treats androgen-related hirsutism through androgen receptor blockade?",
        "why": "In addition to blocking aldosterone, this drug antagonizes androgen receptors and can cause gynecomastia.",
        "pearl": "Reduced distal potassium and hydrogen secretion can lead to hyperkalemic acidosis."
      },
      {
        "id": "eplerenone",
        "drug": "Eplerenone",
        "target": "Selective mineralocorticoid antagonist",
        "stem": "After myocardial infarction with systolic dysfunction, a patient needs aldosterone blockade. A **more selective steroidal antagonist with fewer breast symptoms** replaces spironolactone.",
        "rapid": "Which aldosterone receptor blocker has less antiandrogen activity than spironolactone and still raises potassium?",
        "why": "Greater receptor selectivity reduces interactions with sex hormone receptors while preserving mineralocorticoid blockade.",
        "pearl": "Renal function and potassium still require monitoring."
      },
      {
        "id": "amiloride",
        "drug": "Amiloride",
        "target": "Direct ENaC blocker",
        "stem": "A patient taking lithium develops polyuria resistant to desmopressin. A diuretic **limits lithium entry into principal cells** and reduces water loss.",
        "rapid": "Which potassium-sparing agent is particularly useful for lithium-induced nephrogenic diabetes insipidus?",
        "why": "Lithium enters principal cells through epithelial sodium channels that this drug blocks.",
        "pearl": "Direct sodium channel blockade also works in Liddle syndrome despite low aldosterone."
      },
      {
        "id": "triamterene",
        "drug": "Triamterene",
        "target": "Pteridine ENaC blocker",
        "stem": "A combination tablet limits thiazide-induced potassium loss. The added drug **forms poorly soluble crystals containing a pteridine derivative** in urine.",
        "rapid": "Which direct collecting duct sodium channel blocker can precipitate as drug-containing kidney stones?",
        "why": "This potassium-sparing agent and its metabolites can precipitate in urine and contribute to calculi.",
        "pearl": "It blocks luminal sodium entry independently of aldosterone receptors."
      }
    ]
  },
  {
    "id": "raas",
    "name": "Control of glomerular pressure",
    "pages": "601, 606, 628",
    "rows": [
      {
        "id": "lisinopril",
        "drug": "Lisinopril",
        "target": "ACE inhibitor",
        "stem": "An adult with diabetic albuminuria starts a drug that dilates the efferent arteriole. A **persistent dry cough with increased bradykinin** follows.",
        "rapid": "Which drug lowers angiotensin II formation while inhibiting bradykinin breakdown and increasing renin release?",
        "why": "ACE normally generates angiotensin II and degrades bradykinin, so its inhibition can trigger cough.",
        "pearl": "Loss of efferent tone can markedly lower GFR in bilateral renal artery stenosis."
      },
      {
        "id": "losartan",
        "drug": "Losartan",
        "target": "AT1 receptor blocker",
        "stem": "A hypertensive patient with proteinuria cannot tolerate an ACE inhibitor. The replacement **blocks angiotensin II at its receptor without preventing bradykinin breakdown**.",
        "rapid": "Which AT1 antagonist can lower serum urate while reducing intraglomerular pressure?",
        "why": "AT1 blockade reduces efferent arteriolar tone without directly inhibiting ACE.",
        "pearl": "Hyperkalemia and fetal renal toxicity remain concerns."
      },
      {
        "id": "aliskiren",
        "drug": "Aliskiren",
        "target": "Direct renin inhibitor",
        "stem": "A drug lowers plasma renin activity despite increased renin concentration. It **prevents cleavage of angiotensinogen** in the circulation.",
        "rapid": "Which antihypertensive prevents formation of angiotensin I at the first enzymatic step of RAAS?",
        "why": "Direct inhibition of renin reduces enzyme activity even as loss of feedback stimulates renin release.",
        "pearl": "Combining it with an ACE inhibitor or ARB is contraindicated in diabetes."
      },
      {
        "id": "ibuprofen",
        "drug": "Ibuprofen",
        "target": "Nonselective COX inhibitor",
        "stem": "A volume-depleted runner develops oliguria after taking an analgesic. The medication **removes prostaglandin-mediated afferent dilation**.",
        "rapid": "Which over-the-counter NSAID can reduce incoming glomerular flow and blunt the diuretic effect of furosemide?",
        "why": "Cyclooxygenase inhibition reduces the prostaglandins that maintain renal blood flow during hypoperfusion.",
        "pearl": "Volume depletion makes filtration more dependent on this protective mechanism."
      }
    ]
  },
  {
    "id": "bladder",
    "name": "Bladder symptoms & infection",
    "pages": "618–619",
    "rows": [
      {
        "id": "oxybutynin",
        "drug": "Oxybutynin",
        "target": "Muscarinic antagonist",
        "stem": "A patient with urgency incontinence has fewer involuntary contractions after treatment but develops **dry mouth, constipation and blurred vision**.",
        "rapid": "Which bladder antimuscarinic suppresses detrusor contraction and can worsen urinary retention?",
        "why": "Muscarinic blockade relaxes the detrusor and also decreases secretions and intestinal motility.",
        "pearl": "Excessive suppression of bladder contraction can increase residual urine."
      },
      {
        "id": "mirabegron",
        "drug": "Mirabegron",
        "target": "Beta-3 agonist",
        "stem": "A patient with overactive bladder switches therapy because of dry mouth. The new drug **relaxes the detrusor during filling through adrenergic signaling** and raises BP.",
        "rapid": "Which beta-3 agonist treats overactive bladder and warrants blood pressure monitoring?",
        "why": "Beta-3 activation relaxes bladder smooth muscle during storage and increases capacity.",
        "pearl": "Avoid its use in severe uncontrolled hypertension."
      },
      {
        "id": "nitrofurantoin",
        "drug": "Nitrofurantoin",
        "target": "Urinary antibacterial",
        "stem": "A patient with uncomplicated cystitis receives a drug that **bacterial enzymes reduce to reactive intermediates**. Its low tissue concentrations make it unsuitable for pyelonephritis.",
        "rapid": "Which lower UTI drug can cause pulmonary toxicity during prolonged use and does not treat renal parenchymal infection?",
        "why": "Bacterial nitroreductases generate reactive compounds that damage multiple bacterial targets in urine.",
        "pearl": "Reduced renal function can limit delivery of active drug into urine."
      },
      {
        "id": "tmp_smx",
        "drug": "TMP-SMX",
        "target": "Sequential folate inhibitors",
        "stem": "A culture-directed cystitis regimen **blocks two consecutive folate synthesis steps**. Potassium rises and creatinine increases slightly without a change in measured GFR.",
        "rapid": "Which cystitis treatment can raise creatinine by blocking secretion and increase potassium like amiloride?",
        "why": "Trimethoprim reduces creatinine secretion and blocks distal sodium channels, impairing potassium secretion.",
        "pearl": "Sulfamethoxazole inhibits dihydropteroate synthase while trimethoprim inhibits dihydrofolate reductase."
      }
    ]
  },
  {
    "id": "stone",
    "name": "Stones & renal endocrine therapy",
    "pages": "607–608, 617, 622",
    "rows": [
      {
        "id": "potassium_citrate",
        "drug": "Potassium citrate",
        "target": "Urinary alkalinizer",
        "stem": "A patient with recurrent uric acid stones receives an oral salt. **Urine pH and urinary citrate both increase** without inhibition of purine breakdown.",
        "rapid": "Which potassium salt raises urine pH and complexes urinary calcium to reduce free calcium available for crystals?",
        "why": "Metabolism of citrate supplies alkali and urinary citrate binds calcium, limiting crystallization.",
        "pearl": "A higher urine pH increases uric acid solubility."
      },
      {
        "id": "allopurinol",
        "drug": "Allopurinol",
        "target": "Xanthine oxidase inhibitor",
        "stem": "A patient with recurrent stones and persistent hyperuricosuria receives a purine analogue. Its active metabolite **reduces conversion of xanthine to uric acid**.",
        "rapid": "Which drug lowers urinary uric acid production through oxypurinol and interacts with azathioprine?",
        "why": "Inhibiting xanthine oxidase decreases uric acid synthesis and slows degradation of active thiopurine metabolites.",
        "pearl": "The interaction can cause severe marrow toxicity without appropriate thiopurine dose adjustment."
      },
      {
        "id": "calcitriol",
        "drug": "Calcitriol",
        "target": "Active vitamin D",
        "stem": "A patient with advanced CKD has severe progressive secondary hyperparathyroidism. Therapy **bypasses renal 1-alpha hydroxylation** and increases intestinal calcium uptake.",
        "rapid": "Which active vitamin D preparation suppresses PTH without requiring activation in the proximal tubule?",
        "why": "The active hormone directly engages vitamin D receptors despite loss of renal activation capacity.",
        "pearl": "Excess therapy can raise both serum calcium and phosphate."
      },
      {
        "id": "epoetin_alfa",
        "drug": "Epoetin alfa",
        "target": "Recombinant erythropoietin",
        "stem": "A dialysis patient remains anemic despite adequate iron. An injected protein **stimulates erythroid progenitors** and the reticulocyte count rises.",
        "rapid": "Which recombinant replacement for a renal interstitial cell hormone treats CKD anemia and may raise blood pressure?",
        "why": "Erythropoietin receptor stimulation supports survival and maturation of erythroid precursors.",
        "pearl": "Excessive hemoglobin targets increase thrombotic risk."
      }
    ]
  }
];
