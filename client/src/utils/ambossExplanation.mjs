import { glossaryTerms } from './ambossClues.mjs';

// Extract whole sentences locally. Never trim by character count: the end
// of a sentence can contain a negation, dose, exception or unit.
const segmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('en', { granularity: 'sentence' }) : null;

// Offsets refer to the visible prose so existing inline formatting survives.
function sentences(text) {
  const parts = segmenter
    ? Array.from(segmenter.segment(text), s => s.segment)
    : text.split(/(?<=[.!?])(?=\s+[A-Z])/);
  const result = [];
  for (const part of parts) {
    const prev = result.at(-1)?.trimEnd() || '';
    if (/(?:\b(?:e\.g|i\.e|vs|Dr|Mr|Mrs|Fig|St)|\b[A-Z])\.$/i.test(prev)
        && !/\b(?:vitamin|hepatitis|type|group|factor|protein|class|option|choice) [A-Z]\.$/i.test(prev)) {
      result[result.length - 1] += part;
    } else result.push(part);
  }
  return result;
}

// Highlight the teaching point as a unit, including its timing or population.
// All matches are spans of the explanation, never generated clinical claims.
const timing = /\b(?:(?:not |rarely )?(?:most (?:commonly|frequently|often|common)|especially|typically|primarily|predominantly|usually)\s+)?(?:(?:in|during|among|by|after|before)\s+)?(?:the\s+)?(?:(?:first|second|third|1st|2nd|3rd)(?:\s+(?:or|and)\s+(?:first|second|third|1st|2nd|3rd))?[ -]trimesters?(?: of pregnancy)?|(?:early|late) (?:pregnancy|gestation)|postpartum period|(?:first |last )?\d+(?:\s*[-–]\s*\d+)? (?:hours?|days?|weeks?|months?) (?:of (?:gestation|pregnancy|life)|after (?:birth|delivery|exposure|onset))|neonates|newborns|pregnant (?:women|patients|people)|(?:immunocompromised|immunosuppressed|elderly|older) (?:patients|people|adults|individuals))\b/gi;
const interval = /\b(?:within|at least|less than|more than|up to|after|before) (?:the first )?\d+(?:\.\d+)?(?:\s*[-–]\s*\d+)? (?:minutes?|hours?|days?|weeks?|months?|years?)\b/gi;
const threshold = /(?:[<>≤≥]=?\s*|\b(?:at least|less than|more than|below|above|greater than)\s+)\d+(?:\.\d+)?\s*(?:%|(?:mg\/dL|mmol\/L|mEq\/L|mm Hg|g\/dL|°C|years? of age)\b)/gi;
const exposure = /\b(?:unpasteuri[sz]ed (?:milk|cheese|dairy(?: products)?)|undercooked (?:meat|pork|poultry|eggs)|raw seafood|deli meats?|tick bite|intravenous drug use|recent (?:surgery|immobilization|antibiotic use))\b/gi;
const exception = /\b(?:not contraindicated|(?:(?:is|are|was|were|does|do|should|must|can) not|cannot|can’t|can't) (?:be )?(?:ruled? out|[a-z-]+)|not (?:indicated|recommended|calculable|diagnostic)|contraindicated|avoid during pregnancy)\b/gi;
const decision = /\b(?:first[- ]line(?: therapy| treatment| antibiotic)?|(?:test|treatment|drug) of choice|gold standard|most (?:likely|common|specific|sensitive)(?: cause| test| complication| risk factor)?|diagnostic of|rules? out|pathognomonic(?: for)?|strongest risk factor)\b/gi;
const routine = /^(?:blood pressure|heart rate|oxygen saturation|temperature|pulse)$/i;

function matches(line, pattern, color) {
  return Array.from(line.matchAll(pattern), m => ({
    start: m.index, end: m.index + m[0].length, color,
  }));
}

export function explanationLines(text, choice = '', stem = '') {
  const label = choice.trim().toLowerCase();
  const caseTerms = new Set(glossaryTerms(stem.replace(/\*\*/g, '')).map(t => t.label.toLowerCase()));
  let offset = 0;
  return sentences(text).map(line => {
    const start = offset;
    offset += line.length;
    const candidates = [
      ...matches(line, exception, 'caution'),
      ...matches(line, timing, 'pearl'),
      ...matches(line, interval, 'pearl'),
      ...matches(line, threshold, 'pearl'),
    ];
    if (label.length >= 3 && label.length <= 64) {
      const index = line.toLowerCase().indexOf(label);
      if (index >= 0 && !/\w/.test(line[index - 1] || '') && !/\w/.test(line[index + label.length] || '')) {
        candidates.push({ start: index, end: index + label.length, color: 'clinical' });
      }
    }
    const terms = glossaryTerms(line).filter(t => !routine.test(t.label));
    const inCase = term => caseTerms.has(term.label.toLowerCase());
    candidates.push(...matches(line, exposure, 'clinical'),
      ...terms.filter(inCase), ...matches(line, decision, 'pearl'), ...terms.filter(t => !inCase(t)));
    const marks = [];
    for (const { start, end, color = 'clinical' } of candidates) {
      if (marks.some(m => m.start < end && m.end > start)) continue;
      marks.push({ start, end, bold: true, color });
      if (marks.length === 3) break;
    }
    return { text: line, start, marks };
  });
}

function plain(text) {
  return text
    .replace(/\bin order to\b/g, 'to')
    .replace(/\bdue to the fact that\b/g, 'because')
    .replace(/\bin the setting of\b/g, 'with')
    .replace(/\bhas the ability to\b/g, 'can')
    .replace(/\butilized\b/g, 'used')
    .replace(/\butilize\b/g, 'use')
    .replace(/\bprior to\b/g, 'before')
    .replace(/\bsubsequent to\b/g, 'after')
    .replace(/\bfor the purpose of\b/g, 'for')
    .replace(/\bin the event that\b/g, 'if')
    .replace(/\bas a consequence of\b/g, 'because of')
    .replace(/\bthe majority of\b/g, 'most')
    .replace(/\bis unable to\b/g, 'cannot')
    .replace(/\bat this point in time\b/g, 'now');
}

const contrast = /\b(however|in contrast|unlikely|would not|cannot|does not|inconsistent|absent|not (?:given|present|indicated|recommended)|although|instead|whereas|but)\b/i;
const reasoning = /\b(because|due to|leads? to|results? (?:in|from)|therefore|thus|explains?|most likely|suggests?|consistent with|indicated|first.line|treatment of choice)\b/i;
const context = /\b(this patient|this case|in this question|in this scenario)\b/i;

export function concisePoints(blocks, correct, highYield = false, stem = '') {
  const text = blocks.filter(b => b.type !== 'images' && b.text?.trim());
  const main = text.filter(b => b.type !== 'but' || (!correct && contrast.test(b.text)));
  const source = (main.length ? main : text).map(b => b.text.trim()).join('\n');
  if (!source) return [];

  // The imported pressure example contains a corrupt MAP equation. Its
  // missing input is the teaching point, independent of the printed formula.
  if (!correct && /total peripheral resistance/i.test(source) && /cardiac output/i.test(source)
      && /diastolic pressure (?:\(DBP\) )?cannot be measured/i.test(source)
      && /MAP is not calculable/i.test(source)) {
    if (highYield) return ['Without diastolic pressure, you can’t estimate MAP from cuff readings to calculate cardiac output.'];
    return [
      'Using resistance to calculate cardiac output requires mean arterial pressure (MAP).',
      'Here, the cuff cannot measure diastolic pressure, so you can’t estimate MAP from the blood pressure readings.',
    ];
  }

  // Tables and lab panels rely on adjacent lines for headers and units.
  if (source.includes(' | ') || /(?:^|\n)[^\n:]{1,40}:\s*[<>~]?\d.*\n[^\n:]{1,40}:/m.test(source)) {
    return [source];
  }
  const lines = [...new Set(sentences(source).map(line => line.trim()).filter(Boolean))];
  if (!highYield && lines.length <= 2) return lines.map(plain);
  // Keep the premise and the strongest patient-specific reason. If the
  // reason depends on the preceding sentence, keep that context with it.
  const score = line => (context.test(line) ? 3 : 0)
    + (contrast.test(line) ? (correct ? 1 : 5) : 0)
    + (reasoning.test(line) ? (correct ? 4 : 2) : 0)
    + (/\b(?:except|unless|contraindicated|should not|must not|not recommended)\b/i.test(line) ? 6 : 0);
  // In High yield, prefer the single strongest clinical reason. Keep
  // supporting context for references and never split a dose or caveat.
  function rank(line) {
    if (!highYield) return score(line);
    const visible = line.replace(/\*\*/g, '');
    const hasTiming = visible.search(timing) >= 0 || visible.search(interval) >= 0;
    const pregnancy = /pregnan|gestation|trimester|postpartum/i;
    const sharedTiming = hasTiming && pregnancy.test(visible) && pregnancy.test(stem);
    return score(line)
      + (/\b(?:causes?|inhibits?|prevents?|diagnostic of|characterized by)\b/i.test(visible) ? 3 : 0)
      + (hasTiming ? (sharedTiming ? 5 : 2) : 0)
      + (/\bmost (?:commonly|frequently|often|common)\b/i.test(visible) ? 2 : 0);
  }
  let best = highYield ? 0 : 1;
  const scores = lines.map(rank);
  for (let i = best + 1; i < lines.length; i++) {
    if (scores[i] > scores[best]) best = i;
  }
  const dependent = /^(?:however,? |therefore,? |thus,? )?(?:this (?:is|was|can|would|means|leads|explains|results|suggests) |these |those |it |they |such )/i;
  if (highYield) {
    const prior = best > 0 && (dependent.test(lines[best]) ||
      /^(?:however|therefore|thus|in contrast|these|those|it|they|such|this (?!patient|case))\b/i.test(lines[best]));
    const next = /^(?:except|unless|however|but|avoid|do not|never)\b/i.test(lines[best + 1] || '');
    return lines.slice(prior ? best - 1 : best, best + (next && !prior ? 2 : 1)).map(plain);
  }
  const selected = [lines[0]];
  if (best > 1 && dependent.test(lines[best])) selected.push(lines[best - 1]);
  selected.push(lines[best]);
  return selected.map(plain);
}

// A decisive point is evidence from the source, never a generated claim that
// an alternative is impossible. Prefer a case-specific contrast to background.
const mismatch = /\b(?:unlikely|inconsistent|incompatible|instead|rather than|absent|lacks?|less likely|not (?:seen|present|expected|indicated|recommended|associated|consistent|typical|appropriate|found)|does not|would not|cannot|contraindicated|rules? out|argues? against|no evidence|would (?:expect|present|cause|show)|whereas|however|but)\b/i;
const linkage = /\b(?:suggests?|supports?|consistent with|characteristic of|explains?|diagnostic of|indicates?|points? to|most likely|pathognomonic|confirms?|because|results? (?:in|from)|due to|causes?|leads? to|first.line|treatment of choice)\b/i;
const dependentStart = /^(?:it|they|these|those|this (?:is|causes|leads|results|explains|would)|such|therefore|thus)\b/i;
const features = text => new Set((text.toLowerCase().match(/[a-z0-9-]{5,}/g) || [])
  .filter(w => !/^(?:patient|patients|which|because|following|history|shows|present|likely|there|these|would|should|could|typically|common|usually|findings|symptoms|study|studies|diagnosis|condition|physical|examination|normal|laboratory|treatment)$/.test(w)));

function strongest(blocks, right, stem) {
  const evidence = features(stem);
  const lines = blocks.filter(b => b.type !== 'images' && b.text && !b.text.includes(' | '))
    .flatMap(b => sentences(b.text).map(s => s.replaceAll('**', '').trim()).filter(Boolean));
  let best = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.endsWith('?') || /¼ DBP|¼ SBP/.test(line)) continue;
    const shared = [...features(line)].filter(word => evidence.has(word)).length;
    const contrast = mismatch.test(line);
    if (!right && !contrast) continue;
    if (right && !shared && !linkage.test(line) && !context.test(line)) continue;
    let point = line;
    if (dependentStart.test(line) && i) point = lines[i - 1] + ' ' + line;
    if (/^(?:except|unless|however|but|avoid|do not|never)\b/i.test(lines[i + 1] || '')) point += ' ' + lines[i + 1];
    if (point.length > 300 || point.includes('\n')) continue;
    const score = Math.min(shared, 3) * 3 + (context.test(line) ? 5 : 0)
      + (right && linkage.test(line) ? 5 : 0) + (!right && /\b(?:unlikely|absent|inconsistent|not|against|contraindicated)\b/i.test(line) ? 4 : 0)
      - point.length / 150;
    if (!best || score > best.score) best = { score, text: plain(point) };
  }
  return best?.text;
}

export function decisionPoint(q, choice) {
  const key = q.choices.find(c => c.letter === q.correct);
  const right = choice.letter === q.correct;
  const direct = strongest(choice.explanation || [], right, q.stem);
  if (direct) return { title: right ? 'Why this answer fits best' : 'Main reason this choice falls short', text: direct };
  // Some choices have only an image or a general description. In those cases
  // point to the actual evidence for the key instead of inventing a mismatch.
  const support = strongest(key?.explanation || [], true, q.stem)
    || concisePoints(key?.explanation || [], true, true, q.stem).join(' ');
  if (support && support.length <= 300 && !support.includes(' | ')) {
    return { title: right ? 'Why this answer fits best' : 'What favors ' + key.letter + ' instead', text: support };
  }
  return { title: 'Answer evidence', text: 'No short reason is available. Review the full explanation and any figures.' };
}
