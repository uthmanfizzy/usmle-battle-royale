import { useMarkedDate } from './MarkedDate';
import { useEffect, useMemo, useState } from 'react';
import { getToken } from '../auth';
import { loadGaps, loadBankQuestions, buildPrompt, loadDeckRatings, RATINGS, EXPORT_RATINGS, MODE_NAMES } from '../gaps/gaps';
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

const bankOptions = Object.keys(MODE_NAMES)
  .filter(key => !['system_sprint', 'retraining', 'anki', 'hy_flashcards'].includes(key))
  .sort((a, b) => MODE_NAMES[a].localeCompare(MODE_NAMES[b]));

export default function MyGaps(props) {
  const { scope, localItems, deck } = props;
  const [source, setSource] = useState('rated');
  const browse = source !== 'rated';
  const fullBank = source === 'all';
  const banks = scope ? scope.split(',') : bankOptions;
  const [bank, setBank] = useState(banks.length === 1 ? banks[0] : '');
  const canBrowse = Boolean(getToken() || localItems) && (deck || !localItems ||
    (scope !== 'mehlman_recall' && localItems.some(i => !i.rating || i.rating === 'unrated')));
  const controls = canBrowse && <section className="mg-card">
    <div className="mg-source" role="group" aria-label="Questions to export">
      {[['rated', 'Rated questions'], ['unrated', 'Unrated questions'],
        ...(!deck && !localItems ? [['all', props.blockId != null ? 'Entire block' : props.formId ? 'Entire form' : 'Entire Qbank']] : [])
      ].map(([key, name]) => (
        <button key={key} type="button" className={'mg-chip' + (source === key ? ' is-on' : '')}
          aria-pressed={source === key} onClick={() => setSource(key)}>{name}</button>
      ))}
    </div>
    {browse && <>
      <p className="mg-small">{fullBank
        ? 'Includes rated, unrated and unseen questions. Download the text file and attach it to ChatGPT or Claude if the message is too long to paste.'
        : 'Includes unseen questions and ones you answered without a rating.'}</p>
      {banks.length > 1 && <div className="mg-row mg-filters"><label>Question bank
        <select value={bank} onChange={e => setBank(e.target.value)}>
          <option value="">Choose a bank</option>
          {banks.map(id => <option key={id} value={id}>{MODE_NAMES[id] || id}</option>)}
        </select>
      </label></div>}
    </>}
  </section>;
  return <ExportSelection key={source + '-' + bank} {...props}
    controls={controls} browse={browse} fullBank={fullBank} bank={bank} />;
}

