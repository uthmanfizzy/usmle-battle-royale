import { useEffect, useMemo, useState } from 'react';
import { renderStem } from '../utils/renderStem';
import { localReview, evidenceFor } from '../data/nbme/bankReview.mjs';
import { authFetch } from '../auth';
import local from '../data/nbme/stepOneOverlap.json';
import { compareBanks } from '../data/nbme/compareBanks.mjs';

const banks = {
  medworld: 'MedWorld Original', concise: 'MedWorld Concise',
  amboss: 'Amboss Quest · Qbank', amboss_200_concepts: 'Amboss Quest · 200 Concepts',
  ethics: 'Amboss Quest · HY Ethics', medrx: 'MedRx', rapid: 'MedRx Rapid',
};
const categories = { exact: 'Same wording', topic: 'Shared topic', bankNotes: 'Bank explanation only', formNotes: 'Form explanation only', none: 'No match found' };
const percent = (n, total) => n && n / total < .001 ? '<0.1%' : (100 * n / total).toFixed(1) + '%';
function label(q) {
  if (!q.form) return q.id;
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

function Pair({ bank, exam, topic, mode, forms, Preview, AnswerReveal, bankField, examField }) {
  const [q, setQ] = useState(null);
  const [retry, setRetry] = useState(0);
  const [evidence, setEvidence] = useState(false);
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
      <section><h4>{banks[mode]} · {bank.id}</h4>
        {q === false ? <button className="nb-btn" type="button" onClick={() => { setQ(null); setRetry(retry + 1); }}>
          Bank question unavailable · Retry</button>
          : !q ? <p role="status">Loading bank question…</p>
          : <BankQuestion q={q} AnswerReveal={AnswerReveal}
            evidence={evidence && <MatchDetail question={q} topic={topic} field={bankField} />} />}
      </section>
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
  const active = kind || Object.keys(groups).find(k => groups[k].length);
  const term = query.trim().toLowerCase();
  const rows = groups[active].filter(({ item, links }) => !term || label(item).toLowerCase().includes(term)
    || links.some(l => l.name.toLowerCase().includes(term)));
  const count = groups.exact.length + groups.topic.length;
  function reset() { setQuery(''); setLimit(25); }
  return <>
    <div className="nbc-views" role="group" aria-label="Count questions from">
      {['Share of bank', 'Share of forms'].map((name, i) => <button type="button" key={name}
        aria-pressed={reverse === !!i} onClick={() => { setReverse(!!i); setKind(''); reset(); }}>{name}</button>)}
    </div>
    <h2 className="nb-sec-h">{percent(count, source.length)} question overlap</h2>
    <p>{count.toLocaleString()} of {source.length.toLocaleString()} {reverse ? 'selected form' : bankName} questions
      {' '}share wording or a topic with questions in {reverse ? bankName : 'the selected forms'}.</p>
    <div className="nbo-stats" role="group" aria-label="Filter by strongest match">
      {Object.entries(categories).map(([key, name]) => <button key={key} type="button" aria-pressed={key === active}
        onClick={() => { setKind(key); reset(); }}>
        {name}<strong>{percent(groups[key].length, source.length)}</strong>{groups[key].length.toLocaleString()} questions
      </button>)}
    </div>
    <div className="nbc-coverage">
      Each question counts once, by strongest match. Same wording requires the same question text and choices,
      ignoring case, spacing and choice order. Shared topics are estimates from the stem or correct answer.
      Bank explanation only means the form question touches on a topic found in a bank explanation.
      Form explanation only means the bank question’s topic appears in form notes. These include discussions of wrong choices.
      If both apply, the bank explanation takes priority.
      <br />Explanation text is available for {exams.filter(q => q.hasExplanation).length} of {exams.length} form questions
      {' '}and {bank.filter(q => q.hasExplanation).length} of {bank.length} bank questions.
      Topic rules can miss paraphrases or pick up incidental mentions. Images are excluded. These figures do not predict future questions.
    </div>
    <div className="nbc-controls">
      <input type="search" aria-label="Search current matches" placeholder={reverse ? 'Search form questions or topics' : 'Search bank IDs or topics'}
        value={query} onChange={e => { setQuery(e.target.value); setLimit(25); }} />
    </div>
    <p className="nbc-coverage" role="status">{categories[active]} · {rows.length} results. Open a match to compare both questions. Choose a concept and a matching question to explore other pairs.</p>
    {rows.slice(0, limit).map(row => <Evidence key={[active, row.item.form, row.item.id].join('/')} row={row} mode={mode} term={term} {...props} />)}
    {rows.length > limit && <button type="button" className="nb-btn" onClick={() => setLimit(limit + 25)}>Show more</button>}
  </>;
}

export default function NbmeOverlap({ forms, ...props }) {
  const [mode, setMode] = useState('concise');
  const [filter, setFilter] = useState('');
  const [remote, setRemote] = useState({});

  const bank = local[mode] || remote[mode];
  useEffect(() => {
    if (bank !== undefined) return;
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
  const exams = useMemo(() => Object.entries(local.forms)
    .filter(([id]) => filter ? id === filter : !id.startsWith('free120'))
    .flatMap(([form, items]) => items.map(q => ({ ...q, form, formName: forms.find(f => f.id === 'nbme-s1-' + form)?.name || form }))),
  [filter, forms]);
  return <section>
    <div className="nbc-controls nbo-filters">
      <select aria-label="Question bank" value={mode} onChange={e => setMode(e.target.value)}>
        {Object.entries(banks).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
      <select aria-label="Comparison form" value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="">All NBMEs</option>
        {forms.map(f => <option key={f.id} value={f.id.replace('nbme-s1-', '')}>{f.name}</option>)}
      </select>
    </div>
    {bank === undefined ? <p role="status">Comparing questions…</p>
      : !Array.isArray(bank) || !bank.length ? <p role="status">{typeof bank === 'string' ? bank : 'No questions available.'}
        {' '}<button className="nb-back" type="button" onClick={() => { setRemote({ ...remote, [mode]: undefined }); }}>Retry</button></p>
      : <Results key={mode + filter} bankName={banks[mode]} bank={bank} exams={exams} forms={forms} mode={mode} {...props} />}
  </section>;
}
