import { useEffect, useMemo, useState } from 'react';
import { renderStem } from '../utils/renderStem';
import { localReview, evidenceFor } from '../data/nbme/bankReview.mjs';
import { authFetch } from '../auth';
import local from '../data/nbme/stepOneOverlap.json';
import { compareBanks, conceptOverlap, questionOverlap } from '../data/nbme/compareBanks.mjs';

const banks = {
  medworld: 'MedWorld Original', concise: 'MedWorld Concise',
  amboss: 'Amboss Quest · Qbank', amboss_200_concepts: 'Amboss Quest · 200 Concepts',
  ethics: 'Amboss Quest · HY Ethics', medrx: 'MedRx', rapid: 'MedRx Rapid',
};
const categories = { exact: 'Same wording', topic: 'Shared topic', bankNotes: 'Bank explanation only', formNotes: 'Form explanation only', none: 'No match found' };
const fmt = n => n.toLocaleString();
const percent = (n, total) => total ? (100 * n / total).toLocaleString(undefined, { maximumFractionDigits: 1 }) + '%' : '—';
function label(q) {
  if (!q.form) return String(q.id);
  const [block, num] = q.id.slice(1).split('-q');
  return q.formName + ' · Block ' + block + ' · Q' + Number(num);
}

function MatchDetail({ question, topic, field }) {
  const evidence = evidenceFor(question, topic, field);
  return <div className="nbo-evidence">
    {!evidence ? 'Could not locate this match in the current text. Check the question and explanation.'
      : <><b>{evidence.location}{field === 'extra' && ' only'}</b>
        {evidence.term && <div>{evidence.before}<mark>{evidence.term}</mark>{evidence.after}</div>}</>}
  </div>;
}

function BankQuestion({ q, AnswerReveal, evidence }) {
  return <>
    <div className="stem-text">{renderStem(q.stem)}</div>
    {q.images?.map((src, i) => <img key={i} src={src} alt={'Question figure ' + (i + 1)} />)}
    {q.requiresFigure && !q.images?.length && <p>See the original bank for the required figure.</p>}
    <ol type="A">{q.options.map((choice, i) => <li key={i}>
      {choice.t?.replace(/^[A-J][.)]\s+/, '')}
      {choice.image && <img src={choice.image} alt={'Choice ' + String.fromCharCode(65 + i)} />}
    </li>)}</ol>
    {evidence}
    <AnswerReveal q={q} />
    {!!q.explain.length && <details>
      <summary>Show bank explanation</summary>
      {q.explain.map((note, i) => <div key={i}>{renderStem(note)}</div>)}
    </details>}
  </>;
}

function useQuestion(mode, bank) {
  const [q, setQ] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      if (local[mode]) {
        const item = await localReview(mode, bank.id);
        if (item?.requiresFigure) {
          try {
            const response = await authFetch('/api/medworld-questions/options?imageStems=1&ids=' + encodeURIComponent(bank.id),
              { signal: controller.signal });
            if (response.ok) item.images = (await response.json()).options?.[bank.id]?.images;
          } catch { /* Show the missing figure notice alongside the available text. */ }
        }
        return item;
      }
      const res = await authFetch('/api/nbme/step1/overlap/' + mode + '/' + encodeURIComponent(bank.id),
        { signal: controller.signal });
      if (!res.ok) throw Error();
      return res.json();
    }
    load().then(item => {
      if (!controller.signal.aborted) setQ(item || false);
    }).catch(() => { if (!controller.signal.aborted) setQ(false); });
    return () => controller.abort();
  }, [mode, bank.id, retry]);
  return [q, () => { setQ(null); setRetry(n => n + 1); }];
}

function PracticeSide({ mode, item, topic, field, evidence, AnswerReveal, q, retry }) {
  return <section><h4>{banks[mode]} · {item.id}</h4>
    {q === false ? <button className="nb-btn" type="button" onClick={retry}>Question unavailable · Retry</button>
      : !q ? <p role="status">Loading question…</p>
      : <BankQuestion q={q} AnswerReveal={AnswerReveal}
        evidence={evidence && <MatchDetail question={q} topic={topic} field={field} />} />}
  </section>;
}

