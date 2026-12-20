// Every group compares four related diagnoses or drugs. Each mode has a
// distinct question, with stable IDs derived from the concept, not its order.
export function makeSystems({ id: systemId, name, icon, prefixes, clinical, drugs, fullPathology = false }) {
  function makeSystem(mode, groups, prompt, answer) {
    const prefix = prefixes[mode];
    if (!prefix) return undefined;
    const chapters = [], items = [], cases = [];
    const isDrug = mode === 'pharm';
    const hasCases = isDrug || (mode === 'patho' && fullPathology);
    const isWord = mode === 'words';
    const id = row => prefix + '_' + row.id;
    const example = row => hasCases ? row.stem.replaceAll('**', '') : row.word;
    const contrast = row => isDrug ? row.target + '. ' + row.why
      : mode === 'patho' ? row.dx + '. ' + row.why : row.why;
    for (const group of groups) {
      const ch = prefix + '-' + group.id;
      chapters.push({ id: ch, name: group.name, icon, tint: '244, 114, 182',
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
          when: map(answer, o => hasCases ? example(o) : 'Look for ' + o.word + '.'),
        });
        if (hasCases) {
          const clue = row.stem.match(/\*\*(.+?)\*\*/)[1];
          cases.push({
            id: id(row), name: answer(row), chapter: ch, tag: row.target || row.dx,
            ask: isDrug ? 'Which medication is described?' : 'Which process best explains these findings?',
            s: row.stem, w: { [clue]: row.why },
            x: row.why + ' ' + row.pearl,
            hy: [isDrug ? 'Drug class: ' + row.target : 'Clinical clue: ' + row.word, 'Mechanism: ' + row.why, 'Remember: ' + row.pearl],
            lookalikes: map(id, contrast), vs: id(others[0]),
          });
        }
      }
    }
    return { id: systemId, name, icon, chapters, items, cases,
      byId: Object.fromEntries(cases.map(c => [c.id, c])) };
  }
  return {
    diseases: makeSystem('diseases', clinical, r => r.diagnosis, r => r.dx),
    patho: makeSystem('patho', clinical, r => r.process, r => r.mechanism),
    words: makeSystem('words', clinical, r => r.word, r => r.dx),
    pharm: makeSystem('pharm', drugs, r => r.rapid, r => r.drug),
  };
}
