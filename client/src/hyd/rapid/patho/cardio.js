/**
 * HY Pathology Rapid · Cardiology: one short vignette per HY Pathology
 * Cardiology case (hyd/patho/cardio); each asks for the MECHANISM, with
 * the case's look-alikes as distractors (see ../fromBank.js). Topics follow
 * First Aid's cardiovascular chapter; all wording is original.
 * Run `node tools/hy-rapid-check.mjs`.
 */
import { PC_BY_ID, PC_CHAPTERS } from '../../patho/cardio/index.js';
import { fromBank } from '../fromBank.js';

const cases = {
  // ── Development & fetal circulation ───────────────────────────────────
  pc_neural_crest: [
    "Infant with 22q11 deletion: thymic aplasia, low calcium and truncus arteriosus. Shared developmental cause?",
    "Neural crest cells build the outflow tract septum, thymus and parathyroids.",
    ["Neural crest migrates into the truncus and bulbus cordis.", "Failure causes truncus, TGA and tetralogy.", "22q11 deletion links outflow defects with thymic and parathyroid loss."],
  ],
  pc_ap_spiral: [
    "Newborn of a diabetic mother: aorta from the RV, pulmonary trunk from the LV. Which step failed?",
    "A straight septum leaves each great artery on the wrong ventricle.",
    ["The aorticopulmonary septum normally spirals.", "A straight septum causes D-transposition.", "Survival needs a shunt such as a PDA."],
  ],
  pc_infundibular: [
    "Boot-shaped heart with RV outflow obstruction, VSD, overriding aorta and RVH. One shared error?",
    "One displaced septum causes all four features of tetralogy.",
    ["The infundibular septum shifts anterosuperiorly.", "It narrows the RV outflow and leaves a VSD below an overriding aorta.", "RVH follows the outflow obstruction."],
  ],
  pc_cushion: [
    "Infant with Down syndrome has a primum ASD, inlet VSD and a common AV valve. Mechanism?",
    "The endocardial cushions build the AV valves and the centre of the heart.",
    ["Cushions form the AV septum and parts of both AV valves.", "Failed fusion gives an AV septal defect.", "It is the classic defect in Down syndrome."],
  ],
  pc_pfo_fusion: [
    "Adult with a stroke after a long flight; bubble study shows a flap-like opening between the atria. Mechanism?",
    "The foramen ovale stays a flap if the two septa never seal.",
    ["Higher LA pressure at birth presses the septa together.", "Failure to fuse leaves a patent foramen ovale.", "Paradoxical emboli cross when right pressure rises."],
  ],
  pc_dynein: [
    "Man with sinusitis, bronchiectasis, infertility and a heart on the right. Molecular defect?",
    "Cilia that set left-right asymmetry also clear airways and move sperm.",
    ["Nodal cilia steer cardiac looping to the right.", "Primary ciliary dyskinesia causes situs inversus in half of cases.", "Dextrocardia with bronchiectasis and sinusitis is Kartagener syndrome."],
  ],
  pc_ductus_pge: [
    "Newborn with TGA turns grey as a vessel closes; an infusion reopens it. What keeps it open?",
    "PGE keeps the ductus open; indomethacin closes it.",
    ["High O2 and low PGE close the ductus after birth.", "PGE1 infusion reopens it in duct-dependent lesions.", "NSAIDs (indomethacin, ibuprofen) close a patent ductus."],
  ],
  pc_pphn: [
    "Term newborn after meconium aspiration: O2 lower in the leg than the right arm. Mechanism?",
    "Blood bypasses unopened lungs through the ductus and foramen.",
    ["Breathing and O2 normally lower pulmonary resistance at birth.", "If it stays high, flow shunts right-to-left through fetal channels.", "Pre-ductal O2 is higher than post-ductal."],
  ],
  pc_eisen_remodel: [
    "Adult with an unrepaired VSD now has cyanosis and clubbing. Why did the shunt reverse?",
    "Years of high flow thicken lung arterioles until right pressure wins.",
    ["Pulmonary arterioles undergo intimal and medial thickening.", "Pulmonary pressure exceeds systemic pressure.", "The shunt reverses to right-to-left (Eisenmenger)."],
  ],

  // ── Output, pressure & fluid ──────────────────────────────────────────
  pc_starling: [
    "Giving fluid raises end-diastolic volume and stroke volume rises with it. Principle?",
    "More stretch puts actin and myosin nearer their best overlap.",
    ["Higher preload raises stroke volume up to a point.", "The curve shifts up with more contractility.", "A failing heart has a flatter curve."],
  ],
  pc_pka_plb: [
    "Noradrenaline makes the heart beat harder and relax faster. Which intracellular step does both?",
    "PKA speeds SR Ca2+ uptake and raises Ca2+ entry.",
    ["Beta-1 receptors raise cAMP and activate PKA.", "Phosphorylated phospholamban releases SERCA, speeding relaxation.", "More L-type Ca2+ entry increases contraction."],
  ],
  pc_laplace: [
    "Dilated LV wall stress rises; hypertrophy brings it down. Which principle explains both?",
    "Wall stress = pressure x radius / (2 x wall thickness).",
    ["Larger radius raises wall stress and O2 demand.", "Thicker walls lower stress.", "Pressure overload leads to concentric hypertrophy."],
  ],
  pc_edema_hydro: [
    "Left HF causes pulmonary oedema; right HF causes ankle oedema. Starling force?",
    "Back pressure from the failing heart pushes fluid out of capillaries.",
    ["Pc rises when venous pressure rises.", "Causes: HF, venous obstruction, volume overload.", "The fluid is a protein-poor transudate."],
  ],
  pc_edema_oncotic: [
    "Child with nephrotic syndrome has puffy eyes and albumin of 1.6 g/dL. Starling force?",
    "Too little albumin lets fluid leave capillaries.",
    ["Plasma proteins hold fluid in vessels.", "Causes: nephrotic syndrome, cirrhosis, malnutrition.", "Oedema is generalised and pitting."],
  ],
  pc_lymph: [
    "After axillary node dissection her arm swells with thick, non-pitting skin. Mechanism?",
    "Protein left in the interstitium pulls fluid out of capillaries.",
    ["Lymphatics return leaked protein to the blood.", "Blockage raises interstitial oncotic pressure.", "Causes: node dissection, filariasis, tumour."],
  ],
  pc_permeability: [
    "Burns and sepsis cause oedema rich in protein. Starling change?",
    "Leaky capillaries let protein escape.",
    ["Kf rises and reflection coefficient falls.", "Causes: burns, sepsis, toxins, inflammation.", "The fluid is a protein-rich exudate."],
  ],
  pc_hpv: [
    "At altitude, lung arterioles constrict and pulmonary pressure rises. Mechanism?",
    "Lung vessels constrict to hypoxia, unlike systemic vessels.",
    ["It diverts blood away from poorly ventilated alveoli.", "Global hypoxia raises pulmonary pressure.", "Chronic hypoxia leads to cor pulmonale."],
  ],
  pc_baro: [
    "Standing up drops BP briefly, then HR rises and vessels constrict. Reflex?",
    "Stretch receptors in the carotid sinus and aortic arch keep BP stable.",
    ["Carotid sinus afferents use CN IX; aortic arch uses CN X.", "Low BP lowers firing, raising sympathetic output.", "It buffers short-term BP changes."],
  ],
  pc_cushing: [
    "Head injury: BP 210/110, HR 44 and irregular breathing. Reflex?",
    "Raised ICP raises BP, and the baroreceptors then slow the heart.",
    ["Raised ICP compresses arterioles and causes brainstem ischaemia.", "Sympathetic output raises BP.", "Baroreceptors respond with bradycardia; breathing becomes irregular."],
  ],
  pc_bnp: [
    "Patient with dyspnoea has a high BNP. What released it and what does it do?",
    "Stretched ventricles release BNP to promote salt loss and vasodilation.",
    ["Ventricular myocytes release BNP when stretched.", "It raises cGMP, causing natriuresis and vasodilation.", "A normal BNP helps rule out HF."],
  ],

  // ── Sounds, splits & waveforms ────────────────────────────────────────
  pc_s3: [
    "Man with dilated HF has a low-pitched sound just after S2. Cause?",
    "Blood rushes into an already full ventricle early in diastole.",
    ["Heard in early diastole during rapid filling.", "Normal in children and pregnancy.", "In adults suggests volume overload or dilated HF."],
  ],
  pc_s4: [
    "Woman with long-standing hypertension has a sound just before S1. Cause?",
    "The atrium pushes blood into a stiff, hypertrophied ventricle.",
    ["Heard in late diastole with the atrial kick.", "Causes: LVH, HCM, ischaemia.", "Absent in AF (no atrial contraction)."],
  ],
  pc_fixed_split: [
    "Young woman's S2 is split the same in inspiration and expiration. Mechanism?",
    "Constant right-sided overload keeps pulmonic closure late.",
    ["An ASD lets atrial pressures equalise.", "Breathing no longer changes right-sided volume.", "Pulmonic closure is constantly delayed."],
  ],
  pc_wide_split: [
    "Man with a right bundle branch block has a split S2 that widens further on inspiration. Mechanism?",
    "The RV empties late, so P2 comes even later.",
    ["Causes: RBBB, pulmonic stenosis.", "Split is present in expiration and widens with inspiration.", "Contrast with fixed (ASD) and paradoxical (LBBB, AS)."],
  ],
  pc_paradox_split: [
    "Man with severe aortic stenosis has S2 split in expiration that closes on inspiration. Mechanism?",
    "A2 falls after P2, so inspiration narrows the split.",
    ["Delayed LV emptying moves A2 after P2.", "Causes: aortic stenosis, LBBB.", "Inspiration delays P2, closing the gap."],
  ],
  pc_lv_volume_hcm: [
    "HCM murmur gets louder on standing and with Valsalva. Mechanism?",
    "Less venous return makes the LV smaller and the outflow narrower.",
    ["Less preload reduces LV volume.", "A smaller cavity brings the septum and mitral leaflet together.", "Squatting and handgrip make it softer."],
  ],
  pc_afterload_grip: [
    "Mitral regurgitation and VSD murmurs grow louder with sustained handgrip. Mechanism?",
    "Higher aortic pressure pushes more blood back through the leak.",
    ["Handgrip raises afterload.", "MR, AR and VSD murmurs get louder.", "AS and HCM murmurs get softer."],
  ],
  pc_inspiration_right: [
    "Tricuspid regurgitation murmur gets louder when the patient breathes in. Mechanism?",
    "Inspiration fills the right heart more.",
    ["Negative intrathoracic pressure raises venous return.", "Right-sided murmurs get louder on inspiration.", "Left-sided murmurs get louder on expiration."],
  ],
  pc_cannon: [
    "Complete heart block: giant a waves appear on the JVP at random. Mechanism?",
    "The atria sometimes squeeze against a shut tricuspid valve.",
    ["Atria and ventricles beat independently.", "Atrial contraction against a closed valve sends a wave up the neck.", "Also seen in VT and some junctional rhythms."],
  ],
  pc_y_absent: [
    "Tamponade: the JVP shows an x descent but no y descent. Mechanism?",
    "The RA cannot empty quickly when the RV is squeezed by fluid.",
    ["The y descent reflects RA emptying in early diastole.", "Pericardial fluid prevents early RV filling.", "Constrictive pericarditis shows a sharp y descent instead."],
  ],
  pc_opening_snap: [
    "Woman with rheumatic heart disease has a sharp sound after S2, then a rumble. Cause of the sound?",
    "Fused leaflet tips stop suddenly as the valve opens.",
    ["Commissural fusion stiffens the mitral valve.", "The snap follows S2 when LV pressure drops below LA pressure.", "Shorter S2-to-snap interval means more severe stenosis."],
  ],
  pc_knock: [
    "After TB pericarditis, a loud early diastolic sound appears. Cause?",
    "A rigid shell halts filling abruptly in early diastole.",
    ["Filling is fast at first, then stopped by the pericardium.", "The knock comes earlier than an S3.", "Seen in constrictive pericarditis."],
  ],
  pc_wide_pp: [
    "Bounding pulses, BP 160/40 and head bobbing with each beat. Mechanism?",
    "Blood leaking back in diastole lowers diastolic BP and raises stroke volume.",
    ["Aortic regurgitation lets blood flow back into the LV.", "Diastolic pressure falls and stroke volume rises.", "Other causes: hyperthyroidism, AV fistula, anaemia."],
  ],
  pc_pulsus_parvus: [
    "Older man with a weak, slow-rising carotid pulse and a late-peaking systolic murmur. Mechanism?",
    "A narrow valve slows and shrinks each pulse.",
    ["Aortic stenosis causes pulsus parvus et tardus.", "Ejection is slow and prolonged.", "The murmur peaks later as stenosis worsens."],
  ],

  // ── Action potentials & arrhythmias ───────────────────────────────────
  pc_plateau_ca: [
    "Ventricular muscle stops contracting in a Ca2+-free bath; skeletal muscle keeps going. Why?",
    "Cardiac contraction needs outside Ca2+ to trigger SR release.",
    ["L-type Ca2+ entry happens in the plateau (phase 2).", "It triggers Ca2+-induced Ca2+ release from the SR.", "Skeletal muscle links its voltage sensor to the SR mechanically."],
  ],
  pc_phase0_na: [
    "A drug slows the ventricular upstroke and widens QRS but spares the SA node upstroke. Which current?",
    "Myocyte upstroke is Na+; nodal upstroke is Ca2+.",
    ["Phase 0 in myocytes is fast Na+ entry.", "Nodal fast Na+ channels are inactivated.", "Class I drugs slow phase 0."],
  ],
  pc_funny: [
    "Ivabradine lowers HR without changing contractility. Which current does it block?",
    "The slope of phase 4 in the SA node sets HR.",
    ["The funny current is a mixed Na+/K+ current through HCN channels.", "ACh and adenosine flatten phase 4.", "Catecholamines steepen it."],
  ],
  pc_nodal_ca: [
    "Most of the PR interval is spent in the AV node, the slowest tissue. Why so slow?",
    "Nodal cells depolarise through slow Ca2+ channels.",
    ["Nodal phase 0 is L-type Ca2+ entry.", "The delay lets the ventricles fill.", "Verapamil and diltiazem slow it further."],
  ],
  pc_kent: [
    "Young man with a short PR and slurred QRS upstroke. Mechanism?",
    "A bundle of Kent pre-excites part of the ventricle.",
    ["An accessory pathway bypasses the AV node.", "ECG: delta wave, short PR, wide QRS.", "It can form a reentrant circuit with the node."],
  ],
  pc_avnrt: [
    "Regular narrow tachycardia at 180/min with a normal resting ECG, stopped by adenosine. Mechanism?",
    "Dual pathways inside the AV node form a loop.",
    ["The commonest cause of PSVT.", "Adenosine or vagal manoeuvres break it.", "No delta wave between attacks."],
  ],
  pc_pv_foci: [
    "Irregularly irregular rhythm; ablation isolates the veins entering the left atrium. Source?",
    "Muscle sleeves in the pulmonary veins fire the triggers of AF.",
    ["Most AF triggers arise near pulmonary vein ostia.", "Atrial dilation and fibrosis sustain it.", "Ablation isolates the pulmonary veins."],
  ],
  pc_cti_reentry: [
    "Sawtooth waves at 300/min; ablation of a line from tricuspid annulus to IVC cures it. Mechanism?",
    "One large circuit around the tricuspid annulus.",
    ["Atrial flutter is macroreentry.", "The cavotricuspid isthmus is the target.", "Atrial rate about 300/min, often 2:1 block."],
  ],
  pc_scar_reentry: [
    "Years after a large MI, regular wide-complex tachycardia with identical QRS. Mechanism?",
    "Slow conduction through surviving strands in scar forms a loop.",
    ["Monomorphic VT usually comes from scar.", "Seen after MI and in cardiomyopathy.", "Risk of sudden death; ICD may be needed."],
  ],
  pc_k_lqt: [
    "Deaf child with a QTc of 540 ms faints during exercise. Channel defect?",
    "Less outward K+ current delays phase 3.",
    ["Congenital long QT is usually K+ channel loss.", "Romano-Ward: dominant, no deafness.", "Jervell and Lange-Nielsen: recessive, with deafness."],
  ],
  pc_brugada_na: [
    "Man with coved ST elevation V1 to V3 and a pseudo-RBBB; father died in his sleep. Channel defect?",
    "Reduced Na+ current in the RV outflow tract triggers VF.",
    ["Brugada syndrome is autosomal dominant.", "More common in Asian men.", "ICD prevents sudden death."],
  ],
  pc_myocyte_conduction: [
    "In LBBB, why is the QRS 150 ms wide?",
    "The blocked ventricle is activated slowly cell to cell.",
    ["The Purkinje system is the fastest tissue.", "Cell-to-cell spread is much slower.", "The affected ventricle depolarises late."],
  ],
  pc_carotid_hyper: [
    "Elderly man faints in a tight collar; carotid massage causes a 5-second pause. Mechanism?",
    "Neck pressure fires the carotid sinus and triggers excess vagal output.",
    ["Afferent signals travel in CN IX.", "Vagal output blocks the AV node and slows the SA node.", "Vasodilation lowers BP further."],
  ],

  // ── Vessel wall ───────────────────────────────────────────────────────
  pc_foam: [
    "Young smoker's aorta shows flat yellow intimal streaks of lipid-filled macrophages. Mechanism?",
    "Macrophages swallow oxidised LDL in the intima.",
    ["Endothelial dysfunction lets LDL and monocytes in.", "Foam cells form fatty streaks.", "Fatty streaks can appear in young adults."],
  ],
  pc_pdgf: [
    "Carotid plaque has a thick fibrous cap of smooth muscle and collagen. What built the cap?",
    "Growth factors call smooth muscle cells from the media.",
    ["PDGF and FGF drive smooth muscle migration.", "Cells proliferate and lay down matrix.", "The cap covers a lipid core."],
  ],
  pc_hyaline: [
    "Diabetic, hypertensive kidney: arterioles with thick, glassy pink walls. Mechanism?",
    "Plasma proteins leak into the arteriolar wall.",
    ["Seen in benign hypertension and diabetes.", "Narrowed lumens cause nephrosclerosis.", "Contrast with onion-skin change in severe hypertension."],
  ],
  pc_onion: [
    "BP 240/140 with papilloedema; renal arterioles show concentric layers like an onion. Mechanism?",
    "Severe pressure drives concentric smooth muscle growth.",
    ["Hyperplastic arteriolosclerosis means severe hypertension.", "Arterioles may also show fibrinoid necrosis.", "Kidneys can fail acutely."],
  ],
  pc_cmd: [
    "Marfan aorta: fragmented elastic fibres and mucoid pools in the media. Process?",
    "A weak media dilates the ascending aorta and allows dissection.",
    ["It underlies thoracic aneurysm and dissection.", "Risks: Marfan, bicuspid valve, hypertension.", "Root dilation causes aortic regurgitation."],
  ],
  pc_vasa: [
    "Tabes dorsalis and an ascending aortic aneurysm with a tree-bark intima. Mechanism?",
    "Syphilis starves the media by narrowing the vasa vasorum.",
    ["Tertiary syphilis causes obliterative endarteritis.", "The ascending aorta and arch are hit.", "Valve ring dilation causes AR."],
  ],
  pc_aaa_transmural: [
    "Male smoker's infrarenal aneurysm shows inflammation through all three layers. Mechanism?",
    "Inflammatory enzymes digest elastin and collagen.",
    ["Smoking is the strongest risk factor.", "Most aneurysms are infrarenal.", "Matrix metalloproteinases weaken the wall."],
  ],
  pc_false_lumen: [
    "Hypertensive man with tearing back pain; CT shows two channels split by a flap. Mechanism?",
    "Blood tracks through a tear and splits the media.",
    ["Hypertension is the strongest risk factor.", "Type A involves the ascending aorta (surgery).", "Type B is managed with beta-blockers first."],
  ],
  pc_isthmus: [
    "Motorcyclist thrown at speed has a tear just distal to the left subclavian. Why there?",
    "The ligamentum arteriosum tethers the aorta at the isthmus.",
    ["Deceleration shears mobile arch from fixed descending aorta.", "Widened mediastinum on x-ray.", "Often fatal at the scene."],
  ],
  pc_steal_vert: [
    "Arm exercise causes vertigo; Doppler shows flow running down the vertebral artery. Mechanism?",
    "Low pressure beyond a subclavian stenosis pulls blood backward.",
    ["Stenosis is proximal to the vertebral origin.", "Arm BP differs by more than 15 mm Hg.", "Atherosclerosis is the usual cause."],
  ],
  pc_chol_emb: [
    "After angiography: blue toes, good pulses, rising creatinine; needle-shaped clefts on biopsy. Mechanism?",
    "Crystals from aortic plaque plug small arteries.",
    ["Often follows vascular procedures.", "Pulses remain because large vessels are open.", "Livedo, AKI and eosinophilia may occur."],
  ],
  pc_renin_fmd: [
    "Young woman with a beaded renal artery has high renin and aldosterone. Why is renin high?",
    "Low renal perfusion tells the kidney BP is low.",
    ["Juxtaglomerular cells sense low pressure.", "Renin raises angiotensin II and aldosterone.", "Causes: fibromuscular dysplasia, atherosclerosis."],
  ],
  pc_virchow: [
    "After hip surgery, a woman with factor V Leiden develops a calf DVT. Framework?",
    "Stasis, hypercoagulability and endothelial injury cause venous clots.",
    ["Stasis: surgery, travel, immobility.", "Hypercoagulability: factor V Leiden, pregnancy, OCPs.", "Endothelial injury exposes tissue factor."],
  ],

  // ── Ischaemia ─────────────────────────────────────────────────────────
  pc_demand: [
    "Chest pressure only when walking uphill; angiogram shows a smooth 75% stenosis. Mechanism?",
    "A fixed narrowing cannot meet a rise in demand.",
    ["Stable angina is reversible ischaemia without necrosis.", "Demand rises with HR, contractility, afterload.", "Rest or nitroglycerin relieves it."],
  ],
  pc_thrombus: [
    "Sudden chest pain at rest; angiogram shows a torn plaque cap with fresh clot. Mechanism?",
    "Rupture exposes the lipid core, triggering thrombosis.",
    ["Partial occlusion gives UA or NSTEMI.", "Complete occlusion gives STEMI.", "Antiplatelets and anticoagulants are key."],
  ],
  pc_spasm: [
    "Smoker with 5 am chest pain and transient ST elevation; normal coronaries. Mechanism?",
    "A normal artery briefly constricts.",
    ["Triggers: smoking, cocaine, triptans.", "Relieved by nitrates and CCBs.", "Non-selective beta-blockers can worsen it."],
  ],
  pc_subendo: [
    "Septic shock causes diffuse ST depression and inner-wall necrosis. Why that layer?",
    "The subendocardium is perfused last and squeezed most.",
    ["It lies furthest from the epicardial arteries.", "High wall pressure compresses inner vessels.", "Subendocardial infarct gives ST depression."],
  ],
  pc_coronary_steal: [
    "Dipyridamole stress test triggers ischaemia beyond a single severe stenosis. Mechanism?",
    "Healthy vessels dilate and take flow from beds already maximally dilated.",
    ["Vessels beyond a stenosis have no dilator reserve.", "Vasodilators shunt flow to normal areas.", "Basis of vasodilator stress testing."],
  ],
  pc_stunning: [
    "After an LAD is reopened in 30 minutes, the wall does not move for days, then recovers. Process?",
    "Brief ischaemia leaves living cells that work poorly for a while.",
    ["Follows brief acute ischaemia.", "Myocytes are alive; function returns on its own.", "Hibernation is the chronic counterpart."],
  ],
  pc_hibernation: [
    "Chronic multivessel disease: a wall moves poorly for months, then normally after bypass. Process?",
    "Viable muscle downregulates to match a chronically low supply.",
    ["Caused by chronic underperfusion.", "Viability scans show living tissue.", "Revascularisation restores function."],
  ],
  pc_papillary_supply: [
    "After an RCA infarct, the posteromedial papillary muscle tears but the anterolateral survives. Why?",
    "The posteromedial muscle relies on one artery; the anterolateral has two.",
    ["Posteromedial: PDA only.", "Anterolateral: LAD and circumflex.", "Rupture causes acute MR 2 to 7 days after MI."],
  ],

  // ── Infarct timeline ──────────────────────────────────────────────────
  pc_wavy: [
    "Man dies 2 hours after chest pain began. Heart looks normal; myocytes are thin and wavy. Change?",
    "In the first hours, dead fibres are stretched by beating neighbours.",
    ["Earliest change, 0 to 4 hours.", "Gross exam is normal.", "Early death is usually from arrhythmia."],
  ],
  pc_coag: [
    "MI 18 hours ago: pink myocytes without nuclei but with outlines kept, plus oedema. Change?",
    "Ischaemia denatures proteins but keeps cell shape.",
    ["Seen from 4 to 24 hours.", "Troponin rises from about 4 hours.", "Neutrophils follow at 1 to 3 days."],
  ],
  pc_contraction_band: [
    "After PCI reopens an artery at 6 hours, myocytes show dark transverse bands. Mechanism?",
    "Reperfusion floods damaged cells with Ca2+ and free radicals.",
    ["Contraction bands mark reperfusion injury.", "Ca2+ influx causes hypercontraction.", "Free radicals add damage."],
  ],
  pc_neutrophil: [
    "Two days after MI the infarct edge is crowded with neutrophils; he has a pericardial rub. Stage?",
    "Acute inflammation peaks 1 to 3 days after infarction.",
    ["Neutrophils enter from the surviving border.", "Fibrinous pericarditis can occur now.", "Necrosis is extensive."],
  ],
  pc_macrophage: [
    "Eight days after MI the free wall ruptures. Microscopy: macrophages eating dead myocytes. Why now?",
    "Dead tissue is cleared before collagen can reinforce it.",
    ["Days 3 to 14 are the window for rupture.", "Free wall, septum and papillary muscle can tear.", "Pseudoaneurysm can form."],
  ],
  pc_scar: [
    "Months after MI a thin grey-white wall bulges in systole with mural clot. Tissue?",
    "Dense collagen replaces the infarct and cannot contract.",
    ["Mature scar forms from 2 weeks to months.", "A true aneurysm is dyskinetic scar.", "Mural thrombus can embolise."],
  ],
  pc_dressler: [
    "Six weeks after cardiac surgery: fever, pleuritic pain and a rub. Mechanism?",
    "Immune complexes against exposed cardiac antigens inflame the pericardium.",
    ["Occurs weeks to months after MI or surgery.", "Autoimmune, not infectious.", "Treat with NSAIDs or colchicine."],
  ],

  // ── Myocardium & valves ───────────────────────────────────────────────
  pc_series: [
    "Chronic AR and alcoholic cardiomyopathy both give big, dilated ventricles. How do myocytes grow?",
    "Volume overload lengthens myocytes and enlarges the chamber.",
    ["Eccentric hypertrophy.", "Seen in volume overload and DCM.", "Wall thickness stays modest for chamber size."],
  ],
  pc_parallel: [
    "Severe AS gives a thick LV wall with a small cavity and S4. How do myocytes grow?",
    "Pressure overload widens myocytes and thickens the wall.",
    ["Concentric hypertrophy lowers wall stress.", "It stiffens the ventricle (diastolic dysfunction).", "Seen in hypertension and aortic stenosis."],
  ],
  pc_sarcomere_hcm: [
    "Teen athlete with asymmetric septal thickening and whorled, disorganised myocytes. Cause?",
    "An inherited sarcomere defect causes disarray and hypertrophy.",
    ["Autosomal dominant; beta-myosin heavy chain or MyBP-C.", "Myofibrillar disarray and fibrosis.", "Causes sudden death in young athletes."],
  ],
  pc_titin: [
    "Man with familial DCM and no toxic cause has a variant shortening a giant sarcomere spring. Gene?",
    "Truncated titin weakens the sarcomere.",
    ["TTN truncation is a leading genetic cause of DCM.", "Inheritance is often autosomal dominant.", "HCM is usually a myosin mutation instead."],
  ],
  pc_sam: [
    "HOCM: echo shows the anterior mitral leaflet swinging into the outflow tract in systole. Mechanism?",
    "Fast flow pulls the leaflet into a narrowed outflow tract.",
    ["Septal hypertrophy plus SAM obstructs outflow.", "It also causes MR.", "Lower preload worsens it."],
  ],
  pc_infiltration: [
    "Thick ventricular walls but low ECG voltage; Congo red apple-green deposits. Mechanism?",
    "Deposits thicken the wall without muscle.",
    ["Restrictive cardiomyopathy.", "Causes: amyloid, sarcoid, haemochromatosis.", "Diastolic dysfunction."],
  ],
  pc_eosinophil: [
    "Months of eosinophils over 1,500/uL then restrictive HF with mural thrombus. Mechanism?",
    "Eosinophil granule proteins damage the endomyocardium.",
    ["Loffler endocarditis.", "Hypereosinophilic syndrome.", "Fibrosis stiffens the heart."],
  ],
  pc_catechol: [
    "After bereavement: ST elevation, open coronaries, apical ballooning that recovers. Mechanism?",
    "A stress hormone surge stuns the apex.",
    ["Takotsubo cardiomyopathy.", "Usually older women.", "Function recovers in weeks."],
  ],
  pc_lymphocytic: [
    "Young adult after coxsackie illness with HF; biopsy shows lymphocytes around necrotic myocytes. Mechanism?",
    "T cells attack virus-infected myocytes.",
    ["Viral myocarditis.", "Can cause arrhythmias and DCM.", "Major cause of sudden death under 40."],
  ],
  pc_mimicry: [
    "Child 3 weeks after strep throat has carditis; Aschoff bodies, no bacteria in heart. Mechanism?",
    "Antibodies to strep M protein cross-react with heart tissue.",
    ["Type II hypersensitivity.", "Aschoff bodies and Anitschkow cells.", "Mitral valve is affected most."],
  ],
  pc_calcific: [
    "82-year-old with AS: tricuspid cusps with calcified nodules, no commissural fusion, normal serum Ca2+. Process?",
    "Years of stress injure the cusps, which then calcify.",
    ["Dystrophic calcification (normal serum Ca2+).", "A bicuspid valve calcifies a decade earlier.", "Rheumatic disease fuses commissures."],
  ],
  pc_myxomatous: [
    "Woman with Ehlers-Danlos has a midsystolic click; floppy leaflets with excess proteoglycan. Process?",
    "Weak connective tissue lets the leaflets stretch and prolapse.",
    ["Myxomatous degeneration causes MVP.", "Linked to Marfan and Ehlers-Danlos.", "Click is the chordae tensing."],
  ],
  pc_vegetation: [
    "Bicuspid valve, dental extraction, then weeks of fever; a mass of platelets, fibrin and bacteria. Mechanism?",
    "Bacteria get trapped in platelet-fibrin deposits on damaged endothelium.",
    ["Injured endothelium is the seed site.", "Causes regurgitation and emboli.", "Immune complexes cause GN and Osler nodes."],
  ],
  pc_marantic: [
    "Metastatic pancreatic cancer, stroke, small mitral vegetations, cultures negative. Mechanism?",
    "Cancer-related hypercoagulability builds sterile valve thrombi.",
    ["Nonbacterial thrombotic endocarditis.", "Vegetations embolise easily.", "Also seen in SLE (Libman-Sacks)."],
  ],
  pc_myxoma_il6: [
    "Woman with a left atrial mass has fever, weight loss and high ESR that resolve after excision. Mechanism?",
    "The tumour secretes a cytokine that causes systemic symptoms.",
    ["Myxoma is the commonest adult primary heart tumour.", "IL-6 drives fever and acute phase response.", "Ball-valve obstruction causes syncope."],
  ],

  // ── Failure, shock & pericardium ──────────────────────────────────────
  pc_raas: [
    "Low-output HF: renin, aldosterone, ADH and noradrenaline all high; ventricle remodels. Mechanism?",
    "The body treats low output as volume loss and over-compensates.",
    ["Fluid retention and vasoconstriction support BP short term.", "Long-term they remodel the heart.", "ACEi, ARB, ARNI, beta-blockers, MRA block it and save lives."],
  ],
  pc_redistribution: [
    "Left HF: breathless lying flat and wakes gasping 2 hours into sleep. Mechanism?",
    "Lying down shifts blood and oedema fluid into the chest.",
    ["Orthopnoea: immediate gravity effect.", "PND: oedema fluid reabsorbed over time.", "Both worsen pulmonary congestion."],
  ],
  pc_hf_cells: [
    "Lungs in chronic left HF: alveolar macrophages with Prussian blue-positive pigment. Mechanism?",
    "Red cells leak into alveoli and macrophages store the iron.",
    ["Raised pulmonary venous pressure causes microhaemorrhage.", "Haemosiderin-laden macrophages are HF cells.", "Seen in chronic left HF."],
  ],
  pc_nutmeg: [
    "Right HF: tender liver with dark red lobule centres and pale surroundings. Mechanism?",
    "High venous pressure congests the centre of each lobule first.",
    ["Raised CVP backs up through hepatic veins.", "Gives nutmeg liver.", "Rarely leads to cardiac cirrhosis."],
  ],
  pc_low_svr_highoutput: [
    "Wet beriberi: warm hands, wide pulse pressure, CO 10 L/min, yet oedema. Mechanism?",
    "Low vascular resistance forces a high output until the heart fails.",
    ["Causes: anaemia, thyrotoxicosis, beriberi, Paget, AV fistula.", "Congestion despite high CO.", "Warm extremities."],
  ],
  pc_preload_shock: [
    "Trauma: cold clammy skin, CVP 1, PCWP 3, high SVR. Primary problem?",
    "Too little volume fills the heart.",
    ["Low CVP and PCWP are primary.", "SVR rises as compensation.", "Causes: haemorrhage, dehydration, burns."],
  ],
  pc_pump_shock: [
    "After massive MI: pulmonary oedema, low cardiac index, PCWP 30. Primary problem?",
    "The pump fails, so output falls and pressure backs up.",
    ["Low CO with high PCWP.", "SVR rises; mixed venous O2 falls.", "Causes: MI, HF, valve failure."],
  ],
  pc_vasodil_shock: [
    "Bee sting: warm flushed skin, low BP, very low SVR, high CO. Primary problem?",
    "Vessels dilate widely so pressure falls.",
    ["Distributive shock: sepsis, anaphylaxis, neurogenic.", "Low SVR is primary.", "High mixed venous O2."],
  ],
  pc_equalisation: [
    "Uraemic effusion: RA, RV diastolic, PA diastolic and wedge pressures all about 20. Mechanism?",
    "Pericardial fluid sets the same pressure in every chamber.",
    ["Diastolic pressures equalise in tamponade.", "RA collapses in systole, RV in diastole.", "Treat with pericardiocentesis."],
  ],
  pc_pulsus: [
    "Tamponade: systolic BP drops 18 mm Hg on inspiration. Mechanism?",
    "RV filling pushes the septum into the LV.",
    ["Pulsus paradoxus is a fall of more than 10 mm Hg.", "Seen in tamponade, asthma, COPD, croup, OSA.", "Low pericardial compliance makes the ventricles compete."],
  ],
  pc_kussmaul: [
    "Calcified pericardium: JVP rises when he breathes in. Mechanism?",
    "The RV cannot take the extra venous return of inspiration.",
    ["Kussmaul sign.", "Seen in constrictive pericarditis and restrictive cardiomyopathy.", "Also right HF and massive PE."],
  ],
};

