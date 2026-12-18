/**
 * HY Diseases · Cardiology — congenital heart disease: the cyanotic
 * right-to-left lesions (the five Ts and Ebstein), the left-to-right
 * shunts, Eisenmenger, coarctation and the newborn's pulmonary circulation.
 * Case format: see hyd/immuno/immunoCases.js. Original wording.
 */
export default [
  // ── Right-to-left shunts: early cyanosis ──────────────────────────────
  {
    id: 'cv_truncus', name: 'Persistent truncus arteriosus', chapter: 'cv-cong', tag: 'One great vessel leaves the heart',
    s: 'A newborn with **facial dysmorphism, low calcium and a small thymic shadow** is mildly cyanotic and soon breathless. Echo shows **a single large artery arising over a VSD**, giving off both the aorta and the pulmonary arteries.',
    w: {
      'facial dysmorphism, low calcium and a small thymic shadow': '22q11 deletion disrupts neural crest migration into the outflow tract, the parathyroids and the thymus all at once.',
      'a single large artery arising over a VSD': 'The aorticopulmonary septum never forms, so one trunk carries mixed blood from both ventricles to the body and the lungs.',
    },
    x: 'In persistent truncus arteriosus the neural crest-derived aorticopulmonary septum fails to form, so the truncus never divides into aorta and pulmonary trunk. Almost every case has a VSD beneath the trunk. Blood mixes, giving cyanosis, and the lungs are flooded, so heart failure follows within weeks. It is one of the conotruncal defects of 22q11 deletion and of maternal diabetes.',
    hy: ['Truncus arteriosus is the one-vessel lesion of the five cyanotic Ts: the aorticopulmonary septum never forms, and a VSD is nearly always present.'],
    lookalikes: {
      cv_tga: 'Transposition has two separate great vessels, each arising from the wrong ventricle, after the septum fails to spiral.',
      cv_tof: 'Tetralogy has two great vessels with an aorta that overrides the VSD and a narrowed pulmonary outflow.',
      cv_vsd: 'An isolated VSD is acyanotic at birth and has normal great arteries.',
    },
    vs: 'cv_tga',
  },
  {
    id: 'cv_tga', name: 'D-transposition of the great arteries', chapter: 'cv-cong', tag: 'Aorta from the RV, pulmonary trunk from the LV',
    s: 'A large baby of a mother with **poorly controlled pregestational diabetes** turns **deeply blue within hours of birth**, despite 100% oxygen. Chest x-ray shows a **narrow superior mediastinum with an egg-shaped heart**. He improves when an **infusion is started to keep a fetal vessel open**.',
    w: {
      'poorly controlled pregestational diabetes': 'Maternal hyperglycaemia during organogenesis is the classic risk factor for this conotruncal defect.',
      'deeply blue within hours of birth': 'Two parallel circuits form: blue blood goes back to the body and red blood back to the lungs, so cyanosis is severe and immediate.',
      'narrow superior mediastinum with an egg-shaped heart': 'The great arteries lie one in front of the other instead of side by side, narrowing the vascular pedicle: the egg on a string.',
      'infusion is started to keep a fetal vessel open': 'Prostaglandin E1 keeps the ductus arteriosus open so the two circuits can mix until surgery.',
    },
    x: 'In D-TGA the aorticopulmonary septum fails to spiral, so the aorta leaves the right ventricle (anteriorly) and the pulmonary trunk leaves the left ventricle. The systemic and pulmonary circulations run in parallel, which is not compatible with life unless blood can mix through a VSD, PDA or patent foramen ovale. Without surgery (the arterial switch) most infants die within months.',
    hy: ['D-TGA: egg on a string on x-ray, linked to maternal diabetes; keep the ductus open with PGE1 until an arterial switch.'],
    lookalikes: {
      cv_tof: 'Tetralogy usually causes cyanosis later in infancy with tet spells and a boot-shaped heart.',
      cv_truncus: 'Truncus arteriosus has a single great vessel over a VSD, not two switched vessels.',
      cv_pphn: 'Persistent pulmonary hypertension of the newborn has a structurally normal heart, often after meconium aspiration.',
    },
    vs: 'cv_tof',
  },
  {
    id: 'cv_tricuspid_atresia', name: 'Tricuspid atresia', chapter: 'cv-cong', tag: 'No tricuspid valve, small right ventricle',
    s: 'A cyanotic newborn has an ECG with **tall peaked P waves and left axis deviation**. Echo shows **no opening between the right atrium and the hypoplastic right ventricle**; blood leaves the right atrium through an **atrial septal opening** and reaches the lungs through a **VSD and a ductus**.',
    w: {
      'tall peaked P waves and left axis deviation': 'The right atrium is enlarged from backed-up blood, and the left ventricle does all the work, so LV forces dominate.',
      'no opening between the right atrium and the hypoplastic right ventricle': 'The tricuspid valve is absent, so the right ventricle receives no inflow and stays small.',
      'atrial septal opening': 'An ASD or patent foramen ovale is the only exit from the right atrium, so it is essential for life.',
      'VSD and a ductus': 'Blood must reach the pulmonary artery by another route, through a VSD or a patent ductus.',
    },
    x: 'Tricuspid atresia means there is no tricuspid valve and the right ventricle is hypoplastic. Survival needs both an atrial-level shunt (to empty the right atrium) and a VSD or PDA (to perfuse the lungs). The ECG shows right atrial enlargement with left axis deviation, which helps separate it from tetralogy, where the axis is to the right.',
    hy: ['Tricuspid atresia needs both an ASD and a VSD or PDA to survive, and shows left axis deviation with tall P waves.'],
    lookalikes: {
      cv_ebstein: 'Ebstein anomaly has a tricuspid valve that is present but displaced down into the RV, with tricuspid regurgitation.',
      cv_tof: 'Tetralogy has a large RV with right axis deviation, not a small RV with left axis deviation.',
      cv_tapvr: 'In TAPVR the pulmonary veins drain into the right side; the tricuspid valve and RV are normal.',
    },
    vs: 'cv_ebstein',
  },
  {
    id: 'cv_tof', name: 'Tetralogy of Fallot', chapter: 'cv-cong', tag: 'Most common cause of early childhood cyanosis',
    s: 'A 2-year-old boy has spells where he **turns blue when he cries or runs**, and he has learned to **squat down until it passes**. There is a **harsh systolic ejection murmur at the left upper sternal border**. Chest x-ray shows a **boot-shaped heart**.',
    w: {
      'turns blue when he cries or runs': 'Effort and crying worsen the infundibular narrowing, pushing more blue blood right to left across the VSD (a tet spell).',
      'squat down until it passes': 'Squatting kinks the femoral arteries and raises systemic resistance, so less blood shunts right to left.',
      'harsh systolic ejection murmur at the left upper sternal border': 'The murmur comes from blood forced through the narrowed pulmonary outflow tract, not from the VSD.',
      'boot-shaped heart': 'Right ventricular hypertrophy lifts the apex, and the small pulmonary trunk leaves a concave left heart border.',
    },
    x: 'Tetralogy of Fallot results from anterosuperior displacement of the infundibular septum. It has four parts: pulmonary infundibular stenosis (the main determinant of severity), right ventricular hypertrophy, an overriding aorta and a VSD. Outflow obstruction forces blood right to left across the VSD. Squatting raises SVR and relieves the cyanosis. It is linked to 22q11 deletion.',
    hy: ['Tetralogy (PROVe): Pulmonary stenosis, RVH, Overriding aorta, VSD; boot-shaped heart; squatting increases SVR and reduces the shunt.'],
    lookalikes: {
      cv_tga: 'Transposition causes profound cyanosis in the first hours of life and an egg-on-a-string x-ray.',
      cv_eisenmenger: 'Eisenmenger syndrome reverses a long-standing left-to-right shunt in older children or adults, with clubbing and polycythaemia.',
      cv_tricuspid_atresia: 'Tricuspid atresia has a small RV and left axis deviation, not a boot-shaped heart from RVH.',
    },
    vs: 'cv_eisenmenger',
  },
  {
    id: 'cv_tapvr', name: 'Total anomalous pulmonary venous return', chapter: 'cv-cong', tag: 'Pulmonary veins drain into the right heart',
    s: 'A cyanotic newborn whose mother took **lithium for bipolar disorder** throughout pregnancy has tachypnoea and feeding trouble. Echo shows **all four pulmonary veins joining a vessel that empties into the SVC**, with **blood crossing an atrial septal opening from right to left**.',
    w: {
      'lithium for bipolar disorder': 'Prenatal lithium is linked to this lesion as well as to Ebstein anomaly.',
      'all four pulmonary veins joining a vessel that empties into the SVC': 'Oxygenated pulmonary venous blood returns to the systemic veins instead of the left atrium.',
      'blood crossing an atrial septal opening from right to left': 'An ASD (and sometimes a PDA) is the only way for blood to reach the left heart and maintain cardiac output.',
    },
    x: 'In TAPVR the pulmonary veins drain into the right-sided circulation (SVC, coronary sinus and others) rather than the left atrium. All blood mixes in the right atrium, and the left heart fills only through an ASD or PDA. It is rare and can be linked to lithium exposure in utero.',
    hy: ['TAPVR is the five-letter T: the pulmonary veins drain to the right heart, and an ASD is needed for survival.'],
    lookalikes: {
      cv_tricuspid_atresia: 'Tricuspid atresia has normally connected pulmonary veins but no tricuspid valve and a small RV.',
      cv_ebstein: 'Ebstein anomaly is the classic lithium lesion, but the problem is a downward-displaced tricuspid valve with regurgitation.',
      cv_asd: 'An isolated ASD shunts left to right and does not cause cyanosis at birth.',
    },
    vs: 'cv_ebstein',
  },
  {
    id: 'cv_ebstein', name: 'Ebstein anomaly', chapter: 'cv-cong', tag: 'Tricuspid leaflets displaced into the RV',
    s: 'A teenager whose mother took **lithium during pregnancy** has palpitations and **episodes of very fast heart rate with a delta wave** between them. Echo shows the **tricuspid leaflets set low inside the right ventricle**, making part of it behave like atrium, with a **holosystolic murmur that grows on inspiration**.',
    w: {
      'lithium during pregnancy': 'Prenatal lithium exposure is the classic association of this tricuspid valve anomaly.',
      'episodes of very fast heart rate with a delta wave': 'Accessory conduction pathways (WPW) are common in this anomaly and cause reentrant tachycardia.',
      'tricuspid leaflets set low inside the right ventricle': 'Downward displacement of the leaflets atrializes the upper RV, leaving a small functional ventricle.',
      'holosystolic murmur that grows on inspiration': 'The malformed valve leaks; right-sided murmurs get louder with inspiration as venous return rises.',
    },
    x: 'In Ebstein anomaly the tricuspid valve leaflets are displaced downward into the right ventricle, which atrializes part of the ventricle. It causes tricuspid regurgitation, right heart failure and accessory conduction pathways (WPW). An interatrial shunt can let blood go right to left. Prenatal lithium is the classic exposure.',
    hy: ['Ebstein anomaly: lithium exposure, downward-displaced tricuspid leaflets, tricuspid regurgitation and WPW-type accessory pathways.'],
    lookalikes: {
      cv_tricuspid_atresia: 'Tricuspid atresia has no tricuspid valve at all, so there is no regurgitation, just no inflow to a tiny RV.',
      cv_tapvr: 'TAPVR, also linked to lithium, has misplaced pulmonary veins rather than a misplaced tricuspid valve.',
      cv_tof: 'Tetralogy causes cyanosis from pulmonary outflow obstruction, with no tricuspid regurgitation or delta waves.',
    },
    vs: 'cv_tapvr',
  },

  // ── Left-to-right shunts: acyanotic at first ──────────────────────────
  {
    id: 'cv_vsd', name: 'Ventricular septal defect', chapter: 'cv-cong', tag: 'Most common congenital heart defect',
    s: 'A 6-week-old feeds poorly, sweats with bottles and is not gaining weight. There is a **harsh holosystolic murmur at the lower left sternal border**. Catheterisation shows **oxygen saturation stepping up in the right ventricle** but not in the right atrium. The defect lies in the **thin upper part of the septum**.',
    w: {
      'harsh holosystolic murmur at the lower left sternal border': 'Blood jets from the high-pressure LV to the RV throughout systole; small defects are often the loudest.',
      'oxygen saturation stepping up in the right ventricle': 'Red blood enters the circulation at the ventricular level, so the step-up starts in the RV, not the RA.',
      'thin upper part of the septum': 'Most defects sit in the membranous septum, which is formed last by the endocardial cushions and aorticopulmonary septum.',
    },
    x: 'VSD is the most common congenital heart defect, usually in the membranous septum. Babies are acyanotic and present weeks later, once pulmonary resistance falls and the shunt grows. Small defects often close on their own; large ones flood the lungs and overload the LV and, untreated, can lead to Eisenmenger syndrome. It is linked to Down syndrome and fetal alcohol exposure.',
    hy: ['VSD: holosystolic murmur at the lower left sternal border, O2 step-up in the RV; smaller defects are louder and often close by themselves.'],
    lookalikes: {
      cv_asd: 'ASD gives a soft ejection murmur with a wide, fixed split S2 and an O2 step-up in the right atrium.',
      cv_pda: 'PDA gives a continuous machine-like murmur under the left clavicle.',
      cv_avsd: 'An AV canal defect combines septal defects with a common AV valve, typically in Down syndrome.',
    },
    vs: 'cv_asd',
  },
  {
    id: 'cv_asd', name: 'Atrial septal defect (ostium secundum)', chapter: 'cv-cong', tag: 'Wide, fixed split S2',
    s: 'A 30-year-old woman has mild exertional breathlessness. There is a **soft systolic ejection murmur at the left upper sternal border** and **a split second sound that does not change with breathing**. Her **O2 saturation first rises in the right atrium**. Years ago she had a **stroke after a long-haul flight and a calf clot**.',
    w: {
      'soft systolic ejection murmur at the left upper sternal border': 'The murmur is from extra flow across a normal pulmonary valve, not from the hole itself.',
      'a split second sound that does not change with breathing': 'Right-sided volume overload delays pulmonic closure all the time, so the split is wide and fixed.',
      'O2 saturation first rises in the right atrium': 'Oxygenated blood crosses at the atrial level, so the step-up begins in the RA.',
      'stroke after a long-haul flight and a calf clot': 'A venous clot crossed the defect to the systemic arteries: a paradoxical embolus during a transient shunt reversal.',
    },
    x: 'An atrial septal defect is a true hole in the interatrial septum. Ostium secundum defects are the most common and usually isolated; ostium primum defects are rarer and come with other anomalies. Volume overload of the right heart gives a pulmonic flow murmur and a wide, fixed split S2. Paradoxical emboli can occur when the shunt reverses briefly. It differs from a patent foramen ovale, which is a failure of fusion.',
    hy: ['ASD: wide, fixed split S2 and an O2 step-up in the RA; ostium secundum is the most common type.'],
    lookalikes: {
      cv_pfo: 'A patent foramen ovale is a flap that failed to fuse; it gives no murmur or fixed split, only paradoxical emboli.',
      cv_vsd: 'A VSD gives a holosystolic murmur and the O2 step-up begins in the right ventricle.',
      cv_avsd: 'An ostium primum defect, part of the AV canal spectrum, comes with a cleft mitral valve and mitral regurgitation.',
    },
    vs: 'cv_pfo',
  },
  {
    id: 'cv_avsd', name: 'Atrioventricular septal defect', chapter: 'cv-cong', tag: 'Endocardial cushion (AV canal) defect',
    s: 'An infant with **upslanting eyes, a single palmar crease and hypotonia** has heart failure at 2 months. Echo shows **a low atrial defect, a high ventricular defect and one shared valve between atria and ventricles**.',
    w: {
      'upslanting eyes, a single palmar crease and hypotonia': 'Down syndrome is the classic association, and AV canal defects are its signature heart lesion.',
      'a low atrial defect, a high ventricular defect and one shared valve between atria and ventricles': 'The endocardial cushions fail to fuse, so the centre of the heart (both septa and both AV valves) does not form.',
    },
    x: 'An atrioventricular septal (endocardial cushion, AV canal) defect results from incomplete fusion of the endocardial cushions, which build the lower atrial septum, the membranous ventricular septum and the AV valves. The complete form has a common AV valve with an ASD and VSD; the partial form is a primum ASD with a cleft mitral valve and mitral regurgitation but no VSD. It is strongly linked to Down syndrome.',
    hy: ['AV septal defect: endocardial cushion failure giving ASD, VSD and a common AV valve; the classic lesion of Down syndrome.'],
    lookalikes: {
      cv_vsd: 'An isolated VSD has two normal AV valves and no atrial defect.',
      cv_asd: 'A secundum ASD sits high in the septum with normal mitral and tricuspid valves.',
      cv_tof: 'Tetralogy has a VSD with an overriding aorta and pulmonary stenosis, with separate AV valves.',
    },
    vs: 'cv_vsd',
  },
  {
    id: 'cv_pda', name: 'Patent ductus arteriosus', chapter: 'cv-cong', tag: 'Continuous machine-like murmur',
    s: 'A baby born at **28 weeks** has a **continuous machine-like murmur below the left clavicle** and **bounding pulses**. Her mother had a **rash and swollen glands in early pregnancy** and the baby also has cataracts. The team gives **IV ibuprofen**.',
    w: {
      '28 weeks': 'Premature babies make more prostaglandin E and have lower oxygen tension, both of which keep the ductus open.',
      'continuous machine-like murmur below the left clavicle': 'The aorta is at higher pressure than the pulmonary artery in both systole and diastole, so flow never stops.',
      'bounding pulses': 'Blood runs off from the aorta into the pulmonary artery in diastole, widening the pulse pressure.',
      'rash and swollen glands in early pregnancy': 'Congenital rubella classically causes PDA with cataracts and deafness.',
      'IV ibuprofen': 'NSAIDs block prostaglandin synthesis so the ductus can close into the ligamentum arteriosum.',
    },
    x: 'The ductus arteriosus normally closes soon after birth as oxygen rises and placental prostaglandins fall. If it stays open, the shunt runs left to right from aorta to pulmonary artery, giving a continuous machine-like murmur, and can cause RVH, LVH and heart failure. Prematurity and congenital rubella are the classic causes. Indomethacin, ibuprofen or acetaminophen close it; PGE keeps it open. Untreated, it can reverse and cause cyanosis of the legs only.',
    hy: ['PDA: continuous machine-like murmur; close it with an NSAID or acetaminophen, keep it open with PGE1; linked to prematurity and congenital rubella.'],
    lookalikes: {
      cv_vsd: 'A VSD gives a holosystolic murmur at the lower left sternal border, not a continuous one.',
      cv_coarct: 'Coarctation gives weak, delayed leg pulses and arm hypertension, not bounding pulses.',
      cv_eisenmenger: 'Eisenmenger syndrome is a late reversal of the shunt with cyanosis and clubbing, not a murmur in a premature baby.',
    },
    vs: 'cv_vsd',
  },
  {
    id: 'cv_eisenmenger', name: 'Eisenmenger syndrome', chapter: 'cv-cong', tag: 'Shunt reversal after pulmonary hypertension',
    s: 'A 24-year-old man who **never had a heart murmur repaired** now has exertional dyspnoea, **clubbing and cyanosis**, and a **haematocrit of 62%**. There is a **loud P2** and a right ventricular heave. Echo shows a **ventricular defect with flow now going right to left**.',
    w: {
      'never had a heart murmur repaired': 'An uncorrected left-to-right shunt overloaded the pulmonary vessels for years.',
      'clubbing and cyanosis': 'Once the shunt reverses, deoxygenated blood reaches the body chronically.',
      'haematocrit of 62%': 'Chronic hypoxaemia drives erythropoietin and secondary polycythaemia.',
      'loud P2': 'Pulmonary arterial hypertension slams the pulmonic valve shut.',
      'ventricular defect with flow now going right to left': 'When RV pressure exceeds LV pressure, the original shunt reverses.',
    },
    x: 'In Eisenmenger syndrome a long-standing uncorrected left-to-right shunt (VSD, ASD or PDA) raises pulmonary blood flow, which remodels the pulmonary arteries and causes pulmonary arterial hypertension. The RV hypertrophies and, once its pressure exceeds the LV, the shunt reverses. The result is late cyanosis, clubbing and polycythaemia. The age at onset depends on the size of the original shunt.',
    hy: ['Eisenmenger: an uncorrected L-to-R shunt causes pulmonary hypertension and RVH, then reverses to R to L with late cyanosis, clubbing and polycythaemia.'],
    lookalikes: {
      cv_tof: 'Tetralogy is cyanotic from infancy because of pulmonary stenosis, not after years of a silent shunt.',
      cv_vsd: 'An unreversed VSD still shunts left to right and causes no cyanosis.',
      cv_pphn: 'PPHN is a newborn problem of high pulmonary resistance just after birth, not a late adult reversal.',
    },
    vs: 'cv_tof',
  },
  {
    id: 'cv_coarct', name: 'Coarctation of the aorta', chapter: 'cv-cong', tag: 'Juxtaductal aortic narrowing',
    s: 'A 15-year-old girl who is **short with a webbed neck** has a BP of **160/90 in the arms but weak, delayed femoral pulses**. Her legs ache when she runs. There is an ejection click. Chest x-ray shows **notching of the undersides of the ribs**.',
    w: {
      'short with a webbed neck': 'Turner syndrome (45,X) is linked to coarctation and to a bicuspid aortic valve.',
      '160/90 in the arms but weak, delayed femoral pulses': 'The narrowing is distal to the arm vessels, so the arms are hypertensive while flow to the legs is reduced and late (brachiofemoral delay).',
      'notching of the undersides of the ribs': 'Intercostal arteries enlarge to carry collateral flow around the narrowing and erode the ribs.',
    },
    x: 'Coarctation is a narrowing of the aorta near the insertion of the ductus arteriosus. It causes upper extremity hypertension with weak, delayed leg pulses, leg claudication and coolness. Collateral intercostal arteries enlarge and notch the ribs. It is linked to bicuspid aortic valve and Turner syndrome. Complications include heart failure, berry aneurysm rupture, aortic rupture and endocarditis.',
    hy: ['Coarctation: arm hypertension with brachiofemoral delay and rib notching; think Turner syndrome and bicuspid aortic valve.'],
    lookalikes: {
      cv_pda: 'A PDA gives bounding pulses and a continuous murmur, not weak leg pulses.',
      cv_dissection: 'Aortic dissection gives sudden tearing pain with unequal arm pressures in an older hypertensive adult.',
      cv_subclavian_steal: 'Subclavian steal gives a BP difference between the two arms, not between the arms and the legs.',
    },
    vs: 'cv_subclavian_steal',
  },
  {
    id: 'cv_pphn', name: 'Persistent pulmonary hypertension of the newborn', chapter: 'cv-cong', tag: 'Pulmonary resistance stays high after birth',
    s: 'A term baby born through **thick meconium-stained fluid** is cyanotic and tachypnoeic. **Right-hand oxygen saturation is 95% but foot saturation is 82%**. **Femoral and brachial pulses are equal**, and echo shows a **structurally normal heart** with right-to-left flow across the ductus and foramen ovale.',
    w: {
      'thick meconium-stained fluid': 'Meconium aspiration and neonatal pneumonia are the classic triggers that stop pulmonary resistance from falling.',
      'Right-hand oxygen saturation is 95% but foot saturation is 82%': 'Blue blood crosses the ductus into the descending aorta, so post-ductal saturation is lower than pre-ductal.',
      'Femoral and brachial pulses are equal': 'There is no aortic narrowing, unlike coarctation.',
      'structurally normal heart': 'The heart is normal; the problem is pulmonary vessels that stay constricted as they were in the fetus.',
    },
    x: 'In persistent pulmonary hypertension of the newborn the pulmonary vascular resistance stays high after birth, so blood keeps shunting right to left through the foramen ovale and ductus arteriosus as it did in the fetus. Risk factors include meconium aspiration and neonatal pneumonia. Babies have respiratory distress and often differential cyanosis with equal pulses.',
    hy: ['PPHN: high pulmonary resistance after birth, R-to-L flow across the ductus and foramen ovale, pre-ductal saturation higher than post-ductal, equal pulses.'],
    lookalikes: {
      cv_tga: 'Transposition has abnormal great arteries on echo and cyanosis that does not depend on lung disease.',
      cv_coarct: 'Coarctation gives weak, delayed femoral pulses compared with the arms.',
      cv_eisenmenger: 'Eisenmenger syndrome is a late reversal of a congenital shunt, years after birth.',
    },
    vs: 'cv_tga',
  },
  {
    id: 'cv_pfo', name: 'Patent foramen ovale', chapter: 'cv-cong', tag: 'Failed fusion of the two septa',
    s: 'A 35-year-old scuba diver has a **sudden left arm weakness after straining to lift weights**. He had a recent **calf DVT**. He has **no murmur and a normally split S2**. A bubble study shows **contrast crossing to the left atrium only during a Valsalva manoeuvre**.',
    w: {
      'sudden left arm weakness after straining to lift weights': 'Straining raises right atrial pressure above left, briefly opening the flap so a clot can cross.',
      'calf DVT': 'A venous clot that reaches the systemic arteries through the heart is a paradoxical embolus.',
      'no murmur and a normally split S2': 'There is no true hole and no steady shunt, so the heart sounds are normal.',
      'contrast crossing to the left atrium only during a Valsalva manoeuvre': 'The septum primum flap stays closed while LA pressure is higher and opens only when RA pressure rises.',
    },
    x: 'A patent foramen ovale is a failure of the septum primum and septum secundum to fuse after birth. It is present in about 25% of people and is usually silent. When right atrial pressure rises (straining, Valsalva), the flap can open and let a venous thrombus pass into the systemic arteries: a paradoxical embolus causing stroke.',
    hy: ['PFO: failed fusion of septum primum and secundum, present in 25% of people; causes paradoxical emboli when RA pressure rises.'],
    lookalikes: {
      cv_asd: 'An ASD is a real hole with a steady left-to-right shunt, an ejection murmur and a wide, fixed split S2.',
      cv_eisenmenger: 'Eisenmenger syndrome causes permanent right-to-left flow with cyanosis and clubbing.',
      cv_af: 'Atrial fibrillation causes emboli from a left atrial appendage clot, with an irregularly irregular pulse.',
    },
    vs: 'cv_asd',
  },
];
