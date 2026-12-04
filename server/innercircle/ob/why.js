'use strict';

// Why each option is wrong, shown when an option is opened after answering
// (and under a wrong pick in "Keep trying" mode). ==Term== marks a key term.
// Keyed by question id, then by the wrong option's exact text (see index.js).
// Edit freely, then run check.js.

module.exports = {
  'ic_ob-eb8830406e': {
    "PaCO2 of 48 mm Hg":
      "==PaCO2 of 48 mm Hg== is hypercapnia. Pregnancy causes a respiratory alkalosis, with PaCO2 falling to about 28-32 mm Hg from progesterone-driven breathing.",
    "Serum sodium of 126 mEq/L":
      "==Sodium of 126 mEq/L== is true hyponatremia. Sodium falls only slightly in pregnancy, to about 135 mEq/L.",
    "Fibrinogen of 150 mg/dL":
      "==Fibrinogen of 150 mg/dL== is low. Fibrinogen rises in pregnancy (often above 400 mg/dL), so 150 suggests consumption, as in abruption or DIC.",
    "Platelet count of 60,000/mm3":
      "==Platelets of 60,000/mm3== are too low for gestational thrombocytopenia, which rarely falls below 70,000. ITP, HELLP or TTP must be considered.",
  },
  'ic_ob-826464796a': {
    "It is the normal effect of hCG and needs no action":
      "==A normal hCG effect== lowers sodium only by about 4-5 mEq/L, to about 135. A sodium of 127 is well below that.",
    "It reflects normal dilutional anemia":
      "==Dilutional anemia== describes plasma expansion lowering hemoglobin. It does not drop sodium to 127.",
    "It is caused by low progesterone":
      "==Low progesterone== does not cause hyponatremia. Progesterone is high in pregnancy.",
    "It requires immediate hypertonic saline":
      "==Hypertonic saline== is for severe symptomatic hyponatremia with seizures or confusion. She feels well, so it needs evaluation, not emergency correction.",
  },
  'ic_ob-073812971a': {
    "Platelet transfusion before delivery":
      "==Platelet transfusion== is not needed for gestational thrombocytopenia above 100,000 with no bleeding. The count usually returns to normal after delivery.",
    "Start prednisone":
      "==Prednisone== treats ITP with low counts (under about 30,000) or bleeding. Mild thrombocytopenia late in pregnancy is gestational.",
    "Bone marrow biopsy":
      "==Bone marrow biopsy== is for unexplained cytopenias. A mild fall late in pregnancy with prior normal counts is benign.",
    "Avoid epidural anesthesia in labor":
      "==Avoiding epidural anesthesia== is not needed. An epidural is usually safe with platelets above 70,000-80,000.",
  },
  'ic_ob-a34f9def7f': {
    "Ureteral stent placement":
      "==A ureteral stent== is for obstruction with infection, intractable pain or failing kidney function. Mild right hydronephrosis is normal in pregnancy.",
    "IV antibiotics":
      "==IV antibiotics== treat pyelonephritis, which causes fever and flank pain. She has no symptoms.",
    "CT urogram":
      "==CT urogram== adds radiation without need. Physiologic hydronephrosis from progesterone and uterine compression needs no imaging.",
    "Nephrostomy tube":
      "==A nephrostomy tube== is for obstructed infected kidneys that cannot be stented. Asymptomatic mild hydronephrosis needs nothing.",
  },
  'ic_ob-e349295358': {
    "Her prenatal vitamin is enough":
      "==A standard prenatal vitamin== has 0.4-0.8 mg folic acid. After a prior neural tube defect she needs 4 mg daily.",
    "Start folic acid once pregnancy is confirmed":
      "==Starting after pregnancy is confirmed== is too late. The neural tube closes by 4 weeks after conception, often before a woman knows she is pregnant.",
    "Folic acid is needed only in the third trimester":
      "==Folic acid only in the third trimester== misses the window entirely. It must be taken before conception and in early pregnancy.",
    "Avoid folic acid because it masks B12 deficiency":
      "==Avoiding folic acid== is wrong. It can mask the anemia of B12 deficiency, but that does not outweigh preventing a neural tube defect.",
  },
  'ic_ob-6fa5d566c8': {
    "11.3-15.9 kg (25-35 lb)":
      "==11.3-15.9 kg (25-35 lb)== is the target for a normal BMI (18.5-24.9). With a BMI of 32 she should gain less.",
    "12.7-18.1 kg (28-40 lb)":
      "==12.7-18.1 kg (28-40 lb)== is the target for an underweight woman (BMI under 18.5).",
    "6.8-11.3 kg (15-25 lb)":
      "==6.8-11.3 kg (15-25 lb)== is the target for an overweight woman (BMI 25-29.9). Obesity has a lower target.",
    "No weight gain at all":
      "==No weight gain== is not recommended. The fetus, placenta and fluid alone add weight, and restriction risks growth restriction.",
  },
  'ic_ob-803f51c087': {
    "Post-term pregnancy":
      "==Post-term pregnancy== is not linked to short intervals. Short intervals raise the risk of preterm birth.",
    "Fetal macrosomia":
      "==Fetal macrosomia== is not caused by a short interval. Short intervals are linked to low birth weight.",
    "Gestational diabetes":
      "==Gestational diabetes== risk depends on weight, age and family history, not the interval between pregnancies.",
    "Polyhydramnios":
      "==Polyhydramnios== is linked to diabetes, fetal anomalies and anemia. It is not a known effect of short intervals.",
  },
  'ic_ob-a1855f60c7': {
    "Avoid all exercise until after delivery":
      "==Avoiding all exercise== is not advised in an uncomplicated pregnancy. Exercise lowers the risk of gestational diabetes and excess weight gain.",
    "Only light walking because of her prior cesarean":
      "==Only light walking because of a prior cesarean== is wrong. A prior cesarean is not a reason to restrict exercise.",
    "Scuba diving is safe if she is experienced":
      "==Scuba diving== is unsafe in pregnancy at any experience level, because the fetus cannot filter gas bubbles (decompression sickness).",
    "Contact sports are fine until 20 weeks":
      "==Contact sports== are avoided throughout pregnancy because of the risk of abdominal trauma.",
  },
  'ic_ob-5c928330cb': {
    "Prior cesarean delivery":
      "==A prior cesarean delivery== is not a contraindication to exercise.",
    "Gestational diabetes":
      "==Gestational diabetes== is improved by exercise, which lowers glucose. It is not a contraindication.",
    "Obesity":
      "==Obesity== is not a contraindication. Exercise is encouraged to limit weight gain.",
    "Previous preterm birth that was uncomplicated":
      "==A previous uncomplicated preterm birth== is not an absolute contraindication. Current preterm labor or a short cervix would be.",
  },
  'ic_ob-2c5a468c41': {
    "MMR and varicella":
      "==MMR and varicella== are live vaccines and are contraindicated in pregnancy. They are given postpartum to non-immune women.",
    "Live attenuated influenza":
      "==Live attenuated influenza== (the nasal spray) is a live vaccine and is avoided in pregnancy. The inactivated shot is used.",
    "No vaccines until after delivery":
      "==No vaccines until delivery== is wrong. Tdap is given every pregnancy at 27-36 weeks, and influenza in any trimester.",
    "HPV and MMR":
      "==HPV and MMR== are not given in pregnancy. MMR is live, and HPV is deferred until after delivery.",
  },
  'ic_ob-52080f4ed7': {
    "Now, in the first trimester":
      "==Vaccinating in the first trimester== gives a live vaccine in pregnancy, a theoretical risk to the fetus. It is avoided.",
    "At 28 weeks gestation":
      "==Vaccinating at 28 weeks== still gives a live vaccine during pregnancy. MMR waits until after delivery.",
    "Only if she is exposed":
      "==Only if exposed== is wrong. She should be vaccinated postpartum to protect future pregnancies from congenital rubella.",
    "Never, while breastfeeding":
      "==Never while breastfeeding== is wrong. MMR is safe during breastfeeding.",
  },
  'ic_ob-f4bdcd53c7': {
    "Wait until 27 weeks to give Tdap":
      "==Waiting until 27 weeks== leaves a tetanus-prone wound unprotected. Her last dose was over 10 years ago, so she needs a booster now.",
    "Give tetanus immune globulin only":
      "==Tetanus immune globulin only== is for patients with unknown or incomplete primary vaccination. She needs a booster, not just passive antibody.",
    "No vaccine during pregnancy":
      "==No vaccine in pregnancy== is wrong. Tdap is safe in pregnancy.",
    "Give MMR now":
      "==MMR== is a live vaccine, contraindicated in pregnancy, and does not protect against tetanus.",
  },
  'ic_ob-77cbc074e9': {
    "Direct Coombs test":
      "==Direct Coombs test== detects antibody coating red cells, used in the newborn. The mother's free antibody is found with the indirect Coombs.",
    "Kleihauer-Betke test":
      "==Kleihauer-Betke test== measures fetal cells in maternal blood to dose anti-D after bleeding. It does not detect antibodies.",
    "Fetal middle cerebral artery Doppler":
      "==MCA Doppler== looks for fetal anemia once a woman is sensitized. It is not the first test.",
    "Paternal blood typing":
      "==Paternal blood typing== shows whether the fetus could be Rh-positive. It does not show whether she is alloimmunized.",
  },
  'ic_ob-b2a7ab17ba': {
    "Repeat the antibody screen at 36 weeks only":
      "==Rescreening at 36 weeks only== skips prophylaxis. Anti-D at 28 weeks prevents sensitization from silent bleeding in the third trimester.",
    "Give anti-D immune globulin only after delivery":
      "==Anti-D only after delivery== leaves about 1-2% of women sensitized during the third trimester. Both doses are given.",
    "Amniocentesis for fetal Rh typing":
      "==Amniocentesis for fetal Rh typing== is invasive and can cause sensitization. Cell-free DNA can type the fetus, but routine anti-D is simpler.",
    "No action unless bleeding occurs":
      "==No action unless bleeding== misses silent fetomaternal hemorrhage. Routine anti-D is given at 28 weeks.",
  },
  'ic_ob-4cbf0b6625': {
    "Repeat antibody screen in 6 weeks":
      "==Repeating the antibody screen== does not prevent sensitization. Anti-D should be given within 72 hours.",
    "No action before 20 weeks":
      "==No action before 20 weeks== is wrong. Fetal red cells express D early, and anti-D is recommended for abortion at any gestation (some guidelines allow omitting it before 12 weeks).",
    "Kleihauer-Betke test only":
      "==Kleihauer-Betke only== measures the bleed but does not prevent sensitization. It is used to dose anti-D for large bleeds later in pregnancy.",
    "Anti-D only at her next pregnancy":
      "==Anti-D at her next pregnancy== is too late. Sensitization from this loss would already have happened.",
  },
  'ic_ob-25eff9d0ca': {
    "It is effective only after 28 weeks":
      "==Effective only after 28 weeks== is wrong. Anti-D works at any gestation, but only before she makes her own antibodies.",
    "Her fetus must be Rh-negative":
      "==Her fetus must be Rh-negative== is wrong. A rising anti-D titer suggests the fetus is Rh-positive.",
    "The titer is too low to matter":
      "==The titer is too low== is wrong. A titer of 1:32 is above the critical value (usually 1:8-1:16) and needs fetal monitoring.",
    "It cannot cross the placenta":
      "==It cannot cross the placenta== is wrong. Anti-D is IgG and does cross; it fails because she is already immunized.",
  },
  'ic_ob-f4a142804d': {
    "Umbilical artery Doppler":
      "==Umbilical artery Doppler== assesses placental resistance in growth restriction. It does not detect fetal anemia.",
    "Biophysical profile":
      "==Biophysical profile== assesses fetal well-being. It changes only late, when anemia is already severe.",
    "Nonstress test":
      "==Nonstress test== looks at heart rate reactivity. It does not measure anemia.",
    "Maternal hemoglobin":
      "==Maternal hemoglobin== reflects the mother's blood, not the fetus's. The fetus becomes anemic as maternal antibodies destroy its cells.",
  },
  'ic_ob-a34457a8b9': {
    "Indirect Coombs test":
      "==Indirect Coombs test== detects maternal antibodies. It does not measure how much fetal blood entered her circulation.",
    "Direct Coombs test on the infant":
      "==Direct Coombs test on the infant== shows antibody on the baby's cells. It does not size the fetomaternal bleed.",
    "Apt test":
      "==Apt test== tells fetal from maternal hemoglobin in vaginal blood, as in vasa previa. It does not quantify fetal cells in her blood.",
    "Hemoglobin electrophoresis":
      "==Hemoglobin electrophoresis== identifies hemoglobin variants. It does not measure fetomaternal hemorrhage.",
  },
  'ic_ob-5f0615e5d2': {
    "Anti-A antibodies are IgM and cannot cross the placenta":
      "==Anti-A as IgM only== is wrong for group O mothers, who make IgG anti-A and anti-B. That is why ABO disease can occur in a first pregnancy.",
    "Group O mothers make no antibodies":
      "==Group O mothers make no antibodies== is wrong. They naturally make anti-A and anti-B.",
    "Fetal red cells lack A antigen until birth":
      "==Fetal red cells lacking A antigen== is wrong. A antigens are present but weakly expressed, which also lessens hemolysis.",
    "The liver clears all bilirubin before birth":
      "==The liver clearing bilirubin== describes placental clearance before birth. It does not explain why ABO hemolysis is milder.",
  },
  'ic_ob-e2d2675396': {
    "Rh(D) alloimmunization":
      "==Rh(D) alloimmunization== needs an Rh-negative mother with antibodies. She is Rh-positive with a negative screen.",
    "Cytomegalovirus infection":
      "==Cytomegalovirus== causes growth restriction, microcephaly and periventricular calcifications. A lacy rash in her children points to parvovirus.",
    "Gestational diabetes":
      "==Gestational diabetes== causes polyhydramnios and macrosomia. It does not cause hydrops.",
    "Placental abruption":
      "==Placental abruption== causes painful bleeding and fetal distress. It does not cause fetal effusions and edema.",
  },
  'ic_ob-a8850c9235': {
    "Bilateral renal agenesis":
      "==Bilateral renal agenesis== causes severe oligohydramnios, because the fetus makes no urine.",
    "Uteroplacental insufficiency":
      "==Uteroplacental insufficiency== reduces fetal urine and causes oligohydramnios.",
    "Rupture of membranes":
      "==Rupture of membranes== causes low fluid, not excess.",
    "Maternal NSAID use":
      "==Maternal NSAID use== lowers fetal urine output and causes oligohydramnios. It is even used to treat polyhydramnios.",
  },
  'ic_ob-cebc9427a1': {
    "Immediate cesarean delivery":
      "==Immediate cesarean== at 30 weeks causes prematurity. Removing fluid can relieve symptoms and buy time.",
    "Indomethacin for 2 weeks":
      "==Indomethacin for 2 weeks== can lower fluid, but after 32 weeks it risks closing the ductus arteriosus. It also works slowly for severe symptoms.",
    "Bed rest only":
      "==Bed rest only== does not reduce fluid or relieve dyspnea, and it raises clot risk.",
    "Amnioinfusion":
      "==Amnioinfusion== adds fluid, used for oligohydramnios with cord compression. It would worsen polyhydramnios.",
  },
  'ic_ob-8baed17a2d': {
    "Duodenal atresia":
      "==Duodenal atresia== blocks swallowed fluid and causes polyhydramnios, not oligohydramnios.",
    "Neural tube defect":
      "==Neural tube defects== impair swallowing and cause polyhydramnios.",
    "Fetal anemia":
      "==Fetal anemia== causes high-output failure and polyhydramnios.",
    "Monochorionic twin pregnancy":
      "==Monochorionic twins== can have unequal fluid (twin-twin transfusion), but a single fetus with severe low fluid at 18 weeks points to absent kidneys.",
  },
  'ic_ob-e12529bb74': {
    "Fetal renal agenesis":
      "==Fetal renal agenesis== causes severe oligohydramnios from early in pregnancy. Low fluid at 34 weeks with growth restriction and hypertension fits placental insufficiency.",
    "Maternal diabetes":
      "==Maternal diabetes== causes polyhydramnios and macrosomia, not low fluid with growth restriction.",
    "Fetal esophageal atresia":
      "==Fetal esophageal atresia== prevents swallowing and causes polyhydramnios.",
    "Multiple gestation":
      "==Multiple gestation== is not described here. Hypertension with growth restriction points to the placenta.",
  },
  'ic_ob-98f0cb429d': {
    "Fundal height measurement":
      "==Fundal height== can vary by 2-3 cm with obesity, fibroids or fetal position. It estimates but does not date a pregnancy.",
    "Serum beta-hCG level":
      "==Serum beta-hCG== varies too widely between pregnancies to date gestation.",
    "Third-trimester biparietal diameter":
      "==Third-trimester biparietal diameter== is least accurate, with an error of up to 3 weeks, because growth varies late in pregnancy.",
    "Date of first fetal movement":
      "==First fetal movement== (quickening) varies between 16 and 20 weeks and is unreliable.",
  },
  'ic_ob-d3157accb5': {
    "Reassurance":
      "==Reassurance== ignores a fundal height 6 cm below the expected 28 cm. A gap over 3 cm needs an ultrasound.",
    "Repeat fundal height in 4 weeks":
      "==Repeating fundal height in 4 weeks== delays detection of growth restriction or low fluid.",
    "Immediate delivery":
      "==Immediate delivery== is not justified without a diagnosis. Ultrasound comes first.",
    "Glucose tolerance test":
      "==Glucose tolerance test== screens for diabetes, which causes large size. A small fundal height suggests growth restriction or oligohydramnios.",
  },
  'ic_ob-62d51fdb0f': {
    "Contraction stress test":
      "==Contraction stress test== needs contractions to be induced and is rarely used now. The NST is the first test for decreased movement.",
    "Immediate cesarean delivery":
      "==Immediate cesarean delivery== at 32 weeks is not justified without evidence of fetal compromise. Testing comes first.",
    "Umbilical artery Doppler":
      "==Umbilical artery Doppler== is for suspected growth restriction. It is not the first test for reduced movement.",
    "Reassurance and kick counts":
      "==Reassurance and kick counts== are not enough once she reports decreased movement. The fetus must be assessed now.",
  },
  'ic_ob-84b93c0c4d': {
    "Fetal acidemia":
      "==Fetal acidemia== usually reduces variability and causes late decelerations. Moderate variability makes acidemia unlikely.",
    "Cord compression":
      "==Cord compression== causes variable decelerations, not simply absent accelerations.",
    "Placental abruption":
      "==Placental abruption== causes bleeding, pain, contractions and often late decelerations or bradycardia.",
    "Maternal fever":
      "==Maternal fever== causes fetal tachycardia above 160/min. The baseline here is 140.",
  },
  'ic_ob-b0316594bf': {
    "Immediate cesarean delivery":
      "==Immediate cesarean== is not justified by a nonreactive NST with normal variability. The BPP clarifies fetal status first.",
    "Repeat the NST in 1 week":
      "==Repeating the NST in 1 week== is too long with decreased movement and a nonreactive test.",
    "Discharge with kick counts":
      "==Discharge with kick counts== is unsafe after a nonreactive NST. More testing is needed now.",
    "Amniocentesis":
      "==Amniocentesis== tests lung maturity or genetics. It does not assess fetal well-being.",
  },
  'ic_ob-01766f0403': {
    "The fetus is acidemic":
      "==The fetus is acidemic== is the opposite. Two accelerations in 20 minutes show an intact, nonacidemic nervous system.",
    "The fetus has growth restriction":
      "==Growth restriction== cannot be judged from an NST. Ultrasound measures growth.",
    "Labor will begin within a week":
      "==Labor will begin within a week== cannot be predicted from an NST.",
    "Amniotic fluid is normal":
      "==Normal amniotic fluid== cannot be judged from an NST. Fluid is measured by ultrasound, as in the BPP.",
  },
  'ic_ob-3daf1d9f95': {
    "Immediate delivery":
      "==Immediate delivery== is for a BPP of 0-4, or 6 at term. At 32 weeks with a 6, repeat in 24 hours.",
    "Repeat in 1 week":
      "==Repeating in 1 week== is for a normal BPP of 8-10. A 6 is equivocal and needs reassessment within a day.",
    "Start betamethasone and deliver now":
      "==Betamethasone and delivery now== is too aggressive for an equivocal BPP at 32 weeks.",
    "No further testing":
      "==No further testing== is unsafe. A BPP of 6 is equivocal and must be repeated.",
  },
  'ic_ob-d95ad767d0': {
    "None until 42 weeks":
      "==No testing until 42 weeks== is wrong. Antenatal testing starts at 41 weeks because stillbirth risk rises.",
    "Daily maternal weights":
      "==Daily maternal weights== do not assess fetal well-being.",
    "Weekly umbilical artery Doppler only":
      "==Weekly umbilical artery Doppler only== is for growth restriction. Post-term surveillance uses BPP or NST with fluid volume.",
    "Contraction stress test every day":
      "==Daily contraction stress tests== are impractical and not recommended. Twice-weekly NST with AFI or BPP is used.",
  },
  'ic_ob-d47f5bb541': {
    "Uteroplacental insufficiency":
      "==Uteroplacental insufficiency== causes late decelerations, which reach their lowest point after the contraction peaks.",
    "Umbilical cord compression":
      "==Umbilical cord compression== causes variable decelerations: abrupt drops that vary in timing and shape.",
    "Fetal anemia":
      "==Fetal anemia== causes a sinusoidal pattern, not decelerations that mirror contractions.",
    "Maternal hypotension":
      "==Maternal hypotension== reduces placental flow and causes late decelerations or prolonged bradycardia.",
  },
  'ic_ob-43be16cf29': {
    "Fetal head compression":
      "==Fetal head compression== causes early decelerations that mirror contractions. These come after the peak.",
    "Fetal sleep":
      "==Fetal sleep== reduces variability and accelerations. It does not cause decelerations.",
    "Umbilical cord compression":
      "==Umbilical cord compression== causes abrupt variable decelerations, not gradual late ones.",
    "Normal fetal response":
      "==A normal fetal response== describes early decelerations. Recurrent late decelerations are abnormal.",
  },
  'ic_ob-70e225440c': {
    "Amnioinfusion":
      "==Amnioinfusion== is tried for recurrent variables that persist despite repositioning. It is not the first step.",
    "Immediate cesarean delivery":
      "==Immediate cesarean== is not needed with moderate variability, which shows the fetus is not acidemic.",
    "Forceps delivery":
      "==Forceps delivery== needs a fully dilated cervix. She is in the first stage of labor.",
    "Fetal scalp stimulation":
      "==Fetal scalp stimulation== checks for acidemia when variability is minimal. Variability is moderate here.",
  },
  'ic_ob-5a4ffff44f': {
    "Maternal repositioning and observation":
      "==Repositioning and observation== is not enough. Knee-chest position and elevating the presenting part buy time, but delivery must be immediate.",
    "Amnioinfusion":
      "==Amnioinfusion== cannot relieve a prolapsed cord, which is compressed outside the uterus.",
    "Oxytocin augmentation":
      "==Oxytocin augmentation== would increase compression of the cord. It is contraindicated.",
    "Fetal scalp sampling":
      "==Fetal scalp sampling== wastes time and is impossible with a breech presentation. A prolapsed cord needs emergency cesarean.",
  },
  'ic_ob-0d276793ff': {
    "Fetal acidemia":
      "==Fetal acidemia== reduces variability, but usually with late decelerations or an abnormal baseline. A recent opioid explains it here.",
    "Fetal heart block":
      "==Fetal heart block== causes a baseline of 50-80/min. The baseline is normal.",
    "Cord prolapse":
      "==Cord prolapse== causes sudden prolonged bradycardia. There are no decelerations.",
    "Fetal hyperthyroidism":
      "==Fetal hyperthyroidism== causes tachycardia. It is linked to maternal Graves disease, not opioids.",
  },
  'ic_ob-baa902b3bb': {
    "Fetal hypothyroidism":
      "==Fetal hypothyroidism== does not cause a heart rate of 70/min.",
    "Maternal hypothermia":
      "==Maternal hypothermia== can slow the fetal heart slightly but not to 70/min, and she is not described as cold.",
    "Cord compression":
      "==Cord compression== causes intermittent decelerations, not a fixed slow rate at 24 weeks.",
    "Fetal sleep":
      "==Fetal sleep== reduces variability but keeps the baseline normal. Anti-Ro antibodies damage the fetal conduction system.",
  },
  'ic_ob-f5a68c824d': {
    "Category I; routine care":
      "==Category I== requires moderate variability with no late or variable decelerations. Absent variability with lates is the worst category.",
    "Category II; continue monitoring only":
      "==Category II with monitoring only== is wrong. Absent variability with recurrent lates is category III.",
    "Category I; amnioinfusion":
      "==Category I with amnioinfusion== misclassifies it. Amnioinfusion is for variable decelerations.",
    "Category II; oxytocin increase":
      "==Increasing oxytocin== would worsen placental insufficiency. Oxytocin should be stopped.",
  },
  'ic_ob-b5079f4b10': {
    "Fetal head compression":
      "==Fetal head compression== causes early decelerations that mirror contractions. A smooth sine wave with no variability is not head compression.",
    "Fetal sleep cycle":
      "==A fetal sleep cycle== reduces variability for up to 40 minutes but does not cause a regular sine wave.",
    "Maternal fever":
      "==Maternal fever== causes fetal tachycardia. It does not cause a sinusoidal pattern.",
    "Normal reactive tracing":
      "==A normal reactive tracing== has accelerations and variability. A sinusoidal pattern is category III.",
  },
  'ic_ob-532bf02071': {
    "Group B Streptococcus culture":
      "==GBS culture== is done at 36-37 weeks. It predicts colonization at delivery, so early testing is useless.",
    "1-hour glucose challenge test":
      "==A 1-hour glucose challenge== is done at 24-28 weeks. Early testing is only for high-risk women.",
    "Thyroid antibodies":
      "==Thyroid antibodies== are not part of routine prenatal screening.",
    "Toxoplasma serology":
      "==Toxoplasma serology== is not routine in the US. It is done only if exposure or symptoms suggest infection.",
  },
  'ic_ob-dc9ed056a3': {
    "Every 4 weeks until delivery":
      "==Every 4 weeks until delivery== is the schedule only up to 28 weeks.",
    "Weekly from now on":
      "==Weekly from now on== starts too early. Weekly visits begin at 36 weeks.",
    "Only at 36 weeks and at delivery":
      "==Only at 36 weeks and delivery== leaves too large a gap to detect preeclampsia and growth problems.",
    "Every 3 weeks":
      "==Every 3 weeks== is not a standard schedule.",
  },
  'ic_ob-6b2063779a': {
    "No further testing":
      "==No further testing== is wrong in pregnancy. A test of cure is needed about 4 weeks after treatment.",
    "Cesarean delivery":
      "==Cesarean delivery== is not indicated for chlamydia. Treatment and test of cure are enough.",
    "Weekly cultures until delivery":
      "==Weekly cultures== are unnecessary. One test of cure and retesting in 3 months suffice.",
    "Test the infant only":
      "==Testing the infant only== misses ongoing infection in the mother.",
  },
  'ic_ob-3f2fd6dd6a': {
    "Amniocentesis at 12 weeks":
      "==Amniocentesis at 12 weeks== is too early and carries more risk. It is done from 15 weeks.",
    "Repeat screening at 16 weeks":
      "==Repeat screening at 16 weeks== delays diagnosis. An abnormal screen needs a diagnostic test.",
    "Reassurance":
      "==Reassurance== ignores a high-risk screen for trisomy 21.",
    "Termination counseling without testing":
      "==Termination counseling without testing== is wrong. A screening test must be confirmed before decisions are made.",
  },
  'ic_ob-afe86c095e': {
    "Quadruple screen":
      "==The quadruple screen== detects about 80% of trisomy 21. Cell-free DNA detects over 99%.",
    "Amniocentesis":
      "==Amniocentesis== is diagnostic, not a noninvasive screening test, and carries a small miscarriage risk.",
    "Nuchal translucency alone":
      "==Nuchal translucency alone== detects about 70% of trisomy 21. It is less sensitive than cell-free DNA.",
    "Maternal serum AFP":
      "==Maternal serum AFP== screens mainly for neural tube defects. It is poor alone for trisomy 21.",
  },
  'ic_ob-f3768455d2': {
    "Trisomy 18":
      "==Trisomy 18== lowers all quad markers, including hCG. hCG and inhibin are high here.",
    "Neural tube defect":
      "==Neural tube defects== raise AFP. AFP is low here.",
    "Trisomy 13":
      "==Trisomy 13== is not reliably detected by the quad screen. It is usually found on ultrasound or first-trimester screening.",
    "Twin gestation":
      "==Twin gestation== raises AFP and other markers. AFP is low here.",
  },
  'ic_ob-21d46f22cb': {
    "Trisomy 21":
      "==Trisomy 21== lowers AFP. A high AFP points elsewhere.",
    "Trisomy 18":
      "==Trisomy 18== lowers AFP, estriol and hCG.",
    "Normal finding":
      "==A normal finding== is wrong. AFP above 2.5 times the median is abnormal and needs ultrasound.",
    "Maternal diabetes":
      "==Maternal diabetes== lowers AFP slightly and raises the risk of neural tube defects, but it does not itself raise AFP.",
  },
  'ic_ob-075bd15ab0': {
    "Toxoplasmosis":
      "==Toxoplasmosis== causes hydrocephalus with diffuse calcifications and chorioretinitis. Hearing loss with periventricular calcifications fits CMV.",
    "Rubella":
      "==Rubella== causes cataracts, PDA and deafness. It does not cause periventricular calcifications.",
    "Syphilis":
      "==Syphilis== causes rhinitis, rash and bone changes. It does not cause periventricular calcifications.",
    "Herpes simplex virus":
      "==Herpes simplex== causes skin vesicles, encephalitis or sepsis in the first weeks. It does not cause periventricular calcifications.",
  },
  'ic_ob-19885a4fd1': {
    "Cytomegalovirus":
      "==Cytomegalovirus== causes microcephaly with periventricular calcifications and hearing loss. Hydrocephalus with scattered calcifications fits toxoplasmosis.",
    "Rubella":
      "==Rubella== causes cataracts, deafness and heart defects. It does not cause hydrocephalus with calcifications.",
    "Zika virus":
      "==Zika virus== causes severe microcephaly. This baby has macrocephaly from hydrocephalus.",
    "Syphilis":
      "==Syphilis== causes rhinitis, rash and bone lesions. It does not cause hydrocephalus with intracranial calcifications.",
  },
  'ic_ob-17edf79b5d': {
    "Recommend termination":
      "==Termination== is discussed when infection occurs before 12 weeks, when defects are common. After 20 weeks the risk is very low.",
    "Give MMR vaccine now":
      "==MMR now== gives a live vaccine in pregnancy and is pointless during active infection.",
    "Give rubella immune globulin to the fetus":
      "==Rubella immune globulin to the fetus== is not a treatment. Immune globulin does not prevent fetal infection.",
    "Deliver early":
      "==Early delivery== offers no benefit and adds prematurity.",
  },
  'ic_ob-9c69cad9c2': {
    "Oral amoxicillin now for 7 days":
      "==Oral amoxicillin now== does not prevent colonization at delivery. GBS returns before labor.",
    "IV penicillin now and again at labor":
      "==IV penicillin now and at labor== adds a useless dose. Only intrapartum antibiotics prevent newborn infection.",
    "Only if she develops fever":
      "==Only if she develops fever== misses most cases. A positive culture alone is an indication.",
    "Only if membranes rupture over 18 hours":
      "==Only if membranes rupture over 18 hours== applies to women with unknown GBS status. A positive culture always needs prophylaxis.",
  },
  'ic_ob-93253c539b': {
    "Repeat urine culture only":
      "==Repeat urine culture only== is not enough. GBS bacteriuria means heavy colonization, so intrapartum prophylaxis is given.",
    "No prophylaxis because it was treated":
      "==No prophylaxis because it was treated== is wrong. Treatment does not clear colonization.",
    "Rectovaginal culture at 36 weeks to decide":
      "==Rectovaginal culture at 36 weeks== is not needed. GBS bacteriuria at any point already mandates prophylaxis.",
    "Oral penicillin for the rest of pregnancy":
      "==Oral penicillin for the rest of pregnancy== does not prevent newborn infection. Intrapartum IV antibiotics do.",
  },
  'ic_ob-3ddec72e0e': {
    "Yes, always":
      "==Yes, always== is wrong. With intact membranes and no labor, the baby is not exposed to vaginal GBS.",
    "Yes, with vancomycin":
      "==Vancomycin== is for penicillin-allergic women at high anaphylaxis risk. Prophylaxis is not needed here.",
    "Yes, for 48 hours after surgery":
      "==48 hours after surgery== is wrong. Postoperative antibiotics do not prevent newborn GBS.",
    "Only for the newborn":
      "==Treating only the newborn== is not needed when the baby was not exposed.",
  },
  'ic_ob-3c2dce79bb': {
    "Oral doxycycline for 4 weeks":
      "==Oral doxycycline== is a tetracycline, which stains fetal teeth and bone. It is contraindicated in pregnancy.",
    "Azithromycin":
      "==Azithromycin== has high treatment failure in syphilis and does not reliably prevent congenital disease.",
    "Ceftriaxone":
      "==Ceftriaxone== is not proven to prevent congenital syphilis. Penicillin is the only reliable drug in pregnancy.",
    "Treat after delivery":
      "==Treatment after delivery== allows congenital syphilis. Treatment must happen now.",
  },
  'ic_ob-a61926e67a': {
    "Cataracts":
      "==Cataracts== are a sign of congenital rubella. Notched, peg-shaped incisors are Hutchinson teeth of late congenital syphilis.",
    "Periventricular calcifications":
      "==Periventricular calcifications== are typical of congenital CMV, not syphilis.",
    "Limb hypoplasia":
      "==Limb hypoplasia== with skin scarring is typical of congenital varicella.",
    "Microcephaly":
      "==Microcephaly== is typical of CMV and Zika. Hutchinson teeth go with interstitial keratitis and eighth-nerve deafness.",
  },
  'ic_ob-935714b49f': {
    "Rubella immunity testing":
      "==Rubella immunity testing== prevents congenital rubella, which causes cataracts and deafness. Saber shins come from syphilis.",
    "Group B Strep culture":
      "==GBS culture== prevents early-onset sepsis. It does not prevent bone deformities.",
    "Maternal toxoplasma IgG":
      "==Toxoplasma IgG== relates to toxoplasmosis, which causes hydrocephalus and chorioretinitis, not saber shins.",
    "Newborn hearing screen":
      "==Newborn hearing screen== detects hearing loss. It does not prevent congenital infection.",
  },
  'ic_ob-10e0c38808': {
    "Scheduled cesarean delivery":
      "==Scheduled cesarean== is for active lesions or prodromal symptoms at labor. Without lesions, vaginal delivery is safe.",
    "No treatment unless lesions appear":
      "==No treatment unless lesions appear== misses the benefit of suppression, which lowers outbreaks and cesarean rates.",
    "Acyclovir only after delivery":
      "==Acyclovir only after delivery== misses protection at delivery, when transmission happens.",
    "Weekly viral cultures":
      "==Weekly viral cultures== do not predict shedding at delivery and are not recommended.",
  },
  'ic_ob-b07609a6e1': {
    "Hepatitis B vaccine only at 2 months":
      "==Vaccine only at 2 months== is far too late. The first dose must be given within 12 hours of birth.",
    "HBIG only":
      "==HBIG only== gives short-term protection. The vaccine is needed for lasting immunity.",
    "Lamivudine for 6 weeks":
      "==Lamivudine for 6 weeks== is not used for the infant. Antivirals are given to mothers with high viral loads.",
    "Nothing; avoid breastfeeding instead":
      "==Avoiding breastfeeding== is not needed. Breastfeeding is safe once the infant gets vaccine and HBIG.",
  },
  'ic_ob-402703dc86': {
    "Breastfeeding must be avoided":
      "==Avoiding breastfeeding== is not needed in hepatitis C unless nipples are cracked or bleeding.",
    "Ribavirin should be started in pregnancy":
      "==Ribavirin== is teratogenic and contraindicated in pregnancy. Direct-acting antivirals are given after delivery.",
    "Fetal scalp electrodes are recommended":
      "==Fetal scalp electrodes== increase exposure to maternal blood and should be avoided.",
    "Transmission is not related to viral load":
      "==Unrelated to viral load== is wrong. Higher viral load and HIV coinfection raise transmission.",
  },
  'ic_ob-f7b378ea30': {
    "Vaginal delivery with ART only":
      "==Vaginal delivery with ART only== is for viral loads under 1,000 copies/mL. Hers is 4,500.",
    "Induction of labor at 39 weeks":
      "==Induction at 39 weeks== allows labor and vaginal exposure with a high viral load.",
    "Vaginal delivery with artificial rupture of membranes":
      "==Artificial rupture of membranes== increases fetal exposure and is avoided with a detectable viral load.",
    "Cesarean only if labor is prolonged":
      "==Cesarean only if labor is prolonged== is too late. With a viral load over 1,000, cesarean is scheduled at 38 weeks, before labor.",
  },
  'ic_ob-8fab53c3bf': {
    "Zidovudine alone for 2 weeks":
      "==Zidovudine alone== is for low-risk infants whose mothers had suppressed viral loads. A viral load of 12,000 makes this high risk.",
    "No treatment until HIV is confirmed":
      "==Waiting for confirmation== delays prophylaxis. It must start within hours of birth.",
    "IV immune globulin":
      "==IV immune globulin== does not prevent HIV transmission.",
    "Breastfeeding to pass antibodies":
      "==Breastfeeding== transmits HIV. It is avoided in the US.",
  },
  'ic_ob-a09b2f89a7': {
    "Doxycycline":
      "==Doxycycline== is first-line outside pregnancy but is a tetracycline that affects fetal teeth and bone.",
    "Levofloxacin":
      "==Levofloxacin== is a fluoroquinolone, avoided in pregnancy because of cartilage effects.",
    "Ceftriaxone alone":
      "==Ceftriaxone alone== treats gonorrhea. It does not cover chlamydia.",
    "Metronidazole":
      "==Metronidazole== treats trichomoniasis and bacterial vaginosis. It does not cover chlamydia.",
  },
  'ic_ob-bc618e2009': {
    "Chromosomal abnormality":
      "==Chromosomal abnormality== causes early, symmetric growth restriction, with the head as small as the body. A spared head with a small abdomen points to the placenta.",
    "First-trimester congenital infection":
      "==First-trimester congenital infection== causes symmetric growth restriction from early in pregnancy.",
    "Constitutional smallness":
      "==Constitutional smallness== gives a small but proportionate fetus with normal Dopplers. Chronic hypertension and a small abdomen suggest placental disease.",
    "Wrong gestational dating":
      "==Wrong dating== would make all measurements small equally. Head sparing is a real growth pattern.",
  },
  'ic_ob-c6c0514332': {
    "Amniocentesis for karyotype":
      "==Amniocentesis for karyotype== is for early, severe or symmetric growth restriction with anomalies. Doppler guides management first.",
    "Middle cerebral artery Doppler only":
      "==MCA Doppler only== adds information but is not the first test. Umbilical artery Doppler is the key test in growth restriction.",
    "Contraction stress test":
      "==A contraction stress test== is rarely used and can stress a compromised fetus.",
    "Fetal echocardiogram":
      "==A fetal echocardiogram== is for suspected heart defects. It does not assess placental function.",
  },
  'ic_ob-d231a3786d': {
    "Uteroplacental insufficiency":
      "==Uteroplacental insufficiency== shows abnormal umbilical Doppler and slowing growth. Both are normal here.",
    "Trisomy 18":
      "==Trisomy 18== causes severe early growth restriction with anomalies such as clenched fists and heart defects.",
    "Congenital CMV":
      "==Congenital CMV== causes growth restriction with brain calcifications, ventriculomegaly or echogenic bowel.",
    "Gestational diabetes":
      "==Gestational diabetes== causes large babies, not small ones.",
  },
  'ic_ob-f685c1562c': {
    "Hypercalcemia":
      "==Hypercalcemia== is not typical. Growth-restricted newborns are prone to low calcium, not high.",
    "Hyperthermia":
      "==Hyperthermia== is not the risk. They lose heat easily and are prone to hypothermia.",
    "Anemia":
      "==Anemia== is not typical. Chronic hypoxia makes them polycythemic.",
    "Hypermagnesemia":
      "==Hypermagnesemia== occurs in babies of mothers given magnesium. It is not linked to smoking.",
  },
  'ic_ob-b344ad30c6': {
    "Monochorionic diamniotic":
      "==Monochorionic diamniotic== twins show a thin membrane meeting the placenta at a T sign. A thick lambda (twin peak) sign shows two chorions.",
    "Monochorionic monoamniotic":
      "==Monochorionic monoamniotic== twins have no dividing membrane at all.",
    "Conjoined twins":
      "==Conjoined twins== share body parts and have no dividing membrane.",
    "Dichorionic monoamniotic":
      "==Dichorionic monoamniotic== is not possible. Two chorions always mean two amnions.",
  },
  'ic_ob-b18bcd39b7': {
    "Placental abruption":
      "==Placental abruption== causes painful bleeding and fetal distress. It does not cause opposite fluid levels in twins.",
    "Cord entanglement of the twins":
      "==Cord entanglement== occurs in monoamniotic twins. These twins have a dividing membrane.",
    "Selective trisomy":
      "==Selective trisomy== would cause anomalies in one twin. It does not explain one twin's excess fluid with the other's low fluid.",
    "Vanishing twin":
      "==A vanishing twin== is early loss of one twin, usually in the first trimester. Both twins are alive here.",
  },
  'ic_ob-9823696bc5': {
    "Post-term pregnancy":
      "==Post-term pregnancy== is less likely in twins. Twins tend to deliver early.",
    "Rh alloimmunization":
      "==Rh alloimmunization== depends on blood types, not the number of fetuses.",
    "Cholelithiasis":
      "==Cholelithiasis== is linked to pregnancy in general, but twins are not a recognized risk factor.",
    "Breech-free delivery":
      "==Breech-free delivery== is wrong. Malpresentation, including breech, is more common in twins.",
  },
  'ic_ob-4f83fc8680': {
    "Routine care and vaginal delivery at 40 weeks":
      "==Routine care until 40 weeks== ignores the high risk of cord entanglement and sudden death in monoamniotic twins.",
    "Induction at 37 weeks":
      "==Induction at 37 weeks== is too late, and vaginal birth risks cord entanglement. Delivery is by cesarean at 32-34 weeks.",
    "Delivery at 24 weeks":
      "==Delivery at 24 weeks== causes extreme prematurity. Inpatient monitoring allows delivery at 32-34 weeks.",
    "Outpatient care until labor":
      "==Outpatient care until labor== misses cord accidents. Admission for daily monitoring is usual from 24-28 weeks.",
  },
  'ic_ob-769b625e6a': {
    "External cephalic version for both":
      "==External cephalic version for both== is not used once the first twin is delivered. The second can be turned internally or externally.",
    "Zavanelli maneuver":
      "==Zavanelli maneuver== pushes the head back for cesarean in severe shoulder dystocia. It is not for a breech second twin.",
    "McRoberts maneuver":
      "==McRoberts maneuver== flexes the mother's hips to free a shoulder dystocia.",
    "Woods screw maneuver":
      "==Woods screw maneuver== rotates the shoulders in shoulder dystocia.",
  },
  'ic_ob-25d7587879': {
    "Induction of labor":
      "==Induction of labor== should not start before fetal death is confirmed by ultrasound.",
    "Kleihauer-Betke test":
      "==Kleihauer-Betke test== is part of the workup after a stillbirth is confirmed. It is not the first step.",
    "Nonstress test":
      "==Nonstress test== needs a fetal heartbeat to record. Ultrasound confirms whether there is cardiac activity.",
    "Repeat Doppler in 1 week":
      "==Repeating Doppler in 1 week== is unsafe and delays diagnosis.",
  },
  'ic_ob-64488271d2': {
    "Uterine rupture":
      "==Uterine rupture== is linked to prior uterine surgery and labor. It is not caused by a retained fetus.",
    "Placenta previa":
      "==Placenta previa== is a placental position problem present before the demise. Retention does not cause it.",
    "Preeclampsia":
      "==Preeclampsia== is not caused by a retained dead fetus.",
    "Rh sensitization":
      "==Rh sensitization== can follow fetomaternal bleeding, but it is prevented with anti-D. The retention-related risk is DIC from tissue factor release.",
  },
  'ic_ob-d2a738e80e': {
    "Emergency cesarean":
      "==Emergency cesarean== adds maternal risk with no fetal benefit. The fetus has a lethal anomaly.",
    "External cephalic version":
      "==External cephalic version== is pointless in labor with anhydramnios and a lethal anomaly.",
    "Tocolysis to term":
      "==Tocolysis to term== delays the inevitable and does not help the fetus.",
    "Scheduled cesarean at 39 weeks":
      "==Scheduled cesarean at 39 weeks== is not possible since she is already in labor, and surgery adds maternal risk without benefit.",
  },
  'ic_ob-e6cea4ee9d': {
    "Say the cause will be known after tests":
      "==Saying the cause will be known after tests== leaves her blaming herself. Many stillbirths are never explained, and coffee did not cause it.",
    "Explain the plan for induction first":
      "==Explaining the induction plan first== ignores her question and her guilt. She needs to hear that it was not her fault.",
    "Reassure her about future pregnancies":
      "==Reassuring about future pregnancies== comes too soon and does not answer her worry.",
    "Describe the fetal demise in medical terms":
      "==Describing the demise in medical terms== is distancing. She needs a clear, compassionate answer.",
  },
  'ic_ob-660438b041': {
    "Preeclampsia without severe features":
      "==Preeclampsia without severe features== needs proteinuria (protein-creatinine ratio of 0.3 or more) or end-organ signs. Her ratio is 0.1 and labs are normal.",
    "Chronic hypertension":
      "==Chronic hypertension== starts before 20 weeks. Her BP was normal before 20 weeks.",
    "Preeclampsia with severe features":
      "==Preeclampsia with severe features== needs BP of 160/110 or more or end-organ damage. She has neither.",
    "White-coat hypertension":
      "==White-coat hypertension== is an office-only rise. Two readings 4 hours apart after 20 weeks meet gestational hypertension.",
  },
  'ic_ob-988cad18e0': {
    "Gestational hypertension":
      "==Gestational hypertension== is new hypertension after 20 weeks. She had hypertension before pregnancy.",
    "Worsening chronic hypertension only":
      "==Worsening chronic hypertension only== ignores the new proteinuria. New proteinuria on top of chronic hypertension is superimposed preeclampsia.",
    "HELLP syndrome":
      "==HELLP syndrome== needs hemolysis, high liver enzymes and low platelets. None are described.",
    "Eclampsia":
      "==Eclampsia== needs a seizure.",
  },
  'ic_ob-1d31c46fc9': {
    "Continue lisinopril":
      "==Continuing lisinopril== risks fetal kidney damage, oligohydramnios and skull defects. ACE inhibitors are contraindicated in pregnancy.",
    "Switch to losartan":
      "==Losartan== is an ARB with the same fetal kidney toxicity as ACE inhibitors.",
    "Add spironolactone":
      "==Spironolactone== has antiandrogenic effects that could feminize a male fetus. It is avoided.",
    "Stop all antihypertensives":
      "==Stopping all antihypertensives== risks uncontrolled hypertension. She needs a pregnancy-safe drug.",
  },
  'ic_ob-4237c5ffc4': {
    "Expectant management until 37 weeks":
      "==Expectant management until 37 weeks== is unsafe with severe features. At 34 weeks or more, she needs delivery.",
    "Oral methyldopa and recheck in a week":
      "==Oral methyldopa and recheck in a week== is far too slow for severe-range BP with headache and low platelets.",
    "Bed rest and steroids for 2 weeks":
      "==Bed rest and steroids for 2 weeks== delays delivery dangerously. Steroids are for under 34 weeks.",
    "Magnesium sulfate alone and observe":
      "==Magnesium alone== prevents seizures but does not control severe BP or treat the disease, which needs delivery.",
  },
  'ic_ob-6c6dd05025': {
    "Immediate cesarean delivery":
      "==Immediate cesarean== is not indicated for preeclampsia without severe features at 33 weeks.",
    "Induction of labor today":
      "==Induction today== is too early. Without severe features, delivery is at 37 weeks.",
    "Magnesium sulfate and delivery":
      "==Magnesium sulfate and delivery== is for severe features or eclampsia.",
    "Start lisinopril":
      "==Lisinopril== is contraindicated in pregnancy. BP under 160/110 does not need treatment in preeclampsia.",
  },
  'ic_ob-52e3fc59f4': {
    "Magnesium supplements":
      "==Magnesium supplements== do not prevent preeclampsia. IV magnesium prevents eclamptic seizures in women who already have it.",
    "Calcium channel blocker from conception":
      "==A calcium channel blocker== lowers BP but does not prevent preeclampsia.",
    "Vitamin C and E":
      "==Vitamin C and E== were studied and do not prevent preeclampsia.",
    "Bed rest after 20 weeks":
      "==Bed rest== does not prevent preeclampsia and raises clot risk.",
  },
  'ic_ob-201592b6fa': {
    "30 mg/day or more":
      "==30 mg/day== is in the normal range. It is the threshold for microalbuminuria in diabetes.",
    "150 mg/day or more":
      "==150 mg/day== is still within normal limits in pregnancy.",
    "1 g/day or more":
      "==1 g/day== is not the threshold. Even 300 mg/day meets the criterion.",
    "3.5 g/day or more":
      "==3.5 g/day== is nephrotic-range proteinuria. Much less is needed for preeclampsia.",
  },
  'ic_ob-b51087f195': {
    "Amniotic fluid embolism":
      "==Amniotic fluid embolism== occurs in labor or right after delivery with sudden shock, hypoxia and DIC.",
    "Pulmonary embolism":
      "==Pulmonary embolism== causes sudden dyspnea with clear lungs. Bilateral crackles after IV fluids point to pulmonary edema.",
    "Aspiration pneumonia":
      "==Aspiration pneumonia== follows vomiting or seizures with a decreased level of consciousness.",
    "Peripartum cardiomyopathy":
      "==Peripartum cardiomyopathy== usually presents in the last month or months after delivery with heart failure. Leaky capillaries after fluids are more likely here.",
  },
  'ic_ob-a6a6baac23': {
    "It worsens hypertension":
      "==Worsening hypertension== is not a magnesium effect. Magnesium can lower BP slightly.",
    "It causes fetal heart block":
      "==Fetal heart block== is not caused by magnesium.",
    "It interacts with pyridostigmine to cause seizures":
      "==Seizures with pyridostigmine== is not a known interaction. Magnesium blocks the neuromuscular junction.",
    "It is ineffective in myasthenia":
      "==Ineffective in myasthenia== is wrong. It is avoided because it worsens weakness, not because it fails.",
  },
  'ic_ob-c09133a559': {
    "IV labetalol":
      "==IV labetalol== is a beta blocker, contraindicated with asthma and bradycardia.",
    "IV esmolol":
      "==IV esmolol== is a beta blocker and would worsen bradycardia and asthma.",
    "Oral atenolol":
      "==Oral atenolol== is a beta blocker that also causes growth restriction, and oral drugs are too slow.",
    "IV enalaprilat":
      "==IV enalaprilat== is an ACE inhibitor, contraindicated in pregnancy.",
  },
  'ic_ob-0a43b4c25f': {
    "Postpartum thyroiditis":
      "==Postpartum thyroiditis== appears 1-6 months after delivery with palpitations or fatigue. It does not cause severe hypertension with headache at 10 days.",
    "Tension headache only":
      "==Tension headache only== ignores the severe-range BP. Preeclampsia can appear up to 6 weeks after delivery.",
    "Sheehan syndrome":
      "==Sheehan syndrome== follows hemorrhage and causes failure to lactate and low BP. It does not cause hypertension.",
    "Normal postpartum changes":
      "==Normal postpartum changes== do not include BP of 164/108 with headache.",
  },
  'ic_ob-19c2a24566': {
    "Lorazepam":
      "==Lorazepam== stops seizures in general but is less effective than magnesium for eclampsia.",
    "Phenytoin":
      "==Phenytoin== is inferior to magnesium for preventing and treating eclampsia.",
    "Levetiracetam":
      "==Levetiracetam== is not first-line for eclampsia. Magnesium is the drug of choice.",
    "Hydralazine alone":
      "==Hydralazine alone== lowers BP but does not stop or prevent seizures.",
  },
  'ic_ob-04290bd605': {
    "Expectant management until 37 weeks":
      "==Expectant management until 37 weeks== is dangerous in HELLP. Liver rupture and DIC can follow.",
    "Cholecystectomy":
      "==Cholecystectomy== treats gallbladder disease. Hemolysis, high liver enzymes and low platelets with hypertension are HELLP.",
    "Platelet transfusion and observe":
      "==Platelet transfusion and observe== does not treat HELLP. Delivery is the treatment.",
    "Plasma exchange":
      "==Plasma exchange== treats TTP, which has very low platelets and neurologic signs without hypertension. HELLP resolves after delivery.",
  },
  'ic_ob-d8a5068337': {
    "Start insulin":
      "==Starting insulin== is premature. An abnormal screen must be confirmed by the 3-hour test.",
    "Start metformin":
      "==Starting metformin== is premature before the diagnosis is confirmed.",
    "Diet changes and recheck in 4 weeks":
      "==Diet changes and recheck in 4 weeks== delays the diagnosis. The 3-hour test confirms it now.",
    "Hemoglobin A1c":
      "==Hemoglobin A1c== is not reliable for diagnosing gestational diabetes.",
  },
  'ic_ob-a6bdde9aa7': {
    "Continue diet for 4 more weeks":
      "==Four more weeks of diet== keeps the fetus exposed to high glucose. Fasting goals (under 95 mg/dL) are not met.",
    "Induce labor now":
      "==Inducing labor now== is not the answer to poor glucose control. Treatment comes first.",
    "Start a sulfonylurea at maximal dose only":
      "==A maximal-dose sulfonylurea== crosses the placenta and causes neonatal hypoglycemia. Insulin is first-line.",
    "No treatment; this is acceptable":
      "==No treatment== is wrong. Fasting values above 95 mg/dL raise the risk of macrosomia and stillbirth.",
  },
  'ic_ob-230ae70017': {
    "No follow-up needed":
      "==No follow-up== misses the large lifetime risk of type 2 diabetes after gestational diabetes.",
    "HbA1c the next day":
      "==HbA1c the next day== is unreliable after delivery because of blood loss and turnover.",
    "Annual fasting glucose starting in 10 years":
      "==Starting in 10 years== is too late. Screening starts at 4-12 weeks, then every 1-3 years.",
    "Continue insulin for 6 months":
      "==Continuing insulin for 6 months== is not needed. Gestational diabetes usually resolves after delivery.",
  },
  'ic_ob-f4dee3468a': {
    "At 24-28 weeks only":
      "==Only at 24-28 weeks== is for average-risk women. Obesity with PCOS and a prior macrosomic baby needs early screening.",
    "At 36 weeks":
      "==At 36 weeks== is too late to treat diabetes during pregnancy.",
    "Only if glucosuria appears":
      "==Only if glucosuria appears== is unreliable. Glucosuria is common and normal in pregnancy.",
    "After delivery":
      "==After delivery== is too late. Undiagnosed diabetes in pregnancy harms the fetus.",
  },
  'ic_ob-7cb5406456': {
    "Fetal hyperinsulinemia causes macrosomia":
      "==Fetal hyperinsulinemia== causes macrosomia later in pregnancy. It does not cause anomalies, which form in the first trimester.",
    "Maternal ketones cause hypoxia":
      "==Maternal ketones causing hypoxia== is not the mechanism of birth defects.",
    "Placental lactogen is toxic":
      "==Placental lactogen== causes insulin resistance in later pregnancy. It is not toxic and does not cause anomalies.",
    "Polyhydramnios compresses the fetus":
      "==Polyhydramnios== occurs later in pregnancy. It does not cause heart defects or sacral agenesis.",
  },
  'ic_ob-3b0c388290': {
    "Hypercalcemia from vitamin D excess":
      "==Hypercalcemia== is not seen. Infants of diabetic mothers get hypocalcemia, partly from low magnesium suppressing PTH.",
    "Hyperkalemia from hemolysis":
      "==Hyperkalemia from hemolysis== is not typical. Jitteriness at 30 hours points to low calcium.",
    "Hypernatremia from dehydration":
      "==Hypernatremia from dehydration== is not typical in these infants.",
    "Hypophosphatemia from refeeding":
      "==Hypophosphatemia from refeeding== is not the usual problem; phosphate tends to be high with low calcium.",
  },
  'ic_ob-dd16972177': {
    "Maternal ketones damage the lungs":
      "==Maternal ketones== do not damage fetal lungs.",
    "Macrosomia compresses the chest":
      "==Macrosomia compressing the chest== is not the mechanism. Insulin delays surfactant production.",
    "Polycythemia causes lung edema":
      "==Polycythemia== causes sluggish flow but is not the cause of respiratory distress syndrome.",
    "They are usually post-term":
      "==Post-term birth== is not usual; these infants are often delivered early, and respiratory distress comes from immature surfactant.",
  },
  'ic_ob-1603eff0f3': {
    "Progression requiring septal myectomy":
      "==Progression requiring septal myectomy== describes inherited hypertrophic cardiomyopathy. In infants of diabetic mothers the hypertrophy regresses.",
    "Lifelong beta blockers":
      "==Lifelong beta blockers== are not needed. Beta blockers may be used briefly for obstruction, then stopped.",
    "Heart transplant":
      "==Heart transplant== is not needed. The condition resolves on its own.",
    "Progression to dilated cardiomyopathy":
      "==Progression to dilated cardiomyopathy== does not occur. The septal hypertrophy regresses by about 12 months.",
  },
  'ic_ob-a168ed01c4': {
    "Pregnancy is safe with close monitoring":
      "==Safe with close monitoring== is wrong. Maternal mortality in pulmonary hypertension is very high, 30-50%.",
    "Pregnancy is safe after 30":
      "==Safe after 30== is wrong. Age does not change the risk.",
    "Pregnancy is safe if she stops her medications":
      "==Safe if she stops her medications== is wrong. Stopping therapy worsens the disease.",
    "Only cesarean delivery makes it safe":
      "==Only cesarean makes it safe== is wrong. The danger comes from the circulatory changes of pregnancy and the postpartum period, not the delivery route.",
  },
  'ic_ob-8fca623204': {
    "Nulliparity":
      "==Nulliparity== is not a strong risk factor for preterm birth. A prior spontaneous preterm birth is the strongest predictor.",
    "Maternal age under 25":
      "==Maternal age under 25== is not a major risk. Teenage pregnancy raises risk slightly, but far less than a prior preterm birth.",
    "Prior cesarean delivery":
      "==A prior cesarean== raises the risk of previa and rupture. It is not a major risk factor for spontaneous preterm birth.",
    "Female fetus":
      "==A female fetus== is not a risk factor. Male fetuses are slightly more likely to be born preterm.",
  },
  'ic_ob-5b8b96ad47': {
    "Fetal fibronectin now":
      "==Fetal fibronectin== is used after 22 weeks in women with symptoms. It is not a screening test at 18 weeks.",
    "Prophylactic cerclage":
      "==Prophylactic cerclage== is for a history of painless second-trimester loss. A cone biopsy alone does not justify it.",
    "Weekly digital cervical exams":
      "==Weekly digital exams== are inaccurate and can introduce infection. Ultrasound measures cervical length reliably.",
    "Start 17-hydroxyprogesterone":
      "==17-hydroxyprogesterone== was used for prior spontaneous preterm birth, which she does not have, and it is no longer recommended.",
  },
  'ic_ob-557107f131': {
    "Cerclage":
      "==Cerclage== is for a short cervix in women with a prior preterm birth. Without that history, vaginal progesterone is first-line.",
    "Bed rest":
      "==Bed rest== does not prevent preterm birth and raises clot risk.",
    "Indomethacin":
      "==Indomethacin== is a tocolytic for active preterm labor. She has no contractions.",
    "Immediate delivery":
      "==Immediate delivery== at 21 weeks would be previable. A short cervix is treated to prolong pregnancy.",
  },
  'ic_ob-e9c89a75e8': {
    "Imminent preterm delivery":
      "==Imminent preterm delivery== is the opposite. A negative fibronectin has a very high negative predictive value for delivery within 2 weeks.",
    "Ruptured membranes":
      "==Ruptured membranes== are diagnosed by pooling, nitrazine and ferning, not fibronectin.",
    "Intraamniotic infection":
      "==Intraamniotic infection== is suggested by fever, tachycardia and uterine tenderness. Fibronectin does not test for it.",
    "Need for immediate cerclage":
      "==Immediate cerclage== is not indicated by a negative fibronectin. A cerclage is placed for cervical insufficiency, usually before 24 weeks.",
  },
  'ic_ob-dd78ea6ff5': {
    "Vaginal progesterone only":
      "==Vaginal progesterone only== is for a short cervix without a typical history. Two painless second-trimester losses mean cervical insufficiency, treated with cerclage.",
    "Indomethacin from 20 weeks":
      "==Indomethacin== stops contractions. Cervical insufficiency causes painless dilation without contractions.",
    "Bed rest from 18 weeks":
      "==Bed rest== does not prevent second-trimester loss.",
    "Weekly fetal fibronectin":
      "==Weekly fetal fibronectin== does not prevent loss and is not used before 22 weeks.",
  },
  'ic_ob-0bd7fcb070': {
    "It is effective only after 28 weeks":
      "==Effective only after 28 weeks== is wrong. Cerclage is usually placed before 24 weeks.",
    "It causes preeclampsia":
      "==It causes preeclampsia== is wrong. Cerclage has no link to preeclampsia.",
    "It requires general anesthesia":
      "==General anesthesia== is not required. Cerclage is usually done under regional anesthesia.",
    "It increases the risk of twin pregnancy":
      "==Twin pregnancy risk== has nothing to do with cerclage. The problem is membrane rupture and infection.",
  },
  'ic_ob-30b3cfd47b': {
    "Steroids only":
      "==Steroids only== miss GBS prophylaxis, magnesium for neuroprotection (under 32 weeks) and tocolysis to allow steroids to work.",
    "Immediate cesarean delivery":
      "==Immediate cesarean== is not indicated. She is stable with a reassuring tracing.",
    "Nifedipine and discharge home":
      "==Nifedipine and discharge== is unsafe during active preterm labor at 30 weeks.",
    "Magnesium sulfate only":
      "==Magnesium only== gives neuroprotection but misses steroids for lung maturity and GBS prophylaxis.",
  },
  'ic_ob-000d016968': {
    "Maternal pulmonary edema":
      "==Maternal pulmonary edema== is a risk of magnesium and beta-agonists. It is not the reason to avoid indomethacin after 32 weeks.",
    "Fetal tachycardia":
      "==Fetal tachycardia== is a terbutaline effect. Indomethacin does not cause it.",
    "Maternal hyperglycemia":
      "==Maternal hyperglycemia== is caused by betamethasone and terbutaline, not indomethacin.",
    "Neonatal hypocalcemia":
      "==Neonatal hypocalcemia== is not an indomethacin effect. Indomethacin causes oligohydramnios and closes the ductus.",
  },
  'ic_ob-eb901c4ff4': {
    "Betamethasone-induced tachycardia":
      "==Betamethasone== can raise glucose and white count but does not cause sudden tachycardia.",
    "Intraamniotic infection":
      "==Intraamniotic infection== causes fever, uterine tenderness and fetal tachycardia. A rise within an hour of nifedipine is a drug effect.",
    "Pulmonary embolism":
      "==Pulmonary embolism== causes sudden dyspnea and hypoxia, not isolated tachycardia after nifedipine.",
    "Magnesium toxicity":
      "==Magnesium toxicity== causes loss of reflexes, respiratory depression and bradycardia, not tachycardia.",
  },
  'ic_ob-fb88e0e7e1': {
    "Oxytocin augmentation":
      "==Oxytocin augmentation== is for arrested active labor. This is prodromal (false) labor with no cervical change.",
    "Amniotomy":
      "==Amniotomy== is a labor intervention. She is not in labor.",
    "Cesarean delivery":
      "==Cesarean delivery== is not indicated. Irregular mild contractions without cervical change are prodromal labor.",
    "Admit for epidural":
      "==Admission for epidural== is not needed. She is not in active labor.",
  },
  'ic_ob-4bded4b91f': {
    "Oxytocin augmentation":
      "==Oxytocin augmentation== is for inadequate contractions. Hers are already adequate, so arrest needs cesarean.",
    "Continue observation for 4 hours":
      "==Observation for 4 more hours== is not needed. Active-phase arrest is 4 hours with adequate contractions (or 6 with inadequate).",
    "Amnioinfusion":
      "==Amnioinfusion== treats variable decelerations. It does not treat labor arrest.",
    "Epidural placement":
      "==Epidural placement== relieves pain but does not resolve arrest of dilation.",
  },
  'ic_ob-32fa0d3749': {
    "If not delivered within 5 minutes":
      "==Within 5 minutes== is too short. The placenta often takes 5-30 minutes to separate.",
    "If not delivered within 2 hours":
      "==Within 2 hours== is too long. After 30 minutes, retained placenta raises hemorrhage risk.",
    "Only if bleeding exceeds 1 L":
      "==Only with bleeding over 1 L== is wrong. A placenta not delivered by 30 minutes is retained, bleeding or not.",
    "If not delivered within 24 hours":
      "==Within 24 hours== is far too long. A retained placenta causes hemorrhage and infection.",
  },
  'ic_ob-4e37aac051': {
    "Uterine rupture":
      "==Uterine rupture== is rare and causes sudden pain and fetal bradycardia, usually with a prior scar.",
    "Cervical insufficiency":
      "==Cervical insufficiency== causes painless second-trimester dilation. It is not a cause of second-stage arrest.",
    "Placenta previa":
      "==Placenta previa== prevents vaginal delivery and causes bleeding. It does not cause arrest with the head engaged.",
    "Polyhydramnios":
      "==Polyhydramnios== raises the risk of malpresentation and cord prolapse. It is not the usual cause of second-stage arrest.",
  },
  'ic_ob-39ea0e83b8': {
    "Common peroneal nerve":
      "==Common peroneal nerve== injury causes foot drop and numbness over the lateral leg, from pressure at the fibular head in stirrups.",
    "Obturator nerve":
      "==Obturator nerve== injury weakens hip adduction and numbs the medial thigh only. It does not weaken knee extension.",
    "Sciatic nerve":
      "==Sciatic nerve== injury weakens knee flexion and all foot muscles. Weak knee extension points to the femoral nerve.",
    "Pudendal nerve":
      "==Pudendal nerve== injury causes perineal numbness and incontinence. It does not affect the thigh.",
  },
  'ic_ob-6185cbaad5': {
    "External cephalic version now":
      "==External cephalic version now== is too early. Most fetuses turn on their own before 37 weeks.",
    "Scheduled cesarean at 39 weeks":
      "==Scheduled cesarean at 39 weeks== is premature planning. The fetus may still turn.",
    "Internal podalic version":
      "==Internal podalic version== is used for a second twin, not a singleton at 28 weeks.",
    "Hospital admission":
      "==Hospital admission== is not needed for a transverse lie at 28 weeks.",
  },
  'ic_ob-55a93585ec': {
    "Scheduled cesarean at 39 weeks":
      "==Scheduled cesarean at 39 weeks== skips the chance to turn the baby head-down. ECV is offered first.",
    "Wait for spontaneous version":
      "==Waiting for spontaneous version== is unlikely to work after 37 weeks.",
    "Internal podalic version in labor":
      "==Internal podalic version== is used only for a second twin, not a singleton.",
    "Induction of labor now":
      "==Induction now== with a breech fetus is not appropriate. ECV comes first.",
  },
  'ic_ob-bf846a3ea8': {
    "External cephalic version":
      "==External cephalic version== is not done in active labor.",
    "Vaginal breech delivery":
      "==Vaginal breech delivery== of a preterm infant risks head entrapment, because the head is larger than the body.",
    "Tocolysis until 37 weeks":
      "==Tocolysis until 37 weeks== is not used after 34 weeks.",
    "Oxytocin augmentation":
      "==Oxytocin augmentation== is not used for active preterm breech labor.",
  },
  'ic_ob-efbc17de0f': {
    "Frank breech":
      "==Frank breech== (hips flexed, knees extended) is the best breech type for vaginal delivery.",
    "Complete breech":
      "==Complete breech== (hips and knees flexed) can be delivered vaginally in selected cases.",
    "Any breech after 37 weeks":
      "==Any breech after 37 weeks== is not a contraindication. Selected term frank breeches can deliver vaginally.",
    "Breech in a multiparous woman":
      "==Breech in a multiparous woman== is not a contraindication. A proven pelvis is favorable.",
  },
  'ic_ob-83a0a85a71': {
    "Placental abruption":
      "==Placental abruption== causes painful bleeding. It is not caused by an unengaged presenting part.",
    "Uterine inversion":
      "==Uterine inversion== follows traction on the cord in the third stage.",
    "Amniotic fluid embolism":
      "==Amniotic fluid embolism== is rare and unpredictable. It is not linked to a high presenting part.",
    "Shoulder dystocia":
      "==Shoulder dystocia== is linked to macrosomia. It is not caused by a high presenting part.",
  },
  'ic_ob-14f4f717b4': {
    "A trial of labor is safe":
      "==Trial of labor is safe== is wrong. A classical incision has a high rupture risk (up to 12%).",
    "Labor is safe if induced with oxytocin":
      "==Induction with oxytocin== increases rupture risk further.",
    "Labor is safe only after 41 weeks":
      "==Safe after 41 weeks== is wrong. Cesarean is scheduled at 36-37 weeks before labor begins.",
    "Labor is safe with an epidural":
      "==Safe with an epidural== is wrong. An epidural does not lower rupture risk.",
  },
  'ic_ob-191e22b4e1': {
    "Zavanelli maneuver":
      "==Zavanelli maneuver== is a last resort, pushing the head back for cesarean after other maneuvers fail.",
    "Fundal pressure":
      "==Fundal pressure== impacts the shoulder further and risks uterine rupture.",
    "Pulling harder on the head":
      "==Pulling harder on the head== stretches the brachial plexus and causes Erb palsy.",
    "Cesarean delivery":
      "==Cesarean delivery== cannot be done with the head already delivered without the Zavanelli maneuver. McRoberts comes first.",
  },
  'ic_ob-c4dccd3722': {
    "Klumpke palsy; surgery":
      "==Klumpke palsy== injures C8-T1 and causes a claw hand with loss of grasp. Grasp is intact here.",
    "Clavicle fracture; figure-of-8 brace":
      "==Clavicle fracture== causes crepitus and pain, with an asymmetric Moro, but the arm is not held in a waiter's tip posture.",
    "Humerus fracture; casting":
      "==Humerus fracture== causes pain and swelling with deformity. Waiter's tip posture is a C5-C6 nerve injury.",
    "Erb palsy; immediate nerve repair":
      "==Immediate nerve repair== is wrong. Most Erb palsies recover by 3-6 months with physical therapy.",
  },
  'ic_ob-a4e03ce916': {
    "Preterm birth":
      "==Preterm birth== involves smaller babies, making shoulder dystocia less likely.",
    "Breech presentation":
      "==Breech presentation== has its own complication, head entrapment. Shoulder dystocia occurs with a head-first delivery.",
    "Oligohydramnios":
      "==Oligohydramnios== is not linked to shoulder dystocia.",
    "Placenta previa":
      "==Placenta previa== requires cesarean, so shoulder dystocia does not occur.",
  },
  'ic_ob-a453ce3fee': {
    "Weekly nonstress tests until 44 weeks":
      "==Testing until 44 weeks== is unsafe. Stillbirth risk rises sharply after 42 weeks.",
    "Await spontaneous labor":
      "==Awaiting spontaneous labor== is not recommended after 42 weeks.",
    "Amniocentesis for lung maturity":
      "==Amniocentesis for lung maturity== is not needed at 42 weeks; the lungs are mature.",
    "Cesarean only if fetal distress":
      "==Cesarean only for fetal distress== waits for harm. Delivery, usually by induction, is recommended at 42 weeks.",
  },
  'ic_ob-f6f0541e47': {
    "Gastroschisis":
      "==Gastroschisis== is linked to preterm birth and growth restriction, not post-term pregnancy.",
    "Duodenal atresia":
      "==Duodenal atresia== causes polyhydramnios and often preterm labor.",
    "Fetal hyperthyroidism with goiter":
      "==Fetal hyperthyroidism== is not linked to post-term pregnancy.",
    "Twin gestation":
      "==Twin gestation== tends to deliver early, not late.",
  },
  'ic_ob-93cf1b53f1': {
    "Transabdominal ultrasound":
      "==Transabdominal ultrasound== is safe and is how a previa is diagnosed.",
    "IV fluids":
      "==IV fluids== are needed for bleeding and are safe.",
    "Fetal heart monitoring":
      "==Fetal heart monitoring== is essential and safe.",
    "Blood type and crossmatch":
      "==Type and crossmatch== prepares for transfusion and is appropriate.",
  },
  'ic_ob-c618c4b4fb': {
    "Cesarean delivery now":
      "==Cesarean now== at 20 weeks would end a previable pregnancy. Most low-lying placentas move up by the third trimester.",
    "Strict bed rest until delivery":
      "==Strict bed rest== does not improve outcomes and raises clot risk.",
    "Cerclage placement":
      "==Cerclage== is for cervical insufficiency. It is not used for previa.",
    "Induce labor at 34 weeks":
      "==Inducing labor== is contraindicated with placenta previa. Persistent previa needs cesarean at 36-37 weeks.",
  },
  'ic_ob-f2c8092e7b': {
    "Placenta previa":
      "==Placenta previa== causes painless bleeding, but the blood is maternal, and the fetus is not suddenly compromised at rupture.",
    "Placental abruption":
      "==Placental abruption== is painful with a tender uterus.",
    "Uterine rupture":
      "==Uterine rupture== causes sudden pain and loss of the presenting part, usually with a prior scar.",
    "Cervical laceration":
      "==Cervical laceration== follows delivery. It does not cause fetal bradycardia with a sinusoidal pattern.",
  },
  'ic_ob-a18b446b57': {
    "Placental abruption":
      "==Placental abruption== causes painful bleeding with a rigid uterus, but the presenting part does not retreat.",
    "Placenta previa":
      "==Placenta previa== is painless and would be known before labor.",
    "Vasa previa":
      "==Vasa previa== causes painless bleeding at rupture with fetal bradycardia. It does not cause severe pain or loss of station.",
    "Normal labor":
      "==Normal labor== does not cause sudden severe pain with loss of station and fetal bradycardia.",
  },
  'ic_ob-37f1e14109': {
    "Placenta previa":
      "==Placenta previa== causes painless bleeding with a soft uterus.",
    "Vasa previa":
      "==Vasa previa== causes painless bleeding at membrane rupture with fetal bradycardia.",
    "Uterine rupture":
      "==Uterine rupture== usually occurs in labor with a prior scar, with loss of station.",
    "Bloody show":
      "==Bloody show== is a small amount of mucus and blood as the cervix changes. It is not painful bleeding with a rigid uterus.",
  },
  'ic_ob-6071b23054': {
    "Immediate CT of the abdomen":
      "==Immediate CT== is unsafe in a hypotensive patient. Resuscitation comes first.",
    "Tocolysis":
      "==Tocolysis== is contraindicated with suspected abruption; it may mask bleeding.",
    "Digital cervical examination":
      "==Digital cervical examination== should wait until previa is excluded.",
    "Wait for the Kleihauer-Betke result":
      "==Waiting for the Kleihauer-Betke result== delays resuscitation. It only guides the anti-D dose.",
  },
  'ic_ob-d6b495d202': {
    "Immediate induction of labor":
      "==Immediate induction== at 30 weeks adds prematurity. PPROM before 34 weeks without infection is managed expectantly.",
    "Tocolysis with indomethacin":
      "==Indomethacin tocolysis== is not used in PPROM. It can worsen low fluid.",
    "Cerclage":
      "==Cerclage== is contraindicated after membrane rupture.",
    "Discharge home":
      "==Discharge home== is unsafe. PPROM needs hospital care for infection and cord problems.",
  },
  'ic_ob-52bc68db6e': {
    "Preterm prelabor rupture of membranes":
      "==PPROM== shows pooling, a positive nitrazine test and ferning. All are negative.",
    "Bacterial vaginosis":
      "==Bacterial vaginosis== causes a gray, fishy discharge. It does not cause fluid leakage with coughing.",
    "Cervical insufficiency":
      "==Cervical insufficiency== causes painless dilation in the second trimester, not leakage with coughing.",
    "Vasa previa":
      "==Vasa previa== causes painless bleeding at rupture, not clear fluid leakage.",
  },
  'ic_ob-9e7195875a': {
    "Immediate cesarean delivery":
      "==Immediate cesarean== is not required for chorioamnionitis. Antibiotics and delivery by the usual route are the plan.",
    "Acetaminophen and observation":
      "==Acetaminophen and observation== misses infection, which harms both mother and baby.",
    "Oral amoxicillin":
      "==Oral amoxicillin== is not enough. IV broad-spectrum antibiotics are needed.",
    "Stop labor with tocolysis":
      "==Tocolysis== is contraindicated. Infection needs delivery.",
  },
  'ic_ob-9a13cddc7c': {
    "Emergency cesarean delivery":
      "==Emergency cesarean== is not needed when the tracing is reassuring. Chorioamnionitis alone is not an indication for cesarean.",
    "Continue antibiotics for 7 days before delivery":
      "==Seven days of antibiotics before delivery== is wrong. Infection does not resolve until delivery.",
    "Tocolysis":
      "==Tocolysis== is contraindicated with infection.",
    "Discharge on oral antibiotics":
      "==Discharge on oral antibiotics== is unsafe. She needs IV antibiotics and delivery.",
  },
  'ic_ob-50f494b6e8': {
    "Inevitable abortion":
      "==Inevitable abortion== has an open cervical os with bleeding. Her os is closed.",
    "Incomplete abortion":
      "==Incomplete abortion== has an open os with some products already passed. Her os is closed and the pregnancy is intact.",
    "Missed abortion":
      "==Missed abortion== shows an embryo without cardiac activity. This embryo has a heartbeat.",
    "Complete abortion":
      "==Complete abortion== has an empty uterus with a closed os. A live pregnancy is still present.",
  },
  'ic_ob-a1ae521781': {
    "Threatened abortion":
      "==Threatened abortion== has bleeding with a live embryo. This embryo has no cardiac activity.",
    "Complete abortion":
      "==Complete abortion== shows an empty uterus. An embryo is still present.",
    "Ectopic pregnancy":
      "==Ectopic pregnancy== shows an empty uterus, often with an adnexal mass. The embryo is in the uterus.",
    "Normal early pregnancy":
      "==A normal early pregnancy== has cardiac activity by about 7 weeks. None is seen at 10 weeks.",
  },
  'ic_ob-7ed789cee6': {
    "Hysterectomy":
      "==Hysterectomy== is never needed for an uncomplicated incomplete abortion.",
    "Methotrexate":
      "==Methotrexate== treats ectopic pregnancy. It does not expel retained intrauterine tissue.",
    "Oxytocin infusion only":
      "==Oxytocin infusion only== is used later in pregnancy. The first-trimester uterus has few oxytocin receptors.",
    "Mifepristone alone without follow-up":
      "==Mifepristone without follow-up== is wrong. Mifepristone is combined with misoprostol, and completion must be confirmed.",
  },
  'ic_ob-d8b06c457e': {
    "Oral antibiotics and follow-up":
      "==Oral antibiotics and follow-up== are not enough for septic abortion. IV antibiotics and evacuation are needed.",
    "Methotrexate injection":
      "==Methotrexate== treats ectopic pregnancy. Infected retained tissue must be removed.",
    "Hysterectomy as first step":
      "==Hysterectomy first== is for failure of curettage and antibiotics, or necrotizing infection.",
    "Observation":
      "==Observation== risks sepsis and death. The source must be removed.",
  },
  'ic_ob-476936a5da': {
    "Serum progesterone":
      "==Serum progesterone== does not explain recurrent losses with a DVT.",
    "Hysterosalpingography only":
      "==Hysterosalpingography only== looks for uterine anomalies but misses the clotting disorder suggested by the DVT.",
    "Prolactin only":
      "==Prolactin only== can affect early pregnancy but does not explain a DVT.",
    "Karyotype of the father only":
      "==Karyotype of the father only== misses maternal translocations and antiphospholipid syndrome, which explains the DVT.",
  },
  'ic_ob-eae0ec7eac': {
    "Laparotomy":
      "==Laparotomy== is for unstable patients or rupture. She is stable with a low hCG.",
    "Repeat hCG in 2 days":
      "==Repeat hCG in 2 days== delays treatment of a confirmed ectopic. An empty uterus above the discriminatory level with an adnexal mass is diagnostic.",
    "Dilation and curettage":
      "==Dilation and curettage== would not remove a tubal pregnancy.",
    "Expectant management":
      "==Expectant management== is for very low or falling hCG (under about 200). At 2,800 she needs treatment.",
  },
  'ic_ob-ffa4d4fe88': {
    "It is ineffective in tubal pregnancy":
      "==Ineffective in tubal pregnancy== is wrong. Methotrexate works well in selected stable tubal ectopics.",
    "It causes hyperglycemia":
      "==Causes hyperglycemia== is not a methotrexate effect.",
    "It requires general anesthesia":
      "==Requires general anesthesia== is wrong. Methotrexate is an injection.",
    "It interacts with insulin":
      "==Interacts with insulin== is not the concern. Methotrexate is cleared by the kidneys and builds up in renal impairment.",
  },
  'ic_ob-5d54329363': {
    "Methotrexate now":
      "==Methotrexate now== risks treating a normal early intrauterine pregnancy. The diagnosis is not yet made.",
    "Laparoscopy now":
      "==Laparoscopy now== is for unstable patients or a clear ectopic. She is stable.",
    "Dilation and curettage now":
      "==Dilation and curettage now== could end a viable pregnancy.",
    "Discharge without follow-up":
      "==Discharge without follow-up== risks missing a rupturing ectopic.",
  },
  'ic_ob-b18a8e1c5e': {
    "Completed intrauterine miscarriage":
      "==A completed intrauterine miscarriage== would cause hCG to fall after evacuation.",
    "Hydatidiform mole":
      "==Hydatidiform mole== would show villi on pathology and causes very high hCG. Rising hCG after an empty curettage points to an ectopic.",
    "Laboratory error":
      "==Laboratory error== is unlikely and dangerous to assume.",
    "Normal postprocedure change":
      "==A normal post-procedure change== is a fall in hCG, not a rise.",
  },
  'ic_ob-b1f74a1e16': {
    "Methotrexate":
      "==Methotrexate== is only for stable patients. She is in shock with a rupturing cornual pregnancy.",
    "Repeat hCG in 48 hours":
      "==Repeat hCG in 48 hours== delays surgery in a hemorrhaging patient.",
    "Expectant management":
      "==Expectant management== is dangerous in a hemodynamically unstable patient.",
    "Dilation and curettage":
      "==Dilation and curettage== cannot reach a cornual pregnancy and does not stop intra-abdominal bleeding.",
  },
  'ic_ob-7f58fdbe31': {
    "Methotrexate":
      "==Methotrexate== treats persistent trophoblastic disease after evacuation. A mole is first removed by suction.",
    "Hysterectomy for every patient":
      "==Hysterectomy for every patient== is wrong. It is an option only for women who have finished childbearing.",
    "Expectant management":
      "==Expectant management== risks hemorrhage and preeclampsia. A mole must be evacuated.",
    "Induction with misoprostol":
      "==Induction with misoprostol== raises the risk of bleeding and of trophoblast spreading. Suction is preferred.",
  },
  'ic_ob-af2c8735f7': {
    "Normal recovery after evacuation":
      "==Normal recovery== shows a steady fall in hCG to zero. A plateau over 3 weeks is abnormal.",
    "New pregnancy":
      "==A new pregnancy== is prevented by contraception during follow-up and would cause a rise, not a plateau.",
    "Laboratory interference":
      "==Laboratory interference== (phantom hCG) is rare. A plateau after a mole meets criteria for neoplasia.",
    "Ectopic pregnancy":
      "==Ectopic pregnancy== is not the explanation after a molar evacuation.",
  },
  'ic_ob-5dc11c925a': {
    "Hydatidiform mole":
      "==Hydatidiform mole== occurs in a current pregnancy with a snowstorm pattern. Bleeding with lung nodules months after a normal birth is choriocarcinoma.",
    "Endometrial cancer":
      "==Endometrial cancer== is uncommon at 30 and does not usually spread to the lungs early.",
    "Retained products of conception":
      "==Retained products== cause bleeding soon after delivery, not lung nodules 6 months later.",
    "Lung cancer":
      "==Lung cancer== is unlikely at 30 and does not cause uterine bleeding.",
  },
  'ic_ob-6093610e0f': {
    "Ondansetron":
      "==Ondansetron== is used when first-line treatment fails. Pyridoxine with or without doxylamine comes first.",
    "Metoclopramide":
      "==Metoclopramide== is a second-line antiemetic.",
    "Promethazine":
      "==Promethazine== is a second-line antiemetic.",
    "Prednisone":
      "==Prednisone== is a last resort for refractory hyperemesis.",
  },
  'ic_ob-1b3ea7baf3': {
    "Oral pyridoxine and doxylamine at home":
      "==Oral pyridoxine and doxylamine at home== is not enough for hyperemesis with dehydration and electrolyte problems.",
    "Termination of pregnancy":
      "==Termination== is not first-line. Most cases respond to fluids and antiemetics.",
    "Total parenteral nutrition first":
      "==Total parenteral nutrition first== is a last resort after fluids, antiemetics and enteral feeding fail.",
    "Reassurance":
      "==Reassurance== is unsafe with 6% weight loss, orthostasis and hypokalemia.",
  },
  'ic_ob-1d8b8225d9': {
    "Uterine massage and oxytocin":
      "==Uterine massage and oxytocin== treat atony. Her uterus is firm and her bleeding is normal lochia.",
    "Pelvic ultrasound":
      "==Pelvic ultrasound== is not needed for normal lochia.",
    "Dilation and curettage":
      "==Dilation and curettage== is for retained products with heavy bleeding. Her bleeding is normal.",
    "Start antibiotics":
      "==Antibiotics== treat endometritis, which causes fever and foul lochia.",
  },
  'ic_ob-1a1ab6c052': {
    "Early endometritis":
      "==Early endometritis== causes fever over 38 C with uterine tenderness, usually after 24 hours. She is an hour postpartum with a normal temperature.",
    "Septic pelvic thrombophlebitis":
      "==Septic pelvic thrombophlebitis== causes persistent fever despite antibiotics days after delivery.",
    "Mastitis":
      "==Mastitis== causes a red, tender wedge of breast with fever, usually weeks after delivery.",
    "Transfusion reaction":
      "==Transfusion reaction== needs a transfusion. Shaking chills right after delivery are common and harmless.",
  },
  'ic_ob-dc8b16b3a0': {
    "Carboprost":
      "==Carboprost== is used when massage and oxytocin fail.",
    "Hysterectomy":
      "==Hysterectomy== is the last resort after medical and surgical measures fail.",
    "Uterine artery embolization":
      "==Uterine artery embolization== is for stable patients whose bleeding continues after first-line treatment.",
    "Balloon tamponade":
      "==Balloon tamponade== is used after uterotonics fail.",
  },
  'ic_ob-560cb35eee': {
    "Methylergonovine":
      "==Methylergonovine== causes vasoconstriction and is contraindicated with preeclampsia and hypertension.",
    "Carboprost":
      "==Carboprost== causes bronchospasm and is contraindicated with asthma.",
    "Ergotamine":
      "==Ergotamine== is an ergot alkaloid that worsens hypertension.",
    "Dinoprostone pessary":
      "==Dinoprostone== is a prostaglandin used to ripen the cervix before labor. It is not used for hemorrhage.",
  },
  'ic_ob-c0e385f9d1': {
    "Uterine massage":
      "==Uterine massage== treats atony. Her uterus is firm, so the bleeding is likely from a laceration.",
    "Carboprost":
      "==Carboprost== treats atony. A firm uterus means it would not help.",
    "Manual placental extraction":
      "==Manual placental extraction== is for a retained placenta. Bleeding with a firm uterus after forceps points to trauma.",
    "Hysterectomy":
      "==Hysterectomy== is far too aggressive. The genital tract must be inspected first.",
  },
  'ic_ob-3cc4c37687': {
    "Uterine atony":
      "==Uterine atony== causes a soft, boggy uterus. Her uterus is firm.",
    "Uterine inversion":
      "==Uterine inversion== causes a mass at the cervix with no palpable fundus.",
    "Retained placenta":
      "==Retained placenta== means the placenta has not delivered or is incomplete, with heavy vaginal bleeding.",
    "Rectovaginal fistula":
      "==Rectovaginal fistula== appears days to weeks later with passage of gas or stool.",
  },
  'ic_ob-5541de6f8e': {
    "Broad-spectrum IV antibiotics only":
      "==IV antibiotics only== do not remove retained tissue. She has no fever.",
    "Uterotonics only":
      "==Uterotonics only== may not empty retained tissue from the cavity.",
    "Hysterectomy":
      "==Hysterectomy== is far too aggressive for retained products.",
    "Observation":
      "==Observation== risks further hemorrhage. Retained tissue should be evacuated.",
  },
  'ic_ob-35fb6a2f2d': {
    "Uterine atony":
      "==Uterine atony== causes a soft uterus with vaginal bleeding. Her uterus is firm.",
    "Amniotic fluid embolism":
      "==Amniotic fluid embolism== occurs during or right after delivery with hypoxia, shock and DIC.",
    "Septic shock":
      "==Septic shock== takes time to develop and comes with fever.",
    "Anaphylaxis to antibiotics":
      "==Anaphylaxis to antibiotics== occurs within minutes of the dose, often with rash or wheeze.",
  },
  'ic_ob-e1b8722f14': {
    "Oxytocin infusion before replacement":
      "==Oxytocin before replacement== contracts the uterus around the inverted part and makes replacement impossible.",
    "Remove the placenta first":
      "==Removing the placenta first== increases bleeding. The uterus is replaced with the placenta still attached.",
    "Bimanual massage":
      "==Bimanual massage== treats atony. The uterus must first be put back.",
    "Carboprost":
      "==Carboprost== contracts the uterus and would trap the inversion.",
  },
  'ic_ob-a5ad3d86f1': {
    "Vaginal delivery with manual extraction":
      "==Vaginal delivery== is impossible with placenta previa.",
    "Cesarean with manual placental removal":
      "==Manual placental removal== causes massive hemorrhage in placenta accreta.",
    "Induction at 40 weeks":
      "==Induction at 40 weeks== is contraindicated. Delivery is planned at 34-35 weeks.",
    "Cesarean and uterine curettage":
      "==Curettage== cannot remove an invasive placenta and causes hemorrhage.",
  },
  'ic_ob-0abe9f2b38': {
    "Lactational amenorrhea":
      "==Lactational amenorrhea== occurs in breastfeeding women. She cannot lactate.",
    "Postpartum thyroiditis":
      "==Postpartum thyroiditis== causes fatigue but not failure to lactate after hemorrhage.",
    "Asherman syndrome":
      "==Asherman syndrome== causes amenorrhea after curettage but does not affect lactation or energy.",
    "Prolactinoma":
      "==Prolactinoma== causes galactorrhea, not failure to lactate.",
  },
  'ic_ob-9857e7336d': {
    "Vesicovaginal fistula":
      "==Vesicovaginal fistula== leaks urine, not gas and stool.",
    "Bacterial vaginosis":
      "==Bacterial vaginosis== causes a fishy discharge but not gas, and it does not show bowel mucosa.",
    "Endometritis":
      "==Endometritis== causes fever and uterine tenderness in the first days after delivery.",
    "Fourth-degree laceration":
      "==A fourth-degree laceration== is the tear at delivery. The fistula is a later complication of a poorly healed tear.",
  },
  'ic_ob-ba28f6d206': {
    "Postvoid residual volume":
      "==Postvoid residual== measures retention. A fistula causes continuous leakage, not retention.",
    "Urodynamic testing":
      "==Urodynamic testing== studies bladder function. It does not show a fistula.",
    "Cough stress test":
      "==Cough stress test== confirms stress incontinence. A fistula leaks constantly, not just with coughing.",
    "Urine culture":
      "==Urine culture== detects infection. It does not show a fistula.",
  },
  'ic_ob-2a0ebe7bb0': {
    "Surgical fixation":
      "==Surgical fixation== is rarely needed, only for very wide separation or failure of conservative care.",
    "MRI of the spine":
      "==MRI of the spine== is not needed with a normal neurologic exam.",
    "IV antibiotics":
      "==IV antibiotics== treat osteomyelitis of the symphysis, which causes fever.",
    "Bed rest for 6 weeks":
      "==Six weeks of bed rest== raises clot risk. Early mobilization with a pelvic binder is better.",
  },
  'ic_ob-440daca6c1': {
    "Oral amoxicillin":
      "==Oral amoxicillin== is not enough for endometritis after cesarean. It needs IV broad-spectrum antibiotics.",
    "IV vancomycin alone":
      "==IV vancomycin alone== covers gram-positive organisms but misses anaerobes and gram-negatives.",
    "Dilation and curettage":
      "==Dilation and curettage== is for retained products, not routine endometritis.",
    "Anticoagulation":
      "==Anticoagulation== treats septic pelvic thrombophlebitis, which causes fever despite antibiotics.",
  },
  'ic_ob-f0564dda61': {
    "Resistant endometritis organisms":
      "==Resistant endometritis organisms== would usually show localized tenderness or positive cultures.",
    "Drug fever":
      "==Drug fever== is a diagnosis of exclusion and does not cause spiking fevers.",
    "Wound abscess":
      "==Wound abscess== shows a red, tender, fluctuant incision. Her wound is not abnormal.",
    "Mastitis":
      "==Mastitis== causes a red, tender breast. She has no localizing findings.",
  },
};
