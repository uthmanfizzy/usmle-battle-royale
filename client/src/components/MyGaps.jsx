import { useMarkedDate } from './MarkedDate';
import { useEffect, useMemo, useState } from 'react';
import { getToken } from '../auth';
import { loadGaps, buildPrompt, loadDeckRatings, RATINGS, MODE_NAMES } from '../gaps/gaps';
import { recallPrompt } from '../recallPrompt.mjs';
import GptConnect from './GptConnect';
import './MyGaps.css';

const areaOf = i => i.system || 'Uncategorised';
const markedDay = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
function groups(items, key, labels = {}) {
  const counts = new Map();
  for (const item of items) counts.set(key(item), (counts.get(key(item)) || 0) + 1);
  return [...counts].sort(([a], [b]) => String(labels[a] || a).localeCompare(labels[b] || b));
}
const EXAMS = [
  { id: 'general', label: 'General review', text: 'a medical review session' },
  { id: 'both', label: 'Step 1 & Step 2 CK', text: 'USMLE Step 1 and Step 2 CK' },
  { id: 's1', label: 'Step 1', text: 'USMLE Step 1' },
  { id: 's2', label: 'Step 2 CK', text: 'USMLE Step 2 CK' },
];
const PREFS = 'mv_my_gaps_prefs_v2';
const loadPrefs = () => {
  try { return { ratings: [], exam: 'both', max: 0, ...JSON.parse(localStorage.getItem(PREFS) || '{}') }; }
  catch { return { ratings: [], exam: 'both', max: 0 }; }
};

const RECALL_RATINGS = [{ key: 'unrated', label: 'Unrated', icon: '○' }, ...RATINGS];

