/**
 * HY Diseases · Cardiology — valves, murmurs and the infections and immune
 * reactions that damage them: the six classic murmurs, infective
 * endocarditis by organism and setting, sterile vegetations and rheumatic
 * fever. Case format: see hyd/immuno/immunoCases.js. Original wording.
 */
export default [
  // ── Murmurs ───────────────────────────────────────────────────────────
  {
    id: 'cv_as', name: 'Aortic stenosis', chapter: 'cv-valve', tag: 'Crescendo-decrescendo ejection murmur',
    s: 'A 78-year-old man has **fainted twice while climbing stairs** and gets chest tightness on exertion. There is a **crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids**, a **soft S2**, and **weak carotid pulses that rise slowly**.',
    w: {
      'fainted twice while climbing stairs': 'A fixed narrow valve cannot raise output when the muscles dilate their vessels, so brain perfusion falls.',
      'crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids': 'Turbulent ejection through the narrowed valve rises and falls with LV ejection and travels up the carotids.',
      'soft S2': 'Calcified, stiff leaflets barely move, so A2 becomes quiet.',
      'weak carotid pulses that rise slowly': 'Pulsus parvus et tardus: the obstruction lets the pulse rise only slowly and to a low peak.',
    },
    x: 'Aortic stenosis in older adults (over 60) is usually from age-related calcification; a bicuspid valve calcifies earlier (about 50 to 60). It gives a crescendo-decrescendo ejection murmur at the base radiating to the carotids, a soft S2, an ejection click and pulsus parvus et tardus. LV pressure exceeds aortic pressure in systole, and the LV hypertrophies. Symptoms are Syncope, Angina and Dyspnoea on exertion (SAD). It also causes paradoxical splitting of S2.',
    hy: ['Aortic stenosis: ejection murmur radiating to the carotids, pulsus parvus et tardus, and syncope, angina and dyspnoea (SAD).'],
    lookalikes: {
      cv_hcm: 'HCM also gives a systolic ejection murmur and exertional syncope, but its murmur gets LOUDER with Valsalva and softer with squatting.',
      cv_ar: 'Aortic regurgitation gives an early diastolic blowing murmur and a wide pulse pressure.',
      cv_mr_chronic: 'Mitral regurgitation is holosystolic at the apex and radiates to the axilla.',
    },
    vs: 'cv_hcm',
  },
  {
    id: 'cv_ar', name: 'Aortic regurgitation', chapter: 'cv-valve', tag: 'Early diastolic decrescendo murmur',
    s: 'A 45-year-old man who was born with a **two-leaflet aortic valve** has an **early diastolic, high-pitched blowing murmur at the left sternal border**. BP is **160/45**. His **head bobs with each heartbeat**, and there is a **booming pistol-shot sound over the femoral artery**.',
    w: {
      'two-leaflet aortic valve': 'A bicuspid valve is a leading cause (BEAR: Bicuspid valve, Endocarditis, Aortic root dilation, Rheumatic fever).',
      'early diastolic, high-pitched blowing murmur at the left sternal border': 'Blood leaks back from the aorta into the LV as soon as the valve should close.',
      '160/45': 'A large stroke volume raises systolic pressure, and the backward leak drops diastolic pressure: a wide pulse pressure.',
      'head bobs with each heartbeat': 'Each forceful, large stroke volume jolts the head (a hyperdynamic circulation).',
      'booming pistol-shot sound over the femoral artery': 'The sharp rise and collapse of the pulse is heard over large arteries.',
    },
    x: 'Aortic regurgitation gives an early diastolic, decrescendo, high-pitched blowing murmur, heard at the base when the aortic root is dilated or at the left sternal border when the valve is diseased. Causes include bicuspid valve, endocarditis, aortic root dilation and rheumatic fever. The pulse pressure is wide, with hyperdynamic pulses, head bobbing, pistol-shot femoral pulses and pulsing nail beds. Chronic AR can progress to left heart failure.',
    hy: ['Aortic regurgitation (BEAR causes): early diastolic decrescendo murmur, wide pulse pressure, head bobbing, pistol-shot femorals.'],
    lookalikes: {
      cv_ms: 'Mitral stenosis is also diastolic but is a low rumble after an opening snap, at the apex.',
      cv_as: 'Aortic stenosis is a systolic ejection murmur with a narrow pulse pressure.',
      cv_pda: 'A PDA is continuous through systole and diastole and also widens the pulse pressure.',
    },
    vs: 'cv_ms',
  },
  {
    id: 'cv_ms', name: 'Mitral stenosis', chapter: 'cv-valve', tag: 'Opening snap and diastolic rumble',
    s: 'A 38-year-old woman who **grew up in a low-income country and had joint pains and fever as a child** has breathlessness, **hoarseness** and **coughing up blood**. There is a **sharp snap after S2 followed by a low rumbling mid-diastolic murmur at the apex**. She is in atrial fibrillation.',
    w: {
      'grew up in a low-income country and had joint pains and fever as a child': 'Rheumatic fever is the main cause; stenosis is a late and highly specific consequence.',
      'hoarseness': 'A huge left atrium compresses the left recurrent laryngeal nerve (Ortner syndrome).',
      'coughing up blood': 'High left atrial pressure backs up into the pulmonary veins, which can rupture.',
      'sharp snap after S2 followed by a low rumbling mid-diastolic murmur at the apex': 'Fused leaflet tips open fast and stop abruptly (the opening snap), then blood rumbles through the narrow orifice.',
    },
    x: 'Mitral stenosis is a late, highly specific sequel of rheumatic fever. An opening snap follows S2, then a delayed rumbling mid-to-late diastolic murmur; the shorter the S2-to-snap interval, the more severe the stenosis. LA pressure greatly exceeds LV pressure in diastole. Chronic MS causes LA dilation, pulmonary congestion, atrial fibrillation, Ortner syndrome, haemoptysis and right heart failure.',
    hy: ['Mitral stenosis: opening snap then diastolic rumble (shorter S2-to-snap interval = worse), from rheumatic fever; causes LA dilation and AF.'],
    lookalikes: {
      cv_myxoma: 'A left atrial myxoma can mimic it with an early diastolic tumour plop, plus fever, weight loss and positional fainting.',
      cv_ar: 'Aortic regurgitation is an early diastolic blowing murmur with a wide pulse pressure.',
      cv_mr_chronic: 'Mitral regurgitation is holosystolic, radiating to the axilla.',
    },
    vs: 'cv_myxoma',
  },
  {
    id: 'cv_mr_chronic', name: 'Mitral regurgitation', chapter: 'cv-valve', tag: 'Holosystolic blowing murmur to the axilla',
    s: 'A 70-year-old man with **a dilated left ventricle from old infarcts** has a **high-pitched, blowing holosystolic murmur at the apex that radiates to the left axilla**. There is an **S3**. The murmur gets **louder when he squeezes his hands hard**.',
    w: {
      'a dilated left ventricle from old infarcts': 'LV dilation and ischaemic papillary muscles pull the leaflets apart.',
      'high-pitched, blowing holosystolic murmur at the apex that radiates to the left axilla': 'Blood leaks from the LV into the LA throughout systole.',
      'S3': 'The LA returns extra volume to the LV in early diastole, causing rapid filling.',
      'louder when he squeezes his hands hard': 'Hand grip raises afterload, pushing more blood backward through the leaking valve.',
    },
    x: 'Mitral regurgitation gives a holosystolic, high-pitched blowing murmur loudest at the apex and radiating to the axilla. It is often due to ischaemic heart disease (after MI), mitral valve prolapse, LV dilation, rheumatic fever or endocarditis. Increasing afterload (hand grip) or venous return (squatting) makes it louder.',
    hy: ['Mitral regurgitation: holosystolic blowing murmur at the apex to the axilla, louder with hand grip; often ischaemic or from MVP.'],
    lookalikes: {
      cv_mvp: 'MVP gives a mid-systolic click followed by a late systolic murmur.',
      cv_tr: 'Tricuspid regurgitation is loudest at the lower left sternal border and increases with inspiration.',
      cv_vsd: 'A VSD is also holosystolic but harsh, at the lower left sternal border, without axillary radiation.',
    },
    vs: 'cv_tr',
  },
  {
    id: 'cv_mvp', name: 'Mitral valve prolapse', chapter: 'cv-valve', tag: 'Mid-systolic click, late murmur',
    s: 'A tall, thin 25-year-old woman with **hypermobile joints and long fingers** has a **mid-systolic click followed by a late systolic crescendo murmur at the apex**. When she **stands up from squatting, the click moves earlier in systole**.',
    w: {
      'hypermobile joints and long fingers': 'Connective tissue disease (Marfan, Ehlers-Danlos) causes myxomatous degeneration of the leaflets.',
      'mid-systolic click followed by a late systolic crescendo murmur at the apex': 'The click is the sudden tensing of the chordae as the floppy leaflet prolapses into the LA; leakage follows.',
      'stands up from squatting, the click moves earlier in systole': 'Standing lowers LV volume, so the leaflets prolapse sooner.',
    },
    x: 'Mitral valve prolapse gives a late crescendo murmur after a midsystolic click, best heard at the apex and loudest just before S2. The click is from sudden tensing of the chordae as the leaflets prolapse into the LA. Causes include myxomatous degeneration (primary or with connective tissue disease), rheumatic fever and chordae rupture. It is usually benign but predisposes to endocarditis. Lowering LV volume (standing, Valsalva) makes the click come earlier.',
    hy: ['MVP: mid-systolic click then a late murmur; standing or Valsalva moves the click earlier, squatting moves it later.'],
    lookalikes: {
      cv_mr_chronic: 'Ordinary MR is holosystolic with no click.',
      cv_hcm: 'HCM also gets louder on standing, but it is an ejection murmur at the left sternal border with no click.',
      cv_as: 'Aortic stenosis is an ejection murmur at the right upper sternal border with an early ejection click.',
    },
    vs: 'cv_hcm',
  },
  {
    id: 'cv_tr', name: 'Tricuspid regurgitation', chapter: 'cv-valve', tag: 'Holosystolic, louder on inspiration',
    s: 'A 74-year-old woman had a **permanent pacemaker lead placed across a right-sided valve** 3 years ago. She has a **holosystolic murmur at the lower left sternal border that gets louder when she breathes in**, a **pulsatile liver**, and her neck veins show **large waves with no x descent**.',
    w: {
      'permanent pacemaker lead placed across a right-sided valve': 'A lead through the tricuspid valve can stop the leaflets closing.',
      'holosystolic murmur at the lower left sternal border that gets louder when she breathes in': 'Inspiration increases venous return to the right heart, so right-sided murmurs grow.',
      'pulsatile liver': 'Blood pushed back through the leaking valve reaches the hepatic veins each beat.',
      'large waves with no x descent': 'Regurgitant flow fills the RA during systole, so the x descent disappears and a large v (cv) wave forms.',
    },
    x: 'Tricuspid regurgitation gives a holosystolic, high-pitched blowing murmur loudest at the tricuspid area that increases with inspiration. It is often due to RV dilation and may follow permanent pacemaker placement; infective endocarditis is another cause. The JVP shows an absent x descent with a prominent cv wave.',
    hy: ['Tricuspid regurgitation: holosystolic murmur at the lower left sternal border that increases on inspiration; JVP loses its x descent.'],
    lookalikes: {
      cv_mr_chronic: 'Mitral regurgitation is loudest at the apex, radiates to the axilla and does not grow on inspiration.',
      cv_vsd: 'A VSD is a harsh holosystolic murmur present from early life.',
      cv_ebstein: 'Ebstein anomaly causes TR from birth because of downward-displaced leaflets.',
    },
    vs: 'cv_mr_chronic',
  },

  // ── Endocarditis and rheumatic fever ──────────────────────────────────
  {
    id: 'cv_ie_acute', name: 'Acute infective endocarditis (S aureus)', chapter: 'cv-endo', tag: 'Large destructive vegetations on normal valves',
    s: 'A 55-year-old man with a **previously normal heart** had a **boil on his arm a week ago**. Now he has **fever of 40 C, rigors and a new loud murmur over 3 days**. Echo shows a **large vegetation destroying the mitral valve**, and he has **painless red flat spots on his soles**.',
    w: {
      'previously normal heart': 'A highly virulent organism can infect normal valves.',
      'boil on his arm a week ago': 'A skin infection seeded the bloodstream with a gram-positive coccus in clusters.',
      'fever of 40 C, rigors and a new loud murmur over 3 days': 'Rapid onset reflects a high-virulence organism destroying the valve quickly.',
      'large vegetation destroying the mitral valve': 'The mitral valve is the most common site; large destructive vegetations cause regurgitation.',
      'painless red flat spots on his soles': 'Janeway lesions are septic microemboli, a vascular phenomenon.',
    },
    x: 'Acute infective endocarditis is classically caused by S aureus, a high-virulence organism that forms large destructive vegetations on previously normal valves and progresses rapidly. Fever is the most common sign, with a new murmur. Vascular phenomena include septic emboli, petechiae, splinter haemorrhages and Janeway lesions; immunologic phenomena include Osler nodes, Roth spots and glomerulonephritis. Diagnosis needs multiple blood cultures and echocardiography.',
    hy: ['Acute endocarditis: S aureus, rapid onset, large destructive vegetations on normal valves; Janeway lesions are painless septic emboli.'],
    lookalikes: {
      cv_ie_subacute: 'Subacute endocarditis by viridans streptococci develops over weeks on an already abnormal valve, often after dental work.',
      cv_ie_ivdu: 'Endocarditis in injection drug use classically affects the tricuspid valve with septic lung emboli.',
      cv_rheumatic_fever: 'Rheumatic fever is an immune reaction after strep throat, with sterile valve inflammation, not bacteraemia.',
    },
    vs: 'cv_ie_subacute',
  },
  {
    id: 'cv_ie_subacute', name: 'Subacute infective endocarditis (viridans streptococci)', chapter: 'cv-endo', tag: 'Small vegetations on abnormal valves',
    s: 'A 48-year-old woman with **mitral valve prolapse** had **a tooth extracted 6 weeks ago**. She has **low-grade fevers, night sweats and weight loss** for a month. Exam shows **painful red nodules on her finger pads**, **retinal haemorrhages with pale centres** and splinter haemorrhages.',
    w: {
      'mitral valve prolapse': 'Low-virulence organisms settle on congenitally abnormal or diseased valves.',
      'a tooth extracted 6 weeks ago': 'Dental procedures release mouth streptococci into the blood.',
      'low-grade fevers, night sweats and weight loss': 'Low virulence means a gradual, smouldering course over weeks.',
      'painful red nodules on her finger pads': 'Osler nodes are painful (Ouchy) immune complex deposits.',
      'retinal haemorrhages with pale centres': 'Roth spots are another immunologic phenomenon of endocarditis.',
    },
    x: 'Subacute infective endocarditis is classically caused by viridans streptococci, which have low virulence. They form small vegetations on congenitally abnormal or previously damaged valves, often after dental procedures, and the onset is gradual. Immunologic phenomena are prominent: Osler nodes, Roth spots and immune complex glomerulonephritis.',
    hy: ['Subacute endocarditis: viridans strep after dental work, on abnormal valves, gradual onset; Osler nodes hurt, Janeway lesions do not.'],
    lookalikes: {
      cv_ie_acute: 'Acute endocarditis by S aureus is rapid and destroys normal valves within days.',
      cv_ie_gallolyticus: 'S gallolyticus endocarditis points to colon cancer rather than dental work.',
      cv_libman_sacks: 'Libman-Sacks vegetations are sterile, in a patient with lupus, with negative cultures.',
    },
    vs: 'cv_ie_acute',
  },
  {
    id: 'cv_ie_ivdu', name: 'Right-sided endocarditis in injection drug use', chapter: 'cv-endo', tag: 'Tricuspid valve, septic lung emboli',
    s: 'A 29-year-old man with **track marks on both arms** has fever and pleuritic chest pain. There is a **holosystolic murmur at the lower left sternal border that increases with inspiration**. CT chest shows **multiple round lung nodules, some with cavities**. Blood cultures grow **gram-positive cocci in clusters**.',
    w: {
      'track marks on both arms': 'Injecting introduces skin flora directly into the venous blood that reaches the right heart first.',
      'holosystolic murmur at the lower left sternal border that increases with inspiration': 'A vegetation on the tricuspid valve makes it leak; right-sided murmurs grow on inspiration.',
      'multiple round lung nodules, some with cavities': 'Right-sided vegetations embolise to the lungs, not to the systemic circulation.',
      'gram-positive cocci in clusters': 'S aureus is the most common organism; Pseudomonas and Candida are other causes in this group.',
    },
    x: 'Injection drug use is associated with tricuspid valve endocarditis (do not tri drugs), most often from S aureus, with Pseudomonas and Candida as other organisms. Right-sided vegetations cause tricuspid regurgitation and septic pulmonary emboli rather than systemic emboli.',
    hy: ['Injection drug use favours tricuspid endocarditis (S aureus, Pseudomonas, Candida) with septic pulmonary emboli.'],
    lookalikes: {
      cv_ie_acute: 'Left-sided S aureus endocarditis sends emboli to the systemic circulation (brain, kidneys, skin).',
      cv_ie_prosthetic: 'Prosthetic valve endocarditis is classically S epidermidis.',
      cv_tr: 'TR from RV dilation or a pacemaker lead has no fever or septic emboli.',
    },
    vs: 'cv_ie_acute',
  },
  {
    id: 'cv_ie_prosthetic', name: 'Prosthetic valve endocarditis (S epidermidis)', chapter: 'cv-endo', tag: 'Biofilm on a foreign valve',
    s: 'Four months after a **mechanical aortic valve replacement**, a 67-year-old man has low-grade fevers. Blood cultures grow **gram-positive cocci in clusters that are coagulase negative and novobiocin sensitive**. Echo shows a **ring abscess around the sewing ring**.',
    w: {
      'mechanical aortic valve replacement': 'Artificial valves give organisms a foreign surface to colonise.',
      'gram-positive cocci in clusters that are coagulase negative and novobiocin sensitive': 'These are the lab features of S epidermidis, part of normal skin flora.',
      'ring abscess around the sewing ring': 'The organism makes biofilm on the prosthetic material and invades the tissue around it.',
    },
    x: 'Prosthetic valves are classically infected by S epidermidis, a coagulase-negative staphylococcus from skin flora that forms biofilms on foreign material. Other common associations: GI or GU procedures with Enterococcus, colon cancer with S gallolyticus, culture-negative cases with Coxiella, Bartonella or the HACEK group.',
    hy: ['Prosthetic valve endocarditis is classically S epidermidis, which forms biofilm on foreign material.'],
    lookalikes: {
      cv_ie_acute: 'S aureus is coagulase positive and attacks native valves after skin infections.',
      cv_ie_subacute: 'Viridans strep are chains, not clusters, and follow dental work.',
      cv_ie_gallolyticus: 'S gallolyticus is a group D strep linked to colon cancer.',
    },
    vs: 'cv_ie_acute',
  },
  {
    id: 'cv_ie_gallolyticus', name: 'S gallolyticus endocarditis', chapter: 'cv-endo', tag: 'Look for colon cancer',
    s: 'A 71-year-old man has weeks of fever and a new aortic murmur. Blood cultures grow **group D gram-positive cocci in chains that grow in bile but not in 6.5% salt**. He also has **iron deficiency anaemia and a change in bowel habit**.',
    w: {
      'group D gram-positive cocci in chains that grow in bile but not in 6.5% salt': 'Group D streptococci that grow in bile but not in 6.5% NaCl are S gallolyticus (bovis), not Enterococcus.',
      'iron deficiency anaemia and a change in bowel habit': 'This organism enters the blood through a colonic tumour, so colon cancer must be looked for.',
    },
    x: 'S gallolyticus (formerly S bovis) endocarditis is strongly associated with colorectal cancer; colonoscopy is needed. Other associations of endocarditis organisms: prosthetic valves with S epidermidis, GI or GU procedures with Enterococcus, dental procedures with viridans streptococci, and culture-negative cases with Coxiella, Bartonella or HACEK organisms.',
    hy: ['S gallolyticus (bovis) endocarditis means looking for colon cancer.'],
    lookalikes: {
      cv_ie_subacute: 'Viridans strep endocarditis follows dental procedures and is not group D.',
      cv_ie_prosthetic: 'S epidermidis grows in clusters and infects prosthetic valves.',
      cv_nbte: 'Marantic endocarditis in cancer has sterile vegetations and negative cultures.',
    },
    vs: 'cv_nbte',
  },
  {
    id: 'cv_nbte', name: 'Nonbacterial thrombotic endocarditis', chapter: 'cv-endo', tag: 'Marantic endocarditis of advanced cancer',
    s: 'A 63-year-old woman with **metastatic pancreatic adenocarcinoma** has a sudden stroke. She has **no fever and repeated blood cultures are negative**. Echo shows **small vegetations on the mitral valve** made of **platelet-rich sterile thrombus that breaks off easily**.',
    w: {
      'metastatic pancreatic adenocarcinoma': 'Mucin-secreting cancers create a hypercoagulable state that seeds clots on valves.',
      'no fever and repeated blood cultures are negative': 'The vegetations contain no organisms, so there is no infection to find.',
      'small vegetations on the mitral valve': 'These sterile clots form on the left-sided valves, usually mitral or aortic.',
      'platelet-rich sterile thrombus that breaks off easily': 'Loose clot embolises, so the first sign is often an embolic event.',
    },
    x: 'Nonbacterial thrombotic (marantic) endocarditis is rare and noninfective. Sterile, platelet-rich thrombi form on the mitral or aortic valve and dislodge easily, so it is usually silent until embolism occurs. It is associated with the hypercoagulable state of advanced malignancy, especially pancreatic adenocarcinoma, and with SLE (where it is called Libman-Sacks endocarditis).',
    hy: ['Marantic (nonbacterial thrombotic) endocarditis: sterile platelet-rich vegetations in advanced cancer, especially pancreatic, that embolise.'],
    lookalikes: {
      cv_libman_sacks: 'Libman-Sacks is the same sterile process in a patient with lupus.',
      cv_ie_subacute: 'Subacute endocarditis has fever and positive blood cultures.',
      cv_myxoma: 'A myxoma is a tumour in the left atrium, not a vegetation on the valve.',
    },
    vs: 'cv_libman_sacks',
  },
  {
    id: 'cv_libman_sacks', name: 'Libman-Sacks endocarditis', chapter: 'cv-endo', tag: 'Sterile vegetations in SLE',
    s: 'A 32-year-old woman with a **malar rash, joint pain and positive anti-dsDNA** has a new mitral regurgitation murmur. She is afebrile and **blood cultures are negative**. Echo shows **small vegetations on both sides of the mitral leaflets**.',
    w: {
      'malar rash, joint pain and positive anti-dsDNA': 'These are features of systemic lupus erythematosus.',
      'blood cultures are negative': 'The vegetations are sterile, made of fibrin and immune complexes rather than bacteria.',
      'small vegetations on both sides of the mitral leaflets': 'Vegetations can sit on both surfaces of the valve and cause regurgitation.',
    },
    x: 'Libman-Sacks endocarditis is nonbacterial thrombotic endocarditis in SLE. Small sterile vegetations, often on both sides of the mitral valve, can cause regurgitation and emboli. It is linked to the hypercoagulable state of lupus, including antiphospholipid antibodies.',
    hy: ['Libman-Sacks endocarditis: sterile vegetations in SLE, usually on the mitral valve, culture negative.'],
    lookalikes: {
      cv_nbte: 'Marantic endocarditis is the same sterile process in advanced cancer.',
      cv_rheumatic_fever: 'Rheumatic fever follows strep throat with migratory arthritis and raised ASO titres.',
      cv_ie_subacute: 'Subacute infective endocarditis has fever and positive cultures.',
    },
    vs: 'cv_nbte',
  },
  {
    id: 'cv_rheumatic_fever', name: 'Acute rheumatic fever', chapter: 'cv-endo', tag: 'Type II hypersensitivity after group A strep throat',
    s: 'Three weeks after an untreated sore throat, a 9-year-old girl has **painful swelling moving from knee to ankle to wrist**, a **pink rash with ring-like edges on her trunk** and **firm painless lumps over her elbows**. There is a new apical holosystolic murmur and her **anti-streptolysin O titre is high**.',
    w: {
      'painful swelling moving from knee to ankle to wrist': 'Migratory polyarthritis of large joints is the most common major criterion.',
      'pink rash with ring-like edges on her trunk': 'Erythema marginatum is an evanescent rash with a ring margin.',
      'firm painless lumps over her elbows': 'Subcutaneous nodules over extensor surfaces are another major criterion.',
      'anti-streptolysin O titre is high': 'Antibodies show a recent group A strep infection.',
    },
    x: 'Rheumatic fever is a nonsuppurative consequence of group A beta-haemolytic streptococcal pharyngitis. It is a type II hypersensitivity: antibodies to M protein cross-react with self antigens such as myosin (molecular mimicry). Major criteria (JNES): Joints (migratory polyarthritis), pancarditis, Nodules, Erythema marginatum and Sydenham chorea. Aschoff bodies and Anitschkow cells are seen. Valves affected: mitral > aortic >> tricuspid, with early regurgitation and late stenosis. Penicillin treats and prevents it.',
    hy: ['Rheumatic fever: anti-M protein antibodies cross-react with myosin (type II); major criteria JNES; mitral regurgitation early, stenosis late.'],
    lookalikes: {
      cv_ie_subacute: 'Infective endocarditis is a bacterial infection of the valve with positive blood cultures.',
      cv_libman_sacks: 'Libman-Sacks endocarditis occurs in lupus with a malar rash and anti-dsDNA.',
      cv_myocarditis: 'Viral myocarditis follows a viral illness, without migratory arthritis or ASO titres.',
    },
    vs: 'cv_ie_subacute',
  },
];
