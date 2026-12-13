'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "somatic-symptom-disorder",
    dx: "Somatic symptom disorder",
    page: 966,
    exp: "p033_0",
    finding: "Excessive time spent managing distressing physical symptoms",
    contrast: "Prominent symptoms attract disproportionate concern and behaviour whether or not disease is present.",
    take: "Assess the burden of the response as well as the symptom.",
    first: "A woman with stable arthritis has spent a year monitoring moderate pain for hours daily, abandoning work and repeatedly requesting scans despite appropriate follow-up. Her response far exceeds the clinical findings. Which diagnosis fits?",
    clue: "The pain and the response to pain are separate clinical questions.",
    reason: "Prominent symptoms attract disproportionate concern and behaviour whether or not disease is present.",
    second: "A patient with chronic abdominal discomfort has undergone appropriate medical evaluation. Which feature supports a psychiatric formulation even if an underlying gastrointestinal disease is also found?",
    link: "A diagnosis does not require medically unexplained symptoms.",
    follow: "The diagnostic issue is the persistent burden of symptom-focused thoughts and behaviour. A coexisting gastrointestinal diagnosis does not settle that question."
  },
  {
    key: "illness-anxiety-disorder",
    dx: "Illness anxiety disorder",
    page: 965,
    exp: "p032_2",
    finding: "Preoccupation with serious disease despite minimal symptoms",
    contrast: "Fear of having an illness dominates for at least six months despite little physical discomfort.",
    take: "Disease fear can drive checking or avoidance.",
    first: "For ten months a healthy man has examined his neck repeatedly for signs of cancer. He has no pain or swelling and is only briefly reassured by normal evaluations. What diagnosis fits?",
    clue: "His primary burden is the possibility of illness.",
    reason: "Fear of having an illness dominates for at least six months despite little physical discomfort.",
    second: "A woman avoids clinics for a year because she fears a devastating diagnosis. What pattern most strongly distinguishes her illness fears from a syndrome dominated by physical distress?",
    link: "Ask how much actual physical discomfort she experiences.",
    follow: "Someone may avoid evaluation because of what they fear it will reveal even when bodily symptoms are slight."
  },
  {
    key: "functional-neurological-symptom-disorder",
    dx: "Functional neurological symptom disorder",
    page: 965,
    exp: "p032_2",
    finding: "Positive examination signs of inconsistent motor function",
    contrast: "Neurologic findings show internal incompatibility with recognized disease patterns without evidence of deception.",
    take: "Demonstrate inconsistency instead of relying on a normal scan.",
    first: "A woman reports new leg weakness. Hip extension is weak on command but normal with resisted flexion of the opposite hip. A neurologist confirms this discrepancy and finds no evidence of deliberate behaviour. Which diagnosis fits?",
    clue: "Automatic movement reveals preserved strength.",
    reason: "Neurologic findings show internal incompatibility with recognized disease patterns without evidence of deception.",
    second: "A man has a disabling tremor that changes rhythm to match tapping with the opposite hand. What type of evidence supports a functional motor presentation?",
    link: "Entrainment is a positive bedside finding.",
    follow: "A tremor that follows a separate voluntary rhythm provides positive evidence of altered movement control. It does not establish intentional production."
  },
  {
    key: "factitious-disorder-imposed-on-self",
    dx: "Factitious disorder imposed on self",
    page: 967,
    exp: "p034_0",
    finding: "Deliberate falsification without evident external reward",
    contrast: "A person knowingly presents as ill despite no obvious outside incentive.",
    take: "Normal results alone never establish fabrication.",
    first: "A patient presents repeatedly as seriously ill. Records confirm intentional fabrication of test reports at multiple hospitals. There is no financial, legal or occupational benefit and no psychosis. Which diagnosis fits?",
    clue: "Deception is established independently of negative tests.",
    reason: "A person knowingly presents as ill despite no obvious outside incentive.",
    second: "An adult repeatedly seeks admission for illnesses that cannot be corroborated. Which verified finding would favour fabrication in the patient role over either genuine distress or pursuit of material gain?",
    link: "Separate evidence of deliberate deception from possible incentives.",
    follow: "Evidence of intentional falsification together with presentation as ill and no apparent external reward supports this diagnosis."
  },
  {
    key: "malingering",
    dx: "Malingering",
    page: 965,
    exp: "p032_2",
    finding: "Conscious symptom production for a concrete benefit",
    contrast: "Deliberate misrepresentation is aimed at a tangible external goal.",
    take: "Identify an explicit external goal and evidence of intent.",
    first: "A worker admits inventing disabling back pain solely to obtain a compensation payment. Examination was previously normal. Which term best describes the admitted behaviour?",
    clue: "The admission establishes intent and a specific incentive.",
    reason: "Deliberate misrepresentation is aimed at a tangible external goal.",
    second: "A student reports total memory loss just before a disciplinary hearing. Which evidence would most strongly support intentional avoidance of consequences as the explanation?",
    link: "An inconvenient deadline alone does not prove deception.",
    follow: "Both intentional production and a concrete external benefit need evidence. A suspicious coincidence establishes neither."
  }
]);
