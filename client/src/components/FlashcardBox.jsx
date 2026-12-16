import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { authFetch } from '../auth';
import { RATINGS, previewInterval, describeInterval, sanitizeCardHtml } from './anki/ankiCore';
import { useOverlayPrefs, setOverlayPref } from '../overlayPrefs';
import './FlashcardBox.css';

/**
 * Flashcards on the go: a floating 🃏 button on every page (mounted once in
 * main.jsx, next to the Study Tracker). It opens a small box that can be
 * dragged and minimised, with three tabs:
 *   Make   – write a card mid-question; highlight text on the page and drop
 *            it into the front or back with one click.
 *   Review – your due cards, rated with the six usual recall ratings.
 *   Mine   – the cards you made, to fix or delete.
 * Cards live in your personal "My cards" deck (server/anki/routes.js), which
 * also shows on the Anki page. Needs anki-my-cards-migration.sql.
 */

const POS_KEY = 'mv_flashcard_box_pos_v1';
const OPEN_KEY = 'mv_flashcard_box_open_v1';
const MARGIN = 6;
const REVIEW_BATCH = 20;

function loadPos() {
  try {
    const p = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
    return p && Number.isFinite(p.x) && Number.isFinite(p.y) ? p : null;
  } catch { return null; }
}
function savePos(p) {
  try { if (p) localStorage.setItem(POS_KEY, JSON.stringify(p)); else localStorage.removeItem(POS_KEY); } catch { /* private mode */ }
}
function clampPos(p, el) {
  const w = el?.offsetWidth || 60;
  const h = el?.offsetHeight || 60;
  return {
    x: Math.round(Math.min(Math.max(MARGIN, p.x), Math.max(MARGIN, window.innerWidth - w - MARGIN))),
    y: Math.round(Math.min(Math.max(MARGIN, p.y), Math.max(MARGIN, window.innerHeight - h - MARGIN))),
  };
}
/** Card HTML back to the plain text the student typed (for editing). */
function htmlToText(html) {
  if (!html) return '';
  try {
    const doc = new DOMParser().parseFromString(`<div>${html.replace(/<br\s*\/?>/gi, '\n')}</div>`, 'text/html');
    return doc.body.textContent || '';
  } catch { return ''; }
}
async function readJson(res) {
  try { return await res.json(); } catch { return {}; }
}

