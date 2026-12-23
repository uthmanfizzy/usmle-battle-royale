// Give calculations, exceptions and cases with nonspecific clues a direct
// teaching point instead of inferring the relationship from the stem.
const teachingPoints = {
  uwc_en293: 'Cholestyramine lowers LDL but can raise triglycerides by increasing VLDL production. Avoid bile acid resins when triglycerides are high.',
  uwc_en224: 'Red blood cells lack mitochondria, so they cannot use ketone bodies for energy.',
  uwc_im041: 'In hereditary angioedema, avoid ACE inhibitors such as captopril. They raise bradykinin and can trigger another attack.',
  uwc_mi079: 'A positive HLA-B*57:01 test rules out abacavir because of the risk of severe hypersensitivity.',
  uwc_mi163: 'Gonorrhea can recur because the bacteria change their pilus antigens, so earlier antibodies may no longer recognize them.',
  uwc_np098: 'Swelling and frothy urine suggest nephrotic syndrome. Subepithelial deposits or anti-PLA2R antibodies point to membranous nephropathy.',
  uwc_np185: 'For filtration fraction, divide GFR by renal plasma flow. Here, 100 ÷ 500 gives 20%.',
  uwc_np105: 'Convert renal blood flow to plasma flow by multiplying by (1 − hematocrit). Then divide GFR by plasma flow to get 0.1 ÷ 0.5 = 0.2.',
  uwc_pl180: 'At the end of a quiet breath out, the lung pulls inward and the chest wall pulls outward. Intrapleural pressure is about −5 cm H₂O.',
  uwc_ca148: 'If arterial and mixed venous oxygen contents are known, the Fick equation still needs whole-body oxygen consumption. Divide it by the difference in oxygen content to get cardiac output.',
  uwc_np008: 'Red urine and swelling weeks after a skin infection suggest poststreptococcal glomerulonephritis. Immune complexes injure the glomeruli.',
  uwc_np047: 'Palpable purpura on the buttocks and legs with joint pain suggests IgA vasculitis. The renal finding comes from mesangial IgA deposition.',
  uwc_ca006: 'A wider pressure–volume loop with unchanged filling and less blood left after contraction means stroke volume increased.',
  uwc_ca103: 'A wider pressure–volume loop with higher end-diastolic volume and unchanged end-systolic volume points to increased preload.',
};

const words = text => String(text || '').toLowerCase().match(/[a-z0-9α-ω]{4,}/g) || [];

// Prefer clues whose authored notes mention the tested concept or answer.
// Keep each selected finding intact, including units, timing and negation.
export function takeaway(c, answer) {
  if (c.id === 'uwc_gi171') return {
    cue: 'Ataxia + loss of vibration sense + hemolytic anemia',
    topic: 'Vitamin E deficiency',
    focus: 'Cause of fat malabsorption',
    answer,
  };
  if (teachingPoints[c.id]) return { text: teachingPoints[c.id] };
  const terms = new Set(words(c.tag + ' ' + answer));
  const clues = new Map();
  for (const match of c.s.matchAll(/\*\*(.+?)\*\*/g)) {
    const raw = match[1];
    const clue = raw.trim().replace(/[.,;:]+$/, '');
    if (!clue || clues.has(clue) || /[.!?]\s+[A-Z]/.test(clue)) continue;
    // Don't reverse the meaning of a fragment whose negation is outside the bold text.
    if (/\b(no|not|without|denies|negative for|absence of)\s+$/i.test(c.s.slice(0, match.index))) continue;
    const hits = new Set(words(raw + ' ' + (c.w?.[raw] || '')).filter(w => terms.has(w)));
    const score = hits.size * 4 + (clue.length >= 8 ? 1 : 0) - (clue.length > 80 ? 3 : 0);
    clues.set(clue, { clue, score, index: match.index });
  }
  const ordered = [...clues.values()].sort((a, b) => b.score - a.score || b.index - a.index);
  const selected = ordered.slice(0, 2);
  if (selected.length === 2 && selected[0].clue.length + selected[1].clue.length > 88) selected.pop();
  const cue = selected.sort((a, b) => a.index - b.index).map(v => v.clue).join(' + ');
  // Keep the ask for mechanism, treatment and exception questions. Without
  // it a drug causing a symptom could read like a recommendation to use it.
  const topic = c.tag?.replace(/: .*/, '');
  const direct = topic?.toLowerCase() === answer.toLowerCase() || /^(?:what is the )?(?:most likely )?diagnosis\?/i.test(c.ask);
  return { cue, topic: direct ? null : topic, ask: direct ? null : c.ask, answer };
}

