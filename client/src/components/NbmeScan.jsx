import { useEffect, useState } from 'react';

const pages = new Map();
function loadPage(page) {
  if (!pages.has(page)) {
    pages.set(page, fetch(page)
      .then(response => {
        if (!response.ok) throw new Error('Missing question images');
        return response.json();
      })
      .then(images => {
        if (!Array.isArray(images) || !images.length || images.length > 25) throw new Error('Incomplete image set');
        return images;
      })
      .catch(error => { pages.delete(page); throw error; }));
  }
  return pages.get(page);
}

function NbmeScan({ q, scan }) {
  const { n, form = 1, width, height, maskY, answer } = scan;
  const size = answer ? 10 : 25;
  const folder = answer ? 'answers/' : '';
  const page = `/nbme-step${scan.step === 2 ? 2 : 1}/form${form}/${folder}${Math.floor((n - 1) / size)}.json`;
  const [images, setImages] = useState(null);
  const [retry, setRetry] = useState(0);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    let active = true;
    loadPage(page).then(data => { if (active) setImages(data); },
      () => { if (active) setImages(false); });
    return () => { active = false; };
  }, [page, retry]);
  if (images === false || (images && !images[(n - 1) % size])) return <button type="button" className="nb-btn" onClick={() => {
    pages.delete(page); setImages(null); setRetry(i => i + 1);
  }}>Image unavailable · Retry</button>;
  if (!images) return <p role="status">Loading scan…</p>;
  const src = 'data:image/webp;base64,' + images[(n - 1) % size];
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ overflowX: 'auto', background: 'white', borderRadius: 8 }}>
        <div style={{ position: 'relative', minWidth: zoom ? Math.max(width, 1200) : 0 }}>
          <img src={src} width={width} height={height} style={{ display: 'block', width: '100%', height: 'auto' }}
            alt={answer || q.sourceScans ? `Original ${answer ? 'explanation' : 'question'} for ${q.id}`
              : [q.stem, ...q.options.map((o,i) => String.fromCharCode(65+i) + '. ' + o.t)].join(' ')}
            onError={() => setImages(false)} />
          {/* Two source screenshots have a filled radio centre. Hide only that dot. */}
          {maskY && <span aria-hidden="true" style={{ position: 'absolute', background: 'white',
            left: 14 / width * 100 + '%', top: (maskY - 4) / height * 100 + '%',
            width: 8 / width * 100 + '%', height: 8 / height * 100 + '%', borderRadius: '50%' }} />}
        </div>
      </div>
      <button className="nb-stem-toggle" type="button" aria-pressed={zoom} onClick={() => setZoom(v => !v)}>
        {zoom ? 'Fit to screen' : answer ? 'Enlarge explanation' : 'Enlarge question'}
      </button>
      <a className="nb-stem-toggle" download={(scan.step === 2 ? 'NBME-Step2-' : 'NBME-') + form + '-' + q.id + (answer ? '-answer' : '') + '.webp'} href={src}>Save image for ChatGPT</a>
    </div>
  );
}


// Keep the scan available for figures, tables and OCR checks. Mount it only
// on request so reading a question never depends on fetching an image bundle.
export function OriginalScan({ q, scan = q.scan }) {
  const [open, setOpen] = useState(!q.sourceScans && scan.step === 2);
  return <>
    <button type="button" className="nb-stem-toggle" aria-expanded={open}
      onClick={() => setOpen(value => !value)}>
      {scan.answer ? (open ? 'Hide original explanation' : 'View original explanation')
        : open ? 'Hide original scan' : 'View original scan · Figures & tables'}
    </button>
    {open && <NbmeScan q={q} scan={scan} />}
  </>;
}

export function StepOnePreview({ q }) {
  return <div className="nb-text-preview">
    <p className="nb-stem">{q.stem}</p>
    <OriginalScan key={q.id} q={q} />
    <ol type="A">
      {q.options.map((option, i) => <li key={i}>{option.t}</li>)}
    </ol>
  </div>;
}

export function SourceReview({ q }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="nb-q" onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>{q.topic} · Review only</summary>
      {open && <>
        <StepOnePreview q={q} />
        <details>
          <summary>{q.scan.step === 2 ? 'Show supplied explanation' : 'Show answer slide notes'}</summary>
          {q.explain.map((line, i) => <p key={i}>{line}</p>)}
        </details>
      </>}
    </details>
  );
}

export function PracticeReference({ reference: { key, editedKey, note, entries } }) {
  if (entries) return (
    <details className="nb-q">
      <summary style={{ cursor: 'pointer' }}>Show supplied answer key{entries.length > 1 ? 's' : ''}</summary>
      {entries.map((entry, i) => (
        <p key={i}>{entries.length === 1 ? 'Supplied key' : i === 0 ? 'Summary key' : 'Detailed key'} · <b>{entry}</b></p>
      ))}
      {entries.length === 2 && entries[0] !== entries[1] && <p>The two entries differ.</p>}
      <p>For review only. The entries are unverified and may be outdated.</p>
    </details>
  );
  return (
    <details className="nb-q">
      <summary style={{ cursor: 'pointer' }}>Show supplied answer and any notes</summary>
      {!editedKey ? <p>Unverified key · <b>{key}</b>. The source marks this key as uncertain.</p>
        : key === editedKey ? <p>Both supplied keys list <b>{key}</b>.</p>
        : <p><strong>Conflicting answers</strong> · Original key {key} · Edited key {editedKey}</p>}
      {note && <><h3 className="nb-sec-h">Historical note from the edited key</h3><p>{note}</p></>}
      <p>For review only. These answers are unverified and may be outdated.</p>
    </details>
  );
}