export default function FlashcardBox() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(() => { try { return localStorage.getItem(OPEN_KEY) === '1'; } catch { return false; } });
  const [mini, setMini] = useState(false);
  const prefs = useOverlayPrefs();
  const [tab, setTab] = useState('make');
  const [pos, setPos] = useState(loadPos);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef(null);
  const drag = useRef(null);

  // Make
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(null);   // { tone, text }
  const [picked, setPicked] = useState('');   // last text highlighted on the page
  const [editing, setEditing] = useState(null); // card id being fixed
  const frontRef = useRef(null);

  // Mine + counts
  const [mine, setMine] = useState({ loading: false, loaded: false, deck: null, recent: [], error: null });
  const flashTimer = useRef(null);

  // Review
  const [rv, setRv] = useState({ loading: false, queue: [], done: 0, flipped: false, error: null, started: false });

  useEffect(() => { try { localStorage.setItem(OPEN_KEY, open ? '1' : '0'); } catch { /* private mode */ } }, [open]);
  // Changing the floating shortcut also collapses an open box without losing a draft.
  const previousCircle = useRef(prefs.cardCircle);
  useEffect(() => {
    if (previousCircle.current === prefs.cardCircle) return;
    previousCircle.current = prefs.cardCircle;
    setOpen(false);
    setMini(false);
  }, [prefs.cardCircle]);

  // Remember what was highlighted on the page (not inside the box), so it
  // can be dropped into a side after the click moves focus to the box.
  useEffect(() => {
    const on = () => {
      const sel = window.getSelection?.();
      if (!sel || sel.isCollapsed) return;
      const node = sel.anchorNode;
      if (node && boxRef.current?.contains(node.nodeType === 1 ? node : node.parentNode)) return;
      const text = sel.toString().replace(/\s+\n/g, '\n').trim();
      if (text) setPicked(text.slice(0, 2000));
    };
    document.addEventListener('selectionchange', on);
    return () => document.removeEventListener('selectionchange', on);
  }, []);

  // Keep it on screen when the window shrinks or the box changes size.
  useEffect(() => {
    if (!pos) return undefined;
    const fit = () => setPos(p => {
      if (!p) return p;
      const c = clampPos(p, boxRef.current);
      return c.x === p.x && c.y === p.y ? p : c;
    });
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [pos === null, open, mini, tab, prefs.cardCircle]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Drag (header when open, the whole button when closed) ──────────────
  const onDragStart = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (open && e.target.closest('button')) return;
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* old browser */ }
    if (open) e.preventDefault();
  };
  const onDragMove = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) return;
    d.moved = true;
    setDragging(true);
    setPos(clampPos({ x: e.clientX - d.dx, y: e.clientY - d.dy }, boxRef.current));
  };
  const onDragEnd = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    setDragging(false);
    if (d.moved) setPos(p => { savePos(p); return p; });
    else if (!open) { setMini(false); setOpen(true); }   // a plain click on the button opens it
  };
  const resetPos = (e) => {
    if (e.target.closest('button')) return;
    setPos(null);
    savePos(null);
  };

  // ── Data ────────────────────────────────────────────────────────────────
  const loadMine = useCallback(async () => {
    setMine(m => ({ ...m, loading: true, error: null }));
    try {
      const res = await authFetch('/api/anki/my-cards');
      const j = await readJson(res);
      if (!res.ok) { setMine({ loading: false, loaded: true, deck: null, recent: [], error: j.error || 'Could not load your cards.' }); return; }
      setMine({ loading: false, loaded: true, deck: j.deck, recent: j.recent || [], error: null });
    } catch {
      setMine(m => ({ ...m, loading: false, loaded: true, error: 'Could not reach the server.' }));
    }
  }, []);

  useEffect(() => { if (open) loadMine(); }, [open, loadMine]);

  const say = (tone, text) => {
    setFlash({ tone, text });
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), 3200);
  };

  const save = async () => {
    if (!front.trim() || saving) return;
    setSaving(true);
    try {
      const res = editing
        ? await authFetch(`/api/anki/my-cards/${editing}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ front, back }) })
        : await authFetch('/api/anki/my-cards', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ front, back, source: pathname }) });
      const j = await readJson(res);
      if (!res.ok || !j.ok) { say('bad', j.error || 'Could not save the card.'); return; }
      say('good', editing ? 'Card updated.' : `Saved. ${j.count} card${j.count === 1 ? '' : 's'} in My cards.`);
      setFront(''); setBack(''); setEditing(null);
      loadMine();
      frontRef.current?.focus();
    } catch {
      say('bad', 'Could not reach the server.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this card? Its review history goes too.')) return;
    try {
      const res = await authFetch(`/api/anki/my-cards/${id}`, { method: 'DELETE' });
      const j = await readJson(res);
      if (!res.ok || !j.ok) { say('bad', j.error || 'Could not delete the card.'); return; }
      if (editing === id) { setEditing(null); setFront(''); setBack(''); }
      setRv(r => ({ ...r, queue: r.queue.filter(c => c.id !== id) }));
      loadMine();
    } catch { say('bad', 'Could not reach the server.'); }
  };

  const startEdit = (c) => {
    setEditing(c.id);
    setFront(htmlToText(c.front_html));
    setBack(htmlToText(c.back_html));
    setTab('make');
    setTimeout(() => frontRef.current?.focus(), 0);
  };

  const loadReview = useCallback(async (deckId) => {
    if (!deckId) { setRv({ loading: false, queue: [], done: 0, flipped: false, error: null, started: true }); return; }
    setRv(r => ({ ...r, loading: true, error: null }));
    try {
      const res = await authFetch(`/api/anki/decks/${deckId}/session?pile=due&limit=${REVIEW_BATCH}`);
      const j = await readJson(res);
      let cards = res.ok ? j.cards || [] : [];
      if (res.ok && !cards.length) {
        // Nothing due: the new cards you have not seen yet.
        const r2 = await authFetch(`/api/anki/decks/${deckId}/session?pile=new&limit=${REVIEW_BATCH}`);
        const j2 = await readJson(r2);
        if (r2.ok) cards = j2.cards || [];
      }
      if (!res.ok) { setRv({ loading: false, queue: [], done: 0, flipped: false, error: j.error || 'Could not load cards.', started: true }); return; }
      setRv({ loading: false, queue: cards, done: 0, flipped: false, error: null, started: true });
    } catch {
      setRv(r => ({ ...r, loading: false, error: 'Could not reach the server.', started: true }));
    }
  }, []);

  useEffect(() => {
    if (open && tab === 'review' && !rv.started && mine.loaded && !mine.loading) loadReview(mine.deck?.id);
  }, [open, tab, rv.started, mine.loaded, mine.loading, mine.deck?.id, loadReview]);

  const rate = async (key) => {
    const card = rv.queue[0];
    if (!card) return;
    const missed = key === 'knowledge_gap' || key === 'careless_miss';
    // Move on at once; a missed card comes back at the end of this batch.
    setRv(r => {
      const rest = r.queue.slice(1);
      const again = missed && !card.requeued ? [{ ...card, requeued: true }] : [];
      return { ...r, queue: [...rest, ...again], done: r.done + 1, flipped: false };
    });
    try {
      const res = await authFetch(`/api/anki/cards/${card.id}/rate`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rating: key }) });
      const j = await readJson(res);
      if (!res.ok || j.ok === false) say('bad', 'That rating did not save.');
    } catch { say('bad', 'That rating did not save.'); }
  };

  // Typing here must never reach the game underneath (number keys pick
  // answers in many modes). React's stopPropagation also stops the native
  // event before it reaches document/window listeners.
  const isolateKeys = (e) => e.stopPropagation();
  const onBoxKeyDown = (e) => {
    e.stopPropagation();
    if (tab === 'make' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); save(); return; }
    if (tab === 'review' && rv.queue.length && !/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) {
      if (!rv.flipped && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); setRv(r => ({ ...r, flipped: true })); }
      else if (rv.flipped && /^[1-6]$/.test(e.key)) { e.preventDefault(); rate(RATINGS[Number(e.key) - 1].key); }
    }
  };

  if (pathname.startsWith('/admin')) return null;

  const style = pos ? { left: pos.x, top: pos.y } : undefined;
  const count = mine.deck?.card_count || 0;
  const due = mine.deck?.stats?.due || 0;

  // Closed: a small 🃏 circle you can drag around, if turned on (menu circle
  // or the ◯ button below); otherwise nothing.
  if (!open) {
    if (!prefs.cardCircle) return null;
    return (
      <button ref={boxRef} type="button" className={`fcb-fab${pos ? ' is-placed' : ''}${dragging ? ' is-dragging' : ''}`} style={style}
        onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}
        onDoubleClick={() => { setPos(null); savePos(null); }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMini(false); setOpen(true); } }}
        aria-label="Open flashcards" title="Flashcards · drag to move · turn the circle off in the menu">
        <span aria-hidden="true">🃏</span>
      </button>
    );
  }

  const card = rv.queue[0];
  const missingSetup = /migration/i.test(mine.error || '');

  return (
    <aside ref={boxRef} className={`fcb${mini ? ' is-mini' : ''}${pos ? ' is-placed' : ''}${dragging ? ' is-dragging' : ''}`} style={style}
      aria-label="Flashcards" onKeyDown={onBoxKeyDown} onKeyUp={isolateKeys} onKeyPress={isolateKeys}>
      <div className="fcb-head" onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}
        onDoubleClick={resetPos} title="Drag to move · double-click to put it back">
        <span className="fcb-title">🃏 Flashcards</span>
        <span className="fcb-btns">
          <button type="button" onClick={() => setMini(v => !v)} aria-label={mini ? 'Expand' : 'Minimise'} title={mini ? 'Expand' : 'Minimise'}>{mini ? '▢' : '–'}</button>
          <button type="button" onClick={() => { setOverlayPref('cardCircle', true); setOpen(false); }}
            aria-label="Shrink to a circle" title="Shrink to a small circle you can move">◯</button>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close flashcards" title="Close">✕</button>
        </span>
      </div>

      {mini ? (
        <p className="fcb-mini">{count} card{count === 1 ? '' : 's'} · {due} due</p>
      ) : (
        <>
          <div className="fcb-tabs" role="tablist">
            {[['make', editing ? 'Edit' : 'Make'], ['review', `Review${due ? ` · ${due}` : ''}`], ['mine', `Mine${count ? ` · ${count}` : ''}`]].map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'is-on' : ''}
                onClick={() => { setTab(id); if (id === 'review' && !rv.queue.length) setRv(r => ({ ...r, started: false })); }}>{label}</button>
            ))}
          </div>

          {missingSetup && <p className="fcb-note is-bad">Flashcards are not set up on the server yet. {mine.error}</p>}

          {tab === 'make' && (
            <div className="fcb-make">
              <label className="fcb-label">
                <span>Front</span>
                {picked && <button type="button" className="fcb-pick" onClick={() => setFront(f => (f.trim() ? `${f}\n${picked}` : picked))} title={picked}>+ highlighted text</button>}
              </label>
              <textarea ref={frontRef} value={front} onChange={e => setFront(e.target.value)} rows={3} maxLength={4000}
                placeholder="Question, buzzword or cloze… (highlight text on the page to drop it in)" />
              <label className="fcb-label">
                <span>Back</span>
                {picked && <button type="button" className="fcb-pick" onClick={() => setBack(b => (b.trim() ? `${b}\n${picked}` : picked))} title={picked}>+ highlighted text</button>}
              </label>
              <textarea value={back} onChange={e => setBack(e.target.value)} rows={3} maxLength={4000} placeholder="Answer" />
              <div className="fcb-row">
                {editing && <button type="button" className="fcb-ghost" onClick={() => { setEditing(null); setFront(''); setBack(''); }}>Cancel</button>}
                <button type="button" className="fcb-go" disabled={!front.trim() || saving} onClick={save}>
                  {saving ? 'Saving…' : editing ? 'Update card' : 'Save card'}
                </button>
              </div>
              <p className="fcb-hint">Ctrl+Enter saves. Cards go to <b>My cards</b> on the Anki page too.</p>
            </div>
          )}

          {tab === 'review' && (
            <div className="fcb-review">
              {rv.loading || !rv.started ? <p className="fcb-note">Loading…</p>
                : rv.error ? <p className="fcb-note is-bad">{rv.error}</p>
                : !mine.deck ? <p className={`fcb-note${mine.error ? ' is-bad' : ''}`}>{mine.error || 'No cards yet. Make one in the Make tab.'}</p>
                : !card ? (
                  <div className="fcb-note">
                    {rv.done ? `Done: ${rv.done} card${rv.done === 1 ? '' : 's'} reviewed.` : 'Nothing due right now.'}
                    <button type="button" className="fcb-ghost" onClick={() => { setRv(r => ({ ...r, started: false })); loadMine(); }}>Check again</button>
                  </div>
                ) : (
                  <>
                    <p className="fcb-count">{rv.done} done · {rv.queue.length} left{card.state ? '' : ' · new'}</p>
                    <div className="fcb-card" tabIndex={0}>
                      <div className="fcb-side" dangerouslySetInnerHTML={{ __html: sanitizeCardHtml(card.front_html) }} />
                      {rv.flipped && (
                        <>
                          <hr />
                          <div className="fcb-side is-back" dangerouslySetInnerHTML={{ __html: sanitizeCardHtml(card.back_html) || '<em>(no back)</em>' }} />
                        </>
                      )}
                    </div>
                    {!rv.flipped ? (
                      <button type="button" className="fcb-go fcb-wide" onClick={() => setRv(r => ({ ...r, flipped: true }))}>Show answer</button>
                    ) : (
                      <div className="fcb-rates">
                        {RATINGS.map((r, i) => (
                          <button key={r.key} type="button" className={`fcb-rate is-${r.tone}`} onClick={() => rate(r.key)}
                            title={`${r.label} (${i + 1})`}>
                            <span aria-hidden="true">{r.icon}</span>
                            <b>{r.short}</b>
                            <small>{describeInterval(previewInterval(card.state, r.key))}</small>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
            </div>
          )}

          {tab === 'mine' && (
            <div className="fcb-mine">
              {mine.loading && !mine.recent.length ? <p className="fcb-note">Loading…</p>
                : !mine.recent.length ? <p className="fcb-note">No cards yet.</p>
                : (
                  <ul>
                    {mine.recent.map(c => (
                      <li key={c.id}>
                        <span className="fcb-mine-q">{htmlToText(c.front_html)}</span>
                        <span className="fcb-mine-acts">
                          <button type="button" onClick={() => startEdit(c)} aria-label="Edit card" title="Edit">✎</button>
                          <button type="button" onClick={() => remove(c.id)} aria-label="Delete card" title="Delete">🗑</button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              {count > mine.recent.length && <p className="fcb-hint">Showing your newest {mine.recent.length}. All {count} are on the <a href="/anki">Anki page</a>.</p>}
            </div>
          )}

          {flash && <p className={`fcb-flash is-${flash.tone}`} role="status">{flash.text}</p>}
        </>
      )}
    </aside>
  );
}
