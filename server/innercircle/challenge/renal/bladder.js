'use strict';

// Inner Circle · Challenge · Nephrology · Urinary Incontinence (notes pp. 44-46).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "sui-pessary-sling", topic: "Stress incontinence", page: 45, kind: "sequence",
    stem: "A 52-year-old woman has leaked urine with coughing, running and lifting for 2 years. She has three children, all delivered vaginally. For 4 months she has done supervised pelvic floor muscle training, lost 6 kg and cut back on caffeine, with only slight improvement. She has no urgency, nocturia or incomplete emptying. She jogs and does not want surgery right now, but wants to return to running without leaking. She is still having menses.\nBMI: 26.\nUrinalysis: normal. Post-void residual: 25 mL.\nPelvic examination: leakage with cough; urethral angle increases by 40 degrees with straining (Q-tip test); mild anterior vaginal wall descent; no atrophy.",
    options: ["Continence pessary", "Midurethral sling", "Oxybutynin", "Vaginal estrogen", "Intermittent self-catheterization"],
    why: [
      "A midurethral sling is used for stress incontinence from urethral hypermobility when conservative measures or a pessary fail and the patient wants surgery.",
      "Antimuscarinics are used for urge incontinence from detrusor overactivity; she has no urgency.",
      "Vaginal estrogen is used for urinary symptoms related to atrophy in postmenopausal women; she is premenopausal with no atrophy.",
      "Self-catheterization is used for overflow incontinence with a high residual.",
    ],
    near: 1,
    closest: "A midurethral sling is the definitive treatment for stress incontinence from urethral hypermobility when pelvic floor training fails. But she does not want surgery now, and a pessary is the next nonsurgical step; it supports the urethra and also helps the anterior wall descent. A sling is offered if the pessary fails.",
    steps: [
      "Leakage with Valsalva and urethral hypermobility (Q-tip over 30 degrees): stress incontinence.",
      "First line, pelvic floor exercises and lifestyle change, has been tried properly.",
      "Next nonsurgical option: continence pessary, which compresses the urethra against the pubic symphysis.",
      "Midurethral sling if the pessary fails or the patient chooses surgery.",
    ],
    reason: "Stress incontinence treatment follows a sequence: lifestyle changes and pelvic floor exercises, then a pessary, then pelvic floor surgery such as a midurethral sling. A continence pessary stabilizes the pelvic floor and compresses the urethra, and it also helps symptomatic prolapse. Midurethral slings are for hypermobility or when a pessary fails.",
    clue: "Stress incontinence that failed 4 months of pelvic floor training, in a woman who declines surgery for now.",
    noise: [
      "Mild anterior wall descent supports a pessary but is not the main indication.",
      "Weight loss and caffeine reduction were correct steps already taken.",
      "Regular menses and no atrophy make estrogen irrelevant.",
    ],
    take: "Stress incontinence after failed Kegels: pessary next; midurethral sling if the pessary fails.",
  },
  {
    c: "urge-atrophy", topic: "Urge incontinence", page: 46, kind: "next-step",
    stem: "A 63-year-old woman, 12 years past menopause, has had urinary urgency, frequency and urge leakage for 1 year. She also has vaginal dryness, itching and pain with intercourse. She has tried timed voiding and cut out tea and cola, with little benefit. She has narrow-angle glaucoma and mild cognitive complaints that worry her. She takes no hormone therapy, and she had a hysterectomy for fibroids at age 45.\nUrinalysis: normal. Urine culture: negative. Post-void residual: 35 mL.\nPelvic examination: pale, thin, dry vaginal mucosa with loss of rugae; no prolapse; no leakage with cough.\nVoiding diary: 13 voids a day, 3 urge leaks, no stress leaks.",
    options: ["Vaginal estrogen", "Oxybutynin", "Midurethral sling", "Oral estrogen-progestin therapy", "Indwelling urinary catheter"],
    why: [
      "Antimuscarinics are used for urge incontinence once reversible causes are treated, but they worsen narrow-angle glaucoma and cognition.",
      "A sling is used for stress incontinence; her diary shows none.",
      "Systemic hormone therapy is used for vasomotor symptoms; it does not improve, and may worsen, incontinence.",
      "Catheters are used for retention, not urge incontinence.",
    ],
    near: 1,
    closest: "Oxybutynin is the usual drug when bladder training fails for urge incontinence. But she has narrow-angle glaucoma and worries about memory, both reasons to avoid an antimuscarinic. Her atrophic vaginitis is a treatable contributor: postmenopausal estrogen deficiency often causes urge symptoms, and local estrogen relieves them.",
    steps: [
      "Voiding diary: urge incontinence without stress leaks.",
      "Behavioral treatment has been tried.",
      "Genitourinary syndrome of menopause (atrophy) contributes to urge symptoms and is reversible.",
      "Local vaginal estrogen treats the atrophy and its urinary symptoms; antimuscarinics are best avoided in her.",
    ],
    reason: "Postmenopausal estrogen deficiency usually causes urge incontinence. In postmenopausal patients, local estrogen relieves urinary symptoms related to atrophy, as well as vaginal dryness and dyspareunia. With glaucoma and cognitive concerns, an antimuscarinic is a poor next choice.",
    clue: "Urge incontinence with atrophic vaginitis in a woman with narrow-angle glaucoma.",
    noise: [
      "A negative urine culture excludes infection as a reversible cause.",
      "A residual of 35 mL excludes overflow.",
      "No leakage with cough confirms there is no stress component to treat.",
    ],
    take: "Postmenopausal urge incontinence with atrophy: vaginal estrogen; avoid antimuscarinics in glaucoma or cognitive impairment.",
  },
  {
    c: "fecal-impaction-ui", topic: "Incontinence in the elderly", page: 45, kind: "priority",
    stem: "An 84-year-old man in a care home has had new urinary incontinence for 10 days, with constant dribbling and small voids. He has Parkinson disease and moderate dementia and recently started oxycodone for a painful shoulder. He has had no bowel movement for 6 days, and staff noticed liquid brown staining of his pad. He is afebrile and at his usual mental baseline.\nAbdomen: mildly distended, a firm mass in the left lower quadrant; suprapubic dullness.\nRectal examination: rectum packed with hard stool; prostate moderately enlarged, smooth.\nBladder scan: 640 mL.\nUrinalysis: trace leukocytes, nitrite negative.\nCreatinine: 1.2 mg/dL (baseline 1.0).",
    options: ["Catheterize and disimpact", "Start tamsulosin and recheck in 2 weeks", "Start oxybutynin for urge incontinence", "Antibiotics for UTI", "Increase the oxycodone dose for comfort"],
    why: [
      "An alpha blocker is used for prostatic obstruction once acute retention is relieved and reversible causes are removed.",
      "Antimuscarinics are used for urge incontinence and would worsen his retention and constipation.",
      "Antibiotics are used for a confirmed UTI; trace leukocytes with a negative nitrite and no fever do not establish infection.",
      "More opioid would be appropriate only for uncontrolled pain; it worsens constipation and retention.",
    ],
    near: 1,
    closest: "BPH could explain retention in an older man, and tamsulosin is often given. But the new opioid, 6 days without stool and a rectum packed with hard stool point to a reversible cause: fecal impaction compressing the bladder neck and causing overflow. Empty the bladder and the rectum first, then review the opioid.",
    steps: [
      "Constant dribbling with a residual of 640 mL: overflow incontinence from retention.",
      "Look for reversible causes in an older patient: drugs (opioids) and stool impaction.",
      "A packed rectum after starting oxycodone explains the outlet obstruction.",
      "Decompress the bladder, disimpact the rectum and start a bowel regimen; reassess the prostate later.",
    ],
    reason: "Potentially reversible causes of incontinence in older patients include drugs, infection, atrophic vaginitis, restricted mobility and stool impaction. Here an opioid caused constipation and impaction, which produced overflow incontinence with a full bladder. Paradoxical liquid stool leaking around the impaction is a clue. Treat by catheter decompression and disimpaction, then prevent recurrence with a bowel regimen and an opioid review.",
    clue: "A packed rectum and liquid stool staining after starting oxycodone, with a 640-mL bladder.",
    noise: [
      "An enlarged prostate is common at his age and may contribute, but it is not the new problem.",
      "Liquid stool staining is overflow around impaction, not diarrhea.",
      "Parkinson disease can affect the bladder but does not explain the sudden change.",
    ],
    take: "New overflow incontinence in an older patient: look for stool impaction and drugs (opioids, anticholinergics).",
  },
];
