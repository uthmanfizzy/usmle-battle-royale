'use strict';

// Inner Circle · Challenge · Rheumatology & MSK · Jaw & Upper Limb (notes pp. 643-651).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "cuff-vs-axillary", topic: "Rotator cuff tear", page: 647, kind: "diagnosis",
    stem: "A 58-year-old man fell down three stairs onto his outstretched left arm 3 weeks ago. The shoulder was dislocated anteriorly and reduced in the emergency department; the reduction note documents intact sensation over the lateral shoulder and a palpable radial pulse. He now cannot lift his arm to comb his hair. He has diabetes and played tennis until last year. There is no deltoid wasting. Passive range of motion is full, but active abduction is weak and painful. When the arm is placed at 90 degrees of abduction and released, it falls to his side. Sensation over the lateral upper arm is normal today.\nShoulder x-ray: concentric reduction, no fracture.\nHbA1c: 7.4%.",
    options: ["Rotator cuff tear", "Axillary nerve injury", "Adhesive capsulitis", "Recurrent anterior dislocation", "Suprascapular nerve entrapment"],
    why: [
      "Axillary nerve injury would cause numbness over the lateral shoulder and deltoid wasting.",
      "Adhesive capsulitis would restrict passive as well as active motion.",
      "Recurrent dislocation would show a dislocated joint on x-ray and apprehension.",
      "Suprascapular entrapment would be considered in overhead athletes with gradual wasting, not after an acute dislocation in a 58-year-old.",
    ],
    near: 1,
    closest: "Axillary nerve injury is a classic complication of anterior dislocation and also weakens abduction. But it causes sensory loss over the lateral shoulder, and his sensation is normal with no deltoid wasting. In patients over 40, dislocation commonly tears the rotator cuff, giving weak active abduction, full passive motion and a positive drop arm test.",
    steps: [
      "He is over 40 and had an acute anterior dislocation, both risk factors for a cuff tear.",
      "Passive motion is full, so the joint itself is not stiff.",
      "Active abduction is weak with a positive drop arm test.",
      "Normal lateral shoulder sensation argues against axillary nerve injury, so this is a cuff tear (confirm with MRI or ultrasound).",
    ],
    reason: "Acute rotator cuff tear (age >40, glenohumeral dislocation) causes lateral shoulder pain, decreased active abduction and a positive drop arm test. Axillary nerve injury mimics it with pain and weak abduction, but sensory loss over the lateral shoulder distinguishes it.",
    clue: "Positive drop arm test with normal lateral shoulder sensation after dislocation at 58.",
    noise: [
      "Diabetes tempts toward adhesive capsulitis, but passive motion is full.",
      "His past tennis is a red herring for an overuse injury.",
    ],
    take: "Weak abduction after dislocation: sensation normal = cuff tear; lateral numbness = axillary nerve.",
  },
  {
    c: "posterior-dislocation-missed", topic: "Shoulder dislocation", page: 648, kind: "interpretation",
    stem: "A 44-year-old man with alcohol use disorder is brought in after a witnessed generalized seizure during withdrawal. He now complains of severe right shoulder pain. He holds the arm against his chest, internally rotated, and resists any attempt to rotate it outward. The front of the shoulder looks flat, and the coracoid and acromion are prominent. Radial pulse is present and sensation is intact. The radiology resident reports the single anteroposterior view as 'no obvious dislocation; possible overlap of the humeral head and glenoid'. His left shoulder was dislocated anteriorly playing football at 20.\nSerum ethanol: 0 mg/dL. Glucose: 92 mg/dL.\nCK: 1,400 U/L.",
    options: ["Posterior shoulder dislocation", "Anterior shoulder dislocation", "Rotator cuff contusion only", "Acromioclavicular separation", "Proximal humerus fracture alone"],
    why: [
      "Anterior dislocation would hold the arm abducted and externally rotated with an anterior bulge, as with his old football injury.",
      "A contusion alone would not lock the arm in internal rotation.",
      "AC separation would cause a step and tenderness at the top of the shoulder.",
      "A fracture alone would usually allow some passive rotation and show a fracture line.",
    ],
    near: 1,
    closest: "Anterior dislocation is the most common type, and he had one before. But after a seizure, violent muscle contraction causes posterior dislocation: arm fixed in adduction and internal rotation, flat anterior shoulder and prominent coracoid. Posterior dislocations are easily missed on a single AP view; axillary or scapular Y views confirm it.",
    steps: [
      "A seizure produces violent muscle contraction, the classic cause of posterior dislocation.",
      "The arm is locked in adduction and internal rotation with loss of anterior contour.",
      "A single AP view can look nearly normal in posterior dislocation.",
      "Clinical findings define a posterior dislocation; obtain axillary or Y views.",
    ],
    reason: "Mechanisms of glenohumeral dislocation include a blow to the abducted arm, a FOOSH or violent muscle contraction such as a seizure. Posterior dislocation holds the arm in adduction and internal rotation, with loss of anterior contour and prominence of the coracoid and acromion.",
    clue: "Arm locked in internal rotation after a seizure with a flat anterior shoulder.",
    noise: [
      "His old anterior dislocation anchors toward the common type.",
      "The raised CK reflects the seizure, not the shoulder injury.",
    ],
    take: "Seizure + arm stuck in adduction/internal rotation: posterior dislocation, often missed on AP view.",
  },
  {
    c: "frozen-vs-cuff", topic: "Adhesive capsulitis", page: 646, kind: "diagnosis",
    stem: "A 52-year-old woman with hypothyroidism and type 1 diabetes has 4 months of right shoulder pain that began without injury. At first the pain was severe and woke her at night; now it is less painful but she cannot reach her back pocket or fasten her bra. She works as a hairdresser and holds her arms up all day. Active and passive external rotation are both reduced to 15 degrees, and passive abduction stops at 80 degrees with a firm end feel. Strength is normal within her range. Neer and Hawkins tests cannot be done fully because of stiffness.\nTSH: 3.2 mU/L on levothyroxine.\nShoulder x-ray: normal joint space, no calcification.",
    options: ["Adhesive capsulitis", "Rotator cuff tendinopathy", "Full-thickness rotator cuff tear", "Glenohumeral osteoarthritis", "Calcific tendinitis"],
    why: [
      "Tendinopathy would keep passive range of motion normal, with positive impingement tests.",
      "A cuff tear would cause weakness with preserved passive motion.",
      "Glenohumeral OA would show joint narrowing and osteophytes on x-ray.",
      "Calcific tendinitis would show calcium deposits on x-ray.",
    ],
    near: 1,
    closest: "Overhead work as a hairdresser makes rotator cuff impingement tempting. But tendinopathy preserves passive motion. Here both active and passive motion are lost, stiffness now outweighs pain, the x-ray is normal, and she has diabetes and hypothyroidism, which define adhesive capsulitis.",
    steps: [
      "She has diabetes and hypothyroidism, both risk factors for frozen shoulder.",
      "Pain came first, then stiffness, matching the painful then stiff phases.",
      "Both active and passive range are reduced, unlike cuff disease.",
      "A normal x-ray excludes OA and calcific tendinitis, leaving adhesive capsulitis.",
    ],
    reason: "Adhesive capsulitis is glenohumeral capsule contracture with poorly localized pain, stiffness out of proportion to pain and reduced active and passive range of motion. Diabetes and hypothyroidism are risk factors; x-ray is used to exclude other causes.",
    clue: "Loss of both active and passive motion in a diabetic with a normal x-ray.",
    noise: [
      "Her overhead work tempts an impingement diagnosis.",
      "A normal TSH on treatment does not remove hypothyroidism as a risk factor.",
    ],
    take: "Active AND passive motion lost, normal x-ray: adhesive capsulitis.",
  },
  {
    c: "carpal-tunnel-severe", topic: "Carpal tunnel syndrome", page: 644, kind: "sequence",
    stem: "A 61-year-old woman on hemodialysis for 7 years has 18 months of numbness and burning in her right thumb, index and middle fingers that wakes her most nights. She has worn a wrist splint at night for 6 months and had one steroid injection with only brief relief. She now drops cups and has visible flattening of the thenar eminence with weak thumb abduction. Her fistula is in the left arm. Tinel and Phalen tests are positive on the right. Neck movement does not reproduce symptoms and reflexes are normal.\nHbA1c: 5.6%. TSH: normal.\nThe hand surgeon is ready to operate but wants the diagnosis and severity confirmed first.",
    options: ["Nerve conduction studies before release", "Carpal tunnel release without testing", "Second steroid injection", "Cervical spine MRI", "Switch dialysis access to the right arm"],
    why: [
      "Release without testing would be acceptable in some mild classic cases, but before surgery electrodiagnosis is used to confirm and grade severity.",
      "Another injection would be considered for milder disease without atrophy.",
      "Cervical MRI would be indicated with neck pain, dermatomal findings or reflex changes.",
      "Moving the access would not treat established median nerve compression.",
    ],
    near: 1,
    closest: "Her presentation is classic and surgery is clearly indicated, so going straight to release is tempting. When surgery is being considered, nerve conduction studies are performed to confirm the diagnosis and measure the extent of nerve injury, which also guides prognosis.",
    steps: [
      "End-stage renal disease on dialysis is a risk factor for carpal tunnel syndrome.",
      "Splinting and injection have failed and she has thenar atrophy, so surgery is indicated.",
      "Before surgery, the diagnosis and severity are confirmed electrodiagnostically.",
      "Order nerve conduction studies, then carpal tunnel release.",
    ],
    reason: "Carpal tunnel syndrome is treated with splinting, then steroid injection, and surgery for severe or refractory disease. When surgery is considered, electrodiagnostic testing confirms the diagnosis and evaluates nerve injury. Dialysis-related CTS involves amyloid and calcium phosphate deposition and access-related factors.",
    clue: "Refractory CTS with thenar atrophy in a dialysis patient heading for surgery.",
    noise: [
      "Her fistula is on the other arm, so access-related steal is not the cause.",
      "Normal glucose and TSH exclude other risk factors without changing the plan.",
    ],
    take: "CTS going to surgery: confirm with nerve conduction studies first.",
  },
];
