import original from './psych5.js';
import { conciseOf } from './concise.js';

// Psychiatry CMS Form 5 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-psych5-1': {
    stem: "A 6-year-old with well-controlled diabetes {{has never been dry for more than a week||Never achieved continence.}} and wets the bed 5 nights a week.",
    explain: ["Primary enuresis is bed-wetting after age 5 in a child who was never consistently dry. Well-controlled diabetes would not cause it."],
    takeaway: "Enuresis alarm is first-line; desmopressin for sleepovers.",
  },
  'cms-psych5-2': {
    stem: "A 77-year-old has {{3 years of progressive memory loss with apraxia and anomia||Cortical dementia.}} and no insight.",
    explain: ["Alzheimer disease destroys cholinergic neurons of the nucleus basalis of Meynert. Cholinesterase inhibitors target this deficit."],
    takeaway: "Memantine blocks NMDA glutamate receptors in later stages.",
  },
  'cms-psych5-3': {
    stem: "Six weeks after {{pramipexole was added||Dopamine agonist.}}, a man with Parkinson disease has jealous, armed paranoia.",
    explain: ["Dopamine agonists stimulate mesolimbic receptors and cause hallucinations and delusions. The timing points to the drug."],
    takeaway: "Reduce the agonist first; quetiapine if psychosis persists.",
  },
  'cms-psych5-4': {
    stem: "A woman with schizophrenia {{stopped quetiapine because it sedated her||Side effect drove nonadherence.}} and has relapsed.",
    explain: ["Switch to an antipsychotic with less sedation. Aripiprazole is activating rather than sedating."],
    takeaway: "Ask about side effects whenever adherence fails.",
  },
  'cms-psych5-5': {
    stem: "An 86-year-old on {{hydrochlorothiazide||Diuretic.}} has 6 weeks of confusion with Na⁺ 121. Labs are shown.",
    explain: ["Thiazides impair urine dilution and cause hyponatremia, especially in older women. Correct slowly to avoid osmotic demyelination."],
    takeaway: "Stop the thiazide and restrict free water.",
  },
  'cms-psych5-6': {
    stem: "A woman has {{irritability, bloating and breast tenderness 10 days before menses||Luteal phase.}}.",
    explain: ["PMDD needs prospective symptom tracking over two cycles to confirm the timing."],
    takeaway: "SSRIs are first-line for PMDD.",
  },
  'cms-psych5-7': {
    stem: "A woman who {{drinks several bottles of wine daily||Thiamine depletion.}} cannot form new memories.",
    explain: ["Korsakoff syndrome is permanent anterograde amnesia with confabulation. It follows untreated Wernicke encephalopathy."],
    takeaway: "Mammillary body atrophy on MRI.",
  },
  'cms-psych5-8': {
    stem: "A girl is {{overly friendly with strangers||Hypersociability.}}, sound-sensitive and has an upturned nose and small chin.",
    explain: ["Williams syndrome is a 7q11.23 deletion including elastin. Look for supravalvular aortic stenosis and hypercalcemia."],
    takeaway: "Elfin face, cocktail-party personality.",
  },
  'cms-psych5-9': {
    stem: "A 77-year-old immigrant with limited schooling {{lives independently||Functional capacity.}} and misses minor orientation items.",
    explain: ["Capacity is task-specific: she must understand and reason about her choices. Discussing her preferences tests this directly."],
    takeaway: "Minor MSE errors do not remove capacity.",
  },
  'cms-psych5-10': {
    stem: "{{After 2 days without food or drink||No coffee.}}, a postoperative man has a diffuse headache.",
    explain: ["Caffeine withdrawal headache starts 12–24 hours after the last dose. A normal exam argues against serious causes."],
    takeaway: "Treat with caffeine.",
  },
  'cms-psych5-11': {
    stem: "A man has {{an urge to move his legs at rest, relieved by walking||RLS.}}, and kicks in his sleep.",
    explain: ["Dopamine agonists relieve RLS. Check ferritin; iron deficiency worsens it."],
    takeaway: "Augmentation can occur with long-term agonists.",
  },
  'cms-psych5-12': {
    stem: "A woman has memory lapses, euphoria, optic pallor and {{periventricular plaques||Demyelination.}}.",
    explain: ["MS produces intrathecal IgG. Oligoclonal bands appear in CSF but not serum."],
    takeaway: "MRI plaques are perpendicular to the ventricles.",
  },
  'cms-psych5-13': {
    stem: "A lawyer {{proclaims he is the Messiah||Grandiose delusion.}}, talks rapidly and jumps between topics.",
    explain: ["Grandiosity, pressured speech and flight of ideas mark mania. Mood-congruent psychosis can accompany it."],
    takeaway: "Rule out drugs and medical causes in new late-onset mania.",
  },
  'cms-psych5-14': {
    stem: "A man {{positive for cocaine||Sympathomimetic.}} has chest pain and new ST depressions.",
    explain: ["β-Blockers leave α-receptors unopposed, worsening vasospasm. Use benzodiazepines, nitrates and aspirin."],
    takeaway: "Calcium channel blockers are acceptable.",
  },
  'cms-psych5-15': {
    stem: "A mother {{fears she has abused her daughter and checks her repeatedly||Intrusive thought plus ritual.}}; she knows it makes no sense.",
    explain: ["OCD obsessions are ego-dystonic and the person knows they are unreasonable. Delusional patients lack insight."],
    takeaway: "Taboo-thought OCD is common and treatable.",
  },
  'cms-psych5-16': {
    stem: "A 6-year-old is {{impulsive and inattentive at home and school||Two settings.}}.",
    explain: ["ADHD requires symptoms in two or more settings. Teacher and parent rating scales confirm."],
    takeaway: "Stimulants are first-line.",
  },
  'cms-psych5-17': {
    stem: "A teen {{trying to get high||Huffing.}} is ataxic and slurred, then normal after an hour.",
    explain: ["Inhalants act within seconds and wear off quickly. Glucose and naloxone do not help."],
    takeaway: "Watch for sudden sniffing death (arrhythmia).",
  },
  'cms-psych5-18': {
    stem: "A thin woman {{weighing 48 kg at 165 cm with 6 months of amenorrhea||Underweight.}} vomits after eating.",
    explain: ["Low weight with purging is anorexia (binge-purge type). Bulimia occurs at normal weight."],
    takeaway: "Weight decides anorexia versus bulimia.",
  },
  'cms-psych5-19': {
    stem: "A {{17-year-old mother is overwhelmed||Young parent.}} by her 4-year-old's tantrums and picky eating.",
    explain: ["The child's behavior is normal for age. Parenting classes support a young mother."],
    takeaway: "Screen the mother for depression.",
  },
  'cms-psych5-20': {
    stem: "A slow, flat woman says \"I don't know\" but {{recalls all three objects when encouraged||Effort-dependent memory.}}.",
    explain: ["Depression impairs effort and attention, mimicking dementia. True memory is intact."],
    takeaway: "Treating depression reverses pseudodementia.",
  },
  'cms-psych5-21': {
    stem: "A student who {{vomits after meals||Purging.}} has weakness, cramps and constipation.",
    explain: ["Vomiting loses potassium and causes alkalosis. Hypokalemia explains the symptoms."],
    takeaway: "Check ECG for U waves.",
  },
  'cms-psych5-22': {
    stem: "A man is {{sleeping 2 hours nightly with grandiosity||Mania.}} after removal from a plane.",
    explain: ["Atypical antipsychotics or mood stabilizers control acute mania. Antidepressants can worsen it."],
    takeaway: "Add lithium or valproate for maintenance.",
  },
  'cms-psych5-23': {
    stem: "A withdrawn 20-year-old has {{repeated episodes of mutism and rigid posture||Catatonia.}} over 6 months.",
    explain: ["Six months of decline with catatonic episodes fits schizophrenia. Brief psychotic disorder lasts under a month."],
    takeaway: "Treat catatonia with lorazepam.",
  },
  'cms-psych5-24': {
    stem: "A teen with {{fighting parents||Home stress.}} starts stealing and skipping school.",
    explain: ["New misconduct after a stressor is adjustment disorder with conduct disturbance. Conduct disorder is long-standing."],
    takeaway: "Family therapy helps.",
  },
  'cms-psych5-25': {
    stem: "A man with OCD has {{partial relief on two SSRIs||Augment.}}.",
    explain: ["Adding exposure and response prevention improves results. It is first-line alongside SSRIs."],
    takeaway: "Low-dose antipsychotic augmentation is another option.",
  },
  'cms-psych5-26': {
    stem: "A nurse has {{3 years of low mood and poor sleep||Chronic depression.}} but never misses work.",
    explain: ["Persistent depressive disorder is low mood most days for 2 years. Bupropion treats it without sedation."],
    takeaway: "SSRIs are also first-line.",
  },
  'cms-psych5-27': {
    stem: "A teen refuses college talk with her parents but {{works on applications with her counselor||Functioning well.}}.",
    explain: ["She is coping with high parental expectations. Her behavior is normal adolescent pushback."],
    takeaway: "Reassure and encourage communication.",
  },
  'cms-psych5-28': {
    stem: "A man given {{haloperidol for agitation||Dopamine blockade.}} has fever, rigidity and confusion. Labs are shown.",
    explain: ["NMS develops within days to weeks of an antipsychotic. Stop it and cool aggressively."],
    takeaway: "Check CK; give dantrolene or bromocriptine.",
  },
  'cms-psych5-29': {
    stem: "Ten days after {{a breast cancer diagnosis||Stressor.}}, a woman cannot sleep or eat from worry.",
    explain: ["Distress after a stressor without meeting other disorder criteria is adjustment disorder. Acute stress disorder needs a traumatic event."],
    takeaway: "Short-term therapy and support.",
  },
  'cms-psych5-30': {
    stem: "After {{an argument with her supervisor||Acute stressor.}}, a woman has paranoia and voices for 1 week.",
    explain: ["Psychosis lasting 1 day to 1 month is brief psychotic disorder. Full return to function is expected."],
    takeaway: "Schizophreniform lasts 1–6 months.",
  },
  'cms-psych5-31': {
    stem: "An adopted 3-year-old is hyperactive with {{a thin upper lip and narrow philtrum||FAS face.}}.",
    explain: ["FAS causes facial anomalies, growth problems and behavioral issues. Exposure history is often unknown in adoption."],
    takeaway: "No safe amount of alcohol in pregnancy.",
  },
  'cms-psych5-32': {
    stem: "A week after {{being raped||Trauma.}}, a student has nightmares, derealization and amnesia for the event.",
    explain: ["Symptoms within a month of trauma are acute stress disorder. PTSD needs more than a month."],
    takeaway: "Trauma-focused CBT.",
  },
  'cms-psych5-33': {
    stem: "A man panics {{in the radiation mask and MRI||Confinement.}}.",
    explain: ["Benzodiazepines enhance GABA-A to relieve situational anxiety before a procedure."],
    takeaway: "Use short-acting agents.",
  },
  'cms-psych5-34': {
    stem: "A man {{using marijuana daily||Cannabis.}} has low libido; thyroid tests are normal.",
    explain: ["Cannabis lowers testosterone and libido. Stopping is the first step."],
    takeaway: "Reassess after abstinence.",
  },
  'cms-psych5-35': {
    stem: "A woman {{washes her hands with bleach 10 times daily||Contamination compulsion.}}.",
    explain: ["SSRIs at high doses treat OCD. Add exposure and response prevention."],
    takeaway: "OCD responds slowly (8–12 weeks).",
  },
  'cms-psych5-36': {
    stem: "A woman {{on stable methadone maintenance||Opioid tolerance.}} has severe postoperative pain.",
    explain: ["Continue her usual methadone and add PCA. Tolerance means she needs more analgesia, not less."],
    takeaway: "Methadone maintenance does not treat acute pain.",
  },
  'cms-psych5-37': {
    stem: "A teen with {{schizophrenia in two uncles||Family risk.}} withdraws and hears vague sounds.",
    explain: ["Cognitive decline, especially working memory, appears before full psychosis. It predicts poor outcome."],
    takeaway: "Prodrome: social withdrawal and odd beliefs.",
  },
  'cms-psych5-38': {
    stem: "A woman leaving alcohol rehab wants {{medication to reduce cravings||Anticraving.}}.",
    explain: ["Naltrexone blocks opioid receptors, reducing alcohol reward. Acamprosate is an alternative."],
    takeaway: "Disulfiram needs strong motivation.",
  },
  'cms-psych5-39': {
    stem: "An officer {{drug-free for a month||Long detection window.}} tests positive.",
    explain: ["THC is fat-soluble and stays in urine for weeks in heavy users."],
    takeaway: "Most other drugs clear in days.",
  },
  'cms-psych5-40': {
    stem: "An {{obese 19-year-old with BMI 33||Metabolic risk.}} has 6 months of disorganized, bizarre thinking.",
    explain: ["Ziprasidone causes little weight gain. Clozapine and olanzapine cause the most."],
    takeaway: "Monitor weight, glucose and lipids on antipsychotics.",
  },
  'cms-psych5-41': {
    stem: "A loner {{cuts out animal articles and wears mismatched socks||Eccentric.}}.",
    explain: ["Schizotypal PD combines eccentric behavior and odd beliefs. Schizoid lacks eccentricity."],
    takeaway: "Cluster A: odd and eccentric.",
  },
  'cms-psych5-42': {
    stem: "A man is anxious about {{his daughter's wedding dispute||Stressor.}}.",
    explain: ["Anxiety after a specific stressor is adjustment disorder. Sexual orientation is not a disorder."],
    takeaway: "Adjustment disorder resolves within 6 months.",
  },
  'cms-psych5-43': {
    stem: "A depressed woman {{failed several SSRIs and has BMI 16||Nutritional danger.}}.",
    explain: ["Severe depression with weight loss and dehydration needs admission. ECT works quickly."],
    takeaway: "ECT is safest in elderly depression.",
  },
  'cms-psych5-44': {
    stem: "Two days after {{starting haloperidol||Dopamine block.}}, a man has neck spasm and eyes rolling up.",
    explain: ["Acute dystonia responds to anticholinergics within minutes."],
    takeaway: "Benztropine or diphenhydramine IM.",
  },
  'cms-psych5-45': {
    stem: "A man with {{lifelong violence and conduct disorder||Impulsive aggression.}} threatens suicide.",
    explain: ["Low CSF 5-HIAA is linked to impulsive aggression and suicide. Serotonin metabolites are decreased."],
    takeaway: "Low serotonin = impulsivity.",
  },
  'cms-psych5-46': {
    stem: "An agitated woman has {{dry skin and 8-mm pupils||Anticholinergic.}}.",
    explain: ["Anticholinergic toxicity causes delirium, dry skin and mydriasis. Sympathomimetics cause sweating."],
    takeaway: "Hot as a hare, dry as a bone.",
  },
  'cms-psych5-47': {
    stem: "A week after {{her father died||Major stressor.}}, a girl hears his voice and sees devils.",
    explain: ["Psychosis under 1 month after a stressor is brief psychotic disorder. Bereavement does not cause psychosis."],
    takeaway: "Monitor for suicide.",
  },
  'cms-psych5-48': {
    stem: "A man has 3 years of memory loss, {{paraphasias and failed figure copying||Cortical dementia.}}. Figures are shown.",
    explain: ["Alzheimer disease involves tau tangles and amyloid plaques. Visuospatial and language deficits progress."],
    takeaway: "APOE ε4 raises late-onset risk.",
  },
  'cms-psych5-49': {
    stem: "A man has {{3 months of fixed belief he is watched||Nonbizarre delusion.}} but functions normally.",
    explain: ["Delusional disorder has a delusion for a month or more without other psychosis. Function is preserved."],
    takeaway: "Antipsychotics help some patients.",
  },
  'cms-psych5-50': {
    stem: "A student {{wakes with sudden dyspnea and fear of dying||Nocturnal panic.}}.",
    explain: ["Nocturnal panic attacks are common in panic disorder. His lungs are normal."],
    takeaway: "Treat with SSRIs and CBT.",
  },
};

export default conciseOf(original, concise);