// Condense common lead-ins without losing the target of the question.
// Keep unusual comparisons, exceptions and negative prompts verbatim.
function focusFor(ask = '') {
  const prompt = ask.trim().replace(/\?$/, '');
  if (/\b(?:not|least|except|avoid|false|incorrect|contraindicated)\b/i.test(prompt)) return '';
  const target = prompt.replace(/^(?:what|which) (?:of the following )?is (?:the )?/i, '')
    .replace(/^(?:most likely|most appropriate|best) /i, '');
  if (/^(?:(?:underlying|direct) )?(?:cause|mechanism|diagnosis|treatment|pharmacotherapy|next step|complication|risk factor|finding|pathogen|organism|site of obstruction)(?: of (?:his|her|this patient's) (?:condition|symptoms|disease|presentation))?$/i.test(target)) {
    const label = target.replace(/ of (?:his|her|this patient's) .+$/i, '');
    return label[0].toUpperCase() + label.slice(1);
  }
  if (/^which (?:pathogen|organism) is most likely(?: responsible)?$/i.test(prompt)) return 'Pathogen';
  if (/^which additional finding is most likely$/i.test(prompt)) return 'Associated finding';
  // Retain the specific object of the question (e.g. cause of anemia
  // versus cause of thrombocytopenia in the same patient).
  const cause = /^what (?:most likely )?(?:causes|caused) (.+)$/i.exec(prompt);
  if (cause) return 'Cause of ' + cause[1].replace(/^(?:his|her) /i, '');
  const mechanism = /^which mechanism (?:best )?explains (.+)$/i.exec(prompt);
  if (mechanism) return 'Mechanism behind ' + mechanism[1];
  const finding = /^which (.+) is (?:most likely|expected|most appropriate|most likely present)$/i.exec(prompt);
  if (finding) return finding[1][0].toUpperCase() + finding[1].slice(1);
  if (/^(?:what is|most likely|best|most appropriate) /i.test(prompt) && target && target.length < 60 && !/[?.!]/.test(target)) {
    return target[0].toUpperCase() + target.slice(1);
  }
  return '';
}

// Keep decimal values, initials and clinical abbreviations together.
function sentences(text) {
  return (text || '').trim().split(/\n+|(?<=[!?])\s+|(?<!\b[A-Z]\.)(?<!e\.g\.)(?<!i\.e\.)(?<!vs\.)(?<=\.)\s+(?=[A-Z0-9])/u).filter(Boolean);
}

export function takeawayRows({ text, cue, topic, ask, focus, answer }) {
  if (text) return sentences(text).map(lead => ({ lead }));
  const rows = [];
  const label = focus || (ask ? focusFor(ask) : '');
  const direct = !topic && !ask && !label;
  if (!direct && (cue || topic)) rows.push({ lead: cue, key: topic });
  if (ask && !label) {
    const shortAsk = ask.replace(/^(Which|What) of the following /i, '$1 ')
      .replace(/\bmost likely (?=causes?|caused|explains?|accounts? for|triggered|contributed)/i, '');
    rows.push(...sentences(shortAsk).map(lead => ({ lead })));
  }
  const parts = sentences(answer);
  if (parts.length) rows.push({ lead: direct ? cue : label, key: parts[0] });
  for (const lead of parts.slice(1)) rows.push({ lead });
  return rows;
}

// Keep a differential separate from the current case's keyed answer.
const head = { cue: 'Early painless jaundice, pale stools and weight loss with dilation of both the bile and pancreatic ducts', answer: 'Suspect a pancreatic head tumor' };
const body = { cue: 'Weight loss and deep epigastric pain radiating to the back, often without early jaundice', answer: 'Consider a pancreatic body or tail tumor' };
const chronic = { cue: 'Recurrent epigastric pain, steatorrhea and pancreatic calcifications', answer: 'Chronic pancreatitis' };
const comparisons = {
  uwc_gi035: [head, chronic],
  uwc_gi001: [body, chronic],
  uwc_gi083: [body, chronic],
};

const topicOf = c => c.tag.split(':')[0].trim().toLowerCase();

export function relatedTakeaways(c, cases) {
  if (comparisons[c.id]) return comparisons[c.id];

  // Some cases have an authored vignette for each original distractor.
  // The letters only refer to the original options, never the shuffled set.
  const points = [];
  if (c.orig && !c.cols) {
    for (const [letter, cue] of Object.entries(c.ok || {})) {
      const answer = c.orig.options[letter.charCodeAt(0) - 65];
      if (answer && letter !== c.orig.correct && !answer.includes('|')) points.push({ cue, answer });
    }
    if (points.length) return points;
  }

  // Prefer exact matches, then cases in the same chapter whose named
  // topic appears in the teaching notes or the explanations of alternatives.
  // Keep its own prompt, including exceptions, and skip image/table cases.
  const topic = topicOf(c);
  const alternatives = new Set(Object.keys(c.wrong).map(k => k.toLowerCase()));
  const notes = [c.tag, c.x, ...c.hy, ...Object.values(c.wrong)].join(' ').toLowerCase();
  const mentions = (name, text) => name.length >= 7 && text.includes(name);
  const matches = [];
  for (const other of cases) {
    if (other.id === c.id || other.chapter !== c.chapter || other.cols || other.requiresFigure) continue;
    const name = topicOf(other);
    const answer = other.a.toLowerCase();
    if (alternatives.has(name) || (answer.length >= 5 && alternatives.has(answer))) {
      matches.push({ other, rank: 0 });
    } else if (name === topic || mentions(name, notes) || mentions(topic, other.tag.toLowerCase())) {
      matches.push({ other, rank: 1 });
    }
  }
  const seen = new Set([c.a.toLowerCase()]);
  for (const { other } of matches.sort((a, b) => a.rank - b.rank)) {
    const answer = other.a.toLowerCase();
    if (seen.has(answer)) continue;
    const point = takeaway(other, other.a);
    if (!point.text && !point.cue) continue;
    points.push({ ...point, caseId: other.id });
    seen.add(answer);
    if (points.length === 3) break;
  }
  if (points.length) return points;

  // A rule-out explanation isn't a positive diagnostic cue. Label it as a
  // comparison and keep the complete explanation alongside the alternative.
  if (!c.cols) {
    for (const [choice, why] of Object.entries(c.wrong)) {
      if (why.length >= 30 && !choice.includes('|')) points.push({ comparison: choice, text: why });
    }
  }
  if (points.length) return points.slice(0, 3);
  return c.hy.slice(0, 3).map(text => ({ text, topicNote: c.tag }));
}
