// Count distinct source questions within each group. IDs restart on each form.
// A concept without a clear organ system still contributes to its subject.
export function rankConcepts(entries, review, mode, filter = '', microGroup = '') {
  const listConcepts = mode === 'concept' || mode === 'subconcept' || mode === 'microbiology';
  const groups = new Map();
  const covered = new Set();
  const rows = [];
  for (const entry of entries) {
    if (filter && !entry.refs[filter]) continue;
    const card = review[entry.parent || entry.name];
    if (mode === 'microbiology' && (!card.microbiology || (microGroup && card.microbiology !== microGroup))) continue;
    const category = listConcepts ? entry.name : card[mode];
    if (!category) continue;
    const refs = filter ? { [filter]: entry.refs[filter] } : entry.refs;
    const row = { name: entry.name, parent: entry.parent, card, refs, formCount: Object.keys(refs).length, count: filter ? refs[filter].length : entry.count };
    if (listConcepts) rows.push(row);
    else {
      if (!groups.has(category)) {
        groups.set(category, { name: category, children: [], ids: new Set(), forms: new Set() });
      }
      groups.get(category).children.push(row);
    }
    const group = groups.get(category);
    for (const [form, ids] of Object.entries(refs)) {
      group?.forms.add(form);
      for (const id of ids) {
        const key = form + '/' + id;
        covered.add(key);
        group?.ids.add(key);
      }
    }
  }
  const byFrequency = (a, b) => b.count - a.count || b.formCount - a.formCount || a.name.localeCompare(b.name, 'en');
  function rank(items) {
    return items.sort(byFrequency).map((item, i) => ({ ...item, rank: i + 1, width: item.count / items[0].count * 100 }));
  }
  for (const { name, children, ids, forms } of groups.values()) {
    rows.push({ name, count: ids.size, formCount: forms.size, children: rank(children) });
  }
  return { rows: rank(rows), covered: covered.size };
}

// Restrict the corpus BEFORE applying a single-form drilldown. A topic seen
// on one CMS and one NBME repeats in All, but in neither bank by itself.
export function selectCorpus(index, source) {
  if (!source) return index;
  const forms = Object.fromEntries(Object.entries(index.forms).filter(([id]) => id.startsWith(source)));
  const entries = [];
  for (const { name, refs } of index.entries) {
    const selected = Object.entries(refs).filter(([id]) => Object.hasOwn(forms, id));
    if (selected.length < 2) continue;
    entries.push({ name, refs: Object.fromEntries(selected), count: selected.reduce((n, [, ids]) => n + ids.length, 0) });
  }
  return { forms, entries };
}

// Step 2 uses practice block positions because native question IDs differ
// between scans, CMS forms and older text forms.
export function stepTwoQuestion(blocks, ref) {
  const [block, item] = ref.slice(1).split('-q');
  const b = blocks[Number(block) - 1];
  return (b?.practice || b?.questions)?.[Number(item) - 1];
}
