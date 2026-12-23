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
