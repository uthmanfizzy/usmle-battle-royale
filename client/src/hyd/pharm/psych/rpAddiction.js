/**
 * HY Pharmacology · Psychiatry — drugs for alcohol, opioid and nicotine
 * use, and for Wernicke encephalopathy. The answer is the drug.
 * Format: see ./index.js. All wording is original.
 */
export default [
  // ── Alcohol ────────────────────────────────────────────────────────────
  {
    id: 'rp_naltrexone', name: 'Naltrexone', chapter: 'rp-addict', tag: 'Opioid receptor antagonist',
    ask: 'Which drug is the best choice?',
    s: 'A 45-year-old man with **alcohol use disorder** wants help with **strong cravings**. His **liver enzymes are normal**, his **creatinine is high (CKD stage 4)**, and he **takes no opioids**.',
    w: {
      'alcohol use disorder': 'Medicines reduce relapse alongside counselling and support groups.',
      'strong cravings': 'Blocking opioid receptors blunts the reward from drinking.',
      'liver enzymes are normal': 'Naltrexone can harm the liver, so normal liver function makes it safe.',
      'creatinine is high (CKD stage 4)': 'Acamprosate is cleared by the kidneys and should be avoided.',
      'takes no opioids': 'Naltrexone would trigger withdrawal in someone using opioids.',
    },
    x: 'Naltrexone blocks mu-opioid receptors, so alcohol gives less of a reward and cravings fall. It is avoided in liver failure and in anyone taking opioids. Acamprosate is the alternative when the liver is bad, but it is cleared by the kidneys, so it is wrong for him.',
    hy: ['Naltrexone mechanism: long-acting opioid receptor antagonist.', 'Uses: alcohol use disorder and opioid relapse prevention after detox.', 'Avoid naltrexone in: liver failure and current opioid use.', 'Avoid acamprosate in: kidney failure.'],
    lookalikes: {
      rp_acamprosate: 'Acamprosate is cleared by the kidneys and should be avoided in severe CKD.',
      rp_disulfiram: 'Disulfiram deters drinking with a nasty reaction but does not reduce cravings.',
      rp_naloxone: 'Naloxone is short-acting and used to reverse an overdose, not for cravings.',
    },
    vs: 'rp_acamprosate',
  },
  {
    id: 'rp_acamprosate', name: 'Acamprosate', chapter: 'rp-addict', tag: 'NMDA modulator',
    ask: 'Which drug is the best choice?',
    s: 'A 52-year-old woman with **alcohol use disorder and cirrhosis** has been **sober for 2 weeks** after detox and wants a medicine to **stay abstinent**. Her **kidney function is normal**. She takes **oxycodone for chronic pain**.',
    w: {
      'alcohol use disorder and cirrhosis': 'Naltrexone is best avoided in severe liver disease.',
      'sober for 2 weeks': 'Acamprosate is started after abstinence to maintain it.',
      'stay abstinent': 'The drug eases the restlessness and unease of early sobriety.',
      'kidney function is normal': 'Acamprosate is cleared by the kidneys, so normal function is needed.',
      'oxycodone for chronic pain': 'Naltrexone would block her painkiller and cause withdrawal.',
    },
    x: 'Acamprosate is thought to calm the overactive glutamate (NMDA) system left behind when someone stops drinking. It helps maintain abstinence. It is not processed by the liver, so it is safe in cirrhosis, but it is cleared by the kidneys and must be avoided in kidney failure.',
    hy: ['Acamprosate mechanism: modulates NMDA glutamate signalling.', 'Best for: maintaining abstinence in liver disease or opioid users.', 'Avoid in: kidney failure.', 'Liver: not metabolised there, so safe in cirrhosis.'],
    lookalikes: {
      rp_naltrexone: 'Naltrexone is risky in cirrhosis and blocks her oxycodone.',
      rp_disulfiram: 'Disulfiram can harm the liver and needs a very motivated patient.',
      rp_lorazepam: 'Benzodiazepines treat withdrawal, not long-term abstinence.',
    },
    vs: 'rp_naltrexone',
  },
  {
    id: 'rp_disulfiram', name: 'Disulfiram', chapter: 'rp-addict', tag: 'Aldehyde dehydrogenase blocker',
    ask: 'Which drug is he most likely taking?',
    s: 'A 40-year-old man takes a drug to **help him stay off alcohol**. At a wedding he **drinks one glass of champagne** and within minutes has **flushing, a throbbing headache, nausea, vomiting and a racing heart**.',
    w: {
      'help him stay off alcohol': 'This drug deters drinking rather than reducing craving.',
      'drinks one glass of champagne': 'Even a small amount of alcohol triggers the reaction.',
      'flushing, a throbbing headache, nausea, vomiting and a racing heart': 'Acetaldehyde builds up and causes this unpleasant reaction.',
    },
    x: 'Disulfiram blocks aldehyde dehydrogenase, so acetaldehyde from alcohol builds up. Drinking then causes flushing, headache, nausea, vomiting and a fast heart. The fear of this reaction conditions the person to avoid alcohol. It only works if taken reliably.',
    hy: ['Disulfiram mechanism: blocks aldehyde dehydrogenase.', 'What builds up: acetaldehyde.', 'Drugs causing a similar reaction with alcohol: metronidazole, some cephalosporins, sulfonylureas.', 'Who it suits: a highly motivated patient, ideally with supervised dosing.'],
    lookalikes: {
      rp_naltrexone: 'Naltrexone lowers cravings and does not cause a reaction when drinking.',
      rp_acamprosate: 'Acamprosate eases early sobriety without any alcohol reaction.',
      rp_metronidazole: 'Metronidazole causes a similar reaction but is an antibiotic, not a treatment for alcohol use.',
    },
    vs: 'rp_metronidazole',
  },
  {
    id: 'rp_metronidazole', name: 'Metronidazole', chapter: 'rp-addict', tag: 'Disulfiram-like antibiotic',
    ask: 'Which drug most likely caused this?',
    s: 'A 30-year-old woman is treated for **bacterial vaginosis with a fishy discharge and clue cells**. On day 2 she **has two glasses of wine** and develops **flushing, vomiting and a pounding headache**.',
    w: {
      'bacterial vaginosis with a fishy discharge and clue cells': 'Bacterial vaginosis is treated with metronidazole.',
      'has two glasses of wine': 'Alcohol interacts with this antibiotic.',
      'flushing, vomiting and a pounding headache': 'This is a disulfiram-like reaction from acetaldehyde build-up.',
    },
    x: 'Metronidazole can cause a disulfiram-like reaction with alcohol: flushing, nausea, vomiting and headache. Patients should avoid alcohol during treatment and for a few days after. It is used for bacterial vaginosis, trichomonas, giardia and anaerobes.',
    hy: ['Drugs with a disulfiram-like reaction: metronidazole, some cephalosporins, sulfonylureas, griseofulvin.', 'Metronidazole uses: bacterial vaginosis, trichomonas, giardia, C. difficile, anaerobes.', 'Advice: no alcohol during treatment and for a few days after.', 'Other side effect: metallic taste.'],
    lookalikes: {
      rp_disulfiram: 'Disulfiram causes the same reaction, but it is given on purpose for alcohol use, not for infection.',
      rp_vancomycin: 'Vancomycin does not react with alcohol.',
      rp_naltrexone: 'Naltrexone reduces cravings and causes no reaction with alcohol.',
    },
    vs: 'rp_disulfiram',
  },
  {
    id: 'rp_thiamine', name: 'Thiamine', chapter: 'rp-addict', tag: 'Vitamin B1',
    ask: 'Which should be given first?',
    s: 'A 50-year-old man with **heavy alcohol use** is found **confused and wandering**. He has **nystagmus and cannot move his eyes outward**, and he **walks with a wide, unsteady gait**. His **glucose is 55**.',
    w: {
      'heavy alcohol use': 'Poor diet and poor absorption cause thiamine deficiency.',
      'confused and wandering': 'Confusion is part of the Wernicke triad.',
      'nystagmus and cannot move his eyes outward': 'Eye movement problems (ophthalmoplegia) are part of the triad.',
      'walks with a wide, unsteady gait': 'Ataxia completes the triad.',
      'glucose is 55': 'He needs glucose too, but thiamine must come first.',
    },
    x: 'This is Wernicke encephalopathy from thiamine deficiency: confusion, eye movement problems and ataxia. Glucose metabolism uses up thiamine, so giving dextrose first can make it worse. Give IV thiamine before (or with) glucose. Untreated, it can progress to Korsakoff syndrome with permanent memory loss.',
    hy: ['Wernicke triad: confusion, ophthalmoplegia, ataxia.', 'Order of treatment: IV thiamine before glucose.', 'Why: glucose metabolism uses thiamine and can worsen the deficit.', 'Korsakoff syndrome: lasting memory loss with confabulation.'],
    lookalikes: {
      rp_lorazepam: 'Benzodiazepines treat alcohol withdrawal, not thiamine deficiency.',
      rp_naloxone: 'Naloxone reverses opioids; he has no sign of opioid overdose.',
      rp_acamprosate: 'Acamprosate supports long-term sobriety, not an acute deficiency.',
    },
    vs: 'rp_lorazepam',
  },

  // ── Opioids ────────────────────────────────────────────────────────────
  {
    id: 'rp_methadone', name: 'Methadone', chapter: 'rp-addict', tag: 'Long-acting full opioid agonist',
    ask: 'Which drug is she most likely taking?',
    s: 'A 34-year-old woman in recovery from **heroin use** takes a **once-daily oral full opioid agonist** that she **collects from a licensed clinic** each morning. Her **ECG shows a long QT**.',
    w: {
      'heroin use': 'Long-term maintenance cuts relapse, overdose and infection.',
      'once-daily oral full opioid agonist': 'A long half-life allows once-daily dosing without highs and lows.',
      'collects from a licensed clinic': 'Methadone for opioid use disorder is dispensed in specialist programmes.',
      'ECG shows a long QT': 'Methadone prolongs the QT interval.',
    },
    x: 'Methadone is a long-acting full mu-opioid agonist taken by mouth once a day. It prevents withdrawal and cravings without the highs and crashes of heroin, so it is used for supervised withdrawal and long-term maintenance. It can prolong QT and depress breathing.',
    hy: ['Methadone: long-acting oral full opioid agonist.', 'Uses: opioid withdrawal and long-term maintenance.', 'Side effect to check: long QT.', 'Risks of injecting drugs: HIV, hepatitis B and C, right-sided endocarditis.'],
    lookalikes: {
      rp_buprenorphine: 'Buprenorphine is a partial agonist with a ceiling on breathing depression.',
      rp_naltrexone: 'Naltrexone blocks opioids and would cause withdrawal.',
      rp_naloxone: 'Naloxone is a short-acting antagonist for overdose.',
    },
    vs: 'rp_buprenorphine',
  },
  {
    id: 'rp_buprenorphine', name: 'Buprenorphine', chapter: 'rp-addict', tag: 'Partial opioid agonist',
    ask: 'Which drug most likely caused this?',
    s: 'A 28-year-old man **used heroin 2 hours ago**. He is given a **sublingual film for opioid use disorder**. Within 30 minutes he has **yawning, runny nose, goosebumps, cramps and dilated pupils**.',
    w: {
      'used heroin 2 hours ago': 'A full agonist is still on his receptors.',
      'sublingual film for opioid use disorder': 'Buprenorphine is given under the tongue.',
      'yawning, runny nose, goosebumps, cramps and dilated pupils': 'These are signs of opioid withdrawal.',
    },
    x: 'Buprenorphine is a partial mu agonist that binds very tightly. It pushes off a full agonist like heroin but switches the receptor on less, so a recent user suddenly gets less effect: precipitated withdrawal. It should be started only once mild withdrawal has begun.',
    hy: ['Buprenorphine: high-affinity partial mu agonist.', 'Why it can cause withdrawal: it displaces full agonists but activates the receptor less.', 'When to start it: once mild withdrawal has begun.', 'Safety advantage: a ceiling on breathing depression.'],
    lookalikes: {
      rp_methadone: 'Methadone is a full agonist and would not cause withdrawal.',
      rp_naloxone: 'Naloxone also triggers withdrawal, but it is a pure antagonist given for overdose.',
      rp_naltrexone: 'Naltrexone is an oral antagonist given only after detox.',
    },
    vs: 'rp_naloxone',
  },
  {
    id: 'rp_naloxone', name: 'Naloxone', chapter: 'rp-addict', tag: 'Short-acting opioid antagonist',
    ask: 'Which drug should be given now?',
    s: 'A 22-year-old man is found **unresponsive in a toilet with a needle nearby**. His **breathing rate is 4 a minute** and his **pupils are pinpoint**. Paramedics give a drug **as a nasal spray**.',
    w: {
      'unresponsive in a toilet with a needle nearby': 'The scene suggests opioid overdose.',
      'breathing rate is 4 a minute': 'Opioids suppress the brainstem breathing centre.',
      'pupils are pinpoint': 'Opioids constrict the pupils.',
      'as a nasal spray': 'Naloxone can be given IV, IM or intranasally.',
    },
    x: 'Naloxone is a short-acting opioid antagonist. It quickly pushes opioids off mu receptors, reversing breathing and brain depression. Because it wears off faster than many opioids, patients must be watched and may need repeat doses.',
    hy: ['Opioid overdose triad: coma, slow breathing, pinpoint pupils.', 'Antidote: naloxone (IV, IM or nasal).', 'Watch out: it may wear off before the opioid, so repeat doses may be needed.', 'Long-acting oral antagonist for relapse prevention: naltrexone.'],
    lookalikes: {
      rp_naltrexone: 'Naltrexone is long-acting and oral, for relapse prevention, not emergencies.',
      rp_buprenorphine: 'Buprenorphine is a partial agonist and would not reverse an overdose quickly.',
      rp_methylnaltrexone: 'Methylnaltrexone does not enter the brain, so it cannot reverse breathing depression.',
    },
    vs: 'rp_naltrexone',
  },
  {
    id: 'rp_methylnaltrexone', name: 'Methylnaltrexone', chapter: 'rp-addict', tag: 'Peripheral mu antagonist',
    ask: 'Which drug is the best choice?',
    s: 'A 70-year-old man with **bone metastases on high-dose morphine** has had **no bowel movement for 6 days** despite laxatives. His pain is well controlled, so the drug must **block opioid effects in the gut but not the brain**.',
    w: {
      'bone metastases on high-dose morphine': 'He needs his pain relief to stay intact.',
      'no bowel movement for 6 days': 'Opioids slow gut movement through gut mu receptors.',
      'block opioid effects in the gut but not the brain': 'A drug that cannot cross the blood-brain barrier spares pain relief.',
    },
    x: 'Methylnaltrexone is a mu-opioid antagonist that cannot cross the blood-brain barrier. It blocks opioid receptors in the gut, relieving constipation, while pain relief in the brain is untouched. Side effects are belly cramps and diarrhoea.',
    hy: ['Methylnaltrexone: mu antagonist that stays out of the brain.', 'Use: opioid-induced constipation.', 'Why pain relief is kept: it cannot cross the blood-brain barrier.', 'Side effects: abdominal pain, diarrhoea.'],
    lookalikes: {
      rp_naloxone: 'Naloxone enters the brain and would reverse his pain relief.',
      rp_naltrexone: 'Naltrexone also enters the brain and would block his morphine.',
      rp_tramadol: 'Tramadol is another opioid and would worsen constipation.',
    },
    vs: 'rp_naloxone',
  },

  // ── Nicotine ───────────────────────────────────────────────────────────
  {
    id: 'rp_varenicline', name: 'Varenicline', chapter: 'rp-addict', tag: 'Nicotinic partial agonist',
    ask: 'Which drug is she most likely taking?',
    s: 'A 48-year-old woman is **trying to quit smoking**. Her drug **partly stimulates the nicotine receptor**, so **cigarettes now feel less satisfying** and **withdrawal is milder**. She has **nausea and strange dreams**.',
    w: {
      'trying to quit smoking': 'Medicines double or triple quit rates.',
      'partly stimulates the nicotine receptor': 'A partial agonist at alpha-4 beta-2 nicotinic receptors gives a little stimulation.',
      'cigarettes now feel less satisfying': 'Occupying the receptor blunts the reward from smoking.',
      'withdrawal is milder': 'The partial stimulation eases cravings and withdrawal.',
      'nausea and strange dreams': 'Nausea and sleep disturbance are its common side effects.',
    },
    x: 'Varenicline is a partial agonist at nicotinic acetylcholine receptors. Its mild stimulation eases withdrawal, and by occupying the receptor it blocks the full reward of a cigarette. It is among the most effective quit-smoking drugs. Common side effects are nausea and sleep disturbance.',
    hy: ['Varenicline: partial agonist at the nicotinic receptor.', 'Two effects: less withdrawal and less reward from smoking.', 'Side effects: nausea, vivid dreams, insomnia.', 'Other quit-smoking options: nicotine replacement and bupropion.'],
    lookalikes: {
      rp_nicotine: 'Nicotine replacement is a full agonist that only replaces nicotine.',
      rp_bupropion: 'Bupropion helps quitting by blocking dopamine and noradrenaline reuptake, not nicotinic receptors.',
      rp_naltrexone: 'Naltrexone is not used first-line for smoking.',
    },
    vs: 'rp_nicotine',
  },
  {
    id: 'rp_nicotine', name: 'Nicotine replacement therapy', chapter: 'rp-addict', tag: 'Nicotinic agonist',
    ask: 'Which treatment is she using?',
    s: 'A 35-year-old woman who is quitting smoking wears a **24-hour skin patch** and **chews gum when cravings spike**. Both **deliver the same substance she got from cigarettes**, minus the tar. She has **mild skin irritation and a sore mouth**.',
    w: {
      '24-hour skin patch': 'A long-acting patch gives a steady background level.',
      'chews gum when cravings spike': 'Short-acting forms handle breakthrough cravings; combining them works best.',
      'deliver the same substance she got from cigarettes': 'Replacing nicotine prevents withdrawal while she breaks the habit.',
      'mild skin irritation and a sore mouth': 'Local irritation is the usual side effect.',
    },
    x: 'Nicotine replacement gives nicotine without smoke, stimulating nicotinic receptors to prevent withdrawal. A long-acting patch combined with a short-acting form (gum, lozenge, inhaler) works better than either alone. Side effects are local irritation and headache.',
    hy: ['How nicotine replacement works: full agonist at nicotinic receptors, preventing withdrawal.', 'Best approach: long-acting patch plus a short-acting form.', 'Side effects: skin or mouth irritation, headache.', 'Nicotine withdrawal: irritability, anxiety, poor concentration, increased appetite.'],
    lookalikes: {
      rp_varenicline: 'Varenicline is a partial agonist pill, not a patch and gum.',
      rp_bupropion: 'Bupropion is an antidepressant tablet that blocks reuptake.',
      rp_lisdex: 'Lisdexamfetamine is a stimulant for ADHD and binge eating.',
    },
    vs: 'rp_varenicline',
  },
];
