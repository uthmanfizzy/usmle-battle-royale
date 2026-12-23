import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import stepOne from '../data/nbme/stepOneConcepts.json';
import review from '../data/nbme/conceptReview.json';
import stepTwo from '../data/nbme/stepTwoConcepts.json';
import { clinicalReview } from '../data/nbme/stepTwoTopics.mjs';
import { rankConcepts, selectCorpus, stepTwoQuestion } from '../data/nbme/rankConcepts.mjs';
import { OriginalScan, StepOnePreview, PracticeReference } from './NbmeScan';
import { AnalysisTutor } from './TutorCopy';
import './NbmeConcepts.css';

const NbmeRepeats = lazy(() => import('./NbmeRepeats'));
const NbmeOverlap = lazy(() => import('./NbmeOverlap'));
const stepTwoReview = { ...review, ...clinicalReview };
const sources = { '': 'All', nbme: 'NBME only', cms: 'CMS only' };
const views = { concept: 'Repeated concepts', system: 'Systems', subject: 'Subjects' };
function plain(text) {
  return text?.replace(/\{\{([^|]+)\|\|.*?\}\}/g, '$1').replaceAll('**', '');
}

function ClinicalPreview({ q }) {
  const scan = q.scan || q.sourceScans?.question;
  const scanOnly = q.scan && q.options.every(o => /^Option [A-Z]$/.test(o.t));
  return <div className="nb-text-preview">
    {!scanOnly && <p className="nb-stem">{plain(q.stem)}</p>}
    {scan && <OriginalScan q={q} scan={scan} />}
    {q.labs && <div className="nb-labs-scroll"><table className="nb-labs"><tbody>
      {q.labs.map(([label, value], i) => <tr key={i}><td>{label}</td><td>{value}</td></tr>)}
    </tbody></table></div>}
    {q.stem2 && <p>{plain(q.stem2)}</p>}
    {q.image && <img src={q.image.src} alt={q.image.alt} />}
    {q.ask && <p>{plain(q.ask)}</p>}
    {!scanOnly && <ol type="A">{q.options.map((o, i) => <li key={i}>{plain(o.t)}</li>)}</ol>}
  </div>;
}

function findForm(forms, id) {
  return forms.find(f => f.id === id || f.id === 'nbme-s1-' + id);
}

function AnswerReveal({ q }) {
  const [shown, setShown] = useState(false);
  if (q.reference) return <PracticeReference reference={q.reference} />;
  const choice = Number.isInteger(q.answer) && q.options?.[q.answer];
  if (!choice) return <p className="nbc-coverage">No answer key is available for this question.</p>;
  const letter = String.fromCharCode(65 + q.answer);
  const text = plain(choice.t);
  return <div className="nbc-answer">
    <button type="button" className="nb-stem-toggle" aria-expanded={shown}
      onClick={() => setShown(value => !value)}>{shown ? 'Hide answer' : 'Reveal answer'}</button>
    {shown && <strong>Answer {letter}{text && !/^Option [A-Z]$/.test(text) && text !== letter && ' · ' + text}</strong>}
  </div>;
}

function Preview({ form, id, renderReview, comparison }) {
  const clinical = !form.id.startsWith('nbme-s1-');
  const [question, setQuestion] = useState(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    form.load().then(blocks => {
      const match = clinical ? stepTwoQuestion(blocks, id) : blocks.flatMap(b => b.practice || b.questions).find(q => q.id === id);
      if (active) setQuestion(match || false);
    }).catch(() => { if (active) setQuestion(false); });
    return () => { active = false; };
  }, [form, id, retry, clinical]);
  if (question === false) return <button type="button" className="nb-btn" onClick={() => {
    setQuestion(null);
    setRetry(i => i + 1);
  }}>Question unavailable · Retry</button>;
  if (!question) return <p role="status">Loading question…</p>;

  return <>
    {clinical ? <ClinicalPreview q={question} /> : question.scan ? <StepOnePreview q={question} /> : <p>{question.stem}</p>}
    {renderReview?.(question)}
    <AnswerReveal q={question} />
    {!clinical && !!question.explain?.length && <details>
      <summary>Show form explanation</summary>
      {[question.explain].flat().map((line, i) => <p key={i}>{line}</p>)}
    </details>}
    {!clinical && <AnalysisTutor form={form} q={question} comparison={comparison && comparison(question)} />}
  </>;
}

