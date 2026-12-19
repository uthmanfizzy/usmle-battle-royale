import { optionDisplay } from './optionDisplay.js';

// Link to a full worked case, never paste its reasoning into a different
// clinical scenario. Store only references so papers remain lazy.
export function buildExamples(rows, aliases) {
  const index = new Map();
  const entries = Object.entries(rows).filter(([key]) => !aliases[key]);
  function labels(q) {
    const shown = optionDisplay(q.o);
    return q.o.map((text, i) => [...new Set([text, shown[i]])]
      .map(s => s.trim().toLowerCase())
      .filter(s => s.length >= 5 && !/^(all |both |increas|decreas|low|high|normal|no |type |stage |phase |positive|negative|[0-9]|none |true |false |yes |left$|right$|absent|present|defer |unchanged)/.test(s))
      .map(s => q.s + '|' + s));
  }
  const words = q => new Set(q.q.toLowerCase().match(/[\p{L}0-9]{5,}/gu) || []);
  for (const [key, q] of entries) {
    if (q.img || q.why.trim().split(/\s+/).length < 10 || q.q.split(/\s+/).length < 5) continue;
    for (const label of labels(q)[q.a]) {
      if (!index.has(label)) index.set(label, []);
      index.get(label).push({ key, words: words(q) });
    }
  }
  const examples = {};
  for (const [key, q] of entries) {
    if (q.why.trim().split(/\s+/).length > 5) continue;
    const stem = words(q);
    let best = -1;
    labels(q).forEach((options, i) => {
      for (const label of options) {
        for (const match of index.get(label) || []) {
          const overlap = [...stem].filter(word => match.words.has(word)).length;
          const score = (i === q.a ? 100 : 0) + overlap;
          if (score > best) {
            examples[key] = [match.key, i];
            best = score;
          }
        }
      }
    });
  }
  return examples;
}
