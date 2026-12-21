import { useMarkedDate } from './MarkedDate';
import { StudyExportDialog } from './StudyExport';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getToken, getIdentity } from '../auth';
import { MODE_NAMES, RATINGS } from '../gaps/gaps';
import { weak, lengths, clean, filterItems, byMode, mix, choices, matchesExam } from '../gaps/retraining';
import { loadRetraining, saveRating } from '../gaps/retrainingApi';
import { useStudySession } from '../studySession';
import { optionDisplay } from '../hyd/pastStep1/optionDisplay';
import { OriginalScan } from './NbmeScan';
import './Retraining.css';

const name = mode => MODE_NAMES[mode] || mode.replaceAll('_', ' ');
const label = key => RATINGS.find(r => r.key === key)?.label;
const toggle = (list, x) => list.includes(x) ? list.filter(v => v !== x) : list.concat(x);
const digits = value => value.replace(/[^0-9]/g, '').slice(0, 6);
const initial = {ratings: weak, sizes:lengths.map(s => s[0]), min:'', max:'', query:''};
const num = n => n.toLocaleString();
const media = src => {
  const url = typeof src === 'string' ? src : src?.url || src?.src;
  return /^(https?:\/\/|\/(?!\/)|data:image\/)/i.test(url) ? url : null;
};

