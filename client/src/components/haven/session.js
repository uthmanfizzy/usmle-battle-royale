import { games, questions } from './questions';

export const seconds = 30;
export function shuffle(list, random = Math.random) {
  const result = [...list];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(random()*(i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

function sample(pool, levels, mix) {
  const chosen = [];
  for (const level of levels) {
    const candidates = mix(pool.filter(q => !chosen.includes(q)));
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

export function makeDeck(mode, retry, match) {
  // A room sends the same seed and answer positions to every browser.
  // Keep the question pool and its level ordering independent of local RNG.
  let state = match?.seed;
  const random = match ? () => {
    state = (Math.imul(state,1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  } : Math.random;
  const mix = list => shuffle(list,random);
  const pool = id => questions.filter(q => q.game === id);
  let deck;
  if (retry) {
    deck = shuffle(retry);
  } else if (mode === 'mixed') {
    // Two of each, with a PV identification and a PV prediction on every run.
    const later = mix([1,1,2,2,2]);
    deck = mix(Object.keys(games).flatMap((id,i) => {
      if (id !== 'pv') return sample(pool(id), [0, later[i]], mix);
      const [first] = sample(pool(id).filter(q => !q.predict), [0], mix);
      return [first, ...sample(pool(id).filter(q => q.predict && q.figure !== first.figure), [later[i]], mix)];
    }));
  } else {
    const candidates = mode === 'predict' || mode === 'identify'
      ? pool('pv').filter(q => Boolean(q.predict) === (mode === 'predict')) : pool(mode);
    deck = sample(candidates, [0,0,1,1,2], mix);
  }
  return deck.sort((a,b) => a.level-b.level).map((q,i) => ({
    ...q, choices: match ? match.orders[i].map(j => q.choices[j]) : shuffle(q.choices),
  }));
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