function formName(forms, id) {
  return findForm(forms, id)?.name ?? id;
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
          <Preview key={number + selected.id} form={findForm(forms, number)} id={selected.id} />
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

function ConceptSources({ entry, forms, filter }) {
  const [narrow, setNarrow] = useState(false);
  const topics = !entry.parent && forms[0]?.id.startsWith('nbme-s1-')
    ? stepOne.subtopics.filter(t => t.parent === entry.name && (!filter || t.refs[filter])) : [];
  return <>
    {!entry.parent && <QuickReview card={entry.card} />}
    {!!topics.length && <div className="nbc-groups nbc-depth" role="group" aria-label={entry.name + ' detail'}>
      <button type="button" aria-pressed={!narrow} onClick={() => setNarrow(false)}>All questions</button>
      <button type="button" aria-pressed={narrow} onClick={() => setNarrow(true)}>Repeated subconcepts ({topics.length})</button>
    </div>}
    {narrow ? <div className="nbc-children">
      <p className="nbc-coverage">Each group tests a narrower idea on at least two forms. Some questions only appear in the broader topic.</p>
      {rankConcepts(topics, review, 'subconcept', filter).rows.map(topic =>
        <RankingRow key={topic.name} entry={topic} forms={forms} filter={filter} />)}
    </div> : <Sources refs={entry.refs} forms={forms} filter={filter} />}
  </>;
}

function RankingRow({ entry, forms, filter, onBrowseMicro }) {
  const [open, setOpen] = useState(false);
  const { name, count, rank, formCount, children, parent } = entry;
  return <article className="nbc-row">
    <button type="button" className="nbc-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span className="nbc-rank">#{rank}</span>
      <span className="nbc-name">{parent && <small>{parent}</small>}{name}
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
    </div> : <ConceptSources entry={entry} forms={forms} filter={filter} />)}
  </article>;
}

