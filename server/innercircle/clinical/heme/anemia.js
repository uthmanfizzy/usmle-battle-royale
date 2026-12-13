'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "inflammation-and-iron-restriction",
    topic: "Inflammation and iron restriction",
    page: 583,
    stem: "A woman with draining sinus tracts from chronic osteomyelitis feels tired. Hemoglobin is 10.2 g/dL, MCV 79 fL and the reticulocyte count is low. Serum iron and transferrin are reduced despite ferritin of 420 ng/mL. Which diagnosis fits best?",
    options: [
      "Anemia of inflammation",
      "Iron deficiency anemia",
      "Beta-thalassemia trait",
      "Lead poisoning",
      "Alpha-thalassemia trait"
    ],
    why: [
      "Depleted iron stores generally lower ferritin and raise total iron-binding capacity.",
      "A relatively high red cell count with microcytosis and elevated HbA2 suggests reduced beta-chain synthesis.",
      "Exposure to lead can cause abdominal colic, neuropathy and coarse basophilic stippling.",
      "Microcytosis with preserved iron stores and normal adult hemoglobin fractions can reflect alpha-chain loss."
    ],
    clue: "Transferrin falls even though little iron reaches the marrow.",
    reason: "Chronic inflammation traps iron in storage cells. Ferritin rises as an acute-phase protein while the liver makes less transferrin.",
    take: "Low circulating iron can coexist with full stores.",
    exp: "p002_0"
  },
  {
    c: "inflammation-and-iron-restriction",
    topic: "Inflammation and iron restriction",
    page: 583,
    stem: "A man with active Crohn disease has worsening anemia despite control of intestinal bleeding. A marrow sample contains abundant stainable iron in macrophages but little iron in erythroblasts. Which process best explains this distribution?",
    options: [
      "Increased hepcidin activity",
      "Loss of intrinsic factor",
      "Chronic gastrointestinal blood loss",
      "Reduced globin production",
      "Peripheral red cell destruction"
    ],
    why: [
      "Parietal cell injury or gastric resection can prevent cobalamin absorption in the ileum.",
      "Ongoing iron loss eventually depletes ferritin and produces microcytosis.",
      "Inherited globin defects produce disproportionate microcytosis with relatively preserved red cell numbers.",
      "Peripheral hemolysis ordinarily stimulates reticulocytosis if marrow function is intact."
    ],
    clue: "The storage cells retain iron that erythroblasts need.",
    reason: "Hepcidin causes internalization of ferroportin. Iron export falls in both enterocytes and macrophages, restricting red cell production.",
    take: "Hepcidin closes the route from storage to plasma.",
    exp: "p002_0"
  },
  {
    c: "thalassemia-traits",
    topic: "Thalassemia traits",
    page: 584,
    stem: "A 28-year-old has persistent microcytosis after iron repletion. Hemoglobin is 11.4 g/dL, MCV 64 fL, red cell count 6 million/µL and HbA2 5.4%. Her father has similar indices. Which carrier state is most likely?",
    options: [
      "Beta-thalassemia trait",
      "Iron deficiency anemia",
      "Alpha-thalassemia trait",
      "Lead poisoning",
      "Anemia of inflammation"
    ],
    why: [
      "Depleted iron stores generally lower ferritin and raise total iron-binding capacity.",
      "Microcytosis with preserved iron stores and normal adult hemoglobin fractions can reflect alpha-chain loss.",
      "Exposure to lead can cause abdominal colic, neuropathy and coarse basophilic stippling.",
      "Inflammation typically lowers transferrin and raises ferritin through iron sequestration."
    ],
    clue: "HbA2 remains elevated with adequate iron.",
    reason: "Reduced beta-chain output leaves more alpha chains available to pair with delta chains. The result is a larger fraction of HbA2.",
    take: "Check HbA2 when microcytosis outlasts iron deficiency.",
    exp: "p003_0"
  },
  {
    c: "thalassemia-traits",
    topic: "Thalassemia traits",
    page: 584,
    stem: "A man undergoing family screening has an MCV of 69 fL and a high-normal red cell count. Ferritin, CRP and HbA2 are normal. His sister carries a two-gene deletion affecting globin production on chromosome 16. Which disorder best fits?",
    options: [
      "Alpha-thalassemia trait",
      "Beta-thalassemia trait",
      "Iron deficiency anemia",
      "Anemia of inflammation",
      "Lead poisoning"
    ],
    why: [
      "A relatively high red cell count with microcytosis and elevated HbA2 suggests reduced beta-chain synthesis.",
      "Depleted iron stores generally lower ferritin and raise total iron-binding capacity.",
      "Inflammation typically lowers transferrin and raises ferritin through iron sequestration.",
      "Exposure to lead can cause abdominal colic, neuropathy and coarse basophilic stippling."
    ],
    clue: "The family deletion involves chromosome 16.",
    reason: "Two affected alpha genes can produce mild anemia with marked microcytosis. Adult electrophoresis can be normal because the major adult fractions all contain alpha chains.",
    take: "Normal electrophoresis can miss an alpha-chain trait.",
    exp: "p003_0"
  },
  {
    c: "cobalamin-deficiency",
    topic: "Cobalamin deficiency",
    page: 585,
    stem: "A lifelong omnivore with autoimmune thyroiditis has a smooth tongue and an unsteady gait in the dark. MCV is 118 fL. Her smear shows hypersegmented neutrophils and methylmalonic acid is elevated. Which deficiency explains both the neurologic and blood findings?",
    options: [
      "Vitamin B12 deficiency",
      "Folate deficiency",
      "Anemia of inflammation",
      "Iron deficiency anemia",
      "Beta-thalassemia trait"
    ],
    why: [
      "Folate deficiency produces megaloblasts but spares methylmalonic acid metabolism and the posterior columns.",
      "Inflammation typically lowers transferrin and raises ferritin through iron sequestration.",
      "Depleted iron stores generally lower ferritin and raise total iron-binding capacity.",
      "A relatively high red cell count with microcytosis and elevated HbA2 suggests reduced beta-chain synthesis."
    ],
    clue: "Methylmalonic acid is elevated and vibration sense is impaired.",
    reason: "Cobalamin is needed for DNA synthesis and methylmalonyl-CoA metabolism. Deficiency affects rapidly dividing precursors and can damage the posterior columns.",
    take: "Neurologic signs help distinguish B12 deficiency from folate deficiency.",
    exp: "p003_1"
  },
  {
    c: "cobalamin-deficiency",
    topic: "Cobalamin deficiency",
    page: 585,
    stem: "Six years after total gastrectomy, a man develops paresthesias and macrocytic anemia. He eats meat and his terminal ileum is intact. Which mechanism best accounts for the delayed onset of his symptoms?",
    options: [
      "Loss of intrinsic factor",
      "Increased hepcidin activity",
      "Ineffective erythropoiesis",
      "Chronic gastrointestinal blood loss",
      "Reduced globin production"
    ],
    why: [
      "Inflammatory cytokines increase hepcidin and reduce iron export from macrophages.",
      "Destruction of abnormal precursors in marrow can raise LDH without increasing circulating reticulocytes.",
      "Ongoing iron loss eventually depletes ferritin and produces microcytosis.",
      "Inherited globin defects produce disproportionate microcytosis with relatively preserved red cell numbers."
    ],
    clue: "The stomach was removed years before the anemia appeared.",
    reason: "Gastric parietal cells supply the protein needed for ileal B12 uptake. Large hepatic stores delay the onset of deficiency after surgery.",
    take: "An intact ileum still needs gastric intrinsic factor.",
    exp: "p003_1"
  },
  {
    c: "interpreting-anemia-in-chronic-illness",
    topic: "Interpreting anemia in chronic illness",
    page: 583,
    stem: "A dialysis patient starts epoetin. Hemoglobin initially rises, then plateaus as the MCV falls from 89 to 73 fL. Ferritin is 14 ng/mL and transferrin saturation is 6%. Which condition now limits her response?",
    options: [
      "Iron deficiency anemia",
      "Anemia of inflammation",
      "Beta-thalassemia trait",
      "Vitamin B12 deficiency",
      "Alpha-thalassemia trait"
    ],
    why: [
      "Inflammation typically lowers transferrin and raises ferritin through iron sequestration.",
      "A relatively high red cell count with microcytosis and elevated HbA2 suggests reduced beta-chain synthesis.",
      "Macro-ovalocytes, hypersegmented neutrophils and impaired vibration sense suggest cobalamin deficiency.",
      "Microcytosis with preserved iron stores and normal adult hemoglobin fractions can reflect alpha-chain loss."
    ],
    clue: "Ferritin is very low even in a patient with chronic disease.",
    reason: "Stimulating erythropoiesis increases iron demand. Dialysis losses and inadequate replacement can exhaust available stores despite adequate epoetin.",
    take: "A falling MCV during epoetin therapy warrants iron studies.",
    exp: "p003_0"
  },
  {
    c: "interpreting-anemia-in-chronic-illness",
    topic: "Interpreting anemia in chronic illness",
    page: 585,
    stem: "A patient with longstanding malabsorption has fatigue, jaundice and macro-ovalocytes. LDH is markedly elevated and indirect bilirubin is high, yet the reticulocyte production index is 0.4. Vitamin B12 is severely reduced. Which process explains the apparent paradox?",
    options: [
      "Ineffective erythropoiesis",
      "Peripheral red cell destruction",
      "Increased hepcidin activity",
      "Reduced globin production",
      "Chronic gastrointestinal blood loss"
    ],
    why: [
      "Peripheral hemolysis ordinarily stimulates reticulocytosis if marrow function is intact.",
      "Inflammatory cytokines increase hepcidin and reduce iron export from macrophages.",
      "Inherited globin defects produce disproportionate microcytosis with relatively preserved red cell numbers.",
      "Ongoing iron loss eventually depletes ferritin and produces microcytosis."
    ],
    clue: "The marrow sends out very few cells despite biochemical evidence of cell breakdown.",
    reason: "Defective DNA synthesis kills many precursors before they enter the circulation. Their breakdown releases LDH and bilirubin, mimicking peripheral hemolysis.",
    take: "Check marrow output before attributing high LDH to circulating red cell loss.",
    exp: "p003_1"
  }
];
