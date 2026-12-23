import { useEffect, useMemo, useState } from 'react';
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

function Evidence({ row, Sources, forms }) {
  const [open, setOpen] = useState(false);
  return <details className="nbc-row nbo-detail" onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>{label(row.item)}{row.links.length > 0 && ' — ' + row.links[0].name}</summary>
    {row.item.form && <Sources forms={forms} refs={{ [row.item.form]: [row.item.id] }} />}
    {open && row.links.map(({ name, matches, from, to }) => {
      const assessment = !!matches[0].form;
      const refs = {};
      if (assessment) for (const q of matches) (refs[q.form] ||= []).push(q.id);
      const where = from === 'extra' ? !assessment : to === 'extra' ? assessment : null;
      return <details key={[name, from, to].join('/')} className="nbo-detail">
        <summary>{name} · {matches.length} {assessment ? 'form' : 'bank'} question{matches.length === 1 ? '' : 's'}
          {where !== null && ' · ' + (where ? 'Form' : 'Bank') + ' explanation only'}</summary>
        {assessment ? <Sources forms={forms} refs={refs} /> : <p>{matches.map(label).join(', ')}</p>}
      </details>;
    })}
    {!row.links.length && <p>No matching wording or indexed topic found.</p>}
  </details>;
}

function Results({ bank, exams, forms, Sources, bankName }) {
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
    <p className="nbc-coverage" role="status">{categories[active]} · {rows.length} results. Open a row for question references.</p>
    {rows.slice(0, limit).map(row => <Evidence key={[active, row.item.form, row.item.id].join('/')} row={row} forms={forms} Sources={Sources} />)}
    {rows.length > limit && <button type="button" className="nb-btn" onClick={() => setLimit(limit + 25)}>Show more</button>}
  </>;
}

export default function NbmeOverlap({ forms, Sources }) {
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
      : <Results key={mode + filter} bankName={banks[mode]} bank={bank} exams={exams} forms={forms} Sources={Sources} />}
  </section>;
}
