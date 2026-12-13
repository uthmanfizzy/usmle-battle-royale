'use strict';

module.exports = [
  {
    c: "changes-during-augmentation",
    topic: "Changes during augmentation",
    kind: "priority",
    page: 466,
    exp: "p076_0",
    stem: "A patient at 39 weeks is receiving oxytocin for inadequate contractions. The fetal baseline had been 140/min with moderate variability. Over the last thirty minutes the monitor shows seven contractions in each ten-minute interval and repeated gradual fetal heart rate decreases whose lowest points follow the contraction peaks. The cervix is seven centimeters and the head remains at minus one station. Maternal oxygen saturation is 99% on room air, pressure is stable and there is no bleeding. A trainee proposes increasing the infusion because cervical change has been slow. Which immediate adjustment is appropriate while summoning obstetric review?",
    options: [
      "Stop oxytocin and reposition laterally",
      "Increase the oxytocin infusion further",
      "Give routine oxygen without changing the infusion",
      "Begin immediate vacuum extraction",
      "Use amnioinfusion as the first response"
    ],
    why: [
      "This is considered when activity is inadequate and fetal status permits.",
      "Oxygen is appropriate for maternal hypoxemia.",
      "This typically requires full dilation and an appropriately engaged presenting head.",
      "This may be considered for recurrent variable decelerations from cord compression."
    ],
    steps: [
      "Count contractions over thirty minutes.",
      "Identify recurrent delayed decelerations.",
      "Reduce stimulation and reassess promptly."
    ],
    noise: [
      "Slow dilation does not justify further stimulation when uterine activity is already excessive."
    ],
    near: 1,
    closest: "More oxytocin could further reduce recovery time between contractions.",
    clue: "The change followed augmentation and the mother is normoxic.",
    reason: "Excess contractions shorten placental reperfusion time. Removing the stimulus and repositioning address reversible contributors while the team reassesses fetal status.",
    take: "Correct tachysystole and escalate if the tracing does not recover."
  },
  {
    c: "an-unusual-oscillation",
    topic: "An unusual oscillation",
    kind: "interpretation",
    page: 406,
    exp: "p016_2",
    img: "q_sinusoidal",
    alt: "Fetal heart rate tracing with a smooth, regular wave-like oscillation around 140/min and no beat-to-beat variability, above a contraction channel.",
    stem: "A patient at 35 weeks reports a striking decrease in fetal movement following abdominal trauma. Her vital signs are normal and her hemoglobin is unchanged. The uterus is soft between infrequent contractions. The fetal heart rate recording is shown. The same smooth oscillation continues without accelerations for 32 minutes. She has received no opioids or sedatives and the monitor is confirmed to be recording the fetal rather than maternal pulse. While the team initiates emergency obstetric assessment, which explanation should be especially concerning even though maternal laboratory values have remained stable?",
    options: [
      "Fetal anemia from fetomaternal hemorrhage",
      "An uncomplicated fetal sleep interval",
      "A brief medication-related pseudosinusoidal pattern",
      "Intermittent compression of the umbilical cord",
      "Ordinary vagal slowing during head descent"
    ],
    why: [
      "This fits transiently diminished reactivity followed by normal variability.",
      "This is considered after recent opioid administration with transient changes.",
      "This typically produces abrupt variable drops.",
      "This fits gradual dips synchronized with individual contractions."
    ],
    steps: [
      "Inspect the regularity of the waveform.",
      "Establish persistence and absent normal variability.",
      "Relate the pattern to fetal oxygen carriage."
    ],
    noise: [
      "A normal maternal hemoglobin level cannot quantify blood lost from a much smaller fetal circulation."
    ],
    near: 1,
    closest: "A sleep cycle may reduce variability but does not usually generate this persistent smooth wave.",
    clue: "The waveform persists beyond twenty minutes without a medication explanation.",
    reason: "A sustained true sinusoidal tracing after trauma raises concern for major loss of fetal erythrocytes into the maternal circulation.",
    take: "The fetal compartment can lose a critical blood volume without maternal anemia."
  }
];
