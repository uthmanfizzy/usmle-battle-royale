import Nbme30Reference from './Nbme30Reference';
import { StepOnePreview } from './NbmeScan';
import { useMemo, useState } from 'react';
import { LETTERS } from '../data/nbme';
import { sfx } from '../minigameSfx';

/**
 * NBME → "I already took this form": the student enters how each question
 * went (the letter they chose, or just right/wrong), tags every miss as a
 * knowledge gap, a careless miss or a failure of pattern recognition, and
 * every shaky right answer as "correct, low confidence". The report then
 * shows where the points went: by type of miss, by subject, and the exact
 * take-home of each question to fix.
 *
 * Saved per form on this device (localStorage: mv_nbme_analysis:<formId>).
 */


const KEY = 'mv_nbme_analysis';
export const ANALYSIS_KEY = KEY;

export const MISS_TAGS = [
  {
    id: 'knowledge', icon: '📚', label: 'Knowledge gap', short: 'Knowledge',
    desc: 'I did not know the fact, the concept or the treatment.',
    fix: [
      'Read the topic properly (a review article or your main text), not just the explanation.',
      'Turn each take-home below into one flashcard and review it until it sticks.',
      'Do a short block of questions on the subject a few days later to check it held.',
    ],
  },
  {
    id: 'careless', icon: '⚡', label: 'Careless miss', short: 'Careless',
    desc: 'I knew it: misread the question, rushed, or changed a right answer.',
    fix: [
      'Read the last line (the actual question) first, then the vignette.',
      'Underline qualifiers: "next step" vs "most likely diagnosis", "initial", "most appropriate", "EXCEPT".',
      'Change an answer only for a concrete reason you missed the first time, never on a feeling.',
      'Check your pacing: aim for about 90 s a question so the last ones are not rushed.',
    ],
  },
  {
    id: 'pattern', icon: '🧩', label: 'Pattern recognition', short: 'Pattern',
    desc: 'I knew the material but did not recognise the presentation.',
    fix: [
      'Write a one-line illness script for each miss: who gets it, how it presents, the key clue.',
      'Compare your reading of the vignette with the explanation: which clue should have tipped you?',
      'Do timed mixed questions in these subjects; Learn mode highlights the clues in each vignette.',
    ],
  },
];
export const RIGHT_TAGS = [
  { id: 'confident', icon: '💪', label: 'Correct, high confidence', short: 'High confidence', desc: 'Got it right and was sure of it: this is knowledge you own.' },
  {
    id: 'unsure', icon: '🎲', label: 'Correct, low confidence', short: 'Low confidence',
    desc: 'Got it right but guessed, or was split between two options.',
    fix: [
      'Treat these as half-misses: read the full explanation so a lucky guess becomes knowledge.',
      'Note what made you hesitate (two options that look alike?) and learn the one distinguishing feature.',
    ],
  },
];
const TAG = Object.fromEntries([...MISS_TAGS, ...RIGHT_TAGS].map(t => [t.id, t]));

function load(formId) {
  try { return JSON.parse(localStorage.getItem(`${KEY}:${formId}`)) || {}; } catch { return {}; }
}
function persist(formId, entries) {
  try { localStorage.setItem(`${KEY}:${formId}`, JSON.stringify(entries)); } catch { /* not remembered */ }
}

const plain = (s) => String(s || '').replace(/\{\{(.+?)\|\|.+?\}\}/g, '$1').replace(/\*\*?(.+?)\*\*?/g, '$1');
const subject = (q) => String(q.topic || 'Other').split(' / ')[0];

// Did the student get it right? From the letter if given, else the manual mark.
// An entry saved against an earlier version of a rewritten question (q.rev)
// describes a different question, so it is ignored.
const stale = (q, e) => (e?.rev || 1) !== (q?.rev || 1);

function outcome(q, e) {
  if (!e || stale(q, e)) return null;
  if (e.pick != null) return e.pick === q.answer;
  if (e.ok != null) return e.ok;
  return null;
}

function Bold({ text }) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))}</>;
}

