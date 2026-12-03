'use strict';

// Why each option is wrong, shown when an option is opened after answering
// (and under a wrong pick in "Keep trying" mode). ==Term== marks a key term.
// Keyed by question id, then by the wrong option's exact text (see index.js).
// Edit freely, then run check.js.

module.exports = {
  'ic_msk-3fc652d475': {
    "Rheumatoid factor":
      "==Rheumatoid factor== is sensitive for rheumatoid arthritis, but it is also positive in hepatitis C, Sjogren syndrome, chronic infection and many healthy older adults. That makes it a weaker confirmatory test than anti-CCP, which is the most specific marker.",
    "Antinuclear antibody":
      "==ANA== is the screening test for lupus and other connective tissue diseases. It can be positive in rheumatoid arthritis, but it is not specific, so it cannot confirm the symmetric small-joint polyarthritis described here.",
    "Anti-histone antibody":
      "==Anti-histone antibodies== point to drug-induced lupus (hydralazine, procainamide, isoniazid). This patient has no drug exposure and has the joint pattern and long morning stiffness of rheumatoid arthritis.",
    "Erythrocyte sedimentation rate":
      "==ESR== measures inflammation of any cause. It helps track disease activity, but a raised ESR cannot tell rheumatoid arthritis apart from infection, lupus or cancer.",
  },
  'ic_msk-2010dec01e': {
    "Anti-Scl-70 (topoisomerase I) antibody":
      "==Anti-Scl-70 (topoisomerase I)== goes with diffuse systemic sclerosis, where skin thickening spreads above the elbows and onto the trunk and interstitial lung disease is common. Her skin change is limited to the fingers, which fits limited (CREST) disease instead.",
    "Anti-Jo-1 antibody":
      "==Anti-Jo-1== is an antisynthetase antibody seen in polymyositis and dermatomyositis, often with interstitial lung disease and mechanic's hands. She has no muscle weakness, and her findings are the CREST pattern.",
    "Anti-Smith antibody":
      "==Anti-Smith== is highly specific for systemic lupus erythematosus. Lupus causes rash, arthritis, serositis and nephritis, not sclerodactyly with telangiectasias and heartburn.",
    "Anti-Ro (SSA) antibody":
      "==Anti-Ro (SSA)== goes with Sjogren syndrome, subacute cutaneous lupus and neonatal heart block. It is not the marker of limited scleroderma.",
  },
  'ic_msk-3d11f88298': {
    "Normal":
      "==Normal synovial fluid== has fewer than 200 white cells/mm3 with few neutrophils. This sample has 1,200 cells, so it is above the normal range.",
    "Inflammatory":
      "==Inflammatory fluid== (eg, rheumatoid arthritis, gout) has 2,000-50,000 white cells/mm3, usually with more than half neutrophils. This count of 1,200 with 20% neutrophils is below that range.",
    "Septic":
      "==Septic fluid== usually has more than 50,000 white cells/mm3, mostly neutrophils, and is often cloudy. This clear fluid with 1,200 cells is nowhere near that.",
    "Hemorrhagic":
      "==Hemorrhagic fluid== is bloody, as after trauma, hemophilia or a fracture into the joint. This sample is clear, and classification here depends on the cell count.",
  },
  'ic_msk-5e5061de12': {
    "Primary osteoarthritis":
      "==Primary osteoarthritis== favors the DIP and PIP joints and the base of the thumb, and it usually spares the MCP joints. Hook osteophytes at MCP 2-3 plus diabetes, skin darkening and liver disease point to an iron-overload cause.",
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== causes symmetric MCP and PIP synovitis with periarticular osteopenia and marginal erosions. It does not make hook osteophytes, and it would not explain diabetes, bronze skin and raised liver enzymes.",
    "Psoriatic arthritis":
      "==Psoriatic arthritis== favors the DIP joints, with dactylitis, nail pitting and pencil-in-cup erosions. It does not explain the triad of diabetes, skin darkening and liver disease.",
    "Gout":
      "==Gout== causes punched-out erosions with overhanging edges and tophi. It does not cause hook osteophytes, and it would not explain diabetes, skin darkening or liver disease.",
  },
  'ic_msk-fb4f977507': {
    "Metacarpophalangeal and proximal interphalangeal joints of both hands":
      "==MCP and PIP involvement of both hands== is the pattern of rheumatoid arthritis, with long morning stiffness. Osteoarthritis spares the MCP joints, and her short stiffness and bony enlargement fit osteoarthritis.",
    "Wrists and metatarsophalangeal joints":
      "==Wrists and MTP joints== are typical early sites of rheumatoid arthritis. Osteoarthritis of the hands affects the DIP joints and the thumb base, not the wrists and forefoot.",
    "Sacroiliac joints and spine":
      "==Sacroiliac joints and spine== are the targets of spondyloarthritis such as ankylosing spondylitis, with inflammatory back pain in young adults. Her mechanical knee pain at 64 is osteoarthritis.",
    "Second and third metacarpophalangeal joints":
      "==Second and third MCP disease== points to hemochromatosis or calcium pyrophosphate disease. Primary osteoarthritis spares the MCP joints.",
  },
  'ic_msk-3ff630b359': {
    "Total knee replacement":
      "==Total knee replacement== is for severe osteoarthritis that fails medical treatment and limits daily life. He has not yet tried NSAIDs, so surgery is premature.",
    "Oral prednisone":
      "==Oral prednisone== has no role in osteoarthritis, which is not a systemic inflammatory disease. An occasional intra-articular steroid injection is the only steroid use.",
    "Methotrexate":
      "==Methotrexate== is a DMARD for inflammatory arthritis such as rheumatoid or psoriatic arthritis. It does not help the cartilage wear of osteoarthritis.",
    "Long-term opioid therapy for daily pain control":
      "==Long-term opioids== carry dependence, falls and constipation, with little benefit over NSAIDs in osteoarthritis. They are a last resort, not the next step.",
  },
  'ic_msk-d4add0891a': {
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== is an autoimmune polyarthritis. It is not triggered by a ligament injury and would involve many small joints.",
    "Avascular necrosis of the femoral condyle":
      "==Avascular necrosis== follows steroids, alcohol, sickle cell disease or loss of blood supply after fracture. An ACL tear does not cut the blood supply to the femoral condyle.",
    "Pes anserine bursitis":
      "==Pes anserine bursitis== is an overuse problem causing medial knee pain below the joint line. It is not the long-term result of an ACL tear.",
    "Chondrosarcoma":
      "==Chondrosarcoma== is a rare cartilage tumor of older adults, usually in the pelvis or femur. It has no link to ligament injury.",
  },
  'ic_msk-cdc8d2c056': {
    "Gout":
      "==Gout== comes from urate overload (diuretics, alcohol, kidney disease). It is not more common in rheumatoid arthritis, and steroids do not cause it.",
    "Paget disease of bone":
      "==Paget disease of bone== is a disorder of disorganized bone turnover in older adults with high alkaline phosphatase. It has no link to rheumatoid arthritis or prednisone.",
    "Osteosarcoma":
      "==Osteosarcoma== is a primary bone tumor of adolescents and of adults with Paget disease or prior radiation. Rheumatoid arthritis and steroids do not cause it.",
    "Osteomalacia":
      "==Osteomalacia== is soft bone from vitamin D deficiency or phosphate loss. Her risk comes from chronic inflammation, inactivity and glucocorticoids, which cause osteoporosis.",
  },
  'ic_msk-6a7123a2a5': {
    "Vitamin B12":
      "==Vitamin B12== treats pernicious anemia and other B12 deficiency. Methotrexate blocks folate metabolism, so B12 does not prevent its mouth ulcers or liver toxicity.",
    "Leucovorin only if blood counts fall":
      "==Leucovorin== (folinic acid) bypasses the block and is used as a rescue for methotrexate overdose or severe toxicity. Routine daily prevention uses folic acid.",
    "Pyridoxine":
      "==Pyridoxine (vitamin B6)== prevents isoniazid neuropathy. It has no effect on methotrexate toxicity.",
    "Iron":
      "==Iron== treats iron deficiency anemia. It does not reduce methotrexate stomatitis or liver toxicity.",
  },
  'ic_msk-9a0620152c': {
    "Thiopurine methyltransferase activity":
      "==TPMT activity== is checked before azathioprine or mercaptopurine, because low activity causes severe marrow suppression. It is not needed for methotrexate.",
    "HLA-B*5801":
      "==HLA-B*5801== is screened before allopurinol in high-risk groups to avoid Stevens-Johnson syndrome. It has nothing to do with methotrexate.",
    "G6PD level":
      "==G6PD level== is checked before oxidant drugs such as dapsone, primaquine or rasburicase. Methotrexate does not cause oxidative hemolysis.",
    "Baseline eye examination":
      "==A baseline eye exam== is needed for hydroxychloroquine (retinal toxicity). Before methotrexate, screen for hepatitis B and C, plus CBC, liver and kidney tests and a chest x-ray.",
  },
  'ic_msk-8fc2f92397': {
    "Increase the methotrexate dose":
      "==Increasing the dose== would worsen methotrexate pneumonitis. Subacute cough with ground-glass opacities and eosinophilia months after starting the drug is drug lung injury.",
    "Start a TNF inhibitor":
      "==Starting a TNF inhibitor== may be the long-term plan for her arthritis, but it does not treat the lung injury. The methotrexate must stop first.",
    "Start empiric antibiotics":
      "==Empiric antibiotics== suit a bacterial pneumonia with fever and lobar consolidation. Six weeks of dry cough with ground-glass change and eosinophilia on methotrexate is hypersensitivity pneumonitis.",
    "Add hydroxychloroquine":
      "==Adding hydroxychloroquine== leaves the cause in place. Methotrexate pneumonitis is treated by stopping the drug, with steroids if severe.",
  },
  'ic_msk-a4d60fd91e': {
    "Monthly liver function tests and a complete blood count":
      "==Monthly LFTs and CBC== are the monitoring for methotrexate. Hydroxychloroquine rarely harms the liver or marrow; its key risk is retinal toxicity.",
    "Monthly complete blood count":
      "==Monthly CBC== is used for methotrexate, azathioprine or leflunomide. Hydroxychloroquine does not cause marrow suppression that needs monthly counts.",
    "Yearly pulmonary function tests":
      "==Pulmonary function tests== are used for drugs that injure the lung, such as methotrexate or amiodarone. Hydroxychloroquine does not cause lung fibrosis.",
    "Yearly bone density scan":
      "==Bone density scans== monitor long-term steroid use. Hydroxychloroquine does not thin bone; it needs a baseline eye exam and yearly screening after 5 years.",
  },
  'ic_msk-fccd5825ff': {
    "Retinopathy":
      "==Retinopathy== is the main toxicity of hydroxychloroquine. TNF inhibitors do not damage the retina.",
    "Hemorrhagic cystitis":
      "==Hemorrhagic cystitis== is caused by cyclophosphamide (acrolein) and is prevented with mesna. It is not a TNF inhibitor effect.",
    "Pulmonary fibrosis with a restrictive pattern":
      "==Pulmonary fibrosis== is linked to methotrexate, bleomycin and amiodarone. With infliximab, the key lung risk is tuberculosis reactivation, so screen for latent TB first.",
    "Hyperuricemia":
      "==Hyperuricemia== is not an effect of infliximab. It is seen with diuretics, tumor lysis and cyclosporine.",
  },
  'ic_msk-d290cb29ce': {
    "Stop methotrexate and start prednisone alone":
      "==Prednisone alone== controls symptoms but causes osteoporosis, diabetes and infection, and it does not stop joint damage. Steroids are only a short bridge in rheumatoid arthritis.",
    "Switch to NSAIDs only":
      "==NSAIDs alone== ease pain and stiffness but do not prevent erosions. Active synovitis after methotrexate needs escalation of DMARD therapy.",
    "Synovectomy":
      "==Synovectomy== is rarely used and is not the next step after one DMARD fails. Adding a biologic or another DMARD comes first.",
    "Continue the same treatment for another 6 months":
      "==Continuing the same treatment== leaves active synovitis for 6 more months, allowing permanent erosions. Treat-to-target means escalating when disease stays active.",
  },
  'ic_msk-66375c88cc': {
    "Carpal tunnel syndrome":
      "==Carpal tunnel syndrome== causes numbness of the thumb, index and middle fingers and thenar weakness. It does not cause brisk reflexes, a Hoffman sign or neck pain.",
    "Multiple sclerosis":
      "==Multiple sclerosis== can cause upper motor neuron signs, but it would not explain neck pain spreading to the occiput in long-standing rheumatoid arthritis.",
    "Mononeuritis multiplex from rheumatoid vasculitis":
      "==Mononeuritis multiplex== from rheumatoid vasculitis causes patchy lower motor neuron deficits with reduced reflexes. Her brisk reflexes and Hoffman sign are upper motor neuron signs of cord compression.",
    "Cervical radiculopathy at C7":
      "==C7 radiculopathy== causes arm pain, triceps weakness and a reduced triceps reflex. It does not cause brisk reflexes, clumsy hands and a Hoffman sign.",
  },
  'ic_msk-f922f039b2': {
    "Large granular lymphocyte leukemia":
      "==Large granular lymphocyte leukemia== can mimic Felty syndrome with neutropenia in RA. It needs a clonal T-cell population on flow cytometry, which is not described.",
    "Drug-induced lupus":
      "==Drug-induced lupus== causes arthralgia, serositis and anti-histone antibodies after drugs like hydralazine. It does not cause erosive arthritis with nodules and splenomegaly.",
    "Adult-onset Still disease":
      "==Adult-onset Still disease== causes high spiking fevers, a salmon rash and a high neutrophil count. This patient has neutropenia.",
    "Sjogren syndrome":
      "==Sjogren syndrome== causes dry eyes and dry mouth and can accompany RA. It does not explain splenomegaly with neutropenia and infections.",
  },
  'ic_msk-1de3636440': {
    "Acute rheumatic fever":
      "==Acute rheumatic fever== causes a migratory large-joint arthritis and carditis 2-4 weeks after strep throat. It does not cause a daily quotidian fever with a salmon rash and hepatosplenomegaly.",
    "Oligoarticular juvenile idiopathic arthritis":
      "==Oligoarticular JIA== affects 4 or fewer joints in a well child, with a risk of uveitis. It does not cause fever, rash or organ enlargement.",
    "Kawasaki disease":
      "==Kawasaki disease== causes 5 days of fever with conjunctivitis, red lips, rash, hand swelling and a neck node. Arthritis with a salmon rash and spiking fever over 3 weeks is systemic JIA.",
    "Septic arthritis":
      "==Septic arthritis== is usually one hot joint with constant high fever. It does not cause an evanescent rash with the fever or hepatosplenomegaly.",
  },
  'ic_msk-f0e0b8cb0f': {
    "Yearly echocardiogram":
      "==Yearly echocardiograms== screen for heart involvement in Kawasaki disease or rheumatic fever. Oligoarticular JIA does not affect the heart.",
    "Monthly urinalysis":
      "==Monthly urinalysis== screens for kidney disease such as lupus nephritis or HSP. Oligoarticular JIA does not affect the kidneys.",
    "Hearing tests":
      "==Hearing tests== are not needed in oligoarticular JIA. The silent danger is anterior uveitis, especially in ANA-positive young girls.",
    "Annual chest x-ray for interstitial lung disease":
      "==Chest x-rays for interstitial lung disease== are not part of JIA care. Oligoarticular JIA needs regular slit-lamp exams for silent uveitis.",
  },
  'ic_msk-9054b122a3': {
    "Intravenous ceftriaxone":
      "==IV ceftriaxone== covers gram-negative organisms and gonococcus. Gram-positive cocci in clusters are staphylococci, and MRSA must be covered with vancomycin.",
    "Oral cephalexin":
      "==Oral cephalexin== is for mild skin infection. It is too weak for a septic joint and does not cover MRSA.",
    "Intravenous ampicillin-sulbactam":
      "==Ampicillin-sulbactam== covers many staphylococci and anaerobes (eg, bites) but not MRSA. Empiric therapy for staphylococcal septic arthritis needs vancomycin.",
    "Oral doxycycline":
      "==Oral doxycycline== is not adequate initial treatment for a septic joint. IV therapy and drainage are needed.",
  },
  'ic_msk-44998464e9': {
    "Start colchicine":
      "==Colchicine== treats an acute gout flare. With fever and a worsening red knee, septic arthritis must be excluded first, since it can coexist with gout and destroy the joint quickly.",
    "MRI of the knee":
      "==MRI of the knee== is slow and does not identify infection or crystals. Joint aspiration gives the cell count, Gram stain, culture and crystals that decide treatment.",
    "Start allopurinol":
      "==Allopurinol== lowers urate long-term and is never started during an acute attack. It would not treat an infection.",
    "Intra-articular corticosteroid injection":
      "==An intra-articular steroid injection== can help gout, but injecting a possibly infected joint is dangerous. Infection must be excluded first by aspiration.",
  },
  'ic_msk-9d62a05588': {
    "Neisseria gonorrhoeae":
      "==Neisseria gonorrhoeae== causes septic arthritis in sexually active adolescents and adults. It is not the expected organism in a 4-year-old.",
    "Group B Streptococcus":
      "==Group B streptococcus== causes septic arthritis and osteomyelitis in newborns. At 4 years, Staphylococcus aureus is the most common cause.",
    "Pseudomonas aeruginosa":
      "==Pseudomonas== causes joint infection in people who inject drugs or after a puncture wound through a shoe. It is not the usual cause in a healthy child.",
    "Borrelia burgdorferi":
      "==Borrelia burgdorferi== causes Lyme arthritis with a large, relatively painless effusion and little fever. This child has high fever and a hot, very painful joint.",
  },
  'ic_msk-46f6a2b445': {
    "Septic arthritis":
      "==Septic arthritis== usually causes fever, a hot joint and more than 50,000 cells/mm3, often with a positive Gram stain or culture. Weeks of afebrile swelling with sterile fluid fit Lyme arthritis.",
    "Gout":
      "==Gout== causes sudden, very painful attacks, with needle-shaped crystals in the fluid. It does not cause 3 weeks of mild swelling in a young hiker.",
    "Reactive arthritis":
      "==Reactive arthritis== follows a gut or genital infection and often comes with conjunctivitis or urethritis. No such trigger is described, and he hikes in a Lyme area.",
    "Osteoarthritis":
      "==Osteoarthritis== produces noninflammatory fluid with fewer than 2,000 cells/mm3. This fluid is inflammatory, with 25,000 cells.",
  },
  'ic_msk-594edd6453': {
    "Suture the wound and give oral cephalexin":
      "==Suturing with cephalexin== traps mouth bacteria in the wound. Cephalexin also misses Eikenella and anaerobes, the key organisms in a human bite.",
    "Primary closure of the wound plus oral amoxicillin-clavulanate for 5 days":
      "==Primary closure with oral antibiotics== is wrong for an infected fight bite with joint signs. It needs surgical washout, and closing the wound raises infection risk.",
    "Tetanus booster only":
      "==A tetanus booster== may be needed, but it does not treat an established infection of the joint and tendon.",
    "Splint and NSAIDs":
      "==Splinting and NSAIDs== are supportive only. An infected MCP joint after a fight bite needs debridement and IV antibiotics.",
  },
  'ic_msk-b0b5b5f4b7': {
    "IV vancomycin plus gentamicin until cultures return":
      "==Vancomycin plus gentamicin== is broad cover for unknown sepsis but does not reliably treat gonorrhea. Ceftriaxone is the drug of choice for disseminated gonococcal infection.",
    "Oral doxycycline alone":
      "==Oral doxycycline alone== covers chlamydia but does not treat disseminated gonococcal infection. She needs IV ceftriaxone.",
    "NSAIDs and observation":
      "==NSAIDs and observation== leave a treatable infection to spread and damage joints. The triad of polyarthralgia, tenosynovitis and pustules needs antibiotics.",
    "Oral prednisone":
      "==Oral prednisone== would worsen an active bacterial infection. This is disseminated gonococcal infection, not an inflammatory arthritis.",
  },
  'ic_msk-7a47f33b47': {
    "Reactive arthritis":
      "==Reactive arthritis== follows a gut or genital infection and is usually self-limited. It does not cause ongoing diarrhea that flares with NSAIDs.",
    "Irritable bowel syndrome":
      "==Irritable bowel syndrome== causes abdominal pain with altered stools but no inflammation. It does not cause inflammatory back pain.",
    "Lumbar disc herniation":
      "==Lumbar disc herniation== causes leg pain that is worse with activity and sitting. Back pain that improves with exercise is inflammatory.",
    "Celiac disease":
      "==Celiac disease== causes malabsorption and diarrhea but not inflammatory back pain. NSAIDs flaring diarrhea suggests inflammatory bowel disease.",
  },
  'ic_msk-adeaa47e08': {
    "CT of the abdomen":
      "==CT of the abdomen== is not used to look for sacroiliitis. It gives radiation without answering the question.",
    "Bone scan":
      "==A bone scan== shows increased uptake in many conditions and is not specific for sacroiliitis. Plain x-ray comes first.",
    "MRI of the brain":
      "==MRI of the brain== has no role in inflammatory back pain.",
    "MRI of the lumbar spine and pelvis":
      "==MRI of the spine and pelvis== detects early sacroiliitis and is used if the x-ray is normal. A plain x-ray of the sacroiliac joints is the first test.",
  },
  'ic_msk-1f3af4e947': {
    "Methotrexate":
      "==Methotrexate== can help peripheral arthritis in spondyloarthritis but does not treat axial (spinal) disease. After failed NSAIDs, the next step is a TNF inhibitor.",
    "Oral prednisone":
      "==Oral prednisone== is not effective for axial spondyloarthritis. Steroids are used only as local injections for peripheral joints.",
    "Hydroxychloroquine":
      "==Hydroxychloroquine== is used in lupus and mild rheumatoid arthritis. It has no proven role in ankylosing spondylitis.",
    "Spinal fusion surgery":
      "==Spinal fusion surgery== is reserved for severe fixed deformity or fracture. Active disease after NSAIDs needs a biologic.",
  },
  'ic_msk-c557f13f9c': {
    "Mitral stenosis":
      "==Mitral stenosis== is almost always from rheumatic heart disease. It is not a complication of ankylosing spondylitis.",
    "Hypertrophic cardiomyopathy":
      "==Hypertrophic cardiomyopathy== is a genetic sarcomere disease. It is not linked to ankylosing spondylitis.",
    "Pulmonary stenosis":
      "==Pulmonary stenosis== is usually congenital (eg, Noonan syndrome). It is not linked to ankylosing spondylitis.",
    "Constrictive pericarditis":
      "==Constrictive pericarditis== follows TB, radiation or cardiac surgery. Ankylosing spondylitis causes aortitis with aortic regurgitation and conduction block.",
  },
  'ic_msk-511e6e579e': {
    "Vitamin D deficiency from chronic malabsorption of dietary fat":
      "==Vitamin D deficiency from fat malabsorption== occurs with celiac disease or pancreatic insufficiency. Ankylosing spondylitis does not cause malabsorption.",
    "Steroid-induced avascular necrosis":
      "==Steroid-induced avascular necrosis== affects the femoral head after high-dose steroids. Steroids are not standard treatment for ankylosing spondylitis, and this is the spine.",
    "Metastatic disease":
      "==Metastatic disease== causes pathologic fractures in patients with cancer. His spine is fragile because ankylosis makes it rigid and inflammation causes osteoporosis.",
    "Hyperparathyroidism":
      "==Hyperparathyroidism== causes bone loss and kidney stones. It is not linked to ankylosing spondylitis.",
  },
  'ic_msk-90d76b093d': {
    "Septic arthritis":
      "==Septic arthritis== is usually one hot joint with fever. It does not cause conjunctivitis, urethritis and dactylitis weeks after diarrhea.",
    "Disseminated gonococcal infection":
      "==Disseminated gonococcal infection== causes fever, tenosynovitis and pustules in sexually active people. It does not follow diarrhea or cause conjunctivitis.",
    "Psoriatic arthritis":
      "==Psoriatic arthritis== can cause dactylitis but comes with skin or nail psoriasis. It does not follow diarrhea or cause urethritis and conjunctivitis.",
    "Gout":
      "==Gout== causes acute monoarthritis with crystals. It does not cause conjunctivitis and urethritis after a gut infection.",
  },
  'ic_msk-c3838e2d88': {
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== causes long morning stiffness, symmetric small-joint swelling, and erosions with periarticular osteopenia. Use-related knee pain with brief stiffness is osteoarthritis.",
    "Calcium pyrophosphate disease":
      "==Calcium pyrophosphate disease== shows chondrocalcinosis (calcified cartilage) on x-ray and causes acute pseudogout attacks. The x-ray here shows joint space loss and osteophytes.",
    "Septic arthritis":
      "==Septic arthritis== is acute, very painful and febrile. Years of pain with walking that eases with rest is mechanical.",
    "Osteonecrosis of the knee":
      "==Osteonecrosis of the knee== causes sudden pain and collapse of the bone under the joint surface. This x-ray shows osteophytes and joint space narrowing.",
  },
  'ic_msk-85d0bf7ea1': {
    "Rheumatoid factor and anti-CCP antibody":
      "==RF and anti-CCP== test for rheumatoid arthritis, which causes erosions, not hook osteophytes. They would not explain diabetes and raised liver enzymes.",
    "Serum uric acid level":
      "==Serum uric acid== looks for gout, which causes punched-out erosions with overhanging edges. It does not explain hook osteophytes at MCP 2-3 with diabetes and liver disease.",
    "Antinuclear antibody titer":
      "==ANA== screens for lupus and related diseases. These do not cause this x-ray pattern or diabetes with liver disease.",
    "HLA-B27 testing":
      "==HLA-B27== goes with spondyloarthritis, which affects the spine and large joints. MCP 2-3 hook osteophytes with diabetes and liver disease point to hemochromatosis.",
  },
  'ic_msk-a417e0367c': {
    "Rheumatoid factor":
      "==Rheumatoid factor== is more sensitive but less specific than anti-CCP. It is also positive in hepatitis C, Sjogren syndrome and healthy older people.",
    "Antinuclear antibody":
      "==ANA== screens for lupus and other connective tissue diseases. It is not specific for rheumatoid arthritis.",
    "Anti-dsDNA antibody":
      "==Anti-dsDNA== is specific for lupus and tracks lupus nephritis. Her symmetric hand polyarthritis with erosions is rheumatoid arthritis.",
    "Anti-Scl-70 antibody":
      "==Anti-Scl-70== is specific for diffuse systemic sclerosis, with skin thickening and lung fibrosis. It is not the marker of rheumatoid arthritis.",
  },
  'ic_msk-a90dccff65': {
    "Staphylococcus aureus":
      "==Staphylococcus aureus== causes a single hot, swollen joint. It does not cause migratory arthralgia with tenosynovitis and pustules in a young sexually active woman.",
    "Borrelia burgdorferi":
      "==Borrelia burgdorferi== causes a large-joint arthritis weeks to months after a tick bite. It does not cause pustules on the hands.",
    "Streptococcus pyogenes":
      "==Streptococcus pyogenes== can cause septic or post-streptococcal reactive arthritis. It does not cause the triad of polyarthralgia, tenosynovitis and pustules.",
    "Neisseria meningitidis":
      "==Neisseria meningitidis== causes petechial or purpuric rash with severe sepsis or meningitis. This triad in a sexually active woman is gonococcal.",
  },
  'ic_msk-5446446b82': {
    "HLA-DR4":
      "==HLA-DR4== is linked to rheumatoid arthritis, which affects the small joints of the hands. His inflammatory back pain and sacroiliitis point to HLA-B27.",
    "HLA-DR3":
      "==HLA-DR3== is linked to lupus, type 1 diabetes and Graves disease. It is not linked to ankylosing spondylitis.",
    "HLA-B51":
      "==HLA-B51== is linked to Behcet disease with oral and genital ulcers. It is not linked to sacroiliitis.",
    "HLA-DQ2":
      "==HLA-DQ2== is linked to celiac disease. It is not linked to ankylosing spondylitis.",
  },
  'ic_msk-8a5ddd0feb': {
    "Hook-like osteophytes":
      "==Hook-like osteophytes== at MCP 2-3 are the sign of hemochromatosis arthropathy. Psoriatic arthritis erodes the DIP joints instead.",
    "Periarticular osteopenia":
      "==Periarticular osteopenia== is an early x-ray sign of rheumatoid arthritis. Psoriatic arthritis tends to keep bone density and adds new bone formation.",
    "Chondrocalcinosis":
      "==Chondrocalcinosis== (calcified cartilage) is the sign of calcium pyrophosphate disease. It is not seen in psoriatic arthritis.",
    "Erosions with overhanging edges":
      "==Erosions with overhanging edges== are the classic gout x-ray. Psoriatic arthritis gives pencil-in-cup erosions.",
  },
  'ic_msk-ea77aacfe3': {
    "Reactive arthritis":
      "==Reactive arthritis== can cause dactylitis and heel enthesitis, but it follows a gut or genital infection and does not cause nail pitting.",
    "Onychomycosis with gout":
      "==Onychomycosis with gout== would give a thick, discolored nail and crystal arthritis. It does not explain pitting with dactylitis and enthesitis.",
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== causes symmetric MCP and PIP synovitis. It does not cause nail pitting, dactylitis or Achilles enthesitis.",
    "Disseminated gonococcal infection":
      "==Disseminated gonococcal infection== causes pustules and tenosynovitis with fever. It does not cause nail pitting.",
  },
  'ic_msk-fd15841b3f': {
    "Losartan":
      "==Losartan== has a uricosuric effect: it increases uric acid excretion and lowers gout risk. It is a good choice of antihypertensive for a patient with gout.",
    "Amlodipine":
      "==Amlodipine== and other calcium channel blockers lower uric acid slightly and are linked to fewer attacks. Thiazides, which reduce urate excretion, are the classic trigger.",
    "Metoprolol":
      "==Metoprolol== and other beta blockers are not a recognized trigger of gout. The new drug most likely to raise urate is a thiazide.",
    "Doxazosin":
      "==Doxazosin== is an alpha blocker used for hypertension and BPH. It does not change uric acid handling.",
  },
  'ic_msk-e901647672': {
    "Avoid dairy products":
      "==Dairy products==, especially low-fat dairy, are linked to a lower risk of gout. They should be encouraged, not avoided.",
    "Stop drinking coffee":
      "==Coffee== is associated with lower uric acid and fewer attacks. There is no reason to stop it.",
    "Avoid vitamin C supplements":
      "==Vitamin C supplements== slightly lower uric acid. There is no need to avoid them.",
    "Eat more organ meats and fish to raise protein intake":
      "==Organ meats and some seafood== are rich in purines and raise uric acid. Eating more of them would make attacks more likely.",
  },
  'ic_msk-696bb2239d': {
    "Allopurinol hypersensitivity":
      "==Allopurinol hypersensitivity== causes rash, fever, eosinophilia and liver or kidney injury (DRESS). A typical joint flare is a different problem.",
    "Increased uric acid production":
      "==Increased uric acid production== is what allopurinol blocks: it inhibits xanthine oxidase. Flares after starting it come from urate levels shifting, not rising.",
    "Reduced renal uric acid excretion":
      "==Reduced renal excretion== of uric acid is caused by thiazides, low-dose aspirin and kidney disease. Allopurinol does not reduce excretion.",
    "Tumor lysis":
      "==Tumor lysis== follows chemotherapy for bulky, fast-growing cancers. Nothing suggests cancer here, and allopurinol prevents rather than causes it.",
  },
  'ic_msk-fa0f22eefa': {
    "Indomethacin":
      "==Indomethacin== and other NSAIDs work well for acute gout, but they worsen kidney function. With a creatinine of 3.4, they should be avoided.",
    "High-dose colchicine":
      "==High-dose colchicine== is toxic, and colchicine builds up in kidney failure, causing diarrhea, myopathy and marrow suppression. A joint injection is safer here.",
    "Start allopurinol now to lower the urate level":
      "==Starting allopurinol== during an attack can prolong it, because shifting urate levels mobilize crystals. Urate lowering is started after the flare settles.",
    "Intravenous vancomycin":
      "==IV vancomycin== treats septic arthritis. No organisms were seen and needle-shaped crystals explain the attack, so antibiotics are not needed.",
  },
  'ic_msk-b178d8011a': {
    "Pseudogout":
      "==Pseudogout== shows rhomboid, positively birefringent calcium pyrophosphate crystals. Urate crystals are already found, and the concern is infection, not a second crystal.",
    "Osteoarthritis":
      "==Osteoarthritis== gives noninflammatory fluid with fewer than 2,000 cells. It does not cause a hot joint with 60,000 cells, fever and chills.",
    "Reactive arthritis":
      "==Reactive arthritis== follows a gut or genital infection, often with eye or urinary symptoms. It does not explain fever with chills and a worsening joint.",
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== is chronic, symmetric and polyarticular. Crystals and infection can coexist, so a febrile hot joint with a high count needs culture.",
  },
  'ic_msk-4353d36403': {
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== causes marginal erosions with periarticular osteopenia and rheumatoid nodules that are not chalky. Overhanging-edge erosions with chalky tophi are gout.",
    "Psoriatic arthritis":
      "==Psoriatic arthritis== causes pencil-in-cup erosions at the DIP joints with skin or nail psoriasis. It does not produce chalky nodules.",
    "Erosive osteoarthritis":
      "==Erosive osteoarthritis== causes central gull-wing erosions in the finger joints of middle-aged women. It does not produce chalky tophi.",
    "Calcium pyrophosphate disease":
      "==Calcium pyrophosphate disease== shows chondrocalcinosis and causes pseudogout attacks. It does not cause punched-out erosions with chalky tophi.",
  },
  'ic_msk-cd1929c0fa': {
    "Colchicine alone":
      "==Colchicine alone== prevents flares while urate-lowering therapy starts, but it does not lower urate or shrink tophi. Tophaceous gout needs allopurinol.",
    "Prednisone":
      "==Prednisone== treats acute attacks. It does not lower uric acid, so tophi would keep growing.",
    "Probenecid with aspirin":
      "==Probenecid with aspirin== is a poor combination: aspirin raises uric acid and blunts probenecid. Probenecid is also not first-line, especially with tophi.",
    "Indomethacin":
      "==Indomethacin== treats acute flares. It does not lower uric acid, so it cannot dissolve tophi.",
  },
  'ic_msk-12191964b4': {
    "Anti-double-stranded DNA antibody":
      "==Anti-dsDNA== is highly specific for lupus and tracks nephritis, but it is less sensitive. It is used to confirm lupus after a positive ANA screen.",
    "Anti-cyclic citrullinated peptide":
      "==Anti-CCP== tests for rheumatoid arthritis, which causes erosive symmetric polyarthritis. Malar rash, mouth ulcers and pleurisy with nonerosive arthritis point to lupus.",
    "Rheumatoid factor":
      "==Rheumatoid factor== can be positive in lupus but is not specific or sensitive for it. It is not the screening test.",
    "Anti-histone antibody":
      "==Anti-histone antibodies== point to drug-induced lupus after hydralazine, procainamide or isoniazid. She takes no trigger drug, so screen with ANA.",
  },
  'ic_msk-dc7af26c7e': {
    "Cyclophosphamide":
      "==Cyclophosphamide== is reserved for severe organ-threatening lupus, such as class III-IV nephritis or CNS lupus. Her kidneys and blood counts are normal.",
    "Rituximab":
      "==Rituximab== is used for refractory or severe lupus. It is not the baseline drug that reduces flares in every patient.",
    "Methotrexate":
      "==Methotrexate== can help lupus arthritis or rash as a steroid-sparing drug. Hydroxychloroquine is the drug every lupus patient should take to reduce flares.",
    "Long-term high-dose prednisone":
      "==Long-term high-dose prednisone== causes osteoporosis, diabetes, infection and avascular necrosis. Steroids are used short-term for flares, not as maintenance.",
  },
  'ic_msk-79600a478c': {
    "Anti-dsDNA titer":
      "==Anti-dsDNA titers== rise with disease activity, especially nephritis. They cannot show the class of kidney damage, which decides treatment.",
    "Complement levels":
      "==Complement levels== fall in active lupus. They show activity but not the type or severity of nephritis.",
    "Renal ultrasound":
      "==Renal ultrasound== shows kidney size and excludes obstruction. It cannot tell the class of lupus nephritis.",
    "24-hour urine protein":
      "==24-hour urine protein== measures how much protein is lost. It cannot classify the nephritis or show scarring, so it cannot guide therapy alone.",
  },
  'ic_msk-791a940d96': {
    "High complement levels":
      "==High complement levels== are not seen in a lupus flare. Complement is consumed, so it falls during active disease.",
    "High procalcitonin":
      "==High procalcitonin== points to bacterial infection. Lupus flares usually keep procalcitonin low.",
    "Positive blood cultures":
      "==Positive blood cultures== confirm infection. In a patient on prednisone, infection must always be considered before blaming lupus.",
    "High neutrophil count":
      "==A high neutrophil count== suggests infection or steroid effect. Active lupus usually lowers white cell and lymphocyte counts.",
  },
  'ic_msk-52ec50e8c7': {
    "Anti-double-stranded DNA antibody":
      "==Anti-dsDNA== is a marker of idiopathic lupus and nephritis. It is usually negative in drug-induced lupus, which spares the kidneys.",
    "Anti-Smith antibody":
      "==Anti-Smith== is highly specific for idiopathic SLE. It is rare in drug-induced lupus.",
    "Anticentromere antibody":
      "==Anticentromere antibodies== go with limited systemic sclerosis (CREST). They are not linked to hydralazine.",
    "Anti-Jo-1 antibody":
      "==Anti-Jo-1== goes with inflammatory myositis and interstitial lung disease. It is not linked to drug-induced lupus.",
  },
  'ic_msk-103c804be1': {
    "Elevated liver enzymes":
      "==Raised liver enzymes== are part of HELLP syndrome, a severe form of preeclampsia. They do not point to a lupus flare.",
    "Low platelets":
      "==Low platelets== occur in both HELLP and lupus. They do not separate the two.",
    "Headache and visual changes":
      "==Headache and visual changes== are warning signs of severe preeclampsia. They do not point toward lupus nephritis.",
    "Elevated uric acid with new-onset hypertension":
      "==High uric acid with new hypertension== favors preeclampsia. Lupus nephritis is suggested by an active sediment (red cell casts) and low complement.",
  },
  'ic_msk-c4148ff855': {
    "Factor V Leiden":
      "==Factor V Leiden== causes venous clots through activated protein C resistance. It does not prolong the aPTT.",
    "Hemophilia A":
      "==Hemophilia A== causes bleeding, not clots, and its prolonged aPTT corrects on mixing because it is a factor deficiency.",
    "Von Willebrand disease":
      "==Von Willebrand disease== causes mucosal bleeding. It does not cause clots and recurrent early miscarriage.",
    "Protein C deficiency":
      "==Protein C deficiency== causes venous clots and warfarin skin necrosis. It does not prolong the aPTT or fail to correct on mixing.",
  },
  'ic_msk-428a141fa7': {
    "Continue warfarin":
      "==Warfarin== crosses the placenta and causes embryopathy (nasal and bone defects) in early pregnancy. It must be switched to heparin.",
    "Aspirin alone":
      "==Aspirin alone== is used for obstetric APS without prior clots. With a prior DVT she needs heparin as well.",
    "No anticoagulation until the third trimester":
      "==No anticoagulation until the third trimester== leaves her exposed to clots and pregnancy loss throughout pregnancy.",
    "Rivaroxaban":
      "==Rivaroxaban== and other DOACs are not used in pregnancy and are less effective than warfarin in high-risk APS.",
  },
  'ic_msk-50571ee654': {
    "Anti-Scl-70":
      "==Anti-Scl-70== goes with diffuse systemic sclerosis and lung fibrosis. Puffy hands with arthritis, myositis and Raynaud fit mixed connective tissue disease.",
    "Anti-Jo-1":
      "==Anti-Jo-1== goes with antisynthetase syndrome: myositis, lung disease and mechanic's hands. It does not explain the mixed lupus-scleroderma-myositis picture.",
    "Anti-Smith":
      "==Anti-Smith== is specific for SLE. Her overlap of Raynaud, puffy hands and myositis points to anti-U1 RNP.",
    "Anticentromere":
      "==Anticentromere antibodies== go with limited systemic sclerosis (CREST). They do not explain myositis and arthritis.",
  },
  'ic_msk-b45f429b77': {
    "Anti-dsDNA":
      "==Anti-dsDNA== is specific for SLE and nephritis. It is not the test for dry eyes and mouth with parotid swelling.",
    "Anticentromere antibody":
      "==Anticentromere antibodies== go with limited systemic sclerosis. They are not the marker of Sjogren syndrome.",
    "Rheumatoid factor":
      "==Rheumatoid factor== is often positive in Sjogren syndrome but is not specific. Anti-Ro and anti-La are the first test.",
    "Serum IgG4 with lymphoplasmacytic infiltrate":
      "==Serum IgG4== is tested when IgG4-related disease is suspected (firm glands, pancreatitis). Dry eyes and mouth with caries point first to Sjogren syndrome.",
  },
  'ic_msk-b9628759cc': {
    "Parotid abscess":
      "==A parotid abscess== is acute and painful with fever and pus. It does not cause slow painless enlargement over months.",
    "Pleomorphic adenoma":
      "==Pleomorphic adenoma== is a slow, benign parotid tumor. It does not explain weight loss in a patient with Sjogren, who has a much higher lymphoma risk.",
    "Sarcoidosis":
      "==Sarcoidosis== can enlarge the parotids, often with lung and eye disease. It is not a complication of Sjogren syndrome.",
    "Mumps":
      "==Mumps== causes acute, painful, often bilateral parotitis with fever. It does not cause a firm mass growing over 3 months.",
  },
  'ic_msk-7503422473': {
    "Primary Sjogren syndrome":
      "==Primary Sjogren syndrome== usually has anti-Ro or anti-La and clearly reduced tear flow. Her tests are normal and the Schirmer test near normal.",
    "Secondary Sjogren syndrome":
      "==Secondary Sjogren syndrome== occurs with another connective tissue disease such as RA or lupus. She has none.",
    "Sarcoidosis":
      "==Sarcoidosis== can cause dry eyes and gland swelling, but with lung, skin or eye inflammation. None is described.",
    "IgG4-related disease":
      "==IgG4-related disease== causes firm swelling of the glands with high IgG4. She has only mild dryness without swelling.",
  },
  'ic_msk-88d61a35bb': {
    "Intravenous labetalol to lower pressure quickly":
      "==IV labetalol== lowers blood pressure but does not block the renin surge driving scleroderma renal crisis. An ACE inhibitor such as captopril is the key drug.",
    "High-dose prednisone":
      "==High-dose prednisone== is a known trigger of scleroderma renal crisis. It would make things worse.",
    "Plasma exchange":
      "==Plasma exchange== treats TTP. Schistocytes with severe hypertension in diffuse systemic sclerosis is renal crisis, which responds to ACE inhibitors.",
    "Hydralazine":
      "==Hydralazine== is a direct vasodilator. It does not block the renin-angiotensin system that drives renal crisis.",
  },
  'ic_msk-163c93b21b': {
    "Scleroderma renal crisis":
      "==Scleroderma renal crisis== used to be the main killer, but ACE inhibitors now control it. Lung disease is now the leading cause of death.",
    "Heart failure from diffuse myocardial fibrosis and arrhythmia":
      "==Heart involvement== (fibrosis, arrhythmia, heart failure) occurs, but it causes fewer deaths than interstitial lung disease and pulmonary hypertension.",
    "Esophageal perforation":
      "==Esophageal perforation== is rare in systemic sclerosis. Esophageal disease mainly causes reflux, strictures and Barrett esophagus.",
    "Malignancy":
      "==Malignancy== (lung, esophagus) is more common in scleroderma but is not the leading cause of death.",
  },
  'ic_msk-cdcf886558': {
    "MRI of the temporomandibular joint before any treatment":
      "==MRI of the TMJ== is reserved for locking, failed conservative care or suspected internal derangement. Temporomandibular disorder is a clinical diagnosis treated conservatively first.",
    "Surgical joint replacement":
      "==Joint replacement== is a last resort for end-stage joint destruction. Muscle overuse from clenching and grinding responds to a soft diet, NSAIDs and a night splint.",
    "Oral antibiotics":
      "==Oral antibiotics== treat infection, such as a dental abscess or septic arthritis with fever and swelling. None is present.",
    "Carbamazepine":
      "==Carbamazepine== treats trigeminal neuralgia: brief, electric-shock facial pain set off by light touch. Her dull chewing pain with clicking and worn teeth is a TMJ disorder.",
  },
  'ic_msk-ee85239586': {
    "Permanent weakness of the arm in most infants despite therapy":
      "==Permanent weakness== is uncommon. Most upper trunk (Erb) palsies recover fully within a few months.",
    "Urgent nerve grafting in the first week":
      "==Nerve grafting== is considered only if there is little recovery after about 3-6 months. It is never needed in the first week.",
    "Recovery only with lifelong splinting":
      "==Lifelong splinting== is not needed. Gentle range-of-motion exercises prevent contractures while the nerve recovers.",
    "Progression to the other arm":
      "==Spread to the other arm== does not happen. A birth brachial plexus injury is a stretch injury to one plexus.",
  },
  'ic_msk-de90c26575': {
    "X-ray of the elbow":
      "==An elbow x-ray== is needed if there is swelling, bruising, point tenderness or a fall. With a classic pull history and a normal exam, reduce first.",
    "Cast the arm":
      "==Casting== is for fractures. A subluxed radial head is fixed by a quick reduction, and the child uses the arm within minutes.",
    "Orthopedic referral for open surgical reduction":
      "==Open reduction== is almost never needed. Nursemaid elbow reduces by hand with hyperpronation or supination-flexion.",
    "Sling for 2 weeks":
      "==A sling for 2 weeks== leaves the radial head subluxed and the child in pain. It should be reduced.",
  },
  'ic_msk-0f509526b8': {
    "Carpal tunnel release surgery":
      "==Carpal tunnel release== is for symptoms that persist despite conservative care, or for weakness and thenar wasting. Pregnancy-related symptoms often resolve after delivery.",
    "Oral prednisone":
      "==Oral prednisone== is not first-line for carpal tunnel syndrome and is best avoided in pregnancy. A local injection is the steroid option if splinting fails.",
    "Gabapentin":
      "==Gabapentin== is used for neuropathic pain syndromes. It is not first-line for median nerve compression.",
    "Nerve conduction studies before any treatment":
      "==Nerve conduction studies== are for unclear cases or before surgery. Typical night symptoms with a positive Tinel sign can be treated with a splint first.",
  },
  'ic_msk-fd8e3db1a6': {
    "MRI of the cervical spine":
      "==Cervical spine MRI== is for suspected C6-C7 radiculopathy with neck pain and reflex changes. His symptoms are typical of median nerve compression at the wrist.",
    "Repeat steroid injection":
      "==A repeat steroid injection== may help mild disease, but thenar wasting means axonal loss. He needs surgery, confirmed by nerve studies first.",
    "X-ray of the wrist":
      "==A wrist x-ray== shows bones and cannot confirm median nerve compression. It is not the step before surgery.",
    "Ultrasound of the forearm":
      "==Forearm ultrasound== can show a swollen median nerve, but it does not replace nerve conduction studies before surgery.",
  },
  'ic_msk-8229fd21a9': {
    "Mucopolysaccharide deposition":
      "==Mucopolysaccharide deposition== causes carpal tunnel syndrome in hypothyroidism. Long-term dialysis causes it through beta-2 microglobulin amyloid.",
    "Tendon and soft tissue enlargement from growth hormone":
      "==Growth hormone excess== enlarges soft tissue and causes carpal tunnel syndrome in acromegaly. He has no features of acromegaly.",
    "Compression from gouty tophi":
      "==Gouty tophi== are a rare cause of carpal tunnel compression. The classic dialysis mechanism is beta-2 microglobulin amyloid, which dialysis does not clear.",
    "Synovial pannus":
      "==Synovial pannus== causes carpal tunnel syndrome in rheumatoid arthritis. He has no inflammatory arthritis.",
  },
  'ic_msk-d664a4892b': {
    "Rotator cuff tear":
      "==A rotator cuff tear== causes weakness and a positive drop arm test. His strength is normal, so this is impingement.",
    "Adhesive capsulitis":
      "==Adhesive capsulitis== reduces both active and passive motion. His range of motion is normal.",
    "Acromioclavicular joint sprain":
      "==An AC joint sprain== causes pain at the top of the shoulder, worse with cross-body adduction. His pain is below the acromion with overhead work.",
    "Glenohumeral osteoarthritis":
      "==Glenohumeral osteoarthritis== causes stiffness, crepitus and loss of motion in older people. His motion is normal.",
  },
  'ic_msk-04f743e563': {
    "Rotator cuff":
      "==A rotator cuff injury== causes pain and weakness on lifting the arm. Pain at the top of the shoulder worse with cross-body adduction is the AC joint.",
    "Biceps tendon":
      "==Biceps tendon problems== cause pain at the front of the shoulder over the bicipital groove. A fall onto the point of the shoulder injures the AC joint.",
    "Glenoid labrum":
      "==A labral tear== causes deep pain with clicking, catching or instability, often after dislocation or throwing. Its pain is not at the top of the shoulder.",
    "Axillary nerve":
      "==Axillary nerve injury== causes deltoid weakness and numbness over the lateral upper arm. It is not a cause of point tenderness at the AC joint.",
  },
  'ic_msk-797b1545ab': {
    "Rotator cuff tear":
      "==A rotator cuff tear== causes weakness lifting the arm and a drop arm. It does not cause a bulge with elbow flexion.",
    "Distal triceps rupture":
      "==A distal triceps rupture== causes weak elbow extension and a gap at the back of the arm. A low bulge on flexion is the Popeye sign of a biceps rupture.",
    "Anterior shoulder dislocation":
      "==Anterior shoulder dislocation== causes a squared-off shoulder and severe pain. It does not cause a muscle bulge in the arm.",
    "Humeral shaft fracture with radial nerve injury":
      "==A humeral shaft fracture== causes deformity and, with radial nerve injury, wrist drop. It does not cause a muscle bulge on flexion.",
  },
  'ic_msk-9f94e8933d': {
    "Rotator cuff tear":
      "==A rotator cuff tear== reduces active motion, but the examiner can still move the arm passively. Loss of both active and passive motion is adhesive capsulitis.",
    "Rotator cuff tendinopathy":
      "==Rotator cuff tendinopathy== causes pain with overhead movement, but passive motion is normal.",
    "Subacromial bursitis":
      "==Subacromial bursitis== causes painful movement, but passive range is preserved. It does not cause global stiffness.",
    "Cervical radiculopathy":
      "==Cervical radiculopathy== causes neck pain and dermatomal arm symptoms. It does not cause a stiff shoulder joint.",
  },
  'ic_msk-3e6888bc8b': {
    "Permanent loss of motion in most cases":
      "==Permanent loss of motion== is unusual. Most patients regain most movement as the thawing phase passes.",
    "Rapid recovery within 2 weeks":
      "==Rapid recovery within 2 weeks== does not happen. Frozen shoulder moves through freezing, frozen and thawing phases over months to years.",
    "Progression to the other shoulder in most cases":
      "==Spread to the other shoulder== occurs in a minority of patients. It is not expected in most.",
    "Recurrence of severe pain":
      "==Return of severe pain== is not typical. Pain usually settles as the stiff phase goes on.",
  },
  'ic_msk-0f49e8526f': {
    "Rotator cuff tendinopathy":
      "==Rotator cuff tendinopathy== causes pain on lifting the arm, but strength is kept and the drop arm test is negative.",
    "Adhesive capsulitis":
      "==Adhesive capsulitis== reduces passive motion and develops slowly, often in diabetes. It is not an acute weakness after a fall.",
    "Biceps tendinopathy":
      "==Biceps tendinopathy== causes pain at the front of the shoulder over the bicipital groove. It does not cause a drop arm.",
    "Acromioclavicular sprain":
      "==An AC sprain== causes pain at the top of the shoulder with cross-body movement. It does not cause loss of active abduction.",
  },
  'ic_msk-3ae5802da6': {
    "Rotator cuff":
      "==A rotator cuff tear== can weaken abduction after dislocation in older patients. It does not cause numbness over the lateral arm.",
    "Suprascapular nerve":
      "==Suprascapular nerve injury== weakens abduction and external rotation (supraspinatus and infraspinatus), but it has no skin area. A numb patch over the deltoid means the axillary nerve.",
    "Musculocutaneous nerve":
      "==Musculocutaneous nerve injury== weakens elbow flexion and numbs the lateral forearm. It is rarely injured in dislocation.",
    "Radial nerve":
      "==Radial nerve injury== causes wrist drop and numbness over the back of the hand. It is linked to humeral shaft fractures.",
  },
  'ic_msk-ffcc7f4bd1': {
    "Open surgical reduction":
      "==Open reduction== is kept for failed closed reduction, fracture-dislocations or soft tissue blocking reduction. A simple dislocation is reduced closed.",
    "Sling only":
      "==A sling alone== leaves the shoulder dislocated, risking nerve and vessel injury. A sling is used after reduction.",
    "MRI before any treatment":
      "==An MRI== can look for labral or cuff injury later. Reduction should not wait for it.",
    "Shoulder arthroplasty":
      "==Shoulder arthroplasty== is for arthritis or complex fractures in older adults. It is not a treatment for a simple dislocation.",
  },
  'ic_msk-41211a94f9': {
    "Anterior shoulder dislocation":
      "==Anterior dislocation== is the most common type: the arm is held abducted and externally rotated with a bulge at the front. After a seizure, posterior dislocation holds the arm adducted and internally rotated.",
    "Proximal humerus fracture":
      "==A proximal humerus fracture== causes pain, swelling and bruising. It does not cause a fixed internally rotated arm with a flat anterior shoulder.",
    "Acromioclavicular separation":
      "==An AC separation== causes a visible step at the top of the shoulder after a fall onto the point of the shoulder.",
    "Rotator cuff tear":
      "==A rotator cuff tear== causes weakness with otherwise movable joint. It does not lock the arm in internal rotation.",
  },
  'ic_msk-23b0a8ace8': {
    "Axillary nerve compressed in the quadrilateral space":
      "==Quadrilateral space compression== affects the axillary nerve, weakening the deltoid and teres minor. It does not waste supraspinatus and infraspinatus.",
    "Long thoracic nerve":
      "==Long thoracic nerve injury== paralyzes serratus anterior, causing scapular winging. It does not weaken abduction and external rotation this way.",
    "C5 nerve root":
      "==C5 radiculopathy== also weakens the deltoid and biceps and causes neck pain and a dermatomal sensory change. Isolated wasting of both spinati points to the suprascapular nerve.",
    "Dorsal scapular nerve":
      "==Dorsal scapular nerve injury== weakens the rhomboids and levator scapulae. It does not cause supraspinatus and infraspinatus wasting.",
  },
  'ic_msk-3d41b189a3': {
    "Carpal tunnel release":
      "==Carpal tunnel release== treats median nerve compression with numbness in the first three fingers. Radial wrist pain with a positive Finkelstein test is de Quervain.",
    "Wrist X-ray and a short arm cast for 6 weeks":
      "==A 6-week cast== is for fractures such as the scaphoid. De Quervain is a clinical diagnosis treated with a thumb spica splint.",
    "Surgical release first":
      "==Surgical release== of the first dorsal compartment is for cases that fail splinting and a steroid injection.",
    "Oral antibiotics":
      "==Oral antibiotics== treat infection with redness, warmth and fever. Overuse tendinopathy is not infectious.",
  },
  'ic_msk-6aaf689760': {
    "Surgical release of the common extensor origin":
      "==Surgical release== of the extensor origin is a last resort after 6-12 months of failed conservative care.",
    "Long-term NSAIDs":
      "==Long-term NSAIDs== carry GI and kidney risks and do not fix the tendinopathy. Short courses are used with rest and bracing.",
    "Elbow X-ray and cast":
      "==An x-ray and cast== are not needed. Lateral epicondylitis is a clinical diagnosis, and immobilization causes stiffness.",
    "Oral antibiotics":
      "==Oral antibiotics== have no role. This is overuse tendinopathy of the wrist extensor origin, not infection.",
  },
  'ic_msk-4fdc171cbb': {
    "Trigger finger":
      "==Trigger finger== is stenosing tenosynovitis: the finger catches or locks in flexion, with a tender nodule over the A1 pulley. It does not form palmar cords pulling the fourth and fifth fingers.",
    "Ganglion cyst":
      "==A ganglion cyst== is a smooth, mobile cyst, usually on the back of the wrist. It does not cause a fixed finger contracture.",
    "Ulnar nerve palsy":
      "==Ulnar nerve palsy== causes clawing with numbness and wasting of the intrinsic muscles. It has no palpable cords in the palm.",
    "Flexor tendon rupture":
      "==Flexor tendon rupture== causes sudden loss of active flexion. It is not a slow contracture with nodules.",
  },
  'ic_msk-b0b72b81f6': {
    "Urgent surgical reattachment":
      "==Urgent surgical reattachment== is considered for young athletes or manual workers. Older, less active patients function well with conservative care.",
    "Long arm cast for 6 weeks":
      "==A long arm cast== is not needed for a long-head biceps rupture. The short head still flexes the elbow.",
    "Steroid injection into the bicipital groove":
      "==A steroid injection== can ease biceps tendinopathy, but it does not repair a ruptured tendon and may weaken tissue.",
    "MRI and then arthroscopy":
      "==MRI and arthroscopy== are not needed when the Popeye deformity makes the diagnosis clear and treatment is conservative.",
  },
  'ic_msk-f9ac4a3451': {
    "Radial nerve":
      "==The radial nerve== is at risk in humeral shaft fractures, causing wrist drop. Anterior shoulder dislocation stretches the axillary nerve.",
    "Long thoracic nerve":
      "==The long thoracic nerve== is injured by axillary surgery or carrying heavy loads, causing scapular winging. It is not typical of dislocation.",
    "Musculocutaneous nerve":
      "==The musculocutaneous nerve== is rarely injured in dislocation. Check deltoid strength and lateral arm sensation for the axillary nerve.",
    "Suprascapular nerve":
      "==The suprascapular nerve== is compressed at the scapular notch in overhead athletes. It is not the main nerve at risk in anterior dislocation.",
  },
  'ic_msk-121e1add48': {
    "Flexor carpi radialis and palmaris longus":
      "==Flexor carpi radialis and palmaris longus== are wrist flexors on the volar side. The Finkelstein test stresses the first dorsal compartment.",
    "Extensor carpi radialis longus and brevis":
      "==ECRL and ECRB== run in the second dorsal compartment and are involved in intersection syndrome, which hurts higher up the forearm.",
    "Extensor pollicis longus and extensor indicis":
      "==Extensor pollicis longus and extensor indicis== run in the third and fourth compartments. De Quervain involves the first compartment.",
    "Flexor pollicis longus and flexor digitorum profundus":
      "==FPL and FDP== are flexor tendons. Stenosing tenosynovitis of the flexors is trigger finger, not de Quervain.",
  },
  'ic_msk-9912a2583e': {
    "Stenosing tenosynovitis of a flexor tendon":
      "==Stenosing tenosynovitis== of a flexor tendon is trigger finger. It locks the finger without palmar cords.",
    "Compression of the ulnar nerve at the wrist":
      "==Ulnar nerve compression== at Guyon canal causes numbness and intrinsic weakness. It does not cause palpable cords and a fixed flexion contracture.",
    "Mucinous degeneration of a joint capsule":
      "==Mucinous degeneration of a capsule== describes a ganglion cyst. It does not cause a finger contracture.",
    "Rheumatoid nodules along the tendons":
      "==Rheumatoid nodules== occur over pressure points in seropositive rheumatoid arthritis. They do not cause palmar fascial contracture.",
  },
  'ic_msk-7cfde1c5b2': {
    "Greater trochanteric pain syndrome":
      "==Greater trochanteric pain syndrome== causes lateral hip pain with point tenderness over the trochanter, worse lying on that side. Groin pain on internal rotation comes from the hip joint itself.",
    "Meralgia paresthetica":
      "==Meralgia paresthetica== causes burning numbness of the outer thigh from lateral femoral cutaneous nerve compression. It does not cause groin pain with hip movement.",
    "Lumbar spinal stenosis":
      "==Lumbar spinal stenosis== causes buttock and leg pain on walking that eases with sitting or bending forward. It does not cause pain on passive hip rotation.",
    "Inguinal hernia":
      "==An inguinal hernia== causes a groin bulge that grows with coughing. It does not cause pain on internal rotation of the hip.",
  },
  'ic_msk-347225f73c': {
    "Femoral nerve":
      "==Femoral nerve injury== weakens knee extension and hip flexion and reduces the knee reflex. Her strength and reflexes are normal, so this is a pure sensory nerve.",
    "Obturator nerve":
      "==Obturator nerve injury== causes medial thigh numbness and weak hip adduction, often after pelvic surgery or delivery. Her symptoms are on the outer thigh.",
    "L4 nerve root":
      "==L4 radiculopathy== causes back pain, knee extension weakness and a reduced knee reflex. Her motor exam and reflexes are normal.",
    "Common peroneal nerve at the fibular head":
      "==Common peroneal nerve compression== at the fibular head causes foot drop and numbness of the lateral leg and dorsum of the foot. It does not affect the thigh.",
  },
  'ic_msk-2a3aa6e23b': {
    "Hip osteoarthritis":
      "==Hip osteoarthritis== causes groin pain worse with walking and reduced, painful internal rotation. Lateral pain with point tenderness over the trochanter is trochanteric pain syndrome.",
    "Meralgia paresthetica":
      "==Meralgia paresthetica== causes burning and numbness of the outer thigh without point tenderness over the trochanter.",
    "Avascular necrosis of the femoral head":
      "==Avascular necrosis of the femoral head== causes groin pain, usually with steroid or alcohol use or sickle cell disease. Pain lying on the side with trochanteric tenderness is bursitis.",
    "Sacroiliitis":
      "==Sacroiliitis== causes buttock and low back pain with inflammatory features. It does not cause point tenderness over the greater trochanter.",
  },
  'ic_msk-23123f810f': {
    "Lateral collateral ligament":
      "==The LCL== resists varus stress, which opens the outside of the knee. A blow to the outside of the knee causes valgus stress on the MCL.",
    "Anterior cruciate ligament":
      "==The ACL== is tested with the Lachman or anterior drawer test. It is torn by pivoting, not by isolated valgus opening.",
    "Posterior cruciate ligament":
      "==The PCL== is tested with the posterior drawer test and is torn by a blow to the front of the shin with the knee bent.",
    "Lateral meniscus":
      "==A meniscal tear== causes catching, locking and joint-line tenderness. It does not make the joint open on valgus stress.",
  },
  'ic_msk-c2fbaf8a46': {
    "Patellar tendinopathy":
      "==Patellar tendinopathy== (jumper's knee) causes pain at the lower pole of the patella in adults. A swollen, tender tibial tubercle in a growing child is Osgood-Schlatter disease.",
    "Patellofemoral pain syndrome":
      "==Patellofemoral pain syndrome== causes aching around or behind the kneecap with stairs and squatting. There is no swollen bump below the kneecap.",
    "Osteosarcoma":
      "==Osteosarcoma== causes night pain and a growing mass around the knee in adolescents. Pain that settles with rest at the tibial tubercle during a growth spurt is apophysitis.",
    "Prepatellar bursitis":
      "==Prepatellar bursitis== is a boggy swelling in front of the kneecap from kneeling. It is not at the tibial tubercle.",
  },
  'ic_msk-5080ed3c4d': {
    "Pes anserine bursitis":
      "==Pes anserine bursitis== causes pain on the medial side, just below the knee joint. Lateral pain over the femoral epicondyle in a runner is iliotibial band syndrome.",
    "Lateral meniscus tear":
      "==A lateral meniscus tear== causes catching, locking and joint-line tenderness after a twist. Tenderness over the lateral epicondyle with knee motion is ITB friction.",
    "Patellar tendinopathy":
      "==Patellar tendinopathy== causes pain at the lower pole of the patella with jumping. It is anterior, not lateral.",
    "Prepatellar bursitis":
      "==Prepatellar bursitis== causes a boggy swelling in front of the kneecap. It does not cause lateral pain with running.",
  },
  'ic_msk-7cdc27cb7d': {
    "Popliteal cyst, prone to rupture":
      "==A popliteal (Baker) cyst== sits behind the knee and can rupture into the calf. A swelling in front of the kneecap in someone who kneels is prepatellar bursitis.",
    "Pes anserine bursitis, prone to rupture":
      "==Pes anserine bursitis== causes pain medially below the knee and does not rupture. It is not a swelling in front of the kneecap.",
    "Patellar tendinopathy, prone to tendon rupture":
      "==Patellar tendinopathy== is tendon pain below the patella with jumping, not a boggy swelling. Its risk is rupture only with severe degeneration.",
    "Osgood-Schlatter disease, prone to avulsion":
      "==Osgood-Schlatter disease== affects the tibial tubercle in adolescents. It is not a kneeling bursitis in a 45-year-old.",
  },
  'ic_msk-bbf678a964': {
    "Knee MRI":
      "==Knee MRI== will be needed to assess the ligaments, but it can wait. A popliteal artery injury threatens the limb now.",
    "Splint and discharge with orthopedic follow-up in a week":
      "==Splint and discharge== is dangerous: the popliteal artery is injured in many knee dislocations, and weak pulses demand vascular assessment.",
    "Arthroscopy":
      "==Arthroscopy== treats ligament and meniscal injuries. It does not assess the popliteal artery.",
    "Start anticoagulation":
      "==Anticoagulation== is not the first step. A suspected arterial injury needs an ABI and CT angiography or surgical exploration.",
  },
  'ic_msk-8b937670a2': {
    "Knee immobilization for 6 weeks":
      "==Knee immobilization== is used for partial tears with intact extension. A complete rupture with a high-riding patella does not heal well without surgery.",
    "Physical therapy only":
      "==Physical therapy only== cannot restore a torn extensor mechanism. He cannot extend the knee against gravity.",
    "Intra-articular steroid injection":
      "==A steroid injection== would weaken tendons further. Steroids, like fluoroquinolones and kidney failure, are rupture risk factors.",
    "Aspiration of the knee":
      "==Aspiration of the knee== relieves a tense effusion but does not repair the tendon.",
  },
  'ic_msk-088080e398': {
    "Lateral patellofemoral ligament":
      "==The lateral patellofemoral ligament== is not the main restraint against lateral displacement. The medial patellofemoral ligament tears when the kneecap dislocates laterally.",
    "Anterior cruciate ligament":
      "==ACL tears== follow pivoting injuries with a rapid hemarthrosis and instability. They do not explain a kneecap that shifted to the outside.",
    "Medial collateral ligament":
      "==The MCL== is injured by a valgus blow to the outer knee. Patellar dislocation tears the medial patellofemoral ligament instead.",
    "Patellar tendon":
      "==Patellar tendon rupture== causes a high-riding patella and loss of active knee extension. It does not cause the kneecap to shift sideways.",
  },
  'ic_msk-b13aaa81e5': {
    "Meniscal tear":
      "==Meniscal tears== cause catching and locking, with swelling that builds slowly over a day. Rapid swelling within an hour with blood means an ACL tear.",
    "Medial collateral ligament sprain":
      "==An MCL sprain== follows a valgus blow and causes medial pain. Being extra-articular, it rarely causes a large hemarthrosis.",
    "Patellar tendinopathy":
      "==Patellar tendinopathy== is an overuse problem with anterior knee pain. It is not an acute pop with hemarthrosis.",
    "Posterior cruciate ligament tear":
      "==PCL tears== follow a blow to the front of the shin with the knee bent (dashboard injury). A noncontact pivot with a pop is an ACL tear.",
  },
  'ic_msk-c4a790d3f5': {
    "Anterior cruciate ligament":
      "==The ACL== is torn by pivoting on a planted foot or hyperextension. A blow pushing the tibia backward tears the PCL.",
    "Medial collateral ligament":
      "==The MCL== is injured by a valgus blow to the outer knee. A dashboard injury drives the tibia straight backward.",
    "Lateral collateral ligament":
      "==The LCL== is injured by a varus blow to the inner knee. It is not the typical dashboard injury.",
    "Patellar tendon":
      "==The patellar tendon== tears with forceful quadriceps contraction against a bent knee. It is not torn by the tibia being pushed back.",
  },
  'ic_msk-5ff669e725': {
    "Arthroscopy":
      "==Arthroscopy== is for mechanical symptoms such as locking or a loose body. With a normal exam and x-rays, patellofemoral pain is treated with exercise.",
    "Long leg cast":
      "==A long leg cast== causes stiffness and quadriceps wasting, making patellofemoral pain worse.",
    "Steroid injection into the knee and 2 weeks of rest":
      "==A steroid injection== has no role in patellofemoral pain. The problem is muscle imbalance and overload, not inflammation in the joint.",
    "MRI of the knee":
      "==MRI of the knee== is not needed for a typical clinical diagnosis with normal x-rays. It is used if symptoms persist or suggest another lesion.",
  },
  'ic_msk-8cbbcb8ead': {
    "Deep vein thrombosis of the calf veins":
      "==Calf DVT== also causes calf pain and swelling, which is why Doppler is done. The Doppler shows no clot, and the crescent bruise below the malleolus points to a ruptured cyst.",
    "Achilles tendon rupture":
      "==Achilles rupture== causes a palpable gap above the heel and a positive Thompson test. Her tenderness is over the medial gastrocnemius with knee osteoarthritis.",
    "Gastrocnemius tear":
      "==A gastrocnemius tear== (tennis leg) can look similar, but the crescent sign and her knee osteoarthritis point to a ruptured Baker cyst.",
    "Cellulitis":
      "==Cellulitis== causes warm, red, spreading skin, often with fever. It does not start with sudden pain while walking.",
  },
  'ic_msk-0b0a9c2d3c': {
    "Lachman test":
      "==The Lachman test== checks the ACL by pulling the tibia forward with the knee slightly bent. Catching, locking and joint-line tenderness point to the meniscus.",
    "Valgus stress test":
      "==The valgus stress test== checks the MCL. It does not reproduce meniscal catching.",
    "Posterior drawer test":
      "==The posterior drawer test== checks the PCL. It does not test the meniscus.",
    "Thompson test":
      "==The Thompson test== checks the Achilles tendon by squeezing the calf. It has no role in the knee.",
  },
  'ic_msk-d89a2ea2e5': {
    "Surgical excision first":
      "==Surgical excision== of the neuroma is for cases that fail shoe changes, pads and injections.",
    "Short leg cast":
      "==A short leg cast== is not used for Morton neuroma. Wider shoes and a metatarsal pad take pressure off the nerve.",
    "Oral antibiotics":
      "==Oral antibiotics== have no role; there is no infection. This is a compressive neuropathy of the interdigital nerve.",
    "Steroid injection into the ankle joint":
      "==An ankle joint injection== targets the wrong place. If an injection is used, it goes between the third and fourth metatarsal heads.",
  },
  'ic_msk-bd4e33af75': {
    "Interdigital nerve between the toes":
      "==Interdigital nerve compression== is Morton neuroma, with burning between the third and fourth toes. A Tinel sign behind the medial malleolus points to the tibial nerve.",
    "Deep peroneal nerve":
      "==The deep peroneal nerve== supplies sensation to the first web space on top of the foot. It does not cause sole symptoms.",
    "Sural nerve":
      "==The sural nerve== supplies the outer edge of the foot. It does not explain burning across the sole.",
    "Plantar fascia":
      "==The plantar fascia== is a fibrous band, not a nerve. Plantar fasciitis causes heel pain with first steps, not tingling with tapping.",
  },
  'ic_msk-acbb982c04': {
    "Plantar fasciitis":
      "==Plantar fasciitis== causes heel pain with the first steps of the day. It does not cause point tenderness over a metatarsal shaft.",
    "Morton neuroma":
      "==Morton neuroma== causes burning between the third and fourth toes with a click on squeezing. It does not cause bony tenderness over the second metatarsal.",
    "Achilles tendinopathy":
      "==Achilles tendinopathy== causes pain above the heel. A female athlete with low energy and a training jump with metatarsal pain has a stress fracture.",
    "Tarsal tunnel syndrome":
      "==Tarsal tunnel syndrome== causes burning on the sole from tibial nerve compression. It does not cause focal bony tenderness.",
  },
  'ic_msk-285ccc0aa6': {
    "Ankle X-ray":
      "==An ankle x-ray== is needed only if she cannot bear weight for 4 steps or has bony tenderness at the posterior edge or tip of a malleolus. She has neither.",
    "Ankle MRI":
      "==Ankle MRI== is for persistent pain or suspected occult injury after weeks. It is not needed for a simple sprain.",
    "Below-knee cast and crutches for 4 weeks":
      "==Casting for 4 weeks== slows recovery from a sprain. Early movement with a brace gives better results.",
    "Orthopedic referral":
      "==Orthopedic referral== is for fractures or unstable joints. A simple lateral ankle sprain is managed in primary care.",
  },
  'ic_msk-b2dbe97e3a': {
    "Surgical release":
      "==Surgical release== is kept for pain lasting 6-12 months despite conservative care.",
    "Foot X-ray to look for a heel spur before treating":
      "==A foot x-ray for a heel spur== does not change treatment. Spurs are common in people without pain.",
    "Short leg cast for 6 weeks":
      "==A short leg cast== is not first-line. Stretching, heel pads and activity change come first.",
    "Oral prednisone":
      "==Oral prednisone== has no role in plantar fasciitis, which is a degenerative problem of the fascia.",
  },
  'ic_msk-5179854de4': {
    "Gastrocnemius strain":
      "==A gastrocnemius strain== causes calf pain, but the calf squeeze still points the foot. A positive Thompson test means the Achilles is torn.",
    "Ankle sprain":
      "==An ankle sprain== injures the lateral ligaments with swelling over the outer ankle. The Thompson test is normal.",
    "Calcaneal stress fracture":
      "==A calcaneal stress fracture== causes heel pain on squeezing the heel from both sides. It does not cause a pop with loss of plantar flexion on calf squeeze.",
    "Plantar fascia rupture":
      "==Plantar fascia rupture== causes sudden pain on the sole of the foot. It does not affect the calf squeeze test.",
  },
  'ic_msk-8a819110fa': {
    "Steroid injection into the tendon":
      "==A steroid injection into the tendon== raises the risk of rupture. It is avoided in Achilles tendinopathy.",
    "Surgical debridement":
      "==Surgical debridement== is for cases that fail several months of exercise therapy.",
    "Long-term immobilization":
      "==Long-term immobilization== weakens the tendon and calf. Loading the tendon with exercise helps it heal.",
    "Fluoroquinolone antibiotics":
      "==Fluoroquinolones== can cause tendinopathy and rupture. They are a risk factor, not a treatment.",
  },
  'ic_msk-fe62426ac0': {
    "Achilles tendon rupture":
      "==Achilles rupture== is an acute event in adults with a pop and a palpable gap. Bilateral heel pain after games in a growing child is apophysitis.",
    "Plantar fasciitis":
      "==Plantar fasciitis== causes pain on the sole at the heel with first steps, mostly in adults. Pain on squeezing the heel from both sides is Sever disease.",
    "Calcaneal osteomyelitis":
      "==Calcaneal osteomyelitis== causes fever and constant pain, often after a puncture wound. It would not affect both heels after games.",
    "Osgood-Schlatter disease":
      "==Osgood-Schlatter disease== is the same kind of traction apophysitis but at the tibial tubercle below the knee.",
  },
  'ic_msk-09304fc9cf': {
    "Surgical excision of the bony fragment":
      "==Surgical excision== of the ossicle is rarely needed and only for persistent pain after growth has finished.",
    "Long leg cast for 6 weeks":
      "==A long leg cast== is not needed. Osgood-Schlatter is a traction apophysitis that settles with activity change.",
    "Biopsy to exclude osteosarcoma":
      "==A biopsy== is for a destructive lesion with night pain. A fragmented tubercle in a jumping teenager is typical of Osgood-Schlatter, not a tumor.",
    "IV antibiotics for osteomyelitis":
      "==IV antibiotics== treat osteomyelitis with fever and systemic illness. He is well, with activity-related pain.",
  },
  'ic_msk-f249dd65f0': {
    "Superficial thrombophlebitis":
      "==Superficial thrombophlebitis== causes a tender, red cord along a vein. It does not cause sudden calf pain with bruising tracking below the ankle.",
    "Achilles tendon rupture":
      "==Achilles rupture== causes a gap above the heel and loss of plantar flexion. Her pain began in the calf with knee osteoarthritis.",
    "Gastrocnemius muscle tear":
      "==A gastrocnemius tear== can look similar, but bruising tracking to the ankle in a woman with knee osteoarthritis points to a ruptured Baker cyst.",
    "Cellulitis of the lower leg":
      "==Cellulitis== causes warm, red, spreading skin with fever. It does not begin with sudden pain while walking or cause a crescent bruise.",
  },
  'ic_msk-8cf9e90a7f': {
    "Moyamoya disease":
      "==Moyamoya disease== is more common in Down syndrome, but it causes strokes, TIAs and seizures from narrowed intracranial arteries. A slowly progressive cord picture with incontinence and up-going toes points to the upper cervical spine.",
    "Hydrocephalus":
      "==Hydrocephalus== causes headache, vomiting, papilledema and a growing head in infants. It does not cause isolated cord signs with incontinence.",
    "Tethered cord":
      "==Tethered cord== causes low back pain, leg weakness and bladder problems, often with a skin marker over the lumbar spine. It does not explain atlantoaxial-level signs in a child with Down syndrome.",
    "Guillain-Barre syndrome":
      "==Guillain-Barre syndrome== causes ascending weakness with lost reflexes. Brisk reflexes and up-going toes are upper motor neuron signs.",
  },
  'ic_msk-4ae7636097': {
    "Cervical spondylotic myelopathy":
      "==Cervical myelopathy== causes gait trouble, clumsy hands, brisk reflexes and up-going toes from cord compression. One-sided neck pain with a dermatomal numb patch is a root problem.",
    "Multiple sclerosis":
      "==Multiple sclerosis== affects young adults with relapsing neurologic episodes. It does not explain neck pain with reduced neck movement in a 70-year-old.",
    "Brachial plexitis (Parsonage-Turner syndrome)":
      "==Parsonage-Turner syndrome== causes sudden severe shoulder pain followed days later by patchy weakness. It does not cause neck stiffness.",
    "Carpal tunnel syndrome":
      "==Carpal tunnel syndrome== numbs the palm side of the first three fingers. It does not cause neck pain or numbness on the back of the forearm.",
  },
  'ic_msk-600a433d0b': {
    "C5":
      "==C5== supplies shoulder abduction and the biceps reflex, with numbness over the lateral shoulder. Triceps weakness with middle-finger pain is C7.",
    "C6":
      "==C6== supplies wrist extension and the brachioradialis reflex, with numbness of the thumb. It does not reduce the triceps reflex.",
    "C8":
      "==C8== supplies finger flexion and the little-finger side of the hand. The triceps reflex is mainly C7.",
    "T1":
      "==T1== supplies the small hand muscles and the inner forearm. It does not weaken elbow extension.",
  },
  'ic_msk-b7ca7c3fb7': {
    "MRI of the cervical spine":
      "==Cervical MRI== is for red flags, progressive weakness or symptoms that persist after 6 weeks. Most radiculopathy improves with conservative care.",
    "Urgent surgical decompression of the nerve root":
      "==Urgent surgical decompression== is for progressive motor deficits or myelopathy. She has 2 weeks of mild sensory symptoms with normal strength.",
    "Cervical collar for 3 months":
      "==A cervical collar for 3 months== causes stiffness and muscle weakness. Short-term use at most is advised.",
    "Nerve conduction studies":
      "==Nerve conduction studies== help when the diagnosis is unclear. Pain to the thumb relieved by the shoulder abduction sign is typical C6 radiculopathy.",
  },
  'ic_msk-13f0725efc': {
    "Nerve conduction studies":
      "==Nerve conduction studies== test peripheral nerves. Brisk reflexes, up-going toes and Lhermitte sign are upper motor neuron signs from the cord.",
    "Lumbar puncture":
      "==Lumbar puncture== looks for infection or inflammation in the CSF. It does not show cord compression in the neck.",
    "MRI of the brain":
      "==Brain MRI== would miss compression of the cervical cord. Hand wasting with leg upper motor neuron signs localizes to the neck.",
    "Serum vitamin B12 only":
      "==Vitamin B12 testing== is reasonable since deficiency can mimic myelopathy, but neck flexion shocks and wasted hands point to compression that needs MRI.",
  },
  'ic_msk-bb1165b6c8': {
    "Lumbar disc herniation":
      "==Lumbar disc herniation== causes back pain radiating below the knee with a positive straight-leg raise. Sudden focal pain at T12 after bending is a compression fracture.",
    "Spinal stenosis":
      "==Spinal stenosis== causes leg pain on walking that improves with bending forward. It does not cause sudden focal mid-back pain.",
    "Ankylosing spondylitis":
      "==Ankylosing spondylitis== starts in young adults with inflammatory back pain that improves with exercise. It is not a new event in a 74-year-old.",
    "Pyelonephritis with referred flank pain":
      "==Pyelonephritis== causes fever, dysuria and costovertebral angle tenderness. It does not start after lifting with spinous process tenderness.",
  },
  'ic_msk-8882c88788': {
    "Ankle-brachial index":
      "==Ankle-brachial index== tests for vascular claudication. His foot pulses are normal and leaning forward relieves the pain, which is neurogenic claudication.",
    "Arterial duplex ultrasound":
      "==Arterial duplex== is for peripheral arterial disease, where pain eases with standing still. Relief from flexing the spine points to stenosis.",
    "Nerve conduction studies":
      "==Nerve conduction studies== assess peripheral nerves. They cannot show narrowing of the spinal canal.",
    "Lumbar X-ray only":
      "==A lumbar x-ray== shows degeneration and alignment but not the canal. MRI shows stenosis of the canal and foramina.",
  },
  'ic_msk-2883ef20b6': {
    "Lumbar disc herniation":
      "==Lumbar disc herniation== causes leg pain with a positive straight-leg raise and is uncommon in young gymnasts. A palpable step-off after repeated extension points to spondylolisthesis.",
    "Scheuermann kyphosis of the thoracic spine":
      "==Scheuermann kyphosis== causes a rigid rounded upper back in adolescents. It does not cause a lumbar step-off or bladder symptoms.",
    "Ankylosing spondylitis":
      "==Ankylosing spondylitis== causes inflammatory back pain in young men. It does not cause a step-off or pain on arching.",
    "Tethered cord":
      "==Tethered cord== causes back pain, leg signs and bladder trouble, but not a palpable step-off after repeated arching.",
  },
  'ic_msk-f163dc62bc': {
    "Spondylolysis":
      "==Spondylolysis== causes pain on back extension in young athletes. It does not cause night pain, weight loss and new scoliosis.",
    "Muscle strain":
      "==A muscle strain== settles within weeks and does not wake a child at night or cause weight loss.",
    "Idiopathic scoliosis":
      "==Idiopathic scoliosis== is painless. Painful scoliosis with night pain suggests a tumor such as osteoid osteoma or malignancy.",
    "Scheuermann disease":
      "==Scheuermann disease== causes a rounded upper back with mild aching. It does not cause weight loss or night pain.",
  },
  'ic_msk-7f12f88a40': {
    "Lumbar MRI":
      "==Lumbar MRI== is for red flags or neurologic deficits. In nonspecific back pain it often shows incidental findings that lead to needless treatment.",
    "Back brace":
      "==A back brace== has no proven benefit for chronic back pain and can weaken trunk muscles.",
    "Long-term opioids":
      "==Long-term opioids== carry dependence and overdose risks, with little benefit for chronic back pain. Exercise therapy comes first.",
    "Spinal fusion":
      "==Spinal fusion== is not indicated for nonspecific back pain without instability or deformity.",
  },
  'ic_msk-12cddc3b89': {
    "NSAIDs and review in 6 weeks":
      "==NSAIDs and review in 6 weeks== suits simple mechanical back pain. A cancer history with night pain and weight loss needs imaging now.",
    "Physical therapy":
      "==Physical therapy== without imaging could miss spinal metastases before cord compression develops.",
    "No imaging, continue analgesia":
      "==No imaging== is right only without red flags. Prior cancer, night pain and weight loss are red flags.",
    "Bone density scan":
      "==A bone density scan== measures osteoporosis. It does not detect metastases.",
  },
  'ic_msk-d8a7a5f1d9': {
    "L4":
      "==L4== supplies knee extension and the knee reflex, with numbness on the inner shin. His knee reflex is normal and his weakness is in toe and foot dorsiflexion.",
    "S1":
      "==S1== supplies plantar flexion and the ankle reflex, with numbness of the outer foot and sole. His ankle reflex is normal.",
    "L3":
      "==L3== supplies hip flexion and the knee reflex, with numbness over the front of the thigh. It does not weaken big toe extension.",
    "S2":
      "==S2== supplies the back of the thigh and does not weaken big toe extension.",
  },
  'ic_msk-c4c0b5e298': {
    "MRI of the lumbar spine":
      "==Lumbar MRI== is for red flags, progressive deficits or pain beyond 6 weeks. His strength, sensation and reflexes are normal.",
    "Bed rest for 1 week":
      "==Bed rest== slows recovery; staying active with analgesia leads to faster improvement.",
    "Epidural steroid injection":
      "==An epidural steroid injection== may help persistent radicular pain after several weeks. It is not a first step.",
    "Surgical discectomy":
      "==Surgical discectomy== is for progressive deficits, cauda equina syndrome or failed conservative care.",
  },
  'ic_msk-02bed941bb': {
    "Lumbar disc herniation":
      "==Disc herniation== causes pain below the knee with a positive straight-leg raise. His pain stops at the buttocks with a negative test.",
    "Spinal stenosis":
      "==Spinal stenosis== causes leg pain on walking in older adults, relieved by bending forward.",
    "Vertebral osteomyelitis":
      "==Vertebral osteomyelitis== causes fever, constant pain and focal spinal tenderness. He has a clear strain after lifting.",
    "Spondylolisthesis":
      "==Spondylolisthesis== causes pain on extension, sometimes with a palpable step-off. It does not explain an acute strain after lifting.",
  },
  'ic_msk-0273eb1c27': {
    "Lateral neck X-ray at the scene":
      "==A lateral neck x-ray== cannot be taken at the scene and would delay immobilization. Imaging is done in hospital.",
    "Remove any helmet quickly":
      "==Removing a helmet quickly== can move an unstable spine. It is removed carefully by two people with inline stabilization.",
    "Ask him to move his neck slowly to check for pain first":
      "==Moving the neck to check for pain== risks cord injury before the spine is cleared. The neck is immobilized first.",
    "CT of the head first":
      "==Head CT== may be needed later, but it does not protect his neck. The first step at the scene is a rigid collar.",
  },
  'ic_msk-204177c0a5': {
    "Yes, cervical CT":
      "==Cervical CT== is not needed when all NEXUS criteria are met: alert, not intoxicated, no midline tenderness, no distracting injury and no focal deficit.",
    "Yes, cervical X-ray series":
      "==A cervical x-ray series== is not needed when every NEXUS low-risk criterion is met.",
    "Yes, cervical MRI":
      "==Cervical MRI== is used for suspected ligament or cord injury. It is not needed when the neck is clinically clear.",
    "Yes, flexion-extension views":
      "==Flexion-extension views== look for ligament instability. They are not needed when the neck is clinically clear.",
  },
  'ic_msk-40fd9607b0': {
    "Repeat X-ray in 6 months":
      "==A repeat x-ray in 6 months== lets the femoral head collapse. MRI finds early osteonecrosis when x-rays are still normal.",
    "Bone scan":
      "==A bone scan== is less sensitive and specific than MRI for early osteonecrosis.",
    "Hip aspiration":
      "==Hip aspiration== is for suspected septic arthritis. He has no fever, swelling or raised inflammatory markers.",
    "CT of the pelvis":
      "==CT of the pelvis== shows later changes such as collapse. It is less sensitive than MRI for early disease.",
  },
  'ic_msk-2660f338c0': {
    "Children have no ascending cervical arteries":
      "==Ascending cervical (retinacular) arteries== are present in children and are the main supply in adults. The difference is the ligamentum teres artery, which closes with age.",
    "Children have more red marrow that resists infarction":
      "==Red marrow== does not protect the femoral head from infarction. Blood supply is the key.",
    "Steroids are not used in children":
      "==Steroids are used in children== and can cause osteonecrosis there too. Age-related loss of the ligamentum teres artery explains the difference.",
    "Children have thicker cortical bone":
      "==Cortical thickness== does not decide femoral head blood supply.",
  },
  'ic_msk-957905ab20': {
    "High calcium, low phosphate, high PTH":
      "==High calcium with high PTH== is primary hyperparathyroidism. Osteomalacia from malabsorption causes low calcium.",
    "Normal calcium and phosphate with high alkaline phosphatase and PTH":
      "==Normal calcium and phosphate== would be unusual in osteomalacia from celiac disease. Vitamin D malabsorption lowers both.",
    "Low calcium, high phosphate, low PTH":
      "==High phosphate with low PTH== is hypoparathyroidism. In osteomalacia, PTH rises and phosphate falls.",
    "All values normal":
      "==All values normal== does not fit. Looser zones and bone pain with malabsorption come with abnormal labs.",
  },
  'ic_msk-270fc375e7': {
    "Osteomalacia":
      "==Osteomalacia== causes bone pain with low calcium, low phosphate and high PTH. His calcium and phosphate are normal.",
    "Primary hyperparathyroidism":
      "==Primary hyperparathyroidism== causes high calcium with stones and bone loss. His calcium is normal.",
    "Multiple myeloma":
      "==Multiple myeloma== causes anemia, high calcium and kidney injury with normal or low ALP. It does not cause skull enlargement.",
    "Metastatic prostate cancer":
      "==Metastatic prostate cancer== can raise ALP but causes bone pain and weight loss. It does not explain a growing skull with hearing loss.",
  },
  'ic_msk-19d2c38c74': {
    "Calcitonin only":
      "==Calcitonin== is weaker and used only when bisphosphonates cannot be given.",
    "Vitamin D and calcium only":
      "==Vitamin D and calcium== are given alongside treatment to avoid hypocalcemia. They do not control Paget disease.",
    "Teriparatide":
      "==Teriparatide== is contraindicated in Paget disease because it raises the risk of osteosarcoma.",
    "Surgical resection":
      "==Surgery== is for fractures, severe deformity or arthritis. Active Paget disease is treated with bisphosphonates.",
  },
  'ic_msk-f46e89fa16': {
    "Osteoid osteoma":
      "==Osteoid osteoma== affects young people and causes night pain relieved by NSAIDs. It is not a complication of Paget disease.",
    "Ewing sarcoma":
      "==Ewing sarcoma== affects children and adolescents. In an older adult with Paget disease, new growing pain means osteosarcoma.",
    "Gout":
      "==Gout== affects joints with sudden attacks. It does not cause a steadily swelling long bone.",
    "Osteomalacia":
      "==Osteomalacia== causes diffuse bone pain and weakness. It does not cause a localized growing mass.",
  },
  'ic_msk-169ecd2665': {
    "Every man aged 50 or older":
      "==Men aged 50 or older== are not routinely screened. Men are screened from age 70, or earlier with risk factors.",
    "Every woman at menopause":
      "==Women at menopause== are screened only if they have risk factors. Routine screening starts at 65.",
    "Only women with a prior fracture":
      "==Only women with a prior fracture== misses the point of screening, which is to find bone loss before the first fracture.",
    "Every adult on a proton pump inhibitor":
      "==Everyone on a PPI== is not screened. PPI use is a minor risk factor, not a screening indication alone.",
  },
  'ic_msk-4bc258494d': {
    "It lowers estrogen":
      "==Lowering estrogen== is not how phenytoin causes bone loss. It speeds vitamin D breakdown through CYP450 induction.",
    "It reduces calcium absorption in the gut by raising gastric pH":
      "==Raising gastric pH== describes proton pump inhibitors, which reduce calcium absorption. Phenytoin acts through vitamin D metabolism.",
    "It directly blocks osteoblasts":
      "==Direct osteoblast blockade== is not its main effect. Faster vitamin D breakdown lowers calcium absorption.",
    "It causes hypercalciuria":
      "==Hypercalciuria== is not the main way phenytoin causes bone loss. Loop diuretics and high-salt diets raise urinary calcium.",
  },
  'ic_msk-7e89c6ce5e': {
    "Her bone density T-score alone":
      "==The T-score== predicts fracture risk, but a previous fragility fracture is a stronger predictor, independent of bone density.",
    "Her calcium intake":
      "==Calcium intake== matters for bone health but is a weak predictor compared with a previous fracture.",
    "Her height":
      "==Height loss== can signal silent vertebral fractures, but height alone is not the strongest predictor.",
    "Her vitamin D level":
      "==Vitamin D level== is a weaker predictor than a previous fragility fracture.",
  },
  'ic_msk-1122d28f8f': {
    "Hyperthyroidism":
      "==Hyperthyroidism== causes bone loss, but not anemia with high calcium and kidney failure together.",
    "Celiac disease":
      "==Celiac disease== causes malabsorption with low calcium and vitamin D. It does not cause hypercalcemia with kidney failure.",
    "Hypogonadism":
      "==Hypogonadism== causes bone loss in men, but not anemia, hypercalcemia or kidney failure.",
    "Cushing syndrome":
      "==Cushing syndrome== causes bone loss with weight gain, high glucose and hypertension. It does not explain the CRAB features of myeloma.",
  },
  'ic_msk-00196cbe53': {
    "Calcitonin":
      "==Calcitonin== is weak and not used for steroid-induced bone loss.",
    "Teriparatide first line":
      "==Teriparatide== is an option for very high-risk patients, but oral bisphosphonates are first-line.",
    "Estrogen replacement":
      "==Estrogen replacement== is not used to protect bone from steroids and adds clot and cancer risks.",
    "Nothing more is needed":
      "==Nothing more== is wrong: prednisone 7.5 mg or more for 3 months or longer raises fracture risk enough to need a bisphosphonate.",
  },
  'ic_msk-37e3a6513d': {
    "Denosumab":
      "==Denosumab== is effective, but it is usually reserved for patients who cannot take bisphosphonates. Stopping it causes rebound fractures.",
    "Raloxifene":
      "==Raloxifene== protects the spine but not the hip, and it raises clot risk. It is not first-line for hip osteoporosis.",
    "Teriparatide":
      "==Teriparatide== is reserved for very high risk or failed therapy. It is costly and given by daily injection.",
    "Calcitonin":
      "==Calcitonin== is weak and not first-line.",
  },
  'ic_msk-c5398997ae': {
    "Bone scan":
      "==A bone scan== is less specific than MRI and cannot show an epidural abscess or cord compression.",
    "Repeat X-ray in 2 weeks":
      "==Waiting for a repeat x-ray== delays treatment. X-rays stay normal for weeks in early infection.",
    "Start oral antibiotics and review":
      "==Starting oral antibiotics now== can make the later biopsy negative. In a stable patient, confirm and sample before treating.",
    "Lumbar puncture":
      "==Lumbar puncture== is used for meningitis. It does not diagnose vertebral osteomyelitis and could spread infection.",
  },
  'ic_msk-68f5e1b968': {
    "Oral cephalexin":
      "==Oral cephalexin== does not cover MRSA or gram-negatives and is too weak for a spinal infection.",
    "IV penicillin G plus oral rifampin for 6 weeks":
      "==Penicillin G with rifampin== does not cover MRSA or gram-negatives. Empiric therapy needs vancomycin plus antipseudomonal cover.",
    "Oral doxycycline":
      "==Oral doxycycline== is not adequate empiric therapy for vertebral osteomyelitis.",
    "IV metronidazole alone":
      "==Metronidazole alone== covers only anaerobes, which are rare causes.",
  },
  'ic_msk-dc89f3ce68': {
    "Pasteurella multocida":
      "==Pasteurella multocida== comes from cat and dog bites. A nail through a sneaker points to Pseudomonas.",
    "Salmonella species":
      "==Salmonella== causes osteomyelitis in sickle cell disease. It is not linked to puncture wounds.",
    "Clostridium tetani":
      "==Clostridium tetani== causes tetanus after puncture wounds, which is why a booster may be given. It does not cause osteomyelitis.",
    "Eikenella corrodens":
      "==Eikenella corrodens== comes from human bites and fight bites.",
  },
  'ic_msk-b491d478ee': {
    "Pseudomonas alone; confirm with wound swab":
      "==Pseudomonas alone== is uncommon, and wound swabs pick up surface colonizers. A bone biopsy identifies the real organisms.",
    "Staphylococcus aureus alone; confirm with blood cultures":
      "==Staph aureus alone== is common but usually part of a mixed infection. Blood cultures are often negative in diabetic foot osteomyelitis.",
    "Anaerobes alone; confirm with X-ray":
      "==Anaerobes alone== is wrong; they are part of the mix. An x-ray cannot identify organisms.",
    "Salmonella; confirm with stool culture":
      "==Salmonella== osteomyelitis is linked to sickle cell disease, not diabetic foot ulcers.",
  },
  'ic_msk-e6ea970f53': {
    "Nafcillin alone":
      "==Nafcillin alone== covers Staph aureus but not Salmonella, which is common in sickle cell disease.",
    "Vancomycin alone":
      "==Vancomycin alone== covers Staph and MRSA but not Salmonella.",
    "Oral amoxicillin-clavulanate for 2 weeks at home":
      "==Oral home treatment== is not right for a febrile child with sickle cell disease and bone infection. IV therapy is needed.",
    "Gentamicin plus metronidazole for anaerobic coverage":
      "==Gentamicin plus metronidazole== misses Staph aureus and is not standard for osteomyelitis.",
  },
  'ic_msk-708ed8a1ec': {
    "Oral antibiotics for 2 weeks":
      "==A short oral course== cannot clear chronic infection with dead bone and infected hardware.",
    "Long-term IV antibiotics alone without any surgery":
      "==IV antibiotics without surgery== cannot penetrate dead bone (sequestrum) or biofilm on hardware. Debridement is needed.",
    "Leave the hardware and observe":
      "==Leaving the hardware and observing== allows ongoing infection and nonunion. Surgery is needed.",
    "Hyperbaric oxygen alone":
      "==Hyperbaric oxygen== is at most an add-on in selected cases. It does not replace debridement.",
  },
  'ic_msk-5b6739c18a': {
    "Septic arthritis of the hip":
      "==Septic arthritis of the hip== causes fever and an acutely hot, painful joint. He has 2 months of groin pain on steroids.",
    "Transient osteoporosis of the hip":
      "==Transient osteoporosis of the hip== is uncommon, occurs in late pregnancy or middle-aged men, and is not linked to steroids.",
    "Femoral neck stress fracture":
      "==A femoral neck stress fracture== follows repeated loading, and MRI shows a line in the neck, not necrosis in the head.",
    "Lumbar radiculopathy":
      "==Lumbar radiculopathy== causes back pain with dermatomal leg symptoms. It does not cause groin pain with hip movement.",
  },
  'ic_msk-962500320c': {
    "High calcium, low phosphate, low PTH":
      "==High calcium with low PTH== does not fit rickets. In vitamin D deficiency, calcium is low or normal and PTH is high.",
    "Normal calcium, phosphate and alkaline phosphatase":
      "==Normal labs== do not fit nutritional rickets. ALP is raised, and phosphate is low.",
    "High phosphate, low alkaline phosphatase, low PTH":
      "==High phosphate with low ALP== is the opposite of rickets. Phosphate falls because PTH increases its loss in the urine.",
    "Low calcium, high phosphate and low PTH":
      "==Low calcium, high phosphate and low PTH== is hypoparathyroidism. In rickets, PTH is high and phosphate low.",
  },
  'ic_msk-4fc5788f9b': {
    "Osteosarcoma":
      "==Osteosarcoma== arises in the metaphysis of fast-growing bones in teenagers. A growth plate fracture does not cause bone cancer.",
    "Avascular necrosis of the femoral head":
      "==Avascular necrosis of the femoral head== follows femoral neck fractures, steroids or SCFE. An ankle physeal fracture does not touch the hip blood supply.",
    "Myositis ossificans":
      "==Myositis ossificans== is bone forming inside a bruised muscle, such as the quadriceps after a direct blow. It is not a result of a growth plate injury.",
    "Compartment syndrome developing years later":
      "==Compartment syndrome== is an early complication, within hours to days of injury. It does not appear years later; the late risk of a physeal fracture is growth arrest.",
  },
  'ic_msk-e8e9d231d3': {
    "Posterior hip dislocation":
      "==Posterior hip dislocation== follows a dashboard injury to a flexed knee and causes a shortened, internally rotated leg. A fall on the hand does not load the hip this way.",
    "Radial nerve palsy at the spiral groove with wrist drop":
      "==Radial nerve palsy at the spiral groove== causes wrist drop after a mid-shaft humerus fracture. A Colles fracture is at the wrist, far below the spiral groove.",
    "Achilles tendon rupture":
      "==Achilles tendon rupture== follows a sudden push-off on the foot, with a positive Thompson test. It is not linked to a fall on the outstretched hand.",
    "Ulnar nerve injury at the elbow and olecranon fracture with effusion":
      "==Ulnar nerve injury with olecranon fracture== comes from a direct fall onto the point of the elbow. A dinner-fork wrist points to scaphoid, ulnar styloid and median nerve problems.",
  },
  'ic_msk-8acaa85664': {
    "After 6 weeks of bed rest":
      "==Six weeks of bed rest== in an elderly patient brings DVT, pneumonia, pressure sores and delirium. It also raises mortality, so hip fractures are fixed early.",
    "Only if pain persists after 2 weeks":
      "==Waiting to see if pain persists== delays surgery and raises complications and death. A displaced femoral neck fracture will not heal on its own.",
    "Nonoperative management is preferred at her age":
      "==Nonoperative management== is kept for patients too sick for any surgery or who could not walk before. A stable 82-year-old should have surgery regardless of age.",
    "After a full osteoporosis and cardiac workup is complete":
      "==A full osteoporosis and cardiac workup== delays theatre without helping. A medically stable patient goes to surgery promptly; bone health is treated afterward.",
  },
  'ic_msk-ff2ee9cff2': {
    "Reassure and discharge":
      "==Reassurance and discharge== misses a scaphoid fracture, which is often invisible on the first X-ray. An untreated one can go on to nonunion and avascular necrosis.",
    "Elastic bandage, NSAIDs and review only if pain persists":
      "==An elastic bandage== does not immobilize the wrist. Snuffbox tenderness needs a thumb spica splint until a fracture is excluded.",
    "Open reduction and internal fixation":
      "==Open reduction and internal fixation== is for displaced or proximal pole fractures seen on imaging. It is not done for a normal X-ray.",
    "Bone scan in 6 weeks":
      "==A bone scan at 6 weeks== is too late to guide early treatment. Repeat X-ray at 7-10 days (or MRI if available) is the standard approach.",
  },
  'ic_msk-8e4a3e5295': {
    "Sling for 1 week":
      "==A sling for 1 week== does not hold the wrist still. A scaphoid fracture needs weeks in a cast to unite.",
    "Immediate open reduction and internal fixation in all cases":
      "==Immediate open reduction and internal fixation in all cases== is overtreatment. Non-displaced waist fractures usually heal in a cast; surgery is for displaced or proximal pole fractures.",
    "No treatment needed":
      "==No treatment== risks nonunion and avascular necrosis, because the scaphoid blood supply enters distally and is easily cut off.",
    "Bed rest with NSAIDs":
      "==Bed rest with NSAIDs== does not immobilize the fracture. The scaphoid needs a cast and follow-up X-rays to check healing.",
  },
  'ic_msk-7e3dfd6eca': {
    "Figure-of-8 splint for 6 weeks":
      "==A figure-of-8 splint== is used for clavicle fractures in older children and adults. A newborn's clavicle heals in 1-2 weeks with gentle handling alone.",
    "Surgical fixation":
      "==Surgical fixation== is never needed for a neonatal clavicle fracture. It heals quickly with a large callus and no lasting problem.",
    "Orthopedic casting":
      "==Orthopedic casting== is impractical in a newborn and not needed. Pinning the sleeve to the shirt is enough to rest the arm.",
    "Physical therapy started immediately to prevent stiffness":
      "==Early physical therapy== is not needed. The fracture heals within weeks, and the weak Moro reflex returns as pain settles.",
  },
  'ic_msk-c9db766d9d': {
    "Open reduction and internal fixation":
      "==Open reduction and internal fixation== is for open fractures, threatened skin, neurovascular injury or marked shortening. A simple midshaft fracture heals in a sling.",
    "Long arm cast":
      "==A long arm cast== immobilizes the elbow and forearm. It does not hold or support a clavicle fracture.",
    "Traction":
      "==Traction== is not used for clavicle fractures. Most heal with a sling and early movement.",
    "External fixation":
      "==External fixation== is used for severe open or contaminated fractures. It has no role in a closed, uncomplicated clavicle fracture.",
  },
  'ic_msk-00f4305a9b': {
    "Radial nerve; closed reduction and a long arm cast only":
      "==Radial nerve== injury causes wrist drop and loss of thumb extension. A failed OK sign means loss of FPL and FDP to the index, which is the anterior interosseous nerve.",
    "Ulnar nerve; collar and cuff sling for 3 weeks, then exercises":
      "==Ulnar nerve== injury weakens finger spreading and causes a claw hand, usually with flexion-type fractures. A displaced fracture also needs pinning, not a sling.",
    "Axillary nerve; closed reduction only":
      "==Axillary nerve== injury follows shoulder dislocation or surgical neck fracture, causing deltoid weakness. It is not injured by an elbow fracture.",
    "Musculocutaneous nerve; observation":
      "==Musculocutaneous nerve== injury weakens elbow flexion and numbs the lateral forearm. It is rarely injured in supracondylar fractures, and observation is wrong for a displaced fracture.",
  },
  'ic_msk-50d2bc82db': {
    "First metatarsal":
      "==First metatarsal== is thick and strong and rarely gets a stress fracture. The thin second metatarsal takes the most load during marching.",
    "Fifth metatarsal":
      "==Fifth metatarsal== has its own fractures: the Jones fracture and the base avulsion after an inversion injury. It is not the classic march fracture.",
    "Fourth metatarsal":
      "==Fourth metatarsal== stress fractures happen but are less common than the second and third.",
    "Third metatarsal":
      "==Third metatarsal== is the second most common site of march fracture. The second metatarsal is affected most often.",
  },
  'ic_msk-2db6371026': {
    "Tibial stress fracture":
      "==Tibial stress fracture== causes pain at one focal point of bone that worsens with impact. Diffuse tenderness along the inner shin fits shin splints.",
    "Compartment syndrome":
      "==Exertional compartment syndrome== causes a tight, aching muscle compartment that comes on at a set point in exercise and settles with rest. Bone tenderness is not a feature.",
    "Osgood-Schlatter disease":
      "==Osgood-Schlatter disease== causes pain and swelling at the tibial tubercle in active adolescents. It does not cause pain along the inner shin.",
    "Popliteal artery entrapment":
      "==Popliteal artery entrapment== causes calf claudication in young athletes, with pulses that fade on ankle movement. It does not cause tenderness along the tibia.",
  },
  'ic_msk-c6994d45bf': {
    "CT of the abdomen and pelvis first":
      "==CT of the abdomen and pelvis== should not come first in a hypotensive patient. The pelvis must be closed with a binder to slow bleeding before imaging.",
    "Open surgical fixation immediately":
      "==Open surgical fixation== is definitive treatment done later. The immediate step in shock is a binder, then angioembolization or packing if bleeding continues.",
    "Insert a urinary catheter":
      "==A urinary catheter== can wait, and a urethral injury must be excluded first in pelvic fractures. It does nothing for the bleeding.",
    "Diagnostic peritoneal lavage":
      "==Diagnostic peritoneal lavage== looks for intra-abdominal blood. It does not stop pelvic bleeding and has been replaced by FAST.",
  },
  'ic_msk-05346e98ff': {
    "Bone density scan":
      "==A bone density scan== confirms osteoporosis, which she already has. It cannot show a fracture.",
    "Ultrasound of the hip":
      "==Ultrasound of the hip== can show an effusion but cannot see fractures inside bone. MRI is the most sensitive test for an occult fracture.",
    "Repeat X-ray in 3 months":
      "==Repeating the X-ray in 3 months== delays diagnosis and treatment of a fracture that could displace. MRI answers the question now.",
    "Hip aspiration":
      "==Hip aspiration== is done for suspected septic arthritis. She has no fever, and the story fits an insufficiency fracture.",
  },
  'ic_msk-c49734c425': {
    "Repeat the steroid injection into the bursa":
      "==Repeating the steroid injection== would worsen an infection that may have been introduced by the first injection. Fever with a red, hot bursa must be sampled first.",
    "Apply ice, compression and NSAIDs only for a week":
      "==Ice, compression and NSAIDs== are for aseptic bursitis. Fever and a red, very painful bursa after an injection point to infection.",
    "X-ray only":
      "==An X-ray== can show a foreign body or bone change but cannot diagnose bursal infection. Aspiration with Gram stain and culture can.",
    "Start colchicine":
      "==Colchicine== treats gout. Crystal bursitis is possible, but fever after an injection makes infection the first thing to exclude.",
  },
  'ic_msk-49389ec83d': {
    "Aspirate and inject steroid":
      "==Aspiration with steroid injection== risks infection, skin atrophy and a draining sinus over the elbow. It is not first-line for aseptic bursitis.",
    "Antistaphylococcal antibiotics":
      "==Antistaphylococcal antibiotics== treat septic bursitis, which is red, warm and painful, often with fever. This bursa shows no signs of infection.",
    "Surgical excision":
      "==Surgical excision== is for chronic or recurrent bursitis that fails conservative care. It is not the first step.",
    "Elbow MRI":
      "==Elbow MRI== adds nothing when olecranon bursitis is clinically obvious. Imaging is kept for unclear or complicated cases.",
  },
  'ic_msk-cb44c8aaad': {
    "Septic bursitis":
      "==Septic bursitis== is acute, red, hot and very painful, often with fever. A slowly enlarging hard lump is not an infection.",
    "A ganglion cyst":
      "==A ganglion cyst== is a soft, fluid-filled swelling usually at the wrist or hand. It is not linked to gout or the olecranon.",
    "A rheumatoid nodule":
      "==A rheumatoid nodule== forms over the olecranon in seropositive rheumatoid arthritis. In a patient with long-standing gout, a hard lump there is a tophus.",
    "A lipoma":
      "==A lipoma== is a soft, mobile fatty lump. It is not hard and has no link to gout.",
  },
  'ic_msk-a83b33a9a4': {
    "MCL sprain; knee brace":
      "==MCL sprain== causes pain along the medial joint line that worsens with valgus stress. Her valgus test is painless and the pain sits below the joint.",
    "Medial meniscus tear; arthroscopy":
      "==Medial meniscus tear== causes joint-line pain with locking, catching or a positive McMurray test. Pain below the joint over the tibia points to the bursa.",
    "Baker cyst; aspiration":
      "==Baker cyst== is a swelling in the back of the knee (popliteal fossa). It does not cause pain on the inner tibia.",
    "Osteoarthritis flare; total knee replacement":
      "==Total knee replacement== is for end-stage osteoarthritis after conservative care fails. Pain over the pes anserine bursa needs NSAIDs and exercises first.",
  },
  'ic_msk-ff99168caa': {
    "Buckle fracture of the distal radius":
      "==Buckle (torus) fracture== is a bulge of the cortex on the compressed side without a break through it. The X-ray shows the cortex broken on one side.",
    "Salter-Harris type II fracture":
      "==Salter-Harris type II fracture== runs through the growth plate and up through the metaphysis. This fracture is in the shaft, away from the physis.",
    "Colles fracture":
      "==Colles fracture== is a distal radius fracture with backward tilt in older adults with osteoporosis. Children's bones bend and break incompletely instead.",
    "Galeazzi fracture-dislocation":
      "==Galeazzi fracture-dislocation== is a radial shaft fracture with dislocation of the distal radioulnar joint. There is no joint dislocation here.",
  },
  'ic_msk-367712e301': {
    "Surgical excision of the bursa now":
      "==Surgical excision of the bursa== is for chronic or recurrent bursitis that fails conservative treatment. It is not done first.",
    "Empiric IV antibiotics for 2 weeks":
      "==Empiric IV antibiotics== treat septic bursitis, which is red, warm and painful with fever. This bursa is painless and cool.",
    "Elbow X-ray and a long arm cast":
      "==A long arm cast== is not used for bursitis and would stiffen the elbow. Protection with padding and NSAIDs is enough.",
    "Weekly needle drainage until it settles":
      "==Weekly needle drainage== risks introducing infection and creating a chronic draining sinus. Aspiration is not routine for aseptic bursitis.",
  },
  'ic_msk-c98e9fb8a4': {
    "Temporal artery biopsy first, then steroids if it is positive":
      "==Biopsy before steroids== risks sudden, permanent blindness while waiting. Steroids start at once, and the biopsy stays positive for 1-2 weeks after.",
    "Low-dose prednisone 10 mg daily":
      "==Prednisone 10 mg== is a polymyalgia rheumatica dose. Giant cell arteritis needs 40-60 mg to protect vision.",
    "MRI of the brain":
      "==Brain MRI== does not diagnose giant cell arteritis. Temporal artery biopsy (or ultrasound) confirms it.",
    "NSAIDs and review in 2 weeks":
      "==NSAIDs== may ease the headache but do not treat the arteritis. Waiting 2 weeks risks blindness.",
  },
  'ic_msk-97d793b937': {
    "Oral prednisone 10 mg daily with a slow taper":
      "==Low-dose oral prednisone== is far too weak once vision is threatened. Vision loss in giant cell arteritis needs IV methylprednisolone pulses to save the other eye.",
    "High-dose aspirin alone with an ophthalmology review":
      "==Aspirin alone== may lower the risk of ischemic events but does not treat the vasculitis. High-dose steroids are the treatment.",
    "Thrombolysis":
      "==Thrombolysis== dissolves clots in stroke. Vision loss in giant cell arteritis is from inflamed, narrowed arteries, not a clot.",
    "Ocular massage":
      "==Ocular massage== is tried for central retinal artery occlusion from an embolus. A swollen pale disc with jaw claudication is arteritic ischemic optic neuropathy.",
  },
  'ic_msk-21ad0a3d3e': {
    "Coronary artery aneurysm":
      "==Coronary artery aneurysms== are the classic complication of Kawasaki disease in children. Giant cell arteritis affects the aorta and its branches.",
    "Renal artery stenosis":
      "==Renal artery stenosis== is more typical of Takayasu arteritis and fibromuscular dysplasia. Giant cell arteritis spares the renal arteries.",
    "Pulmonary embolism":
      "==Pulmonary embolism== comes from venous clots. Giant cell arteritis is an arterial disease and does not cause it.",
    "Mesenteric ischemia":
      "==Mesenteric ischemia== is typical of polyarteritis nodosa, which hits medium-sized gut arteries. The late aortic risk in giant cell arteritis is thoracic aneurysm.",
  },
  'ic_msk-4c4c7b7cee': {
    "Giant cell arteritis":
      "==Giant cell arteritis== affects people over 50, with headache and jaw claudication. A young Asian woman with pulseless arms fits Takayasu arteritis.",
    "Thoracic outlet syndrome":
      "==Thoracic outlet syndrome== compresses the subclavian vessels or brachial plexus with arm positions. It does not cause fever, weight loss or a high ESR.",
    "Polyarteritis nodosa":
      "==Polyarteritis nodosa== affects medium-sized arteries of the kidney, gut, nerves and skin. It spares the aorta and subclavian arteries.",
    "Coarctation of the aorta":
      "==Coarctation of the aorta== causes higher arm than leg pressure with weak femoral pulses. It does not cause fever or a difference between the arms.",
  },
  'ic_msk-ed4b984d39': {
    "Oral amoxicillin":
      "==Oral amoxicillin== treats bacterial infections such as strep throat. Kawasaki disease is a vasculitis and does not respond to antibiotics.",
    "High-dose prednisone alone":
      "==High-dose prednisone alone== is not first-line. Steroids are added for high-risk or IVIG-resistant cases.",
    "Supportive care only":
      "==Supportive care only== leaves the child at risk of coronary aneurysms in about a quarter of cases. IVIG within 10 days cuts that risk sharply.",
    "IV ceftriaxone":
      "==IV ceftriaxone== treats serious bacterial infection. Five days of fever with conjunctivitis, lip changes, rash, extremity changes and a node is Kawasaki disease.",
  },
  'ic_msk-7a7a690a21': {
    "Monthly urinalysis and blood pressure checks for a year":
      "==Monthly urinalysis and blood pressure checks== suit diseases that hit the kidney, such as IgA vasculitis. Kawasaki disease threatens the coronary arteries.",
    "Hearing test":
      "==A hearing test== is not the key follow-up. The main danger is coronary aneurysm.",
    "Brain MRI":
      "==Brain MRI== is not needed. Kawasaki disease does not usually affect the brain.",
    "No follow-up is needed":
      "==No follow-up== would miss coronary aneurysms that can form weeks after the fever settles. Echo is repeated at 2 and 6-8 weeks.",
  },
  'ic_msk-a16936831e': {
    "Give the vaccine today":
      "==Giving the MMR today== wastes it: the IVIG antibodies neutralize the live virus. Live vaccines are delayed about 11 months.",
    "Give a double dose now":
      "==A double dose== does not overcome the passive antibodies from IVIG. The vaccine simply needs to wait.",
    "Skip the vaccine permanently":
      "==Skipping the vaccine permanently== leaves the child unprotected. It is postponed, not cancelled.",
    "Give it with a dose of IVIG":
      "==Giving the MMR with IVIG== would block the vaccine completely. Live vaccines and IVIG must be spaced apart.",
  },
  'ic_msk-432925496b': {
    "Granulomatosis with polyangiitis":
      "==Granulomatosis with polyangiitis== is c-ANCA positive and affects the sinuses, lungs and kidneys. ANCA is negative here.",
    "Microscopic polyangiitis":
      "==Microscopic polyangiitis== is p-ANCA positive and causes glomerulonephritis and lung hemorrhage. PAN spares the glomeruli and lungs.",
    "Mixed cryoglobulinemia":
      "==Mixed cryoglobulinemia== is linked to hepatitis C and causes purpura, low complement and glomerulonephritis. Hepatitis B with gut ischemia and foot drop is PAN.",
    "IgA vasculitis":
      "==IgA vasculitis== affects children, with palpable purpura, arthritis, belly pain and IgA nephropathy. It does not fit a 50-year-old with hepatitis B.",
  },
  'ic_msk-6f6344a892': {
    "Start a statin":
      "==A statin== treats atherosclerosis. Buerger disease is an inflammatory, smoking-driven occlusion of small and medium arteries, and statins do not change it.",
    "Anticoagulation with warfarin":
      "==Warfarin== does not stop the disease from progressing. Only complete smoking cessation does.",
    "Bypass surgery":
      "==Bypass surgery== rarely works because the disease is distal and segmental, with no good target vessel. Continued smoking leads to amputation.",
    "High-dose prednisone":
      "==High-dose prednisone== has no role in Buerger disease. It is not an autoimmune vasculitis that responds to steroids.",
  },
  'ic_msk-95496d9be6': {
    "Coronary aneurysm":
      "==Coronary aneurysms== are the classic complication of Kawasaki disease. Behcet disease causes thrombosis in veins and arteries.",
    "Aortic dissection":
      "==Aortic dissection== is not the main vascular problem in Behcet disease. Its hallmark is venous clots (DVT, Budd-Chiari) and arterial aneurysms or clots.",
    "Renal artery stenosis":
      "==Renal artery stenosis== is typical of Takayasu arteritis and fibromuscular dysplasia. It is not the main vascular feature of Behcet disease.",
    "Microaneurysms of the kidney":
      "==Kidney microaneurysms== are seen on angiography in polyarteritis nodosa. Behcet disease is defined by thrombosis.",
  },
  'ic_msk-167eb1b961': {
    "Polyarteritis nodosa":
      "==Polyarteritis nodosa== is linked to hepatitis B and spares the glomeruli. Hematuria with low C4 and positive RF in hepatitis C is cryoglobulinemia.",
    "IgA vasculitis":
      "==IgA vasculitis== occurs mostly in children and has normal complement. Low C4 with positive RF points to cryoglobulins.",
    "Systemic lupus erythematosus":
      "==Systemic lupus erythematosus== can cause purpura and nephritis, but it lowers both C3 and C4 and is not triggered by hepatitis C. RF positivity in hepatitis C fits cryoglobulinemia.",
    "Granulomatosis with polyangiitis":
      "==Granulomatosis with polyangiitis== is c-ANCA positive and affects the sinuses and lungs. It does not explain hepatitis C, low C4 and positive RF.",
  },
  'ic_msk-9c43c45c74': {
    "MPO-ANCA (p-ANCA)":
      "==MPO-ANCA (p-ANCA)== goes with microscopic polyangiitis and EGPA. Sinus disease with cavitating lung nodules fits GPA, which is PR3-ANCA positive.",
    "Anti-GBM antibody":
      "==Anti-GBM antibody== causes Goodpasture syndrome with lung hemorrhage and glomerulonephritis. It does not cause sinusitis or cavitating nodules.",
    "Antinuclear antibody":
      "==Antinuclear antibody== screens for lupus. It is not the marker of a necrotizing granulomatous vasculitis.",
    "Anti-Smith antibody":
      "==Anti-Smith antibody== is specific for lupus. It does not explain nasal crusting and lung cavities.",
  },
  'ic_msk-7a770a104b': {
    "Allergic bronchopulmonary aspergillosis":
      "==Allergic bronchopulmonary aspergillosis== causes asthma with eosinophilia and high IgE. It does not cause neuropathy or cardiomyopathy.",
    "Granulomatosis with polyangiitis":
      "==Granulomatosis with polyangiitis== affects the sinuses, lungs and kidneys. It does not cause asthma or marked eosinophilia.",
    "Polyarteritis nodosa":
      "==Polyarteritis nodosa== can cause mononeuritis multiplex, but it spares the lungs and lacks asthma and eosinophilia.",
    "Idiopathic hypereosinophilic syndrome with organ damage":
      "==Idiopathic hypereosinophilic syndrome== causes eosinophilic organ damage, including the heart. It lacks the late-onset asthma and vasculitis that define EGPA.",
  },
  'ic_msk-b31bc92bb1': {
    "Bone marrow biopsy":
      "==Bone marrow biopsy== is done for low counts or suspected leukemia. Platelets are normal and the purpura is palpable, so it is not needed.",
    "Serial platelet counts":
      "==Serial platelet counts== do not help. Platelets are normal in IgA vasculitis because the purpura comes from inflamed vessels.",
    "Echocardiogram":
      "==An echocardiogram== checks the coronaries in Kawasaki disease. IgA vasculitis does not affect the heart.",
    "Abdominal CT every month":
      "==Monthly abdominal CT== adds radiation without benefit. The main long-term risk is IgA nephritis, followed with urinalysis.",
  },
  'ic_msk-5f4eec89cf': {
    "Air or contrast enema":
      "==Air or contrast enema== works for the usual ileocolic intussusception of toddlers. In IgA vasculitis the intussusception is often ileoileal, beyond the enema's reach.",
    "High-dose aspirin":
      "==High-dose aspirin== is used in Kawasaki disease. It does nothing for a mechanical bowel obstruction.",
    "Observation only":
      "==Observation== is unsafe once the intussusception fails to reduce on its own. The bowel can become ischemic and perforate.",
    "Plasma exchange":
      "==Plasma exchange== removes circulating antibodies in some vasculitides. It does not treat a mechanical bowel problem.",
  },
  'ic_msk-cf6a73b302': {
    "Giant cell arteritis":
      "==Giant cell arteritis== affects people over 50, with headache and jaw claudication. A young woman with weak radial pulses fits Takayasu arteritis.",
    "Aortic dissection":
      "==Aortic dissection== is sudden, with tearing chest or back pain. It does not cause months of fatigue and arm claudication.",
    "Polyarteritis nodosa":
      "==Polyarteritis nodosa== affects medium-sized arteries of the kidney, gut and nerves. It spares the aorta and its large branches.",
    "Coarctation of the aorta":
      "==Coarctation of the aorta== causes higher arm than leg pressure with delayed femoral pulses. It does not cause a difference between the two arms.",
  },
  'ic_msk-d36857abce': {
    "Immune thrombocytopenia":
      "==Immune thrombocytopenia== causes flat petechiae with low platelets. Here platelets are normal and the purpura is palpable.",
    "Meningococcemia":
      "==Meningococcemia== causes a rapidly spreading purpuric rash in a very sick, febrile child. This child has joint and belly pain after a sore throat.",
    "Acute lymphoblastic leukemia":
      "==Acute lymphoblastic leukemia== causes low counts, bruising, bone pain and pallor. It does not cause palpable purpura on the legs with normal platelets.",
    "Hemolytic uremic syndrome":
      "==Hemolytic uremic syndrome== causes kidney failure, hemolytic anemia and low platelets after bloody diarrhea. Platelets are normal here.",
  },
  'ic_msk-5d5d8b10bb': {
    "Polymyalgia rheumatica":
      "==Polymyalgia rheumatica== causes morning stiffness of the shoulders and hips with a high ESR in older adults. The muscles are not tender, and there is no drug trigger.",
    "Glucocorticoid myopathy":
      "==Glucocorticoid myopathy== causes painless proximal weakness after long steroid use. He takes no steroids, and his muscles ache.",
    "Hypothyroid myopathy":
      "==Hypothyroid myopathy== comes with cold intolerance, weight gain and slow-relaxing reflexes. A new statin plus gemfibrozil is the obvious trigger here.",
    "Inclusion body myositis":
      "==Inclusion body myositis== is a slow, painless weakness of the forearm flexors and quadriceps in older men. It is not drug-related and does not cause tender muscles.",
  },
  'ic_msk-168d191b83': {
    "Relapse of polymyalgia rheumatica":
      "==A polymyalgia relapse== brings back pain and stiffness with a rising ESR. Her ESR is normal and her weakness is painless.",
    "Polymyositis":
      "==Polymyositis== causes proximal weakness with a raised CK. Her CK is normal, which fits steroid myopathy.",
    "Statin myopathy":
      "==Statin myopathy== causes aching muscles, often with a raised CK. She is not on a statin.",
    "Myasthenia gravis":
      "==Myasthenia gravis== causes fatigable weakness with ptosis and double vision. Steady proximal weakness after a year of prednisone is steroid myopathy.",
  },
  'ic_msk-9989f58de1': {
    "Anti-Jo-1 antibody":
      "==Anti-Jo-1 antibody== tests for antisynthetase myositis with lung disease. Weight gain, cramps and slow-relaxing reflexes point to the thyroid first.",
    "Muscle biopsy":
      "==Muscle biopsy== is invasive and is kept for unexplained myopathy. A simple TSH should come first.",
    "Acetylcholine receptor antibodies":
      "==Acetylcholine receptor antibodies== test for myasthenia gravis, which causes fatigable weakness with a normal CK. Cramps and slow reflexes do not fit.",
    "Electromyography":
      "==Electromyography== can show a myopathy but not its cause. The thyroid should be checked first.",
  },
  'ic_msk-3dbccd1f26': {
    "Muscle biopsy":
      "==Muscle biopsy== confirms inflammatory myopathy but is invasive. Muscle enzymes come first, followed by antibodies, EMG or MRI.",
    "ESR":
      "==ESR== is nonspecific and often normal in myositis. It does not show muscle damage.",
    "Acetylcholine receptor antibodies":
      "==Acetylcholine receptor antibodies== test for myasthenia gravis. Myasthenia does not cause a heliotrope rash or Gottron papules.",
    "Nerve conduction studies":
      "==Nerve conduction studies== look at nerves. Proximal weakness with a skin rash is a muscle problem, shown by CK and aldolase.",
  },
  'ic_msk-03e896d11c': {
    "Start hydroxychloroquine":
      "==Hydroxychloroquine== can help the skin rash of dermatomyositis. It is not the essential next step; cancer screening is.",
    "Thymectomy":
      "==Thymectomy== treats myasthenia gravis and thymoma. It has no role in dermatomyositis.",
    "Stop all exercise permanently":
      "==Stopping all exercise== leads to deconditioning. Supervised exercise is encouraged once inflammation is controlled.",
    "Check HLA-B27":
      "==HLA-B27== is linked to spondyloarthritis. It has no role in dermatomyositis, where an occult malignancy (ovary, lung, gut) must be sought.",
  },
  'ic_msk-2278a15f6b': {
    "High-dose prednisone, 60 mg daily for a month":
      "==Prednisone 60 mg== is the dose for giant cell arteritis. Polymyalgia responds dramatically to 10-20 mg, and a lack of response should prompt a rethink.",
    "Methotrexate alone":
      "==Methotrexate alone== is too slow and weak. It is a steroid-sparing add-on for frequent relapses, not first-line.",
    "NSAIDs only":
      "==NSAIDs== rarely control polymyalgia rheumatica. Low-dose prednisone is the standard.",
    "IV methylprednisolone":
      "==IV methylprednisolone pulses== are for giant cell arteritis with vision loss. She has no headache, jaw pain or visual symptoms.",
  },
  'ic_msk-7305d997c2': {
    "Polymyositis":
      "==Polymyositis== causes proximal weakness with a raised CK. Her strength and CK are normal.",
    "Polymyalgia rheumatica":
      "==Polymyalgia rheumatica== affects people over 50 and raises the ESR. She is 38 with a normal ESR.",
    "Hypothyroidism":
      "==Hypothyroidism== can cause fatigue and aches, but her thyroid tests are normal.",
    "Systemic lupus erythematosus":
      "==Systemic lupus erythematosus== would show a rash, joint swelling, or abnormal counts and a raised ESR. Normal tests with widespread tenderness fit fibromyalgia.",
  },
  'ic_msk-208f3629d0': {
    "Edrophonium test":
      "==Edrophonium (Tensilon) test== is rarely used now because of cardiac risk and false results. Antibody testing confirms myasthenia.",
    "Anti-voltage-gated calcium channel antibodies":
      "==Voltage-gated calcium channel antibodies== point to Lambert-Eaton syndrome, which causes leg weakness that improves with effort and spares the eyes.",
    "Creatine kinase":
      "==Creatine kinase== is normal in myasthenia gravis, a disease of the neuromuscular junction, not the muscle.",
    "MRI of the brain":
      "==Brain MRI== looks for brainstem lesions. It does not confirm myasthenia; a positive ice pack test points to AChR antibodies.",
  },
  'ic_msk-09a465756b': {
    "Nitrofurantoin":
      "==Nitrofurantoin== is safe in myasthenia gravis. It does not block neuromuscular transmission.",
    "Cephalexin":
      "==Cephalexin== is safe in myasthenia gravis. Cephalosporins do not worsen weakness.",
    "Fosfomycin":
      "==Fosfomycin== is safe in myasthenia gravis and is a good single-dose choice for cystitis.",
    "Amoxicillin":
      "==Amoxicillin== is safe in myasthenia gravis. Fluoroquinolones and aminoglycosides are the ones to avoid.",
  },
  'ic_msk-5cb89c478b': {
    "Plasmapheresis every month":
      "==Monthly plasmapheresis== removes antibodies for a few weeks. It is a rescue for crisis or before surgery, not long-term treatment.",
    "Long-term IVIG":
      "==Long-term IVIG== works quickly but briefly. It is used for crisis, not as a lasting fix.",
    "Edrophonium":
      "==Edrophonium== is a very short-acting cholinesterase inhibitor once used as a test. It has no role in treatment.",
    "Botulinum toxin":
      "==Botulinum toxin== blocks acetylcholine release and worsens myasthenia. It is contraindicated.",
  },
  'ic_msk-441bfd0347': {
    "Increase the pyridostigmine dose and observe on the ward":
      "==More pyridostigmine== adds secretions and can cause a cholinergic crisis. An intubated patient needs ICU care and plasmapheresis or IVIG.",
    "Start a fluoroquinolone":
      "==Fluoroquinolones== block neuromuscular transmission and can worsen myasthenia. The chest infection should be treated with a safer antibiotic.",
    "Give magnesium sulfate":
      "==Magnesium sulfate== blocks acetylcholine release at the junction. It worsens myasthenic weakness.",
    "Immediate thymectomy before the weakness progresses":
      "==Thymectomy== is a planned operation once she is stable. Doing it during a crisis is dangerous.",
  },
  'ic_msk-795a0c8fe6': {
    "Postsynaptic nicotinic acetylcholine receptors":
      "==Postsynaptic nicotinic acetylcholine receptor== antibodies cause myasthenia gravis, where weakness gets worse with effort. Improvement with effort points to Lambert-Eaton.",
    "Muscle-specific kinase":
      "==Muscle-specific kinase (MuSK)== antibodies cause a form of myasthenia with bulbar and neck weakness. They do not cause autonomic symptoms or improve with effort.",
    "Sodium channels on the axon":
      "==Axonal sodium channels== are blocked by toxins such as tetrodotoxin. They are not the antibody target in Lambert-Eaton syndrome.",
    "Ryanodine receptors":
      "==Ryanodine receptor== mutations cause malignant hyperthermia under anesthesia. They are not linked to small cell lung cancer.",
  },
  'ic_msk-71a5b07141': {
    "Start nifedipine immediately":
      "==Nifedipine== helps when attacks persist despite keeping warm. Mild primary Raynaud is first managed by avoiding cold and triggers.",
    "Start prednisone":
      "==Prednisone== has no role in primary Raynaud, which is not inflammatory.",
    "Sympathectomy":
      "==Sympathectomy== is for severe, refractory disease with ulcers or gangrene. It is not a first step.",
    "Aspirin and warfarin":
      "==Aspirin and warfarin== are not used for primary Raynaud. There is no clot to treat.",
  },
  'ic_msk-af4736b045': {
    "No tests are needed":
      "==No tests== would miss secondary Raynaud. A new onset in an older man with ulcers and dilated capillaries suggests scleroderma or another disease.",
    "Arterial angiography of both upper limbs only":
      "==Upper limb angiography alone== looks at large vessels. It does not screen for the autoimmune disease behind secondary Raynaud.",
    "Cold provocation test and nailfold capillaroscopy only":
      "==Capillaroscopy alone== shows abnormal capillaries but not which disease. Blood tests are needed to find the cause.",
    "Chest CT only":
      "==Chest CT alone== can show lung disease or a cervical rib. It misses the autoimmune screen.",
  },
  'ic_msk-3fd58d0446': {
    "Heberden nodes":
      "==Heberden nodes== are bony swellings at the DIP joints in osteoarthritis. They are not red, scaly papules and do not come with muscle weakness.",
    "Janeway lesions":
      "==Janeway lesions== are painless red spots on the palms and soles in infective endocarditis. They do not form over the knuckles.",
    "Rheumatoid nodules":
      "==Rheumatoid nodules== are firm lumps over pressure points such as the elbow. They are not flat, violet papules over the knuckles.",
    "Psoriatic plaques":
      "==Psoriatic plaques== are well-defined, silvery-scaled plaques. They do not come with proximal muscle weakness.",
  },
  'ic_msk-a1920fb129': {
    "Malar rash":
      "==Malar rash== of lupus covers the cheeks and nose and spares the nasolabial folds. It does not cause a violet eyelid rash.",
    "Periorbital cellulitis":
      "==Periorbital cellulitis== is hot, tender, usually one-sided swelling with fever. It does not come with proximal weakness and a raised CK.",
    "Seborrheic dermatitis":
      "==Seborrheic dermatitis== causes greasy scale on the scalp, brows and nasal folds. It does not cause a violet eyelid rash or weakness.",
    "Angioedema":
      "==Angioedema== is sudden swelling of the lips, eyes or tongue that settles within days. It is not a persistent violet rash.",
  },
  'ic_msk-18e3c3fc92': {
    "Weight gain":
      "==Weight gain== from steroids improves after they are stopped. It is reversible.",
    "High blood glucose":
      "==High blood glucose== from steroids settles when they are stopped. It is reversible.",
    "Mood changes":
      "==Mood changes== such as euphoria or irritability resolve after stopping. They are reversible.",
    "Neutrophilia":
      "==Neutrophilia== is a harmless lab effect from demargination. It is reversible and needs no checks.",
  },
  'ic_msk-6b7fbfb1b7': {
    "With breakfast and a glass of milk to protect the stomach":
      "==Taking it with breakfast and milk== blocks absorption, which is already poor. Calcium and food bind the drug.",
    "At bedtime, lying down, to reduce reflux symptoms":
      "==Lying down after the dose== lets the tablet sit in the esophagus and cause ulcers. She must stay upright for 30 minutes.",
    "With calcium supplements":
      "==Calcium supplements== bind alendronate and block absorption. They are taken at a different time of day.",
    "Crushed in yogurt":
      "==Crushing it into yogurt== exposes the esophagus to the drug and the food blocks absorption. It is swallowed whole with plain water.",
  },
  'ic_msk-c54a31d96d': {
    "Alendronate":
      "==Alendronate== is cleared by the kidneys and is avoided when creatinine clearance is below 35 mL/min. Denosumab is not renally cleared.",
    "Zoledronic acid":
      "==Zoledronic acid== can cause acute kidney injury and is avoided when creatinine clearance is below 35 mL/min.",
    "Risedronate":
      "==Risedronate== is renally cleared and is avoided when creatinine clearance is below 30 mL/min.",
    "Ibandronate":
      "==Ibandronate== is renally cleared and is avoided when creatinine clearance is below 30 mL/min.",
  },
  'ic_msk-f1e6c23def': {
    "Osteonecrosis of the jaw only":
      "==Osteonecrosis of the jaw== is linked to bisphosphonates and denosumab. Raloxifene, the drug that lowers breast cancer risk, does not cause it.",
    "Hypercalcemia":
      "==Hypercalcemia== is a risk with teriparatide. Raloxifene does not raise calcium.",
    "Atypical femur fracture":
      "==Atypical femur fractures== are a risk of long-term bisphosphonates. They are not linked to raloxifene.",
    "Kidney stones":
      "==Kidney stones== are not a side effect of raloxifene. Its key risks are venous clots, hot flashes and leg cramps.",
  },
  'ic_msk-7b678d1dce': {
    "Double the dose":
      "==Doubling the dose== adds side effects without extra fracture protection.",
    "Switch to teriparatide":
      "==Teriparatide== is an anabolic drug for very high fracture risk or fractures on therapy. A stable patient without fractures does not need it.",
    "Continue it for life at the same dose":
      "==Lifelong use at the same dose== raises the risk of jaw osteonecrosis and atypical femur fractures. After 5 years, low-risk patients can pause.",
    "Add raloxifene":
      "==Adding raloxifene== brings clot risk without a reason. Her bone density is stable.",
  },
  'ic_msk-ed019a3c61': {
    "Jaw metastasis from the breast cancer":
      "==Jaw metastasis== is possible in breast cancer, but exposed bone that will not heal after an extraction on IV zoledronic acid is classic drug-related osteonecrosis.",
    "Dry socket":
      "==Dry socket== is a painful empty socket that heals within 1-2 weeks. It does not leave bone exposed for 2 months.",
    "Actinomycosis":
      "==Actinomycosis== causes a firm jaw swelling with draining sinuses and sulfur granules. It is not exposed bone after an extraction.",
    "Osteosarcoma":
      "==Osteosarcoma of the jaw== is rare and presents as a growing mass. It is not linked to zoledronic acid or extraction.",
  },
  'ic_msk-676e544e63': {
    "Lipoma":
      "==Lipoma== is usually small, soft and superficial. A deep mass over 5 cm that keeps growing is a sarcoma until proven otherwise.",
    "Ganglion cyst":
      "==Ganglion cyst== sits next to a joint or tendon sheath, most often at the wrist. It does not form deep in the thigh.",
    "Myositis ossificans":
      "==Myositis ossificans== forms in a muscle after a bruise, and the mass matures and shrinks over weeks. There is no injury here.",
    "Hematoma":
      "==Hematoma== follows trauma and shrinks over time. A painless, slowly enlarging deep mass suggests sarcoma.",
  },
  'ic_msk-c1bc1f8512': {
    "Osteosarcoma":
      "==Osteosarcoma== is a destructive metaphyseal lesion with a sunburst pattern and Codman triangle. Its pain is not relieved by NSAIDs.",
    "Ewing sarcoma":
      "==Ewing sarcoma== causes a lytic shaft lesion with onion-skin periosteal reaction, often with fever. It is not a small lucent spot in dense bone.",
    "Osteomyelitis":
      "==Osteomyelitis== causes fever, raised markers and lytic change. Night pain relieved by ibuprofen is classic for osteoid osteoma.",
    "Osteochondroma":
      "==Osteochondroma== is a painless bony outgrowth pointing away from the joint. It does not cause night pain.",
  },
  'ic_msk-b69d09c935': {
    "Ewing sarcoma":
      "==Ewing sarcoma== affects the diaphysis with an onion-skin periosteal reaction. A metaphyseal sunburst lesion with Codman triangle is osteosarcoma.",
    "Osteoid osteoma":
      "==Osteoid osteoma== is a small lucent nidus with dense surrounding bone and NSAID-relieved night pain. It is not destructive.",
    "Giant cell tumor":
      "==Giant cell tumor== affects adults aged 20-40 at the epiphysis, with a soap-bubble appearance. The growth plate is still open in a 14-year-old.",
    "Osteomyelitis":
      "==Osteomyelitis== can lift the periosteum, but it does not form a sunburst of new bone.",
  },
  'ic_msk-053ac67d6f': {
    "Osteosarcoma":
      "==Osteosarcoma== involves the metaphysis with a sunburst pattern and Codman triangle. A diaphyseal lesion with onion-skin layers points to Ewing.",
    "Osteomyelitis":
      "==Osteomyelitis== can mimic Ewing with fever and a high white count. An onion-skin reaction in the shaft of a white boy points to Ewing, confirmed by biopsy.",
    "Langerhans cell histiocytosis":
      "==Langerhans cell histiocytosis== causes punched-out lytic lesions, often in the skull, in younger children. It does not cause onion-skin layering.",
    "Osteoid osteoma":
      "==Osteoid osteoma== is a small lesion with NSAID-relieved night pain. It does not cause fever or a high white count.",
  },
  'ic_msk-e038dceb81': {
    "Ewing sarcoma":
      "==Ewing sarcoma== affects the shaft with an onion-skin periosteal reaction. This metaphyseal lesion forms new bone in a sunburst pattern.",
    "Osteoid osteoma":
      "==Osteoid osteoma== is a small lucent nidus relieved by NSAIDs. It does not cause a large destructive lesion.",
    "Osteomyelitis":
      "==Osteomyelitis== causes fever and lytic change. It does not form tumor bone in a sunburst pattern.",
    "Giant cell tumor of bone":
      "==Giant cell tumor of bone== affects adults at the epiphysis with a soap-bubble look. A 15-year-old with a metaphyseal lesion fits osteosarcoma.",
  },
  'ic_msk-1ff8e1b143': {
    "Neisseria gonorrhoeae":
      "==Neisseria gonorrhoeae== causes acute septic arthritis, tenosynovitis and skin pustules in sexually active young adults. It is not a cause of late, low-grade implant infection.",
    "Streptococcus pneumoniae":
      "==Streptococcus pneumoniae== rarely infects prosthetic joints. When it does, the illness is acute with fever, not a slow sinus months later.",
    "Escherichia coli":
      "==Escherichia coli== is an uncommon cause of prosthetic infection and usually presents acutely, often seeded from the urinary tract.",
    "Pseudomonas aeruginosa":
      "==Pseudomonas aeruginosa== is uncommon and not typical of an indolent infection. Skin organisms that form biofilm, such as coagulase-negative staphylococci, cause late loosening.",
  },
  'ic_msk-59ef44c70d': {
    "IV antibiotics alone for 6 weeks with the implant in place":
      "==IV antibiotics alone== cannot clear bacteria living in the biofilm on a chronically infected implant. The prosthesis has to come out.",
    "Arthroscopic washout only":
      "==Arthroscopic washout== may be tried for very early infection with a stable implant. It does not cure a chronic infection.",
    "Amputation":
      "==Amputation== is a last resort when infection cannot be controlled any other way. It is not the usual treatment.",
    "Steroid injection":
      "==A steroid injection== suppresses immunity and would worsen an infection.",
  },
  'ic_msk-8995feff2d': {
    "Elevate the leg above the heart and observe":
      "==Elevating the leg above the heart== lowers arterial pressure and worsens perfusion of the compartment. The limb is kept at heart level while fasciotomy is arranged.",
    "More opioids and recheck in 6 hours":
      "==More opioids and a recheck in 6 hours== mask the key symptom and let muscle and nerve die. Pain out of proportion with pain on passive stretch needs surgery now.",
    "Arterial angiography":
      "==Arterial angiography== looks for an arterial injury. Pulses usually stay present in compartment syndrome, so a normal pulse does not exclude it.",
    "Tighten the cast":
      "==Tightening the cast== raises compartment pressure further. Casts and dressings should be split and removed.",
  },
  'ic_msk-6b83a137d8': {
    "Compartment pressure value":
      "==Compartment pressure== helps make the diagnosis when the exam is unclear. The outcome depends on how quickly the compartment is opened.",
    "Patient age":
      "==Patient age== does not decide how much muscle survives. Delay to fasciotomy does.",
    "Type of fracture":
      "==Fracture type== matters less than the time to fasciotomy. Muscle dies after about 6 hours of ischemia.",
    "Presence of pulses":
      "==Presence of pulses== is misleading, because pulses are often present until very late. They do not predict outcome.",
  },
  'ic_msk-7965358bf3': {
    "Deep vein thrombosis":
      "==Deep vein thrombosis== causes gradual leg swelling and aching. It does not cause a tense, very painful compartment right after reperfusion.",
    "Graft thrombosis with recurrent ischemia":
      "==Graft thrombosis== returns the leg to a cold, pale, pulseless state. A tense, swollen calf after reperfusion is compartment syndrome.",
    "Cellulitis":
      "==Cellulitis== develops over days with redness, warmth and fever. It does not follow surgery within hours.",
    "Gout":
      "==Gout== can flare after surgery, but it causes a hot joint, not a tense calf compartment.",
  },
  'ic_msk-d1dfb901f3': {
    "MRI at rest":
      "==MRI at rest== is normal in chronic exertional compartment syndrome. The pressure rise only happens during exercise.",
    "Bone scan":
      "==Bone scan== looks for stress fractures, which cause point tenderness and pain that persists after exercise.",
    "Ankle-brachial index before and after exercise":
      "==Ankle-brachial index== tests for arterial disease such as popliteal entrapment. It does not measure compartment pressure.",
    "Nerve conduction studies":
      "==Nerve conduction studies== are normal at rest. They do not show the exercise-induced pressure rise.",
  },
  'ic_msk-b41225f6d3': {
    "Osteomyelitis":
      "==Osteomyelitis== usually spreads from an overlying ulcer and destroys bone. It does not cause new bone with fragments and joint collapse.",
    "Gout":
      "==Gout== causes attacks of a hot, painful joint with punched-out erosions. It does not collapse the midfoot.",
    "Osteoarthritis":
      "==Osteoarthritis== develops slowly with joint space loss and osteophytes. It does not cause this rapid fragmentation and dislocation.",
    "Rheumatoid arthritis":
      "==Rheumatoid arthritis== causes symmetric small-joint disease with erosions and osteopenia. It does not cause a painless collapsed midfoot.",
  },
  'ic_msk-f944b0817e': {
    "IV antibiotics":
      "==IV antibiotics== treat infection, which has been excluded. Acute Charcot is inflammatory, not infectious.",
    "Surgical realignment and fusion of the foot now":
      "==Surgical fusion== in the acute phase fails because the bone is soft and inflamed. Surgery is for chronic, unstable deformity.",
    "Walk on it as tolerated":
      "==Walking on it== speeds the collapse and deformity. The foot must be offloaded until the inflammation settles.",
    "Oral colchicine":
      "==Oral colchicine== treats gout. A warm foot with neuropathy and no infection is acute Charcot, treated by offloading.",
  },
  'ic_msk-386ecac2be': {
    "Repeat surgery":
      "==Repeat surgery== does not treat complex regional pain syndrome and can make it worse.",
    "Long-term opioids":
      "==Long-term opioids== are not recommended and do not treat CRPS. Movement-based therapy is the core treatment.",
    "Immobilize the hand in a cast until the swelling settles":
      "==Immobilizing the hand== worsens CRPS. Early, graded movement and desensitization are key.",
    "Antibiotics":
      "==Antibiotics== treat infection. Burning pain with sweating, color change and patchy osteopenia after a fracture is CRPS.",
  },
  'ic_msk-74551022a1': {
    "Acute stump pain":
      "==Acute stump pain== is felt in the remaining limb at the wound. Pain felt in the missing foot is phantom pain.",
    "Post-traumatic neuroma":
      "==A post-traumatic neuroma== causes sharp focal pain at the stump, often months later. It is not felt in the missing foot.",
    "Ischemic stump pain":
      "==Ischemic stump pain== is felt in the stump with poor wound healing. It is not felt in the removed foot.",
    "Stump infection":
      "==Stump infection== causes a red, warm, painful stump with fever. It is not felt in the missing foot.",
  },
  'ic_msk-09f6b66a4d': {
    "Multiple myeloma":
      "==Multiple myeloma== causes punched-out skull lesions in older adults. It does not occur in a 4-year-old.",
    "Ewing sarcoma":
      "==Ewing sarcoma== affects long bones with an onion-skin reaction. It does not cause diabetes insipidus or a scalp rash.",
    "Neuroblastoma":
      "==Neuroblastoma== causes an abdominal mass and can spread to bone and orbit. It does not cause a scaly scalp rash with diabetes insipidus.",
    "Hyperparathyroidism":
      "==Hyperparathyroidism== causes salt-and-pepper skull changes and bone loss. It does not cause a scalp rash with diabetes insipidus in a child.",
  },
  'ic_msk-4537482c3c': {
    "Urgent biopsy to exclude soft tissue sarcoma":
      "==Urgent biopsy== can mislead early, because immature myositis ossificans looks like sarcoma under the microscope. The injury and peripheral calcification are typical.",
    "Surgical excision now":
      "==Early surgical excision== raises the risk of recurrence. Surgery is kept for a mature, troublesome lesion after 6-12 months.",
    "IV antibiotics":
      "==IV antibiotics== are for infection. There is no fever and the mass followed a direct blow.",
    "Bisphosphonates":
      "==Bisphosphonates== are not standard treatment. Gentle movement and NSAIDs let it mature and shrink.",
  },
  'ic_msk-2868c2fe3e': {
    "Surgical excision immediately":
      "==Immediate surgical excision== is for painful or troublesome cysts, and they can recur. Many resolve without treatment.",
    "Needle biopsy for cancer":
      "==Needle biopsy== is not needed. A transilluminating, rubbery cyst at the back of the wrist is a benign ganglion.",
    "Antibiotics":
      "==Antibiotics== treat infection. A painless, cool cyst is not infected.",
    "Steroid injection into the wrist joint":
      "==Steroid injection into the wrist joint== is not the treatment and adds risk. Observation is first-line.",
  },
  'ic_msk-75454523d4': {
    "Hematogenous osteomyelitis of the tarsal bones":
      "==Hematogenous osteomyelitis== is rare in adult feet; diabetic osteomyelitis spreads from an ulcer. It does not cause a painless collapse of the arch.",
    "Gouty tophi eroding the midfoot":
      "==Gouty tophi== can erode bone, but gout attacks are very painful. A painless rocker-bottom foot points to neuropathy.",
    "Arterial occlusion with dry gangrene":
      "==Dry gangrene== from arterial occlusion causes black, shriveled tissue. It does not collapse the arch.",
    "Rheumatoid destruction of the tarsal joints":
      "==Rheumatoid destruction== is painful and symmetric, usually beginning in the small joints of the hands and feet. It does not cause a painless collapsed midfoot.",
  },
  'ic_msk-5f40504c3a': {
    "Small round blue cells that stain for CD99":
      "==CD99-positive small round blue cells== are Ewing sarcoma, a long-bone tumor with onion-skin layering. It does not cause diabetes insipidus.",
    "Sheets of monoclonal plasma cells":
      "==Monoclonal plasma cells== are multiple myeloma, a disease of older adults. It does not occur in a 5-year-old.",
    "Multinucleated giant cells in a stroma":
      "==Multinucleated giant cells in a stroma== are a giant cell tumor of bone, which affects adults at the ends of long bones.",
    "Reed-Sternberg cells in a mixed infiltrate":
      "==Reed-Sternberg cells== are Hodgkin lymphoma, which presents with painless lymph nodes. It does not cause skull lesions with diabetes insipidus.",
  },
  'ic_msk-80fb21216a': {
    "Osteosarcoma":
      "==Osteosarcoma== has no history of a direct blow and forms bone in a sunburst pattern from the metaphysis. Myositis ossificans calcifies from the outside in.",
    "Ewing sarcoma":
      "==Ewing sarcoma== causes a lytic shaft lesion with onion-skin periosteal reaction, often with fever. It does not follow a thigh bruise.",
    "Soft tissue abscess":
      "==A soft tissue abscess== causes fever, redness and a fluctuant mass. It does not calcify within weeks.",
    "Deep vein thrombosis":
      "==Deep vein thrombosis== causes calf or thigh swelling. It does not form a calcified mass in muscle.",
  },
  'ic_msk-9232ce111c': {
    "Bracing":
      "==Bracing== is not needed for physiologic bowing, which corrects by age 2-3. It is kept for rare pathologic cases such as early Blount disease.",
    "X-ray of both legs":
      "==X-rays of both legs== are needed only for asymmetric, severe or persistent bowing, short stature or a lateral thrust. None is present.",
    "Vitamin D and calcium":
      "==Vitamin D and calcium== treat rickets, which causes short stature and wide wrists. Her growth is normal and the bowing is symmetric.",
    "Surgical correction":
      "==Surgical correction== is for severe Blount disease or persistent deformity. Normal toddler bowing straightens on its own.",
  },
  'ic_msk-caee1b56f9': {
    "Skeletal survey for abuse":
      "==A skeletal survey for abuse== is not needed for a toddler fracture with a matching story of a twisting fall. Red flags would be no story, multiple fractures or a non-walking infant.",
    "Genetic testing for osteogenesis imperfecta":
      "==Genetic testing for osteogenesis imperfecta== is for repeated low-trauma fractures, blue sclerae or hearing loss. One typical toddler fracture does not suggest it.",
    "Surgical fixation":
      "==Surgical fixation== is not needed. A thin spiral fracture of the distal tibia heals well with a cast or boot.",
    "Bone scan":
      "==A bone scan== helps when the X-ray is normal and a fracture is still suspected. The X-ray already shows it.",
  },
  'ic_msk-bcd66fb817': {
    "Hip X-ray":
      "==Hip X-ray== is not useful before 4-6 months because the femoral head has not ossified. Ultrasound is the imaging test in young infants.",
    "Reassure and recheck at 6 months":
      "==Reassuring and rechecking at 6 months== lets a dislocatable hip go untreated. A positive Ortolani test needs prompt referral and a Pavlik harness.",
    "Double diapering":
      "==Double diapering== does not hold the hip in place and is not an effective treatment.",
    "Hip ultrasound at 6 months":
      "==Hip ultrasound at 6 months== is too late; by then the femoral head ossifies and X-ray is preferred. A positive exam needs referral now.",
  },
  'ic_msk-f39bde6daf': {
    "Hip X-ray at 2 weeks for every newborn":
      "==Routine hip X-ray at 2 weeks== is not useful, because the femoral head is still cartilage. X-ray is used after 4-6 months.",
    "No screening is needed":
      "==No screening== ignores the risk factor. Breech birth raises DDH risk even with a normal exam, so ultrasound is advised.",
    "MRI at 1 year":
      "==MRI at 1 year== is not a screening test and needs sedation. It is also far too late.",
    "X-ray at 2 years":
      "==X-ray at age 2== is far too late. Treatment works best when DDH is found in the first months.",
  },
  'ic_msk-169126a5ad': {
    "Slipped capital femoral epiphysis":
      "==Slipped capital femoral epiphysis== affects obese adolescents aged 10-16. A 6-year-old with a slow, painless limp fits Perthes.",
    "Transient synovitis":
      "==Transient synovitis== lasts days after a viral illness and resolves. It does not cause 2 months of limp with limited rotation.",
    "Septic arthritis":
      "==Septic arthritis== causes fever, an acutely painful hip and refusal to bear weight. He is well, with a slow onset.",
    "Juvenile idiopathic arthritis":
      "==Juvenile idiopathic arthritis== usually involves several joints with morning stiffness and swelling. One hip with limited abduction and a normal early X-ray suggests Perthes.",
  },
  'ic_msk-3205699ae3': {
    "Knee MRI":
      "==Knee MRI== looks in the wrong place. Hip disease such as SCFE often presents as knee pain through the obturator nerve.",
    "Knee X-ray":
      "==Knee X-ray== is normal because the knee is not the problem. Limited hip internal rotation points to the hip.",
    "Reassurance":
      "==Reassurance== risks missing SCFE, which can progress to a severe slip and osteonecrosis.",
    "Physical therapy":
      "==Physical therapy== can worsen an unstable slip. The hip must be imaged first.",
  },
  'ic_msk-cd33696485': {
    "Septic arthritis":
      "==Septic arthritis== is not more likely in hypothyroidism. Endocrine SCFE is more often bilateral.",
    "Osteosarcoma":
      "==Osteosarcoma== risk is not raised by hypothyroidism.",
    "Perthes disease":
      "==Perthes disease== is avascular necrosis of the femoral head in younger children. It is a separate disease, not a feature of endocrine SCFE.",
    "No complications":
      "==No complications== is wrong. Atypical SCFE (young age, endocrine cause) carries a higher risk of bilateral slips and complications.",
  },
  'ic_msk-6c9722dce0': {
    "Serial casting":
      "==Serial casting== is for rigid feet such as clubfoot or a stiff metatarsus adductus. This forefoot corrects easily.",
    "Surgery at 3-6 months":
      "==Surgery== is not needed for flexible metatarsus adductus, which resolves on its own in most children.",
    "Pavlik harness":
      "==A Pavlik harness== treats developmental dysplasia of the hip. It does not affect the foot.",
    "Bracing at night":
      "==Night bracing== is not needed for a flexible foot that straightens with gentle pressure.",
  },
  'ic_msk-47768adcec': {
    "Reassurance only":
      "==Reassurance alone== leaves a rigid clubfoot untreated. It will not correct on its own.",
    "Surgery in the first week":
      "==Surgery in the first week== is not first-line. The Ponseti method of casting comes first, with a small Achilles tenotomy if needed.",
    "Stretching exercises by parents, then reassess at age 2":
      "==Stretching by parents and reassessing at 2== delays effective treatment. Casting works best when started in the first weeks.",
    "Pavlik harness":
      "==A Pavlik harness== treats hip dysplasia. It does not correct a clubfoot.",
  },
  'ic_msk-f0315a4f5c': {
    "Juvenile idiopathic arthritis":
      "==Juvenile idiopathic arthritis== causes morning stiffness and joint swelling. Normal running in the morning with no swelling argues against it.",
    "Osteoid osteoma":
      "==Osteoid osteoma== causes focal night pain in one bone, relieved by NSAIDs. Pain in both calves after activity fits growing pains.",
    "Leukemia":
      "==Leukemia== causes fever, pallor, bruising, bone pain and abnormal counts. His exam and growth are normal.",
    "Restless legs syndrome":
      "==Restless legs syndrome== causes an urge to move the legs at rest, relieved by moving. It does not make a child wake crying.",
  },
  'ic_msk-65fa699e54': {
    "Cystic hygroma":
      "==Cystic hygroma== is a soft, fluctuant lymphatic malformation that transilluminates. This lump is firm and does not.",
    "Branchial cleft cyst":
      "==Branchial cleft cyst== is a smooth lump along the front of the sternocleidomastoid. It does not cause a head tilt.",
    "Thyroglossal duct cyst":
      "==Thyroglossal duct cyst== is a midline lump that rises with swallowing or tongue protrusion. This lump is lateral, in the muscle.",
    "Cervical lymphadenitis":
      "==Cervical lymphadenitis== is a tender, warm node, often with fever. A firm lump in the muscle with a head tilt is torticollis.",
  },
  'ic_msk-4532f35cc1': {
    "Hip aspiration":
      "==Hip aspiration== is for suspected septic arthritis. He is afebrile, well and bearing weight, with normal tests.",
    "IV antibiotics":
      "==IV antibiotics== are not needed without infection. Transient synovitis is a self-limited post-viral inflammation.",
    "Non-weight bearing and a cast":
      "==Non-weight bearing and a cast== are not needed. It settles in days with rest and NSAIDs.",
    "Surgical pinning":
      "==Surgical pinning== treats SCFE in adolescents. His X-ray is normal.",
  },
  'ic_msk-4da2cda096': {
    "Rest and NSAIDs":
      "==Rest and NSAIDs== suit transient synovitis. He meets all four Kocher criteria (fever, no weight bearing, high ESR, high white count), so septic arthritis must be excluded.",
    "MRI of the hip":
      "==MRI of the hip== delays diagnosis and often needs sedation. Aspiration gives the answer and guides treatment.",
    "Repeat labs in 24 hours":
      "==Repeating labs in 24 hours== risks cartilage destruction and osteonecrosis. Septic arthritis is an emergency.",
    "Oral antibiotics and discharge":
      "==Oral antibiotics and discharge== are unsafe. He needs aspiration, IV antibiotics and often surgical washout.",
  },
  'ic_msk-396db21bbe': {
    "Being male":
      "==Being male== is not a risk factor for progression. Girls are more likely to have curves that progress.",
    "A curve under 10 degrees on the first X-ray":
      "==A curve under 10 degrees== is less likely to progress. Her curve is 28 degrees.",
    "Completed growth":
      "==Completed growth== lowers the risk, because curves progress mainly during the growth spurt.",
    "Back pain":
      "==Back pain== is not a risk factor for progression. Pain is a red flag for another cause.",
  },
  'ic_msk-4da4fe2ac5': {
    "Observation every 6 months":
      "==Observation== is for curves under about 25 degrees. A 35-degree curve in a growing child needs a brace.",
    "Surgical spinal fusion":
      "==Surgical spinal fusion== is for curves of about 45-50 degrees or more. Her curve is smaller.",
    "Physical therapy alone":
      "==Physical therapy alone== does not stop curve progression.",
    "MRI of the spine":
      "==MRI of the spine== is for red flags such as pain, neurologic signs or a left thoracic curve. Her curve is painless and typical.",
  },
  'ic_msk-f31bb358fd': {
    "Observation every 6 months":
      "==Observation== is unsafe with back pain, rapid progression and brisk reflexes. These are red flags for a cord lesion such as syrinx or tumor.",
    "Bracing":
      "==Bracing== before imaging could miss a cord problem that needs neurosurgery.",
    "Physical therapy":
      "==Physical therapy== does not address a possible cord lesion.",
    "Repeat X-ray in 1 year":
      "==Repeating the X-ray in 1 year== is far too long. Neurologic signs need MRI now.",
  },
  'ic_msk-60e24128fb': {
    "Mild asthma":
      "==Mild asthma== is not a contraindication to strength training. Exercise is encouraged with good asthma control.",
    "Being under 12 years old and prepubertal":
      "==Being prepubertal== is not a contraindication. Supervised strength training with light weights is safe in children.",
    "Flat feet":
      "==Flat feet== are not a contraindication to strength training.",
    "Previous ankle sprain":
      "==A previous ankle sprain== is not a contraindication. Strength training may even help prevent re-injury.",
  },
  'ic_msk-52ef48078e': {
    "Skeletal survey for abuse":
      "==A skeletal survey for abuse== is not needed for a toddler fracture with a matching story of a twisting fall while walking.",
    "Open reduction and internal fixation":
      "==Open reduction and internal fixation== is not needed. Toddler fractures are stable and heal well in a cast or boot.",
    "IV antibiotics":
      "==IV antibiotics== are for osteomyelitis or septic arthritis. He is afebrile and well, and the X-ray shows a fracture.",
    "Aspiration of the hip":
      "==Hip aspiration== is for suspected septic arthritis. The problem is a tibial fracture, not the hip.",
  },
  'ic_msk-c316f5399a': {
    "Slipped capital femoral epiphysis":
      "==Slipped capital femoral epiphysis== affects obese adolescents aged 10-16. A 6-year-old with flattening of the femoral head has Perthes.",
    "Transient synovitis":
      "==Transient synovitis== lasts days and the X-ray is normal. Two months of limp with changes on X-ray is Perthes.",
    "Septic arthritis of the hip":
      "==Septic arthritis of the hip== causes fever and an acutely painful hip with refusal to bear weight. He is afebrile with a slow onset.",
    "Developmental dysplasia of the hip":
      "==Developmental dysplasia of the hip== is found in infancy with a shallow acetabulum. It does not begin as a limp at age 6.",
  },
  'ic_msk-81d4a5f634': {
    "Hip spica cast for 8 weeks":
      "==A hip spica cast== is not used for SCFE and risks chondrolysis and further slipping. The epiphysis must be pinned.",
    "Physical therapy and NSAIDs":
      "==Physical therapy and NSAIDs== can worsen the slip. SCFE is a surgical problem.",
    "Pavlik harness":
      "==A Pavlik harness== is for infant hip dysplasia. It has no role in an adolescent.",
    "Observation and repeat X-ray in 6 weeks":
      "==Observation with repeat X-ray== risks further slipping and osteonecrosis. He needs non-weight bearing and urgent pinning.",
  },
};
