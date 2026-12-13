'use strict';

module.exports = require('./section')([
  {
    key: "thermal-edema",
    dx: "Supraglottic thermal injury",
    page: 766,
    exp: "p044_0",
    rapid: "Which fire injury causes progressive hoarseness and inspiratory stridor with pharyngeal blisters?",
    finding: "Edema above the vocal cords",
    contrast: "Hot gases can burn the upper airway, causing blistering and progressive obstruction.",
    take: "A changing voice after a fire warrants urgent airway assessment.",
    first: "A cook exposed to a flash fire develops a muffled voice and noisy inspiration. The soft palate is swollen and blistered. Which injury best explains these findings?",
    clue: "Localize the inspiratory noise.",
    second: "A worker rescued from a burning warehouse develops stridor and trouble swallowing. During urgent airway management, which finding would explain the new symptoms?",
    link: "Follow the path of hot air before it cools.",
    follow: "Supraglottic swelling narrows the airway and produces turbulence on inspiration."
  },
  {
    key: "smoke-bronchitis",
    dx: "Lower airway chemical injury",
    page: 766,
    exp: "p044_0",
    rapid: "Which local effect of smoke causes wheezing and soot in bronchial secretions?",
    finding: "Bronchospasm with inflamed bronchial mucosa",
    contrast: "Inhaled irritants damage the bronchial lining and can trigger wheezing and mucus production.",
    take: "Expiratory wheezing points below the larynx.",
    first: "Several hours after escaping a house fire, a patient develops a productive cough with black flecks and diffuse expiratory wheezing. Laryngoscopy is normal. What best explains the cough?",
    clue: "The abnormal sounds occur during expiration.",
    second: "After inhaling smoke at a factory, a patient develops prolonged expiration and increasing airway resistance despite a clear upper airway. Which finding would best account for the change?",
    link: "Consider the effect of smoke particles on small airways.",
    follow: "Chemical irritation can narrow the bronchi through inflammation and smooth muscle contraction."
  },
  {
    key: "co-toxicity",
    dx: "Carbon monoxide poisoning",
    page: 766,
    exp: "p044_0",
    rapid: "Which combustion toxin impairs oxygen delivery by occupying hemoglobin binding sites?",
    finding: "Increased carboxyhemoglobin on co-oximetry",
    contrast: "Carbon monoxide binds hemoglobin and impairs oxygen unloading, causing headache and confusion despite a normal arterial oxygen tension.",
    take: "Conventional pulse oximetry can miss this exposure.",
    first: "Two residents develop headache and nausea when a faulty gas heater runs overnight. One becomes confused despite a pulse oximeter reading of 99%. Which diagnosis fits best?",
    clue: "Both residents share an indoor combustion exposure.",
    second: "A family using a charcoal grill indoors becomes dizzy and disoriented. Oxygen is started immediately. Which blood finding would support the suspected cause of their symptoms?",
    link: "Look for a change in oxygen carriage.",
    follow: "Co-oximetry distinguishes carbon monoxide bound to hemoglobin from oxygenated hemoglobin."
  },
  {
    key: "cyanide-toxicity",
    dx: "Cyanide poisoning",
    page: 766,
    exp: "p044_0",
    rapid: "Which smoke toxin inhibits mitochondrial cytochrome c oxidase?",
    finding: "Impaired cellular oxygen use with marked lactate elevation",
    contrast: "Cyanide blocks oxidative phosphorylation and can cause rapid collapse and profound lactic acidosis after an enclosed fire.",
    take: "Cells may be unable to use delivered oxygen.",
    first: "A patient collapses during a fire involving polyurethane foam. Despite adequate ventilation and restoration of blood pressure, lactate is 16 mmol/L. Carboxyhemoglobin on rescue was low. Which toxin best explains this pattern?",
    clue: "Consider a block at complex IV.",
    second: "A firefighter inhales fumes from burning synthetic furnishings. A toxin that inhibits the final enzyme of the mitochondrial electron transport chain is suspected. Which effect is expected?",
    link: "Consider how cells generate ATP when respiration is blocked.",
    follow: "Inhibition of complex IV limits aerobic ATP production, increasing reliance on glycolysis and lactate formation."
  },
  {
    key: "burn-hypermetabolism",
    dx: "Postburn hypermetabolic response",
    page: 766,
    exp: "p044_1",
    rapid: "Which sustained response to a major burn increases energy expenditure and muscle breakdown?",
    finding: "Insulin resistance with accelerated proteolysis",
    contrast: "Stress hormones after severe burns promote tachycardia, hyperglycemia and lean tissue loss.",
    take: "Calorie and protein demands rise during recovery from extensive burns.",
    first: "Ten days after burns covering 40% of the body, a stable inpatient has elevated resting oxygen consumption, persistent tachycardia and weight loss despite usual meals. Which process unifies these changes?",
    clue: "Resting energy requirements have risen.",
    second: "During rehabilitation after extensive flame burns, a patient with no prior diabetes needs more insulin and loses muscle mass. Which metabolic change best accounts for both findings?",
    link: "Link glucose handling to loss of lean tissue.",
    follow: "The stress response reduces insulin sensitivity and increases muscle protein breakdown to supply substrates for recovery."
  }
]);
