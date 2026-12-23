import { useEffect, useRef, useState } from 'react';
import { questPrompt } from '../data/nbme/quest.mjs';
import './ConceptQuest.css';

export default function TutorCopy({ text, children }) {
  const [message, setMessage] = useState('');
  const field = useRef(null);
  useEffect(() => setMessage(''), [text]);
  return <details className="cq-panel">
    <summary>Take this case to a tutor</summary>
    <p>Copy the case, your reasoning and a six-part tutoring request. Attach any needed figures yourself. Nothing is sent automatically.</p>
    {children}
    <textarea ref={field} aria-label="Tutor prompt" readOnly value={text} rows={5} />
    <button type="button" className="nb-btn" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setMessage('Copied'); }
      catch { field.current.select(); setMessage('Select Copy to copy the highlighted text.'); }
    }}>Copy tutor prompt</button> <span role="status">{message}</span>
  </details>;
}

export function AnalysisTutor({ form, q, comparison }) {
  const [choice, setChoice] = useState('');
  const [reason, setReason] = useState('');
  const [block, item] = q.id.slice(1).split('-q');
  const text = questPrompt(form, { name: 'Block ' + block }, q, Number(item) - 1,
    choice === '' ? null : Number(choice), '', reason);
  return <TutorCopy text={comparison ? text + '\n\n' + comparison : text}>
    <label>My answer (optional)
      <select value={choice} onChange={e => setChoice(e.target.value)}>
        <option value="">No choice</option>
        {q.options.map((_, i) => <option key={i} value={i}>{String.fromCharCode(65 + i)}</option>)}
      </select>
    </label>
    <label>My reasoning (optional)
      <textarea rows={2} value={reason} onChange={e => setReason(e.target.value)} />
    </label>
  </TutorCopy>;
}
