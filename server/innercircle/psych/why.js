'use strict';

// Why each option is wrong, shown when an option is opened after answering
// (and under a wrong pick in "Keep trying" mode). ==Term== marks a key term.
// Keyed by question id, then by the wrong option's exact text (see index.js).
// Edit freely, then run check.js.

module.exports = {
  'ic_psych-3cbb9543c2': {
    "Suppression":
      "==Suppression== is a conscious, mature choice to put a thought aside for later. He is not choosing; he truly has no memory of the sessions.",
    "Denial":
      "==Denial== refuses to accept a present reality, such as a diagnosis. Here the memory itself is lost, which is repression.",
    "Isolation of affect":
      "==Isolation of affect== keeps the facts but strips away the feelings. He has lost the facts themselves.",
    "Rationalization":
      "==Rationalization== gives a logical-sounding excuse for unacceptable behavior. He offers no excuse; he simply cannot recall.",
  },
  'ic_psych-0de04fbd71': {
    "Displacement":
      "==Displacement== moves feelings from a threatening target onto a safer one, such as yelling at a pet after a bad day.",
    "Projection":
      "==Projection== attributes your own unacceptable feelings to someone else. He is copying a role model, not blaming him.",
    "Sublimation":
      "==Sublimation== channels an unacceptable impulse into a socially valued activity, such as aggression into sport.",
    "Reaction formation":
      "==Reaction formation== turns an unacceptable feeling into its opposite. Unconsciously modeling a mentor's habits is identification.",
  },
  'ic_psych-46330f76f9': {
    "Intellectualization":
      "==Intellectualization== uses abstract, technical reasoning to avoid feelings, such as quoting statistics about one's own cancer. She describes the event, but not in clinical terms.",
    "Suppression":
      "==Suppression== consciously puts a thought aside. She is recounting the event in full, just without emotion.",
    "Denial":
      "==Denial== refuses to accept that the event happened. She describes it in graphic detail.",
    "Splitting":
      "==Splitting== sees people as all good or all bad, typical of borderline personality disorder. A flat tone while describing trauma is isolation of affect.",
  },
  'ic_psych-3f87cfd933': {
    "Repression":
      "==Repression== unconsciously blocks a thought from awareness. She is fully aware of the worry and chooses to set it aside.",
    "Denial":
      "==Denial== refuses to accept reality. She accepts her mother is ill and plans to visit.",
    "Displacement":
      "==Displacement== redirects feelings onto a safer target. She is postponing the worry, not redirecting it.",
    "Regression":
      "==Regression== is a return to childlike behavior under stress. Consciously delaying a worry to function is suppression, a mature defense.",
  },
  'ic_psych-98124b5a88': {
    "Acting out":
      "==Acting out== expresses unconscious impulses through behavior, such as getting into fights. Turning aggression into a career is the mature version.",
    "Displacement":
      "==Displacement== shifts feelings onto a safer target. Boxing is a socially valued outlet, not a substitute victim.",
    "Reaction formation":
      "==Reaction formation== turns an impulse into its opposite, such as an aggressive man becoming a pacifist.",
    "Identification":
      "==Identification== models behavior on someone admired. Channeling aggression into a valued activity is sublimation.",
  },
  'ic_psych-ab15975f05': {
    "Passive aggression":
      "==Passive aggression== expresses hostility indirectly, such as being late or forgetting tasks. She is excessively warm instead.",
    "Projection":
      "==Projection== attributes her own resentment to the mother-in-law. She is acting with the opposite feeling.",
    "Rationalization":
      "==Rationalization== gives logical excuses for behavior. She does not explain or justify anything.",
    "Splitting":
      "==Splitting== views people as all good or all bad. Showing the opposite of a hidden feeling is reaction formation.",
  },
  'ic_psych-c20c2325a3': {
    "Fixation":
      "==Fixation== is staying stuck at an earlier stage of development. He had already passed that stage and returned to it.",
    "Displacement":
      "==Displacement== moves feelings onto a safer target. He is going back to younger behavior.",
    "Acting out":
      "==Acting out== expresses feelings through disruptive behavior. Bed-wetting and wanting a bottle are childlike behaviors, typical of regression.",
    "Denial":
      "==Denial== refuses to accept the new sibling. He reacts to her arrival by acting younger.",
  },
  'ic_psych-4bbc597f1a': {
    "Displacement":
      "==Displacement== moves a feeling from a threatening target onto a safer one, such as kicking the dog after a row. He is not redirecting anger; he is pinning his own behavior on his wife.",
    "Reaction formation":
      "==Reaction formation== turns an unacceptable impulse into its opposite. He would become conspicuously devoted and faithful, not accusing.",
    "Identification":
      "==Identification== is unconsciously copying the traits of someone admired or powerful. Nothing here is being copied.",
    "Rationalization":
      "==Rationalization== invents a reasonable-sounding excuse for his own behavior, such as blaming a cold marriage for the affair. He instead assigns the infidelity to his wife, which is projection.",
  },
  'ic_psych-a208f84e99': {
    "Projection":
      "==Projection== attributes one's own feelings to others. He divides staff into all-good and all-bad groups.",
    "Displacement":
      "==Displacement== redirects feelings onto a safer target, not idealizing one group and devaluing another.",
    "Passive aggression":
      "==Passive aggression== shows hostility indirectly through delay or obstruction.",
    "Denial":
      "==Denial== refuses to accept reality. Seeing people as perfect or terrible is splitting, typical of borderline personality.",
  },
  'ic_psych-b910f75d43': {
    "Projection":
      "==Projection== assigns his own feelings to others. He is redirecting anger, not blaming his son for it.",
    "Acting out":
      "==Acting out== discharges impulses through behavior, often to avoid feeling them. Here the anger is moved from a threatening target to a safe one.",
    "Suppression":
      "==Suppression== consciously puts feelings aside. He holds it at work, but then releases it onto his son.",
    "Passive aggression":
      "==Passive aggression== shows hostility indirectly toward the real target, such as missing deadlines for the manager.",
  },
  'ic_psych-e7dfa82720': {
    "Visual hallucinations":
      "==Visual hallucinations== are common in delirium but are not required by the Confusion Assessment Method.",
    "Psychomotor agitation":
      "==Psychomotor agitation== is seen in hyperactive delirium but not hypoactive delirium, so it is not a core criterion.",
    "Slowing on the EEG":
      "==EEG slowing== supports the diagnosis but is not part of the bedside CAM criteria.",
    "Loss of remote memory":
      "==Loss of remote memory== points to dementia. CAM needs acute onset with fluctuation and inattention, plus disorganized thinking or altered consciousness.",
  },
  'ic_psych-315fede94b': {
    "Major depressive disorder":
      "==Major depressive disorder== develops over at least 2 weeks with low mood. She is drowsy and inattentive within 3 days of surgery.",
    "Alzheimer dementia":
      "==Alzheimer dementia== develops gradually over months to years. She was independent before admission.",
    "Adjustment disorder":
      "==Adjustment disorder== causes distress after a stressor without loss of attention or consciousness.",
    "Normal postoperative fatigue":
      "==Normal postoperative fatigue== does not make a patient lose track of questions. Quiet inattention is hypoactive delirium, often missed.",
  },
  'ic_psych-b0dc0fedb9': {
    "Soft wrist restraints overnight to keep him safe":
      "==Soft wrist restraints== worsen agitation and delirium and are only for immediate danger. He is not a risk to himself.",
    "Lorazepam each evening at bedtime":
      "==Lorazepam== worsens delirium in older adults. Benzodiazepines are used only for alcohol or benzodiazepine withdrawal.",
    "Diphenhydramine at night to help him sleep":
      "==Diphenhydramine== is strongly anticholinergic and can cause or worsen delirium in older adults.",
    "A move to a different room each night":
      "==Moving rooms each night== disorients him further. Familiar faces and a regular day-night pattern are first-line.",
  },
  'ic_psych-274ab26f99': {
    "Lorazepam":
      "==Lorazepam== worsens and prolongs delirium in older adults. Benzodiazepines are reserved for delirium from alcohol or benzodiazepine withdrawal, and he drinks no alcohol.",
    "Diphenhydramine":
      "==Diphenhydramine== is a strongly anticholinergic antihistamine. It can cause delirium on its own, so it makes agitation worse.",
    "Zolpidem":
      "==Zolpidem== is a sedative-hypnotic that deepens confusion and raises the risk of falls in older adults. It does not control dangerous agitation.",
    "Morphine":
      "==Morphine== treats pain, and pain can drive delirium, but opioids also cause confusion. When nondrug measures fail and he is dangerous, low-dose haloperidol is used.",
  },
  'ic_psych-1c01a28bef': {
    "Start haloperidol at night":
      "==Haloperidol== treats dangerous agitation, but it does not fix the cause. Two anticholinergic drugs are likely triggers.",
    "Order an MRI of the brain":
      "==MRI of the brain== is not needed with normal vitals and a clear drug cause. The drugs should be removed first.",
    "Add melatonin to the diphenhydramine":
      "==Adding melatonin== does not remove the diphenhydramine, which is the problem.",
    "Arrange a lumbar puncture":
      "==Lumbar puncture== is for suspected meningitis or encephalitis. She has no fever or neck stiffness.",
  },
  'ic_psych-29026b99bf': {
    "CT angiography of the head":
      "==CT angiography== looks at the vessels. Lip smacking and eye deviation suggest nonconvulsive seizures.",
    "Haloperidol":
      "==Haloperidol== treats agitation and can lower the seizure threshold.",
    "Serum ammonia level":
      "==Serum ammonia== looks for hepatic encephalopathy. She has a stroke, which is a seizure focus.",
    "Lumbar puncture":
      "==Lumbar puncture== looks for infection. EEG detects nonconvulsive status epilepticus, a treatable cause of fluctuating consciousness.",
  },
  'ic_psych-7399361ad1': {
    "It never has effects once the confusion clears":
      "==No lasting effects== is wrong. Delirium is linked to faster cognitive decline and higher mortality.",
    "It only matters if hallucinations occurred":
      "==Only with hallucinations== is wrong. Hypoactive delirium without hallucinations carries the same risks.",
    "It protects against future delirium":
      "==Protection against future delirium== is backward. One episode raises the risk of another.",
    "It is a sign that dementia was already present":
      "==Pre-existing dementia== is a risk factor, but delirium itself raises the later risk of dementia.",
  },
  'ic_psych-2118ac5606': {
    "Dissociative amnesia":
      "==Dissociative amnesia== causes loss of personal identity or memories after trauma. She knows her name and just cannot form new memories.",
    "Transient ischemic attack":
      "==TIA== causes focal signs such as weakness or aphasia. Her exam is otherwise normal.",
    "Focal impaired awareness seizure":
      "==Focal impaired awareness seizure== lasts minutes with automatisms. She is alert and repeats questions for hours.",
    "Wernicke encephalopathy":
      "==Wernicke encephalopathy== causes confusion with ataxia and eye signs in alcohol use. Isolated repeated questioning after stress is transient global amnesia.",
  },
  'ic_psych-18b9db5e91': {
    "Order a urine drug screen without telling her":
      "==A drug screen without telling her== breaks trust and may be unethical. Rapport comes first.",
    "Ask the mother to describe her symptoms in detail":
      "==Asking the mother for details== is useful but makes the teenager feel talked about. Speaking with her alone comes first.",
    "Refer her directly to a psychiatrist":
      "==Direct psychiatric referral== skips the assessment needed to know what is wrong.",
    "Start an SSRI for probable depression":
      "==Starting an SSRI== before a diagnosis is premature. Adolescents often open up when seen alone with confidentiality explained.",
  },
  'ic_psych-211c114bfe': {
    "Oppositional defiant disorder":
      "==Oppositional defiant disorder== is a pattern of defiance for at least 6 months. Bruises of different ages suggest abuse.",
    "Attention deficit hyperactivity disorder":
      "==ADHD== starts before 12 and is present in several settings for a long time, not 2 months.",
    "Autism spectrum disorder":
      "==Autism spectrum disorder== shows from early childhood with social and repetitive behavior signs.",
    "Normal response to family stress":
      "==Normal response to stress== does not explain bruises of different ages, which signal repeated injury.",
  },
  'ic_psych-35df2e595b': {
    "Diagnose encopresis and start a behavioral program now":
      "==Diagnosing encopresis now== is premature. DSM-5 requires a developmental age of at least 4 before soiling counts as a disorder.",
    "Start a daily laxative":
      "==A daily laxative== treats constipation with overflow. His stools are soft and regular.",
    "Order a barium enema":
      "==Barium enema== looks for Hirschsprung disease, which causes constipation and failure to thrive from birth. He is growing normally.",
    "Refer to pediatric psychiatry":
      "==Pediatric psychiatry referral== is unnecessary. Soiling at 3 is still within normal toilet-training range.",
  },
  'ic_psych-f573a5f844': {
    "Start desmopressin every night at bedtime":
      "==Nightly desmopressin== is for enuresis from age 5, usually for short-term use such as sleepovers. She is only 4.",
    "Start a bed-wetting alarm":
      "==A bed-wetting alarm== is the most effective long-term treatment, but only once enuresis can be diagnosed at 5 or older.",
    "Order a renal ultrasound":
      "==Renal ultrasound== is for daytime wetting, infections or abnormal urinalysis. Hers is normal.",
    "Screen for sexual abuse":
      "==Screening for sexual abuse== fits new (secondary) wetting with other warning signs. She has never been dry at night.",
  },
  'ic_psych-1c7a70f0f1': {
    "Use firmer threats with more severe punishments":
      "==Firmer threats== escalate conflict. Threats that are never carried out teach a child to ignore them.",
    "Repeat each instruction until he obeys":
      "==Repeating instructions== rewards the delay with attention. One clear instruction with a consequence works better.",
    "Use physical punishment for defiance":
      "==Physical punishment== increases aggression and defiance and harms the relationship.",
    "Give rewards in advance to secure his cooperation each day":
      "==Rewards in advance== are bribes. Rewards should follow the wanted behavior to reinforce it.",
  },
  'ic_psych-cf4b2e9c84': {
    "Language disorder":
      "==Language disorder== affects spoken vocabulary and grammar. Her problem is decoding written words.",
    "Attention deficit hyperactivity disorder":
      "==ADHD== causes inattention and hyperactivity across subjects. Her difficulty is limited to reading and spelling.",
    "Intellectual disability":
      "==Intellectual disability== lowers ability in all areas. She is bright with grade-level math.",
    "Autism spectrum disorder":
      "==Autism spectrum disorder== causes social communication problems and restricted interests, not isolated reading trouble.",
  },
  'ic_psych-03208175c8': {
    "Autism spectrum disorder":
      "==Autism spectrum disorder== includes poor social interaction and eye contact. He plays well and makes good eye contact.",
    "Specific learning disorder":
      "==Specific learning disorder== affects reading, writing or math once school begins. His problem is spoken language at 4.",
    "Selective mutism":
      "==Selective mutism== is refusing to speak in certain settings despite normal ability. His vocabulary and grammar are limited everywhere.",
    "Childhood-onset fluency disorder":
      "==Fluency disorder== (stuttering) affects speech flow and rhythm, not vocabulary or tense.",
  },
  'ic_psych-e1546f527a': {
    "Disinhibited social engagement disorder":
      "==Disinhibited social engagement disorder== is the opposite: overly friendly with strangers. She withdraws from adults and does not seek comfort.",
    "Autism spectrum disorder":
      "==Autism spectrum disorder== includes restricted interests and language delay. Her language is normal, and the withdrawal follows neglect.",
    "Selective mutism":
      "==Selective mutism== is refusal to speak in certain settings. She does not seek comfort.",
    "Persistent depressive disorder":
      "==Persistent depressive disorder== requires at least a year of low mood. Failure to seek comfort after neglect is reactive attachment disorder.",
  },
  'ic_psych-52ab54508d': {
    "Reactive attachment disorder":
      "==Reactive attachment disorder== is withdrawn behavior with no comfort seeking. He is indiscriminately friendly.",
    "Attention deficit hyperactivity disorder":
      "==ADHD== causes impulsivity in many areas. Overfamiliarity with strangers after institutional care is an attachment disorder.",
    "Autism spectrum disorder":
      "==Autism spectrum disorder== causes social difficulty and little interest in others, not eager affection toward strangers.",
    "Separation anxiety disorder":
      "==Separation anxiety disorder== causes fear when apart from caregivers. He walks off with strangers without checking back.",
  },
  'ic_psych-54e1394d9b': {
    "Low-dose risperidone":
      "==Low-dose risperidone== has no role in attachment disorders. It does not build the missing bond.",
    "An SSRI for her irritability":
      "==An SSRI== does not treat attachment problems. Irritability improves with a stable caregiver.",
    "Placement in a residential treatment unit for children":
      "==A residential unit== removes the stable home that she needs most.",
    "Holding therapy to force closeness":
      "==Holding therapy== forces physical closeness, is harmful and has caused deaths. It is not recommended.",
  },
  'ic_psych-187d1a290b': {
    "Conduct disorder":
      "==Conduct disorder== involves serious rule-breaking such as aggression to people or animals, theft or destruction. He has none.",
    "Disruptive mood dysregulation disorder":
      "==Disruptive mood dysregulation disorder== needs severe temper outbursts with persistent irritability between them.",
    "Intermittent explosive disorder":
      "==Intermittent explosive disorder== involves sudden aggressive outbursts out of proportion to the trigger, not ongoing defiance.",
    "Antisocial personality disorder":
      "==Antisocial personality disorder== cannot be diagnosed before 18.",
  },
  'ic_psych-15bffdf030': {
    "Methylphenidate":
      "==Methylphenidate== treats ADHD. It improves oppositional behavior only when ADHD is also present, and she has no other diagnosis.",
    "Risperidone":
      "==Risperidone== is reserved for severe aggression that persists despite psychosocial treatment. It carries weight gain and metabolic effects.",
    "Fluoxetine":
      "==Fluoxetine== treats depression and anxiety disorders. ODD is a pattern of defiance driven largely by parent-child interactions, not low mood.",
    "Long-term psychodynamic therapy":
      "==Long-term psychodynamic therapy== has little evidence in ODD. Parent management training teaches consistent praise and consequences and works best.",
  },
  'ic_psych-561c72c548': {
    "Oppositional defiant disorder":
      "==Oppositional defiant disorder== is defiance and arguing without aggression, theft or cruelty.",
    "Antisocial personality disorder":
      "==Antisocial personality disorder== needs the patient to be 18 or older. Conduct disorder is the childhood form.",
    "Intermittent explosive disorder":
      "==Intermittent explosive disorder== involves impulsive outbursts, not planned theft and break-ins.",
    "Attention deficit hyperactivity disorder":
      "==ADHD== causes impulsivity and inattention, not deliberate cruelty and theft.",
  },
  'ic_psych-8a200cdcef': {
    "Provisional tic disorder":
      "==Provisional tic disorder== lasts less than 1 year. His motor tics have lasted 18 months, with vocal tics for a year.",
    "Persistent motor tic disorder":
      "==Persistent motor tic disorder== has motor or vocal tics, never both, for over a year. He has both blinking and throat clearing.",
    "Sydenham chorea":
      "==Sydenham chorea== follows group A strep with flowing, random movements that cannot be suppressed. Tics are stereotyped and briefly suppressible with a premonitory urge.",
    "Obsessive-compulsive disorder":
      "==OCD== has compulsions driven by an obsessional thought, such as fear of contamination. His movements relieve a physical urge, not a thought.",
  },
  'ic_psych-05a2b15902': {
    "Schizophrenia":
      "==Schizophrenia== is not linked to Tourette syndrome. Tics are not psychotic symptoms.",
    "Borderline personality disorder":
      "==Borderline personality disorder== is not a recognized Tourette comorbidity, and personality disorders are not diagnosed in children.",
    "Anorexia nervosa":
      "==Anorexia nervosa== is not associated with Tourette syndrome. It shares some obsessive traits but not the basal ganglia link.",
    "Panic disorder":
      "==Panic disorder== can occur but is much less common. OCD shares basal ganglia circuits with tics and occurs in up to half of patients.",
  },
  'ic_psych-e9ef09ea5b': {
    "Haloperidol":
      "==Haloperidol== suppresses tics but causes sedation, weight gain and movement side effects. Mild tics that do not bother her do not justify that.",
    "Tetrabenazine":
      "==Tetrabenazine== depletes dopamine and can cause depression and parkinsonism. It is for severe, impairing tics.",
    "Guanfacine":
      "==Guanfacine== is first-line when tics cause impairment, especially with ADHD. Hers cause no distress or impairment.",
    "Referral for deep brain stimulation":
      "==Deep brain stimulation== is reserved for severe, refractory Tourette in adults. Mild tics in a child are managed with education.",
  },
  'ic_psych-ecc7455fdb': {
    "Tics usually worsen steadily through adulthood":
      "==Steady worsening through adulthood== is wrong. Tics usually peak around age 10-12 and most improve markedly by late adolescence.",
    "Most patients develop schizophrenia":
      "==Developing schizophrenia== is not part of Tourette syndrome. The common comorbidities are ADHD and OCD.",
    "Tics resolve completely within 6 months in most children":
      "==Resolution within 6 months== describes provisional tic disorder. Tourette by definition lasts more than a year.",
    "Tics rarely respond to any treatment":
      "==Rarely treatable== is wrong. Behavioral therapy (CBIT), alpha-2 agonists and antipsychotics all reduce tics.",
  },
  'ic_psych-a4ebc29535': {
    "Symptoms present before age 12":
      "==Onset before age 12== is met. He is 8, and symptoms started in early school years.",
    "Symptoms lasting at least 6 months":
      "==Six months of symptoms== is not what is missing. The teacher describes an ongoing pattern; the problem is that it appears in only one setting.",
    "At least 6 symptoms in one domain":
      "==Six symptoms in one domain== can be met from the teacher's report of restlessness, interrupting and unfinished work.",
    "Functional impairment at school":
      "==Impairment at school== is clearly present. ADHD needs symptoms in two or more settings, and he behaves well at home and with grandparents.",
  },
  'ic_psych-bd781ba3b8': {
    "Methylphenidate":
      "==Methylphenidate== is used in preschool children only if parent training fails and symptoms remain severe. It is second line under age 6.",
    "Atomoxetine":
      "==Atomoxetine== is not approved for children under 6, and has little evidence in this age group.",
    "Clonidine":
      "==Clonidine== is an adjunct for older children with sleep problems or tics. It is not first-line for preschool ADHD.",
    "Mixed amphetamine salts":
      "==Amphetamine salts== are stimulants with more side effects in young children. Behavioral parent training is first line under 6.",
  },
  'ic_psych-78dcafd6cd': {
    "Stop methylphenidate and switch to atomoxetine":
      "==Switching to atomoxetine== gives up a drug that is working well. Insomnia and poor appetite usually improve with dose timing.",
    "Add melatonin and cyproheptadine":
      "==Melatonin and cyproheptadine== add two drugs before the simple fix of giving the stimulant earlier and feeding her before it starts.",
    "Stop treatment over the summer only":
      "==A summer-only holiday== can help growth, but it does nothing for insomnia and poor appetite during the school term.",
    "Switch to an amphetamine salt":
      "==An amphetamine salt== has the same stimulant side effects, often stronger. Change timing before changing drugs.",
  },
  'ic_psych-0020713716': {
    "Methylphenidate":
      "==Methylphenidate== is a Schedule II stimulant with street value. With a brother already selling stimulants, diversion risk is high.",
    "Mixed amphetamine salts":
      "==Mixed amphetamine salts== are Schedule II stimulants with high misuse and diversion potential.",
    "Lisdexamfetamine":
      "==Lisdexamfetamine== is a prodrug that is harder to misuse, but it is still a controlled stimulant that can be diverted.",
    "Modafinil":
      "==Modafinil== is not approved for ADHD. Atomoxetine is a norepinephrine reuptake inhibitor with no misuse potential.",
  },
  'ic_psych-cdcadcbb02': {
    "Weight gain and hyperglycemia":
      "==Weight gain and hyperglycemia== are effects of atypical antipsychotics. Guanfacine is weight neutral.",
    "Hypertension and tachycardia":
      "==Hypertension and tachycardia== are stimulant effects. Guanfacine is an alpha-2 agonist that lowers blood pressure and heart rate.",
    "Hepatotoxicity":
      "==Hepatotoxicity== is a rare warning for atomoxetine, not guanfacine.",
    "Agranulocytosis":
      "==Agranulocytosis== is a risk with clozapine and carbamazepine. Guanfacine causes sleepiness, low blood pressure and rebound hypertension if stopped suddenly.",
  },
  'ic_psych-16b03ce73e': {
    "Language disorder":
      "==Language disorder== limits vocabulary and grammar, but social interest, pointing and eye contact are normal. He also has repetitive play and rigidity.",
    "Reactive attachment disorder":
      "==Reactive attachment disorder== follows severe neglect and causes withdrawal from caregivers. It does not cause lining up toys or insistence on routine.",
    "Selective mutism":
      "==Selective mutism== is not speaking in certain settings despite normal language at home. It does not cause repetitive behavior.",
    "Childhood disintegrative disorder":
      "==Childhood disintegrative disorder== was regression after 2 years of normal development. It is now part of autism, and he never had normal skills to lose.",
  },
  'ic_psych-dba0014f67': {
    "Electroencephalography":
      "==EEG== is only needed if seizures or regression are suspected. It is not routine in autism.",
    "MRI of the brain":
      "==Brain MRI== is not routine unless there are focal neurologic signs or an abnormal head size.",
    "Serum lead level":
      "==Serum lead level== is checked if she has pica or exposure risk, but it is not the core test.",
    "Thyroid function tests":
      "==Thyroid function tests== are not part of routine autism screening. Hearing loss can mimic poor speech and eye contact, so it must be excluded.",
  },
  'ic_psych-400d96bebc': {
    "Refer for evaluation for autism spectrum disorder":
      "==Autism evaluation== is for social or communication delays and repetitive behavior. She meets all her milestones.",
    "Diagnose avoidant restrictive food intake disorder":
      "==ARFID== needs weight loss, nutritional deficiency or impairment. She is growing normally.",
    "Start a daily multivitamin and iron":
      "==A multivitamin and iron== are not needed when growth is normal and a varied diet is offered over time.",
    "Refer to a feeding therapist":
      "==Feeding therapy referral== is for children who are failing to grow or choking. Picky eating is normal at 3.",
  },
  'ic_psych-3221c3e23f': {
    "Disruptive mood dysregulation disorder":
      "==DMDD== has persistent irritability between outbursts. His mood is normal in between, and DMDD starts before 10.",
    "Bipolar I disorder":
      "==Bipolar I disorder== needs a manic episode of a week or more. His outbursts last minutes.",
    "Conduct disorder":
      "==Conduct disorder== involves deliberate rule-breaking, theft or cruelty. His outbursts are impulsive, with regret afterward.",
    "Borderline personality disorder":
      "==Borderline personality disorder== involves unstable relationships, self-image and self-harm. Brief outbursts with normal mood in between point to IED.",
  },
  'ic_psych-49d86464a8': {
    "Intermittent explosive disorder":
      "==Intermittent explosive disorder== has normal mood between outbursts. He is irritable most of the day.",
    "Attention deficit hyperactivity disorder":
      "==ADHD== causes inattention and hyperactivity, not persistent irritable mood with severe outbursts.",
    "Oppositional defiant disorder":
      "==ODD== causes defiance and arguing but not the severe outbursts with chronic irritability of DMDD. DMDD takes precedence when both fit.",
    "Persistent depressive disorder":
      "==Persistent depressive disorder== involves low mood for a year, not frequent severe temper outbursts.",
  },
  'ic_psych-b157ed6bbc': {
    "Start estrogen therapy now":
      "==Estrogen now== is premature. Hormones follow a thorough assessment over time with consent and specialist input.",
    "Reassure the family it is a passing phase":
      "==Calling it a phase== dismisses distress that has lasted over a year and raises the risk of self-harm.",
    "Advise the family to discourage her gender identity":
      "==Discouraging her gender identity== harms mental health and is not recommended.",
    "Refer for gender-affirming surgery":
      "==Gender-affirming surgery== is not offered to young adolescents. Safety assessment and support come first.",
  },
  'ic_psych-0bdab27f55': {
    "Gender dysphoria":
      "==Gender dysphoria== needs distress or a strong desire to be another gender. He is happy and identifies as a boy.",
    "Transvestic disorder":
      "==Transvestic disorder== is cross-dressing with sexual arousal and distress in adults. It does not apply to a child's play.",
    "Body dysmorphic disorder":
      "==Body dysmorphic disorder== is preoccupation with a perceived defect in appearance.",
    "An early sign of a developing personality disorder":
      "==Early personality disorder== is wrong. Play preferences in a happy, well-functioning child are not a disorder.",
  },
  'ic_psych-8145db94d5': {
    "Advanced sleep phase syndrome":
      "==Advanced sleep phase syndrome== is early sleep and early waking, typical in older adults. She sleeps late and wakes late.",
    "Primary insomnia":
      "==Primary insomnia== persists on any schedule. She sleeps well when allowed to keep her own hours.",
    "Narcolepsy":
      "==Narcolepsy== causes daytime sleepiness despite adequate sleep, with cataplexy.",
    "Major depressive disorder":
      "==Major depressive disorder== causes low mood and early waking, not a shifted but normal sleep period.",
  },
  'ic_psych-8b704b6f99': {
    "Bright light therapy in the early morning":
      "==Morning light== advances the body clock further. He already sleeps and wakes too early, so it would make things worse.",
    "Zolpidem at 3 am":
      "==Zolpidem at 3 am== risks falls, confusion and next-day sedation in an older man. It does not move his sleep period later.",
    "Melatonin in the early evening":
      "==Early-evening melatonin== advances the clock, which is the treatment for delayed sleep phase. He has an advanced phase.",
    "Sertraline in the morning":
      "==Sertraline== treats depression. Early waking here comes from a shifted clock, and his mood is normal.",
  },
  'ic_psych-79e97d1ebc': {
    "Zolpidem at bedtime":
      "==Zolpidem== is a short-term option only after sleep hygiene fails. It risks dependence and next-day impairment.",
    "Trazodone at bedtime":
      "==Trazodone== is used off-label for insomnia, but screen time, nicotine and naps are driving his problem and must change first.",
    "Polysomnography":
      "==Polysomnography== is for suspected sleep apnea, movement disorders or parasomnias. His insomnia has an obvious behavioral cause.",
    "Melatonin at bedtime":
      "==Melatonin== helps circadian rhythm disorders. It will not offset a laptop in bed, a cigarette at lights out and daily naps.",
  },
  'ic_psych-3c0da1123e': {
    "Polysomnography":
      "==Polysomnography== is not needed. Lighter, shorter, earlier sleep with more night waking is normal aging.",
    "Low-dose trazodone at bedtime":
      "==Low-dose trazodone== adds orthostatic hypotension, falls and sedation for sleep changes that need no treatment.",
    "Screening for major depression":
      "==Depression screening== matters when mood, interest or function change. Hers are all unaffected.",
    "Morning bright light therapy":
      "==Morning bright light== advances the body clock and would make her sleepy even earlier in the evening.",
  },
  'ic_psych-b43cbe7dca': {
    "Increased REM latency and decreased REM sleep":
      "==Increased REM latency== is the opposite. Depression shortens the time to first REM and increases REM density.",
    "Increased slow-wave sleep":
      "==Increased slow-wave sleep== is wrong. Depression reduces deep N3 sleep, which helps explain unrefreshing sleep.",
    "Absence of REM atonia":
      "==Loss of REM atonia== is REM sleep behavior disorder, linked to Parkinson disease and Lewy body dementia.",
    "Repeated apneas with oxygen desaturation":
      "==Repeated apneas with desaturation== define obstructive sleep apnea, which can mimic depression but is a separate diagnosis.",
  },
  'ic_psych-1f9da1775d': {
    "Stage N1":
      "==Stage N1== is the light transition into sleep, where hypnic jerks occur. Vivid, recalled dreams come from REM.",
    "Stage N2":
      "==Stage N2== makes up about half of sleep, with spindles and K complexes. It does not produce detailed nightmares.",
    "Stage N3":
      "==Stage N3== is deep slow-wave sleep early in the night, where night terrors and sleepwalking occur without recall.",
    "Sleep-wake transition":
      "==The sleep-wake transition== produces sleep paralysis and hypnagogic hallucinations. Nightmares cluster late in the night when REM periods are longest.",
  },
  'ic_psych-2c17418b81': {
    "Alzheimer disease":
      "==Alzheimer disease== is a tauopathy and amyloid disease. It is not strongly linked to REM sleep behavior disorder.",
    "Huntington disease":
      "==Huntington disease== is an autosomal dominant CAG repeat disorder with chorea. RBD does not predict it.",
    "Multiple sclerosis":
      "==Multiple sclerosis== can rarely cause RBD from brainstem plaques, but it is not what RBD predicts.",
    "Schizophrenia":
      "==Schizophrenia== is not linked to RBD. Most people with idiopathic RBD develop a synucleinopathy, such as Parkinson disease or Lewy body dementia.",
  },
  'ic_psych-aa1cce41d8': {
    "Sertraline":
      "==Sertraline== and other SSRIs can trigger or worsen REM sleep behavior disorder by reducing REM atonia.",
    "Haloperidol":
      "==Haloperidol== has no role in RBD and worsens parkinsonism, which many of these patients will develop.",
    "Modafinil":
      "==Modafinil== promotes daytime wakefulness. It does not suppress dream enactment at night.",
    "Diphenhydramine":
      "==Diphenhydramine== sedates and is anticholinergic, causing confusion in older adults. Clonazepam or melatonin reduce dream enactment.",
  },
  'ic_psych-a0d2faa449': {
    "Degeneration of the suprachiasmatic nucleus":
      "==Suprachiasmatic nucleus degeneration== disrupts circadian timing. It does not cause cataplexy.",
    "Excess melatonin release from the pineal gland":
      "==Excess melatonin== does not cause narcolepsy.",
    "Upper airway collapse during sleep":
      "==Upper airway collapse== is sleep apnea, with snoring and poor sleep. It does not cause cataplexy.",
    "Loss of dopaminergic neurons in the substantia nigra":
      "==Loss of nigral dopamine neurons== causes Parkinson disease. Cataplexy with sleepiness means narcolepsy type 1.",
  },
  'ic_psych-6ed7d5604d': {
    "Sodium oxybate":
      "==Sodium oxybate== treats both cataplexy and sleepiness, but it is a GHB salt with abuse and breathing risks. It is not first line without cataplexy.",
    "Venlafaxine":
      "==Venlafaxine== suppresses REM and treats cataplexy. She has no cataplexy to treat.",
    "Zolpidem":
      "==Zolpidem== is a sleeping pill. It would not keep her awake at work.",
    "Clonazepam":
      "==Clonazepam== treats RBD and is sedating. It would worsen her daytime sleepiness.",
  },
  'ic_psych-e8a0cae1b1': {
    "A long-acting benzodiazepine at night":
      "==A long-acting benzodiazepine== adds sedation and does not suppress REM intrusions such as cataplexy.",
    "A typical antipsychotic such as haloperidol":
      "==Haloperidol== has no role in narcolepsy. Dopamine blockade worsens sleepiness.",
    "A beta blocker":
      "==A beta blocker== does not affect REM sleep or cataplexy.",
    "An antihistamine":
      "==An antihistamine== is sedating and worsens narcolepsy. SNRIs and SSRIs suppress REM, which reduces cataplexy and sleep paralysis.",
  },
  'ic_psych-254073862f': {
    "Take it with breakfast each morning, not at night":
      "==Taking it with breakfast== is wrong. Sodium oxybate is taken at bedtime and again 2-4 hours later, on an empty stomach.",
    "It causes weight gain and diabetes":
      "==Weight gain and diabetes== are antipsychotic effects. Sodium oxybate often causes weight loss and nausea.",
    "It must be stopped before any exam":
      "==Stopping before exams== is not required and would bring back sleepiness and cataplexy.",
    "Regular blood counts are required":
      "==Regular blood counts== are for clozapine or carbamazepine. Oxybate is a CNS depressant; with alcohol or sedatives it can stop breathing.",
  },
  'ic_psych-a0677bb288': {
    "Polysomnography with a multiple sleep latency test":
      "==Polysomnography with MSLT== is for suspected narcolepsy. He has no daytime sleepiness or cataplexy.",
    "Start an SSRI":
      "==An SSRI== suppresses REM and can treat frequent sleep paralysis, but a single episode needs no drug.",
    "MRI of the cervical spine":
      "==Cervical spine MRI== is for persistent weakness or sensory loss. His paralysis lasted a minute on waking.",
    "Electroencephalography":
      "==EEG== looks for seizures, which impair awareness. Isolated sleep paralysis is REM atonia persisting into waking and is benign.",
  },
  'ic_psych-cacc1a7f79': {
    "Nightly low-dose clonazepam":
      "==Nightly clonazepam== is reserved for severe, dangerous or frequent episodes. Night terrors a few times a month are outgrown.",
    "Electroencephalography":
      "==EEG== is for suspected nocturnal seizures, which are frequent and stereotyped. Classic night terrors need no testing.",
    "Polysomnography":
      "==Polysomnography== is not needed for typical night terrors in a young child.",
    "Referral for play therapy":
      "==Play therapy== is not needed. Night terrors arise from deep N3 sleep and are not caused by emotional problems.",
  },
  'ic_psych-d966111bb2': {
    "Major depressive disorder":
      "==Major depressive disorder== needs 5 symptoms for 2 weeks, including low mood or anhedonia. He lacks anhedonia, guilt and suicidal thoughts.",
    "Persistent depressive disorder":
      "==Persistent depressive disorder== needs low mood most days for at least 2 years. His symptoms began 6 weeks ago.",
    "Normal stress response":
      "==A normal stress response== causes sadness without marked impairment. He has stopped job hunting and seeing friends.",
    "Major depressive disorder with anxious distress":
      "==MDD with anxious distress== still requires full major depression criteria, which he does not meet.",
  },
  'ic_psych-f1201b6829': {
    "Adjustment disorder with depressed mood":
      "==Adjustment disorder== requires marked distress or impaired functioning. She is working, sleeping and socializing normally.",
    "Major depressive disorder":
      "==Major depressive disorder== needs 5 symptoms for 2 weeks. She still enjoys time with friends.",
    "Persistent depressive disorder":
      "==Persistent depressive disorder== needs at least 2 years of low mood.",
    "Acute stress disorder":
      "==Acute stress disorder== follows a life-threatening trauma, with intrusions and avoidance. A breakup is not that kind of trauma.",
  },
  'ic_psych-10a20f30fe': {
    "Decreased cortisol":
      "==Decreased cortisol== is backward. Depression overactivates the HPA axis, and cortisol often fails to suppress with dexamethasone.",
    "Increased thyroxine":
      "==Increased thyroxine== causes anxiety and weight loss, but it is not the typical hormonal finding in depression.",
    "Decreased prolactin":
      "==Decreased prolactin== is not a feature of depression.",
    "Increased melatonin":
      "==Increased melatonin== is not a consistent finding. Hypercortisolism is the classic endocrine change.",
  },
  'ic_psych-c8892996cf': {
    "Oppositional defiant disorder":
      "==ODD== involves defiance for at least 6 months. His change is recent and comes with loss of interest and hypersomnia.",
    "Conduct disorder":
      "==Conduct disorder== involves aggression, theft or cruelty, not irritability with withdrawal from activities.",
    "Attention deficit hyperactivity disorder":
      "==ADHD== starts before 12 and is lifelong, not a new change at 14.",
    "Normal adolescent behavior":
      "==Normal adolescent behavior== does not include dropping hobbies, sleeping 12 hours and falling grades. Teen depression often shows as irritability.",
  },
  'ic_psych-ee0977c24f': {
    "Order an MRI of the brain":
      "==Brain MRI== is not needed with a normal exam and vague symptoms. It risks incidental findings.",
    "Refer to a rheumatologist":
      "==Rheumatology referral== is for joint swelling or abnormal inflammatory tests. Hers are normal.",
    "Start a trial of daily tramadol":
      "==Daily tramadol== risks dependence and serotonin syndrome and treats nothing specific.",
    "Reassure and arrange follow-up in a year":
      "==Follow-up in a year== ignores frequent visits for vague complaints, a common way depression and anxiety present.",
  },
  'ic_psych-c4fd5f69f9': {
    "Start sertraline":
      "==Sertraline== treats depression, but obesity, loud snoring and night waking point to obstructive sleep apnea, which mimics it.",
    "Start bupropion":
      "==Bupropion== treats depression and smoking. It would leave untreated apnea driving his fatigue and low mood.",
    "Refer for cognitive-behavioral therapy":
      "==CBT referral== helps depression and insomnia. It cannot fix airway collapse during sleep.",
    "Check morning cortisol":
      "==Morning cortisol== screens for adrenal insufficiency. Snoring and obesity are the key clues, not an endocrine cause.",
  },
  'ic_psych-8bf559949f': {
    "Schizophrenia and schizoaffective disorder":
      "==Schizophrenia== usually starts in young adults. Late-onset depression is not linked to it.",
    "Bipolar I disorder":
      "==Bipolar I disorder== usually starts in the 20s. First mania at 70 suggests a medical or neurologic cause.",
    "Parkinson disease and multiple sclerosis":
      "==Parkinson disease and MS== are not strongly linked to late-onset depression. Parkinson can cause depression, not the other way round.",
    "Obsessive-compulsive disorder":
      "==OCD== usually starts in childhood or early adulthood.",
  },
  'ic_psych-37498d279e': {
    "Nortriptyline":
      "==Nortriptyline== is a tricyclic that slows conduction, prolongs the QT and is lethal in overdose. It is avoided after an MI.",
    "Phenelzine":
      "==Phenelzine== is an MAOI with dietary restrictions, hypertensive crisis risk and orthostatic hypotension.",
    "Bupropion":
      "==Bupropion== lowers the seizure threshold and can raise blood pressure. Sertraline has the best safety data after MI.",
    "Lithium":
      "==Lithium== is a mood stabilizer for bipolar disorder. It is not first-line for unipolar depression.",
  },
  'ic_psych-a6d9eb4ce3': {
    "Bright light therapy in the evening":
      "==Evening light== delays the body clock and can worsen seasonal depression. Light therapy is given early in the morning.",
    "Lithium every autumn":
      "==Lithium each autumn== is for bipolar disorder. Her episodes are purely depressive with a seasonal pattern.",
    "Bupropion every spring":
      "==Bupropion each spring== is the wrong timing. It is started in early autumn to prevent episodes, and she remits in spring.",
    "Electroconvulsive therapy":
      "==ECT== is for severe, psychotic or treatment-resistant depression. Seasonal depression responds to an SSRI with light therapy.",
  },
  'ic_psych-4c5cb64db1': {
    "Screen only women with a past psychiatric history":
      "==Screening only with past history== misses many cases. Postpartum depression often occurs in women with no history.",
    "Screen only if she reports low mood":
      "==Screening only if she reports low mood== misses women who hide symptoms or feel ashamed.",
    "Screen only if the baby has health problems":
      "==Screening only if the baby is ill== is wrong. Depression is common regardless of infant health.",
    "Screening is not needed after 4 weeks":
      "==No screening after 4 weeks== is wrong. Postpartum depression can start up to a year after birth.",
  },
  'ic_psych-926a4b46cf': {
    "Major depressive disorder":
      "==Major depressive disorder== requires 2 weeks of 5 symptoms. He has never met full criteria.",
    "Cyclothymic disorder":
      "==Cyclothymic disorder== has both hypomanic and depressive symptoms. He has only low mood.",
    "Adjustment disorder":
      "==Adjustment disorder== follows a stressor and settles within 6 months.",
    "Major depressive disorder, single episode":
      "==MDD, single episode== needs full criteria. Chronic low mood for over 2 years is persistent depressive disorder.",
  },
  'ic_psych-f9ff1492b5': {
    "Bipolar I disorder":
      "==Bipolar I disorder== needs full mania with severe impairment, hospitalization or psychosis. She kept working normally.",
    "Cyclothymic disorder":
      "==Cyclothymic disorder== involves milder symptoms not meeting hypomania or major depression. She had a major depression.",
    "Major depressive disorder":
      "==Major depressive disorder== cannot be diagnosed once a hypomanic episode has occurred.",
    "Borderline personality disorder":
      "==Borderline personality disorder== has mood shifts over hours, not 5-day episodes with less need for sleep.",
  },
  'ic_psych-707d9aeda8': {
    "Bipolar II disorder":
      "==Bipolar II disorder== needs hypomania plus major depression. Grandiose delusions and hospitalization mean full mania, which is bipolar I.",
    "Schizophrenia":
      "==Schizophrenia== needs psychotic symptoms for 6 months without prominent mood episodes. His psychosis came with mania.",
    "Delusional disorder":
      "==Delusional disorder== has fixed delusions without manic symptoms such as no sleep and reckless spending.",
    "Cyclothymic disorder":
      "==Cyclothymic disorder== has mild highs and lows for 2 years that never reach mania. A single manic episode is enough for bipolar I.",
  },
  'ic_psych-c1250a6b11': {
    "Childhood trauma":
      "==Childhood trauma== raises risk and worsens course, but family history is a far stronger predictor.",
    "Heavy cannabis use in early adolescence":
      "==Heavy adolescent cannabis use== is most strongly linked to schizophrenia. It is a weaker risk factor for bipolar disorder.",
    "Low socioeconomic status":
      "==Low socioeconomic status== is linked to schizophrenia. Bipolar disorder is spread across social classes.",
    "Birth in late winter":
      "==Late winter birth== is a weak association with schizophrenia. Bipolar disorder is about 70-80% heritable.",
  },
  'ic_psych-a9e1f0e202': {
    "Talking fast and interrupting others":
      "==Talking fast and interrupting== is seen in both ADHD and mania, so it does not tell them apart.",
    "Difficulty sitting still":
      "==Difficulty sitting still== occurs in both ADHD and mania.",
    "Poor concentration at school":
      "==Poor concentration at school== occurs in both ADHD and mania.",
    "Irritability with siblings":
      "==Irritability with siblings== occurs in both. ADHD has been constant since kindergarten, while mania is a distinct change from baseline.",
  },
  'ic_psych-ecd8312f89': {
    "Sertraline":
      "==Sertraline== can switch bipolar patients into mania and worsen rapid cycling. Antidepressants alone are avoided.",
    "Bupropion":
      "==Bupropion== has a lower switch risk than some antidepressants, but it is still avoided in rapid cycling.",
    "Venlafaxine":
      "==Venlafaxine== has the highest switch risk among common antidepressants.",
    "Haloperidol":
      "==Haloperidol== treats acute mania but does not prevent depression or stabilize rapid cycling long term. Valproate is preferred.",
  },
  'ic_psych-74381f4ab5': {
    "Bipolar II disorder":
      "==Bipolar II disorder== needs at least one full hypomanic episode and one major depressive episode. None of his episodes meet criteria.",
    "Persistent depressive disorder":
      "==Persistent depressive disorder== has low mood only, without periods of elation.",
    "Borderline personality disorder":
      "==Borderline personality disorder== has mood shifts over hours triggered by relationships, with self-harm and unstable identity.",
    "Rapid-cycling bipolar disorder":
      "==Rapid-cycling bipolar disorder== needs 4 full mood episodes in a year. His highs and lows never reach full criteria.",
  },
  'ic_psych-9f13450ced': {
    "Schizoaffective disorder":
      "==Schizoaffective disorder== needs at least 2 weeks of psychosis without mood symptoms. His delusions appear only when depressed.",
    "Schizophrenia":
      "==Schizophrenia== has psychosis that persists apart from mood episodes, with decline in function.",
    "Delusional disorder, somatic type":
      "==Delusional disorder, somatic type== has delusions without major depressive episodes.",
    "Bipolar I disorder with psychotic depression":
      "==Bipolar I with psychotic depression== needs a past manic episode. He has had only depressive episodes.",
  },
  'ic_psych-bc05d68c84': {
    "Major depressive disorder with psychotic features":
      "==MDD with psychotic features== has psychosis only during depressive episodes. Her voices continue for months when mood is normal.",
    "Schizophrenia":
      "==Schizophrenia== has mood episodes for only a small part of the illness. She has recurring major depressions.",
    "Bipolar I disorder":
      "==Bipolar I disorder== needs mania, and psychosis would be confined to mood episodes.",
    "Brief psychotic disorder":
      "==Brief psychotic disorder== lasts less than a month and resolves fully.",
  },
  'ic_psych-f8e40e74e1': {
    "Valproate":
      "==Valproate== is cleared by the liver and is safe in kidney disease. It is avoided in liver disease and pregnancy.",
    "Olanzapine":
      "==Olanzapine== is mainly cleared by the liver, so it is a safe choice for mania with an eGFR of 28.",
    "Quetiapine":
      "==Quetiapine== is hepatically cleared and does not need adjusting for kidney disease.",
    "Lorazepam":
      "==Lorazepam== is safe in kidney disease and calms acute agitation. Lithium is renally cleared and builds up to toxic levels.",
  },
  'ic_psych-548beaa53f': {
    "Lithium":
      "==Lithium== is cleared by the kidneys, and her creatinine is normal. It is the safer mood stabilizer here.",
    "Haloperidol":
      "==Haloperidol== can be used in cirrhosis at lower doses. It does not damage the liver like valproate.",
    "Olanzapine":
      "==Olanzapine== is usable with dose care in liver disease and is not hepatotoxic.",
    "Risperidone":
      "==Risperidone== can be used in cirrhosis with dose adjustment. Valproate can cause liver failure and raise ammonia.",
  },
  'ic_psych-003f0b55e3': {
    "Oral lithium":
      "==Oral lithium== takes 1-2 weeks to control mania, and he is refusing oral medication. It is maintenance, not emergency sedation.",
    "Oral valproate loading":
      "==Oral valproate loading== works faster than lithium but still takes days, and it also needs him to swallow tablets.",
    "Electroconvulsive therapy":
      "==ECT== is reserved for mania that fails drugs, catatonia or pregnancy. It is not used for acute agitation in the ED.",
    "Intravenous phenytoin loading dose":
      "==IV phenytoin== is an antiseizure drug with no role in mania. An IM benzodiazepine, often with an antipsychotic, calms him quickly.",
  },
  'ic_psych-7ba94a2e1e': {
    "Schizophreniform disorder":
      "==Schizophreniform disorder== lasts 1-6 months. Her psychosis resolved in 3 weeks.",
    "Schizophrenia":
      "==Schizophrenia== needs 6 months of illness with functional decline. She is back at work as before.",
    "Delusional disorder":
      "==Delusional disorder== has non-bizarre delusions for at least a month without prominent hallucinations or rapid recovery.",
    "Acute stress disorder":
      "==Acute stress disorder== follows trauma with intrusions, avoidance and dissociation, not delusions and voices.",
  },
  'ic_psych-ff8a0568c1': {
    "Schizophrenia":
      "==Schizophrenia== needs at least 6 months of illness, including prodrome. His symptoms began 3 months ago.",
    "Brief psychotic disorder":
      "==Brief psychotic disorder== lasts less than a month. His symptoms have lasted 3 months.",
    "Schizoaffective disorder":
      "==Schizoaffective disorder== needs major mood episodes alongside psychosis. He has no mood episodes.",
    "Schizotypal personality disorder":
      "==Schizotypal personality disorder== is lifelong odd beliefs and eccentricity without frank hallucinations or disorganized speech.",
  },
  'ic_psych-45abb8c091': {
    "Schizophreniform disorder":
      "==Schizophreniform disorder== lasts under 6 months. His withdrawal 8 months ago counts as prodrome, so the total is over 6 months.",
    "Brief psychotic disorder":
      "==Brief psychotic disorder== lasts less than a month and usually follows a stressor.",
    "Delusional disorder":
      "==Delusional disorder== has delusions without prominent hallucinations or the decline in function he shows.",
    "Schizotypal personality disorder":
      "==Schizotypal personality disorder== has odd beliefs and magical thinking but no frank delusions or hallucinations.",
  },
  'ic_psych-cd4c8eec01': {
    "Viral encephalitis":
      "==Viral encephalitis== causes seizures, focal signs or reduced consciousness. Several cold medicines in 36 hours point to drug toxicity.",
    "Early-onset schizophrenia":
      "==Early-onset schizophrenia== is extremely rare at 6 and does not start suddenly during a cold.",
    "Febrile delirium from the viral infection alone":
      "==Febrile delirium alone== is unlikely at 38.3 C. Antihistamines in cold remedies cause anticholinergic hallucinations and fever.",
    "Bacterial meningitis":
      "==Bacterial meningitis== causes high fever, neck stiffness and a very ill child, not calm hallucinations.",
  },
  'ic_psych-b41613ff4d': {
    "Bipolar I disorder":
      "==Bipolar I disorder== is possible, but new mania and psychosis 5 days after starting prednisone 60 mg, with no history, points to the steroid.",
    "Brief psychotic disorder":
      "==Brief psychotic disorder== is a primary psychosis diagnosed only after medical and drug causes are excluded.",
    "Schizophreniform disorder":
      "==Schizophreniform disorder== needs at least a month of symptoms. Hers began days after starting prednisone.",
    "Hypothyroidism from lupus thyroiditis":
      "==Hypothyroidism== causes slowing, fatigue and low mood. Fast speech and little sleep suggest steroid-induced mania.",
  },
  'ic_psych-4cf3d560cf': {
    "Start low-dose risperidone and review in 4 weeks":
      "==Risperidone first== raises the risk of stroke and death in older adults, especially with dementia. The cause must be found first.",
    "Diagnose late-onset delusional disorder":
      "==Late-onset delusional disorder== is a diagnosis of exclusion. New psychosis at 72 is delirium, dementia, drugs or a brain lesion until proven otherwise.",
    "Refer for psychodynamic psychotherapy":
      "==Psychodynamic psychotherapy== does not treat new delusions and skips the medical workup.",
    "Arrange admission to a psychiatric unit":
      "==Psychiatric admission== is not needed unless he is dangerous. Look for infection, drugs and dementia first.",
  },
  'ic_psych-fe71295108': {
    "Refusing to take his medication":
      "==Refusing medication== is a competent patient's right. It alone does not justify involuntary admission.",
    "Having a diagnosis of schizophrenia":
      "==A diagnosis of schizophrenia== alone is never grounds for detention.",
    "Being homeless":
      "==Homelessness== alone does not justify detention. Many homeless people are well.",
    "Holding fixed false beliefs":
      "==Fixed false beliefs== are not grounds by themselves. Being unable to provide food or shelter because of illness is grave disability.",
  },
  'ic_psych-3baca475b7': {
    "Schizophrenia":
      "==Schizophrenia== needs hallucinations, disorganized speech or negative symptoms with decline. He functions normally apart from one delusion.",
    "Paranoid personality disorder":
      "==Paranoid personality disorder== is lifelong, pervasive suspiciousness without a fixed false belief.",
    "Schizotypal personality disorder":
      "==Schizotypal personality disorder== involves magical thinking, odd speech and eccentric behavior.",
    "Brief psychotic disorder":
      "==Brief psychotic disorder== lasts less than a month. His belief has lasted 6 months.",
  },
  'ic_psych-d70ed158f8': {
    "Grandiose":
      "==Grandiose delusions== are beliefs of special powers, wealth or identity. She believes a celebrity loves her.",
    "Persecutory":
      "==Persecutory delusions== are beliefs of being harmed, followed or plotted against.",
    "Jealous":
      "==Jealous delusions== are beliefs that a partner is unfaithful, without evidence.",
    "Somatic":
      "==Somatic delusions== are false beliefs about the body, such as being infested.",
  },
  'ic_psych-8210a8ef9a': {
    "An SSRI alone":
      "==An SSRI alone== does not treat delusions. It helps only if there is depression alongside.",
    "Lithium":
      "==Lithium== stabilizes mood in bipolar disorder. It has no effect on delusional disorder.",
    "Electroconvulsive therapy":
      "==ECT== is for severe or psychotic depression and catatonia, not delusional disorder.",
    "No treatment unless she becomes violent":
      "==No treatment unless violent== leaves her distressed and at risk of losing her job. Antipsychotics with CBT help.",
  },
  'ic_psych-2a2ab169f9': {
    "Treat only the husband and reassure the wife":
      "==Treating only the husband== ignores that the wife may have her own illness or a shared delusion that needs treatment.",
    "Start antipsychotics for both now":
      "==Antipsychotics for both now== is premature. The wife may improve once separated from her husband.",
    "Admit both partners together":
      "==Admitting them together== reinforces the shared belief. Separating them often helps the secondary partner.",
    "Confront both with evidence against the belief":
      "==Confronting with evidence== strengthens delusions and damages trust.",
  },
  'ic_psych-6c5474c81f': {
    "Yes, I will have your food checked":
      "==Agreeing to check the food== reinforces the delusion by acting as if it is true.",
    "The voices are not real and you are safe here":
      "==Saying the voices are not real== dismisses what he hears as real and damages trust.",
    "Let us not talk about the voices":
      "==Refusing to talk about the voices== shuts him down and makes him feel unheard.",
    "If you take your tablets, the voices will soon go away":
      "==Promising tablets will fix it== skips acknowledging his fear and can sound dismissive. Empathize without confirming the delusion.",
  },
  'ic_psych-36e39bd944': {
    "2%":
      "==2%== is about the risk with a second-degree relative, such as an affected aunt. The general population risk is about 1%.",
    "10%":
      "==10%== is the risk with an affected parent or sibling, or a fraternal twin.",
    "25%":
      "==25%== underestimates identical twin risk and does not match any standard figure.",
    "90%":
      "==90%== overstates it. Identical twin concordance is about 50%, which shows environment matters too.",
  },
  'ic_psych-d87eadad2d': {
    "Birth to a younger father":
      "==A younger father== is wrong. Older paternal age raises risk, probably through new mutations in sperm.",
    "Growing up in a rural farming community":
      "==Rural farming upbringing== is wrong. Growing up in a city raises the risk.",
    "Being the first-born child":
      "==Being first-born== is not a recognized risk factor for schizophrenia.",
    "Breastfeeding in infancy":
      "==Breastfeeding in infancy== is not a risk factor. Birth in late winter or early spring is linked to prenatal viral exposure.",
  },
  'ic_psych-82f5ee8719': {
    "Onset in early adolescence":
      "==Early adolescent onset== predicts worse outcome. Later onset predicts a better course.",
    "Male sex":
      "==Male sex== predicts worse outcome, with earlier onset and more negative symptoms.",
    "Prominent negative symptoms":
      "==Prominent negative symptoms== predict poor outcome. Positive symptoms respond better to treatment.",
    "A long delay before first treatment":
      "==A long delay before treatment== predicts worse outcome. Early treatment improves prognosis.",
  },
  'ic_psych-bf653d58ec': {
    "A second antipsychotic":
      "==A second antipsychotic== adds side effects with little evidence of benefit. Clozapine is tried for true resistance.",
    "Lithium":
      "==Lithium== treats bipolar disorder. It is not used to prevent relapse in schizophrenia.",
    "Psychodynamic psychotherapy":
      "==Psychodynamic psychotherapy== can destabilize patients with psychosis.",
    "A benzodiazepine at night":
      "==A nightly benzodiazepine== does not prevent relapse. Family therapy lowers expressed emotion, a strong relapse trigger.",
  },
  'ic_psych-23ec17c70b': {
    "Avoid asking about suicide so as not to suggest the idea":
      "==Avoiding the subject== is based on a myth. Asking about suicide does not plant the idea and often brings relief.",
    "Admit him to hospital involuntarily":
      "==Involuntary admission== is premature. A passive death wish needs assessment of plan, intent and means first.",
    "Increase his antidepressant dose":
      "==Raising the antidepressant dose== may help later, but it does not assess the immediate danger.",
    "Tell him these thoughts are common and will pass":
      "==Calling the thoughts common== minimizes them. He needs a direct question about method and plan.",
  },
  'ic_psych-b9015ef10e': {
    "Safety plan and an outpatient visit in 1 week":
      "==A safety plan with a visit in a week== is for low or moderate risk. A specific plan, a date, a gun at home and goodbye letters mean imminent risk.",
    "Start sertraline and review in 2 weeks":
      "==Starting sertraline== takes 4-6 weeks to work. His plan is for this weekend.",
    "Ask his brother to look after the rifle":
      "==Asking his brother to hold the rifle== removes one method but leaves a man with intent and a timeline unsupervised.",
    "Refer for outpatient cognitive-behavioral therapy":
      "==Outpatient CBT== is for patients without imminent risk. He needs a safe setting with constant observation now.",
  },
  'ic_psych-e2a771237d': {
    "Admit her to hospital involuntarily":
      "==Involuntary admission== is for imminent danger. She has passive thoughts with no plan or intent, supportive family and accepts follow-up.",
    "Start lithium to reduce suicide risk":
      "==Lithium== reduces suicide in bipolar disorder. It is not an immediate step for unipolar depression with passive ideation.",
    "Ask her to sign a written no-suicide contract today":
      "==A no-suicide contract== has no proven protective value and can give clinicians false reassurance.",
    "Avoid involving her husband":
      "==Leaving her husband out== loses her best support. Removing access to lethal means, such as stored opioids, saves lives.",
  },
  'ic_psych-e41d39f85c': {
    "Being married":
      "==Being married== protects against suicide. Divorced, widowed and single people are at higher risk.",
    "Current pregnancy":
      "==Current pregnancy== is associated with lower suicide risk, though the postpartum period is a risk time.",
    "Regular religious attendance":
      "==Regular religious attendance== protects through community ties and beliefs against suicide.",
    "Living with young children":
      "==Living with young children== protects through a sense of responsibility. A past attempt is the strongest single predictor.",
  },
  'ic_psych-f719e98b65': {
    "Promise confidentiality so that she keeps talking":
      "==Promising confidentiality== is a promise you cannot keep. Safety overrides privacy when a minor is at serious risk.",
    "Tell her she must decide whether her parents are told":
      "==Letting her decide== puts a suicidal teenager in charge of her own safety plan.",
    "Wait until the next visit before deciding":
      "==Waiting until the next visit== ignores active risk. She is already saving pills.",
    "Agree to tell only her school counselor":
      "==Telling only the school counselor== leaves her parents unaware and unable to remove the pills or supervise her.",
  },
  'ic_psych-2aa8a092bd': {
    "Admission must wait until a parent consents":
      "==Waiting for parental consent== delays care in an emergency. Emergency treatment of a minor does not need parental consent.",
    "He must be discharged if his parents cannot be reached":
      "==Discharging him== leaves a suicidal teenager at risk because his parents are unreachable.",
    "A court order is needed before any admission":
      "==A court order== is not needed for urgent admission when a minor agrees and is at risk.",
    "He can be admitted only once he turns 18":
      "==Waiting until 18== is wrong. Minors can be admitted urgently, and parents are informed when reached.",
  },
  'ic_psych-4c8bdceac5': {
    "Avoid all antidepressants until age 25":
      "==Avoiding antidepressants until 25== leaves moderate depression untreated, which carries its own suicide risk.",
    "Use a benzodiazepine instead":
      "==A benzodiazepine== does not treat depression, can disinhibit and risks dependence.",
    "Start at double the usual dose":
      "==Double the dose== increases activation and side effects, which are linked to the early-treatment warning.",
    "Treat with psychotherapy only, never medication":
      "==Psychotherapy only== suits mild depression. Moderate depression often needs medication, with close follow-up for the warning.",
  },
  'ic_psych-41d97f889c': {
    "Female sex":
      "==Female sex== is linked to lower risk. Most homicides by adolescents are committed by males.",
    "Being an only child":
      "==Being an only child== is not a recognized risk factor for violence.",
    "Living in a rural area":
      "==Rural living== is not a major predictor of homicide.",
    "Anxiety disorder":
      "==Anxiety disorder== is not linked to violence. Access to firearms is the strongest modifiable risk factor.",
  },
  'ic_psych-023f7daead': {
    "Daily sertraline":
      "==Daily sertraline== is not first-line for a specific phobia. Exposure therapy works better and lasts longer.",
    "Propranolol before each flight":
      "==Propranolol before flights== blunts the physical symptoms but does not treat the fear itself.",
    "Daily clonazepam":
      "==Daily clonazepam== risks dependence and blocks the learning that exposure gives.",
    "Psychodynamic psychotherapy":
      "==Psychodynamic therapy== has little evidence in specific phobia. Graded exposure is first line.",
  },
  'ic_psych-69f9102133': {
    "Daily sertraline started today":
      "==Daily sertraline== takes 4-6 weeks to reduce anxiety. His flight is in 5 days.",
    "Daily buspirone started today":
      "==Daily buspirone== takes 2-4 weeks to act and does not help acute situational fear.",
    "Quetiapine at bedtime":
      "==Bedtime quetiapine== does not treat phobic fear and causes daytime sedation.",
    "Daily venlafaxine started today":
      "==Daily venlafaxine== also takes weeks to work. A single benzodiazepine dose before boarding helps when CBT is not possible.",
  },
  'ic_psych-3e4f064700': {
    "Daily sertraline":
      "==Daily sertraline== treats generalized social anxiety disorder. Her fear is limited to performing.",
    "Daily venlafaxine":
      "==Daily venlafaxine== is for generalized social anxiety, not anxiety limited to performances.",
    "Buspirone":
      "==Buspirone== takes weeks to work and has no evidence in performance anxiety.",
    "Daily clonazepam":
      "==Daily clonazepam== causes sedation and can impair fine motor control while playing. Propranolol blocks tremor and racing heart.",
  },
  'ic_psych-5c0d21f172': {
    "Propranolol before social events":
      "==Propranolol before events== is for performance-only anxiety. His fear spans eating, speaking and parties.",
    "Alprazolam as needed":
      "==As-needed alprazolam== risks dependence and blocks the learning that exposure needs.",
    "Psychodynamic psychotherapy alone":
      "==Psychodynamic therapy alone== has weaker evidence. An SSRI with CBT has the best results.",
    "Buspirone as needed":
      "==As-needed buspirone== does not work in social anxiety disorder.",
  },
  'ic_psych-d3d74d85af': {
    "Long-term benzodiazepine":
      "==A long-term benzodiazepine== risks dependence for a problem that usually resolves within months.",
    "An SSRI for 12 months":
      "==An SSRI for 12 months== is for major depression or anxiety disorders. Adjustment disorder responds to psychotherapy.",
    "Antipsychotic medication":
      "==Antipsychotic medication== has no role in adjustment disorder.",
    "No treatment, as it is a normal reaction":
      "==No treatment== is wrong. She has marked distress and impairment, which defines adjustment disorder.",
  },
  'ic_psych-b430cb2820': {
    "Panic disorder with agoraphobia":
      "==Panic disorder with agoraphobia== involves sudden attacks and avoidance. She worries constantly about many things.",
    "Somatic symptom disorder":
      "==Somatic symptom disorder== involves excessive concern about physical symptoms. Her neck pain is one of many signs of anxiety.",
    "Illness anxiety disorder":
      "==Illness anxiety disorder== is fear of having a serious illness, not worry across many areas.",
    "Adjustment disorder":
      "==Adjustment disorder== follows a specific stressor within 3 months. She has worried for a year about everything.",
  },
  'ic_psych-cde057d615': {
    "Separation anxiety disorder":
      "==Separation anxiety disorder== is fear of being apart from caregivers. She is fine at sleepovers.",
    "Social anxiety disorder":
      "==Social anxiety disorder== is fear of judgment in social situations. Her worries cover grades, health and lateness.",
    "Obsessive-compulsive disorder":
      "==OCD== has intrusive obsessions with rituals. Redoing homework here reflects perfectionism within broad worry.",
    "Adjustment disorder":
      "==Adjustment disorder== follows a specific stressor within 3 months. Her worry has no single trigger.",
  },
  'ic_psych-ab2fe93374': {
    "Alprazolam three times daily":
      "==Scheduled alprazolam== risks dependence and rebound anxiety. Benzodiazepines are only a short bridge.",
    "Propranolol daily":
      "==Daily propranolol== blunts palpitations but does not prevent panic attacks.",
    "Quetiapine at night":
      "==Quetiapine== is not first-line for panic disorder and causes metabolic effects.",
    "Buspirone as needed":
      "==As-needed buspirone== does not work in panic disorder. SSRI plus CBT is first-line.",
  },
  'ic_psych-710620055b': {
    "Normal saline":
      "==Normal saline== does not provoke panic. It is the control infusion in these studies.",
    "Glucose":
      "==Glucose== does not trigger panic attacks.",
    "Potassium chloride":
      "==Potassium chloride== does not provoke panic attacks in research.",
    "Albumin":
      "==Albumin== has no link to panic. Sodium lactate and CO2 inhalation provoke attacks in panic disorder.",
  },
  'ic_psych-c65c279a90': {
    "Increase the sertraline dose":
      "==A higher sertraline dose== is not needed. Her attacks have stopped, and only the avoidance remains.",
    "Switch to venlafaxine":
      "==Switching to venlafaxine== gives up a drug that has worked.",
    "Add alprazolam before leaving home":
      "==Alprazolam before leaving home== reinforces avoidance and risks dependence.",
    "Add quetiapine":
      "==Adding quetiapine== does not treat agoraphobic avoidance. CBT with exposure targets it directly.",
  },
  'ic_psych-a12e0d4584': {
    "Low-dose sertraline for 4 weeks only":
      "==Low-dose sertraline for 4 weeks== is too low and too short. OCD needs high SSRI doses for 8-12 weeks.",
    "Clomipramine":
      "==Clomipramine== works but is second-line because of anticholinergic side effects and overdose risk.",
    "Risperidone":
      "==Risperidone== is an augmenting agent for OCD that fails an SSRI. It is not first-line.",
    "Lorazepam as needed":
      "==As-needed lorazepam== does not treat OCD and risks dependence.",
  },
  'ic_psych-efdf5f9c51': {
    "Bupropion":
      "==Bupropion== does not treat OCD. It acts on dopamine and norepinephrine, not serotonin.",
    "Lithium":
      "==Lithium== has no proven role in OCD.",
    "Buspirone alone":
      "==Buspirone alone== is not effective in OCD.",
    "Mirtazapine alone":
      "==Mirtazapine alone== has weak evidence in OCD. Clomipramine is a strong serotonin reuptake inhibitor.",
  },
  'ic_psych-f1954bc13b': {
    "Worry that is spread across many everyday problems":
      "==Worry spread across many problems== describes generalized anxiety disorder.",
    "Fear centered on a single object or situation":
      "==Fear centered on one object or situation== describes a specific phobia.",
    "Physical symptoms that peak within minutes":
      "==Physical symptoms peaking within minutes== describe panic attacks.",
    "Belief that the rituals are reasonable and normal":
      "==Believing the rituals are reasonable== describes obsessive-compulsive personality disorder. In OCD, rituals are seen as excessive and unwanted.",
  },
  'ic_psych-ab36b7c74f': {
    "Forced clean-out of the home":
      "==A forced clean-out== causes severe distress, damages trust and the clutter usually returns. It does not change the urge to save.",
    "Risperidone":
      "==Risperidone== has no proven benefit in hoarding disorder.",
    "Lithium":
      "==Lithium== treats bipolar disorder. It has no role in hoarding.",
    "Donepezil":
      "==Donepezil== treats Alzheimer dementia. Her problem is persistent difficulty discarding, which responds to CBT.",
  },
  'ic_psych-5c22df0b9a': {
    "Refer her for rhinoplasty":
      "==Rhinoplasty== rarely helps body dysmorphic disorder. Patients stay dissatisfied and often seek more surgery.",
    "Tell her the flaw is imaginary":
      "==Calling the flaw imaginary== dismisses her distress and damages trust.",
    "Reassure her that her nose looks normal":
      "==Reassurance== does not shift the belief and can feed checking.",
    "Prescribe a short course of an antipsychotic drug now":
      "==An antipsychotic now== is only an add-on for severe or delusional BDD after an SSRI. First-line is an SSRI with CBT.",
  },
  'ic_psych-5a9485cc73': {
    "Start sertraline":
      "==Sertraline== is for PTSD lasting over a month. At 10 days this is acute stress disorder.",
    "Start prazosin at night":
      "==Prazosin== treats PTSD nightmares. It is not first-line this early.",
    "Start alprazolam as needed":
      "==Alprazolam== may worsen recovery and raise PTSD risk after trauma.",
    "Reassure her that symptoms will fade on their own":
      "==Saying it will fade on its own== dismisses her and skips education and follow-up for symptoms that may persist.",
  },
  'ic_psych-0e0c8e35ee': {
    "Alprazolam as needed":
      "==As-needed alprazolam== worsens PTSD outcomes, interferes with trauma processing and risks dependence.",
    "Risperidone":
      "==Risperidone== is only an add-on for severe, refractory PTSD.",
    "Psychodynamic psychotherapy":
      "==Psychodynamic psychotherapy== has weaker evidence than trauma-focused CBT or EMDR.",
    "Lithium":
      "==Lithium== treats bipolar disorder. Trauma-focused CBT is first-line for PTSD, with an SSRI if needed.",
  },
  'ic_psych-1831657772': {
    "Acute stress disorder":
      "==Acute stress disorder== lasts 3 days to 1 month. Her symptoms have lasted 3 months.",
    "Separation anxiety disorder":
      "==Separation anxiety disorder== is fear of being away from caregivers. Her play reenacts the fire.",
    "Oppositional defiant disorder":
      "==ODD== is defiance without trauma-linked nightmares and reenactment.",
    "Normal play":
      "==Normal play== does not include repetitive reenactment with nightmares and irritability after a fire.",
  },
  'ic_psych-7bce8224f4': {
    "High cortisol with low catecholamines":
      "==High cortisol with low catecholamines== is the opposite. High cortisol fits major depression.",
    "Enlarged hippocampal volume":
      "==Enlarged hippocampus== is wrong. PTSD is linked to a smaller hippocampus.",
    "Failure of dexamethasone to suppress cortisol":
      "==Dexamethasone nonsuppression== fits depression. PTSD shows enhanced suppression and low cortisol.",
    "Low thyroid hormone levels":
      "==Low thyroid hormone== is not a typical PTSD finding. PTSD shows high noradrenergic activity.",
  },
  'ic_psych-8e875332e1': {
    "Schizophrenia":
      "==Schizophrenia== has hallucinations and delusions with lost insight. He knows the feeling is not real.",
    "Dissociative identity disorder":
      "==Dissociative identity disorder== involves separate identities and memory gaps.",
    "Panic disorder":
      "==Panic disorder== can include depersonalization during attacks, but here it occurs alone without panic.",
    "Focal impaired-awareness temporal lobe seizures":
      "==Temporal lobe seizures== cause brief episodes with automatisms and reduced awareness. His exam is normal and he stays aware.",
  },
  'ic_psych-eca436a3ab': {
    "Transient global amnesia":
      "==Transient global amnesia== lasts hours and affects new memory formation, not a traumatic event.",
    "Posttraumatic stress disorder":
      "==PTSD== involves intrusive memories of the trauma, not complete loss of memory of it.",
    "Malingering":
      "==Malingering== is faking for gain. There is no gain here.",
    "Korsakoff syndrome":
      "==Korsakoff syndrome== follows alcohol use and thiamine deficiency with confabulation.",
  },
  'ic_psych-9c71be9bb9': {
    "Schizophrenia":
      "==Schizophrenia== has external voices and delusions with decline. Her voices are inside her head, with memory gaps and alternate names.",
    "Borderline personality disorder":
      "==Borderline personality disorder== has unstable mood and relationships. It can include brief dissociation but not separate identities.",
    "Dissociative amnesia":
      "==Dissociative amnesia== is memory loss for events without separate identities.",
    "Bipolar I disorder":
      "==Bipolar I disorder== has mood episodes. It does not explain lost time and being called by other names.",
  },
  'ic_psych-74bf5c2b65': {
    "Borderline personality disorder can be diagnosed from age 12":
      "==Diagnosing borderline from age 12== is wrong. Diagnosis before 18 needs traits for at least a year and great caution.",
    "Personality disorders always begin before age 10":
      "==Always beginning before 10== is wrong. Traits usually emerge in adolescence or early adulthood.",
    "Personality disorders resolve by adulthood":
      "==Resolving by adulthood== is wrong. Personality disorders persist, though some soften with age.",
    "Only antisocial personality can be diagnosed in teens":
      "==Only antisocial in teens== is backward. Antisocial personality cannot be diagnosed before 18.",
  },
  'ic_psych-8936e68bd8': {
    "Delusional disorder":
      "==Delusional disorder== has one fixed false belief held with certainty. His suspicion is a pervasive style, not a single delusion.",
    "Schizophrenia":
      "==Schizophrenia== needs psychosis, with hallucinations, delusions or disorganization.",
    "Schizotypal personality disorder":
      "==Schizotypal personality disorder== has magical thinking, odd speech and eccentric behavior.",
    "Schizoid personality disorder":
      "==Schizoid personality disorder== is detachment and indifference to relationships, not suspicion and grudges.",
  },
  'ic_psych-c7390124b9': {
    "Schizotypal personality disorder":
      "==Schizotypal personality disorder== has odd beliefs and eccentric behavior. His thinking and speech are normal.",
    "Avoidant personality disorder":
      "==Avoidant personality disorder== wants relationships but fears rejection. He has no wish for them.",
    "Paranoid personality disorder":
      "==Paranoid personality disorder== is suspicion and mistrust, not indifference.",
    "Autism spectrum disorder":
      "==Autism spectrum disorder== starts in early childhood with communication problems and restricted interests.",
  },
  'ic_psych-c74d4bd17a': {
    "Schizoid personality disorder":
      "==Schizoid personality disorder== is detachment without magical thinking or eccentric dress.",
    "Schizophrenia":
      "==Schizophrenia== needs delusions or hallucinations, which he has never had.",
    "Paranoid personality disorder":
      "==Paranoid personality disorder== is suspiciousness without magical thinking or odd dress.",
    "Histrionic personality disorder":
      "==Histrionic personality disorder== seeks attention through dramatic display, not magical thinking.",
  },
  'ic_psych-e85826a1a0': {
    "Conduct disorder":
      "==Conduct disorder== is the diagnosis before 18. At 26 the same pattern becomes antisocial personality disorder.",
    "Narcissistic personality disorder":
      "==Narcissistic personality disorder== has grandiosity and need for admiration, not repeated crime and cruelty.",
    "Borderline personality disorder":
      "==Borderline personality disorder== has unstable mood, relationships and self-harm.",
    "Intermittent explosive disorder":
      "==Intermittent explosive disorder== has impulsive outbursts with regret, not planned theft and lack of remorse.",
  },
  'ic_psych-8a23cfaeae': {
    "Lithium":
      "==Lithium== stabilizes mood in bipolar disorder. Borderline mood shifts are reactive and last hours.",
    "Electroconvulsive therapy":
      "==ECT== is for severe depression or catatonia. It does not treat personality disorders.",
    "Long-term benzodiazepines":
      "==Long-term benzodiazepines== worsen impulsivity and risk misuse and overdose in borderline personality.",
    "Interpersonal psychotherapy":
      "==Interpersonal psychotherapy== treats depression. DBT has the best evidence for reducing self-harm in borderline personality.",
  },
  'ic_psych-aa808f8ff2': {
    "Bipolar disorder with rapid cycling":
      "==Rapid cycling== needs 4 full mood episodes in a year, each lasting days. Hers last hours.",
    "Bipolar II disorder":
      "==Bipolar II disorder== needs hypomania lasting at least 4 days. She has never had a sustained high.",
    "Cyclothymic disorder":
      "==Cyclothymic disorder== has mild highs and lows lasting days to weeks over 2 years.",
    "Major depressive disorder":
      "==Major depressive disorder== has sustained low mood for 2 weeks, not shifts within hours after conflicts.",
  },
  'ic_psych-0b90a5015c': {
    "Narcissistic personality disorder":
      "==Narcissistic personality disorder== seeks admiration with grandiosity, not seductive, dramatic behavior.",
    "Borderline personality disorder":
      "==Borderline personality disorder== has unstable relationships, fear of abandonment and self-harm.",
    "Dependent personality disorder":
      "==Dependent personality disorder== needs others to make decisions and fears being alone.",
    "Bipolar II disorder":
      "==Bipolar II disorder== has hypomanic episodes lasting days, not a constant attention-seeking style.",
  },
  'ic_psych-1ade6edfa7': {
    "Histrionic personality disorder":
      "==Histrionic personality disorder== seeks attention through dramatic, seductive behavior, not special treatment.",
    "Antisocial personality disorder":
      "==Antisocial personality disorder== disregards the law and others' rights, with crime and deceit.",
    "Paranoid personality disorder":
      "==Paranoid personality disorder== is suspicion and mistrust, not entitlement.",
    "Obsessive-compulsive personality disorder":
      "==OCPD== is perfectionism and control. He demands the head of department because he feels superior.",
  },
  'ic_psych-1a8ddba496': {
    "Schizoid personality disorder":
      "==Schizoid personality disorder== has no wish for relationships. She wants friends and a partner.",
    "Dependent personality disorder":
      "==Dependent personality disorder== needs others to make decisions and fears being alone.",
    "Social anxiety disorder, performance only":
      "==Performance-only social anxiety== is limited to speaking or performing. Her avoidance is broad, with feelings of inadequacy.",
    "Paranoid personality disorder":
      "==Paranoid personality disorder== is suspicion of others' motives, not fear of rejection.",
  },
  'ic_psych-da558c6f06': {
    "Avoidant personality disorder":
      "==Avoidant personality disorder== avoids relationships from fear of rejection. She clings to relationships.",
    "Borderline personality disorder":
      "==Borderline personality disorder== has unstable relationships, self-harm and identity disturbance.",
    "Histrionic personality disorder":
      "==Histrionic personality disorder== seeks attention, not advice for everyday decisions.",
    "Generalized anxiety disorder":
      "==GAD== is worry about many things, not needing others to decide for her.",
  },
  'ic_psych-271df9f9df': {
    "Obsessive-compulsive disorder":
      "==OCD== has intrusive obsessions that the patient sees as unwanted and excessive. He sees nothing wrong with his perfectionism.",
    "Generalized anxiety disorder":
      "==GAD== is worry across many areas. His problem is rigid control and perfectionism.",
    "Autism spectrum disorder without intellectual impairment":
      "==Autism spectrum disorder== starts in childhood with social communication problems. A preference for order alone does not fit.",
    "Narcissistic personality disorder":
      "==Narcissistic personality== involves grandiosity and need for admiration, not perfectionism and rules.",
  },
  'ic_psych-baf2b7f5c3': {
    "Outpatient family-based therapy":
      "==Outpatient family therapy== is first-line for stable patients. A pulse of 38, low BP and low potassium are admission criteria.",
    "Start olanzapine":
      "==Olanzapine== is only an add-on later for refractory weight loss.",
    "Start fluoxetine":
      "==Fluoxetine== does not help weight gain in underweight anorexia.",
    "Oral potassium and review in one week":
      "==Oral potassium with review in a week== ignores dangerous bradycardia and hypotension.",
  },
  'ic_psych-dbda17743b': {
    "Start levothyroxine":
      "==Levothyroxine== is not needed. Low T3 with normal TSH is sick euthyroid, an adaptation to starvation.",
    "Start liothyronine":
      "==Liothyronine== would raise metabolism and worsen weight loss.",
    "Order a thyroid ultrasound":
      "==Thyroid ultrasound== is not needed. The gland is normal.",
    "Check thyroid peroxidase antibodies first":
      "==TPO antibodies== look for autoimmune thyroid disease. Her pattern is from starvation.",
  },
  'ic_psych-b537de6eaf': {
    "Hypocholesterolemia":
      "==Hypocholesterolemia== is wrong. Cholesterol often rises in anorexia, despite low intake.",
    "Polycythemia":
      "==Polycythemia== is wrong. Starvation suppresses the marrow, causing anemia and low white counts.",
    "Hypertension":
      "==Hypertension== is wrong. Anorexia causes low blood pressure and bradycardia.",
    "Hyperthyroidism":
      "==Hyperthyroidism== is wrong. Anorexia lowers T3. Years of low estrogen with amenorrhea cause bone loss.",
  },
  'ic_psych-fa7796595f': {
    "Fluoxetine":
      "==Fluoxetine== does not promote weight gain while underweight. It may help prevent relapse after weight restoration.",
    "Bupropion":
      "==Bupropion== is contraindicated in eating disorders because of seizure risk.",
    "Lisdexamfetamine":
      "==Lisdexamfetamine== treats binge eating disorder. It suppresses appetite and would worsen weight loss.",
    "Topiramate":
      "==Topiramate== causes weight loss and has no role in anorexia.",
  },
  'ic_psych-97cb66201e': {
    "Anorexia nervosa":
      "==Anorexia nervosa== needs low body weight. Her BMI is 22.",
    "Binge eating disorder":
      "==Binge eating disorder== has no purging. Dental erosion and knuckle calluses mean vomiting.",
    "Sjogren syndrome":
      "==Sjogren syndrome== causes dry eyes and mouth with parotid swelling, not knuckle calluses or alkalosis.",
    "Mumps parotitis":
      "==Mumps parotitis== is painful and acute with fever.",
  },
  'ic_psych-2f4cac073b': {
    "Bupropion":
      "==Bupropion== is contraindicated in bulimia because of seizure risk with electrolyte disturbances.",
    "Olanzapine":
      "==Olanzapine== is used to help weight gain in anorexia. It has no role in bulimia.",
    "Lisdexamfetamine":
      "==Lisdexamfetamine== is approved for binge eating disorder without purging, not bulimia.",
    "Hospital admission for refeeding":
      "==Admission for refeeding== is for dangerously low weight or unstable vitals. Her weight is normal.",
  },
  'ic_psych-ae052d52be': {
    "Olanzapine":
      "==Olanzapine== causes weight gain and is not used for binge eating.",
    "Bupropion-naltrexone":
      "==Bupropion-naltrexone== is a weight-loss drug, not approved for binge eating disorder.",
    "Lithium":
      "==Lithium== has no role in binge eating disorder.",
    "Haloperidol":
      "==Haloperidol== does not treat binge eating and causes movement side effects.",
  },
  'ic_psych-616f168a5b': {
    "Referral to a gastroenterologist":
      "==Gastroenterology referral== adds another specialist and more tests, which reinforces her worry.",
    "Repeat CT of the abdomen":
      "==Repeat CT== adds radiation and reinforces illness focus without changing management.",
    "Tell her the symptoms are all in her imagination":
      "==Calling the symptoms imaginary== is dismissive. Her symptoms are real to her and the relationship breaks down.",
    "See her only when new symptoms appear":
      "==Seeing her only with new symptoms== rewards new complaints. Regular scheduled visits reduce unnecessary care.",
  },
  'ic_psych-0d9efc031c': {
    "As proof that the symptoms are purely psychological in origin":
      "==Proof that it is psychological== feels dismissive and harms trust.",
    "With a referral for a second colonoscopy":
      "==A second colonoscopy== reinforces doubt and illness focus.",
    "By letter, to avoid another visit":
      "==Results by letter== misses the chance to reassure in person and keep the relationship.",
    "With advice to stop seeking medical care":
      "==Advice to stop seeking care== is harsh and unrealistic. Scheduled visits with one doctor are the approach.",
  },
  'ic_psych-dd75165dae': {
    "Admission for observation":
      "==Admission for observation== reinforces illness behavior and adds no benefit.",
    "Diagnostic laparoscopy":
      "==Diagnostic laparoscopy== is invasive with no clear indication and reinforces illness focus.",
    "Daily opioid analgesia":
      "==Daily opioids== risk dependence and do not treat somatic symptom disorder.",
    "A course of an antipsychotic":
      "==An antipsychotic== is not first-line for somatic symptoms. CBT and an SSRI help.",
  },
  'ic_psych-e879687f3f': {
    "Somatic symptom disorder":
      "==Somatic symptom disorder== involves distressing physical symptoms. He has none.",
    "Delusional disorder, somatic type":
      "==Delusional disorder, somatic type== is an unshakable belief. People with health anxiety can admit they may be wrong.",
    "Conversion disorder":
      "==Conversion disorder== has neurologic deficits, such as weakness or seizures, inconsistent with disease.",
    "Factitious disorder":
      "==Factitious disorder== involves faking illness to take on the sick role.",
  },
  'ic_psych-520df28635': {
    "MRI of the brain":
      "==Brain MRI== is normal in psychogenic seizures and in many epilepsies. It cannot confirm the diagnosis.",
    "Serum prolactin level":
      "==Serum prolactin== rises after some generalized seizures, but a normal level cannot rule them out.",
    "Routine 30-minute EEG between episodes":
      "==A routine EEG between episodes== can be normal in both epilepsy and psychogenic seizures.",
    "Lumbar puncture":
      "==Lumbar puncture== looks for infection. Capturing an event on video EEG is the gold standard.",
  },
  'ic_psych-48604d9851': {
    "The diagnosis requires an obvious external gain":
      "==Obvious external gain== points to malingering, which is intentional. Conversion symptoms are not.",
    "The patient is consciously faking the weakness":
      "==Conscious faking== is malingering. In conversion, the symptoms are not under voluntary control.",
    "The diagnosis requires an abnormal MRI":
      "==An abnormal MRI== is not required. Diagnosis rests on positive signs such as the Hoover sign.",
    "It cannot be diagnosed after a recent stressor":
      "==Ruled out after a stressor== is wrong. Conversion often follows a stressor, though one is not required.",
  },
  'ic_psych-9756413090': {
    "No eye movement at all":
      "==No eye movement== suggests a true coma with brainstem damage.",
    "Slow deviation to the right without any correction":
      "==Slow deviation without correction== is the response in a comatose patient with an intact brainstem.",
    "Both eyes deviating to the left":
      "==Deviation to the left== is the wrong direction for cold water in the right ear.",
    "Dysconjugate, disordered eye movements":
      "==Dysconjugate movements== suggest brainstem damage, not a psychogenic cause.",
  },
  'ic_psych-ae0fc28c5c': {
    "Tell him his belief is medically incorrect":
      "==Calling the belief wrong== damages trust and ignores what the symptoms mean to him.",
    "Refer him to a urologist for semen analysis":
      "==Urologist referral== medicalizes a culture-bound syndrome (dhat) and reinforces worry.",
    "Start an antipsychotic for a somatic delusion":
      "==An antipsychotic== treats delusions. This is a shared cultural belief, not psychosis.",
    "Avoid discussing his cultural beliefs":
      "==Avoiding culture== misses the meaning behind his symptoms and harms engagement.",
  },
  'ic_psych-df57d954bd': {
    "Anti-insulin antibodies":
      "==Anti-insulin antibodies== cause autoimmune hypoglycemia, which is rare and has very high insulin.",
    "Repeat pancreatic CT":
      "==Repeat pancreatic CT== was already normal. Insulinoma is less likely in a nurse with access to drugs.",
    "Selective arterial calcium stimulation":
      "==Selective arterial calcium stimulation== localizes an insulinoma. A sulfonylurea screen comes first.",
    "Plasma cortisol level":
      "==Plasma cortisol== checks adrenal insufficiency, which would not raise insulin and C-peptide.",
  },
  'ic_psych-0f98d33dd3': {
    "Confront her with the evidence and discharge her":
      "==Confrontation and discharge== drives the patient to other hospitals and risks more self-harm.",
    "Call the police":
      "==Calling the police== is not appropriate. This is a psychiatric disorder.",
    "Say nothing and continue the work-up":
      "==Saying nothing== allows continued self-harm and unnecessary tests.",
    "Ask security to search her belongings":
      "==A search by security== breaks trust and may be unethical without consent.",
  },
  'ic_psych-bc3e2eda31': {
    "Factitious disorder":
      "==Factitious disorder== seeks the sick role with no external reward. He has a pending lawsuit.",
    "Conversion disorder":
      "==Conversion disorder== is unintentional and consistent, not changing depending on who watches.",
    "Somatic symptom disorder":
      "==Somatic symptom disorder== involves real distress, not faked symptoms for money.",
    "Illness anxiety disorder":
      "==Illness anxiety disorder== is fear of illness with few or no symptoms.",
  },
  'ic_psych-08549d049d': {
    "Start sertraline":
      "==Sertraline== treats depression. She is functioning, enjoys activities and has no self-harm thoughts.",
    "Start an antipsychotic":
      "==An antipsychotic== is wrong. Briefly hearing a dead spouse's voice is common in normal grief.",
    "Refer for urgent psychiatric admission":
      "==Urgent admission== is not needed. Wishing to be with him without intent is normal in grief.",
    "Start a benzodiazepine at night":
      "==A nightly benzodiazepine== can interfere with grieving and risks dependence.",
  },
  'ic_psych-4f75580700': {
    "Reassure him that this is a normal grief reaction":
      "==A normal grief reaction== does not include worthlessness, stopping work and wishing to be dead. These point to major depression on top of grief.",
    "Wait until 12 months after the death":
      "==Waiting 12 months== is wrong. Major depression can be diagnosed during bereavement, and DSM-5 removed the bereavement exclusion.",
    "Refer for grief counseling only":
      "==Grief counseling only== undertreats major depression with passive suicidal thoughts.",
    "Prescribe a short course of zolpidem":
      "==Zolpidem== treats sleep alone. It does not treat depression and can be used in an overdose.",
  },
  'ic_psych-1ebc2bfc3b': {
    "Lithium":
      "==Lithium== treats bipolar disorder. Prolonged grief disorder is not a mood cycling problem.",
    "An antipsychotic":
      "==An antipsychotic== has no role. She has no psychosis, only intense yearning.",
    "A benzodiazepine":
      "==A benzodiazepine== blunts grief and risks dependence without treating it.",
    "No treatment":
      "==No treatment== is wrong. Intense yearning with impairment over 12 months is prolonged grief disorder, which responds to targeted psychotherapy.",
  },
  'ic_psych-f1de1587c2': {
    "Haloperidol":
      "==Haloperidol== can worsen catatonia and raise the risk of neuroleptic malignant syndrome.",
    "Olanzapine":
      "==Olanzapine== is an antipsychotic. Antipsychotics are avoided until catatonia resolves.",
    "Electroconvulsive therapy":
      "==ECT== works well but is used if lorazepam fails or in malignant catatonia.",
    "Lithium":
      "==Lithium== is maintenance therapy for bipolar disorder. It does not treat acute catatonia.",
  },
  'ic_psych-1f07c4264a': {
    "A haloperidol challenge":
      "==A haloperidol challenge== is dangerous in catatonia. Dopamine blockade can worsen it and trigger neuroleptic malignant syndrome.",
    "A dexamethasone suppression test":
      "==A dexamethasone suppression test== probes the HPA axis in Cushing syndrome or depression. It does not diagnose catatonia.",
    "An edrophonium test":
      "==An edrophonium test== was used for myasthenia gravis, which causes fatigable weakness, not posturing and resistance.",
    "A cold caloric test":
      "==A cold caloric test== checks brainstem reflexes in coma or suspected psychogenic unresponsiveness. Rapid improvement after IV lorazepam supports catatonia.",
  },
  'ic_psych-294ba0cf48': {
    "Conduct disorder":
      "==Conduct disorder== involves a broader pattern of rule-breaking before 18. He is 28 with fire-setting only.",
    "Antisocial personality disorder":
      "==Antisocial personality disorder== involves pervasive disregard for others with crime and lying, not just tension relief from fires.",
    "Bipolar I disorder":
      "==Bipolar I disorder== can cause reckless behavior during mania. He has no mood episodes.",
    "Intermittent explosive disorder":
      "==Intermittent explosive disorder== involves aggressive outbursts, not planned fire-setting for pleasure.",
  },
  'ic_psych-aec7486b1b': {
    "Switch to clozapine":
      "==Clozapine== is for treatment resistance after two failed antipsychotics. His problem is forgetting doses, not lack of response.",
    "Add lithium":
      "==Lithium== is not an antipsychotic replacement and adds blood monitoring that also depends on adherence.",
    "Switch to oral olanzapine":
      "==Oral olanzapine== keeps the same adherence problem and adds more weight gain.",
    "Stop antipsychotics and use CBT alone instead":
      "==Stopping antipsychotics for CBT alone== guarantees relapse in schizophrenia. A monthly depot injection removes the need to remember daily pills.",
  },
  'ic_psych-dc5c2fda40': {
    "Haloperidol":
      "==Haloperidol== is a typical antipsychotic with no special benefit in resistant cases.",
    "Aripiprazole":
      "==Aripiprazole== is another trial but not proven for resistance after two failures.",
    "Quetiapine":
      "==Quetiapine== has no advantage in treatment-resistant schizophrenia.",
    "Ziprasidone":
      "==Ziprasidone== is not effective for resistance. Clozapine also lowers suicide risk.",
  },
  'ic_psych-e4b676f359': {
    "Monthly liver function tests":
      "==Monthly liver tests== are not the mandatory monitoring for clozapine. Agranulocytosis is the key risk.",
    "Serum drug levels every week":
      "==Weekly drug levels== can check adherence and toxicity, but blood counts are what the safety program requires.",
    "Monthly echocardiograms for a year":
      "==Monthly echocardiograms== are not required. Early myocarditis is watched with troponin and CRP in the first weeks.",
    "Weekly thyroid function tests":
      "==Weekly thyroid tests== are for lithium. Clozapine needs absolute neutrophil counts weekly for 6 months.",
  },
  'ic_psych-c7f4057d3b': {
    "Neuroleptic malignant syndrome":
      "==NMS== causes rigidity, high fever and very high CK, not chest pain with troponin rise.",
    "Agranulocytosis with sepsis":
      "==Agranulocytosis with sepsis== causes fever and infection but not raised troponin with normal coronaries.",
    "Serotonin syndrome":
      "==Serotonin syndrome== causes clonus, diarrhea and agitation with serotonergic drugs.",
    "Acute pericarditis from a virus":
      "==Viral pericarditis== causes positional pain and diffuse ST elevation. Myocarditis peaks in the first month of clozapine.",
  },
  'ic_psych-cfbf130928': {
    "Propranolol":
      "==Propranolol== treats akathisia, an inner restlessness. It does not relax a twisted neck or upward-fixed eyes.",
    "Dantrolene":
      "==Dantrolene== is a muscle relaxant for NMS or malignant hyperthermia, which come with fever and rigidity, not focal spasm in an alert patient.",
    "Valbenazine":
      "==Valbenazine== treats tardive dyskinesia, which develops after months or years of antipsychotic use.",
    "Bromocriptine":
      "==Bromocriptine== treats NMS. Acute dystonia hours after haloperidol responds quickly to an anticholinergic.",
  },
  'ic_psych-c0d297c203': {
    "A focal motor seizure of the frontal lobe":
      "==A frontal lobe seizure== can cause posturing but would affect awareness and is not linked to drug timing.",
    "Serotonin syndrome":
      "==Serotonin syndrome== causes clonus and hyperthermia, not sustained tongue protrusion.",
    "Neuroleptic malignant syndrome":
      "==NMS== causes fever, rigidity and confusion over days. She is alert an hour after the drug.",
    "Conversion disorder":
      "==Conversion disorder== is a diagnosis of exclusion. Prochlorperazine blocks dopamine and commonly causes acute dystonia.",
  },
  'ic_psych-2a744e300a': {
    "Benztropine":
      "==Benztropine== treats acute dystonia and parkinsonism. It works less well for akathisia than propranolol.",
    "Increase the haloperidol dose":
      "==Raising the haloperidol dose== worsens akathisia. The restlessness is a side effect, not agitation from psychosis.",
    "Valbenazine":
      "==Valbenazine== treats tardive dyskinesia, a late involuntary movement disorder.",
    "Amantadine":
      "==Amantadine== treats drug-induced parkinsonism. Inner restlessness after a dose increase is akathisia, which responds to propranolol.",
  },
  'ic_psych-2e71060e06': {
    "Levodopa":
      "==Levodopa== raises dopamine and can worsen psychosis. It also works poorly against dopamine receptor blockade.",
    "Propranolol":
      "==Propranolol== treats akathisia, not tremor with rigidity and shuffling gait.",
    "Valbenazine":
      "==Valbenazine== treats tardive dyskinesia, which causes involuntary movements, not slowing and rigidity.",
    "Dantrolene":
      "==Dantrolene== treats NMS with fever and very high CK. Drug-induced parkinsonism responds to an anticholinergic.",
  },
  'ic_psych-37b8a16d75': {
    "Add benztropine":
      "==Benztropine== can worsen tardive dyskinesia. Anticholinergics help dystonia and parkinsonism, not TD.",
    "Increase the fluphenazine dose":
      "==A higher fluphenazine dose== may mask TD briefly by blocking more receptors, but it worsens it long term.",
    "Switch to haloperidol decanoate injections":
      "==Haloperidol decanoate== is another high-potency typical with a high TD risk.",
    "Add propranolol":
      "==Propranolol== treats akathisia. Switching to clozapine lowers TD risk, and valbenazine suppresses the movements.",
  },
  'ic_psych-e4d4a29098': {
    "Progressive loss of nigrostriatal dopaminergic neurons":
      "==Loss of nigrostriatal neurons== causes Parkinson disease, with too little dopamine signaling.",
    "Excess serotonin in the basal ganglia":
      "==Excess basal ganglia serotonin== is not the mechanism of TD.",
    "Antibody-mediated damage to the striatum":
      "==Antibody-mediated striatal damage== describes Sydenham chorea after strep infection.",
    "Depletion of acetylcholine in the cortex":
      "==Cortical acetylcholine loss== describes Alzheimer disease. Long-term D2 blockade makes receptors multiply and become supersensitive.",
  },
  'ic_psych-005c36d447': {
    "Haloperidol":
      "==Haloperidol== strongly blocks D2 in the pituitary pathway and raises prolactin.",
    "Fluphenazine":
      "==Fluphenazine== is a high-potency typical that raises prolactin.",
    "Paliperidone":
      "==Paliperidone== is risperidone's active metabolite and raises prolactin as much or more.",
    "Chlorpromazine":
      "==Chlorpromazine== also raises prolactin. Aripiprazole is a partial D2 agonist that lowers prolactin.",
  },
  'ic_psych-d20340a3f9': {
    "Clozapine":
      "==Clozapine== causes the most weight gain and diabetes of all antipsychotics.",
    "Quetiapine":
      "==Quetiapine== causes significant weight gain and metabolic effects.",
    "Risperidone":
      "==Risperidone== causes moderate weight gain, less than olanzapine but still significant.",
    "Chlorpromazine":
      "==Chlorpromazine== is a low-potency typical with weight gain and sedation. Aripiprazole is close to weight neutral.",
  },
  'ic_psych-7f2d2eefca': {
    "Aripiprazole":
      "==Aripiprazole== has little effect on the QT interval and is a safe choice here.",
    "Lurasidone":
      "==Lurasidone== has a low QT risk.",
    "Clozapine":
      "==Clozapine== has moderate QT effects and many other risks, but is not the highest among these.",
    "Risperidone":
      "==Risperidone== has mild QT effects. Ziprasidone prolongs the QT most among second-generation drugs.",
  },
  'ic_psych-9af04db623': {
    "Haloperidol":
      "==Haloperidol== is a high-potency typical with movement side effects, not skin or eye pigmentation.",
    "Fluphenazine":
      "==Fluphenazine== is high potency and does not cause slate-gray pigmentation.",
    "Risperidone":
      "==Risperidone== raises prolactin but does not cause skin pigmentation or cholestatic jaundice.",
    "Aripiprazole":
      "==Aripiprazole== is not linked to pigmentation or jaundice. Chlorpromazine causes blue-gray skin, corneal deposits and cholestasis.",
  },
  'ic_psych-0c42806af6': {
    "Increased risk of hypothyroidism":
      "==Hypothyroidism== is a lithium side effect, not an antipsychotic one.",
    "Faster cognitive improvement":
      "==Faster cognitive improvement== is wrong. Antipsychotics can worsen cognition and do not treat dementia.",
    "Dependence and withdrawal":
      "==Dependence and withdrawal== are concerns with benzodiazepines.",
    "Hair loss":
      "==Hair loss== is a valproate side effect. Antipsychotics raise stroke and death risk in older adults with dementia.",
  },
  'ic_psych-ce418fe3ad': {
    "Stop it once he has been well for 3 months":
      "==Stopping after 3 months well== is too early. Most patients relapse within a year of stopping after a first episode.",
    "Stop it now and restart it only if any symptoms return":
      "==Stopping now and restarting if symptoms return== risks a relapse that may respond less well to treatment.",
    "Switch to a benzodiazepine for maintenance":
      "==A benzodiazepine for maintenance== does not prevent psychotic relapse and risks dependence.",
    "Take it only during periods of stress":
      "==Taking it only under stress== gives no steady protection. Maintenance is continued for at least 1-2 years after a first episode.",
  },
  'ic_psych-da9d2d9518': {
    "Haloperidol":
      "==Haloperidol== is high potency with a low seizure risk, so it is a safer choice in epilepsy.",
    "Aripiprazole":
      "==Aripiprazole== has a low seizure risk and is reasonable in epilepsy.",
    "Risperidone":
      "==Risperidone== has a low seizure risk and is reasonable in epilepsy.",
    "Lurasidone":
      "==Lurasidone== has a low seizure risk. Clozapine lowers the threshold in a dose-dependent way, with the highest risk of all antipsychotics.",
  },
  'ic_psych-c7098af12c': {
    "Serotonin syndrome":
      "==Serotonin syndrome== causes clonus and brisk reflexes, starting within hours. His reflexes are normal with lead-pipe rigidity.",
    "Malignant hyperthermia from anesthesia":
      "==Malignant hyperthermia== occurs during anesthesia with volatile agents or succinylcholine. He has had no anesthesia.",
    "Anticholinergic toxicity":
      "==Anticholinergic toxicity== causes dry, hot skin and urinary retention. He is sweating heavily and rigid.",
    "Heat stroke":
      "==Heat stroke== follows heat exposure and causes dry skin, without rigidity after a new antipsychotic.",
  },
  'ic_psych-e8abf03bf6': {
    "Cyproheptadine":
      "==Cyproheptadine== is a serotonin antagonist for serotonin syndrome. It does not relieve NMS rigidity.",
    "Benztropine":
      "==Benztropine== treats acute dystonia. It reduces sweating and can worsen hyperthermia in NMS.",
    "Physostigmine":
      "==Physostigmine== reverses anticholinergic toxicity, which causes dry skin, not lead-pipe rigidity.",
    "Haloperidol":
      "==Haloperidol== caused the NMS. Restarting it could be fatal. Dantrolene relaxes skeletal muscle and lowers heat production.",
  },
  'ic_psych-9eb39ae188': {
    "Start haloperidol":
      "==Haloperidol== blocks dopamine and would worsen this NMS-like state.",
    "Start cyproheptadine":
      "==Cyproheptadine== treats serotonin syndrome. He has had no serotonergic drugs.",
    "Start benztropine alone":
      "==Benztropine alone== may ease tremor, but it does not replace the missing dopamine driving rigidity and fever.",
    "Start dexamethasone":
      "==Dexamethasone== has no role. Sudden levodopa withdrawal caused parkinsonism-hyperpyrexia syndrome, and restarting it is the treatment.",
  },
  'ic_psych-08fbced89f': {
    "Switch to venlafaxine":
      "==Switching to venlafaxine== is too early. SSRIs take 4-6 weeks to show full effect.",
    "Add aripiprazole":
      "==Adding aripiprazole== is augmentation for partial response after an adequate trial.",
    "Stop sertraline and start psychotherapy":
      "==Stopping sertraline== at 2 weeks gives it no chance to work.",
    "Add lithium":
      "==Adding lithium== is augmentation for resistant depression, not at 2 weeks.",
  },
  'ic_psych-280e698307': {
    "Continue escitalopram for another 8 weeks":
      "==8 more weeks== is not useful. No response after 8 weeks at full dose means the drug has failed.",
    "Add bupropion":
      "==Adding bupropion== is augmentation for partial response. He has had no response at all.",
    "Add lithium":
      "==Adding lithium== is augmentation for partial response or several failures.",
    "Start electroconvulsive therapy":
      "==ECT== is for severe, psychotic or highly resistant depression, not after one failure.",
  },
  'ic_psych-beff7f52a3': {
    "Add mirtazapine":
      "==Mirtazapine== causes weight gain and sedation, which would worsen her fatigue and weight.",
    "Switch to paroxetine":
      "==Paroxetine== causes more weight gain and sedation than other SSRIs.",
    "Stop sertraline":
      "==Stopping sertraline== throws away a partial response and risks relapse.",
    "Add olanzapine":
      "==Olanzapine== augments antidepressants but causes major weight gain. Bupropion is activating and weight neutral.",
  },
  'ic_psych-24acfa061b': {
    "Start an SSRI from a different class":
      "==A different-class SSRI== is not needed. Restarting and tapering the same drug is simpler.",
    "Give oseltamivir":
      "==Oseltamivir== treats influenza. Her flu-like symptoms are from discontinuation.",
    "Start lorazepam":
      "==Lorazepam== does not treat SSRI discontinuation and risks dependence.",
    "Reassure and observe only":
      "==Observation only== leaves her suffering. Paroxetine has a short half-life and a severe withdrawal syndrome.",
  },
  'ic_psych-d91fedb7f3': {
    "24 hours":
      "==24 hours== is far too short. Mixing an SSRI with an MAOI risks serotonin syndrome.",
    "3 days":
      "==3 days== is too short for any SSRI before an MAOI.",
    "1 week":
      "==1 week== is too short for fluoxetine, though close to enough for some other drugs.",
    "2 weeks":
      "==2 weeks== is enough for most SSRIs, but fluoxetine's metabolite norfluoxetine lasts weeks, so 5 weeks are needed.",
  },
  'ic_psych-f4ffb4282b': {
    "Serotonin excess from combined drugs":
      "==Serotonin excess== causes clonus and hyperthermia, not a blood pressure spike after food.",
    "Histamine release from fermented food":
      "==Histamine release== causes flushing and itching, not severe hypertension.",
    "Acute alcohol withdrawal":
      "==Alcohol withdrawal== occurs hours to days after stopping drinking, not after a meal.",
    "Anaphylaxis to food protein":
      "==Anaphylaxis== causes low blood pressure, hives and wheeze.",
  },
  'ic_psych-f3dab2a94b': {
    "Stop it now that she is well":
      "==Stopping now== risks relapse. A first episode needs treatment for 6-12 months after remission.",
    "A further 4 weeks":
      "==4 more weeks== is too short to prevent relapse.",
    "A further 3 years":
      "==3 more years== is for recurrent or severe depression, not a first uncomplicated episode.",
    "For life":
      "==Lifelong treatment== is for three or more episodes or severe, high-risk depression.",
  },
  'ic_psych-03e7fb04c1': {
    "6 months":
      "==6 months== is enough after a first episode, not a third with a suicide attempt.",
    "12 months":
      "==12 months== is too short for recurrent depression with a suicide attempt.",
    "2 years":
      "==2 years== is still a fixed end. Three episodes call for maintenance indefinitely.",
    "Until he has been well for 3 months":
      "==3 months after recovery== is far too short and invites relapse.",
  },
  'ic_psych-ec739b5618': {
    "Bupropion":
      "==Bupropion== suppresses appetite and can worsen insomnia.",
    "Fluoxetine":
      "==Fluoxetine== is activating and can reduce appetite.",
    "Venlafaxine":
      "==Venlafaxine== can reduce appetite and cause insomnia and high blood pressure.",
    "Duloxetine":
      "==Duloxetine== can cause nausea and poor appetite. Mirtazapine stimulates appetite and helps sleep.",
  },
  'ic_psych-2fa32abd8e': {
    "Sertraline":
      "==Sertraline== treats depression but has little effect on neuropathic pain.",
    "Bupropion":
      "==Bupropion== treats depression but not neuropathic pain.",
    "Mirtazapine":
      "==Mirtazapine== treats depression but not neuropathic pain, and causes weight gain in diabetes.",
    "Phenelzine":
      "==Phenelzine== is an MAOI with dietary limits and no pain benefit. Duloxetine is approved for both.",
  },
  'ic_psych-fbe6f39267': {
    "Serum sodium every week":
      "==Weekly sodium== matters with SSRIs in older adults because of SIADH, but it is not the main venlafaxine concern.",
    "Liver function tests":
      "==Liver function tests== are not routine with venlafaxine.",
    "Blood counts":
      "==Blood counts== are for clozapine or carbamazepine.",
    "Thyroid function":
      "==Thyroid function== is monitored with lithium. Venlafaxine raises blood pressure at higher doses.",
  },
  'ic_psych-f503ee64f4': {
    "Stop sertraline and use alprazolam instead":
      "==Switching to alprazolam== risks dependence and loses the long-term benefit of the SSRI.",
    "Double the dose":
      "==Doubling the dose== worsens the early jitteriness.",
    "Switch to bupropion":
      "==Bupropion== does not treat panic disorder and is activating.",
    "Add a stimulant":
      "==Adding a stimulant== worsens anxiety. Panic patients do better starting at a low dose and increasing slowly.",
  },
  'ic_psych-0b7ad1100f': {
    "Neuroleptic malignant syndrome":
      "==NMS== develops over days with lead-pipe rigidity and normal reflexes. She has clonus a day after adding linezolid.",
    "Anticholinergic toxicity":
      "==Anticholinergic toxicity== causes dry skin and reduced bowel sounds. She is sweating with diarrhea.",
    "Sepsis from the ulcer":
      "==Sepsis from the ulcer== can cause fever and tachycardia but not clonus and brisk reflexes.",
    "Malignant hyperthermia":
      "==Malignant hyperthermia== occurs during anesthesia. Linezolid is a weak MAOI that interacts with sertraline.",
  },
  'ic_psych-87d2f31dc6': {
    "Dantrolene":
      "==Dantrolene== treats malignant hyperthermia and NMS, not serotonin syndrome.",
    "Bromocriptine":
      "==Bromocriptine== is a dopamine agonist for NMS and can worsen serotonin syndrome.",
    "Physostigmine":
      "==Physostigmine== reverses anticholinergic toxicity.",
    "Haloperidol":
      "==Haloperidol== impairs heat loss and can worsen hyperthermia. Cyproheptadine blocks 5-HT2A receptors.",
  },
  'ic_psych-50b95c53c0': {
    "Ondansetron blocks dopamine receptors":
      "==Dopamine blockade by ondansetron== is wrong. It blocks 5-HT3 receptors and has been linked to serotonin syndrome with SSRIs.",
    "Tramadol is an MAO inhibitor":
      "==Tramadol as an MAOI== is wrong. It inhibits serotonin and norepinephrine reuptake.",
    "Escitalopram blocks the effect of ondansetron":
      "==Escitalopram blocking ondansetron== is not a real interaction.",
    "Ondansetron causes QT prolongation":
      "==QT prolongation== is a real ondansetron risk, but it causes arrhythmia, not serotonin syndrome.",
  },
  'ic_psych-3b2f851204': {
    "Liver function tests and a full blood count only":
      "==Liver tests and a blood count only== fit valproate or carbamazepine. Lithium affects the kidneys, thyroid and parathyroids.",
    "Lipids, glucose and an EEG":
      "==Lipids, glucose and an EEG== are not lithium baselines. Metabolic monitoring is for antipsychotics.",
    "Prolactin and an echocardiogram":
      "==Prolactin and an echocardiogram== are not needed. An ECG is advised for older patients or heart disease.",
    "HLA-B*1502 typing":
      "==HLA-B*1502 typing== is done before carbamazepine in people of Asian ancestry to prevent Stevens-Johnson syndrome.",
  },
  'ic_psych-6458879c7e': {
    "Stop lithium and start valproate":
      "==Switching to valproate== gives up a drug that has kept him stable for 6 years. Lithium-induced hypothyroidism is easily treated.",
    "Stop lithium and recheck thyroid tests in 3 months":
      "==Stopping lithium and rechecking== risks a manic or depressive relapse while leaving him hypothyroid for months.",
    "Reduce the lithium dose by half":
      "==Halving the lithium dose== risks relapse and may not reverse the hypothyroidism.",
    "Start propylthiouracil":
      "==Propylthiouracil== treats hyperthyroidism, the opposite problem. Levothyroxine corrects the low T4 while lithium continues.",
  },
  'ic_psych-9c99df0e2e': {
    "Central diabetes insipidus":
      "==Central diabetes insipidus== responds to desmopressin. Her kidneys do not respond to it.",
    "Primary polydipsia":
      "==Primary polydipsia== dilutes the blood, giving a low or low-normal sodium. Hers is high.",
    "Hyperglycemia":
      "==Hyperglycemia== causes an osmotic diuresis with glucose in the urine, not a fixed dilute urine.",
    "Hypercalcemia from lithium-induced hyperparathyroidism":
      "==Hypercalcemia== can impair concentration, but long-term lithium directly blocks collecting-duct response to ADH.",
  },
  'ic_psych-50786eaece': {
    "Valproate":
      "==Valproate== causes neural tube defects and lowers IQ. It should be avoided in women planning pregnancy.",
    "Carbamazepine":
      "==Carbamazepine== causes neural tube defects and craniofacial anomalies.",
    "Topiramate":
      "==Topiramate== causes cleft lip and palate and is not a proven mood stabilizer.",
    "Lithium":
      "==Lithium== can be used with care, but it carries an Ebstein anomaly risk and level changes in pregnancy.",
  },
  'ic_psych-e67cd40440': {
    "Stop lithium immediately and for the rest of the pregnancy":
      "==Stopping lithium== risks severe relapse, which harms both mother and baby.",
    "Switch to valproate":
      "==Switching to valproate== exposes the fetus to the most teratogenic mood stabilizer.",
    "Recommend termination":
      "==Recommending termination== is not indicated. She wants the pregnancy, and the risks can be managed.",
    "Stop all mood stabilizers until delivery":
      "==Stopping all mood stabilizers== risks relapse, especially after delivery.",
  },
  'ic_psych-9ef991b13c': {
    "Continue the drug and give an oral antihistamine":
      "==Continuing with an antihistamine== risks progression to Stevens-Johnson syndrome.",
    "Halve the dose and recheck in a week":
      "==Halving the dose== still risks SJS. Any rash on lamotrigine means stopping it.",
    "Add a topical steroid and continue":
      "==A topical steroid while continuing== masks the rash and allows serious reactions to develop.",
    "Switch to carbamazepine":
      "==Switching to carbamazepine== also carries a risk of SJS.",
  },
  'ic_psych-5847f4cd3e': {
    "Sertraline plus olanzapine":
      "==Sertraline plus olanzapine== works for psychotic depression, but it takes weeks. She is not eating or drinking.",
    "Mirtazapine":
      "==Mirtazapine== takes weeks and does not treat psychosis.",
    "Lithium":
      "==Lithium== is too slow and not a first-line treatment for psychotic depression.",
    "Interpersonal psychotherapy":
      "==Interpersonal therapy== cannot work in a patient who is refusing food with nihilistic delusions.",
  },
  'ic_psych-4a4a533109': {
    "Permanent loss of new learning":
      "==Permanent loss of new learning== is not typical. Memory problems with ECT usually recover within weeks to months.",
    "Status epilepticus":
      "==Status epilepticus== is a rare complication. ECT seizures are brief and controlled.",
    "Tardive dyskinesia":
      "==Tardive dyskinesia== is caused by long-term dopamine blockers, not ECT.",
    "Hypothyroidism":
      "==Hypothyroidism== is a lithium side effect. Temporary memory loss around the course is the most common ECT effect.",
  },
  'ic_psych-c413bbeabe': {
    "Psychodynamic psychotherapy":
      "==Psychodynamic therapy== explores unconscious conflict and past relationships, not current role changes.",
    "Dialectical behavior therapy":
      "==DBT== targets self-harm and emotion regulation in borderline personality.",
    "Motivational interviewing":
      "==Motivational interviewing== builds motivation to change behavior, such as drinking.",
    "Biofeedback":
      "==Biofeedback== teaches control of body functions, such as muscle tension.",
  },
  'ic_psych-5eabef3c06': {
    "Psychodynamic psychotherapy":
      "==Psychodynamic psychotherapy== explores unconscious conflicts and the past, not ambivalence about drinking.",
    "Supportive psychotherapy":
      "==Supportive psychotherapy== helps people cope with crisis or chronic illness. It does not build readiness to change.",
    "Dialectical behavior therapy":
      "==DBT== targets self-harm and emotion regulation, mainly in borderline personality.",
    "Biofeedback":
      "==Biofeedback== teaches control of body functions. Motivational interviewing helps him explore his own reasons for change.",
  },
  'ic_psych-58dace59f3': {
    "Exposure therapy":
      "==Exposure therapy== confronts feared objects or situations to reduce anxiety. It does not use a physiological display.",
    "Interpersonal psychotherapy":
      "==Interpersonal psychotherapy== focuses on relationships and role changes linked to depression.",
    "Motivational interviewing":
      "==Motivational interviewing== resolves ambivalence about changing a behavior such as drinking.",
    "Psychodynamic psychotherapy":
      "==Psychodynamic psychotherapy== explores unconscious conflicts. Watching muscle tension and heart rate to lower them is biofeedback.",
  },
  'ic_psych-b7a0e718fd': {
    "Psychodynamic psychotherapy":
      "==Psychodynamic psychotherapy== explores unconscious conflict and can destabilize patients with chronic psychosis.",
    "Dialectical behavior therapy":
      "==DBT== is for self-harm and emotion regulation in borderline personality.",
    "Exposure and response prevention":
      "==Exposure and response prevention== treats OCD.",
    "Interpersonal psychotherapy":
      "==Interpersonal psychotherapy== treats depression linked to relationships. Supportive therapy helps him cope with the loss and stay stable.",
  },
  'ic_psych-c1bc08ee8b': {
    "Cocaine":
      "==Cocaine== causes agitation, hypertension and dilated pupils, but not rotatory and vertical nystagmus.",
    "Heroin":
      "==Heroin== causes sedation, pinpoint pupils and slow breathing, not violence.",
    "Alprazolam":
      "==Alprazolam== causes sedation and ataxia but not violent agitation with hypertension.",
    "Synthetic cannabis":
      "==Synthetic cannabis== causes agitation and psychosis, but multidirectional nystagmus with violence is classic PCP.",
  },
  'ic_psych-aa4664d78a': {
    "Heroin laced with fentanyl":
      "==Fentanyl-laced heroin== causes sedation, pinpoint pupils and respiratory depression, not hyperthermia and clonus.",
    "Diazepam":
      "==Diazepam== causes sedation without hyperthermia or hyponatremia.",
    "Cannabis":
      "==Cannabis== does not cause hyponatremia, clonus or a temperature of 40 C.",
    "LSD":
      "==LSD== causes hallucinations with dilated pupils but rarely seizures or hyponatremia. MDMA releases serotonin and ADH, and users drink lots of water.",
  },
  'ic_psych-11f2fa99bd': {
    "Alcohol":
      "==Alcohol withdrawal== causes tremor, tachycardia and hypertension, with seizure risk.",
    "Alprazolam":
      "==Alprazolam withdrawal== causes anxiety, tremor and seizures.",
    "Cocaine":
      "==Cocaine withdrawal== causes fatigue, hunger and depression, not diarrhea and tearing.",
    "Cannabis":
      "==Cannabis withdrawal== causes irritability and poor sleep, not these signs.",
  },
  'ic_psych-c3e6780172': {
    "Heroin":
      "==Heroin withdrawal== causes diarrhea, yawning, tearing and dilated pupils, not sleeping 14 hours.",
    "Alcohol":
      "==Alcohol withdrawal== causes tremor, sweating and autonomic overactivity, with seizure risk.",
    "Long-term lorazepam":
      "==Lorazepam withdrawal== causes anxiety, tremor, insomnia and seizures.",
    "Nicotine":
      "==Nicotine withdrawal== causes irritability and craving. Hypersomnia, hunger and deep depression are the stimulant crash.",
  },
  'ic_psych-d302d62b88': {
    "Stop his opioid prescription":
      "==Stopping his opioid== punishes him based on an unconfirmed screening result.",
    "Report him to the police":
      "==Reporting him to police== is inappropriate and breaches confidentiality.",
    "Refer him to an addiction clinic":
      "==Addiction clinic referral== is premature before the result is confirmed.",
    "Repeat the same screening test":
      "==Repeating the same screen== reproduces the same cross-reaction. Dextromethorphan gives false-positive PCP immunoassays; mass spectrometry confirms.",
  },
  'ic_psych-a2c354f922': {
    "Naloxone":
      "==Naloxone== would cause sudden severe withdrawal and seizures in an opioid-exposed newborn.",
    "Phenobarbital alone":
      "==Phenobarbital alone== is second-line or used for polysubstance exposure. It does not treat opioid withdrawal as well.",
    "Lorazepam":
      "==Lorazepam== is not used for neonatal opioid withdrawal.",
    "Clonidine patch":
      "==Clonidine patches== are not used in newborns. Oral clonidine is an adjunct, while oral morphine is first line.",
  },
  'ic_psych-873f59752a': {
    "Bupropion":
      "==Bupropion== helps smoking cessation but is less effective than varenicline.",
    "Nicotine patch alone":
      "==A nicotine patch alone== is less effective than varenicline. Combining patch with short-acting nicotine works about as well.",
    "Nicotine gum alone":
      "==Nicotine gum alone== is less effective than varenicline.",
    "Nortriptyline":
      "==Nortriptyline== is second-line, with anticholinergic side effects and overdose risk.",
  },
  'ic_psych-af375577f3': {
    "Varenicline":
      "==Varenicline== is safe in eating disorders and is the most effective single drug.",
    "Nicotine patch":
      "==A nicotine patch== is safe in eating disorders.",
    "Nicotine gum":
      "==Nicotine gum== is safe in eating disorders.",
    "Nicotine lozenge":
      "==A nicotine lozenge== is safe. Bupropion lowers the seizure threshold, especially with purging and electrolyte loss.",
  },
  'ic_psych-f81a0b88f9': {
    "Delirium tremens":
      "==Delirium tremens== starts 48-96 hours after the last drink with confusion, fever and autonomic instability. He is oriented with near-normal vitals.",
    "Wernicke encephalopathy":
      "==Wernicke encephalopathy== causes confusion, ataxia and eye movement problems, not hallucinations with clear orientation.",
    "Schizophrenia":
      "==Schizophrenia== causes auditory hallucinations and decline, not visual insects 36 hours after stopping alcohol.",
    "Mild alcohol withdrawal":
      "==Mild withdrawal== causes tremor, anxiety and sweating at 6-24 hours, without hallucinations.",
  },
  'ic_psych-869c0fb26b': {
    "Alcoholic hallucinosis":
      "==Alcoholic hallucinosis== has hallucinations with a clear sensorium and normal vitals. He is confused with fever, tachycardia and hypertension.",
    "Neuroleptic malignant syndrome":
      "==NMS== needs an antipsychotic and causes lead-pipe rigidity, not tremor and hallucinations.",
    "Postoperative sepsis":
      "==Postoperative sepsis== can cause fever and confusion, but tremor, hallucinations and hypertension on day 3 point to alcohol withdrawal.",
    "Serotonin syndrome":
      "==Serotonin syndrome== needs serotonergic drugs and causes clonus and diarrhea.",
  },
  'ic_psych-e15bf4200d': {
    "Chlordiazepoxide":
      "==Chlordiazepoxide== is long-acting with active metabolites that build up in cirrhosis, causing oversedation and encephalopathy.",
    "Diazepam":
      "==Diazepam== also has long-acting metabolites that accumulate in liver disease.",
    "Haloperidol":
      "==Haloperidol== lowers the seizure threshold and does not treat withdrawal.",
    "Phenytoin":
      "==Phenytoin== does not prevent alcohol withdrawal seizures. Lorazepam is glucuronidated without active metabolites.",
  },
  'ic_psych-7bd07f783e': {
    "Naltrexone":
      "==Naltrexone== is an opioid antagonist that would block his oxycodone and precipitate withdrawal.",
    "Disulfiram":
      "==Disulfiram== causes a reaction with alcohol but does not reduce craving, and needs high motivation.",
    "Chlordiazepoxide":
      "==Chlordiazepoxide== treats withdrawal, not cravings, and is risky with opioids.",
    "Baclofen":
      "==Baclofen== is off-label with limited evidence.",
  },
  'ic_psych-61116a1b04': {
    "Alanine aminotransferase":
      "==ALT== rises less than AST in alcohol-related liver disease and is not a sensitive marker of drinking.",
    "Alkaline phosphatase":
      "==Alkaline phosphatase== reflects cholestasis or bone disease, not alcohol intake.",
    "Serum albumin and total protein":
      "==Albumin and total protein== fall late with cirrhosis or malnutrition.",
    "Total bilirubin":
      "==Total bilirubin== rises late with significant liver damage. GGT rises early with heavy drinking.",
  },
  'ic_psych-d5bcbe27dc': {
    "Mild alcohol use disorder":
      "==Mild alcohol use disorder== needs 2-3 of 11 criteria within a year. She has no cravings, failed attempts or problems.",
    "Moderate alcohol use disorder":
      "==Moderate alcohol use disorder== needs 4-5 criteria.",
    "Alcohol dependence":
      "==Alcohol dependence== is an older term requiring tolerance and withdrawal.",
    "Severe alcohol use disorder in remission":
      "==Severe AUD in remission== needs past criteria. She has never met any.",
  },
  'ic_psych-b916e390b6': {
    "Naloxone":
      "==Naloxone== reverses opioids. It does not affect alcohol dehydrogenase.",
    "Flumazenil":
      "==Flumazenil== reverses benzodiazepines.",
    "Activated charcoal":
      "==Activated charcoal== does not bind alcohols well and is useless 18 hours after ingestion.",
    "N-acetylcysteine":
      "==N-acetylcysteine== treats acetaminophen overdose. Fomepizole blocks methanol becoming formic acid.",
  },
  'ic_psych-19b661b407': {
    "Formic acid":
      "==Formic acid== is the methanol metabolite that damages the optic nerve and causes blindness.",
    "Acetone":
      "==Acetone== is the isopropyl alcohol metabolite, which causes ketosis without acidosis.",
    "Acetaldehyde":
      "==Acetaldehyde== is the ethanol metabolite that causes flushing and nausea.",
    "Lactic acid":
      "==Lactic acid== adds to the acidosis but does not form crystals. Oxalate binds calcium and deposits in the kidneys.",
  },
  'ic_psych-606690f474': {
    "Methanol":
      "==Methanol== causes an anion gap acidosis and vision loss.",
    "Ethylene glycol":
      "==Ethylene glycol== causes an anion gap acidosis with kidney injury and oxalate crystals.",
    "Ethanol":
      "==Ethanol== causes intoxication but not a strong acetone smell without ketoacidosis.",
    "Propylene glycol":
      "==Propylene glycol== causes lactic acidosis, usually from IV drug carriers.",
  },
  'ic_psych-835bc287a1': {
    "Benzodiazepine overdose alone":
      "==Benzodiazepine overdose alone== rarely causes severe respiratory depression in an otherwise healthy adult.",
    "Opioid overdose":
      "==Opioid overdose== causes pinpoint pupils. Hers are 5 mm and reactive.",
    "Cocaine intoxication":
      "==Cocaine intoxication== causes agitation, fast breathing and dilated pupils.",
    "Anticholinergic toxicity from another drug":
      "==Anticholinergic toxicity== causes agitation, hyperthermia and dry skin, not slow breathing. Alcohol adds to benzodiazepine respiratory depression.",
  },
  'ic_psych-bb09ae74ef': {
    "Orthostatic hypotension caused by the terazosin":
      "==Orthostatic hypotension== from terazosin causes dizziness and falls, not aggression.",
    "Progression of his dementia":
      "==Dementia progression== is gradual, not tied to the hour after each dose.",
    "Benzodiazepine withdrawal":
      "==Benzodiazepine withdrawal== occurs when doses are missed, not shortly after taking one.",
    "Urinary retention":
      "==Urinary retention== can cause agitation, but not repeatedly within an hour of each alprazolam dose.",
  },
  'ic_psych-69f7d1ed38': {
    "Flumazenil":
      "==Flumazenil== can trigger seizures in chronic benzodiazepine users or mixed overdoses.",
    "Thiamine":
      "==Thiamine== should be given in heavy drinkers, but a respiratory rate of 5 needs reversal first.",
    "Activated charcoal":
      "==Activated charcoal== risks aspiration in an unprotected airway.",
    "Warmed IV saline only":
      "==Warmed IV saline only== ignores dangerously slow breathing. Small pupils with apnea suggest opioids even when he smells of alcohol.",
  },
  'ic_psych-a7f6b7b530': {
    "Naloxone caused respiratory depression":
      "==Naloxone causing respiratory depression== is wrong. It is a pure antagonist with no agonist effect.",
    "He developed acute withdrawal":
      "==Acute withdrawal== causes agitation and fast breathing, not slow breathing.",
    "He has a second, sedative overdose":
      "==A second sedative overdose== is possible, but recurrence at 90 minutes fits naloxone wearing off.",
    "Naloxone was given too fast":
      "==Giving naloxone too fast== causes abrupt withdrawal, not later sedation. Naloxone lasts 30-90 minutes; heroin lasts longer.",
  },
  'ic_psych-2e880fc5df': {
    "Naltrexone":
      "==Naltrexone== is an opioid antagonist that would precipitate severe withdrawal while opioids are still in her system.",
    "Naloxone":
      "==Naloxone== reverses overdose. It would worsen her withdrawal.",
    "Lorazepam alone":
      "==Lorazepam alone== does not treat opioid withdrawal or prevent relapse.",
    "Haloperidol":
      "==Haloperidol== has no role in opioid withdrawal. Buprenorphine treats withdrawal and is maintenance therapy.",
  },
  'ic_psych-2b375ee691': {
    "Full agonist effect at the mu receptor":
      "==Full agonist effect== is wrong. Buprenorphine is a partial agonist; methadone is the full agonist.",
    "No risk of precipitating withdrawal":
      "==No risk of precipitated withdrawal== is wrong. Buprenorphine can precipitate withdrawal if started too soon.",
    "It is safe to combine with any benzodiazepine":
      "==Safe with any benzodiazepine== is wrong. The combination still risks respiratory depression.",
    "No need for any monitoring":
      "==No monitoring== is wrong. Urine tests and follow-up are still needed.",
  },
  'ic_psych-c50837ae43': {
    "Methadone":
      "==Methadone== is a full opioid agonist, which she does not want.",
    "Buprenorphine":
      "==Buprenorphine== is a partial opioid agonist, so it is still an opioid.",
    "Naloxone":
      "==Naloxone== is short-acting for overdose reversal, not relapse prevention.",
    "Clonidine":
      "==Clonidine== eases withdrawal symptoms but does not prevent relapse. Naltrexone blocks opioid effects once detox is complete.",
  },
  'ic_psych-66e818d23f': {
    "Prescribe a 3-month supply to save visits":
      "==A 3-month supply== increases the risk of misuse, diversion and overdose.",
    "Allow refills from any pharmacy":
      "==Refills from any pharmacy== make it easier to divert or double-fill prescriptions.",
    "Avoid urine drug testing to build trust":
      "==Avoiding urine drug tests== removes an important safety check.",
    "Promise to replace lost tablets early":
      "==Replacing lost tablets early== rewards misuse. A pain agreement and a PDMP check come first.",
  },
  'ic_psych-4c5031c44b': {
    "A higher oxycodone dose":
      "==A higher oxycodone dose== raises overdose risk, especially with clonazepam.",
    "Flumazenil to keep at home":
      "==Flumazenil at home== can cause seizures and does not reverse opioids.",
    "Methadone instead of oxycodone":
      "==Switching to methadone== adds QT risk and complexity without lowering overdose risk.",
    "Nothing beyond her current drugs":
      "==Nothing extra== ignores her high risk with high-dose opioids plus a benzodiazepine.",
  },
  'ic_psych-f41261b475': {
    "Systemic lupus erythematosus":
      "==Systemic lupus== causes a malar rash that spares the nasolabial folds.",
    "Cocaine use":
      "==Cocaine use== can damage the nasal septum but does not cause a perioral rash.",
    "Perioral dermatitis from steroids":
      "==Steroid-induced perioral dermatitis== typically spares a narrow band next to the lips.",
    "Contact dermatitis from lip balm":
      "==Lip balm dermatitis== is limited to the lips. Huffing paint causes a perioral rash and brief intoxication.",
  },
  'ic_psych-5ccec55638': {
    "Thiamine":
      "==Thiamine deficiency== causes Wernicke encephalopathy and neuropathy, but nitrous oxide does not cause it.",
    "Folate":
      "==Folate deficiency== causes anemia without spinal cord damage.",
    "Vitamin E":
      "==Vitamin E deficiency== causes ataxia over years from fat malabsorption.",
    "Copper":
      "==Copper deficiency== can mimic B12 myelopathy, but nitrous oxide inactivates B12 directly.",
  },
  'ic_psych-e775ae0992': {
    "Graves hyperthyroidism":
      "==Graves hyperthyroidism== develops over weeks with weight loss, heat intolerance, goiter and eye signs. Her symptoms track energy drinks during cramming.",
    "Panic disorder":
      "==Panic disorder== causes discrete attacks peaking in minutes, not constant jitteriness with insomnia.",
    "Cocaine use":
      "==Cocaine use== causes similar signs but she takes no drugs, and energy drinks explain them.",
    "Pheochromocytoma":
      "==Pheochromocytoma== causes episodic headaches, sweating and severe hypertension, and is rare.",
  },
  'ic_psych-a39d683a3d': {
    "Cocaine":
      "==Cocaine== is detected on routine urine screens, and its effects pass within an hour, not a week.",
    "Phencyclidine":
      "==Phencyclidine== shows on standard screens and causes nystagmus.",
    "Cannabis":
      "==Cannabis== shows on standard screens and rarely causes a week of severe psychosis.",
    "Heroin":
      "==Heroin== causes sedation, not agitation, and opioids are detected on screens. Synthetic cathinones are missed by routine panels.",
  },
  'ic_psych-78223c51e9': {
    "Cocaine":
      "==Cocaine== has a short half-life, and its effects last about an hour.",
    "Phencyclidine":
      "==Phencyclidine== causes nystagmus, violence and dissociation.",
    "Nicotine":
      "==Nicotine== does not cause hours of paranoia and agitation.",
    "Ketamine":
      "==Ketamine== is short-acting and causes dissociation. Methamphetamine has a half-life of about 10-12 hours.",
  },
  'ic_psych-7cc53e1db7': {
    "Methamphetamine":
      "==Methamphetamine== lasts many hours. His symptoms settle within an hour.",
    "MDMA":
      "==MDMA== causes euphoria and empathy with hyperthermia and lasts hours.",
    "LSD":
      "==LSD== causes visual hallucinations lasting 8-12 hours.",
    "Cannabis":
      "==Cannabis== causes red eyes and hunger, not dilated pupils with chest tightness and grandiosity.",
  },
  'ic_psych-bc67966337': {
    "IV metoprolol":
      "==IV metoprolol== can leave alpha stimulation unopposed, causing coronary spasm and hypertension.",
    "IV haloperidol":
      "==IV haloperidol== can lower the seizure threshold and impair heat loss.",
    "Alteplase":
      "==Alteplase== is for STEMI when PCI is unavailable. His ECG and troponin are normal.",
    "IV labetalol only":
      "==Labetalol only== is debated and does not treat the agitation that drives the vital signs.",
  },
  'ic_psych-1e44aaafc9': {
    "IV metoprolol":
      "==IV metoprolol== is avoided in acute cocaine toxicity because unopposed alpha stimulation can worsen coronary spasm.",
    "Fibrinolysis with alteplase":
      "==Fibrinolysis== is used only when PCI is unavailable, and it carries higher bleeding risk.",
    "Observe and repeat the ECG in 6 hours":
      "==Observing and repeating the ECG== delays treatment of a persistent STEMI.",
    "IV haloperidol":
      "==IV haloperidol== does not treat myocardial infarction.",
  },
  'ic_psych-21c09fc0e3': {
    "Chronic hypertension":
      "==Chronic hypertension== causes thalamic and basal ganglia bleeds in older patients. He is 26 with no history.",
    "Cerebral amyloid angiopathy":
      "==Cerebral amyloid angiopathy== causes lobar bleeds in older adults.",
    "Ruptured berry aneurysm":
      "==A ruptured berry aneurysm== causes subarachnoid hemorrhage, not a thalamic bleed.",
    "Warfarin therapy":
      "==Warfarin therapy== is not part of his history. Fever, dilated pupils and severe hypertension in a young man suggest cocaine.",
  },
  'ic_psych-6e7910a5aa': {
    "Pulmonary embolism":
      "==Pulmonary embolism== usually gives a clear or near-normal x-ray, not bilateral perihilar opacities.",
    "Pneumococcal pneumonia":
      "==Pneumococcal pneumonia== develops over days with fever and a lobar infiltrate.",
    "Spontaneous pneumothorax":
      "==Spontaneous pneumothorax== shows a lung edge with no markings beyond it.",
    "Aspiration of gastric contents":
      "==Aspiration of gastric contents== affects dependent lobes, usually on the right. Crack lung follows smoking cocaine within hours.",
  },
  'ic_psych-9377eb4b23': {
    "Ondansetron as needed":
      "==Ondansetron== often fails in cannabinoid hyperemesis because the cause is ongoing cannabis exposure.",
    "Metoclopramide before meals":
      "==Metoclopramide== speeds gastric emptying but does not treat the cause.",
    "Cholecystectomy":
      "==Cholecystectomy== treats gallbladder disease, not cannabis-induced vomiting.",
    "A proton pump inhibitor":
      "==A proton pump inhibitor== treats acid disease. Only stopping cannabis cures the syndrome.",
  },
  'ic_psych-5448a82a4d': {
    "Rimonabant":
      "==Rimonabant== blocks cannabinoid receptors and reduces appetite. It was withdrawn for causing depression.",
    "Naltrexone":
      "==Naltrexone== blocks opioid receptors for alcohol and opioid use disorders.",
    "Buprenorphine":
      "==Buprenorphine== treats opioid use disorder.",
    "Varenicline":
      "==Varenicline== helps smoking cessation. Dronabinol is synthetic THC that stimulates appetite.",
  },
  'ic_psych-ed01616ad2': {
    "Activated charcoal":
      "==Activated charcoal== does not bind iron.",
    "Dimercaprol":
      "==Dimercaprol== chelates lead, arsenic and mercury, not iron.",
    "N-acetylcysteine":
      "==N-acetylcysteine== treats acetaminophen overdose.",
    "Calcium disodium edetate":
      "==Calcium disodium EDTA== treats lead poisoning. Deferoxamine binds free iron.",
  },
  'ic_psych-2ce2628047': {
    "IV naloxone":
      "==Naloxone== reverses opioids. It has no effect on beta blockade.",
    "IV flumazenil":
      "==Flumazenil== reverses benzodiazepines.",
    "IV physostigmine":
      "==Physostigmine== reverses anticholinergic toxicity.",
    "IV sodium bicarbonate":
      "==Sodium bicarbonate== treats wide QRS from sodium channel blockers. Glucagon raises cAMP without using beta receptors.",
  },
  'ic_psych-6822f11db1': {
    "It blocks only cardiac beta-1 receptors selectively":
      "==Selective beta-1 blockade== describes metoprolol, not propranolol.",
    "It causes severe hyperglycemia":
      "==Severe hyperglycemia== is wrong. Beta blockers can cause hypoglycemia.",
    "It has a very short half-life":
      "==A short half-life== does not explain seizures.",
    "It is renally excreted unchanged":
      "==Renal excretion== does not explain brain effects. Propranolol is lipid soluble and blocks sodium channels in the brain.",
  },
  'ic_psych-8d747642b2': {
    "Increased lithium absorption from the gut":
      "==Increased gut absorption== is not how thiazides or NSAIDs raise lithium levels.",
    "Liver enzyme inhibition":
      "==Liver enzyme inhibition== is irrelevant. Lithium is not metabolized by the liver.",
    "Lithium redistributing out of cells":
      "==Redistribution out of cells== is not the mechanism.",
    "An intentional overdose":
      "==Intentional overdose== is unlikely with gradual onset after new drugs. Thiazides and NSAIDs reduce renal lithium clearance.",
  },
  'ic_psych-f093f7275d': {
    "Activated charcoal":
      "==Activated charcoal== does not bind lithium.",
    "Sodium bicarbonate":
      "==Sodium bicarbonate== does not speed lithium removal.",
    "Furosemide":
      "==Furosemide== can worsen lithium retention by depleting volume.",
    "Physostigmine":
      "==Physostigmine== reverses anticholinergic toxicity. Seizures, a level over 4 and poor kidney function call for dialysis.",
  },
  'ic_psych-b67f291b25': {
    "Start oral succimer":
      "==Oral succimer now== is premature. Capillary samples can be contaminated and must be confirmed.",
    "Start dimercaprol and EDTA":
      "==Dimercaprol with EDTA== is for levels of 70 or more or encephalopathy.",
    "Order abdominal radiographs":
      "==Abdominal radiographs== look for swallowed paint chips once lead poisoning is confirmed.",
    "Repeat a capillary sample in a year":
      "==Repeating in a year== delays confirmation of a raised level in a child at ongoing risk.",
  },
  'ic_psych-6a19cb39f4': {
    "No drug; repeat in a month":
      "==No drug, repeat in a month== is wrong. A venous level of 45 or more needs chelation.",
    "Dimercaprol plus EDTA":
      "==Dimercaprol plus EDTA== is for levels of 70 or more or lead encephalopathy.",
    "Deferoxamine":
      "==Deferoxamine== treats iron poisoning.",
    "Penicillamine":
      "==Penicillamine== treats Wilson disease and is not first-line for lead.",
  },
  'ic_psych-b7fc006b78': {
    "IV naloxone":
      "==IV naloxone== reverses opioids, not magnesium.",
    "IV sodium bicarbonate":
      "==IV sodium bicarbonate== treats acidosis or sodium channel toxicity.",
    "IV glucagon":
      "==IV glucagon== treats beta-blocker overdose.",
    "IV potassium chloride":
      "==IV potassium chloride== does not reverse magnesium toxicity. Calcium antagonizes magnesium at the neuromuscular junction.",
  },
  'ic_psych-a71024c829': {
    "Raised blood lead level":
      "==A raised blood lead level== points to lead poisoning, which causes anemia, abdominal pain and wrist drop.",
    "Low serum B12":
      "==Low serum B12== causes neuropathy, but not skin pigment changes or Mees lines.",
    "Raised serum mercury":
      "==Raised serum mercury== points to mercury poisoning, with tremor, gingivitis and kidney damage.",
    "Abnormal nerve biopsy":
      "==Nerve biopsy== is invasive and not needed. Furniture restorers handle arsenic-treated wood.",
  },
  'ic_psych-7ac44e55d8': {
    "Barium swallow now":
      "==Barium swallow now== can cause mediastinal inflammation if barium leaks through a perforation.",
    "Gastric lavage":
      "==Gastric lavage== risks re-exposure and perforation.",
    "CT of the neck only":
      "==CT of the neck only== does not assess the esophagus and stomach mucosa.",
    "Repeat radiographs in a week":
      "==Repeat radiographs in a week== miss mucosal injury. Early endoscopy grades the injury.",
  },
  'ic_psych-7fbc85b4ee': {
    "Removing contaminated clothing":
      "==Removing contaminated clothing== is correct decontamination. It stops further skin burns from the alkali.",
    "Rinsing the skin around the mouth":
      "==Rinsing the skin around the mouth== with water is appropriate and limits external burns.",
    "Chest and abdominal radiographs":
      "==Chest and abdominal radiographs== are appropriate to look for perforation or aspiration.",
    "Keeping him nil by mouth":
      "==Nil by mouth== is appropriate until the injury is assessed. Vomiting re-exposes the esophagus to the caustic.",
  },
  'ic_psych-ae2241cf8d': {
    "Achalasia":
      "==Achalasia== is loss of inhibitory neurons in the esophageal wall. Caustic injury does not cause it.",
    "Barrett esophagus":
      "==Barrett esophagus== is metaplasia from chronic acid reflux.",
    "Esophageal varices":
      "==Esophageal varices== come from portal hypertension in cirrhosis.",
    "Zenker diverticulum":
      "==Zenker diverticulum== is a pharyngeal pouch in older adults. Lye heals with scarring that narrows the esophagus.",
  },
  'ic_psych-15efa2cf4b': {
    "Atropine":
      "==Atropine== is itself anticholinergic and would worsen her toxicity.",
    "Naloxone":
      "==Naloxone== reverses opioids, which cause pinpoint pupils and slow breathing. Her pupils are 8 mm.",
    "Flumazenil":
      "==Flumazenil== reverses benzodiazepines and can provoke seizures.",
    "Cyproheptadine":
      "==Cyproheptadine== treats serotonin syndrome, with sweating and clonus. Her skin is dry and flushed.",
  },
  'ic_psych-d9d40a8c42': {
    "Diphenhydramine":
      "==Diphenhydramine== is a strongly anticholinergic antihistamine. Overdose causes classic anticholinergic toxicity.",
    "Amitriptyline":
      "==Amitriptyline== is a tricyclic with strong antimuscarinic effects.",
    "Benztropine":
      "==Benztropine== is an anticholinergic drug by design, used for drug-induced parkinsonism.",
    "Oxybutynin":
      "==Oxybutynin== is an antimuscarinic for overactive bladder. Sertraline has minimal anticholinergic activity.",
  },
  'ic_psych-dccfd9e3b1': {
    "Pralidoxime":
      "==Pralidoxime== reactivates acetylcholinesterase, but atropine comes first to dry the airway secretions and treat bradycardia.",
    "Physostigmine":
      "==Physostigmine== is itself a cholinesterase inhibitor and would worsen poisoning.",
    "Naloxone":
      "==Naloxone== reverses opioids. Pinpoint pupils here come with sweating, drooling and wheeze.",
    "Glucagon":
      "==Glucagon== treats beta-blocker overdose, not cholinergic toxicity.",
  },
  'ic_psych-d703539d1b': {
    "IV physostigmine":
      "==IV physostigmine== is contraindicated in TCA overdose because it can cause asystole.",
    "IV flumazenil":
      "==IV flumazenil== can provoke seizures, especially in TCA overdose.",
    "IV amiodarone":
      "==IV amiodarone== prolongs the QT and is not used for TCA cardiotoxicity.",
    "IV magnesium sulfate":
      "==IV magnesium== treats torsades. A QRS of 140 ms from sodium channel blockade needs bicarbonate.",
  },
  'ic_psych-cf28fbd4e7': {
    "Phenytoin":
      "==Phenytoin== blocks sodium channels and can worsen TCA cardiotoxicity.",
    "Physostigmine":
      "==Physostigmine== can cause asystole in TCA overdose.",
    "Flumazenil":
      "==Flumazenil== provokes seizures.",
    "Haloperidol":
      "==Haloperidol== lowers the seizure threshold. Benzodiazepines are first line for toxic seizures.",
  },
  'ic_psych-ff7beb0e9f': {
    "Give flumazenil":
      "==Flumazenil== reverses benzodiazepines and risks seizures in an unknown overdose.",
    "Give physostigmine":
      "==Physostigmine== reverses anticholinergic toxicity, not sertraline.",
    "Discharge after 6 hours of observation":
      "==Discharge after 6 hours== is unsafe with fever, confusion and fast breathing.",
    "Start cyproheptadine at once":
      "==Cyproheptadine at once== is premature. Fast breathing with fever suggests aspirin co-ingestion, which must be checked.",
  },
  'ic_psych-91fea01757': {
    "Start N-acetylcysteine without a level":
      "==N-acetylcysteine without a level== is used when the timing is unknown or the level will be delayed past 8 hours. Here a 4-hour level can guide it.",
    "Discharge because she has no symptoms":
      "==Discharge== is unsafe. Liver damage is silent for the first day.",
    "Induce vomiting":
      "==Inducing vomiting== is not recommended and delays charcoal.",
    "Give fomepizole":
      "==Fomepizole== treats toxic alcohols, not acetaminophen.",
  },
  'ic_psych-430e8750bc': {
    "Plot the level on the nomogram":
      "==Plotting the nomogram== applies only to single acute ingestions with a known time. He has taken repeated doses over 5 days.",
    "Give activated charcoal":
      "==Activated charcoal== helps only within hours of a single ingestion.",
    "Repeat the level in 4 hours":
      "==Repeating the level== delays treatment while the liver is injured.",
    "Liver biopsy":
      "==Liver biopsy== is not needed. A raised ALT with detectable acetaminophen calls for NAC.",
  },
  'ic_psych-18d152a207': {
    "Methanol poisoning":
      "==Methanol poisoning== causes vision loss and an anion gap acidosis, not tinnitus.",
    "Diabetic ketoacidosis":
      "==Diabetic ketoacidosis== causes high glucose and ketones.",
    "Sepsis with lactic acidosis":
      "==Lactic acidosis from sepsis== does not cause tinnitus and vertigo.",
    "Acetaminophen overdose":
      "==Acetaminophen overdose== causes liver injury without tinnitus or a mixed acid-base disorder.",
  },
  'ic_psych-560332e7d1': {
    "Tinnitus":
      "==Tinnitus== is an early sign of salicylate toxicity, not a dialysis indication.",
    "Nausea and vomiting":
      "==Nausea and vomiting== are common early signs that do not need dialysis.",
    "Urine pH of 8":
      "==Urine pH of 8== shows that alkalinization is working.",
    "Serum potassium of 3.8 mEq/L":
      "==A potassium of 3.8== is normal. Pulmonary edema, altered mental state or kidney failure call for dialysis.",
  },
  'ic_psych-62b095c298': {
    "Immediate surgical debridement":
      "==Immediate surgical debridement== can worsen scarring. Most brown recluse wounds heal with wound care.",
    "Antivenom":
      "==Antivenom== is not available for brown recluse bites in the US.",
    "IV antibiotics for necrotizing fasciitis":
      "==IV antibiotics for necrotizing fasciitis== are not indicated in a well patient with a typical bite.",
    "Systemic corticosteroids":
      "==Systemic corticosteroids== do not help the local wound.",
  },
  'ic_psych-34c369f967': {
    "Tourniquet above the bite":
      "==A tourniquet== traps venom and worsens local tissue damage.",
    "Incision and suction of the wound":
      "==Incision and suction== cause injury and remove little venom.",
    "Observation only for 24 hours":
      "==Observation only== ignores hypotension and coagulopathy.",
    "Prophylactic antibiotics alone":
      "==Prophylactic antibiotics alone== do not neutralize venom. Antivenom reverses coagulopathy and stops spreading swelling.",
  },
};
