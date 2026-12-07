'use strict';

// Inner Circle · Challenge · Endocrine · Pediatric Endocrine (notes pp. 317-318).

module.exports = [
  {
    c: "neonatal-thyrotoxicosis", topic: "Neonatal thyrotoxicosis", page: 317,
    stem: "A 5-day-old girl born at 36 weeks is irritable, feeding poorly and has not regained her birth weight. Her mother had Graves disease treated with radioactive iodine 2 years before the pregnancy and now takes levothyroxine. The baby's skin is warm and moist. Pulse is 210/min. She has a small goiter.\nInfant free T4: high. TSH: suppressed. Maternal thyrotropin receptor antibody: 6 times normal.",
    options: ["Methimazole and a beta blocker","Levothyroxine","Observation only","Radioactive iodine","Stop breastfeeding"],
    why: [
      "The baby is hyperthyroid; thyroid hormone would make it worse.",
      "She is symptomatic with a pulse of 210 and poor feeding, so she needs treatment until the antibodies clear.",
      "Radioactive iodine is not used in neonates.",
      "Breastfeeding is not the source; the antibodies crossed the placenta.",
    ],
    steps: [
      "A mother with Graves disease can still carry receptor antibodies after ablation.",
      "The antibodies cross the placenta and stimulate the baby's thyroid.",
      "Treat with methimazole plus a beta blocker; it resolves within about 3 months.",
    ],
    reason: "Neonatal thyrotoxicosis results from transplacental passage of maternal TSH receptor antibodies, which stimulate the infant's thyroid. This can happen even after the mother's own gland was ablated, because the antibodies persist. The notes list warm moist skin, tachycardia, poor feeding, irritability and poor weight gain, and preterm or low birth weight, with maternal antibodies at 500% of normal or more. It resolves within 3 months as the antibodies disappear, and is treated with methimazole plus a beta blocker.",
    clue: "A baby with tachycardia whose mother had Graves disease ablated but still has high antibodies.",
    trap: "Assuming no risk because the mother is now hypothyroid on levothyroxine.",
    take: "Neonatal thyrotoxicosis from maternal antibodies: methimazole plus a beta blocker.",
  },
  {
    c: "congenital-hypothyroid", topic: "Congenital hypothyroidism", page: 318,
    stem: "A 9-day-old boy is called back because his newborn screen showed a high TSH. He was born at term and is feeding a little slowly. He has prolonged jaundice, a large anterior fontanelle and a small umbilical hernia. Confirmatory blood tests were drawn this morning.\nSerum TSH: 186 mU/L. Free T4: 0.4 ng/dL (low). Thyroid ultrasound: requested, appointment next week.",
    options: ["Start levothyroxine today","Wait for the ultrasound before treating","Repeat the newborn screen in 2 weeks","Start levothyroxine with soy-based formula","Radioactive iodine uptake scan first"],
    why: [
      "Imaging can find the cause but must not delay treatment.",
      "Waiting risks permanent intellectual disability; treatment should start by age 2 weeks.",
      "Soy products, iron and calcium interfere with levothyroxine absorption and should not be given with it.",
      "No test should delay treatment, and the cause does not change the immediate plan.",
    ],
    steps: [
      "A high TSH with low free T4 confirms congenital hypothyroidism.",
      "Untreated, it causes permanent neurocognitive damage, especially if treatment starts after 2 weeks.",
      "Start levothyroxine immediately; imaging and referral happen in parallel.",
    ],
    reason: "Congenital hypothyroidism is often silent at birth because of maternal hormone. Signs appear as it wanes: lethargy, poor feeding, a large fontanelle, umbilical hernia and prolonged jaundice. The notes' management is to confirm TSH and T4, start levothyroxine immediately, order a thyroid ultrasound and refer to endocrinology. Intellectual disability may be permanent if replacement is not started by age 2 weeks. Levothyroxine should not be given with soy, iron or calcium.",
    clue: "A confirmed high TSH and low free T4 at 9 days of age.",
    trap: "Delaying treatment until imaging defines the cause.",
    take: "Congenital hypothyroidism: start levothyroxine at once; imaging must not delay it.",
  },
  {
    c: "cah-salt-wasting", topic: "Congenital adrenal hyperplasia", page: 318,
    stem: "A 2-week-old boy is brought in with 3 days of vomiting, poor feeding and lethargy. He was well at birth and his genitals look normal. He is dehydrated, with a sunken fontanelle and capillary refill of 4 seconds. The scrotum appears darkly pigmented.\nNa: 122 mEq/L. K: 7.2 mEq/L. Glucose: 44 mg/dL. HCO3: 15 mEq/L.\nBlood pressure: 62/34 mm Hg. Pulse: 188/min.",
    options: ["Serum 17-hydroxyprogesterone","Upper GI contrast study","Abdominal ultrasound of the pylorus","Urine culture","Serum 11-deoxycorticosterone"],
    why: [
      "Malrotation causes bilious vomiting, not hyponatremia, hyperkalemia and hypoglycemia.",
      "Pyloric stenosis causes a hypochloremic, hypokalemic alkalosis, the opposite of his labs.",
      "Infection can cause vomiting, but not this electrolyte pattern with pigmentation.",
      "11-Deoxycorticosterone is high in 11-beta-hydroxylase deficiency, which causes hypertension, not salt wasting.",
    ],
    steps: [
      "Vomiting and dehydration at 1 to 2 weeks with low sodium, high potassium and low glucose.",
      "Boys with classic 21-hydroxylase deficiency have normal genitals, so the diagnosis is easy to miss until salt wasting starts.",
      "A raised 17-hydroxyprogesterone confirms it; treat with fluids, glucocorticoids and mineralocorticoids.",
    ],
    reason: "Classic congenital adrenal hyperplasia from 21-hydroxylase deficiency causes ambiguous genitalia in girls. Salt-wasting symptoms and electrolyte changes develop at 1 to 2 weeks of age. The notes list low sodium, high potassium and low glucose, with hypotension, dehydration and vomiting. A raised 17-hydroxyprogesterone confirms it. Treatment is glucocorticoids and mineralocorticoids with a high-salt diet. Because boys have normal genitals, a salt-wasting crisis is often the first sign.",
    clue: "A 2-week-old boy with normal genitals, hyperpigmentation, hyperkalemia and hyponatremia.",
    trap: "Thinking of pyloric stenosis because of vomiting at this age.",
    take: "Salt-wasting crisis at 1 to 2 weeks: 21-hydroxylase deficiency; check 17-hydroxyprogesterone.",
  },
  {
    c: "nonclassic-cah", topic: "Congenital adrenal hyperplasia", page: 318,
    stem: "A 7-year-old girl is brought in because she has developed pubic and underarm hair over the past year and has severe acne. She is the tallest in her class, having been average height at age 5. She has no breast development. Blood pressure is 102/64 mm Hg. Her genitals were normal at birth.\nNa: 139 mEq/L. K: 4.2 mEq/L. Glucose: 88 mg/dL. Bone age: 10 years. Morning 17-hydroxyprogesterone: high.",
    options: ["Nonclassic 21-hydroxylase deficiency","Classic salt-wasting 21-hydroxylase deficiency","11-beta-hydroxylase deficiency","17-alpha-hydroxylase deficiency","Central precocious puberty"],
    why: [
      "The classic form causes ambiguous genitalia and salt wasting in infancy.",
      "11-beta-hydroxylase deficiency causes hypertension from deoxycorticosterone, and her blood pressure is normal.",
      "17-alpha-hydroxylase deficiency reduces androgens, so it does not cause early pubic hair and acne.",
      "Central puberty would cause breast development, driven by gonadotropins.",
    ],
    steps: [
      "Early pubic and axillary hair, acne, fast growth and advanced bone age mean excess androgen.",
      "Normal electrolytes and normal genitals at birth argue against the classic form.",
      "A raised 17-hydroxyprogesterone with normal cortisol and aldosterone function means the nonclassic form; treat with hydrocortisone.",
    ],
    reason: "The notes describe nonclassic congenital adrenal hyperplasia as a partial 21-hydroxylase deficiency. Glucocorticoid and mineralocorticoid production are normal, but androgens are raised. Children present with early pubic and axillary hair, severe acne, and faster growth with advanced bone age. Girls may have hirsutism and oligomenorrhea. 17-Hydroxyprogesterone is raised, and treatment is hydrocortisone.",
    clue: "Androgen excess with advanced bone age, normal electrolytes and no breast development.",
    trap: "Calling it precocious puberty without noticing the absence of breast development.",
    take: "Early pubic hair, acne and advanced bone age with normal electrolytes: nonclassic 21-hydroxylase deficiency.",
  },
];
