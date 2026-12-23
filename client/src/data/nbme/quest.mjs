import { questionText } from './exportQuestions.mjs';

const letter = i => String.fromCharCode(65 + i);
const clean = s => (s || '').replace(/\*+/g, '').replace(/\{\{([^|]+)\|\|.*?\}\}/g, '$1').trim();
export const fixes = {
  'Knowledge gap': 'Close the explanation and reconstruct the missing fact as cause → mechanism → finding. Recall it tomorrow.',
  'Incorrect reasoning': 'Write out each link from the first abnormal finding to your conclusion. Check the first unsupported link against the explanation.',
  'Confusion': 'Compare your two finalists. Name one finding that favors each and check which one the patient has.',
  'Careless error': 'Read the last line again. Check timing, negations and units before committing to an option.',
  'Lucky guess': 'Hide the options and explain the mechanism aloud. Try the follow-up without hints.',
  'Confident recall': 'Try predicting what would change if one key finding were reversed.',
};

export function suggest(right, confidence, reason) {
  if (/misread|overlooked|rushed|clicked|careless|missed the word|didn.t notice/i.test(reason)) return 'Careless error';
  if (right) return confidence === 'Sure' && !/guess|unsure|between|no idea/i.test(reason) ? 'Confident recall' : 'Lucky guess';
  if (/confus|mixed up|between|mistook|couldn.t distinguish/i.test(reason) || confidence === 'Between two') return 'Confusion';
  if (/forgot|didn.t know|no idea|guess|can.t remember/i.test(reason) || confidence === 'Guess') return 'Knowledge gap';
  return 'Incorrect reasoning';
}

// Hand-authored examples for older items without slide explanations.
const lessons = {
  'nbme-s1-1/b1-q01': {
    core: 'Pulmonary tuberculosis. Chronic wasting, hemoptysis and apical cavities suggest reactivation. Macrophage IL-12 → Th1 differentiation → interferon-γ → activated macrophages that form caseating granulomas.',
    why: [
      'New capillaries and fibroblasts describe granulation tissue in a healing wound. Look for a recently injured surface.',
      'Activated macrophages become epithelioid cells and fuse into giant cells around central caseous necrosis.',
      'Collagen replacing damaged tissue suggests mature scar formation after injury.',
      'A nonspecific chronic inflammatory infiltrate lacks the organized granulomas expected with this cavitary process.',
      'Neutrophil-rich exudate fits acute pyogenic pneumonia with abrupt fever and purulent sputum.',
    ],
    when: ['Healing wound', '', 'Late wound remodeling', 'Chronic inflammation with sustained antibody production', 'Acute bacterial pneumonia'],
    question: 'A patient taking infliximab develops fever and cavitary lung disease. Which cytokine normally maintains granulomas?',
    answer: 'TNF-α. Blocking it can disrupt granulomas and allow latent TB to reactivate.',
    takeaway: 'Granuloma = organized macrophages. Granulation tissue = new vessels and fibroblasts.',
  },
  'nbme-s1-1/b1-q02': {
    core: 'Suspected elder abuse or neglect. Look for injuries and malnutrition that the history fails to explain. Interview the patient privately and assess immediate safety.',
    question: 'A dependent older adult gives an inconsistent injury history while a caregiver answers every question. How can you obtain a safer history?',
    answer: 'Interview the patient alone, assess safety and follow local adult protective reporting requirements.',
    takeaway: 'Concern for abuse warrants assessment and protection even if the patient minimizes symptoms.',
  },
  'nbme-s1-1/b1-q03': {
    core: 'Malignancy promotes coagulation and bed rest slows venous flow. Hypercoagulability plus stasis → deep venous thrombosis → possible pulmonary embolism.',
    question: 'After hip surgery a patient develops sudden dyspnea and pleuritic pain. Where does a typical embolus originate?',
    answer: 'A proximal deep vein of the leg or pelvis. The clot travels through the right heart into the pulmonary arteries.',
    takeaway: 'Virchow triad = stasis, endothelial injury and hypercoagulability.',
  },
  'nbme-s1-1/b1-q04': {
    core: 'Transient lower esophageal sphincter relaxation → gastric acid reflux → distal esophageal inflammation.',
    question: 'A biopsy from the distal esophagus after years of reflux shows intestinal metaplasia with goblet cells. Which cancer risk increases?',
    answer: 'Esophageal adenocarcinoma, a complication of Barrett esophagus.',
    takeaway: 'Reflux permits acid entry. In achalasia the lower sphincter fails to relax during swallowing.',
  },
  'nbme-s1-1/b1-q05': {
    core: 'Reduced oxidative phosphorylation → ATP depletion → impaired sodium-potassium pump → intracellular sodium and water accumulation. Anaerobic glycolysis consumes glycogen.',
    question: 'An ischemic cell switches to anaerobic glycolysis. What happens to intracellular pH?',
    answer: 'It falls as lactate and hydrogen ions accumulate.',
    takeaway: 'Cell swelling can be reversible. Severe membrane disruption signals irreversible injury.',
  },
};

