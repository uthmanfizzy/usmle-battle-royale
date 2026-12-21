import { findClues } from './ambossClues.mjs';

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

const clinicalTerms = new Map(); // Use only the shared glossary, without question-specific notes.
const decision = /\b(?:(?:(?:is|are|was|were|does|do|should|must|can) not|cannot|can’t|can't) (?:be )?(?:ruled? out|[a-z-]+)|not (?:indicated|recommended|calculable|diagnostic)|contraindicated|first[- ]line(?: therapy| treatment)?|treatment of choice|gold standard|most (?:likely|common|specific|sensitive)|diagnostic of|rules? out|pathognomonic)\b/gi;

export function explanationLines(text, choice = '') {
  const label = choice.trim().toLowerCase();
  let offset = 0;
  return sentences(text).map(line => {
    const start = offset;
    offset += line.length;
    // Prefer decision phrases, including negation, then the answer and clinical terms.
    const candidates = Array.from(line.matchAll(decision), m => ({
      start: m.index, end: m.index + m[0].length,
    }));
    if (label.length >= 3 && label.length <= 64) {
      const index = line.toLowerCase().indexOf(label);
      if (index >= 0 && !/\w/.test(line[index - 1] || '') && !/\w/.test(line[index + label.length] || '')) {
        candidates.push({ start: index, end: index + label.length });
      }
    }
    candidates.push(...findClues(line, clinicalTerms));
    const marks = [];
    for (const { start, end } of candidates) {
      if (marks.some(m => m.start < end && m.end > start)) continue;
      marks.push({ start, end, bold: true });
      if (marks.length === 2) break;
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

export function concisePoints(blocks, correct, highYield = false) {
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
  const rank = line => score(line) + (highYield && /\b(?:causes?|inhibits?|prevents?|diagnostic of|characterized by)\b/i.test(line) ? 3 : 0);
  let best = highYield ? 0 : 1;
  for (let i = best + 1; i < lines.length; i++) {
    if (rank(lines[i]) > rank(lines[best])) best = i;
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
