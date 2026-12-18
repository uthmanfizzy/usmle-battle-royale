import systems from './systems.json' with { type: 'json' };
import duplicates from './duplicates.json' with { type: 'json' };
import { bankProgress } from './unique.js';

export function subjectOf(ref) {
  const code = systems.codes[ref.paper.id]?.charCodeAt(ref.index);
  return systems.names[code - 65] || 'Other';
}

// A direct rating wins. Otherwise count a rated duplicate once, using
// stable alias order when multiple copies have been rated.
export function bankRatings(saved, aliases = duplicates) {
  const out = { ...saved };
  for (const [alias, key] of Object.entries(aliases)) {
    if (saved[alias] && !out[key]) out[key] = saved[alias];
  }
  return out;
}

export function studyPools(bank, results, ratings, system) {
  const { unseen, missed } = bankProgress(bank,results);
  const fresh = new Set(unseen);
  const groups = new Map();
  const pools = { all: [], unseen: [], missed: [] };
  for (const ref of bank) {
    const name = subjectOf(ref);
    if (!groups.has(name)) groups.set(name,{ name, total:0, done:0 });
    const group = groups.get(name);
    group.total++;
    if (!fresh.has(ref)) group.done++;
    if (system && system !== name) continue;
    pools.all.push(ref);
    const key = ratings[ref.key] || 'unrated';
    (pools[key] ||= []).push(ref);
  }
  pools.unseen = unseen.filter(ref => !system || subjectOf(ref) === system);
  pools.missed = missed.filter(ref => !system || subjectOf(ref) === system);
  return { pools, groups: [...groups.values()].sort((a,b)=>a.name.localeCompare(b.name)),
    done: bank.length - unseen.length, missed: missed.length };
}
