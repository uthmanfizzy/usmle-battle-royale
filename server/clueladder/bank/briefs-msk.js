'use strict';
/**
 * The brief shown after a Musculoskeletal & Skin case is revealed.
 * 'Diagnosis name': [what it is, high-yield point, high-yield point]
 * Names must match the bank exactly; check.js fails on a missing or stray one.
 * Written in our own words to First Aid's facts.
 */
module.exports = {
  // Arthritis
  'Osteoarthritis': ['Degenerative "wear and tear" loss of articular cartilage.', 'Pain worse with use, brief morning stiffness; DIP (Heberden) and PIP (Bouchard) nodes, MCPs spared.', 'X-ray: asymmetric joint space narrowing, osteophytes, subchondral sclerosis and cysts.'],
  'Rheumatoid arthritis': ['Autoimmune inflammatory arthritis; synovial pannus erodes cartilage and bone.', 'Symmetric MCP, PIP and wrist involvement with long morning stiffness; DIPs spared; rheumatoid nodules.', 'Anti-CCP (most specific) and RF; HLA-DR4; ulnar deviation, swan-neck, boutonnière; methotrexate.'],
  'Gout': ['Monosodium urate crystal deposition in joints.', 'Podagra (first MTP), tophi, triggered by alcohol, meat, thiazides, loop diuretics; Lesch-Nyhan, tumor lysis.', 'Needle-shaped, negatively birefringent crystals (yellow parallel); flares: NSAIDs, colchicine, steroids; prevent: allopurinol, febuxostat.'],
  'Calcium pyrophosphate deposition disease': ['Calcium pyrophosphate crystals in joint cartilage, usually in older adults.', 'Knee is the classic joint; chondrocalcinosis on X-ray; linked to hemochromatosis, hyperparathyroidism, hypomagnesemia.', 'Rhomboid, weakly positively birefringent crystals (blue parallel).'],
  'Septic arthritis': ['Bacterial infection of a joint — an orthopaedic emergency.', 'S. aureus most common; N. gonorrhoeae in young sexually active adults (migratory arthritis, tenosynovitis, pustules).', 'Synovial WBC often > 50,000, mostly neutrophils; drain and give antibiotics.'],
  'Ankylosing spondylitis': ['A seronegative spondyloarthritis of the spine and sacroiliac joints (HLA-B27).', 'Young men; inflammatory back pain better with exercise; enthesitis; anterior uveitis; aortic regurgitation.', 'Bamboo spine from vertebral fusion; reduced Schober test and chest expansion; NSAIDs, TNF inhibitors.'],
  'Psoriatic arthritis': ['Inflammatory arthritis in up to a third of people with psoriasis.', 'Asymmetric DIP disease, dactylitis ("sausage digits"), nail pitting.', 'Pencil-in-cup deformity on X-ray; seronegative, HLA-B27.'],
  'Reactive arthritis': ['Arthritis after GI or chlamydial infection (HLA-B27).', 'Classic triad: conjunctivitis, urethritis, arthritis.', 'Triggers: Chlamydia, Shigella, Salmonella, Yersinia, Campylobacter; keratoderma blennorrhagicum, circinate balanitis.'],

  // Connective tissue disease
  'Systemic lupus erythematosus': ['A multisystem autoimmune disease with immune complexes (type III hypersensitivity).', 'Malar rash, photosensitivity, oral ulcers, arthritis, serositis, nephritis (diffuse proliferative), cytopenias.', 'ANA (sensitive), anti-dsDNA and anti-Smith (specific), anti-histone if drug-induced; low C3/C4 in flares.'],
  'Sjogren syndrome': ['Autoimmune lymphocytic destruction of exocrine (lacrimal, salivary) glands.', 'Dry eyes, dry mouth, dental caries, parotid enlargement; often with RA.', 'Anti-Ro/SSA and anti-La/SSB; risk of B-cell (MALT) lymphoma; neonatal heart block from anti-Ro.'],
  'Diffuse systemic sclerosis': ['Autoimmune fibrosis of skin and internal organs from excess collagen.', 'Widespread skin thickening early, with rapid lung, kidney (renal crisis) and GI involvement.', 'Anti-Scl-70 (topoisomerase I); ACE inhibitors for scleroderma renal crisis.'],
  'Limited systemic sclerosis': ['Skin fibrosis limited to fingers and face, with a slower course.', 'CREST: Calcinosis, Raynaud, Esophageal dysmotility, Sclerodactyly, Telangiectasia.', 'Anti-centromere; pulmonary hypertension is the late killer.'],
  'Dermatomyositis': ['Inflammatory myopathy with skin findings.', 'Proximal weakness, heliotrope rash, Gottron papules, shawl sign; ↑ CK; anti-Jo-1, anti-Mi-2.', 'Perifascicular CD4 inflammation; associated with occult malignancy — screen for cancer.'],
  'Polymyositis': ['Inflammatory myopathy of proximal muscles without skin findings.', 'Endomysial inflammation with CD8 T cells invading fibers.', '↑ CK, anti-Jo-1 (anti-synthetase: interstitial lung disease); steroids first.'],
  'Polymyalgia rheumatica': ['Pain and stiffness of the shoulders and hips in people over 50.', 'Strength and CK normal; ESR/CRP high; dramatic response to low-dose steroids.', 'Strongly associated with giant cell arteritis — ask about headache, jaw claudication, vision.'],
  'Fibromyalgia': ['Chronic widespread pain from abnormal central pain processing.', 'Mostly women 20–50; fatigue, poor sleep, cognitive fog; normal exam and labs apart from tenderness.', 'Exercise, CBT; SNRIs, TCAs, pregabalin.'],
  'Mixed connective tissue disease': ['An overlap of SLE, systemic sclerosis and polymyositis.', 'Raynaud, puffy hands, arthritis, myositis.', 'Defined by anti-U1 RNP antibodies.'],
  'Sarcoidosis': ['A multisystem disease of noncaseating granulomas.', 'Bilateral hilar lymphadenopathy, erythema nodosum, uveitis, restrictive lung disease; African American women.', 'Granuloma 1α-hydroxylase → ↑ vitamin D and hypercalcaemia; ↑ ACE; steroids.'],
  'Behcet syndrome': ['A variable-vessel vasculitis with recurrent oral and genital ulcers.', 'Uveitis, skin lesions, positive pathergy test; Turkey, Middle East, East Asia ("Silk Road").', 'HLA-B51; immune complex-mediated.'],

  // Bone disorders
  'Osteoporosis': ['Reduced trabecular bone mass with normal mineralisation.', 'Postmenopausal (estrogen loss) or senile; steroids, smoking, alcohol, heparin; vertebral compression and hip fractures.', 'DEXA T-score ≤ −2.5; normal Ca, phosphate, PTH and ALP; bisphosphonates, denosumab.'],
  'Osteopetrosis': ['Failed osteoclast bone resorption → dense but brittle bone.', 'Bone fills the marrow (pancytopenia, extramedullary hematopoiesis); cranial nerve palsies; fractures.', 'Carbonic anhydrase II mutation; "bone-in-bone"; marrow transplant (osteoclasts come from monocytes).'],
  'Osteomalacia': ['Defective mineralisation of osteoid, usually from vitamin D deficiency (rickets in children).', 'Bone pain, proximal weakness, Looser zones; rickets: bowed legs, rachitic rosary, craniotabes.', '↓ Ca and phosphate, ↑ PTH and ALP.'],
  'Paget disease of bone': ['Disordered bone remodelling: excess osteoclast then osteoblast activity.', 'Older adults; bone pain, growing hat size, hearing loss, high-output heart failure; isolated ↑ ALP.', 'Mosaic lamellar bone; risk of osteosarcoma; bisphosphonates, calcitonin.'],
  'Osteogenesis imperfecta': ['A type I collagen defect (COL1A1/COL1A2), usually autosomal dominant.', 'Multiple fractures with minimal trauma (mistaken for abuse), blue sclerae, hearing loss, dental imperfections.', 'Glycine substitutions in the triple helix; bisphosphonates help.'],
  'Achondroplasia': ['The most common short-limb dwarfism.', 'Activating FGFR3 mutation inhibits chondrocyte proliferation → poor endochondral ossification; membranous ossification normal.', 'Autosomal dominant; most are new mutations linked to advanced paternal age; normal intelligence and life span.'],
  'Avascular necrosis of the femoral head': ['Death of bone from loss of blood supply, most often the femoral head.', 'Causes: corticosteroids, alcohol, sickle cell, trauma, SLE, decompression sickness, Gaucher, Legg-Calvé-Perthes.', 'MRI is most sensitive early; femoral head collapse later.'],

  // Bone tumors
  'Osteosarcoma': ['The most common primary malignant bone tumor.', 'Teens (and older adults with Paget disease or prior radiation); metaphysis of the distal femur or proximal tibia; RB and p53 mutations.', 'Sunburst pattern and Codman triangle; malignant cells making osteoid.'],
  'Ewing sarcoma': ['An aggressive small round blue cell tumor of bone in boys under 15.', 'Diaphysis of long bones and pelvis; can mimic osteomyelitis with fever and ↑ ESR.', 't(11;22) EWS-FLI1; CD99; onion-skin periosteal reaction; chemo-sensitive.'],
  'Giant cell tumor of bone': ['A locally aggressive, usually benign tumor of young adults.', 'Epiphysis of long bones, around the knee; "soap bubble" lytic lesion.', 'Osteoclast-like giant cells driven by RANKL from stromal cells; denosumab.'],
  'Osteochondroma': ['The most common benign bone tumor.', 'A cartilage-capped bony outgrowth from the metaphysis, continuous with the marrow cavity.', 'Multiple hereditary exostoses (EXT genes); rare transformation to chondrosarcoma.'],
  'Osteoid osteoma': ['A small benign bone-forming tumor of young men.', 'Night pain relieved dramatically by NSAIDs (prostaglandin-mediated).', 'Lucent nidus < 2 cm with surrounding sclerosis in the cortex of long bones; larger ones in the spine = osteoblastoma.'],
  'Chondrosarcoma': ['A malignant cartilage-forming tumor of older adults.', 'Pelvis, proximal femur, shoulder; can arise from osteochondroma or enchondroma.', 'Ring-and-arc calcifications; resistant to chemotherapy and radiation.'],
  'Bone metastases': ['The most common malignancy found in bone.', 'Lytic: kidney, thyroid, lung, multiple myeloma; blastic: prostate (breast mixed).', 'Pain, pathologic fractures, hypercalcemia, cord compression.'],

  // Pediatric orthopedics
  'Slipped capital femoral epiphysis': ['Slippage of the femoral head through the growth plate.', 'Obese adolescents (hypothyroid too); hip or knee pain, limp, obligatory external rotation on hip flexion.', 'Ice-cream-cone-slipping-off appearance; surgical pinning to prevent avascular necrosis.'],
  'Legg-Calve-Perthes disease': ['Idiopathic avascular necrosis of the femoral head in children.', 'Boys 3–10; painless or mildly painful limp; limited abduction and internal rotation.', 'X-ray may be normal early, then flattened, fragmented head; usually self-limited.'],
  'Developmental dysplasia of the hip': ['Abnormal development of the acetabulum and femoral head.', 'Risks: female, breech, first-born, family history; uneven skin folds, leg length discrepancy.', 'Ortolani (relocate) and Barlow (dislocate) tests; ultrasound in infants; Pavlik harness.'],
  'Osgood-Schlatter disease': ['Traction apophysitis of the tibial tubercle.', 'Adolescents during growth spurts in jumping and running sports.', 'Tender bump below the patella; self-limited.'],
  'Nursemaid elbow': ['Subluxation of the radial head out of the annular ligament.', 'Toddler pulled by the arm; holds it flexed and pronated, refuses to use it.', 'Reduce with supination and flexion, or hyperpronation; no imaging needed classically.'],
  'Duchenne muscular dystrophy': ['X-linked recessive dystrophin deletion (frameshift) — the most common muscular dystrophy.', 'Boys under 5: Gowers sign, waddling gait, calf pseudohypertrophy (fat and fibrous tissue).', '↑ CK; death from dilated cardiomyopathy or respiratory failure; Becker is milder (non-frameshift).'],

  // Upper limb & nerve injuries
  'Erb palsy': ['Upper trunk (C5–C6) brachial plexus injury.', 'Lateral traction on the neck in delivery, or a fall onto the shoulder.', '"Waiter\'s tip": arm adducted, medially rotated, elbow extended, wrist flexed and pronated.'],
  'Klumpke palsy': ['Lower trunk (C8–T1) brachial plexus injury.', 'Upward force on the arm (grabbing a branch, breech delivery with the arm overhead).', 'Total claw hand from loss of intrinsic hand muscles; Horner syndrome if T1 avulsed.'],
  'Long thoracic nerve injury': ['Injury to the nerve of serratus anterior (C5–C7).', 'Mastectomy, axillary node dissection, stab wounds.', 'Winged scapula; cannot abduct the arm above the horizontal.'],
  'Radial nerve injury': ['Damage to the radial nerve, classically in the spiral groove.', 'Midshaft humerus fracture, Saturday night palsy, crutches.', 'Wrist drop and loss of finger extension; sensory loss over the dorsal first web space; triceps spared in a spiral groove lesion.'],
  'Ulnar nerve injury': ['Damage to the ulnar nerve at the medial epicondyle or in Guyon canal.', 'Claw of the 4th and 5th fingers; hypothenar and interosseous wasting.', 'Positive Froment sign; "ulnar paradox": proximal lesions claw less.'],
  'Carpal tunnel syndrome': ['Median nerve entrapment under the flexor retinaculum.', 'Night paresthesias in the thumb, index, middle and half the ring finger; thenar wasting late.', 'Tinel and Phalen tests; pregnancy, hypothyroidism, diabetes, RA, acromegaly, dialysis amyloid.'],
  'Rotator cuff tear': ['Injury to the SItS muscles: supraspinatus, infraspinatus, teres minor, subscapularis.', 'Supraspinatus is most often injured; impingement with overhead use; painful arc.', 'Drop arm test (supraspinatus), empty can test.'],
  'De Quervain tenosynovitis': ['Inflammation of the abductor pollicis longus and extensor pollicis brevis tendons.', 'Pain over the radial styloid; new parents, repetitive thumb use.', 'Positive Finkelstein test.'],
  'Ganglion cyst': ['A fluid-filled swelling from a joint capsule or tendon sheath.', 'Dorsal wrist is the commonest site; transilluminates.', 'Contains thick jelly-like fluid; often resolves; aspirate or excise if troublesome.'],
  'Scaphoid fracture': ['The most commonly fractured carpal bone.', 'Fall on an outstretched hand; anatomical snuffbox tenderness; X-ray often negative at first.', 'Retrograde blood supply → avascular necrosis and nonunion of the proximal pole.'],
  'Boxer fracture': ['Fracture of the fifth metacarpal neck.', 'Punching a hard object with a closed fist.', 'Volar angulation of the head; look for a "fight bite" laceration over the knuckle.'],
  'Dupuytren contracture': ['Fibromatosis of the palmar fascia.', 'Painless flexion contracture of the ring and little fingers with palmar cords and nodules.', 'Northern European men; alcohol, diabetes, smoking.'],
  'Baker cyst': ['A popliteal fluid collection from the knee joint into a bursa.', 'Associated with osteoarthritis, RA and meniscal tears.', 'Rupture causes calf pain and swelling that mimics DVT.'],

  // Skin cancer & pigment
  'Melanoma': ['A malignant tumor of melanocytes — the skin cancer with the highest risk of metastasis.', 'ABCDE: asymmetry, border, color, diameter > 6 mm, evolution; fair skin, sun, dysplastic nevi.', 'S-100, HMB-45; BRAF V600E (vemurafenib); Breslow depth predicts prognosis.'],
  'Basal cell carcinoma': ['The most common skin cancer; locally invasive, rarely metastasises.', 'Sun-exposed upper face; pearly papule with rolled borders and telangiectasias; may ulcerate.', 'Palisading nuclei of basaloid cells; Mohs surgery.'],
  'Squamous cell carcinoma of the skin': ['The second most common skin cancer, from keratinocytes.', 'Sun, immunosuppression (transplant), arsenic, chronic wounds (Marjolin ulcer); lower lip, hands.', 'Keratin pearls; precursor is actinic keratosis; keratoacanthoma is a fast-growing variant.'],
  'Actinic keratosis': ['A premalignant sun-induced lesion of keratinocytes.', 'Rough, sandpaper-like scaly papules on sun-exposed skin.', 'Risk of squamous cell carcinoma proportional to dysplasia; cutaneous horn.'],
  'Seborrheic keratosis': ['A common benign proliferation of immature keratinocytes in older adults.', '"Stuck-on" waxy, warty plaques with horn cysts.', 'Sudden appearance of many = Leser-Trélat sign of GI adenocarcinoma.'],
  'Acanthosis nigricans': ['Velvety hyperpigmented plaques in skin folds (neck, axilla).', 'Insulin resistance: diabetes, obesity, PCOS, Cushing.', 'Sudden onset in a lean older adult → visceral (gastric) malignancy.'],
  'Vitiligo': ['Autoimmune loss of melanocytes.', 'Sharply demarcated depigmented patches; Wood lamp accentuates.', 'Associated with other autoimmune disease (thyroid, pernicious anemia, type 1 diabetes).'],
  'Albinism': ['Normal melanocyte number but deficient melanin production.', 'Tyrosinase deficiency (oculocutaneous, AR) or failed neural crest migration.', 'High risk of skin cancer; nystagmus and poor vision.'],
  'Melasma': ['Acquired hyperpigmentation of the face.', 'Pregnancy, oral contraceptives, sun; cheeks, forehead, upper lip.', 'The "mask of pregnancy"; sunscreen and hydroquinone.'],
  'Freckle': ['Small tan macules from increased melanin, not melanocytes.', 'Darken with sun exposure; fair skin.', 'Benign; normal melanocyte number.'],
  'Melanocytic nevus': ['A benign proliferation of melanocytes (a mole).', 'Junctional (flat), compound (raised), intradermal (raised, paler) as they mature.', 'Large congenital or many atypical (dysplastic) nevi increase melanoma risk.'],

  // Blistering disease
  'Pemphigus vulgaris': ['Autoimmune intraepidermal blistering from IgG against desmoglein 1 and 3.', 'Flaccid blisters and oral involvement; positive Nikolsky sign.', 'Acantholysis with a "row of tombstones"; net-like (reticular) immunofluorescence; type II hypersensitivity.'],
  'Bullous pemphigoid': ['Autoimmune subepidermal blistering from IgG against hemidesmosomes (BP180/230).', 'Elderly; itchy, tense blisters; usually spares the mouth; negative Nikolsky sign.', 'Linear IgG and C3 at the basement membrane; eosinophils in the blister.'],
  'Dermatitis herpetiformis': ['Intensely itchy grouped vesicles on extensor surfaces.', 'Associated with celiac disease; anti-tTG and anti-endomysial antibodies.', 'Granular IgA in the dermal papillae; gluten-free diet and dapsone.'],
  'Erythema multiforme': ['A hypersensitivity reaction with target lesions.', 'Most often after HSV; also Mycoplasma, drugs.', 'Targets on extremities; little mucosal involvement; self-limited.'],
  'Stevens-Johnson syndrome': ['A severe mucocutaneous drug reaction with epidermal necrosis.', 'Fever, mucosal erosions, dusky targets; < 10% skin = SJS, > 30% = toxic epidermal necrolysis.', 'Drugs: sulfa, anticonvulsants (lamotrigine, carbamazepine), allopurinol, NSAIDs; stop the drug, burn-unit care.'],

  // Inflammatory skin
  'Psoriasis': ['A chronic immune-mediated disease of keratinocyte hyperproliferation.', 'Well-demarcated plaques with silvery scale on extensor surfaces and scalp; Auspitz sign; Koebner phenomenon.', 'Parakeratosis, acanthosis, Munro microabscesses; nail pitting; psoriatic arthritis.'],
  'Atopic dermatitis': ['Chronic itchy eczematous dermatitis with a defective skin barrier.', 'Face in infants, flexural creases in older children; atopic triad with asthma and allergic rhinitis.', '↑ IgE; filaggrin mutations; emollients, topical steroids.'],
  'Seborrheic dermatitis': ['Chronic inflammation in sebaceous gland-rich areas.', 'Cradle cap in infants; scalp, eyebrows, nasolabial folds in adults.', 'Associated with Malassezia; worse in HIV and Parkinson disease; ketoconazole, selenium.'],
  'Lichen planus': ['An inflammatory dermatosis with a lymphocytic band.', 'Pruritic, purple, polygonal, planar papules and plaques; Wickham striae; oral lacy white lesions.', 'Sawtooth dermal–epidermal junction; associated with hepatitis C.'],
  'Pityriasis rosea': ['A self-limited rash, possibly from HHV-6/7.', 'Herald patch followed by a "Christmas tree" distribution of scaly ovals.', 'Resolves in 6–8 weeks without treatment.'],
  'Erythema nodosum': ['Painful inflammation of subcutaneous fat (septal panniculitis).', 'Tender red nodules on the shins.', 'Causes: streptococcal infection, sarcoidosis, IBD, TB, coccidioidomycosis, histoplasmosis, pregnancy, drugs.'],
  'Urticaria': ['Itchy wheals from dermal edema after mast cell degranulation.', 'Type I hypersensitivity: foods, drugs, insects; dermatographism.', 'Antihistamines; may come with angioedema or anaphylaxis.'],
  'Acne vulgaris': ['Inflammation of the pilosebaceous unit.', 'Androgen-driven sebum, follicular plugging, Cutibacterium acnes, inflammation.', 'Comedones → papules, pustules, nodules; retinoids, benzoyl peroxide, antibiotics, isotretinoin.'],
  'Rosacea': ['Chronic inflammatory flushing of the central face.', 'Triggered by alcohol, heat, spicy food; telangiectasias, papules, pustules but no comedones.', 'Rhinophyma; ocular rosacea; topical metronidazole, ivermectin.'],
  'Keloid': ['An overgrown scar extending beyond the wound.', 'More common in darker skin; earlobes, chest, shoulders.', 'Disorganised types I and III collagen; recur after excision (hypertrophic scars stay within the wound).'],

  // Skin infections
  'Impetigo': ['A very contagious superficial skin infection.', 'Honey-crusted lesions around the nose and mouth; bullous form from S. aureus toxin.', 'S. aureus or S. pyogenes; can be followed by post-streptococcal glomerulonephritis.'],
  'Cellulitis': ['Acute infection of the deep dermis and subcutaneous fat.', 'Red, warm, tender, poorly demarcated skin; S. pyogenes and S. aureus.', 'Erysipelas: superficial dermis, raised and sharply demarcated, S. pyogenes.'],
  'Necrotizing fasciitis': ['Deep infection spreading along fascial planes.', 'Pain out of proportion to exam; crepitus from gas; bullae and skin necrosis.', 'S. pyogenes or mixed anaerobes; urgent surgical debridement.'],
  'Staphylococcal scalded skin syndrome': ['Exfoliative toxin from S. aureus destroying keratinocyte attachments.', 'Children; fever, widespread red skin, sloughing; positive Nikolsky; mucosa spared.', 'Splits the stratum granulosum (heals without scars) vs full-thickness necrosis in TEN.'],
  'Verruca vulgaris': ['Benign HPV infection of keratinocytes.', 'Rough, cauliflower-like papules on hands; plantar warts on feet.', 'Koilocytes; cryotherapy, salicylic acid.'],
  'Molluscum contagiosum': ['A poxvirus skin infection.', 'Pearly, umbilicated, dome-shaped papules in children; extensive in HIV.', 'Molluscum bodies (eosinophilic cytoplasmic inclusions).'],
  'Tinea corporis': ['A dermatophyte infection of the body.', 'Annular scaly patch with raised edge and central clearing; wrestlers, pets.', 'KOH: branching septate hyphae; topical azoles or terbinafine.'],
  'Tinea versicolor': ['A superficial Malassezia infection.', 'Hypopigmented (or hyperpigmented) scaly patches that do not tan; heat and humidity.', 'KOH: "spaghetti and meatballs"; selenium sulfide, topical or oral azoles.'],

  // Vascular & benign skin
  'Infantile hemangioma': ['A benign endothelial tumor of infancy.', 'Appears after birth, grows rapidly, then involutes by early childhood.', 'GLUT1 positive; propranolol when it threatens vision, airway or skin.'],
  'Cherry hemangioma': ['A common benign capillary hemangioma of older adults.', 'Small bright red papules; increase with age.', 'Do not regress; harmless.'],
  'Pyogenic granuloma': ['A rapidly growing polypoid capillary hemangioma.', 'Bleeds and ulcerates; after trauma or in pregnancy (gums).', 'Regresses after pregnancy; otherwise excised.'],
  'Glomus tumor': ['A benign tumor of the glomus body (thermoregulation).', 'Painful red-blue lesion under the fingernail; cold sensitivity.', 'Modified smooth muscle cells around vessels.'],
  'Angiosarcoma': ['A rare, highly aggressive malignant vascular tumor.', 'Head, neck, breast; after radiation or chronic lymphedema (Stewart-Treves).', 'Liver angiosarcoma: vinyl chloride, arsenic, Thorotrast; CD31.'],
  'Kaposi sarcoma': ['An endothelial malignancy caused by HHV-8.', 'Purple patches, plaques, nodules on skin and mucosa (palate); AIDS, elderly Mediterranean men, transplant.', 'Spindle cells with slit-like vascular spaces; can involve lungs and GI tract.'],
  'Lipoma': ['The most common benign soft tissue tumor.', 'Soft, mobile, painless subcutaneous mass.', 'Mature adipocytes; liposarcoma is the malignant counterpart.'],
  'Epidermoid cyst': ['A benign keratin-filled cyst of the skin.', 'Firm nodule with a central punctum; can rupture and inflame.', 'Lined by stratified squamous epithelium; multiple in Gardner syndrome.'],
  'Ichthyosis vulgaris': ['A disorder of keratinisation with persistent scaling.', 'Fish-like scales, worse on the shins; spares flexures.', 'Filaggrin mutation; thick stratum corneum, absent granular layer; associated with atopic dermatitis.'],
};
