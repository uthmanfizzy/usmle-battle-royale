// Invert the target side once. A common topic may have hundreds of matches,
// so share those lists across rows instead of materializing every pair.
export function compareBanks(source, target) {
  const index = { exact: new Map(), topics: new Map(), extra: new Map() };
  for (const item of target) {
    for (const field of Object.keys(index)) {
      for (const value of field === 'exact' ? [item.exact] : item[field]) {
        if (!value) continue;
        if (!index[field].has(value)) index[field].set(value, []);
        index[field].get(value).push(item);
      }
    }
  }
  const groups = { exact: [], topic: [], bankNotes: [], formNotes: [], none: [] };
  for (const item of source) {
    const links = [];
    const same = index.exact.get(item.exact);
    if (same) links.push({ name: 'Same stem and choices', matches: same });
    // Prioritize a topic visible in the assessment question over a mention
    // in assessment notes, regardless of which denominator is selected.
    const bankNotes = item.form ? ['topics', 'extra'] : ['extra', 'topics'];
    for (const [from, to] of [['topics', 'topics'], bankNotes, [...bankNotes].reverse()]) {
      for (const name of item[from]) {
        const matches = index[to].get(name);
        if (matches) links.push({ name, matches, from, to });
      }
    }
    const first = links[0];
    let kind = 'none';
    if (same) kind = 'exact';
    else if (first?.from === 'topics' && first.to === 'topics') kind = 'topic';
    else if (first) kind = first.from === bankNotes[0] ? 'bankNotes' : 'formNotes';
    groups[kind].push({ item, links });
  }
  return groups;
}

// Count a concept once across both banks. Keep each bank's question IDs
// separate, since one question can cover several concepts.
export function conceptOverlap(left, right) {
  const index = new Map();
  for (const [side, questions] of [['left', left], ['right', right]]) {
    for (const q of questions) {
      for (const name of new Set(q.topics)) {
        if (!index.has(name)) index.set(name, { name, left: [], right: [] });
        index.get(name)[side].push(q);
      }
    }
  }
  const groups = { shared: [], left: [], right: [] };
  for (const row of index.values()) {
    groups[row.left.length && row.right.length ? 'shared' : row.left.length ? 'left' : 'right'].push(row);
  }
  for (const rows of Object.values(groups)) rows.sort((a, b) =>
    (b.left.length + b.right.length) - (a.left.length + a.right.length) || a.name.localeCompare(b.name));
  return { groups, total: index.size };
}

export function questionOverlap(source, target) {
  const { exact, topic, bankNotes, formNotes, none } = compareBanks(source, target);
  return {
    matched: [...exact, ...topic].map(({ item, links }) => ({
      item, links: links.filter(l => l.from !== 'extra' && l.to !== 'extra'),
    })),
    unmatched: [...bankNotes, ...formNotes, ...none].map(({ item }) => item),
    exact: exact.length,
  };
}
