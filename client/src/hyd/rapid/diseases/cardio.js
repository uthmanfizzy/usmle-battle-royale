/**
 * HY Diseases Rapid · Cardiology: one short vignette per HY Diseases
 * Cardiology case (hyd/cardio), with that case's look-alikes as the
 * distractors (see ../fromBank.js). Topics follow First Aid's
 * cardiovascular chapter; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { CARDIO_BY_ID, CARDIO_CHAPTERS } from '../../cardio/cardioCases.js';
import { fromBank } from '../fromBank.js';

const cases = {
  // ── Congenital ────────────────────────────────────────────────────────
  cv_truncus: [
    "Cyanotic newborn with DiGeorge syndrome. One great vessel leaves the heart over a VSD.",
    "One trunk gives off the aorta, coronaries and pulmonary arteries.",
    ["Failure of the aorticopulmonary septum to divide the truncus causes it.", "A VSD is almost always present.", "It is linked to 22q11 deletion (neural crest failure)."],
  ],
  cv_tga: [
    "Newborn of a diabetic mother is deeply blue within hours. X-ray: egg on a string. Survives on a PDA.",
    "Two parallel circuits mean survival depends on mixing through a shunt.",
    ["The aorticopulmonary septum fails to spiral, so the aorta leaves the RV.", "Maternal diabetes is a classic risk factor.", "Keep the ductus open with PGE1 until surgery."],
  ],
  cv_tricuspid_atresia: [
    "Cyanotic infant with left axis deviation and a small RV. Needs both an ASD and a VSD to survive.",
    "No right AV valve means blood must cross an ASD, then a VSD, to reach the lungs.",
    ["The tricuspid valve is absent and the RV is hypoplastic.", "ECG shows left axis deviation, unusual in a cyanotic baby.", "Survival requires an ASD and a VSD or PDA."],
  ],
  cv_tof: [
    "Toddler squats after running to ease cyanotic spells. X-ray: boot-shaped heart.",
    "Squatting raises SVR and pushes blood back into the lungs.",
    ["Anterosuperior displacement of the infundibular septum causes all four features.", "The pulmonary stenosis grade sets the degree of cyanosis.", "Tet spells: knees to chest, oxygen, morphine, fluids."],
  ],
  cv_tapvr: [
    "Cyanotic newborn whose pulmonary veins drain into the SVC. Survives only with an ASD.",
    "All oxygenated blood returns to the right heart, so it must cross an ASD to reach the left.",
    ["Pulmonary veins drain into the systemic venous system.", "An ASD (and sometimes a PDA) allows right-to-left flow.", "Obstructed drainage causes severe pulmonary oedema."],
  ],
  cv_ebstein: [
    "Baby of a mother on lithium has a huge right atrium and tricuspid leaflets displaced into the RV.",
    "Leaflets sit low in the RV, so the atrium is huge and the valve leaks.",
    ["Tricuspid leaflets are displaced apically into the RV, atrialising it.", "It is associated with lithium exposure in utero.", "It is associated with WPW and tricuspid regurgitation."],
  ],
  cv_vsd: [
    "Healthy-looking infant with a harsh holosystolic murmur at the left lower sternal border.",
    "The commonest congenital lesion; small ones often close on their own.",
    ["Most are membranous and many small ones close spontaneously.", "The murmur is holosystolic at the left lower sternal border.", "A large shunt can lead to Eisenmenger syndrome."],
  ],
  cv_asd: [
    "Young woman with a wide, fixed split S2 and a soft pulmonary flow murmur.",
    "The split does not change with breathing because both atria share pressure.",
    ["The ostium secundum type is commonest.", "Left-to-right flow increases right-sided volume.", "Paradoxical emboli are possible."],
  ],
  cv_avsd: [
    "Infant with Down syndrome has a defect where the atrial and ventricular septa meet the AV valves.",
    "Failure of endocardial cushion fusion affects both septa and both AV valves.",
    ["It is the classic defect of Down syndrome.", "It combines an ostium primum ASD, inlet VSD and a common AV valve.", "Large shunts lead early to pulmonary hypertension."],
  ],
  cv_pda: [
    "Premature infant whose mother had rubella has a continuous machine-like murmur below the left clavicle.",
    "Aortic pressure beats pulmonary pressure in both systole and diastole.",
    ["Indomethacin (or ibuprofen) closes it; PGE1 keeps it open.", "Congenital rubella and prematurity are risk factors.", "Late reversal gives cyanosis of the lower body only."],
  ],
  cv_eisenmenger: [
    "Adult with an uncorrected VSD now has clubbing, cyanosis and polycythaemia.",
    "Years of left-to-right flow remodel the lung arterioles until the shunt reverses.",
    ["Pulmonary vascular remodelling makes pulmonary pressure exceed systemic.", "The shunt reverses to right-to-left, causing late cyanosis.", "It is a late, irreversible complication of an unrepaired shunt."],
  ],
  cv_coarct: [
    "Girl with Turner syndrome has arm hypertension, weak delayed leg pulses and notched ribs.",
    "Narrowing near the ductus raises upper body pressure and lowers flow below.",
    ["It is associated with Turner syndrome and bicuspid aortic valve.", "Collateral intercostal arteries notch the ribs.", "It causes arm-leg BP difference and radiofemoral delay."],
  ],
  cv_pphn: [
    "Term newborn after meconium aspiration is blue despite oxygen, with lower O2 in the leg than the right arm.",
    "Lung arteriolar resistance stays high, so blood bypasses the lungs through fetal shunts.",
    ["Pulmonary vascular resistance fails to fall after birth.", "Right-to-left shunting through the ductus causes pre- to post-ductal O2 difference.", "Risks include meconium aspiration, sepsis and maternal NSAID or SSRI use."],
  ],
  cv_pfo: [
    "A 35-year-old has a stroke after a long flight. Bubble echo shows contrast crossing the atrial septum.",
    "A flap-like gap lets a venous clot slip into the left heart when right pressure rises.",
    ["The septum primum and secundum fail to fuse after birth.", "It is present in about a quarter of adults.", "Usually silent, it can allow paradoxical emboli."],
  ],

  // ── Vessels ───────────────────────────────────────────────────────────
  cv_htn_emergency: [
    "BP 230/140 with papilloedema, confusion and rising creatinine.",
    "Severe BP is an emergency only when it is damaging organs.",
    ["Severe hypertension with acute end-organ damage defines it.", "Organs at risk: brain, eyes, heart, kidneys, aorta.", "Lower BP promptly but gradually with IV drugs."],
  ],
  cv_fmd: [
    "Woman aged 32 with resistant hypertension and a renal artery like a string of beads.",
    "Non-atherosclerotic disease of the arterial wall narrows renal and carotid arteries.",
    ["It is a non-inflammatory, non-atherosclerotic arterial disease.", "Most patients are young or middle-aged women.", "Renal involvement causes renovascular hypertension; carotid disease causes stroke."],
  ],
  cv_fh: [
    "Man with an MI at 34, tendon xanthomas on his Achilles, and LDL of 320 mg/dL.",
    "Defective LDL receptors mean LDL is cleared poorly from birth.",
    ["It is autosomal dominant, usually from LDL receptor mutations.", "Tendon xanthomas and corneal arcus appear early.", "Heterozygotes have early MI; homozygotes may have MI in childhood."],
  ],
  cv_atherosclerosis: [
    "Smoker with calf pain on walking that stops with rest, cool feet and an ankle-brachial index of 0.6.",
    "Plaque narrows leg arteries so muscle runs short of blood during exercise.",
    ["Intermittent claudication is reproducible and relieved by rest.", "ABI below 0.9 confirms peripheral artery disease.", "Smoking and diabetes are major risk factors."],
  ],
  cv_cholesterol_emboli: [
    "Days after a cardiac catheter: blue toes with good pulses, livedo and rising creatinine.",
    "Crystals from aortic plaque lodge in small arteries downstream.",
    ["It follows vascular procedures that disturb aortic plaque.", "Pulses stay palpable because only small vessels block.", "Biopsy shows needle-shaped clefts; eosinophilia may occur."],
  ],
  cv_taa: [
    "Tall man with Marfan features has a widened aortic root on echo and a diastolic murmur.",
    "A weak media dilates the ascending aorta and stretches the valve ring.",
    ["Cystic medial degeneration is the usual cause.", "Risks: hypertension, bicuspid valve, connective tissue disease.", "Root dilation causes aortic regurgitation."],
  ],
  cv_aaa: [
    "Male smoker aged 72 has a pulsatile mass below the umbilicus. US: infrarenal aorta 5.8 cm.",
    "Transmural wall weakening below the renal arteries in older male smokers.",
    ["Smoking is the strongest risk factor.", "Most occur below the renal arteries.", "Rupture causes back pain, hypotension and a pulsatile mass."],
  ],
  cv_traumatic_rupture: [
    "Driver after a high-speed head-on crash has a widened mediastinum; tear just past the left subclavian.",
    "Deceleration shears the aorta where the ligamentum arteriosum tethers it.",
    ["It follows sudden deceleration such as a car crash.", "The aortic isthmus is the usual site.", "Chest x-ray may show a widened mediastinum."],
  ],
  cv_dissection: [
    "Hypertensive man with sudden tearing chest pain to the back, unequal arm BP and a new diastolic murmur.",
    "An intimal tear lets blood split the media and form a false lumen.",
    ["Hypertension is the strongest risk factor.", "Type A involves the ascending aorta and needs surgery.", "Complications: AR, tamponade, stroke, MI and organ ischaemia."],
  ],
  cv_subclavian_steal: [
    "Man gets dizzy using his left arm overhead; left arm BP is 30 mm Hg lower than the right.",
    "Blood is pulled backward down the vertebral artery to feed the arm.",
    ["Stenosis of the subclavian artery proximal to the vertebral origin causes it.", "Arm exercise triggers vertebrobasilar symptoms.", "Arm BP differs by more than 15 mm Hg."],
  ],
  cv_syphilis_aortitis: [
    "Man with tabes dorsalis has an ascending aortic aneurysm and a tree-bark intima.",
    "Endarteritis of the vasa vasorum starves the aortic media.",
    ["It is a tertiary syphilis complication.", "It affects the ascending aorta and arch.", "It can dilate the valve ring, causing aortic regurgitation."],
  ],
  cv_dvt: [
    "A week after a hip replacement, she has a swollen, warm, tender calf.",
    "Stasis, hypercoagulability and endothelial injury combine in the deep veins.",
    ["Virchow triad: stasis, hypercoagulability, endothelial damage.", "Proximal clots carry the highest PE risk.", "D-dimer rules out low-risk cases; compression US confirms."],
  ],
  cv_hht: [
    "Man with recurrent nosebleeds, red spots on lips and tongue, and a lung AVM. His father was the same.",
    "Autosomal dominant fragile vessels form telangiectasias and AVMs.",
    ["It is autosomal dominant.", "Features: epistaxis, mucocutaneous telangiectasias, AVMs in lung, liver, brain.", "GI bleeding causes iron deficiency anaemia."],
  ],

  // ── Ischaemia ─────────────────────────────────────────────────────────
  cv_stable_angina: [
    "Man gets chest pressure walking uphill that resolves with rest in 3 minutes. Troponin normal.",
    "A fixed narrowing meets demand at rest but not during exertion.",
    ["Usually from about 70% fixed coronary narrowing.", "Pain is exertional and relieved by rest or nitroglycerin.", "No necrosis, so troponin is normal."],
  ],
  cv_unstable_angina: [
    "New chest pain at rest lasting 20 minutes, ST depression, but troponin stays normal.",
    "Plaque rupture with a partial clot causes rest pain without necrosis.",
    ["Rest, new-onset or worsening pain defines it.", "Troponin is normal (no necrosis).", "ECG may show ST depression or T wave inversion."],
  ],
  cv_vasospastic: [
    "Young smoker wakes at 5 am with chest pain and transient ST elevation. Coronaries are normal.",
    "Coronary spasm briefly closes a normal artery.",
    ["Episodes occur at rest, often early morning.", "Triggers: smoking, cocaine, amphetamines, triptans.", "Treat with CCBs and nitrates."],
  ],
  cv_nstemi: [
    "Chest pain at rest with ST depression and a rising troponin I.",
    "Subendocardial necrosis without full-thickness injury.",
    ["Troponin rises from subendocardial infarction.", "ECG shows ST depression or T inversion, not elevation.", "Usually a partially occlusive thrombus."],
  ],
  cv_stemi_anterior: [
    "Crushing chest pain with ST elevation in V1 to V4.",
    "The LAD supplies the anterior wall and apex.",
    ["ST elevation in V1 to V4 means anterior wall infarction.", "The LAD is the commonest artery occluded in MI.", "Complications include LV aneurysm and septal rupture."],
  ],
  cv_stemi_inferior: [
    "ST elevation in II, III, aVF and V4R. BP falls after nitroglycerin; lungs are clear.",
    "The RCA feeds the inferior wall and RV; the RV needs preload.",
    ["Inferior ST elevation points to the RCA.", "RV involvement causes hypotension with clear lungs.", "Avoid nitrates; give fluids."],
  ],
  cv_posterior_mi: [
    "Chest pain with ST depression and tall R waves in V1 to V3; posterior leads show ST elevation.",
    "Anterior leads see a posterior infarct as its mirror image.",
    ["ST depression in V1 to V3 can be a posterior STEMI.", "Leads V7 to V9 confirm it.", "Usually from the PDA or circumflex."],
  ],
  cv_coronary_steal: [
    "During a dipyridamole stress test a man with one severe coronary stenosis develops ischaemia.",
    "Vasodilators divert flow from maximally dilated beds beyond a stenosis.",
    ["Vessels beyond a stenosis are already maximally dilated.", "Vasodilators dilate healthy vessels and divert flow.", "Vasodilator stress tests rely on this."],
  ],

  // ── MI complications ──────────────────────────────────────────────────
  cv_post_mi_pericarditis: [
    "Two days after a transmural MI: pleuritic chest pain that eases sitting forward, and a friction rub.",
    "Inflammation spreads from the infarct to the pericardium within days.",
    ["It occurs 1 to 3 days after a transmural MI.", "Pain eases on sitting forward; a rub is heard.", "Distinguish from Dressler syndrome weeks later."],
  ],
  cv_papillary_rupture: [
    "Five days after an inferior MI: sudden pulmonary oedema and a new holosystolic apical murmur.",
    "A torn papillary muscle lets the mitral leaflet flail.",
    ["It occurs 2 to 7 days after MI.", "The posteromedial muscle (single PDA supply) is commonly affected.", "Causes acute MR, pulmonary oedema and shock."],
  ],
  cv_septal_rupture: [
    "Four days after an anterior MI: shock, a new harsh holosystolic murmur and an O2 step-up in the RV.",
    "A hole through the softened septum creates an acute left-to-right shunt.",
    ["It occurs 3 to 5 days after MI.", "O2 saturation rises from RA to RV.", "Causes a new holosystolic murmur and cardiogenic shock."],
  ],
  cv_free_wall_rupture: [
    "A week after MI, a woman suddenly loses her pulse with JVD and muffled heart sounds.",
    "The softened free wall tears and blood fills the pericardium.",
    ["It occurs 5 to 14 days after MI.", "It causes tamponade and sudden death.", "Risk factors: first MI, female, older age, hypertension."],
  ],
  cv_pseudoaneurysm: [
    "After MI, echo shows a narrow-necked sac outside the LV wall contained only by pericardium.",
    "A contained rupture is sealed by pericardium and clot.",
    ["It occurs 3 to 14 days after MI.", "A narrow neck and pericardial wall distinguish it.", "High risk of rupture; urgent surgery."],
  ],
  cv_true_aneurysm: [
    "Months after an anterior MI: persistent ST elevation and a wide-necked bulge of the LV wall.",
    "Thin scar bulges outward in systole and can hold clot.",
    ["It occurs 2 weeks to months after MI.", "ECG shows persistent ST elevation.", "Complications: HF, arrhythmia, mural thrombus."],
  ],
  cv_dressler: [
    "Six weeks after an MI: fever, pleuritic pain, a rub and a small effusion.",
    "An immune reaction to cardiac antigens inflames the pericardium weeks later.",
    ["It occurs weeks to months after MI or heart surgery.", "Immune complexes deposit in the pericardium.", "Treat with NSAIDs or colchicine."],
  ],

  // ── Rhythm ────────────────────────────────────────────────────────────
  cv_af: [
    "Older man with an irregularly irregular pulse and no P waves on ECG.",
    "Chaotic atrial activity reaches the AV node at random.",
    ["Risk factors: hypertension, CAD, age, atrial dilation.", "Stasis in the left atrial appendage forms clots.", "Anticoagulate by stroke risk; control rate or rhythm."],
  ],
  cv_mat: [
    "Man with a COPD flare has an irregular rhythm at 120/min with three or more P wave shapes.",
    "Several ectopic atrial foci fire, each with its own P wave.",
    ["At least three different P wave shapes are seen.", "It is classically linked to COPD and hypoxia.", "Treat the underlying lung disease."],
  ],
  cv_flutter: [
    "Regular rate of 150/min with sawtooth waves in II, III and aVF.",
    "A single circuit around the tricuspid annulus fires the atria at 300/min.",
    ["Reentry around the tricuspid annulus causes it.", "Atrial rate about 300; often 2:1 block.", "Ablation of the cavotricuspid isthmus is curative."],
  ],
  cv_psvt: [
    "Young woman with sudden palpitations at 180/min, narrow QRS, stopped by adenosine.",
    "A reentrant circuit through the AV node is broken by blocking the node.",
    ["Most often AV nodal reentry.", "Vagal manoeuvres or adenosine terminate it.", "Ablation is curative."],
  ],
  cv_wpw: [
    "Young man with palpitations has a short PR and slurred upstroke to a wide QRS.",
    "An accessory pathway pre-excites the ventricle, causing a delta wave.",
    ["The bundle of Kent bypasses the AV node.", "ECG: delta wave, short PR, wide QRS.", "AF with WPW: avoid AV nodal blockers."],
  ],
  cv_vt: [
    "A year after a large MI: regular wide-complex tachycardia at 180/min with identical complexes.",
    "Reentry around scar drives a fast ventricular rhythm.",
    ["Usually from structural heart disease such as old MI.", "It can degenerate into VF.", "Unstable patients need cardioversion."],
  ],
  cv_torsades: [
    "Woman on erythromycin and ondansetron has polymorphic VT whose axis twists around the baseline.",
    "A long QT allows afterdepolarisations that trigger polymorphic VT.",
    ["Caused by long QT (drugs, hypokalaemia, hypomagnesaemia, congenital).", "QRS axis twists around the baseline.", "Treat with IV magnesium."],
  ],
  cv_vf: [
    "Collapsed man is pulseless; ECG shows chaotic irregular waves with no QRS.",
    "Disorganised ventricular activity produces no output.",
    ["No identifiable waves; no cardiac output.", "It is fatal without immediate defibrillation.", "Often follows ischaemia or VT."],
  ],
  cv_brugada: [
    "Man of Asian descent with a pseudo-RBBB and coved ST elevation in V1 to V3; father died in his sleep.",
    "A Na+ channel defect predisposes to VF.",
    ["Autosomal dominant Na+ channel loss of function.", "More common in Asian men.", "An ICD prevents sudden death."],
  ],
  cv_romano_ward: [
    "Teen with normal hearing faints when startled; QTc is 520 ms; autosomal dominant family pattern.",
    "A K+ channel defect prolongs the QT without deafness.",
    ["Congenital long QT, autosomal dominant.", "No sensorineural deafness.", "Risk of torsades and sudden death."],
  ],
  cv_jln: [
    "Deaf child faints when startled. QTc is 540 ms; parents are unaffected cousins.",
    "Autosomal recessive long QT with sensorineural deafness.",
    ["Congenital long QT, autosomal recessive.", "Comes with sensorineural deafness.", "Risk of torsades and sudden death."],
  ],
  cv_pvc: [
    "Healthy man notices skipped beats; ECG shows early wide QRS with no P wave, then a full pause.",
    "An ectopic ventricular beat comes early and is followed by a compensatory pause.",
    ["Early wide QRS with no preceding P wave.", "Usually benign in a healthy heart.", "Triggers: caffeine, stress, low K+ or Mg2+."],
  ],
  cv_pac: [
    "ECG shows an early, oddly shaped P wave followed by a normal narrow QRS.",
    "An atrial ectopic beat comes early and conducts normally.",
    ["Early abnormal P wave with a normal QRS.", "Usually benign.", "Can trigger AF or SVT."],
  ],

  // ── Blocks and syncope ────────────────────────────────────────────────
  cv_sick_sinus: [
    "Older woman alternates between slow sinus pauses and runs of fast AF.",
    "A degenerating SA node causes bradycardia, pauses and tachy-brady swings.",
    ["Age-related fibrosis of the SA node is the usual cause.", "Tachy-brady syndrome is common.", "A pacemaker treats symptomatic bradycardia."],
  ],
  cv_first_degree: [
    "Well man with every P followed by a QRS but PR fixed at 280 ms.",
    "Conduction is slow but every beat gets through.",
    ["PR above 200 ms with no dropped beats.", "Usually benign and asymptomatic.", "Causes: vagal tone, nodal drugs, ageing."],
  ],
  cv_mobitz1: [
    "PR lengthens beat by beat until one P wave is not conducted, then the cycle repeats.",
    "AV nodal conduction tires progressively, then recovers.",
    ["Progressive PR lengthening before a dropped beat.", "Usually AV nodal and benign.", "Common in athletes and inferior MI."],
  ],
  cv_mobitz2: [
    "PR constant, then a P wave suddenly fails to conduct with no warning.",
    "Block below the AV node drops beats without PR change.",
    ["Fixed PR with sudden dropped beats.", "Block is usually in the His-Purkinje system.", "Can progress to complete block; needs a pacemaker."],
  ],
  cv_complete_block: [
    "HR 36; P waves march through at 80/min with no relationship to the wide QRS.",
    "No atrial impulses reach the ventricles; an escape rhythm takes over.",
    ["Atria and ventricles beat independently.", "Causes include Lyme carditis, MI and degeneration.", "Treat with a pacemaker."],
  ],
  cv_lbbb: [
    "Wide QRS of 150 ms with broad notched R in V6 and deep S in V1; PR normal.",
    "The LV is activated late, cell to cell, from the RV.",
    ["QRS above 120 ms with broad R in V5 to V6.", "Causes: CAD, hypertension, cardiomyopathy, degeneration.", "A new LBBB with chest pain may be ischaemia."],
  ],
  cv_carotid_sinus: [
    "Elderly man faints when shaving or turning his head; carotid massage causes a long pause.",
    "Neck pressure triggers an exaggerated baroreceptor reflex.",
    ["Pressure on the carotid sinus causes bradycardia and vasodilation.", "Risk rises with age and atherosclerosis.", "A pacemaker can prevent cardioinhibitory episodes."],
  ],
  cv_vasovagal: [
    "Young woman faints at the sight of blood after feeling hot, nauseated and sweaty; recovers quickly.",
    "A reflex causes bradycardia and vasodilation after an emotional trigger.",
    ["The commonest cause of syncope.", "Triggers: emotion, pain, prolonged standing.", "Prodrome of warmth, nausea, sweating."],
  ],
  cv_orthostatic: [
    "Older man on new antihypertensives faints on standing; BP falls 30 mm Hg after 3 minutes upright.",
    "Blood pools in the legs and the reflex response fails to restore BP.",
    ["Systolic BP falls 20 mm Hg or more within 3 minutes of standing.", "Causes: drugs, volume loss, autonomic failure.", "Common in Parkinson disease and diabetes."],
  ],

  // ── Valves ────────────────────────────────────────────────────────────
  cv_as: [
    "Man aged 78 with exertional syncope and a crescendo-decrescendo murmur radiating to the carotids.",
    "A calcified valve obstructs LV outflow, causing angina, syncope and HF.",
    ["Most common in older adults (calcification) or bicuspid valve.", "Pulsus parvus et tardus; soft S2.", "Syncope, angina and HF predict poor survival."],
  ],
  cv_ar: [
    "Wide pulse pressure, bounding pulses and an early diastolic decrescendo murmur at the left sternal border.",
    "Blood leaks back into the LV in diastole, widening pulse pressure.",
    ["Causes: aortic root dilation, bicuspid valve, endocarditis, rheumatic fever.", "Hyperdynamic pulses and head bobbing.", "Volume overload causes eccentric hypertrophy."],
  ],
  cv_ms: [
    "Woman from a low-income country with AF, an opening snap and a diastolic rumble at the apex.",
    "A narrowed mitral valve backs blood into the LA and lungs.",
    ["Usually from chronic rheumatic heart disease.", "Opening snap then a mid-diastolic rumble.", "LA dilation causes AF and hoarseness or dysphagia."],
  ],
  cv_mr_chronic: [
    "Holosystolic blowing murmur at the apex radiating to the axilla; louder with handgrip.",
    "Blood leaks back into the LA during systole.",
    ["Causes: MVP, ischaemia, LV dilation, rheumatic fever.", "Holosystolic murmur radiating to the axilla.", "Handgrip raises afterload and makes it louder."],
  ],
  cv_mvp: [
    "Thin young woman with a midsystolic click and late systolic murmur; click comes earlier on standing.",
    "Floppy leaflets bulge into the LA as the chordae snap taut.",
    ["Myxomatous degeneration is the usual cause.", "Associated with Marfan and Ehlers-Danlos.", "Less LV volume makes the click earlier."],
  ],
  cv_tr: [
    "Injection drug user with a holosystolic murmur at the left lower sternal border, louder on inspiration.",
    "Blood leaks back into the RA in systole, more with inspiratory filling.",
    ["Louder on inspiration (Carvallo sign).", "Causes: RV dilation, endocarditis, carcinoid, Ebstein.", "Giant v waves and a pulsatile liver."],
  ],

  // ── Endocarditis and rheumatic fever ──────────────────────────────────
  cv_ie_acute: [
    "Fever and rigors for 3 days; large vegetations destroy a normal mitral valve. Gram-positive cocci in clusters.",
    "A virulent organism attacks normal valves and destroys them fast.",
    ["S aureus is the commonest cause of acute endocarditis.", "It infects normal valves and forms large destructive vegetations.", "Rapid onset with abscesses and emboli."],
  ],
  cv_ie_subacute: [
    "Weeks of low fever after dental work in a woman with old rheumatic valve damage; small vegetations.",
    "A low-virulence mouth streptococcus seeds a damaged valve slowly.",
    ["Viridans streptococci infect previously damaged valves.", "Dental procedures are the classic trigger.", "Indolent course with small vegetations."],
  ],
  cv_ie_ivdu: [
    "Injection drug user with fever, a tricuspid vegetation and septic lung emboli.",
    "Bacteria injected into veins land first on the tricuspid valve.",
    ["S aureus is the commonest organism.", "Tricuspid valve involvement is typical.", "Septic pulmonary emboli cause cavities."],
  ],
  cv_ie_prosthetic: [
    "Two months after a mechanical valve: fever, new regurgitation and coagulase-negative staph in cultures.",
    "Skin staph form biofilms on prosthetic material.",
    ["S epidermidis is classic for early prosthetic valve infection.", "Biofilms protect the bacteria.", "Often needs surgery as well as antibiotics."],
  ],
  cv_ie_gallolyticus: [
    "Older man with endocarditis due to group D strep that grows in bile. Next test: colonoscopy.",
    "This organism signals possible colon cancer.",
    ["S gallolyticus (bovis) is associated with colon cancer.", "Grows in bile, not in 6.5% salt.", "Colonoscopy is needed."],
  ],
  cv_nbte: [
    "Man with metastatic pancreatic cancer has a stroke; sterile vegetations on the mitral valve.",
    "Hypercoagulability forms sterile platelet thrombi on valves.",
    ["Associated with advanced malignancy, especially pancreatic.", "Vegetations are sterile; cultures are negative.", "They embolise easily."],
  ],
  cv_libman_sacks: [
    "Young woman with SLE has small sterile vegetations on both sides of the mitral valve.",
    "Lupus causes sterile vegetations on either surface of the valve.",
    ["Seen in SLE and antiphospholipid syndrome.", "Vegetations are on both sides of the leaflet.", "Mitral valve is commonly involved; usually silent."],
  ],
  cv_rheumatic_fever: [
    "Child, 3 weeks after strep throat: migratory arthritis, carditis, subcutaneous nodules.",
    "Antibodies to strep M protein cross-react with heart tissue.",
    ["Follows group A strep pharyngitis (type II hypersensitivity).", "Aschoff bodies and Anitschkow cells.", "Mitral valve is affected most."],
  ],

  // ── Myocardium and heart failure ──────────────────────────────────────
  cv_dcm: [
    "Heavy drinker with HF, all four chambers dilated and an EF of 20%.",
    "Weak, dilated ventricles cause systolic HF.",
    ["The commonest cardiomyopathy.", "Causes: alcohol, doxorubicin, coxsackie B, genetics.", "Systolic dysfunction with S3 and eccentric hypertrophy."],
  ],
  cv_chagas: [
    "Bolivian man with dilated heart, an apical aneurysm, megaoesophagus and megacolon.",
    "A protozoan destroys heart muscle and gut nerves over years.",
    ["Caused by Trypanosoma cruzi via the reduviid bug.", "Dilated cardiomyopathy with apical aneurysm.", "Also megacolon and megaoesophagus."],
  ],
  cv_peripartum: [
    "One month after delivery, a woman has orthopnoea, oedema and an EF of 30%.",
    "Systolic HF in late pregnancy or the months after delivery.",
    ["Occurs in the last month of pregnancy or months after.", "Presents as dilated cardiomyopathy.", "Many recover; recurrence risk with future pregnancy."],
  ],
  cv_hcm: [
    "Young athlete collapses; harsh systolic murmur louder on standing and softer on squatting.",
    "A thick septum obstructs outflow more when the LV is small.",
    ["Autosomal dominant sarcomere mutation.", "Murmur louder with less preload (standing, Valsalva).", "Leading cause of sudden death in young athletes."],
  ],
  cv_takotsubo: [
    "Woman after her husband's death: chest pain, ST elevation, open coronaries and a ballooned apex.",
    "A catecholamine surge stuns the apex; it recovers.",
    ["Triggered by emotional or physical stress.", "Apical ballooning with open coronary arteries.", "Usually recovers in weeks."],
  ],
  cv_amyloid: [
    "Older man with thick ventricular walls but low-voltage ECG; biopsy apple-green birefringence.",
    "Deposits stiffen the heart, causing diastolic HF.",
    ["Restrictive cardiomyopathy from amyloid deposition.", "Low voltage despite thick walls.", "Congo red with apple-green birefringence."],
  ],
  cv_loffler: [
    "Man with eosinophils persistently above 1,500/uL develops restrictive HF with mural thrombus.",
    "Eosinophils damage the endomyocardium, which scars and stiffens.",
    ["Associated with hypereosinophilic syndrome.", "Eosinophilic infiltrates and endomyocardial fibrosis.", "Restrictive physiology with mural thrombi."],
  ],
  cv_myocarditis: [
    "Young man 2 weeks after a viral illness with HF, tachycardia and raised troponin; coronaries normal.",
    "Viral infection inflames the myocardium.",
    ["Coxsackie B is a classic cause.", "Lymphocytic infiltrate with focal necrosis.", "Can cause arrhythmias, DCM and sudden death."],
  ],
  cv_hfref: [
    "Man with prior MIs, S3, displaced apex and an EF of 25%.",
    "The weak LV cannot eject, causing systolic failure.",
    ["Usually from ischaemia or dilated cardiomyopathy.", "Mortality falls with ACEi/ARB/ARNI, beta-blockers, aldosterone blockers, SGLT2i.", "Diuretics improve symptoms only."],
  ],
  cv_hfpef: [
    "Obese hypertensive woman with HF symptoms, an S4, a thick LV and EF of 62%.",
    "A stiff ventricle fills poorly despite normal pumping.",
    ["Diastolic dysfunction from reduced compliance.", "Often from hypertensive hypertrophy.", "S4 from atrial contraction into a stiff LV."],
  ],
  cv_cor_pulmonale: [
    "Man with severe COPD has raised JVP, ankle oedema and a loud P2; the left heart is normal.",
    "Lung disease raises pulmonary pressure until the RV fails.",
    ["Isolated right HF from a pulmonary cause.", "Causes: COPD, ILD, PE, sleep apnoea.", "JVD, oedema, hepatomegaly; loud P2."],
  ],
  cv_high_output_hf: [
    "Man with severe anaemia has warm skin, bounding pulses, high cardiac output and oedema.",
    "Low SVR forces the heart to pump more until it fails.",
    ["Caused by low SVR from vasodilation or AV shunts.", "Causes: anaemia, thyrotoxicosis, wet beriberi, Paget, cirrhosis.", "Warm extremities and wide pulse pressure."],
  ],

  // ── Pericardium, shock and tumours ────────────────────────────────────
  cv_pericarditis: [
    "Sharp chest pain eased by sitting forward, a friction rub and diffuse ST elevation with PR depression.",
    "Inflammation of the pericardium affects the whole surface.",
    ["Diffuse ST elevation and PR depression.", "Common causes: viral, uraemia, autoimmune, post-MI.", "Treat with NSAIDs and colchicine."],
  ],
  cv_constrictive: [
    "Man after chest radiation has JVP rising on inspiration and a pericardial knock.",
    "A rigid pericardium limits filling.",
    ["Causes: TB, radiation, surgery, viral.", "Kussmaul sign and pericardial knock.", "Calcified pericardium on imaging."],
  ],
  cv_tamponade: [
    "Hypotension, JVD and muffled heart sounds; systolic BP falls 15 mm Hg on inspiration.",
    "Fluid compresses the heart and equalises diastolic pressures.",
    ["Beck triad: hypotension, JVD, muffled sounds.", "Pulsus paradoxus and electrical alternans.", "Pericardiocentesis is the treatment."],
  ],
  cv_hypovolemic_shock: [
    "Trauma patient with cold clammy skin, low CVP and PCWP, low CO and high SVR.",
    "Low circulating volume reduces preload.",
    ["Low CVP and PCWP are the primary change.", "SVR rises in compensation.", "Causes: haemorrhage, dehydration, burns."],
  ],
  cv_cardiogenic_shock: [
    "After a massive MI: cold, clammy, pulmonary oedema, low CO and PCWP of 28 mm Hg.",
    "The pump fails, so output falls and pressure backs up.",
    ["Low CO with high PCWP.", "SVR rises in compensation.", "Causes: MI, HF, valve failure, arrhythmia."],
  ],
  cv_septic_shock: [
    "Febrile woman with pyelonephritis: warm, flushed skin, BP 78/40, high CO and low SVR.",
    "Bacterial products cause widespread vasodilation.",
    ["Low SVR with high CO early on.", "High mixed venous O2.", "Treat with fluids, antibiotics and vasopressors."],
  ],
  cv_myxoma: [
    "Woman with fever, weight loss and a diastolic plop; a pedunculated left atrial mass.",
    "A tumour on a stalk obstructs the mitral valve like a ball.",
    ["The commonest primary heart tumour in adults.", "Usually left atrial, attached to the septum.", "IL-6 causes fever and weight loss."],
  ],
  cv_rhabdomyoma: [
    "Infant with ash-leaf spots and seizures has multiple ventricular masses.",
    "Benign hamartomas of heart muscle that often regress.",
    ["The commonest primary heart tumour in children.", "Associated with tuberous sclerosis.", "Often regress on their own."],
  ],
};

const labels = {
  cv_tga: 'Transposition of great arteries',
  cv_tapvr: 'Total anomalous venous return',
  cv_pphn: 'Persistent pulmonary hypertension',
  cv_asd: 'Atrial septal defect',
  cv_avsd: 'AV septal defect',
  cv_fh: 'Familial hypercholesterolaemia',
  cv_atherosclerosis: 'Peripheral artery disease',
  cv_cholesterol_emboli: 'Cholesterol embolism',
  cv_dissection: 'Aortic dissection',
  cv_traumatic_rupture: 'Traumatic aortic rupture',
  cv_dvt: 'Deep vein thrombosis',
  cv_hht: 'Hereditary telangiectasia',
  cv_stemi_anterior: 'Anterior STEMI',
  cv_stemi_inferior: 'Inferior STEMI with RV infarct',
  cv_post_mi_pericarditis: 'Peri-infarction pericarditis',
  cv_dressler: 'Dressler syndrome',
  cv_psvt: 'Paroxysmal SVT',
  cv_mobitz1: 'Mobitz type I block',
  cv_mobitz2: 'Mobitz type II block',
  cv_complete_block: 'Third-degree AV block',
  cv_ie_acute: 'Acute S aureus endocarditis',
  cv_ie_subacute: 'Subacute viridans endocarditis',
  cv_ie_ivdu: 'Tricuspid endocarditis (IVDU)',
  cv_ie_prosthetic: 'Prosthetic valve endocarditis',
  cv_ie_gallolyticus: 'S gallolyticus endocarditis',
  cv_nbte: 'Marantic endocarditis',
  cv_takotsubo: 'Takotsubo cardiomyopathy',
  cv_amyloid: 'Cardiac amyloidosis',
  cv_hfref: 'Systolic HF (HFrEF)',
  cv_hfpef: 'Diastolic HF (HFpEF)',
  cv_hypovolemic_shock: 'Hypovolaemic shock',
  cv_septic_shock: 'Septic shock',
  cv_myxoma: 'Atrial myxoma',
};

// Distinctions specific to the shortened cases.
const contrasts = {
  cv_torsades: {
    cv_romano_ward: 'Romano-Ward is an inherited long QT; her long QT came from two QT-prolonging drugs.',
  },
};

export const cardio = {
  id: 'cardio', name: 'Cardiology', icon: '🫀', chapters: CARDIO_CHAPTERS,
  items: fromBank(CARDIO_BY_ID, cases, labels, contrasts),
};
