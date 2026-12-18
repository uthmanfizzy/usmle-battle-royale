// Split the values into two nonempty groups. Varying either group or both
// gives four distinct patterns without making the answer the majority vote.
export function arrowChoices({ rows, arrows }) {
  const answer = rows.map(r => r.arrow);
  const alternate = answer.map(a => {
    const other = arrows.filter(x => x !== a);
    return other[Math.floor(Math.random() * other.length)];
  });
  const groups = rows.map((_, i) => i % 2);
  shuffle(groups);
  const patterns = [0, 1, 2, 3].map(mask =>
    answer.map((a, i) => (mask & (1 << groups[i])) ? alternate[i] : a)
  );
  return shuffle(patterns);
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
