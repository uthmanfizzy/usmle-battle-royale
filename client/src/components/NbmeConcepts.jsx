import { useEffect, useState } from 'react';
import index from '../data/nbme/stepOneConcepts.json';
import NbmeScan from './NbmeScan';
import './NbmeConcepts.css';

const total = Object.values(index.forms).reduce((sum, count) => sum + count, 0);
const ranked = index.entries.map((entry, i) => ({ ...entry, rank: i + 1 }));

function Preview({ form, id }) {
  const [question, setQuestion] = useState(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    form.load().then(blocks => {
      const match = blocks.flatMap(b => b.practice || b.questions).find(q => q.id === id);
      if (active) setQuestion(match || false);
    }).catch(() => { if (active) setQuestion(false); });
    return () => { active = false; };
  }, [form, id, retry]);
  if (question === false) return <button type="button" className="nb-btn" onClick={() => {
    setQuestion(null);
    setRetry(i => i + 1);
  }}>Question unavailable · Retry</button>;
  if (!question) return <p role="status">Loading question…</p>;
  return question.scan ? <NbmeScan q={question} /> : <p>{question.stem}</p>;
}

function Sources({ refs, forms, filter }) {
  const [selected, setSelected] = useState(null);
  return <div className="nbc-sources">
    <p>Select a question to preview it without starting a block.</p>
    {Object.entries(refs).map(([number, ids]) => (
      <div className="nbc-form" key={number} data-match={number === filter}>
        <b>NBME {number}</b>
        {ids.map(id => {
          const [block, item] = id.slice(1).split('-q');
          const active = selected?.number === number && selected.id === id;
          return <button type="button" key={id} aria-expanded={active}
            aria-label={`NBME ${number}, block ${block}, question ${Number(item)}`}
            onClick={() => setSelected(active ? null : { number, id })}>
            Block {block} · Q{Number(item)}
          </button>;
        })}
        {selected?.number === number && <div className="nbc-preview">
          <Preview key={selected.id} form={forms.find(f => f.id === 'nbme-s1-' + number)} id={selected.id} />
        </div>}
      </div>
    ))}
  </div>;
}

function Concept({ entry, forms, filter }) {
  const [open, setOpen] = useState(false);
  const { name, count, refs, rank } = entry;
  return <article className="nbc-row">
    <button type="button" className="nbc-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span className="nbc-rank">#{rank}</span>
      <span className="nbc-name">{name}
        <span className="nbc-track" aria-hidden="true"><span style={{ width: count / ranked[0].count * 100 + '%' }} /></span>
      </span>
      <span className="nbc-count"><b>{count} questions</b>{Object.keys(refs).length} forms</span>
      <span aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    {open && <Sources refs={refs} forms={forms} filter={filter} />}
  </article>;
}

export default function NbmeConcepts({ forms, onBack, topRight }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const term = query.trim().toLowerCase();
  const results = ranked.filter(e => (!filter || e.refs[filter]) && e.name.toLowerCase().includes(term));
  return <div className="nb-page">
    <div className="nb-topline">
      <button type="button" className="nb-back" onClick={onBack}>← Practice Forms</button>
      <span className="nb-top-r">{topRight}</span>
    </div>
    <header className="nb-hero">
      <span className="nb-eyebrow">Step 1 · {forms.length} NBME forms</span>
      <h1>Repeated <span className="nb-grad">concepts</span></h1>
      <p>These concepts appear on at least two forms. Expand a concept to see where it came up.</p>
      <p className="nbc-coverage">Matched {index.matched.toLocaleString()} of {total.toLocaleString()} questions.
        A question can cover several concepts. Automated matches from stems, keys and explanations may miss or misclassify topics.</p>
    </header>
    <div className="nbc-controls">
      <input type="search" aria-label="Search concepts" placeholder="Search concepts" value={query}
        onChange={event => setQuery(event.target.value)} />
      <select aria-label="Filter by form" value={filter} onChange={event => setFilter(event.target.value)}>
        <option value="">All forms</option>
        {Object.keys(index.forms).map(id => <option key={id} value={id}>NBME {id}</option>)}
      </select>
    </div>
    <div className="nbc-meta">
      <span role="status">{results.length} {results.length === 1 ? 'concept' : 'concepts'} · Ranked by question count across all forms</span>
      {(filter || query) && <button type="button" className="nb-back" onClick={() => {
        setQuery(''); setFilter('');
      }}>Clear filters</button>}
    </div>
    {!results.length && <p>No matches. Try a different concept or form.</p>}
    {results.map(entry => <Concept key={entry.name} entry={entry} forms={forms} filter={filter} />)}
  </div>;
}
