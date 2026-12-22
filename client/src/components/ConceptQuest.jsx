import { useEffect, useMemo, useRef, useState } from 'react';
import { load, save } from './nbmeShell';
import { OriginalScan } from './NbmeScan';
import { useStudySession } from '../studySession';
import { sfx } from '../minigameSfx';
import { formStudyMode } from '../data/nbme/tracking';
import { LETTERS, STEP1_NBME_FORMS, NBME_FORMS, CMS_FORMS } from '../data/nbme';
import first from '../data/nbme/stepOneConcepts.json';
import second from '../data/nbme/stepTwoConcepts.json';
import review from '../data/nbme/conceptReview.json';
import { clinicalReview } from '../data/nbme/stepTwoTopics.mjs';
import { stepTwoQuestion } from '../data/nbme/rankConcepts.mjs';
import { finishRound, fixes, lessonFor, newGame, questPrompt, suggest } from '../data/nbme/quest.mjs';
import './ConceptQuest.css';

function related(form, block, q, position) {
  const step1 = form.id.startsWith('nbme-s1-');
  const source = (q.sourceFormId || form.id).replace(/^nbme-s1-/, '').replace(/-concise$/, '');
  const ref = step1 ? q.id : q.sourceRef || 'b' + (form.blocks.indexOf(block) + 1) + '-q' + (position + 1);
  const topics = (step1 ? first : second).entries.filter(e => e.refs[source]?.includes(ref));
  const forms = step1 ? STEP1_NBME_FORMS : [...NBME_FORMS, ...CMS_FORMS];
  const matches = topics.map(e => {
    const next = forms.find(f => {
      const id = f.id.replace(/^nbme-s1-/, '');
      return f.load && !f.unscored && id !== source && e.refs[id];
    });
    return { name: e.name, card: review[e.name] || clinicalReview[e.name], next, step1,
      id: next && e.refs[next.id.replace(/^nbme-s1-/, '')][0] };
  });
  return matches;
}

function BonusCase({ link, Question, prefs }) {
  const [q, setQ] = useState(null);
  const [pick, setPick] = useState(null);
  const [locked, setLocked] = useState(false);
  const [busy, setBusy] = useState(false);
  async function open() {
    setBusy(true);
    try {
      const blocks = await link.next.load();
      const item = link.step1 ? blocks.flatMap(b => b.questions).find(x => x.id === link.id)
        : stepTwoQuestion(blocks, link.id);
      setQ(item || false);
    } catch { setQ(false); }
    setBusy(false);
  }
  return <section className="cq-panel">
    <h3>Another vignette · {link.name}</h3>
    <p>Optional practice from {link.next.name}. Topic matches are estimates. This won’t change your score.</p>
    {!q ? <button type="button" className="nb-btn" disabled={busy} onClick={open}>
      {busy ? 'Loading…' : q === false ? 'Unavailable · Retry' : 'Try another case'}
    </button> : <>
      <Question q={q} number={1} total={1} chosen={pick} onChoose={setPick} locked={locked} learn prefs={prefs} />
      {!locked && <button className="nb-btn" disabled={pick == null} onClick={() => setLocked(true)}>Check this case</button>}
    </>}
  </section>;
}

function TutorCopy({ text }) {
  const [message, setMessage] = useState('');
  const field = useRef(null);
  return <details className="cq-panel">
    <summary>Take this case to a tutor</summary>
    <p>Copy the case, your reasoning and a six-part tutoring request. Attach any needed figures yourself. Nothing is sent automatically.</p>
    <textarea ref={field} aria-label="Tutor prompt" readOnly value={text} rows={5} />
    <button className="nb-btn" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setMessage('Copied'); }
      catch { field.current.select(); setMessage('Select Copy to copy the highlighted text.'); }
    }}>Copy tutor prompt</button> <span role="status">{message}</span>
  </details>;
}

