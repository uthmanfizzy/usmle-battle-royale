import { completionPercent } from '../utils/bankProgress.mjs';
import { useMemo, useState } from 'react';
import { FA_RATING_FILTERS } from './FARatings';
import { studyPools } from '../hyd/pastStep1/study';

const fmt = n => n.toLocaleString('en-GB');
const choices = [['all','All questions'],['unseen','Unseen'],['missed','Missed']];
const colors = ['#ff929b','#ffb388','#ffda80','#8fcaff','#69e5c1','#bdaaff','#98acc3'];

// The Qbank screen for one exam (Step 1 or Step 2 CK); exam is its short name.
export default function StepOneStudy({ exam = 'Step 1', bank, results, ratings, mine, system, setSystem,
  filter, setFilter, size, setSize, start, pending, error }) {
  const [search,setSearch] = useState('');
  const { pools, groups, done, missed } = useMemo(
    () => studyPools(bank,results,ratings,system), [bank,results,ratings,system]);
  const visible = groups.filter(g => g.name.toLowerCase().includes(search.trim().toLowerCase()));
  const ready = mine.signedIn && !mine.loading && !mine.problem;
  const rating = FA_RATING_FILTERS.find(r=>r.key === filter);
  const pool = rating && !ready ? [] : pools[filter] || [];
  const selection = rating?.label || choices.find(([k])=>k===filter)?.[1];
  const percent = completionPercent(done, bank.length);
  const select = (key) => setFilter(key === filter ? 'all' : key);
  function row({name, total, done}) {
    return <button type="button" className="qb-system" key={name} aria-pressed={system===name}
      onClick={()=>{ setSystem(system===name?'':name); setSearch(''); }}>
      <span>{name || 'All systems'}</span>
      <span className="qb-track"><i style={{width:completionPercent(done, total)+'%'}} /></span>
      <span>{fmt(done)}</span><strong>{fmt(total)}</strong>
    </button>;
  }
  return <section className="qb" aria-label={exam + ' question bank'}>
    <header className="qb-head">
      <div><small>PAST USMLE &nbsp; / &nbsp; ALL YEARS</small>
        <h1>{exam} <span>QBank</span></h1>
        <p>{fmt(bank.length)} unique questions · {groups.length} systems and subjects</p>
      </div>
      <div className="qb-metrics">
        <div><strong>{fmt(done)}</strong>Answered</div>
        <div><strong>{fmt(bank.length-done)}</strong>Unseen</div>
        <div><strong>{done ? Math.round(100*(done-missed)/done)+'%' : '—'}</strong>Accuracy</div>
      </div>
    </header>
    <div className="qb-grid">
      <div className="qb-panel">
        <h2>Systems &amp; subjects</h2>
        <input type="search" aria-label="Find a system or subject" placeholder="Search systems and subjects" value={search} onChange={e=>setSearch(e.target.value)} />
        <div className="qb-label"><span>System</span><span>{percent}% complete</span><span>Done</span><span>Total</span></div>
        {row({name:'',total:bank.length,done})}
        <div className="qb-list">{visible.map(row)}{!visible.length && <p>No matching systems.</p>}</div>
        <p>Each question counts once under its original subject. Progress is local to this browser.</p>
      </div>
      <div className="qb-panel">
        <h2>Build a study block</h2>
        <p>Choose a question set or a recall rating.</p>
        <div className="qb-choices">
          {choices.map(([key,label])=><button type="button" key={key} aria-pressed={filter===key}
            onClick={()=>setFilter(key)}>{label}<strong>{fmt(pools[key].length)}</strong></button>)}
        </div>
        <h3>Your ratings</h3>
        {!ready && <p role="status">{!mine.signedIn ? 'Sign in to save and review ratings.' : mine.loading ? 'Loading ratings…' : 'Ratings unavailable. Reopen the bank to retry.'}</p>}
        {FA_RATING_FILTERS.map(({key,label},i)=><button type="button" className="qb-rating" key={key}
          disabled={!ready} aria-pressed={filter===key} onClick={()=>select(key)}>
          <i style={{background:colors[i]}}/>{label}<strong>{ready ? fmt(pools[key]?.length || 0) : '—'}</strong>
        </button>)}
        <div className="qb-size"><h3>Block size</h3>
          {[10,20,40].map(n=><button type="button" key={n} aria-pressed={size===n} onClick={()=>setSize(n)}>{n}</button>)}
        </div>
        <p aria-live="polite">{system || 'All systems'} · {selection} · {fmt(pool.length)} available</p>
        <button type="button" className="qb-start" disabled={pending || !pool.length} onClick={()=>start(pool)}>
          {pending ? 'Loading…' : pool.length ? 'Start '+Math.min(size,pool.length)+(pool.length===1?' question →':' questions →') : 'No matching questions'}
        </button>
        {error && <p role="alert">{error}</p>}
      </div>
    </div>
  </section>;
}