const labels = {
  pc_neural_crest: 'Failed neural crest migration',
  pc_infundibular: 'Displaced infundibular septum',
  pc_cushion: 'Failed endocardial cushion fusion',
  pc_pfo_fusion: 'Unfused septum primum and secundum',
  pc_dynein: 'Defective left-right dynein',
  pc_ductus_pge: 'PGE keeps the ductus open',
  pc_pphn: 'Pulmonary resistance fails to fall',
  pc_eisen_remodel: 'Pulmonary arteriolar remodelling',
  pc_pka_plb: 'PKA phosphorylates phospholamban',
  pc_laplace: 'Law of Laplace (wall stress)',
  pc_lymph: 'Blocked lymphatic drainage',
  pc_bnp: 'Stretch-induced BNP release',
  pc_s3: 'Rapid filling of a volume-loaded LV',
  pc_s4: 'Atrial kick into a stiff ventricle',
  pc_fixed_split: 'Constant right-sided volume overload',
  pc_wide_split: 'Delayed RV emptying',
  pc_lv_volume_hcm: 'Smaller LV narrows the outflow',
  pc_afterload_grip: 'Raised afterload drives backflow',
  pc_inspiration_right: 'More venous return to the right heart',
  pc_cannon: 'Atria contract against a shut valve',
  pc_y_absent: 'Fluid blocks early RA emptying',
  pc_opening_snap: 'Fused leaflet tips stop abruptly',
  pc_knock: 'Rigid pericardium halts filling',
  pc_wide_pp: 'Diastolic run-off into the LV',
  pc_pulsus_parvus: 'Fixed outflow obstruction',
  pc_plateau_ca: 'Ca2+-induced Ca2+ release',
  pc_phase0_na: 'Fast Na+ channels (phase 0)',
  pc_funny: 'Funny current (If)',
  pc_nodal_ca: 'Ca2+-dependent nodal upstroke',
  pc_kent: 'Accessory pathway',
  pc_avnrt: 'Reentry within the AV node',
  pc_pv_foci: 'Pulmonary vein ostial foci',
  pc_cti_reentry: 'Reentry around the tricuspid annulus',
  pc_k_lqt: 'K+ channel loss of function',
  pc_brugada_na: 'Na+ channel loss of function',
  pc_myocyte_conduction: 'Slow cell-to-cell conduction',
  pc_carotid_hyper: 'Exaggerated carotid sinus reflex',
  pc_foam: 'Foam cells from LDL uptake',
  pc_pdgf: 'PDGF-driven smooth muscle migration',
  pc_hyaline: 'Plasma protein leak into arterioles',
  pc_onion: 'Onion-skin smooth muscle growth',
  pc_vasa: 'Vasa vasorum endarteritis',
  pc_aaa_transmural: 'Transmural inflammation, matrix loss',
  pc_false_lumen: 'Intimal tear with a false lumen',
  pc_isthmus: 'Deceleration shear at the isthmus',
  pc_steal_vert: 'Reversed vertebral artery flow',
  pc_chol_emb: 'Cholesterol crystals in small arteries',
  pc_renin_fmd: 'Renal hypoperfusion releases renin',
  pc_demand: 'Fixed stenosis, demand mismatch',
  pc_thrombus: 'Plaque rupture with thrombus',
  pc_subendo: 'Subendocardium is perfused last',
  pc_coronary_steal: 'Vasodilator-induced coronary steal',
  pc_papillary_supply: 'Single-artery papillary supply',
  pc_wavy: 'Wavy stretched dead fibres',
  pc_contraction_band: 'Reperfusion Ca2+ influx and radicals',
  pc_neutrophil: 'Neutrophil infiltration',
  pc_macrophage: 'Macrophages soften the infarct',
  pc_scar: 'Contracted collagen scar',
  pc_dressler: 'Immune complexes to cardiac antigens',
  pc_series: 'Sarcomeres added in series',
  pc_parallel: 'Sarcomeres added in parallel',
  pc_sarcomere_hcm: 'Sarcomere mutation with disarray',
  pc_titin: 'Truncating titin mutation',
  pc_sam: 'Systolic anterior mitral motion',
  pc_infiltration: 'Infiltrating deposits stiffen the heart',
  pc_eosinophil: 'Eosinophil granule injury',
  pc_lymphocytic: 'Lymphocytic myocyte necrosis',
  pc_mimicry: 'Anti-M protein molecular mimicry',
  pc_calcific: 'Dystrophic calcification of cusps',
  pc_myxomatous: 'Myxomatous leaflet degeneration',
  pc_vegetation: 'Bacteria seed injured endothelium',
  pc_marantic: 'Sterile platelet thrombi on valves',
  pc_raas: 'RAAS and sympathetic activation',
  pc_redistribution: 'Supine redistribution of blood',
  pc_hf_cells: 'Haemosiderin-laden alveolar macrophages',
  pc_nutmeg: 'Centrilobular venous congestion',
  pc_low_svr_highoutput: 'Low SVR drives high output',
  pc_preload_shock: 'Loss of circulating volume',
  pc_pump_shock: 'Primary pump failure',
  pc_vasodil_shock: 'Systemic vasodilation',
  pc_equalisation: 'Equalised diastolic pressures',
  pc_pulsus: 'Inspiratory septal shift into the LV',
  pc_kussmaul: 'RV cannot take inspiratory return',
};

export const PATHO_CARDIO = fromBank(PC_BY_ID, cases, labels);
export { PC_CHAPTERS };
