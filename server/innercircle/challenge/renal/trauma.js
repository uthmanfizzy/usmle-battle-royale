'use strict';

// Inner Circle · Challenge · Nephrology · GU Trauma & Surgery (notes pp. 59-62).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "kidney-trauma-unstable", topic: "Kidney injury", page: 59, kind: "priority",
    stem: "A 27-year-old man is brought in after his motorcycle hit a wall at high speed. He has left flank bruising, left lower rib tenderness and left costovertebral angle tenderness. A urethral catheter, placed after a normal meatus and rectal examination, drains bright red urine. He has received 2 L of crystalloid and 2 units of blood. Blood pressure is 78/44 mm Hg and pulse 138/min, and he is becoming drowsy.\nHemoglobin: 8.2 g/dL (12.9 on arrival 30 minutes ago).\nFAST: free fluid in the left upper quadrant and left paracolic gutter.\nChest x-ray: left lower rib fractures, no pneumothorax.\nPelvic x-ray: no fracture.",
    options: ["Emergency laparotomy", "Contrast-enhanced CT of the abdomen and pelvis", "Retrograde urethrogram", "Retrograde cystogram", "Renal ultrasound with Doppler"],
    why: [
      "Contrast CT is used for blunt renal trauma with hematuria in hemodynamically stable patients.",
      "A urethrogram is used when there is blood at the meatus or a catheter cannot be passed; his catheter passed without difficulty.",
      "Cystography is used for suspected bladder rupture in a stable patient, often with a pelvic fracture.",
      "Ultrasound is used for FAST screening at the bedside; it cannot stage renal injury and delays control of bleeding.",
    ],
    near: 1,
    closest: "Gross hematuria and flank signs after blunt trauma call for contrast CT, but only in a hemodynamically stable patient. He is in hemorrhagic shock despite fluid and blood, with free fluid on FAST, so he needs immediate operative control in the operating room, not a trip to the scanner.",
    steps: [
      "Gross hematuria after blunt trauma suggests kidney or bladder injury.",
      "The usual test is contrast CT, but only in hemodynamically stable patients.",
      "He remains hypotensive and tachycardic after fluids and blood, with positive FAST.",
      "Unstable blunt abdominal trauma with free fluid needs emergency laparotomy.",
    ],
    reason: "Evaluation of kidney injury in blunt trauma with flank pain, ecchymosis, CVA tenderness and hematuria is a contrast-enhanced CT of the abdomen and pelvis in hemodynamically stable patients. A patient in shock despite resuscitation with free intraperitoneal fluid has life-threatening bleeding, likely from the spleen and kidney, and must go straight to laparotomy.",
    clue: "Persistent hypotension despite fluid and blood, with positive FAST.",
    noise: [
      "Rib fractures and left upper quadrant fluid suggest splenic injury as well.",
      "Normal meatus and rectal examination allowed safe catheterization.",
      "No pelvic fracture lowers concern for bladder or posterior urethral injury.",
    ],
    take: "Blunt GU trauma with hematuria: CT if stable; laparotomy if unstable despite resuscitation.",
  },
  {
    c: "penile-fracture", topic: "Urethral injury", page: 61, kind: "priority",
    stem: "A 36-year-old man comes to the emergency department 2 hours after he heard a 'pop' during vigorous intercourse, followed by sudden pain and immediate loss of erection. His penis is now swollen, purple and bent to the left, and he has blood at the urethral meatus and has not tried to void. He has no history of Peyronie disease or erectile problems. He is otherwise well and takes no medication.\nVital signs: normal.\nExamination: large penile hematoma confined by Buck fascia ('eggplant deformity'); a tender palpable defect on the right shaft.\nUrinalysis: not obtained.\nPlanned: retrograde urethrogram is being prepared to assess the urethra.",
    options: ["Urgent surgical exploration and repair", "Ice, analgesia and outpatient urology follow-up", "Insert a Foley catheter now to drain the bladder", "Delayed repair after 6-12 weeks", "Doppler ultrasound and observation for 1 week"],
    why: [
      "Conservative management was once used, but it leads to more curvature, erectile dysfunction and stricture than early repair.",
      "A Foley is used when the urethra is known to be intact; blind catheterization with suspected urethral injury can worsen a partial tear.",
      "Delayed repair after 6-12 weeks is used for posterior urethral injuries managed with a suprapubic catheter.",
      "Ultrasound can help when the diagnosis is uncertain, but the history and examination here are classic and repair should not wait.",
    ],
    near: 3,
    closest: "Delayed repair is the rule for posterior urethral injuries, which are managed with a suprapubic catheter first. But this is an anterior urethral injury with penile fracture, and anterior injuries are typically repaired urgently, within about 24 hours, to preserve erectile function and prevent stricture.",
    steps: [
      "A 'pop', immediate detumescence and an eggplant hematoma mean penile fracture (tunica albuginea rupture).",
      "Blood at the meatus suggests an associated anterior urethral injury; do not pass a Foley.",
      "A retrograde urethrogram assesses the urethra preoperatively.",
      "Anterior urethral injuries such as penile fracture are repaired urgently, within 24 hours.",
    ],
    reason: "The goals of urethral injury management are preserving continence and sexual function. Anterior urethral injuries, such as penile fracture or straddle injury, are typically repaired urgently (within 24 hours). Posterior injuries, usually from pelvic fractures, are managed with a suprapubic catheter and delayed urethroplasty. A Foley is not recommended when urethral injury is suspected.",
    clue: "Penile fracture with blood at the meatus.",
    noise: [
      "Deviation of the penis reflects the side of the hematoma and tear, not Peyronie disease.",
      "Normal vital signs do not reduce the urgency of repair.",
      "Not having tried to void yet does not change the plan.",
    ],
    take: "Anterior urethral injury (penile fracture, straddle): urgent repair within 24 hours; posterior: delayed.",
  },
  {
    c: "bilateral-ureteral-injury", topic: "Ureteral injury", page: 60, kind: "exception",
    stem: "A 46-year-old woman had a difficult total abdominal hysterectomy with bilateral salpingo-oophorectomy for large fibroids and endometriosis 18 hours ago, with heavy bleeding controlled by multiple sutures. Since surgery she has produced almost no urine. Her bladder catheter flushes freely and the bladder scan is empty. She has bilateral flank discomfort. She received 3 L of crystalloid and is now edematous with clear lungs. Blood pressure is 128/80 mm Hg and pulse 92/min.\nCreatinine: 2.8 mg/dL (0.7 before surgery). Potassium: 5.3 mEq/L.\nUrine output: 40 mL in 12 hours.\nRenal ultrasound: bilateral moderate hydronephrosis.",
    options: ["Bilateral ureteral injury; decompress", "Prerenal AKI from blood loss; give more IV fluid", "Acute tubular necrosis; supportive care", "Blocked bladder catheter; replace it", "Single ureteral injury; observe"],
    why: [
      "More fluid would be appropriate for prerenal AKI, but she is already edematous, normotensive and hydronephrotic.",
      "ATN is suspected after prolonged hypotension or nephrotoxins, with no hydronephrosis.",
      "Replacing the catheter is appropriate when it is blocked; hers flushes and the bladder is empty.",
      "A single ureteral injury typically leaves creatinine normal, because the other kidney compensates.",
    ],
    near: 4,
    closest: "Ureteral injury after hysterectomy usually involves one ureter and leaves creatinine normal, presenting with flank pain and unilateral hydronephrosis. Here she is anuric with a rising creatinine and bilateral hydronephrosis, which means both ureters are obstructed, likely ligated in the hemostatic sutures. Both kidneys need urgent drainage.",
    steps: [
      "Ureters are most often injured during gynecologic surgery, especially hysterectomy.",
      "One injured ureter: flank pain, hydronephrosis and a normal creatinine.",
      "Anuria with an empty bladder, rising creatinine and bilateral hydronephrosis means both ureters are blocked.",
      "Urgent urology: nephrostomy tubes or stents, then repair.",
    ],
    reason: "Ureteral injury is usually unilateral after gynecologic surgery, so creatinine stays normal. Anuria with an empty bladder after a difficult hysterectomy, plus bilateral hydronephrosis and rising creatinine, means bilateral obstruction from ligation. This is a postrenal AKI that needs urgent decompression with bilateral nephrostomy or stents.",
    clue: "Anuria, empty bladder and bilateral hydronephrosis after hysterectomy.",
    noise: [
      "Blood loss during surgery makes prerenal AKI tempting, but she is normotensive and volume overloaded.",
      "Edema with clear lungs reflects the 3 L of fluid given.",
      "Potassium of 5.3 is rising but not yet an emergency on its own.",
    ],
    take: "Anuria after pelvic surgery with bilateral hydronephrosis: bilateral ureteral injury; decompress urgently.",
  },
];