function Pair({ bank, exam, topic, mode, forms, Preview, AnswerReveal, bankField, examField }) {
  const [q, retry] = useQuestion(mode, bank);
  const [evidence, setEvidence] = useState(false);
  const form = forms.find(f => f.id === 'nbme-s1-' + exam.form);
  const comparison = q && (question => [
    'Compare the NBME question above with this practice question from ' + banks[mode] + ' · ' + bank.id + '.',
    'Check whether they test the same idea or just mention it. The proposed match is ' + topic +
      (bankField === 'extra' ? ' in the bank explanation only' : examField === 'extra' ? ' in the form explanation only' : '') + '.',
    examField === 'extra' && 'Form explanation — ' + [question.explain].flat().join(' '),
    q.stem, ...q.options.map((option, i) => String.fromCharCode(65 + i) + ') ' + option.t),
    Number.isInteger(q.answer) && 'Practice question key ' + String.fromCharCode(65 + q.answer),
    bankField === 'extra' && q.explain.join('\n'),
    (q.images?.length || q.requiresFigure) && 'Ask me for the bank figure if needed.',
  ].filter(Boolean).join('\n'));
  return <>
    <button className="nb-stem-toggle" type="button" aria-expanded={evidence}
      onClick={() => setEvidence(!evidence)}>{evidence ? 'Hide match evidence' : 'Show match evidence (may reveal answers)'}</button>
    <div className="nbo-pair">
      <PracticeSide mode={mode} item={bank} topic={topic} field={bankField} evidence={evidence}
        AnswerReveal={AnswerReveal} q={q} retry={retry} />
      <section><h4>{label(exam)}</h4>
        <Preview form={form} id={exam.id} comparison={comparison}
          renderReview={question => evidence && <MatchDetail question={question} topic={topic} field={examField} />} />
      </section>
    </div>
  </>;
}

function Comparison({ row, term, ...props }) {
  const [linkIndex, setLinkIndex] = useState(() => Math.max(0, row.links.findIndex(l => l.name.toLowerCase().includes(term))));
  const [position, setPosition] = useState(0);
  const { name, matches, from, to } = row.links[linkIndex];
  const reverse = !!row.item.form;
  const bank = reverse ? matches[position] : row.item;
  const exam = reverse ? row.item : matches[position];
  return <>
    <div className="nbc-controls nbo-filters">
      <select aria-label="Shared concept" value={linkIndex}
        onChange={e => { setLinkIndex(Number(e.target.value)); setPosition(0); }}>
        {row.links.map((link, i) => <option key={i} value={i}>
          {link.name} · {link.matches.length}
          {link.from === 'extra' && (reverse ? ' · Form explanation only' : ' · Bank explanation only')}
          {link.to === 'extra' && (reverse ? ' · Bank explanation only' : ' · Form explanation only')}
        </option>)}
      </select>
      <select aria-label="Matching question" value={position} onChange={e => setPosition(Number(e.target.value))}>
        {matches.map((q, i) => <option key={i} value={i}>{label(q)}</option>)}
      </select>
    </div>
    <Pair key={linkIndex + '/' + position} {...props} topic={name} bank={bank} exam={exam}
      bankField={reverse ? to : from} examField={reverse ? from : to} />
  </>;
}

function Evidence({ row, ...props }) {
  const [open, setOpen] = useState(false);
  return <details className="nbc-row nbo-detail" onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>{label(row.item)}{row.links.length > 0 && <>
      {' — ' + (row.links.find(l => l.name.toLowerCase().includes(props.term)) || row.links[0]).name}
      <span className="nbo-action">{open ? 'Close comparison' : 'Compare questions'}</span>
    </>}</summary>
    {open && (row.links.length ? <Comparison row={row} {...props} /> :
      row.item.form ? <props.Preview form={props.forms.find(f => f.id === 'nbme-s1-' + row.item.form)} id={row.item.id} />
        : <p>No matching wording or indexed topic found.</p>)}
  </details>;
}

