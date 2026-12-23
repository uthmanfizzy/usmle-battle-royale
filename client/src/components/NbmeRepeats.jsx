import { useMemo, useState } from 'react';
import index from '../data/nbme/stepOneRepeats.json';
import { formOf, kinds, repeatCoverage } from '../data/nbme/repeatCoverage.mjs';

const numbers = Object.keys(index.forms).map(Number);
const fmt = n => n.toLocaleString();
const percent = (n, total) => (100 * n / total).toFixed(1) + '%';
const ranges = ['25-30', '31-33'].map(range => {
  const cutoff = Number(range.split('-')[0]) - 1;
  const earlier = 'through-' + cutoff;
  const { rows, total } = repeatCoverage(index, earlier, range);
  return { earlier, range, cutoff, count: rows.length, total };
});
const rangeLabel = range => 'NBMEs ' + range.replace('-', '–');

function label(ref) {
  const [form, id] = ref.split('/');
  const [block, number] = id.slice(1).split('-q');
  return 'NBME ' + form + ' · Block ' + block + ' · Q' + Number(number);
}

function Question({ reference, forms, Preview }) {
  const form = forms.find(f => f.id === 'nbme-s1-' + formOf(reference));
  return <section>
    <h4>{label(reference)}</h4>
    {form ? <Preview key={reference} form={form} id={reference.split('/')[1]} /> : 'Form unavailable'}
  </section>;
}

function Repeat({ row, topics, showTopics, ...props }) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(0);
  const match = row.sources[position];
  return <details className="nbc-row nbo-detail nbr-row" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>{label(row.to)} <span className="nbo-action">{kinds[row.kind]}</span>
      <small>Earlier on {[...new Set(row.sources.map(s => formOf(s.from)))].sort((a,b) => a-b).map(n => 'NBME ' + n).join(', ')}</small>
      {showTopics && <strong>{match.fact || topics}</strong>}
    </summary>
    {open && <>
      {row.sources.length > 1 && <div className="nbc-controls nbo-filters">
        <select aria-label="Earlier question" value={position} onChange={e => setPosition(Number(e.target.value))}>
          {row.sources.map(({ from, kind }, i) => <option value={i} key={from}>{label(from)} · {kinds[kind]}</option>)}
        </select>
      </div>}
      {match.fact && !showTopics && <details key={match.from} className="nbc-review">
        <summary>Reveal the shared fact</summary>{match.fact}
      </details>}
      <div className="nbo-pair">
        <Question reference={match.from} {...props} />
        <Question reference={row.to} {...props} />
      </div>
    </>}
  </details>;
}