function Setup({items, exam, start, notice, reload}) {
  const [filters, setFilters] = useState(initial);
  const [excluded, setExcluded] = useState([]);
  const [caps, setCaps] = useState({});
  const [size, setSize] = useState('20');
  const [balanced, setBalanced] = useState(true);
  const update = patch => setFilters(f => ({...f, ...patch}));
  const modes = useMemo(() => [...byMode(items).keys()].sort((a,b) => name(a).localeCompare(name(b))), [items]);
  const dates = useMarkedDate(items);
  const dated = dates.filtered;
  const pools = useMemo(() => byMode(filterItems(dated, filters)), [dated, filters]);
  const counts = useMemo(() => {
    const rows = filterItems(dated, {...filters, ratings:weak});
    const totals = {}, kg = {};
    for (const row of rows) {
      if (!excluded.includes(row.mode)) totals[row.rating] = (totals[row.rating] || 0) + 1;
      if (row.rating === 'knowledge_gap') kg[row.mode] = (kg[row.mode] || 0) + 1;
    }
    return {totals,kg};
  }, [dated, filters, excluded]);
  const included = modes.filter(m => !excluded.includes(m) && pools.has(m) && (!caps[m] || Number(caps[m])));
  const total = included.reduce((n,m) => n + Math.min(Number(caps[m] || Infinity), pools.get(m).length), 0);
  const n = size === 'all' ? total : Math.min(total, Number(size));
  const [exporting, setExporting] = useState(false);
  const block = useMemo(() => mix(pools, excluded, caps, n, balanced), [pools, excluded, caps, n, balanced]);
  function reset() {
    dates.reset();
    setFilters(initial); setExcluded([]); setCaps({}); setSize('20'); setBalanced(true);
  }
  return <>
    <div className="rt-title">
      <div><h1>Retraining</h1><p>Mix questions you’ve rated across your study modes.</p></div>
      <button className="rt-link" onClick={reload}>Refresh ratings ↻</button>
    </div>
    {notice}
    {!items.length ? <div className="rt-panel"><h2>No questions to retrain yet</h2>
      <p>Rate a question Knowledge Gap, Careless Miss, Lucky Guess or Somewhat Know to bring it here.</p></div> :
    <div className="rt-layout">
      <div>
        <section className="rt-panel">
          <div className="rt-row"><h2>Ratings</h2><button className="rt-link" onClick={reset}>Reset all</button></div>
          <div className="rt-picks">
            {weak.map(key => <button key={key} aria-pressed={filters.ratings.includes(key)}
              onClick={() => update({ratings:toggle(filters.ratings,key)})}>
              <strong>{num(counts.totals[key] || 0)}</strong>{label(key)}
            </button>)}
          </div>
          <div className="rt-row">
            <button className="rt-link" onClick={() => update({ratings:['knowledge_gap']})}>Knowledge Gaps only</button>
            <button className="rt-link" onClick={() => update({ratings:weak})}>All four</button>
          </div>
          {dates.control}
          <hr />
          <h2>Question length</h2>
          <div className="rt-picks rt-length">
            {lengths.map(([id,title,hint]) => <button key={id} aria-pressed={filters.sizes.includes(id)}
              onClick={() => update({sizes:toggle(filters.sizes,id)})}>{title}<small>{hint}</small></button>)}
          </div>
          <div className="rt-row">
            <button className="rt-link" onClick={() => update({sizes:['short','medium'],min:'',max:''})}>Exclude long</button>
            <button className="rt-link" onClick={() => update({sizes:['long'],min:'',max:''})}>Long only</button>
            <button className="rt-link" onClick={() => update({sizes:initial.sizes,min:'',max:''})}>All lengths</button>
          </div>
          <details><summary>Custom word range {filters.min || filters.max ? '· ' + (filters.min || 1) + '–' + (filters.max || '∞') : ''}</summary>
            <div className="rt-row">{['min','max'].map(k => <label key={k}>{k === 'min' ? 'Minimum' : 'Maximum'} <input inputMode="numeric" value={filters[k]} placeholder="Any" onChange={e => update({[k]:digits(e.target.value)})}/></label>)}</div>
            <small>Counts words in the question stem, excluding options. Applies within selected lengths.</small>
          </details>
        </section>
        <section className="rt-panel">
          <div className="rt-row"><h2>Game modes</h2>
            <a className="rt-jump" href="#rt-block">Block size ↓</a>
            <button className="rt-link" onClick={() => setExcluded([])}>All</button>
            <button className="rt-link" onClick={() => setExcluded(modes)}>None</button></div>
          <input type="search" aria-label="Filter by topic, system or stem" placeholder="Search topics, systems or question text" value={filters.query} onChange={e => update({query:e.target.value})}/>
          <p className="rt-hint">KG = Knowledge Gap. Set a maximum per mode or leave it blank for any number.</p>
          {modes.map(m => {
            const count = pools.get(m)?.length || 0;
            return <div className="rt-source" key={m}>
              <label><input type="checkbox" checked={!excluded.includes(m)} onChange={() => setExcluded(toggle(excluded,m))}/>
                <span>{name(m)}<small>{num(count)} matched · {num(counts.kg[m] || 0)} KG</small></span>
              </label>
              <button className="rt-link" aria-label={'Only ' + name(m)} onClick={() => setExcluded(modes.filter(v => v !== m))}>Only</button>
              <input inputMode="numeric" disabled={excluded.includes(m)} aria-label={'Maximum from ' + name(m)} placeholder="Max" value={caps[m] || ''} onChange={e => setCaps({...caps,[m]:digits(e.target.value)})}/>
            </div>;
          })}
        </section>
      </div>
      <aside id="rt-block" className="rt-panel rt-summary">
        <small className="rt-kicker">YOUR BLOCK</small>
        <div aria-live="polite"><strong className="rt-big">{num(total)}</strong> available
          <p>From {included.length} {included.length === 1 ? 'mode' : 'modes'} after filters and caps</p></div>
        <hr />
        <h2>Block size</h2>
        <div className="rt-bar">{[10,20,40,80].map(x => <button key={x} aria-pressed={Number(size)===x} onClick={() => setSize(String(x))}>{x}</button>)}<button aria-pressed={size==='all'} onClick={() => setSize('all')}>All</button></div>
        <label className="rt-row">Custom size<input inputMode="numeric" placeholder="All" value={size === 'all' ? '' : size} onChange={e => setSize(digits(e.target.value))}/></label>
        <h2>Mix</h2>
        <div className="rt-bar">{[true,false].map(v => <button key={String(v)} aria-pressed={v === balanced} onClick={() => setBalanced(v)}>{v ? 'Even split' : 'Random'}</button>)}</div>
        <p>{balanced ? 'Take turns across modes, then fill from those with questions left.' : 'Give every matched question the same chance within your caps.'}</p>
        <button className="rt-primary" disabled={!n} onClick={() => start(block)}>
          {n ? 'Start ' + n + (n===1?' question':' questions') + ' →' : 'No questions selected'}
        </button>
        <button className="rt-link" disabled={!n} onClick={() => setExporting(true)}>Export block to ChatGPT or Claude ↗</button>
        {exporting && <StudyExportDialog scope="retraining" step={exam} localItems={block} onExit={() => setExporting(false)} />}
        <small>Fully Understood and Long-term Memory stay out of the pool. New ratings update the original mode.</small>
      </aside>
    </div>}
  </>;
}