// ── One question's row on the entry screen ──────────────────────────────────
function Row({ q, n, e, set, open, onOpen }) {
  const ok = outcome(q, e);
  const tags = ok === true ? RIGHT_TAGS : ok === false ? MISS_TAGS : [];
  return (
    <li className={`nba-row${ok === true ? ' is-right' : ok === false ? ' is-wrong' : ''}`}>
      <div className="nba-row-main">
        <button type="button" className="nba-row-n" onClick={onOpen} aria-expanded={open} title="Show the question">
          {n}<span className={`nb-caret${open ? ' is-up' : ''}`} aria-hidden="true">▾</span>
        </button>
        <span className="nba-row-topic">{q.topic}</span>
        <div className="nba-picks" role="group" aria-label={`Question ${n}: your answer`}>
          {q.options.map((_, i) => (
            <button key={i} type="button" className={`nba-pick${e?.pick === i ? (i === q.answer ? ' is-right' : ' is-wrong') : ''}`}
              aria-pressed={e?.pick === i} title={`I chose ${LETTERS[i]}`}
              onClick={() => { set({ pick: e?.pick === i ? null : i, ok: null }); sfx.select(); }}>{LETTERS[i]}</button>
          ))}
          <span className="nba-or">or</span>
          <button type="button" className={`nba-ok${e?.pick == null && e?.ok === true ? ' is-on' : ''}`} title="I got it right"
            aria-pressed={e?.pick == null && e?.ok === true}
            onClick={() => { set({ pick: null, ok: e?.pick == null && e?.ok === true ? null : true }); sfx.select(); }}>✓</button>
          <button type="button" className={`nba-bad${e?.pick == null && e?.ok === false ? ' is-on' : ''}`} title="I got it wrong"
            aria-pressed={e?.pick == null && e?.ok === false}
            onClick={() => { set({ pick: null, ok: e?.pick == null && e?.ok === false ? null : false }); sfx.select(); }}>✗</button>
        </div>
      </div>
      {tags.length > 0 && (
        <div className="nba-tags" role="group" aria-label={ok ? 'How sure were you?' : 'Why did you miss it?'}>
          <span className="nba-tags-h">{ok ? 'Confidence?' : 'Why missed?'}</span>
          {tags.map(t => {
            const on = (e?.tag || (ok ? 'confident' : null)) === t.id;
            return (
              <button key={t.id} type="button" className={`nba-tag nba-tag--${t.id}${on ? ' is-on' : ''}`} aria-pressed={on} title={t.desc}
                onClick={() => { set({ tag: on && !(ok && t.id === 'confident') ? null : t.id }); sfx.pop(); }}>
                <span aria-hidden="true">{t.icon}</span> {t.short}
              </button>
            );
          })}
          <input className="nba-note" type="text" placeholder="Note (optional)" value={e?.note || ''} maxLength={200}
            onChange={(ev) => set({ note: ev.target.value })} aria-label={`Note for question ${n}`} />
        </div>
      )}
      {open && (
        <div className="nba-peek">
          {q.scan ? <StepOnePreview key={q.id} q={q} /> : <p>{plain(q.stem)}{q.stem2 ? ` ${plain(q.stem2)}` : ''}</p>}
          <p className="nba-peek-ask">{q.ask}</p>
          <p className="nba-peek-ans">Answer: <b>{LETTERS[q.answer]}. {plain(q.options[q.answer].t)}</b></p>
        </div>
      )}
    </li>
  );
}

