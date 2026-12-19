import clinical from './kidney.js';
import drugs from './rmed.js';

// Every group compares four related diagnoses or drugs. Each mode has a
// distinct question, with stable IDs derived from the concept, not its order.
function makeSystem(mode, prefix, groups, prompt, answer) {
  const chapters = [], items = [], cases = [];
  const isDrug = mode === 'pharm';
  const isWord = mode === 'words';
  const id = row => prefix + '_' + row.id;
  const example = row => isDrug ? row.stem.replaceAll('**', '') : row.word;
  const contrast = row => isDrug ? row.target + '. ' + row.why
    : mode === 'patho' ? row.dx + '. ' + row.why : row.why;
  for (const group of groups) {
    const ch = prefix + '-' + group.id;
    chapters.push({ id: ch, name: group.name, icon: '🫘', tint: '244, 114, 182',
      blurb: group.rows.map(row => row.drug || row.dx).join(', ') });
    for (const row of group.rows) {
      const others = group.rows.filter(other => other !== row);
      const map = (key, value) => Object.fromEntries(others.map(o => [key(o), value(o)]));
      const cue = isDrug ? example(row) : isWord
        ? 'Mechanism: ' + row.mechanism + '.' : 'Recognition clue: ' + row.word + '.';
      items.push({
        id: id(row), ch, q: prompt(row), a: answer(row), n: others.map(answer),
        k: row.why, hy: [row.why, row.pearl, cue],
        w: map(answer, o => isWord ? 'Word: ' + o.word + '.' : contrast(o)),
        when: map(answer, o => isDrug ? example(o) : 'Look for ' + o.word + '.'),
      });
      if (isDrug) {
        const clue = row.stem.match(/\*\*(.+?)\*\*/)[1];
        cases.push({
          id: id(row), name: row.drug, chapter: ch, tag: row.target,
          ask: 'Which medication is described?', s: row.stem, w: { [clue]: row.why },
          x: row.why + ' ' + row.pearl,
          hy: ['Drug class: ' + row.target, 'Mechanism: ' + row.why, 'Remember: ' + row.pearl],
          lookalikes: map(id, contrast), vs: id(others[0]),
        });
      }
    }
  }
  return { id: 'renal', name: 'Renal', icon: '🫘', chapters, items, cases,
    byId: Object.fromEntries(cases.map(c => [c.id, c])) };
}

export const renalDiseases = makeSystem('diseases', 'drn', clinical, r => r.diagnosis, r => r.dx);
export const renalPatho = makeSystem('patho', 'prn', clinical, r => r.process, r => r.mechanism);
export const renalWords = makeSystem('words', 'wrn', clinical, r => r.word, r => r.dx);
export const renalPharm = makeSystem('pharm', 'rrn', drugs, r => r.rapid, r => r.drug);
