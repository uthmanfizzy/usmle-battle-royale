'use strict';

module.exports = [
  {
    c: "a-small-lesion-in-the-wrong-place",
    topic: "A small lesion in the wrong place",
    kind: "interpretation",
    page: 349,
    exp: "p030_0",
    stem: "A 34-year-old seeking pregnancy reports prolonged regular bleeding with iron deficiency. Ultrasound shows three well-circumscribed smooth muscle tumors in different locations. She has a 5-cm pedunculated mass projecting outward from the fundus, a 3-cm mass fully surrounded by muscle without cavity distortion and a 1.8-cm lesion that projects mostly into the endometrial cavity beneath its lining. She has little urinary or bowel pressure. Saline infusion confirms distortion only at the smallest lesion. Which lesion and anatomical relationship are most relevant when discussing a cavity-directed approach to the bleeding and fertility concerns?",
    options: [
      "The small submucosal lesion distorting the cavity",
      "The largest pedunculated subserosal mass",
      "The entirely intramural nodule",
      "Diffuse infiltration of muscle by endometrial glands",
      "An isolated lesion of the cervical surface"
    ],
    why: [
      "This would be more relevant to external compression or pain from a twisted stalk.",
      "This is more relevant if it distorts the cavity or causes substantial bulk symptoms.",
      "This fits adenomyosis with a globular tender uterus.",
      "This fits contact bleeding with a visible cervical abnormality."
    ],
    steps: [
      "Identify the dominant symptom.",
      "Locate the distorted endometrial contour.",
      "Match the lesion to the access route."
    ],
    noise: [
      "The largest diameter is a poor substitute for the position relative to the cavity."
    ],
    near: 1,
    closest: "A pedunculated external lesion is more accessible from the serosal surface than through the cavity.",
    clue: "Only one lesion changes the contour on saline imaging.",
    reason: "A small lesion impinging on the endometrium may contribute to bleeding and impaired implantation. Its relationship to the cavity determines access for hysteroscopic treatment.",
    take: "Map depth and location as well as size when evaluating fibroids."
  },
  {
    c: "persistent-bleeding-after-sampling",
    topic: "Persistent bleeding after sampling",
    kind: "next-step",
    page: 349,
    exp: "p030_1",
    stem: "A 62-year-old has repeated spotting ten years after menopause. The first examination showed no visible vaginal or cervical lesion. An office blind endometrial sample yielded scant inactive tissue with no atypia. Bleeding has recurred three times since then. Ultrasound with saline now outlines a smooth focal lesion on a narrow vascular stalk, surrounded by otherwise thin endometrium. She has no fever or pain and remains hemodynamically stable. A relative wonders why another investigation is needed if the previous sample contained no malignant cells. Which procedure most directly addresses the remaining diagnostic uncertainty?",
    options: [
      "Hysteroscopic removal with histologic examination",
      "Repeat only the same blind office biopsy",
      "Offer lubricants without further investigation",
      "Obtain cervical cytology as the only tissue test",
      "Perform diagnostic laparoscopy for implants"
    ],
    why: [
      "This helps with initial assessment of diffuse endometrial disease.",
      "These help symptomatic dryness once concerning causes of bleeding have been addressed.",
      "This is used for cervical screening rather than sampling the uterine cavity.",
      "This is considered for selected patients with persistent pain suggestive of endometriosis."
    ],
    steps: [
      "Recognize recurrent bleeding.",
      "Identify the sampling limitation.",
      "Target the actual cavity lesion."
    ],
    noise: [
      "A thin background lining does not establish the nature of a focal mass."
    ],
    near: 1,
    closest: "Repeated blind sampling can miss the same site again.",
    clue: "Imaging now shows a discrete target that may not have entered the earlier sample.",
    reason: "Blind sampling may miss focal pathology. Direct visualization permits removal of the lesion and tissue assessment in a patient with recurrent postmenopausal bleeding.",
    take: "Recurrent bleeding with a focal lesion warrants targeted evaluation."
  }
];
