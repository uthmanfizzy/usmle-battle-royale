import { useState } from 'react';
import HydQbank from './HydQbank';
import bank from '../hyd/banks/uwc';

/**
 * MW Concise: short, original cases on the concepts of the MW Original bank,
 * on the HY Fun Qbank engine (bank "uwc"): 40 s to answer, 55 s to read,
 * clue pop-ups, "why is this ruled out" pop-ups on every other choice, the
 * six recall ratings, and each system in its own colours. "Seen ever"
 * progress is kept in this browser; ratings go to the server.
 */
const STORE = 'mv_uwc_v1';
// Every attempt per case ({ a: attempts, c: correct, l: last one right }),
// for the Wards list's "% right" and strength. Kept beside the older store.
const STATS = 'mv_uwc_stats_v1';
const load = (key = STORE) => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };

export default function UwConcise({ onExit }) {
  const [progress, setProgress] = useState(() => load());
  const [stats, setStats] = useState(() => load(STATS));
  return (
    <HydQbank
      bank={bank}
      onExit={onExit}
      exitLabel="Medworld"
      progress={progress}
      stats={stats}
      onResult={(id, right) => {
        setProgress(p => {
          const next = { ...p, [id]: Math.max(p[id] || 0, right ? 3 : 1) };
          try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
          return next;
        });
        setStats(s => {
          const was = s[id] || { a: 0, c: 0 };
          const next = { ...s, [id]: { a: was.a + 1, c: was.c + (right ? 1 : 0), l: right ? 1 : 0 } };
          try { localStorage.setItem(STATS, JSON.stringify(next)); } catch { /* private mode */ }
          return next;
        });
      }}
    />
  );
}
