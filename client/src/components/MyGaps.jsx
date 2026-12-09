import { useEffect, useMemo, useState } from 'react';
import { getToken } from '../auth';
import { loadGaps, weakAreas, buildPrompt, chatgptLink, WEAK_RATINGS, MODE_NAMES } from '../gaps/gaps';
import GptConnect from './GptConnect';
import './MyGaps.css';

/**
 * My knowledge gaps → ChatGPT (/my-gaps).
 *
 * Shows the questions you rated as weak (Knowledge Gap, Careless Miss, Lucky
 * Guess, Somewhat Know) grouped by system, lets you pick what to send, and
 * builds a tutoring message for ChatGPT: "Copy & open ChatGPT" copies it and
 * opens ChatGPT with it typed in (or ready to paste when it is too long for a
 * link). Nothing is sent anywhere until you press the button.
 */
const EXAMS = [
  { id: 'both', label: 'Step 1 & Step 2 CK', text: 'USMLE Step 1 and Step 2 CK' },
  { id: 's1', label: 'Step 1', text: 'USMLE Step 1' },
  { id: 's2', label: 'Step 2 CK', text: 'USMLE Step 2 CK' },
];
const PREFS = 'mv_my_gaps_prefs_v1';
const loadPrefs = () => {
  try { return { ratings: ['knowledge_gap', 'careless_miss', 'lucky_guess'], exam: 'both', max: 25, ...JSON.parse(localStorage.getItem(PREFS) || '{}') }; }
  catch { return { ratings: ['knowledge_gap', 'careless_miss', 'lucky_guess'], exam: 'both', max: 25 }; }
};

export default function MyGaps({ onExit }) {
  const [state, setState] = useState({ loading: true, error: null, items: [] });
  const [prefs, setPrefs] = useState(loadPrefs);
  const [system, setSystem] = useState('all');
  const [focus, setFocus] = useState('');
  const [edited, setEdited] = useState(null);       // the prompt after hand edits, or null
  const [copied, setCopied] = useState(null);       // 'open' | 'copy' | 'fail'
  const signedIn = Boolean(getToken());

  useEffect(() => {
    if (!signedIn) { setState({ loading: false, error: 'signin', items: [] }); return; }
    let live = true;
    loadGaps()
      .then(r => { if (live) setState({ loading: false, error: null, items: r.items }); })
      .catch(e => { if (live) setState({ loading: false, error: e.message === 'not_deployed' ? 'not_deployed' : 'failed', items: [] }); });
    return () => { live = false; };
  }, [signedIn]);

  const setPref = (patch) => setPrefs(p => {
    const n = { ...p, ...patch };
    try { localStorage.setItem(PREFS, JSON.stringify(n)); } catch { /* private mode */ }
    return n;
  });

  const byRating = useMemo(() => state.items.filter(i => prefs.ratings.includes(i.rating)), [state.items, prefs.ratings]);
  const allAreas = useMemo(() => weakAreas(byRating), [byRating]);
  const picked = useMemo(
    () => (system === 'all' ? byRating : byRating.filter(i => (i.system || MODE_NAMES[i.mode] || i.mode) === system)),
    [byRating, system],
  );
  const exam = EXAMS.find(e => e.id === prefs.exam) || EXAMS[0];
  const prompt = useMemo(() => buildPrompt({ items: picked, exam: exam.text, maxQs: prefs.max, focus }), [picked, exam.text, prefs.max, focus]);
  const text = edited ?? prompt;
  useEffect(() => { setEdited(null); }, [prompt]);

  const counts = useMemo(() => Object.fromEntries(WEAK_RATINGS.map(r => [r.key, state.items.filter(i => i.rating === r.key).length])), [state.items]);
  const topScore = Math.max(1, ...allAreas.map(a => a.score));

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
          <p>Everything you rated <b>Knowledge Gap</b>, <b>Careless Miss</b>, <b>Lucky Guess</b> or <b>Somewhat Know</b>, turned into a tutoring session. Pick what to include, then open ChatGPT with it.</p>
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
          <p className="mg-note">No weak ratings yet. After each question, rate how well you knew it; anything you mark Knowledge Gap, Careless Miss, Lucky Guess or Somewhat Know shows up here.</p>
        ) : (
          <>
            <section className="mg-card">
              <h2>1 · What to include</h2>
              <div className="mg-ratings" role="group" aria-label="Ratings to include">
                {WEAK_RATINGS.map(r => {
                  const on = prefs.ratings.includes(r.key);
                  return (
                    <button key={r.key} type="button" className={`mg-chip${on ? ' is-on' : ''}`} aria-pressed={on}
                      onClick={() => setPref({ ratings: on ? prefs.ratings.filter(x => x !== r.key) : [...prefs.ratings, r.key] })}>
                      <span aria-hidden="true">{r.icon}</span> {r.label} <em>{counts[r.key]}</em>
                    </button>
                  );
                })}
              </div>
              <div className="mg-row">
                <label>Exam
                  <select value={prefs.exam} onChange={e => setPref({ exam: e.target.value })}>
                    {EXAMS.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
                  </select>
                </label>
                <label>Questions written out
                  <select value={prefs.max} onChange={e => setPref({ max: Number(e.target.value) })}>
                    {[10, 25, 50].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
            </section>

            <section className="mg-card">
              <h2>2 · Your weak areas <small>(tap one to focus on it)</small></h2>
              {!allAreas.length ? <p className="mg-note">Nothing matches those ratings.</p> : (
                <ul className="mg-areas">
                  <li>
                    <button type="button" className={`mg-area${system === 'all' ? ' is-on' : ''}`} onClick={() => setSystem('all')}>
                      <span className="mg-area-name">All areas</span>
                      <span className="mg-area-n">{byRating.length}</span>
                    </button>
                  </li>
                  {allAreas.map(a => (
                    <li key={a.system}>
                      <button type="button" className={`mg-area${system === a.system ? ' is-on' : ''}`} onClick={() => setSystem(a.system)}>
                        <span className="mg-area-name">{a.system}</span>
                        <span className="mg-area-bar" aria-hidden="true"><i style={{ width: `${(100 * a.score) / topScore}%` }} /></span>
                        <span className="mg-area-n">{a.total}</span>
                        {a.topics.size > 0 && (
                          <span className="mg-area-topics">
                            {[...a.topics.entries()].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([t]) => t).join(' · ')}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="mg-card">
              <h2>3 · Send it to ChatGPT</h2>
              <label className="mg-focus">Anything to focus on today? <span>(optional)</span>
                <input value={focus} onChange={e => setFocus(e.target.value)} maxLength={200} placeholder="e.g. I keep mixing up the anaemias" />
              </label>
              <div className="mg-actions">
                <button type="button" className="mg-go" onClick={() => copy(true)} disabled={!picked.length}>
                  Copy &amp; open ChatGPT ↗
                </button>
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
