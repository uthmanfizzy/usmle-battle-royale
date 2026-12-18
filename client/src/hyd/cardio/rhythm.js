/**
 * HY Diseases · Cardiology — rhythm: narrow and wide complex
 * tachycardias, pre-excitation, inherited channelopathies, premature
 * beats, heart blocks and the causes of syncope.
 * Case format: see hyd/immuno/immunoCases.js. Original wording.
 */
export default [
  // ── Narrow complex tachycardias ───────────────────────────────────────
  {
    id: 'cv_af', name: 'Atrial fibrillation', chapter: 'cv-rhythm', tag: 'Irregularly irregular, no P waves',
    s: 'A 74-year-old woman with **long-standing hypertension and an enlarged left atrium** has palpitations. Her pulse is **irregularly irregular at 130/min**, and ECG shows **no discrete P waves and an undulating baseline**. Her **jugular venous pulse has no a wave**. Last month she had a **sudden right-sided weakness that resolved**.',
    w: {
      'long-standing hypertension and an enlarged left atrium': 'A stretched, scarred atrium (hypertension, CAD, age) favours chaotic electrical activity.',
      'irregularly irregular at 130/min': 'Hundreds of disorganised atrial impulses reach the AV node at random, so ventricular beats have no pattern.',
      'no discrete P waves and an undulating baseline': 'There is no coordinated atrial depolarisation, only fibrillatory waves.',
      'jugular venous pulse has no a wave': 'The a wave is atrial contraction, which is lost when the atria quiver.',
      'sudden right-sided weakness that resolved': 'Stasis in the left atrial appendage forms clots that embolise to the brain.',
    },
    x: 'Atrial fibrillation is an irregularly irregular rhythm with no discrete P waves. Triggers usually come from foci near the pulmonary vein ostia in the left atrium. Risk factors include hypertension, CAD, older age and atrial dilation. Stasis in the left atrial appendage, the most common site of thrombus, predisposes to stroke. Management (ABCD) uses anticoagulation, beta-blockers, calcium channel blockers and digoxin, plus cardioversion or ablation.',
    hy: ['Atrial fibrillation: irregularly irregular, no P waves, no a wave; clots form in the left atrial appendage and cause stroke.'],
    lookalikes: {
      cv_mat: 'Multifocal atrial tachycardia is also irregular, but each beat has a P wave, with at least three different shapes.',
      cv_flutter: 'Atrial flutter is regular, with sawtooth flutter waves.',
      cv_psvt: 'PSVT is a regular narrow complex tachycardia that starts and stops suddenly.',
    },
    vs: 'cv_mat',
  },
  {
    id: 'cv_mat', name: 'Multifocal atrial tachycardia', chapter: 'cv-rhythm', tag: 'Three or more P wave shapes',
    s: 'A 70-year-old man in hospital with an **exacerbation of severe COPD** has an irregular pulse of 120/min. ECG shows an **irregular rhythm in which every QRS has a P wave before it, but the P waves come in at least three different shapes** and the PR intervals vary.',
    w: {
      'exacerbation of severe COPD': 'Hypoxia, acidosis and stretched right atria in lung disease (and heart failure) excite several atrial foci.',
      'irregular rhythm in which every QRS has a P wave before it, but the P waves come in at least three different shapes': 'Several separate ectopic atrial foci fire in turn, each making its own P wave.',
    },
    x: 'Multifocal atrial tachycardia is an irregularly irregular rhythm with at least three distinct P wave morphologies, caused by multiple ectopic foci in the atria. It is linked to underlying illness, especially COPD, pneumonia and heart failure; treating the underlying disease is the key step.',
    hy: ['MAT: irregular rhythm with at least 3 distinct P wave shapes, classically in severe COPD.'],
    lookalikes: {
      cv_af: 'Atrial fibrillation has no discernible P waves at all.',
      cv_flutter: 'Atrial flutter has uniform sawtooth waves from one reentrant circuit.',
      cv_pac: 'Premature atrial contractions are occasional early beats in an otherwise regular sinus rhythm.',
    },
    vs: 'cv_af',
  },
  {
    id: 'cv_flutter', name: 'Atrial flutter', chapter: 'cv-rhythm', tag: 'Sawtooth waves, reentry around the tricuspid annulus',
    s: 'A 65-year-old man has a **regular pulse of exactly 150/min**. ECG leads II, III and aVF show **identical rapid atrial waves in a sawtooth pattern at 300/min**, with **two atrial waves for every QRS**. The electrophysiologist plans to ablate the **tissue between the tricuspid annulus and the IVC**.',
    w: {
      'regular pulse of exactly 150/min': 'An atrial rate of about 300 with 2:1 block gives a ventricular rate near 150.',
      'identical rapid atrial waves in a sawtooth pattern at 300/min': 'One large reentrant circuit fires the atria in the same way every time.',
      'two atrial waves for every QRS': 'The AV node cannot conduct every impulse, so a fixed fraction gets through.',
      'tissue between the tricuspid annulus and the IVC': 'The cavotricuspid isthmus is part of the circuit, so ablating it cures the flutter.',
    },
    x: 'Atrial flutter is a rapid succession of identical atrial depolarisations from a reentry circuit, usually around the tricuspid annulus, giving a sawtooth pattern. With 2:1 conduction the ventricular rate is often about 150. It is treated like atrial fibrillation (rate control, rhythm control, anticoagulation), with catheter ablation of the cavotricuspid isthmus as a cure.',
    hy: ['Atrial flutter: regular sawtooth waves from reentry around the tricuspid annulus; cured by ablating between the tricuspid annulus and IVC.'],
    lookalikes: {
      cv_af: 'Atrial fibrillation is irregularly irregular with no organised atrial waves.',
      cv_psvt: 'PSVT has no visible sawtooth waves; it is reentry through the AV node.',
      cv_mat: 'MAT is irregular with several different P wave shapes.',
    },
    vs: 'cv_af',
  },
  {
    id: 'cv_psvt', name: 'Paroxysmal supraventricular tachycardia', chapter: 'cv-rhythm', tag: 'AV nodal reentry',
    s: 'A 28-year-old woman has **sudden palpitations that started abruptly mid-sentence**, with lightheadedness and sweating. ECG shows a **regular narrow complex tachycardia at 190/min** with no visible P waves. It **stops abruptly after she bears down, or with a rapid IV push of a drug that causes brief chest discomfort**.',
    w: {
      'sudden palpitations that started abruptly mid-sentence': 'A reentrant circuit switches on with a single premature beat, so onset is sudden.',
      'regular narrow complex tachycardia at 190/min': 'The circuit runs through the AV node and activates the ventricles normally, so QRS is narrow.',
      'stops abruptly after she bears down, or with a rapid IV push of a drug that causes brief chest discomfort': 'Vagal manoeuvres and adenosine slow AV nodal conduction and break the circuit.',
    },
    x: 'Paroxysmal supraventricular tachycardia is most often caused by a reentrant tract between atrium and ventricle, usually within the AV node. It presents with sudden palpitations, lightheadedness and sweating. Slowing AV nodal conduction with vagal manoeuvres or adenosine terminates it, and catheter ablation is the definitive treatment.',
    hy: ['PSVT: sudden regular narrow complex tachycardia from AV nodal reentry; stop it with vagal manoeuvres or adenosine, cure with ablation.'],
    lookalikes: {
      cv_flutter: 'Atrial flutter shows sawtooth flutter waves; adenosine only reveals them briefly.',
      cv_wpw: 'WPW shows a delta wave and short PR between attacks, and AV nodal blockers should be avoided.',
      cv_vt: 'Ventricular tachycardia has a WIDE QRS.',
    },
    vs: 'cv_wpw',
  },
  {
    id: 'cv_wpw', name: 'Wolff-Parkinson-White syndrome', chapter: 'cv-rhythm', tag: 'Bundle of Kent pre-excitation',
    s: 'A 19-year-old athlete has recurrent racing heartbeats. His resting ECG shows a **short PR interval and a slurred upstroke to a slightly wide QRS**. The cardiologist warns that **verapamil or adenosine could be dangerous** for him and gives **procainamide** during an attack.',
    w: {
      'short PR interval and a slurred upstroke to a slightly wide QRS': 'An accessory pathway bypasses the slow AV node, so part of the ventricle is activated early: the delta wave.',
      'verapamil or adenosine could be dangerous': 'Blocking the AV node pushes impulses down the fast accessory path, which in atrial fibrillation can trigger ventricular fibrillation.',
      'procainamide': 'Procainamide (or ibutilide) slows conduction in the accessory pathway itself.',
    },
    x: 'Wolff-Parkinson-White is the most common ventricular pre-excitation syndrome. An abnormal fast accessory pathway (bundle of Kent) from atria to ventricle bypasses the AV node, so the ventricles partly depolarise early: a delta wave, a wide QRS and a short PR. It can set up a reentry circuit causing SVT. Treat with procainamide or ibutilide and avoid AV nodal blockers (adenosine, CCBs, beta-blockers).',
    hy: ['WPW: bundle of Kent gives a delta wave, short PR and wide QRS; treat with procainamide and avoid AV nodal blockers.'],
    lookalikes: {
      cv_psvt: 'Ordinary AV nodal reentry has a normal ECG between attacks and responds safely to adenosine.',
      cv_lbbb: 'Bundle branch block widens the QRS but leaves the PR interval normal.',
      cv_ebstein: 'Ebstein anomaly can carry an accessory pathway, but its defining lesion is a displaced tricuspid valve.',
    },
    vs: 'cv_psvt',
  },

  // ── Wide complex tachycardias and channelopathies ─────────────────────
  {
    id: 'cv_vt', name: 'Ventricular tachycardia', chapter: 'cv-rhythm', tag: 'Regular wide complex tachycardia from scar',
    s: 'A 68-year-old man who had a **large anterior MI 2 years ago with a scarred LV** has palpitations and near-fainting. ECG shows a **regular wide complex tachycardia at 180/min with identical complexes** and no relation to P waves.',
    w: {
      'large anterior MI 2 years ago with a scarred LV': 'Scar creates zones of slow conduction around which reentry circuits form.',
      'regular wide complex tachycardia at 180/min with identical complexes': 'The impulse starts in the ventricle and spreads cell to cell, outside the His-Purkinje system, so QRS is wide and uniform.',
    },
    x: 'Ventricular tachycardia is a usually regular wide complex rhythm faster than 100/min that begins below the AV node. It is most often due to structural heart disease, such as cardiomyopathy or scar after MI, and carries a high risk of sudden cardiac death. Amiodarone or sotalol can treat it, and an ICD prevents death.',
    hy: ['Ventricular tachycardia: regular wide QRS tachycardia, usually from post-MI scar or cardiomyopathy; high risk of sudden death.'],
    lookalikes: {
      cv_torsades: 'Torsades is polymorphic, twisting around the baseline, on a background of a long QT.',
      cv_vf: 'VF is a disorganised rhythm with no identifiable QRS complexes and no pulse.',
      cv_psvt: 'PSVT has a narrow QRS because the ventricles are activated normally.',
    },
    vs: 'cv_torsades',
  },
  {
    id: 'cv_torsades', name: 'Torsades de pointes', chapter: 'cv-rhythm', tag: 'Polymorphic VT on a long QT',
    s: 'A 45-year-old woman in hospital receives **IV ondansetron and haloperidol plus a fluoroquinolone**. Her **potassium and magnesium are low**. She faints, and the monitor shows a **wide complex tachycardia whose complexes swing above and below the baseline in a twisting pattern**. She responds to **IV magnesium sulfate**.',
    w: {
      'IV ondansetron and haloperidol plus a fluoroquinolone': 'Antiemetics, antipsychotics and antibiotics like these block K+ channels and prolong the QT.',
      'potassium and magnesium are low': 'Low K+, Mg2+ and Ca2+ slow repolarisation further and make early afterdepolarisations likely.',
      'wide complex tachycardia whose complexes swing above and below the baseline in a twisting pattern': 'The QRS axis rotates continuously: polymorphic VT, twisting of the points.',
      'IV magnesium sulfate': 'Magnesium suppresses the early afterdepolarisations that trigger the rhythm.',
    },
    x: 'Torsades de pointes is polymorphic ventricular tachycardia with shifting sinusoidal waveforms, which may degenerate into VF. A long QT predisposes to it: congenital long QT, bradycardia, drugs (class IA and III antiarrhythmics, macrolides, fluoroquinolones, antipsychotics, TCAs, ondansetron, fluconazole, methadone, protease inhibitors) and low K+, Mg2+ or Ca2+. Treat stable patients with magnesium sulfate and unstable ones with defibrillation.',
    hy: ['Torsades: polymorphic VT on a long QT (drugs, low K+, Mg2+, Ca2+); give IV magnesium sulfate, defibrillate if unstable.'],
    lookalikes: {
      cv_vt: 'Monomorphic VT has identical complexes from a scar circuit, with a normal baseline QT.',
      cv_vf: 'VF has no identifiable complexes at all.',
      cv_romano_ward: 'Romano-Ward syndrome is an inherited long QT; this woman acquired hers from drugs and electrolytes.',
    },
    vs: 'cv_romano_ward',
  },
  {
    id: 'cv_vf', name: 'Ventricular fibrillation', chapter: 'cv-rhythm', tag: 'Disorganised rhythm, no output',
    s: 'A 59-year-old man collapses in an airport. He has **no pulse and is not breathing**. The defibrillator pads show **chaotic, irregular waves with no identifiable QRS complexes, P waves or T waves**. Bystanders start **CPR and deliver a shock**.',
    w: {
      'no pulse and is not breathing': 'The ventricles quiver without contracting, so cardiac output stops at once.',
      'chaotic, irregular waves with no identifiable QRS complexes, P waves or T waves': 'Countless wavelets of activity run through the ventricles with no organised depolarisation.',
      'CPR and deliver a shock': 'It is fatal within minutes unless CPR maintains some flow and defibrillation resets the rhythm.',
    },
    x: 'Ventricular fibrillation is a disorganised rhythm with no identifiable waves and no cardiac output. It is the most common mechanism of sudden cardiac death (death within an hour of symptoms), which is linked to CAD in up to 70% of cases, and to cardiomyopathies, myocarditis and channelopathies. It is fatal without immediate CPR and defibrillation; an ICD prevents recurrence.',
    hy: ['VF: chaotic rhythm with no identifiable waves; the usual mechanism of sudden cardiac death; needs immediate CPR and defibrillation.'],
    lookalikes: {
      cv_vt: 'VT has organised wide complexes and may still produce a pulse.',
      cv_torsades: 'Torsades has twisting but recognisable QRS complexes and can degenerate into VF.',
      cv_complete_block: 'Complete heart block gives a slow escape rhythm with P waves marching through, not chaotic activity.',
    },
    vs: 'cv_vt',
  },
  {
    id: 'cv_brugada', name: 'Brugada syndrome', chapter: 'cv-rhythm', tag: 'Na+ channel loss of function',
    s: 'A 35-year-old man of **Southeast Asian descent** whose **brother died suddenly in his sleep** has a fainting episode. ECG shows a **right bundle branch block-like pattern with coved ST elevation in V1 to V3**. Genetic testing finds a **loss-of-function variant in a cardiac sodium channel**.',
    w: {
      'Southeast Asian descent': 'It is more prevalent in Asian men.',
      'brother died suddenly in his sleep': 'It is autosomal dominant and causes sudden death from VF, often during sleep.',
      'right bundle branch block-like pattern with coved ST elevation in V1 to V3': 'Abnormal repolarisation in the right ventricular outflow tract gives this characteristic pseudo-RBBB pattern.',
      'loss-of-function variant in a cardiac sodium channel': 'Reduced inward Na+ current is the most common cause.',
    },
    x: 'Brugada syndrome is an autosomal dominant channelopathy, most commonly a loss-of-function mutation in cardiac Na+ channels, and is more prevalent in Asian males. The ECG shows a pseudo-right bundle branch block with ST elevation in V1 to V3. It carries a risk of ventricular arrhythmia and sudden death, prevented with an ICD.',
    hy: ['Brugada: autosomal dominant Na+ channel loss of function, pseudo-RBBB with ST elevation in V1 to V3, sudden death; ICD.'],
    lookalikes: {
      cv_romano_ward: 'Romano-Ward is a long QT from K+ channel loss, without ST elevation in V1 to V3.',
      cv_stemi_anterior: 'An anterior STEMI has chest pain, a rising troponin and a blocked LAD.',
      cv_hcm: 'Hypertrophic cardiomyopathy causes sudden death with a thick septum and a systolic murmur on exam.',
    },
    vs: 'cv_romano_ward',
  },
  {
    id: 'cv_romano_ward', name: 'Romano-Ward syndrome', chapter: 'cv-rhythm', tag: 'Autosomal dominant long QT, normal hearing',
    s: 'A 14-year-old girl **faints while swimming** and again when **startled by her alarm clock**. Her **hearing is normal**. ECG shows a **QTc of 510 ms**, and her **father and aunt have the same ECG finding**. Testing shows a **K+ channel loss-of-function mutation**.',
    w: {
      'faints while swimming': 'Exercise and adrenergic surges trigger torsades in those with a long QT.',
      'startled by her alarm clock': 'Sudden loud noises can trigger arrhythmia in some long QT subtypes.',
      'hearing is normal': 'The pure cardiac phenotype has no deafness, which separates it from the recessive form.',
      'QTc of 510 ms': 'Slow repolarisation prolongs the QT and predisposes to early afterdepolarisations.',
      'father and aunt have the same ECG finding': 'Two generations affected fits autosomal dominant inheritance.',
      'K+ channel loss-of-function mutation': 'Less outward K+ current delays phase 3 repolarisation.',
    },
    x: 'Congenital long QT syndrome is most often due to loss of function of K+ channels, which delays repolarisation and raises the risk of torsades and sudden death. Romano-Ward syndrome is autosomal dominant with a pure cardiac phenotype and no deafness. Jervell and Lange-Nielsen syndrome is autosomal recessive with sensorineural deafness.',
    hy: ['Romano-Ward: autosomal dominant congenital long QT with normal hearing; Jervell and Lange-Nielsen is recessive with deafness.'],
    lookalikes: {
      cv_jln: 'Jervell and Lange-Nielsen syndrome also prolongs the QT, but it is recessive and comes with congenital deafness.',
      cv_brugada: 'Brugada syndrome is a Na+ channel defect with ST elevation in V1 to V3 and a normal QT.',
      cv_torsades: 'Acquired torsades follows QT-prolonging drugs or low electrolytes, without a family pattern.',
    },
    vs: 'cv_jln',
  },
  {
    id: 'cv_jln', name: 'Jervell and Lange-Nielsen syndrome', chapter: 'cv-rhythm', tag: 'Recessive long QT with deafness',
    s: 'A 6-year-old boy who has been **deaf since birth** faints during a race at school. ECG shows a **markedly prolonged QT interval**. His **parents are first cousins with normal hearing and normal ECGs**.',
    w: {
      'deaf since birth': 'The same K+ channel is needed for endolymph production in the inner ear, so loss of it causes sensorineural deafness.',
      'markedly prolonged QT interval': 'Loss of K+ channel function slows repolarisation, putting him at risk of torsades.',
      'parents are first cousins with normal hearing and normal ECGs': 'Unaffected carrier parents who are related point to autosomal recessive inheritance.',
    },
    x: 'Jervell and Lange-Nielsen syndrome is an autosomal recessive congenital long QT syndrome caused by loss of function of K+ channels. Besides the long QT and risk of torsades and sudden death, it causes sensorineural deafness because the same channel helps make endolymph.',
    hy: ['Jervell and Lange-Nielsen: autosomal recessive long QT with sensorineural deafness.'],
    lookalikes: {
      cv_romano_ward: 'Romano-Ward syndrome is the dominant long QT with normal hearing.',
      cv_brugada: 'Brugada syndrome shows ST elevation in V1 to V3 and no deafness.',
      cv_complete_block: 'Congenital complete heart block, linked to maternal lupus, causes slow rates, not a long QT with deafness.',
    },
    vs: 'cv_romano_ward',
  },
  {
    id: 'cv_pvc', name: 'Premature ventricular contraction', chapter: 'cv-rhythm', tag: 'Early wide beat with no P wave',
    s: 'A 50-year-old man notices **occasional skipped beats**. His ECG shows sinus rhythm with **an early, wide, bizarre QRS that has no P wave before it**, followed by a pause. The **pulse after that early beat is weak**.',
    w: {
      'occasional skipped beats': 'The early beat is weak and the pause after it is felt as a skipped beat.',
      'an early, wide, bizarre QRS that has no P wave before it': 'An ectopic focus in the ventricle fires before the sinus node and spreads cell to cell.',
      'pulse after that early beat is weak': 'Diastole is cut short, so less filling means a smaller stroke volume.',
    },
    x: 'A premature ventricular contraction is an ectopic beat from the ventricle rather than the SA node. The QRS is wide with no preceding P wave. The shortened diastolic filling time reduces stroke volume for that beat. The outlook depends mainly on any underlying heart disease.',
    hy: ['PVC: early wide QRS with no P wave and a smaller stroke volume; prognosis depends on underlying heart disease.'],
    lookalikes: {
      cv_pac: 'A premature atrial contraction is early but narrow, with a P wave before it.',
      cv_vt: 'VT is a run of many consecutive wide beats.',
      cv_mobitz2: 'Mobitz II drops a beat: a P wave with no QRS after it.',
    },
    vs: 'cv_pac',
  },
  {
    id: 'cv_pac', name: 'Premature atrial contraction', chapter: 'cv-rhythm', tag: 'Early narrow beat with a P wave',
    s: 'A 26-year-old graduate student who drinks **six espressos a day** feels **occasional flutters in her chest**. ECG shows sinus rhythm with **an early narrow QRS preceded by an oddly shaped P wave**.',
    w: {
      'six espressos a day': 'Increased adrenergic drive (caffeine, stress) excites ectopic atrial foci.',
      'occasional flutters in her chest': 'Single early beats are felt as flutters or a thump.',
      'an early narrow QRS preceded by an oddly shaped P wave': 'The beat starts in an atrial focus (abnormal P) but is conducted normally through the AV node and His-Purkinje system (narrow QRS).',
    },
    x: 'A premature atrial contraction is an extra beat from an ectopic atrial focus instead of the SA node, often due to increased adrenergic drive such as caffeine. The ECG shows a narrow QRS with a preceding (often abnormal) P wave. It is benign but can raise the risk of atrial fibrillation and flutter.',
    hy: ['PAC: early narrow QRS with a preceding P wave, often from caffeine; benign but may raise the risk of AF and flutter.'],
    lookalikes: {
      cv_pvc: 'A PVC is wide with no preceding P wave.',
      cv_af: 'Atrial fibrillation is continuously irregular with no P waves.',
      cv_mat: 'MAT is a sustained tachycardia with three or more P wave shapes, in sick patients.',
    },
    vs: 'cv_pvc',
  },

  // ── Blocks, slow rhythms and syncope ──────────────────────────────────
  {
    id: 'cv_sick_sinus', name: 'Sick sinus syndrome', chapter: 'cv-block', tag: 'Age-related SA node degeneration',
    s: 'An 82-year-old woman has **episodes of dizziness and fatigue**. Holter monitoring shows **slow sinus rhythm, pauses where the P wave comes late or not at all**, and **narrow escape beats with no P waves** during the pauses.',
    w: {
      'episodes of dizziness and fatigue': 'Slow rates and pauses lower cardiac output and brain perfusion.',
      'slow sinus rhythm, pauses where the P wave comes late or not at all': 'A degenerating SA node fires slowly, late (sinus pause) or not at all (sinus arrest).',
      'narrow escape beats with no P waves': 'When the SA node fails, the AV junction takes over as a backup pacemaker.',
    },
    x: 'Sick sinus syndrome is age-related degeneration of the SA node. The ECG can show bradycardia, sinus pauses (delayed P waves), sinus arrest (dropped P waves) and junctional escape beats. Symptomatic patients need a pacemaker.',
    hy: ['Sick sinus syndrome: SA node degeneration in older adults causing bradycardia, sinus pauses or arrest and junctional escape beats.'],
    lookalikes: {
      cv_complete_block: 'Complete heart block has regular P waves that are not conducted to the ventricles.',
      cv_mobitz1: 'Mobitz I is a problem in the AV node with progressive PR lengthening, not missing P waves.',
      cv_carotid_sinus: 'Carotid sinus hypersensitivity causes pauses only when the neck is pressed.',
    },
    vs: 'cv_complete_block',
  },
  {
    id: 'cv_first_degree', name: 'First-degree AV block', chapter: 'cv-block', tag: 'PR over 200 ms, every beat conducted',
    s: 'A healthy 30-year-old marathon runner has an ECG at a sports physical. Every **P wave is followed by a QRS**, but the **PR interval is a constant 260 ms**. He has **no symptoms**.',
    w: {
      'P wave is followed by a QRS': 'No beats are dropped: every atrial impulse still reaches the ventricles.',
      'PR interval is a constant 260 ms': 'Conduction through the AV node is slowed but steady (normal PR is 120 to 200 ms).',
      'no symptoms': 'High vagal tone in trained athletes commonly slows AV conduction; it is benign.',
    },
    x: 'First-degree AV block is a prolonged PR interval over 200 ms with every P wave conducted. It is benign and asymptomatic, often from high vagal tone or AV nodal drugs, and needs no treatment.',
    hy: ['First-degree AV block: PR above 200 ms with no dropped beats; benign, no treatment needed.'],
    lookalikes: {
      cv_mobitz1: 'Mobitz I lengthens the PR progressively until a beat is dropped.',
      cv_mobitz2: 'Mobitz II drops beats with no change in the PR beforehand.',
      cv_wpw: 'WPW SHORTENS the PR interval with a delta wave.',
    },
    vs: 'cv_mobitz1',
  },
  {
    id: 'cv_mobitz1', name: 'Second-degree AV block, Mobitz type I', chapter: 'cv-block', tag: 'Wenckebach',
    s: 'Two days after an inferior MI, a 66-year-old man has an irregular pulse. ECG shows the **PR interval getting longer with each beat until a P wave is not followed by a QRS**, after which the cycle repeats. The **RR intervals vary in a repeating pattern**. He feels well.',
    w: {
      'PR interval getting longer with each beat until a P wave is not followed by a QRS': 'The AV node fatigues a little more with each impulse until one fails to conduct.',
      'RR intervals vary in a repeating pattern': 'The grouped beats make the rhythm regularly irregular.',
    },
    x: 'Mobitz type I (Wenckebach) block is progressive lengthening of the PR interval until a beat is dropped, giving a regularly irregular rhythm. The problem is usually in the AV node (for example after an inferior MI or with high vagal tone). It is usually asymptomatic and needs no treatment.',
    hy: ['Mobitz I (Wenckebach): PR lengthens progressively until a beat drops; usually AV nodal and benign.'],
    lookalikes: {
      cv_mobitz2: 'Mobitz II drops beats suddenly with a constant PR and needs a pacemaker.',
      cv_first_degree: 'First-degree block has a long but constant PR with no dropped beats.',
      cv_complete_block: 'Complete heart block has no relationship at all between P waves and QRS complexes.',
    },
    vs: 'cv_mobitz2',
  },
  {
    id: 'cv_mobitz2', name: 'Second-degree AV block, Mobitz type II', chapter: 'cv-block', tag: 'Sudden dropped beats, constant PR',
    s: 'A 71-year-old woman with a recent **large anterior MI** has dizzy spells. ECG shows a **constant PR interval with sudden P waves that are not followed by a QRS**, and the QRS complexes that do appear are **wide**. The cardiologist arranges a **pacemaker**.',
    w: {
      'large anterior MI': 'Ischaemia or fibrosis damaging the His-Purkinje system below the AV node causes this type of block.',
      'constant PR interval with sudden P waves that are not followed by a QRS': 'Conduction is all-or-nothing below the node, so beats drop with no warning lengthening.',
      'wide': 'The block lies in the bundle branches, so conducted beats are already abnormal.',
      'pacemaker': 'It often progresses to complete heart block, so pacing is usually needed.',
    },
    x: 'Mobitz type II block is dropped beats with no change in the PR interval beforehand. It usually reflects structural disease below the AV node, such as ischaemia or fibrosis, and may progress to third-degree block. It is usually treated with a pacemaker.',
    hy: ['Mobitz II: dropped beats with a constant PR from disease below the AV node; may progress to complete block, so pace.'],
    lookalikes: {
      cv_mobitz1: 'Mobitz I warns with progressive PR lengthening and is usually benign.',
      cv_complete_block: 'Complete block has no conducted beats at all; P waves and QRS complexes are fully dissociated.',
      cv_pvc: 'A PVC is an extra wide beat with no P wave, not a P wave with no QRS.',
    },
    vs: 'cv_mobitz1',
  },
  {
    id: 'cv_complete_block', name: 'Third-degree (complete) AV block', chapter: 'cv-block', tag: 'Atria and ventricles beat independently',
    s: 'A 34-year-old hiker from Connecticut had an **expanding red bull\'s-eye rash on his thigh** a month ago. Now he has fatigue and a **pulse of 38/min**. ECG shows **regular P waves at 80/min and regular QRS complexes at 38/min with no relationship between them**. His neck shows **intermittent giant a waves**.',
    w: {
      'expanding red bull\'s-eye rash on his thigh': 'Erythema migrans means Lyme disease, whose carditis classically attacks the AV node.',
      'pulse of 38/min': 'Only a slow ventricular escape rhythm drives the ventricles.',
      'regular P waves at 80/min and regular QRS complexes at 38/min with no relationship between them': 'No atrial impulse gets through, so atria and ventricles keep separate rhythms; atrial rate exceeds ventricular rate.',
      'intermittent giant a waves': 'When the atria contract against a closed tricuspid valve, cannon a waves appear in the neck.',
    },
    x: 'In third-degree (complete) heart block, P waves and QRS complexes are rhythmically dissociated: the atria and ventricles beat independently, with the atrial rate faster than the ventricular rate. Cannon a waves appear in AV dissociation. Lyme disease is a classic reversible cause. Treatment is a pacemaker.',
    hy: ['Complete heart block: P waves and QRS complexes fully dissociated, atrial rate > ventricular rate, cannon a waves; Lyme disease is a classic cause.'],
    lookalikes: {
      cv_mobitz2: 'Mobitz II still conducts most beats, with occasional sudden drops.',
      cv_sick_sinus: 'Sick sinus syndrome has missing or late P waves rather than P waves that fail to conduct.',
      cv_myocarditis: 'Viral myocarditis can cause heart block, but its hallmark is tachycardia out of proportion to fever.',
    },
    vs: 'cv_mobitz2',
  },
  {
    id: 'cv_lbbb', name: 'Left bundle branch block', chapter: 'cv-block', tag: 'Wide QRS, delayed LV activation',
    s: 'A 77-year-old man with **dilated cardiomyopathy** has a QRS of 150 ms with a **broad notched R wave in V6 and a deep wide S wave in V1**. On auscultation the **second heart sound splits on expiration and merges on inspiration**.',
    w: {
      'dilated cardiomyopathy': 'Degenerative or infiltrative disease of the myocardium damages the conducting bundles.',
      'broad notched R wave in V6 and a deep wide S wave in V1': 'The LV is activated slowly, cell to cell, from the right side, so the lateral leads show a broad late R.',
      'second heart sound splits on expiration and merges on inspiration': 'Delayed LV activation makes the aortic valve close late, after P2: paradoxical splitting.',
    },
    x: 'In bundle branch block, conduction down the right or left bundle is interrupted, so the affected ventricle depolarises slowly through myocytes from the unaffected side, which uses the fast His-Purkinje system. The QRS widens. Common causes are degenerative change, cardiomyopathy and infiltrative disease. LBBB delays aortic closure and gives paradoxical splitting of S2.',
    hy: ['Left bundle branch block delays aortic valve closure, giving paradoxical splitting of S2 (as aortic stenosis does).'],
    lookalikes: {
      cv_wpw: 'WPW widens the QRS with a delta wave and a SHORT PR.',
      cv_vt: 'VT is a fast wide complex rhythm, not sinus rhythm with a wide QRS.',
      cv_asd: 'An ASD gives a wide, FIXED split S2, not a paradoxical one.',
    },
    vs: 'cv_asd',
  },
  {
    id: 'cv_carotid_sinus', name: 'Carotid sinus hypersensitivity', chapter: 'cv-block', tag: 'Reflex syncope from neck pressure',
    s: 'A 78-year-old man with **carotid atherosclerosis and old neck surgery** has fainted twice: once **while shaving** and once **when he buttoned a tight shirt collar**. Gentle massage over the carotid bifurcation produces a **4-second pause and a fall in BP**.',
    w: {
      'carotid atherosclerosis and old neck surgery': 'These conditions exaggerate the baroreceptor reflex, along with older age.',
      'while shaving': 'Pressure over the carotid sinus is read by baroreceptors as a high blood pressure.',
      'when he buttoned a tight shirt collar': 'A tight collar presses on the sinus in the same way.',
      '4-second pause and a fall in BP': 'Increased baroreceptor firing boosts vagal output (AV node refractory, slow HR) and lowers sympathetic tone (vasodilation).',
    },
    x: 'Carotid sinus hypersensitivity is a reflex syncope. Pressure on the carotid sinus raises afferent baroreceptor firing (CN IX), which increases parasympathetic and decreases sympathetic outflow. The AV node becomes more refractory, HR and cardiac output fall, and vessels dilate, causing presyncope or syncope. It is exaggerated by atherosclerosis, prior neck surgery and older age.',
    hy: ['Carotid sinus hypersensitivity: shaving or a tight collar triggers baroreceptor firing, bradycardia and vasodilation; a reflex syncope.'],
    lookalikes: {
      cv_vasovagal: 'Vasovagal syncope follows emotion or prolonged standing with a warm, nauseated prodrome.',
      cv_sick_sinus: 'Sick sinus syndrome causes pauses without any neck trigger.',
      cv_subclavian_steal: 'Subclavian steal causes dizziness when the affected arm is exercised.',
    },
    vs: 'cv_vasovagal',
  },
  {
    id: 'cv_vasovagal', name: 'Vasovagal syncope', chapter: 'cv-block', tag: 'Most common reflex syncope',
    s: 'A 19-year-old student watching **blood being drawn** feels **warm, pale and nauseated**, then slumps to the floor. She **wakes within 30 seconds, fully oriented**. ECG and echo are normal.',
    w: {
      'blood being drawn': 'Emotional triggers or prolonged standing set off an exaggerated autonomic reflex.',
      'warm, pale and nauseated': 'A prodrome of autonomic symptoms is typical of reflex syncope.',
      'wakes within 30 seconds, fully oriented': 'Episodes are short with rapid recovery and no post-ictal confusion.',
    },
    x: 'Syncope is transient loss of consciousness from reduced cerebral blood flow. Reflex syncope is the most common type: vasovagal (prodrome of warmth, pallor, nausea; brief episodes with quick recovery), situational (cough, swallowing, defecation, micturition) and carotid sinus hypersensitivity. Orthostatic and cardiac causes (arrhythmia, aortic stenosis, HCM) are the other groups.',
    hy: ['Vasovagal syncope: emotional trigger, prodrome of warmth, pallor and nausea, brief loss of consciousness with rapid full recovery.'],
    lookalikes: {
      cv_orthostatic: 'Orthostatic hypotension follows standing up, with a measured fall in BP, often from drugs or volume loss.',
      cv_as: 'Aortic stenosis causes syncope on exertion with an ejection murmur.',
      cv_carotid_sinus: 'Carotid sinus hypersensitivity is triggered by pressure on the neck in older adults.',
    },
    vs: 'cv_orthostatic',
  },
  {
    id: 'cv_orthostatic', name: 'Orthostatic hypotension', chapter: 'cv-block', tag: 'BP falls on standing',
    s: 'A 76-year-old man recently started on **tamsulosin and a higher dose of furosemide** faints **when he gets out of bed at night**. Lying BP is 132/80; **after 2 minutes standing it is 104/66**.',
    w: {
      'tamsulosin and a higher dose of furosemide': 'Alpha-blockers cause venodilation, and diuretics reduce volume, both blunting the response to standing.',
      'when he gets out of bed at night': 'Blood pools in the legs on standing and the compensating reflexes are too slow.',
      'after 2 minutes standing it is 104/66': 'A fall in systolic BP of 20 or more (or diastolic of 10 or more) within 3 minutes defines it.',
    },
    x: 'Orthostatic hypotension is a fall in systolic BP of at least 20 mm Hg and/or diastolic BP of at least 10 mm Hg within 3 minutes of standing. Causes include hypovolaemia, drugs (antihypertensives, alpha-blockers, diuretics) and autonomic dysfunction (diabetes, Parkinson disease).',
    hy: ['Orthostatic hypotension: systolic drop of 20 or diastolic drop of 10 mm Hg within 3 minutes of standing; from volume loss, drugs or autonomic failure.'],
    lookalikes: {
      cv_vasovagal: 'Vasovagal syncope follows an emotional trigger with a prodrome, and BP is normal on testing between episodes.',
      cv_hypovolemic_shock: 'Hypovolaemic shock is persistent hypoperfusion with cold skin and low BP even lying down.',
      cv_sick_sinus: 'Sick sinus syndrome causes syncope from pauses, regardless of posture.',
    },
    vs: 'cv_vasovagal',
  },
];