function Debrief({ exampleFor, example, game, patch, form, block, position, q, lesson, links, Inline, Question, prefs }) {
  const { right, pick, confidence, tag, reason } = game;
  const { rows, core, clues, takeaway } = lesson;
  const link = links.find(l => l.next);
  const focus = links[0]?.card;
  const contrast = !right && rows[pick].when;
  const variant = !right && exampleFor?.(rows[pick].label);
  return <>
    <section className={'cq-panel ' + (right ? 'cq-good' : 'cq-miss')}>
      <strong>{right ? 'Correct · +2 points' : 'Not quite · You picked ' + LETTERS[pick]}</strong>
      <h2>{LETTERS[q.answer]}. {rows[q.answer].label}</h2>
      <h3>Core concept</h3>
      {core ? <p>{core}</p> : <p>The source has no separate teaching note. Identify the finding that supports the keyed choice.</p>}
      {!core && focus && <p><b>Related fact · {links[0].name}</b><br />{focus.question} → {focus.answer}</p>}
      {clues.map(([finding, why], i) => <p key={i}><b>{finding}</b> → {why}</p>)}
      {q.explain.length > 0 && <details><summary>Full source explanation</summary>
        {q.explain.map((line, i) => <p key={i}><Inline text={line} /></p>)}
      </details>}
      {(q.scan?.explanation || q.sourceScans?.answer) && <OriginalScan q={q} scan={q.scan?.explanation || q.sourceScans.answer} />}
      {q.scan?.answerImage && <a href={q.scan.answerImage} target="_blank" rel="noreferrer">View answer slide</a>}
    </section>
    <section className="cq-panel">
      <h3>Compare the choices</h3>
      <p>What would need to change for each alternative to fit?</p>
      <table><thead><tr><th>Choice</th><th>Distinguishing clues</th></tr></thead>
        <tbody>{rows.map(({ label, why, when }, i) => <tr key={i} className={i === q.answer ? 'cq-good' : i === pick ? 'cq-miss' : ''}>
          <th scope="row">{LETTERS[i]}. {label}{i === pick && <small>Your pick</small>}{i === q.answer && <small>Correct</small>}</th>
          <td>{why || (exampleFor?.(label) ? <Inline text={exampleFor(label).explanation} /> : 'No option-specific note supplied.')}{when ? <p><b>When it fits</b> · {when}</p>
            : i !== q.answer && exampleFor?.(label) && <details>
              <summary>When it fits</summary>
              <Inline text={exampleFor(label).stem} /> {exampleFor(label).ask}
            </details>}</td>
        </tr>)}</tbody>
      </table>
    </section>
    {example && <section className="cq-panel">
      <h3>Another angle · {example.answer}</h3>
      <p><Inline text={example.explanation} /></p>
      {example.contrasts.length > 0 && <table>
        <thead><tr><th>Look-alike</th><th>What changes?</th></tr></thead>
        <tbody>{example.contrasts.map(([name, note]) => <tr key={name}><th scope="row">{name}</th><td><Inline text={note} /></td></tr>)}</tbody>
      </table>}
    </section>}
    <section className="cq-panel">
      <h3>Check your reasoning</h3>
      {reason && <blockquote>{reason}</blockquote>}
      {!right && <p>What favors <b>{rows[q.answer].label}</b> over <b>{rows[pick].label}</b>?
        {contrast && <> Your pick would fit this scenario instead · {contrast}</>}
      </p>}
      <p>Suggested from your confidence and wording. Pick the best description.</p>
      <div className="cq-pills">{Object.keys(fixes).filter(k => right || !['Confident recall', 'Lucky guess'].includes(k)).map(k =>
        <button key={k} aria-pressed={tag === k} onClick={() => patch({ tag: k })}>{k}</button>)}</div>
      <p aria-live="polite"><b>{tag}</b> · {fixes[tag]}</p>
    </section>
    <section className="cq-panel cq-gold">
      <h3>High-yield takeaway</h3>
      {takeaway && takeaway !== core && <p>{takeaway}</p>}
      <label>In your own words, connect one clue to the mechanism and the answer.
        <textarea rows={2} maxLength={600} placeholder="Finding → mechanism → conclusion" value={game.chain || ''} onChange={e => patch({ chain: e.target.value })} />
      </label>
    </section>
    <TutorCopy text={questPrompt(form, block, q, position, pick, confidence, reason)} />
    <button className="nb-btn nb-btn--go" onClick={() => patch({
      stage: 'recall',
      variant: variant && !lesson.authored?.question ? {
        question: (variant.stem + ' ' + variant.ask).replaceAll('**', ''), answer: variant.answer,
      } : null,
    })}>Try the recall challenge →</button>
    {link && <BonusCase link={link} Question={Question} prefs={prefs} />}
  </>;
}

