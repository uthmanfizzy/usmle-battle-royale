import original from './psych7.js';
import { conciseOf } from './concise.js';

// Psychiatry CMS Form 7 · Concise. Key, choices, labs, images and
// question IDs are the full form's (see concise.js).
const concise = {
  'cms-psych7-1': {
    stem: "A 14-year-old {{reads past bedtime and questions family rules||Normal individuation.}}; she is otherwise well.",
    explain: ["Arguing with rules and a later sleep schedule are normal parts of adolescence. Teaching the parents about normal development is the right step."],
    takeaway: "Teens' circadian rhythm shifts later.",
  },
  'cms-psych7-2': {
    stem: "A mother has {{distressing images of stabbing her son that she knows she would never act on||Ego-dystonic obsession.}}.",
    explain: ["Unwanted harm obsessions are OCD, not a danger sign. SSRIs such as paroxetine are first-line."],
    takeaway: "Add exposure and response prevention therapy.",
  },
  'cms-psych7-3': {
    stem: "An hour after {{IM haloperidol||Potent D2 block.}}, a woman has neck extension and upward eye deviation.",
    explain: ["Acute dystonia follows sudden dopamine blockade in the nigrostriatal pathway, leaving acetylcholine relatively in excess."],
    takeaway: "Treat with benztropine or diphenhydramine.",
  },
  'cms-psych7-4': {
    stem: "Since {{separating from his wife 3 weeks ago||Stressor.}}, a man is sad and sleeps poorly but still enjoys friends.",
    explain: ["Distress after a stressor without full depressive criteria is adjustment disorder. His interest and hope are intact."],
    takeaway: "Supportive psychotherapy.",
  },
  'cms-psych7-5': {
    stem: "An 18-year-old believes {{a rock star fathered her child and speaks to her through the news||Grandiose delusion.}}, with little sleep and spending sprees.",
    explain: ["Two months of decreased sleep, spending and irritability with grandiose delusions is mania. Psychosis can occur in bipolar I."],
    takeaway: "Treat with an antipsychotic or mood stabilizer.",
  },
  'cms-psych7-6': {
    stem: "An alcoholic has confusion, ataxia and {{bilateral lateral rectus palsies||Ophthalmoplegia.}}.",
    explain: ["Wernicke encephalopathy is thiamine deficiency. Give IV thiamine before glucose."],
    takeaway: "Classic triad is often incomplete.",
  },
  'cms-psych7-7': {
    stem: "A paranoid, grandiose man {{recently bought a handgun||Lethal means.}} but has made no threats.",
    explain: ["Removing firearms is the most effective way to reduce risk. Safety contracts are unreliable."],
    takeaway: "Ask about guns in any risk assessment.",
  },
  'cms-psych7-8': {
    stem: "A student {{must go back to check no one was hurt||Checking compulsion.}} after stairs or bumps.",
    explain: ["Harm obsessions relieved by checking are OCD. Avoidance follows."],
    takeaway: "CBT with exposure and response prevention.",
  },
  'cms-psych7-9': {
    stem: "A sexually active 14-year-old says {{\"It could not happen to me\"||Personal fable.}}.",
    explain: ["Teens often feel invulnerable, leading to risk-taking. It is a normal developmental feature."],
    takeaway: "Counsel on contraception directly.",
  },
  'cms-psych7-10': {
    stem: "An unresponsive teen has {{pinpoint pupils and 9 breaths per minute||Opioid triad.}}.",
    explain: ["Miosis, respiratory depression and coma point to opioids. Benzodiazepines rarely cause miosis."],
    takeaway: "Give naloxone.",
  },
  'cms-psych7-11': {
    stem: "Four days after surgery, a woman on {{meperidine||Normeperidine toxicity.}} is disoriented and paranoid.",
    explain: ["Meperidine's metabolite accumulates and causes delirium and seizures, especially in older adults."],
    takeaway: "Avoid meperidine.",
  },
  'cms-psych7-12': {
    stem: "A woman has {{3 years of pain in many sites seen by a dozen doctors||Multiple somatic complaints.}}.",
    explain: ["Somatic symptom disorder is excessive preoccupation with symptoms. Regular visits with one doctor help."],
    takeaway: "Avoid unnecessary tests.",
  },
  'cms-psych7-13': {
    stem: "A 74-year-old {{sleeps soundly 11:30 pm–5 am||Normal for age.}}.",
    explain: ["Sleep shortens and becomes lighter with age. He functions well."],
    takeaway: "Avoid sedatives in older adults.",
  },
  'cms-psych7-14': {
    stem: "A man {{fears embarrassment when speaking, eating or signing in public||Scrutiny fear.}}.",
    explain: ["Social anxiety disorder is fear of scrutiny across social settings. It leads to avoidance."],
    takeaway: "Treat with SSRIs and CBT.",
  },
  'cms-psych7-15': {
    stem: "A woman on {{her third ED visit for injuries in 6 months||Pattern of trauma.}} says she is clumsy.",
    explain: ["Suspected intimate partner violence calls for a private safety plan. Reporting depends on state law and her consent."],
    takeaway: "Ask privately and document.",
  },
  'cms-psych7-16': {
    stem: "A man on {{risperidone||D2 block raises prolactin.}} has erectile dysfunction and gynecomastia.",
    explain: ["Risperidone strongly raises prolactin, lowering testosterone. Switch to a prolactin-sparing agent."],
    takeaway: "Aripiprazole lowers prolactin.",
  },
  'cms-psych7-17': {
    stem: "A boy with {{mucopolysaccharidosis||Upper airway narrowing.}} snores and falls asleep in class.",
    explain: ["Airway narrowing causes OSA. Polysomnography diagnoses it."],
    takeaway: "Sedatives worsen OSA.",
  },
  'cms-psych7-18': {
    stem: "An 82-year-old has {{2 months of insomnia, fatigue and withdrawal||Depressive episode.}}.",
    explain: ["Depression in older adults presents with withdrawal and somatic symptoms. Aging does not cause it."],
    takeaway: "Screen older adults with GDS.",
  },
  'cms-psych7-19': {
    stem: "A man believes {{he has special healing powers||Grandiose delusion.}} but has no mood symptoms.",
    explain: ["A fixed delusion for over a month without other psychosis or mood episodes is delusional disorder."],
    takeaway: "Function is preserved.",
  },
  'cms-psych7-20': {
    stem: "A boy with autism traits has {{large ears, head and testes||Fragile X.}}.",
    explain: ["FMR1 CGG expansion causes fragile X. It is X-linked."],
    takeaway: "Most common inherited intellectual disability.",
  },
  'cms-psych7-21': {
    stem: "After a minor crash, a woman has {{left-sided loss of every sense and movement||Nonanatomic pattern.}}.",
    explain: ["Deficits in all senses on one side do not match neural anatomy. Reflexes are normal."],
    takeaway: "Conversion disorder follows stress.",
  },
  'cms-psych7-22': {
    stem: "A woman got {{six new piercings in 3 weeks||Impulsivity.}} and speaks rapidly. She says, \"I want to make some changes in my life. I know your sister is a designer, and I love design.",
    explain: ["Hypomania after past depression means bipolar disorder. Bupropion may have unmasked it."],
    takeaway: "Screen for bipolar disorder before antidepressants.",
  },
  'cms-psych7-23': {
    stem: "A woman {{ran out of lorazepam early||Abrupt stop.}} and has tremor, sweating and racing heart.",
    explain: ["Benzodiazepine withdrawal reflects reduced GABA activity. It can cause seizures."],
    takeaway: "Taper slowly.",
  },
  'cms-psych7-24': {
    stem: "A woman taking {{diphenhydramine nightly||Anticholinergic.}} has new constipation.",
    explain: ["Antihistamines slow gut motility. Stopping the drug is first."],
    takeaway: "Suggest sleep hygiene instead.",
  },
  'cms-psych7-25': {
    stem: "A man's voices worsen after {{critical arguments with his parents||High expressed emotion.}}.",
    explain: ["Family criticism raises relapse risk. Family therapy reduces it."],
    takeaway: "Psychoeducation for families.",
  },
  'cms-psych7-26': {
    stem: "A competent man {{wants to stop dialysis||Autonomy.}}.",
    explain: ["A patient with capacity may stop life-sustaining treatment. Proxies act only if he lacks capacity."],
    takeaway: "Offer palliative care.",
  },
  'cms-psych7-27': {
    stem: "A woman {{fears a mole is cancer despite a negative biopsy||Illness worry.}}.",
    explain: ["Illness anxiety disorder is worry about disease with few symptoms. Reassurance does not help."],
    takeaway: "Somatic symptom disorder has prominent symptoms.",
  },
  'cms-psych7-28': {
    stem: "A woman on lithium for 20 years has {{Na⁺ 150 with dilute urine||Nephrogenic DI.}}. Labs are shown.",
    explain: ["Lithium makes the collecting duct resist ADH. Dehydration and hypernatremia cause confusion."],
    takeaway: "Amiloride treats lithium DI.",
  },
  'cms-psych7-29': {
    stem: "A man {{cannot stop drinking 6–8 beers nightly||Alcohol use disorder.}}.",
    explain: ["Naltrexone reduces heavy drinking. It suits patients still drinking."],
    takeaway: "Acamprosate if liver disease.",
  },
  'cms-psych7-30': {
    stem: "Two weeks after {{being fired||Stressor.}}, a man has paranoia and voices.",
    explain: ["Psychosis lasting under a month after a stressor is brief psychotic disorder."],
    takeaway: "Full recovery is expected.",
  },
  'cms-psych7-31': {
    stem: "A prisoner with endocarditis {{refuses treatment||High-stakes refusal.}}.",
    explain: ["Assess decision-making capacity first. Prison status does not remove his rights."],
    takeaway: "Capacity is decision-specific.",
  },
  'cms-psych7-32': {
    stem: "An 87-year-old {{on lorazepam is tired, anxious and eating poorly||Depression with anxiety.}}.",
    explain: ["Benzodiazepines cause falls and confusion in older adults. Mirtazapine treats depression, sleep and appetite."],
    takeaway: "Beers criteria warn against benzodiazepines.",
  },
  'cms-psych7-33': {
    stem: "An unresponsive woman has {{glucose 20 and low C-peptide||Exogenous insulin.}}.",
    explain: ["Injected insulin raises insulin but suppresses C-peptide. Insulinoma raises both."],
    takeaway: "Sulfonylureas raise both too.",
  },
  'cms-psych7-34': {
    stem: "A woman {{cannot insert tampons or a speculum||Pelvic floor spasm.}}.",
    explain: ["Vaginismus is involuntary muscle contraction preventing penetration."],
    takeaway: "Pelvic floor therapy and dilators.",
  },
  'cms-psych7-35': {
    stem: "At a party, a man becomes violent with {{horizontal nystagmus and myoclonus||PCP.}}.",
    explain: ["PCP causes nystagmus, violence and hyperthermia. Naloxone does not help."],
    takeaway: "Benzodiazepines for agitation.",
  },
  'cms-psych7-36': {
    stem: "A woman is {{euphoric, hypersexual and demanding a luxury car||Mania.}}.",
    explain: ["Elevated mood with grandiosity and disinhibition is mania. Histrionic PD is lifelong, not episodic."],
    takeaway: "Mood stabilizers or antipsychotics.",
  },
  'cms-psych7-37': {
    stem: "A febrile man is {{drowsy, disoriented and seeing mice||Acute confusion.}}.",
    explain: ["Delirium fluctuates with poor attention. Fever points to a medical cause."],
    takeaway: "Treat the underlying illness.",
  },
  'cms-psych7-38': {
    stem: "A boy {{expelled from two day cares||Hyperactivity.}} has frequent accidents.",
    explain: ["Accidents reflect impulsivity. Parent and teacher scales confirm ADHD."],
    takeaway: "Stimulants are first-line.",
  },
  'cms-psych7-39': {
    stem: "A woman believes {{neighbors follow her to each new home||Persecutory delusion.}} but works steadily.",
    explain: ["One fixed delusion without decline is delusional disorder."],
    takeaway: "Antipsychotics help some.",
  },
  'cms-psych7-40': {
    stem: "A woman doing well on {{fluoxetine 40 mg||SSRI.}} has low libido.",
    explain: ["Lowering the dose can relieve sexual side effects. Citalopram has the same effect."],
    takeaway: "Bupropion is an alternative.",
  },
  'cms-psych7-41': {
    stem: "A woman has {{unexpected attacks of chest pain and fear of going crazy||Panic attacks.}}.",
    explain: ["Panic disorder patients are sensitive to lactate and CO2. Infusions can trigger attacks."],
    takeaway: "Treat with SSRIs and CBT.",
  },
  'cms-psych7-42': {
    stem: "A man {{acts out violent dreams||REM without atonia.}} and does not recall it.",
    explain: ["REM sleep behavior disorder lacks atonia. Polysomnography confirms."],
    takeaway: "Watch for later Parkinson disease.",
  },
  'cms-psych7-43': {
    stem: "A boy {{argues, defies rules and blames others||Defiance.}} with little supervision.",
    explain: ["ODD is defiance without serious violations. Parent training is first-line."],
    takeaway: "Conduct disorder violates others' rights.",
  },
  'cms-psych7-44': {
    stem: "A veteran with {{PTSD symptoms||Trauma.}} ejaculates within seconds.",
    explain: ["Paroxetine treats PTSD and delays ejaculation."],
    takeaway: "SSRIs treat both.",
  },
  'cms-psych7-45': {
    stem: "A man {{claims to be a god||Grandiose delusion.}} with rapid speech and playful wordplay.",
    explain: ["Grandiosity, pressured speech and wordplay suggest mania. He is oriented, so not delirium."],
    takeaway: "Bipolar I includes psychotic mania.",
  },
  'cms-psych7-46': {
    stem: "A week after {{rape||Trauma.}}, a teen has flashbacks, numbness and derealization.",
    explain: ["Symptoms within a month of trauma are acute stress disorder."],
    takeaway: "PTSD after a month.",
  },
  'cms-psych7-47': {
    stem: "A paranoid woman has {{stained, decayed teeth and skin picking||Meth signs.}}.",
    explain: ["Methamphetamine causes paranoia, tachycardia and dental decay."],
    takeaway: "Meth mouth.",
  },
  'cms-psych7-48': {
    stem: "A woman on probation {{threatened her boyfriend with a gun||Disregard for others.}}.",
    explain: ["Antisocial PD needs conduct problems before 15 and adult disregard for others."],
    takeaway: "Women can have antisocial PD.",
  },
  'cms-psych7-49': {
    stem: "A man has memory loss, {{a slow gait with freezing||Gait apraxia.}} and urgency.",
    explain: ["NPH triad: wet, wobbly, wacky. Large ventricles on imaging."],
    takeaway: "Lumbar tap test predicts shunt benefit.",
  },
  'cms-psych7-50': {
    stem: "A boy is {{irritable, withdrawn and wishes he were dead||Depression.}}.",
    explain: ["Children with MDD often show irritability. Suicidal statements need assessment."],
    takeaway: "Fluoxetine plus CBT.",
  },
};

export default conciseOf(original, concise);