export default function NbmeRepeats({ entries, ...props }) {
  const [earlier, setEarlier] = useState('any');
  const [later, setLater] = useState('');
  const [kind, setKind] = useState('');
  const [query, setQuery] = useState('');
  const [showTopics, setShowTopics] = useState(false);
  const [limit, setLimit] = useState(20);
  const { rows, counts, byForm, total } = useMemo(() => repeatCoverage(index, earlier, later), [earlier, later]);
  const topics = useMemo(() => {
    const map = new Map();
    for (const entry of entries) for (const [form, ids] of Object.entries(entry.refs)) {
      for (const id of ids) {
        const key = form + '/' + id;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(entry.name);
      }
    }
    return map;
  }, [entries]);
  const term = query.trim().toLowerCase();
  const results = rows.filter(row => (!kind || row.kind === kind) && (!term ||
    [label(row.to), ...(topics.get(row.to) || []), ...row.sources.flatMap(s => [s.fact, label(s.from)])]
      .some(text => text.toLowerCase().includes(term))));
  function changeLater(value) {
    setLater(value);
    setQuery('');
    setKind('');
    setLimit(20);
  }
  return <section className="nbr">
    <div className="nbc-controls nbo-filters">
      <label>Study first
        <select value={earlier} onChange={e => { setEarlier(e.target.value); changeLater(''); }}>
          <option value="any">Any lower-numbered NBME</option>
          {[19, 24, 30].map(n => <option key={n} value={'through-' + n}>All available NBMEs through {n}</option>)}
          {numbers.slice(0, -1).map(n => <option key={n} value={n}>NBME {n} only</option>)}
        </select>
      </label>
      <label>Look for repeats on
        <select value={later} onChange={e => changeLater(e.target.value)}>
          <option value="">All later forms</option>
          {ranges.filter(r => r.cutoff >= byForm[0].form - 1).map(({ range }) =>
            <option key={range} value={range}>{rangeLabel(range)}</option>)}
          {byForm.map(({ form }) => <option key={form} value={form}>NBME {form}</option>)}
        </select>
      </label>
    </div>
    <h2 className="nb-sec-h">{fmt(rows.length)} of {fmt(total)} questions {later ? 'on ' + (later.includes('-') ? rangeLabel(later) : 'NBME ' + later) : 'on later forms'} had an earlier match ({percent(rows.length, total)})</h2>
    <p>Use earlier forms to practice the reasoning. Reworded questions can be missed, and these counts don’t predict your score.</p>
    <div className="nbr-table" role="group" aria-label="Compare earlier and later forms">
      {ranges.map(r => <button key={r.range} type="button"
        aria-pressed={earlier === r.earlier && later === r.range}
        onClick={() => { setEarlier(r.earlier); changeLater(r.range); }}>
        <span>{rangeLabel(r.range)}<br />vs forms through {r.cutoff}</span>
        <b>{r.count} of {fmt(r.total)}</b>
      </button>)}
    </div>
    <details className="nbc-coverage nbo-help">
      <summary>See counts for each later form</summary>
      <div className="nbr-table">
        {byForm.map(({ form, count, total: size }) => <button type="button" key={form}
          aria-pressed={later === String(form)} onClick={() => changeLater(String(form))}>
          NBME {form}<b>{count} of {size}</b>
        </button>)}
      </div>
    </details>
    <details className="nbc-coverage nbo-help">
      <summary>What counts as a repeat?</summary>
      We compared the text and choices of {fmt(Object.values(index.forms).reduce((a,b) => a+b, 0))} practice questions on {numbers.length} available Step 1 NBMEs in form number order. Free 120 is excluded.
      Each later question counts once, under its strongest match. Same wording ignores spacing and choice order.
      Similar wording is an automated estimate. Same fact uses selected pairs testing a specific point, such as how the same drug works.
      A shared topic alone doesn’t count. Scans, missing keys and transcription errors can affect matching. The list of reworded questions is incomplete.
    </details>
    <div className="nbo-stats" role="group" aria-label="Filter repeated questions">
      {Object.entries({ all: 'All repeats', ...kinds }).map(([id, title]) => {
        const key = id === 'all' ? '' : id;
        return <button type="button" key={id} aria-pressed={kind === key} onClick={() => { setKind(key); setLimit(20); }}>
          {title}<strong>{key ? counts[key] : rows.length}</strong>
        </button>;
      })}
    </div>
    <div className="nbc-controls nbo-filters">
      <input type="search" placeholder="Search a topic, drug or form" aria-label="Search repeated questions"
        value={query} onChange={e => { setQuery(e.target.value); setLimit(20); }} />
      <button type="button" className="nb-stem-toggle" aria-pressed={showTopics}
        onClick={() => setShowTopics(!showTopics)}>{showTopics ? 'Hide topics' : 'Show topics (may reveal answers)'}</button>
    </div>
    <p role="status" className="nbc-coverage">{results.length ? fmt(results.length) + ' results · Open a question to compare both forms.' : 'No matches found for these filters.'}</p>
    {results.slice(0, limit).map(row => <Repeat key={earlier + '/' + row.to} row={row}
      topics={topics.get(row.to)?.join(' · ')} showTopics={showTopics} {...props} />)}
    {results.length > limit && <button type="button" className="nb-btn" onClick={() => setLimit(limit + 20)}>Show more</button>}
  </section>;
}