function Results({ bank, exams, mode, ...props }) {
  const bankName = banks[mode];
  const [reverse, setReverse] = useState(false);
  const [kind, setKind] = useState('');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(25);
  const source = reverse ? exams : bank;
  const target = reverse ? bank : exams;
  const groups = useMemo(() => compareBanks(source, target), [source, target]);
  const active = kind || (groups.topic.length ? 'topic' : Object.keys(groups).find(k => groups[k].length));
  const term = query.trim().toLowerCase();
  const rows = groups[active].filter(({ item, links }) => !term || label(item).toLowerCase().includes(term)
    || links.some(l => l.name.toLowerCase().includes(term)));
  const count = groups.exact.length + groups.topic.length;
  function reset() { setQuery(''); setLimit(25); }
  return <>
    <div className="nbc-views" role="group" aria-label="Count questions from">
      {[bankName + ' questions', 'Form questions'].map((name, i) => <button type="button" key={name}
        aria-pressed={reverse === !!i} onClick={() => { setReverse(!!i); setKind(''); reset(); }}>{name}</button>)}
    </div>
    <h2 className="nb-sec-h">{fmt(count)} of {fmt(source.length)} {reverse ? 'form' : bankName} questions match ({percent(count, source.length)})</h2>
    <p>A match means the same wording or a shared topic in {reverse ? bankName : 'the selected forms'}. Explanation mentions don’t count.</p>
    <div className="nbo-stats" role="group" aria-label="Filter by strongest match">
      {Object.entries(categories).map(([key, name]) => <button key={key} type="button" aria-pressed={key === active}
        onClick={() => { setKind(key); reset(); }}>
        {name}<strong>{fmt(groups[key].length)}</strong>
      </button>)}
    </div>
    <details className="nbc-coverage nbo-help"><summary>How do matches work?</summary>
      Each question counts once. Identical stems and choices come first, ignoring spacing, case and choice order.
      Next come shared topics in the stem or correct answer. Topics can test different ideas.
      A mention only in a bank explanation comes next, then one only in a form explanation.
      Explanations include wrong choices and are available for {fmt(exams.filter(q => q.hasExplanation).length)} of {fmt(exams.length)} form questions
      {' '}and {fmt(bank.filter(q => q.hasExplanation).length)} of {fmt(bank.length)} bank questions.
      Text matching can miss paraphrases and ignores images.
    </details>
    <div className="nbc-controls">
      <input type="search" aria-label="Search current matches" placeholder={reverse ? 'Search form questions or topics' : 'Search bank IDs or topics'}
        value={query} onChange={e => { setQuery(e.target.value); setLimit(25); }} />
    </div>
    <p className="nbc-coverage" role="status">{categories[active]} · {rows.length} results.</p>
    {rows.slice(0, limit).map(row => <Evidence key={[active, row.item.form, row.item.id].join('/')} row={row} mode={mode} term={term} {...props} />)}
    {rows.length > limit && <button type="button" className="nb-btn" onClick={() => setLimit(limit + 25)}>Show more</button>}
  </>;
}

function useBank(mode) {
  const [remote, setRemote] = useState({});

  const bank = local[mode] || remote[mode];
  useEffect(() => {
    if (!mode || bank !== undefined) return;
    const controller = new AbortController();
    async function load() {
      let result;
      try {
        const res = await authFetch('/api/nbme/step1/overlap/' + mode, { signal: controller.signal });
        if (res.status === 401) result = 'Sign in to compare this bank.';
        else {
          if (!res.ok) throw new Error();
          result = await res.json();
          if (!Array.isArray(result)) throw new Error();
        }
      } catch { result = 'This bank is unavailable.'; }
      if (!controller.signal.aborted) setRemote(prev => ({ ...prev, [mode]: result }));
    }
    load();
    return () => controller.abort();
  }, [mode, bank]);
  return [bank, () => setRemote(prev => ({ ...prev, [mode]: undefined }))];
}

