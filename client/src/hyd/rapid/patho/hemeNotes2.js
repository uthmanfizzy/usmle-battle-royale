/**
 * HY Pathology Rapid · Heme & Onc: the longer explanation, part 2
 * (extrinsic haemolysis, porphyrias & iron, clotting, platelets,
 * thrombophilia & transfusion). Shape: see ./hemeNotes1.js.
 */
export default {
  ph_warm: {
    hy: [
      'Warm autoimmune hemolytic anemia is caused by IgG autoantibodies that bind red cells best at body temperature.',
      'Splenic macrophages nibble off membrane from IgG-coated cells, making spherocytes, then destroy them (extravascular hemolysis).',
      'Causes include SLE, CLL and other lymphomas, and drugs such as methyldopa, penicillin and cephalosporins.',
      'The direct Coombs test is positive for IgG; steroids are first-line, then rituximab or splenectomy.',
    ],
    when: {
      'IgM fixes complement in the cold': 'Symptoms came on in the cold after Mycoplasma or EBV infection.',
      'Shear on a prosthetic valve': 'The patient had a mechanical valve with schistocytes and a negative Coombs test.',
      'Membrane skeleton defect': 'Spherocytes ran in the family and the Coombs test was negative.',
    },
  },
  ph_cold: {
    hy: [
      'Cold agglutinins are IgM autoantibodies that bind red cells in cool peripheral vessels.',
      'IgM agglutinates cells (acrocyanosis, clumping on the slide) and fixes complement, leaving C3 on the cells.',
      'Causes are Mycoplasma pneumoniae (anti-I), infectious mononucleosis (anti-i) and B-cell lymphomas such as CLL or Waldenstrom.',
      'The direct Coombs test is positive for C3 only; keep the patient warm, and steroids work poorly.',
    ],
    when: {
      'IgG coating RBCs at body heat': 'The patient had SLE with spherocytes and an IgG-positive Coombs test.',
      'No GPI anchor on RBC membranes': 'The patient had dark morning urine and a hepatic vein clot.',
      'Oxidant drug injury to hemoglobin': 'A man hemolyzed after primaquine with bite cells.',
    },
  },
  ph_macroang: {
    hy: [
      'Macroangiopathic hemolysis is mechanical shearing of red cells by turbulent flow through a large abnormal surface.',
      'Causes include mechanical heart valves, severe aortic stenosis and leaking valve repairs.',
      'Fragments (schistocytes, helmet cells) appear on the smear, LDH rises and haptoglobin falls.',
      'Platelets and clotting tests are normal, which separates it from TTP, HUS and DIC; chronic urinary iron loss can cause iron deficiency.',
    ],
    when: {
      'Platelet microthrombi in arterioles': 'Platelets were very low with fever, confusion or kidney injury (TTP/HUS).',
      'Antibodies against RBCs': 'The direct Coombs test was positive with spherocytes.',
      'Clotting factor consumption': 'PT and PTT were prolonged with low fibrinogen in a septic patient (DIC).',
    },
  },
  ph_hdfn_rh: {
    hy: [
      'An Rh-negative mother exposed to Rh-positive fetal blood in an earlier pregnancy makes IgG anti-D.',
      'In a later Rh-positive pregnancy, IgG anti-D crosses the placenta and destroys fetal red cells.',
      'The fetus develops severe anemia, extramedullary hematopoiesis, hydrops fetalis and, after birth, kernicterus.',
      'Prevent it with anti-D immunoglobulin at 28 weeks and within 72 hours of delivery or any sensitizing event.',
    ],
    when: {
      'Maternal anti-A IgG from type O': 'A type O mother had a type A baby with mild jaundice in her FIRST pregnancy.',
      'Fetal four-gene alpha deletion': 'The hydropic fetus had all Hb Barts and a negative Coombs test.',
      'Fetal parvovirus infection': 'The mother had a recent slapped-cheek rash and the Coombs test was negative.',
    },
  },
  ph_hdfn_abo: {
    hy: [
      'Type O mothers naturally make IgG anti-A and anti-B, which can cross the placenta.',
      'It can therefore affect the first pregnancy, unlike Rh disease which needs prior sensitization.',
      'Fetal A and B antigens are weakly expressed, so hemolysis is usually mild: early jaundice and mild anemia.',
      'The direct Coombs test is weakly positive; phototherapy is usually enough and there is no preventive injection.',
    ],
    when: {
      'Maternal anti-D from sensitization': 'An Rh-negative mother had a previous Rh-positive baby and this one was severely affected.',
      'Neonatal G6PD deficiency': 'The jaundiced baby was Coombs negative and male, with an oxidant exposure.',
      'Physiologic hepatic immaturity': 'Jaundice began after 24 hours with no anemia and a negative Coombs test.',
    },
  },
  ph_babesia: {
    hy: [
      'Babesia microti is a protozoan spread by the Ixodes tick in the northeastern United States, the same tick as Lyme disease.',
      'It invades red cells and ruptures them, giving fever and intravascular hemolysis.',
      'The smear shows ring forms and tetrads (Maltese cross), without the pigment seen in malaria.',
      'Disease is severe in asplenic, elderly or immunocompromised patients; treat with atovaquone plus azithromycin.',
    ],
    when: {
      'Cold IgM fixing complement on RBCs': 'Agglutination and acrocyanosis followed Mycoplasma pneumonia.',
      'Oxidant precipitation of hemoglobin': 'Hemolysis followed fava beans with Heinz bodies.',
      'Platelet microthrombi shearing RBCs': 'The patient had schistocytes and very low platelets.',
    },
  },
  ph_aip: {
    hy: [
      'Acute intermittent porphyria is autosomal dominant deficiency of porphobilinogen (PBG) deaminase, also called HMB synthase.',
      'When ALA synthase is induced (fasting, alcohol, CYP450 inducers, progesterone), ALA and PBG pile up and are neurotoxic.',
      'Attacks: severe abdominal pain, neuropathy, psychiatric symptoms, tachycardia and dark red-brown urine; there is no photosensitivity.',
      'Treat with IV hemin and glucose, which switch off ALA synthase.',
    ],
    when: {
      'Uroporphyrinogen decarboxylase deficiency': 'The patient had blistering sun-exposed skin and hepatitis C.',
      'Ferrochelatase blocked by lead': 'A child had microcytic anemia and basophilic stippling.',
      'ALA synthase deficiency': 'The patient had microcytic anemia with ring sideroblasts.',
    },
  },
  ph_pct: {
    hy: [
      'Porphyria cutanea tarda is deficiency of uroporphyrinogen decarboxylase, the most common porphyria.',
      'Uroporphyrins build up in the skin and absorb light, causing blisters, fragility and scarring on the backs of the hands.',
      'Hypertrichosis and tea-colored urine are common; there are no neurologic attacks.',
      'Triggers include hepatitis C, alcohol, iron overload (HFE), estrogen and HIV; treat with phlebotomy or low-dose hydroxychloroquine.',
    ],
    when: {
      'Porphobilinogen deaminase deficiency': 'The patient had painful abdominal attacks and neuropathy with no skin lesions.',
      'Ferrochelatase deficiency in marrow': 'A child had burning pain within minutes of sun exposure but no blisters (protoporphyria).',
      'HFE mutation raising iron absorption': 'The patient had bronze skin, diabetes and cirrhosis without blisters.',
    },
  },
  ph_ironpois: {
    hy: [
      'Iron tablets are a classic cause of fatal poisoning in young children.',
      'Free iron catalyzes hydroxyl radical formation (Fenton reaction) and lipid peroxidation, damaging cells and mitochondria.',
      'Early: vomiting, bloody diarrhea and GI bleeding; later: anion gap metabolic acidosis, shock and liver failure; months later: gastric scarring.',
      'Tablets may show on an abdominal x-ray; the antidote is IV deferoxamine.',
    ],
    when: {
      'Iron blocking ferrochelatase': 'The child had chronic lead exposure with microcytic anemia.',
      'Iron chelating serum calcium': 'Tetany followed a massive transfusion of citrated blood.',
      'Iron oxidizing hemoglobin to Fe3+': 'The patient had chocolate-colored blood after dapsone or nitrites (methemoglobinemia).',
    },
  },
  ph_hemosid: {
    hy: [
      'The body has no regulated way to excrete iron, and each unit of red cells carries about 200-250 mg.',
      'Chronic transfusion (beta-thal major, sickle cell, MDS) leads to secondary hemochromatosis.',
      'Iron deposits damage the heart (cardiomyopathy, arrhythmias), liver (cirrhosis), pancreas (diabetes), pituitary and skin (bronze).',
      'Prevent and treat with chelators: deferoxamine, deferasirox or deferiprone.',
    ],
    when: {
      'HFE mutation raising absorption': 'A man of northern European descent had no transfusion history (C282Y homozygote).',
      'Copper retention in the liver': 'A young patient had liver disease, tremor and Kayser-Fleischer rings.',
      'Hepcidin excess': 'The patient had chronic inflammation with low serum iron.',
    },
  },
  ph_ocp: {
    hy: [
      'TIBC is a measure of serum transferrin, which the liver makes.',
      'Estrogen (pregnancy, oral contraceptives) raises transferrin synthesis, so TIBC rises even with normal iron stores.',
      'Ferritin is the best single test of iron stores; low ferritin confirms iron deficiency.',
      'Pregnancy also needs extra iron, so iron deficiency and a physiologic TIBC rise can coexist.',
    ],
    when: {
      'Iron stores are already exhausted': 'Ferritin was low as well.',
      'Hepcidin is suppressed by pregnancy': 'The question asked why iron ABSORPTION rises in pregnancy.',
      'Plasma volume contracts in pregnancy': 'The question was about dehydration, which concentrates blood.',
    },
  },
  ph_hema: {
    hy: [
      'Hemophilia A is X-linked recessive deficiency of factor VIII, the most common hemophilia.',
      'The intrinsic pathway fails, so PTT is prolonged while PT, platelet count and bleeding time are normal.',
      'Bleeding is deep: hemarthroses, muscle hematomas and bleeding after surgery or circumcision.',
      'Mild cases respond to desmopressin; severe cases need factor VIII or emicizumab, and some patients develop inhibitors.',
    ],
    when: {
      'X-linked factor IX deficiency': 'Factor VIII activity was normal but factor IX was low.',
      'Low von Willebrand factor': 'The patient had mucosal bleeding with a long bleeding time.',
      'Antibody against factor VIII': 'An older adult with no history had a PTT that did not correct on mixing.',
    },
  },
  ph_hemb: {
    hy: [
      'Hemophilia B (Christmas disease) is X-linked recessive deficiency of factor IX.',
      'It is clinically identical to hemophilia A: hemarthroses, deep bleeds, long PTT, normal PT.',
      'Only factor assays tell them apart.',
      'Treat with factor IX concentrate; desmopressin does not help because it releases factor VIII, not IX.',
    ],
    when: {
      'X-linked factor VIII deficiency': 'Factor VIII activity was low.',
      'Vitamin K deficiency': 'PT was prolonged as well as PTT in a patient on antibiotics.',
      'Factor XI deficiency': 'An Ashkenazi Jewish patient of either sex had mild bleeding after surgery.',
    },
  },
  ph_inhibitor: {
    hy: [
      'Acquired hemophilia A is an autoantibody that neutralizes factor VIII.',
      'It occurs in the elderly, postpartum women, and with autoimmune disease or cancer.',
      'Sudden large bruises and muscle bleeds appear with an isolated long PTT.',
      'The mixing study does NOT correct because the inhibitor also blocks the normal plasma; treat with bypassing agents and immunosuppression.',
    ],
    when: {
      'Inherited factor VIII deficiency': 'A boy had lifelong bleeding and the PTT corrected on mixing.',
      'Lupus anticoagulant': 'The PTT did not correct on mixing but the patient had clots and miscarriages, not bleeding.',
      'Vitamin K deficiency': 'PT was prolonged and corrected on mixing.',
    },
  },
  ph_vitk: {
    hy: [
      'Vitamin K is the cofactor for gamma-glutamyl carboxylase, which activates factors II, VII, IX, X and proteins C and S.',
      'Without it, the liver releases factors that cannot bind calcium and phospholipid.',
      'Causes: newborns (sterile gut, poor transfer), broad antibiotics, fat malabsorption, poor intake and warfarin.',
      'PT rises first because factor VII has the shortest half-life; give vitamin K, plus FFP or PCC if bleeding.',
    ],
    when: {
      'Consumption of factors in DIC': 'Platelets and fibrinogen were low with high D-dimer in sepsis.',
      'Liver failing to synthesize factors': 'The patient had cirrhosis and PT did not correct with vitamin K.',
      'Autoantibody against factor VIII': 'PTT alone was prolonged and did not correct on mixing.',
    },
  },
  ph_vwd: {
    hy: [
      'von Willebrand disease is the most common inherited bleeding disorder, usually autosomal dominant (type 1).',
      'vWF links platelet GpIb to exposed collagen and carries factor VIII, protecting it from breakdown.',
      'Low vWF gives mucosal bleeding (nosebleeds, heavy periods, dental bleeding), a long bleeding time and sometimes a mildly long PTT.',
      'Ristocetin cofactor activity is low; desmopressin releases stored vWF from endothelial Weibel-Palade bodies.',
    ],
    when: {
      'Missing platelet GpIb': 'The platelets were giant and few, and ristocetin did not correct with normal plasma.',
      'Missing platelet GpIIb/IIIa': 'Platelets did not aggregate to ADP but ristocetin was normal.',
      'X-linked factor VIII deficiency': 'A boy had hemarthroses with a normal bleeding time.',
    },
  },
  ph_dic: {
    hy: [
      'DIC is widespread activation of coagulation, usually by tissue factor released into the blood.',
      'Causes: sepsis (especially Gram-negative), trauma, burns, APL, pancreatitis, snake bites and obstetric emergencies (abruption, amniotic fluid embolism).',
      'Microthrombi consume platelets and factors, so the patient both clots and bleeds from lines and wounds.',
      'Labs: low platelets and fibrinogen, long PT and PTT, high D-dimer, schistocytes; treat the cause.',
    ],
    when: {
      'ADAMTS13 deficiency in plasma': 'PT and PTT were normal with fever, confusion and very low platelets (TTP).',
      'Shiga toxin damaging endothelium': 'A child had bloody diarrhea then kidney failure with normal PT and PTT.',
      'IgG against heparin-PF4 complexes': 'Platelets fell 5-10 days into heparin with new clots.',
    },
  },
  ph_bss: {
    hy: [
      'Bernard-Soulier syndrome is autosomal recessive loss of the GpIb-IX-V complex.',
      'Platelets cannot attach to vWF on exposed collagen, so adhesion fails.',
      'The platelet count is low and the platelets are giant; bleeding time is long.',
      'Ristocetin fails to agglutinate platelets and adding normal plasma does not correct it.',
    ],
    when: {
      'Missing GpIIb/IIIa': 'Platelets were normal in size and number but did not aggregate to ADP.',
      'Low von Willebrand factor': 'Ristocetin agglutination corrected when normal plasma was added.',
      'Anti-platelet IgG': 'Platelets fell after a viral illness with normal ristocetin results.',
    },
  },
  ph_glanz: {
    hy: [
      'Glanzmann thrombasthenia is autosomal recessive loss of the GpIIb/IIIa integrin.',
      'Platelets adhere but cannot crosslink to each other through fibrinogen, so aggregation fails.',
      'Platelet count and size are normal, ristocetin is normal, and no platelet clumps are seen on the smear.',
      'Aggregation to ADP, collagen and epinephrine is absent; it is the target of abciximab-type drugs.',
    ],
    when: {
      'Missing GpIb': 'Platelets were giant and ristocetin agglutination failed.',
      'Low von Willebrand factor': 'Ristocetin cofactor activity was low.',
      'Uremic toxins': 'An adult on dialysis started bleeding with a normal platelet count.',
    },
  },
  ph_itp: {
    hy: [
      'Immune thrombocytopenia is caused by IgG antibodies, usually against GpIIb/IIIa.',
      'Coated platelets are removed by splenic macrophages, and the spleen also makes the antibody.',
      'Children get acute self-limited ITP after a viral infection; adults, often women, get a chronic form, sometimes with SLE or HIV.',
      'Isolated low platelets with normal PT/PTT and more megakaryocytes in the marrow; treat with steroids or IVIG if bleeding.',
    ],
    when: {
      'ADAMTS13 deficiency': 'The smear showed schistocytes with confusion and kidney injury.',
      'Marrow failure of megakaryocytes': 'The marrow had few megakaryocytes and other lines were also low.',
      'Heparin-PF4 antibodies': 'Platelets fell 5-10 days after starting heparin.',
    },
  },
  ph_uremic: {
    hy: [
      'In kidney failure, retained uremic toxins (guanidinosuccinic acid and others) impair platelet adhesion and aggregation.',
      'Platelet count, PT and PTT are normal but bleeding time is long.',
      'Bleeding shows up with procedures such as biopsies and line placement.',
      'Desmopressin, dialysis, correcting anemia and conjugated estrogens all improve it.',
    ],
    when: {
      'Missing GpIb on platelet surfaces': 'Bleeding was lifelong with giant platelets.',
      'Antibodies destroying circulating platelets': 'The platelet count was low after a viral illness.',
      'No vitamin K for clotting factors': 'The PT was prolonged after weeks of antibiotics.',
    },
  },
  ph_ttp: {
    hy: [
      'ADAMTS13 normally cleaves ultra-large vWF multimers; in TTP it is missing, usually from an autoantibody.',
      'The huge multimers bind platelets and form microthrombi in small vessels.',
      'Features: microangiopathic hemolysis with schistocytes, very low platelets, neurologic signs, fever and kidney injury.',
      'PT and PTT are normal; urgent plasma exchange is life-saving, with steroids, rituximab and caplacizumab.',
    ],
    when: {
      'Shiga toxin endothelial injury': 'A child developed kidney failure a week after bloody diarrhea.',
      'Tissue factor consumption': 'PT and PTT were prolonged with low fibrinogen.',
      'Anti-GpIIb/IIIa antibodies': 'Platelets were low but there were no schistocytes or hemolysis.',
    },
  },
  ph_hus: {
    hy: [
      'Typical HUS follows infection with Shiga toxin-producing E coli (O157:H7) or Shigella.',
      'The toxin damages glomerular endothelial cells, causing microthrombi and narrowed capillaries.',
      'The triad is microangiopathic hemolytic anemia, thrombocytopenia and acute kidney injury, usually in children.',
      'ADAMTS13 is normal; care is supportive with dialysis if needed, and antibiotics may make it worse.',
    ],
    when: {
      'ADAMTS13 deficiency leaving huge vWF': 'An adult had confusion and fever with very low ADAMTS13 activity.',
      'Immune complexes in glomerular walls': 'A child had cola urine and edema after strep pharyngitis, with normal platelets.',
      'Tissue factor consuming clotting factors': 'PT and PTT were prolonged in sepsis.',
    },
  },
  ph_hit: {
    hy: [
      'In type 2 HIT, IgG antibodies form against complexes of heparin and platelet factor 4.',
      'The immune complexes bind platelet Fc receptors and activate platelets, which are then cleared.',
      'Platelets fall by more than 50% 5-10 days after starting heparin, sooner with recent exposure.',
      'It is a prothrombotic state (DVT, PE, skin necrosis); stop all heparin and start argatroban or another non-heparin anticoagulant.',
    ],
    when: {
      'Heparin directly clumping platelets': 'A mild fall in platelets came within 1-2 days and resolved on heparin (type 1).',
      'Antithrombin lost in the urine': 'A nephrotic patient had clots and heparin barely raised the PTT.',
      'IgG against platelet GpIIb/IIIa': 'Platelets fell after a viral illness with bleeding, not clots (ITP).',
    },
  },
  ph_fvl: {
    hy: [
      'Factor V Leiden is a point mutation (Arg506Gln) at the site where activated protein C cleaves factor Va.',
      'Factor Va is inactivated slowly, so thrombin generation continues.',
      'It is the most common inherited thrombophilia in people of European descent.',
      'It causes venous clots (DVT, PE, cerebral vein), especially with estrogen, pregnancy or surgery; test with APC resistance or genetics.',
    ],
    when: {
      'Raised prothrombin levels': 'APC resistance was normal but prothrombin levels were high (G20210A).',
      'Antithrombin deficiency': 'Heparin failed to prolong the PTT.',
      'Antiphospholipid antibodies': 'The PTT was prolonged and the patient had recurrent miscarriages.',
    },
  },
  ph_protc: {
    hy: [
      'Warfarin lowers all vitamin K-dependent proteins, but protein C has a short half-life, like factor VII.',
      'In the first days, protein C falls before factors II, IX and X, creating a temporary hypercoagulable state.',
      'Thrombosis in dermal vessels causes painful skin necrosis over fatty areas (thighs, breasts, buttocks).',
      'Risk is highest with inherited protein C deficiency; prevent it by bridging with heparin.',
    ],
    when: {
      'Heparin-PF4 antibodies': 'Skin necrosis appeared at heparin injection sites with falling platelets.',
      'Factor VII consumption': 'The patient was bleeding, not clotting.',
      'Calciphylaxis from uremia': 'A dialysis patient had painful necrotic plaques with vascular calcification.',
    },
  },
  ph_at: {
    hy: [
      'Antithrombin inactivates thrombin and factor Xa; heparin works by boosting it.',
      'In nephrotic syndrome, antithrombin (a small protein) is lost in the urine, causing a hypercoagulable state.',
      'Renal vein thrombosis is the classic clot, especially with membranous nephropathy.',
      'Heparin fails to prolong the PTT as expected; inherited antithrombin deficiency acts the same way.',
    ],
    when: {
      'Factor V resisting protein C': 'APC resistance was positive and heparin worked normally.',
      'Inherited protein C deficiency': 'Warfarin skin necrosis developed in the first days of treatment.',
      'IgG against heparin-PF4': 'Platelets fell by half after a week of heparin.',
    },
  },
  ph_prothrombin: {
    hy: [
      'Prothrombin G20210A is a mutation in the 3-prime untranslated region of the prothrombin gene.',
      'It increases prothrombin mRNA stability and plasma prothrombin levels, raising thrombin generation.',
      'It is the second most common inherited thrombophilia after factor V Leiden.',
      'It causes venous clots, including cerebral venous thrombosis, especially with estrogen use.',
    ],
    when: {
      'Factor V resists protein C cleavage': 'The APC resistance test was positive.',
      'Antithrombin lost or not made': 'Heparin barely prolonged the PTT.',
      'JAK2 V617F raising cell counts': 'The hematocrit or platelets were very high and the clot was hepatic (Budd-Chiari).',
    },
  },
  ph_trali: {
    hy: [
      'TRALI is caused by donor antibodies (anti-HLA or anti-neutrophil) in plasma-rich products.',
      'They bind recipient neutrophils primed in the lung, which release mediators that damage capillaries.',
      'Within 6 hours: hypoxia, bilateral infiltrates, fever and hypotension, with normal BNP and no volume overload.',
      'Multiparous female donors are a common source; care is supportive and diuretics do not help.',
    ],
    when: {
      'Volume overloading the circulation': 'The patient was hypertensive with raised JVP and high BNP (TACO).',
      'Recipient IgE against donor IgA': 'An IgA-deficient patient had wheeze and hypotension within minutes.',
      'ABO antibodies lysing donor RBCs': 'Fever, back pain and dark urine started minutes into the transfusion.',
    },
  },
  ph_taco: {
    hy: [
      'TACO is hydrostatic pulmonary edema from transfusing too much volume too fast.',
      'Risk is highest in the elderly and in heart or kidney failure.',
      'Within hours: dyspnea, hypertension, raised JVP, high BNP and pulmonary edema on x-ray.',
      'Slow or stop the transfusion, sit the patient up and give diuretics.',
    ],
    when: {
      'Donor antibodies in lung capillaries': 'The patient had hypotension and fever with normal BNP (TRALI).',
      'Febrile cytokine reaction': 'The only problem was fever and chills from leukocyte cytokines.',
      'IgA anaphylaxis': 'An IgA-deficient patient had hypotension and wheeze within minutes.',
    },
  },
  ph_citrate: {
    hy: [
      'Stored blood is anticoagulated with citrate, which binds calcium.',
      'Massive transfusion overwhelms the liver\'s ability to metabolize citrate, so ionized calcium falls.',
      'Symptoms: perioral tingling, tetany, hypotension and a prolonged QT.',
      'Massive transfusion also causes hyperkalemia, hypothermia and dilutional coagulopathy; give IV calcium.',
    ],
    when: {
      'Potassium leaking from old RBCs': 'The ECG showed peaked T waves after many old units.',
      'Dilution of clotting factors': 'The patient kept oozing after many units without plasma or platelets.',
      'Hemolysis of donor cells': 'The patient developed dark urine and high bilirubin after an incompatible unit.',
    },
  },
};
