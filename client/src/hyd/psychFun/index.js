import * as diseases from './diseases.js';
import * as patho from './patho.js';
import * as pharm from './pharm.js';

// Each distractor links to its own recall cue and explanation.
function build({ chapters, rows }, words = false) {
  const byId = new Map(rows.map(row => [row.id, row]));
  const items = rows.map(row => {
    const alternatives = row.others.map(id => byId.get(id));
    const notes = fn => Object.fromEntries(alternatives.map(r => [r.a, fn(r)]));
    const hy = [row.k];
    if (row.pearl) hy.push(row.pearl);
    for (const other of alternatives.slice(0, 3 - hy.length)) {
      hy.push(`Compare with ${other.a}. ${other.k}`);
    }
    return {
      id: words ? 'w' + row.id : row.id,
      ch: row.ch, q: words ? row.word : row.q, a: row.a, k: row.k,
      n: alternatives.map(r => r.a),
      w: notes(r => words ? `Word: ${r.word}.` : r.k),
      when: notes(r => r.q), hy,
    };
  });
  return { id: 'psych', name: 'Psychiatry', icon: '🧠', chapters, items };
}

export const psychWords = build(diseases, true);
export const psychDiseases = build(diseases);
export const psychPatho = build(patho);
export const psychPharm = build(pharm);
