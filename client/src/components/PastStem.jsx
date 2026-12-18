import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { stemClues } from '../hyd/pastStep1/stemClues';

export default function PastStem({ question, answered, questionKey, reviewFacts }) {
  const [hints, setHints] = useState(false);
  const [open, setOpen] = useState(null);
  const [position, setPosition] = useState(null);
  const wrap = useRef(null);
  const buttons = useRef([]);
  const popupId = useId();
  const clues = useMemo(() => stemClues(question, questionKey, reviewFacts), [question, questionKey, reviewFacts]);
  const visible = answered || hints;
  const current = clues[open];

  function close() {
    buttons.current[open]?.focus({ preventScroll: true });
    setOpen(null);
  }

  useLayoutEffect(() => {
    if (open === null) return;
    const anchor = buttons.current[open];
    const parent = wrap.current;
    function place() {
      const rects = anchor.getClientRects();
      const rect = rects[rects.length - 1] || anchor.getBoundingClientRect();
      const box = parent.getBoundingClientRect();
      const width = Math.min(360, box.width);
      const point = rect.left - box.left + Math.min(rect.width / 2, 70);
      const left = Math.max(0, Math.min(point - width / 2, box.width - width));
      setPosition({ top: rect.bottom - box.top + 9, width, left,
        '--arrow': Math.max(14, Math.min(width - 14, point - left)) + 'px', boxSizing: 'border-box' });
    }
    place();
    const resize = new ResizeObserver(place);
    resize.observe(parent);
    function outside(e) {
      if (!parent.contains(e.target) || !e.target.closest?.('.hq-clue, .hq-pop')) setOpen(null);
    }
    function escape(e) {
      if (e.key === 'Escape') { anchor.focus({ preventScroll: true }); setOpen(null); }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      resize.disconnect();
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="hq-stem-wrap" ref={wrap}>
      <p className="ps1-stem">
        {!visible ? question.q : clues.map(({ start, end }, i) => (
          <Fragment key={start}>
            {question.q.slice(i ? clues[i - 1].end : 0, start)}
            <span className={'hq-clue' + (i === open ? ' is-open' : '')}
              role="button" tabIndex={0} aria-expanded={i === open}
              aria-controls={i === open ? popupId : undefined}
              ref={node => { buttons.current[i] = node; }}
              onClick={() => setOpen(i === open ? null : i)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpen(i === open ? null : i);
                }
              }}>{question.q.slice(start, end)}</span>
            {i === clues.length - 1 && question.q.slice(end)}
          </Fragment>
        ))}
      </p>
      {!answered && (
        <button type="button" className="hq-back" aria-pressed={hints}
          style={{ marginBottom: 12 }} onClick={() => { setOpen(null); setHints(!hints); }}>
          {hints ? 'Hide clues' : '💡 Show hints'}
        </button>
      )}
      {visible && <p className="hq-clue-tip">{answered
        ? 'Tap a highlighted clue to see why it matters.'
        : 'Tap a highlighted clue to reveal the answer and explanation.'}</p>}
      {current && position && (
        <div id={popupId} role="dialog" aria-label="Why this clue matters" className="hq-pop" style={position}>
          <div className="hq-pop-head">
            <span>💡 Why this clue matters</span>
            <button type="button" aria-label="Close clue" onClick={close}>✕</button>
          </div>
          <div aria-live="polite" style={{ maxHeight: '38vh', overflowY: 'auto', overflowWrap: 'anywhere' }}>
            <p><strong>{current.answer}</strong></p>
            {current.detail.map((line, i) => <p key={i} style={{ marginTop: 5 }}>{line}</p>)}
          </div>
        </div>
      )}
    </div>
  );
}
