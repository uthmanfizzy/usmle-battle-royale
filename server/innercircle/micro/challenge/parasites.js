'use strict';

module.exports = [
  {
    c: "an-incidental-cyst-before-biopsy",
    topic: "An incidental cyst before biopsy",
    kind: "next-step",
    page: 1057,
    exp: "p30_1",
    stem: "A 45-year-old woman is referred for aspiration of a liver lesion identified during evaluation of intermittent upper abdominal pressure. She grew up in a sheep-raising community with working dogs. She has no fever, leukocytosis, jaundice or prior dysentery. A remote episode of biliary colic led to discovery of small gallstones. Ultrasound now shows a well-defined 9-cm cyst containing several smaller cysts arranged around its edge and a folded internal membrane. The bile ducts are not dilated and the common duct is clear. Before proceeding with the proposed routine aspiration, what is the most appropriate next step?",
    options: [
      "Defer routine puncture and arrange specialist evaluation for hydatid disease",
      "Proceed with simple diagnostic aspiration as for an ordinary cyst",
      "Treat as an uncomplicated incidental simple cyst without further review",
      "Arrange urgent biliary decompression",
      "Assume an amebic abscess based on residence abroad"
    ],
    why: [
      "Selected percutaneous procedures may be used under specialist protocols after the lesion is classified, but routine puncture is unsafe here.",
      "Observation alone may be appropriate for a simple asymptomatic thin-walled cyst without internal structures.",
      "Decompression would be appropriate for obstructive cholangitis with compatible clinical and imaging findings.",
      "Amebic liver disease typically presents with inflammatory symptoms and a collection without organized daughter cysts."
    ],
    steps: [
      "Identify internal architecture inconsistent with a simple cyst.",
      "Integrate the rural livestock history.",
      "Recognize the risk of unplanned release of cyst contents."
    ],
    noise: [
      "The gallstones are incidental to the nested cystic structure and there is no evidence of obstruction."
    ],
    near: 1,
    closest: "Specialist-directed intervention is different from proceeding blindly with a routine diagnostic puncture.",
    clue: "Daughter cysts and a folded membrane are visible within the liver lesion.",
    reason: "Cystic echinococcosis requires stage-specific evaluation. Unplanned leakage may cause severe allergic reactions or secondary dissemination, so specialist review should precede intervention.",
    take: "Characterize a complex hepatic cyst before deciding how to sample it."
  },
  {
    c: "syncope-and-dysphagia-years-after-migration",
    topic: "Syncope and dysphagia years after migration",
    kind: "complication",
    page: 1058,
    exp: "p31_0",
    stem: "A 47-year-old man who moved from rural Bolivia two decades ago has progressive difficulty swallowing both liquids and solids. Contrast imaging shows a severely dilated esophagus tapering smoothly at its distal end. He also reports longstanding constipation and two abrupt episodes of loss of consciousness without a prodrome. Endoscopy excludes an obstructing mass. His resting ECG shows right bundle branch block and left anterior fascicular block. Echocardiography demonstrates an apical aneurysm despite previously normal coronary angiography. Chronic Trypanosoma cruzi infection is confirmed. Which complication should be prioritized as an explanation for his syncope?",
    options: [
      "Intermittent high-grade atrioventricular block",
      "Orthostatic hypotension from reduced intake",
      "Aspiration during meals",
      "Severe aortic stenosis",
      "Hypoglycemia from prolonged fasting"
    ],
    why: [
      "Volume depletion would fit symptoms reproducibly triggered by standing with a documented pressure drop.",
      "Aspiration would be suggested by choking and desaturation in close temporal relation to swallowing.",
      "Aortic stenosis typically produces a characteristic murmur and echocardiographic valve obstruction.",
      "This would be supported by documented low glucose during an event and relief with glucose correction."
    ],
    steps: [
      "Connect esophageal dysmotility and structural heart disease.",
      "Recognize disease in two ventricular conduction pathways.",
      "Prioritize an intermittent cardiac cause of sudden syncope."
    ],
    noise: [
      "Poor oral intake may cause dizziness but does not explain the bifascicular conduction abnormality."
    ],
    near: 1,
    closest: "Dehydration is plausible with dysphagia, yet abrupt unheralded syncope and conduction disease warrant cardiac assessment.",
    clue: "Bifascicular block is present in a patient with chronic infectious cardiomyopathy.",
    reason: "Chagas cardiomyopathy can damage the conduction system and produce intermittent complete heart block. Ventricular arrhythmias are another serious possibility, so rhythm evaluation is important.",
    take: "Look beyond the gastrointestinal presentation for dangerous cardiac complications."
  }
];
