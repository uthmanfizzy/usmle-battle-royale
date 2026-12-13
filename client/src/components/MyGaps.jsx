import { useEffect, useMemo, useState } from 'react';
import { getToken } from '../auth';
import { loadGaps, buildPrompt, chatgptLink, RATINGS, MODE_NAMES } from '../gaps/gaps';
import GptConnect from './GptConnect';
import './MyGaps.css';

const areaOf = i => i.system || 'Uncategorised';
function groups(items, key, labels = {}) {
  const counts = new Map();
  for (const item of items) counts.set(key(item), (counts.get(key(item)) || 0) + 1);
  return [...counts].sort(([a], [b]) => String(labels[a] || a).localeCompare(labels[b] || b));
}
const EXAMS = [
  { id: 'both', label: 'Step 1 & Step 2 CK', text: 'USMLE Step 1 and Step 2 CK' },
  { id: 's1', label: 'Step 1', text: 'USMLE Step 1' },
  { id: 's2', label: 'Step 2 CK', text: 'USMLE Step 2 CK' },
];
const PREFS = 'mv_my_gaps_prefs_v2';
const loadPrefs = () => {
  try { return { ratings: [], exam: 'both', max: 0, ...JSON.parse(localStorage.getItem(PREFS) || '{}') }; }
  catch { return { ratings: [], exam: 'both', max: 0 }; }
};

