'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "norovirus-gastroenteritis",
    dx: "Norovirus gastroenteritis",
    page: 1083,
    exp: "p56_0",
    finding: "Abrupt vomiting followed by brief watery diarrhea",
    contrast: "Explosive vomiting and nonbloody diarrhea affecting several age groups in close quarters suggest norovirus.",
    take: "A short clustered illness with prominent vomiting favors viral gastroenteritis.",
    first: "Several residents and staff at a care home develop sudden vomiting and watery diarrhea over two days. Most recover within 48 hours and none reports blood in the stool. Which infection best explains the spreading cluster?",
    clue: "Successive cases affect residents and caregivers.",
    reason: "Rapid spread between contacts and short self-limited symptoms favor norovirus. The pattern spans several age groups rather than a single shared meal.",
    second: "A family develops an acute gastrointestinal illness in sequence after a child returns from a school outbreak. The adults have mild cramps and low fever. Which clinical course best fits the suspected viral cause?",
    link: "Cases occur in successive household contacts.",
    follow: "Vomiting often dominates early and is followed by a short period of watery stool. Sustained dysentery or systemic toxicity would suggest another process."
  },
  {
    key: "shiga-toxin-producing-e-coli-infection",
    dx: "Shiga toxin-producing E. coli infection",
    page: 1085,
    exp: "p58_1",
    finding: "Falling platelets, fragmented red cells and acute kidney injury",
    contrast: "Severe cramps and bloody diarrhea with little fever followed by hemolysis suggest a Shiga toxin-associated illness.",
    take: "Watch for new pallor and oliguria after bloody diarrhea.",
    first: "A child has severe abdominal cramps and grossly bloody stools with little fever. A week later the diarrhea improves, but he becomes pale and passes very little urine. The blood film shows fragmented red cells. What is the most likely preceding infection?",
    clue: "Microangiopathic hemolysis appears as dysentery resolves.",
    reason: "Endothelial injury can cause hemolytic uremic syndrome after the intestinal phase. The kidney findings and red cell fragmentation connect the two presentations.",
    second: "A 5-year-old with confirmed STEC diarrhea returns because of fatigue and facial puffiness. His parents report fewer wet diapers despite improved fluid intake. Which laboratory pattern would indicate the feared complication?",
    link: "Oliguria begins after the bowel symptoms abate.",
    follow: "Small-vessel injury consumes platelets, mechanically fragments erythrocytes and reduces kidney filtration. These abnormalities form the classic triad of HUS."
  },
  {
    key: "clostridioides-difficile-colitis",
    dx: "Clostridioides difficile colitis",
    page: 1083,
    exp: "p56_1",
    finding: "Adherent yellow-white colonic pseudomembranes",
    contrast: "New watery diarrhea and leukocytosis after antibiotic exposure raise concern for C. difficile.",
    take: "A recent antibiotic course matters even after discharge.",
    first: "A 72-year-old develops frequent watery stools and cramping one week after completing clindamycin. Her leukocyte count is 21,000/µL. No other household members are ill and she takes no laxatives. Which diagnosis best fits?",
    clue: "Antibiotic exposure precedes an inflammatory diarrheal illness.",
    reason: "Disruption of normal intestinal flora can allow toxin-associated colitis. The recent drug exposure and marked leukocytosis are important clues.",
    second: "A hospitalized patient develops profuse diarrhea after multiple antibiotic courses. A prior endoscopic examination during a similar confirmed episode documented a severe mucosal reaction. Which finding is classically associated with this form of colitis?",
    link: "Antibiotic-associated mucosal injury produces an inflammatory exudate.",
    follow: "Necrotic material, inflammatory cells and fibrin can form raised plaques called pseudomembranes. They are characteristic but not required for diagnosis."
  },
  {
    key: "cryptosporidiosis",
    dx: "Cryptosporidiosis",
    page: 1086,
    exp: "p59_0",
    finding: "Persistent high-volume watery stools in advanced HIV",
    contrast: "Prolonged watery diarrhea can become particularly severe with impaired cellular immunity.",
    take: "Duration and immune status change the differential for watery diarrhea.",
    first: "A man with a CD4 count of 37/µL has six weeks of high-volume watery diarrhea after a community recreational-water outbreak. His immunocompetent relatives recovered. Stool testing identifies small acid-fast oocysts. Which infection best fits?",
    clue: "The same exposure causes unusually prolonged illness in a severely immunocompromised host.",
    reason: "Cryptosporidium affects small intestinal epithelium and can produce severe fluid loss when cellular immunity is impaired. The oocyst finding supports this cause.",
    second: "A community waterborne protozoal outbreak causes self-limited diarrhea in most patients. The organism is identified as Cryptosporidium. Which illness pattern would be especially concerning in a patient with severe cellular immunodeficiency?",
    link: "Clearance depends heavily on host immune function.",
    follow: "Failure to control intestinal infection can lead to prolonged secretory diarrhea, dehydration and wasting even after contacts recover."
  },
  {
    key: "enterotoxigenic-e-coli-diarrhea",
    dx: "Enterotoxigenic E. coli diarrhea",
    page: 1084,
    exp: "p57_0",
    finding: "Short-lived watery diarrhea during recent travel",
    contrast: "A traveler with watery stools, cramps and minimal systemic inflammation may have ETEC infection.",
    take: "Noninvasive secretory illness usually spares the patient bloody stools.",
    first: "A healthy traveler develops watery diarrhea and abdominal cramps shortly after arriving abroad. There is no fever or blood. Testing identifies a strain of E. coli associated with increased intestinal fluid secretion without invasion. Which diagnosis is most likely?",
    clue: "Travel-associated diarrhea occurs without inflammatory features.",
    reason: "ETEC-associated fluid secretion produces watery stools rather than tissue-destructive colitis. The illness commonly begins early during travel.",
    second: "An adult is told his gastrointestinal illness was due to ETEC. He has no underlying disease and recovers with fluid replacement. Which history would most closely match that diagnosis?",
    link: "The illness is uncomplicated and predominantly secretory.",
    follow: "An abrupt watery illness shortly after arrival in a new setting is typical. Persistent greasy stools or late kidney injury would suggest a different mechanism."
  }
]);
