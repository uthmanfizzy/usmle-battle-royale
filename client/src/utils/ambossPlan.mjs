// Day one is today. Calendar arithmetic keeps the date local across DST.
export function finishPlan(remaining, daily, today = new Date()) {
  if (remaining <= 0) return { days: 0 };
  if (!Number.isSafeInteger(daily) || daily < 1) return null;
  const days = Math.ceil(remaining / daily);
  const finish = new Date(today);
  finish.setDate(finish.getDate() + days - 1);
  return { days, finish };
}

function shuffleInPlace(list, random) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
}

// Draw from each available system once per round, even when the block
// limit is smaller than the first system. Never reorder the source array.
export function mixSystems(questions, limit, random = Math.random) {
  const groups = new Map();
  for (const question of questions) {
    if (!groups.has(question.system)) groups.set(question.system, []);
    groups.get(question.system).push(question);
  }
  const size = limit ? Math.min(limit, questions.length) : questions.length;
  for (const pool of groups.values()) {
    shuffleInPlace(pool, random);
    // pop() draws from the end. Prefer new questions within each system.
    if (size < questions.length) pool.sort((a, b) => Number(!!b.last) - Number(!!a.last));
  }

  const result = [];
  while (result.length < size) {
    const round = [...groups.keys()];
    shuffleInPlace(round, random);
    if (round.length > 1 && result.at(-1)?.system === round[0]) {
      const other = 1 + Math.floor(random() * (round.length - 1));
      [round[0], round[other]] = [round[other], round[0]];
    }
    for (const system of round) {
      const pool = groups.get(system);
      result.push(pool.pop());
      if (!pool.length) groups.delete(system);
      if (result.length === size) break;
    }
  }
  return result;
}

// Preserve the original order for unrestricted sessions. For smaller blocks,
// advance through new questions before repeating the least recent attempts.
export function sessionQuestions(questions, limit, shuffle) {
  const list = [...questions];
  if (shuffle) shuffleInPlace(list, Math.random);
  if (!limit || limit >= list.length) return list;
  const fresh = list.filter(q => !q.last);
  const seen = list.filter(q => q.last);
  if (!shuffle) seen.sort((a, b) => Date.parse(a.last.answered_at) - Date.parse(b.last.answered_at));
  return fresh.concat(seen).slice(0, limit);
}

// The table contains the most recent submission per question, shared by
// both Qbank modes. A retry of the same item does not add another question.
export function dayStart(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

export function dailyProgress(answers, goal, start = dayStart()) {
  const tomorrow = new Date(start);
  tomorrow.setDate(tomorrow.getDate() + 1);
  let count = 0;
  for (const time of answers.values()) if (time >= start && time < tomorrow.getTime()) count++;
  const target = Number(goal) || 0;
  return { count, target, left: Math.max(0, target - count) };
}
