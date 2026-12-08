import { useCallback, useEffect, useRef, useState } from 'react';
import { SERVER_URL } from '../../serverUrl';
import { sanitizeCardHtml } from '../anki/ankiCore';
import './AnkiDecksAdmin.css';

/**
 * Admin → Anki Decks. Import .apkg packages for Story Mode → Step 2 CK →
 * Anki, edit how each deck is shown, and browse or fix individual cards.
 *
 * An import uploads the file (with an upload progress bar), then the server
 * unpacks it in the background; this page polls the job for its progress.
 * Re-importing into an existing deck keeps every student's ratings on the
 * cards that are still in it.
 */

const AUTH_KEY = 'usmle_admin_session';
const adminHeaders = () => ({ 'x-admin-password': localStorage.getItem(AUTH_KEY) || '' });
const api = (path, opts = {}) => fetch(`${SERVER_URL}${path}`, {
  ...opts,
  headers: { 'Content-Type': 'application/json', ...adminHeaders(), ...(opts.headers || {}) },
}).then(async r => {
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || `Request failed (${r.status})`);
  return d;
});

const STEP_LABEL = { step1: 'Step 1', step2: 'Step 2 CK', both: 'Both' };
const PHASES = { reading: 'Reading the package', media: 'Uploading images and sounds', cards: 'Saving cards', finishing: 'Finishing', done: 'Done' };