export default function MyGaps({ onExit, scope, localItems, deck, step, rapidRecall }) {
  const recall = scope === 'mehlman_recall' && !!localItems;
  const ratingOptions = recall ? RECALL_RATINGS : RATINGS;
  const [state, setState] = useState({ loading: true, error: null, items: [] });
  const [prefs, setPrefs] = useState(() => scope ? {
    exam: step ? 's' + step : ['saudi_mle', 'ore_lds', 'oet', 'anki'].includes(scope) ? 'general' : 'both', ratings: [], max: 0,
  } : loadPrefs());
  const [excluded, setExcluded] = useState(new Set());
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('');
  const [system, setSystem] = useState('');
  const [focus, setFocus] = useState('');
  const [edited, setEdited] = useState(null);       // the prompt after hand edits, or null
  const [copied, setCopied] = useState(null);       // 'copy' | 'fail'
  const signedIn = Boolean(getToken());

  useEffect(() => {
    if (!signedIn && !localItems) { setState({ loading: false, error: 'signin', items: [] }); return; }
    let live = true;
    const request = localItems ? Promise.resolve({ items: localItems, problems: [] })
      : deck ? loadDeckRatings(deck) : loadGaps(scope, step);
    request.then(r => {
      if (!live) return;
      if (scope) setPrefs(p => ({ ...p, ratings: scope !== 'retraining' && !recall && r.items.some(i => i.rating === 'knowledge_gap')
        ? ['knowledge_gap'] : ratingOptions.map(r => r.key) }));
      setState({ loading: false, error: null, items: r.items, partial: r.problems.length > 0 });
    })
      .catch(e => { if (live) setState({ loading: false, error: e.message === 'not_deployed' ? 'not_deployed' : 'failed', items: [] }); });
    return () => { live = false; };
  }, [signedIn, scope, localItems, deck, step, recall, ratingOptions]);

  const setPref = (patch) => setPrefs(p => {
    const n = { ...p, ...patch };
    if (!scope) try { localStorage.setItem(PREFS, JSON.stringify(n)); } catch { /* private mode */ }
    return n;
  });

  const modes = useMemo(() => groups(state.items, i => i.mode, MODE_NAMES), [state.items]);
  const inMode = useMemo(() => state.items.filter(i => !mode || i.mode === mode), [state.items, mode]);
  const systems = useMemo(() => groups(inMode, areaOf), [inMode]);
  const subjectItems = useMemo(() => inMode.filter(i => !system || areaOf(i) === system), [inMode, system]);
  const {filtered: scoped, control} = useMarkedDate(subjectItems);
  const counts = useMemo(() => Object.fromEntries(groups(scoped, i => i.rating)), [scoped]);
  const candidates = useMemo(() => {
    const term = query.trim().toLowerCase();
    return scoped.filter(i => prefs.ratings.includes(i.rating) &&
      (!term || [i.q, i.a, i.topic, i.system].join(' ').toLowerCase().includes(term)));
  }, [scoped, prefs.ratings, query]);
  const picked = useMemo(() => candidates.filter(i => !excluded.has(i)), [candidates, excluded]);
  const [batch, setBatch] = useState(0);
  useEffect(() => { setBatch(0); }, [picked, prefs.max]);
  const batchSize = recall && prefs.max ? prefs.max : picked.length;
  const start = batch * batchSize;
  const available = picked.filter(i => i.q).length;
  const exam = EXAMS.find(e => e.id === prefs.exam) || EXAMS[0];
  const prompt = useMemo(() => {
    const options = { items: picked, exam: exam.text, maxQs: prefs.max || picked.length, focus };
    return recall ? recallPrompt({ ...options, start }, rapidRecall) : buildPrompt(options);
  }, [picked, exam.text, prefs.max, focus, recall, rapidRecall, start]);
  const text = edited ?? prompt;
  useEffect(() => { setEdited(null); setCopied(null); }, [prompt]);

  const copy = async (open) => {
    try {
      const copying = navigator.clipboard.writeText(text);
      if (open) window.open(open, '_blank', 'noopener,noreferrer');
      await copying;
      setCopied('copy');
    } catch { setCopied('fail'); }
    setTimeout(() => setCopied(null), 6000);
  };

  return (
    <div className="mg">
      <div className="mg-wrap">
        <div className="mg-top">
          <button type="button" className="mg-back" onClick={onExit}>← Back</button>
        </div>
        <header className="mg-hero">
          <span className="mg-badge" aria-hidden="true">🧠</span>
          <h1>{deck?.name || (scope && !scope.includes(',') ? MODE_NAMES[scope] || scope : 'My rated questions')}{step ? ' · Step ' + step : ''}{rapidRecall && ' · Rapid recall'}</h1>
          <p>Paste your selection into ChatGPT or Claude. Ask why an answer is correct, explore a topic or practise one question at a time.</p>
          {!scope && !deck && <a href="/retraining" style={{color:'#71ebce'}}>Practice a mixed block in Retraining →</a>}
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
                {modes.length > 1 && <label>Game mode
                  <select value={mode} onChange={e => { setMode(e.target.value); setSystem(''); }}>
                    <option value="">{modes.length === 1 ? MODE_NAMES[modes[0][0]] || modes[0][0] : 'All game modes'} ({state.items.length})</option>
                    {modes.map(([key, n]) => <option key={key} value={key}>{MODE_NAMES[key] || key} ({n})</option>)}
                  </select>
                </label>}
                <label>Subject or system
                  <select value={system} onChange={e => setSystem(e.target.value)}>
                    <option value="">All subjects ({inMode.length})</option>
                    {systems.map(([key, n]) => <option key={key} value={key}>{key} ({n})</option>)}
                  </select>
                </label>
              </div>
              {control}
            </section>

            <section className="mg-card">
              <h2>2 · Your ratings <small>({scoped.length} questions)</small></h2>
              <div className="mg-ratings" role="group" aria-label="Ratings to export">
                {ratingOptions.map(r => {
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
                <button type="button" onClick={() => { setExcluded(new Set()); setPref({ ratings: ratingOptions.map(r => r.key) }); }}>Select all</button>
                <button type="button" onClick={() => setPref({ ratings: [] })}>Clear</button>
                <strong aria-live="polite">{picked.length} selected</strong>
              </div>
              <label className="mg-focus">Filter by topic, question or answer
                <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. anaemia" />
              </label>
              {!candidates.length && (query || !scoped.length) && <p className="mg-small">No questions match these filters.</p>}
              {candidates.length > 0 && <details className="mg-preview" key={mode + '/' + system}>
                <summary>Choose individual questions ({picked.length} of {candidates.length})</summary>
                <div className="mg-tools">
                  <button type="button" onClick={() => setExcluded(prev => {
                    const next = new Set(prev);
                    candidates.forEach(i => next.delete(i));
                    return next;
                  })}>Include all shown</button>
                  <button type="button" onClick={() => setExcluded(prev => new Set([...prev, ...candidates]))}>Uncheck all shown</button>
                </div>
                <ol className="mg-list">
                  {candidates.map(i => <li key={i.mode + ':' + i.id}>
                    <label>
                    <input type="checkbox" checked={!excluded.has(i)} onChange={() => setExcluded(prev => {
                      const next = new Set(prev);
                      if (next.has(i)) next.delete(i); else next.add(i);
                      return next;
                    })} />
                    <strong>{ratingOptions.find(r => r.key === i.rating)?.label}</strong>
                    <small> · {[MODE_NAMES[i.mode] || i.mode, areaOf(i), i.topic, Number.isFinite(Date.parse(i.at)) && markedDay.format(new Date(i.at))].filter(Boolean).join(' · ')}</small>
                    <span style={{display:'block'}}>{i.q || 'Question ' + i.id}</span></label>
                  </li>)}
                </ol>
              </details>}
            </section>

            <section className="mg-card">
              <h2>3 · Export to ChatGPT or Claude</h2>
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
                {recall && batchSize < picked.length && <label>Question range
                  <select value={batch} onChange={e => setBatch(Number(e.target.value))}>
                    {Array.from({ length: Math.ceil(picked.length / batchSize) }, (_, i) => (
                      <option key={i} value={i}>{i * batchSize + 1}–{Math.min((i + 1) * batchSize, picked.length)}</option>
                    ))}
                  </select>
                </label>}
              </div>
              <p className="mg-small">Includes {Math.min(prefs.max || available, available - start)} of {available} available question texts. {picked.length > available && (picked.length - available) + ' missing texts will be listed by ID and rating.'}</p>
              <label className="mg-focus">Anything to focus on today? <span>(optional)</span>
                <input value={focus} onChange={e => setFocus(e.target.value)} maxLength={200} placeholder="e.g. I keep mixing up the anaemias" />
              </label>
              <div className="mg-actions">
                <button type="button" className="mg-go" onClick={() => copy('https://chatgpt.com/')} disabled={!picked.length || !text.trim()}>
                  Copy &amp; open ChatGPT ↗
                </button>
                <button type="button" className="mg-go" onClick={() => copy('https://claude.ai/new')} disabled={!picked.length || !text.trim()}>
                  Copy &amp; open Claude ↗
                </button>
                <button type="button" className="mg-copy" disabled={!picked.length || !text.trim()} onClick={() => {
                  const link = document.createElement('a');
                  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
                  link.download = recall ? `mehlman-${rapidRecall ? 'rapid' : 'recall'}-${start + 1}-${Math.min(start + batchSize, picked.length)}.txt` : 'medvale-' + (mode || 'ratings') + '.txt';
                  link.click();
                  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
                }}>Download .txt</button>
                <button type="button" className="mg-copy" onClick={() => copy(false)} disabled={!picked.length || !text.trim()}>Copy only</button>
              </div>
              {copied === 'copy' && <p className="mg-ok">Copied. Paste it into your chat and press Enter.</p>}
              {copied === 'fail' && <p className="mg-warn">Your browser blocked the clipboard. Select the text below and copy it by hand.</p>}
              <p className="mg-small">Review your message before sharing. Paste it into the chat or attach the downloaded file. Nothing is sent automatically. Images are excluded.</p>
              <details className="mg-preview">
                <summary>See and edit the message ({text.length.toLocaleString()} characters)</summary>
                <textarea value={text} onChange={e => setEdited(e.target.value)} rows={16} spellCheck={false} />
                {edited != null && <button type="button" className="mg-reset" onClick={() => setEdited(null)}>Undo my edits</button>}
              </details>
            </section>
          </>
        )}

        {signedIn && !scope && <GptConnect />}
      </div>
    </div>
  );
}
