'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "buprenorphine",
    dx: "Buprenorphine",
    page: 985,
    exp: "p052_0",
    finding: "Partial agonism at high-affinity mu receptors",
    contrast: "A high-affinity partial opioid agonist can displace a full agonist while providing less receptor activation.",
    take: "High affinity and partial activity explain precipitated withdrawal.",
    first: "A patient starting maintenance therapy for opioid use disorder receives a sublingual medication with a ceiling effect on respiratory depression. Which active opioid best fits?",
    clue: "The ceiling reduces risk but cannot eliminate respiratory depression.",
    reason: "A high-affinity partial opioid agonist can displace a full agonist while providing less receptor activation.",
    second: "During a standard induction a patient still under the effects of a full opioid agonist develops sudden withdrawal after the first sublingual maintenance dose. What property explains this despite some opioid activity?",
    link: "Receptor occupancy increases while net opioid signalling falls.",
    follow: "Strong receptor binding displaces a full agonist, but partial activation delivers a smaller signal and can abruptly provoke withdrawal."
  },
  {
    key: "methadone",
    dx: "Methadone",
    page: 985,
    exp: "p052_0",
    finding: "Full mu agonism with potential QT prolongation",
    contrast: "A long-acting full opioid agonist suppresses withdrawal but may delay cardiac repolarization.",
    take: "Remember the long-acting full agonist when reviewing QT risk.",
    first: "A patient attending an opioid treatment programme receives a long-acting oral full agonist. An ECG shows a newly prolonged corrected QT interval. Which drug fits?",
    clue: "A cardiac adverse effect narrows the choices.",
    reason: "A long-acting full opioid agonist suppresses withdrawal but may delay cardiac repolarization.",
    second: "An addiction specialist reviews a maintenance medicine after a patient reports syncope. It prevents withdrawal without a partial agonist ceiling. Which pharmacologic profile explains the ECG concern?",
    link: "Both receptor activity and repolarization matter.",
    follow: "Sustained full agonism controls withdrawal while effects on cardiac potassium currents can delay repolarization and predispose to arrhythmia."
  },
  {
    key: "naltrexone",
    dx: "Naltrexone",
    page: 985,
    exp: "p052_0",
    finding: "Longer-acting opioid antagonism for relapse prevention",
    contrast: "Opioid receptor blockade can prevent reinforcement after an adequate opioid-free interval.",
    take: "Distinguish maintenance blockade from emergency reversal.",
    first: "A patient has completed opioid withdrawal, remained opioid free for several weeks and wants a monthly injection that blocks opioid effects without stimulating the receptor. Which drug fits?",
    clue: "The goal is ongoing prevention after withdrawal has resolved.",
    reason: "Opioid receptor blockade can prevent reinforcement after an adequate opioid-free interval.",
    second: "A patient with opioid use disorder prefers a non-agonist maintenance strategy after medically supervised withdrawal. Which drug property makes an opioid-free interval essential before the planned monthly injection?",
    link: "Blocking receptors in someone still dependent can precipitate withdrawal.",
    follow: "A long-acting antagonist removes residual opioid signalling and can precipitate prolonged withdrawal in a person who remains physically dependent."
  },
  {
    key: "varenicline",
    dx: "Varenicline",
    page: 981,
    exp: "p048_0",
    finding: "Partial agonism at alpha4beta2 nicotinic receptors",
    contrast: "A nicotinic partial agonist reduces craving while limiting nicotine reward and can cause vivid dreams.",
    take: "Partial stimulation can ease craving and reduce reinforcement.",
    first: "A smoker starts a non-nicotine oral cessation drug. Cigarettes become less rewarding and unusually vivid dreams begin. The drug directly stimulates nicotinic receptors. Which agent fits?",
    clue: "The treatment acts directly at nicotine's binding site.",
    reason: "A nicotinic partial agonist reduces craving while limiting nicotine reward and can cause vivid dreams.",
    second: "A patient quitting tobacco is prescribed a medication that provides modest receptor activation while blunting the reward of a lapse. Which mechanism explains this dual effect?",
    link: "The same drug can stimulate a receptor and compete with a stronger agonist.",
    follow: "Partial stimulation reduces withdrawal while competition for binding sites limits the extra reward produced by nicotine."
  },
  {
    key: "bupropion",
    dx: "Bupropion",
    page: 981,
    exp: "p048_0",
    finding: "Reduced norepinephrine and dopamine reuptake",
    contrast: "An antidepressant used for smoking cessation lowers seizure threshold and is avoided in bulimia.",
    take: "Screen for seizure risk and current or prior bulimia or anorexia before bupropion.",
    first: "A patient with depression wants a smoking cessation tablet that also treats low mood. The clinician screens for seizure history and prior bulimia before prescribing. Which drug is being considered?",
    clue: "One medication has both indications.",
    reason: "An antidepressant used for smoking cessation lowers seizure threshold and is avoided in bulimia.",
    second: "An adult who smokes begins a non-nicotine antidepressant to reduce cravings. It has little direct serotonergic activity and can lower seizure threshold. Which mechanism characterizes this medicine?",
    link: "The antidepressant targets two catecholamines.",
    follow: "Inhibiting uptake of dopamine and norepinephrine distinguishes this antidepressant from direct nicotine receptor partial agonists."
  }
]);
