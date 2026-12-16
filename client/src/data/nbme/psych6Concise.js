import original from './psych6.js';
import { conciseOf } from './concise.js';

// Psychiatry CMS Form 6 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-psych6-1': {
    stem: "A healthy 13-year-old cheerleader {{worries she is the heaviest on the squad||Common teen body concern.}} but eats regularly and has normal menses.",
    explain: ["Some body dissatisfaction is normal in adolescence. She eats meals, has regular periods and functions well, so there is no eating disorder."],
    takeaway: "Red flags: amenorrhea, restriction, purging, weight loss.",
  },
  'cms-psych6-2': {
    stem: "A 27-year-old hoards papers, neglects hygiene and {{claims to email friends with no internet connection||Delusional activity.}}, declining over a year.",
    explain: ["Delusions plus negative symptoms (poor grooming, withdrawal) over 6 months meet schizophrenia criteria. Delusional disorder spares function."],
    takeaway: "Onset in men is typically late teens to mid-20s.",
  },
  'cms-psych6-3': {
    stem: "A woman who {{stopped sertraline over the past month||Short half-life SSRI.}} has headache, nausea, aches and diarrhea.",
    explain: ["Antidepressant discontinuation causes flu-like symptoms, dizziness and irritability within days. Paroxetine, sertraline and venlafaxine are common culprits."],
    takeaway: "Taper slowly; fluoxetine rarely causes it.",
  },
  'cms-psych6-4': {
    stem: "Since {{his girlfriend left for Europe||Identifiable stressor.}}, an 18-year-old has 2 weeks of anxious pacing.",
    explain: ["Anxiety starting within 3 months of a stressor is adjustment disorder. GAD needs 6 months of worry."],
    takeaway: "Treat with brief psychotherapy.",
  },
  'cms-psych6-5': {
    stem: "A woman has {{6 yearly episodes of insomnia, irritability and high energy||Rapid cycling with mixed features.}}.",
    explain: ["Rapid cycling and mixed features respond to valproate (divalproex). Antidepressants can worsen cycling."],
    takeaway: "Rapid cycling: 4 or more mood episodes a year.",
  },
  'cms-psych6-6': {
    stem: "A woman told of {{likely metastatic ovarian cancer||Bad news.}} cries.",
    explain: ["Allow time for emotions and plan a prompt follow-up to discuss next steps. False reassurance is inappropriate."],
    takeaway: "SPIKES framework for breaking bad news.",
  },
  'cms-psych6-7': {
    stem: "A 62-year-old has {{anhedonia, insomnia and weight loss||Neurovegetative signs.}} with trouble concentrating.",
    explain: ["Depression in older adults often looks like cognitive decline. Anhedonia and weight loss point to MDD."],
    takeaway: "Tremor here may reflect anxiety.",
  },
  'cms-psych6-8': {
    stem: "A man has {{6 years of worry and insomnia||Chronic GAD.}} and past heavy drinking.",
    explain: ["CBT is first-line for GAD, especially with addiction history. Avoid benzodiazepines."],
    takeaway: "SSRIs or SNRIs are first-line drugs.",
  },
  'cms-psych6-9': {
    stem: "A man is sleepy all day, {{hears music falling asleep||Hypnagogic hallucinations.}} and enters REM within 5 minutes of naps.",
    explain: ["MSLT showing early REM in two naps confirms narcolepsy. Jet lag would have resolved."],
    takeaway: "Modafinil treats sleepiness.",
  },
  'cms-psych6-10': {
    stem: "A sleepy teen with falling grades has {{pinpoint pupils and slow breathing||Opioid toxidrome.}}.",
    explain: ["Miosis, bradypnea and constipation suggest opioids. Toxicology should show opiates only."],
    takeaway: "Naloxone reverses toxicity.",
  },
  'cms-psych6-11': {
    stem: "A woman who {{took a bottle of sleep aids||Diphenhydramine.}} is agitated, with dry mouth and dilated pupils.",
    explain: ["OTC sleep aids contain antihistamines with antimuscarinic effects. Delirium and dry skin follow."],
    takeaway: "Physostigmine for severe cases.",
  },
  'cms-psych6-12': {
    stem: "A mother is {{horrified by intrusive images of stabbing her child||Ego-dystonic obsession.}}.",
    explain: ["Unwanted violent thoughts are OCD obsessions; patients do not act on them. SSRIs treat OCD."],
    takeaway: "No risk to the child.",
  },
  'cms-psych6-13': {
    stem: "After a breakup, a woman {{takes pottery and volunteers on a hotline||Productive outlet.}}.",
    explain: ["Sublimation turns painful feelings into productive activity. It is a mature defense."],
    takeaway: "Mature defenses: sublimation, humor, altruism, suppression.",
  },
  'cms-psych6-14': {
    stem: "A man {{explains his infection accurately but refuses amputation||Capacity check.}}, believing antibiotics will suffice.",
    explain: ["He understands the facts but cannot apply them to himself. Appreciation is missing."],
    takeaway: "Capacity: understanding, appreciation, reasoning, choice.",
  },
  'cms-psych6-15': {
    stem: "A man on lithium has diarrhea and clumsiness {{4 days after starting hydrochlorothiazide||Reduced lithium clearance.}}.",
    explain: ["Thiazides increase proximal sodium and lithium reabsorption. Levels rise into toxicity."],
    takeaway: "ACE inhibitors and NSAIDs also raise lithium.",
  },
  'cms-psych6-16': {
    stem: "An 87-year-old {{occasionally forgets where he parked||Mild lapses.}} with no functional decline.",
    explain: ["Minor memory lapses without functional impairment are normal aging. No treatment is needed."],
    takeaway: "Dementia impairs daily function.",
  },
  'cms-psych6-17': {
    stem: "After an overdose, a woman has {{6 shallow breaths per minute and PCO₂ 65||Hypoventilation.}}. Labs are shown.",
    explain: ["Respiratory acidosis with poor drive needs airway protection now. Do not wait for toxicology."],
    takeaway: "Airway first.",
  },
  'cms-psych6-18': {
    stem: "A man with panic attacks is {{started on alprazolam||Short-acting benzodiazepine.}}.",
    explain: ["Short half-life drugs cause rebound anxiety and withdrawal between doses. Monitor for dependence."],
    takeaway: "SSRIs are preferred long term.",
  },
  'cms-psych6-19': {
    stem: "A foster child {{found abandoned without food at 4||Severe trauma.}} has nightmares, aggression and hiding.",
    explain: ["Re-experiencing, hyperarousal and avoidance for over a month meet PTSD. Children often act out."],
    takeaway: "Trauma-focused CBT.",
  },
  'cms-psych6-20': {
    stem: "A woman with {{severe dementia and a proxy declining extraordinary measures||Comfort care.}} refuses food and antibiotics.",
    explain: ["Follow the patient's wishes through her proxy. Offer food by mouth as comfort."],
    takeaway: "Tube feeding does not help advanced dementia.",
  },
  'cms-psych6-21': {
    stem: "After {{witnessing a fatal accident||Stressor.}}, a woman is blind but has normal pupils and optokinetic nystagmus.",
    explain: ["Optokinetic nystagmus proves intact vision. Symptoms are unintended, not feigned."],
    takeaway: "Functional disorders follow stress.",
  },
  'cms-psych6-22': {
    stem: "A man on {{valproic acid for 4 years||Drug cause.}} has abdominal pain and vomiting.",
    explain: ["Valproate rarely causes pancreatitis at any time. Check lipase and stop the drug."],
    takeaway: "Valproate also causes hepatotoxicity.",
  },
  'cms-psych6-23': {
    stem: "A man with {{stigmata of liver disease||Chronic alcohol use.}} is confused, hallucinating and tachycardic.",
    explain: ["Delirium tremens occurs 2–4 days after stopping alcohol. Autonomic instability is key."],
    takeaway: "Treat with high-dose benzodiazepines.",
  },
  'cms-psych6-24': {
    stem: "A dying man with {{past heroin use||Tolerance.}} has uncontrolled bone pain on fentanyl patches.",
    explain: ["Comfort is the goal in hospice; give short-acting opioids for breakthrough pain. Addiction history does not limit care."],
    takeaway: "Titrate to comfort.",
  },
  'cms-psych6-25': {
    stem: "A woman on {{haloperidol with a psychiatric admission 30 years ago||Long-standing illness.}} has paranoia and voices.",
    explain: ["Chronic psychosis on antipsychotics with prior admissions fits schizophrenia. MRI excludes structural cause."],
    takeaway: "Late-onset schizophrenia is more common in women.",
  },
  'cms-psych6-26': {
    stem: "A woman has {{2–3 years of low energy and anhedonia||Chronic low mood.}}; thyroid tests are normal. Labs are shown.",
    explain: ["Persistent depressive disorder lasts 2 years or more. Labs exclude hypothyroidism."],
    takeaway: "Treat with SSRIs plus therapy.",
  },
  'cms-psych6-27': {
    stem: "A man on lithium has {{polyuria and thirst with normal labs||Mild nephrogenic DI.}}. Labs are shown.",
    explain: ["Lithium causes nephrogenic DI. If tolerated with normal sodium, keep drinking water."],
    takeaway: "Amiloride treats lithium DI.",
  },
  'cms-psych6-28': {
    stem: "A woman had a seizure; she has {{rhinitis and tachycardia||Snorted stimulant.}}.",
    explain: ["Cocaine lowers seizure threshold and irritates the nose. Tachycardia supports it."],
    takeaway: "Benzodiazepines treat seizures.",
  },
  'cms-psych6-29': {
    stem: "A depressed woman who {{purges||Bulimia.}} has potassium 2.1.",
    explain: ["Bupropion lowers the seizure threshold, especially with eating disorders and electrolyte imbalance."],
    takeaway: "Avoid bupropion in bulimia.",
  },
  'cms-psych6-30': {
    stem: "An adult with capacity {{declines treatment and contact with his parents||Autonomy.}}.",
    explain: ["Competent adults may refuse care. No danger to self or others."],
    takeaway: "Confidentiality applies.",
  },
  'cms-psych6-31': {
    stem: "A man {{believes his company spies on him||Nonbizarre delusion.}} and works normally.",
    explain: ["One fixed delusion without hallucinations or decline is delusional disorder."],
    takeaway: "Function is preserved.",
  },
  'cms-psych6-32': {
    stem: "At {{10 weeks' gestation||First trimester.}}, a woman has acute mania with psychosis.",
    explain: ["Valproate and carbamazepine are teratogenic. ECT is safe and fast in pregnancy."],
    takeaway: "Lithium carries Ebstein anomaly risk.",
  },
  'cms-psych6-33': {
    stem: "A woman cannot reach orgasm after {{a past coercive relationship||Psychological factor.}}.",
    explain: ["Orgasmic disorder causes distress and often has psychological roots. Her contraceptive is not the cause."],
    takeaway: "Sex therapy is first-line.",
  },
  'cms-psych6-34': {
    stem: "A woman with {{chronic pelvic pain from many doctors||Opioid source.}} has tearing, rhinorrhea and piloerection.",
    explain: ["Lacrimation, rhinorrhea and goosebumps are typical of opioid withdrawal. It is uncomfortable but not dangerous."],
    takeaway: "Treat with clonidine or buprenorphine.",
  },
  'cms-psych6-35': {
    stem: "A girl has {{short palpebral fissures and a hypoplastic philtrum||FAS face.}} and IQ 60.",
    explain: ["FAS causes facial anomalies, growth delay and heart defects. Neonatal irritability fits."],
    takeaway: "Leading preventable cause of intellectual disability.",
  },
  'cms-psych6-36': {
    stem: "A man has 6 months of {{word mixing and memory loss||Progressive dementia.}}.",
    explain: ["Cholinesterase inhibitors are first-line for Alzheimer disease. Labs exclude reversible causes."],
    takeaway: "Donepezil can cause bradycardia.",
  },
  'cms-psych6-37': {
    stem: "A depressed, {{underweight woman with insomnia||Need appetite and sleep.}} attempted suicide.",
    explain: ["Mirtazapine boosts appetite and sleep. Bupropion lowers seizure threshold with a brain tumor."],
    takeaway: "Mirtazapine causes weight gain.",
  },
  'cms-psych6-38': {
    stem: "A boy with learning problems has {{a large head and big protruding ears||Fragile X.}}.",
    explain: ["CGG expansion silences FMR1. It is the most common inherited intellectual disability."],
    takeaway: "Chromosomal cause.",
  },
  'cms-psych6-39': {
    stem: "A man on {{carbidopa-levodopa||Dopaminergic.}} has new voices and agitation.",
    explain: ["Lower the levodopa dose first. Add quetiapine only if needed."],
    takeaway: "Avoid haloperidol in Parkinson disease.",
  },
  'cms-psych6-40': {
    stem: "A man {{ejaculates within 30 seconds||Premature ejaculation.}}.",
    explain: ["SSRIs delay ejaculation. Paroxetine is commonly used."],
    takeaway: "Behavioral techniques also help.",
  },
  'cms-psych6-41': {
    stem: "A woman has weekly panic attacks and {{avoids going out alone||Agoraphobia.}}.",
    explain: ["Recurrent unexpected attacks with avoidance is panic disorder with agoraphobia."],
    takeaway: "Treat with SSRIs and CBT.",
  },
  'cms-psych6-42': {
    stem: "A woman on {{hydrochlorothiazide||Hyponatremia risk.}} has 4 days of disorientation and paranoia.",
    explain: ["Acute onset with poor orientation is delirium. Look for metabolic cause."],
    takeaway: "Delirium fluctuates.",
  },
  'cms-psych6-43': {
    stem: "A shy man {{avoids relationships for fear of rejection||Avoidant traits.}} but wants closeness.",
    explain: ["Avoidant PD wants relationships but fears rejection. CBT is effective."],
    takeaway: "Schizoid patients do not want relationships.",
  },
  'cms-psych6-44': {
    stem: "A man has {{a decade of low mood and hopelessness||Chronic depression.}} but works well.",
    explain: ["Persistent depressive disorder lasts at least 2 years. He has fewer symptoms than MDD."],
    takeaway: "Double depression: MDD on top of PDD.",
  },
  'cms-psych6-45': {
    stem: "A pregnant woman with {{4 weeks of severe vomiting||Hyperemesis.}} has confusion, nystagmus and ataxia.",
    explain: ["Hyperemesis can deplete thiamine. Wernicke encephalopathy needs IV thiamine."],
    takeaway: "Give thiamine before dextrose.",
  },
  'cms-psych6-46': {
    stem: "A boy is {{hyperactive and inattentive at home and school||Possible ADHD.}}.",
    explain: ["Standardized rating scales from parents and teachers confirm ADHD."],
    takeaway: "Vanderbilt or Conners scales.",
  },
  'cms-psych6-47': {
    stem: "A teen has {{perioral rash and fruity-smelling breath||Huffing.}} after violent behavior.",
    explain: ["Inhaled solvents cause perioral dermatitis and ataxia. Toluene causes violent episodes."],
    takeaway: "Inhalants are common in teens.",
  },
  'cms-psych6-48': {
    stem: "A man has personality change, chorea and {{a mother who died by suicide at 40||Possible Huntington.}}.",
    explain: ["Genetic testing for CAG repeats confirms Huntington disease. Imaging shows caudate atrophy later."],
    takeaway: "Offer genetic counseling.",
  },
  'cms-psych6-49': {
    stem: "A woman {{swallowed 2.5 g of amitriptyline||TCA overdose.}}.",
    explain: ["TCAs block cardiac sodium channels, widening the QRS. QRS over 100 ms predicts seizures."],
    takeaway: "Give sodium bicarbonate.",
  },
  'cms-psych6-50': {
    stem: "A girl {{cannot stop washing her hands||Compulsion.}} because she fears germs.",
    explain: ["Pediatric OCD responds best to CBT with exposure and response prevention."],
    takeaway: "Add an SSRI if severe.",
  },
};

export default conciseOf(original, concise);
