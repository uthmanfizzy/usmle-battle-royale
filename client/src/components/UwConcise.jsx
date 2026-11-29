import { useState } from 'react';
import HydQbank from './HydQbank';

/**
 * UW Concise: short, original cases on the concepts of the UW Original bank,
 * on the HY Fun Qbank engine (bank "uwc"): 30 s to answer, 30 s to read,
 * clue pop-ups, "why is this ruled out" pop-ups on every other choice, the
 * six recall ratings, and each system in its own colours. "Seen ever"
 * progress is kept in this browser; ratings go to the server.
 */
const STORE = 'mv_uwc_v1';
const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };

export default function UwConcise({ onExit }) {
  const [progress, setProgress] = useState(load);
  return (
    <HydQbank
      bank="uwc"
      onExit={onExit}
      exitLabel="UWorld Adventure"
      progress={progress}
      onResult={(id, right) => setProgress(p => {
        const next = { ...p, [id]: Math.max(p[id] || 0, right ? 3 : 1) };
        try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
        return next;
      })}
    />
  );
}
