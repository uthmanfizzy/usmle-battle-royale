import original from './psych4.js';
import { conciseOf } from './concise.js';

// Psychiatry CMS Form 4 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-psych4-1': {
    stem: "Hours after {{a crane collapse injured coworkers||Fresh trauma, on top of war trauma.}}, a former war-zone ambulance driver is found sitting in a cemetery, detached and unresponsive.",
    explain: ["Dissociation disrupts awareness, memory and identity, often after trauma. He is detached and vague rather than mute and rigid (catatonia)."],
    takeaway: "Dissociative amnesia may include fugue (purposeful wandering).",
  },
  'cms-psych4-2': {
    stem: "A man on {{prochlorperazine for chemotherapy nausea||Dopamine blocker.}} has 2 days of intense anxiety.",
    explain: ["Akathisia is inner restlessness with an urge to move, from D2 blockade. It is often mistaken for anxiety."],
    takeaway: "Treat with propranolol or by lowering the dose.",
  },
  'cms-psych4-3': {
    stem: "A widow has 3 months of {{low mood, insomnia, weight loss and hopelessness||Major depression.}}.",
    explain: ["Depression activates the HPA axis, raising cortisol, and many patients fail dexamethasone suppression. Her recent labs were normal."],
    takeaway: "Depression also shortens REM latency.",
  },
  'cms-psych4-4': {
    stem: "A confused alcoholic has {{many oxalate crystals in the urine||Antifreeze metabolite.}}.",
    explain: ["Ethylene glycol is metabolized to oxalate, which deposits in the kidney. It causes an anion gap acidosis with an osmolal gap."],
    takeaway: "Give fomepizole; dialyze if severe.",
  },
  'cms-psych4-5': {
    stem: "A courier {{avoids heights and elevators||Specific phobia.}} and is late with deliveries.",
    explain: ["Exposure-based CBT is first-line for specific phobia. Drugs have little lasting role."],
    takeaway: "Graded exposure extinguishes the fear response.",
  },
  'cms-psych4-6': {
    stem: "A man {{checks for dust and needs things arranged||Compulsions with insight.}} and knows it is unreasonable.",
    explain: ["OCD with intact insight responds to SSRIs at higher doses. Add exposure and response prevention."],
    takeaway: "Clomipramine is an alternative.",
  },
  'cms-psych4-7': {
    stem: "Since {{an aborted takeoff a year ago||Feared situation.}}, a man cannot fly; he has no other panic attacks.",
    explain: ["Fear limited to one situation is specific phobia. One remote panic attack does not make panic disorder."],
    takeaway: "Mitral prolapse is not the cause.",
  },
  'cms-psych4-8': {
    stem: "A 14-year-old is moody and self-centered with {{Tanner stage 3||On-time puberty.}}.",
    explain: ["Tanner 3 at 14 is normal for boys. Moodiness and pulling away from family are normal teen behavior."],
    takeaway: "Pubic hair at 12 is normal timing.",
  },
  'cms-psych4-9': {
    stem: "Three weeks postpartum, a woman has insomnia, withdrawal and {{suicidal thoughts||Severity beyond blues.}}.",
    explain: ["Postpartum depression is MDD with peripartum onset. Baby blues last under 2 weeks without suicidality."],
    takeaway: "Screen with the Edinburgh scale.",
  },
  'cms-psych4-10': {
    stem: "A depressed woman bingeing on alcohol {{has thought of swallowing a bottle of aspirin||Plan with means.}}.",
    explain: ["A plan and acute risk factors call for hospitalization. Ask directly whether she would accept admission."],
    takeaway: "Remove access to the means.",
  },
  'cms-psych4-11': {
    stem: "A 37-year-old has fatigue, blurred vision, leg numbness worse with walking, and {{inappropriately bright mood||Frontal disinhibition.}}.",
    explain: ["MS causes periventricular white matter plaques on MRI. Euphoria and apathy appear with frontal lesions."],
    takeaway: "Uhthoff phenomenon: heat worsens symptoms.",
  },
  'cms-psych4-12': {
    stem: "After {{synthetic heroin||MPTP contamination.}}, an 18-year-old is rigid and drooling.",
    explain: ["MPTP becomes MPP+, which kills dopaminergic neurons in the substantia nigra. Parkinsonism is permanent."],
    takeaway: "MPTP models Parkinson disease.",
  },
  'cms-psych4-13': {
    stem: "A man has 2 weeks of {{grandiosity, buying sprees and racing ideas||Mania.}} and believes God talks to him.",
    explain: ["Mania with psychotic features is bipolar I. Past milder episodes support a recurrent mood illness."],
    takeaway: "Psychosis during mania still means bipolar I.",
  },
  'cms-psych4-14': {
    stem: "A woman who {{smokes marijuana daily||Cannabis.}} has palpitations, red eyes, dry mouth and time slowing.",
    explain: ["THC causes tachycardia, conjunctival injection, dry mouth and slowed time. Panic can follow."],
    takeaway: "Treat with reassurance.",
  },
  'cms-psych4-15': {
    stem: "A man with {{5 years of recurring bizarre delusions||Chronic psychosis.}} lives isolated.",
    explain: ["Bizarre delusions with decline over 6 months meets schizophrenia. Rituals here serve the delusion."],
    takeaway: "Long-acting injectables improve adherence.",
  },
  'cms-psych4-16': {
    stem: "An obese man has depressed mood, daytime sleepiness and {{loud snoring||Sleep apnea.}}.",
    explain: ["OSA causes fatigue and depression. Treating apnea often improves mood."],
    takeaway: "Order polysomnography.",
  },
  'cms-psych4-17': {
    stem: "A week after {{a breakup||Identifiable stressor.}}, a student is tearful and withdrawn.",
    explain: ["Distress soon after a stressor without full MDD criteria is adjustment disorder. It resolves within 6 months."],
    takeaway: "Supportive therapy.",
  },
  'cms-psych4-18': {
    stem: "An analyst has mood swings, paranoia, BP 160/100 and {{dilated pupils||Sympathomimetic.}}.",
    explain: ["Cocaine causes euphoria, paranoia and sympathetic excess; crashes bring lethargy. Use fits her absences."],
    takeaway: "Avoid β-blockers in cocaine toxicity.",
  },
  'cms-psych4-19': {
    stem: "Three days after surgery, a man {{with chronic alcoholism||Withdrawal timing.}} is anxious, tachycardic and sleepless.",
    explain: ["Withdrawal peaks 2–5 days after the last drink. Benzodiazepines prevent seizures and DTs."],
    takeaway: "Lorazepam is safest with liver disease.",
  },
  'cms-psych4-20': {
    stem: "A child born to a {{41-year-old mother||Advanced maternal age.}} has epicanthal folds, a large tongue and developmental delay.",
    explain: ["Maternal age increases nondisjunction of chromosome 21. Down syndrome is the most common cause."],
    takeaway: "Check for cardiac defects.",
  },
  'cms-psych4-21': {
    stem: "A day after {{an armed robbery||Acute trauma.}}, a man is mute, immobile and staring.",
    explain: ["Catatonia responds quickly to lorazepam. Antipsychotics can worsen it."],
    takeaway: "Lorazepam challenge is diagnostic.",
  },
  'cms-psych4-22': {
    stem: "A woman with {{12 panic attacks||Panic disorder.}} refuses medication.",
    explain: ["CBT is as effective as drugs for panic. It teaches reinterpretation of symptoms."],
    takeaway: "SSRIs if she later wants drugs.",
  },
  'cms-psych4-23': {
    stem: "Since {{her dog died||First loss.}}, a 7-year-old asks whether her parents will die.",
    explain: ["School-age children learn death is permanent. Her function is intact."],
    takeaway: "Reassure parents.",
  },
  'cms-psych4-24': {
    stem: "A confused woman on {{doxepin||Tricyclic.}} has dry flushed skin, dilated pupils and a wide QRS.",
    explain: ["TCAs cause anticholinergic delirium and sodium-channel block. Stop the drug."],
    takeaway: "Sodium bicarbonate treats QRS widening.",
  },
  'cms-psych4-25': {
    stem: "An emaciated woman, {{BMI 12||Severe malnutrition.}}, has severe leg edema.",
    explain: ["Protein malnutrition lowers albumin and oncotic pressure. Fluid leaks into tissue."],
    takeaway: "Refeed slowly.",
  },
  'cms-psych4-26': {
    stem: "A woman on {{phenelzine eats pepperoni||Tyramine.}} and has BP 210/110 with headache.",
    explain: ["MAOIs block tyramine breakdown, releasing norepinephrine. An α-blocker lowers BP."],
    takeaway: "Avoid aged cheese and cured meats.",
  },
  'cms-psych4-27': {
    stem: "A normal-weight woman with {{years of self-induced vomiting||Purging.}} has eroded enamel.",
    explain: ["Vomiting stimulates the salivary glands, raising amylase. It also causes metabolic alkalosis."],
    takeaway: "Look for parotid swelling and Russell sign.",
  },
  'cms-psych4-28': {
    stem: "A 74-year-old sleeps {{11:30 pm to 5 am, soundly||Normal aging.}}.",
    explain: ["Older adults sleep less and wake earlier. He functions well."],
    takeaway: "Avoid hypnotics in older adults.",
  },
  'cms-psych4-29': {
    stem: "A prisoner has hand numbness with {{a normal neurologic exam||Inconsistent findings.}}.",
    explain: ["No objective deficit and clear external gain suggest malingering. No tests are needed."],
    takeaway: "Malingering is conscious, for external gain.",
  },
  'cms-psych4-30': {
    stem: "After {{4 nights awake studying||Stimulant use likely.}}, a man has paranoid delusions, dilated pupils and dry mouth.",
    explain: ["Amphetamine psychosis mimics paranoid schizophrenia. It resolves with abstinence over days."],
    takeaway: "New psychosis with sympathetic signs: think stimulants.",
  },
  'cms-psych4-31': {
    stem: "A 57-year-old {{acts out violent dreams||Loss of REM atonia.}} and recalls being attacked.",
    explain: ["RBD occurs in REM, so the dream is recalled on waking. Sleep terrors arise from slow-wave sleep without recall."],
    takeaway: "RBD often precedes Parkinson disease or Lewy body dementia.",
  },
  'cms-psych4-32': {
    stem: "Two weeks after {{his first breakup||Stressor.}}, a student is sad and sleeps poorly.",
    explain: ["Distress after a stressor without full MDD criteria is adjustment disorder. Symptoms are brief and linked to the event."],
    takeaway: "Supportive psychotherapy.",
  },
  'cms-psych4-33': {
    stem: "An 8-year-old {{worries about school, band and soccer||Many domains.}} with stomachaches and poor sleep.",
    explain: ["GAD is excessive worry about many topics for 6 months. Children need only one associated symptom."],
    takeaway: "Treat with CBT, then an SSRI.",
  },
  'cms-psych4-34': {
    stem: "A woman with bipolar disorder takes {{ibuprofen and exercises more||Less renal clearance.}}, and now has confusion, seizure and nystagmus.",
    explain: ["NSAIDs and dehydration raise lithium levels. Toxicity causes coarse tremor, ataxia, confusion and seizures."],
    takeaway: "Hemodialysis for severe lithium toxicity.",
  },
  'cms-psych4-35': {
    stem: "A man falls asleep at work and has {{dream images at sleep onset||Hypnagogic hallucinations.}}.",
    explain: ["Narcolepsy brings REM early: REM latency is short on polysomnography and MSLT."],
    takeaway: "Low CSF orexin (hypocretin).",
  },
  'cms-psych4-36': {
    stem: "A 77-year-old {{gets lost and repeats questions||Progressive memory loss.}}; MMSE is 21.",
    explain: ["Alzheimer disease reduces cortical acetylcholine. Cholinesterase inhibitors give modest benefit."],
    takeaway: "Add memantine in moderate–severe disease.",
  },
  'cms-psych4-37': {
    stem: "An alcoholic is confused, ataxic and has {{restricted gaze and nystagmus||Ophthalmoplegia.}}.",
    explain: ["Wernicke encephalopathy is thiamine deficiency affecting mammillary bodies. Give thiamine before glucose."],
    takeaway: "Untreated, it becomes Korsakoff amnesia.",
  },
  'cms-psych4-38': {
    stem: "A student has {{palpitations and tremor only during exams||Situational.}}.",
    explain: ["Symptoms tied to one trigger point to performance anxiety. Medical work-up is not needed."],
    takeaway: "Treat with CBT; propranolol as needed.",
  },
  'cms-psych4-39': {
    stem: "After {{stopping risperidone||Withdrawal unmasks.}}, a man's tongue movements worsen.",
    explain: ["Long dopamine blockade upregulates D2 receptors. Stopping the drug unmasks hypersensitivity."],
    takeaway: "Valbenazine or deutetrabenazine treat TD.",
  },
  'cms-psych4-40': {
    stem: "A man {{still hears voices after his mood episode ended||Psychosis without mood symptoms.}}.",
    explain: ["Psychosis persisting outside mood episodes points to schizoaffective disorder. Bipolar psychosis remits with mood."],
    takeaway: "Requires 2 weeks of psychosis without mood symptoms.",
  },
  'cms-psych4-41': {
    stem: "A boy has {{lifelong spells with foaming and blood from the mouth||Tongue biting.}}, then confusion.",
    explain: ["Spells with frothing and postictal confusion suggest epilepsy. EEG is the test."],
    takeaway: "Respect cultural beliefs while treating.",
  },
  'cms-psych4-42': {
    stem: "A woman has 4 weeks of {{fatigue, poor concentration and self-blame||Depressive symptoms.}}, with somatic complaints.",
    explain: ["Five or more depressive symptoms over 2 weeks meet MDD. Somatic presentations are common."],
    takeaway: "Screen with PHQ-9.",
  },
  'cms-psych4-43': {
    stem: "A divorced man {{cannot ejaculate with new partners||Situational.}} but has nocturnal emissions.",
    explain: ["Intact nocturnal function shows a psychological cause. Performance anxiety is common."],
    takeaway: "Sex therapy helps.",
  },
  'cms-psych4-44': {
    stem: "After a party, a teen is paranoid with {{red eyes and tachycardia||Cannabis signs.}}.",
    explain: ["Marijuana can cause transient paranoia and hallucinations. Conjunctival injection is a clue."],
    takeaway: "Symptoms resolve within hours.",
  },
  'cms-psych4-45': {
    stem: "A widower has {{6 weeks of forgetfulness||New cognitive concern.}}.",
    explain: ["Objective screening should come first. Grief and depression can mimic dementia."],
    takeaway: "Use the MoCA or MMSE.",
  },
  'cms-psych4-46': {
    stem: "A woman on {{haloperidol for 20 years||Typical antipsychotic.}} smacks her lips.",
    explain: ["Switching to an atypical lowers further TD risk. Stopping antipsychotics entirely risks relapse."],
    takeaway: "Screen with AIMS.",
  },
  'cms-psych4-47': {
    stem: "A depressed man is pulled from a river at night with {{rocks in his pockets||Suicide attempt.}} and refuses admission.",
    explain: ["Imminent danger to self allows involuntary admission. His explanation conflicts with the evidence."],
    takeaway: "Hold criteria vary by state.",
  },
  'cms-psych4-48': {
    stem: "A healthy man has {{fear of a speech in 3 days||Performance anxiety.}}.",
    explain: ["Propranolol blocks tremor and tachycardia without sedation. It is used as needed."],
    takeaway: "Avoid benzodiazepines with family addiction history.",
  },
  'cms-psych4-49': {
    stem: "A man with {{asthma||β-Blocker contraindicated.}} fears a speech in 3 days.",
    explain: ["Propranolol can cause bronchospasm. A benzodiazepine is a short-term alternative."],
    takeaway: "Use the smallest dose briefly.",
  },
  'cms-psych4-50': {
    stem: "An adopted infant with poor growth has {{a thin upper lip and indistinct philtrum||FAS face.}}.",
    explain: ["FAS causes growth deficiency, facial features and neurodevelopmental problems. Down syndrome has a large tongue and different features."],
    takeaway: "Short palpebral fissures are characteristic.",
  },
};

export default conciseOf(original, concise);
