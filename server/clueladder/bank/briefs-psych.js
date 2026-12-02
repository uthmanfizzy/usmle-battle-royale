'use strict';
/**
 * The brief shown after a Psychiatry case is revealed, so a round teaches.
 * 'Diagnosis name': [what it is, high-yield point, high-yield point]
 * Names must match the bank exactly; check.js fails on a missing or stray one.
 * Written in our own words to standard Step 1 facts.
 */
module.exports = {
  // Psychotic disorders
  'Schizophrenia': ['Psychosis (delusions, hallucinations, disorganised speech or behaviour, negative symptoms) lasting over 6 months.', 'Positive symptoms link to excess mesolimbic dopamine; negative symptoms to low mesocortical dopamine.', 'Treat with antipsychotics; clozapine when two have failed or suicide risk persists.'],
  'Brief psychotic disorder': ['Psychotic symptoms lasting at least 1 day but under 1 month, then full recovery.', 'Often follows a major stressor.', 'Duration ladder: under 1 month brief, 1 to 6 months schizophreniform, over 6 months schizophrenia.'],
  'Schizophreniform disorder': ['Same symptoms as schizophrenia, lasting 1 to 6 months.', 'About a third recover fully; many go on to schizophrenia.', 'Rule out drugs, medical causes and mood disorders with psychotic features.'],
  'Schizoaffective disorder': ['Repeated mood episodes plus psychosis.', 'Key test: psychosis for at least 2 weeks with NO mood episode.', 'Treat with an antipsychotic plus a mood stabiliser or antidepressant.'],
  'Delusional disorder': ['One or more fixed false beliefs for over a month, with otherwise normal functioning.', 'No prominent hallucinations or disorganisation; the beliefs are often plausible (jealousy, persecution).', 'Shared delusions can pass to a close partner (folie à deux).'],

  // Mood disorders
  'Major depressive disorder': ['At least 5 of 9 symptoms for 2 weeks, including low mood or loss of interest.', 'Symptoms: sleep change, loss of interest, guilt, low energy, poor concentration, appetite change, slowing or agitation, suicidal thoughts.', 'First-line: SSRI plus psychotherapy; ECT for severe, psychotic or treatment-resistant cases.'],
  'Persistent depressive disorder': ['Chronic low mood most days for at least 2 years (1 year in children).', 'Milder than major depression but long-lasting; never well for more than 2 months.', 'A major depressive episode can occur on top of it.'],
  'Bipolar I disorder': ['At least one manic episode: elevated or irritable mood for a week (or any length if hospitalised).', 'Mania: little need for sleep, racing thoughts, pressured speech, grandiosity, risky spending or sex.', 'Mood stabilisers (lithium, valproate) or atypical antipsychotics; avoid antidepressants alone.'],
  'Bipolar II disorder': ['Hypomania plus at least one major depressive episode, never full mania.', 'Hypomania lasts at least 4 days, without psychosis or need for admission.', 'Antidepressants alone can trigger mood switching.'],
  'Cyclothymic disorder': ['Mild ups and downs for at least 2 years.', 'Highs never reach hypomania and lows never reach major depression.', 'Never symptom-free for more than 2 months; can progress to bipolar disorder.'],
  'Premenstrual dysphoric disorder': ['Mood symptoms in the luteal phase that ease after menses begins.', 'Irritability, low mood and anxiety plus physical symptoms, impairing daily life.', 'Confirm with a symptom diary over 2 cycles; SSRIs are first-line.'],

  // Anxiety & trauma
  'Generalized anxiety disorder': ['Excessive, hard-to-control worry about many things for at least 6 months.', 'Comes with restlessness, fatigue, poor concentration, irritability, muscle tension, poor sleep.', 'SSRIs or SNRIs and CBT; buspirone is a non-sedating option.'],
  'Panic disorder': ['Recurrent unexpected panic attacks plus at least a month of worry or avoidance.', 'Attacks peak within minutes: palpitations, sweating, breathlessness, fear of dying.', 'Long term: SSRI and CBT; benzodiazepines only as a short bridge.'],
  'Specific phobia': ['Marked fear of one object or situation, lasting at least 6 months.', 'The fear is out of proportion and leads to avoidance.', 'Treat with exposure therapy (systematic desensitisation).'],
  'Social anxiety disorder': ['Fear of being judged in social or performance situations for at least 6 months.', 'Leads to avoidance of speaking, eating or performing in front of others.', 'CBT and SSRIs; a beta-blocker before a single performance.'],
  'Obsessive-compulsive disorder': ['Unwanted intrusive thoughts (obsessions) and repetitive acts to relieve them (compulsions).', 'Insight is usually present: the person sees the thoughts as excessive.', 'Exposure and response prevention plus a high-dose SSRI; clomipramine next.'],
  'Post-traumatic stress disorder': ['After trauma: intrusions, avoidance, negative mood and hyperarousal for over 1 month.', 'Nightmares, flashbacks and an exaggerated startle response are typical.', 'Trauma-focused CBT and SSRIs or SNRIs; prazosin can help nightmares.'],
  'Acute stress disorder': ['Trauma symptoms lasting 3 days to 1 month after the event.', 'Same symptom types as PTSD, often with dissociation.', 'Over 1 month, it becomes PTSD; trauma-focused CBT helps.'],
  'Adjustment disorder': ['Emotional or behavioural symptoms within 3 months of a stressor.', 'Distress is out of proportion or impairs function, without meeting another disorder.', 'Should settle within 6 months once the stressor ends; psychotherapy helps.'],

  // Personality disorders
  'Paranoid personality disorder': ['Cluster A: pervasive distrust and suspicion of others.', 'Holds grudges, reads hidden threats into innocent remarks.', 'No psychosis; beliefs fall short of fixed delusions.'],
  'Schizoid personality disorder': ['Cluster A: detached from relationships and emotionally flat.', 'Prefers being alone and is indifferent to praise or criticism.', 'No odd beliefs or perceptions (unlike schizotypal).'],
  'Schizotypal personality disorder': ['Cluster A: odd beliefs, magical thinking and eccentric appearance.', 'Social anxiety and few close friends; ideas of reference without true delusions.', 'Lies on the spectrum with schizophrenia.'],
  'Antisocial personality disorder': ['Cluster B: disregard for and violation of others\' rights.', 'Must be 18 or older, with conduct disorder evidence before age 15.', 'More common in men; lying, criminality and lack of remorse.'],
  'Borderline personality disorder': ['Cluster B: unstable relationships, mood and self-image, with impulsivity.', 'Fear of abandonment, splitting, self-harm and chronic emptiness.', 'Dialectical behaviour therapy is the treatment of choice.'],
  'Histrionic personality disorder': ['Cluster B: excessive emotion and attention-seeking.', 'Dramatic, seductive behaviour; vague, impressionistic speech.', 'Believes relationships are closer than they are.'],
  'Narcissistic personality disorder': ['Cluster B: grandiosity, need for admiration and lack of empathy.', 'Sense of entitlement; reacts to criticism with rage or shame.', 'Fragile self-esteem beneath the grand front.'],
  'Avoidant personality disorder': ['Cluster C: feels inadequate and is very sensitive to rejection.', 'Wants relationships but avoids them for fear of criticism.', 'Unlike schizoid, the person longs for closeness.'],
  'Dependent personality disorder': ['Cluster C: excessive need to be cared for.', 'Submissive and clingy; cannot make decisions alone.', 'Quickly seeks a new relationship when one ends; at risk of staying in abusive ones.'],
  'Obsessive-compulsive personality disorder': ['Cluster C: preoccupation with order, perfection and control.', 'The traits feel right to the person (ego-syntonic).', 'No true obsessions or compulsions, unlike OCD.'],

  // Somatic & factitious
  'Somatic symptom disorder': ['Real physical symptoms with excessive thoughts, worry and behaviour about them.', 'Lasts over 6 months; not produced on purpose.', 'Regular scheduled visits with one doctor; avoid repeated tests.'],
  'Illness anxiety disorder': ['Preoccupation with having a serious illness, with few or no symptoms.', 'Reassurance from normal tests does not last.', 'Lasts at least 6 months; CBT helps.'],
  'Conversion disorder': ['Neurological symptoms (weakness, blindness, seizures) that do not fit any lesion.', 'Often follows stress; the patient may seem unconcerned.', 'Not produced on purpose; examination signs such as the arm-drop test help.'],
  'Factitious disorder': ['Deliberately faking or causing illness to take on the role of patient.', 'No external reward; often health workers, with many admissions.', 'Clues: high insulin with low C-peptide, eagerness for invasive tests.'],
  'Factitious disorder imposed on another': ['A caregiver fakes or causes illness in someone else, usually a child.', 'Symptoms stop when the caregiver is away.', 'A form of child abuse: report to child protective services.'],
  'Malingering': ['Faking symptoms on purpose for an external reward.', 'Rewards include money, time off work, drugs or avoiding prosecution.', 'Not a mental disorder; symptoms vanish once the goal is met.'],

  // Eating & sleep
  'Anorexia nervosa': ['Restricted intake, intense fear of weight gain and a distorted body image.', 'Low BMI, amenorrhoea, lanugo, bradycardia, osteoporosis.', 'Refeeding syndrome: phosphate, potassium and magnesium can crash; feed slowly.'],
  'Bulimia nervosa': ['Binge eating with compensation (vomiting, laxatives, exercise) at least weekly for 3 months.', 'Weight is usually normal; parotid swelling, eroded teeth, knuckle calluses.', 'Low potassium and metabolic alkalosis; CBT and fluoxetine.'],
  'Binge-eating disorder': ['Repeated binges with loss of control, without compensation.', 'Linked to obesity; most common eating disorder in adults.', 'CBT; lisdexamfetamine is the approved drug.'],
  'Narcolepsy': ['Excessive daytime sleepiness from too little hypocretin (orexin).', 'Cataplexy (sudden loss of tone with emotion), sleep paralysis, vivid hallucinations at sleep onset.', 'Treat with good sleep habits, modafinil or stimulants, and sodium oxybate.'],

  // Childhood onset
  'Attention-deficit hyperactivity disorder': ['Inattention and/or hyperactivity-impulsivity in 2 or more settings.', 'Onset before age 12; intelligence is normal.', 'Stimulants first; atomoxetine or alpha-2 agonists as alternatives.'],
  'Autism spectrum disorder': ['Deficits in social communication plus restricted, repetitive behaviours.', 'Onset in early childhood; more common in boys.', 'Check for fragile X and hearing problems; behavioural therapy is key.'],
  'Conduct disorder': ['A repeated pattern of violating others\' rights or major rules, under age 18.', 'Aggression, cruelty to animals, theft, fire-setting.', 'Can become antisocial personality disorder after 18.'],
  'Oppositional defiant disorder': ['Angry, argumentative and defiant behaviour toward authority for 6 months.', 'No serious violation of others\' rights (unlike conduct disorder).', 'Parent management training and psychotherapy.'],
  'Tourette syndrome': ['Multiple motor tics and at least one vocal tic for over a year, starting before 18.', 'Often comes with ADHD and OCD.', 'Behavioural therapy; alpha-2 agonists, antipsychotics or tetrabenazine for severe tics.'],
  'Separation anxiety disorder': ['Excessive fear of separation from attachment figures for at least 4 weeks.', 'School refusal and physical complaints to avoid separation.', 'Normal up to about age 3 to 4; CBT and family therapy.'],
  'Disruptive mood dysregulation disorder': ['Severe recurrent temper outbursts with constant irritability in between.', 'Onset before 10; diagnosed between 6 and 18.', 'No distinct manic episodes; CBT first.'],

  // Substance states
  'Alcohol withdrawal': ['Starts 6 to 24 hours after the last drink; can progress to seizures and delirium tremens.', 'Delirium tremens peaks at 2 to 4 days: confusion, hallucinations, autonomic instability.', 'Benzodiazepines; give thiamine before glucose.'],
  'Opioid withdrawal': ['Flu-like and uncomfortable but rarely dangerous in adults.', 'Yawning, runny nose, big pupils, goosebumps, cramps and diarrhoea.', 'Methadone or buprenorphine; clonidine eases autonomic symptoms.'],
  'Opioid intoxication': ['Mu-receptor activation: drowsiness, slow breathing and pinpoint pupils.', 'Breathing depression is what kills.', 'Naloxone reverses it; it may wear off before the opioid, so watch closely.'],
  'Cocaine intoxication': ['Blocks reuptake of dopamine, noradrenaline and serotonin.', 'Agitation, big pupils, high BP and pulse; chest pain from coronary spasm.', 'Benzodiazepines first; avoid an unopposed beta-blocker.'],
  'Phencyclidine intoxication': ['NMDA receptor antagonist.', 'Violence, insensitivity to pain, nystagmus in all directions, high BP and fever.', 'Benzodiazepines and a calm setting; watch for rhabdomyolysis.'],
  'Delirium': ['Acute, fluctuating disturbance of attention and awareness.', 'Usually caused by a medical problem: infection, drugs, metabolic disturbance.', 'Treat the cause; reversible, unlike dementia.'],

  // Drug emergencies
  'Serotonin syndrome': ['Too much serotonin, usually from combining serotonergic drugs.', 'Fast onset (within a day): confusion, fever, sweating, diarrhoea, hyperreflexia and clonus.', 'Stop the drugs, benzodiazepines, cyproheptadine.'],
  'Neuroleptic malignant syndrome': ['A reaction to dopamine blockade, usually within weeks of starting or raising a dose.', 'Fever, confusion, lead-pipe rigidity, autonomic instability, high CK.', 'Stop the drug, cool, fluids, dantrolene or bromocriptine.'],
  'Lithium toxicity': ['Lithium has a narrow therapeutic window and is cleared by the kidneys.', 'Vomiting, diarrhoea, coarse tremor, ataxia, confusion and seizures.', 'Triggers: dehydration, thiazides, ACE inhibitors, NSAIDs; dialysis if severe.'],
  'Tricyclic antidepressant overdose': ['Blocks cardiac sodium channels, muscarinic, alpha-1 and histamine receptors.', 'Seizures, coma and arrhythmia with a wide QRS; anticholinergic signs.', 'IV sodium bicarbonate narrows the QRS.'],
};
