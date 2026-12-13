'use strict';

module.exports = [
  {
    c: "a-rash-before-discharge",
    topic: "A rash before discharge",
    kind: "next-step",
    page: 777,
    exp: "p055_0",
    stem: "A term infant is examined at 48 hours of life before routine discharge. Skin examination at birth was normal. Overnight, blotchy red patches appeared on the trunk and upper arms, each with a tiny pale papule or pustule at its center as shown. Some spots have disappeared while others have formed elsewhere. There are no grouped vesicles, erosions, mucosal lesions or lesions on the palms or soles. The baby feeds vigorously, has normal vital signs and appears comfortable. A smear obtained because of concern about infection shows numerous eosinophils and no organisms. Which management is most appropriate for this eruption?",
    options: [
      "Reassure the parents and provide routine observation",
      "Begin intravenous acyclovir and test for herpes",
      "Obtain blood cultures and start empiric antibiotics",
      "Apply a topical antifungal to the diaper area",
      "Apply a low-potency steroid to scaly plaques"
    ],
    why: [
      "This is indicated when neonatal herpes is suspected, including with grouped vesicles.",
      "This is appropriate when systemic signs suggest neonatal sepsis.",
      "This fits candidal dermatitis with fold involvement and satellite pustules.",
      "This helps selected inflammatory dermatitis with persistent eczematous plaques."
    ],
    steps: [
      "Establish that the infant is well.",
      "Check onset and morphology.",
      "Interpret eosinophils in this clinical setting."
    ],
    noise: [
      "The presence of pustules alone does not establish bacterial infection."
    ],
    near: 1,
    closest: "Herpes requires urgent action if suspected, but grouped vesicles or erosions would raise much greater concern here.",
    clue: "The skin was clear at birth and new blotches come and go.",
    reason: "The timing, fleeting red patches and eosinophilic pustules are classic for erythema toxicum neonatorum. A well infant with this typical presentation needs no specific treatment.",
    take: "A typical benign newborn eruption should be reassessed promptly if fever or poor feeding develops.",
    img: "q_56_1",
    alt: "Scattered red blotches on a newborn's trunk."
  },
  {
    c: "an-eruption-under-layers",
    topic: "An eruption under layers",
    kind: "prevention",
    page: 777,
    exp: "p055_0",
    stem: "A 19-day-old infant develops clusters of tiny red bumps on the neck, upper back and chest during a spell of hot weather. The parents recently changed laundry detergent and worry that an allergy is responsible. They keep the bedroom warm and dress the baby in several layers for naps. The photographed eruption is densest beneath covered areas and near the neck folds. There are no comedones, honey-colored crusts, satellite pustules or confluent scaly plaques. The infant is afebrile and feeds normally. The bumps fade during cooler mornings despite use of the same freshly washed clothes. Which change most directly prevents recurrence?",
    options: [
      "Reduce overheating with light breathable clothing",
      "Switch to fragrance-free detergent alone",
      "Apply a thick petrolatum layer before dressing",
      "Use topical antifungal cream in affected folds",
      "Apply topical antibiotics to crusted areas"
    ],
    why: [
      "This helps when irritant or allergic dermatitis follows laundry exposure.",
      "This helps barrier protection in irritant diaper dermatitis but can increase occlusion.",
      "This fits candidal intertrigo with bright red plaques and satellite lesions.",
      "This is appropriate for selected cases of localized impetigo with honey-colored crusts."
    ],
    steps: [
      "Map the rash to covered skin.",
      "Link flares to high temperatures.",
      "Reduce the stimulus for sweat retention."
    ],
    noise: [
      "The detergent change is less persuasive because symptoms improve without a change in detergent."
    ],
    near: 1,
    closest: "Contact dermatitis can follow a detergent change but would more often produce persistent eczematous patches.",
    clue: "The rash improves with cooling despite unchanged fabric exposure.",
    reason: "Miliaria rubra develops when sweat ducts become obstructed and sweat leaks into the epidermis. Reducing heat and occlusion limits sweating.",
    take: "Look for a link between clothing layers and the distribution of heat rash.",
    img: "q_57_0",
    alt: "Fine closely spaced red papules in an area covered by clothing."
  }
];
