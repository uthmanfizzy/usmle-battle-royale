import { createHash } from 'node:crypto';
import { concepts } from './nbmeConceptRules.mjs';

const pattern = source => source && new RegExp('\\b(?:' + source + ')\\b', 'i');
const rules = concepts.map(([name, focus, clues]) => ({ name, focus: pattern(focus), clues: pattern(clues) }));

function plain(value) {
  if (value && typeof value === 'object') return Object.values(value).map(plain).join(' ');
  return String(value ?? '').normalize('NFKC').toLowerCase()
    .replace(/\{\{([^|]+)\|\|.*?\}\}/g, '$1').replaceAll('**', '').replace(/\s+/g, ' ').trim();
}
const topicText = s => s.replace(/[’']/g, '').replace(/[-–—]/g, ' ');

// Only send references, topic names and a digest of the visible question.
// Never include the key in the digest. Choice order can change during practice.
export function signature(id, prompt, options, key, notes) {
  const stem = plain(prompt);
  const choices = options.map(o => plain(o).replace(/^[a-j][.)]\s+/, ''));
  const exact = stem && choices.length > 1 && choices.every(Boolean)
    ? createHash('sha256').update(JSON.stringify([stem, [...choices].sort()])).digest('base64url').slice(0, 22)
    : null;
  const question = topicText([choices[key] || '', stem].join(' | '));
  const explanation = topicText(plain(notes).trim());
  const topics = [], extra = [];
  for (const rule of rules) {
    if (rule.focus.test(question) || rule.clues?.test(question)) topics.push(rule.name);
    else if (explanation && rule.focus.test(explanation)) extra.push(rule.name);
  }
  return { id, exact, topics, extra, hasExplanation: !!explanation };
}

export function bankSignature(q) {
  if (q.choices) {
    return signature(q.id, q.stem, q.choices.map(c => c.text),
      q.choices.findIndex(c => c.letter === q.correct),
      q.choices.flatMap(c => (c.explanation || []).map(part => part.text)));
  }
  return signature(q.id, q.question, q.options, 'ABCDEFGHIJ'.indexOf(q.correct),
    [q.explanation, q.why_others_wrong]);
}
