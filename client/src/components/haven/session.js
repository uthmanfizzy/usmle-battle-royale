import { games, questions } from './questions';

export const seconds = 30;
export function shuffle(list) {
  const result = [...list];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

function sample(pool, levels) {
  const chosen = [];
  for (const level of levels) {
    const candidates = shuffle(pool.filter(q => !chosen.includes(q)));
    // Avoid presenting the same target twice where the pool allows it.
    const cost = q => {
      const repeat = chosen.some(p => p.figure === q.figure &&
        (q.game !== 'node' || p.focus[0] === q.focus[0]));
      return Math.abs(q.level-level)*2 + Number(repeat);
    };
    chosen.push(candidates.sort((a,b) => cost(a)-cost(b))[0]);
  }
  return chosen;
}

export function makeDeck(mode, retry) {
  const pool = id => questions.filter(q => q.game === id);
  let deck;
  if (retry) {
    deck = shuffle(retry);
  } else if (mode === 'mixed') {
    // Two of each, with a PV identification and a PV prediction on every run.
    const later = shuffle([1,1,2,2,2]);
    deck = shuffle(Object.keys(games).flatMap((id,i) => {
      if (id !== 'pv') return sample(pool(id), [0, later[i]]);
      const [first] = sample(pool(id).filter(q => !q.predict), [0]);
      return [first, ...sample(pool(id).filter(q => q.predict && q.figure !== first.figure), [later[i]])];
    }));
  } else {
    const candidates = mode === 'predict' || mode === 'identify'
      ? pool('pv').filter(q => Boolean(q.predict) === (mode === 'predict')) : pool(mode);
    deck = sample(candidates, [0,0,1,1,2]);
  }
  return deck.sort((a,b) => a.level-b.level).map(q => ({...q, choices: shuffle(q.choices)}));
}

export function score(deck, picks) {
  let streak = 0, best = 0, correct = 0, xp = 0, reward = 0;
  const misses = [];
  picks.forEach((pick, i) => {
    const q = deck[i];
    reward = 0;
    if (q.answer === pick) {
      correct++;
      reward = 10 + q.level*5 + Math.min(10, streak*2);
      xp += reward;
      best = Math.max(best, ++streak);
    } else {
      streak = 0;
      misses.push(i);
    }
  });
  return { xp, streak, correct, best, reward, misses, accuracy: picks.length ? Math.round(100*correct/picks.length) : 0 };
}