export default function MyGaps({ onExit }) {
  const [state, setState] = useState({ loading: true, error: null, items: [] });
  const [prefs, setPrefs] = useState(loadPrefs);
  const [mode, setMode] = useState('');
  const [system, setSystem] = useState('');
  const [focus, setFocus] = useState('');
  const [edited, setEdited] = useState(null);       // the prompt after hand edits, or null
  const [copied, setCopied] = useState(null);       // 'open' | 'copy' | 'fail'
  const signedIn = Boolean(getToken());

  useEffect(() => {
    if (!signedIn) { setState({ loading: false, error: 'signin', items: [] }); return; }
    let live = true;
    loadGaps()
      .then(r => { if (live) setState({ loading: false, error: null, items: r.items, partial: r.problems.length > 0 }); })
      .catch(e => { if (live) setState({ loading: false, error: e.message === 'not_deployed' ? 'not_deployed' : 'failed', items: [] }); });
    return () => { live = false; };
  }, [signedIn]);

  const setPref = (patch) => setPrefs(p => {
    const n = { ...p, ...patch };
    try { localStorage.setItem(PREFS, JSON.stringify(n)); } catch { /* private mode */ }
    return n;
  });

  const modes = useMemo(() => groups(state.items, i => i.mode, MODE_NAMES), [state.items]);
  const inMode = useMemo(() => state.items.filter(i => !mode || i.mode === mode), [state.items, mode]);
  const systems = useMemo(() => groups(inMode, areaOf), [inMode]);
  const scoped = useMemo(() => inMode.filter(i => !system || areaOf(i) === system), [inMode, system]);
  const counts = useMemo(() => Object.fromEntries(groups(scoped, i => i.rating)), [scoped]);
  const picked = useMemo(() => scoped.filter(i => prefs.ratings.includes(i.rating)), [scoped, prefs.ratings]);
  const available = picked.filter(i => i.q).length;
  const exam = EXAMS.find(e => e.id === prefs.exam) || EXAMS[0];
  const prompt = useMemo(() => buildPrompt({ items: picked, exam: exam.text, maxQs: prefs.max || picked.length, focus }), [picked, exam.text, prefs.max, focus]);
  const text = edited ?? prompt;
  useEffect(() => { setEdited(null); setCopied(null); }, [prompt]);

  const copy = async (open) => {
    let ok = true;
    try { await navigator.clipboard.writeText(text); } catch { ok = false; }
    if (open) window.open(chatgptLink(text), '_blank', 'noopener');
    setCopied(ok ? (open ? 'open' : 'copy') : 'fail');
    setTimeout(() => setCopied(null), 6000);
  };
  const fitsLink = chatgptLink(text) !== 'https://chatgpt.com/';

  return (
    <div className="mg">
      <div className="mg-wrap">
        <div className="mg-top">
          <button type="button" className="mg-back" onClick={onExit}>← Back</button>
        </div>
        <header className="mg-hero">
          <span className="mg-badge" aria-hidden="true">🧠</span>
          <h1>Talk to ChatGPT about my gaps</h1>
          <p>Choose a game mode and subject, then select the ratings you want to review.</p>
        </header>

        {state.loading ? (
          <p className="mg-note">Gathering your ratings…</p>
        ) : state.error === 'signin' ? (
          <p className="mg-note">Sign in to see your knowledge gaps.</p>
        ) : state.error === 'not_deployed' ? (
          <p className="mg-note">This needs the latest server update. Try again once it has been deployed.</p>
        ) : state.error ? (
          <p className="mg-note">Couldn't load your ratings right now. Please try again in a moment.</p>
        ) : !state.items.length ? (
          <p className="mg-note">{state.partial ? "Some ratings couldn’t be loaded. Please try again." : "No ratings yet. Rate a question after answering it to see it here."}</p>
        ) : (
          <>
            {state.partial && <p className="mg-warn">Some ratings couldn’t be loaded. Refresh to try again.</p>}
            <section className="mg-card">
              <h2>1 · Choose your questions</h2>
              <div className="mg-row mg-filters">
                <label>Game mode
                  <select value={mode} onChange={e => { setMode(e.target.value); setSystem(''); }}>
                    <option value="">All game modes ({state.items.length})</option>
                    {modes.map(([key, n]) => <option key={key} value={key}>{MODE_NAMES[key] || key} ({n})</option>)}
                  </select>
                </label>
                <label>Subject or system
                  <select value={system} onChange={e => setSystem(e.target.value)}>
                    <option value="">All subjects ({inMode.length})</option>
                    {systems.map(([key, n]) => <option key={key} value={key}>{key} ({n})</option>)}
                  </select>
                </label>
              </div>
            </section>

            <section className="mg-card">
              <h2>2 · Your ratings <small>({scoped.length} questions)</small></h2>
              <div className="mg-ratings" role="group" aria-label="Ratings to export">
                {RATINGS.map(r => {
                  const on = prefs.ratings.includes(r.key) && Boolean(counts[r.key]);
                  return (
                    <button key={r.key} type="button" disabled={!counts[r.key]} className={on ? 'mg-chip is-on' : 'mg-chip'} aria-pressed={on}
                      onClick={() => setPref({ ratings: on ? prefs.ratings.filter(x => x !== r.key) : [...prefs.ratings, r.key] })}>
                      <span aria-hidden="true">{r.icon}</span> {r.label} <em>{counts[r.key] || 0}</em>
                    </button>
                  );
                })}
              </div>
              <div className="mg-tools">
                <button type="button" onClick={() => setPref({ ratings: RATINGS.map(r => r.key) })}>Select all</button>
                <button type="button" onClick={() => setPref({ ratings: [] })}>Clear</button>
                <strong aria-live="polite">{picked.length} selected</strong>
              </div>
              {picked.length > 0 && <details className="mg-preview" key={mode + '/' + system}>
                <summary>Review selected questions</summary>
                <ol className="mg-list">
                  {picked.map(i => <li key={i.mode + ':' + i.id}>
                    <strong>{RATINGS.find(r => r.key === i.rating)?.label}</strong>
                    <small> · {MODE_NAMES[i.mode] || i.mode} · {areaOf(i)}</small>
                    <div>{i.q || 'Question ' + i.id}</div>
                  </li>)}
                </ol>
              </details>}
            </section>

            <section className="mg-card">
              <h2>3 · Export to ChatGPT</h2>
              <div className="mg-row">
                <label>Exam
                  <select value={prefs.exam} onChange={e => setPref({ exam: e.target.value })}>
                    {EXAMS.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
                  </select>
                </label>
                <label>Questions written out
                  <select value={prefs.max} onChange={e => setPref({ max: Number(e.target.value) })}>
                    <option value="0">All selected</option>
                    {[10, 25, 50].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
              <p className="mg-small">Includes {Math.min(prefs.max || available, available)} of {available} available question texts. {picked.length > available && (picked.length - available) + ' missing texts will be listed by ID and rating.'}</p>
              <label className="mg-focus">Anything to focus on today? <span>(optional)</span>
                <input value={focus} onChange={e => setFocus(e.target.value)} maxLength={200} placeholder="e.g. I keep mixing up the anaemias" />
              </label>
              <div className="mg-actions">
                <button type="button" className="mg-go" onClick={() => copy(true)} disabled={!picked.length}>
                  Copy &amp; open ChatGPT ↗
                </button>
                <button type="button" className="mg-copy" disabled={!picked.length} onClick={() => {
                  const link = document.createElement('a');
                  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
                  link.download = 'medvale-' + (mode || 'ratings') + '.txt';
                  link.click();
                  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
                }}>Download .txt</button>
                <button type="button" className="mg-copy" onClick={() => copy(false)} disabled={!picked.length}>Copy only</button>
              </div>
              {copied === 'open' && <p className="mg-ok">{fitsLink ? 'ChatGPT opened with your gaps typed in. It is also on your clipboard.' : 'Copied. In ChatGPT, paste it (Ctrl+V / Cmd+V) and press Enter: it was too long to type in for you.'}</p>}
              {copied === 'copy' && <p className="mg-ok">Copied. Paste it into ChatGPT (or any AI tutor) and press Enter.</p>}
              {copied === 'fail' && <p className="mg-warn">Your browser blocked the clipboard. Select the text below and copy it by hand.</p>}
              <p className="mg-small">Nothing leaves Medvale until you press a button. Your username is not included: only the questions, your ratings and the answers.</p>
              <details className="mg-preview">
                <summary>See and edit the message ({text.length.toLocaleString()} characters)</summary>
                <textarea value={text} onChange={e => setEdited(e.target.value)} rows={16} spellCheck={false} />
                {edited != null && <button type="button" className="mg-reset" onClick={() => setEdited(null)}>Undo my edits</button>}
              </details>
            </section>
          </>
        )}

        {signedIn && <GptConnect />}
      </div>
    </div>
  );
}
