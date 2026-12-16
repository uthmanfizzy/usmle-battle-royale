'use strict';

module.exports = require('./section')([
  {
    key: "diabetic-ketoacidosis",
    dx: "Diabetic ketoacidosis",
    page: 301,
    exp: "p26_1",
    finding: "Markedly elevated beta-hydroxybutyrate with metabolic acidosis",
    contrast: "Severe insulin deficiency promotes lipolysis and hepatic ketone production, producing metabolic acidosis.",
    take: "Glucose alone cannot exclude ketoacidosis.",
    first: "A teenager with a disconnected insulin pump has vomiting, abdominal pain and deep rapid breathing. Glucose is 380 mg/dL, bicarbonate 10 mmol/L and venous pH 7.18. Which acute metabolic disorder is most likely?",
    clue: "Deep breathing compensates for a low bicarbonate concentration.",
    second: "A patient taking empagliflozin has nausea and an elevated anion gap after prolonged fasting despite glucose of 174 mg/dL. What would support a ketotic diabetic emergency?",
    link: "Measure blood ketones even when glucose is modest.",
    follow: "SGLT2 inhibitors promote urinary glucose loss, so significant ketonemia and acidosis can occur without marked hyperglycemia."
  },
  {
    key: "hyperosmolar-hyperglycemic-state",
    dx: "Hyperosmolar hyperglycemic state",
    page: 302,
    exp: "p27_1",
    finding: "Glucose above 600 mg/dL with severe hypertonicity and minimal ketones",
    contrast: "Profound osmotic water loss raises plasma tonicity while residual insulin limits ketone production.",
    take: "Mixed hyperglycemic crises can occur, so assess both osmolality and ketones.",
    first: "An older adult with type 2 diabetes becomes progressively confused after ten days of thirst and polyuria. Glucose is 880 mg/dL, effective osmolality is 350 mOsm/kg, pH is 7.38 and ketones are minimal. Which emergency fits?",
    clue: "Severe dehydration evolves gradually without significant acidosis.",
    second: "An older nursing home resident has dry mucosa and lethargy after two weeks of worsening hyperglycemia. Which result favors a predominantly hyperosmolar crisis over ketoacidosis?",
    link: "Compare the degree of hypertonicity with the degree of ketosis.",
    follow: "Residual insulin can restrain lipolysis without controlling hyperglycemia. Progressive water loss increases effective osmolality."
  },
  {
    key: "dka-associated-cerebral-injury",
    dx: "DKA-associated cerebral injury",
    page: 303,
    exp: "p28_0",
    finding: "Slowing pulse with increasing blood pressure and declining alertness",
    contrast: "Neurologic deterioration with relative bradycardia and rising pressure suggests acute cerebral swelling during pediatric ketoacidosis.",
    take: "New neurologic signs during pediatric ketoacidosis demand urgent action.",
    first: "A child receiving treatment for a ketotic diabetic emergency develops new severe headache, irritability and decreasing consciousness despite improving acidosis. Glucose is 218 mg/dL. Pulse slows as blood pressure rises. Which complication is most concerning?",
    clue: "The neurologic course worsens as metabolic measurements improve.",
    second: "During treatment for new-onset diabetes with acidosis, an 8-year-old becomes difficult to arouse. Bedside glucose is 190 mg/dL. Which new observation particularly supports rising intracranial pressure?",
    link: "Track vital signs alongside the level of consciousness.",
    follow: "Cerebral injury may develop before or during therapy. Deterioration requires immediate emergency assessment and treatment."
  },
  {
    key: "adrenal-crisis",
    dx: "Adrenal crisis",
    page: 297,
    exp: "p22_0",
    finding: "Hyponatremia, hyperkalemia and hypoglycemia",
    contrast: "Insufficient cortisol during stress compromises vascular tone and glucose production. Mineralocorticoid loss worsens hypovolemia.",
    take: "Suspected adrenal crisis requires immediate emergency treatment.",
    first: "A patient with Addison disease cannot retain oral steroids during gastroenteritis. Blood pressure is 76/42 mmHg, sodium 123 mmol/L and glucose 48 mg/dL. Which life-threatening complication best explains this presentation?",
    clue: "Shock follows interrupted steroid replacement.",
    second: "A patient with autoimmune adrenal failure develops vomiting and circulatory collapse during an infection. Which combination would support acute loss of both cortisol and aldosterone effects?",
    link: "Combine the electrolyte effects of salt loss with impaired glucose production.",
    follow: "Aldosterone deficiency promotes sodium loss and potassium retention. Cortisol deficiency increases vulnerability to fasting hypoglycemia."
  },
  {
    key: "thyroid-storm",
    dx: "Thyroid storm",
    page: 285,
    exp: "p10_0",
    finding: "Hyperthermia, rapid atrial fibrillation and acute delirium",
    contrast: "Severe systemic decompensation in a thyrotoxic patient can follow infection or surgery.",
    take: "Thyroid storm is a clinical emergency.",
    first: "A patient with untreated Graves disease develops pneumonia, a temperature of 40.4 °C, delirium, diarrhea and atrial fibrillation at 172 beats per minute. What endocrine complication is most likely?",
    clue: "Extreme tachycardia and delirium accompany thyrotoxicosis.",
    second: "A patient with biochemical hyperthyroidism deteriorates after urgent surgery. Which constellation suggests a life-threatening thyrotoxic crisis rather than uncomplicated hormone excess?",
    link: "Look for dysfunction beyond tremor and weight loss.",
    follow: "Cardiac and neurologic dysfunction determine clinical severity. Hormone concentrations alone cannot identify the crisis."
  }
]);
