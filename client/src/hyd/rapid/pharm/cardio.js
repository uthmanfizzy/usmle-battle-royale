/**
 * HY Pharmacology Rapid · Cardiology: one short vignette per HY
 * Pharmacology Cardiology drug card (hyd/pharm/cardio); each asks for the
 * DRUG, with the card's look-alikes as distractors (see ../fromBank.js).
 * Topics follow First Aid's cardiovascular pharmacology pages; all wording
 * is original. Run `node tools/hy-rapid-check.mjs`.
 */
import { RC_BY_ID, RC_CHAPTERS } from '../../pharm/cardio/index.js';
import { fromBank } from '../fromBank.js';

const cases = {
  // ── Hypertension by comorbidity ───────────────────────────────────────
  rc_thiazide: [
    "Hypertension plus osteoporosis and calcium kidney stones. Diuretic that keeps calcium in?",
    "Thiazides cut urinary calcium, helping bone and stones.",
    ["Thiazides block NaCl reabsorption in the DCT.", "They raise Ca2+ reabsorption.", "Side effects: high glucose, lipids, uric acid and Ca2+; low K+ and Na+."],
  ],
  rc_acei: [
    "Diabetic with hypertension and albuminuria. Drug that dilates the efferent arteriole?",
    "ACE inhibitors lower glomerular pressure and protect the diabetic kidney.",
    ["They block angiotensin I to II conversion.", "Side effects: cough, angioedema, hyperkalaemia.", "Teratogenic; avoid in bilateral renal artery stenosis."],
  ],
  rc_arb: [
    "ACE inhibitor caused a dry cough; he also has gout. RAAS blocker that helps excrete urate?",
    "ARBs block AT1 without raising bradykinin; losartan is mildly uricosuric.",
    ["No bradykinin rise, so little cough.", "Same kidney protection and hyperkalaemia as ACE inhibitors.", "Teratogenic."],
  ],
  rc_amlodipine: [
    "Hypertension with asthma and Raynaud. Drug that later causes ankle oedema and gum swelling?",
    "Dihydropyridine CCBs dilate arteries.",
    ["They block L-type Ca2+ channels in vascular smooth muscle.", "Uses: hypertension, angina, Raynaud.", "Side effects: oedema, flushing, gingival hyperplasia."],
  ],
  rc_labetalol: [
    "Pregnant at 32 weeks with BP 168/114. IV alpha-1 and beta blocker?",
    "Labetalol lowers BP without reflex tachycardia and is safe in pregnancy.",
    ["Blocks alpha-1 and beta receptors.", "Used in pregnancy and hypertensive emergency.", "Avoid in asthma and heart block."],
  ],
  rc_methyldopa: [
    "Pregnant woman on a central alpha-2 agonist develops a positive Coombs test. Drug?",
    "Methyldopa is safe in pregnancy but can cause autoimmune haemolysis.",
    ["Central alpha-2 agonist that lowers sympathetic outflow.", "Used for hypertension in pregnancy.", "Side effects: Coombs-positive haemolysis, sedation, lupus-like syndrome."],
  ],
  rc_phenoxybenzamine: [
    "Phaeochromocytoma before surgery. Irreversible alpha blocker started before any beta-blocker?",
    "Alpha blockade first, then beta blockade.",
    ["Irreversible non-selective alpha antagonist.", "Beta-blocker first risks unopposed alpha crisis.", "Side effects: orthostatic hypotension, reflex tachycardia."],
  ],

  // ── Emergencies & vasodilators ────────────────────────────────────────
  rc_nitroprusside: [
    "After 3 days of an IV NO donor for hypertensive emergency: confusion and lactic acidosis. Drug?",
    "Nitroprusside releases cyanide.",
    ["Releases NO directly, raising cGMP.", "Dilates arteries and veins equally.", "Cyanide toxicity: treat with hydroxocobalamin or thiosulfate."],
  ],
  rc_fenoldopam: [
    "Hypertensive emergency with kidney injury. IV D1 agonist that raises natriuresis?",
    "D1 agonism dilates renal arteries.",
    ["Dilates renal, splanchnic, coronary and peripheral arteries.", "Promotes natriuresis.", "Side effects: hypotension, tachycardia, flushing."],
  ],
  rc_clevidipine: [
    "IV dihydropyridine for hypertensive emergency, avoided in egg or soy allergy. Drug?",
    "Ultra-short IV CCB in a lipid emulsion.",
    ["Blocks L-type Ca2+ channels in arterioles.", "Cleared by blood esterases.", "Lipid vehicle: avoid in egg or soy allergy."],
  ],
  rc_hydralazine: [
    "Arteriolar dilator in a slow acetylator causes reflex tachycardia and anti-histone lupus. Drug?",
    "Hydralazine lowers afterload; pair with a beta-blocker.",
    ["Raises cGMP; arterioles more than veins.", "Safe in pregnancy.", "Side effects: reflex tachycardia, fluid retention, drug-induced lupus."],
  ],
  rc_nimodipine: [
    "Subarachnoid haemorrhage. Oral CCB to prevent delayed cerebral ischaemia?",
    "This CNS-penetrating dihydropyridine is used only after SAH.",
    ["Given for 21 days after SAH.", "Prevents delayed ischaemia from vasospasm.", "Not used for hypertension or angina."],
  ],
  rc_esmolol: [
    "Aortic dissection with HR 112. Ultra-short IV beta-1 blocker given before any vasodilator?",
    "Lower HR and shear first, then lower BP.",
    ["Cleared by red cell esterases; half-life about 9 minutes.", "Beta-1 selective.", "Vasodilator alone causes reflex tachycardia."],
  ],

  // ── Angina ────────────────────────────────────────────────────────────
  rc_nitroglycerin: [
    "Sublingual drug for angina that dilates veins more than arteries; avoid in RV infarct. Drug?",
    "Nitrates lower preload through NO.",
    ["Raises cGMP via NO.", "Side effects: headache, flushing, reflex tachycardia, methaemoglobinaemia.", "Contraindicated with PDE-5 inhibitors, RV infarct, HCM."],
  ],
  rc_ismn: [
    "Daily oral nitrate stops working when taken round the clock; needs a nitrate-free gap. Drug?",
    "Nitrate tolerance needs a daily break.",
    ["Long-acting oral nitrate for angina prevention.", "Tolerance develops with constant exposure.", "Monday disease: industrial tolerance lost over the weekend."],
  ],
  rc_ranolazine: [
    "Refractory angina, HR 52 and BP 98/60. Add-on that blocks late Na+ current?",
    "It cuts oxygen use without changing HR or BP.",
    ["Inhibits the late inward Na+ current.", "No effect on HR or BP.", "Side effects: QT prolongation, constipation, dizziness."],
  ],
  rc_diltiazem: [
    "Angina with severe asthma and HR 96. Non-dihydropyridine CCB that slows the heart?",
    "Non-DHP CCBs act like beta-blockers on the heart.",
    ["Slows SA and AV nodes and reduces contractility.", "No bronchospasm.", "Less constipation than verapamil."],
  ],
  rc_atenolol: [
    "Stable angina, HR 92, no asthma. Daily cardioselective beta-blocker?",
    "Beta-blockers lower HR, contractility and BP to cut demand.",
    ["First-line daily drug for stable angina.", "Beta-1 selective.", "Avoid in vasospastic angina."],
  ],
  rc_sildenafil: [
    "Man on nitroglycerin collapses with BP 70/40 after an erectile dysfunction pill. Pill?",
    "PDE-5 inhibitors plus nitrates cause severe hypotension.",
    ["Blocks cGMP breakdown.", "Avoid nitrates within 24 hours.", "Can cause blue-tinged vision."],
  ],

  // ── Heart failure ─────────────────────────────────────────────────────
  rc_sacval: [
    "HFrEF pill combining a neprilysin inhibitor with an ARB. Stop ACE inhibitor 36 h before. Drug?",
    "Raising natriuretic peptides lowers HFrEF mortality.",
    ["Neprilysin breaks down natriuretic peptides and bradykinin.", "Combined with valsartan because angiotensin II also rises.", "With an ACE inhibitor: angioedema."],
  ],
  rc_spironolactone: [
    "HFrEF drug that lowers mortality but causes gynaecomastia and K+ 5.7. Drug?",
    "Aldosterone blockade saves lives in HFrEF.",
    ["Aldosterone receptor antagonist.", "Also blocks androgen receptors.", "Hyperkalaemia, especially with ACE inhibitors."],
  ],
  rc_eplerenone: [
    "Gynaecomastia on spironolactone. Selective aldosterone blocker to switch to?",
    "Selective MR blockade without anti-androgen effects.",
    ["Keeps the HFrEF mortality benefit.", "No gynaecomastia.", "Still causes hyperkalaemia."],
  ],
  rc_furosemide: [
    "Acute pulmonary oedema. IV NKCC2 blocker that relieves symptoms but not mortality?",
    "Loop diuretics relieve congestion only.",
    ["Acts on the thick ascending limb.", "Side effects: ototoxicity, low K+ and Mg2+, gout.", "Increases urinary calcium."],
  ],
  rc_hydral_isdn: [
    "Black patient with HFrEF on full therapy. Arteriolar plus venous dilator combination?",
    "This combination lowers mortality in this group.",
    ["One drug lowers afterload, the other preload.", "Also used when RAAS blockers cannot be taken.", "Reduces symptoms and mortality."],
  ],
  rc_sglt2: [
    "HFrEF without diabetes. Drug blocking proximal tubule glucose reabsorption lowers mortality?",
    "SGLT2 inhibitors help HFrEF regardless of diabetes.",
    ["Glucose and sodium lost in urine.", "Lowers HF mortality and slows CKD.", "Side effects: genital yeast infection, euglycaemic DKA."],
  ],
  rc_carvedilol: [
    "Stable HFrEF. Beta-blocker that also blocks alpha-1, started low and titrated?",
    "Certain beta-blockers lower HFrEF mortality.",
    ["Carvedilol, metoprolol succinate, bisoprolol.", "Start when euvolaemic.", "Avoid in decompensated HF and shock."],
  ],
  rc_ivabradine: [
    "HFrEF in sinus rhythm, HR 82 on max beta-blocker. HCN channel blocker?",
    "Blocking If slows the SA node without changing contractility.",
    ["Inhibits the funny current.", "Needs sinus rhythm.", "Side effects: luminous phenomena, bradycardia."],
  ],

  // ── Inotropes & digoxin ───────────────────────────────────────────────
  rc_digoxin: [
    "HFrEF and AF, kidney decline, new verapamil: nausea, yellow vision, atrial tachycardia with block. Drug?",
    "Digoxin toxicity is precipitated by renal failure, low K+ and interacting drugs.",
    ["Blocks Na+/K+-ATPase, raising intracellular Ca2+.", "Vagal effect slows the AV node.", "Hyperkalaemia in toxicity predicts poor outcome."],
  ],
  rc_digifab: [
    "Digoxin overdose with K+ 6.4 and bidirectional VT. Specific treatment?",
    "Antibody fragments bind digoxin.",
    ["Also: slow K+ correction, pacer, Mg2+.", "Fab complexes are cleared by the kidneys.", "Avoid giving calcium."],
  ],
  rc_milrinone: [
    "Cardiogenic shock on high-dose carvedilol. Inotrope that raises cAMP without beta receptors?",
    "PDE-3 inhibition gives inotropy plus vasodilation.",
    ["Blocks cAMP breakdown.", "Works despite beta blockade.", "Side effects: hypotension, arrhythmias."],
  ],
  rc_dobutamine: [
    "Can't exercise for a stress test. IV beta-1 agonist to raise HR and contractility?",
    "Beta-1 agonism raises contractility and HR.",
    ["Used for stress echo and low-output HF.", "Needs working beta receptors.", "Vasodilator stress tests use coronary steal instead."],
  ],

  // ── Lipid-lowering drugs ──────────────────────────────────────────────
  rc_statin: [
    "Post-MI drug that blocks HMG-CoA reductase; myopathy when gemfibrozil is added. Drug?",
    "Statins raise LDL receptors and lower mortality in CAD.",
    ["Inhibit the rate-limiting step in cholesterol synthesis.", "Lower LDL most of all classes.", "Side effects: hepatotoxicity, myopathy (worse with fibrates)."],
  ],
  rc_resin: [
    "Powder that binds bile acids; raises triglycerides and blocks absorption of warfarin. Drug?",
    "Resins force the liver to use cholesterol for bile.",
    ["Interrupt enterohepatic circulation.", "Can raise TG.", "Reduce absorption of other drugs and fat-soluble vitamins."],
  ],
  rc_ezetimibe: [
    "LDL above goal on max statin. Tablet blocking cholesterol uptake at the brush border?",
    "Blocks intestinal cholesterol absorption.",
    ["Inhibits NPC1L1.", "Usually added to a statin.", "Rare raised LFTs and diarrhoea."],
  ],
  rc_fibrate: [
    "TG 1,600 mg/dL with pancreatitis. PPAR-alpha activator that later causes gallstones?",
    "Fibrates give the biggest TG fall.",
    ["Upregulate lipoprotein lipase.", "Cause cholesterol gallstones.", "Myopathy risk with statins."],
  ],
  rc_niacin: [
    "Lipid drug that raises HDL most and causes flushing prevented by aspirin. Drug?",
    "Prostaglandin flushing is the classic complaint.",
    ["Inhibits hormone-sensitive lipase in fat.", "Raises uric acid and glucose.", "Lowers LDL and TG."],
  ],
  rc_pcsk9: [
    "Familial hypercholesterolaemia on statin plus ezetimibe. Injectable antibody saving LDL receptors?",
    "Blocking PCSK9 keeps LDL receptors recycling.",
    ["Alirocumab and evolocumab.", "Large LDL fall.", "Few drug interactions."],
  ],
  rc_fish_oil: [
    "High TG in a patient on many interacting drugs. Capsules with a fishy aftertaste?",
    "Marine omega-3 fatty acids lower TG at high doses.",
    ["Reduce hepatic VLDL production.", "Minimal interactions.", "Side effects: nausea, fishy taste."],
  ],

  // ── Class I antiarrhythmics ───────────────────────────────────────────
  rc_quinidine: [
    "Class IA drug causes headache, tinnitus, thrombocytopenia and a long QT. Drug?",
    "Cinchonism is its signature toxicity.",
    ["Moderate Na+ block plus some K+ block.", "Prolongs AP, ERP and QT.", "Raises digoxin levels."],
  ],
  rc_procainamide: [
    "WPW with fast irregular wide complexes, stable. IV class IA drug?",
    "Avoid AV nodal blockers in WPW with AF.",
    ["Slows accessory pathway conduction.", "Long-term: SLE-like syndrome in slow acetylators.", "Unstable patients need cardioversion."],
  ],
  rc_disopyramide: [
    "Class IA drug worsens HF and causes urinary retention and dry mouth. Drug?",
    "Strong negative inotropy plus anticholinergic effects.",
    ["Can precipitate HF.", "Anticholinergic side effects.", "Used in obstructive HCM."],
  ],
  rc_lidocaine: [
    "VT hours after MI. Weak Na+ blocker targeting ischaemic tissue; overdose causes seizures. Drug?",
    "Class IB is best after MI.",
    ["Shortens the action potential.", "Binds depolarised ischaemic tissue best.", "Also treats digitalis-induced arrhythmias."],
  ],
  rc_flecainide: [
    "Paroxysmal AF in a structurally normal heart. Strong Na+ blocker, never after MI?",
    "Class IC is proarrhythmic in scarred hearts.",
    ["Strong Na+ block, minimal AP change.", "Prolongs ERP in AV node and bypass tracts.", "Contraindicated in structural or ischaemic disease."],
  ],

  // ── Classes II to IV & rescue drugs ───────────────────────────────────
  rc_metoprolol: [
    "AF rate control in an insulin user who stops noticing hypoglycaemia. Beta-1 blocker?",
    "Beta-blockers slow the AV node and mask hypoglycaemia.",
    ["Lower cAMP; flatter phase 4.", "Lengthen PR.", "Metoprolol can cause dyslipidaemia."],
  ],
  rc_propranolol: [
    "Vasospastic angina worsens after starting a non-selective beta-blocker for migraine. Drug?",
    "Blocking beta-2 leaves alpha constriction unopposed.",
    ["Non-selective beta-blocker.", "Can worsen vasospasm and asthma.", "Uses: migraine, tremor, thyrotoxicosis."],
  ],
  rc_glucagon: [
    "Metoprolol overdose: HR 34, BP 70/40, glucose 48. Hormone raising cAMP via its own receptor?",
    "It bypasses blocked beta receptors.",
    ["Beta-blocker overdose: glucagon, atropine, saline.", "Raises HR and contractility.", "Also raises glucose."],
  ],
  rc_atropine: [
    "Inferior MI with sinus bradycardia 38/min and BP 82/50. First drug?",
    "Muscarinic blockade removes vagal slowing.",
    ["First-line for symptomatic bradycardia.", "Blocks M2 receptors on the nodes.", "Pacing if it fails."],
  ],
  rc_amiodarone: [
    "Antiarrhythmic causing lung fibrosis, raised LFTs, hypothyroidism and blue-grey skin. Drug?",
    "Check PFTs, LFTs and TFTs.",
    ["Class III with class I, II and IV effects.", "About 40% iodine by weight.", "Corneal deposits and photosensitivity."],
  ],
  rc_sotalol: [
    "AF drug with K+ and beta blockade causes bradycardia and torsades as kidneys decline. Drug?",
    "Class III plus beta blockade, renally cleared.",
    ["Prolongs QT.", "Excess beta blockade slows HR.", "Dose by kidney function."],
  ],
  rc_ibutilide: [
    "Atrial flutter for 12 hours. IV class III drug for cardioversion; monitor 4 h for torsades?",
    "IV conversion of recent-onset AF or flutter.",
    ["Prolongs atrial refractoriness.", "Main risk: torsades.", "Correct Mg2+ and K+ first."],
  ],
  rc_verapamil: [
    "Rate control drug causing constipation, gum swelling, galactorrhoea and high digoxin. Drug?",
    "Class IV slows AV conduction.",
    ["Non-dihydropyridine CCB.", "Raises prolactin and digoxin levels.", "Avoid in WPW with AF."],
  ],
  rc_adenosine: [
    "Narrow-complex SVT; rapid IV push causes 10 s of flushing and doom; coffee blunts it. Drug?",
    "Briefly blocks the AV node by opening K+ channels.",
    ["Lasts about 15 seconds.", "Blunted by caffeine and theophylline.", "Side effects: flushing, chest pain, bronchospasm."],
  ],
  rc_magnesium: [
    "On erythromycin and ondansetron, QTc 560, polymorphic VT twisting around the baseline. First IV drug?",
    "Magnesium suppresses the triggers of torsades.",
    ["Given even if Mg2+ is normal.", "Also used in digoxin toxicity.", "Stop QT-prolonging drugs."],
  ],
};

export const PHARM_CARDIO = fromBank(RC_BY_ID, cases);
export { RC_CHAPTERS };
