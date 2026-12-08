'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Bone Disease & Osteomyelitis (notes pp. 673-682).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "avn-normal-xray", topic: "Avascular necrosis", page: 673, kind: "next-step",
    stem: "A 34-year-old woman with sickle cell disease has 6 weeks of right groin pain when she walks, which eases with rest. It is not like her usual crises, which affect her back and chest. She had a kidney transplant for lupus nephritis 3 years ago and takes prednisone 7.5 mg, tacrolimus and mycophenolate. Temperature is 37.0 C. There is no swelling, redness or point tenderness around the hip. Internal rotation and abduction of the hip reproduce the groin pain.\nWBC: 7,200/mm3. ESR: 14 mm/h. CRP: 4 mg/L.\nHemoglobin: 8.9 g/dL (her baseline).\nHip x-ray: normal femoral head contour and joint space.\nThe orthopedic resident suggests reassurance and a repeat x-ray at her next clinic visit.",
    options: ["MRI of both hips", "Repeat hip x-ray in 6 months", "Hip aspiration for culture", "Treat as a vaso-occlusive crisis", "Bone densitometry"],
    why: [
      "Repeating the x-ray later would miss the window before femoral head collapse; early AVN is invisible on x-ray.",
      "Aspiration would be used if fever, raised inflammatory markers or an effusion suggested septic arthritis.",
      "A pain crisis would be considered if the pain matched her usual pattern and settled in days.",
      "Densitometry would assess osteoporosis, not a focal femoral head lesion.",
    ],
    near: 1,
    closest: "A normal x-ray tempts reassurance and follow-up films. But she has several AVN risk factors (sickle cell disease, steroids, SLE, renal transplant), groin pain on weight bearing and painful internal rotation with normal inflammatory markers. Early AVN does not show on x-ray; MRI is the most sensitive test and both hips are imaged because it is often bilateral.",
    steps: [
      "She has multiple AVN risk factors: sickle cell disease, steroids, SLE and transplantation.",
      "Groin pain on weight bearing with painful abduction and internal rotation points to the femoral head.",
      "Normal WBC, ESR and CRP argue against infection.",
      "X-rays are normal early in AVN, so MRI is the next step.",
    ],
    reason: "AVN causes groin pain on weight bearing, pain on hip abduction and internal rotation, and no erythema, swelling or point tenderness, with normal WBC, ESR and CRP. X-rays are initially normal; MRI is the most sensitive modality, and the crescent sign appears late.",
    clue: "Weight-bearing groin pain with multiple AVN risk factors and a normal x-ray.",
    noise: [
      "Sickle cell disease tempts a pain-crisis label, but the pattern differs from her usual crises.",
      "Immunosuppression raises infection fears, which normal markers and no fever do not support.",
    ],
    take: "Groin pain + AVN risk factors + normal x-ray: MRI (both hips).",
  },
  {
    c: "vert-osteo-biopsy", topic: "Vertebral osteomyelitis", page: 679, kind: "sequence",
    stem: "A 59-year-old man with type 2 diabetes was treated for an E. coli urinary infection 5 weeks ago. He now has 3 weeks of constant mid-lumbar back pain that wakes him at night and does not ease when he changes position. He has no fever and his strength and sensation are normal. There is focal tenderness over L3-L4. He is hemodynamically stable. His primary doctor already started him on oral ciprofloxacin yesterday 'just in case'.\nWBC: 9,100/mm3. ESR: 96 mm/h. CRP: 74 mg/L.\nBlood cultures (taken before ciprofloxacin): no growth.\nLumbar x-ray: normal.\nMRI: L3-L4 discitis and vertebral osteomyelitis; no epidural abscess.",
    options: ["Stop the antibiotic and arrange a CT-guided biopsy", "Continue oral ciprofloxacin for 6 weeks", "Start IV vancomycin and cefepime today", "Surgical debridement and fusion", "Repeat MRI in 4 weeks to judge the response to therapy"],
    why: [
      "Empiric oral therapy would leave the organism unknown and is inadequate for vertebral osteomyelitis.",
      "Immediate IV empiric therapy would be used if he were septic, unstable or had neurologic deficits.",
      "Surgery would be reserved for abscess, instability, deficits or failed medical therapy.",
      "Repeat MRI would be used to follow a treated infection; waiting without a diagnosis lets it progress to collapse or abscess.",
    ],
    near: 2,
    closest: "Vertebral osteomyelitis needs IV antibiotics, so starting broad empiric therapy now looks proactive. But he is stable without deficits and blood cultures are negative. A CT-guided bone biopsy should be taken first, ideally off antibiotics, so the organism can be identified and treated for the long course this infection needs.",
    steps: [
      "A recent UTI is a source for hematogenous vertebral infection.",
      "Night back pain, focal tenderness and a very high ESR led to MRI, which confirms osteomyelitis.",
      "Blood cultures are negative and he is stable without deficits.",
      "Obtain a CT-guided biopsy before targeted IV antibiotics.",
    ],
    reason: "Vertebral osteomyelitis (hematogenous seeding, often S aureus) presents with subacute pain and midline tenderness, with or without fever. Workup includes CBC, blood cultures, ESR/CRP and x-ray, then MRI, then CT-guided biopsy if blood cultures are negative. Fever and leukocytosis are unreliable. Treat after biopsy.",
    clue: "Stable vertebral osteomyelitis with negative blood cultures.",
    noise: [
      "The absence of fever and normal WBC do not exclude infection.",
      "The ciprofloxacin started 'just in case' lowers biopsy yield and should be stopped.",
    ],
    take: "Stable vertebral osteomyelitis, negative blood cultures: biopsy first, then targeted IV antibiotics.",
  },
  {
    c: "sickle-salmonella", topic: "Pediatric osteomyelitis", page: 681, kind: "exception",
    stem: "A 9-year-old boy with sickle cell disease has 3 days of fever to 39.2 C (102.6 F) and pain and swelling over his right distal tibia. He limps and will not bear full weight. He had a pain crisis in his arms 2 weeks ago that settled. He has had diarrhea at home after a family barbecue. The tibia is warm and focally tender over the metaphysis. His local hospital has low rates of MRSA.\nWBC: 19,600/mm3. CRP: 148 mg/L.\nBlood cultures: pending.\nMRI: metaphyseal marrow edema with a small subperiosteal abscess.\nThe team plans cefazolin alone because staphylococci cause most childhood osteomyelitis.\nHe has no drug allergies and normal renal function.",
    options: ["Add a third-generation cephalosporin", "Cefazolin alone", "Vancomycin alone", "Oral amoxicillin for 3 weeks at home", "Treat as a vaso-occlusive crisis"],
    why: [
      "Cefazolin alone would suit a healthy child with low MRSA risk, but it does not reliably cover Salmonella.",
      "Vancomycin alone would cover MRSA but not Salmonella.",
      "Oral amoxicillin would be inadequate initial therapy for osteomyelitis with an abscess.",
      "A crisis would not cause a subperiosteal abscess, fever of this degree and a high CRP.",
    ],
    near: 1,
    closest: "S aureus is the most common cause of childhood osteomyelitis, and cefazolin is right for healthy children where MRSA is rare. But children with sickle cell disease are also prone to Salmonella osteomyelitis, so a third-generation cephalosporin (ceftriaxone or cefotaxime) is added to antistaphylococcal therapy.",
    steps: [
      "Fever, focal metaphyseal tenderness and MRI findings confirm osteomyelitis.",
      "In children it is hematogenous and metaphyseal, usually S aureus.",
      "Sickle cell disease adds Salmonella as a major pathogen.",
      "Add a third-generation cephalosporin to antistaphylococcal cover.",
    ],
    reason: "Healthy children with osteomyelitis are treated for S aureus (nafcillin/oxacillin or cefazolin; clindamycin or vancomycin if MRSA is likely). Children with sickle cell disease need the same plus a third-generation cephalosporin for Salmonella.",
    clue: "Osteomyelitis in a child with sickle cell disease.",
    noise: [
      "The recent pain crisis tempts a bone infarct label.",
      "The barbecue diarrhea hints at Salmonella exposure but is not needed for the decision.",
    ],
    take: "Sickle cell osteomyelitis: add ceftriaxone/cefotaxime for Salmonella.",
  },
  {
    c: "osteomalacia-labs", topic: "Osteomalacia", page: 675, kind: "interpretation",
    stem: "A 46-year-old woman with celiac disease who stopped her gluten-free diet 3 years ago has 8 months of aching in her hips, ribs and shins and difficulty getting up from a squat. She now walks with a waddle. She has lost 4 kg and has loose stools. Her mother had osteoporosis. Pressing on her tibias is tender. Proximal leg strength is 4/5.\nCalcium: 8.0 mg/dL. Phosphorus: 2.1 mg/dL.\nAlkaline phosphatase: 340 U/L. PTH: 142 pg/mL.\n25-hydroxyvitamin D: 7 ng/mL. 24-hour urine calcium: low.\nPelvic x-ray: symmetric transverse lucent bands in the medial femoral necks and pubic rami.\nDXA T-score: -2.7.\nHer primary doctor plans to start alendronate for osteoporosis.",
    options: ["Osteomalacia", "Postmenopausal osteoporosis", "Primary hyperparathyroidism", "Paget disease of bone", "Metastatic bone disease"],
    why: [
      "Osteoporosis would have normal calcium, phosphorus and alkaline phosphatase; low DXA alone does not separate them.",
      "Primary hyperparathyroidism would raise calcium; her high PTH is a response to low calcium.",
      "Paget disease would have normal calcium and phosphorus with bony enlargement.",
      "Metastases would show destructive lesions, not symmetric pseudofractures.",
    ],
    near: 1,
    closest: "A T-score of -2.7 and her mother's history make osteoporosis the obvious label. But DXA cannot tell the two apart. Bone pain, a waddling gait, low calcium and phosphorus, high alkaline phosphatase and PTH, very low vitamin D and symmetric Looser zones define osteomalacia from malabsorption.",
    steps: [
      "Untreated celiac disease causes malabsorption of vitamin D and calcium.",
      "Low calcium, phosphorus and urine calcium with high ALP and PTH indicate defective mineralization.",
      "Symmetric pseudofractures (Looser zones) are characteristic.",
      "This is osteomalacia; low bone density on DXA does not make it osteoporosis.",
    ],
    reason: "Osteomalacia (malabsorption, bypass surgery, celiac disease, liver or kidney disease) causes bone pain, weakness and a waddling gait, with high ALP and PTH, low calcium, phosphorus, urinary calcium and 25(OH)D, cortical thinning and bilateral symmetric pseudofractures.",
    clue: "Low calcium and phosphate, high ALP and PTH, Looser zones in untreated celiac.",
    noise: [
      "Her mother's osteoporosis and her low T-score anchor toward osteoporosis.",
      "The high PTH tempts a diagnosis of primary hyperparathyroidism, but calcium is low.",
    ],
    take: "Low DXA + low Ca/PO4 + high ALP + Looser zones: osteomalacia, not osteoporosis.",
  },
  {
    c: "gc-bone-protection", topic: "Glucocorticoid osteoporosis", page: 678, kind: "prevention",
    stem: "A 58-year-old woman is diagnosed with giant cell arteritis and starts prednisone 50 mg daily, with a planned taper over at least a year. She is 6 years postmenopausal, smokes 10 cigarettes a day and broke her wrist slipping on ice 3 years ago. She has mild reflux controlled with omeprazole and no swallowing problems. Her creatinine is 0.8 mg/dL. She asks whether she needs anything to protect her bones.\nCalcium: 9.4 mg/dL. 25-hydroxyvitamin D: 24 ng/mL.\nDXA (last year): lumbar spine T-score -2.1, femoral neck -2.3.\nTSH: normal.\nShe has no history of venous thrombosis, breast cancer or kidney disease.",
    options: ["Calcium, vitamin D and an oral bisphosphonate", "Calcium and vitamin D only", "Repeat DXA in 2 years before deciding", "Lower the prednisone dose to 10 mg", "Start estrogen replacement therapy with a progestin"],
    why: [
      "Calcium and vitamin D alone would suit low-risk patients on lower doses without prior fracture.",
      "Waiting for a repeat DXA would leave her unprotected during the fastest bone loss.",
      "Lower doses would be used for polymyalgia alone; GCA needs higher doses to protect vision.",
      "Estrogen would not be first-line for bone protection at 58 and adds thrombotic risk.",
    ],
    near: 1,
    closest: "Calcium and vitamin D supplementation are part of every steroid plan and might seem enough given she is not yet osteoporotic on DXA. But she is high risk: prednisone well above 7.5 mg/day for over a year, a prior fragility fracture, smoking and osteopenia. High-risk patients should start an oral bisphosphonate as well.",
    steps: [
      "Long-term prednisone at 50 mg daily causes rapid bone loss.",
      "A prior fragility fracture and osteopenia put her at high fracture risk.",
      "High-risk patients need antiresorptive therapy in addition to general measures.",
      "Give calcium, vitamin D and an oral bisphosphonate; minimize steroid dose and duration.",
    ],
    reason: "Prevention of glucocorticoid-induced osteoporosis includes calcium and vitamin D, weight-bearing exercise, minimizing steroid dose and duration and periodic DXA. High-risk patients (10-year major fracture risk of 20% or more, prednisone 7.5 mg/day or more, or prior osteoporotic fracture) are advised oral bisphosphonates.",
    clue: "High-dose long-term prednisone with a prior fragility fracture.",
    noise: [
      "Her T-scores are not in the osteoporotic range, which tempts supplements only.",
      "Omeprazole is a minor bone risk and does not change the decision.",
    ],
    take: "High-risk glucocorticoid therapy: add an oral bisphosphonate to calcium and vitamin D.",
  },
];
