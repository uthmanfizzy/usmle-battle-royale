// Sentence boundaries in recall notes include quoted replies and bacterial initials.
export function sentences(text) {
  return text.trim()
    .replace(/\b(?:Dr|Mr|Mrs|Ms|St|vs|e\.g|i\.e|approx|Fig|No)\.(?=\s+\S)|\b[A-Z]\.(?=\s+[a-z])/g,
      word => word.slice(0, -1) + '\uE000')
    .split(/(?<=[.!?]["'”’)]?)\s+|\n+/)
    .filter(Boolean).map(s => s.replaceAll('\uE000', '.'));
}

const finish = text => /[.!?]["'”’)]?$/.test(text) ? text : text + '.';

// Give short recalls a way to work through the question when no additional
// explanation is available. Match the task being asked before the discipline.
const reasoning = [
  [/sensitivity|specificity|predictive value/i, 'Identify the denominator first. Is the question grouping people by disease status or by test result?'],
  [/odds ratio|relative risk|risk ratio|confidence interval/i, 'Identify the reference group before interpreting the estimate. Reversing the comparison changes the direction of the effect.'],
  [/crossover|drug and (?:the )?placebo at different times|washout/i, 'Compare the treatment periods within each person and consider whether the first treatment could still affect the second period.'],
  [/study design|type of study|cohort|case.control|design\?/i, 'Check how participants entered the study. Selection by exposure and selection by outcome answer different questions.'],
  [/statistical test|t.test|anova|which test compares/i, 'Determine whether the outcome is a category or a measurement, then check whether the observations are paired.'],
  [/inheritance|pedigree|inherited|carrier probability/i, 'Trace the trait through each parent separately, including relatives who could carry the allele without showing the trait.'],
  [/defense mechanism/i, 'Identify the feeling the person is trying to manage and what happens to that feeling in the response.'],
  [/best response|what (should|would) you say|physician say|how (should|do) you respond/i, 'Identify the concern behind the patient’s words before evaluating the proposed replies.'],
  [/enzyme.*(defect|deficient|missing|blocked)|enzyme deficiency/i, 'Trace the pathway from the accumulating substrate to the product that the deficient enzyme would normally make.'],
  [/mechanism of action|how does .* work|drug target/i, 'Separate the drug’s immediate target from the downstream effect that changes the patient’s symptoms.'],
  [/nerve.*(injur|damage|lesion)|which nerve|nerve supply|innervat/i, 'Map the lost movement to its muscle and use any sensory loss to narrow the site of injury.'],
  [/artery|arterial supply|blood supply/i, 'Locate the affected tissue first, then trace its blood supply back to the parent vessel.'],
  [/embryonic|embryologic|derived from|derivative|pharyngeal (arch|pouch)/i, 'Work backwards from the mature structure to its embryonic origin.'],
  [/acid.base|metabolic acidosis|respiratory alkalosis/i, 'Compare the direction of the pH change with the changes in bicarbonate and carbon dioxide to separate the primary process from compensation.'],
  [/murmur/i, 'Use the timing in the cardiac cycle first, then check the site where the sound is loudest and where it travels.'],
  [/brainstem|tract lesion|where is the lesion|localize/i, 'Map each deficit to a pathway and check which side of the crossing could account for the findings together.'],
  [/diagnosis|most likely disorder/i, 'Use the time course and the most specific finding together to distinguish the closest competing diagnosis.'],
  [/next step|management|what should.*do/i, 'Check what has already been established and which problem the next action needs to address.'],
  [/dose|half.life|clearance|distribution volume/i, 'Identify the quantity being measured and check that the units in the answer match it.'],
  [/anticoagulant|drug interaction/i, 'Identify the original drug and the new exposure separately, then trace how their effects interact.'],
  [/tumou?rs?|neoplasm/i, 'Use the tissue of origin and the pattern of associated findings to distinguish the possibilities.'],
  [/landmark|fossa|foramen|passes through/i, 'Picture the boundaries of the space and identify which structures lie inside it or pass through it.'],
  [/\b(increases?|decreases?|rises?|falls?)\b/i, 'Identify the variable that changes first, then trace the direction of each downstream effect.'],
];

const subjects = [
  [/anatom|msk|musculoskeletal/i, 'Locate the structure relative to the nearest landmark and connect that position to its function.'],
  [/pharm/i, 'Link the drug to its target, then trace how that interaction produces the effect being tested.'],
  [/biochem/i, 'Place the molecule in its pathway and identify what happens immediately before and after that step.'],
  [/micro/i, 'Separate clues that identify the organism from clues that explain how it causes disease.'],
  [/immun/i, 'Identify the immune component involved and distinguish what activates it from what it does next.'],
  [/genet/i, 'Separate the change in genetic material from its effect on the expressed trait.'],
  [/stat/i, 'Identify the population being measured and the comparison the question asks you to make.'],
  [/ethic|psych/i, 'Distinguish what the person actually says or does from assumptions about their motives.'],
  [/physio|cardio|renal|pulm|resp|endo/i, 'Identify the initial physiological change before considering any compensatory response.'],
  [/path|heme|onco/i, 'Connect the underlying process to the specific finding that helps distinguish it from similar conditions.'],
];

function approach(q) {
  return reasoning.find(([pattern]) => pattern.test(q.q.slice(-110)))?.[1]
    || subjects.find(([pattern]) => pattern.test(q.s))?.[1]
    || 'Work backwards from the answer to the clue that distinguishes it from the closest alternative.';
}

function answerLine(q, answer) {
  const task = q.q.split(/[.!]\s+/).pop();
  const lead = [
    [/^(?:most likely |likely |what is the (?:most likely )?)?diagnosis\??$/i, 'The findings support a diagnosis of'],
    [/^(?:deficient |missing )?enzyme\?$/i, 'The enzyme to identify is'],
    [/^(?:which )?nerve\?$/i, 'The nerve involved is'],
    [/^(?:which )?organism\?$/i, 'The organism that fits this presentation is'],
    [/^(?:which )?gene\?$/i, 'The gene implicated here is'],
    [/^inheritance\?$/i, 'The inheritance pattern is'],
    [/^mechanism\?$/i, 'The mechanism that explains this finding is'],
    [/^where (?:is|does)|^location\?$/i, 'The relevant location is'],
  ].find(([pattern]) => pattern.test(task))?.[1];
  if (/^["“]/.test(answer)) return 'The best response here is ' + answer;
  return (lead || 'The best match for this question is') + ' “' + answer + '”';
}

const expanded = {
  's1-2014-723': 'The action potential is regenerated at the nodes of Ranvier. Voltage-gated Na+ channels open at each node and allow sodium to enter the axon. This repeated depolarization from node to node is called saltatory conduction.',
  's1-x112-1': 'The smooth endoplasmic reticulum contains cytochrome P450 enzymes involved in drug metabolism. These enzymes chemically modify drugs, often by oxidation. The key distinction is that the question asks for the organelle housing the enzymes, so the answer is the smooth endoplasmic reticulum.',
  's1-x112-3': 'GFAP stands for glial fibrillary acidic protein. It is an intermediate filament protein found in astrocytes. Staining for GFAP highlights the astrocytic cytoskeleton and helps identify these cells in tissue.',
};

// reviewFacts contains supplementary material from the existing HY, MW
// Concise and recall banks, indexed by original paper and unshuffled index.
export function explanationLines(q, key, reviewFacts) {
  if (Object.hasOwn(expanded, key)) return sentences(expanded[key]);
  const lines = sentences(q.why).map(finish);
  if (lines.length >= 3) return lines;
  if (lines.length === 1 && !/\b(is|was|has|are|can|will|does|it|they|he|she|causes|blocks|inhibits|gives|needs|means|produces|makes|leads|shows|binds|forms|occurs|uses|acts|lacks|reduces|raises|lowers|increases|decreases)\b/i.test(lines[0]) && lines[0].split(/\s+/).length <= 5 && !/[?!=:→]/.test(lines[0])) {
    lines[0] = 'The key association to remember is “' + lines[0].replace(/\.$/, '') + '”.';
  }
  const split = key.lastIndexOf('-');
  const entry = reviewFacts?.papers[key.slice(0, split)]?.[key.slice(split + 1)];
  if (entry) {
    const [index, kind] = entry;
    const fact = sentences(reviewFacts.facts[index]);
    fact[0] = ['', 'Related concept — ', 'Compare with another option — '][kind] + fact[0];
    lines.push(...fact);
  }
  if (lines.length < 3) {
    const answer = q.o[q.a].trim();
    const words = text => ' ' + text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
    if (lines.length === 1 || !words(q.why).includes(words(answer))) {
      lines.unshift(...sentences(finish(answerLine(q, answer))));
    }
  }
  if (lines.length < 3) lines.push(...sentences(approach(q)));

  return lines;
}