// ── Quick fill: paste the answer string, or the numbers missed ──────────────
function QuickFill({ block, apply }) {
  const [mode, setMode] = useState('wrong');
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');
  const qs = block.questions;
  const numbers = qs.map((q, i) => q.sourceNumber ?? i + 1);
  const go = () => {
    const patch = {};
    if (mode === 'wrong') {
      const nums = new Set((text.match(/\d+/g) || []).map(Number));
      if (!nums.size || [...nums].some(n => !numbers.includes(n))) {
        setMsg(`Enter only question numbers from this block (${numbers[0]}–${numbers.at(-1)}). No changes made.`);
        return;
      }
      qs.forEach((q, i) => { patch[q.id] = { pick: null, ok: !nums.has(numbers[i]) }; });
      setMsg(`Marked ${nums.size} wrong and ${qs.length - nums.size} right.`);
    } else {
      const letters = [...text.toUpperCase()].filter(c => LETTERS.includes(c) || '-.?_'.includes(c));
      let n = 0;
      qs.forEach((q, i) => {
        const L = letters[letters.length === numbers.at(-1) ? numbers[i] - 1 : i];
        const k = L ? LETTERS.indexOf(L) : -1;
        if (k >= 0 && k < q.options.length) { patch[q.id] = { pick: k, ok: null }; n++; }
      });
      setMsg(`Filled ${n} answer${n === 1 ? '' : 's'}${letters.length && letters.length !== qs.length && letters.length !== numbers.at(-1) ? ` (you gave ${letters.length} for ${qs.length} questions)` : ''}.`);
    }
    apply(patch);
    sfx.complete();
  };
  return (
    <details className="nba-quick">
      <summary><span aria-hidden="true">⚡</span> Quick fill {block.name}</summary>
      <div className="nb-filter nba-quick-mode" role="group" aria-label="Quick fill from">
        <button type="button" className={mode === 'wrong' ? 'is-on' : ''} onClick={() => setMode('wrong')}>Numbers I got wrong</button>
        <button type="button" className={mode === 'letters' ? 'is-on' : ''} onClick={() => setMode('letters')}>My answer letters</button>
      </div>
      <p className="nba-quick-help">
        {mode === 'wrong'
          ? `Type the question numbers you missed in this block (${numbers[0]}–${numbers.at(-1)}). Every other question is marked right.`
          : `Type your letters in order, one per question, e.g. ACBDE… Use - for a skipped question.`}
      </p>
      {block.reviewOnly?.sourceNumber != null && block.reviewOnly.scan?.step !== 2 && <p>Question {block.reviewOnly.sourceNumber} is unscored. Omit it or use a dash in a full answer list.</p>}
      <div className="nba-quick-row">
        <input type="text" value={text} onChange={(e) => { setText(e.target.value); setMsg(''); }}
          placeholder={mode === 'wrong' ? numbers.slice(0, 3).join(', ') : 'ACBDEBA…'} aria-label="Quick fill text" />
        <button type="button" className="nb-btn nb-btn--go" onClick={go} disabled={!text.trim()}>Fill</button>
      </div>
      {msg && <p className="nba-quick-msg">{msg} You can still tag each miss below.</p>}
    </details>
  );
}

