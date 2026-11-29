/**
 * HY Diseases · Psychiatry — childhood disorders, memory, dissociation and
 * delirium, and the psychotic disorders. Case format: see
 * hyd/immuno/immunoCases.js. Original wording.
 */
export default [
  // ── Childhood disorders ────────────────────────────────────────────────
  {
    id: 'ps_adhd', name: 'Attention-deficit hyperactivity disorder', chapter: 'psy-child', tag: 'Onset before 12, 2+ settings',
    s: 'An 8-year-old boy **cannot stay seated in class, blurts out answers and loses his homework**. His parents say he is **the same at home and at football practice**. Symptoms started in kindergarten. **IQ testing is normal**, but his grades are slipping.',
    w: {
      'cannot stay seated in class, blurts out answers and loses his homework': 'Hyperactivity, impulsivity and inattention are the three symptom groups.',
      'the same at home and at football practice': 'Symptoms must be present in at least two settings, not just at school.',
      'IQ testing is normal': 'Intelligence is normal; the trouble is attention and self-control, which drags down school performance.',
    },
    x: 'ADHD is a pattern of hyperactivity, impulsivity and/or inattention that starts before age 12 and shows up in two or more settings, such as school, home or sport. It can only be diagnosed after about age 4, and it often persists into adulthood. Treatment is stimulants (such as methylphenidate) with or without behavioural therapy; atomoxetine and alpha-2 agonists (clonidine, guanfacine) are alternatives.',
    hy: ['ADHD: onset before 12, symptoms in 2 or more settings for at least 6 months, normal intelligence; first line is a stimulant such as methylphenidate.'],
    lookalikes: {
      ps_odd: 'Oppositional defiant disorder is defiance and anger toward authority, not inattention and restlessness.',
      ps_learning: 'Specific learning disorder affects one subject (such as reading) with normal attention elsewhere.',
      ps_dmdd: 'Disruptive mood dysregulation disorder has severe temper outbursts with a constantly irritable mood in between.',
    },
    vs: 'ps_odd',
  },
  {
    id: 'ps_autism', name: 'Autism spectrum disorder', chapter: 'psy-child', tag: 'Social deficit + restricted interests',
    s: 'A 3-year-old boy **does not point to share interest or look at his mother when she calls**. He **lines up his toy cars in the same order every day** and screams if they are moved. He can recite train timetables. His **head circumference is above the 97th centile**.',
    w: {
      'does not point to share interest or look at his mother when she calls': 'Deficits in social communication and shared attention are a core feature, appearing in early childhood.',
      'lines up his toy cars in the same order every day': 'Repetitive, ritualised behaviour and insistence on sameness are the second core feature.',
      'head circumference is above the 97th centile': 'A larger head or brain size is associated with the condition.',
    },
    x: 'Autism spectrum disorder begins in early childhood with deficits in social communication plus restricted, repetitive behaviour and interests. It may come with intellectual disability, or with unusually strong abilities in one area (such as music or memory). It is more common in boys and is associated with an increased head or brain size.',
    hy: ['Autism spectrum disorder: early social and communication deficits plus repetitive behaviour and restricted interests; more common in males; larger head size.'],
    lookalikes: {
      ps_intellectual: 'Intellectual disability is a global drop in reasoning and adaptive function without the core repetitive behaviours.',
      ps_mutism: 'Selective mutism is silence only in certain settings, with normal speech at home and normal social interest.',
      ps_schizoid: 'Schizoid personality disorder is an adult who prefers to be alone, not a child with language and ritual problems.',
    },
    vs: 'ps_intellectual',
  },
  {
    id: 'ps_conduct', name: 'Conduct disorder', chapter: 'psy-child', tag: 'Child version of antisocial',
    s: 'A 14-year-old boy has been **caught setting fire to a neighbour\'s shed, torturing a cat and stealing from shops**. He shows **no guilt** when confronted. He has been suspended twice for **fighting with a knife**.',
    w: {
      'caught setting fire to a neighbour\'s shed, torturing a cat and stealing from shops': 'Destroying property, cruelty to animals and theft violate the basic rights of others and social rules.',
      'no guilt': 'Lack of remorse is typical and points toward later antisocial personality.',
      'fighting with a knife': 'Aggression toward people, especially with a weapon, is one of the criteria.',
    },
    x: 'Conduct disorder is a repetitive, pervasive pattern of violating the rights of others or major social rules: aggression toward people and animals, destruction of property, deceit and theft. After age 18 it is often reclassified as antisocial personality disorder (Conduct = children, Antisocial = adults). Treatment is psychotherapy such as CBT.',
    hy: ['Conduct disorder in under-18s becomes antisocial personality disorder at 18 or over; antisocial PD requires evidence of conduct disorder before age 15.'],
    lookalikes: {
      ps_odd: 'Oppositional defiant disorder is argumentative and defiant toward authority but does not violate the basic rights of others.',
      ps_antisocial: 'Antisocial personality disorder needs the patient to be at least 18 years old.',
      ps_ied: 'Intermittent explosive disorder is sudden unplanned outbursts followed by remorse, not ongoing cruelty and theft.',
    },
    vs: 'ps_odd',
  },
  {
    id: 'ps_dmdd', name: 'Disruptive mood dysregulation disorder', chapter: 'psy-child', tag: 'Onset before 10, diagnosed after 6',
    s: 'An 8-year-old girl has **screaming, object-throwing tantrums four times a week** over small things like the wrong cup. Her teachers and parents say that **between outbursts she is grumpy and irritable nearly all day**. This has been going on **since age 6**. She has never had a period of elevated mood.',
    w: {
      'screaming, object-throwing tantrums four times a week': 'Severe, recurrent temper outbursts out of proportion to the trigger are the core feature.',
      'between outbursts she is grumpy and irritable nearly all day': 'A persistently angry mood between outbursts separates this from simple tantrums.',
      'since age 6': 'Onset must be before age 10, and the diagnosis is only made after age 6.',
    },
    x: 'Disruptive mood dysregulation disorder is a childhood disorder of severe, recurrent temper outbursts with a chronically irritable or angry mood in between. Onset is before age 10, and it is diagnosed after age 6. It was created partly so that such children are not labelled with bipolar disorder. Treatment is CBT, stimulants and antipsychotics.',
    hy: ['Disruptive mood dysregulation disorder: onset before 10, diagnosis after 6; recurrent severe outbursts plus constant irritability between them.'],
    lookalikes: {
      ps_ied: 'Intermittent explosive disorder has a normal mood between the outbursts.',
      ps_bipolar1: 'Bipolar I disorder needs a distinct episode of elevated mood with decreased need for sleep.',
      ps_odd: 'Oppositional defiant disorder is defiance and arguing without severe rage outbursts.',
    },
    vs: 'ps_ied',
  },
  {
    id: 'ps_intellectual', name: 'Intellectual disability', chapter: 'psy-child', tag: 'Global cognitive + adaptive deficit',
    s: 'A 12-year-old cannot tell the time, count change or catch a bus alone. Testing shows **difficulty with reasoning, memory and abstract thinking in every subject**, and he **needs help with daily self-care**. He has a **long face, large ears and large testes**.',
    w: {
      'difficulty with reasoning, memory and abstract thinking in every subject': 'The deficit is global, not limited to one skill such as reading.',
      'needs help with daily self-care': 'Adaptive functioning (independence, communication, social life) is impaired, which is required for the diagnosis.',
      'long face, large ears and large testes': 'Fragile X syndrome is the most common inherited cause.',
    },
    x: 'Intellectual disability is a global deficit in reasoning, judgement, memory, abstract thinking and learning, with impaired adaptive function (education, work, communication, independence). The most common genetic cause is Down syndrome; the most common inherited cause is fragile X syndrome. Treatment is psychotherapy, occupational therapy and special education.',
    hy: ['Intellectual disability: global cognitive and adaptive deficits; most common genetic cause Down syndrome, most common inherited cause fragile X.'],
    lookalikes: {
      ps_learning: 'Specific learning disorder affects one subject with normal general intelligence.',
      ps_autism: 'Autism spectrum disorder centres on social deficits and repetitive behaviour, with or without low IQ.',
      ps_adhd: 'ADHD is inattention and hyperactivity with normal intelligence.',
    },
    vs: 'ps_learning',
  },
  {
    id: 'ps_ied', name: 'Intermittent explosive disorder', chapter: 'psy-child', tag: 'Unplanned outbursts, then remorse',
    s: 'A 17-year-old **punched a hole in the wall and broke his phone** after his brother took the TV remote. These **outbursts last about 10 minutes**, happen without planning, and he **feels relief and then deep regret**. **Between episodes his mood is normal**.',
    w: {
      'punched a hole in the wall and broke his phone': 'Recurrent verbal or physical aggression grossly out of proportion to the trigger.',
      'outbursts last about 10 minutes': 'Outbursts are brief, usually under 30 minutes.',
      'feels relief and then deep regret': 'Outbursts may bring immediate relief, followed by remorse, unlike conduct disorder.',
      'Between episodes his mood is normal': 'A normal baseline mood separates it from disruptive mood dysregulation disorder.',
    },
    x: 'Intermittent explosive disorder begins after age 6 and is a failure to control aggressive impulses: brief (under 30 minutes) verbal or physical outbursts out of proportion to provocation. They are not premeditated, may bring relief, and are followed by remorse. They can cause legal, financial or social problems. Treatment is psychotherapy and SSRIs.',
    hy: ['Intermittent explosive disorder: impulsive outbursts under 30 minutes, not planned, followed by remorse; normal mood between; treat with psychotherapy and SSRIs.'],
    lookalikes: {
      ps_dmdd: 'Disruptive mood dysregulation disorder has a persistently irritable mood between outbursts and begins before 10.',
      ps_conduct: 'Conduct disorder is a planned, ongoing pattern of cruelty and rule-breaking without remorse.',
      ps_borderline: 'Borderline personality disorder adds unstable relationships, fear of abandonment and self-harm.',
    },
    vs: 'ps_dmdd',
  },
  {
    id: 'ps_odd', name: 'Oppositional defiant disorder', chapter: 'psy-child', tag: 'Defiance toward authority, 6+ months',
    s: 'A 9-year-old boy **argues with every adult rule, refuses to do chores and deliberately annoys his teacher**. He **blames his sister for his mistakes** and is often spiteful. This has gone on for **8 months**. He has never been cruel to animals or broken the law.',
    w: {
      'argues with every adult rule, refuses to do chores and deliberately annoys his teacher': 'Defiant, argumentative behaviour directed at authority figures is the core feature.',
      'blames his sister for his mistakes': 'Angry, vindictive and spiteful behaviour is part of the pattern.',
      '8 months': 'The pattern must last at least 6 months.',
    },
    x: 'Oppositional defiant disorder is a pattern of angry or irritable mood with argumentative, defiant and vindictive behaviour toward authority figures, lasting at least 6 months. Unlike conduct disorder, the basic rights of others are not violated. Treatment is psychotherapy such as CBT.',
    hy: ['Oppositional defiant disorder: defiance and anger toward authority for at least 6 months, without the serious rule-breaking of conduct disorder.'],
    lookalikes: {
      ps_conduct: 'Conduct disorder violates the rights of others: theft, fire-setting, cruelty to animals or people.',
      ps_adhd: 'ADHD causes rule-breaking through inattention and impulsivity, not deliberate defiance.',
      ps_dmdd: 'Disruptive mood dysregulation disorder has severe rage outbursts several times a week.',
    },
    vs: 'ps_conduct',
  },
  {
    id: 'ps_mutism', name: 'Selective mutism', chapter: 'psy-child', tag: 'Anxiety; silent in some settings',
    s: 'A 4-year-old girl **has not said a word at preschool for 3 months**, although she **talks freely and fluently at home with her parents**. Her language development was normal. She **freezes and looks at the floor when other children approach**.',
    w: {
      'has not said a word at preschool for 3 months': 'Failure to speak in certain settings for at least 1 month is the core feature.',
      'talks freely and fluently at home with her parents': 'Speech and language are normal; the silence depends on the situation, which points to anxiety.',
      'freezes and looks at the floor when other children approach': 'It commonly coexists with social anxiety disorder.',
    },
    x: 'Selective mutism is an anxiety disorder that starts before age 5 and lasts at least 1 month: the child does not speak in certain situations (such as school) despite speaking in other, more comfortable ones. Speech and language development are usually normal. It interferes with social and school life and often coexists with social anxiety. Treatment is behavioural, family and play therapy, plus SSRIs.',
    hy: ['Selective mutism: anxiety disorder, onset before 5, at least 1 month of not speaking in some settings with normal speech in others.'],
    lookalikes: {
      ps_autism: 'Autism spectrum disorder has social communication deficits in every setting, with repetitive behaviour.',
      ps_separation: 'Separation anxiety disorder is fear of being away from the attachment figure, not silence in her presence elsewhere.',
      ps_social: 'Social anxiety disorder is fear of embarrassment; selective mutism is the childhood form that shows as not speaking.',
    },
    vs: 'ps_separation',
  },
  {
    id: 'ps_separation', name: 'Separation anxiety disorder', chapter: 'psy-child', tag: 'Fear of leaving attachment figure, 4+ weeks',
    s: 'A 7-year-old boy has **missed school for 5 weeks because he gets stomach aches every morning**, which vanish on weekends. He **cries and clings to his mother at the school gate** and **worries she will die in a car crash while he is away**.',
    w: {
      'missed school for 5 weeks because he gets stomach aches every morning': 'Physical complaints are a common way to avoid school, and the symptoms must last at least 4 weeks.',
      'cries and clings to his mother at the school gate': 'Overwhelming fear of separation from home or the attachment figure.',
      'worries she will die in a car crash while he is away': 'Fear that harm will come to the attachment figure is typical.',
    },
    x: 'Separation anxiety disorder is overwhelming fear of separation from home or an attachment figure lasting at least 4 weeks. It can be normal up to about age 3 to 4. Children may develop physical complaints to avoid school. Treatment is CBT, play therapy and family therapy.',
    hy: ['Separation anxiety disorder: at least 4 weeks of fear of separation from the attachment figure, often with physical complaints to avoid school.'],
    lookalikes: {
      ps_mutism: 'Selective mutism is not speaking in certain settings, not fear of leaving a parent.',
      ps_gad: 'Generalised anxiety disorder is worry about many everyday things for at least 6 months.',
      ps_somatic: 'Somatic symptom disorder is preoccupation with physical symptoms, not a fear of separation.',
    },
    vs: 'ps_gad',
  },
  {
    id: 'ps_learning', name: 'Specific learning disorder', chapter: 'psy-child', tag: 'One subject; normal intelligence',
    s: 'A 9-year-old girl **reads two years below her grade level despite a year of daily tutoring**. Her **maths, spoken vocabulary and reasoning are above average**, and she gets on well with friends. Vision and hearing are normal.',
    w: {
      'reads two years below her grade level despite a year of daily tutoring': 'Ability in one skill is well below that expected for age for at least 6 months despite focused help.',
      'maths, spoken vocabulary and reasoning are above average': 'General intelligence and functioning are normal, unlike intellectual disability.',
    },
    x: 'Specific learning disorder begins in the school years: an inability to acquire or use a specific skill (reading, writing or maths) near the expected level for at least 6 months despite targeted intervention. General intelligence and functioning are normal. Treatment is academic support, counselling and extracurricular activities.',
    hy: ['Specific learning disorder: one skill below expected level for at least 6 months despite help, with normal intelligence (vs intellectual disability).'],
    lookalikes: {
      ps_intellectual: 'Intellectual disability lowers reasoning and adaptive function across every area.',
      ps_adhd: 'ADHD causes poor grades through inattention in every subject, with hyperactivity at home too.',
      ps_mutism: 'Selective mutism is not speaking in certain settings, not a reading problem.',
    },
    vs: 'ps_intellectual',
  },
  {
    id: 'ps_tourette', name: 'Tourette syndrome', chapter: 'psy-child', tag: 'Motor + vocal tics for over 1 year',
    s: 'A 10-year-old boy has had **repeated eye blinking, facial grimacing and shoulder shrugging, plus throat-clearing and grunting sounds, for 18 months**. He can hold them back briefly. He also **washes his hands 30 times a day** and has trouble paying attention.',
    w: {
      'repeated eye blinking, facial grimacing and shoulder shrugging, plus throat-clearing and grunting sounds, for 18 months': 'Both motor and vocal tics, sudden and stereotyped, persisting for more than 1 year with onset before 18.',
      'washes his hands 30 times a day': 'It is associated with OCD and ADHD.',
    },
    x: 'Tourette syndrome begins before age 18 with sudden, recurrent, non-rhythmic, stereotyped motor and vocal tics persisting for more than 1 year. Coprolalia (involuntary obscene words) occurs only in some patients. It is associated with OCD and ADHD. Treatment is psychoeducation and behavioural therapy; for severe tics, tetrabenazine, antipsychotics or alpha-2 agonists.',
    hy: ['Tourette syndrome: motor AND vocal tics for more than 1 year, onset before 18; associated with OCD and ADHD.'],
    lookalikes: {
      ps_ocd: 'OCD has obsessions and compulsions performed to ease anxiety, not sudden involuntary tics.',
      ps_adhd: 'ADHD has hyperactivity and inattention without stereotyped tics.',
      ps_tardive: 'Tardive dyskinesia is orofacial chorea after years of antipsychotic use.',
    },
    vs: 'ps_ocd',
  },
  {
    id: 'ps_neglect', name: 'Child neglect', chapter: 'psy-child', tag: 'Most common child maltreatment',
    s: 'A 2-year-old is brought in with a cough. He is **below the 3rd centile for weight, with dirty clothes, severe nappy rash and untreated head lice**. He is **quiet, withdrawn and not yet saying any words**. He gains weight quickly once fed in hospital.',
    w: {
      'below the 3rd centile for weight, with dirty clothes, severe nappy rash and untreated head lice': 'Failure to provide food, hygiene and care leads to poor hygiene, malnutrition and failure to thrive.',
      'quiet, withdrawn and not yet saying any words': 'Lack of stimulation and affection causes a withdrawn affect and delayed social and emotional development.',
    },
    x: 'Neglect is failure to provide a child with adequate food, shelter, supervision, education and/or affection. It is the most common form of child maltreatment and shows as poor hygiene, malnutrition, withdrawn affect, failure to thrive and delayed development. All suspected child abuse or neglect must be reported to child protective services.',
    hy: ['Neglect is the most common form of child maltreatment; all suspected cases must be reported to child protective services.'],
    lookalikes: {
      ps_physabuse: 'Physical abuse shows fractures, bruises or burns in different stages of healing.',
      ps_vulnerable: 'Vulnerable child syndrome is parents who over-protect a healthy child after a past illness.',
      ps_factitious_other: 'Factitious disorder imposed on another is a carer who fakes or causes illness to gain medical attention.',
    },
    vs: 'ps_physabuse',
  },
  {
    id: 'ps_physabuse', name: 'Child physical abuse (abusive head trauma)', chapter: 'psy-child', tag: 'Nonaccidental trauma',
    s: 'A 4-month-old is brought in **8 hours after** he "rolled off the sofa", now drowsy and vomiting. CT shows **subdural haematomas of different ages**, and fundoscopy shows **bilateral retinal haemorrhages**. A skeletal survey finds **healing posterior rib fractures**.',
    w: {
      '8 hours after': 'Delay in seeking care and a story that does not fit the child\'s development (4-month-olds barely roll) are red flags.',
      'subdural haematomas of different ages': 'Shaking tears the bridging veins; injuries at different ages point to repeated trauma.',
      'bilateral retinal haemorrhages': 'Retinal haemorrhages with subdural bleeding are the hallmark of abusive head trauma (shaken baby).',
      'healing posterior rib fractures': 'Posterior rib fractures come from squeezing the chest and are highly specific for abuse.',
    },
    x: 'Physical abuse is nonaccidental trauma: fractures, bruises and burns, often in different stages of healing or in the shape of an implement. Abusive head trauma (shaken baby syndrome) causes subdural haematomas and retinal haemorrhages. Carers may delay care or give explanations that do not fit the injury or development. About 40% of deaths from abuse or neglect occur under 1 year of age.',
    hy: ['Abusive head trauma: subdural haematoma plus retinal haemorrhages in an infant; injuries in different stages of healing and an inconsistent story.'],
    lookalikes: {
      ps_neglect: 'Neglect shows malnutrition and poor hygiene rather than fractures and bleeding.',
      ps_factitious_other: 'Factitious disorder imposed on another fabricates or induces illness to gain medical attention.',
      ps_vulnerable: 'Vulnerable child syndrome is parental over-concern about a healthy child, with no injuries.',
    },
    vs: 'ps_neglect',
  },
  {
    id: 'ps_vulnerable', name: 'Vulnerable child syndrome', chapter: 'psy-child', tag: 'Parental misperception after past illness',
    s: 'A healthy 6-year-old boy has **missed 40 days of school this year** because his mother keeps him home with every sniffle and **brings him to clinic weekly**. He **spent 2 weeks in intensive care with meningitis as a baby**. Examination is always normal; the mother **is not inventing symptoms**.',
    w: {
      'missed 40 days of school this year': 'Over-protection leads to missed school.',
      'brings him to clinic weekly': 'Overuse of medical services comes from the parent seeing the child as especially fragile.',
      'spent 2 weeks in intensive care with meningitis as a baby': 'It usually follows a serious illness or life-threatening event earlier in life.',
      'is not inventing symptoms': 'Unlike factitious disorder imposed on another, nothing is faked or caused; the parent genuinely misperceives the risk.',
    },
    x: 'In vulnerable child syndrome, parents see their child as especially susceptible to illness or injury, usually after a serious illness or life-threatening event. This leads to missed school and overuse of medical services (think of a child wrapped in bubble wrap). Nothing is faked, which separates it from factitious disorder imposed on another.',
    hy: ['Vulnerable child syndrome: parents over-protect a child after a past serious illness; no fabrication (vs factitious disorder imposed on another).'],
    lookalikes: {
      ps_factitious_other: 'Factitious disorder imposed on another involves the carer faking or causing symptoms.',
      ps_illness_anxiety: 'Illness anxiety disorder is a person worried about their OWN health.',
      ps_neglect: 'Neglect is a failure to provide care, the opposite of over-protection.',
    },
    vs: 'ps_factitious_other',
  },
  {
    id: 'ps_enuresis', name: 'Nocturnal enuresis', chapter: 'psy-child', tag: 'Bedwetting age 5+, 2x/week, 3 months',
    s: 'A 7-year-old boy **wets the bed about three nights a week and has done so for 6 months**. He is dry during the day. Urinalysis, examination and growth are normal. He is **embarrassed to go on a school sleepover**, so the family wants something that works quickly.',
    w: {
      'wets the bed about three nights a week and has done so for 6 months': 'Urination at least twice a week for 3 months in a child aged 5 or older, mostly during sleep.',
      'embarrassed to go on a school sleepover': 'For short-term control, oral desmopressin (an ADH analogue) works quickly; the bedwetting alarm is the best long-term option.',
    },
    x: 'Enuresis is inappropriate urination at least twice a week for 3 months in a child aged 5 or older, most often during sleep. First line is behavioural: scheduled voiding, less fluid at night and positive reinforcement. For refractory cases, use a bedwetting alarm or oral desmopressin, which is preferred over imipramine because it has fewer adverse effects.',
    hy: ['Enuresis: age 5 or older, at least twice weekly for 3 months; behavioural measures first, then alarm or desmopressin (preferred over imipramine).'],
    lookalikes: {
      ps_encopresis: 'Encopresis is soiling with stool, at least once a month for 3 months from age 4.',
      ps_sleep_terror: 'Sleep terror disorder is screaming and panic in deep sleep with no memory, not bedwetting.',
      ps_separation: 'Separation anxiety disorder is fear of leaving the attachment figure.',
    },
    vs: 'ps_encopresis',
  },
  {
    id: 'ps_encopresis', name: 'Encopresis', chapter: 'psy-child', tag: 'Soiling age 4+, monthly, 3 months',
    s: 'A 6-year-old girl has **soiled her underwear with stool several times a month for the past 4 months**. She **passes large, hard stools only every 5 days**, and an abdominal X-ray shows a colon packed with faeces. Her teacher says she hides in the toilets.',
    w: {
      'soiled her underwear with stool several times a month for the past 4 months': 'Inappropriate defecation at least once a month for 3 months in a child aged 4 or older.',
      'passes large, hard stools only every 5 days': 'The usual cause is constipation with overflow: liquid stool leaks around a hard faecal mass.',
    },
    x: 'Encopresis is inappropriate defecation at least once a month for 3 months in a child aged 4 or older. It occurs with or without constipation and overflow. Treatment is behavioural therapy, toilet training, and laxatives or enemas for constipation.',
    hy: ['Encopresis: age 4 or older, at least monthly for 3 months; usually constipation with overflow; treat with toilet training and laxatives.'],
    lookalikes: {
      ps_enuresis: 'Enuresis is urinary incontinence, usually at night, from age 5.',
      ps_neglect: 'Neglect causes poor hygiene with malnutrition and withdrawn affect, not stool retention.',
      ps_odd: 'Oppositional defiant disorder is defiance of authority, not faecal soiling.',
    },
    vs: 'ps_enuresis',
  },

  // ── Memory, dissociation and delirium ──────────────────────────────────
  {
    id: 'ps_korsakoff', name: 'Korsakoff syndrome', chapter: 'psy-mind', tag: 'Thiamine; mammillary bodies',
    s: 'A 55-year-old man with **years of heavy drinking** cannot remember the doctor who saw him 10 minutes ago. When asked what he did this morning, he **confidently describes a trip to the bank that never happened**. MRI shows **shrunken mammillary bodies**.',
    w: {
      'years of heavy drinking': 'Chronic alcohol use causes vitamin B1 (thiamine) deficiency.',
      'confidently describes a trip to the bank that never happened': 'Confabulation fills gaps in memory and is characteristic.',
      'shrunken mammillary bodies': 'Thiamine deficiency destroys the limbic system, especially the mammillary bodies and the dorsomedial thalamus.',
    },
    x: 'Korsakoff syndrome is amnesia (anterograde more than retrograde) with disorientation and confabulation, caused by vitamin B1 deficiency. It damages the limbic system, especially the mammillary bodies and dorsomedial thalamus. It is a late neuropsychiatric result of chronic alcohol use and often follows Wernicke encephalopathy.',
    hy: ['Korsakoff syndrome: thiamine deficiency, anterograde more than retrograde amnesia, confabulation, mammillary body and dorsomedial thalamus damage; often irreversible.'],
    lookalikes: {
      ps_wernicke: 'Wernicke encephalopathy is the acute, reversible triad of confusion, ophthalmoplegia and ataxia.',
      ps_dissamnesia: 'Dissociative amnesia is loss of personal memories after trauma, without confabulation or alcohol damage.',
      ps_delirium: 'Delirium has a fluctuating level of consciousness and poor attention with an acute cause.',
    },
    vs: 'ps_wernicke',
  },
  {
    id: 'ps_wernicke', name: 'Wernicke encephalopathy', chapter: 'psy-mind', tag: 'Give thiamine before glucose',
    s: 'A homeless man with alcohol use disorder is found **confused, with a wide-based unsteady gait**. He has **horizontal nystagmus and cannot move his eyes outward**. In the emergency department he **became much worse after a dextrose infusion** was given for a low glucose.',
    w: {
      'confused, with a wide-based unsteady gait': 'Confusion and ataxia are two parts of the classic triad.',
      'horizontal nystagmus and cannot move his eyes outward': 'Ophthalmoplegia (often sixth nerve palsy) with nystagmus completes the triad.',
      'became much worse after a dextrose infusion': 'Glucose metabolism uses up thiamine (a cofactor for pyruvate dehydrogenase and alpha-ketoglutarate dehydrogenase), so dextrose before thiamine can precipitate it.',
    },
    x: 'Wernicke encephalopathy comes from vitamin B1 deficiency and shows the triad of confusion, ophthalmoplegia and ataxia. Giving dextrose before thiamine can bring it on. Untreated, it can progress to Korsakoff syndrome, with irreversible memory loss, confabulation and personality change. Treat with IV thiamine before dextrose.',
    hy: ['Wernicke encephalopathy: confusion, ophthalmoplegia, ataxia; give IV thiamine BEFORE dextrose.'],
    lookalikes: {
      ps_korsakoff: 'Korsakoff syndrome is the chronic stage: lasting amnesia with confabulation.',
      ps_dts: 'Delirium tremens is autonomic hyperactivity and hallucinations 2 to 4 days after the last drink.',
      ps_alc_intox: 'Alcohol intoxication causes slurred speech and ataxia but no eye movement palsy, and it wears off.',
    },
    vs: 'ps_korsakoff',
  },
  {
    id: 'ps_dissamnesia', name: 'Dissociative amnesia', chapter: 'psy-mind', tag: 'Loss of personal memory after trauma',
    s: 'A 30-year-old woman is found **in a city 300 miles from home, unable to recall her name or past**. She had arrived by train two days earlier. A week before, she **witnessed her child being struck by a car**. Neurological exam, CT and toxicology are normal.',
    w: {
      'in a city 300 miles from home, unable to recall her name or past': 'Sudden, unexpected travel away from home with loss of identity is dissociative fugue, a form of dissociative amnesia.',
      'witnessed her child being struck by a car': 'It usually follows severe trauma or stress.',
    },
    x: 'Dissociative amnesia is an inability to recall important personal information, usually after severe trauma or stress. It may come with dissociative fugue: abrupt, unexpected travel away from home. Neurological and toxicological work-up is normal.',
    hy: ['Dissociative amnesia, with or without fugue: loss of personal memory after severe trauma; organic causes ruled out.'],
    lookalikes: {
      ps_did: 'Dissociative identity disorder has two or more distinct identities that take control.',
      ps_korsakoff: 'Korsakoff syndrome is anterograde amnesia with confabulation from thiamine deficiency.',
      ps_ptsd: 'PTSD has intrusive re-experiencing and hyperarousal rather than a gap in memory.',
    },
    vs: 'ps_did',
  },
  {
    id: 'ps_did', name: 'Dissociative identity disorder', chapter: 'psy-mind', tag: 'Formerly multiple personality disorder',
    s: 'A 27-year-old woman finds **clothes in her wardrobe she does not remember buying** and receives texts from people who call her "Jess", which is not her name. Her partner describes **times when she speaks in a childlike voice with different mannerisms**. She **was sexually abused throughout childhood**.',
    w: {
      'clothes in her wardrobe she does not remember buying': 'Gaps in memory occur when another identity is in control.',
      'times when she speaks in a childlike voice with different mannerisms': 'Two or more distinct identities or personality states, each with its own memories and behaviour.',
      'was sexually abused throughout childhood': 'It is strongly associated with childhood sexual abuse, PTSD and borderline personality disorder.',
    },
    x: 'Dissociative identity disorder (formerly multiple personality disorder) is the presence of two or more distinct identities, usually with distinct memories and behaviour patterns. It is more common in women and is associated with a history of sexual abuse, PTSD, depression, substance use, borderline personality disorder and somatic symptom disorders.',
    hy: ['Dissociative identity disorder: two or more distinct identities; more common in women; strongly linked to childhood sexual abuse.'],
    lookalikes: {
      ps_dissamnesia: 'Dissociative amnesia is a gap in personal memory without alternate identities.',
      ps_depersonal: 'Depersonalisation disorder is feeling detached from oneself with intact identity and reality testing.',
      ps_schizo: 'Schizophrenia has hallucinations and delusions, not separate identities.',
    },
    vs: 'ps_dissamnesia',
  },
  {
    id: 'ps_depersonal', name: 'Depersonalization/derealization disorder', chapter: 'psy-mind', tag: 'Detachment with intact reality testing',
    s: 'A 22-year-old student says that for months he has **felt as if he is watching himself from outside his body, like a character in a film**, and that **the world looks flat and dreamlike**. He **knows these feelings are not real** and is distressed by them. Drug screen is negative.',
    w: {
      'felt as if he is watching himself from outside his body, like a character in a film': 'Persistent detachment from one\'s own body, thoughts or actions is depersonalisation.',
      'the world looks flat and dreamlike': 'Feeling detached from the surroundings is derealisation.',
      'knows these feelings are not real': 'Reality testing is intact, which separates it from psychosis.',
    },
    x: 'Depersonalisation/derealisation disorder is persistent detachment or estrangement from one\'s own body, thoughts, perceptions and actions (depersonalisation) or from one\'s surroundings (derealisation). Reality testing remains intact, unlike psychosis.',
    hy: ['Depersonalisation/derealisation disorder: persistent detachment from self or surroundings with INTACT reality testing.'],
    lookalikes: {
      ps_schizo: 'Schizophrenia has lost reality testing, with delusions and hallucinations.',
      ps_panic: 'Panic disorder can cause brief depersonalisation only during a 10-minute attack.',
      ps_did: 'Dissociative identity disorder has separate identities and memory gaps.',
    },
    vs: 'ps_schizo',
  },
  {
    id: 'ps_delirium', name: 'Delirium', chapter: 'psy-mind', tag: 'Acute, fluctuating, reversible',
    s: 'An 82-year-old man is 3 days after a hip operation. Overnight he **pulled out his IV line and saw insects on the walls**, but this morning **he is calm and chatty, then drowsy again by noon**. He **cannot count backwards from 20**. He has a **urinary catheter and has been given oxybutynin**.',
    w: {
      'pulled out his IV line and saw insects on the walls': 'Agitation and visual hallucinations or misperceptions are common.',
      'he is calm and chatty, then drowsy again by noon': 'A waxing and waning level of consciousness with acute onset is the hallmark.',
      'cannot count backwards from 20': 'Attention is impaired early and prominently.',
      'urinary catheter and has been given oxybutynin': 'Infection and anticholinergic drugs are common causes in older adults.',
    },
    x: 'Delirium is an acute, fluctuating disturbance of consciousness and attention with disorganised thinking, often visual hallucinations, a disrupted sleep-wake cycle and agitation. It is usually caused by an identifiable illness, drug or metabolic problem and is reversible. It is the most common cause of altered mental status in hospital. EEG may show diffuse slowing. Treat the cause, use orientation measures, and use antipsychotics only as needed.',
    hy: ['Delirium: acute, waxing and waning consciousness, poor attention, reversible; look for infection, drugs (anticholinergics, benzodiazepines, opioids) and metabolic causes.'],
    lookalikes: {
      ps_schizo: 'Schizophrenia has clear consciousness, auditory hallucinations and a gradual onset over months.',
      ps_korsakoff: 'Korsakoff syndrome has a stable amnesia with confabulation and normal alertness.',
      ps_dts: 'Delirium tremens is a specific delirium of alcohol withdrawal with marked autonomic overactivity.',
    },
    vs: 'ps_dts',
  },

  // ── Psychosis ──────────────────────────────────────────────────────────
  {
    id: 'ps_schizo', name: 'Schizophrenia', chapter: 'psy-psychosis', tag: '6+ months; 2+ symptoms',
    s: 'A 21-year-old man has **heard voices commenting on his actions and believed the TV was sending him messages for 8 months**. His speech wanders between unrelated topics. He has **stopped washing, shows little emotion and rarely speaks**. He has **smoked cannabis daily since age 14**.',
    w: {
      'heard voices commenting on his actions and believed the TV was sending him messages for 8 months': 'Hallucinations and delusions are positive symptoms; symptoms must be present for at least 6 months.',
      'stopped washing, shows little emotion and rarely speaks': 'Negative symptoms (blunted affect, apathy, alogia) often persist after treatment and worsen prognosis.',
      'smoked cannabis daily since age 14': 'Heavy cannabis use in adolescence raises the risk and worsens the course of psychosis.',
    },
    x: 'Schizophrenia is a chronic psychotic illness with positive symptoms (hallucinations, delusions, disorganised speech and behaviour), negative symptoms and cognitive deficits. Diagnosis needs 2 or more active symptoms (at least one of delusions, hallucinations or disorganised speech) with at least 1 month of active symptoms and 6 months of illness overall. It is associated with dopamine dysregulation and enlarged ventricles. First line treatment is an atypical antipsychotic.',
    hy: ['Schizophrenia over 6 months; schizophreniform 1 to 6 months; brief psychotic disorder 1 day to 1 month.', 'Poor prognosis: male sex, early or gradual onset, mainly negative symptoms, family history, long untreated psychosis.'],
    lookalikes: {
      ps_schizophreniform: 'Schizophreniform disorder has the same symptoms but for only 1 to 6 months.',
      ps_schizoaffective: 'Schizoaffective disorder has major mood episodes plus at least 2 weeks of psychosis without mood symptoms.',
      ps_delusional: 'Delusional disorder has fixed delusions with no hallucinations, disorganisation or decline in function.',
    },
    vs: 'ps_schizophreniform',
  },
  {
    id: 'ps_brief_psychotic', name: 'Brief psychotic disorder', chapter: 'psy-psychosis', tag: '1 day to 1 month, often stress',
    s: 'A 26-year-old woman **became convinced her neighbours were poisoning her water and heard them whispering through the walls** two days after **her house burned down**. Ten days later she is **completely back to normal**. She has no history of mood episodes or drug use.',
    w: {
      'became convinced her neighbours were poisoning her water and heard them whispering through the walls': 'At least one positive symptom such as a delusion or hallucination.',
      'her house burned down': 'It is usually triggered by a major stressor.',
      'completely back to normal': 'Symptoms last between 1 day and 1 month, with full recovery.',
    },
    x: 'Brief psychotic disorder is one or more positive psychotic symptoms lasting between 1 day and 1 month, usually triggered by stress, with full return to previous function.',
    hy: ['Brief psychotic disorder: psychosis for 1 day to 1 month, usually after a stressor, with full recovery.'],
    lookalikes: {
      ps_schizophreniform: 'Schizophreniform disorder lasts 1 to 6 months.',
      ps_acute_stress: 'Acute stress disorder has re-experiencing and hyperarousal after trauma without delusions.',
      ps_pp_psychosis: 'Postpartum psychosis begins within weeks of giving birth.',
    },
    vs: 'ps_schizophreniform',
  },
  {
    id: 'ps_schizophreniform', name: 'Schizophreniform disorder', chapter: 'psy-psychosis', tag: '1 to 6 months',
    s: 'A 19-year-old man has had **3 months of hearing voices and believing his thoughts are being broadcast**, with **flat affect and social withdrawal**. There was no clear trigger, no mood episode and no drug use. He has not been ill before.',
    w: {
      '3 months of hearing voices and believing his thoughts are being broadcast': 'At least 2 symptoms of schizophrenia lasting between 1 and 6 months.',
      'flat affect and social withdrawal': 'Negative symptoms count among the 2 required symptoms.',
    },
    x: 'Schizophreniform disorder has 2 or more symptoms of schizophrenia lasting 1 to 6 months. If symptoms go beyond 6 months, the diagnosis becomes schizophrenia.',
    hy: ['Schizophreniform disorder: schizophrenia-type symptoms for 1 to 6 months; beyond 6 months it is schizophrenia.'],
    lookalikes: {
      ps_schizo: 'Schizophrenia requires at least 6 months of illness.',
      ps_brief_psychotic: 'Brief psychotic disorder lasts less than 1 month, usually after a stressor.',
      ps_schizotypal: 'Schizotypal personality disorder has odd beliefs and eccentricity without sustained psychosis.',
    },
    vs: 'ps_schizo',
  },
  {
    id: 'ps_schizoaffective', name: 'Schizoaffective disorder', chapter: 'psy-psychosis', tag: 'Mood episodes + 2 weeks psychosis alone',
    s: 'A 34-year-old woman has had **two manic episodes and a major depressive episode** in 5 years. During her last admission **she kept hearing voices and believing she was a spy for 3 weeks after her mood had returned to normal**.',
    w: {
      'two manic episodes and a major depressive episode': 'Major mood episodes (manic or depressive) are part of the picture.',
      'she kept hearing voices and believing she was a spy for 3 weeks after her mood had returned to normal': 'Psychosis for at least 2 weeks WITHOUT a mood episode separates it from a mood disorder with psychotic features.',
    },
    x: 'Schizoaffective disorder shares features of schizophrenia and of mood disorders (MDD or bipolar disorder). To separate it from a mood disorder with psychotic features, the patient must have at least 2 weeks of psychotic symptoms without a manic or depressive episode.',
    hy: ['Schizoaffective disorder: mood episodes plus at least 2 weeks of psychosis WITHOUT mood symptoms.'],
    lookalikes: {
      ps_mdd_psychotic: 'MDD with psychotic features has psychosis ONLY during the depressive episodes.',
      ps_bipolar1: 'Bipolar I disorder can have psychosis, but only during mood episodes.',
      ps_schizo: 'Schizophrenia does not have major mood episodes as a prominent part of the illness.',
    },
    vs: 'ps_bipolar1',
  },
  {
    id: 'ps_delusional', name: 'Delusional disorder', chapter: 'psy-psychosis', tag: 'Fixed delusion > 1 month, function intact',
    s: 'A 52-year-old accountant has been **convinced for 2 years that his wife is having an affair**, despite no evidence, and checks her phone daily. He **works well, has friends and has no hallucinations or odd speech**. His wife now **shares his belief that their neighbour is spying on them**.',
    w: {
      'convinced for 2 years that his wife is having an affair': 'A fixed, non-bizarre delusion (here jealous type) lasting more than 1 month.',
      'works well, has friends and has no hallucinations or odd speech': 'Daily function is largely preserved apart from the effects of the delusion, and there are no other psychotic symptoms.',
      'shares his belief that their neighbour is spying on them': 'A delusion can be shared between people in a close relationship (folie a deux).',
    },
    x: 'Delusional disorder is one or more delusions lasting more than 1 month without a mood disorder or other psychotic symptoms. Apart from the effects of the fixed belief, function (including social life) is otherwise intact. It can be shared by people in close relationships (folie a deux).',
    hy: ['Delusional disorder: delusion for more than 1 month, no other psychotic symptoms, otherwise intact function; may be shared (folie a deux).'],
    lookalikes: {
      ps_paranoid: 'Paranoid personality disorder is pervasive distrust and suspicion, not a fixed false belief.',
      ps_schizo: 'Schizophrenia adds hallucinations, disorganisation and decline in function.',
      ps_ocd: 'OCD has intrusive thoughts the patient recognises as unwanted, not a fixed belief held with certainty.',
    },
    vs: 'ps_paranoid',
  },
  {
    id: 'ps_mdd_psychotic', name: 'Major depressive disorder with psychotic features', chapter: 'psy-psychosis', tag: 'Mood-congruent psychosis during MDE only',
    s: 'A 68-year-old man has 6 weeks of low mood, weight loss and early waking. He now **insists his bowels have rotted away and that he deserves to die for his sins**, and **hears a voice calling him worthless**. **When he was well, he never had such beliefs**.',
    w: {
      'insists his bowels have rotted away and that he deserves to die for his sins': 'Mood-congruent delusions follow depressive themes: guilt, nihilism, punishment, disease, death.',
      'hears a voice calling him worthless': 'Hallucinations can occur, again with depressive content.',
      'When he was well, he never had such beliefs': 'Psychosis occurs only during the depressive episode, unlike schizoaffective disorder.',
    },
    x: 'MDD with psychotic features is major depression plus hallucinations or delusions. The psychotic features are usually mood-congruent (inadequacy, guilt, punishment, nihilism, disease or death) and occur only during the depressive episode. Treatment is an antidepressant with an atypical antipsychotic, or ECT.',
    hy: ['MDD with psychotic features: mood-congruent delusions only during the episode; treat with antidepressant plus antipsychotic, or ECT.'],
    lookalikes: {
      ps_schizoaffective: 'Schizoaffective disorder has at least 2 weeks of psychosis without mood symptoms.',
      ps_mdd: 'Major depressive disorder without psychotic features has no delusions or hallucinations.',
      ps_delusional: 'Delusional disorder has a fixed delusion without a depressive episode.',
    },
    vs: 'ps_schizoaffective',
  },
];
