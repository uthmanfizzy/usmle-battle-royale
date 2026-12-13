'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "pulmonary-edema-after-red-cells",
    topic: "Pulmonary edema after red cells",
    page: 617,
    kind: "diagnosis",
    stem: "An 81-year-old woman with chronic kidney disease and preserved left ventricular ejection fraction receives two units of red cells after operative blood loss. Near the end of the second unit she develops severe dyspnea. The infusion is stopped and oxygen is started. Her blood pressure has increased from 132/68 to 192/96 mm Hg. She has a new S3, distended neck veins and crackles. Radiography shows bilateral airspace opacities and small pleural effusions. Her fluid balance is positive by 3 liters since admission. Her temperature is unchanged, hemolysis studies are negative and she improves considerably after intravenous diuresis. Which reaction best fits?",
    options: [
      "Transfusion-associated circulatory overload",
      "Transfusion-related acute lung injury",
      "Acute hemolytic transfusion reaction",
      "Anaphylactic reaction to plasma proteins",
      "Bacterial contamination of the component"
    ],
    why: [
      "TRALI fits acute hypoxemia and bilateral infiltrates when hydrostatic pressure is not the main cause.",
      "This typically causes fever, pain and laboratory evidence of red cell destruction.",
      "Anaphylaxis would favor abrupt hypotension, bronchospasm or angioedema.",
      "Contamination typically produces fever, rigors and systemic instability rather than isolated pressure overload."
    ],
    steps: [
      "Establish that symptoms began during transfusion.",
      "Look for evidence of elevated cardiac filling pressure.",
      "Use improvement after diuresis as supporting evidence for hydrostatic edema."
    ],
    noise: [
      "A preserved ejection fraction does not guarantee normal ventricular filling or adequate reserve."
    ],
    near: 1,
    closest: "The timing fits both pulmonary reactions, but neck vein distension and hypertension strongly favor volume overload.",
    trap: "A bilateral infiltrate after transfusion does not establish permeability injury.",
    clue: "The rising blood pressure and positive fluid balance precede rapid improvement with diuresis.",
    reason: "The transfusion increased preload beyond the patient's cardiac and renal reserve. Elevated pulmonary capillary pressure then drove fluid into alveoli.",
    take: "Use hemodynamics to distinguish the two major pulmonary transfusion reactions.",
    exp: "p036_0"
  },
  {
    c: "directed-donation-from-a-relative",
    topic: "Directed donation from a relative",
    page: 614,
    kind: "prevention",
    stem: "A 45-year-old patient requires red cells for planned surgery. Her brother is an eligible directed donor and his crossmatch is compatible. She has no known immunodeficiency. The blood bank routinely removes most leukocytes from all red cell components, and she once developed a small urticarial rash during a transfusion. Her surgeon asks about the additional precaution specifically required because this cellular component is from a first-degree relative. The complication of concern would present later with fever, diarrhea, a diffuse rash and severe marrow failure. Which modification most directly prevents that complication?",
    options: [
      "Irradiate the cellular component",
      "Rely on routine prestorage leukoreduction alone",
      "Wash the unit to remove plasma proteins",
      "Select a unit matched for additional red cell antigens",
      "Give an antihistamine before the transfusion"
    ],
    why: [
      "Leukoreduction helps reduce febrile reactions but may leave enough viable lymphocytes to engraft.",
      "Washing is used for selected recurrent severe allergic reactions rather than preventing lymphocyte proliferation.",
      "Extended matching helps prevent alloimmunization in patients needing repeated red cell transfusions.",
      "An antihistamine may treat urticaria but cannot prevent donor lymphocytes from dividing."
    ],
    steps: [
      "Recognize the delayed syndrome as graft-versus-host disease.",
      "Consider the increased chance of shared HLA characteristics between relatives.",
      "Prevent donor lymphocyte proliferation rather than simply lowering cell numbers."
    ],
    noise: [
      "The prior isolated rash suggests a different immediate reaction and does not determine the related-donor precaution."
    ],
    near: 1,
    closest: "Routine filtration reduces leukocyte burden but cannot reliably render remaining lymphocytes incapable of proliferation.",
    trap: "A compatible red cell crossmatch does not address viable donor lymphocytes.",
    clue: "The cellular donation comes from a first-degree relative.",
    reason: "Shared HLA characteristics can permit donor T cells to escape recipient clearance even in an immunocompetent patient. Irradiation prevents their clonal expansion.",
    take: "Related cellular donations require protection against transfusion-associated graft-versus-host disease.",
    exp: "p033_0"
  }
];