// ── The report ──────────────────────────────────────────────────────────────
function Report({ formId, blocks, entries, onReview, onEdit }) {
  const all = blocks.flatMap(b => b.questions.map((q, i) => ({ q, i, b, e: stale(q, entries[q.id]) ? undefined : entries[q.id], ok: outcome(q, entries[q.id]) })));
  const known = all.filter(r => r.ok != null);
  const total = all.length;
  const right = known.filter(r => r.ok).length;
  const wrong = known.filter(r => r.ok === false);
  const unsure = known.filter(r => r.ok && r.e?.tag === 'unsure');
  const byTag = Object.fromEntries(MISS_TAGS.map(t => [t.id, wrong.filter(r => r.e?.tag === t.id)]));
  const untagged = wrong.filter(r => !TAG[r.e?.tag] || !MISS_TAGS.includes(TAG[r.e?.tag]));
  const [list, setList] = useState(null);

  const pct = (x, of = known.length) => (of ? Math.round((x / of) * 100) : 0);

  const subjects = useMemo(() => {
    const m = new Map();
    known.forEach(r => {
      const t = subject(r.q);
      const s = m.get(t) || { t, n: 0, ok: 0, unsure: 0, knowledge: 0, careless: 0, pattern: 0, other: 0 };
      s.n++;
      if (r.ok) { s.ok++; if (r.e?.tag === 'unsure') s.unsure++; } else if (s[r.e?.tag] != null && r.e.tag !== 'unsure') s[r.e.tag]++; else s.other++;
      m.set(t, s);
    });
    // Weakest first: misses count fully, shaky right answers half.
    return [...m.values()].map(s => ({ ...s, weak: (s.n - s.ok + s.unsure * 0.5) / s.n }))
      .sort((a, b) => b.weak - a.weak || b.n - a.n || a.t.localeCompare(b.t));
  }, [known]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!known.length) {
    return (
      <div className="nba-empty">
        <p>Enter how at least one question went to see your analysis.</p>
        <button type="button" className="nb-btn nb-btn--go" onClick={onEdit}>Enter my results</button>
      </div>
    );
  }

  const ranked = [...MISS_TAGS.map(t => ({ t, n: byTag[t.id].length })), { t: TAG.unsure, n: unsure.length }]
    .filter(x => x.n > 0).sort((a, b) => b.n - a.n);
  const careless = byTag.careless.length;
  const solid = right - unsure.length;
  const weakSubjects = subjects.filter(s => s.n - s.ok + s.unsure > 0).slice(0, 5);

  const lists = [
    ...MISS_TAGS.map(t => ({ id: t.id, tag: t, rows: byTag[t.id] })),
    { id: 'unsure', tag: TAG.unsure, rows: unsure },
    { id: 'untagged', tag: { icon: '❔', label: 'Missed, not yet tagged', short: 'Untagged' }, rows: untagged },
  ].filter(x => x.rows.length);
  const shown = lists.find(x => x.id === list) || lists[0];

  return (
    <div className="nba-report">
      {known.length < total && (
        <p className="nba-partial">Based on <b>{known.length}</b> of {total} questions entered. <button type="button" className="nb-link" onClick={onEdit}>Enter the rest</button></p>
      )}

      {formId === 'nbme-s1-30' && <Nbme30Reference correct={known.length === 200 ? right : null} />}
      <div className="nba-kpis">
        <div className="nba-kpi">
          <span className="nba-kpi-v">{pct(right)}%</span>
          <span className="nba-kpi-l">Score</span>
          <span className="nba-kpi-s">{right}/{known.length} correct</span>
        </div>
        <div className="nba-kpi">
          <span className="nba-kpi-v">{pct(solid)}%</span>
          <span className="nba-kpi-l">Solid score</span>
          <span className="nba-kpi-s">correct with high confidence</span>
        </div>
        <div className="nba-kpi nba-kpi--up">
          <span className="nba-kpi-v">{pct(right + careless)}%</span>
          <span className="nba-kpi-l">Without careless misses</span>
          <span className="nba-kpi-s">+{careless} question{careless === 1 ? '' : 's'} for free</span>
        </div>
        <div className="nba-kpi">
          <span className="nba-kpi-v">{wrong.length}</span>
          <span className="nba-kpi-l">Missed</span>
          <span className="nba-kpi-s">{untagged.length ? `${untagged.length} not tagged yet` : 'all tagged'}</span>
        </div>
      </div>

      <section className="nb-topics">
        <h3 className="nb-sec-h">Where the points went</h3>
        <div className="nba-stack" role="img"
          aria-label={`Correct with high confidence ${right - unsure.length}, low confidence ${unsure.length}, ${MISS_TAGS.map(t => `${t.short} ${byTag[t.id].length}`).join(', ')}, untagged ${untagged.length}`}>
          {[['confident', solid], ['unsure', unsure.length], ...MISS_TAGS.map(t => [t.id, byTag[t.id].length]), ['untagged', untagged.length]]
            .filter(([, n]) => n > 0)
            .map(([id, n]) => <i key={id} className={`nba-seg--${id}`} style={{ flexGrow: n }} title={`${TAG[id]?.label || 'Untagged miss'}: ${n}`} />)}
        </div>
        <div className="nba-legend">
          {[['confident', 'Correct, high confidence', solid], ['unsure', 'Correct, low confidence', unsure.length],
            ...MISS_TAGS.map(t => [t.id, t.label, byTag[t.id].length]), ['untagged', 'Missed, untagged', untagged.length]]
            .filter(([, , n]) => n > 0)
            .map(([id, label, n]) => (
              <span key={id} className="nba-leg"><i className={`nba-seg--${id}`} />{label} <b>{n}</b> <small>({pct(n)}%)</small></span>
            ))}
        </div>
        {wrong.length > 0 && (
          <div className="nba-misses">
            {MISS_TAGS.map(t => (
              <div key={t.id} className={`nba-miss nba-miss--${t.id}`}>
                <span className="nba-miss-icon" aria-hidden="true">{t.icon}</span>
                <span className="nba-miss-n">{byTag[t.id].length}</span>
                <span className="nba-miss-l">{t.label}</span>
                <span className="nba-miss-p">{pct(byTag[t.id].length, wrong.length)}% of misses</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {ranked.length > 0 && (
        <section className="nb-topics">
          <h3 className="nb-sec-h">Your plan, biggest leak first</h3>
          <ol className="nba-plan">
            {ranked.map(({ t, n }, i) => {
              const rows = t.id === 'unsure' ? unsure : byTag[t.id];
              const subs = [...new Set(rows.map(r => subject(r.q)))];
              return (
                <li key={t.id} className={`nba-plan-item nba-plan-item--${t.id}`} style={{ '--i': i }}>
                  <div className="nba-plan-h">
                    <span aria-hidden="true">{t.icon}</span> {t.label} <span className="nba-plan-n">{n} question{n === 1 ? '' : 's'}</span>
                  </div>
                  <p className="nba-plan-sub">In: {subs.join(', ')}</p>
                  <ul>{t.fix.map((f, k) => <li key={k}>{f}</li>)}</ul>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <section className="nb-topics">
        <h3 className="nb-sec-h">By subject, weakest first</h3>
        <div className="nba-subjects">
          {subjects.map((s, i) => (
            <div key={s.t} className="nba-subj" style={{ '--i': i }}>
              <span className="nba-subj-name">{s.t}{weakSubjects.includes(s) && i < 3 ? <span className="nba-flag-weak">focus</span> : null}</span>
              <span className="nba-subj-bar" title={`${s.ok - s.unsure} confident, ${s.unsure} unsure, ${s.knowledge} knowledge, ${s.careless} careless, ${s.pattern} pattern, ${s.other} untagged`}>
                {[['confident', s.ok - s.unsure], ['unsure', s.unsure], ['knowledge', s.knowledge], ['careless', s.careless], ['pattern', s.pattern], ['untagged', s.other]]
                  .filter(([, n]) => n > 0).map(([id, n]) => <i key={id} className={`nba-seg--${id}`} style={{ flexGrow: n }} />)}
              </span>
              <span className="nba-subj-n">{s.ok}/{s.n}</span>
            </div>
          ))}
        </div>
      </section>

      {lists.length > 0 && (
        <section className="nb-topics">
          <h3 className="nb-sec-h">Questions to fix</h3>
          <div className="nba-tabs" role="tablist">
            {lists.map(x => (
              <button key={x.id} type="button" role="tab" aria-selected={shown.id === x.id}
                className={`nba-tag nba-tag--${x.id}${shown.id === x.id ? ' is-on' : ''}`} onClick={() => { setList(x.id); sfx.select(); }}>
                <span aria-hidden="true">{x.tag.icon}</span> {x.tag.short} <b>{x.rows.length}</b>
              </button>
            ))}
          </div>
          <ul className="nba-fix">
            {shown.rows.map(({ q, i, b, e }) => (
              <li key={q.id}>
                <div className="nba-fix-h">
                  <span className="nba-fix-n">{b.name.replace('Block ', 'B')} · Q{q.sourceNumber ?? i + 1}</span>
                  <span className="nba-fix-topic">{q.topic}</span>
                  <button type="button" className="nb-link" onClick={() => onReview(b.id, i)}>Review →</button>
                </div>
                {q.takeaway && <p className="nba-fix-k"><span aria-hidden="true">⭐</span> <Bold text={q.takeaway} /></p>}
                {e?.note && <p className="nba-fix-note">📝 {e.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function NbmeAnalysis({ form, topRight, onBack, onReview }) {
  const blocks = useMemo(() => form.blocks.filter(b => b.questions), [form]);
  const [entries, setEntries] = useState(() => load(form.id));
  const [tab, setTab] = useState(() => (Object.keys(load(form.id)).length ? 'report' : 'enter'));
  const [blockId, setBlockId] = useState(blocks[0]?.id);
  const [open, setOpen] = useState({});
  const [confirmClear, setConfirmClear] = useState(false);
  const block = blocks.find(b => b.id === blockId) || blocks[0];

  const write = (fn) => setEntries(prev => { const n = fn(prev); persist(form.id, n); return n; });
  const qById = useMemo(() => Object.fromEntries(blocks.flatMap(b => b.questions.map(q => [q.id, q]))), [blocks]);
  const stamp = (qid, e) => (qById[qid]?.rev ? { ...e, rev: qById[qid].rev } : e);
  const fresh = (qid, e) => (stale(qById[qid], e) ? {} : e);
  const setOne = (qid, patch) => write(p => ({ ...p, [qid]: stamp(qid, { ...fresh(qid, p[qid]), ...patch }) }));
  // Quick fill: a tag stays only if the question is still right (or wrong) as before.
  const apply = (patch) => write(p => {
    const n = { ...p };
    Object.entries(patch).forEach(([k, v]) => {
      const merged = stamp(k, { ...fresh(k, n[k]), ...v });
      n[k] = outcome(qById[k], merged) === outcome(qById[k], n[k]) ? merged : { ...merged, tag: null };
    });
    return n;
  });

  const doneIn = (b) => b.questions.filter(q => outcome(q, entries[q.id]) != null).length;
  const totalDone = blocks.reduce((n, b) => n + doneIn(b), 0);
  const totalQs = blocks.reduce((n, b) => n + b.questions.length, 0);

  // Changing right/wrong clears a tag that no longer fits.
  const setRow = (q) => (patch) => {
    const before = outcome(q, entries[q.id]);
    const after = outcome(q, { ...entries[q.id], ...patch });
    const clear = 'tag' in patch ? {} : (before !== after ? { tag: null } : {});
    setOne(q.id, { ...patch, ...clear });
  };

  return (
    <div className="nb-page nba">
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onBack}>← {form.name}</button>
        <span className="nb-top-r">{topRight}</span>
      </div>
      <header className="nb-hero">
        <span className="nb-hero-badge" aria-hidden="true">🔬</span>
        <span className="nb-eyebrow">{form.name} · Already taken</span>
        <h1>Analyze <span className="nb-grad">my results</span></h1>
        <p>Enter how each question went, then tag every miss: a <b>knowledge gap</b>, a <b>careless miss</b> or a <b>failure of pattern recognition</b>, and every right answer as <b>high</b> or <b>low confidence</b>. You get your weak spots and a plan.</p>
      </header>

      <div className="nba-switch nb-filter" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'enter'} className={tab === 'enter' ? 'is-on' : ''} onClick={() => { setTab('enter'); sfx.select(); }}>
          ✍️ Enter results <small>{totalDone}/{totalQs}</small>
        </button>
        <button type="button" role="tab" aria-selected={tab === 'report'} className={tab === 'report' ? 'is-on' : ''} onClick={() => { setTab('report'); sfx.select(); }}>
          📊 My analysis
        </button>
      </div>

      {tab === 'enter' && block && (
        <>
          <div className="nba-blocks" role="tablist" aria-label="Block">
            {blocks.map(b => {
              const d = doneIn(b);
              return (
                <button key={b.id} type="button" role="tab" aria-selected={b.id === block.id} className={`nba-block${b.id === block.id ? ' is-on' : ''}${d === b.questions.length ? ' is-done' : ''}`}
                  onClick={() => { setBlockId(b.id); sfx.select(); }}>
                  <b>{b.name}</b><small>{d}/{b.questions.length}</small>
                  <span className="nba-block-bar"><i style={{ width: `${(d / b.questions.length) * 100}%` }} /></span>
                </button>
              );
            })}
          </div>
          {form.blocks.some(b => !b.questions) && <p className="nba-partial">Only the blocks available here can be analysed.</p>}

          <QuickFill key={block.id} block={block} apply={apply} />

          <div className="nba-guide">
            {[...MISS_TAGS, TAG.unsure, TAG.confident].map(t => (
              <span key={t.id} className={`nba-guide-i nba-tag--${t.id}`}><span aria-hidden="true">{t.icon}</span><b>{t.label}</b>{t.desc}</span>
            ))}
          </div>

          <ol className="nba-rows">
            {block.questions.map((q, i) => (
              <Row key={q.id} q={q} n={q.sourceNumber ?? i + 1} e={stale(q, entries[q.id]) ? undefined : entries[q.id]} set={setRow(q)}
                open={!!open[q.id]} onOpen={() => setOpen(o => ({ ...o, [q.id]: !o[q.id] }))} />
            ))}
          </ol>

          <div className="nba-foot">
            <button type="button" className="nb-link nba-clear" onClick={() => setConfirmClear(true)}>Clear everything</button>
            <button type="button" className="nb-btn nb-btn--go" onClick={() => { setTab('report'); sfx.complete(); }}>See my analysis →</button>
          </div>
        </>
      )}

      {tab === 'report' && (
        <Report formId={form.id} blocks={blocks} entries={entries} onEdit={() => setTab('enter')}
          onReview={(bid, i) => onReview(bid, i, entries)} />
      )}

      {confirmClear && (
        <div className="nb-modal" role="dialog" aria-modal="true" aria-labelledby="nba-clear-h" onClick={(e) => { if (e.target === e.currentTarget) setConfirmClear(false); }}>
          <div className="nb-modal-card">
            <div className="nb-modal-icon" aria-hidden="true">🗑</div>
            <h3 id="nba-clear-h">Clear all entries for {form.name}?</h3>
            <p>Every answer, tag and note you entered for this form is removed from this device.</p>
            <div className="nb-modal-row">
              <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setConfirmClear(false)}>Keep</button>
              <button type="button" className="nb-btn nb-btn--go" onClick={() => { write(() => ({})); setConfirmClear(false); }}>Clear</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Answers for the Review screen from the entries: the letter chosen, or the
// right letter for a question only marked right.
export function analysisAnswers(block, entries) {
  const a = {};
  block.questions.forEach(q => {
    const e = entries[q.id];
    if (stale(q, e)) return;
    if (e?.pick != null) a[q.id] = e.pick;
    else if (e?.ok === true) a[q.id] = q.answer;
  });
  return a;
}