export default function AnkiDecksAdmin() {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [toast, setToast] = useState('');
  const [browsing, setBrowsing] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const d = await api('/api/admin/anki/decks');
      setDecks(d.decks || []);
      setMissing(d.reason === 'missing_table');
    } catch (e) { setToast(`⚠ ${e.message}`); }
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  if (browsing) {
    return <CardBrowser deck={browsing} onBack={() => { setBrowsing(null); load(); }} />;
  }

  return (
    <div className="aka">
      <header className="aka-head">
        <div>
          <h2>🧠 Anki Decks</h2>
          <p>Decks shown in Training Grounds → Step 2 CK → Anki. Students rate each card from Knowledge Gap to Long-term Memory, and that rating schedules its next review.</p>
        </div>
        {toast && <div className="aka-toast">{toast}</div>}
      </header>

      {missing && (
        <div className="aka-warn">
          <b>One-time setup needed.</b> Run <code>anki-decks-migration.sql</code> (in the repository root) in the Supabase SQL editor, then reload this page.
        </div>
      )}

      <Importer decks={decks} disabled={missing} onDone={(msg) => { setToast(msg); load(); }} />

      <section className="aka-card">
        <h3>Decks {decks.length > 0 && <span className="aka-count">{decks.length}</span>}</h3>
        {loading && <p className="aka-muted">Loading…</p>}
        {!loading && decks.length === 0 && <p className="aka-muted">No decks yet. Import an .apkg above.</p>}
        <div className="aka-decks">
          {decks.map(d => (
            <DeckRow key={d.id} deck={d}
              onSaved={(msg) => { setToast(msg); load(); }}
              onBrowse={() => setBrowsing(d)} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ── Import ─────────────────────────────────────────────────────────────────

function Importer({ decks, disabled, onDone }) {
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [target, setTarget] = useState('');
  const [meta, setMeta] = useState({ name: '', description: '', step: 'step2', icon: '🃏', color: '#7c5cff', published: true });
  const [upload, setUpload] = useState(null); // 0–1 while uploading
  const [job, setJob] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const pollRef = useRef(null);

  useEffect(() => () => clearInterval(pollRef.current), []);

  const pick = (f) => {
    if (!f) return;
    if (!/\.(apkg|colpkg)$/i.test(f.name)) { setError('Choose an Anki deck package (.apkg).'); return; }
    setError('');
    setFile(f);
    setJob(null);
  };

  const start = () => {
    if (!file || upload !== null) return;
    setError('');
    setJob(null);
    const form = new FormData();
    form.append('apkg', file);
    if (target) form.append('deck_id', target);
    for (const [k, v] of Object.entries(meta)) {
      // Re-imports keep the deck's settings unless something was typed.
      if (target && (k === 'name' || k === 'description') && !v) continue;
      if (target && (k === 'icon' || k === 'color' || k === 'published' || k === 'step')) continue;
      form.append(k, String(v));
    }
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${SERVER_URL}/api/admin/anki/import`);
    xhr.setRequestHeader('x-admin-password', adminHeaders()['x-admin-password']);
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) setUpload(e.loaded / e.total); };
    xhr.onerror = () => { setUpload(null); setError('Upload failed. Check your connection and try again.'); };
    xhr.onload = () => {
      setUpload(null);
      let d = {};
      try { d = JSON.parse(xhr.responseText); } catch { /* not JSON */ }
      if (xhr.status !== 202 || !d.job) { setError(d.error || `Upload failed (${xhr.status}).`); return; }
      setJob(d.job);
      poll(d.job.id);
    };
    setUpload(0);
    xhr.send(form);
  };

  const poll = (id) => {
    clearInterval(pollRef.current);
    pollRef.current = setInterval(async () => {
      try {
        const d = await api(`/api/admin/anki/import/${id}`);
        setJob(d.job);
        if (d.job.status !== 'running') {
          clearInterval(pollRef.current);
          if (d.job.status === 'done') {
            onDone(`✅ ${d.job.message}`);
            setFile(null);
            if (inputRef.current) inputRef.current.value = '';
          }
        }
      } catch (e) {
        clearInterval(pollRef.current);
        setError(e.message);
      }
    }, 1000);
  };

  const running = upload !== null || job?.status === 'running';
  const pct = upload !== null ? upload : job && job.total ? job.done / job.total : null;

  return (
    <section className={`aka-card${disabled ? ' is-disabled' : ''}`}>
      <h3>Import a deck</h3>
      <div
        className={`aka-drop${drag ? ' is-drag' : ''}${file ? ' has-file' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
      >
        <input ref={inputRef} type="file" accept=".apkg,.colpkg" hidden onChange={(e) => pick(e.target.files?.[0])} />
        <span className="aka-drop-icon" aria-hidden="true">{file ? '📦' : '⬆'}</span>
        {file
          ? <span><b>{file.name}</b><small>{(file.size / 1024 / 1024).toFixed(1)} MB · click to choose another</small></span>
          : <span><b>Drop an .apkg here, or click to choose</b><small>In Anki: File → Export → Anki Deck Package, with "Include media" ticked.</small></span>}
      </div>

      <div className="aka-grid">
        <label className="aka-field aka-field--wide">
          <span>Import into</span>
          <select value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="">A new deck</option>
            {decks.map(d => <option key={d.id} value={d.id}>Update “{d.name}” (keeps students’ progress)</option>)}
          </select>
        </label>
        <label className="aka-field">
          <span>Name {!target && <em>(blank = the deck’s own name)</em>}</span>
          <input value={meta.name} placeholder={target ? 'Keep current name' : 'e.g. Step 2 CK — Internal Medicine'} onChange={(e) => setMeta(m => ({ ...m, name: e.target.value }))} />
        </label>
        {!target && (
          <>
            <label className="aka-field">
              <span>Shown in</span>
              <select value={meta.step} onChange={(e) => setMeta(m => ({ ...m, step: e.target.value }))}>
                <option value="step2">Step 2 CK</option>
                <option value="step1">Step 1</option>
                <option value="both">Both</option>
              </select>
            </label>
            <label className="aka-field aka-field--wide">
              <span>Description</span>
              <input value={meta.description} placeholder="One line on what this deck covers" onChange={(e) => setMeta(m => ({ ...m, description: e.target.value }))} />
            </label>
            <label className="aka-field aka-field--sm">
              <span>Icon</span>
              <input value={meta.icon} maxLength={4} onChange={(e) => setMeta(m => ({ ...m, icon: e.target.value }))} />
            </label>
            <label className="aka-field aka-field--sm">
              <span>Colour</span>
              <input type="color" value={meta.color} onChange={(e) => setMeta(m => ({ ...m, color: e.target.value }))} />
            </label>
            <label className="aka-check">
              <input type="checkbox" checked={meta.published} onChange={(e) => setMeta(m => ({ ...m, published: e.target.checked }))} />
              Visible to students straight away
            </label>
          </>
        )}
      </div>

      <div className="aka-actions">
        <button type="button" className="aka-btn aka-btn--primary" disabled={!file || running || disabled} onClick={start}>
          {running ? 'Importing…' : target ? 'Update deck' : 'Import deck'}
        </button>
        {file && !running && <button type="button" className="aka-btn" onClick={() => { setFile(null); setJob(null); if (inputRef.current) inputRef.current.value = ''; }}>Clear</button>}
      </div>

      {(running || job) && (
        <div className={`aka-progress${job?.status === 'error' ? ' is-error' : ''}${job?.status === 'done' ? ' is-done' : ''}`}>
          <div className="aka-progress-head">
            <b>{upload !== null ? 'Uploading the file' : PHASES[job?.phase] || 'Working'}</b>
            {pct !== null && job?.status !== 'done' && <span>{Math.round(pct * 100)}%{upload === null && job?.total ? ` · ${job.done.toLocaleString()} / ${job.total.toLocaleString()}` : ''}</span>}
          </div>
          <div className="aka-bar"><span style={{ width: `${(job?.status === 'done' ? 1 : pct ?? 0) * 100}%` }} className={pct === null && running ? 'is-indeterminate' : ''} /></div>
          {job?.message && <p>{job.message}</p>}
          {job?.status === 'error' && <p className="aka-error">{job.error}</p>}
          {job?.status === 'done' && job.result && (
            <ul className="aka-result">
              <li><b>{job.result.cards.toLocaleString()}</b> cards</li>
              <li><b>{job.result.subdecks}</b> sections</li>
              <li><b>{job.result.media.toLocaleString()}</b> media files</li>
              {job.result.mediaFailed > 0 && <li className="aka-error"><b>{job.result.mediaFailed}</b> media files could not be uploaded (over 15 MB or rejected)</li>}
              {job.result.skipped && (job.result.skipped.empty + job.result.skipped.noTemplate) > 0 && (
                <li><b>{job.result.skipped.empty + job.result.skipped.noTemplate}</b> empty or unrenderable cards skipped</li>
              )}
            </ul>
          )}
        </div>
      )}
      {error && <p className="aka-error">{error}</p>}
    </section>
  );
}

// ── Deck row ───────────────────────────────────────────────────────────────

function DeckRow({ deck, onSaved, onBrowse }) {
  const [form, setForm] = useState(() => pickForm(deck));
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(pickForm(deck));
  useEffect(() => { setForm(pickForm(deck)); }, [deck]);

  const save = async () => {
    setSaving(true);
    try { await api(`/api/admin/anki/decks/${deck.id}`, { method: 'PUT', body: JSON.stringify(form) }); onSaved(`✅ Saved “${form.name}”`); }
    catch (e) { onSaved(`⚠ ${e.message}`); }
    setSaving(false);
  };
  const remove = async () => {
    const typed = window.prompt(`Delete “${deck.name}” and all ${deck.card_count} cards, with every student’s progress on them? Type DELETE to confirm.`);
    if (typed !== 'DELETE') return;
    try { await api(`/api/admin/anki/decks/${deck.id}`, { method: 'DELETE' }); onSaved(`🗑 Deleted “${deck.name}”`); }
    catch (e) { onSaved(`⚠ ${e.message}`); }
  };

  return (
    <div className="aka-deck" style={{ '--deck': form.color }}>
      <div className="aka-deck-top">
        <input className="aka-deck-icon" value={form.icon} maxLength={4} aria-label="Icon" onChange={(e) => setForm(f => ({ ...f, icon: e.target.value }))} />
        <input className="aka-deck-name" value={form.name} aria-label="Name" onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
        <span className={`aka-pill${form.published ? ' is-on' : ''}`}>{form.published ? 'Visible' : 'Hidden'}</span>
      </div>
      <input className="aka-deck-desc" value={form.description} placeholder="Description" aria-label="Description" onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} />
      <div className="aka-deck-meta">
        <span><b>{(deck.card_count || 0).toLocaleString()}</b> cards</span>
        <span><b>{(deck.subdecks || []).length}</b> sections</span>
        <span>Updated {new Date(deck.updated_at).toLocaleDateString()}</span>
      </div>
      <div className="aka-deck-controls">
        <select value={form.step} aria-label="Shown in" onChange={(e) => setForm(f => ({ ...f, step: e.target.value }))}>
          {Object.entries(STEP_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <input type="color" value={form.color} aria-label="Colour" onChange={(e) => setForm(f => ({ ...f, color: e.target.value }))} />
        <label className="aka-check"><input type="checkbox" checked={form.published} onChange={(e) => setForm(f => ({ ...f, published: e.target.checked }))} /> Visible</label>
        <label className="aka-order">Order <input type="number" value={form.sort_order} onChange={(e) => setForm(f => ({ ...f, sort_order: Number(e.target.value) }))} /></label>
        <span className="aka-spacer" />
        <button type="button" className="aka-btn" onClick={onBrowse}>Browse cards</button>
        <button type="button" className="aka-btn aka-btn--primary" disabled={!dirty || saving} onClick={save}>{saving ? 'Saving…' : 'Save'}</button>
        <button type="button" className="aka-btn aka-btn--danger" onClick={remove}>Delete</button>
      </div>
    </div>
  );
}
function pickForm(d) {
  return { name: d.name || '', description: d.description || '', step: d.step || 'step2', icon: d.icon || '🃏', color: d.color || '#7c5cff', published: !!d.published, sort_order: d.sort_order || 0 };
}

// ── Card browser ───────────────────────────────────────────────────────────

function CardBrowser({ deck, onBack }) {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [data, setData] = useState({ cards: [], total: 0, pageSize: 25 });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page) });
      if (search) params.set('q', search);
      setData(await api(`/api/admin/anki/decks/${deck.id}/cards?${params}`));
      setError('');
    } catch (e) { setError(e.message); }
    setLoading(false);
  }, [deck.id, page, search]);
  useEffect(() => { load(); }, [load]);

  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const del = async (c) => {
    if (!window.confirm('Delete this card? Students lose their rating on it.')) return;
    try { await api(`/api/admin/anki/cards/${c.id}`, { method: 'DELETE' }); load(); } catch (e) { setError(e.message); }
  };
  const save = async () => {
    try {
      await api(`/api/admin/anki/cards/${editing.id}`, { method: 'PUT', body: JSON.stringify({ front_html: editing.front_html, back_html: editing.back_html }) });
      setEditing(null);
      load();
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="aka">
      <header className="aka-head">
        <div>
          <button type="button" className="aka-btn" onClick={onBack}>← All decks</button>
          <h2>{deck.icon} {deck.name}</h2>
          <p>{data.total.toLocaleString()} cards{search ? ` matching “${search}”` : ''}</p>
        </div>
      </header>
      <form className="aka-search" onSubmit={(e) => { e.preventDefault(); setPage(1); setSearch(q.trim()); }}>
        <input value={q} placeholder="Search card text…" onChange={(e) => setQ(e.target.value)} />
        <button type="submit" className="aka-btn aka-btn--primary">Search</button>
        {search && <button type="button" className="aka-btn" onClick={() => { setQ(''); setSearch(''); setPage(1); }}>Clear</button>}
      </form>
      {error && <p className="aka-error">{error}</p>}
      {loading ? <p className="aka-muted">Loading…</p> : (
        <div className="aka-cards">
          {data.cards.map(c => (
            <article key={c.id} className="aka-cardrow">
              <div className="aka-cardrow-meta">
                <span>#{c.position + 1}</span>
                {c.subdeck && <span>{c.subdeck.split('::').join(' › ')}</span>}
                <span className="aka-spacer" />
                <button type="button" className="aka-btn aka-btn--sm" onClick={() => setEditing({ ...c })}>Edit</button>
                <button type="button" className="aka-btn aka-btn--sm aka-btn--danger" onClick={() => del(c)}>Delete</button>
              </div>
              <div className="aka-preview">
                <div><small>Front</small><div className="aka-html" dangerouslySetInnerHTML={{ __html: sanitizeCardHtml(c.front_html) }} /></div>
                <div><small>Back</small><div className="aka-html" dangerouslySetInnerHTML={{ __html: sanitizeCardHtml(c.back_html) }} /></div>
              </div>
            </article>
          ))}
        </div>
      )}
      <div className="aka-pager">
        <button type="button" className="aka-btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
        <span>Page {page} of {pages}</span>
        <button type="button" className="aka-btn" disabled={page >= pages} onClick={() => setPage(p => p + 1)}>Next →</button>
      </div>

      {editing && (
        <div className="aka-modal-wrap" onClick={() => setEditing(null)}>
          <div className="aka-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Edit card</h3>
            <label className="aka-field aka-field--wide"><span>Front (HTML)</span>
              <textarea rows={6} value={editing.front_html} onChange={(e) => setEditing(x => ({ ...x, front_html: e.target.value }))} /></label>
            <label className="aka-field aka-field--wide"><span>Back (HTML)</span>
              <textarea rows={10} value={editing.back_html} onChange={(e) => setEditing(x => ({ ...x, back_html: e.target.value }))} /></label>
            <div className="aka-actions">
              <button type="button" className="aka-btn aka-btn--primary" onClick={save}>Save</button>
              <button type="button" className="aka-btn" onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
