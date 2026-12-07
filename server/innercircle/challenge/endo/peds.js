'use strict';

// Inner Circle · Challenge · Endocrine · Pediatric Endocrine (notes pp. 317-318).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "neonatal-thyrotoxicosis", topic: "Neonatal thyrotoxicosis", page: 317, kind: "next-step",
    stem: "A 5-day-old girl born at 36 weeks is irritable, feeding poorly and has not regained her birth weight. Her mother had Graves disease treated with radioactive iodine 2 years before the pregnancy and now takes levothyroxine; she was euthyroid throughout the pregnancy. The baby is breastfed. Her skin is warm and moist, and she has mild jaundice. Pulse is 210/min and respirations 58/min. She has a small, soft goiter and mild proptosis. There is no murmur.\nInfant free T4: high. TSH: suppressed.\nMaternal TSH receptor antibody: 6 times normal.\nBilirubin: 9 mg/dL.\nECG: sinus tachycardia.\nThe pediatric resident thinks this will settle without treatment because the mother is not hyperthyroid.",
    options: ["Methimazole and propranolol","Levothyroxine","Observation until the maternal antibodies clear","Radioactive iodine","Stop breastfeeding"],
    why: [
      "Levothyroxine is used for congenital hypothyroidism; she is hyperthyroid.",
      "Observation would suit a well infant with mildly raised free T4; a pulse of 210 with poor feeding risks heart failure.",
      "Radioactive iodine is not used in neonates.",
      "Breastfeeding continues; the antibodies crossed the placenta before birth.",
    ],
    near: 2,
    closest: "Neonatal Graves disease does resolve as maternal antibodies clear over weeks to months, but she has tachycardia over 200 and poor feeding now; she needs methimazole and a beta blocker until it does.",
    steps: [
      "Mother with Graves disease, even after ablation, can still have TSH receptor antibodies.",
      "Antibodies cross the placenta and stimulate the infant's thyroid.",
      "Neonatal thyrotoxicosis: tachycardia, irritability, poor weight gain, goiter.",
      "Treat with methimazole and propranolol until antibodies clear.",
    ],
    reason: "After radioactive iodine the mother is hypothyroid, but her TSH receptor antibodies persist, cross the placenta and stimulate the baby's thyroid. Neonatal thyrotoxicosis with tachycardia and poor feeding needs methimazole and a beta blocker until the antibodies clear over weeks to months.",
    clue: "High maternal TSH receptor antibodies with tachycardia of 210 and a high free T4 in the infant.",
    noise: [
      "The mother being euthyroid on levothyroxine does not mean her antibodies are gone.",
      "Mild jaundice is common at this age and in late preterm infants.",
      "Breastfeeding does not cause the thyrotoxicosis.",
    ],
    take: "Neonatal thyrotoxicosis from maternal antibodies: methimazole plus a beta blocker.",
  },
  {
    c: "congenital-hypothyroid", topic: "Congenital hypothyroidism", page: 318, kind: "sequence",
    stem: "A 9-day-old boy is called back because his newborn screen showed a high TSH. He was born at term after an uneventful pregnancy. His mother took no medicines and has no thyroid disease. He is feeding a little slowly and sleeps a lot. He has prolonged jaundice, a large anterior fontanelle, a large tongue and a small umbilical hernia. He is passing stools every 2 days. Confirmatory blood tests were drawn this morning.\nSerum TSH: 186 mU/L. Free T4: 0.4 ng/dL (low).\nBilirubin: 12 mg/dL (mostly unconjugated).\nThyroid ultrasound and uptake scan: requested; the first appointment is next week.\nHis parents ask whether treatment can wait until the scan shows why his thyroid is not working.",
    options: ["Start levothyroxine today","Wait for the ultrasound before treating","Repeat the newborn screen in 2 weeks","Start levothyroxine with soy-based formula","Radioactive iodine uptake scan first"],
    why: [
      "Imaging would be used to identify dysgenesis or dyshormonogenesis, but it never delays treatment.",
      "Repeating the screen is used for borderline results; his serum confirms severe disease.",
      "Soy formula would be avoided because it reduces levothyroxine absorption.",
      "An uptake scan is done only if it can be arranged without delaying treatment.",
    ],
    near: 1,
    closest: "Imaging helps find the cause, but it does not change the need for treatment; every day of untreated congenital hypothyroidism risks permanent intellectual impairment, so levothyroxine starts today.",
    steps: [
      "Newborn screen positive; serum confirms high TSH and low free T4.",
      "Brain development depends on thyroid hormone.",
      "Start levothyroxine (10 to 15 mcg/kg/day) immediately.",
      "Imaging is optional and must not delay treatment; aim to normalize T4 within 2 weeks.",
    ],
    reason: "Thyroid hormone is essential for brain development in the first years of life, and outcomes depend on how quickly treatment starts. Once congenital hypothyroidism is confirmed, levothyroxine is started immediately. Imaging may identify the cause but must never delay treatment.",
    clue: "Confirmed high TSH with low free T4 at 9 days, with treatment being delayed for imaging.",
    noise: [
      "Prolonged unconjugated jaundice is a feature of hypothyroidism, not a separate problem.",
      "Normal maternal thyroid status argues against transient maternal antibody causes.",
      "Infrequent stools reflect hypothyroidism.",
    ],
    take: "Congenital hypothyroidism: start levothyroxine at once; imaging must not delay it.",
  },
  {
    c: "cah-salt-wasting", topic: "Congenital adrenal hyperplasia", page: 318, kind: "diagnosis",
    stem: "A 2-week-old boy is brought in with 3 days of vomiting, poor feeding and lethargy. He was well at birth and his genitals look normal. His parents are first cousins. A cousin had pyloric stenosis. The vomiting is not projectile or bilious. He is dehydrated, with a sunken fontanelle and capillary refill of 4 seconds. The scrotum appears darkly pigmented. No abdominal mass is felt. He has had six wet diapers a day until yesterday and none since this morning.\nNa: 122 mEq/L. K: 7.2 mEq/L. Cl: 92 mEq/L. Glucose: 44 mg/dL. HCO3: 15 mEq/L.\nBlood pressure: 62/34 mm Hg. Pulse: 188/min.\nUrinalysis: no leukocytes.\nHis newborn screen result has not yet been received.",
    options: ["21-hydroxylase deficiency","Hypertrophic pyloric stenosis","Urinary tract infection with sepsis","11-beta-hydroxylase deficiency","Pseudohypoaldosteronism"],
    why: [
      "Pyloric stenosis would cause hypochloremic, hypokalemic metabolic alkalosis with projectile vomiting.",
      "Sepsis from a UTI would show pyuria and does not cause hyperkalemia with hyperpigmentation.",
      "11-beta-hydroxylase deficiency would cause hypertension and hypokalemia from excess deoxycorticosterone.",
      "Pseudohypoaldosteronism would cause salt wasting without cortisol deficiency, hypoglycemia or hyperpigmentation.",
    ],
    near: 1,
    closest: "Pyloric stenosis also presents with vomiting at 2 to 6 weeks, but it causes hypokalemic, hypochloremic alkalosis; hyponatremia, hyperkalemia, acidosis and hypoglycemia with hyperpigmentation point to salt-wasting 21-hydroxylase deficiency.",
    steps: [
      "Salt-wasting crisis at 1 to 3 weeks: hyponatremia, hyperkalemia, acidosis, hypoglycemia, shock.",
      "Hyperpigmentation from raised ACTH.",
      "Boys have normal genitals, so it is missed at birth.",
      "21-hydroxylase deficiency: confirm with 17-hydroxyprogesterone; treat with fluids, hydrocortisone and dextrose.",
    ],
    reason: "Vomiting and shock at 2 weeks with hyponatremia, hyperkalemia, acidosis, hypoglycemia and scrotal hyperpigmentation is a salt-wasting crisis from 21-hydroxylase deficiency. Boys have normal genitals, so it is often missed at birth. Confirm with 17-hydroxyprogesterone, but treat at once with saline, dextrose and hydrocortisone.",
    clue: "Hyponatremia, hyperkalemia of 7.2 and hypoglycemia with a pigmented scrotum at 2 weeks.",
    noise: [
      "A cousin with pyloric stenosis is a distractor; the electrolytes rule it out.",
      "Parental consanguinity supports an autosomal recessive cause.",
      "The pending newborn screen should not delay treatment.",
    ],
    take: "Salt-wasting crisis at 1 to 2 weeks in a boy: 21-hydroxylase deficiency.",
  },
  {
    c: "nonclassic-cah", topic: "Congenital adrenal hyperplasia", page: 318, kind: "diagnosis",
    stem: "A 7-year-old girl is brought in because she has developed pubic and underarm hair over the past year, body odor and severe acne. She is now the tallest in her class, having been average height at age 5. She has no breast development and no clitoromegaly. Her genitals were normal at birth, and her newborn screen was normal. She is adopted, and her family history is unknown. She uses a cream containing no hormones for eczema. Blood pressure is 102/64 mm Hg.\nNa: 139 mEq/L. K: 4.2 mEq/L. Glucose: 88 mg/dL.\nBone age: 10 years.\nMorning 17-hydroxyprogesterone: high; rises further after ACTH stimulation.\nLH and FSH: prepubertal. DHEA-S: mildly raised.\nPelvic ultrasound: prepubertal uterus and ovaries.",
    options: ["Nonclassic 21-hydroxylase deficiency","Classic salt-wasting 21-hydroxylase deficiency","11-beta-hydroxylase deficiency","Premature adrenarche","Central precocious puberty"],
    why: [
      "Classic salt-wasting disease would present in the newborn with a salt-wasting crisis or ambiguous genitals.",
      "11-beta-hydroxylase deficiency would cause hypertension and raise 11-deoxycortisol.",
      "Premature adrenarche gives mild changes with a near-normal bone age and normal 17-hydroxyprogesterone.",
      "Central precocious puberty would show breast development and pubertal LH and FSH.",
    ],
    near: 3,
    closest: "Premature adrenarche also causes early pubic hair, but it is mild, with only slight bone age advance and a normal 17-hydroxyprogesterone; marked growth acceleration, a bone age 3 years ahead and a high, stimulated 17-hydroxyprogesterone indicate nonclassic CAH.",
    steps: [
      "Peripheral (gonadotropin-independent) precocious puberty: androgen signs without breast development; LH and FSH prepubertal.",
      "Normal electrolytes and newborn screen: not classic disease.",
      "High 17-hydroxyprogesterone rising with ACTH.",
      "Nonclassic 21-hydroxylase deficiency; treat with hydrocortisone if needed.",
    ],
    reason: "Early pubic hair, acne, rapid growth and an advanced bone age with prepubertal gonadotropins indicate adrenal androgen excess. A high 17-hydroxyprogesterone that rises further with ACTH, with normal electrolytes, blood pressure and newborn screening, indicates nonclassic 21-hydroxylase deficiency.",
    clue: "Virilization with advanced bone age, normal electrolytes and a high 17-hydroxyprogesterone rising with ACTH.",
    noise: [
      "A normal newborn screen is expected in nonclassic disease.",
      "Mildly raised DHEA-S occurs in both adrenarche and CAH.",
      "Unknown family history removes a clue but does not change the tests.",
      "The eczema cream contains no hormones.",
    ],
    take: "Early pubic hair, acne and advanced bone age with normal electrolytes: nonclassic 21-hydroxylase deficiency.",
  },
];
