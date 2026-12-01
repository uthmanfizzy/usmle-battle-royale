'use strict';

// Inner Circle · Gynecology · Disorders of sex development (notes pp. 366-369).
// Row: [topic, page, stem, [correct, wrong x4], explanation, take-home, extras?]

module.exports = [
  ['Disorders of sex development', 367,
    "A 16-year-old girl has primary amenorrhea with normal breast development but very sparse pubic and axillary hair. The vagina ends blindly and no uterus is seen; there are inguinal masses. What is the karyotype?",
    ['46,XY', '46,XX', '45,X', '47,XXY', '46,XX with SRY'],
    "==Complete androgen insensitivity (X-linked androgen receptor defect) gives a 46,XY phenotypic female with breasts (from aromatized testosterone), little pubic and axillary hair, a blind vagina, no uterus and undescended testes==.",
    "Breasts, no pubic hair, no uterus: androgen insensitivity (46,XY).",
    { exp: 'p048_0' }],
  ['Disorders of sex development', 369,
    "A 17-year-old girl has primary amenorrhea with normal breasts and pubic hair, a short blind vaginal pouch and no uterus on ultrasound. FSH is normal. Besides vaginal dilation, what evaluation is needed?",
    ['Renal ultrasound', 'Echocardiogram', 'Brain MRI', 'Bone density scan', 'Hearing test'],
    "==Mullerian agenesis (MRKH) is a 46,XX female with normal ovaries and secondary sex characteristics but absent uterus and upper vagina; it is associated with renal anomalies, so renal ultrasound is done, and treatment is vaginal dilation==.",
    "Mullerian agenesis: check the kidneys; vaginal dilation.",
    { exp: 'p050_0' }],
  ['Turner syndrome', 368,
    "A 15-year-old girl with Turner syndrome is newly diagnosed. Which cardiac screening is required?",
    ['Echocardiogram or cardiac MRI', 'Exercise stress testing', 'Coronary angiography', 'Holter monitoring only', 'No cardiac screening'],
    "==Turner syndrome (45,X) needs screening for coarctation, bicuspid aortic valve and aortic dilation (4-limb BP, ECG, echo or MRI), plus renal ultrasound for horseshoe kidney, bone density, vision and hearing, celiac disease and hypothyroidism==. Aortic dissection risk is high in pregnancy.",
    "Turner: screen for coarctation, bicuspid valve and aortic dilation.",
    { exp: 'p048_1' }],
  ['Aromatase deficiency', 369,
    "A 15-year-old girl has delayed puberty, clitoromegaly, acne, tall stature and a low-trauma fracture. Estrogen is undetectable and testosterone high. Her mother became virilized during the pregnancy. What is the diagnosis?",
    ['Aromatase deficiency', '5-alpha reductase deficiency', 'Congenital adrenal hyperplasia', 'Androgen insensitivity', 'Turner syndrome'],
    "==Aromatase deficiency (CYP19A1) blocks androgen-to-estrogen conversion: ambiguous genitalia at birth in girls, virilization and amenorrhea at puberty, tall stature and osteoporosis, with maternal virilization in pregnancy==.",
    "Virilized girl with no estrogen and maternal virilization: aromatase deficiency.",
    { exp: 'p049_1' }],
  ['5-alpha reductase deficiency', 369,
    "A child raised as a girl develops clitoral enlargement, increased muscle mass and male-pattern hair at puberty. Karyotype is 46,XY with testes in the inguinal canals. What enzyme is deficient?",
    ['5-alpha reductase', 'Aromatase', '21-hydroxylase', '17-alpha hydroxylase', 'Androgen receptor'],
    "==5-alpha reductase deficiency (46,XY) impairs testosterone-to-DHT conversion, giving female-appearing external genitalia at birth with male internal organs, and virilization at puberty; the testosterone:DHT ratio is high==.",
    "46,XY female who virilizes at puberty: 5-alpha reductase deficiency.",
    { exp: 'p050_1' }],
];
