import { useState } from 'react';
import HydQbank from './HydQbank';
import bank from '../hyd/banks/nextstep';

/**
 * Best Next Step: the Step 2 CK HY Fun Qbank on every GI disease's next step
 * (hyd/nextstep/nextStepCases.js). Progress is kept in this browser: the best
 * result per question and every attempt, for the ward list; ratings go to
 * the server.
 */
const STORE = 'mv_hyns_v1';
const STATS = 'mv_hyns_stats_v1';
const load = (key) => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };

export default function HyNextStep({ onExit }) {
  const [progress, setProgress] = useState(() => load(STORE));
  const [stats, setStats] = useState(() => load(STATS));
  return (
    <HydQbank
      bank={bank}
      onExit={onExit}
      exitLabel="HY Fun · Step 2"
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