function Card({item, onRate, busy, error, study}) {
  const [pick, setPick] = useState(null);
  const [options] = useState(() => choices(item));
  const [imageError, setImageError] = useState(false);
  const texts = options.map(o => o.text);
  const shown = item.mode === 'past_usmle' && texts.length ? optionDisplay(texts) : texts;
  const revealed = pick !== null;
  const feedback = useRef(null);
  useEffect(() => {
    if (revealed) feedback.current?.scrollIntoView({block:'start'});
  }, [revealed]);
  const right = pick?.text === item.a;
  const explanation = Array.isArray(item.explanation) ? item.explanation.map(clean).filter(Boolean).join('\n') : clean(item.explanation);
  const images = Array.isArray(item.images) && item.images.length ? item.images : [item.image];
  function choose(o) {
    if (revealed) return;
    study.touch();
    setPick(o);
  }
  return <div className="rt-panel rt-card">
    <div className="rt-tags"><span>{name(item.mode)}</span><span>{label(item.rating)}</span><span>{item.words} words</span></div>
    <div className="rt-stem">{item.q}</div>
    {item.scan && <OriginalScan key={item.scan.form + '-' + item.scan.n}
      q={{ scan: item.scan, stem: item.q, options: options.map(o => ({ t: o.text })) }} />}
    {images.map((image,i) => media(image) && <img key={i} src={media(image)} alt={'Question figure ' + (i+1)} onError={() => setImageError(true)}/>)}
    {imageError && <p role="alert">A figure did not load. Skip this question to keep its rating.</p>}
    {media(item.audio) && <audio controls src={media(item.audio)}/>}
    {Array.isArray(item.labs) && <table><tbody>{item.labs.map(([k,v],i) => <tr key={i}><td>{k}</td><td>{v}</td></tr>)}</tbody></table>}
    {Array.isArray(item.cols) && <p>{item.cols.join(' · ')}</p>}
    {options.length ? options.map((o,i) => {
      const image = media(item.optionImages?.[o.i]);
      const state = !revealed ? '' : o.text === item.a ? 'is-right' : pick === o ? 'is-wrong' : '';
      return <button className={'rt-choice '+state} key={o.i} disabled={revealed} onClick={() => choose(o)}>
        <b>{String.fromCharCode(65+i)}</b><span>{revealed ? o.text : shown[i]}{image && <img src={image} alt="Answer figure"/>}</span>
      </button>;
    }) : !revealed && <button className="rt-primary" onClick={() => choose({})}>Reveal answer</button>}
    {revealed && <div className="rt-feedback" ref={feedback}>
      <b role="status">{options.length ? right ? 'Correct' : 'Incorrect' : 'Answer'} · {item.a}</b>
      {explanation && <p>{explanation}</p>}
      {!right && clean(item.why?.[pick.text]) && <p>{clean(item.why[pick.text])}</p>}
      <hr/><h2>Rate and continue</h2>
      <div className="rt-grades">{RATINGS.filter(r => item.mode !== 'hy_flashcards' || r.key !== 'long_term_memory').map(r =>
        <button disabled={busy} key={r.key} onClick={() => onRate(r.key,options.length ? right : r.weight===0)}>{r.label}</button>)}</div>
      {busy && <p role="status">Saving…</p>}
      {error && <p role="alert">{error}</p>}
    </div>}
  </div>;
}

