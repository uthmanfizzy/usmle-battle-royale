import original from './psych3.js';
import { conciseOf } from './concise.js';

// Psychiatry CMS Form 3 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-psych3-1': {
    stem: "A 27-year-old has had two depressive episodes and {{hears voices for 4 years, even when his mood is normal||Psychosis outside mood episodes.}}. He is now depressed again.",
    explain: ["Schizoaffective disorder needs at least 2 weeks of psychosis without a mood episode, plus mood episodes for most of the illness. In psychotic depression, psychosis occurs only during depression."],
    takeaway: "Treat with an antipsychotic plus a mood stabilizer or antidepressant.",
  },
  'cms-psych3-2': {
    stem: "An 8-year-old boy with IQ 65 flaps his hands and has {{a long face, prominent jaw and large ears||FMR1 expansion.}}.",
    explain: ["Fragile X is the most common inherited intellectual disability. CGG repeats over 200 silence FMR1 by methylation."],
    takeaway: "Macroorchidism appears after puberty.",
  },
  'cms-psych3-3': {
    stem: "A man on {{clozapine||Agranulocytosis risk.}} has flu-like symptoms and leukocytes 2750/mm³.",
    explain: ["Clozapine can cause severe neutropenia, usually in the first months. A falling count with infection means stop the drug and recheck."],
    takeaway: "Clozapine needs ANC monitoring throughout therapy.",
  },
  'cms-psych3-4': {
    stem: "A 15-year-old has been arrested for {{assault and vandalism||Violating others' rights.}} after years of defiance and substance use.",
    explain: ["Conduct disorder involves aggression, destruction, theft or serious rule violations before 18. Antisocial personality disorder cannot be diagnosed before 18."],
    takeaway: "ODD is defiance without serious rights violations.",
  },
  'cms-psych3-5': {
    stem: "An obese 16-year-old with {{loud snoring and mouth breathing||Upper airway obstruction.}} has daily headaches present on waking.",
    explain: ["Nocturnal hypoventilation raises CO2, dilating cerebral vessels; the headache fades within hours of waking. Polysomnography confirms."],
    takeaway: "Treat with CPAP and weight loss.",
  },
  'cms-psych3-6': {
    stem: "A woman reports fevers; her temperature reads {{42°C with pulse 80 and normal labs||Physiologically implausible.}}.",
    explain: ["A temperature this high with a normal pulse suggests a manipulated reading. Supervised rectal measurement checks for factitious fever."],
    takeaway: "Factitious disorder seeks the sick role, not external gain.",
  },
  'cms-psych3-7': {
    stem: "A month after divorce, a man has {{insomnia from worrying||Stress-linked, not depression.}} with a full affect and normal enjoyment.",
    explain: ["Adjustment disorder is distress within 3 months of a stressor. A short course of a hypnotic can treat the insomnia while therapy addresses the stressor."],
    takeaway: "He lacks enough symptoms for major depression.",
  },
  'cms-psych3-8': {
    stem: "A day after starting {{IV methylprednisolone||High-dose steroids.}}, an oriented transplant patient has new visual hallucinations.",
    explain: ["Steroid psychosis is dose-related and usually starts within days. She is alert and oriented, which argues against delirium."],
    takeaway: "Reduce the steroid dose; add an antipsychotic if needed.",
  },
  'cms-psych3-9': {
    stem: "A lawyer is {{rigid, stubborn, perfectionistic and cannot discard old items||Ego-syntonic control.}}, and sees no problem.",
    explain: ["OCPD is a pervasive need for order and control that the person finds acceptable. OCD involves unwanted obsessions and compulsions."],
    takeaway: "OCPD is cluster C.",
  },
  'cms-psych3-10': {
    stem: "A man on {{haloperidol||Dopamine blockade.}} has fever, rigidity, mutism, autonomic instability and CK 12,000. Labs are shown.",
    explain: ["NMS causes lead-pipe rigidity, hyperthermia, autonomic instability and high CK. Stop the antipsychotic."],
    takeaway: "Give dantrolene or bromocriptine; cool and hydrate.",
  },
  'cms-psych3-11': {
    stem: "Three days after {{her daughter's cancer diagnosis||Acute stressor.}}, a woman cannot sleep and is tearful.",
    explain: ["Short-term benzodiazepine use relieves acute stress-related anxiety and insomnia. SSRIs take weeks to work."],
    takeaway: "Limit benzodiazepines to days or weeks.",
  },
  'cms-psych3-12': {
    stem: "At a party, a man becomes violent and paranoid with {{nystagmus||NMDA antagonist sign.}}, fever and myoclonus.",
    explain: ["PCP causes violence, nystagmus (horizontal or vertical) and hypertension. Naloxone has no effect."],
    takeaway: "Treat PCP agitation with benzodiazepines.",
  },
  'cms-psych3-13': {
    stem: "A man is often late because he {{refolds clothes and must finish tasks||Compulsions relieve anxiety.}}, which distresses him.",
    explain: ["OCD causes repeated intrusive thoughts and rituals that the patient sees as excessive. His distress shows insight."],
    takeaway: "Treat with SSRIs and exposure and response prevention.",
  },
  'cms-psych3-14': {
    stem: "An unkempt man in {{winter clothes in summer||Disorganized behavior.}} talks to himself.",
    explain: ["Schizophrenia is linked to enlarged ventricles and reduced cortical volume. Dopamine excess is in the brain, not serum."],
    takeaway: "Wilson disease raises urine copper but lowers serum ceruloplasmin.",
  },
  'cms-psych3-15': {
    stem: "A woman has persistent pelvic pain despite {{two normal laparoscopies||Exhaustive negative work-up.}} and recent job loss.",
    explain: ["Further invasive tests reinforce the sick role. Psychiatric assessment addresses the distress driving her symptoms."],
    takeaway: "Schedule regular visits with one physician.",
  },
  'cms-psych3-16': {
    stem: "Six months after {{surviving the crash that killed her father||Trauma.}}, a girl has nightmares, startle and poor concentration.",
    explain: ["Symptoms lasting over a month after trauma meet PTSD criteria. Acute stress disorder is 3 days to 1 month."],
    takeaway: "Trauma-focused CBT is first-line.",
  },
  'cms-psych3-17': {
    stem: "A woman who {{cuts herself to feel something||Self-harm for emotion regulation.}} has unstable jobs and relationships and a history of abuse.",
    explain: ["BPD features unstable relationships, self-image and affect with impulsivity. Self-harm is common."],
    takeaway: "Dialectical behavior therapy is the treatment of choice.",
  },
  'cms-psych3-18': {
    stem: "A depressed 87-year-old {{has stopped eating and drinking and is catatonic||Life-threatening.}}.",
    explain: ["ECT works fastest in catatonia and severe depression with refusal to eat. Antidepressants take weeks."],
    takeaway: "Lorazepam is first-line for catatonia; ECT if it fails.",
  },
  'cms-psych3-19': {
    stem: "At 16 weeks' gestation, a woman with recurrent depression has {{6 weeks of low mood, insomnia and anhedonia||Major depressive episode.}}.",
    explain: ["Untreated depression risks the mother and fetus. Discuss risks and benefits of SSRIs and therapy."],
    takeaway: "Sertraline is commonly used in pregnancy.",
  },
  'cms-psych3-20': {
    stem: "A 17-year-old has {{sudden episodes of chest pain, pounding heart and fear of dying||Discrete panic attacks.}}, and now avoids exercise.",
    explain: ["Recurrent unexpected attacks with worry about more attacks define panic disorder. His exam and ECG are normal."],
    takeaway: "Treat with SSRIs and CBT.",
  },
  'cms-psych3-21': {
    stem: "A man {{cheats, lies and fights since youth||Conduct disorder history.}}, now as an adult too.",
    explain: ["Antisocial PD is disregard for others from age 15 on. Conduct disorder before 15 is required."],
    takeaway: "Antisocial PD is more common in men.",
  },
  'cms-psych3-22': {
    stem: "A week after {{a bombing||Recent trauma.}}, an officer is numb, avoidant and drinking more. He says, \"They made me come. I'm not interested in talking with anyone.",
    explain: ["Psychoeducation about normal stress reactions is the first step. Forced debriefing can worsen symptoms."],
    takeaway: "Acute stress disorder lasts 3 days to 1 month.",
  },
  'cms-psych3-23': {
    stem: "A man has {{slept 2 hours a night for 2 weeks||Decreased need for sleep.}} with pressured speech and grandiose delusions.",
    explain: ["Mania with psychosis is bipolar I. Schizoaffective disorder needs psychosis outside mood episodes."],
    takeaway: "Treat with lithium or an antipsychotic.",
  },
  'cms-psych3-24': {
    stem: "A febrile 5-year-old on {{a cold medicine||Dextromethorphan or antihistamine.}} sees animals.",
    explain: ["Cough syrup can cause hallucinations in children. Fever alone rarely does."],
    takeaway: "Avoid OTC cold medicines in young children.",
  },
  'cms-psych3-25': {
    stem: "A man switched from {{fluoxetine to an MAOI after 1 week||Long half-life overlap.}} has fever, tremor and hyperreflexia.",
    explain: ["Fluoxetine needs a 5-week washout before an MAOI. Otherwise serotonin syndrome can occur."],
    takeaway: "Treat with cyproheptadine and supportive care.",
  },
  'cms-psych3-26': {
    stem: "A 27-year-old has {{2 months of low mood, hypersomnia and anhedonia||Major depressive episode.}}.",
    explain: ["Five or more symptoms over 2 weeks meet MDD. Symptoms persist beyond the stressor and impair work."],
    takeaway: "Treat with an SSRI and psychotherapy.",
  },
  'cms-psych3-27': {
    stem: "A teen is {{disinhibited and ataxic||Alcohol.}} with normal pupils and vitals.",
    explain: ["Alcohol causes disinhibition, ataxia and slurred speech. Stimulants dilate pupils and raise pulse."],
    takeaway: "Check glucose in intoxicated teens.",
  },
  'cms-psych3-28': {
    stem: "A boy on {{desipramine||TCA.}} has QTc 0.5 s.",
    explain: ["Tricyclics block sodium channels and prolong QT, and have caused sudden death in children. Stop it."],
    takeaway: "Get an ECG before TCAs in children.",
  },
  'cms-psych3-29': {
    stem: "A man needs {{levodopa to walk||Cannot reduce.}} and has paranoid delusions.",
    explain: ["Quetiapine or clozapine treats Parkinson psychosis without worsening motor symptoms. Haloperidol worsens parkinsonism."],
    takeaway: "Pimavanserin is also approved.",
  },
  'cms-psych3-30': {
    stem: "A 57-year-old has {{dementia over 8 weeks with startle myoclonus||Rapid prion disease.}} and periodic sharp waves on EEG.",
    explain: ["CJD progresses over months. CSF 14-3-3 and RT-QuIC support it."],
    takeaway: "MRI DWI often shows cortical ribboning.",
  },
  'cms-psych3-31': {
    stem: "A man with Alzheimer dementia on {{amitriptyline||Anticholinergic.}} has new hallucinations.",
    explain: ["TCAs block muscarinic receptors and worsen cognition. They also oppose rivastigmine."],
    takeaway: "Beers criteria: avoid TCAs in older adults.",
  },
  'cms-psych3-32': {
    stem: "A girl with {{BMI 16, pulse 46 and BP 86||Medical instability.}} refuses treatment.",
    explain: ["Bradycardia and hypotension in anorexia need inpatient care. She lacks insight into her illness."],
    takeaway: "Watch for refeeding syndrome (low phosphate).",
  },
  'cms-psych3-33': {
    stem: "A man on {{lithium at 1 mEq/L||Therapeutic level.}} has fine hand tremor.",
    explain: ["Lithium tremor is common at therapeutic levels. β-Blockers reduce it."],
    takeaway: "Coarse tremor suggests toxicity.",
  },
  'cms-psych3-34': {
    stem: "A man has {{fear of flying||Specific phobia.}} before a trip in 2 days.",
    explain: ["A benzodiazepine helps for a one-time event. CBT treats the phobia long term."],
    takeaway: "Exposure therapy is first-line.",
  },
  'cms-psych3-35': {
    stem: "A {{47-year-old with Down syndrome||Early Alzheimer.}} has memory loss and wanders.",
    explain: ["APP on chromosome 21 causes early amyloid. Cholinergic neurons in the nucleus basalis are lost."],
    takeaway: "Cholinesterase inhibitors treat Alzheimer.",
  },
  'cms-psych3-36': {
    stem: "A man has {{chorea and disinhibition||Striatal degeneration.}}; his father was affected.",
    explain: ["Huntington disease destroys the caudate. Anticipation lowers onset age in offspring."],
    takeaway: "CAG repeat expansion.",
  },
  'cms-psych3-37': {
    stem: "A woman {{worries about money without cause for a year||Excessive worry.}}; thyroid tests are normal. Labs are shown.",
    explain: ["GAD is 6 months of uncontrollable worry. Buspirone treats it without addiction."],
    takeaway: "SSRIs and SNRIs are also first-line.",
  },
  'cms-psych3-38': {
    stem: "A student is {{violent, tachycardic and febrile||Stimulant.}} with rapid speech.",
    explain: ["Methamphetamine causes agitation, aggression and psychosis. It lasts longer than cocaine."],
    takeaway: "Treat agitation with benzodiazepines.",
  },
  'cms-psych3-39': {
    stem: "A busy 13-year-old has {{stable weight percentiles||Growing normally.}} and private phone calls.",
    explain: ["She is growing along her curve and functioning well. Privacy and irregular meals are normal."],
    takeaway: "Track growth curves before suspecting an eating disorder.",
  },
  'cms-psych3-40': {
    stem: "A 3-year-old on {{a third ED visit in 6 months||Repeated injuries.}} has a humerus fracture.",
    explain: ["Repeated unexplained injuries suggest abuse. Physicians must report suspicion."],
    takeaway: "Get a skeletal survey.",
  },
  'cms-psych3-41': {
    stem: "A boy has {{blinking, shrugging and throat clearing||Motor and vocal tics.}} for a year.",
    explain: ["Tourette needs both tic types for over a year. Antipsychotics reduce severe tics."],
    takeaway: "Behavioral therapy (CBIT) is first-line.",
  },
  'cms-psych3-42': {
    stem: "A widow with weight loss believes she {{is being punished for her sins||Mood-congruent delusion.}}.",
    explain: ["Psychotic depression features guilt-themed delusions. Treat with an antidepressant plus antipsychotic, or ECT."],
    takeaway: "Delusions in depression often involve guilt or illness.",
  },
  'cms-psych3-43': {
    stem: "A loner believes he {{can predict the future||Magical thinking.}} and speaks oddly.",
    explain: ["Schizotypal PD combines eccentricity and odd beliefs without frank psychosis. Schizoid lacks odd thinking."],
    takeaway: "Schizotypal is cluster A.",
  },
  'cms-psych3-44': {
    stem: "A woman needs {{vodka in the morning to calm her nerves||Withdrawal relief.}}.",
    explain: ["Morning drinking shows dependence. MCV and AST support heavy use."],
    takeaway: "Screen with CAGE or AUDIT.",
  },
  'cms-psych3-45': {
    stem: "A man on {{an antiparkinsonian drug||Benztropine.}} has hallucinations, flushed dry skin and urinary retention.",
    explain: ["Anticholinergic toxicity gives delirium, dry skin and retention. NMS has rigidity."],
    takeaway: "Physostigmine reverses severe toxicity.",
  },
  'cms-psych3-46': {
    stem: "A woman has daytime sleepiness and {{weakness when laughing||Cataplexy.}}.",
    explain: ["Narcolepsy shows short REM latency on polysomnography and MSLT. Cataplexy is specific."],
    takeaway: "Treat with modafinil; sodium oxybate for cataplexy.",
  },
  'cms-psych3-47': {
    stem: "Five weeks after starting {{new psychiatric drugs||Valproate possible.}}, a woman has jaundice and tremor. Labs are shown.",
    explain: ["Valproate can cause hepatotoxicity. Monitor liver tests."],
    takeaway: "Valproate is teratogenic (neural tube defects).",
  },
  'cms-psych3-48': {
    stem: "A man has {{erectile failure after drinking||Alcohol.}} but nocturnal erections.",
    explain: ["Alcohol depresses arousal. Nocturnal erections rule out organic cause."],
    takeaway: "Advise avoiding alcohol before sex.",
  },
  'cms-psych3-49': {
    stem: "A boy whose mother drank has {{a long philtrum, flat nasal bridge and short stature||FAS features.}}.",
    explain: ["Fetal alcohol syndrome causes growth delay, facial anomalies and CNS problems. No safe level of alcohol is known."],
    takeaway: "Alcohol is a leading preventable cause of intellectual disability.",
  },
  'cms-psych3-50': {
    stem: "A woman with {{chronic nerve pain||Suicide risk.}} says, \"I'm tired of all this. My medication is not strong enough.",
    explain: ["Hopelessness in chronic pain raises suicide risk. Asking directly about suicide does not increase it."],
    takeaway: "Always ask about suicidal thoughts when despair appears.",
  },
};

export default conciseOf(original, concise);
