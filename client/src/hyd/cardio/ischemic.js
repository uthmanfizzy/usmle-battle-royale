/**
 * HY Diseases · Cardiology — ischaemic heart disease: the anginas, the
 * acute coronary syndromes and STEMI territories, coronary steal, and the
 * complications of MI by day. Case format: see hyd/immuno/immunoCases.js.
 * Original wording.
 */
export default [
  // ── Angina and acute coronary syndromes ───────────────────────────────
  {
    id: 'cv_stable_angina', name: 'Stable angina', chapter: 'cv-isch', tag: 'Fixed narrowing, demand ischaemia',
    s: 'A 61-year-old man has had **pressure behind the sternum when he climbs two flights of stairs** for 6 months. It **goes away within 5 minutes of rest or a sublingual tablet**. Resting ECG and **troponin are normal**; a stress test shows **ST depression at peak exercise**.',
    w: {
      'pressure behind the sternum when he climbs two flights of stairs': 'A fixed plaque (about 70% narrowing) supplies enough at rest but not when demand rises.',
      'goes away within 5 minutes of rest or a sublingual tablet': 'Lowering demand, or lowering preload with nitroglycerin, restores the balance quickly.',
      'troponin are normal': 'The ischaemia is brief and reversible, so no myocytes die.',
      'ST depression at peak exercise': 'Subendocardial ischaemia under stress shows as ST depression.',
    },
    x: 'Stable angina is chest pain from ischaemic but not necrotic myocardium, usually because of an atherosclerotic plaque narrowing a coronary artery by about 70%. The pain comes predictably with exertion and settles with rest or nitroglycerin. Troponin is not raised; the ECG may show ST depression or T-wave inversion during an episode.',
    hy: ['Stable angina: predictable exertional pain relieved by rest or nitroglycerin, from a fixed narrowing of about 70%, with normal troponin.'],
    lookalikes: {
      cv_unstable_angina: 'Unstable angina is new, worsening or rest pain from a partly occlusive thrombus, still without troponin rise.',
      cv_vasospastic: 'Vasospastic angina comes at rest, often at night, with transient ST elevation from spasm.',
      cv_nstemi: 'NSTEMI is rest pain with a raised troponin because myocytes have died.',
    },
    vs: 'cv_unstable_angina',
  },
  {
    id: 'cv_unstable_angina', name: 'Unstable angina', chapter: 'cv-isch', tag: 'ACS without myocyte death',
    s: 'A 57-year-old woman with known exertional chest pain now has **pain while watching TV that lasts 20 minutes**, and episodes are **more frequent this week**. ECG shows **ST depression in V4 to V6**. **Troponin is normal on two samples 3 hours apart**.',
    w: {
      'pain while watching TV that lasts 20 minutes': 'Pain at rest means supply has fallen, not demand risen: a plaque has ruptured and a clot formed.',
      'more frequent this week': 'A crescendo pattern means the plaque is unstable.',
      'ST depression in V4 to V6': 'The clot only partly blocks the artery, giving subendocardial ischaemia.',
      'Troponin is normal on two samples 3 hours apart': 'Serial troponins are needed; if they stay normal, no myocytes have died.',
    },
    x: 'Unstable angina is an acute coronary syndrome: a thrombus incompletely occludes a coronary artery, causing new chest pain, rest pain or a rise in frequency or intensity. The ECG may show ST depression or T-wave inversion. Unlike NSTEMI, cardiac biomarkers are not raised. Treatment is antiplatelet therapy, anticoagulation, beta-blockers, statins and nitroglycerin for symptoms.',
    hy: ['Unstable angina is rest or crescendo pain from a partial thrombus; NSTEMI looks the same but troponin is raised.'],
    lookalikes: {
      cv_nstemi: 'NSTEMI has the same ECG picture but a rising troponin.',
      cv_stable_angina: 'Stable angina is brief, predictable and exertional.',
      cv_vasospastic: 'Vasospastic angina gives transient ST ELEVATION at rest from spasm in a smoker or cocaine user.',
    },
    vs: 'cv_nstemi',
  },
  {
    id: 'cv_vasospastic', name: 'Vasospastic angina', chapter: 'cv-isch', tag: 'Coronary spasm at rest',
    s: 'A 38-year-old woman who **smokes a pack a day and takes a triptan for migraines** wakes at **4 am with chest pain**. ECG during the pain shows **ST elevation in II, III and aVF that resolves completely within 15 minutes**. Angiography shows **smooth, normal coronary arteries**.',
    w: {
      'smokes a pack a day and takes a triptan for migraines': 'Tobacco is a major risk factor, and triptans (like cocaine and amphetamines) trigger coronary spasm.',
      '4 am with chest pain': 'Episodes come at rest, often in the early morning, not with exertion.',
      'ST elevation in II, III and aVF that resolves completely within 15 minutes': 'Spasm briefly closes the whole artery, so ischaemia is transmural but reverses.',
      'smooth, normal coronary arteries': 'There is no fixed plaque; the problem is spasm of the vessel wall.',
    },
    x: 'Vasospastic (formerly Prinzmetal or variant) angina is chest pain at rest from coronary artery spasm, with transient ischaemic ST changes. Smoking is a major risk factor; cocaine, amphetamines, alcohol and triptans trigger it. Treat with calcium channel blockers, nitrates and stopping smoking; avoid nonselective beta-blockers, which can worsen spasm.',
    hy: ['Vasospastic angina: rest pain with transient ST elevation and normal coronaries; treat with CCBs and nitrates, avoid propranolol.'],
    lookalikes: {
      cv_stemi_inferior: 'An inferior STEMI has ST elevation that persists, with a rising troponin and a blocked RCA.',
      cv_stable_angina: 'Stable angina comes with exertion and shows a fixed narrowing on angiography.',
      cv_pericarditis: 'Pericarditis gives diffuse ST elevation with sharp pain that eases on leaning forward.',
    },
    vs: 'cv_stemi_inferior',
  },
  {
    id: 'cv_nstemi', name: 'NSTEMI', chapter: 'cv-isch', tag: 'Subendocardial infarct',
    s: 'A 69-year-old diabetic man has **2 hours of rest chest pressure with sweating**. ECG shows **ST depression and T-wave inversion in the lateral leads** without ST elevation. **Troponin I is raised and rising** on the repeat sample.',
    w: {
      '2 hours of rest chest pressure with sweating': 'A ruptured plaque has caused a clot, and prolonged ischaemia lasts long enough to kill cells.',
      'ST depression and T-wave inversion in the lateral leads': 'The infarct involves only the inner (subendocardial) layer, the zone furthest from the coronary supply.',
      'Troponin I is raised and rising': 'Dying myocytes release troponin, which separates NSTEMI from unstable angina.',
    },
    x: 'NSTEMI is myocardial infarction limited to the subendocardium, the region most vulnerable to ischaemia because it is furthest from the epicardial arteries and squeezed during systole. Pain occurs at rest; the ECG shows ST depression and/or T-wave inversion; troponin is raised, so serial measurements are needed. Treat with anticoagulation, aspirin plus an ADP receptor inhibitor, beta-blockers, ACE inhibitors and statins.',
    hy: ['NSTEMI: subendocardial infarct with ST depression or T inversion and a raised troponin; STEMI is transmural with ST elevation.'],
    lookalikes: {
      cv_unstable_angina: 'Unstable angina has the same ECG but troponin stays normal.',
      cv_stemi_anterior: 'A STEMI shows ST elevation from a transmural infarct.',
      cv_stable_angina: 'Stable angina is exertional and brief with normal troponin.',
    },
    vs: 'cv_unstable_angina',
  },
  {
    id: 'cv_stemi_anterior', name: 'Anterior STEMI (LAD occlusion)', chapter: 'cv-isch', tag: 'Most commonly occluded artery',
    s: 'A 55-year-old man has **crushing chest pain spreading to his jaw and left arm**, with sweating and vomiting. ECG shows **ST elevation in V1 to V4**. Angiography shows a **clot in the artery running down the front of the interventricular groove**.',
    w: {
      'crushing chest pain spreading to his jaw and left arm': 'Visceral pain from the heart is referred to the same spinal segments that serve the jaw and arm.',
      'ST elevation in V1 to V4': 'V1 to V2 are septal and V3 to V4 apical leads: the LAD territory, with transmural injury.',
      'clot in the artery running down the front of the interventricular groove': 'The left anterior descending supplies the anterior LV wall, the apex and the front two-thirds of the septum.',
    },
    x: 'STEMI is a transmural infarct, usually from rupture of a plaque followed by an occlusive thrombus. The LAD is the most commonly occluded artery (LAD > RCA > circumflex). ST elevation in V1 to V2 is anteroseptal, V3 to V4 anteroapical and V5 to V6 anterolateral. Reperfusion, preferably by PCI, is the most important treatment.',
    hy: ['ST elevation in V1 to V4 means an anterior (LAD) infarct; the LAD is the most commonly occluded coronary artery.'],
    lookalikes: {
      cv_stemi_inferior: 'An inferior infarct shows ST elevation in II, III and aVF from an RCA occlusion.',
      cv_posterior_mi: 'A posterior infarct shows ST DEPRESSION with tall R waves in V1 to V3.',
      cv_nstemi: 'NSTEMI has no ST elevation.',
    },
    vs: 'cv_posterior_mi',
  },
  {
    id: 'cv_stemi_inferior', name: 'Inferior STEMI with right ventricular infarction', chapter: 'cv-isch', tag: 'RCA occlusion: protect preload',
    s: 'A 63-year-old man with chest pain has **ST elevation in II, III and aVF**. His **neck veins are distended but his lungs are clear**. After a **sublingual nitroglycerin tablet his BP falls from 110/70 to 70/40**. He is also **bradycardic with a long PR interval**.',
    w: {
      'ST elevation in II, III and aVF': 'These leads face the inferior wall, supplied in most people by the right coronary artery.',
      'neck veins are distended but his lungs are clear': 'The infarcted right ventricle cannot pump blood forward, so it backs up in the veins without congesting the lungs.',
      'sublingual nitroglycerin tablet his BP falls from 110/70 to 70/40': 'A failing RV depends on preload; venodilation drops filling and output sharply.',
      'bradycardic with a long PR interval': 'The RCA usually supplies the SA and AV nodes, so its occlusion causes nodal dysfunction.',
    },
    x: 'An inferior STEMI usually comes from right coronary artery occlusion (right-dominant circulation). The RCA supplies the RV through its acute marginal branch and usually the SA and AV nodes through the PDA, so bradycardia and heart block are common. RV involvement causes hypotension with raised JVP and clear lungs; patients depend on preload, so give IV fluids and avoid nitroglycerin.',
    hy: ['Inferior STEMI (II, III, aVF) is usually the RCA; RV infarction gives hypotension, raised JVP and clear lungs, so give fluids and avoid nitrates.'],
    lookalikes: {
      cv_stemi_anterior: 'An anterior infarct shows ST elevation in V1 to V4 and often causes LV failure with pulmonary oedema.',
      cv_tamponade: 'Tamponade also gives hypotension and raised JVP, but with muffled heart sounds and no inferior ST elevation.',
      cv_posterior_mi: 'A posterior infarct shows ST depression in V1 to V3 with tall R waves.',
    },
    vs: 'cv_tamponade',
  },
  {
    id: 'cv_posterior_mi', name: 'Posterior MI', chapter: 'cv-isch', tag: 'Posterior descending artery territory',
    s: 'A 66-year-old woman has 1 hour of chest pain. The standard ECG shows **horizontal ST depression in V1 to V3 with tall, broad R waves**. Leads placed **on her back below the left scapula (V7 to V9) show ST elevation**.',
    w: {
      'horizontal ST depression in V1 to V3 with tall, broad R waves': 'The front leads see the back wall in mirror image, so posterior ST elevation and Q waves appear as ST depression and tall R waves.',
      'on her back below the left scapula (V7 to V9) show ST elevation': 'Leads placed over the posterior wall see the transmural injury directly.',
    },
    x: 'A posterior infarct involves the territory of the posterior descending artery. Because no standard lead faces the posterior wall, it shows in V1 to V3 as reciprocal ST depression with tall R waves. Posterior leads V7 to V9 show ST elevation. It should be treated as a STEMI.',
    hy: ['Posterior MI: ST depression with tall R waves in V1 to V3, ST elevation in V7 to V9; the posterior descending artery territory.'],
    lookalikes: {
      cv_nstemi: 'NSTEMI also shows ST depression but has no ST elevation in posterior leads.',
      cv_stemi_anterior: 'An anterior infarct shows ST ELEVATION in V1 to V4.',
      cv_stemi_inferior: 'An inferior infarct shows ST elevation in II, III and aVF.',
    },
    vs: 'cv_nstemi',
  },
  {
    id: 'cv_coronary_steal', name: 'Coronary steal syndrome', chapter: 'cv-isch', tag: 'Vasodilators divert flow from narrowed vessels',
    s: 'A 70-year-old man with a known **severe stenosis of one coronary artery** has a pharmacological stress test with **regadenoson**. Minutes later he has chest pain, and imaging shows **perfusion falling in the territory beyond the narrowing** while the rest of the myocardium gets more flow.',
    w: {
      'severe stenosis of one coronary artery': 'Vessels beyond the narrowing are already maximally dilated at rest to keep flow up.',
      'regadenoson': 'Adenosine-receptor agonists (like adenosine and dipyridamole) dilate coronary arterioles.',
      'perfusion falling in the territory beyond the narrowing': 'Healthy vessels dilate and draw flow away; the diseased bed cannot dilate any further, so it loses blood.',
    },
    x: 'In coronary steal, vessels distal to a stenosis are maximally dilated at baseline. A vasodilator (dipyridamole, adenosine, regadenoson) dilates the normal vessels, lowering pressure in them, so blood is shunted toward the well-perfused areas and away from the stenosed bed, causing ischaemia there. Vasodilator stress tests depend on this difference in flow; rarely, they cause true ischaemia.',
    hy: ['Coronary steal: vasodilators (adenosine, dipyridamole, regadenoson) dilate healthy vessels and divert flow away from areas beyond a stenosis.'],
    lookalikes: {
      cv_subclavian_steal: 'Subclavian steal reverses flow in a vertebral artery when the arm is exercised.',
      cv_vasospastic: 'Vasospastic angina is caused by constriction of a coronary artery, not dilation of healthy ones.',
      cv_stable_angina: 'Stable angina is ischaemia from exertion raising demand, not from a vasodilator diverting supply.',
    },
    vs: 'cv_subclavian_steal',
  },

  // ── Complications of MI, by day ───────────────────────────────────────
  {
    id: 'cv_post_mi_pericarditis', name: 'Peri-infarction pericarditis', chapter: 'cv-mi', tag: 'Days 1 to 3 after a transmural MI',
    s: 'Two days after a large anterior STEMI, a 60-year-old man has **sharp chest pain that is worse on deep breaths and better sitting forward**. A **scratchy three-part rub** is heard at the left sternal border. Echo shows a **small effusion** and no new wall motion problem.',
    w: {
      'sharp chest pain that is worse on deep breaths and better sitting forward': 'Inflamed pericardial layers rub when the lungs expand and separate when the heart falls forward.',
      'scratchy three-part rub': 'Rough inflamed surfaces rub together with atrial systole, ventricular systole and diastole.',
      'small effusion': 'Inflammation from the necrotic wall spreads to the overlying pericardium and makes a little fluid.',
    },
    x: 'Peri-infarction pericarditis occurs 1 to 3 days after a transmural MI, when inflammation of the dead full-thickness wall spreads to the overlying pericardium. It gives pleuritic chest pain, a friction rub, ECG changes and sometimes a small effusion. It is usually self-limited.',
    hy: ['Pericarditis 1 to 3 days after a transmural MI is direct inflammation from the infarct; weeks later it is autoimmune postcardiac injury (Dressler) syndrome.'],
    lookalikes: {
      cv_dressler: 'Postcardiac injury syndrome is an autoimmune pericarditis weeks to months after the MI.',
      cv_free_wall_rupture: 'Free wall rupture at 5 to 14 days causes sudden tamponade and collapse.',
      cv_pericarditis: 'Acute viral pericarditis follows a viral illness, not a recent infarct.',
    },
    vs: 'cv_dressler',
  },
  {
    id: 'cv_papillary_rupture', name: 'Papillary muscle rupture', chapter: 'cv-mi', tag: 'Acute mitral regurgitation, days 2 to 7',
    s: 'Four days after an **inferior MI**, a 67-year-old woman becomes **suddenly breathless with frothy pink sputum** and a BP of 80/50. There is a **new loud holosystolic murmur at the apex radiating to the axilla**. Echo shows a **flail mitral leaflet** with a normal septum.',
    w: {
      'inferior MI': 'The posteromedial papillary muscle depends on one artery, the posterior descending, so inferior infarcts take it out.',
      'suddenly breathless with frothy pink sputum': 'Blood floods back into a small, unprepared left atrium, causing acute pulmonary oedema.',
      'new loud holosystolic murmur at the apex radiating to the axilla': 'This is mitral regurgitation through a valve that has lost its anchor.',
      'flail mitral leaflet': 'The torn muscle head and chordae no longer hold the leaflet, so it whips into the atrium.',
    },
    x: 'Papillary muscle rupture occurs 2 to 7 days after MI and causes acute mitral regurgitation, cardiogenic shock and severe pulmonary oedema. The posteromedial muscle ruptures far more often than the anterolateral, because it has a single supply (the posterior descending artery), whereas the anterolateral muscle gets blood from both the LAD and circumflex.',
    hy: ['Papillary muscle rupture (days 2 to 7): acute MR and pulmonary oedema; the posteromedial muscle (single PDA supply) is most often affected.'],
    lookalikes: {
      cv_septal_rupture: 'Septal rupture also gives a new holosystolic murmur, but at the left sternal border with an O2 step-up in the RV.',
      cv_free_wall_rupture: 'Free wall rupture gives tamponade with no murmur.',
      cv_mr_chronic: 'Chronic mitral regurgitation develops slowly with an enlarged left atrium, not acute oedema days after an MI.',
    },
    vs: 'cv_septal_rupture',
  },
  {
    id: 'cv_septal_rupture', name: 'Interventricular septal rupture', chapter: 'cv-mi', tag: 'Acquired VSD, days 3 to 5',
    s: 'Four days after an anterior MI, a 72-year-old man has **sudden hypotension and breathlessness** with a **new harsh holosystolic murmur at the left lower sternal border**. A right heart catheter shows **oxygen saturation rising sharply between the right atrium and right ventricle**.',
    w: {
      'sudden hypotension and breathlessness': 'Blood shunts into the right heart and lungs, so forward output falls and the lungs flood.',
      'new harsh holosystolic murmur at the left lower sternal border': 'Blood jets from the LV to the RV through the new hole.',
      'oxygen saturation rising sharply between the right atrium and right ventricle': 'Oxygenated LV blood enters the RV, raising RV saturation and pressure.',
    },
    x: 'Interventricular septal rupture occurs 3 to 5 days after MI, when macrophages break down the necrotic septum. The new VSD shunts blood left to right, causing anything from mild symptoms to cardiogenic shock with pulmonary oedema. RV oxygen saturation and pressure rise.',
    hy: ['Septal rupture (days 3 to 5): macrophage-mediated breakdown makes an acquired VSD with an O2 step-up in the RV.'],
    lookalikes: {
      cv_papillary_rupture: 'Papillary muscle rupture gives an apical murmur to the axilla with no O2 step-up.',
      cv_free_wall_rupture: 'Free wall rupture causes tamponade, not a murmur.',
      cv_vsd: 'A congenital VSD is present from infancy, not days after an infarct.',
    },
    vs: 'cv_papillary_rupture',
  },
  {
    id: 'cv_free_wall_rupture', name: 'Ventricular free wall rupture', chapter: 'cv-mi', tag: 'Tamponade, days 5 to 14',
    s: 'Seven days after a **first transmural MI**, a 75-year-old woman with **no history of hypertension** suddenly loses her pulse. Monitoring shows **electrical activity continuing without a pulse**. Before arrest she had **distended neck veins and muffled heart sounds**.',
    w: {
      'first transmural MI': 'A first full-thickness infarct leaves no protective scar, and the dead wall is at its softest around days 5 to 14.',
      'no history of hypertension': 'A thick hypertrophied LV and old scar tissue protect against rupture; she has neither.',
      'electrical activity continuing without a pulse': 'The heart still conducts but cannot fill because blood is compressing it.',
      'distended neck veins and muffled heart sounds': 'Blood in the pericardial sac causes tamponade (Beck triad with hypotension).',
    },
    x: 'Free wall rupture occurs 5 to 14 days after MI, when macrophages have removed dead tissue but little collagen has been laid down. Blood fills the pericardium, causing tamponade or internal haemorrhage; it is often fatal. LV hypertrophy and old scar are protective. If the rupture is contained by adherent pericardium, a pseudoaneurysm forms instead.',
    hy: ['Free wall rupture (days 5 to 14) causes tamponade and pulseless electrical activity; LV hypertrophy and old scar protect against it.'],
    lookalikes: {
      cv_pseudoaneurysm: 'A pseudoaneurysm is a rupture contained by pericardium, so the patient survives with a bulge on imaging.',
      cv_papillary_rupture: 'Papillary muscle rupture causes acute MR with a loud apical murmur.',
      cv_tamponade: 'Tamponade from other causes (cancer, uraemia) is not linked to a recent infarct.',
    },
    vs: 'cv_pseudoaneurysm',
  },
  {
    id: 'cv_pseudoaneurysm', name: 'Ventricular pseudoaneurysm', chapter: 'cv-mi', tag: 'Contained free wall rupture',
    s: 'Ten days after an MI, a 68-year-old man has chest discomfort. Echo shows an **outpouching connected to the LV by a narrow neck**, with a **wall made of pericardium and clot only, with no myocardium**. The surgeon wants to **operate urgently**.',
    w: {
      'outpouching connected to the LV by a narrow neck': 'The wall tore through, but the hole is small and the leak was sealed outside.',
      'wall made of pericardium and clot only, with no myocardium': 'It is a contained rupture, held only by adherent pericardium or scar.',
      'operate urgently': 'With no muscle in its wall, it is much more likely to rupture than a true aneurysm.',
    },
    x: 'A ventricular pseudoaneurysm is a free wall rupture contained by adherent pericardium or scar; its wall has no endocardium or myocardium. It occurs 3 to 14 days after MI and may cause chest pain, a murmur, arrhythmia, syncope, heart failure or emboli. It is more likely to rupture than a true aneurysm, causing tamponade.',
    hy: ['Pseudoaneurysm: a contained rupture with a narrow neck and no myocardium in its wall; far more likely to rupture than a true aneurysm.'],
    lookalikes: {
      cv_true_aneurysm: 'A true aneurysm has a wide neck and a wall of thinned scarred myocardium, months after MI.',
      cv_free_wall_rupture: 'An uncontained rupture causes immediate tamponade and death.',
      cv_septal_rupture: 'Septal rupture opens into the right ventricle, not the pericardium.',
    },
    vs: 'cv_true_aneurysm',
  },
  {
    id: 'cv_true_aneurysm', name: 'True ventricular aneurysm', chapter: 'cv-mi', tag: 'Weeks to months after MI',
    s: 'Three months after a large anterior MI, a 64-year-old man has heart failure and a **small stroke**. ECG shows **ST elevation that has persisted since the MI**. Echo shows a **wide-mouthed bulge of thin scarred wall that moves outward when the rest of the heart contracts**, with **clot inside it**.',
    w: {
      'small stroke': 'Blood stagnates in the bulge, so a mural thrombus forms and can embolise to the brain.',
      'ST elevation that has persisted since the MI': 'A dyskinetic scar keeps the ST segment elevated long after the acute phase.',
      'wide-mouthed bulge of thin scarred wall that moves outward when the rest of the heart contracts': 'Fibrous scar cannot contract, so it bulges out (dyskinesia).',
      'clot inside it': 'Stasis in the non-contracting segment leads to mural thrombus.',
    },
    x: 'A true ventricular aneurysm forms from 2 weeks to several months after MI as the scar thins and bulges outward with contraction (dyskinesia). Its wall contains all layers, including fibrotic myocardium. It can cause heart failure, arrhythmias and mural thrombus with emboli, and the ECG may show persistent ST elevation. It is less likely to rupture than a pseudoaneurysm.',
    hy: ['True aneurysm (weeks to months): wide-necked dyskinetic scar with persistent ST elevation and mural thrombus; rarely ruptures.'],
    lookalikes: {
      cv_pseudoaneurysm: 'A pseudoaneurysm has a narrow neck and no myocardium in its wall, earlier after MI, with high rupture risk.',
      cv_dressler: 'Postcardiac injury syndrome is an autoimmune pericarditis, not a bulging wall.',
      cv_dcm: 'Dilated cardiomyopathy enlarges the whole heart globally, not one bulging segment.',
    },
    vs: 'cv_pseudoaneurysm',
  },
  {
    id: 'cv_dressler', name: 'Postcardiac injury syndrome', chapter: 'cv-mi', tag: 'Dressler syndrome, autoimmune pericarditis',
    s: 'Five weeks after an MI, a 59-year-old man has **fever, pleuritic chest pain and a pericardial rub**. **ESR is high**, and there is a **small pericardial effusion and pleural effusion**. Doctors think the original injury **exposed heart proteins that triggered antibodies**.',
    w: {
      'fever, pleuritic chest pain and a pericardial rub': 'Inflammation of the pericardium causes pain that changes with breathing and a rub.',
      'ESR is high': 'A systemic inflammatory process is under way.',
      'small pericardial effusion and pleural effusion': 'The immune reaction inflames serosal surfaces of both pericardium and pleura.',
      'exposed heart proteins that triggered antibodies': 'Cardiac antigens released after injury form immune complexes that deposit in the pericardium.',
    },
    x: 'Postcardiac injury (Dressler) syndrome is an autoimmune pericarditis that appears weeks to months after an MI or heart surgery. Cardiac antigens released by the injury lead to immune complexes depositing in the pericardium, causing fever, pleuritic pain, a rub and effusions. It is distinct from peri-infarction pericarditis, which occurs in the first days.',
    hy: ['Dressler (postcardiac injury) syndrome is autoimmune pericarditis weeks to months after MI, from immune complexes to released cardiac antigens.'],
    lookalikes: {
      cv_post_mi_pericarditis: 'Peri-infarction pericarditis occurs 1 to 3 days after the MI from direct inflammation.',
      cv_pericarditis: 'Viral pericarditis follows a viral illness, not an MI.',
      cv_true_aneurysm: 'A true aneurysm is a bulging scar causing heart failure and emboli, not fever and a rub.',
    },
    vs: 'cv_post_mi_pericarditis',
  },
];
