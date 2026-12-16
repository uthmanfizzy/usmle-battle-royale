/**
 * Past Step 1 · Recall set 25 (undated): questions rebuilt from the list of
 * "new questions" in one student's exam notes (about 22 recalls, partly in
 * Arabic), from a large recall compilation. The notes give no exam date; the
 * writer's Arabic commentary on other students' notes that follows the list
 * has no stems of its own and was left out.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the notes. Choices are shuffled when played. Only append: a
 * question's position is part of its rating id.
 */
const IMG = '/past-step1/recalls/';
// A wrong choice written "choice|reason" adds "Not choice: reason." to the explanation.
const Q = (n, s, q, answer, wrong, why) => {
  const o = [answer];
  const notes = [];
  for (const w of wrong) {
    const [text, reason] = w.split('|');
    o.push(text);
    if (reason) notes.push(`Not ${text}: ${reason}`);
  }
  return { n, s, q, o, a: 0, why: [why, ...notes].join(' ') };
};

export const RECALL_SET_25 = [
  Q(1, 'Behavioral Science', 'Patients having a new surgery are followed, recording pain and complications before and after. Design?', 'Prospective cohort', ['Case-control', 'Case series', 'Retrospective cohort'], 'Followed forward in time.'),
  Q(2, 'Behavioral Science', 'Mean blood pressure of 300 students measured before and after the same intake. Test?', 'Paired t-test', ['Independent t-test', 'ANOVA', 'Chi-square'], 'Same subjects measured twice.'),
  { ...Q(3, 'Behavioral Science', 'Forest plot: every study’s CI crosses 1, but the pooled RR is above 1 with a CI excluding 1. Conclusion?', 'Individual studies are not significant; the meta-analysis shows a significant increased risk', ['Pooled result is not significant', 'Studies show significant harm', 'Exposure is protective'], 'Pooling increases power.'), img: IMG + 'x25-03.jpg', imgAlt: 'Forest plot' },
  Q(5, 'Pharmacology', 'Drug that worsens Raynaud phenomenon?', 'Amphetamines', ['Nifedipine', 'Losartan', 'Prazosin'], 'Sympathomimetic vasoconstriction.'),
  Q(6, 'Physiology', 'Raised ICP: hyperventilation helps by?', 'Lowering PaCO2, which lowers cerebral blood flow', ['Lowering PaCO2, raising blood flow', 'Raising PaCO2, lowering blood flow', 'Raising PaO2 only'], 'Cerebral vasoconstriction.'),
  { ...Q(8, 'Pathology', 'Lip and mucosal telangiectasias with recurrent nosebleeds and GI bleeding. Diagnosis?', 'Hereditary hemorrhagic telangiectasia', ['Peutz–Jeghers', 'Sturge–Weber', 'von Willebrand disease'], 'Osler–Weber–Rendu (ENG, ACVRL1).'), img: IMG + 'x25-08.jpg', imgAlt: 'Lips' },
  Q(9, 'Anatomy', 'Commonest site of nasal polyps?', 'Middle meatus (ethmoid region)', ['Inferior meatus', 'Superior meatus', 'Nasal septum'], 'From ethmoid sinuses.'),
  Q(10, 'Pathology', 'Nasal polyp in aspirin-sensitive patient: histology?', 'Edematous stroma with eosinophils and mucous glands under respiratory epithelium', ['Squamous carcinoma', 'Normal mucosa', 'Granulomas'], 'Inflammatory polyp.'),
  Q(11, 'Pathology', 'Sjögren syndrome complication?', 'B-cell (MALT) lymphoma', ['Lung cancer', 'Renal cell carcinoma', 'Melanoma'], 'Parotid enlargement warns.'),
  Q(12, 'Anatomy', 'Fourth-degree perineal tear with fecal incontinence. Nerve?', 'Inferior rectal (branch of pudendal)', ['Pelvic splanchnic', 'Posterior labial', 'Sacral splanchnic'], 'External anal sphincter.'),
  Q(13, 'Pharmacology', 'Catheter-associated pyelonephritis with sepsis. Empiric therapy?', 'Cefepime (antipseudomonal)', ['TMP-SMX', 'Nitrofurantoin', 'Amoxicillin'], 'Cover Pseudomonas. (The writer chose vancomycin; urinary sepsis needs gram-negative cover.)'),
  { ...Q(14, 'Pharmacology', 'Woman with itchy back lesions; son has itchy wrist burrows. Treatment?', 'Permethrin', ['Ketoconazole', 'Hydrocortisone', 'Acyclovir'], 'Scabies; treat contacts.'), img: IMG + 'x25-14.jpg', imgAlt: 'Back with itchy lesions' },
  { ...Q(15, 'Microbiology', 'Bloody diarrhea; stool microscopy shows this cyst. Organism?', 'Entamoeba histolytica', ['Cryptosporidium', 'Giardia', 'Balantidium'], 'Flask ulcers.'), img: IMG + 'x25-15.jpg', imgAlt: 'Stool microscopy' },
  { ...Q(16, 'Immunology', 'Rising creatinine 2 months after kidney transplant; interstitial lymphocytes. Rejection?', 'Acute', ['Hyperacute', 'Chronic', 'GVHD'], 'Days to months.'), img: IMG + 'x25-16.jpg', imgAlt: 'Renal biopsy' },
  Q(17, 'Pathology', 'Suspected pleural effusion, no signs of heart disease. Next step?', 'Chest x-ray', ['Echo', 'PFTs', 'CT angiography'], 'Confirm effusion.'),
  Q(18, 'Pathology', 'RUQ pain suggesting gallstones. Next step?', 'Ultrasound', ['X-ray', 'ERCP', 'MRI'], 'First-line.'),
  Q(20, 'Biochemistry & Genetics', 'Thiamine deficiency: enzyme affected?', 'Pyruvate dehydrogenase', ['Pyruvate carboxylase', 'Methylmalonyl-CoA mutase', 'Transaminase'], 'Also α-KG DH, transketolase.'),
  Q(21, 'Biochemistry & Genetics', 'Biotin deficiency: enzyme affected?', 'Pyruvate carboxylase', ['Pyruvate dehydrogenase', 'Transketolase', 'Lactate dehydrogenase'], 'Carboxylases.'),
  Q(22, 'Physiology', 'Pitting edema: interstitial water binds to?', 'Proteoglycans (glycosaminoglycans)', ['Collagen', 'Elastin', 'Basement membrane'], 'Hydrated gel.'),
];