export default function ConceptQuest({ form, block, storageKey, onExit, prefs, Question, Inline, controls }) {
  const unscored = form.unscored;
  const qs = useMemo(() => unscored ? block.practice.map(q => ({ ...q, explain: q.explain || [] })) : block.questions, [block, unscored]);
  const [game, setGame] = useState(() => load(storageKey, null) || newGame(qs.map((_, i) => i)));
  const { queue, index, stage = 'case', points, streak, history, pick, confidence, reason = '' } = game;
  const done = index >= queue.length;
  const position = queue[index];
  const q = qs[position];
  const study = useStudySession({ mode: formStudyMode(form.id), active: !done, subject: form.name });
  const lesson = useMemo(() => q && lessonFor(q, form.id), [q, form]);
  const links = useMemo(() => q ? related(form, block, q, position) : [], [form, block, q, position]);
  const top = useRef(null);
  useEffect(() => { save(storageKey, done ? null : game); }, [storageKey, game, done]);
  useEffect(() => { top.current.scrollIntoView({ block: 'start' }); }, [stage, index, done]);
  function patch(fields) { setGame(prev => ({ ...prev, ...fields })); }
  function submit() {
    if (unscored) {
      patch({ stage: 'review', right: null, tag: 'Unscored' });
      return;
    }
    const right = pick === q.answer;
    if (right) sfx.correct(); else sfx.wrong();
    study.touch();
    study.count(right, [q.stem, q.labs, q.stem2, q.ask]);
    patch({ stage: 'review', right, tag: suggest(right, confidence, reason) });
  }
  function finish(recalled) {
    const next = finishRound(game, recalled);
    if (next.index === queue.length) { study.flush(); sfx.complete(); } else sfx.next();
    setGame(next);
  }
  const retry = history.filter(h => h.retry);
  const [examples, setExamples] = useState(null);
  useEffect(() => {
    if (stage === 'review' && !unscored && !examples) {
      import('../data/nbme/questExamples.mjs').then(setExamples).catch(() => {});
    }
  }, [stage, unscored, examples]);
  const exampleFor = examples?.exampleFor;
  const example = !unscored && q && (exampleFor?.(lesson.rows[q.answer].label) || links.map(l => exampleFor?.(l.name)).find(Boolean));
  const challenge = game.variant || (lesson?.authored?.question ? lesson.authored : links[0]?.card);
  const alternative = lesson?.rows.find((r, i) => i !== q.answer && r.when);
  return <div className="nb-page cq" ref={top}>
    <div className="nb-topline">
      <button className="nb-back" onClick={onExit}>← {done ? 'Choose mode' : 'Save & exit'}</button>
      <span className="nb-top-r">{controls}</span>
    </div>
    <div className="cq-head">
      <span className="nb-eyebrow">{form.name} · {block.name}</span>
      <div><h1>Concept Quest</h1><strong>{unscored ? 'Unscored practice' : (points + (game.right ? 2 : 0)) + ' pts · ' + streak + ' streak'}</strong></div>
      <progress aria-label="Cases completed" value={index} max={queue.length} />
      <small>{done ? 'Round complete' : 'Case ' + (index + 1) + ' of ' + queue.length + ' · ' + ({ case: 'Decide', review: 'Review', recall: 'Recall' })[stage]}</small>
    </div>
    {done ? <section className="cq-panel">
      <h2>{unscored ? 'Practice complete' : points + ' / ' + queue.length * 3 + ' points'}</h2>
      <p>{!unscored && history.filter(h => h.right).length + ' correct · '}{history.filter(h => h.recalled).length} recalled · {retry.length} to revisit</p>
      {retry.length > 0 && <button className="nb-btn nb-btn--go" onClick={() => setGame(newGame(retry.map(h => h.position)))}>Replay weak cases</button>}
      <button className="nb-btn" onClick={onExit}>Back to modes</button>
      {history.map(h => <details key={h.position}>
        <summary>Q{h.position + 1} · {h.recalled ? 'Recalled' : 'Review again'} · {h.tag}</summary>
        <p>{qs[h.position].stem.replace(/\{\{([^|]+)\|\|.*?\}\}/g, '$1')}</p>
        {!unscored && <><p>{qs[h.position].options[qs[h.position].answer].t}</p><p>{fixes[h.tag]}</p></>}
      </details>)}
    </section> : stage === 'case' ? <>
      <Question key={q.id} q={q} number={position + 1} total={qs.length} chosen={pick} onChoose={i => patch({ pick: i })} prefs={prefs} />
      <section className="cq-panel">
        <h3>How sure are you?</h3>
        <div className="cq-pills">{['Sure', 'Between two', 'Guess'].map(c =>
          <button key={c} aria-pressed={confidence === c} onClick={() => patch({ confidence: c })}>{c}</button>)}</div>
        <label>Which clue or mechanism led you there? (optional)
          <textarea rows={2} maxLength={1200} value={reason} onChange={e => patch({ reason: e.target.value })} />
        </label>
        <small>Current notes and progress are saved in this browser until you finish.</small>
        <button className="nb-btn nb-btn--go" disabled={pick == null || !confidence} onClick={submit}>{unscored ? 'Review choice' : 'Check answer'} →</button>
      </section>
    </> : stage === 'review' ? <>
      <details className="cq-panel"><summary>Revisit the question and clues</summary>
        <Question q={q} number={position + 1} total={qs.length} chosen={pick} locked learn={!unscored} prefs={prefs} />
      </details>
      {unscored ? <>
        <section className="cq-panel">
          <h2>Unscored · You chose {LETTERS[pick]}</h2>
          <p>{q.reference ? 'Unverified source key(s) · ' + (q.reference.entries || [q.reference.key, q.reference.editedKey]).filter(Boolean).join(' / ') : 'No answer key is available.'}</p>
          {q.reference?.note && <p>Source note · {q.reference.note}</p>}
          <p>Which finding would favor your closest alternative? Check the source before drawing a conclusion.</p>
        </section>
        <TutorCopy text={questPrompt(form, block, q, position, pick, confidence, reason)} />
        <button className="nb-btn nb-btn--go" onClick={() => patch({ stage: 'recall' })}>Try recall →</button>
      </> : <Debrief {...{ exampleFor, example, game, patch, form, block, position, q, lesson, links, Inline, Question, prefs }} />}
    </> : <section className="cq-panel">
      <span className="nb-eyebrow">Recall{!unscored && ' · 1 bonus point'}</span>
      <h2>{challenge?.question || (alternative ? 'Which alternative fits this new clue?' : unscored ? 'Which two findings most influenced your reasoning?' : 'What was the answer, and what finding supports it?')}</h2>
      {alternative && !challenge && <p>{alternative.when}</p>}
      <p>Answer aloud or type it before revealing the check.</p>
      <textarea rows={3} aria-label="Your recall answer" value={game.response || ''} readOnly={game.revealed} maxLength={1200} onChange={e => patch({ response: e.target.value })} />
      {!game.revealed ? <button className="nb-btn nb-btn--go" onClick={() => patch({ revealed: true })}>Reveal answer</button> : <>
        <p className="cq-good"><b>{challenge?.answer || alternative?.label || (unscored ? reason || q.stem : lesson.rows[q.answer].label)}</b></p>
        {game.chain && <blockquote>Your chain · {game.chain}</blockquote>}
        {!challenge && !alternative && <p>{lesson.takeaway}</p>}
        <p>Self-check · Did you recall it before the reveal?</p>
        <div className="nb-row">
          <button className="nb-btn" onClick={() => finish(false)}>Needs review</button>
          <button className="nb-btn nb-btn--go" onClick={() => finish(true)}>Got it{!unscored && ' · +1'}</button>
        </div>
      </>}
    </section>}
  </div>;
}
