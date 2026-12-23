import { StudyExportDialog } from './StudyExport';
import { useEffect, useMemo, useRef, useState } from 'react';
import { questionText } from '../data/nbme/exportQuestions.mjs';

function Selection({ form, block }) {
  const [loaded, setLoaded] = useState(null);
  const [attempt, retry] = useState(0);
  const [id, setId] = useState(block?.id ?? '');
  const [message, setMessage] = useState('');
  const preview = useRef(null);

  useEffect(() => {
    if (form.blocks) return;
    let active = true;
    form.load().then(data => { if (active) setLoaded(data); },
      () => { if (active) setLoaded(false); });
    return () => { active = false; };
  }, [form, attempt]);

  const data = form.blocks || loaded;
  const selection = useMemo(() => {
    const blocks = (data || []).filter(b => b.questions?.length);
    const chosen = blocks.filter(b => !id || String(b.id) === String(id));
    const questions = chosen.flatMap(b => b.questions);
    return {
      blocks, text: questionText(form, chosen), count: questions.length,
      scans: questions.some(q => q.scan), images: questions.some(q => q.image),
    };
  }, [data, id, form]);

  function copy(url) {
    const fallback = () => {
      preview.current?.select();
      setMessage('Copy the selected text manually, then paste it into your chat.');
    };
    try {
      const task = navigator.clipboard.writeText(selection.text);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
      task.then(() => setMessage('Copied. Paste the questions into your chat.'), fallback);
    } catch { fallback(); }
  }

  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([selection.text], { type: 'text/plain;charset=utf-8' }));
    a.download = form.name + (id ? '-' + id : '') + '-questions.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }

  if (data === false) return <button className="nb-btn" type="button" onClick={() => {
    setLoaded(null); retry(n => n + 1);
  }}>Couldn’t load questions · Retry</button>;
  if (!data) return <p role="status">Loading questions…</p>;
  return <>
    <label>Questions
      <select value={id} onChange={e => { setId(e.target.value); setMessage(''); }}>
        <option value="">Whole form</option>
        {selection.blocks.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
    </label>
    <small>{selection.count} questions with choices · No answers, explanations or ratings</small>
    {selection.scans && <small>Text was read from scans. Check symbols and lab values against the originals. Attach saved figures and tables separately.</small>}
    {selection.images && <small>Attach the original figures separately for image questions.</small>}
    <textarea ref={preview} aria-label="Questions to export" readOnly rows={6} value={selection.text} />
    <div className="nb-qexport-actions">
      <button type="button" className="nb-btn nb-btn--go" onClick={() => copy('https://chatgpt.com/')}>Copy &amp; open ChatGPT ↗</button>
      <button type="button" className="nb-btn nb-btn--go" onClick={() => copy('https://claude.ai/new')}>Copy &amp; open Claude ↗</button>
      <button type="button" className="nb-btn" onClick={() => copy()}>Copy text</button>
      <button type="button" className="nb-btn" onClick={download}>Download .txt</button>
    </div>
    <small role="status">{message}</small>
  </>;
}

export default function NbmeQuestionExport({ forms, form, block, step, modes }) {
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const available = forms?.filter(f => f.load);
  const current = form || selected || available[0];
  return <div className="study-export nb-qexport">
    <button type="button" aria-expanded={open} onClick={() => { setChoice(null); setOpen(v => !v); }}>
      {open ? 'Close question export' : 'Export to ChatGPT or Claude ▾'}
    </button>
    {open && <div className="nb-export-choices" role="group" aria-label="Choose questions to export">
      <button type="button" aria-pressed={choice === 'questions'} onClick={() => setChoice('questions')}>
        <strong>Questions only</strong>
        <small>Full form or one block, with choices</small>
      </button>
      <button type="button" aria-haspopup="dialog" onClick={() => setChoice('ratings')}>
        <strong>Rated or unrated questions</strong>
        <small>Choose ratings and topics for review</small>
      </button>
    </div>}
    {choice === 'ratings' && <StudyExportDialog scope={modes} step={step} formId={form?.id} blockId={block?.id} onExit={() => setChoice(null)} />}
    {choice === 'questions' && <>
      {available?.length > 1 && <label>NBME form
        <select value={current.id} onChange={e => setSelected(available.find(f => f.id === e.target.value))}>
          {available.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
        </select>
      </label>}
      <Selection key={current.id} form={current} block={block} />
    </>}
  </div>;
}