// Preserve authored option notes. Scan transcripts often group several
// alternatives in one paragraph, so attach it to every explicit label.
export function lessonFor(q, formId) {
  const authored = lessons[formId + '/' + q.id];
  const notes = (q.explain || []).map(clean).filter(Boolean);
  const objective = notes.find(s => /^Educational objective:/i.test(s))?.replace(/^Educational objective:\s*/i, '');
  const main = notes.filter(s => !/^(?:Incorrect (?:answers|choices)|Correct answer:|Step Prep|Educational objective:)/i.test(s) && !/\(Choice [A-Q]\)/i.test(s));
  const core = authored?.core || clean(q.concept) || main[0] || clean(q.takeaway) || clean(q.options[q.answer]?.why);
  // Some scans run multiple paragraphs together. Start a new passage
  // when a sentence introduces another explicitly labeled choice.
  const alternatives = notes.flatMap(s => s.split(/(?<=\.)\s+(?=[^.!?]{1,110}\(Choice [A-Q]\))/i))
    .filter(s => /\(Choice [A-Q]\)/i.test(s));
  const rows = q.options.map((o, i) => {
    const cited = alternatives.find(s => s.toUpperCase().includes('(CHOICE ' + letter(i) + ')'));
    const why = authored?.why?.[i] || clean(o.why) || cited || (i === q.answer ? main[0] || core : '');
    return { label: clean(o.t), why, when: authored?.when?.[i] || clean(o.when) };
  });
  const clues = [...[q.stem, q.stem2].join(' ').matchAll(/\{\{([^|]+)\|\|(.+?)\}\}/g)].map(m => [m[1], clean(m[2])]);
  if (q.labClue) clues.push(['Laboratory findings', clean(q.labClue)]);
  if (q.imageClue) clues.push(['Figure', clean(q.imageClue)]);
  return { core, rows, clues, authored, takeaway: authored?.takeaway || clean(q.takeaway) || objective || clean(q.concept) || core };
}

export function questPrompt(form, block, q, index, pick, confidence, reason) {
  const item = { ...q, sourceNumber: q.sourceNumber ?? index + 1 };
  return [
    'Act as an expert USMLE Step 1 tutor. Teach me how to solve unfamiliar cases. Use plain language, mechanism chains and concise tables. Focus on high-yield material.',
    '1. Core concept — identify the main concept, explain the mechanism and pathophysiology, and connect the decisive diagnostic clues.',
    '2. Answer analysis — explain why the correct option fits, why each alternative fails and when each alternative would be correct.',
    '3. Concept expansion — cover relevant genetics, presentation, labs, histology, pharmacology and complications. Give a different vignette testing the same mechanism. Wait for my response before giving its solution.',
    '4. Differential diagnosis — compare close alternatives in a concise table with distinguishing clues.',
    '5. Mistake analysis — if I give my choice and reasoning, distinguish a knowledge gap, incorrect reasoning, confusion, a careless error or a lucky guess. Give a concrete prevention strategy. Otherwise ask before inferring a mistake.',
    '6. High-yield takeaway — summarize essential facts, common traps and key associations. Flag uncertain keys or missing evidence.',
    questionText(form, [{ ...block, questions: [item] }]),
    q.scan || q.image || q.sourceScans ? 'Ask me for the original image if needed.' : '',
    q.reference ? 'Unverified source keys: ' + JSON.stringify(q.reference) : q.answer == null ? 'No verified key supplied.' : 'Bank answer: ' + letter(q.answer),
    Number.isInteger(pick) ? 'My choice: ' + letter(pick) + (confidence ? ' · ' + confidence : '') : '',
    reason?.trim() ? 'My reasoning: ' + reason.trim() : '',
  ].filter(Boolean).join('\n\n');
}

export function finishRound(game, recalled) {
  const right = game.right;
  const retry = !recalled || (right != null && (!right || game.tag !== 'Confident recall'));
  return {
    queue: game.queue, index: game.index + 1, points: game.points + (right ? 2 : 0) + Number(recalled && right != null),
    streak: right && recalled ? game.streak + 1 : 0,
    history: [...game.history, { position: game.queue[game.index], right, tag: game.tag, recalled, retry }],
  };
}

export function newGame(queue) {
  return { queue, index: 0, points: 0, streak: 0, history: [] };
}
