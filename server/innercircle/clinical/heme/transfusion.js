'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "selecting-modified-red-cells",
    topic: "Selecting modified red cells",
    page: 614,
    stem: "A child preparing for an allogeneic stem cell transplant needs red cell support. The team wants to prevent viable lymphocytes in the component from proliferating and damaging recipient tissues. Which component modification is specifically required?",
    options: [
      "Irradiated red cells",
      "Washed red cells",
      "Leukoreduced red cells only",
      "Fresh whole blood",
      "Cryoprecipitate"
    ],
    why: [
      "Washing removes plasma proteins, not T cells.",
      "Leukoreduction does not reliably prevent GVHD.",
      "Fresh blood has more live lymphocytes.",
      "Cryoprecipitate replaces fibrinogen."
    ],
    clue: "The harmful donor cells must lose the ability to divide.",
    reason: "Irradiation damages donor lymphocyte DNA. Reducing the number of leukocytes alone does not reliably prevent transfusion-associated graft-versus-host disease.",
    take: "Prevent donor lymphocyte proliferation with irradiation.",
    exp: "p033_0"
  },
  {
    c: "selecting-modified-red-cells",
    topic: "Selecting modified red cells",
    page: 614,
    stem: "A woman with profound IgA deficiency and documented anti-IgA has twice experienced anaphylaxis during transfusions. No IgA-deficient donor is available for her planned procedure. Which red cell preparation best minimizes exposure to residual plasma proteins?",
    options: [
      "Washed red cells",
      "Irradiated red cells",
      "Leukoreduced red cells",
      "Fresh frozen plasma",
      "Unmodified red cells"
    ],
    why: [
      "Irradiation does not remove IgA.",
      "Leukoreduction does not remove IgA.",
      "Plasma contains IgA.",
      "Standard cells contain some plasma IgA."
    ],
    clue: "The implicated antigen is in residual donor plasma.",
    reason: "An extra wash of red cells removes most plasma, minimizing residual IgA. The transfusion service can arrange appropriately validated double-washed units.",
    take: "Washing targets plasma proteins, whereas irradiation targets lymphocyte proliferation.",
    exp: "p033_0"
  },
  {
    c: "fever-during-transfusion",
    topic: "Fever during transfusion",
    page: 615,
    stem: "Ten minutes after red cells are started, a patient develops rigors, back pain and shock. The transfusion is stopped. Plasma is pink, the urine is dark and the bedside check reveals a unit intended for another patient. Which mechanism is most likely?",
    options: [
      "ABO incompatibility",
      "Anti-IgA antibodies",
      "Cytokines from stored leukocytes",
      "Donor anti-leukocyte antibodies",
      "Recipient IgE to plasma proteins"
    ],
    why: [
      "Anti-IgA can trigger anaphylaxis with hypotension and airway symptoms.",
      "Cytokines cause fever without hemolysis.",
      "Donor anti-leukocyte antibodies can cause acute hypoxemic lung injury.",
      "IgE causes hives."
    ],
    clue: "The clerical error coincides with abrupt intravascular hemolysis.",
    reason: "Preexisting recipient antibodies can activate complement against incompatible donor erythrocytes. Abrupt red cell destruction releases hemoglobin into plasma and urine.",
    take: "Fever with lumbar pain and hemoglobinemia demands urgent compatibility review.",
    exp: "p034_1"
  },
  {
    c: "fever-during-transfusion",
    topic: "Fever during transfusion",
    page: 615,
    stem: "A stable patient develops chills and a temperature rise from 36.8 to 38.2°C during a platelet transfusion. The infusion is stopped. Compatibility and hemolysis studies are negative, cultures remain sterile and oxygenation is unchanged. Which reaction is most likely after this evaluation?",
    options: [
      "Febrile nonhemolytic reaction",
      "Acute hemolytic transfusion reaction",
      "Bacterial sepsis",
      "TRALI",
      "Delayed hemolytic reaction"
    ],
    why: [
      "Acute hemolysis would usually produce laboratory evidence of red cell breakdown.",
      "Contamination can cause high fever and shock, but the clinical course and negative cultures argue against it.",
      "TRALI causes respiratory distress.",
      "Delayed hemolysis occurs days later."
    ],
    clue: "Fever occurs without evidence of red cell destruction, sepsis or lung injury.",
    reason: "Inflammatory cytokines or recipient responses to donor leukocytes can cause isolated fever. More dangerous transfusion reactions must first be excluded.",
    take: "An isolated febrile reaction is a diagnosis of exclusion.",
    exp: "p034_1"
  },
  {
    c: "pulmonary-transfusion-reactions",
    topic: "Pulmonary transfusion reactions",
    page: 615,
    stem: "An otherwise healthy patient develops hypoxemia and diffuse bilateral opacities 90 minutes after plasma transfusion. Blood pressure falls, neck veins are flat and echocardiography shows normal filling pressures. There is no rash or hemolysis. Which donor factor could trigger this syndrome?",
    options: [
      "Donor anti-leukocyte antibodies",
      "Volume overload (TACO)",
      "Anti-IgA antibodies",
      "ABO incompatibility",
      "Bacterial contamination"
    ],
    why: [
      "TACO causes hypertension and responds to diuresis.",
      "Anti-IgA can trigger anaphylaxis with hypotension and airway symptoms.",
      "ABO mismatch causes hemolysis.",
      "Contamination causes septic shock."
    ],
    clue: "Acute pulmonary edema occurs without elevated cardiac filling pressures.",
    reason: "Donor antibodies can activate recipient neutrophils in the pulmonary circulation. Capillary injury produces protein-rich edema in transfusion-related acute lung injury.",
    take: "A permeability leak can mimic cardiogenic edema.",
    exp: "p034_0"
  },
  {
    c: "pulmonary-transfusion-reactions",
    topic: "Pulmonary transfusion reactions",
    page: 617,
    stem: "An older patient with diastolic heart failure becomes breathless during the second red cell unit. Blood pressure is 188/98 mm Hg, neck veins are distended and examination reveals crackles and an S3. The transfusion is stopped. Which treatment addresses the immediate problem?",
    options: [
      "Oxygen and IV furosemide",
      "Epinephrine",
      "IV antibiotics",
      "Steroids",
      "More IV fluids"
    ],
    why: [
      "Epinephrine is first-line for anaphylaxis, which would favor airway compromise or hypotension over raised venous pressure.",
      "Fever and shock would raise concern for contamination, but the dominant findings are hypertensive congestion.",
      "Steroids do not rapidly lower the elevated filling pressures causing this edema.",
      "Additional fluid increases preload and can worsen hydrostatic pulmonary edema."
    ],
    clue: "Hypertension and raised venous pressure point to excess intravascular volume.",
    reason: "Transfusion has exceeded the capacity of the ventricle to accept additional preload. Supplemental oxygen and diuresis address hypoxemia and hydrostatic congestion.",
    take: "High filling pressures favor transfusion-associated circulatory overload.",
    exp: "p036_0"
  },
  {
    c: "delayed-transfusion-complications",
    topic: "Delayed transfusion complications",
    page: 616,
    stem: "Nine days after an uncomplicated transfusion, a previously pregnant patient develops mild jaundice and a falling hemoglobin. A pretransfusion antibody screen was negative, but a repeat screen identifies anti-Kidd and the direct antiglobulin test is positive. Which mechanism explains the delay?",
    options: [
      "Anamnestic response to minor antigen",
      "ABO incompatibility",
      "Donor T cells attacking the host",
      "Bacterial contamination of the unit",
      "IgA deficiency"
    ],
    why: [
      "ABO mismatch is immediate.",
      "GVHD causes rash, diarrhea and pancytopenia.",
      "Contamination causes immediate fever and shock.",
      "Anti-IgA in selected patients with severe IgA deficiency can cause immediate anaphylaxis, not delayed red cell clearance."
    ],
    clue: "An antibody undetectable before transfusion becomes measurable after re-exposure.",
    reason: "Memory B cells respond to a previously encountered red cell antigen. Rising antibody levels accelerate clearance of transfused erythrocytes days later.",
    take: "An old alloantibody may fall below detection and return after exposure.",
    exp: "p035_1"
  },
  {
    c: "delayed-transfusion-complications",
    topic: "Delayed transfusion complications",
    page: 615,
    stem: "Two weeks after receiving a nonirradiated blood component from a relative, a patient develops diffuse rash, profuse diarrhea, fever and progressive pancytopenia. Marrow biopsy shows severe hypoplasia. Which component most likely caused this illness?",
    options: [
      "Donor T lymphocytes",
      "Recipient IgE",
      "ABO antibodies",
      "Donor anti-leukocyte antibodies",
      "Bacterial contamination"
    ],
    why: [
      "IgE causes hives.",
      "ABO antibodies cause immediate hemolysis.",
      "Donor anti-leukocyte antibodies can cause acute hypoxemic lung injury.",
      "Contamination causes early sepsis."
    ],
    clue: "Skin, bowel and marrow injury follow a related donation.",
    reason: "Viable donor lymphocytes can engraft and recognize recipient tissues as foreign. Destruction of hematopoietic tissue explains the profound cytopenias.",
    take: "Delayed rash and diarrhea with marrow failure suggest transfusion-associated graft-versus-host disease.",
    exp: "p034_1"
  }
];
