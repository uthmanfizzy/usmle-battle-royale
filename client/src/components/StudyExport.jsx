import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './StudyExport.css';

const MyGaps = lazy(() => import('./MyGaps'));

export function StudyExportDialog({ onExit, ...source }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return createPortal(
    <dialog ref={ref} aria-label="Export to ChatGPT or Claude" className="study-export-dialog"
      onCancel={onExit} onClick={e => { if (e.target === ref.current) onExit(); }}>
      <Suspense fallback={<button type="button" onClick={onExit}>Close · Loading…</button>}>
        <MyGaps {...source} onExit={onExit} />
      </Suspense>
    </dialog>, document.body
  );
}

export default function StudyExport({ modes, items, deck, step, label = 'Export to ChatGPT or Claude ↗' }) {
  const [source, setSource] = useState(null);
  return (
    <div className="study-export">
      <button type="button" aria-haspopup="dialog" onClick={() => setSource({ scope: modes, localItems: items, deck, step })}>
        {label}
      </button>
      <small>{items || deck ? 'Choose questions to review with your AI tutor.' : 'Export the entire Qbank or choose questions by rating.'}</small>
      {source && <StudyExportDialog {...source} onExit={() => setSource(null)} />}
    </div>
  );
}
