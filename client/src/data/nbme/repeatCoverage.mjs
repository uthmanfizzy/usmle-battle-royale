export const kinds = { same: 'Same wording', similar: 'Similar wording', fact: 'Same fact, different wording' };
const order = Object.keys(kinds);
export const formOf = ref => Number(ref.split('/')[0]);

// The denominator includes every eligible later question, even on forms
// where we found zero matches. Each later question gets one strongest match.
export function repeatCoverage(index, earlier = 'any', later = '') {
  const numbers = Object.keys(index.forms).map(Number).sort((a, b) => a - b);
  const cutoff = earlier === 'any' ? numbers[0] : Number(earlier.replace('through-', ''));
  const byForm = numbers.filter(n => n > cutoff).map(n => ({ form: n, total: index.forms[n], count: 0 }));
  const [low, high = low] = later.split('-').map(Number);
  const selected = n => !later || (n >= low && n <= high);
  const questions = new Map();
  for (const [from, to, kind, fact] of index.pairs) {
    if (formOf(to) <= cutoff) continue;
    if (earlier !== 'any' && (earlier.startsWith('through-') ? formOf(from) > cutoff : formOf(from) !== cutoff)) continue;
    if (!questions.has(to)) questions.set(to, { to, sources: [] });
    questions.get(to).sources.push({ from, kind, fact });
  }
  const rows = [];
  const counts = { same: 0, similar: 0, fact: 0 };
  for (const row of questions.values()) {
    const n = formOf(row.to);
    byForm.find(f => f.form === n).count++;
    if (!selected(n)) continue;
    row.sources.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || formOf(a.from) - formOf(b.from));
    row.kind = row.sources[0].kind;
    counts[row.kind]++;
    rows.push(row);
  }
  rows.sort((a, b) => formOf(b.to) - formOf(a.to) || a.to.localeCompare(b.to));
  const total = byForm.filter(f => selected(f.form)).reduce((n, f) => n + f.total, 0);
  return { byForm, rows, counts, total };
}
