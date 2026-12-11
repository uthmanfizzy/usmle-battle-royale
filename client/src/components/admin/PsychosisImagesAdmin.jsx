import { useEffect, useState } from 'react';
import './ScanMasterAdmin.css';
import { SERVER_URL } from '../../serverUrl';

const AUTH_KEY = 'usmle_admin_session';
function apiCall(path, options = {}) {
  return fetch(`${SERVER_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-password': localStorage.getItem(AUTH_KEY) || '',
      ...(options.headers || {}),
    },
  });
}

/**
 * Admin → Game Settings → Psychosis images.
 *
 * Psychosis image mode asks about First Aid figures. The questions are code
 * (server/systemsprint/bank/img-*.js) but the pictures are the user's own
 * book pages, so they never go in the public repo: a pack is a JSON file of
 * { format: 'psychosis-images-pack', images: { figureKey: dataUrl } }. Each
 * picture goes up through /admin/upload-image (shrunk to WebP there) and the
 * URLs are saved as gameSettings.psychosisImages, which the game reads. The
 * server only keeps keys its image bank uses.
 */
export default function PsychosisImagesAdmin() {
  const [catalog, setCatalog] = useState(null);
  const [saved, setSaved] = useState(null);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    fetch(`${SERVER_URL}/api/system-sprint/catalog`).then((r) => r.json()).then(setCatalog).catch(() => setCatalog(null));
    fetch(`${SERVER_URL}/api/game-settings`).then((r) => r.json())
      .then((s) => setSaved(s.psychosisImages || {})).catch(() => setSaved({}));
  };
  useEffect(() => { load(); }, []);

  async function importPack(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    let pack;
    try { pack = JSON.parse(await file.text()); } catch { setError('That file is not a Psychosis picture pack.'); return; }
    if (pack?.format !== 'psychosis-images-pack' || !pack.images || typeof pack.images !== 'object') {
      setError('That file is not a Psychosis picture pack.');
      return;
    }
    const entries = Object.entries(pack.images).filter(([k, v]) => /^[a-z0-9-]{1,80}$/.test(k) && typeof v === 'string' && v.startsWith('data:image/'));
    if (!entries.length) { setError('No pictures in that pack.'); return; }
    if (!window.confirm(`Upload ${entries.length} pictures for Psychosis image mode? Pictures already imported under the same names are replaced.`)) return;

    const state = { total: entries.length, done: 0, failed: 0, error: '' };
    setBusy({ ...state });
    const urls = {};
    for (const [key, dataUrl] of entries) {
      try {
        const mime = (dataUrl.match(/^data:([^;]+);/) || [])[1] || 'image/jpeg';
        const up = await apiCall('/admin/upload-image', {
          method: 'POST',
          body: JSON.stringify({ base64: dataUrl, filename: `psychosis-${key}.jpg`, mimeType: mime }),
        });
        const d = await up.json().catch(() => ({}));
        if (!up.ok || !d.url) throw new Error(d.error || 'upload failed');
        urls[key] = d.url;
        // Save in batches, so a failure late in a big pack keeps what went up.
        if (Object.keys(urls).length % 20 === 0) await save(urls);
      } catch (err) {
        state.failed += 1;
        state.error = err.message;
      }
      state.done += 1;
      setBusy({ ...state });
    }
    try {
      if (Object.keys(urls).length) await save(urls);
    } catch (err) {
      state.error = err.message;
      state.failed = state.total;
    }
    setBusy({ ...state, finished: true, added: Object.keys(urls).length });
    load();
  }

  async function save(map) {
    const res = await apiCall('/admin/settings', { method: 'POST', body: JSON.stringify({ psychosisImages: map }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(d.error || 'save failed');
    setSaved(d.psychosisImages || {});
  }

  async function clearAll() {
    if (!saved || !Object.keys(saved).length) return;
    if (!window.confirm('Remove every Psychosis picture link? Image mode will have no questions until a pack is imported again. (The files stay in storage.)')) return;
    try {
      await save(Object.fromEntries(Object.keys(saved).map((k) => [k, null])));
      load();
    } catch (err) { setError(err.message); }
  }

  const systems = catalog?.imageSystems || [];
  const nSaved = saved ? Object.keys(saved).length : null;
  return (
    <div className="sma">
      <div className="sma-head">
        <h2>🌀 Psychosis images</h2>
        <span className="sma-total">{nSaved == null ? '…' : `${nSaved} pictures imported`}</span>
        <label className={`ap-btn-sec ap-btn-sm sma-import${busy && !busy.finished ? ' is-busy' : ''}`} title="Load a Psychosis picture pack (.json)">
          📦 Import picture pack
          <input type="file" accept=".json,application/json" onChange={importPack} hidden disabled={Boolean(busy && !busy.finished)} />
        </label>
        {nSaved > 0 && <button type="button" className="ap-btn-sec ap-btn-sm" onClick={clearAll}>Remove all</button>}
      </div>
      <p style={{ margin: '0 0 10px', opacity: 0.75, fontSize: 13 }}>
        Image mode in Psychosis asks about First Aid figures. A question plays once its picture is imported.
      </p>
      {error && <p className="sma-error">{error}</p>}
      {busy && (
        <div className={`sma-progress${busy.failed ? ' has-fail' : ''}`}>
          <b>{busy.finished ? 'Import finished' : 'Uploading pictures'}</b>
          <span className="sma-bar"><i style={{ width: `${(busy.done / Math.max(1, busy.total)) * 100}%` }} /></span>
          <small>
            {busy.done}/{busy.total}{busy.finished ? ` · ${busy.added} saved` : ''}
            {busy.failed ? ` · ${busy.failed} failed (${busy.error})` : ''}
          </small>
          {busy.finished && <button type="button" className="ap-btn-sec ap-btn-sm" onClick={() => setBusy(null)}>Close</button>}
        </div>
      )}
      {systems.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', display: 'grid', gap: 6 }}>
          {systems.map((s) => (
            <li key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ flex: 1 }}>{s.icon} {s.name}</span>
              <span style={{ opacity: 0.8, fontSize: 13 }}>{s.count} of {s.total} questions playable</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
