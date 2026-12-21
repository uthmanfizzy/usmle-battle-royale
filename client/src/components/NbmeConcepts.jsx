import { useEffect, useMemo, useRef, useState } from 'react';
import index from '../data/nbme/stepOneConcepts.json';
import review from '../data/nbme/conceptReview.json';
import { rankConcepts } from '../data/nbme/rankConcepts.mjs';
import { StepOnePreview } from './NbmeScan';
import './NbmeConcepts.css';

const total = Object.values(index.forms).reduce((sum, count) => sum + count, 0);
const views = { concept: 'Repeated concepts', system: 'Systems', subject: 'Subjects' };
const microGroups = [...new Set(Object.values(review).map(card => card.microbiology).filter(Boolean))].sort();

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
  return question.scan ? <StepOnePreview q={question} /> : <p>{question.stem}</p>;
}

function formName(forms, id) {
  return forms.find(f => f.id === 'nbme-s1-' + id)?.name ?? id;
}

function Sources({ refs, forms, filter }) {
  const [selected, setSelected] = useState(null);
  return <div className="nbc-sources">
    <p>Select a question to preview it without starting a block.</p>
    {Object.entries(refs).map(([number, ids]) => (
      <div className="nbc-form" key={number} data-match={number === filter}>
        <b>{formName(forms, number)}</b>
        {ids.map(id => {
          const [block, item] = id.slice(1).split('-q');
          const active = selected?.number === number && selected.id === id;
          return <button type="button" key={id} aria-expanded={active}
            aria-label={`${formName(forms, number)}, block ${block}, question ${Number(item)}`}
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

function QuickReview({ card }) {
  return <div className="nbc-review">
    <small>{[card.system, card.subject].filter(Boolean).join(' · ')}</small>
    <p>{card.question}</p>
    <details>
      <summary><span>Show answer</span><span>Hide answer</span></summary>
      <strong>{card.answer}</strong>
    </details>
  </div>;
}

function RankingRow({ entry, forms, filter, onBrowseMicro }) {
  const [open, setOpen] = useState(false);
  const { name, count, refs, rank, formCount, children, card } = entry;
  return <article className="nbc-row">
    <button type="button" className="nbc-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span className="nbc-rank">#{rank}</span>
      <span className="nbc-name">{name}
        <span className="nbc-track" aria-hidden="true"><span style={{ width: entry.width + '%' }} /></span>
      </span>
      <span className="nbc-count"><b>{count} {count === 1 ? 'question' : 'questions'}</b>
        {formCount} {formCount === 1 ? 'form' : 'forms'}</span>
      <span aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    {open && (children ? <div className="nbc-children">
      {onBrowseMicro && <button type="button" className="nb-stem-toggle" onClick={onBrowseMicro}>
        Browse microbiology by topic
      </button>}
      {children.map(child => <RankingRow key={child.name} entry={child} forms={forms} filter={filter} />)}
    </div> : <>
      <QuickReview card={card} />
      <Sources refs={refs} forms={forms} filter={filter} />
    </>)}
  </article>;
}

export default function NbmeConcepts({ forms, onBack, topRight }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [mode, setMode] = useState('concept');
  const [microGroup, setMicroGroup] = useState('');
  const micro = mode === 'microbiology';
  const viewsRef = useRef(null);
  function changeView(key) {
    setMode(key);
    setQuery('');
    setMicroGroup('');
    viewsRef.current?.scrollIntoView({ block: 'nearest' });
  }
  const unit = micro ? 'concept' : mode;
  const { rows, covered } = useMemo(() => rankConcepts(index.entries, review, mode, filter, microGroup),
    [mode, filter, microGroup]);
  const search = 'Search ' + unit + 's';
  const term = query.trim().toLowerCase();
  const results = rows.filter(e => e.name.toLowerCase().includes(term));
  return <div className="nb-page">
    <div className="nb-topline">
      <button type="button" className="nb-back" onClick={onBack}>← Practice Forms</button>
      <span className="nb-top-r">{topRight}</span>
    </div>
    <header className="nb-hero">
      <span className="nb-eyebrow">Step 1 · {forms.length} practice forms</span>
      <h1>Analysis of <span className="nb-grad">NBMEs &amp; Free 120</span></h1>
      <p>Compare question frequency, then open a concept for a short practice question and its source forms.</p>
    </header>
    <div ref={viewsRef} className="nbc-views" role="group" aria-label="Analyze by">
      {Object.entries(views).map(([key, label]) => <button type="button" key={key}
        aria-pressed={(micro ? 'subject' : mode) === key} onClick={() => changeView(key)}>{label}</button>)}
    </div>
    {micro && <h2 className="nb-sec-h">Microbiology</h2>}
    {micro && <div className="nbc-groups" role="group" aria-label="Microbiology topics">
      {['', ...microGroups].map(group => <button type="button" key={group}
        aria-pressed={microGroup === group} onClick={() => setMicroGroup(group)}>
        {group || 'All topics'}
      </button>)}
    </div>}
    <p className="nbc-coverage">Based on {covered.toLocaleString()} of {(index.forms[filter] ?? total).toLocaleString()} questions
      {' '}linked to concepts found on two or more forms. Matches are estimates.
      {micro && ' The Microbiology view also covers antimicrobial topics from Pharmacology.'}
      {unit !== 'concept' && ' Each question counts once per ' + mode + ' and may appear in several.'}
      {mode === 'system' && ' General topics without a specific system are excluded.'}</p>
    <div className="nbc-controls">
      <input type="search" aria-label={search} placeholder={search} value={query}
        onChange={event => setQuery(event.target.value)} />
      <select aria-label="Filter by form" value={filter} onChange={event => setFilter(event.target.value)}>
        <option value="">All forms</option>
        {Object.keys(index.forms).map(id => <option key={id} value={id}>{formName(forms, id)}</option>)}
      </select>
    </div>
    <div className="nbc-meta">
      <span role="status">{results.length} {unit}{results.length === 1 ? '' : 's'} · Ranked by question count {filter ? 'on ' + formName(forms, filter) : 'across all forms'}</span>
      {(filter || query || microGroup) && <button type="button" className="nb-back" onClick={() => {
        setQuery(''); setFilter(''); setMicroGroup('');
      }}>Clear filters</button>}
    </div>
    {!results.length && <p>No matches. Try a different search or form.</p>}
    {results.map(entry => <RankingRow key={filter + mode + entry.name} entry={entry} forms={forms} filter={filter}
      onBrowseMicro={mode === 'subject' && entry.name === 'Microbiology' ? () => changeView('microbiology') : undefined} />)}
  </div>;
}
