// Day one is today. Calendar arithmetic keeps the date local across DST.
export function finishPlan(remaining, daily, today = new Date()) {
  if (remaining <= 0) return { days: 0 };
  if (!Number.isSafeInteger(daily) || daily < 1) return null;
  const days = Math.ceil(remaining / daily);
  const finish = new Date(today);
  finish.setDate(finish.getDate() + days - 1);
  return { days, finish };
}

// Preserve the original order for unrestricted sessions. For smaller blocks,
// advance through new questions before repeating the least recent attempts.
export function sessionQuestions(questions, limit, shuffle) {
  const list = [...questions];
  if (shuffle) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  if (!limit || limit >= list.length) return list;
  const fresh = list.filter(q => !q.last);
  const seen = list.filter(q => q.last);
  if (!shuffle) seen.sort((a, b) => Date.parse(a.last.answered_at) - Date.parse(b.last.answered_at));
  return fresh.concat(seen).slice(0, limit);
}
