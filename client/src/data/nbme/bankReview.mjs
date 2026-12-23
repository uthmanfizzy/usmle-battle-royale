import { concepts } from '../../../../server/nbmeConceptRules.mjs';

const visible = text => String(text ?? '').replace(/\{\{(.*?)\|\|.*?\}\}/gs, '$1').replaceAll('**', '').trim();

// Follow the index rules, but keep the evidence local to its source so a
// distractor explanation can never be described as part of the question.
export function evidenceFor(q, name, field) {
  if (!field) return { location: 'Same question text and choices' };
  const rule = concepts.find(([topic]) => topic === name);
  if (!rule) return null;
  const patterns = rule.slice(1, field === 'extra' ? 2 : 3).filter(Boolean)
    .map(pattern => new RegExp('\\b(?:' + pattern + ')\\b', 'i'));
  const parts = field === 'extra'
    ? [['Explanation', [q.explain].flat().join(' ')]]
    : [['Question', q.stem], ['Keyed choice', q.options[q.answer]?.t]];
  for (const [location, raw] of parts) {
    const text = visible(raw).normalize('NFKC').replace(/\s+/g, ' ');
    const normalized = text.replace(/[’']/g, '').replace(/[-–—]/g, ' ');
    for (const pattern of patterns) {
      // The classifier appends a separator to the answer. Several rules
      // anchor a one-word keyed option such as "Multifactorial" to it.
      const hit = pattern.exec(location === 'Keyed choice' ? normalized + ' | ' : normalized);
      if (!hit) continue;
      // Account for apostrophes removed during matching before quoting.
      const offsets = [];
      for (let i = 0; i < text.length; i++) if (!/[’']/.test(text[i])) offsets.push(i);
      const start = offsets[hit.index], end = offsets[hit.index + hit[0].length - 1] + 1;
      const left = text.lastIndexOf(' ', Math.max(0, start - 55));
      const right = text.indexOf(' ', end + 65);
      return { location, before: (left < 0 ? '' : '…') + text.slice(left + 1, start),
        term: text.slice(start, end), after: right < 0 ? text.slice(end) : text.slice(end, right) + '…' };
    }
  }
  return null;
}

// The local source puts the correct answer first. Rotate by case ID to avoid
// giving away the answer while keeping letters stable across repeated views.
function localItem(id, stem, choices, notes) {
  const answer = [...id].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % choices.length, 0);
  const options = choices.slice(1);
  options.splice(answer, 0, choices[0]);
  return { id, stem, options: options.map(t => ({ t })), answer, explain: notes.flat().filter(Boolean) };
}

export async function localReview(mode, id) {
  if (mode === 'concise') {
    const { default: uwc } = await import('../../hyd/banks/uwc.js');
    const c = Object.values(uwc.data).flatMap(s => s.cases).find(q => q.src === id);
    if (!c) return null;
    const labs = (uwc.labs(c.id, c) || []).map(l => l.name + ': ' + l.value + ' ' + l.unit);
    const stem = [c.s, ...labs, c.ask, c.cols?.join(' | ')].filter(Boolean).join('\n');
    return { ...localItem(id, stem, [c.a, ...Object.keys(c.wrong)], [c.x, c.hy, Object.values(c.w || {}),
      Object.entries(c.wrong).map(([key, why]) => key + ' — ' + why), Object.values(c.ow || {})]),
      requiresFigure: c.requiresFigure };
  }
  if (mode === 'ethics') {
    const { SCENARIOS } = await import('../../ethics/ethicsData.js');
    const c = SCENARIOS.find(q => q.id === id);
    return c && localItem(id, c.ctx + '\n' + c.says, c.opts.map(o => o.t),
      [c.rule, c.hy, c.opts.slice(1).map(o => o.t + ' — ' + o.why)]);
  }
  if (mode === 'rapid') {
    const { MEDRX_RAPID_SYSTEMS } = await import('../../medrx/rapid/index.js');
    const c = MEDRX_RAPID_SYSTEMS.flatMap(s => s.items).find(q => q.id === id);
    return c && localItem(id, c.q, [c.a, ...c.n], [c.k, Object.entries(c.w).map(([key, why]) => key + ' — ' + why)]);
  }
}