export default function NbmeOverlap({ forms, ...props }) {
  const [mode, setMode] = useState('concise');
  const [filter, setFilter] = useState('');
  const [direct, setDirect] = useState(false);
  const [version, setVersion] = useState('medworld');
  const [bank, retry] = useBank(direct ? version : mode);
  const [amboss, retryAmboss] = useBank(direct ? 'amboss' : null);
  const exams = useMemo(() => Object.entries(local.forms)
    .filter(([id]) => filter ? id === filter : !id.startsWith('free120'))
    .flatMap(([form, items]) => items.map(q => ({ ...q, form, formName: forms.find(f => f.id === 'nbme-s1-' + form)?.name || form }))),
  [filter, forms]);
  return <section>
    <div className="nbc-views nbo-switch" role="group" aria-label="Comparison type">
      <button type="button" aria-pressed={!direct} onClick={() => setDirect(false)}>Qbank vs NBME</button>
      <button type="button" aria-pressed={direct} onClick={() => setDirect(true)}>MedWorld vs Amboss Quest</button>
    </div>
    {direct ? <div className="nbc-controls nbo-filters">
      <select aria-label="MedWorld version" value={version} onChange={e => setVersion(e.target.value)}>
        {['medworld', 'concise'].map(id => <option key={id} value={id}>{banks[id]}</option>)}
      </select>
      <b>vs {banks.amboss}</b>
    </div> : <div className="nbc-controls nbo-filters">
      <select aria-label="Question bank" value={mode} onChange={e => setMode(e.target.value)}>
        {Object.entries(banks).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
      <select aria-label="Comparison form" value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="">All NBMEs</option>
        {forms.map(f => <option key={f.id} value={f.id.replace('nbme-s1-', '')}>{f.name}</option>)}
      </select>
    </div>}
    {!Array.isArray(bank) || !bank.length ? <BankStatus bank={bank} retry={retry} />
      : direct ? (!Array.isArray(amboss) || !amboss.length ? <BankStatus bank={amboss} retry={retryAmboss} />
        : <Direct key={version} version={version} left={bank} right={amboss} AnswerReveal={props.AnswerReveal} />)
      : !exams.length ? <p role="status">No questions available for this form.</p>
      : <Results key={mode + filter} bank={bank} exams={exams} forms={forms} mode={mode} {...props} />}
  </section>;
}

function BankStatus({ bank, retry }) {
  return bank === undefined ? <p role="status">Comparing questions…</p>
    : <p role="status">{typeof bank === 'string' ? bank : 'No questions available.'}
      {' '}<button className="nb-back" type="button" onClick={retry}>Retry</button></p>;
}

function Example({ mode, item, ...props }) {
  const [q, retry] = useQuestion(mode, item);
  return <PracticeSide mode={mode} item={item} q={q} retry={retry} {...props} />;
}

function Examples({ items, mode, topic, ...props }) {
  const [position, setPosition] = useState(0);
  if (!items.length) return null;
  return <div>
    <div className="nbc-controls nbo-filters">
      <select aria-label={banks[mode] + ' question'} value={position} onChange={e => setPosition(Number(e.target.value))}>
        {items.map((q, i) => <option key={q.id} value={i}>{banks[mode]} · {q.id}</option>)}
      </select>
    </div>
    <Example key={items[position].id} item={items[position]} mode={mode} topic={topic} {...props} />
  </div>;
}

function DirectRow({ row, version, view, AnswerReveal, initialIndex }) {
  const [open, setOpen] = useState(false);
  const [evidence, setEvidence] = useState(false);
  const [index, setIndex] = useState(initialIndex);
  const link = row.links?.[index];
  const topic = link?.name || row.name;
  const field = row.links ? link?.from : 'topics';
  const left = row.left || (view === 'left' ? [row.item] : link?.matches || []);
  const right = row.right || (view === 'right' ? [row.item] : link?.matches || []);
  const shared = left.length > 0 && right.length > 0;
  return <details className="nbc-row nbo-detail" onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>{row.item ? row.item.id + ' · ' + (topic || row.item.topics.join(', ') || 'No topic identified') : topic}
      <span className="nbo-action">{left.length ? fmt(left.length) + ' MedWorld' : ''}
        {shared && ' · '}{right.length ? fmt(right.length) + ' Amboss' : ''}</span>
    </summary>
    {open && <>
      {row.links?.length > 1 && <div className="nbc-controls nbo-filters">
        <select aria-label="Match by" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {row.links.map((l, i) => <option value={i} key={i}>{l.name} ({fmt(l.matches.length)})</option>)}
        </select>
      </div>}
      {topic && <button type="button" className="nb-stem-toggle" aria-expanded={evidence}
        onClick={() => setEvidence(!evidence)}>{evidence ? 'Hide evidence' : 'Show evidence (may reveal answers)'}</button>}
      <div className="nbo-pair" key={index}>
        <Examples items={left} mode={version} topic={topic} field={field} evidence={evidence} AnswerReveal={AnswerReveal} />
        <Examples items={right} mode="amboss" topic={topic} field={field} evidence={evidence} AnswerReveal={AnswerReveal} />
      </div>
    </>}
  </details>;
}

function Direct({ left, right, version, AnswerReveal }) {
  const [view, setView] = useState('concepts');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [limit, setLimit] = useState(25);
  const data = useMemo(() => ({
    concepts: conceptOverlap(left, right),
    left: questionOverlap(left, right),
    right: questionOverlap(right, left),
  }), [left, right]);
  const concepts = view === 'concepts';
  const stats = [
    ['concepts', 'Shared concepts', data.concepts.groups.shared.length, data.concepts.total],
    ['left', banks[version] + ' questions with a match', data.left.matched.length, left.length],
    ['right', 'Amboss questions with a match', data.right.matched.length, right.length],
  ];
  const groups = concepts ? data.concepts.groups : data[view];
  const filters = concepts ? { shared: 'Both banks', left: 'MedWorld only', right: 'Amboss only' }
    : { matched: 'With a match', unmatched: 'No match found' };
  const active = filter || Object.keys(filters)[0];
  const term = query.trim().toLowerCase();
  const rows = groups[active].filter(row => !term || (concepts ? row.name.toLowerCase().includes(term) :
    [row.item?.id ?? row.id, ...(row.links?.map(l => l.name) ?? row.topics)].some(s => String(s).toLowerCase().includes(term))));
  function reset(next) { setFilter(next); setQuery(''); setLimit(25); }
  return <>
    <div className="nbo-stats nbo-summary" role="group" aria-label="Explore overlap">
      {stats.map(([id, title, count, total]) => <button type="button" key={id} aria-pressed={view === id}
        onClick={() => { setView(id); reset(''); }}>
        {title}<strong>{fmt(count)} of {fmt(total)}</strong>{percent(count, total)}
      </button>)}
    </div>
    <p>{concepts ? 'Shared concepts appear in both banks. The total counts each concept found in either bank once.'
      : 'A question matches if the other bank has the same wording or at least one topic in common.'}</p>
    <details className="nbc-coverage nbo-help"><summary>What counts as overlap?</summary>
      We look for topics in question text and correct answers. We skip images and explanations.
      A shared topic can test different skills. Missing matches may reflect different wording.
      {' '}{fmt(left.filter(q => q.topics.length).length)} MedWorld and {fmt(right.filter(q => q.topics.length).length)} Amboss questions have identified topics.
      All questions count toward their bank’s total. {fmt(data.left.exact)} MedWorld questions have identical text and choices in Amboss.
    </details>
    <div className="nbc-groups" role="group" aria-label="Filter comparison">
      {Object.entries(filters).map(([id, title]) => <button type="button" key={id} aria-pressed={id === active}
        onClick={() => reset(id)}>{title} ({fmt(groups[id].length)})</button>)}
    </div>
    <div className="nbc-controls">
      <input type="search" aria-label="Search comparison" placeholder={concepts ? 'Search concepts' : 'Search question IDs or topics'}
        value={query} onChange={e => { setQuery(e.target.value); setLimit(25); }} />
    </div>
    {!rows.length && <p role="status">No results in this group.</p>}
    {rows.slice(0, limit).map(row => {
      const initialIndex = Math.max(0, row.links?.findIndex(l => l.name.toLowerCase().includes(term)) ?? 0);
      return <DirectRow key={[view, active, row.name ?? row.item?.id ?? row.id, initialIndex].join('/')}
        initialIndex={initialIndex} row={active === 'unmatched' ? { item: row } : row}
        version={version} view={view} AnswerReveal={AnswerReveal} />;
    })}
    {rows.length > limit && <button type="button" className="nb-btn" onClick={() => setLimit(limit + 25)}>Show more</button>}
  </>;
}
