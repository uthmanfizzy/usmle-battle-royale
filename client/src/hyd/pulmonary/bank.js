// Four related concepts form one comparison set. Keep IDs independent of order.
// Each mode has its own stem. Explanations and clinical contrasts share one source.
export function pulmonaryBank(groups, mode) {
  const drug = mode === 'pharm';
  const mechanism = mode === 'patho';
  const words = mode === 'words';
  const prefix = { diseases: 'dlu', patho: 'plu', pharm: 'rlu', words: 'wlu' }[mode];
  const id = row => prefix + '_' + row.id;
  const answer = row => drug ? row.drug : mechanism ? row.mechanism : row.dx;
  const prompt = row => drug ? row.rapid : mechanism ? row.process : words ? row.word : row.diagnosis;
  const clue = row => row.stem.match(/\*\*(.+?)\*\*/)[1];
  const contrast = row => drug ? row.target + '. ' + row.why
    : mechanism ? row.dx + '. ' + row.why : row.why;
  const cases = [], items = [], chapters = [];
  for (const group of groups) {
    const ch = prefix + '-' + group.id;
    chapters.push({ id: ch, name: group.name, icon: '🫁', tint: '45, 212, 191',
      blurb: group.rows.map(r => r.drug || r.dx).join(', ') });
    for (const row of group.rows) {
      const others = group.rows.filter(o => o !== row);
      const map = (key, value) => Object.fromEntries(others.map(o => [key(o), value(o)]));
      const association = drug ? row.drug + ' (' + row.target + ').'
        : row.dx + ' is associated with ' + row.mechanism.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()) + '.';
      if (drug || mechanism) {
        cases.push({
          id: id(row), name: answer(row), chapter: ch, tag: row.target || row.dx,
          ask: drug ? 'Which agent is described?' : 'Which process best explains these findings?',
          s: row.stem, w: { [clue(row)]: row.why },
          x: [association, row.why, row.pearl].join(' '),
          hy: [drug ? 'Drug class: ' + row.target : 'Clinical clue: ' + row.word,
            'Mechanism: ' + row.why, 'Remember: ' + row.pearl],
          lookalikes: map(id, contrast), vs: id(others[0]),
        });
      }
      items.push({
        id: id(row), ch, q: prompt(row), a: answer(row), n: others.map(answer),
        k: row.why, hy: [row.why, row.pearl, drug ? row.stem.replaceAll('**', '') : association],
        w: map(answer, o => words ? 'Word: ' + o.word + '.' : contrast(o)),
        when: map(answer, o => o.stem.replaceAll('**', '')),
      });
    }
  }
  return { id: 'pulm', name: 'Pulmonology', icon: '🫁', chapters, items, cases,
    byId: Object.fromEntries(cases.map(c => [c.id, c])) };
}