export default function Retraining({onExit}) {
  const [exam,setExam] = useState(() => {
    const param = new URLSearchParams(window.location.search).get('step');
    if (param === '1' || param === '2') return Number(param);
    try { return localStorage.getItem('mv_fa_step') === '2' ? 2 : 1; } catch { return 1; }
  });
  function selectExam(step) {
    setExam(step);
    try { localStorage.setItem('mv_fa_step', String(step)); } catch { /* storage disabled */ }
    const url = new URL(window.location.href);
    url.searchParams.set('step', step);
    window.history.replaceState(window.history.state, '', url);
  }
  const [state,setState] = useState(null);
  const examItems = useMemo(() => state?.items?.filter(item => matchesExam(item, exam)), [state, exam]);
  const [version,refresh] = useState(0);
  const [run,setRun] = useState(null);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [owner] = useState(getIdentity);
  const scroller = useRef(null);
  const request = useRef(null);
  const lock = useRef(false);
  const item = run?.block[run.index];
  const study = useStudySession({mode:'retraining',active:!!item,subject:'Mixed review'});
  useEffect(() => {
    if (!getToken()) return;
    let live = true;
    // Strict Mode can mount the loader twice. Reuse only this mount's request.
    if (request.current?.version !== version) {
      request.current = {version, promise:loadRetraining()};
    }
    request.current.promise.then(data => { if (live) setState(data); },
      () => { if (live) setState({failed:true}); });
    return () => { live = false; };
  }, [version]);
  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
  }, [run?.index]);
  const reload = () => { setState(null); refresh(v => v+1); };
  const finish = () => { study.flush(); setRun(null); setError(''); };
  function skip() {
    if (lock.current) return;
    setError('');
    study.touch();
    if (run.index + 1 === run.block.length) study.flush();
    setRun({...run,index:run.index+1,skipped:run.skipped+1});
  }
  async function rate(key, right) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true); setError('');
    try {
      if (!getToken() || getIdentity() !== owner) throw Error();
      await saveRating(item,key);
      study.count(right, [item.q, item.labs], item.mode);
      const next = {...run,index:run.index+1,retired:run.retired+Number(!weak.includes(key))};
      setState(s => ({...s,items:weak.includes(key)
        ? s.items.map(q => q.key === item.key ? {...q, rating:key, at:new Date().toISOString()} : q)
        : s.items.filter(q => q.key !== item.key)}));
      setRun(next);
      if (next.index === next.block.length) study.flush();
    } catch {
      setError('Rating not saved. Check your connection and sign-in, then choose a rating to retry.');
    } finally { setBusy(false); lock.current = false; }
  }
  return <main className="rt" ref={scroller}><div className="rt-wrap">
    <nav className="rt-row">
      <button className="rt-link" disabled={busy} onClick={run ? finish : onExit}>{run ? '← End block' : '← Training Grounds'}</button>
      <span className="rt-kicker">↻ RETRAINING</span>
    </nav>
    {!getToken() || getIdentity() !== owner ? <section className="rt-panel"><h1>Retraining</h1><p>Sign in to use your saved ratings.</p><a href="/">Go to sign in</a></section>
      : !state ? <p role="status">Gathering your rated questions…</p>
      : state.failed ? <div className="rt-panel" role="alert">Couldn’t load your ratings. <button onClick={reload}>Try again</button></div>
      : <div hidden={!!run}>
        <div className="rt-bar" role="group" aria-label="Exam">
          {[1,2].map(step => <button key={step} aria-pressed={exam === step} onClick={() => selectExam(step)}>
            {step === 1 ? 'Step 1' : 'Step 2 CK'}
          </button>)}
        </div>
        <Setup key={exam} exam={exam} items={examItems} reload={reload}
          notice={(state.missing || state.problems.length) ? <p role="status" className="rt-warning">
            {state.missing ? num(state.missing) + ' items lack a usable question or answer. ' : ''}
            {state.problems.length ? 'Some sources were unavailable: ' + state.problems.join(', ') : ''}</p> : null}
          start={block => { study.touch(); setRun({block,index:0,retired:0,skipped:0}); }}/></div>}
    {run && getToken() && getIdentity() === owner && <div className="rt-run">
      {item ? <>
        <div className="rt-row"><b>Question {run.index+1} of {run.block.length}</b><button disabled={busy} className="rt-link" onClick={skip}>Skip without rating →</button></div>
        <progress value={run.index} max={run.block.length} aria-label="Questions completed"/>
        <Card key={item.key} item={item} onRate={rate} busy={busy} error={error} study={study}/>
      </> : <section className="rt-panel"><h1>Block complete</h1>
        <p>{run.index-run.skipped} rated · {run.retired} mastered · {run.skipped} skipped</p>
        <button className="rt-primary" onClick={finish}>Build another block →</button></section>}
    </div>}
  </div></main>;
}
