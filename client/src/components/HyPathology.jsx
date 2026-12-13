import { useState } from 'react';
import HydQbank from './HydQbank';
import bank from '../hyd/banks/patho';

/**
 * HY Pathology: the HY Fun Qbank on the pathology bank, in its own colours
 * (.hq-screen--patho). "Seen ever" progress is kept in this browser, as for
 * HY Diseases; ratings go to the server.
 */
const STORE = 'mv_hyp_v1';
const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };

export default function HyPathology({ onExit }) {
  const [progress, setProgress] = useState(load);
  return (
    <HydQbank
      bank={bank}
      onExit={onExit}
      progress={progress}
      onResult={(id, right) => setProgress(p => {
        const next = { ...p, [id]: Math.max(p[id] || 0, right ? 3 : 1) };
        try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
        return next;
      })}
    />
  );
}
