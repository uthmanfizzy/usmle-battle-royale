// Extract whole sentences locally. Never trim by character count: the end
// of a sentence can contain a negation, dose, exception or unit.
const segmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('en', { granularity: 'sentence' }) : null;

function sentences(text) {
  const parts = segmenter
    ? Array.from(segmenter.segment(text), s => s.segment.trim())
    : text.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const result = [];
  for (const part of parts) {
    if (!part) continue;
    if (/(?:\b(?:e\.g|i\.e|vs|Dr|Mr|Mrs|Fig|St)|\b[A-Z])\.$/i.test(result.at(-1) || '')) {
      result[result.length - 1] += ' ' + part;
    } else result.push(part);
  }
  return result;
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

export function concisePoints(blocks, correct) {
  const text = blocks.filter(b => b.type !== 'images' && b.text?.trim());
  const main = text.filter(b => b.type !== 'but' || (!correct && contrast.test(b.text)));
  const source = (main.length ? main : text).map(b => b.text.trim()).join('\n');
  if (!source) return [];

  // The imported pressure example contains a corrupt MAP equation. Its
  // missing input is the teaching point, independent of the printed formula.
  if (!correct && /total peripheral resistance/i.test(source) && /cardiac output/i.test(source)
      && /diastolic pressure (?:\(DBP\) )?cannot be measured/i.test(source)
      && /MAP is not calculable/i.test(source)) {
    return [
      'Using resistance to calculate cardiac output requires mean arterial pressure (MAP).',
      'Here, the cuff cannot measure diastolic pressure, so you can’t estimate MAP from the blood pressure readings.',
    ];
  }

  // Tables and lab panels rely on adjacent lines for headers and units.
  if (source.includes(' | ') || /(?:^|\n)[^\n:]{1,40}:\s*[<>~]?\d.*\n[^\n:]{1,40}:/m.test(source)) {
    return [source];
  }
  const lines = [...new Set(sentences(source))];
  if (lines.length <= 2) return lines.map(plain);
  // Keep the premise and the strongest patient-specific reason. If the
  // reason depends on the preceding sentence, keep that context with it.
  const score = line => (context.test(line) ? 3 : 0)
    + (contrast.test(line) ? (correct ? 1 : 5) : 0)
    + (reasoning.test(line) ? (correct ? 4 : 2) : 0)
    + (/\b(?:except|unless|contraindicated|should not|must not|not recommended)\b/i.test(line) ? 6 : 0);
  let best = 1;
  for (let i = 2; i < lines.length; i++) {
    if (score(lines[i]) > score(lines[best])) best = i;
  }
  const dependent = /^(?:however,? |therefore,? |thus,? )?(?:this (?:is|was|can|would|means|leads|explains|results|suggests) |these |those |it |they |such )/i;
  const selected = [lines[0]];
  if (best > 1 && dependent.test(lines[best])) selected.push(lines[best - 1]);
  selected.push(lines[best]);
  return selected.map(plain);
}