function ExportSelection({ onExit, scope, localItems, deck, step, rapidRecall, controls, browse, fullBank, bank, formId, blockId }) {
  const recall = scope === 'mehlman_recall' && !!localItems;
  const ratingOptions = recall ? EXPORT_RATINGS : RATINGS;
  const [state, setState] = useState({ loading: true, error: null, items: [] });
  const [prefs, setPrefs] = useState(() => scope || browse ? {
    exam: step ? 's' + step : ['saudi_mle', 'ore_lds', 'oet', 'anki'].includes(browse ? bank : scope) ? 'general' : 'both', ratings: [], max: browse && !fullBank ? 10 : 0,
  } : loadPrefs());
  const [excluded, setExcluded] = useState(new Set());
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('');
  const [system, setSystem] = useState('');
  const [focus, setFocus] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [edited, setEdited] = useState(null);       // the prompt after hand edits, or null
  const [copied, setCopied] = useState(null);       // 'copy' | 'fail'
  const signedIn = Boolean(getToken());

  useEffect(() => {
    if (!signedIn && !localItems) { setState({ loading: false, error: 'signin', items: [] }); return; }
    let live = true;
    if (browse && !bank) return;
    const request = localItems ? Promise.resolve({
      items: recall ? localItems : localItems.filter(i => (!i.rating || i.rating === 'unrated') === browse)
        .map(i => browse ? { ...i, rating: 'unrated' } : i), problems: [],
    }) : deck ? loadDeckRatings(deck, browse)
      : browse ? loadBankQuestions(bank, step, formId, blockId, fullBank) : loadGaps(scope, step);
    request.then(r => {
      if (!live) return;
      if (scope && !browse) setPrefs(p => ({ ...p, ratings: scope !== 'retraining' && !recall && r.items.some(i => i.rating === 'knowledge_gap')
        ? ['knowledge_gap'] : ratingOptions.map(r => r.key) }));
      setState({ loading: false, error: null, items: r.items, partial: r.problems.length > 0 });
    })
      .catch(e => { if (live) setState({ loading: false, error: e.message === 'not_deployed' ? 'not_deployed' : 'failed', items: [] }); });
    return () => { live = false; };
  }, [signedIn, scope, localItems, deck, step, recall, ratingOptions, bank, browse, fullBank, formId, blockId]);

  const setPref = (patch) => setPrefs(p => {
    const n = { ...p, ...patch };
    if (!scope && !browse) try { localStorage.setItem(PREFS, JSON.stringify(n)); } catch { /* private mode */ }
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
    return scoped.filter(i => (browse || prefs.ratings.includes(i.rating)) &&
      (!term || [i.q, i.a, i.topic, i.system].join(' ').toLowerCase().includes(term)));
  }, [scoped, prefs.ratings, query, browse]);
  const picked = useMemo(() => candidates.filter(i => !excluded.has(i)), [candidates, excluded]);
  const [page, setPage] = useState(0);
  useEffect(() => { setPage(0); }, [candidates]);
  const previewSize = 50;
  const first = page * previewSize;
  const [batch, setBatch] = useState(0);
  useEffect(() => { setBatch(0); }, [picked, prefs.max]);
  const batchSize = (recall || browse) && prefs.max ? prefs.max : picked.length;
  const start = batch * batchSize < picked.length ? batch * batchSize : 0;
  const available = picked.filter(i => i.q).length;
  const exam = EXAMS.find(e => e.id === prefs.exam) || EXAMS[0];
  const prompt = useMemo(() => {
    const options = { items: browse ? picked.slice(start, start + batchSize) : picked, exam: exam.text, maxQs: prefs.max || picked.length, focus };
    return recall ? recallPrompt({ ...options, start }, rapidRecall) : buildPrompt(options);
  }, [picked, exam.text, prefs.max, focus, recall, rapidRecall, start, browse, batchSize]);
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
          <h1>{deck?.name || (scope && !scope.includes(',') ? MODE_NAMES[scope] || scope : 'My study questions')}{step ? ' · Step ' + step : ''}{rapidRecall && ' · Rapid recall'}</h1>
          <p>Paste your selection into ChatGPT or Claude. Ask why an answer is correct, explore a topic or practise one question at a time.</p>
          {!scope && !deck && <a href="/retraining" style={{color:'#71ebce'}}>Practice a mixed block in Retraining →</a>}
        </header>

        {controls}
        {browse && !bank ? null : state.loading ? (
          <p className="mg-note">{fullBank ? 'Loading all questions…' : browse ? 'Finding unrated questions…' : 'Gathering your ratings…'}</p>
        ) : state.error === 'signin' ? (
          <p className="mg-note">Sign in to see your knowledge gaps.</p>
        ) : state.error === 'not_deployed' ? (
          <p className="mg-note">This needs the latest server update. Try again once it has been deployed.</p>
        ) : state.error ? (
          <p className="mg-note">Couldn’t load your questions or verify your ratings. Please try again.</p>
        ) : !state.items.length ? (
          <p className="mg-note">{fullBank ? "No questions found." : browse ? "No unrated questions found in this selection." : state.partial ? "Some ratings couldn’t be loaded. Please try again." : "No ratings yet."} {!browse && controls && "Choose another export option to get started."}</p>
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
              {!browse && control}
            </section>

            <section className="mg-card">
              <h2>2 · {fullBank ? 'All questions' : browse ? 'Unrated questions' : 'Your ratings'} <small>({scoped.length} questions)</small></h2>
              {!browse && <>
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
              </>}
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
                  })}>Include all matches</button>
                  <button type="button" onClick={() => setExcluded(prev => new Set([...prev, ...candidates]))}>Uncheck all matches</button>
                </div>
                {candidates.length > previewSize && <div className="mg-tools">
                  <button type="button" disabled={!page} onClick={() => setPage(page - 1)}>Previous</button>
                  <span>{first + 1}–{Math.min(first + previewSize, candidates.length)} of {candidates.length}</span>
                  <button type="button" disabled={first + previewSize >= candidates.length} onClick={() => setPage(page + 1)}>Next</button>
                </div>}
                <ol className="mg-list" key={page} start={first + 1}>
                  {candidates.slice(first, first + previewSize).map(i => <li key={i.mode + ':' + i.id}>
                    <label>
                    <input type="checkbox" checked={!excluded.has(i)} onChange={() => setExcluded(prev => {
                      const next = new Set(prev);
                      if (next.has(i)) next.delete(i); else next.add(i);
                      return next;
                    })} />
                    <strong>{EXPORT_RATINGS.find(r => r.key === i.rating)?.label}</strong>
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
                    <option value="0">All selected ({picked.length})</option>
                    {[10, 25, 50].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
                {(recall || browse) && batchSize < picked.length && <label>Question range
                  <select value={batch} onChange={e => setBatch(Number(e.target.value))}>
                    {Array.from({ length: Math.ceil(picked.length / batchSize) }, (_, i) => (
                      <option key={i} value={i}>{i * batchSize + 1}–{Math.min((i + 1) * batchSize, picked.length)}</option>
                    ))}
                  </select>
                </label>}
              </div>
              {browse && <p className="mg-small">The message includes available answers. Your tutor will be asked to wait for your response before explaining them.</p>}
              <p className="mg-small">Includes {Math.min(prefs.max || available, available - start)} of {available} available question texts. {picked.length > available && (picked.length - available) + ' missing texts will be listed by ID and rating.'}</p>
              <label className="mg-focus">Anything to focus on today? <span>(optional)</span>
                <input value={focus} onChange={e => setFocus(e.target.value)} maxLength={200} placeholder="e.g. I keep mixing up the anaemias" />
              </label>
              <div className="mg-actions">
                <button type="button" className="mg-copy" disabled={!picked.length || !text.trim()} onClick={() => {
                  const link = document.createElement('a');
                  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
                  link.download = fullBank ? 'medvale-' + bank + (picked.length === state.items.length && !prefs.max ? '-all' : '-selection-' + (start + 1)) + '.txt' : browse ? 'medvale-' + bank + '-unrated-' + (start + 1) + '.txt' : recall ? `mehlman-${rapidRecall ? 'rapid' : 'recall'}-${start + 1}-${Math.min(start + batchSize, picked.length)}.txt` : 'medvale-' + (mode || 'ratings') + '.txt';
                  link.click();
                  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
                }}>{fullBank ? 'Download ' + Math.min(batchSize, picked.length - start).toLocaleString() + ' questions (.txt)' : 'Download .txt'}</button>
                <button type="button" className="mg-go" onClick={() => copy('https://chatgpt.com/')} disabled={!picked.length || !text.trim()}>
                  Copy &amp; open ChatGPT ↗
                </button>
                <button type="button" className="mg-go" onClick={() => copy('https://claude.ai/new')} disabled={!picked.length || !text.trim()}>
                  Copy &amp; open Claude ↗
                </button>
                <button type="button" className="mg-copy" onClick={() => copy(false)} disabled={!picked.length || !text.trim()}>Copy only</button>
              </div>
              {copied === 'copy' && <p className="mg-ok">Copied. Paste it into your chat and press Enter.</p>}
              {copied === 'fail' && <p className="mg-warn">Your browser blocked the clipboard. Select the text below and copy it by hand.</p>}
              <p className="mg-small">Review your message before sharing. Paste it into the chat or attach the downloaded file. Nothing is sent automatically. Images are excluded.</p>
              <details className="mg-preview" onToggle={e => setPreviewOpen(e.currentTarget.open)}>
                <summary>See and edit the message ({text.length.toLocaleString()} characters)</summary>
                {previewOpen && <textarea value={text} onChange={e => setEdited(e.target.value)} rows={16} spellCheck={false} />}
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
