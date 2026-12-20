// Each group compares four related diagnoses. Use the alternate case as
// the example for when that diagnosis would be the best answer.
export function groupedDiseases(id, name, icon, groups) {
  const chapters = groups.map(({ id, name, rows }) => ({
    id, name, icon, tint: '244, 114, 182', blurb: rows.map(r => r.a).join(', '),
  }));
  const items = groups.flatMap(({ id: ch, rows }) => rows.map(r => {
    const others = rows.filter(o => o !== r);
    return {
      id: r.id, ch, q: r.q, a: r.a, k: r.k,
      n: others.map(o => o.a),
      w: Object.fromEntries(others.map(o => [o.a, o.k])),
      when: Object.fromEntries(others.map(o => [o.a, o.q])),
      hy: [r.k, r.pearl, r.cue],
    };
  }));
  return { id, name, icon, chapters, items };
}
