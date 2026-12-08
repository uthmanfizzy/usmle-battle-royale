'use strict';

// Inner Circle · Challenge · Nephrology · Glomerular & Interstitial (notes pp. 40-44).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "nephritic-vs-edema", topic: "Glomerulonephritis", page: 42, kind: "diagnosis",
    stem: "A 61-year-old man with type 2 diabetes and hypertension has had 10 days of swelling of his legs and face, with dyspnea on exertion and two nights of orthopnea. He has noticed 'tea-colored' urine. He had a skin infection on his shin treated 3 weeks ago. He drinks 2 beers a day. On examination there is pitting edema to the knees, periorbital puffiness and bibasilar crackles. He has no ascites or spider angiomas.\nBlood pressure: 172/104 mm Hg.\nCreatinine: 2.4 mg/dL (1.0 six months ago). Albumin: 3.4 g/dL.\nUrinalysis: 3+ blood, 2+ protein, dysmorphic red cells and red cell casts.\nBNP: mildly high. Echocardiogram: ejection fraction 60%, no valve disease.\nC3: low.",
    options: ["Nephritic syndrome", "Decompensated heart failure", "Nephrotic syndrome from diabetic nephropathy", "Cirrhosis with hypoalbuminemia", "Calcium channel blocker edema"],
    why: [
      "Heart failure would be the cause of edema and crackles with a low ejection fraction or valve disease and a bland urine.",
      "Diabetic nephropathy is suspected when heavy proteinuria develops slowly with a bland sediment and retinopathy.",
      "Cirrhotic edema is suspected with ascites, stigmata of liver disease and a low albumin.",
      "Calcium channel blockers cause ankle edema without hematuria, hypertension or kidney injury.",
    ],
    near: 1,
    closest: "Edema, crackles, orthopnea and a raised BNP look like heart failure. But his ejection fraction is normal, and hematuria with red cell casts, hypertension, a rising creatinine and low C3 mean the fluid retention comes from the kidney: nephritic syndrome, likely post-infectious (staphylococcal or streptococcal) after his skin infection.",
    steps: [
      "Edema can come from the heart, liver, low albumin or the kidney.",
      "A normal ejection fraction and near-normal albumin make heart failure and nephrotic syndrome unlikely.",
      "Hematuria with red cell casts and dysmorphic red cells is glomerular bleeding.",
      "Hematuria with pulmonary edema and hypertension identifies nephritic syndrome.",
    ],
    reason: "The presence of hematuria and pulmonary edema distinguishes nephritic syndrome from other causes of edema such as hypoalbuminemia, cirrhosis or heart failure. Red cell casts are typical of glomerulonephritis. Low C3 after a skin infection suggests infection-related GN; the next steps are serology and cultures, then biopsy if unclear.",
    clue: "Red cell casts with edema and pulmonary congestion despite a normal ejection fraction.",
    noise: [
      "A mildly high BNP reflects volume overload from any cause, not specifically heart failure.",
      "Diabetes makes diabetic nephropathy tempting, but it does not cause red cell casts.",
      "Two beers a day is not enough to suggest cirrhosis, and he has no stigmata.",
    ],
    take: "Edema with hematuria, red cell casts and hypertension: nephritic syndrome, not heart failure.",
  },
  {
    c: "gpa-vs-goodpasture", topic: "Glomerular hematuria", page: 42, kind: "diagnosis",
    stem: "A 47-year-old man has had a blocked, crusting nose with bloody discharge for 3 months, and right ear pain with reduced hearing treated twice with antibiotics for otitis media. For 1 week he has coughed up blood and noticed dark urine. He has lost 4 kg and has joint aches. He smokes. Examination shows a saddle-shaped nasal bridge and a perforated nasal septum. Temperature is 37.9 C (100.2 F), blood pressure 146/90 mm Hg and there are scattered crackles in both lungs.\nCreatinine: 3.1 mg/dL. Hemoglobin: 10.4 g/dL.\nUrinalysis: red cells with red cell casts, 2+ protein.\nC3 and C4: normal.\nChest CT: multiple nodules, two with cavitation.",
    options: ["Granulomatosis with polyangiitis", "Goodpasture (anti-GBM) disease", "Lupus nephritis", "Post-streptococcal glomerulonephritis", "IgA nephropathy"],
    why: [
      "Anti-GBM disease is suspected when lung hemorrhage and nephritis occur without upper airway disease.",
      "Lupus nephritis is suspected with low complement, ANA, rash, arthritis and serositis.",
      "Post-streptococcal GN is suspected weeks after a throat or skin infection, with low C3 and no lung disease.",
      "IgA nephropathy causes hematuria days after a respiratory infection, without lung nodules.",
    ],
    near: 1,
    closest: "Hemoptysis with glomerulonephritis is the classic Goodpasture picture, and he is a smoker. But Goodpasture disease spares the upper airway. Chronic sinus disease with a saddle nose, otitis media and cavitating lung nodules point to granulomatosis with polyangiitis (c-ANCA).",
    steps: [
      "Pulmonary-renal syndrome: hemoptysis plus nephritis with red cell casts.",
      "Normal complement points to antibody-mediated or pauci-immune disease, not immune complexes.",
      "Upper airway involvement (sinusitis, otitis media, nasal destruction) separates GPA from anti-GBM disease.",
      "Cavitating nodules support GPA; confirm with ANCA and biopsy.",
    ],
    reason: "Both Goodpasture disease and granulomatosis with polyangiitis cause hemoptysis and hematuria. GPA also involves the upper airway: sinusitis, otitis media and nasal destruction. With normal complement, this is pauci-immune GN, and ANCA testing and biopsy confirm it.",
    clue: "Sinus disease, otitis media and a saddle nose with pulmonary-renal syndrome.",
    noise: [
      "Smoking increases the risk of lung hemorrhage in anti-GBM disease, which makes it a tempting but misleading clue.",
      "Joint aches occur in many vasculitides and do not separate them.",
      "Anemia reflects bleeding and inflammation.",
    ],
    take: "Hemoptysis + hematuria: with sinusitis or otitis = GPA (ANCA); without = Goodpasture (anti-GBM).",
  },
  {
    c: "iga-prognosis", topic: "IgA nephropathy", page: 42, kind: "prognosis",
    stem: "A 29-year-old man had biopsy-proven IgA nephropathy diagnosed 2 years ago after two episodes of visible hematuria following colds. He comes for review. He has had no further visible hematuria, but his home blood pressure readings have crept up. He takes no medication and feels well. His older brother has IgA nephropathy with normal kidney function. He wants to know whether his disease is likely to progress.\nBlood pressure: 148/94 mm Hg (on three visits).\nCreatinine: 1.5 mg/dL (1.0 at diagnosis).\nUrine protein: 1.6 g/day (0.3 at diagnosis).\nUrinalysis: 10-20 dysmorphic red cells per high-power field.\nC3 and C4: normal.",
    options: ["Higher risk of progressing to ESRD", "Excellent prognosis because his visible hematuria stopped", "Benign course like his brother's", "Rapid remission is expected", "Prognosis depends mainly on how often he has visible hematuria"],
    why: [
      "Stopping visible hematuria would be reassuring if proteinuria, blood pressure and creatinine stayed normal; here they have not.",
      "A family history would matter only if the course were inherited; each patient's own risk factors predict it.",
      "Remission would be expected with resolving proteinuria and stable function, the opposite of his findings.",
      "Visible hematuria is typical of the disease and helps in diagnosis, but it does not predict kidney failure.",
    ],
    near: 1,
    closest: "Many patients with IgA nephropathy do well and the disease often self-resolves, and his visible hematuria has stopped. But the markers of progression are a rising creatinine, hypertension and persistent proteinuria, and he now has all three; he is at risk of slow progression to ESRD.",
    steps: [
      "IgA nephropathy often follows a benign or self-resolving course.",
      "Some patients slowly progress to ESRD over more than 10 years.",
      "Risk factors: high creatinine, high blood pressure and persistent proteinuria.",
      "He has all three, so his risk of progression is higher; treat blood pressure and proteinuria with an ACE inhibitor or ARB.",
    ],
    reason: "IgA nephropathy often self-resolves, but some patients slowly progress to end-stage kidney disease over more than 10 years. The risk factors are a raised creatinine, high blood pressure and persistent proteinuria. Episodes of visible hematuria themselves are not a marker of a poor outlook.",
    clue: "Rising creatinine, hypertension and proteinuria of 1.6 g/day.",
    noise: [
      "His brother's mild disease does not predict his own course.",
      "Normal complement is expected in IgA nephropathy.",
      "Persistent microscopic hematuria is common and is not the main prognostic marker.",
    ],
    take: "IgA nephropathy: worse prognosis with high creatinine, hypertension and persistent proteinuria.",
  },
  {
    c: "nephrotic-pe", topic: "Membranous nephropathy", page: 40, kind: "complication",
    stem: "A 44-year-old woman with systemic lupus erythematosus was diagnosed 2 months ago with class V (membranous) lupus nephritis, with 8 g/day of proteinuria. She was started on mycophenolate, prednisone and an ACE inhibitor. Today she has sudden pleuritic chest pain and breathlessness. She also noticed left flank discomfort and pink urine 3 days ago. She is not anticoagulated. Her legs are symmetrically swollen.\nPulse: 118/min. Blood pressure: 118/76 mm Hg. Oxygen saturation: 89% on room air.\nAlbumin: 1.8 g/dL. Creatinine: 1.4 mg/dL (1.0 last month).\nAnti-dsDNA: positive. C3: low.\nECG: sinus tachycardia.\nCT pulmonary angiogram: filling defects in both lower lobe arteries; left renal vein thrombus.",
    options: ["Embolism from a renal vein clot", "Lupus pleuritis", "Pneumonia from immunosuppression", "Pericarditis", "Pulmonary edema from nephrotic syndrome"],
    why: [
      "Lupus pleuritis causes pleuritic pain and effusions but would not produce filling defects in the pulmonary arteries.",
      "Pneumonia is suspected with fever, cough and consolidation; she has emboli on CT.",
      "Pericarditis gives positional pain, a rub and diffuse ST elevation.",
      "Fluid overload would cause crackles and interstitial edema, not filling defects.",
    ],
    near: 1,
    closest: "Pleuritic pain in active lupus suggests lupus pleuritis. But CT shows pulmonary emboli and a renal vein clot. Membranous nephropathy with albumin under 2 g/dL makes her hypercoagulable, lupus adds to it, and the flank pain with hematuria 3 days ago was the renal vein thrombosis that embolized.",
    steps: [
      "Membranous nephropathy is the nephrotic syndrome most associated with renal vein thrombosis.",
      "SLE patients with membranous nephropathy are even more hypercoagulable.",
      "Flank pain and hematuria days earlier were acute renal vein thrombosis.",
      "Chronic or embolizing renal vein thrombus causes pulmonary embolism; anticoagulate.",
    ],
    reason: "Nephrotic syndrome, and membranous nephropathy in particular, causes hypercoagulability through urinary loss of anticoagulant proteins. SLE with membranous nephropathy makes patients even more hypercoagulable. Renal vein thrombosis can present acutely with flank pain and hematuria, or embolize to the lungs. The CT confirms both, and she needs anticoagulation.",
    clue: "Renal vein thrombus plus pulmonary artery filling defects in membranous lupus nephritis.",
    noise: [
      "Positive anti-dsDNA and low C3 show active lupus but do not explain the emboli.",
      "Symmetric leg edema is from nephrotic syndrome, not deep vein thrombosis.",
      "Immunosuppression raises infection risk, but she has no fever or consolidation.",
    ],
    take: "Membranous nephropathy (including lupus class V): renal vein thrombosis and pulmonary embolism.",
  },
];
