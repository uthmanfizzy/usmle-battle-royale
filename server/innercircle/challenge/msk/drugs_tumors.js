'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Bone Drugs & Tumors (notes pp. 704-707).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "bisphosphonate-holiday", topic: "Bisphosphonate duration", page: 705, kind: "escalation",
    stem: "A 68-year-old woman comes for review of her osteoporosis. Five years ago a DXA scan showed a femoral neck T-score of -2.6 and she started oral alendronate weekly, which she has taken reliably with water on an empty stomach. She has never had a fracture, does not smoke, drinks rarely and walks daily. She has no family history of hip fracture and has not taken glucocorticoids. Her height is unchanged from 5 years ago. She has recently had a dull ache in her left thigh when she walks.\nRepeat DXA: femoral neck T-score -2.1. Lumbar spine T-score -1.8.\nCalcium, 25-hydroxyvitamin D and creatinine: normal.\nShe asks whether she should keep taking the tablet for life.",
    options: ["Stop alendronate and image the left femur", "Continue alendronate indefinitely at the same dose", "Switch from alendronate to teriparatide injections", "Change to IV zoledronic acid once yearly instead", "Add raloxifene to alendronate for extra benefit"],
    why: [
      "Indefinite use would raise the risk of atypical femoral fractures without much added benefit in a low-risk patient.",
      "Teriparatide is reserved for severe osteoporosis or fractures despite therapy.",
      "Zoledronic acid would continue bisphosphonate exposure and carry the same atypical fracture risk.",
      "Raloxifene is less effective than bisphosphonates and adds DVT risk; it is not used in combination here.",
    ],
    near: 1,
    closest: "Osteoporosis is chronic, so lifelong treatment seems logical. But after about 5 years most experts stop bisphosphonates in lower-risk patients, because prolonged use raises the risk of atypical femoral fractures. Her new thigh ache is a warning sign of an atypical fracture, so the femur should be imaged.",
    steps: [
      "She has taken alendronate for 5 years with improved bone density and no fractures.",
      "She has no additional high-risk features.",
      "Prolonged bisphosphonate use raises the risk of atypical femoral fractures.",
      "Stop the drug (a drug holiday) and image the femur because of her thigh pain.",
    ],
    reason: "Bisphosphonates are first-line for osteoporosis, taken with water on an empty stomach and avoided in renal impairment. Atypical fractures are possible with prolonged use, so most experts recommend discontinuation after 5 years. Teriparatide is for severe osteoporosis; raloxifene is less effective and raises DVT risk.",
    clue: "Five years of alendronate, improved T-score and a new thigh ache.",
    noise: [
      "A T-score still below -1 does not by itself mean she must continue.",
      "Normal vitamin D and calcium mean no secondary cause needs correcting.",
    ],
    take: "After ~5 years of bisphosphonate in a lower-risk patient: drug holiday; thigh pain = image for atypical fracture.",
  },
  {
    c: "onj-zoledronate", topic: "Osteonecrosis of the jaw", page: 705, kind: "complication",
    stem: "A 66-year-old man with multiple myeloma receives monthly IV zoledronic acid and has taken dexamethasone with each chemotherapy cycle. Ten weeks ago he had a lower molar extracted. Since then the socket has not healed and he has a dull ache in the jaw. He has no fever, trismus or facial swelling, and he is eating normally. Temperature is 37.0 C. Inside the mouth, yellow-white bone is exposed in the extraction socket of the left mandible, with mild surrounding redness and no pus. The neighboring molar is slightly loose. There are no cervical lymph nodes.\nWBC: 5,800/mm3. Calcium: 9.2 mg/dL.\nPanoramic x-ray: poorly defined lucency around the socket without a sequestrum.\nHis dentist suspects a dry socket.",
    options: ["Bisphosphonate-related osteonecrosis of the jaw", "Alveolar osteitis (dry socket) after the extraction", "Acute pyogenic osteomyelitis of the mandible", "A new myeloma deposit in the mandible", "Cervicofacial actinomycosis from the extraction"],
    why: [
      "Dry socket typically causes severe pain 2-4 days after extraction and resolves within 1-2 weeks.",
      "Acute osteomyelitis would cause fever, swelling and pus, which he does not have.",
      "A myeloma deposit would be considered if there were a lytic lesion without exposed bone.",
      "Actinomycosis causes a hard swelling with draining sinuses and sulfur granules.",
    ],
    near: 1,
    closest: "A painful, unhealed extraction socket sounds like dry socket. But dry socket appears within days and heals in 1-2 weeks, whereas this man has exposed bone for 10 weeks. High-dose IV bisphosphonate, a dental extraction, steroids and malignancy are all risk factors for osteonecrosis of the jaw, which is managed with oral hygiene, antibacterial rinses and antibiotics or debridement as needed.",
    steps: [
      "He receives high-dose IV zoledronic acid for myeloma, with concurrent steroids.",
      "A dental extraction preceded the problem.",
      "Exposed bone persists for 10 weeks with mild pain and a loose tooth.",
      "That indolent course fits bisphosphonate-related osteonecrosis of the jaw.",
    ],
    reason: "Risk factors for bisphosphonate-related osteonecrosis of the jaw include high-dose parenteral bisphosphonates, dental procedures such as extractions, concurrent glucocorticoids and malignancy. It causes chronic indolent symptoms with mild pain and swelling, exposed bone, loosening of teeth and pathologic fractures. Management is oral hygiene, antibacterial rinses, and antibiotics and debridement as needed.",
    clue: "Exposed jaw bone for weeks after extraction on IV zoledronic acid.",
    noise: [
      "Normal calcium and WBC make active myeloma bone disease and infection less likely.",
      "The dentist's dry socket label is the trap.",
    ],
    take: "Exposed jaw bone after extraction on IV bisphosphonate: osteonecrosis of the jaw.",
  },
  {
    c: "sarcoma-core-biopsy", topic: "Soft tissue sarcoma", page: 705, kind: "sequence",
    stem: "A 52-year-old man noticed a lump in the back of his right thigh 4 months ago. It does not hurt but has grown from the size of a grape to the size of a small orange. He has no fever, weight loss or history of trauma to the area. The mass is 8 cm, firm, deep to the fascia and fixed to underlying muscle. The overlying skin is normal and there are no enlarged inguinal nodes. Knee and hip movements are full.\nUltrasound: solid, heterogeneous, vascular mass within the hamstring compartment.\nMRI: 8 cm deep intramuscular mass with heterogeneous enhancement; no bone involvement.\nA general surgeon offers to shell it out next week because it looks well circumscribed on MRI.",
    options: ["Core needle biopsy, then staging CT of the chest", "Excision by the general surgeon next week", "Repeat ultrasound in 3 months to judge growth", "PET-CT and chemotherapy, then a biopsy afterward", "Fine-needle aspiration and observation if benign"],
    why: [
      "Shelling out the mass would only be acceptable for a small superficial lump; an unplanned excision of a sarcoma contaminates the field and worsens outcomes.",
      "Watchful follow-up suits small superficial masses, not a growing deep mass larger than 5 cm.",
      "Treatment before a tissue diagnosis would be inappropriate; staging follows the pathologic diagnosis.",
      "FNA rarely gives enough tissue to grade a sarcoma, so a core biopsy is needed.",
    ],
    near: 1,
    closest: "The mass looks well circumscribed, so excision seems both diagnostic and curative. But a growing, painless, deep extremity mass over 5 cm must be treated as a soft tissue sarcoma until proven otherwise. Unplanned excision contaminates tissue planes and compromises limb-sparing surgery. A planned core biopsy comes first, then staging imaging of the chest once the diagnosis is confirmed.",
    steps: [
      "A gradually enlarging, painless deep mass larger than 5 cm suggests soft tissue sarcoma.",
      "MRI defines the local extent but cannot give a tissue diagnosis.",
      "A planned core needle biopsy confirms the histology and grade.",
      "Once pathology confirms sarcoma, image the chest for metastases to stage it.",
    ],
    reason: "A gradually enlarging, painless mass within an extremity should raise concern for soft tissue sarcoma. After the pathologic diagnosis has been confirmed, imaging is performed to look for metastatic disease, which guides staging and treatment planning.",
    clue: "Painless, enlarging, deep 8-cm thigh mass.",
    noise: [
      "A well-circumscribed MRI appearance is reassuring but common in sarcomas.",
      "The absence of pain or systemic symptoms does not lower suspicion.",
    ],
    take: "Enlarging painless deep extremity mass: biopsy first, then staging, never an unplanned excision.",
  },
  {
    c: "ewing-vs-osteomyelitis", topic: "Ewing sarcoma", page: 706, kind: "diagnosis",
    stem: "A 14-year-old boy has 2 months of aching pain in the middle of his left thigh that is worse at night and has not improved with ibuprofen. In the last 2 weeks he has had evening fevers to 38.3 C and has lost 3 kg. He recalls no injury. Temperature is 38.0 C. There is a firm, tender swelling over the mid-shaft of the left femur with mild warmth. Knee and hip movements are full.\nWBC: 13,800/mm3. ESR: 58 mm/h. Hemoglobin: 11.2 g/dL. Lactate dehydrogenase: elevated.\nFemur x-ray: a permeative, moth-eaten lytic lesion in the diaphysis with layered 'onion-skin' periosteal reaction and a soft tissue mass.\nThe pediatric resident suspects acute bacterial osteomyelitis and wants to start antibiotics.",
    options: ["Ewing sarcoma", "Acute hematogenous osteomyelitis", "Osteosarcoma of the femoral metaphysis", "Osteoid osteoma of the femur", "Langerhans cell histiocytosis"],
    why: [
      "Acute osteomyelitis would typically have a shorter history and lacks an onion-skin periosteal reaction with a soft tissue mass.",
      "Osteosarcoma typically arises in the metaphysis with a sunburst pattern rather than in the diaphysis.",
      "Osteoid osteoma causes night pain relieved by NSAIDs and shows a small lucent nidus without systemic features.",
      "Langerhans cell histiocytosis typically causes punched-out lytic lesions, often in the skull, with skin or endocrine findings.",
    ],
    near: 1,
    closest: "Fever, leukocytosis, a raised ESR and a lytic bone lesion look like osteomyelitis. But Ewing sarcoma also causes systemic findings, and the 2-month course, diaphyseal location, moth-eaten destruction, onion-skin periosteal reaction and soft tissue mass in an adolescent boy are classic for it. Biopsy should be done before antibiotics.",
    steps: [
      "Adolescent boy with weeks of night pain in a long bone.",
      "Fever, leukocytosis and anemia are systemic features that Ewing sarcoma can cause.",
      "The lesion is diaphyseal and moth-eaten with an onion-skin periosteal reaction.",
      "These findings point to Ewing sarcoma rather than infection.",
    ],
    reason: "Ewing sarcoma is the second most common pediatric bone malignancy and usually affects white adolescent boys. It causes chronic localized pain and swelling of long-bone diaphyses or the axial skeleton, systemic findings (fever, leukocytosis) and early metastasis. X-ray shows a central lytic lesion with onion-skin periosteal reaction, a moth-eaten appearance and periosteal elevation.",
    clue: "Diaphyseal moth-eaten lesion with onion-skin periosteal reaction and fever.",
    noise: [
      "The fever and leukocytosis are the trap toward infection.",
      "Failure of ibuprofen argues against osteoid osteoma.",
    ],
    take: "Adolescent, diaphyseal lytic lesion, onion skin, fever: Ewing sarcoma.",
  },
];