export default function NbmeConcepts({ forms, step1 = true, onBack, topRight }) {
  const [source, setSource] = useState('');
  const index = useMemo(() => step1 ? stepOne : selectCorpus(stepTwo, source), [step1, source]);
  const cards = step1 ? review : stepTwoReview;
  const total = Object.values(index.forms).reduce((sum, count) => sum + count, 0);
  const microGroups = useMemo(() => [...new Set(index.entries.map(e => cards[e.name].microbiology).filter(Boolean))].sort(), [index, cards]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [mode, setMode] = useState('concept');
  const [microGroup, setMicroGroup] = useState('');
  const micro = mode === 'microbiology';
  const narrow = mode === 'subconcept';
  const viewsRef = useRef(null);
  function changeView(key) {
    setMode(key);
    setQuery('');
    setMicroGroup('');
    viewsRef.current?.scrollIntoView({ block: 'nearest' });
  }
  const unit = micro ? 'concept' : mode;
  const { rows, covered } = useMemo(() => rankConcepts(narrow ? index.subtopics : index.entries, cards, mode, filter, microGroup),
    [index, cards, mode, narrow, filter, microGroup]);
  const search = 'Search ' + unit + 's';
  const term = query.trim().toLowerCase();
  const results = rows.filter(e => e.name.toLowerCase().includes(term) || e.parent?.toLowerCase().includes(term));
  return <div className="nb-page">
    <div className="nb-topline">
      <button type="button" className="nb-back" onClick={onBack}>← Practice Forms</button>
      <span className="nb-top-r">{topRight}</span>
    </div>
    <header className="nb-hero">
      <span className="nb-eyebrow">{step1 ? 'Step 1' : 'Step 2 CK'} · {Object.keys(index.forms).length} practice forms</span>
      <h1>Analysis of <span className="nb-grad">{step1 ? 'NBMEs & Free 120' : 'NBMEs & CMS forms'}</span></h1>
      <p>{mode === 'repeats' ? 'How often do earlier NBMEs prepare you for the same question on a later form?' : mode === 'overlap' ? 'See which questions and concepts two sources have in common.' : 'Open a topic to see its practice questions.'}</p>
    </header>
    {!step1 && <div className="nbc-views nbc-bank" role="group" aria-label="Question sources">
      {Object.entries(sources).map(([key, label]) => <button type="button" key={key}
        aria-pressed={source === key} onClick={() => {
          if (key === source) return;
          setSource(key); setFilter(''); setMicroGroup('');
        }}>{label}</button>)}
    </div>}
    <div ref={viewsRef} className="nbc-views" role="group" aria-label="Analyze by">
      {Object.entries(step1 ? { ...views, repeats: 'Repeated questions', overlap: 'Qbank overlap' } : views).map(([key, label]) => <button type="button" key={key}
        aria-pressed={(micro ? 'subject' : narrow ? 'concept' : mode) === key} onClick={() => changeView(key)}>{label}</button>)}
    </div>
    {mode === 'repeats' ? <Suspense fallback={<p role="status">Loading repeated questions…</p>}>
      <NbmeRepeats forms={forms} Preview={Preview} entries={index.entries} />
    </Suspense> : mode === 'overlap' ? <Suspense fallback={<p role="status">Loading comparison…</p>}>
      <NbmeOverlap forms={forms} Preview={Preview} AnswerReveal={AnswerReveal} />
    </Suspense> : <>
    {step1 && (mode === 'concept' || narrow) && <div className="nbc-groups" role="group" aria-label="Level of detail">
      <button type="button" aria-pressed={!narrow} onClick={() => setMode('concept')}>Broad concepts</button>
      <button type="button" aria-pressed={narrow} onClick={() => setMode('subconcept')}>Repeated subconcepts</button>
    </div>}
    {micro && <h2 className="nb-sec-h">Microbiology</h2>}
    {micro && <div className="nbc-groups" role="group" aria-label="Microbiology topics">
      {['', ...microGroups].map(group => <button type="button" key={group}
        aria-pressed={microGroup === group} onClick={() => setMicroGroup(group)}>
        {group || 'All topics'}
      </button>)}
    </div>}
    <p className="nbc-coverage">{narrow ? 'These questions test the same specific idea on at least two forms.' :
      'Topics appear on at least two forms. Questions on the same topic can test different ideas.'}</p>
    <details className="nbc-coverage nbo-help">
      <summary>How are questions counted?</summary>
      {covered.toLocaleString()} of {(index.forms[filter] ?? total).toLocaleString()} questions appear in this view before search.
      {!narrow && ' Topic matches are estimates.'}
      {!step1 && ' Includes unscored practice. Separate review items, concise copies and CMS-style originals are excluded.'}
      {micro && ' Microbiology includes antimicrobial topics from Pharmacology.'}
      {unit !== 'concept' && !narrow && ' Each question counts once per ' + mode + ' and may appear in several.'}
      {mode === 'system' && ' General topics without a specific system are excluded.'}
    </details>
    <div className="nbc-controls">
      <input type="search" aria-label={search} placeholder={search} value={query}
        onChange={event => setQuery(event.target.value)} />
      <select aria-label="Filter by form" value={filter} onChange={event => setFilter(event.target.value)}>
        <option value="">All forms</option>
        {Object.keys(index.forms).map(id => <option key={id} value={id}>{formName(forms, id)}</option>)}
      </select>
    </div>
    <div className="nbc-meta">
      <span role="status">{results.length} {unit}{results.length === 1 ? '' : 's'} · Ranked by question count {filter ? 'on ' + formName(forms, filter) : source ? 'across ' + source.toUpperCase() + ' forms' : 'across all forms'}</span>
      {(filter || query || microGroup) && <button type="button" className="nb-back" onClick={() => {
        setQuery(''); setFilter(''); setMicroGroup('');
      }}>Clear filters</button>}
    </div>
    {!results.length && <p>No matches. Try a different search or form.</p>}
    {results.map(entry => <RankingRow key={source + filter + mode + entry.name} entry={entry} forms={forms} filter={filter}
      onBrowseMicro={mode === 'subject' && entry.name === 'Microbiology' ? () => changeView('microbiology') : undefined} />)}
    </>}
  </div>;
}
