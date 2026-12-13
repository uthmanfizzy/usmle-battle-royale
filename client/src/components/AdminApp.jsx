import QuestionNotes from './QuestionNotes';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import './AdminApp.css';
import PlayPageAdmin from './admin/PlayPageAdmin';
import { ONLINE_MODES } from '../onlineModes';
import AnKingAdmin from './admin/AnKingAdmin';
import AnkiDecksAdmin from './admin/AnkiDecksAdmin';
import MedJinxAdmin from './admin/MedJinxAdmin';
import ScanMasterAdmin from './admin/ScanMasterAdmin';
import QuestionBankPackImport from './admin/QuestionBankPackImport';
import AmbossQbankImport from './admin/AmbossQbankImport';
import QuestionPicturePackImport from './admin/QuestionPicturePackImport';
import MurmurAudioAdmin from './admin/MurmurAudioAdmin';
import PsychosisImagesAdmin from './admin/PsychosisImagesAdmin';
import JourneyMode from './JourneyMode';
import QuestionParser from './QuestionParser';
import { parseRichText } from '../utils/parseRichText';
import { parseShortUrl, thumbnailUrl as shortThumbnailUrl, PLATFORM_LABELS, PLATFORM_ICONS } from '../utils/shortEmbeds';
import { JOURNEY_SUBJECTS, JOURNEY_SECTIONS } from '../journeySubjects';
import { normalizeExplanationImages, MAX_EXPLANATION_IMAGES } from '../utils/explanationImages';
import { QUESTION_BANK_MODES, subjectOwner } from '../questionBankModes';

import { SERVER_URL as API } from '../serverUrl';
const AUTH_KEY = 'usmle_admin_session';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

// Answer options are now shuffled per game (anti-memorization), so explanations
// that reference a fixed letter ("Option B", "answer is C", "(A)") will mismatch
// the shuffled order. This detects such references so the editor can flag them.
const LETTER_REF_RE = /\b(?:option|answer\s+is|choice|letter)\s+[A-H]\b|\([A-H]\)/i;
function hasLetterReference(text) {
  return typeof text === 'string' && LETTER_REF_RE.test(text);
}
// Small non-blocking inline warning (does not prevent saving).
function LetterRefWarning({ text }) {
  if (!hasLetterReference(text)) return null;
  return (
    <div style={{
      marginTop: '6px', padding: '6px 10px', borderRadius: '6px',
      background: 'rgba(245,197,24,0.12)', border: '1px solid rgba(245,197,24,0.4)',
      color: '#f5c518', fontSize: '12px', lineHeight: 1.4,
    }}>
      ⚠ This text references an answer letter (e.g. “Option B”). Answers are now
      shuffled per game — reference the answer by content instead so it stays correct.
    </div>
  );
}

const GAME_MODES = [
  { id: 'battle_royale',  label: 'Battle Royale',  icon: '⚔️', color: '#e74c3c' },
  { id: 'speed_race',     label: 'Speed Race',     icon: '⚡', color: '#3498db' },
  { id: 'trivia_pursuit', label: 'Trivia Pursuit', icon: '🎯', color: '#9b59b6' },
  { id: 'scan_master',    label: 'Scan Master',    icon: '🔬', color: '#00b894' },
  { id: 'tower',          label: 'The Tower',      icon: '🏰', color: '#f5c518' },
  { id: 'buzz_fun',       label: 'Buzz Fun',       icon: '⚡', color: '#e67e22' },
  // Optional: the Medathon already draws on the Battle Royale pool, so this
  // tag is only needed to put a question in the marathon and nowhere else.
  { id: 'medathon',       label: 'Medathon',       icon: '🏁', color: '#d6a13f' },
  // /medworld serves ONLY questions carrying this tag — see
  // MEDWORLD_MODE below and the game_modes filter on GET /api/questions/unseen.
  { id: 'medworld', label: 'Medworld', icon: '🌍', color: '#3f7fd6' },
  { id: 'saudi_mle',        label: 'Saudi MLE',        icon: '🇸🇦', color: '#16895a' },
  { id: 'mehlman_rapid_fire', label: 'Mehlman Rapid Fire', icon: '⚡', color: '#e2aa20' },
  // Rapid Fire's Step 2 CK pool. The plain tag above is Step 1.
  { id: 'mehlman_rapid_fire_step2', label: 'Mehlman Rapid Fire · Step 2 CK', icon: '⚡', color: '#c98a10' },
  // The duel pool is built from questions carrying this tag (startPvpDuel in
  // server/index.js). It was missing here, so there was no way to put a
  // question into PvP Arenas at all.
  { id: 'pvp_duel',       label: 'PvP Arenas',     icon: '🤺', color: '#9b59b6' },
  { id: 'oet',            label: 'OET',            icon: '🇬🇧', color: '#d6488e' },
  { id: 'clinical',       label: 'Clinical',       icon: '🩺', color: '#c9d6e2' },
  { id: 'amboss_200_concepts', label: 'Amboss 200 Concepts', icon: '🧭', color: '#84cc16' },
  { id: 'medrx',          label: 'MedRx',          icon: '℞', color: '#f97316' },
];

// The game_modes tag and its matching special folder id are the SAME string;
// keeping one constant makes the folder/tag pairing impossible to desync.
const MEDWORLD_MODE = 'medworld';
const ORE_LDS_MODE = 'ore_lds';
const SAUDI_MLE_MODE = 'saudi_mle';
const OET_MODE = 'oet';
const CLINICAL_MODE = 'clinical';
const AMBOSS_200_MODE = 'amboss_200_concepts';
const MEDRX_MODE = 'medrx';
const MEHLMAN_MODE = 'mehlman_rapid_fire';
// A bank split into steps lists every step's questions in its tab, and an
// import into the tab keeps a question's own step tag rather than adding the
// bank's (which would put a Step 2 CK question into Step 1 as well).
const BANK_TAG_FAMILY = { mehlman_rapid_fire: ['mehlman_rapid_fire', 'mehlman_rapid_fire_step2'] };
const inBankScope = (q, tag) => (q.game_modes || []).some(t => (BANK_TAG_FAMILY[tag] || [tag]).includes(t));
// Folders that scope by game_modes TAG rather than by subject/category.
// Anything true of one is true of the other, so they are listed once here
// instead of being special-cased separately at each site below.
const QUESTION_BANK_FOLDERS = [MEDWORLD_MODE, SAUDI_MLE_MODE, MEHLMAN_MODE, OET_MODE];

const TOWER_ZONE_LABELS = [
  'Zone 1 — Biochemistry',
  'Zone 2 — Microbiology',
  'Zone 3 — Pharmacology',
  'Zone 4 — Neurology',
  'Zone 5 — Cardiology',
  'Zone 6 — Biostatistics',
  'Zone 7 — Gastroenterology',
  'Zone 8 — Pulmonology',
  'Zone 9 — Reproductive',
  'Zone 10 — All Subjects',
];

function getTowerZone(floor) {
  const n = parseInt(floor);
  if (!n || n < 1 || n > 100) return '';
  return TOWER_ZONE_LABELS[Math.ceil(n / 10) - 1] || '';
}

const FOLDERS = [
  { id: 'all',              label: 'All Questions',                icon: '🏥', prefix: null,  special: false },
  { id: '__images__',       label: 'Image Questions',              icon: '🖼️', prefix: null,  special: true  },
  { id: '__needs_update__', label: 'Needs an update',              icon: '✏️', prefix: null,  special: true  },
  { id: 'buzz_fun',         label: 'Buzz Fun',                     icon: '⚡', prefix: 'BF',  special: true  },
  { id: 'scan_master',      label: 'Scan Master',                  icon: '🔬', prefix: 'SM',  special: true  },
  { id: 'medworld', label: 'Medworld',             icon: '🌍', prefix: null,  special: true  },
  { id: 'saudi_mle',        label: 'Saudi MLE',                    icon: '🇸🇦', prefix: null,  special: true  },
  { id: 'mehlman_rapid_fire', label: 'Mehlman Rapid Fire',         icon: '⚡', prefix: null,  special: true  },
  { id: 'oet',              label: 'OET',                          icon: '🇬🇧', prefix: null,  special: true  },
  { id: 'clinical',         label: 'Clinical',                     icon: '🩺', prefix: null,  special: true  },
  { id: 'amboss_200_concepts', label: 'Amboss 200 Concepts',       icon: '🧭', prefix: null,  special: true  },
  { id: 'medrx',            label: 'MedRx',                        icon: '℞', prefix: null,  special: true  },
  { id: 'medathon',         label: 'Medathon',                     icon: '🏁', prefix: null,  special: true  },
  { id: 'cardiology',       label: 'Cardiology',                   icon: '❤️',  prefix: 'CA',  special: false },
  { id: 'neurology',        label: 'Neurology',                    icon: '🧠', prefix: 'NE',  special: false },
  { id: 'pharmacology',     label: 'Pharmacology',                 icon: '💊', prefix: 'PH',  special: false },
  { id: 'microbiology',     label: 'Microbiology',                 icon: '🦠', prefix: 'MI',  special: false },
  { id: 'biochemistry',     label: 'Biochemistry',                 icon: '⚗️', prefix: 'BC',  special: false },
  { id: 'biostatistics',    label: 'Biostatistics',                icon: '📊', prefix: 'BS',  special: false },
  // A subject that belongs to one bank only (see ownSubjects in
  // questionBankModes.js): listed inside that bank's section and in the full
  // Question Manager, never in another bank's.
  { id: 'hy_mixed_review',  label: 'HY Mixed Reviews',             icon: '⚡', prefix: 'HX',  special: false, onlyIn: 'mehlman_rapid_fire' },
  { id: 'hy_obgyn',         label: 'HY Obgyn',                     icon: '🤰', prefix: 'HO',  special: false, onlyIn: 'mehlman_rapid_fire' },
  { id: 'hy_genetics',      label: 'HY Genetics',                  icon: '🧬', prefix: 'HG',  special: false, onlyIn: 'mehlman_rapid_fire' },
  // Coming soon
  { id: '__cs_sep__',       label: '',                             icon: '',   prefix: null,  special: true,  separator: true },
  { id: 'pulmonology',      label: 'Pulmonology',                  icon: '🫁', prefix: 'PL',  special: false, comingSoon: true },
  { id: 'nephrology',       label: 'Nephrology',                   icon: '💧', prefix: 'NP',  special: false, comingSoon: true },
  { id: 'gastroenterology', label: 'Gastroenterology',             icon: '🫃', prefix: 'GI',  special: false, comingSoon: true },
  { id: 'endocrinology',    label: 'Endocrinology',                icon: '🦋', prefix: 'EN',  special: false, comingSoon: true },
  { id: 'haematology',      label: 'Haematology',                  icon: '🩸', prefix: 'HM',  special: false, comingSoon: true },
  { id: 'haematology_oncology', label: 'Haematology & Oncology',   icon: '🩸', prefix: 'HO',  special: false, comingSoon: true },
  { id: 'immunology',       label: 'Immunology',                   icon: '🛡️', prefix: 'IM',  special: false, comingSoon: true },
  { id: 'musculoskeletal',  label: 'Musculoskeletal',              icon: '🦴', prefix: 'MS',  special: false, comingSoon: true },
  { id: 'dermatology',      label: 'Dermatology',                  icon: '🩹', prefix: 'DR',  special: false, comingSoon: true },
  { id: 'reproductive',     label: 'Reproductive & Obstetrics',    icon: '👶', prefix: 'OB',  special: false, comingSoon: true },
  { id: 'psychiatry',       label: 'Psychiatry & Behav. Science',  icon: '🧠', prefix: 'PS',  special: false, comingSoon: true },
  { id: 'ophthalmology',    label: 'Ophthalmology',                icon: '👁️', prefix: 'OP',  special: false, comingSoon: true },
  { id: 'ent',              label: 'ENT',                          icon: '👂', prefix: 'ET',  special: false, comingSoon: true },
  { id: 'genetics',         label: 'Genetics & Embryology',        icon: '🧬', prefix: 'GC',  special: false, comingSoon: true },
  { id: 'anatomy',          label: 'Anatomy',                      icon: '🫀', prefix: 'AN',  special: false, comingSoon: true },
];

const SUBJECTS = FOLDERS.filter(f => !f.special && f.id !== 'all').map(f => f.id);
// The same list with display names, for matching a written system name to a
// subject id on import.
const SUBJECT_OPTIONS = FOLDERS.filter(f => !f.special && f.id !== 'all').map(f => ({ id: f.id, label: f.label }));

const DEFAULT_TOWER_ZONES = [
  { name: 'The Basement',       desc: 'Deep beneath the hospital, the foundations of biochemistry echo through stone walls. Master the basics or be buried here forever.' },
  { name: 'The Laboratory',     desc: 'Culture plates and microscopes everywhere. Invisible enemies lurk in every petri dish. Identify them or be consumed.' },
  { name: 'The Ward',           desc: 'Medication carts line the hallways. Every drug interaction, every mechanism — your patients depend on your knowledge.' },
  { name: 'The Clinic',         desc: 'Neurological exams await. Reflex hammers and MRI films are scattered across darkened examination rooms.' },
  { name: 'The Cardio Unit',    desc: 'ECG tracings paper the walls. The rhythms of the heart are your language here. One misread and the case collapses.' },
  { name: 'The Research Floor', desc: 'Whiteboards covered in p-values and confidence intervals. The numbers tell the truth — if you know how to read them.' },
  { name: 'The GI Tract',            desc: 'The gut is more complex than it appears. Motility disorders, inflammatory conditions, and neoplasms hide behind everyday symptoms.' },
  { name: 'The Lungs',               desc: 'Breath by breath, the pulmonary floor tests your knowledge of obstruction, restriction, infection and beyond. Every wheeze has a reason.' },
  { name: 'The Reproductive System', desc: 'Obstetrics and reproductive medicine collide at the upper floors. From conception to complications — nothing here is straightforward.' },
  { name: 'The Summit',         desc: 'The final ten floors. Boss encounters on every level. Only legends reach the top.' },
];

/**
 * Delete many questions, preferring the single-round-trip bulk route.
 *
 * DEPLOY SKEW: the client (Vercel) and the API (Railway) ship separately, so a
 * new UI regularly reaches users minutes before the endpoint it calls exists.
 * A missing route answers with Express's HTML 404, which blows up as
 * "Unexpected token '<' ... is not valid JSON" and the delete silently fails.
 * So: try bulk, and on a 404 fall back to the per-row DELETE that every server
 * version has. Same outcome either way, just N requests instead of one.
 */
async function bulkDeleteQuestions(base, ids) {
  const res = await apiCall(`${base}/bulk-delete`, {
    method: 'POST', body: JSON.stringify({ ids }),
  });
  if (res.ok) return;
  if (res.status !== 404) {
    // A real failure — parse defensively, the body may not be JSON.
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Failed to delete questions');
  }
  for (const id of ids) {
    const r = await apiCall(`${base}/${id}`, { method: 'DELETE' });
    if (!r.ok) {
      const d = await r.json().catch(() => ({}));
      throw new Error(d.error || 'Failed to delete questions');
    }
  }
}

/**
 * Permissions — owner-only. Two halves:
 *   • Moderators: hand out (or take back) the flag that lets an account author
 *     official highlights and pull bad questions mid-game.
 *   • Review queue: everything moderators have pulled. Restore puts it back in
 *     circulation; nothing is ever hard-deleted from here, so a mis-tap during
 *     a game is always recoverable.
 */
function PermissionsPanel() {
  const [q, setQ] = useState('');
  const [users, setUsers] = useState([]);
  const [uErr, setUErr] = useState('');
  const [searching, setSearching] = useState(false);
  const [retired, setRetired] = useState([]);
  const [busy, setBusy] = useState(null);   // id currently being written

  async function searchUsers(term) {
    setSearching(true); setUErr('');
    try {
      const r = await apiCall(`/admin/users?q=${encodeURIComponent(term)}`);
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      setUsers(d.users || []);
    } catch (err) {
      setUsers([]);
      setUErr(`${err.message} — if this mentions "is_admin", the migration has not been run yet.`);
    } finally { setSearching(false); }
  }

  async function loadRetired() {
    try {
      const r = await apiCall('/admin/retired-questions');
      const d = await r.json().catch(() => ({}));
      setRetired(d.questions || []);
    } catch { setRetired([]); }
  }

  useEffect(() => { searchUsers(''); loadRetired(); }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  async function setAdmin(user, value) {
    setBusy(user.id);
    try {
      const r = await apiCall(`/admin/users/${user.id}/admin`, {
        method: 'PUT', body: JSON.stringify({ is_admin: value }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      setUsers(us => us.map(u => (u.id === user.id ? { ...u, is_admin: d.is_admin } : u)));
    } catch (err) { alert(`Could not update permissions: ${err.message}`); }
    finally { setBusy(null); }
  }

  async function restore(row) {
    if (!window.confirm(`Put "${(row.question || '').slice(0, 80)}…" back into circulation?`)) return;
    setBusy(row.id);
    try {
      // Three source tables (main bank, Journey levels, Journey bosses) share
      // this one queue — the source tag says which one to write back to.
      const r = await apiCall(`/admin/retired-questions/${row.id}/restore?source=${row.source || 'main'}`, { method: 'POST' });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      setRetired(rs => rs.filter(x => x.id !== row.id));
    } catch (err) { alert(`Could not restore: ${err.message}`); }
    finally { setBusy(null); }
  }

  const SOURCE_LABELS = { main: 'Main bank', journey: 'First Aid Journey', boss: 'Journey boss' };
  function sourceLine(r) {
    if (r.source === 'boss') return `${SOURCE_LABELS.boss} · ${r.subject || '?'}/${r.boss_key || '?'}`;
    if (r.source === 'journey') return SOURCE_LABELS.journey;
    return `${SOURCE_LABELS.main} · ${r.category || 'Uncategorised'}`;
  }

  return (
    <div className="ap-ann-panel">
      <h2 className="ap-ann-title">🛡️ Permissions</h2>
      <p className="perm-hint">
        A moderator can do two things: author <strong>official highlights</strong>, and
        pull a question out of circulation mid-game. Everything else stays owner-only.
      </p>

      <div className="perm-search">
        <input
          className="perm-input"
          placeholder="Search users by username…"
          value={q}
          onChange={e => setQ(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') searchUsers(q); }}
        />
        <button className="perm-btn" onClick={() => searchUsers(q)} disabled={searching}>
          {searching ? 'Searching…' : 'Search'}
        </button>
      </div>
      {uErr && <div className="ap-error">{uErr}</div>}

      <div className="perm-list">
        {users.length === 0 && !uErr && <div className="perm-hint">No users found.</div>}
        {users.map(u => (
          <div key={u.id} className={`perm-row ${u.is_admin ? 'is-mod' : ''}`}>
            <div className="perm-who">
              <span className="perm-name">{u.username}</span>
              {u.email && <span className="perm-email">{u.email}</span>}
            </div>
            {u.is_admin && <span className="perm-badge">MODERATOR</span>}
            <button
              className={`perm-btn ${u.is_admin ? 'danger' : ''}`}
              disabled={busy === u.id}
              onClick={() => setAdmin(u, !u.is_admin)}
            >
              {busy === u.id ? '…' : u.is_admin ? 'Revoke' : 'Make moderator'}
            </button>
          </div>
        ))}
      </div>

      <h3 className="ap-ann-title" style={{ marginTop: 28 }}>
        🚫 Pulled questions {retired.length > 0 && <span className="perm-count">{retired.length}</span>}
      </h3>
      <p className="perm-hint">
        Flagged by a moderator during play — from the main bank, First Aid Journey, or a
        Journey boss. These are not being served anywhere. Restore puts one straight back;
        to remove one for good, delete it from the matching admin tab.
      </p>
      {retired.length === 0 ? (
        <div className="perm-hint">Nothing has been pulled.</div>
      ) : (
        <div className="perm-list">
          {retired.map(r => (
            <div key={r.id} className="perm-row perm-retired">
              <div className="perm-who">
                <span className="perm-name">{(r.question || '').slice(0, 140)}</span>
                <span className="perm-email">
                  {sourceLine(r)} · pulled by {r.retired_by_name}
                  {r.retired_at ? ` on ${new Date(r.retired_at).toLocaleDateString()}` : ''}
                  {r.retired_reason ? ` — "${r.retired_reason}"` : ''}
                </span>
              </div>
              <button className="perm-btn" disabled={busy === r.id} onClick={() => restore(r)}>
                {busy === r.id ? '…' : 'Restore'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * HY Flashcards admin — author or paste-import front/back cards. Three
 * levels: Subject -> Chapter -> Topic -> cards, mirroring First Aid Journey's
 * own chapter/level shape (just with a Topic holding many flashcards instead
 * of a level holding questions directly). General (no chapter, no topic)
 * sits ALONGSIDE chapters as a subject-wide catch-all, not nested inside one.
 */
function HYFlashcardsAdmin({ subjects }) {
  const [subject, setSubject] = useState(subjects?.[0]?.id || '');
  const [chapters, setChapters] = useState([]);      // this subject's chapters

  // Expanding a chapter is pure NAVIGATION — it reveals what's inside without
  // selecting anything. What opens the card editor below is `active`:
  //   'general'                       — the subject-wide catch-all
  //   { chapterId, topicId: <uuid> }  — one topic
  //   { chapterId, topicId: null }    — the chapter's OWN cards, no topic
  const [expandedChapters, setExpandedChapters] = useState(() => new Set());
  const [topicsByChapter, setTopicsByChapter] = useState({}); // chapterId -> topics[] (lazy, loaded on first expand)
  const [active, setActive] = useState(null);
  const [needsMigration, setNeedsMigration] = useState(false);

  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [newChapterName, setNewChapterName] = useState('');
  const [addingChapter, setAddingChapter] = useState(false);
  // Each expanded chapter can be mid-typing a new topic name at once, so this
  // is keyed by chapter id rather than being one shared field.
  const [newTopicNames, setNewTopicNames] = useState({});
  const [addingTopicFor, setAddingTopicFor] = useState(null); // chapterId currently submitting

  const [form, setForm] = useState({ front: '', back: '', explanation: '' });
  const [editing, setEditing] = useState(null);       // card being edited, or null = add mode
  const [saving, setSaving] = useState(false);

  const [pasteText, setPasteText] = useState('');
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState(null);

  const [qSel, setQSel] = useState(new Set());
  // Card deletes go through this modal; chapter/topic deletes use a plain
  // window.confirm (handleDeleteChapter/handleDeleteTopic) — they're single
  // low-stakes actions (nothing is actually destroyed, cards just fall back
  // to General) that don't warrant a second, heavier confirm surface.
  const [deleteItem, setDeleteItem] = useState(null); // { kind: 'card'|'bulk', row?, ids? }

  // Subjects can arrive after this component mounts (shared state fetched by
  // the parent) — adopt the first one once they show up if nothing is picked.
  useEffect(() => {
    if (!subject && subjects?.length) setSubject(subjects[0].id);
  }, [subjects, subject]);

  const loadChapters = useCallback(() => {
    if (!subject) return;
    apiCall(`/admin/hy-flashcard-chapters?subject=${encodeURIComponent(subject)}`)
      .then(r => r.json())
      .then(d => setChapters(d.chapters || []))
      .catch(() => setChapters([]));
  }, [subject]);

  useEffect(() => {
    if (!subject) return;
    setExpandedChapters(new Set());
    setTopicsByChapter({});
    setActive(null);
    setQSel(new Set());
    loadChapters();
  }, [subject, loadChapters]);

  function loadTopicsFor(chapterId) {
    apiCall(`/admin/hy-flashcard-topics?chapter_id=${encodeURIComponent(chapterId)}`)
      .then(r => r.json())
      .then(d => setTopicsByChapter(prev => ({ ...prev, [chapterId]: d.topics || [] })))
      .catch(() => setTopicsByChapter(prev => ({ ...prev, [chapterId]: [] })));
  }

  function toggleChapter(chapterId) {
    setExpandedChapters(prev => {
      const next = new Set(prev);
      if (next.has(chapterId)) {
        next.delete(chapterId);
      } else {
        next.add(chapterId);
        if (!topicsByChapter[chapterId]) loadTopicsFor(chapterId);
      }
      return next;
    });
  }

  async function handleAddChapter(e) {
    e.preventDefault();
    if (!newChapterName.trim()) return;
    setAddingChapter(true); setError('');
    try {
      const res = await apiCall('/admin/hy-flashcard-chapters', { method: 'POST', body: JSON.stringify({ subject, name: newChapterName.trim() }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not create chapter');
      setChapters(cs => [...cs, data].sort((a, b) => a.name.localeCompare(b.name)));
      // Open it immediately — an empty chapter with no way to see its (empty)
      // topic list would look like nothing happened.
      setTopicsByChapter(prev => ({ ...prev, [data.id]: [] }));
      setExpandedChapters(prev => new Set(prev).add(data.id));
      setNewChapterName('');
    } catch (err) { setError(err.message); }
    finally { setAddingChapter(false); }
  }

  async function handleDeleteChapter(ch) {
    if (!window.confirm(`Delete chapter "${ch.name}"? Its topics go with it — their cards move back to General, they are not deleted.`)) return;
    try {
      const res = await apiCall(`/admin/hy-flashcard-chapters/${ch.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Could not delete chapter');
      setChapters(cs => cs.filter(x => x.id !== ch.id));
      setExpandedChapters(prev => { const n = new Set(prev); n.delete(ch.id); return n; });
      setTopicsByChapter(prev => { const n = { ...prev }; delete n[ch.id]; return n; });
      if (active && active !== 'general' && active.chapterId === ch.id) setActive(null);
    } catch (err) { setError(err.message); }
  }

  async function handleAddTopic(chapterId) {
    const name = (newTopicNames[chapterId] || '').trim();
    if (!name) return;
    setAddingTopicFor(chapterId); setError('');
    try {
      const res = await apiCall('/admin/hy-flashcard-topics', { method: 'POST', body: JSON.stringify({ chapter_id: chapterId, name }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not create topic');
      // Prepend, matching the server's newest-first order — no refetch needed
      // to see a just-added topic land exactly where it now belongs: the top.
      setTopicsByChapter(prev => ({ ...prev, [chapterId]: [data, ...(prev[chapterId] || [])] }));
      setNewTopicNames(prev => ({ ...prev, [chapterId]: '' }));
      setActive({ chapterId, topicId: data.id }); // jump straight into what was just made
    } catch (err) { setError(err.message); }
    finally { setAddingTopicFor(null); }
  }

  async function handleDeleteTopic(chapterId, t) {
    if (!window.confirm(`Delete topic "${t.name}"? Its cards move back to General — they are not deleted.`)) return;
    try {
      const res = await apiCall(`/admin/hy-flashcard-topics/${t.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Could not delete topic');
      setTopicsByChapter(prev => ({ ...prev, [chapterId]: (prev[chapterId] || []).filter(x => x.id !== t.id) }));
      if (active && active !== 'general' && active.topicId === t.id) setActive(null);
    } catch (err) { setError(err.message); }
  }

  // Cards only ever show for a RESOLVED bucket someone actually clicked:
  // General, a topic, or a chapter's own cards. Merely expanding a chapter
  // shows nothing below.
  const bucketReady = active !== null;
  const activeTopicId = active && active !== 'general' ? active.topicId : null;
  // Only sent when there is no topic — a card in a topic gets its chapter from
  // the topic, so the two are never combined (see the server's GET).
  const activeChapterId = active && active !== 'general' && !active.topicId ? active.chapterId : null;

  const loadCards = useCallback(() => {
    if (!subject || !bucketReady) return;
    setLoading(true); setError('');
    const params = new URLSearchParams({ subject });
    if (activeTopicId) params.set('topic_id', activeTopicId);
    else if (activeChapterId) params.set('chapter_id', activeChapterId);
    apiCall(`/admin/hy-flashcards?${params.toString()}`)
      .then(r => r.json())
      .then(d => {
        setCards(d.cards || []);
        setNeedsMigration(!!d.needs_migration);
        setQSel(new Set());   // a selection belongs to the bucket it was made in
      })
      .catch(() => setError('Failed to load cards.'))
      .finally(() => setLoading(false));
  }, [subject, activeTopicId, activeChapterId, bucketReady]);

  useEffect(() => { loadCards(); }, [loadCards]);

  function resetForm() { setForm({ front: '', back: '', explanation: '' }); setEditing(null); }
  function startEdit(c) { setEditing(c); setForm({ front: c.front, back: c.back, explanation: c.explanation || '' }); }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.front.trim() || !form.back.trim()) return;
    setSaving(true); setError('');
    try {
      const res = editing
        ? await apiCall(`/admin/hy-flashcards/${editing.id}`, { method: 'PUT', body: JSON.stringify(form) })
        : await apiCall('/admin/hy-flashcards', { method: 'POST', body: JSON.stringify({ subject, topic_id: activeTopicId, chapter_id: activeChapterId, ...form }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setCards(cs => editing ? cs.map(c => (c.id === data.id ? data : c)) : [...cs, data]);
      resetForm();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  function toggleSel(id) {
    setQSel(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  // Everything in the bucket on screen — which is what "all" means here, since
  // the list is already narrowed to one chapter/topic (or General).
  const selectedHere = cards.reduce((n, c) => (qSel.has(c.id) ? n + 1 : n), 0);
  const allHere = cards.length > 0 && selectedHere === cards.length;
  function toggleSelectAll() {
    setQSel(() => (allHere ? new Set() : new Set(cards.map(c => c.id))));
  }

  async function handleDelete() {
    if (!deleteItem) return;
    try {
      if (deleteItem.kind === 'card') {
        const res = await apiCall(`/admin/hy-flashcards/${deleteItem.row.id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Delete failed');
        setCards(cs => cs.filter(c => c.id !== deleteItem.row.id));
      } else {
        const res = await apiCall('/admin/hy-flashcards/bulk-delete', { method: 'POST', body: JSON.stringify({ ids: deleteItem.ids }) });
        if (!res.ok) throw new Error('Delete failed');
        const gone = new Set(deleteItem.ids);
        setCards(cs => cs.filter(c => !gone.has(c.id)));
        setQSel(new Set());
      }
    } catch (err) { setError(err.message); }
    setDeleteItem(null);
  }

  // Paste format: one card per line, split on tab or pipe — a tab matches
  // Anki's own plain-text export verbatim (paste straight from an Anki deck),
  // pipe covers a hand-typed "Front | Back" list. A THIRD field is an optional
  // explanation: "Front | Back | Explanation". Lines that don't split into at
  // least two non-empty halves are silently dropped; the preview count is
  // what actually shows in the box below, so nothing is a surprise before
  // Import is clicked.
  const parsedPreview = pasteText.split('\n').map(line => {
    const m = line.split(/\t|\s\|\s|\|/);
    if (m.length < 2) return null;
    const front = m[0].trim();
    const back = m[1].trim();
    // Anything past the second field is the explanation — rejoined in case it
    // contains a pipe of its own.
    const explanation = m.slice(2).join('|').trim() || undefined;
    return front && back ? { front, back, explanation } : null;
  }).filter(Boolean);

  async function handleImport() {
    if (parsedPreview.length === 0) return;
    setImporting(true); setImportResult(null); setError('');
    try {
      const res = await apiCall('/admin/hy-flashcards/bulk-import', {
        method: 'POST',
        body: JSON.stringify({ subject, topic_id: activeTopicId, chapter_id: activeChapterId, cards: parsedPreview }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed');
      setImportResult(data);
      setPasteText('');
      loadCards();
    } catch (err) { setError(err.message); }
    finally { setImporting(false); }
  }

  const chapterName = (id) => chapters.find(c => c.id === id)?.name || 'Chapter';
  const bucketLabel = active === null
    ? ''
    : active === 'general'
      ? 'General'
      : active.topicId
        ? `${chapterName(active.chapterId)} → ${(topicsByChapter[active.chapterId] || []).find(t => t.id === active.topicId)?.name || 'Topic'}`
        : `${chapterName(active.chapterId)} → (chapter cards)`;

  return (
    <div className="ap-ann-panel">
      <div className="ap-ann-toolbar">
        <h2 className="ap-ann-title">🎴 HY Flashcards</h2>
      </div>
      <p className="perm-hint">
        High-yield front/back cards, separate from AnKing. Chapters and topics belong ONLY
        to HY Flashcards — they are not shared with Training Grounds or any other game mode.
        Click a chapter to reveal its topics, then click a topic to see its cards. Cards can
        also go straight into a chapter (&ldquo;Chapter cards&rdquo;) when they don&apos;t warrant a topic
        of their own, or into General for the whole subject.
      </p>

      {needsMigration && (
        <div className="ap-error">
          Cards can&apos;t be stored directly in a chapter yet — the <code>hy_flashcards.chapter_id</code> migration
          in <code>server/schema.sql</code> hasn&apos;t been run in Supabase. Topics and General still work as normal.
        </div>
      )}

      <div className="hyf-pickers">
        <select className="perm-input" value={subject} onChange={e => setSubject(e.target.value)}>
          {(subjects || []).map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
        </select>
      </div>

      <form className="hyf-newtopic" onSubmit={handleAddChapter}>
        <input
          className="perm-input"
          placeholder="New chapter name (e.g. Cardiovascular System)"
          value={newChapterName}
          onChange={e => setNewChapterName(e.target.value)}
        />
        <button type="submit" className="ap-btn-sec" disabled={addingChapter || !newChapterName.trim()}>
          {addingChapter ? 'Adding…' : '+ New Chapter'}
        </button>
      </form>

      {error && <div className="ap-error">{error}</div>}

      {/* The click-through tree: General (a fixed row, sibling to chapters) +
          one row per chapter, each expanding in place to its own topic list. */}
      <div className="hyf-tree">
        <button
          type="button"
          className={`hyf-tree-row hyf-tree-row--general${active === 'general' ? ' is-active' : ''}`}
          onClick={() => setActive('general')}
        >
          <span className="hyf-tree-icon" aria-hidden="true">📄</span>
          <span className="hyf-tree-name">General</span>
        </button>

        {chapters.map(ch => {
          const isExpanded = expandedChapters.has(ch.id);
          const chTopics = topicsByChapter[ch.id] || [];
          return (
            <div key={ch.id} className="hyf-chapter-node">
              <div className="hyf-tree-row-wrap">
                <button type="button" className="hyf-tree-row" onClick={() => toggleChapter(ch.id)}>
                  <span className="hyf-tree-caret" aria-hidden="true">{isExpanded ? '▾' : '▸'}</span>
                  <span className="hyf-tree-icon" aria-hidden="true">📂</span>
                  <span className="hyf-tree-name">{ch.name}</span>
                </button>
                <button className="ap-topic-del-btn" title="Delete chapter" onClick={() => handleDeleteChapter(ch)}>🗑️</button>
              </div>

              {isExpanded && (
                <div className="hyf-tree-children">
                  {/* The chapter's own cards — for material that belongs to the
                      chapter but doesn't warrant inventing a topic to hold it.
                      Sits above the topic list, as its broadest bucket. */}
                  <div className="hyf-tree-row-wrap">
                    <button
                      type="button"
                      className={`hyf-tree-row hyf-tree-row--topic${active !== 'general' && active?.chapterId === ch.id && !active?.topicId ? ' is-active' : ''}`}
                      onClick={() => setActive({ chapterId: ch.id, topicId: null })}
                    >
                      <span className="hyf-tree-icon" aria-hidden="true">📄</span>
                      <span className="hyf-tree-name">Chapter cards (no topic)</span>
                    </button>
                  </div>
                  {chTopics.map(t => (
                    <div key={t.id} className="hyf-tree-row-wrap">
                      <button
                        type="button"
                        className={`hyf-tree-row hyf-tree-row--topic${active !== 'general' && active?.topicId === t.id ? ' is-active' : ''}`}
                        onClick={() => setActive({ chapterId: ch.id, topicId: t.id })}
                      >
                        <span className="hyf-tree-icon" aria-hidden="true">📁</span>
                        <span className="hyf-tree-name">{t.name}</span>
                      </button>
                      <button className="ap-topic-del-btn" title="Delete topic" onClick={() => handleDeleteTopic(ch.id, t)}>🗑️</button>
                    </div>
                  ))}
                  {chTopics.length === 0 && <p className="perm-hint hyf-tree-empty">No topics yet — cards can go straight in the chapter above.</p>}
                  <form
                    className="hyf-newtopic hyf-newtopic--nested"
                    onSubmit={e => { e.preventDefault(); handleAddTopic(ch.id); }}
                  >
                    <input
                      className="perm-input"
                      placeholder="New topic name (e.g. Valvular Disease)"
                      value={newTopicNames[ch.id] || ''}
                      onChange={e => setNewTopicNames(prev => ({ ...prev, [ch.id]: e.target.value }))}
                    />
                    <button type="submit" className="ap-btn-sec" disabled={addingTopicFor === ch.id || !(newTopicNames[ch.id] || '').trim()}>
                      {addingTopicFor === ch.id ? 'Adding…' : '+ New Topic'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          );
        })}
        {chapters.length === 0 && <p className="perm-hint">No chapters yet — add one above, or use General.</p>}
      </div>

      {!bucketReady && (
        <p className="perm-hint">Click General, or a topic inside a chapter, to see its cards.</p>
      )}

      {bucketReady && (
        <>
          <form className="hyf-form" onSubmit={handleSave}>
            <textarea
              className="hyf-textarea"
              placeholder="Front (question / term)"
              value={form.front}
              onChange={e => setForm(f => ({ ...f, front: e.target.value }))}
            />
            <textarea
              className="hyf-textarea"
              placeholder="Back (answer / definition)"
              value={form.back}
              onChange={e => setForm(f => ({ ...f, back: e.target.value }))}
            />
            <textarea
              className="hyf-textarea"
              placeholder="Explanation (optional) — a brief why, shown under the answer"
              value={form.explanation}
              onChange={e => setForm(f => ({ ...f, explanation: e.target.value }))}
            />
            <div className="hyf-form-actions">
              {editing && <button type="button" className="ap-btn-sec" onClick={resetForm}>Cancel Edit</button>}
              <button type="submit" className="ap-btn-pri" disabled={saving || !form.front.trim() || !form.back.trim()}>
                {saving ? 'Saving…' : editing ? 'Save Changes' : `+ Add to ${bucketLabel}`}
              </button>
            </div>
          </form>

          <details className="hyf-import">
            <summary>📋 Bulk import (paste front/back pairs)</summary>
            <p className="perm-hint">
              One card per line — <code>Front[TAB]Back</code> or <code>Front | Back</code>, with an
              optional third field for an explanation: <code>Front | Back | Explanation</code>.
              Pasting straight from an Anki plain-text export works as-is.
            </p>
            <textarea
              className="hyf-textarea hyf-paste"
              placeholder={'Aortic stenosis murmur | Crescendo-decrescendo systolic | Turbulent flow across a narrowed valve\nMitral regurgitation murmur | Holosystolic, radiates to axilla'}
              value={pasteText}
              onChange={e => { setPasteText(e.target.value); setImportResult(null); }}
            />
            <div className="hyf-form-actions">
              <span className="perm-hint" style={{ margin: 0 }}>
                {pasteText.trim() ? `${parsedPreview.length} card${parsedPreview.length === 1 ? '' : 's'} recognised` : ''}
              </span>
              <button
                type="button" className="ap-btn-pri"
                disabled={importing || parsedPreview.length === 0}
                onClick={handleImport}
              >{importing ? 'Importing…' : `Import ${parsedPreview.length || ''} into ${bucketLabel}`}</button>
            </div>
            {importResult && (
              <p className="perm-hint">
                ✅ Imported {importResult.imported}{importResult.skipped > 0 ? `, skipped ${importResult.skipped} unreadable line${importResult.skipped === 1 ? '' : 's'}` : ''}.
              </p>
            )}
          </details>

          <div className="hyf-list-head">
            {cards.length > 0 && (
              <label className="hyf-selectall" title={allHere ? 'Clear the selection' : `Select all ${cards.length} cards here`}>
                <input
                  type="checkbox"
                  className="je-qcheck"
                  checked={allHere}
                  // Some but not all: the box shows a dash rather than
                  // pretending the selection is empty or complete.
                  ref={el => { if (el) el.indeterminate = selectedHere > 0 && !allHere; }}
                  onChange={toggleSelectAll}
                  aria-label="Select all cards"
                />
                <span>All</span>
              </label>
            )}
            <h3 className="ap-ann-title" style={{ fontSize: 15 }}>
              {bucketLabel} <span className="perm-count">{cards.length}</span>
            </h3>
            {qSel.size > 0 && (
              <>
                <span className="je-qbulk-count">{qSel.size} selected</span>
                <button className="ap-topic-del-btn je-qbulk-del" onClick={() => setDeleteItem({ kind: 'bulk', ids: [...qSel] })}>
                  🗑️ Delete {qSel.size}
                </button>
                <button type="button" className="ap-btn-sec je-qbulk-clear" onClick={() => setQSel(new Set())}>Clear</button>
              </>
            )}
          </div>

          {loading ? (
            <div className="ap-loading">Loading…</div>
          ) : cards.length === 0 ? (
            <p className="perm-hint">No cards in {bucketLabel} yet.</p>
          ) : (
            <div className="je-qlist">
              {cards.map(c => (
                <div className={`ap-journey-q-row${qSel.has(c.id) ? ' ap-journey-q-row--sel' : ''}`} key={c.id}>
                  <input type="checkbox" className="je-qcheck" checked={qSel.has(c.id)} onChange={() => toggleSel(c.id)} aria-label="Select card" />
                  <span className="hyf-row-front">{c.front}</span>
                  <span className="hyf-row-arrow" aria-hidden="true">→</span>
                  <span className="hyf-row-back">{c.back}</span>
                  {c.explanation && <span className="hyf-row-expl-badge" title={c.explanation}>📝</span>}
                  <div className="ap-video-row-actions">
                    <button className="ap-topic-edit-btn" onClick={() => startEdit(c)} title="Edit">✏️</button>
                    <button className="ap-topic-del-btn" onClick={() => setDeleteItem({ kind: 'card', row: c })} title="Delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {deleteItem && (
        <div className="ap-backdrop" onClick={() => setDeleteItem(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">🎴</div>
            <h3>
              {deleteItem.kind === 'bulk'
                ? `Delete ${deleteItem.ids.length} card${deleteItem.ids.length === 1 ? '' : 's'}?`
                : 'Delete this card?'}
            </h3>
            <p>
              {deleteItem.kind === 'bulk'
                ? 'The selected cards are removed permanently. This cannot be undone.'
                : `"${deleteItem.row.front.slice(0, 80)}${deleteItem.row.front.length > 80 ? '…' : ''}"`}
            </p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDeleteItem(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDelete}>
                {deleteItem.kind === 'bulk' ? `Delete ${deleteItem.ids.length}` : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function apiCall(path, options = {}) {
  return fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-password': localStorage.getItem(AUTH_KEY) || '',
      ...(options.headers || {}),
    },
  }).then((res) => {
    // A saved password the server no longer accepts (e.g. after the password
    // was changed) used to leave the panel open with every section failing
    // "Unauthorized". Drop the stale session and go back to the login screen.
    if ((res.status === 401 || res.status === 429) && localStorage.getItem(AUTH_KEY)) {
      localStorage.removeItem(AUTH_KEY);
      try { sessionStorage.setItem('admin_login_notice', res.status === 429 ? 'locked' : 'expired'); } catch {}
      window.location.reload();
    }
    return res;
  });
}

// Shared [ID: …]-tagged export — the ONE source of truth for both the folder
// round-trip and the journey level round-trip. Each question is emitted with a
// hidden [ID: id] matcher; the stem's own line breaks (tables / lab values) are
// preserved verbatim so formatting survives the round-trip. Works for both the
// folder question shape (q.choices) and the journey question shape (q.options).
function buildIdTaggedExport(questions) {
  return questions.map(q => {
    const opts = (q.choices || q.options || []).map((opt, idx) => {
      const letter = String.fromCharCode(65 + idx);
      // Strip any existing "A. " / "A) " prefix so we don't double it up.
      const text = String(opt).replace(/^\s*[A-H][.)]\s*/, '').trim();
      return `${letter}. ${text}`;
    });
    const lines = [
      `[ID: ${q.id || ''}]`,
      (q.question || '').trim(),
      ...opts,
      `Correct Answer: ${q.correct || ''}`,
    ];
    if ((q.explanation || '').trim()) lines.push(`Explanation: ${q.explanation.trim()}`);
    if ((q.why_others_wrong || '').trim()) lines.push(`Why others wrong: ${q.why_others_wrong.trim()}`);
    return lines.join('\n');
  }).join('\n\n---\n\n');
}

// ── Login ──────────────────────────────────────────────────────────────────────

function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  // Why we're back on this screen, if an admin request bounced us here.
  const [error, setError] = useState(() => {
    let notice = null;
    try { notice = sessionStorage.getItem('admin_login_notice'); sessionStorage.removeItem('admin_login_notice'); } catch {}
    if (notice === 'locked') return 'Too many wrong passwords from this connection. Wait 15 minutes, then log in again.';
    if (notice === 'expired') return 'Your saved admin password is no longer accepted. Please log in with the current password.';
    return '';
  });
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/admin/stats`, {
        headers: { 'x-admin-password': password },
      });
      if (res.ok) {
        localStorage.setItem(AUTH_KEY, password);
        onLogin();
      } else if (res.status === 429) {
        setError('Too many wrong passwords from this connection. Wait 15 minutes, then try again.');
      } else {
        setError('Incorrect password. Please try again.');
      }
    } catch {
      setError('Could not reach server. Check your connection.');
    }
    setLoading(false);
  }

  return (
    <div className="al-page">
      <div className="al-card">
        <div className="al-logo">⚕️</div>
        <h1 className="al-title">USMLE Admin</h1>
        <p className="al-sub">Enter the admin password to access the control panel</p>
        <form onSubmit={handleSubmit} className="al-form">
          <div className="al-input-wrap">
            <input
              className="al-input"
              type={show ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Admin password"
              autoFocus
            />
            <button type="button" className="al-toggle" onClick={() => setShow(s => !s)}>
              {show ? '🙈' : '👁️'}
            </button>
          </div>
          {error && <div className="al-error">{error}</div>}
          <button className="al-submit" type="submit" disabled={loading || !password}>
            {loading ? 'Verifying…' : 'Login →'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Stats ──────────────────────────────────────────────────────────────────────

function StatsPanel() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiCall('/admin/stats')
      .then(r => r.json())
      .then(setStats)
      .catch(() => setError('Failed to load stats.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="ap-loading">Loading stats…</div>;
  if (error) return <div className="ap-error">{error}</div>;

  const categories = Object.entries(stats.questionsByCategory).sort((a, b) => b[1] - a[1]);

  return (
    <div className="ap-stats">
      <div className="ap-hero-cards">
        <div className="ap-hero-card">
          <div className="ap-hero-val">{stats.totalQuestions}</div>
          <div className="ap-hero-lbl">Total Questions</div>
        </div>
        <div className="ap-hero-card">
          <div className="ap-hero-val">{stats.totalGamesPlayed}</div>
          <div className="ap-hero-lbl">Games Played</div>
        </div>
        <div className="ap-hero-card">
          <div className="ap-hero-val">{stats.totalPlayersRegistered}</div>
          <div className="ap-hero-lbl">Players Registered</div>
        </div>
      </div>
      <h3 className="ap-section-title">Questions by Category</h3>
      <div className="ap-cat-grid">
        {categories.map(([cat, count]) => {
          const folder = FOLDERS.find(f => f.id === cat);
          return (
            <div key={cat} className="ap-cat-card">
              <div className="ap-cat-icon">{folder?.icon || '📁'}</div>
              <div className="ap-cat-count">{count}</div>
              <div className={`ap-cat-name ap-subj-${cat}`}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </div>
              <div className="ap-cat-bar-wrap">
                <div className="ap-cat-bar" style={{ width: `${Math.round((count / stats.totalQuestions) * 100)}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Question Form Modal ────────────────────────────────────────────────────────

function QuestionModal({ question, defaultSubject = 'cardiology', onSave, onClose, topics = [], defaultTopicId = '', defaultDifficulty = 'easy', extraGameModes = null }) {
  const isEdit = !!question;
  // A SPECIAL folder id is not a subject. Passing one straight through pre-fills
  // the form with a value the subject dropdown does not offer, and (before the
  // save-time guard) would store it verbatim as `category` — an orphaned row no
  // view can find. Resolve every special folder to a real subject, not just the
  // two that were handled before.
  const SPECIAL_NOT_A_SUBJECT = ['all', '__images__', '__needs_update__', 'buzz_fun', 'scan_master', ...QUESTION_BANK_FOLDERS];
  const defaultSubjectResolved = SPECIAL_NOT_A_SUBJECT.includes(defaultSubject) ? 'cardiology' : defaultSubject;

  // Adding from a mode's own surface pre-ticks that mode's tag — either its
  // folder in Question Manager (defaultSubject) or its dedicated tab
  // (extraGameModes, where the folder is a subject and carries no such hint).
  // Buzz Fun does neither, which is exactly how a question gets added to that
  // folder and is then invisible to the mode: the admin forgets the checkbox and
  // nothing says so. Still just a default — it unticks like any other mode.
  const BASE_MODES = ['battle_royale', 'speed_race', 'trivia_pursuit'];
  const impliedModes = [
    ...(QUESTION_BANK_FOLDERS.includes(defaultSubject) ? [defaultSubject] : []),
    ...(extraGameModes || []),
  ];
  const defaultGameModes = [...new Set([...BASE_MODES, ...impliedModes])];

  const [form, setForm] = useState(() => question ? {
    subject:      question.subject,
    difficulty:   question.difficulty || 'easy',
    question:     question.question,
    optionA:      question.options[0] || '',
    optionB:      question.options[1] || '',
    optionC:      question.options[2] || '',
    optionD:      question.options[3] || '',
    optionE:      question.options[4] || '',
    optionF:      question.options[5] || '',
    optionG:      question.options[6] || '',
    optionH:      question.options[7] || '',
    correct:      question.correct,
    explanation:  question.explanation,
    why_others_wrong: question.why_others_wrong || '',
    image_url:    question.image_url || '',
    explanation_images: normalizeExplanationImages(question),
    questionType: question.image_url ? 'image' : 'text',
    game_modes:   question.game_modes || ['battle_royale', 'speed_race', 'trivia_pursuit'],
    tower_floor:  question.tower_floor || '',
    buzz_type:    question.buzz_type || 'BUZZWORD',
    topic_id:     question.topic_id || '',
  } : {
    subject:      defaultSubjectResolved,
    difficulty:   defaultDifficulty,
    question:     '',
    optionA:      '',
    optionB:      '',
    optionC:      '',
    optionD:      '',
    optionE:      '',
    optionF:      '',
    optionG:      '',
    optionH:      '',
    correct:      'A',
    explanation:  '',
    why_others_wrong: '',
    image_url:    '',
    explanation_images: [],
    questionType: 'text',
    game_modes:   defaultGameModes,
    tower_floor:  '',
    buzz_type:    'BUZZWORD',
    topic_id:     defaultTopicId,
  });

  const [saving,       setSaving]       = useState(false);
  const [error,        setError]        = useState('');
  const [uploading,    setUploading]    = useState(false);
  const [uploadError,  setUploadError]  = useState('');

  function set(key, val) { setForm(f => ({ ...f, [key]: val })); }

  // Generalized: uploads to the shared question-image bucket and writes the URL
  // into `field` (defaults to image_url so existing call sites are unchanged).
  async function handleImageFile(e, field = 'image_url', setBusy = setUploading, setErr = setUploadError) {
    const file = e.target.files[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setErr('Only JPG, PNG, and WEBP images are allowed.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErr('Image must be under 5MB.');
      return;
    }
    setErr('');
    setBusy(true);
    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload  = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res  = await apiCall('/admin/upload-image', {
        method: 'POST',
        body:   JSON.stringify({ base64, filename: file.name, mimeType: file.type }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      set(field, data.url);
    } catch (err) {
      setErr(err.message);
    }
    setBusy(false);
    e.target.value = '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // Defensive twin of QuestionParser's SUBJECT_GUARD. The dropdown below only
    // offers real subject ids today, so this cannot fire — but a question saved
    // with anything else lands on a category no view filters by (the server
    // stores `subject` verbatim as `category`), and would be silently invisible
    // rather than rejected. Cheap insurance if the options ever change.
    if (!SUBJECTS.includes(form.subject)) {
      setError(`"${form.subject}" is not a real subject — pick one from the list, or the question will be invisible everywhere.`);
      return;
    }
    setSaving(true);
    setError('');
    const payload = {
      subject:     form.subject,
      difficulty:  form.difficulty,
      question:    form.question.trim(),
      options:     [
        form.optionA.trim(),
        form.optionB.trim(),
        form.optionC.trim(),
        form.optionD.trim(),
        form.optionE.trim(),
        form.optionF.trim(),
        form.optionG.trim(),
        form.optionH.trim()
      ].filter(opt => opt !== ''),
      correct:     form.correct,
      explanation: form.explanation.trim(),
      why_others_wrong: form.why_others_wrong ? form.why_others_wrong.trim() : null,
      image_url:   form.questionType === 'image' ? form.image_url : '',
      explanation_images: form.explanation_images || [],
      game_modes:  form.game_modes,
      tower_floor: form.game_modes.includes('tower') && form.tower_floor !== '' ? parseInt(form.tower_floor) : null,
      buzz_type:   form.game_modes.includes('buzz_fun') ? form.buzz_type : undefined,
      topic_id:    form.topic_id || null,
    };
    try {
      const res = isEdit
        ? await apiCall(`/admin/questions/${question.id}`, { method: 'PUT', body: JSON.stringify(payload) })
        : await apiCall('/admin/questions', { method: 'POST', body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      onSave(data);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  const folderForSubject = FOLDERS.find(f => f.id === form.subject);
  const nextIdPreview    = isEdit ? question.id : `${folderForSubject?.prefix || '??'}-###`;

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-modal">
        <div className="ap-modal-head">
          <h2>{isEdit ? `Edit Question · ${question.id}` : `New Question · ${nextIdPreview}`}</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="ap-qform">
          {isEdit && <QuestionNotes id={question.id} />}

          {/* Question Type Toggle */}
          <div className="ap-field">
            <label>Question Type</label>
            <div className="ap-type-toggle">
              <button
                type="button"
                className={`ap-type-btn ${form.questionType === 'text' ? 'active' : ''}`}
                onClick={() => setForm(f => ({ ...f, questionType: 'text', game_modes: f.game_modes.filter(m => m !== 'scan_master').length > 0 ? f.game_modes.filter(m => m !== 'scan_master') : ['battle_royale', 'speed_race', 'trivia_pursuit'] }))}
              >
                📝 Text Question
              </button>
              <button
                type="button"
                className={`ap-type-btn ${form.questionType === 'image' ? 'active' : ''}`}
                onClick={() => setForm(f => ({ ...f, questionType: 'image' }))}
              >
                🖼️ Image Question
              </button>
            </div>
          </div>

          <div className="ap-row-3">
            <div className="ap-field">
              <label>Subject</label>
              <select value={form.subject} onChange={e => set('subject', e.target.value)}>
                <optgroup label="Active Subjects">
                  {SUBJECTS.filter(s => !FOLDERS.find(f => f.id === s)?.comingSoon).map(s => {
                    const f = FOLDERS.find(fl => fl.id === s);
                    return <option key={s} value={s}>{f?.icon} {f?.label || s}</option>;
                  })}
                </optgroup>
                <optgroup label="Coming Soon">
                  {SUBJECTS.filter(s => FOLDERS.find(f => f.id === s)?.comingSoon).map(s => {
                    const f = FOLDERS.find(fl => fl.id === s);
                    return <option key={s} value={s}>{f?.icon} {f?.label || s} (Coming Soon)</option>;
                  })}
                </optgroup>
              </select>
            </div>
            <div className="ap-field">
              <label>Difficulty</label>
              <select value={form.difficulty} onChange={e => set('difficulty', e.target.value)}>
                <option value="easy">Easy</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div className="ap-field">
              <label>Correct Answer</label>
              <select value={form.correct} onChange={e => set('correct', e.target.value)}>
                {LETTERS.map((l, idx) => {
                  const hasValue = form[`option${l}`] && form[`option${l}`].trim() !== '';
                  const isRequired = idx < 4;
                  if (!hasValue && !isRequired) return null;
                  const optionText = form[`option${l}`] ? form[`option${l}`].substring(0, 40) : '';
                  const displayText = optionText ? `${l} — ${optionText}${form[`option${l}`].length > 40 ? '...' : ''}` : l;
                  return <option key={l} value={l}>{displayText}</option>;
                }).filter(Boolean)}
              </select>
            </div>
          </div>

          {topics.length > 0 && (
            <div className="ap-field">
              <label>Topic <span className="ap-field-opt">(optional)</span></label>
              <select value={form.topic_id} onChange={e => set('topic_id', e.target.value)}>
                <option value="">— Unassigned —</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          )}

          {/* Image upload section */}
          {form.questionType === 'image' && (
            <div className="ap-field ap-image-field">
              <label>Medical Image</label>
              {form.image_url ? (
                <div className="ap-image-preview-wrap">
                  <img src={form.image_url} alt="Preview" className="ap-image-preview" />
                  <div className="ap-image-preview-actions">
                    <label className="ap-btn-sec ap-file-label">
                      🔄 Replace Image
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageFile} style={{ display: 'none' }} />
                    </label>
                    <button type="button" className="ap-btn-danger ap-btn-sm" onClick={() => set('image_url', '')}>Remove</button>
                  </div>
                </div>
              ) : (
                <label className={`ap-image-upload-zone ${uploading ? 'uploading' : ''}`}>
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageFile} style={{ display: 'none' }} disabled={uploading} />
                  {uploading ? (
                    <><div className="ap-upload-spinner" /><span>Uploading…</span></>
                  ) : (
                    <><span className="ap-upload-icon">📤</span><span>Click to upload image</span><span className="ap-upload-hint">JPG, PNG, WEBP · max 5MB</span></>
                  )}
                </label>
              )}
              {uploadError && <div className="ap-error ap-upload-error">{uploadError}</div>}
              {form.questionType === 'image' && !form.image_url && !uploading && (
                <div className="ap-image-url-alt">
                  <label style={{ marginBottom: 4 }}>Or paste image URL directly:</label>
                  <input
                    type="url"
                    value={form.image_url}
                    onChange={e => set('image_url', e.target.value)}
                    placeholder="https://…"
                    className="ap-input-plain"
                  />
                </div>
              )}
            </div>
          )}

          <div className="ap-field">
            <label>Question Text</label>
            <textarea
              value={form.question}
              onChange={e => set('question', e.target.value)}
              rows={4}
              placeholder="Enter the full question / clinical vignette…"
              required
            />
          </div>

          <div className="ap-options-grid">
            {LETTERS.map((l, idx) => {
              const isRequired = idx < 4;
              const hasValue = form[`option${l}`] && form[`option${l}`].trim() !== '';
              const showField = isRequired || hasValue || (idx > 0 && form[`option${LETTERS[idx - 1]}`] && form[`option${LETTERS[idx - 1]}`].trim() !== '');

              if (!showField) return null;

              return (
                <div key={l} className="ap-field">
                  <label>
                    <span className={`ap-letter ${l === form.correct ? 'ap-letter-correct' : 'ap-letter-plain'}`}>{l}</span>
                    {' '}Answer {l}
                    {!isRequired && ' '}
                    {!isRequired && <span style={{color:'rgba(255,255,255,0.3)', fontSize:'11px'}}>(optional)</span>}
                  </label>
                  <input
                    type="text"
                    value={form[`option${l}`]}
                    onChange={e => set(`option${l}`, e.target.value)}
                    placeholder={`Answer choice ${l}`}
                    required={isRequired}
                  />
                </div>
              );
            })}
          </div>

          <div className="ap-field">
            <label>Explanation</label>
            <textarea
              value={form.explanation}
              onChange={e => set('explanation', e.target.value)}
              rows={3}
              placeholder="Explain why the correct answer is correct…"
              required
            />
            <div className="rich-text-guide">
              <p>Formatting: <code>**bold**</code> | <code>*italic*</code> | <code>__underline__</code> | <code>[red]text[/red]</code> | <code>[blue]text[/blue]</code> | <code>[green]text[/green]</code> | <code>[gold]text[/gold]</code> | <code>[orange]text[/orange]</code> | <code>[purple]text[/purple]</code></p>
            </div>
            {form.explanation && (
              <div className="explanation-preview">
                <p className="explanation-preview-label">Preview:</p>
                <div className="explanation-rich explanation-preview-box">
                  {parseRichText(form.explanation)}
                </div>
              </div>
            )}
          </div>

          {/* Explanation pictures (independent of question type) — shown at
              reveal time, as many as the explanation needs. */}
          <ExplanationImagesField
            value={form.explanation_images}
            onChange={list => set('explanation_images', list)}
          />

          <div className="ap-field">
            <label>Why Are Other Options Wrong? <span style={{color:'rgba(255,255,255,0.3)', fontSize:'11px'}}>(optional)</span></label>
            <textarea
              className="ap-textarea"
              rows={4}
              placeholder="Explain why each incorrect option is wrong..."
              value={form.why_others_wrong || ''}
              onChange={e => set('why_others_wrong', e.target.value)}
            />
            {form.why_others_wrong && (
              <div className="explanation-preview">
                <p className="explanation-preview-label">Preview:</p>
                <div className="explanation-rich explanation-preview-box">
                  {parseRichText(form.why_others_wrong)}
                </div>
              </div>
            )}
            <div className="rich-text-guide">
              <p>Supports: <code>**bold**</code> | <code>*italic*</code> | <code>[red]text[/red]</code> | <code>[green]text[/green]</code> | <code>[gold]text[/gold]</code></p>
            </div>
          </div>

          <div className="ap-field">
            <label>Game Modes <span style={{ color: 'var(--red)', marginLeft: 2 }}>*</span></label>
            <div className="ap-gm-grid">
              {GAME_MODES.map(gm => {
                const isChecked = form.game_modes.includes(gm.id);
                return (
                  <label
                    key={gm.id}
                    className={`ap-gm-item${isChecked ? ' checked' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={e => {
                        const modes = e.target.checked
                          ? [...form.game_modes, gm.id]
                          : form.game_modes.filter(m => m !== gm.id);
                        if (modes.length > 0) set('game_modes', modes);
                      }}
                    />
                    <span className="ap-gm-icon">{gm.icon}</span>
                    <span className="ap-gm-label">{gm.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {form.game_modes.includes('buzz_fun') && (
            <div className="ap-field">
              <label>Buzz Type <span style={{ color: 'var(--red)', marginLeft: 2 }}>*</span></label>
              <select value={form.buzz_type} onChange={e => set('buzz_type', e.target.value)}>
                <option value="BUZZWORD">BUZZWORD — single pathognomonic term</option>
                <option value="TRIAD">TRIAD — classic 3-symptom triad</option>
                <option value="ASSOCIATION">ASSOCIATION — HY clinical association</option>
                <option value="SIDE_EFFECT">SIDE EFFECT — drug side effect</option>
              </select>
            </div>
          )}

          {form.game_modes.includes('tower') && (
            <div className="ap-field ap-tower-floor-field">
              <label>Tower Floor <span style={{ color: 'var(--red)', marginLeft: 2 }}>*</span></label>
              <div className="ap-tower-floor-row">
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={form.tower_floor}
                  onChange={e => set('tower_floor', e.target.value)}
                  placeholder="1 – 100"
                  className="ap-input-plain ap-tower-floor-input"
                />
                {form.tower_floor !== '' && (
                  <span className="ap-tower-zone-tag">
                    📍 {getTowerZone(form.tower_floor)}
                  </span>
                )}
              </div>
              <div className="ap-srow-desc" style={{ marginTop: 4 }}>
                Assign this question to a specific tower floor (1–100). Zone auto-fills based on the floor number.
              </div>
            </div>
          )}

          {error && <div className="ap-error">{error}</div>}

          <div className="ap-modal-foot">
            <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="ap-btn-pri" disabled={saving || uploading}>
              {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Delete Confirm ─────────────────────────────────────────────────────────────

function DeleteConfirm({ questionId, onConfirm, onCancel }) {
  return (
    <div className="ap-backdrop" onClick={onCancel}>
      <div className="ap-confirm" onClick={e => e.stopPropagation()}>
        <div className="ap-confirm-icon">🗑️</div>
        <h3>Delete {questionId}?</h3>
        <p>This action cannot be undone.</p>
        <div className="ap-modal-foot">
          <button className="ap-btn-sec" onClick={onCancel}>Cancel</button>
          <button className="ap-btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

// ── Topic Modal ────────────────────────────────────────────────────────────────

function TopicModal({ topic, onSave, onClose, error }) {
  const isEdit = !!topic;
  const [name,   setName]   = useState(topic?.name || '');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    await onSave(name.trim());
    setSaving(false);
  }

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-confirm ap-topic-modal">
        <div className="ap-modal-head">
          <h2>{isEdit ? '✏️ Rename Topic' : '📁 Create New Topic'}</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="ap-qform">
          <div className="ap-field">
            <label>Topic Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Heart Failure, Arrhythmias…"
              maxLength={100}
              autoFocus
            />
          </div>
          {error && <div className="ap-error">{error}</div>}
          <div className="ap-modal-foot">
            <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="ap-btn-pri" disabled={saving || !name.trim()}>
              {saving ? 'Saving…' : isEdit ? 'Rename' : 'Create Topic'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Group Modal ────────────────────────────────────────────────────────────────

function GroupModal({ group, parentName, promote, onSave, onClose, error }) {
  const isEdit = !!group;
  const isSub  = !isEdit && !!parentName; // creating a sub-folder under parentName
  const [name,   setName]   = useState(group?.name || '');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    await onSave(name.trim());
    setSaving(false);
  }

  const heading = isEdit ? '✏️ Rename Group' : isSub ? '📂 New Sub-folder' : '🗂️ Create New Group';

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-confirm ap-topic-modal">
        <div className="ap-modal-head">
          <h2>{heading}</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="ap-qform">
          {isSub && (
            <p className="ap-modal-sub">
              Inside <strong>{parentName}</strong>
              {promote && <span className="ap-modal-note"> — “{parentName}” becomes a folder; its existing topic &amp; questions stay inside it.</span>}
            </p>
          )}
          <div className="ap-field">
            <label>{isSub ? 'Sub-folder Name' : 'Group Name'}</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Cardiology, Renal & Endocrine…"
              maxLength={100}
              autoFocus
            />
          </div>
          {error && <div className="ap-error">{error}</div>}
          <div className="ap-modal-foot">
            <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="ap-btn-pri" disabled={saving || !name.trim()}>
              {saving ? 'Saving…' : isEdit ? 'Rename' : isSub ? 'Create Sub-folder' : 'Create Group'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Bulk Import Modal ──────────────────────────────────────────────────────────

function BulkImportModal({ activeFolder, selectedTopic, selectedDifficulty, onImport, onClose, scopeTag = null, scopeLabel = '' }) {
  const curFolder   = FOLDERS.find(f => f.id === activeFolder);
  const isCatLevel  = curFolder && !curFolder.special && !curFolder.separator && activeFolder !== 'all';
  const isInTopic   = selectedTopic && selectedTopic !== 'unassigned';

  const [file,        setFile]        = useState(null);
  const [fileErr,     setFileErr]     = useState('');
  const [parsedCount, setParsedCount] = useState(null);
  const [parsedData,  setParsedData]  = useState(null);
  const [dragging,    setDragging]    = useState(false);
  const [importing,   setImporting]   = useState(false);

  const dropRef   = useRef(null);
  const inputRef  = useRef(null);

  async function processFile(f) {
    setFileErr('');
    setParsedCount(null);
    setParsedData(null);
    if (!f) { setFile(null); return; }
    if (!f.name.toLowerCase().endsWith('.json') && f.type !== 'application/json') {
      setFileErr('Please upload a JSON file only');
      return;
    }
    setFile(f);
    try {
      const text   = await f.text();
      const parsed = JSON.parse(text);
      const arr    = Array.isArray(parsed) ? parsed : parsed.questions;
      if (!Array.isArray(arr)) throw new Error('JSON must be an array or { questions: [...] }');
      setParsedCount(arr.length);
      setParsedData(arr);
    } catch (err) {
      setFileErr(err.message);
      setFile(null);
    }
  }

  function handleDragOver(e)  { e.preventDefault(); setDragging(true); }
  function handleDragLeave(e) { if (!dropRef.current?.contains(e.relatedTarget)) setDragging(false); }
  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) processFile(f);
  }
  function handleFileInput(e) {
    processFile(e.target.files[0] || null);
    e.target.value = '';
  }
  function clearFile() {
    setFile(null); setParsedCount(null); setParsedData(null); setFileErr('');
  }

  async function handleImport() {
    if (!parsedData) return;
    setImporting(true);
    const topicId = isInTopic ? selectedTopic.id : null;
    // Pass category from activeFolder and difficulty from selectedDifficulty
    const importCategory = isCatLevel ? activeFolder : null;
    const importDifficulty = selectedDifficulty || 'easy';
    try {
      // Imported from a bank's tab: every question joins that bank, on top of
      // any modes the file already lists.
      const questions = scopeTag
        ? parsedData.map(q => (inBankScope(q, scopeTag) ? q
          : { ...q, game_modes: [...new Set([...(Array.isArray(q.game_modes) ? q.game_modes : []), scopeTag])] }))
        : parsedData;
      const res  = await apiCall('/admin/questions/bulk', {
        method: 'POST',
        body:   JSON.stringify({
          questions,
          topic_id: topicId,
          category: importCategory,
          difficulty: importDifficulty,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed');
      // Show skip details if any
      if (data.skippedDetails && data.skippedDetails.length > 0) {
        console.log('[BulkImport] Skipped questions:', data.skippedDetails);
      }
      onImport(data, isInTopic ? selectedTopic : null);
    } catch (err) {
      setFileErr(err.message);
      setImporting(false);
    }
  }

  function fmtSize(bytes) {
    if (bytes < 1024)              return `${bytes} B`;
    if (bytes < 1024 * 1024)       return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  let ctxText, ctxClass;
  if (isInTopic) {
    ctxText  = `Questions will be imported into: ${curFolder?.label} › ${selectedTopic.name}`;
    ctxClass = 'bim-ctx-topic';
  } else if (isCatLevel) {
    ctxText  = `Questions will be imported as Unassigned in ${curFolder?.label}`;
    ctxClass = 'bim-ctx-cat';
  } else {
    ctxText  = 'Questions will be imported as Unassigned';
    ctxClass = 'bim-ctx-top';
  }

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-modal bim-modal">
        <div className="ap-modal-head">
          <h2>📥 Bulk Import Questions</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>

        <div className={`bim-context ${ctxClass}`}>
          <span className="bim-ctx-icon">{isInTopic ? '📁' : isCatLevel ? '📂' : '📋'}</span>
          <span>{ctxText}</span>
        </div>
        {scopeTag && (
          <div className="bim-context">
            <span className="bim-ctx-icon">🏷️</span>
            <span>Every question in the file is added to <b>{scopeLabel || scopeTag}</b>. A question that names its own subject (category) keeps it.</span>
          </div>
        )}

        {!file ? (
          <div
            ref={dropRef}
            className={`bim-dropzone ${dragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
            <div className="bim-dz-icon">{dragging ? '📂' : '📄'}</div>
            <div className="bim-dz-primary">Drag and drop your JSON file here</div>
            <div className="bim-dz-secondary">or click to browse files</div>
            <div className="bim-dz-hint">.json files only</div>
          </div>
        ) : (
          <div className="bim-file-selected">
            <div className="bim-fs-info">
              <span className="bim-fs-check">✓</span>
              <div className="bim-fs-details">
                <span className="bim-fs-name">{file.name}</span>
                <span className="bim-fs-size">{fmtSize(file.size)}</span>
              </div>
            </div>
            <button className="bim-fs-remove" title="Remove file" onClick={clearFile}>✕</button>
          </div>
        )}

        {parsedCount !== null && (
          <div className="bim-preview">
            <span className="bim-preview-icon">🔍</span>
            <span><strong>{parsedCount}</strong> question{parsedCount !== 1 ? 's' : ''} detected in file</span>
          </div>
        )}

        {fileErr && <div className="ap-error" style={{ marginTop: 8 }}>{fileErr}</div>}

        <div className="ap-modal-foot">
          <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
          <button
            type="button"
            className="ap-btn-pri"
            disabled={!parsedData || importing}
            onClick={handleImport}
          >
            {importing
              ? 'Importing…'
              : parsedCount !== null
              ? `Import ${parsedCount} Question${parsedCount !== 1 ? 's' : ''}`
              : 'Import Questions'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Questions Panel ────────────────────────────────────────────────────────────

// ── Per-row drag-and-drop image upload ──────────────────────────────────────
// One drop zone for a single question + a single field (image_url or
// explanation_image_url). Reuses the shared /admin/upload-image storage upload,
// then PUTs the new URL onto that exact question id. Fully isolated per zone.
//
// basePath selects WHICH question table the PUT lands on, so the same zone
// serves the main bank and First Aid Journey (levels and bosses) — all three
// accept image_url / explanation_image_url on PUT, so nothing else differs.
function RowImageDrop({ questionId, field, label, url, onUploaded, basePath = '/admin/questions' }) {
  const [over,   setOver]   = useState(false);
  const [busy,   setBusy]   = useState(false);
  const [flash,  setFlash]  = useState('');   // '' | 'ok' | 'err'
  const [errMsg, setErrMsg] = useState('');

  async function uploadFile(file) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    const fail = (msg) => {
      setErrMsg(msg); setFlash('err');
      setTimeout(() => { setFlash(''); setErrMsg(''); }, 2800);
    };
    if (!file || !file.type || !file.type.startsWith('image/')) return fail('Image files only');
    if (!allowed.includes(file.type)) return fail('JPG, PNG, WEBP only');
    if (file.size > 5 * 1024 * 1024)   return fail('Max 5MB');

    setErrMsg(''); setBusy(true);
    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload  = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const upRes  = await apiCall('/admin/upload-image', {
        method: 'POST',
        body:   JSON.stringify({ base64, filename: file.name, mimeType: file.type }),
      });
      const upData = await upRes.json();
      if (!upRes.ok) throw new Error(upData.error || 'Upload failed');

      const putRes  = await apiCall(`${basePath}/${questionId}`, {
        method: 'PUT',
        body:   JSON.stringify({ [field]: upData.url }),
      });
      const putData = await putRes.json();
      if (!putRes.ok) throw new Error(putData.error || 'Save failed');

      onUploaded(questionId, field, upData.url);
      setBusy(false);
      setFlash('ok');
      setTimeout(() => setFlash(''), 1800);
    } catch (err) {
      setBusy(false);
      fail(err.message || 'Failed');
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setOver(false);
    if (busy) return;
    uploadFile(e.dataTransfer?.files?.[0]);
  }

  const cls = `ap-rowdrop ${over ? 'is-over' : ''} ${flash === 'ok' ? 'is-ok' : ''} ${flash === 'err' ? 'is-err' : ''}`;
  return (
    <div
      className={cls}
      onDragOver={e => { e.preventDefault(); e.stopPropagation(); if (!busy) setOver(true); }}
      onDragEnter={e => { e.preventDefault(); e.stopPropagation(); }}
      onDragLeave={e => { e.preventDefault(); e.stopPropagation(); setOver(false); }}
      onDrop={handleDrop}
      title={errMsg || (url ? `${label} image — drop a new image to replace` : `Drop ${label} image here`)}
    >
      <span className="ap-rowdrop-face">
        {busy
          ? <span className="ap-rowdrop-spin" />
          : flash === 'ok'
            ? <span className="ap-rowdrop-tick">✓</span>
            : flash === 'err'
              ? <span className="ap-rowdrop-x">⚠</span>
              : url
                ? <img src={url} alt="" className="ap-rowdrop-thumb" />
                : <span className="ap-rowdrop-ph">📷</span>}
      </span>
      <span className="ap-rowdrop-lbl">
        {busy ? '…' : flash === 'ok' ? 'Uploaded' : flash === 'err' ? errMsg : label}
      </span>
    </div>
  );
}

/**
 * scopeTag (optional): a game_modes value. When set the panel becomes a
 * dedicated view of that mode's content — the working set is narrowed to
 * questions carrying the tag, and the sidebar drops the game-mode/deactivated
 * sections so it reads as one folder per SUBJECT. Everything else (list, edit,
 * delete, bulk actions, parser) is the shared machinery, unchanged.
 *
 * With scopeTag null this component behaves exactly as before.
 */
/**
 * Which subjects one question bank shows to players. Per BANK, not global: the
 * old global subjects.active flag governed every mode at once, so Medworld
 * Adventure and Saudi MLE could not offer different subject sets.
 *
 * Stored in gameSettings.questionBankSubjects[modeId], so no migration — the
 * same mechanism First Aid Journey already uses for its own subject list.
 *
 * A bank with NOTHING saved falls back to the global active flag, which is
 * exactly what it did before, so this changes nothing until it is used.
 */
// A bank's subject list: drop subjects that belong to another bank, mark this
// bank's own ones active, and add them if the server list lacks them (it only
// gains new default subjects once the server has redeployed).
function withOwnSubjects(modeId, rows) {
  const out = rows
    .filter(r => { const o = subjectOwner(r.id); return !o || o === modeId; })
    .map(r => (subjectOwner(r.id) === modeId ? { ...r, active: true } : r));
  for (const f of FOLDERS) {
    if (f.onlyIn === modeId && !out.some(r => r.id === f.id)) out.push({ id: f.id, label: f.label, active: true });
  }
  return out;
}

function QuestionBankSubjectsPanel({ modeId, modeLabel, subjects }) {
  const [ids, setIds] = useState(null);        // null = still loading
  const [configured, setConfigured] = useState(false);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  // Every real subject, with the live active flag as the fallback default.
  const rows = withOwnSubjects(modeId, (Array.isArray(subjects) && subjects.length)
    ? subjects.map(s => ({ id: s.id, label: s.name || s.id, active: !!s.active }))
    : SUBJECT_OPTIONS.map(o => ({ ...o, active: true })));

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await apiCall('/admin/settings');
        const data = await res.json();
        if (!alive) return;
        const saved = data?.questionBankSubjects?.[modeId];
        // Whatever this bank hides comes off the ticks too, or the panel would
        // show a subject as shown while players cannot see it.
        const hiddenCfg = data?.questionBankHiddenSubjects?.[modeId];
        const hidden = new Set(Array.isArray(hiddenCfg) ? hiddenCfg : []);
        const base = (Array.isArray(saved) && saved.length)
          ? saved
          : rows.filter(r => r.active).map(r => r.id);
        if (Array.isArray(saved) && saved.length) setConfigured(true);
        setIds(new Set(base.filter(id => !hidden.has(id))));
      } catch {
        if (alive) setIds(new Set(rows.filter(r => r.active).map(r => r.id)));
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modeId]);

  const toggle = (id, on) => setIds(prev => {
    const next = new Set(prev);
    on ? next.add(id) : next.delete(id);
    return next;
  });

  const save = async () => {
    setSaving(true); setSaved(false); setError('');
    try {
      const list = rows.filter(r => ids.has(r.id)).map(r => r.id);
      if (list.length === 0) throw new Error('Pick at least one subject — a bank with none would show players an empty page.');
      // Both lists, as complements. The hidden one is what makes unticking
      // survive a new subject being added later, and writing it here is what
      // makes TICKING one work again — otherwise a subject hidden by default
      // would stay hidden however many times it was ticked.
      const hiddenList = rows.filter(r => !ids.has(r.id)).map(r => r.id);
      const res = await apiCall('/admin/settings', {
        method: 'POST',
        body: JSON.stringify({
          questionBankSubjects: { [modeId]: list },
          questionBankHiddenSubjects: { [modeId]: hiddenList },
        }),
      });
      if (!res.ok) throw new Error('Save failed');
      setConfigured(true);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(e.message || 'Save failed');
    }
    setSaving(false);
  };

  const chosen = ids ? rows.filter(r => ids.has(r.id)).length : 0;

  return (
    <div className="ap-bank-subjects">
      <button className="ap-bank-subjects-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="ap-bank-subjects-title">📚 Subjects shown in {modeLabel}</span>
        <span className="ap-bank-subjects-count">
          {ids === null ? '…' : `${chosen} of ${rows.length}`}
          {!configured && ids !== null && ' · using the global setting'}
        </span>
        <span className="ap-bank-subjects-chevron">{open ? '▾' : '▸'}</span>
      </button>

      {open && ids !== null && (
        <div className="ap-bank-subjects-body">
          <p className="ap-bank-subjects-note">
            Players only see the ticked subjects on the {modeLabel} page. This is per
            game mode — {modeLabel} and the other banks can show different sets.
            Questions already filed under an unticked subject are kept, just hidden here.
          </p>
          <div className="ap-settings-rows">
            {rows.map(r => (
              <ToggleRow
                key={r.id}
                label={r.label}
                desc={ids.has(r.id) ? `Visible on the ${modeLabel} page` : 'Hidden from this mode'}
                checked={ids.has(r.id)}
                onChange={on => toggle(r.id, on)}
              />
            ))}
          </div>
          <SectionSaveBtn saving={saving} saved={saved} error={error} onSave={save} />
        </div>
      )}
    </div>
  );
}

function QuestionsPanel({ subjects = [], scopeTag = null }) {
  // The category rail folds away to give the question list the whole width —
  // question text, options and explanations are what this screen is for.
  const [sideOpen, setSideOpen] = useState(() => {
    try { return localStorage.getItem('mr_admin_qm_side') !== 'closed'; } catch { return true; }
  });
  const toggleSide = () => setSideOpen(v => {
    const next = !v;
    try { localStorage.setItem('mr_admin_qm_side', next ? 'open' : 'closed'); } catch { /* private mode */ }
    return next;
  });
  // ─── Data ────────────────────────────────────────────────────────────────────
  const [questions,     setQuestions]     = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [loadError,     setLoadError]     = useState(null);

  // ─── Navigation ──────────────────────────────────────────────────────────────
  const [activeFolder,       setActiveFolder]       = useState('all');
  const [view,               setView]               = useState('questions'); // 'difficulty' | 'topics' | 'questions'
  const [selectedTopic,      setSelectedTopic]      = useState(null);        // topic obj | 'unassigned' | null
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);        // null | 'easy' | 'hard'

  // ─── Topics ──────────────────────────────────────────────────────────────────
  const [topics,        setTopics]        = useState([]);
  const [topicsLoading, setTopicsLoading] = useState(false);
  const [topicModal,    setTopicModal]    = useState(null);  // null | 'create' | topic obj
  const [delTopic,      setDelTopic]      = useState(null);
  const [topicErr,      setTopicErr]      = useState('');

  // ─── Topic groups ────────────────────────────────────────────────────────────
  const [groups,      setGroups]      = useState([]);
  const [groupModal,  setGroupModal]  = useState(null);  // null | 'create' | group obj
  const [delGroup,    setDelGroup]    = useState(null);
  const [dragTopicId, setDragTopicId] = useState(null);
  const [dropTarget,  setDropTarget]  = useState(null);  // group id | 'ungrouped' | null
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const toggleGroup = (id) => setCollapsedGroups(c => ({ ...c, [id]: !c[id] }));

  // ─── Question UI ─────────────────────────────────────────────────────────────
  const [modal,          setModal]          = useState(null);
  const [deleteId,       setDeleteId]       = useState(null);
  const [bulkMsg,        setBulkMsg]        = useState('');
  const [gameModeFilter, setGameModeFilter] = useState('all');
  // Subject axis only — this data has a single flat subject/category field and
  // no separate "system" dimension, so there is deliberately no second dropdown.
  const [subjectFilter,  setSubjectFilter]  = useState('all');
  const [search,         setSearch]         = useState('');

  // ─── Bulk Assign ─────────────────────────────────────────────────────────────
  const [selectedBulk,    setSelectedBulk]    = useState(new Set());
  const [bulkTargetTopic, setBulkTargetTopic] = useState('');
  const [bulkAssigning,   setBulkAssigning]   = useState(false);
  const [showBulkMoveDropdown, setShowBulkMoveDropdown] = useState(false);

  // ─── Import Modal ─────────────────────────────────────────────────────────────
  const [importModal, setImportModal] = useState(false);

  // ─── Question Parser ──────────────────────────────────────────────────────────
  const [showParser, setShowParser] = useState(false);

  // ─── Folder round-trip (Copy ID-tagged text ↔ Update by ID / add new) ─────────
  const [copyModal, setCopyModal]   = useState(false);   // export text modal open?
  const [copyText, setCopyText]     = useState('');       // the ID-tagged export block
  const [copyCount, setCopyCount]   = useState(0);        // how many questions exported
  const [copied, setCopied]         = useState(false);
  const [updateParser, setUpdateParser] = useState(false); // paste-back parser open?

  // ─── Anki Import ──────────────────────────────────────────────────────────────
  const [ankiFile, setAnkiFile] = useState(null);
  const [ankiImporting, setAnkiImporting] = useState(false);
  const [ankiResult, setAnkiResult] = useState(null);
  const [ankiPreview, setAnkiPreview] = useState(null);
  const [ankiPreviewing, setAnkiPreviewing] = useState(false);

  const isCatFolder = (id) => {
    const f = FOLDERS.find(x => x.id === id);
    return f && !f.special && !f.separator && id !== 'all';
  };

  useEffect(() => { loadQuestions(); }, []);

  useEffect(() => {
    // Scoped views go straight to the question list. The difficulty ->
    // topics drill-down exists to make a 300-question subject navigable; a
    // tagged pool is a fraction of that, so the extra clicks would only hide it.
    if (!scopeTag && isCatFolder(activeFolder)) {
      setView('difficulty');
      setSelectedDifficulty(null);
      setSelectedTopic(null);
      setTopics([]);
      setGroups([]);
    } else {
      setView('questions');
      setSelectedDifficulty(null);
      setSelectedTopic(null);
      setTopics([]);
      setGroups([]);
    }
    setSearch('');
    setGameModeFilter('all');
    setSelectedBulk(new Set());
    setTopicErr('');
  }, [activeFolder]); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadQuestions() {
    setLoading(true);
    setLoadError(null);
    try {
      const res  = await apiCall('/admin/questions');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Server returned ${res.status}`);
      const qs = Array.isArray(data.questions) ? data.questions : [];
      console.log(`[QM] loadQuestions: ${qs.length} questions loaded`);
      setQuestions(qs);
    } catch (err) {
      console.error('[QM] loadQuestions failed:', err);
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Optimistically reflect a per-row drag-and-drop image upload in local state
  // (the server PUT already persisted it). Matches by exact question id.
  function handleRowImageUploaded(qId, field, url) {
    setQuestions(qs => qs.map(q => String(q.id) === String(qId) ? { ...q, [field]: url } : q));
  }

  async function loadTopics(category, difficulty) {
    setTopicsLoading(true);
    try {
      let url = `/admin/topics?category=${encodeURIComponent(category)}`;
      if (difficulty) url += `&difficulty=${encodeURIComponent(difficulty)}`;
      const res  = await apiCall(url);
      const data = await res.json();
      setTopics(data.topics || []);
      setGroups(data.groups || []);
    } finally { setTopicsLoading(false); }
  }

  // ─── Topic CRUD ───────────────────────────────────────────────────────────────
  async function handleSaveTopic(name) {
    setTopicErr('');
    const isEdit = topicModal && topicModal !== 'create';
    try {
      const res  = isEdit
        ? await apiCall(`/admin/topics/${topicModal.id}`, { method: 'PUT', body: JSON.stringify({ name }) })
        : await apiCall('/admin/topics', { method: 'POST', body: JSON.stringify({ name, category: activeFolder, difficulty: selectedDifficulty || 'easy' }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save topic');
      if (isEdit) {
        setTopics(ts => ts.map(t => t.id === topicModal.id ? { ...t, ...data } : t));
        if (selectedTopic && selectedTopic !== 'unassigned' && selectedTopic.id === topicModal.id) {
          setSelectedTopic(prev => ({ ...prev, name: data.name }));
        }
      } else {
        setTopics(ts => [...ts, data].sort((a, b) => a.name.localeCompare(b.name)));
      }
      setTopicModal(null);
    } catch (err) { setTopicErr(err.message); }
  }

  async function handleDeleteTopic() {
    setTopicErr('');
    try {
      const res  = await apiCall(`/admin/topics/${delTopic.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete topic');
      setTopics(ts => ts.filter(t => t.id !== delTopic.id));
      setDelTopic(null);
    } catch (err) { setTopicErr(err.message); setDelTopic(null); }
  }

  // ─── Topic group CRUD ─────────────────────────────────────────────────────────
  // groupModal shapes:
  //   'create'                                  → new top-level group
  //   { create, parentId }                      → new sub-folder under an existing group
  //   { create, promoteTopicId, parentName }    → promote a topic into a same-named folder,
  //                                                then create a sub-folder inside it
  //   groupObj                                  → rename existing group
  async function handleSaveGroup(name) {
    setTopicErr('');
    const gm       = groupModal;
    const isCreate = gm === 'create' || !!gm?.create;
    const isEdit   = !isCreate;
    try {
      if (isEdit) {
        const res  = await apiCall(`/admin/topic-groups/${gm.id}`, { method: 'PUT', body: JSON.stringify({ name }) });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to save group');
        setGroups(gs => gs.map(g => g.id === gm.id ? { ...g, ...data } : g));
        setGroupModal(null);
        return;
      }

      let parentId = gm?.parentId || null;

      // Promote a leaf topic into a same-named top-level folder first (non-destructive:
      // the topic and all its questions simply move inside the new group).
      if (gm?.promoteTopicId) {
        const pRes  = await apiCall('/admin/topic-groups', { method: 'POST', body: JSON.stringify({ name: gm.parentName, category: activeFolder, difficulty: selectedDifficulty || 'easy' }) });
        const pData = await pRes.json();
        if (!pRes.ok) throw new Error(pData.error || 'Failed to create folder');
        const mvRes  = await apiCall(`/admin/topics/${gm.promoteTopicId}`, { method: 'PUT', body: JSON.stringify({ group_id: pData.id }) });
        const mvData = await mvRes.json();
        if (!mvRes.ok) throw new Error(mvData.error || 'Failed to move topic into folder');
        setGroups(gs => [...gs, pData].sort((a, b) => a.name.localeCompare(b.name)));
        setTopics(ts => ts.map(t => t.id === gm.promoteTopicId ? { ...t, group_id: pData.id } : t));
        parentId = pData.id;
      }

      // Create the (sub-)folder
      const res  = await apiCall('/admin/topic-groups', { method: 'POST', body: JSON.stringify({ name, category: activeFolder, difficulty: selectedDifficulty || 'easy', parent_group_id: parentId }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save group');
      setGroups(gs => [...gs, data].sort((a, b) => a.name.localeCompare(b.name)));
      setGroupModal(null);
    } catch (err) { setTopicErr(err.message); }
  }

  async function handleDeleteGroup() {
    setTopicErr('');
    try {
      const res  = await apiCall(`/admin/topic-groups/${delGroup.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete group');
      // Server releases members via ON DELETE SET NULL — mirror that locally
      setTopics(ts => ts.map(t => t.group_id === delGroup.id ? { ...t, group_id: null } : t));
      // Server promotes any sub-folders to top-level — mirror that so they don't vanish
      setGroups(gs => gs
        .filter(g => g.id !== delGroup.id)
        .map(g => g.parent_group_id === delGroup.id ? { ...g, parent_group_id: null } : g));
      setDelGroup(null);
    } catch (err) { setTopicErr(err.message); setDelGroup(null); }
  }

  // ─── Drag-and-drop: assign topic to group (groupId null = ungroup) ───────────
  async function handleMoveTopic(topicId, groupId) {
    const topic = topics.find(t => t.id === topicId);
    if (!topic || (topic.group_id || null) === (groupId || null)) return;
    setTopicErr('');
    const prevGroupId = topic.group_id || null;
    setTopics(ts => ts.map(t => t.id === topicId ? { ...t, group_id: groupId } : t));
    try {
      const res  = await apiCall(`/admin/topics/${topicId}`, { method: 'PUT', body: JSON.stringify({ group_id: groupId }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to move topic');
    } catch (err) {
      setTopics(ts => ts.map(t => t.id === topicId ? { ...t, group_id: prevGroupId } : t));
      setTopicErr(err.message);
    }
  }

  function dropZoneProps(targetId) {
    const groupId = targetId === 'ungrouped' ? null : targetId;
    return {
      // stopPropagation so a drop on a nested sub-folder zone doesn't also bubble up
      // and re-assign the topic to the parent group.
      onDragOver:  e => { e.preventDefault(); e.stopPropagation(); setDropTarget(targetId); },
      onDragLeave: e => { if (!e.currentTarget.contains(e.relatedTarget)) setDropTarget(cur => cur === targetId ? null : cur); },
      onDrop:      e => {
        e.preventDefault();
        e.stopPropagation();
        const topicId = e.dataTransfer.getData('text/plain');
        if (topicId) handleMoveTopic(topicId, groupId);
        setDropTarget(null);
        setDragTopicId(null);
      },
    };
  }

  // Identical markup/handlers to the original topic card — only drag attributes added
  const renderTopicCard = (t) => (
    <div
      key={t.id}
      className={`ap-topic-card ap-tc-${activeFolder} ${dragTopicId === t.id ? 'ap-card-dragging' : ''}`}
      draggable
      onDragStart={e => { e.dataTransfer.setData('text/plain', t.id); e.dataTransfer.effectAllowed = 'move'; setDragTopicId(t.id); }}
      onDragEnd={() => { setDragTopicId(null); setDropTarget(null); }}
    >
      <button
        className="ap-topic-card-body"
        onClick={() => { setSelectedTopic(t); setView('questions'); setSearch(''); setGameModeFilter('all'); }}
      >
        <span className="ap-topic-card-icon">📁</span>
        <span className="ap-topic-card-name">{t.name}</span>
        <span className="ap-topic-card-count">{t.question_count} question{t.question_count !== 1 ? 's' : ''}</span>
      </button>
      <div className="ap-topic-card-actions">
        {!t.group_id && (
          <button
            className="ap-add-subfolder-btn ap-topic-subfolder-btn"
            onClick={() => { setTopicErr(''); setGroupModal({ create: true, promoteTopicId: t.id, parentName: t.name }); }}
            title={`Turn "${t.name}" into a folder and add a sub-folder inside it`}
          >📂 + Sub-folder</button>
        )}
        <button
          className="ap-topic-edit-btn"
          onClick={() => { setTopicErr(''); setTopicModal(t); }}
          title="Rename"
        >✏️</button>
        <button
          className="ap-topic-del-btn"
          onClick={() => t.question_count === 0 && setDelTopic(t)}
          title={t.question_count > 0 ? `${t.question_count} question(s) assigned — move them first` : 'Delete'}
          disabled={t.question_count > 0}
        >🗑️</button>
      </div>
    </div>
  );

  // ─── Question CRUD ────────────────────────────────────────────────────────────
  async function handleDelete() {
    await apiCall(`/admin/questions/${encodeURIComponent(deleteId)}`, { method: 'DELETE' });
    setQuestions(qs => qs.filter(q => String(q.id) !== String(deleteId)));
    setDeleteId(null);
  }

  function handleSaved(savedQ) {
    setQuestions(qs => {
      const idx = qs.findIndex(q => String(q.id) === String(savedQ.id));
      if (idx >= 0) { const copy = [...qs]; copy[idx] = savedQ; return copy; }
      return [...qs, savedQ];
    });
    setModal(null);
    if (isCatFolder(activeFolder)) loadTopics(activeFolder, selectedDifficulty);
  }

  // ─── Move question to topic ───────────────────────────────────────────────────
  async function handleMoveQuestion(questionId, newTopicId) {
    try {
      const res  = await apiCall(`/admin/questions/${encodeURIComponent(questionId)}`, {
        method: 'PUT', body: JSON.stringify({ topic_id: newTopicId || null }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Move failed');
      setQuestions(qs => qs.map(q =>
        String(q.id) === String(questionId)
          ? { ...q, topic_id: newTopicId || undefined }
          : q
      ));
      loadTopics(activeFolder, selectedDifficulty);
    } catch (err) { alert(err.message); }
  }

  // ─── Bulk assign ─────────────────────────────────────────────────────────────
  async function handleBulkAssign() {
    if (selectedBulk.size === 0 || !bulkTargetTopic) return;
    setBulkAssigning(true);
    try {
      const res  = await apiCall('/admin/questions/bulk-assign-topic', {
        method: 'POST',
        body: JSON.stringify({ questionIds: [...selectedBulk], topicId: bulkTargetTopic }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bulk assign failed');
      setQuestions(qs => qs.map(q =>
        selectedBulk.has(String(q.id)) ? { ...q, topic_id: bulkTargetTopic } : q
      ));
      setSelectedBulk(new Set()); setBulkTargetTopic('');
      loadTopics(activeFolder, selectedDifficulty);
    } catch (err) { alert(err.message); }
    setBulkAssigning(false);
  }

  // ─── Bulk Actions ────────────────────────────────────────────────────────────
  const toggleSelectAll = () => {
    if (selectedBulk.size === filtered.length && filtered.length > 0) {
      setSelectedBulk(new Set());
    } else {
      setSelectedBulk(new Set(filtered.map(q => String(q.id))));
    }
  };

  async function handleBulkDelete() {
    if (selectedBulk.size === 0) return;
    if (!window.confirm(`Delete ${selectedBulk.size} question${selectedBulk.size !== 1 ? 's' : ''}? This cannot be undone.`)) return;
    try {
      const res = await apiCall('/admin/questions/bulk-delete', {
        method: 'POST',
        body: JSON.stringify({ ids: [...selectedBulk] })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bulk delete failed');
      loadQuestions();
      setSelectedBulk(new Set());
      if (isCatFolder(activeFolder)) loadTopics(activeFolder, selectedDifficulty);
    } catch(e) {
      alert('Delete error: ' + e.message);
    }
  }

  async function handleBulkMove(targetTopicId, targetSubject) {
    if (selectedBulk.size === 0) return;
    try {
      const res = await apiCall('/admin/questions/bulk-move', {
        method: 'POST',
        body: JSON.stringify({ ids: [...selectedBulk], topicId: targetTopicId, subject: targetSubject })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bulk move failed');
      loadQuestions();
      setSelectedBulk(new Set());
      setShowBulkMoveDropdown(false);
      if (isCatFolder(activeFolder)) loadTopics(activeFolder, selectedDifficulty);
    } catch(e) {
      alert('Move error: ' + e.message);
    }
  }

  async function handleBulkDifficultyChange(difficulty) {
    if (selectedBulk.size === 0) return;
    try {
      const res = await apiCall('/admin/questions/bulk-update', {
        method: 'POST',
        body: JSON.stringify({ ids: [...selectedBulk], updates: { difficulty } })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bulk update failed');
      loadQuestions();
      setSelectedBulk(new Set());
      if (isCatFolder(activeFolder)) loadTopics(activeFolder, selectedDifficulty);
    } catch(e) {
      alert('Update error: ' + e.message);
    }
  }

  // ─── Import done callback ─────────────────────────────────────────────────────
  async function handleImportDone(data, topic) {
    // "Updated" means the question text already existed in the bank, so the
    // import refreshed that row (including its game modes) instead of making a
    // duplicate. That is the normal outcome when tagging existing questions for
    // a mode — say so, because "Added 0" on its own reads like nothing happened.
    const updatedNote = data.updated
      ? `, ${data.updated} already in the bank — updated in place${scopeTag ? ' and tagged' : ''}`
      : '';
    const skippedNote = data.skipped ? `, ${data.skipped} skipped` : '';
    const topicNote   = topic ? ` into ${topic.name}` : '';

    // Log skip details to console for debugging
    if (data.skippedDetails && data.skippedDetails.length > 0) {
      console.log('[Import] Skipped questions:');
      data.skippedDetails.forEach(s => console.log(`  Q${s.index}: ${s.reason} - "${s.question}"`));
    }

    let msg = `✓ Added ${data.added}${updatedNote}${skippedNote}${topicNote}`;
    if (data.skippedDetails && data.skippedDetails.length > 0 && data.skippedDetails.length <= 3) {
      msg += ` | Skip reasons: ${data.skippedDetails.map(s => s.reason).join('; ')}`;
    }
    setBulkMsg(msg);
    await loadQuestions();
    if (isCatFolder(activeFolder)) loadTopics(activeFolder, selectedDifficulty);
    setImportModal(false);
  }

  // ─── Export Questions ─────────────────────────────────────────────────────────
  // Ordered plain-text list of everything in this folder — the export to reach
  // for when a bulk paste lands fewer questions than went in and the real
  // question is WHICH ones are missing.
  //
  // Deliberately not the JSON export beside it: that one drops the id and the
  // order, which are the two things this job needs. Numbered to match the #
  // column, one question per line, so the file lines up against the source
  // paste by eye or by an assistant.
  //
  // Exports catQuestions (the whole folder), NOT `filtered` — an export used to
  // hunt for missing rows must never itself silently drop rows because a search
  // box happened to be filled in.
  const handleExportOrderedList = () => {
    const rows = catQuestions;
    if (rows.length === 0) { alert('No questions in this folder to export.'); return; }
    const folderName = curFolder?.label || activeFolder || 'all';
    // Stems can contain newlines; collapsing them is what keeps one question to
    // one line, which is what makes the file comparable at all.
    const oneLine = s => String(s ?? '').replace(/\s+/g, ' ').trim();
    const width = String(rows.length).length;
    const body = rows.map((q, i) =>
      `${String(i + 1).padStart(width, ' ')}  [${q.id ?? '?'}]  ${oneLine(q.question)}`);
    const header = [
      'MedVale question export',
      `Folder:   ${folderName}${scopeTag ? ` (${scopeLabel})` : ''}`,
      `Exported: ${new Date().toISOString()}`,
      `Count:    ${rows.length}`,
      '',
      'Every question currently stored in this folder, in the same order as the',
      '# column in the admin table, one per line. Compare against the list you',
      'pasted to find any that never made it in.',
      '',
    ];
    const blob = new Blob([header.concat(body).join('\n') + '\n'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `questions-${folderName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-in-order-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportQuestions = () => {
    try {
      // Get current filtered questions
      const questionsToExport = filtered;

      if (questionsToExport.length === 0) {
        alert('No questions to export in current view.');
        return;
      }

      // Format to match bulk import format exactly
      const exportData = questionsToExport.map(q => ({
        question: q.question,
        options: q.choices || q.options || [],
        correct: q.correct || q.answer,
        explanation: q.explanation || '',
        subject: q.category || q.subject || '',
        difficulty: q.difficulty || 'easy',
        game_modes: q.game_modes || [],
        image_url: q.image_url || null,
        topic_id: q.topic_id || null,
      }));

      // Download as JSON file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `questions-export-${activeFolder || 'all'}-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setBulkMsg(`✓ Exported ${exportData.length} question${exportData.length !== 1 ? 's' : ''}`);
      setTimeout(() => setBulkMsg(''), 3000);
    } catch(e) {
      console.error('Export error:', e);
      alert('Export failed: ' + e.message);
    }
  };

  // ─── Folder Round-Trip: Copy (export ID-tagged) ↔ Update (by ID) / Add new ────
  // Build an editable, ID-tagged text block for the current folder's questions.
  // Each question carries a hidden [ID: question_id] matcher; the stem's own
  // line breaks (tables / lab values) are preserved verbatim so formatting
  // survives the round-trip.
  const handleCopyQuestions = () => {
    if (filtered.length === 0) { alert('No questions in this folder to copy.'); return; }
    setCopyText(buildIdTaggedExport(filtered));
    setCopyCount(filtered.length);
    setCopied(false);
    setCopyModal(true);
  };

  // customImport for the Update parser: rows with a [ID:] → UPDATE that exact
  // question; rows without → CREATE, assigned to the current folder/topic.
  async function updateRoundTrip(parsed) {
    let updated = 0, added = 0;
    const errors = [];
    // New questions inherit the folder's category + the current topic (if any).
    const newSubject = isCatFolder(activeFolder) ? activeFolder : null;
    const newTopicId = (selectedTopic && typeof selectedTopic === 'object') ? selectedTopic.id : null;

    for (let i = 0; i < parsed.length; i++) {
      const q = parsed[i];
      const options = q.choices || q.options || [];
      const label = `Q${i + 1}${q.question_id ? ` [ID ${q.question_id}]` : ' (new)'}`;
      try {
        if (q.question_id) {
          // UPDATE existing by question_id (stable text id). No duplicate created.
          // Send ONLY the fields the export carries — difficulty, game_modes,
          // topic, and images aren't in the text, so they must stay untouched
          // (the server merges onto the existing record).
          const res = await apiCall(`/admin/questions/${encodeURIComponent(q.question_id)}`, {
            method: 'PUT',
            body: JSON.stringify({
              question: q.question,
              options,
              correct: q.correct,
              explanation: q.explanation || '',
              why_others_wrong: q.why_others_wrong || null,
            }),
          });
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            throw new Error(res.status === 404 ? 'ID not found (no matching question)' : (d.error || `HTTP ${res.status}`));
          }
          updated++;
        } else {
          // CREATE new, assigned to this folder.
          if (!newSubject) throw new Error('Open a specific subject folder to add new questions');
          const res = await apiCall('/admin/questions', {
            method: 'POST',
            body: JSON.stringify({
              subject: newSubject,
              question: q.question,
              options,
              correct: q.correct,
              explanation: q.explanation || '',
              why_others_wrong: q.why_others_wrong || null,
              difficulty: q.difficulty || selectedDifficulty || 'easy',
              game_modes: q.game_modes,
              topic_id: newTopicId,
            }),
          });
          if (!res.ok) {
            const d = await res.json().catch(() => ({}));
            throw new Error(d.error || `HTTP ${res.status}`);
          }
          added++;
        }
      } catch (e) {
        errors.push(`${label}: ${e.message}`);
      }
    }

    return { imported: updated + added, updated, added, failed: errors.length, errors };
  }

  async function handleUpdateDone(result) {
    setBulkMsg(`✓ ${result.updated} updated, ${result.added} added${result.failed ? `, ${result.failed} failed` : ''}`);
    await loadQuestions();
    if (isCatFolder(activeFolder)) loadTopics(activeFolder, selectedDifficulty);
  }

  // ─── Anki Import Handlers ────────────────────────────────────────────────────
  const handleAnkiPreview = async () => {
    if (!ankiFile) return;
    setAnkiPreviewing(true);
    setAnkiPreview(null);
    const formData = new FormData();
    formData.append('apkg', ankiFile);
    try {
      const res = await fetch(`${API}/api/admin/preview-anki`, {
        method: 'POST',
        body: formData,
        headers: { 'x-admin-password': localStorage.getItem(AUTH_KEY) || '' }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Preview failed');
      setAnkiPreview(data);
    } catch(e) {
      setAnkiPreview({ error: e.message });
    }
    setAnkiPreviewing(false);
  };

  const handleAnkiImport = async () => {
    if (!ankiFile) return;
    if (!window.confirm(`Import all cards from ${ankiFile.name}? This may take several minutes for large decks.`)) return;
    setAnkiImporting(true);
    setAnkiResult(null);
    const formData = new FormData();
    formData.append('apkg', ankiFile);
    try {
      const res = await fetch(`${API}/api/admin/import-anki`, {
        method: 'POST',
        body: formData,
        headers: { 'x-admin-password': localStorage.getItem(AUTH_KEY) || '' }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed');
      setAnkiResult(data);
      if (data.success && data.imported > 0) {
        await loadQuestions();
      }
    } catch(e) {
      setAnkiResult({ error: e.message });
    }
    setAnkiImporting(false);
  };

  // ─── Derived ─────────────────────────────────────────────────────────────────
  // Step 0 — scope. In a tagged view every count and list below works from this
  // narrowed set, so "All Questions" means all TAGGED questions and each subject
  // folder holds only that subject's tagged ones.
  // The mode this panel is scoped to, for the header, breadcrumb and export
  // filename — the panel is shared, so hardcoding one bank's name here would
  // mislabel the other.
  const scopeFolder = scopeTag ? FOLDERS.find(f => f.id === scopeTag) : null;
  // The online modes have no FOLDERS entry — they are tags, not sidebar
  // folders — so fall back to the taggable list's own label rather than
  // printing the raw tag ("battle_royale") at the reader.
  const scopeLabel = scopeFolder?.label
    || GAME_MODES.find(g => g.id === scopeTag)?.label
    || scopeTag;

  const scoped = scopeTag
    ? questions.filter(q => inBankScope(q, scopeTag))
    : questions;

  const folderCounts = FOLDERS.reduce((acc, f) => {
    if (f.separator) {
      acc[f.id] = 0;
    } else if (f.id === 'all') {
      acc[f.id] = scoped.length;
    } else if (f.id === '__images__') {
      acc[f.id] = scoped.filter(q => q.image_url).length;
    } else if (f.id === 'buzz_fun') {
      acc[f.id] = scoped.filter(q => (q.game_modes || []).includes('buzz_fun')).length;
    } else if (QUESTION_BANK_FOLDERS.includes(f.id)) {
      // Counted by TAG, mirroring Buzz Fun. Scan Master has no branch here and
      // so falls through to the category matcher below, which is why its count
      // is permanently 0 — deliberately not copied.
      acc[f.id] = scoped.filter(q => (q.game_modes || []).includes(f.id)).length;
    } else {
      // Use the EXACT same filter logic as catQuestions below
      acc[f.id] = scoped.filter(q => {
        if (q.subject === f.id) return true;
        if (q.category === f.id) return true;
        if (q.category?.toLowerCase() === f.id?.toLowerCase()) return true;
        if (q.subject?.toLowerCase() === f.id?.toLowerCase()) return true;
        return false;
      }).length;
    }
    return acc;
  }, {});

  // Step 1 — category filter. 'all' always passes through every question.
  const catQuestions = activeFolder === 'all'        ? scoped
    : activeFolder === '__images__'                  ? scoped.filter(q => q.image_url)
    // Flagged in game by a moderator. Newest first: the one just flagged is
    // the one being looked for.
    : activeFolder === '__needs_update__'            ? scoped.filter(q => q.needs_update_at)
        .sort((a, b) => String(b.needs_update_at).localeCompare(String(a.needs_update_at)))
    : activeFolder === 'buzz_fun'                    ? scoped.filter(q => (q.game_modes || []).includes('buzz_fun'))
    : QUESTION_BANK_FOLDERS.includes(activeFolder)   ? scoped.filter(q => (q.game_modes || []).includes(activeFolder))
    : scoped.filter(q => {
        // Match by subject or category field
        if (q.subject === activeFolder) return true;
        if (q.category === activeFolder) return true;
        // Case-insensitive fallback matching
        if (q.category?.toLowerCase() === activeFolder?.toLowerCase()) return true;
        if (q.subject?.toLowerCase() === activeFolder?.toLowerCase()) return true;
        return false;
      });

  // Counts for the difficulty cards
  const easyCount = isCatFolder(activeFolder)
    ? catQuestions.filter(q => (q.difficulty || 'easy') === 'easy').length : 0;
  const hardCount = isCatFolder(activeFolder)
    ? catQuestions.filter(q => q.difficulty === 'hard').length : 0;

  // Step 2 — difficulty filter. Only applies inside a catFolder when a difficulty is chosen.
  // Questions without a difficulty field are treated as 'easy' — never filtered out in easy mode.
  const diffFiltered = (selectedDifficulty && isCatFolder(activeFolder))
    ? catQuestions.filter(q => (q.difficulty || 'easy') === selectedDifficulty)
    : catQuestions;

  // Step 3 — topic filter.
  // 'unassigned' → questions where topic_id is absent/null/empty string.
  // topic object  → questions assigned to that topic.
  // null          → no filter, show all diffFiltered.
  const isUnassigned = (q) => q.topic_id == null || q.topic_id === '';
  const topicFiltered = selectedTopic === 'unassigned'
    ? diffFiltered.filter(isUnassigned)
    : (selectedTopic && typeof selectedTopic === 'object')
    ? diffFiltered.filter(q => q.topic_id === selectedTopic.id)
    : diffFiltered;

  // Step 4 — text search (defensive: guard against missing q.question)
  const searched = search.trim()
    ? topicFiltered.filter(q =>
        (q.question || '').toLowerCase().includes(search.toLowerCase()) ||
        String(q.id || '').toLowerCase().includes(search.toLowerCase())
      )
    : topicFiltered;

  // Step 5 — game-mode filter
  const modeFiltered = gameModeFilter === 'all'
    ? searched
    : searched.filter(q => (q.game_modes || []).includes(gameModeFilter));

  // Step 6 — subject filter. ANDs with everything above, so the special folders
  // stay useful: "Medworld + Biochemistry" narrows the tagged pool to
  // one subject rather than replacing the folder's own filter.
  // Matches on subject OR category with the same case-insensitive fallbacks the
  // Step 1 folder matcher uses — the two must agree on what "is this subject"
  // means, and the admin list carries both field names.
  const matchesSubject = (q, id) =>
    q.subject === id || q.category === id ||
    q.subject?.toLowerCase() === id?.toLowerCase() ||
    q.category?.toLowerCase() === id?.toLowerCase();

  const filtered = subjectFilter === 'all'
    ? modeFiltered
    : modeFiltered.filter(q => matchesSubject(q, subjectFilter));

  // 1-based position within the FOLDER's full set (catQuestions), deliberately
  // not within `filtered` — numbering off the filtered list would renumber every
  // row the moment you typed in the search box, which makes the number useless
  // for referring to a question. PL-052 stays "1" whatever is on screen.
  const orderNumbers = new Map(catQuestions.map((q, i) => [String(q.id), i + 1]));

  // Diagnostic: log when questions exist but none are showing
  if (questions.length > 0 && filtered.length === 0 && view === 'questions') {
    console.log('[QM] 0 questions showing — chain:', {
      total: questions.length,
      catQ: catQuestions.length,
      step2_diff: diffFiltered.length,
      step3_topic: topicFiltered.length,
      step4_search: searched.length,
      step5_mode: modeFiltered.length,
      step6_subject: filtered.length,
      folder: activeFolder,
      view,
      selectedDifficulty,
      selectedTopic: selectedTopic === 'unassigned' ? 'unassigned' : (selectedTopic?.id ?? null),
      gameModeFilter,
      subjectFilter,
      search,
    });
  }

  const unassignedCount = isCatFolder(activeFolder)
    ? diffFiltered.filter(isUnassigned).length : 0;

  const curFolder = FOLDERS.find(f => f.id === activeFolder);

  if (loading) return <div className="ap-loading">Loading questions…</div>;
  if (loadError) return (
    <div className="ap-loading" style={{ flexDirection: 'column', gap: 12 }}>
      <span style={{ color: '#e74c3c' }}>Failed to load questions: {loadError}</span>
      <button className="ap-btn-pri" onClick={loadQuestions}>Retry</button>
    </div>
  );
  if (questions.length === 0) return (
    <div className="ap-loading" style={{ flexDirection: 'column', gap: 12 }}>
      <span>Server returned 0 questions.</span>
      <button className="ap-btn-pri" onClick={loadQuestions}>Reload</button>
    </div>
  );

  return (
    <div className={`ap-questions${scopeTag ? ' ap-medworld' : ''}`}>
      <div className={`ap-qm-layout${sideOpen ? '' : ' ap-qm-layout--wide'}`}>

        {/* ── Folder Sidebar ───────────────────────────────────────── */}
        <aside className={`ap-sidebar${sideOpen ? '' : ' ap-sidebar--closed'}`}>
          <div className="ap-sidebar-head">
            <span className="ap-sidebar-title">Categories</span>
            <button
              type="button"
              className="ap-sidebar-toggle"
              onClick={toggleSide}
              title={sideOpen ? 'Hide categories' : 'Show categories'}
              aria-expanded={sideOpen}
            >
              {sideOpen ? '⟨' : '⟩'}
            </button>
          </div>

          {/* Active subjects */}
          {(() => {
            try {
              return FOLDERS.filter(f => {
                if (f.separator || f.special) return false;
                // A bank-only subject shows in its own bank (and the full
                // manager) whatever its global active flag says.
                if (f.onlyIn) return !scopeTag || scopeTag === f.onlyIn;
                const folderSubject = Array.isArray(subjects) ? subjects.find(s =>
                  s.id === f.id || s.name?.toLowerCase() === f.id?.toLowerCase()
                ) : null;
                return folderSubject ? folderSubject.active : !f.comingSoon;
              }).map(f => (
                <button
                  key={f.id}
                  className={`ap-folder-btn ${activeFolder === f.id ? 'active' : ''} ${f.id !== 'all' ? `ap-folder-${f.id}` : 'ap-folder-all'}`}
                  onClick={() => setActiveFolder(f.id)}
                >
                  <span className="ap-folder-icon">{f.icon}</span>
                  <span className="ap-folder-label">{f.label}</span>
                  <span className="ap-folder-count">{folderCounts[f.id] || 0}</span>
                </button>
              ));
            } catch(e) {
              console.error('Active subjects render error:', e);
              return <div style={{color:'red', padding:'10px'}}>Error loading active subjects: {e.message}</div>;
            }
          })()}

          {/* Everything below is the Question Manager's cross-mode navigation:
              game-mode folders, the Journey link, and the deactivated subjects.
              A scoped view is already one mode, so it shows subjects only. */}
          {!scopeTag && <>
          {/* Game Modes separator */}
          <div className="ap-sidebar-separator">Game Modes</div>

          {/* Game mode folders - special folders excluding __images__ */}
          {FOLDERS.filter(f => f.special && !f.separator && f.id !== '__images__').map(f => (
            <button
              key={f.id}
              className={`ap-folder-btn ap-folder-gamemode ${activeFolder === f.id ? 'active' : ''}`}
              onClick={() => setActiveFolder(f.id)}
            >
              <span className="ap-folder-icon">{f.icon}</span>
              <span className="ap-folder-label">{f.label}</span>
              <span className="ap-folder-count">{folderCounts[f.id] || 0}</span>
            </button>
          ))}

          {/* First Aid Journey — opens the new inline JourneyEditor in the main pane */}
          <button
            className={`ap-folder-btn ap-folder-gamemode ${activeFolder === '__journey__' ? 'active' : ''}`}
            onClick={() => setActiveFolder('__journey__')}
          >
            <span className="ap-folder-icon">🚑</span>
            <span className="ap-folder-label">First Aid Journey</span>
          </button>

          {/* Deactivated separator - renamed from Coming Soon */}
          <div className="ap-sidebar-separator">Deactivated</div>

          {/* Deactivated subjects */}
          {(() => {
            try {
              return FOLDERS.filter(f => {
                if (f.separator || f.special || f.onlyIn) return false;
                const folderSubject = Array.isArray(subjects) ? subjects.find(s =>
                  s.id === f.id || s.name?.toLowerCase() === f.id?.toLowerCase()
                ) : null;
                return folderSubject ? !folderSubject.active : f.comingSoon;
              }).map(f => (
                <button
                  key={f.id}
                  className={`ap-folder-btn ap-folder-cs ${activeFolder === f.id ? 'active' : ''} ${f.id !== 'all' ? `ap-folder-${f.id}` : 'ap-folder-all'}`}
                  onClick={() => setActiveFolder(f.id)}
                >
                  <span className="ap-folder-icon">{f.icon}</span>
                  <span className="ap-folder-label">{f.label}</span>
                  <span className="ap-folder-count">{folderCounts[f.id] || 0}</span>
                  <span className="ap-folder-cs-tag">Off</span>
                </button>
              ));
            } catch(e) {
              console.error('Deactivated subjects render error:', e);
              return <div style={{color:'red', padding:'10px'}}>Error loading deactivated subjects: {e.message}</div>;
            }
          })()}
          </>}

        </aside>

        {/* ── Main Content ─────────────────────────────────────────── */}
        <div className="ap-qm-main">
          {/* First Aid Journey: the new clean inline editor (subject → chapters → levels → inline questions) */}
          {activeFolder === '__journey__' ? <JourneyEditor /> : (<>

          {/* ════ DIFFICULTY LEVEL ═══════════════════════════════════ */}
          {view === 'difficulty' && (
            <div className="ap-difficulty-level">
              <div className="ap-breadcrumb">
                <span className="ap-bc-item">Question Manager</span>
                <span className="ap-bc-sep">›</span>
                <span className="ap-bc-item ap-bc-cur">{curFolder?.icon} {curFolder?.label}</span>
              </div>

              <div className="ap-toolbar">
                <div className="ap-toolbar-left">
                  <div className="ap-folder-heading">
                    <span className="ap-fh-icon">{curFolder?.icon}</span>
                    <span className="ap-fh-name">{curFolder?.label}</span>
                    <span className="ap-fh-count">{folderCounts[activeFolder] || 0} questions total</span>
                  </div>
                </div>
              </div>

              <div className="ap-diff-cards">
                <button
                  className="ap-diff-card ap-diff-card-easy"
                  onClick={() => {
                    setSelectedDifficulty('easy');
                    setView('topics');
                    setSearch('');
                    setGameModeFilter('all');
                    loadTopics(activeFolder, 'easy');
                  }}
                >
                  <div className="ap-dc-icon">😊</div>
                  <div className="ap-dc-title">Easy Mode</div>
                  <div className="ap-dc-count">{easyCount} question{easyCount !== 1 ? 's' : ''}</div>
                  <div className="ap-dc-sub">Straightforward clinical presentations</div>
                </button>

                <button
                  className="ap-diff-card ap-diff-card-hard"
                  onClick={() => {
                    setSelectedDifficulty('hard');
                    setView('topics');
                    setSearch('');
                    setGameModeFilter('all');
                    loadTopics(activeFolder, 'hard');
                  }}
                >
                  {hardCount === 0 && <div className="ap-dc-coming-soon">Coming Soon</div>}
                  <div className="ap-dc-icon">💀</div>
                  <div className="ap-dc-title">Hard Mode</div>
                  <div className="ap-dc-count">{hardCount} question{hardCount !== 1 ? 's' : ''}</div>
                  <div className="ap-dc-sub">Tricky and complex scenarios</div>
                </button>
              </div>
            </div>
          )}

          {/* ════ TOPIC LEVEL ════════════════════════════════════════ */}
          {view === 'topics' && (
            <div className="ap-topic-level">
              <div className="ap-breadcrumb">
                <span className="ap-bc-item">Question Manager</span>
                <span className="ap-bc-sep">›</span>
                <span
                  className="ap-bc-item ap-bc-link"
                  onClick={() => { setView('difficulty'); setSelectedDifficulty(null); setSelectedTopic(null); setTopics([]); setGroups([]); setTopicErr(''); setSearch(''); setGameModeFilter('all'); }}
                >{curFolder?.icon} {curFolder?.label}</span>
                <span className="ap-bc-sep">›</span>
                <span className="ap-bc-item ap-bc-cur">
                  {selectedDifficulty === 'easy' ? '😊 Easy Mode' : '💀 Hard Mode'}
                </span>
              </div>

              <div className="ap-toolbar">
                <div className="ap-toolbar-left">
                  <button className="ap-btn-back" onClick={() => { setView('difficulty'); setSelectedDifficulty(null); setSelectedTopic(null); setTopics([]); setGroups([]); setTopicErr(''); setSearch(''); setGameModeFilter('all'); }}>
                    ← Back
                  </button>
                  <div className="ap-folder-heading">
                    <span className="ap-fh-icon">{selectedDifficulty === 'easy' ? '😊' : '💀'}</span>
                    <span className={`ap-fh-name ap-fh-diff-${selectedDifficulty}`}>
                      {selectedDifficulty === 'easy' ? 'Easy Mode' : 'Hard Mode'}
                    </span>
                    <span className="ap-fh-count">{topics.length} topic{topics.length !== 1 ? 's' : ''}</span>
                  </div>
                </div>
                <div className="ap-toolbar-right">
                  {topicErr && <span className="ap-bulk-msg err">{topicErr}</span>}
                  <button className="ap-btn-sec" onClick={() => { setTopicErr(''); setGroupModal('create'); }}>
                    🗂️ New Group
                  </button>
                  <button className="ap-btn-pri" onClick={() => { setTopicErr(''); setTopicModal('create'); }}>
                    📁 New Topic
                  </button>
                </div>
              </div>

              {topicsLoading ? (
                <div className="ap-loading">Loading topics…</div>
              ) : topics.length === 0 && groups.length === 0 ? (
                <div className="ap-topic-empty">
                  <div className="ap-topic-empty-icon">📁</div>
                  <p>No topics yet for {curFolder?.label} {selectedDifficulty === 'hard' ? 'Hard Mode' : 'Easy Mode'}. Create one to get started.</p>
                  <button className="ap-btn-pri" onClick={() => { setTopicErr(''); setTopicModal('create'); }}>
                    📁 Create First Topic
                  </button>
                </div>
              ) : (
                <>
                  {groups.filter(g => !g.parent_group_id).map(g => {
                    const subGroups     = groups.filter(sg => sg.parent_group_id === g.id);
                    const directMembers = topics.filter(t => t.group_id === g.id);
                    const subMembers    = topics.filter(t => subGroups.some(sg => sg.id === t.group_id));
                    const allMembers    = directMembers.length + subMembers.length;
                    const qCount        = [...directMembers, ...subMembers].reduce((sum, t) => sum + (t.question_count || 0), 0);
                    return (
                      <div
                        key={g.id}
                        className={`ap-group-section ${dropTarget === g.id ? 'ap-drop-active' : ''}`}
                        {...dropZoneProps(g.id)}
                      >
                        <div className="ap-group-header">
                          <button
                            className="ap-group-chevron"
                            onClick={() => toggleGroup(g.id)}
                            title={collapsedGroups[g.id] ? 'Expand group' : 'Collapse group'}
                          >{collapsedGroups[g.id] ? '▸' : '▾'}</button>
                          <span className="ap-group-icon">🗂️</span>
                          <span className="ap-group-name">{g.name}</span>
                          <span className="ap-group-count">
                            {allMembers} topic{allMembers !== 1 ? 's' : ''}
                            {subGroups.length > 0 ? ` · ${subGroups.length} sub-folder${subGroups.length !== 1 ? 's' : ''}` : ''}
                            {' · '}{qCount} question{qCount !== 1 ? 's' : ''}
                          </span>
                          <div className="ap-group-actions">
                            <button
                              className="ap-add-subfolder-btn"
                              onClick={() => { setTopicErr(''); setGroupModal({ create: true, parentId: g.id, parentName: g.name }); }}
                              title={`Create a sub-folder inside ${g.name}`}
                            >📂 + Sub-folder</button>
                            <button
                              className="ap-topic-edit-btn"
                              onClick={() => { setTopicErr(''); setGroupModal(g); }}
                              title="Rename group"
                            >✏️</button>
                            <button
                              className="ap-topic-del-btn"
                              onClick={() => setDelGroup(g)}
                              title="Delete group (topics become ungrouped, sub-folders promoted)"
                            >🗑️</button>
                          </div>
                        </div>
                        {!collapsedGroups[g.id] && (
                          <>
                            {directMembers.length === 0 ? (
                              <div className="ap-group-empty-hint">
                                {subGroups.length === 0 ? 'Drag topics here' : 'Drag topics here, or into a sub-folder below'}
                              </div>
                            ) : (
                              <div className="ap-topic-grid">
                                {directMembers.map(renderTopicCard)}
                              </div>
                            )}
                            {subGroups.map(sg => {
                              const sgMembers = topics.filter(t => t.group_id === sg.id);
                              const sgQ = sgMembers.reduce((sum, t) => sum + (t.question_count || 0), 0);
                              return (
                                <div
                                  key={sg.id}
                                  className={`ap-subgroup-section ${dropTarget === sg.id ? 'ap-drop-active' : ''}`}
                                  {...dropZoneProps(sg.id)}
                                >
                                  <div className="ap-subgroup-header">
                                    <span className="ap-subgroup-icon">↳ 📂</span>
                                    <span className="ap-group-name">{sg.name}</span>
                                    <span className="ap-group-count">
                                      {sgMembers.length} topic{sgMembers.length !== 1 ? 's' : ''} · {sgQ} question{sgQ !== 1 ? 's' : ''}
                                    </span>
                                    <div className="ap-group-actions">
                                      <button
                                        className="ap-topic-edit-btn"
                                        onClick={() => { setTopicErr(''); setGroupModal(sg); }}
                                        title="Rename sub-folder"
                                      >✏️</button>
                                      <button
                                        className="ap-topic-del-btn"
                                        onClick={() => setDelGroup(sg)}
                                        title="Delete sub-folder (topics become ungrouped)"
                                      >🗑️</button>
                                    </div>
                                  </div>
                                  {sgMembers.length === 0 ? (
                                    <div className="ap-group-empty-hint">Drag topics here</div>
                                  ) : (
                                    <div className="ap-topic-grid">
                                      {sgMembers.map(renderTopicCard)}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </>
                        )}
                      </div>
                    );
                  })}

                  <div
                    className={`ap-ungrouped-zone ${dropTarget === 'ungrouped' ? 'ap-drop-active' : ''}`}
                    {...dropZoneProps('ungrouped')}
                  >
                    {groups.length > 0 && <div className="ap-ungrouped-label">Ungrouped topics</div>}
                    <div className="ap-topic-grid">
                      {topics.filter(t => !t.group_id).map(renderTopicCard)}
                    </div>
                  </div>
                </>
              )}

              <div className="ap-unassigned-row">
                <button
                  className="ap-unassigned-btn"
                  onClick={() => { setSelectedTopic('unassigned'); setView('questions'); setSearch(''); setGameModeFilter('all'); }}
                >
                  <span className="ap-unassigned-icon">📋</span>
                  <span className="ap-unassigned-label">Unassigned Questions</span>
                  <span className="ap-unassigned-count">{unassignedCount}</span>
                  <span className="ap-unassigned-arrow">→</span>
                </button>
              </div>
            </div>
          )}

          {/* ════ QUESTION LEVEL ═════════════════════════════════════ */}
          {view === 'questions' && (
            <>
              {/* A scoped tab skips the difficulty -> topic drill-down entirely
                  (see the activeFolder effect), so it has no difficulty or topic
                  to name — the full trail would read "Hard Mode › undefined". */}
              {isCatFolder(activeFolder) && scopeTag && (
                <div className="ap-breadcrumb">
                  {/* With no Back button here, this IS the way out of a subject:
                     back to every question in this bank, which is what the mode's
                     name means in a scoped tab. */}
                  <span
                    className="ap-bc-item ap-bc-link"
                    onClick={() => { setActiveFolder('all'); setSelectedTopic(null); setSearch(''); setGameModeFilter('all'); }}
                  >{scopeLabel}</span>
                  <span className="ap-bc-sep">›</span>
                  <span className="ap-bc-item ap-bc-cur">{curFolder?.icon} {curFolder?.label}</span>
                </div>
              )}
              {isCatFolder(activeFolder) && !scopeTag && (
                <div className="ap-breadcrumb">
                  <span className="ap-bc-item">Question Manager</span>
                  <span className="ap-bc-sep">›</span>
                  <span
                    className="ap-bc-item ap-bc-link"
                    onClick={() => { setView('difficulty'); setSelectedDifficulty(null); setSelectedTopic(null); setTopics([]); setGroups([]); setSearch(''); setGameModeFilter('all'); }}
                  >{curFolder?.icon} {curFolder?.label}</span>
                  <span className="ap-bc-sep">›</span>
                  <span
                    className="ap-bc-item ap-bc-link"
                    onClick={() => { setView('topics'); setSelectedTopic(null); setSearch(''); setGameModeFilter('all'); }}
                  >
                    {selectedDifficulty === 'easy' ? '😊 Easy Mode' : '💀 Hard Mode'}
                  </span>
                  <span className="ap-bc-sep">›</span>
                  <span className="ap-bc-item ap-bc-cur">
                    {selectedTopic === 'unassigned' ? '📋 Unassigned' : `📁 ${selectedTopic?.name}`}
                  </span>
                </div>
              )}

              {/* Anki Importer — a Question Manager tool. Hidden in a scoped view:
                  an .apkg import carries no game_modes tag, so anything it added
                  would land outside the very pool this tab exists to show. */}
              {activeFolder === 'all' && !scopeTag && (
                <div className="anki-importer">
                  <h3>📦 Import Anki Deck (.apkg)</h3>
                  <p className="admin-help-text">Upload an .apkg file to bulk import cards into your questions database.</p>

                  <div className="anki-upload-row">
                    <label className="anki-file-label">
                      {ankiFile ? `📁 ${ankiFile.name} (${(ankiFile.size / 1024 / 1024).toFixed(1)}MB)` : '📁 Choose .apkg file'}
                      <input
                        type="file"
                        accept=".apkg"
                        style={{display:'none'}}
                        onChange={e => { setAnkiFile(e.target.files[0]); setAnkiPreview(null); setAnkiResult(null); }}
                      />
                    </label>
                    {ankiFile && (
                      <>
                        <button
                          className="ap-btn-sec"
                          onClick={handleAnkiPreview}
                          disabled={ankiPreviewing}
                        >
                          {ankiPreviewing ? 'Loading...' : '👁 Preview'}
                        </button>
                        <button
                          className="ap-btn-pri"
                          onClick={handleAnkiImport}
                          disabled={ankiImporting}
                        >
                          {ankiImporting ? '⏳ Importing... (may take minutes)' : '📥 Import All'}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Preview */}
                  {ankiPreview && !ankiPreview.error && (
                    <div className="anki-preview">
                      <p className="anki-preview-stats">
                        📊 <strong>{ankiPreview.totalCards?.toLocaleString()}</strong> cards found
                        {ankiPreview.deckNames?.length > 0 && ` | Decks: ${ankiPreview.deckNames.slice(0,3).join(', ')}${ankiPreview.deckNames.length > 3 ? '...' : ''}`}
                      </p>
                      <p className="anki-preview-label">Sample cards:</p>
                      {ankiPreview.preview?.map((card, i) => (
                        <div className="anki-preview-card" key={i}>
                          <p className="anki-field-names">Fields: {card.fields?.join(' | ')}</p>
                          {card.values?.slice(0,2).map((val, j) => (
                            <p key={j} className="anki-field-value"><strong>{card.fields?.[j] || `Field ${j+1}`}:</strong> {val.substring(0,150)}{val.length > 150 ? '...' : ''}</p>
                          ))}
                          {card.tags && <p className="anki-tags">Tags: {card.tags}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {ankiPreview?.error && (
                    <div className="anki-error">❌ Preview error: {ankiPreview.error}</div>
                  )}

                  {/* Import Result */}
                  {ankiResult && (
                    <div className={`anki-result ${ankiResult.success ? 'anki-result--success' : 'anki-result--error'}`}>
                      {ankiResult.success ? (
                        <>
                          <p>✅ Import complete!</p>
                          <p>📥 Imported: <strong>{ankiResult.imported?.toLocaleString()}</strong></p>
                          <p>⏭ Skipped: <strong>{ankiResult.skipped}</strong></p>
                          {ankiResult.duplicate > 0 && <p>🔄 Duplicates: <strong>{ankiResult.duplicate}</strong></p>}
                          <p>📊 Total cards in deck: <strong>{ankiResult.total?.toLocaleString()}</strong></p>
                          {ankiResult.errors?.length > 0 && (
                            <details>
                              <summary>⚠️ {ankiResult.errors.length} errors</summary>
                              {ankiResult.errors.map((e, i) => <p key={i} style={{fontSize:'11px',color:'rgba(255,150,150,0.7)'}}>{e}</p>)}
                            </details>
                          )}
                        </>
                      ) : (
                        <p>❌ Import failed: {ankiResult.error}</p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="ap-toolbar">
                <div className="ap-toolbar-left">
                  {isCatFolder(activeFolder) && !scopeTag && (
                    <button className="ap-btn-back" onClick={() => { setView('topics'); setSelectedTopic(null); setSearch(''); setGameModeFilter('all'); }}>
                      ← Back
                    </button>
                  )}
                  <div className="ap-folder-heading">
                    <span className="ap-fh-icon">
                      {selectedTopic === 'unassigned' ? '📋' : selectedTopic ? '📁' : curFolder?.icon}
                    </span>
                    <span className="ap-fh-name">
                      {selectedTopic === 'unassigned' ? 'Unassigned' : selectedTopic ? selectedTopic.name : curFolder?.label}
                    </span>
                    <span className="ap-fh-count">{filtered.length}</span>
                  </div>
                  {/* Both filters are dead weight in a scoped tab: every row is
                      already the same mode, and the sidebar IS the subject
                      filter. Left to Question Manager, where they do work. */}
                  {!scopeTag && <>
                    <select
                      className="ap-gm-filter"
                      value={gameModeFilter}
                      onChange={e => setGameModeFilter(e.target.value)}
                    >
                      <option value="all">All Modes</option>
                      {GAME_MODES.map(gm => (
                        <option key={gm.id} value={gm.id}>{gm.icon} {gm.label}</option>
                      ))}
                    </select>
                    {/* Subject filter — same control as the mode filter beside it.
                        Options come from SUBJECTS (the FOLDERS-derived list the Add
                        Question dropdown also uses), so a new subject shows up in
                        both at once and the two can never drift apart. */}
                    <select
                      className="ap-gm-filter"
                      value={subjectFilter}
                      onChange={e => setSubjectFilter(e.target.value)}
                    >
                      <option value="all">All Subjects</option>
                      {SUBJECTS.map(id => {
                        const f = FOLDERS.find(fl => fl.id === id);
                        return <option key={id} value={id}>{f?.icon} {f?.label || id}</option>;
                      })}
                    </select>
                  </>}
                  <input
                    className="ap-search-input"
                    type="text"
                    placeholder="Search questions…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <div className="ap-toolbar-right">
                  {bulkMsg && (
                    <span className={`ap-bulk-msg ${bulkMsg.startsWith('✓') ? 'ok' : 'err'}`}>{bulkMsg}</span>
                  )}
                  {/* Question Manager's authoring tools (export, round-trip
                      copy/update, JSON import) belong to the whole bank. A mode
                      tab only needs the two ways to put questions IN it, so the
                      rest stay behind in the Manager rather than crowding this. */}
                  {!scopeTag && <>
                    <button
                      className="ap-btn-sec"
                      onClick={handleExportQuestions}
                      title={`Export ${filtered.length} question${filtered.length !== 1 ? 's' : ''} as JSON`}
                    >
                      📤 Export
                    </button>
                    <button
                      className="ap-btn-sec"
                      onClick={handleCopyQuestions}
                      title={`Copy ${filtered.length} question${filtered.length !== 1 ? 's' : ''} as editable ID-tagged text (round-trip)`}
                    >
                      📋 Copy Questions
                    </button>
                    <button
                      className="ap-btn-sec"
                      onClick={() => setUpdateParser(true)}
                      title="Paste edited questions back — updates by ID, adds new ones to this folder"
                    >
                      ♻️ Update Questions
                    </button>
                    <button className="ap-btn-sec" onClick={() => setImportModal(true)}>
                      📥 Bulk Import
                    </button>
                  </>}
                  {/* A bank tab takes a JSON file too: everything imported
                      here is tagged into this bank. */}
                  {scopeTag && (
                    <button className="ap-btn-sec" onClick={() => setImportModal(true)}>
                      📥 Bulk Import
                    </button>
                  )}
                  {/* Outside the !scopeTag block above: the mode tabs are
                      exactly where a bulk paste is checked, so this is the one
                      authoring tool they do need. */}
                  <button
                    className="ap-btn-sec"
                    onClick={handleExportOrderedList}
                    title={`Download all ${catQuestions.length} question${catQuestions.length !== 1 ? 's' : ''} in this folder as a numbered list — for checking which of a pasted batch made it in`}
                  >
                    🔢 Export in Order
                  </button>
                  <button className="ap-btn-sec" onClick={() => setShowParser(true)}>
                    📋 Paste &amp; Parse
                  </button>
                  <button className="ap-btn-pri" onClick={() => setModal('add')}>+ Add Question</button>
                </div>
              </div>

              {selectedBulk.size > 0 && (
                <div className="ap-bulk-actions">
                  <div className="ap-bulk-info">
                    <button className="ap-bulk-clear" onClick={() => setSelectedBulk(new Set())}>✕</button>
                    <span>{selectedBulk.size} question{selectedBulk.size !== 1 ? 's' : ''} selected</span>
                  </div>
                  <div className="ap-bulk-btns">
                    <button
                      className="ap-bulk-btn ap-bulk-btn--easy"
                      onClick={() => handleBulkDifficultyChange('easy')}
                      title="Set to Easy"
                    >
                      🟢 Set Easy
                    </button>
                    <button
                      className="ap-bulk-btn ap-bulk-btn--hard"
                      onClick={() => handleBulkDifficultyChange('hard')}
                      title="Set to Hard"
                    >
                      🔴 Set Hard
                    </button>
                    <div className="ap-bulk-move-wrap">
                      <button
                        className="ap-bulk-btn ap-bulk-btn--move"
                        onClick={() => setShowBulkMoveDropdown(v => !v)}
                      >
                        📁 Move to...
                      </button>
                      {showBulkMoveDropdown && (
                        <div className="ap-bulk-move-dropdown">
                          <p className="ap-bulk-move-label">SELECT DESTINATION:</p>
                          {topics.length > 0 && (
                            <>
                              <p className="ap-bulk-move-label" style={{marginTop: 8}}>TOPICS:</p>
                              {topics.map(t => (
                                <button
                                  key={t.id}
                                  className="ap-bulk-move-option"
                                  onClick={() => handleBulkMove(t.id, t.subject || activeFolder)}
                                >
                                  📁 {t.name}
                                </button>
                              ))}
                            </>
                          )}
                          <p className="ap-bulk-move-label" style={{marginTop: 8}}>SUBJECTS:</p>
                          {FOLDERS.filter(f => !f.special && !f.separator && !f.comingSoon).map(f => (
                            <button
                              key={f.id}
                              className="ap-bulk-move-option"
                              onClick={() => handleBulkMove(null, f.id)}
                            >
                              {f.icon} {f.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      className="ap-bulk-btn ap-bulk-btn--delete"
                      onClick={handleBulkDelete}
                    >
                      🗑 Delete {selectedBulk.size}
                    </button>
                  </div>
                </div>
              )}

              <div className="ap-table-wrap">
                <table className="ap-table">
                  <thead>
                    <tr>
                      <th style={{ width: 40, minWidth: 40, textAlign: 'center', padding: '4px 8px' }}>
                        <input
                          type="checkbox"
                          className="ap-checkbox"
                          checked={filtered.length > 0 && selectedBulk.size === filtered.length}
                          onChange={toggleSelectAll}
                          title="Select all"
                          style={{
                            width: '18px',
                            height: '18px',
                            cursor: 'pointer',
                            display: 'block',
                            visibility: 'visible',
                            opacity: '1',
                            position: 'static',
                            accentColor: 'rgba(200,165,60,0.9)',
                            flexShrink: 0
                          }}
                        />
                      </th>
                      <th className="ap-th-order">#</th>
                      <th>ID</th>
                      <th>Subject</th>
                      <th>Difficulty</th>
                      <th>Image</th>
                      {/* Game modes, topic and tower floor carry no information in
                          the Medworld view: every question there is tagged
                          medworld by definition, topics are unused, and a
                          tagged question is never a tower question. Three columns
                          of the same badge and two dashes. */}
                      {!scopeTag && <th>Game Modes</th>}
                      {!scopeTag && isCatFolder(activeFolder) && <th>Topic</th>}
                      {!scopeTag && <th>Tower Floor</th>}
                      <th>Question Preview</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(q => {
                      const topicForQ = topics.find(t => t.id === q.topic_id);
                      const qId      = q.id      ?? '?';
                      const qSubj    = q.subject  ?? '';
                      const qDiff    = q.difficulty || 'easy';
                      const qModes   = Array.isArray(q.game_modes) ? q.game_modes : [];
                      const preview  = q.question || '';  // guard against missing question field
                      const isSelected = selectedBulk.has(String(qId));
                      return (
                        <tr key={qId} className={isSelected ? 'ap-q-row--selected' : ''}>
                          <td className="ap-col-check" onClick={e => e.stopPropagation()} style={{width:'40px', minWidth:'40px', textAlign:'center', verticalAlign:'middle', padding:'4px 8px'}}>
                            <input
                              type="checkbox"
                              className="ap-checkbox"
                              checked={isSelected}
                              onChange={e => setSelectedBulk(prev => {
                                const next = new Set(prev);
                                e.target.checked ? next.add(String(qId)) : next.delete(String(qId));
                                return next;
                              })}
                              style={{
                                width: '18px',
                                height: '18px',
                                cursor: 'pointer',
                                display: 'block',
                                visibility: 'visible',
                                opacity: '1',
                                position: 'static',
                                accentColor: 'rgba(200,165,60,0.9)',
                                flexShrink: 0
                              }}
                            />
                          </td>
                          <td className="ap-td-order">{orderNumbers.get(String(qId)) ?? '—'}</td>
                          <td className="ap-td-id"><span className="ap-id-pill">{qId}</span></td>
                          <td>
                            <span className={`ap-badge ap-subj-${qSubj}`}>
                              {FOLDERS.find(f => f.id === qSubj)?.icon} {qSubj}
                            </span>
                          </td>
                          <td>
                            <span className={`ap-badge ap-diff-${qDiff}`}>
                              {qDiff}
                            </span>
                          </td>
                          <td className="ap-td-thumb" onClick={e => e.stopPropagation()}>
                            <div className="ap-rowdrop-wrap">
                              <RowImageDrop
                                questionId={q.id}
                                field="image_url"
                                label="Q"
                                url={q.image_url}
                                onUploaded={handleRowImageUploaded}
                              />
                              <RowImageDrop
                                questionId={q.id}
                                field="explanation_image_url"
                                label="Expl"
                                url={q.explanation_image_url}
                                onUploaded={handleRowImageUploaded}
                              />
                            </div>
                          </td>
                          {!scopeTag && (
                            <td className="ap-td-modes">
                              <div className="ap-gm-badges">
                                {qModes.map(mode => {
                                  const gm = GAME_MODES.find(g => g.id === mode);
                                  return gm ? (
                                    <span key={mode} className={`ap-gm-badge ap-gm-badge-${mode}`} title={gm.label}>
                                      {gm.icon}
                                    </span>
                                  ) : null;
                                })}
                              </div>
                            </td>
                          )}
                          {!scopeTag && isCatFolder(activeFolder) && (
                            <td className="ap-td-topic">
                              {topicForQ
                                ? <span className={`ap-topic-badge ap-tb-${activeFolder}`}>{topicForQ.name}</span>
                                : <span className="ap-topic-badge ap-tb-none">Unassigned</span>}
                            </td>
                          )}
                          {!scopeTag && (
                            <td className="ap-td-floor">
                              {qModes.includes('tower') && q.tower_floor
                                ? (
                                  <div className="ap-floor-cell">
                                    <span className="ap-floor-pill">🏰 {q.tower_floor}</span>
                                    <span className="ap-floor-zone">{getTowerZone(q.tower_floor)}</span>
                                  </div>
                                )
                                : <span className="ap-no-image">—</span>}
                            </td>
                          )}
                          <td className="ap-td-preview" title={preview}>
                            {preview.length > 80 ? preview.slice(0, 80) + '…' : preview}
                          </td>
                          <td>
                            <div className="ap-row-actions">
                              <button className="ap-edit-btn" onClick={() => setModal(q)}>Edit</button>
                              {isCatFolder(activeFolder) && topics.length > 0 && (
                                <select
                                  className="ap-move-select"
                                  value=""
                                  title="Move to topic"
                                  onChange={e => {
                                    const val = e.target.value;
                                    if (val === '__un__') handleMoveQuestion(q.id, null);
                                    else if (val) handleMoveQuestion(q.id, val);
                                  }}
                                >
                                  <option value="">Move…</option>
                                  {topics.filter(t => t.id !== q.topic_id).map(t => (
                                    <option key={t.id} value={t.id}>{t.name}</option>
                                  ))}
                                  {q.topic_id && <option value="__un__">↩ Unassign</option>}
                                </select>
                              )}
                              <button className="ap-del-btn" onClick={() => setDeleteId(q.id)}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={8 + (scopeTag ? 0 : 2) + (!scopeTag && isCatFolder(activeFolder) ? 1 : 0)} className="ap-empty">
                          {selectedTopic === 'unassigned'
                            ? 'All questions in this category are assigned to a topic.'
                            : selectedTopic
                            ? `No questions in "${selectedTopic?.name}" yet.`
                            : 'No questions in this category yet.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
          </>)}
        </div>
      </div>

      {topicModal && (
        <TopicModal
          topic={topicModal === 'create' ? null : topicModal}
          onSave={handleSaveTopic}
          onClose={() => { setTopicModal(null); setTopicErr(''); }}
          error={topicErr}
        />
      )}

      {delTopic && (
        <div className="ap-backdrop" onClick={() => setDelTopic(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">📁</div>
            <h3>Delete "{delTopic.name}"?</h3>
            <p>This topic folder will be removed. Questions won't be deleted.</p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDelTopic(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDeleteTopic}>Delete Topic</button>
            </div>
          </div>
        </div>
      )}

      {groupModal && (
        <GroupModal
          group={(groupModal === 'create' || groupModal?.create) ? null : groupModal}
          parentName={groupModal?.parentName}
          promote={!!groupModal?.promoteTopicId}
          onSave={handleSaveGroup}
          onClose={() => { setGroupModal(null); setTopicErr(''); }}
          error={topicErr}
        />
      )}

      {delGroup && (
        <div className="ap-backdrop" onClick={() => setDelGroup(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">🗂️</div>
            <h3>Delete "{delGroup.name}"?</h3>
            <p>Topics inside will become ungrouped (not deleted).</p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDelGroup(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDeleteGroup}>Delete Group</button>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <QuestionModal
          question={modal === 'add' ? null : modal}
          defaultSubject={activeFolder}
          defaultTopicId={selectedTopic && selectedTopic !== 'unassigned' ? selectedTopic.id : ''}
          defaultDifficulty={selectedDifficulty || 'easy'}
          topics={isCatFolder(activeFolder) ? topics : []}
          extraGameModes={scopeTag ? [scopeTag] : null}
          onSave={handleSaved}
          onClose={() => setModal(null)}
        />
      )}

      {deleteId !== null && (
        <DeleteConfirm
          questionId={deleteId}
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

      {importModal && (
        <BulkImportModal
          scopeTag={scopeTag}
          scopeLabel={scopeLabel}
          activeFolder={activeFolder}
          selectedTopic={selectedTopic}
          selectedDifficulty={selectedDifficulty}
          onImport={handleImportDone}
          onClose={() => setImportModal(false)}
        />
      )}

      {showParser && (
        <QuestionParser
          activeFolder={activeFolder}
          selectedTopic={selectedTopic}
          selectedDifficulty={selectedDifficulty}
          // Only the built-in bulk path writes `category`, so only it needs the
          // real-subject list to validate the active folder against.
          validSubjects={SUBJECTS}
          // id AND label, so a pasted "System: Cardiology" resolves as readily
          // as "System: cardiology".
          subjectOptions={SUBJECT_OPTIONS}
          defaultGameModes={scopeTag ? ['battle_royale', 'speed_race', 'trivia_pursuit', scopeTag] : undefined}
          onImport={handleImportDone}
          onClose={() => setShowParser(false)}
        />
      )}

      {/* Round-trip: Update Questions — reuses the parser, routes by [ID:] */}
      {updateParser && (
        <QuestionParser
          activeFolder={activeFolder}
          selectedTopic={selectedTopic}
          selectedDifficulty={selectedDifficulty}
          customImport={updateRoundTrip}
          onImport={handleUpdateDone}
          onClose={() => setUpdateParser(false)}
        />
      )}

      {/* Round-trip: Copy Questions — ID-tagged editable text to copy out */}
      {copyModal && (
        <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && setCopyModal(false)}>
          <div className="ap-modal" style={{ maxWidth: 720, width: '90%' }}>
            <div className="ap-modal-head">
              <h2>📋 Copy Questions</h2>
              <button className="ap-modal-x" onClick={() => setCopyModal(false)}>✕</button>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <p style={{ marginTop: 0, fontSize: 13, opacity: 0.85, lineHeight: 1.5 }}>
                {copyCount} question{copyCount !== 1 ? 's' : ''} from this folder, ID-tagged and editable.
                Paste into an editor, edit, then bring it back via <strong>♻️ Update Questions</strong>.
                Keep each <code>[ID: …]</code> line to <strong>update</strong> that exact question.
                To <strong>add</strong> a new one, start its block with a number (e.g. <code>1.</code>)
                and no <code>[ID:]</code> line — it&rsquo;s created in this folder.
              </p>
              <textarea
                style={{ width: '100%', minHeight: 320, fontFamily: 'monospace', fontSize: 13,
                         padding: 10, borderRadius: 8, boxSizing: 'border-box' }}
                readOnly
                value={copyText}
                onFocus={e => e.target.select()}
              />
            </div>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setCopyModal(false)}>Close</button>
              <button
                className="ap-btn-pri"
                onClick={async () => {
                  try { await navigator.clipboard.writeText(copyText); }
                  catch { /* clipboard may be blocked; textarea is still selectable */ }
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
              >
                {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// DAILY QUESTS PANEL
// ══════════════════════════════════════════════════════════════════════════════

const QUEST_ICONS = ['🎮', '❓', '⚔️', '🏆', '🔬', '💊', '🧠', '❤️', '🦠', '🔥', '📚', '⚡', '🏰'];
const QUEST_TYPES = [
  { id: 'play_games', label: 'Play X games' },
  { id: 'correct_answers', label: 'Answer X questions correctly' },
  { id: 'win_battle_royale', label: 'Win X Battle Royales' },
  { id: 'win_speed_race', label: 'Win X Speed Races' },
  { id: 'tower_floors', label: 'Complete X Tower floors' },
  { id: 'streak', label: 'Get X correct answers in a row' },
  { id: 'different_modes', label: 'Play X different game modes' },
];
const QUEST_DIFFICULTIES = ['easy', 'hard'];
const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function QuestModal({ quest, onSave, onClose }) {
  const isEdit = !!quest;
  const [form, setForm] = useState({
    name: quest?.name || '',
    description: quest?.description || '',
    icon: quest?.icon || '🎮',
    quest_type: quest?.quest_type || 'play_games',
    target: quest?.target || 1,
    coin_reward: quest?.coin_reward || 100,
    gem_reward: quest?.gem_reward || 0,
    xp_reward: quest?.xp_reward || 50,
    difficulty: quest?.difficulty || 'easy',
    active: quest?.active !== false,
    pinned_day: quest?.pinned_day ?? null,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function set(key, val) { setForm(f => ({ ...f, [key]: val })); }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) { setError('Quest name is required.'); return; }
    setSaving(true); setError('');
    try {
      const res = isEdit
        ? await apiCall(`/admin/quests/${quest.id}`, { method: 'PUT', body: JSON.stringify(form) })
        : await apiCall('/admin/quests', { method: 'POST', body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      onSave(data);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-modal" style={{ maxWidth: 600 }}>
        <div className="ap-modal-head">
          <h2>{isEdit ? 'Edit Quest' : 'Create New Quest'}</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="ap-qform">
          <div className="ap-row-2">
            <div className="ap-field">
              <label>Quest Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder="e.g. Play 3 games"
                maxLength={100}
                required
                autoFocus
              />
            </div>
            <div className="ap-field">
              <label>Icon</label>
              <select value={form.icon} onChange={e => set('icon', e.target.value)}>
                {QUEST_ICONS.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="ap-field">
            <label>Description (optional)</label>
            <input
              type="text"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Optional longer description"
              maxLength={200}
            />
          </div>

          <div className="ap-row-2">
            <div className="ap-field">
              <label>Quest Type</label>
              <select value={form.quest_type} onChange={e => set('quest_type', e.target.value)}>
                {QUEST_TYPES.map(t => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </div>
            <div className="ap-field">
              <label>Target Number</label>
              <input
                type="number"
                value={form.target}
                onChange={e => set('target', parseInt(e.target.value) || 1)}
                min={1}
                max={100}
              />
            </div>
          </div>

          <div className="ap-row-3">
            <div className="ap-field">
              <label>🪙 Coin Reward</label>
              <input
                type="number"
                value={form.coin_reward}
                onChange={e => set('coin_reward', parseInt(e.target.value) || 0)}
                min={0}
              />
            </div>
            <div className="ap-field">
              <label>💎 Gem Reward</label>
              <input
                type="number"
                value={form.gem_reward}
                onChange={e => set('gem_reward', parseInt(e.target.value) || 0)}
                min={0}
              />
            </div>
            <div className="ap-field">
              <label>✨ XP Reward</label>
              <input
                type="number"
                value={form.xp_reward}
                onChange={e => set('xp_reward', parseInt(e.target.value) || 0)}
                min={0}
              />
            </div>
          </div>

          <div className="ap-row-3">
            <div className="ap-field">
              <label>Difficulty</label>
              <select value={form.difficulty} onChange={e => set('difficulty', e.target.value)}>
                {QUEST_DIFFICULTIES.map(d => (
                  <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
                ))}
              </select>
            </div>
            <div className="ap-field">
              <label>Pin to Day</label>
              <select
                value={form.pinned_day ?? ''}
                onChange={e => set('pinned_day', e.target.value === '' ? null : parseInt(e.target.value))}
              >
                <option value="">Not pinned</option>
                {DAYS_OF_WEEK.map((day, i) => (
                  <option key={i} value={i}>{day}</option>
                ))}
              </select>
            </div>
            <div className="ap-field ap-field-toggle">
              <label>Active</label>
              <label className="ap-toggle">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={e => set('active', e.target.checked)}
                />
                <span className="ap-slider" />
              </label>
            </div>
          </div>

          {error && <div className="ap-err">{error}</div>}

          <div className="ap-modal-foot">
            <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="ap-btn-pri" disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Update Quest' : 'Create Quest'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function QuestsPanel() {
  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null); // null | 'create' | quest object
  const [deleteId, setDeleteId] = useState(null);
  const [todayQuests, setTodayQuests] = useState([]);
  const [previewLoading, setPreviewLoading] = useState(false);

  useEffect(() => { loadQuests(); }, []);

  async function loadQuests() {
    setLoading(true);
    try {
      const res = await apiCall('/admin/quests');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load quests');
      setQuests(data.quests || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  async function handleSave(savedQuest) {
    if (modal === 'create') {
      setQuests(qs => [savedQuest, ...qs]);
    } else {
      setQuests(qs => qs.map(q => q.id === savedQuest.id ? savedQuest : q));
    }
    setModal(null);
  }

  async function handleDelete() {
    try {
      const res = await apiCall(`/admin/quests/${deleteId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setQuests(qs => qs.filter(q => q.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleToggleActive(quest) {
    try {
      const res = await apiCall(`/admin/quests/${quest.id}`, {
        method: 'PUT',
        body: JSON.stringify({ active: !quest.active }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed');
      setQuests(qs => qs.map(q => q.id === quest.id ? data : q));
    } catch (err) {
      alert(err.message);
    }
  }

  async function loadTodayPreview() {
    setPreviewLoading(true);
    try {
      const res = await apiCall('/admin/daily-quests/preview');
      const data = await res.json();
      setTodayQuests(data.quests || []);
    } catch (err) {
      alert(err.message);
    }
    setPreviewLoading(false);
  }

  async function regenerateToday() {
    if (!confirm('Regenerate today\'s quests? This will randomly select 3 new quests for today.')) return;
    setPreviewLoading(true);
    try {
      const res = await apiCall('/admin/daily-quests/regenerate', { method: 'POST' });
      const data = await res.json();
      setTodayQuests(data.quests || []);
      alert(`Regenerated! ${data.quests?.length || 0} quests selected for today.`);
    } catch (err) {
      alert(err.message);
    }
    setPreviewLoading(false);
  }

  const activeCount = quests.filter(q => q.active).length;
  const getTypeLabel = (type) => QUEST_TYPES.find(t => t.id === type)?.label || type;

  if (loading) return <div className="ap-loading"><div className="ap-spinner" /></div>;

  return (
    <div className="ap-panel">
      <div className="ap-panel-head">
        <h2>📅 Daily Quests</h2>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="ap-btn-sec" onClick={loadTodayPreview} disabled={previewLoading}>
            {previewLoading ? 'Loading…' : '👁️ Preview Today'}
          </button>
          <button className="ap-btn-pri" onClick={() => setModal('create')}>
            + Create Quest
          </button>
        </div>
      </div>

      {error && <div className="ap-err">{error}</div>}

      {/* Today's Quests Preview */}
      {todayQuests.length > 0 && (
        <div className="ap-card" style={{ marginBottom: 24, background: '#f0fdf4', border: '2px solid #22c55e' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, color: '#166534' }}>🎯 Today's Active Quests ({new Date().toLocaleDateString()})</h3>
            <button className="ap-btn-sec" onClick={regenerateToday} disabled={previewLoading} style={{ fontSize: 12 }}>
              🔄 Regenerate
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {todayQuests.map(q => (
              <div key={q.id} style={{
                background: '#fff',
                border: '1px solid #86efac',
                borderRadius: 8,
                padding: 12,
              }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{q.icon}</div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{q.name}</div>
                <div style={{ fontSize: 12, color: '#666' }}>{getTypeLabel(q.quest_type)} ({q.target})</div>
                <div style={{ fontSize: 12, color: '#ca8a04', marginTop: 4 }}>
                  🪙 {q.coin_reward} {q.gem_reward > 0 && `💎 ${q.gem_reward}`} ✨ {q.xp_reward} XP
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="ap-stats-row" style={{ marginBottom: 24 }}>
        <div className="ap-stat-card">
          <div className="ap-stat-val">{quests.length}</div>
          <div className="ap-stat-label">Total Quests</div>
        </div>
        <div className="ap-stat-card">
          <div className="ap-stat-val">{activeCount}</div>
          <div className="ap-stat-label">Active Quests</div>
        </div>
        <div className="ap-stat-card">
          <div className="ap-stat-val">{quests.filter(q => q.difficulty === 'easy').length}</div>
          <div className="ap-stat-label">Easy</div>
        </div>
        <div className="ap-stat-card">
          <div className="ap-stat-val">{quests.filter(q => q.difficulty === 'hard').length}</div>
          <div className="ap-stat-label">Hard</div>
        </div>
      </div>

      {/* Quest Table */}
      {quests.length === 0 ? (
        <div className="ap-empty">
          <p>No quests created yet.</p>
          <button className="ap-btn-pri" onClick={() => setModal('create')}>Create First Quest</button>
        </div>
      ) : (
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th style={{ width: 50 }}>Icon</th>
                <th>Quest Name</th>
                <th>Type</th>
                <th>Target</th>
                <th>Rewards</th>
                <th>Difficulty</th>
                <th>Pinned</th>
                <th>Active</th>
                <th style={{ width: 100 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {quests.map(q => (
                <tr key={q.id} style={{ opacity: q.active ? 1 : 0.5 }}>
                  <td style={{ fontSize: 24, textAlign: 'center' }}>{q.icon}</td>
                  <td>
                    <strong>{q.name}</strong>
                    {q.description && <div style={{ fontSize: 12, color: '#666' }}>{q.description}</div>}
                  </td>
                  <td style={{ fontSize: 13 }}>{getTypeLabel(q.quest_type)}</td>
                  <td style={{ textAlign: 'center', fontWeight: 600 }}>{q.target}</td>
                  <td style={{ fontSize: 12 }}>
                    🪙 {q.coin_reward}
                    {q.gem_reward > 0 && <span> 💎 {q.gem_reward}</span>}
                    <span> ✨ {q.xp_reward}</span>
                  </td>
                  <td>
                    <span className={`ap-diff-badge ap-diff-${q.difficulty}`}>
                      {q.difficulty}
                    </span>
                  </td>
                  <td style={{ fontSize: 12 }}>
                    {q.pinned_day != null ? DAYS_OF_WEEK[q.pinned_day] : '—'}
                  </td>
                  <td>
                    <label className="ap-toggle">
                      <input
                        type="checkbox"
                        checked={q.active}
                        onChange={() => handleToggleActive(q)}
                      />
                      <span className="ap-slider" />
                    </label>
                  </td>
                  <td>
                    <button className="ap-btn-icon" onClick={() => setModal(q)} title="Edit">✏️</button>
                    <button className="ap-btn-icon ap-btn-danger" onClick={() => setDeleteId(q.id)} title="Delete">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Quest Modal */}
      {modal && (
        <QuestModal
          quest={modal === 'create' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="ap-backdrop" onClick={() => setDeleteId(null)}>
          <div className="ap-modal ap-modal-sm" onClick={e => e.stopPropagation()}>
            <h3>Delete Quest?</h3>
            <p>This cannot be undone.</p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Announcements Panel ────────────────────────────────────────────────────────

const ANN_CATEGORIES = ['Update', 'News', 'Maintenance', 'Event'];
const ANN_CAT_COLORS = { Update: '#3498db', News: '#9b59b6', Maintenance: '#e67e22', Event: '#27ae60' };

function AnnouncementModal({ announcement, onSave, onClose }) {
  const isEdit = !!announcement;
  const [form, setForm] = useState({
    title:    announcement?.title    || '',
    message:  announcement?.message  || '',
    category: announcement?.category || 'Update',
    pinned:   announcement?.pinned   || false,
    urgent:   announcement?.urgent   || false,
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  function set(key, val) { setForm(f => ({ ...f, [key]: val })); }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.message.trim()) { setError('Title and message are required.'); return; }
    setSaving(true); setError('');
    try {
      const res = isEdit
        ? await apiCall(`/admin/announcements/${announcement.id}`, { method: 'PUT', body: JSON.stringify(form) })
        : await apiCall('/admin/announcements', { method: 'POST', body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      onSave(data);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-modal ap-ann-modal">
        <div className="ap-modal-head">
          <h2>{isEdit ? 'Edit Announcement' : 'New Announcement'}</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="ap-qform">
          <div className="ap-field">
            <label>Title</label>
            <input
              type="text"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Announcement title…"
              maxLength={200}
              required
              autoFocus
            />
          </div>
          <div className="ap-field">
            <label>Message</label>
            <textarea
              value={form.message}
              onChange={e => set('message', e.target.value)}
              rows={6}
              placeholder="Write your message here…"
              required
            />
          </div>
          <div className="ap-row-3">
            <div className="ap-field">
              <label>Category</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}>
                {ANN_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="ap-field ap-field-toggle">
              <label>Pin to Top</label>
              <label className="ap-toggle">
                <input type="checkbox" checked={form.pinned} onChange={e => set('pinned', e.target.checked)} />
                <span className="ap-slider" />
              </label>
            </div>
            <div className="ap-field ap-field-toggle">
              <label>Mark Urgent</label>
              <label className="ap-toggle">
                <input type="checkbox" checked={form.urgent} onChange={e => set('urgent', e.target.checked)} />
                <span className="ap-slider" />
              </label>
            </div>
          </div>
          {error && <div className="ap-error">{error}</div>}
          <div className="ap-modal-foot">
            <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="ap-btn-pri" disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Post Announcement'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AnnouncementsPanel() {
  const [list,    setList]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState(null);
  const [delId,   setDelId]   = useState(null);
  const [error,   setError]   = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const res  = await apiCall('/api/announcements');
      const data = await res.json();
      setList(data.announcements || []);
    } catch { setError('Failed to load announcements.'); }
    setLoading(false);
  }

  async function handleDelete() {
    try {
      await apiCall(`/admin/announcements/${encodeURIComponent(delId)}`, { method: 'DELETE' });
      setList(a => a.filter(x => x.id !== delId));
    } catch { setError('Delete failed.'); }
    setDelId(null);
  }

  function handleSaved(saved) {
    setList(prev => {
      const idx = prev.findIndex(a => a.id === saved.id);
      if (idx >= 0) { const copy = [...prev]; copy[idx] = saved; return copy; }
      return [saved, ...prev];
    });
    setModal(null);
  }

  if (loading) return <div className="ap-loading">Loading announcements…</div>;

  return (
    <div className="ap-ann-panel">
      <div className="ap-ann-toolbar">
        <h2 className="ap-ann-title">📣 Announcements</h2>
        <button className="ap-btn-pri" onClick={() => setModal('new')}>+ New Announcement</button>
      </div>
      {error && <div className="ap-error">{error}</div>}

      <div className="ap-ann-list">
        {list.length === 0 && (
          <div className="ap-empty" style={{ textAlign: 'center', padding: 40 }}>
            No announcements yet. Create your first one!
          </div>
        )}
        {list.map(a => (
          <div key={a.id} className={`ap-ann-card${a.urgent ? ' ap-ann-urgent' : ''}${a.pinned ? ' ap-ann-pinned' : ''}`}>
            <div className="ap-ann-card-head">
              <div className="ap-ann-badges">
                {a.pinned && <span className="ap-ann-badge-pin">📌 Pinned</span>}
                {a.urgent && <span className="ap-ann-badge-urgent">🔴 Urgent</span>}
                <span className="ap-ann-badge-cat" style={{ background: ANN_CAT_COLORS[a.category] || '#555' }}>
                  {a.category}
                </span>
              </div>
              <div className="ap-ann-card-actions">
                <button className="ap-edit-btn" onClick={() => setModal(a)}>Edit</button>
                <button className="ap-del-btn" onClick={() => setDelId(a.id)}>Delete</button>
              </div>
            </div>
            <h3 className="ap-ann-card-title">{a.title}</h3>
            <p className="ap-ann-card-body">{a.message}</p>
            <div className="ap-ann-card-foot">
              <span className="ap-ann-card-date">
                {new Date(a.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <AnnouncementModal
          announcement={modal === 'new' ? null : modal}
          onSave={handleSaved}
          onClose={() => setModal(null)}
        />
      )}

      {delId !== null && (
        <DeleteConfirm
          questionId="this announcement"
          onConfirm={handleDelete}
          onCancel={() => setDelId(null)}
        />
      )}
    </div>
  );
}

// ── Guide Panel ────────────────────────────────────────────────────────────────
// Admin CRUD for the public /guide page (guide_sections). Mirrors the
// Announcements tab structure; video parsing reuses parseVideoUrlClient (the
// training-video regex) for the live preview — the server re-parses on save.

function GuideSectionModal({ section, onSave, onClose }) {
  const isEdit = !!section;
  const [form, setForm] = useState({
    title:      section?.title      || '',
    content:    section?.content    || '',
    video_url:  section?.video_url  || '',
    sort_order: section?.sort_order ?? 0,
  });
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  function set(key, val) { setForm(f => ({ ...f, [key]: val })); }

  const parsed = form.video_url.trim() ? parseVideoUrlClient(form.video_url) : null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required.'); return; }
    setSaving(true); setError('');
    try {
      const body = JSON.stringify({ ...form, sort_order: Number(form.sort_order) || 0 });
      const res = isEdit
        ? await apiCall(`/admin/guide-sections/${section.id}`, { method: 'PUT', body })
        : await apiCall('/admin/guide-sections', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      onSave(data);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="ap-modal ap-ann-modal">
        <div className="ap-modal-head">
          <h2>{isEdit ? 'Edit Guide Section' : 'New Guide Section'}</h2>
          <button className="ap-modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="ap-qform">
          <div className="ap-field">
            <label>Title</label>
            <input
              type="text"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Section title…"
              maxLength={200}
              required
              autoFocus
            />
          </div>
          <div className="ap-field">
            <label>Content</label>
            <textarea
              value={form.content}
              onChange={e => set('content', e.target.value)}
              rows={8}
              placeholder="Write the section text here… (plain text, line breaks are kept)"
            />
          </div>
          <div className="ap-field">
            <label>YouTube or Vimeo URL, optional</label>
            <input
              type="text"
              value={form.video_url}
              onChange={e => set('video_url', e.target.value)}
              placeholder="https://www.youtube.com/watch?v=…"
            />
          </div>

          {/* Live parse preview — same pattern as the Videos panel */}
          {form.video_url.trim() && (parsed ? (
            <div className="ap-video-preview">
              {parsed.video_type === 'youtube' ? (
                <img className="ap-video-thumb" src={`https://img.youtube.com/vi/${parsed.embed_id}/mqdefault.jpg`} alt="" />
              ) : (
                <div className="ap-video-thumb ap-video-thumb--placeholder">🎬</div>
              )}
              <span className={`ap-video-badge ap-video-badge--${parsed.video_type}`}>
                {parsed.video_type === 'youtube' ? '▶ YouTube' : '🎬 Vimeo'} · {parsed.embed_id}
              </span>
            </div>
          ) : (
            <div className="ap-video-invalid">⚠ Unrecognized link — it will be saved, but no video will embed until it's a valid YouTube/Vimeo URL</div>
          ))}

          <div className="ap-field">
            <label>Sort Order</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={e => set('sort_order', e.target.value)}
              placeholder="0"
            />
          </div>

          {error && <div className="ap-error">{error}</div>}
          <div className="ap-modal-foot">
            <button type="button" className="ap-btn-sec" onClick={onClose}>Cancel</button>
            <button type="submit" className="ap-btn-pri" disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Section'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function GuidePanel() {
  const [list,    setList]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState(null);
  const [delId,   setDelId]   = useState(null);
  const [error,   setError]   = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const res  = await apiCall('/api/guide-sections');
      const data = await res.json();
      setList(data.sections || []);
    } catch { setError('Failed to load guide sections.'); }
    setLoading(false);
  }

  async function handleDelete() {
    try {
      await apiCall(`/admin/guide-sections/${encodeURIComponent(delId)}`, { method: 'DELETE' });
      setList(a => a.filter(x => x.id !== delId));
    } catch { setError('Delete failed.'); }
    setDelId(null);
  }

  function handleSaved(saved) {
    setList(prev => {
      const idx  = prev.findIndex(s => s.id === saved.id);
      const copy = idx >= 0 ? prev.map(s => (s.id === saved.id ? saved : s)) : [...prev, saved];
      // Keep the list in public display order (sort_order asc, created_at asc)
      return copy.sort((a, b) =>
        (a.sort_order - b.sort_order) ||
        (new Date(a.created_at) - new Date(b.created_at)));
    });
    setModal(null);
  }

  if (loading) return <div className="ap-loading">Loading guide sections…</div>;

  return (
    <div className="ap-ann-panel">
      <div className="ap-ann-toolbar">
        <h2 className="ap-ann-title">📖 Guide</h2>
        <button className="ap-btn-pri" onClick={() => setModal('new')}>+ New Section</button>
      </div>
      {error && <div className="ap-error">{error}</div>}

      <div className="ap-ann-list">
        {list.length === 0 && (
          <div className="ap-empty" style={{ textAlign: 'center', padding: 40 }}>
            No guide sections yet. Create the first one!
          </div>
        )}
        {list.map(s => (
          <div key={s.id} className="ap-ann-card">
            <div className="ap-ann-card-head">
              <div className="ap-ann-badges">
                <span className="ap-ann-badge-cat" style={{ background: '#555' }}>#{s.sort_order}</span>
                {s.video_embed_id && (
                  <span className={`ap-video-badge ap-video-badge--${s.video_type}`}>
                    {s.video_type === 'youtube' ? '▶ YouTube' : '🎬 Vimeo'}
                  </span>
                )}
                {s.video_url && !s.video_embed_id && (
                  <span className="ap-ann-badge-urgent">⚠ Video link not recognized</span>
                )}
              </div>
              <div className="ap-ann-card-actions">
                <button className="ap-edit-btn" onClick={() => setModal(s)}>Edit</button>
                <button className="ap-del-btn" onClick={() => setDelId(s.id)}>Delete</button>
              </div>
            </div>
            <h3 className="ap-ann-card-title">{s.title}</h3>
            <p className="ap-ann-card-body">
              {(s.content || '').slice(0, 160)}{(s.content || '').length > 160 ? '…' : ''}
            </p>
          </div>
        ))}
      </div>

      {modal && (
        <GuideSectionModal
          section={modal === 'new' ? null : modal}
          onSave={handleSaved}
          onClose={() => setModal(null)}
        />
      )}

      {delId !== null && (
        <DeleteConfirm
          questionId="this guide section"
          onConfirm={handleDelete}
          onCancel={() => setDelId(null)}
        />
      )}
    </div>
  );
}

// ── Subjects Panel ─────────────────────────────────────────────────────────────

const MIN_QUESTIONS_TO_ACTIVATE = 5;

function SubjectCard({ subject, qCount, onToggle, saving, onMerge }) {
  const folder  = FOLDERS.find(f => f.id === subject.id);
  const icon    = folder?.icon || subject.icon || '📚';
  const hasEnough = qCount >= MIN_QUESTIONS_TO_ACTIVATE;

  let badgeLabel, badgeCls;
  if (subject.active)    { badgeLabel = 'Active';      badgeCls = 'sj-badge-active';   }
  else if (qCount === 0) { badgeLabel = 'Coming Soon'; badgeCls = 'sj-badge-cs';       }
  else if (!hasEnough)   { badgeLabel = 'Low Content'; badgeCls = 'sj-badge-low';      }
  else                   { badgeLabel = 'Inactive';    badgeCls = 'sj-badge-inactive'; }

  return (
    <div className={`sj-card ${subject.active ? 'sj-card-on' : 'sj-card-off'}`}>
      <div className="sj-card-left">
        <span className="sj-icon">{icon}</span>
        <div className="sj-info">
          <span className="sj-name">{subject.name}</span>
          <div className="sj-meta">
            <span className="sj-qcount">{qCount} question{qCount !== 1 ? 's' : ''}</span>
            <span className={`sj-badge ${badgeCls}`}>{badgeLabel}</span>
          </div>
          {!subject.active && qCount === 0 && (
            <div className="sj-warn">⚠️ Add at least {MIN_QUESTIONS_TO_ACTIVATE} questions before activating</div>
          )}
          {!subject.active && qCount > 0 && !hasEnough && (
            <div className="sj-warn">⚠️ Add {MIN_QUESTIONS_TO_ACTIVATE - qCount} more question{MIN_QUESTIONS_TO_ACTIVATE - qCount !== 1 ? 's' : ''} before activating</div>
          )}
        </div>
      </div>
      <div className="sj-card-right">
        {/* Two subjects that mean the same thing: fold one into the other
            rather than hiding it and its questions with it. */}
        {onMerge && qCount > 0 && (
          <button
            type="button"
            className="sj-merge-btn"
            onClick={onMerge}
            title={`Move all ${qCount} questions into another subject`}
          >
            ⇄ Merge
          </button>
        )}
        <span className="sj-toggle-label">{subject.active ? 'On' : 'Off'}</span>
        <label className={`ap-toggle${saving ? ' sj-saving' : ''}`} title={saving ? 'Saving…' : (subject.active ? 'Deactivate subject' : 'Activate subject')}>
          <input
            type="checkbox"
            checked={!!subject.active}
            disabled={saving}
            onChange={onToggle}
          />
          <span className="ap-slider" />
        </label>
      </div>
    </div>
  );
}

function SubjectsPanel({ subjects, setSubjects }) {
  const [questions, setQuestions] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState({});
  const [error,     setError]     = useState('');

  useEffect(() => {
    Promise.all([
      apiCall('/api/subjects').then(r => r.json()),
      apiCall('/admin/questions').then(r => r.json()),
    ])
      .then(([subData, qData]) => {
        setSubjects(subData.subjects || []);
        setQuestions(qData.questions || []);
      })
      .catch(() => setError('Failed to load data.'))
      .finally(() => setLoading(false));
  }, [setSubjects]);

  function qCount(subjectId) {
    return questions.filter(q => q.subject === subjectId).length;
  }

  // Merging is how two subjects that mean the same thing (a "Haematology" and
  // a "Haematology & Oncology") become one without hiding the questions filed
  // under the loser.
  const [merge, setMerge] = useState(null);   // { from } while the picker is open
  const [mergeTo, setMergeTo] = useState('');
  const [merging, setMerging] = useState(false);
  const [mergeMsg, setMergeMsg] = useState('');

  async function doMerge() {
    if (!merge || !mergeTo || merging) return;
    setMerging(true);
    setError('');
    try {
      const res = await apiCall('/admin/subjects/merge', {
        method: 'POST',
        body: JSON.stringify({ from: merge.from, to: mergeTo }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Merge failed');
      setQuestions(qs => qs.map(q => (q.subject === merge.from ? { ...q, subject: mergeTo } : q)));
      setMergeMsg(`Moved ${data.moved} question${data.moved === 1 ? '' : 's'} into ${mergeTo}.`);
      setMerge(null);
      setMergeTo('');
    } catch (err) {
      setError(err.message);
    }
    setMerging(false);
  }

  async function toggleSubject(id, currentActive) {
    setSaving(s => ({ ...s, [id]: true }));
    setError('');
    try {
      const res  = await apiCall(`/admin/subjects/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body:   JSON.stringify({ active: !currentActive }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed');
      setSubjects(prev => prev.map(s => s.id === data.id ? { ...s, active: data.active } : s));
    } catch (err) {
      setError(err.message);
    }
    setSaving(s => ({ ...s, [id]: false }));
  }

  if (loading) return <div className="ap-loading">Loading subjects…</div>;

  const activeList   = subjects.filter(s =>  s.active);
  const inactiveList = subjects.filter(s => !s.active);
  const totalQ       = questions.length;

  return (
    <div className="sj-panel">
      {error && <div className="ap-error" style={{ marginBottom: 16 }}>{error}</div>}
      {mergeMsg && <div className="ap-success" style={{ marginBottom: 16 }}>{mergeMsg}</div>}

      {merge && (
        <div className="ap-backdrop" onClick={() => setMerge(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">⇄</div>
            <h3>Merge “{merge.from}” into another subject</h3>
            <p>
              All <strong>{qCount(merge.from)}</strong> of its questions move to the subject you
              pick. Nothing is deleted, and “{merge.from}” stays in this list — switch it off
              afterwards to take it out of the games.
            </p>
            <select
              className="ap-reel-rowcat"
              value={mergeTo}
              onChange={e => setMergeTo(e.target.value)}
              style={{ maxWidth: 'none', width: '100%', padding: '10px 12px', margin: '6px 0 4px' }}
            >
              <option value="">Choose the subject to keep…</option>
              {subjects.filter(s => s.id !== merge.from).map(s => (
                <option key={s.id} value={s.id}>{s.name || s.id} ({qCount(s.id)})</option>
              ))}
            </select>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setMerge(null)}>Cancel</button>
              <button className="ap-btn-pri" disabled={!mergeTo || merging} onClick={doMerge}>
                {merging ? 'Moving…' : `Move ${qCount(merge.from)} questions`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="sj-summary">
        <div className="sj-sum-stat">
          <span className="sj-sum-val" style={{ color: '#2ecc71' }}>{activeList.length}</span>
          <span className="sj-sum-lbl">active subjects</span>
        </div>
        <div className="sj-sum-div" />
        <div className="sj-sum-stat">
          <span className="sj-sum-val">{subjects.length}</span>
          <span className="sj-sum-lbl">total subjects</span>
        </div>
        <div className="sj-sum-div" />
        <div className="sj-sum-stat">
          <span className="sj-sum-val">{totalQ}</span>
          <span className="sj-sum-lbl">total questions</span>
        </div>
        <div className="sj-sum-hint">
          Toggle subjects on to make them selectable in-game. Subjects need at least {MIN_QUESTIONS_TO_ACTIVATE} questions to go live.
        </div>
      </div>

      {/* Active */}
      <div className="sj-section">
        <div className="sj-section-hd">
          <span className="sj-section-dot sj-dot-active" />
          <span className="sj-section-title">Active Subjects</span>
          <span className="sj-section-count">{activeList.length}</span>
        </div>
        <p className="sj-section-desc">These subjects appear as selectable options in-game right now.</p>
        <div className="sj-list">
          {activeList.length === 0 && (
            <div className="ap-empty" style={{ padding: 24 }}>No active subjects yet. Toggle a subject below to make it available to players.</div>
          )}
          {activeList.map(s => (
            <SubjectCard
              key={s.id}
              subject={s}
              qCount={qCount(s.id)}
              saving={!!saving[s.id]}
              onToggle={() => toggleSubject(s.id, s.active)}
              onMerge={() => { setMergeMsg(''); setMerge({ from: s.id }); }}
            />
          ))}
        </div>
      </div>

      {/* Inactive */}
      <div className="sj-section">
        <div className="sj-section-hd">
          <span className="sj-section-dot sj-dot-inactive" />
          <span className="sj-section-title">Coming Soon / Inactive</span>
          <span className="sj-section-count">{inactiveList.length}</span>
        </div>
        <p className="sj-section-desc">Greyed out for players. Add questions then toggle on to activate.</p>
        <div className="sj-list">
          {inactiveList.map(s => (
            <SubjectCard
              key={s.id}
              subject={s}
              qCount={qCount(s.id)}
              saving={!!saving[s.id]}
              onToggle={() => toggleSubject(s.id, s.active)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Videos Panel ───────────────────────────────────────────────────────────────

// Client-side copy of the server's parseVideoUrl — live preview only.
// The server re-validates authoritatively on POST/PUT.
function parseVideoUrlClient(url) {
  if (typeof url !== 'string') return null;
  const s = url.trim();
  let m = s.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtube\.com\/shorts\/|youtube\.com\/embed\/|youtu\.be\/)([\w-]{11})/i);
  if (m) return { video_type: 'youtube', embed_id: m[1] };
  m = s.match(/vimeo\.com\/(?:video\/)?(\d{6,12})/i);
  if (m) return { video_type: 'vimeo', embed_id: m[1] };
  return null;
}

const VIDEO_CATEGORIES = FOLDERS.filter(f => !f.special && !f.separator && !f.onlyIn && f.id !== 'all');

function VideosPanel() {
  const [videos,   setVideos]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');
  const [deleteVid, setDeleteVid] = useState(null); // video object
  const [editing,  setEditing]  = useState(null);   // null | video object
  const [saving,   setSaving]   = useState(false);

  // form fields
  const [title,      setTitle]      = useState('');
  const [url,        setUrl]        = useState('');
  const [attachMode, setAttachMode] = useState('category'); // 'category' | 'topic'
  const [category,   setCategory]   = useState(VIDEO_CATEGORIES[0]?.id || '');
  const [difficulty, setDifficulty] = useState('easy');
  const [topicId,    setTopicId]    = useState('');
  const [formTopics, setFormTopics] = useState([]);

  // One cached fetch per category, shared by the form's topic dropdown and the
  // list's topic-name labels. The promise is cached immediately so concurrent
  // callers never duplicate a request for the same category.
  const topicsCacheRef = useRef(new Map()); // category -> Promise<topics[]> | topics[]
  const [topicNameById, setTopicNameById] = useState(new Map());

  async function getTopicsForCategory(cat) {
    const cache = topicsCacheRef.current;
    if (cache.has(cat)) return cache.get(cat);
    const promise = (async () => {
      const res  = await apiCall(`/admin/topics?category=${encodeURIComponent(cat)}`);
      const data = await res.json();
      const topics = data.topics || [];
      setTopicNameById(prev => {
        const next = new Map(prev);
        topics.forEach(t => next.set(t.id, t.name));
        return next;
      });
      return topics;
    })();
    cache.set(cat, promise);
    return promise;
  }

  useEffect(() => { loadVideos(); }, []);

  async function loadVideos() {
    setLoading(true);
    try {
      const res = await apiCall('/admin/videos');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load videos');
      setVideos(data.videos || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  // Resolve topic names for topic-attached videos in the list (cache dedupes)
  useEffect(() => {
    const cats = [...new Set(videos.filter(v => v.topic_id && v.category).map(v => v.category))];
    cats.forEach(c => { getTopicsForCategory(c).catch(() => {}); });
  }, [videos]);

  // Populate the form's topic dropdown when in topic mode
  useEffect(() => {
    if (attachMode !== 'topic' || !category) { setFormTopics([]); return; }
    let stale = false;
    getTopicsForCategory(category)
      .then(ts => {
        if (stale) return;
        const filtered = ts.filter(t => (t.difficulty || 'easy') === difficulty);
        setFormTopics(filtered);
        setTopicId(cur => filtered.some(t => t.id === cur) ? cur : '');
      })
      .catch(() => { if (!stale) setFormTopics([]); });
    return () => { stale = true; };
  }, [attachMode, category, difficulty]);

  function resetForm() {
    setEditing(null);
    setTitle('');
    setUrl('');
    setTopicId('');
  }

  function startEdit(v) {
    setError('');
    setEditing(v);
    setTitle(v.title);
    setUrl(v.url);
    if (v.topic_id) {
      setAttachMode('topic');
      setCategory(v.category || VIDEO_CATEGORIES[0]?.id || '');
      setDifficulty(v.difficulty || 'easy');
      setTopicId(v.topic_id);
    } else {
      setAttachMode('category');
      setCategory(v.category || VIDEO_CATEGORIES[0]?.id || '');
      setDifficulty(v.difficulty || 'easy');
      setTopicId('');
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      let res, data;
      if (editing) {
        // PUT changed fields only — url triggers server-side re-parse,
        // attachment fields only when the attachment was actually touched
        const body = {};
        if (title.trim() !== editing.title) body.title = title.trim();
        if (url.trim()   !== editing.url)   body.url   = url.trim();
        if (attachMode === 'topic') {
          if (topicId !== (editing.topic_id || '')) body.topic_id = topicId;
        } else if (editing.topic_id || category !== editing.category || difficulty !== editing.difficulty) {
          body.topic_id   = null;
          body.category   = category;
          body.difficulty = difficulty;
        }
        if (Object.keys(body).length === 0) { resetForm(); setSaving(false); return; }
        res  = await apiCall(`/admin/videos/${editing.id}`, { method: 'PUT', body: JSON.stringify(body) });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to save video');
        setVideos(vs => vs.map(v => v.id === editing.id ? data : v));
      } else {
        const body = attachMode === 'topic'
          ? { title: title.trim(), url: url.trim(), topic_id: topicId }
          : { title: title.trim(), url: url.trim(), category, difficulty };
        res  = await apiCall('/admin/videos', { method: 'POST', body: JSON.stringify(body) });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to add video');
        setVideos(vs => [...vs, data]);
      }
      resetForm();
    } catch (err) { setError(err.message); }
    setSaving(false);
  }

  async function handleDelete() {
    setError('');
    try {
      const res  = await apiCall(`/admin/videos/${deleteVid.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete video');
      setVideos(vs => vs.filter(v => v.id !== deleteVid.id));
      setDeleteVid(null);
    } catch (err) { setError(err.message); setDeleteVid(null); }
  }

  const parsed = parseVideoUrlClient(url);
  const canSave = !saving && title.trim() && parsed && (attachMode === 'category' || topicId);
  const capDiff = (d) => d === 'hard' ? 'Hard' : 'Easy';
  const folderFor = (id) => FOLDERS.find(f => f.id === id);

  // Group list by category
  const byCategory = videos.reduce((acc, v) => {
    const key = v.category || 'uncategorized';
    (acc[key] = acc[key] || []).push(v);
    return acc;
  }, {});

  if (loading) return <div className="ap-loading"><div className="ap-spinner" /></div>;

  return (
    <div className="ap-panel">
      <div className="ap-panel-head">
        <h2>🎬 Training Grounds Videos</h2>
      </div>

      {error && <div className="ap-error">{error}</div>}

      {/* Add / edit form */}
      <form onSubmit={handleSave} className="ap-qform ap-video-form">
        <h3 className="ap-video-form-title">{editing ? `✏️ Edit "${editing.title}"` : '➕ Add Video'}</h3>
        <div className="ap-field">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. P-Values Explained"
            maxLength={200}
          />
        </div>
        <div className="ap-field">
          <label>Video URL (YouTube or Vimeo)</label>
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=…"
          />
        </div>

        {/* Live parse preview */}
        {url.trim() && (parsed ? (
          <div className="ap-video-preview">
            {parsed.video_type === 'youtube' ? (
              <img className="ap-video-thumb" src={`https://img.youtube.com/vi/${parsed.embed_id}/mqdefault.jpg`} alt="" />
            ) : (
              <div className="ap-video-thumb ap-video-thumb--placeholder">🎬</div>
            )}
            <span className={`ap-video-badge ap-video-badge--${parsed.video_type}`}>
              {parsed.video_type === 'youtube' ? '▶ YouTube' : '🎬 Vimeo'} · {parsed.embed_id}
            </span>
          </div>
        ) : (
          <div className="ap-video-invalid">⚠ Unrecognized link — only YouTube and Vimeo are supported</div>
        ))}

        {/* Attachment picker */}
        <div className="ap-field">
          <label>Attach to</label>
          <div className="ap-attach-toggle">
            <button type="button" className={attachMode === 'category' ? 'active' : ''} onClick={() => setAttachMode('category')}>
              📚 Whole category
            </button>
            <button type="button" className={attachMode === 'topic' ? 'active' : ''} onClick={() => setAttachMode('topic')}>
              📁 Specific topic
            </button>
          </div>
        </div>
        <div className="ap-video-attach-row">
          <div className="ap-field">
            <label>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {VIDEO_CATEGORIES.map(f => <option key={f.id} value={f.id}>{f.icon} {f.label}</option>)}
            </select>
          </div>
          <div className="ap-field">
            <label>Difficulty</label>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
              <option value="easy">😊 Easy</option>
              <option value="hard">💀 Hard</option>
            </select>
          </div>
          {attachMode === 'topic' && (
            <div className="ap-field">
              <label>Topic</label>
              <select value={topicId} onChange={e => setTopicId(e.target.value)} disabled={formTopics.length === 0}>
                <option value="">{formTopics.length === 0 ? 'No topics for this category/difficulty' : '— Select topic —'}</option>
                {formTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          )}
        </div>

        <div className="ap-video-form-actions">
          {editing && <button type="button" className="ap-btn-sec" onClick={() => { setError(''); resetForm(); }}>Cancel</button>}
          <button type="submit" className="ap-btn-pri" disabled={!canSave}>
            {saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Video'}
          </button>
        </div>
      </form>

      {/* Videos list grouped by category */}
      {videos.length === 0 ? (
        <div className="ap-topic-empty">
          <div className="ap-topic-empty-icon">🎬</div>
          <p>No videos yet. Paste a YouTube or Vimeo link above to add the first one.</p>
        </div>
      ) : (
        Object.keys(byCategory).sort().map(cat => {
          const folder = folderFor(cat);
          return (
            <div className="ap-video-group" key={cat}>
              <h3 className="ap-video-group-head">{folder?.icon || '📂'} {folder?.label || cat}</h3>
              {byCategory[cat].map(v => (
                <div className="ap-video-row" key={v.id}>
                  {v.video_type === 'youtube' ? (
                    <img className="ap-video-thumb" src={`https://img.youtube.com/vi/${v.embed_id}/mqdefault.jpg`} alt="" />
                  ) : (
                    <div className="ap-video-thumb ap-video-thumb--placeholder">🎬</div>
                  )}
                  <div className="ap-video-row-info">
                    <span className="ap-video-row-title">{v.title}</span>
                    <span className="ap-video-row-attach">
                      {v.topic_id
                        ? `📁 ${topicNameById.get(v.topic_id) || 'topic'} · ${capDiff(v.difficulty)}`
                        : `📚 Category · ${capDiff(v.difficulty)}`}
                    </span>
                  </div>
                  <span className={`ap-video-badge ap-video-badge--${v.video_type}`}>
                    {v.video_type === 'youtube' ? '▶ YouTube' : '🎬 Vimeo'}
                  </span>
                  <div className="ap-video-row-actions">
                    <button className="ap-topic-edit-btn" onClick={() => startEdit(v)} title="Edit">✏️</button>
                    <button className="ap-topic-del-btn" onClick={() => setDeleteVid(v)} title="Delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          );
        })
      )}

      {deleteVid && (
        <div className="ap-backdrop" onClick={() => setDeleteVid(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">🎬</div>
            <h3>Delete "{deleteVid.title}"?</h3>
            <p>The video link will be removed. Nothing happens to the topic or its questions.</p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDeleteVid(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDelete}>Delete Video</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Shorts Panel (new dashboard Shorts feed, stage 2a) ─────────────────────────
// Clones the Videos panel patterns. Uses the SHARED parseShortUrl helper
// (client/src/utils/shortEmbeds.js) for the live preview; the server
// re-validates authoritatively on POST/PUT. Previews stay light: thumbnail +
// open link only — no embeds in the admin bundle.

/**
 * Reel categories — the tabs on /reels ("AI News", "Medical Memes", …).
 *
 * A short stores the category SLUG, so renaming a category keeps its videos and
 * deleting one only removes the tab: the videos stay in the feed under "All".
 * That is why the slug is fixed at creation and never follows the name.
 */
function ReelCategoriesPanel({ categories, unavailable, reload }) {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function add(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true); setError('');
    try {
      const res = await apiCall('/admin/reel-categories', {
        method: 'POST',
        body: JSON.stringify({ name: name.trim(), icon: icon.trim(), sort_order: categories.length }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add category');
      setName(''); setIcon('');
      reload();
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function patch(row, updates) {
    setBusy(true); setError('');
    try {
      const res = await apiCall(`/admin/reel-categories/${row.id}`, { method: 'PUT', body: JSON.stringify(updates) });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed to save');
      reload();
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function remove(row) {
    if (!window.confirm(`Remove the "${row.name}" tab? Its videos stay in the feed under All.`)) return;
    setBusy(true); setError('');
    try {
      const res = await apiCall(`/admin/reel-categories/${row.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed to delete');
      reload();
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  if (unavailable) {
    return (
      <div className="rl-card">
        <h3 className="rl-card-title">🏷️ Categories</h3>
        <div className="je-imglib-warn">
          The <code>reel_categories</code> and <code>reel_sources</code> tables have not been
          created yet — run the block at the end of <code>server/schema.sql</code> in Supabase.
        </div>
      </div>
    );
  }

  return (
    <div className="rl-card">
      <h3 className="rl-card-title">🏷️ Categories ({categories.length})</h3>
      <p className="ap-section-subtitle">
        The tabs across the top of the Reels page. A tab only appears to players once it
        has videos in it.
      </p>
      {error && <div className="ap-error">{error}</div>}

      <form className="ap-reel-catform" onSubmit={add}>
        <input
          type="text" value={icon} onChange={e => setIcon(e.target.value)}
          className="ap-reel-icon" placeholder="🤖" maxLength={4} title="Optional emoji"
        />
        <input
          type="text" value={name} onChange={e => setName(e.target.value)}
          placeholder="e.g. AI News, Medical Memes, Medic Shorts" maxLength={40}
        />
        <button type="submit" className="ap-btn-pri" disabled={busy || !name.trim()}>Add</button>
      </form>

      {categories.map((c, idx) => (
        <div className="rl-row" key={c.id} style={c.active ? undefined : { opacity: 0.5 }}>
          <div className="rl-row-thumb rl-row-thumb--icon">{c.icon || '🏷️'}</div>
          <div className="rl-row-main">
            <span className="rl-row-title">{c.name}</span>
            <span className="rl-row-link">{c.slug}</span>
          </div>
          <div className="rl-row-actions">
            <button className="rl-ico" disabled={busy || idx === 0}
              onClick={() => patch(c, { sort_order: (categories[idx - 1].sort_order || 0) - 1 })} title="Move up">↑</button>
            <button className="rl-ico" disabled={busy || idx === categories.length - 1}
              onClick={() => patch(c, { sort_order: (categories[idx + 1].sort_order || 0) + 1 })} title="Move down">↓</button>
            <button className="rl-ico" disabled={busy}
              onClick={() => patch(c, { active: !c.active })}
              title={c.active ? 'Shown — click to hide the tab' : 'Hidden — click to show the tab'}>
              {c.active ? '👁️' : '🚫'}
            </button>
            <button className="rl-ico" disabled={busy}
              onClick={() => {
                const next = window.prompt('Rename this category', c.name);
                if (next && next.trim() && next.trim() !== c.name) patch(c, { name: next.trim() });
              }} title="Rename">✏️</button>
            <button className="rl-ico rl-ico--del" disabled={busy} onClick={() => remove(c)} title="Remove tab">🗑️</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Linked creator accounts.
 *
 * YouTube channels are polled by the server (every 6 hours, plus Sync now) and
 * their new Shorts land in the chosen category by themselves. TikTok and
 * Instagram cannot be polled at all unless the account's OWNER authorises it
 * through their APIs, so those rows only record the handle — their videos are
 * added by pasting links, which is stated plainly rather than left to be
 * discovered.
 */
function ReelSourcesPanel({ categories, unavailable, onSynced }) {
  const [sources, setSources] = useState([]);
  const [youtubeKey, setYoutubeKey] = useState(true);
  const [platform, setPlatform] = useState('youtube');
  const [handle, setHandle] = useState('');
  const [category, setCategory] = useState('');
  const [scope, setScope] = useState('recent');
  const [busy, setBusy] = useState(false);
  const [syncing, setSyncing] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await apiCall('/admin/reel-sources');
      const data = await res.json();
      setSources(Array.isArray(data.sources) ? data.sources : []);
      if (data.youtubeKey !== undefined) setYoutubeKey(!!data.youtubeKey);
    } catch { /* leave the last list up */ }
  }, []);
  useEffect(() => { if (!unavailable) load(); }, [unavailable, load]);

  async function add(e) {
    e.preventDefault();
    if (!handle.trim()) return;
    setBusy(true); setError(''); setNotice('');
    try {
      const res = await apiCall('/admin/reel-sources', {
        method: 'POST',
        body: JSON.stringify({ platform, handle: handle.trim(), category: category || null, scope }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add account');
      setHandle('');
      await load();
      setNotice(scope === 'all' && platform === 'youtube'
        ? 'Channel added. Press ⟳ to pull in its whole back catalogue — that first run can take a minute.'
        : 'Added. Press ⟳ to pull its videos in now.');
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function patch(row, updates) {
    setBusy(true); setError('');
    try {
      const res = await apiCall(`/admin/reel-sources/${row.id}`, { method: 'PUT', body: JSON.stringify(updates) });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed to save');
      await load();
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function remove(row) {
    if (!window.confirm(`Unlink ${row.display_name || row.handle}? Videos already pulled in stay in the feed.`)) return;
    setBusy(true); setError('');
    try {
      const res = await apiCall(`/admin/reel-sources/${row.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed to unlink');
      await load();
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  async function sync(row) {
    setSyncing(row.id); setError(''); setNotice('');
    try {
      const res = await apiCall(`/admin/reel-sources/${row.id}/sync`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sync failed');
      setNotice(data.added
        ? `Added ${data.added} new short${data.added === 1 ? '' : 's'} from ${row.display_name || row.handle}.`
        : `${row.display_name || row.handle} is already up to date.`);
      await load();
      if (data.added) onSynced?.();
    } catch (err) { setError(err.message); }
    setSyncing(null);
  }

  if (unavailable) return null;

  return (
    <div className="rl-card">
      <h3 className="rl-card-title">🔗 Linked accounts ({sources.length})</h3>
      <p className="ap-section-subtitle">
        Accounts that fill the feed by themselves. Each is checked every few hours, and new
        videos land in the category you pick for it.
      </p>
      {/* The single most-asked question here: pasting an Instagram profile does
          nothing, and the panel should say why before the row is created, not
          after. */}
      <details className="rl-help">
        <summary>Adding an Instagram or TikTok account?</summary>
        <p>
          Neither platform lets a website read an account it does not own, so a profile link
          imports nothing — there is no setting that changes this. Two ways round it:
        </p>
        <ol>
          <li>
            <b>Automatic:</b> make a feed for that account at a feed service (RSS.app, Behold,
            Apify and similar), copy the feed URL it gives you, and add it below as
            <b> Feed URL</b>. It is then polled like a YouTube channel.
          </li>
          <li>
            <b>By hand:</b> open the Videos tab and use <b>Many links</b> to paste a batch of
            that account&apos;s reel links into a category.
          </li>
        </ol>
      </details>
      {!youtubeKey && (
        <div className="je-imglib-warn">
          <code>YOUTUBE_API_KEY</code> is not set on the server, so YouTube channels cannot be
          synced yet. Create a YouTube Data API v3 key in Google Cloud and add it as a Railway
          variable.
        </div>
      )}
      {error && <div className="ap-error">{error}</div>}
      {notice && <div className="ap-success">{notice}</div>}

      <form className="ap-reel-srcform" onSubmit={add}>
        {/* Only what can actually be polled is offered. Instagram and TikTok
            profiles used to be choosable here and created rows that imported
            nothing — the help above sends those to a feed URL instead. */}
        <select value={platform} onChange={e => setPlatform(e.target.value)}>
          <option value="youtube">▶️ YouTube channel</option>
          <option value="feed">🔗 Feed URL (RSS/JSON)</option>
        </select>
        <input
          type="text" value={handle} onChange={e => setHandle(e.target.value)}
          placeholder={platform === 'youtube'
            ? 'youtube.com/@channel or @channel'
            : 'https://rss.app/feeds/….xml — the feed URL for that account'}
        />
        {platform === 'youtube' && (
          <select value={scope} onChange={e => setScope(e.target.value)} title="How much of the channel to take">
            <option value="recent">Recent uploads</option>
            <option value="all">Every short on the channel</option>
          </select>
        )}
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">No category</option>
          {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <button type="submit" className="ap-btn-pri" disabled={busy || !handle.trim()}>Link</button>
      </form>

      {sources.map(src => (
        <div className="rl-row" key={src.id} style={src.active ? undefined : { opacity: 0.5 }}>
          <div className="rl-row-thumb rl-row-thumb--icon">{PLATFORM_ICONS[src.platform] || '🔗'}</div>
          <div className="rl-row-main">
            <span className="rl-row-title">
              {src.display_name || src.handle}
              {src.platform !== 'youtube' && src.platform !== 'feed' && (
                <span className="ap-reel-manual" title={`${PLATFORM_LABELS[src.platform]} gives no way to read an account's posts, so nothing is imported from this link`}>
                  nothing is imported
                </span>
              )}
            </span>
            <span className="rl-row-link">
              {src.platform === 'youtube' || src.platform === 'feed'
                ? (src.last_status || 'Never synced')
                : 'Paste this account’s reel links below to add them'}
              {src.last_synced_at && ` · ${new Date(src.last_synced_at).toLocaleString()}`}
            </span>
          </div>
          {src.platform === 'youtube' && (
            <select
              className="rl-row-cat"
              value={src.scope === 'all' ? 'all' : 'recent'}
              disabled={busy}
              onChange={e => patch(src, { scope: e.target.value })}
              title="How much of this channel to take"
            >
              <option value="recent">Recent uploads</option>
              <option value="all">Every short on the channel</option>
            </select>
          )}
          <select
            className="rl-row-cat"
            value={src.category || ''}
            onChange={e => patch(src, { category: e.target.value })}
            title="Which category this account's videos go into"
          >
            <option value="">No category</option>
            {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
          <div className="rl-row-actions">
            {(src.platform === 'youtube' || src.platform === 'feed') && (
              <>
                <button className="rl-ico" disabled={syncing === src.id || busy}
                  onClick={() => sync(src)}
                  title={src.scope === 'all' ? 'Pull in every short on this channel now' : "Pull this channel's recent Shorts now"}>
                  {syncing === src.id ? '…' : '⟳'}
                </button>
                <button className="rl-ico" disabled={busy}
                  onClick={() => patch(src, { auto_sync: !src.auto_sync })}
                  title={src.auto_sync ? 'Checked automatically — click to stop' : 'Not checked automatically — click to start'}>
                  {src.auto_sync ? '🔁' : '⏸'}
                </button>
              </>
            )}
            <button className="rl-ico rl-ico--del" disabled={busy} onClick={() => remove(src)} title="Unlink">🗑️</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Paste a batch of links into one category.
 *
 * Instagram and TikTok cannot be read by any API, so their reels arrive as
 * links — one at a time through the form above is the slow way to fill a
 * category. This takes a whole list at once and reports each line that failed
 * rather than stopping at the first bad one.
 */
function ReelBulkAdd({ categories, existing, onAdded }) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');
  const [busy, setBusy] = useState(null);      // "3 / 12"
  const [report, setReport] = useState(null);  // { added, skipped[], failed[] }

  const links = text.split(/[\s,]+/).map(s => s.trim()).filter(Boolean);
  const haveIds = new Set((existing || []).map(s => s.video_id));

  async function addAll(e) {
    e.preventDefault();
    if (!links.length) return;
    setReport(null);
    const skipped = [];
    const failed = [];
    let added = 0;
    for (let i = 0; i < links.length; i++) {
      setBusy(`${i + 1} / ${links.length}`);
      const link = links[i];
      const parsed = parseShortUrl(link);
      if (parsed.error) { failed.push(`${link} — ${parsed.error}`); continue; }
      // Already in the feed: the same reel twice would just repeat in the feed.
      if (haveIds.has(parsed.video_id)) { skipped.push(`${link} — already added`); continue; }
      try {
        const res = await apiCall('/admin/shorts', {
          method: 'POST',
          body: JSON.stringify({ url: link, category, sort_order: 0 }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Failed (${res.status})`);
        haveIds.add(parsed.video_id);
        added++;
      } catch (err) {
        failed.push(`${link} — ${err.message}`);
      }
    }
    setBusy(null);
    setReport({ added, skipped, failed });
    if (added) { setText(''); onAdded?.(); }
  }

  return (
    <div className="rl-card">
      <h3 className="rl-card-title">📋 Paste many links at once</h3>
      <p className="ap-section-subtitle">
        One link per line — Instagram Reels, TikTok videos or YouTube Shorts. They all go
        into the category you choose here. This is how Instagram and TikTok reels get in:
        neither platform lets a website read an account&apos;s posts.
      </p>
      <form onSubmit={addAll}>
        <textarea
          className="ap-reel-bulk"
          value={text}
          onChange={e => setText(e.target.value)}
          rows={6}
          placeholder={'https://www.instagram.com/reel/ABC123/\nhttps://www.instagram.com/reel/DEF456/\nhttps://www.tiktok.com/@user/video/123456'}
        />
        <div className="ap-reel-srcform">
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">No category</option>
            {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
          <button type="submit" className="ap-btn-pri" disabled={!!busy || links.length === 0}>
            {busy ? `Adding ${busy}…` : `Add ${links.length || ''} link${links.length === 1 ? '' : 's'}`}
          </button>
        </div>
      </form>

      {report && (
        <div className={report.failed.length ? 'ap-error' : 'ap-success'}>
          Added {report.added}.
          {report.skipped.length > 0 && ` Skipped ${report.skipped.length} already in the feed.`}
          {report.failed.length > 0 && (
            <ul className="ap-reel-bulk-fails">
              {report.failed.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function ShortsPanel() {
  const [shorts,      setShorts]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState('');
  const [deleteShort, setDeleteShort] = useState(null); // row object
  const [editing,     setEditing]     = useState(null); // null | row object
  const [saving,      setSaving]      = useState(false);
  const [busyRow,     setBusyRow]     = useState(null); // row id during toggle/reorder

  // form fields
  const [url,     setUrl]     = useState('');
  const [title,   setTitle]   = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('');

  // Categories, shared with the two sections below.
  const [categories, setCategories] = useState([]);
  const [catsUnavailable, setCatsUnavailable] = useState(false);
  const loadCategories = useCallback(async () => {
    try {
      const res = await apiCall('/admin/reel-categories');
      const data = await res.json();
      setCatsUnavailable(!!data.unavailable);
      setCategories(Array.isArray(data.categories) ? data.categories : []);
    } catch { setCategories([]); }
  }, []);

  useEffect(() => { loadShorts(); loadCategories(); }, [loadCategories]);

  // `quiet` refreshes the list in place. The full-page spinner unmounts the
  // whole panel, which would throw away the bulk-add report the moment it was
  // written.
  async function loadShorts({ quiet = false } = {}) {
    if (!quiet) setLoading(true);
    try {
      const res  = await apiCall('/admin/shorts');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load shorts');
      setShorts(data.shorts || []);
    } catch (err) {
      setError(err.message);
    }
    if (!quiet) setLoading(false);
  }

  function resetForm() {
    setEditing(null);
    setUrl('');
    setTitle('');
    setCaption('');
    setCategory('');
  }

  function startEdit(s) {
    setError('');
    setEditing(s);
    setUrl(s.video_url);
    setTitle(s.title || '');
    setCaption(s.caption || '');
    setCategory(s.category || '');
  }

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      let res, data;
      if (editing) {
        const body = {};
        if (url.trim() !== editing.video_url)        body.url     = url.trim();
        if (title.trim() !== (editing.title || ''))   body.title   = title.trim();
        if (caption.trim() !== (editing.caption || '')) body.caption = caption.trim();
        if (category !== (editing.category || ''))     body.category = category;
        if (Object.keys(body).length === 0) { resetForm(); setSaving(false); return; }
        res  = await apiCall(`/admin/shorts/${editing.id}`, { method: 'PUT', body: JSON.stringify(body) });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to save short');
        setShorts(list => list.map(s => s.id === editing.id ? data : s));
      } else {
        // New shorts land at the end of the feed
        const maxOrder = shorts.reduce((mx, s) => Math.max(mx, s.sort_order || 0), 0);
        res  = await apiCall('/admin/shorts', {
          method: 'POST',
          body: JSON.stringify({ url: url.trim(), title: title.trim(), caption: caption.trim(), category, sort_order: maxOrder + 1 }),
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to add short');
        setShorts(list => [...list, data]);
      }
      resetForm();
    } catch (err) { setError(err.message); }
    setSaving(false);
  }

  async function handleToggleActive(s) {
    setError('');
    setBusyRow(s.id);
    try {
      const res  = await apiCall(`/admin/shorts/${s.id}`, { method: 'PUT', body: JSON.stringify({ active: !s.active }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update short');
      setShorts(list => list.map(x => x.id === s.id ? data : x));
    } catch (err) { setError(err.message); }
    setBusyRow(null);
  }

  // Filing a reel under a category straight from the list. Opening the edit
  // form for each one is what made every existing reel sit untagged — and an
  // untagged reel never appears under any tab.
  async function handleSetCategory(s, slug) {
    setError('');
    setBusyRow(s.id);
    try {
      const res  = await apiCall(`/admin/shorts/${s.id}`, { method: 'PUT', body: JSON.stringify({ category: slug }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update short');
      setShorts(list => list.map(x => x.id === s.id ? data : x));
    } catch (err) { setError(err.message); }
    setBusyRow(null);
  }

  // Reorder: swap sort_order with the neighbor (two PUTs, then local swap)
  async function handleMove(idx, dir) {
    const other = idx + dir;
    if (other < 0 || other >= shorts.length) return;
    const a = shorts[idx], b = shorts[other];
    // Distinct orders even if both rows share a value (legacy 0s)
    const aOrder = b.sort_order === a.sort_order ? a.sort_order + dir : b.sort_order;
    const bOrder = a.sort_order;
    setError('');
    setBusyRow(a.id);
    try {
      const [r1, r2] = await Promise.all([
        apiCall(`/admin/shorts/${a.id}`, { method: 'PUT', body: JSON.stringify({ sort_order: aOrder }) }),
        apiCall(`/admin/shorts/${b.id}`, { method: 'PUT', body: JSON.stringify({ sort_order: bOrder }) }),
      ]);
      if (!r1.ok || !r2.ok) throw new Error('Failed to reorder');
      const [d1, d2] = await Promise.all([r1.json(), r2.json()]);
      setShorts(list => {
        const next = list.map(x => x.id === d1.id ? d1 : x.id === d2.id ? d2 : x);
        return next.sort((x, y) => (x.sort_order - y.sort_order) || String(x.created_at).localeCompare(String(y.created_at)));
      });
    } catch (err) { setError(err.message); }
    setBusyRow(null);
  }

  async function handleDelete() {
    setError('');
    try {
      const res  = await apiCall(`/admin/shorts/${deleteShort.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete short');
      setShorts(list => list.filter(s => s.id !== deleteShort.id));
      setDeleteShort(null);
    } catch (err) { setError(err.message); setDeleteShort(null); }
  }

  const parsed  = parseShortUrl(url);
  const canSave = !saving && url.trim() && !parsed.error;
  const thumbFor = (s) => s.thumbnail_url || shortThumbnailUrl(s.platform, s.video_id);

  // Three jobs, three tabs: the videos themselves, the tabs players see, and
  // the accounts that fill them. Everything used to be one long column, which
  // made the common job — add a video, file it — the hardest to find.
  const [tab, setTab] = useState('reels');
  const [adder, setAdder] = useState('one');   // 'one' | 'many'
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'untagged' | <slug>

  const untagged = shorts.filter(s => !s.category).length;
  const live = shorts.filter(s => s.active).length;
  const catName = (slug) => categories.find(c => c.slug === slug)?.name || slug;

  const q = search.trim().toLowerCase();
  const visible = shorts.filter(s => {
    if (filter === 'untagged' ? !!s.category : (filter !== 'all' && s.category !== filter)) return false;
    if (!q) return true;
    return [s.title, s.caption, s.video_url, catName(s.category || '')]
      .some(v => (v || '').toLowerCase().includes(q));
  });

  // An edit always happens in the add card, so jump to it rather than leaving
  // the form filled in somewhere off-screen.
  function beginEdit(s) {
    setTab('reels');
    setAdder('one');
    startEdit(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (loading) return <div className="ap-loading"><div className="ap-spinner" /></div>;

  return (
    <div className="ap-panel rl">
      <header className="rl-head">
        <div>
          <h2 className="rl-title">🎬 Reels</h2>
          <p className="rl-sub">
            The vertical video feed at <code>/reels</code>. YouTube plays inline; TikTok and
            Instagram open in their own app.
          </p>
        </div>
        <div className="rl-stats">
          <span className="rl-stat"><b>{shorts.length}</b> reels</span>
          <span className="rl-stat"><b>{live}</b> live</span>
          <span className="rl-stat"><b>{categories.length}</b> categories</span>
        </div>
      </header>

      {error && <div className="ap-error">{error}</div>}

      <nav className="rl-tabs" role="tablist">
        {[
          { id: 'reels', icon: '🎞️', label: 'Videos', badge: shorts.length },
          { id: 'categories', icon: '🏷️', label: 'Categories', badge: categories.length },
          { id: 'sources', icon: '🔗', label: 'Auto-import', badge: null },
        ].map(t => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`rl-tab${tab === t.id ? ' is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <span aria-hidden="true">{t.icon}</span> {t.label}
            {t.badge !== null && <span className="rl-tab-badge">{t.badge}</span>}
          </button>
        ))}
      </nav>

      {tab === 'reels' && (
        <>
          {/* Add: one link with its details, or a whole list at once. */}
          <section className="rl-card">
            <div className="rl-card-head">
              <h3>{editing ? '✏️ Edit this reel' : '➕ Add reels'}</h3>
              {!editing && (
                <div className="rl-seg" role="tablist">
                  <button type="button" className={`rl-seg-btn${adder === 'one' ? ' is-on' : ''}`}
                    onClick={() => setAdder('one')}>One link</button>
                  <button type="button" className={`rl-seg-btn${adder === 'many' ? ' is-on' : ''}`}
                    onClick={() => setAdder('many')}>Many links</button>
                </div>
              )}
            </div>

            {(editing || adder === 'one') ? (
              <form onSubmit={handleSave} className="rl-form">
                <label className="rl-field rl-field--wide">
                  <span>Link</span>
                  <input
                    type="text"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                    placeholder="youtube.com/shorts/… · tiktok.com/@user/video/… · instagram.com/reel/…"
                  />
                </label>

                {url.trim() && (parsed.error ? (
                  <div className="rl-parse rl-parse--bad">⚠ {parsed.error}</div>
                ) : (
                  <div className="rl-parse">
                    {shortThumbnailUrl(parsed.platform, parsed.video_id)
                      ? <img src={shortThumbnailUrl(parsed.platform, parsed.video_id)} alt="" />
                      : <span className="rl-parse-icon">{PLATFORM_ICONS[parsed.platform]}</span>}
                    <span>{PLATFORM_ICONS[parsed.platform]} {PLATFORM_LABELS[parsed.platform]} · {parsed.video_id}</span>
                  </div>
                ))}

                <label className="rl-field">
                  <span>Category <em>shows under this tab</em></span>
                  <select value={category} onChange={e => setCategory(e.target.value)}>
                    <option value="">No category — only under “All”</option>
                    {categories.map(c => <option key={c.id} value={c.slug}>{c.icon ? `${c.icon} ` : ''}{c.name}</option>)}
                  </select>
                </label>
                <label className="rl-field">
                  <span>Title <em>optional</em></span>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)}
                    placeholder="e.g. Murmurs in 60 seconds" maxLength={200} />
                </label>
                <label className="rl-field rl-field--wide">
                  <span>Caption <em>optional, shown under the title</em></span>
                  <input type="text" value={caption} onChange={e => setCaption(e.target.value)}
                    placeholder="e.g. @cardiology.daily" maxLength={300} />
                </label>

                <div className="rl-form-actions">
                  {editing && <button type="button" className="ap-btn-sec" onClick={() => { setError(''); resetForm(); }}>Cancel</button>}
                  <button type="submit" className="ap-btn-pri" disabled={!canSave}>
                    {saving ? 'Saving…' : editing ? 'Save changes' : 'Add reel'}
                  </button>
                </div>
              </form>
            ) : (
              <ReelBulkAdd
                categories={categories}
                existing={shorts}
                onAdded={() => loadShorts({ quiet: true })}
              />
            )}
          </section>

          {untagged > 0 && categories.length > 0 && (
            <button
              type="button"
              className="rl-flag"
              onClick={() => { setFilter('untagged'); setSearch(''); }}
            >
              ⚠ {untagged} reel{untagged === 1 ? '' : 's'} with no category — {untagged === 1 ? 'it only shows' : 'they only show'} under “All”. Show {untagged === 1 ? 'it' : 'them'}.
            </button>
          )}

          {shorts.length === 0 ? (
            <div className="rl-empty">
              <span className="rl-empty-icon">🎬</span>
              <h3>No reels yet</h3>
              <p>Paste a YouTube Shorts, TikTok or Instagram Reel link above to add the first one.</p>
            </div>
          ) : (
            <section className="rl-card">
              <div className="rl-toolbar">
                <input
                  className="rl-search"
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search title, caption or link…"
                />
                <select className="rl-filter" value={filter} onChange={e => setFilter(e.target.value)}>
                  <option value="all">All categories</option>
                  {untagged > 0 && <option value="untagged">No category ({untagged})</option>}
                  {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
                </select>
                <span className="rl-count">{visible.length} of {shorts.length}</span>
              </div>

              <ul className="rl-list">
                {visible.map((s) => {
                  const idx = shorts.indexOf(s);
                  return (
                    <li className={`rl-row${s.active ? '' : ' is-hidden'}`} key={s.id}>
                      <div className="rl-row-thumb">
                        {thumbFor(s)
                          ? <img src={thumbFor(s)} alt="" loading="lazy" />
                          : <span>{PLATFORM_ICONS[s.platform]}</span>}
                        <span className={`rl-row-plat rl-row-plat--${s.platform}`}>{PLATFORM_ICONS[s.platform]}</span>
                      </div>

                      <div className="rl-row-main">
                        <span className="rl-row-title">{s.title || 'Untitled reel'}</span>
                        <a className="rl-row-link" href={s.video_url} target="_blank" rel="noopener noreferrer">
                          {s.caption || s.video_url}
                        </a>
                      </div>

                      {categories.length > 0 && (
                        <select
                          className={`rl-row-cat${s.category ? '' : ' is-untagged'}`}
                          value={s.category || ''}
                          disabled={busyRow === s.id}
                          onChange={e => handleSetCategory(s, e.target.value)}
                          title="Which category tab this reel shows under"
                        >
                          <option value="">No category</option>
                          {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
                        </select>
                      )}

                      <div className="rl-row-actions">
                        <button className="rl-ico" disabled={busyRow === s.id || idx === 0}
                          onClick={() => handleMove(idx, -1)} title="Move up">↑</button>
                        <button className="rl-ico" disabled={busyRow === s.id || idx === shorts.length - 1}
                          onClick={() => handleMove(idx, 1)} title="Move down">↓</button>
                        <button className={`rl-ico${s.active ? '' : ' is-off'}`} disabled={busyRow === s.id}
                          onClick={() => handleToggleActive(s)}
                          title={s.active ? 'Showing in the feed — click to hide' : 'Hidden — click to show'}>
                          {s.active ? '👁️' : '🚫'}
                        </button>
                        <button className="rl-ico" onClick={() => beginEdit(s)} title="Edit">✏️</button>
                        <button className="rl-ico rl-ico--del" onClick={() => setDeleteShort(s)} title="Delete">🗑️</button>
                      </div>
                    </li>
                  );
                })}
                {visible.length === 0 && (
                  <li className="rl-row rl-row--none">Nothing matches that search.</li>
                )}
              </ul>
            </section>
          )}
        </>
      )}

      {tab === 'categories' && (
        <ReelCategoriesPanel
          categories={categories}
          unavailable={catsUnavailable}
          reload={loadCategories}
        />
      )}

      {tab === 'sources' && (
        <ReelSourcesPanel
          categories={categories}
          unavailable={catsUnavailable}
          onSynced={() => loadShorts({ quiet: true })}
        />
      )}

      {deleteShort && (
        <div className="ap-backdrop" onClick={() => setDeleteShort(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">🎬</div>
            <h3>Delete {deleteShort.title ? `"${deleteShort.title}"` : 'this reel'}?</h3>
            <p>It leaves the feed here. The video itself is untouched on {PLATFORM_LABELS[deleteShort.platform]}.</p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDeleteShort(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDelete}>Delete reel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── First Aid Journey Panel ─────────────────────────────────────────────────────

const BOSS_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const BOSS_EMPTY_FORM = {
  question: '', optionA: '', optionB: '', optionC: '', optionD: '', optionE: '', optionF: '',
  correct: 'A', explanation: '', why_others_wrong: '', explanation_images: [],
};

/**
 * Every picture one explanation carries — add, remove, reorder, and say which
 * paragraph each sits above. Shared by all three question forms (main bank,
 * journey levels, bosses); uploads go to the same bucket as question images
 * via /admin/upload-image.
 *
 * Controlled on the LIST: value is [{ url, pos }] (a bare url string is
 * accepted too, which is what an old row looks like) and onChange hands back a
 * new list. `pos` is the paragraph gap — 0 above the first paragraph, 1 after
 * it — the same number an author can drag a picture to in-game.
 */
function ExplanationImagesField({ value, onChange }) {
  const images = normalizeExplanationImages({ explanation_images: value });
  const [busy, setBusy] = useState(false);
  const [err,  setErr]  = useState('');
  const [pasteUrl, setPasteUrl] = useState('');
  const full = images.length >= MAX_EXPLANATION_IMAGES;

  // Listed in READING order — by position first, then by how they were added
  // — because that is the order a player meets them, and "figure 2" has to
  // mean the same thing here and in the game. `i` is the entry's place in the
  // stored list, which is what the buttons act on.
  const ordered = images
    .map((img, i) => ({ img, i }))
    .sort((a, b) => (a.img.pos - b.img.pos) || (a.i - b.i));

  const add = (url) => onChange([
    ...images,
    // A new picture joins the last one rather than jumping to the top.
    { url, pos: ordered.length ? ordered[ordered.length - 1].img.pos : 0 },
  ]);
  const patch = (i, fields) => onChange(images.map((im, k) => (k === i ? { ...im, ...fields } : im)));
  const removeAt = (i) => onChange(images.filter((_, k) => k !== i));

  // Up/down moves a picture EARLIER or LATER in the explanation, which means
  // trading positions with its neighbour. Two pictures sharing one position
  // have nothing to trade, so those swap places in the list instead — which is
  // exactly what decides their order within that paragraph gap.
  const move = (row, d) => {
    const here = ordered[row];
    const there = ordered[row + d];
    if (!here || !there) return;
    const next = [...images];
    if (here.img.pos !== there.img.pos) {
      next[here.i] = { ...here.img, pos: there.img.pos };
      next[there.i] = { ...there.img, pos: here.img.pos };
    } else {
      [next[here.i], next[there.i]] = [next[there.i], next[here.i]];
    }
    onChange(next);
  };

  async function onFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) { setErr('Only JPG, PNG, and WEBP images are allowed.'); return; }
    if (file.size > 5 * 1024 * 1024) { setErr('Image must be under 5MB.'); return; }
    setErr(''); setBusy(true);
    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload  = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res  = await apiCall('/admin/upload-image', { method: 'POST', body: JSON.stringify({ base64, filename: file.name, mimeType: file.type }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      add(data.url);
    } catch (e2) { setErr(e2.message); }
    setBusy(false);
    e.target.value = '';
  }

  return (
    <div className="ap-field ap-image-field">
      <label>
        Explanation Images{' '}
        <span className="ap-field-opt">
          (optional · shown when the answer is revealed{images.length > 1 ? ` · ${images.length} pictures` : ''})
        </span>
      </label>

      {images.length > 0 && (
        <ul className="ap-explimgs">
          {ordered.map(({ img, i }, row) => (
            <li className="ap-explimg" key={`${img.url}-${i}`}>
              <span className="ap-explimg-n">{row + 1}</span>
              <img src={img.url} alt={`Explanation figure ${row + 1}`} className="ap-explimg-thumb" />
              <div className="ap-explimg-meta">
                <label className="ap-explimg-pos">
                  After paragraph
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={img.pos}
                    onChange={e => patch(i, { pos: Math.max(0, Math.min(99, parseInt(e.target.value, 10) || 0)) })}
                  />
                </label>
                {/* Saying what 0 means beats making an author find out by
                    saving and playing the question. */}
                <span className="ap-explimg-hint">
                  {img.pos === 0 ? 'above the explanation' : `after paragraph ${img.pos}`}
                </span>
              </div>
              <div className="ap-explimg-actions">
                <button type="button" className="ap-btn-sm" disabled={row === 0} onClick={() => move(row, -1)} title="Move up">↑</button>
                <button type="button" className="ap-btn-sm" disabled={row === ordered.length - 1} onClick={() => move(row, 1)} title="Move down">↓</button>
                <button type="button" className="ap-btn-danger ap-btn-sm" onClick={() => removeAt(i)} title="Remove this picture">✕</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {full ? (
        <div className="ap-field-opt">That&apos;s the limit — {MAX_EXPLANATION_IMAGES} pictures per explanation.</div>
      ) : (
        <>
          <label className={`ap-image-upload-zone ${busy ? 'uploading' : ''}`}>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile} style={{ display: 'none' }} disabled={busy} />
            {busy
              ? (<><div className="ap-upload-spinner" /><span>Uploading…</span></>)
              : (<><span className="ap-upload-icon">📤</span><span>{images.length ? `Click to add picture ${images.length + 1}` : 'Click to upload an explanation image'}</span><span className="ap-upload-hint">JPG, PNG, WEBP · max 5MB</span></>)}
          </label>
          {!busy && (
            <div className="ap-image-url-alt">
              <label style={{ marginBottom: 4 }}>Or paste an image URL:</label>
              <div className="ap-explimg-add">
                <input
                  type="url"
                  value={pasteUrl}
                  onChange={e => setPasteUrl(e.target.value)}
                  placeholder="https://…"
                  className="ap-input-plain"
                />
                <button
                  type="button"
                  className="ap-btn-sec ap-btn-sm"
                  disabled={!pasteUrl.trim()}
                  onClick={() => { add(pasteUrl.trim()); setPasteUrl(''); }}
                >
                  Add
                </button>
              </div>
            </div>
          )}
        </>
      )}
      {err && <div className="ap-error ap-upload-error">{err}</div>}
    </div>
  );
}

// Recommended videos for a level's confirm screen — multiple per level, each
// validated with the shared shorts embed parser (same source of truth as the
// Shorts feed + player). Backed by journey_level_videos. Keyed by level.id at
// the call site so it reloads when the admin switches levels.
function LevelVideosField({ levelId }) {
  const [videos,  setVideos]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [url,     setUrl]     = useState('');
  const [title,   setTitle]   = useState('');
  const [busy,    setBusy]    = useState(false);
  const [msg,     setMsg]     = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    apiCall(`/admin/journey-level-videos?level_id=${levelId}`)
      .then(res => res.json())
      .then(data => { if (!cancelled) { setVideos(data.videos || []); setLoading(false); } })
      .catch(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [levelId]);

  const trimmed = url.trim();
  const parsed  = trimmed ? parseShortUrl(trimmed) : null;
  const valid   = !!parsed && !parsed.error;

  async function addVideo() {
    if (!valid) return;
    setBusy(true); setMsg('');
    try {
      const res  = await apiCall('/admin/journey-level-videos', {
        method: 'POST',
        body: JSON.stringify({ level_id: levelId, url: trimmed, title: title.trim() || null, sort_order: videos.length }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setVideos(v => [...v, data]);
      setUrl(''); setTitle('');
    } catch (e) { setMsg('⚠ ' + e.message); }
    setBusy(false);
  }

  async function removeVideo(id) {
    setBusy(true); setMsg('');
    try {
      const res = await apiCall(`/admin/journey-level-videos/${id}`, { method: 'DELETE' });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || 'Delete failed'); }
      setVideos(v => v.filter(x => x.id !== id));
    } catch (e) { setMsg('⚠ ' + e.message); }
    setBusy(false);
  }

  async function move(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= videos.length) return;
    const next = [...videos];
    [next[i], next[j]] = [next[j], next[i]];
    const normalized = next.map((v, idx) => ({ ...v, sort_order: idx }));
    setVideos(normalized);
    try {
      await Promise.all([videos[i], videos[j]].map(v =>
        apiCall(`/admin/journey-level-videos/${v.id}`, {
          method: 'PUT',
          body: JSON.stringify({ sort_order: normalized.find(n => n.id === v.id).sort_order }),
        })
      ));
    } catch (e) { setMsg('⚠ ' + e.message); }
  }

  return (
    <div className="ap-field ap-journey-video-field">
      <label>
        Recommended Videos <span className="ap-field-opt">(optional · shown behind a "Watch Recommended Videos" button on the player's confirm screen)</span>
      </label>

      {!loading && videos.length > 0 && (
        <ul className="ap-journey-video-list">
          {videos.map((v, i) => {
            const p = parseShortUrl(v.url);
            return (
              <li key={v.id} className="ap-journey-video-item">
                {!p.error && shortThumbnailUrl(p.platform, p.video_id) && (
                  <img src={shortThumbnailUrl(p.platform, p.video_id)} alt="" className="ap-journey-video-thumb" />
                )}
                <span className="ap-journey-video-item-meta">
                  {!p.error && <>{PLATFORM_ICONS[p.platform]} {PLATFORM_LABELS[p.platform]} · </>}
                  {v.title || v.url}
                </span>
                <button type="button" className="ap-btn-sec ap-btn-sm" disabled={busy || i === 0} onClick={() => move(i, -1)}>↑</button>
                <button type="button" className="ap-btn-sec ap-btn-sm" disabled={busy || i === videos.length - 1} onClick={() => move(i, 1)}>↓</button>
                <button type="button" className="ap-btn-sec ap-btn-sm" disabled={busy} onClick={() => removeVideo(v.id)}>✕</button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="ap-journey-video-row">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title (optional)"
          className="ap-input-plain"
        />
        <input
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="Paste a YouTube / Shorts / TikTok / Reels URL"
          className="ap-input-plain"
        />
        <button type="button" className="ap-btn-pri ap-btn-sm" disabled={!valid || busy} onClick={addVideo}>
          {busy ? '…' : '+ Add'}
        </button>
      </div>
      {trimmed && parsed?.error && <div className="ap-error">{parsed.error}</div>}
      {msg && <div className="ap-journey-video-status">{msg}</div>}
    </div>
  );
}

/**
 * A chapter's image library: pictures that belong to the CHAPTER and to no
 * level or question. Drop a batch in here, then during play pick one for a
 * question's stem or explanation — the point is one stored file reused across
 * many questions instead of the same screenshot uploaded ten times.
 *
 * Loads only when the chapter is expanded, so opening the Journey tab does not
 * fetch every chapter's library at once.
 */
// Which chapter's library a Ctrl+V goes to. Several chapters can be expanded at
// once, so a paste belongs to the library last clicked or pointed at — never to
// all of them.
let activeImageLibraryChapter = null;

// `bank` = { mode, subject } switches the same library to a question bank's
// subject (Medworld / Saudi MLE) instead of a Journey chapter.
function ChapterImageLibrary({ chapterId, bank = null }) {
  const libKey = bank ? `bank:${bank.mode}:${bank.subject}` : chapterId;
  const listUrl = bank
    ? `${API}/api/question-bank-images?mode=${encodeURIComponent(bank.mode)}&subject=${encodeURIComponent(bank.subject)}`
    : `${API}/api/journey-chapter-images?chapter_id=${encodeURIComponent(chapterId)}`;
  const baseUrl = bank ? `${API}/api/question-bank-images` : `${API}/api/journey-chapter-images`;
  const [images, setImages] = useState(null);   // null = loading
  const [armed, setArmed] = useState(false);    // this library receives Ctrl+V
  const inputRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(null);       // "3 / 8" while a batch uploads
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(listUrl);
      const data = await res.json();
      setUnavailable(!!data.unavailable);
      setImages(Array.isArray(data.images) ? data.images : []);
    } catch {
      setImages([]);
    }
  }, [listUrl]);

  useEffect(() => { load(); }, [load]);

  const addFiles = async (fileList) => {
    // Anything not uploaded gets NAMED. Dropping a batch is worth doing only if
    // you don't then have to audit what actually landed — a file quietly
    // vanishing because it was a PDF or a megabyte too big is the worst outcome.
    const skipped = [];
    const usable = [];
    for (const f of [...fileList]) {
      const name = f.name || 'file';
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) skipped.push(`${name} — not JPG/PNG/WEBP`);
      else if (f.size > 5 * 1024 * 1024) skipped.push(`${name} — over 5MB`);
      else usable.push(f);
    }
    if (usable.length === 0) { setError(skipped.join(' · ') || 'Nothing to upload'); return; }
    const headers = { 'Content-Type': 'application/json', 'x-admin-password': localStorage.getItem(AUTH_KEY) || '' };
    let added = 0;
    const failures = [];
    // Sequential, not Promise.all: a batch of twenty 5MB uploads fired at once
    // is how you get a timeout and no idea which ones landed.
    for (let i = 0; i < usable.length; i++) {
      setBusy(`${i + 1} / ${usable.length}`);
      try {
        const base64 = await new Promise((resolve, reject) => {
          const r = new FileReader();
          r.onload = () => resolve(r.result);
          r.onerror = reject;
          r.readAsDataURL(usable[i]);
        });
        const up = await fetch(`${API}/admin/upload-image`, {
          method: 'POST', headers,
          body: JSON.stringify({ base64, filename: usable[i].name || 'dropped.png', mimeType: usable[i].type }),
        });
        const upData = await up.json().catch(() => ({}));
        if (!up.ok) throw new Error(upData.error || `Upload failed (${up.status})`);
        const save = await fetch(baseUrl, {
          method: 'POST', headers,
          body: JSON.stringify(bank
            ? { mode: bank.mode, subject: bank.subject, url: upData.url }
            : { chapter_id: chapterId, url: upData.url }),
        });
        const saveData = await save.json().catch(() => ({}));
        if (!save.ok) throw new Error(saveData.error || `Save failed (${save.status})`);
        added++;
      } catch (err) {
        // Collect rather than abandon: one bad file must not stop the batch,
        // and the report at the end says exactly which ones failed.
        failures.push(`${usable[i].name || 'file'}: ${err.message}`);
      }
    }
    setBusy(null);
    // Reported together, and NOT cleared just because some files succeeded —
    // "3 uploaded" while two silently vanished is the outcome to avoid.
    setError([...skipped, ...failures].join(' · '));
    if (added) load();
  };

  // Ctrl+V a copied picture (or several copied files) into this library.
  const addFilesRef = useRef(addFiles);
  addFilesRef.current = addFiles;
  const busyRef = useRef(busy);
  busyRef.current = busy;
  const arm = () => {
    activeImageLibraryChapter = libKey;
    setArmed(true);
  };
  useEffect(() => {
    const onPaste = (e) => {
      if (activeImageLibraryChapter !== libKey) return;
      const t = e.target;
      // A paste into a real text field keeps its normal behaviour.
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const files = [];
      for (const item of e.clipboardData?.items || []) {
        if (item.kind === 'file' && item.type?.startsWith('image/')) {
          const f = item.getAsFile();
          if (f) files.push(f.name ? f : new File([f], `pasted-${Date.now()}.${(f.type.split('/')[1] || 'png')}`, { type: f.type }));
        }
      }
      if (files.length === 0) return;
      e.preventDefault();
      if (busyRef.current) return;
      addFilesRef.current(files);
    };
    // Another library taking over the paste target un-arms this one.
    const onArmElsewhere = () => { if (activeImageLibraryChapter !== libKey) setArmed(false); };
    document.addEventListener('paste', onPaste);
    document.addEventListener('mousedown', onArmElsewhere);
    return () => {
      document.removeEventListener('paste', onPaste);
      document.removeEventListener('mousedown', onArmElsewhere);
      if (activeImageLibraryChapter === libKey) activeImageLibraryChapter = null;
    };
  }, [libKey]);

  const remove = async (id) => {
    // The library entry only — the stored file stays, so a question already
    // using this picture keeps rendering it.
    setImages(imgs => (imgs || []).filter(i => i.id !== id));
    try {
      await fetch(`${baseUrl}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': localStorage.getItem(AUTH_KEY) || '' },
      });
    } catch { load(); }
  };

  return (
    <div className="je-imglib">
      <div className="je-imglib-head">
        🖼 {bank ? 'Subject image library' : 'Chapter image library'}
        <span className="je-imglib-count">
          {images === null ? '…' : `${images.length} image${images.length === 1 ? "" : "s"}`}
        </span>
      </div>

      {unavailable ? (
        <div className="je-imglib-warn">
          The <code>{bank ? 'question_bank_images' : 'journey_chapter_images'}</code> table has not been created yet — run the
          block at the end of <code>server/schema.sql</code> in Supabase.
        </div>
      ) : (
        <>
          <div
            className={`je-imglib-drop${over ? " is-over" : ""}${busy ? " is-busy" : ""}${armed ? " is-armed" : ""}`}
            tabIndex={0}
            role="button"
            onMouseDown={arm}
            onMouseEnter={arm}
            onFocus={arm}
            onDragOver={e => { e.preventDefault(); arm(); if (!busy) setOver(true); }}
            onDragLeave={e => { e.preventDefault(); setOver(false); }}
            onDrop={e => { e.preventDefault(); setOver(false); if (!busy && e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files); }}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click(); } }}
            title="Drop pictures here, click to browse, or hover/click then Ctrl+V"
          >
            <input
              ref={inputRef}
              type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
              onChange={e => { if (e.target.files?.length) addFiles(e.target.files); e.target.value = ''; }}
            />
            <span className="je-imglib-drop-icon">{busy ? '⏳' : '📥'}</span>
            <span>
              {busy
                ? `Uploading ${busy}…`
                : <>Drop images here, <button type="button" className="je-imglib-browse" onClick={e => { e.stopPropagation(); inputRef.current?.click(); }}>browse</button>, or <strong>Ctrl+V</strong> a copied picture — they attach to the {bank ? 'subject' : 'chapter'}, not to any {bank ? '' : 'level or '}question</>}
            </span>
            {armed && !busy && <span className="je-imglib-armed">Ctrl+V pastes here</span>}
          </div>

          {error && <div className="je-imglib-err">⚠ {error}</div>}

          {images !== null && images.length > 0 && (
            <div className="je-imglib-grid">
              {images.map(img => (
                <div className="je-imglib-item" key={img.id}>
                  <img src={img.url} alt="" loading="lazy" />
                  <button
                    type="button" className="je-imglib-del"
                    onClick={() => remove(img.id)}
                    title="Remove from the library (the picture itself stays, and any question using it is unaffected)"
                  >✕</button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function JourneyPanel({ track = 'full' }) {
  const [subject,  setSubject]  = useState(JOURNEY_SUBJECTS[0].id);
  const [chapters, setChapters] = useState([]);
  const [bossQs,   setBossQs]   = useState([]);   // subject-wide boss questions
  const [levelsByChapter, setLevelsByChapter] = useState({}); // chapter_id -> levels[] (lazy)
  const [expandedIds, setExpandedIds] = useState(() => new Set()); // chapter ids open (multi-expand)
  const [counts, setCounts] = useState({ levels: {}, chapters: {}, bosses: {} }); // from /admin/journey-counts
  const [settingsOpen, setSettingsOpen] = useState(false); // ⚙ Journey Settings disclosure (collapsed by default)
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  // Inline create/rename: { kind: 'chapter'|'level', id: null=new, chapterId?, value }
  const [nameEdit,   setNameEdit]   = useState(null);
  const [deleteItem, setDeleteItem] = useState(null); // { kind: 'chapter'|'level'|'question'|'questions-bulk', row?, chapterId?, ids? }
  // Multi-select for bulk question delete. Only one level/boss is open at a time
  // here, so a plain Set of ids is enough; it resets whenever the target changes.
  const [qSel, setQSel] = useState(new Set());
  function toggleQSel(id) {
    setQSel(prev => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  }

  /**
   * Which way through a level is being authored.
   *
   * 'full' is the long approach and holds every question written before
   * tracks existed; 'rapid' is the shorter set. Levels, chapters, videos and
   * memory aids are SHARED — only the questions differ — so this scopes the
   * question list and the questions written into it, and nothing else on
   * this screen.
   *
   * Bosses have no tracks: a chapter boss is the chapter boss either way,
   * and splitting those would mean writing every boss twice to keep both
   * routes passable.
   *
   * The TAB decides this now (Thorough / Concise are separate tabs), so it
   * arrives as a prop and is never changed from inside this panel — one
   * control, in one place, rather than two that can disagree.
   */
  const qTrack = track;
  // True while the server reports no track column on journey_questions. The
  // switch still moves, but both sets are the same rows until the migration
  // runs and the server restarts, so the screen has to admit that.
  const [qUntracked, setQUntracked] = useState(false);

  // Editor view: null | { kind: 'level', level, chapter } | { kind: 'boss', chapter } | { kind: 'ultimate' }
  const [selected, setSelected] = useState(null);
  const [levelQs,  setLevelQs]  = useState([]);   // questions for the selected level
  const [editing,  setEditing]  = useState(null);
  const [saving,   setSaving]   = useState(false);
  const [showParser, setShowParser] = useState(false);
  const [form,     setForm]     = useState(BOSS_EMPTY_FORM);
  // The question form is collapsed until asked for: it is a tall form, and it
  // used to push the actual question list far below the fold on every level.
  // Opened by the Add Question button or by editing a row.
  const [showForm, setShowForm] = useState(false);

  // ─── Level question round-trip (Copy ID-tagged ↔ Update by ID / add new) ─────
  const [copyModal,    setCopyModal]    = useState(false);
  const [copyText,     setCopyText]     = useState('');
  const [copyCount,    setCopyCount]    = useState(0);
  const [copied,       setCopied]       = useState(false);
  const [updateParser, setUpdateParser] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // Journey map background — stored via the landing-images slot system ('journey_bg')
  const [bgUrl,   setBgUrl]   = useState(null);
  const [bgBusy,  setBgBusy]  = useState(false);
  const [bgError, setBgError] = useState('');

  // Journey-only activate/deactivate — gameSettings.journeyActiveSubjects (default all 16)
  const [activeIds,  setActiveIds]  = useState(() => new Set(JOURNEY_SUBJECTS.map(s => s.id)));
  const [actSaving,  setActSaving]  = useState(false);
  const [actSaved,   setActSaved]   = useState(false);
  const [actError,   setActError]   = useState('');

  useEffect(() => { loadJourneyBg(); loadActiveSubjects(); }, []);

  async function loadActiveSubjects() {
    try {
      const res = await apiCall('/admin/settings');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.journeyActiveSubjects)) {
        setActiveIds(new Set(data.journeyActiveSubjects));
      }
    } catch { /* keep default all-active */ }
  }

  async function saveActiveSubjects() {
    setActSaving(true); setActSaved(false); setActError('');
    try {
      const ids = JOURNEY_SUBJECTS.filter(s => activeIds.has(s.id)).map(s => s.id);
      const res = await apiCall('/admin/settings', {
        method: 'POST',
        body: JSON.stringify({ journeyActiveSubjects: ids }),
      });
      if (!res.ok) throw new Error('Save failed');
      setActSaved(true);
      setTimeout(() => setActSaved(false), 2500);
    } catch (err) {
      setActError(err.message);
    }
    setActSaving(false);
  }

  function toggleSubjectActive(id, on) {
    setActiveIds(prev => {
      const next = new Set(prev);
      if (on) next.add(id); else next.delete(id);
      return next;
    });
  }

  async function loadJourneyBg() {
    try {
      const res = await apiCall('/admin/landing-images');
      if (!res.ok) return;
      const data = await res.json();
      const row  = (data.images || []).find(img => img.slot_name === 'journey_bg');
      setBgUrl(row?.image_url || null);
    } catch { /* non-fatal: the panel works without the preview */ }
  }

  async function handleBgUpload(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setBgError('Image must be under 5MB'); return; }
    setBgBusy(true);
    setBgError('');
    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res  = await apiCall('/admin/landing-images', {
        method: 'POST',
        body: JSON.stringify({ slot_name: 'journey_bg', base64, filename: file.name, mimeType: file.type }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setBgUrl(data.image_url);
    } catch (err) {
      setBgError(err.message);
    }
    setBgBusy(false);
  }

  async function handleBgRemove() {
    if (!window.confirm('Remove the journey background? It will be deleted from storage.')) return;
    setBgBusy(true);
    setBgError('');
    try {
      const res  = await apiCall('/admin/landing-images/journey_bg', { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setBgUrl(null);
    } catch (err) {
      setBgError(err.message);
    }
    setBgBusy(false);
  }

  useEffect(() => { loadSubject(); }, [subject]);

  async function loadSubject() {
    setLoading(true);
    setError('');
    setSelected(null);
    setExpandedIds(new Set());
    setLevelsByChapter({});
    setNameEdit(null);
    resetForm();
    try {
      const [chRes, bossRes, countRes] = await Promise.all([
        apiCall(`/admin/journey-chapters?subject=${encodeURIComponent(subject)}`),
        apiCall(`/admin/boss-questions?subject=${encodeURIComponent(subject)}`),
        // Scoped to this tab's set, or the badges count both and a Thorough
        // level reads "21 questions" while opening empty.
        apiCall(`/admin/journey-counts?subject=${encodeURIComponent(subject)}&track=${qTrack}`),
      ]);
      const chData    = await chRes.json();
      const bossData  = await bossRes.json();
      const countData = await countRes.json();
      if (!chRes.ok) throw new Error(chData.error || 'Failed to load chapters');
      setChapters(chData.chapters || []);
      setBossQs(bossData.questions || []);
      setCounts({
        levels:   countData.levels   || {},
        chapters: countData.chapters || {},
        bosses:   countData.bosses   || {},
      });
    } catch (err) {
      setError(err.message);
      setChapters([]);
      setBossQs([]);
      setCounts({ levels: {}, chapters: {}, bosses: {} });
    }
    setLoading(false);
  }

  // Levels load lazily, once per chapter, on first expand. Multiple chapters
  // can be open at once (expandedIds is a Set); the cache persists across toggles.
  async function toggleChapter(chapterId) {
    const isOpen = expandedIds.has(chapterId);
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (isOpen) next.delete(chapterId); else next.add(chapterId);
      return next;
    });
    if (!isOpen && !(chapterId in levelsByChapter)) {
      try {
        const res  = await apiCall(`/admin/journey-levels?chapter_id=${chapterId}`);
        const data = await res.json();
        setLevelsByChapter(prev => ({ ...prev, [chapterId]: data.levels || [] }));
      } catch {
        setLevelsByChapter(prev => ({ ...prev, [chapterId]: [] }));
      }
    }
  }

  // ── Chapter / level create + rename (inline rows) ─────────────────────────

  async function saveName() {
    const { kind, id, chapterId } = nameEdit;
    const name = nameEdit.value.trim();
    if (!name) return;
    setError('');
    const isCreate = !id;
    try {
      if (kind === 'chapter') {
        if (id) {
          const res  = await apiCall(`/admin/journey-chapters/${id}`, { method: 'PUT', body: JSON.stringify({ name }) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Failed to rename chapter');
          setChapters(cs => cs.map(c => c.id === id ? data : c));
        } else {
          const res  = await apiCall('/admin/journey-chapters', { method: 'POST', body: JSON.stringify({ subject, name, sort_order: chapters.length }) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Failed to create chapter');
          setChapters(cs => [...cs, data]);
          setCounts(c => ({ ...c, chapters: { ...c.chapters, [data.id]: 0 } }));
        }
      } else {
        if (id) {
          const res  = await apiCall(`/admin/journey-levels/${id}`, { method: 'PUT', body: JSON.stringify({ name }) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Failed to rename level');
          setLevelsByChapter(prev => ({ ...prev, [chapterId]: (prev[chapterId] || []).map(l => l.id === id ? data : l) }));
        } else {
          const res  = await apiCall('/admin/journey-levels', { method: 'POST', body: JSON.stringify({ chapter_id: chapterId, name, sort_order: (levelsByChapter[chapterId] || []).length }) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Failed to create level');
          setLevelsByChapter(prev => ({ ...prev, [chapterId]: [...(prev[chapterId] || []), data] }));
          setCounts(c => ({
            ...c,
            levels:   { ...c.levels, [data.id]: 0 },
            chapters: { ...c.chapters, [chapterId]: (c.chapters[chapterId] || 0) + 1 },
          }));
        }
      }
      // Save-and-add-another: a create keeps the inline input open + cleared (it
      // stays focused since it never unmounts) so the next name is just type+Enter.
      // A rename closes the editor.
      if (isCreate) setNameEdit(ne => ({ ...ne, value: '' }));
      else setNameEdit(null);
    } catch (err) { setError(err.message); }
  }

  // ── Reorder: normalize sort_order = index across the whole list ──────────
  // (fresh rows all default to sort_order 0, so pairwise swaps alone could
  // interleave wrongly — writing indices for every changed row is robust)

  async function reorderRows(endpoint, list, index, dir, applyLocal) {
    const j = index + dir;
    if (j < 0 || j >= list.length) return;
    const newList = [...list];
    [newList[index], newList[j]] = [newList[j], newList[index]];
    const normalized = newList.map((row, i) => ({ ...row, sort_order: i }));
    const prevById = new Map(list.map(r => [r.id, r.sort_order]));
    const changed  = normalized.filter(row => prevById.get(row.id) !== row.sort_order);
    applyLocal(normalized); // optimistic
    try {
      await Promise.all(changed.map(async row => {
        const res = await apiCall(`${endpoint}/${row.id}`, { method: 'PUT', body: JSON.stringify({ sort_order: row.sort_order }) });
        if (!res.ok) {
          const d = await res.json();
          throw new Error(d.error || 'Reorder failed');
        }
      }));
    } catch (err) {
      setError(err.message);
      applyLocal(list); // revert
    }
  }

  const reorderChapters = (i, dir) =>
    reorderRows('/admin/journey-chapters', chapters, i, dir, setChapters);
  const reorderLevels = (chapterId, i, dir) =>
    reorderRows('/admin/journey-levels', levelsByChapter[chapterId] || [], i, dir,
      arr => setLevelsByChapter(prev => ({ ...prev, [chapterId]: arr })));

  // "+ Add Level" from a chapter header: expand (lazy-loads levels) then open the
  // inline new-level input inside that chapter's body.
  function addLevelToChapter(chapterId) {
    if (!expandedIds.has(chapterId)) toggleChapter(chapterId);
    setNameEdit({ kind: 'level', id: null, chapterId, value: '' });
  }

  // ── Deletes (chapter / level / question share one confirm modal) ─────────

  async function handleDeleteItem() {
    const { kind, row, chapterId } = deleteItem;
    setError('');
    try {
      if (kind === 'chapter') {
        const res  = await apiCall(`/admin/journey-chapters/${row.id}`, { method: 'DELETE' });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to delete chapter');
        setChapters(cs => cs.filter(c => c.id !== row.id));
        setBossQs(qs => qs.filter(q => q.boss_key !== `chapter:${row.id}`));
        setLevelsByChapter(prev => { const next = { ...prev }; delete next[row.id]; return next; });
        setCounts(c => { const chapters = { ...c.chapters }; delete chapters[row.id]; return { ...c, chapters }; });
        setExpandedIds(prev => { const next = new Set(prev); next.delete(row.id); return next; });
      } else if (kind === 'level') {
        const res  = await apiCall(`/admin/journey-levels/${row.id}`, { method: 'DELETE' });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to delete level');
        setLevelsByChapter(prev => ({ ...prev, [chapterId]: (prev[chapterId] || []).filter(l => l.id !== row.id) }));
        setCounts(c => {
          const levels = { ...c.levels }; delete levels[row.id];
          return { ...c, levels, chapters: { ...c.chapters, [chapterId]: Math.max(0, (c.chapters[chapterId] || 0) - 1) } };
        });
      } else if (kind === 'questions-bulk') {
        const base = selected?.kind === 'level' ? '/admin/journey-questions' : '/admin/boss-questions';
        await bulkDeleteQuestions(base, deleteItem.ids);
        const gone = new Set(deleteItem.ids);
        if (selected?.kind === 'level') {
          setLevelQs(qs => qs.filter(q => !gone.has(q.id)));
          const lid = selected.level.id;
          setCounts(c => ({ ...c, levels: { ...c.levels, [lid]: Math.max(0, (c.levels[lid] || 0) - deleteItem.ids.length) } }));
        } else {
          setBossQs(qs => qs.filter(q => !gone.has(q.id)));
        }
        // An open editor whose row just vanished would save into nothing.
        if (editing && gone.has(editing.id)) resetForm();
        setQSel(new Set());
      } else {
        const base = selected?.kind === 'level' ? '/admin/journey-questions' : '/admin/boss-questions';
        const res  = await apiCall(`${base}/${row.id}`, { method: 'DELETE' });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to delete question');
        if (selected?.kind === 'level') {
          setLevelQs(qs => qs.filter(q => q.id !== row.id));
          const lid = selected.level.id;
          setCounts(c => ({ ...c, levels: { ...c.levels, [lid]: Math.max(0, (c.levels[lid] || 0) - 1) } }));
        } else {
          setBossQs(qs => qs.filter(q => q.id !== row.id));
        }
        if (editing?.id === row.id) resetForm();
      }
      setDeleteItem(null);
    } catch (err) { setError(err.message); setDeleteItem(null); }
  }

  // ── Editor open / question form (form mechanics reused from J2) ──────────

  // Clears the fields but leaves the form open — so adding several questions in
  // a row doesn't mean re-opening it after every save.
  function resetForm() {
    setEditing(null);
    setForm(BOSS_EMPTY_FORM);
  }

  // Clears AND collapses. Used by Cancel, by finishing an edit, and whenever
  // the editor switches to a different level/boss.
  function closeForm() {
    resetForm();
    setShowForm(false);
  }

  async function openLevel(level, chapter) {
    setError('');
    closeForm();
    setSelected({ kind: 'level', level, chapter });
    setQSel(new Set());   // selection belongs to the target you were viewing
    setLevelQs([]);
    try {
      const res  = await apiCall(`/admin/journey-questions?level_id=${level.id}&track=${qTrack}`);
      const data = await res.json();
      setLevelQs(data.questions || []);
      // The server says so when it has no track column: the list it just
      // sent is every question in the level, not this set's. Without this
      // the two tabs show identical rows and look like a broken switch.
      setQUntracked(!!data.untracked);
    } catch { setLevelQs([]); }
  }

  function openBoss(chapter) { setError(''); closeForm(); setQSel(new Set()); setSelected({ kind: 'boss', chapter }); }

  // After a Paste & Parse import, leave the editor and land back on the list of
  // chapters/levels with the level (or boss's chapter) that was just filled
  // scrolled into view and briefly highlighted — so the next level to fill is
  // right there instead of back at the top of the page.
  const [landOn, setLandOn] = useState(null); // { levelId?, chapterId }
  function returnToListAt(sel) {
    if (!sel) return;
    const chapterId = sel.chapter?.id || null;
    closeForm();
    setSelected(null);
    if (chapterId) setExpandedIds(prev => (prev.has(chapterId) ? prev : new Set([...prev, chapterId])));
    setLandOn({ levelId: sel.kind === 'level' ? sel.level?.id : null, chapterId });
  }
  useEffect(() => {
    if (!landOn || selected) return;
    let tries = 0;
    let timer;
    const find = () => {
      const el = (landOn.levelId && document.querySelector(`[data-level-id="${landOn.levelId}"]`))
        || (landOn.chapterId && document.querySelector(`[data-chapter-id="${landOn.chapterId}"]`));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ap-jflash');
        setTimeout(() => el.classList.remove('ap-jflash'), 2200);
        setLandOn(null);
        return;
      }
      // The chapter's levels may still be rendering / loading.
      if (++tries < 40) timer = setTimeout(find, 100);
      else setLandOn(null);
    };
    timer = setTimeout(find, 60);
    return () => clearTimeout(timer);
  }, [landOn, selected, levelsByChapter, expandedIds]);
  function openUltimate()    { setError(''); resetForm(); setQSel(new Set()); setSelected({ kind: 'ultimate' }); }

  const bossKeyFor = (sel) => sel.kind === 'ultimate' ? 'ultimate' : `chapter:${sel.chapter.id}`;
  const editorQuestions = !selected ? [] :
    selected.kind === 'level' ? levelQs : bossQs.filter(q => q.boss_key === bossKeyFor(selected));

  // Paste & Parse bulk import: sequential POSTs to the selected target.
  // Never aborts on failure — collects errors and reports an honest summary.
  async function importParsed(parsedQuestions) {
    const isLevel  = selected.kind === 'level';
    const base     = isLevel ? '/admin/journey-questions' : '/admin/boss-questions';
    const idFields = isLevel
      ? { level_id: selected.level.id, track: qTrack }
      : { subject, boss_key: bossKeyFor(selected) };
    const existingCount = editorQuestions.length;
    let imported = 0;
    const errors = [];
    for (let i = 0; i < parsedQuestions.length; i++) {
      const q = parsedQuestions[i];
      try {
        const res = await apiCall(base, {
          method: 'POST',
          body: JSON.stringify({
            ...idFields,
            question: q.question,
            options: q.choices,             // parser emits letter-prefixed choices
            correct: q.correct,
            explanation: q.explanation || null,
            why_others_wrong: q.why_others_wrong || null,
            image_url: q.image_url || null,
            sort_order: existingCount + i,  // preserve paste order
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Import failed');
        if (isLevel) setLevelQs(qs => [...qs, data]);
        else setBossQs(qs => [...qs, data]);
        imported++;
      } catch (err) {
        errors.push(`Q${i + 1} ("${q.question.slice(0, 40)}…"): ${err.message}`);
      }
    }
    if (isLevel && imported > 0) {
      const lid = selected.level.id;
      setCounts(c => ({ ...c, levels: { ...c.levels, [lid]: (c.levels[lid] || 0) + imported } }));
    }
    return { imported, failed: errors.length, errors };
  }

  // ─── Level question round-trip: Copy (export ID-tagged) ↔ Update (by id) / Add
  // Mirrors the folder round-trip, scoped to THIS journey level's questions.
  const handleCopyLevelQuestions = () => {
    if (editorQuestions.length === 0) { alert('No questions in this level to copy.'); return; }
    setCopyText(buildIdTaggedExport(editorQuestions));
    setCopyCount(editorQuestions.length);
    setCopied(false);
    setCopyModal(true);
  };

  // customImport for the Update parser: rows with a [ID:] → UPDATE that exact
  // journey question; rows without → CREATE, assigned to THIS level (level_id).
  async function levelUpdateRoundTrip(parsed) {
    if (!selected || selected.kind !== 'level') {
      return { imported: 0, updated: 0, added: 0, failed: parsed.length, errors: ['No level selected'] };
    }
    const levelId = selected.level.id;
    const existingCount = editorQuestions.length;
    let updated = 0, added = 0, addIdx = 0;
    const errors = [];

    for (let i = 0; i < parsed.length; i++) {
      const q = parsed[i];
      const options = q.choices || q.options || [];
      const label = `Q${i + 1}${q.question_id ? ` [ID ${q.question_id}]` : ' (new)'}`;
      try {
        if (q.question_id) {
          // UPDATE existing by journey_questions.id. No duplicate created.
          // Send only the fields the export carries; images/sort_order untouched.
          const res = await apiCall(`/admin/journey-questions/${encodeURIComponent(q.question_id)}`, {
            method: 'PUT',
            body: JSON.stringify({
              question: q.question,
              options,
              correct: q.correct,
              explanation: q.explanation || null,
              why_others_wrong: q.why_others_wrong || null,
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(res.status === 404 ? 'ID not found (no matching question)' : (data.error || `HTTP ${res.status}`));
          setLevelQs(qs => qs.map(x => x.id === data.id ? data : x));
          updated++;
        } else {
          // CREATE new, assigned to this level.
          const res = await apiCall('/admin/journey-questions', {
            method: 'POST',
            body: JSON.stringify({
              level_id: levelId,
              track: qTrack,
              question: q.question,
              options,
              correct: q.correct,
              explanation: q.explanation || null,
              why_others_wrong: q.why_others_wrong || null,
              sort_order: existingCount + addIdx,
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
          setLevelQs(qs => [...qs, data]);
          added++; addIdx++;
        }
      } catch (e) {
        errors.push(`${label}: ${e.message}`);
      }
    }

    if (added > 0) {
      setCounts(c => ({ ...c, levels: { ...c.levels, [levelId]: (c.levels[levelId] || 0) + added } }));
    }
    return { imported: updated + added, updated, added, failed: errors.length, errors };
  }

  function startEdit(q) {
    setError('');
    setEditing(q);
    setShowForm(true); // editing reveals the same form, pre-filled
    setForm({
      question: q.question,
      optionA: q.options[0] || '',
      optionB: q.options[1] || '',
      optionC: q.options[2] || '',
      optionD: q.options[3] || '',
      optionE: q.options[4] || '',
      optionF: q.options[5] || '',
      correct: q.correct || 'A',
      explanation: q.explanation || '',
      why_others_wrong: typeof q.why_others_wrong === 'string' ? q.why_others_wrong : '',
      explanation_images: normalizeExplanationImages(q),
    });
  }

  // Bonus is a LEVEL-only concept (boss rounds don't have one), so this is only
  // ever called with a level question. One PUT, optimistic-free — the row
  // updates from whatever the server actually saved, not from a guess.
  async function toggleBonus(q) {
    try {
      const res = await apiCall(`/admin/journey-questions/${q.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_bonus: !q.is_bonus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setLevelQs(qs => qs.map(x => (x.id === data.id ? data : x)));
    } catch (err) {
      alert(`Could not update: ${err.message}`);
    }
  }

  // Which table this editor's questions live in — RowImageDrop PUTs the
  // uploaded URL straight onto the right one.
  const questionBase = selected?.kind === 'level' ? '/admin/journey-questions' : '/admin/boss-questions';

  // RowImageDrop has already uploaded and saved by the time this fires; this
  // just mirrors the new URL into the row so the thumbnail updates without a
  // refetch. Levels and bosses are held in separate lists.
  function handleQImageUploaded(qId, field, url) {
    const patch = qs => qs.map(x => (String(x.id) === String(qId) ? { ...x, [field]: url } : x));
    if (selected?.kind === 'level') setLevelQs(patch);
    else setBossQs(patch);
  }

  // Letters offered by the correct-select: A-D always, E/F once filled
  const offeredLetters = BOSS_LETTERS.filter((l, i) => i < 4 || form[`option${l}`].trim() !== '');
  const assembledOptions = BOSS_LETTERS.map(l => form[`option${l}`].trim()).filter(o => o !== '');
  const canSave = !saving && form.question.trim() && assembledOptions.length >= 2 && offeredLetters.includes(form.correct);

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    const isLevel = selected.kind === 'level';
    const base    = isLevel ? '/admin/journey-questions' : '/admin/boss-questions';
    const applyQs = isLevel ? setLevelQs : setBossQs;
    try {
      let res, data;
      if (editing) {
        // PUT changed fields only — server validates the merged row
        const body = {};
        if (form.question.trim() !== editing.question) body.question = form.question.trim();
        if (JSON.stringify(assembledOptions) !== JSON.stringify(editing.options)) body.options = assembledOptions;
        if (form.correct !== editing.correct) body.correct = form.correct;
        if (form.explanation.trim() !== (editing.explanation || '')) body.explanation = form.explanation.trim() || null;
        const prevWhy = typeof editing.why_others_wrong === 'string' ? editing.why_others_wrong : '';
        if (form.why_others_wrong.trim() !== prevWhy) body.why_others_wrong = form.why_others_wrong.trim() || null;
        if (JSON.stringify(form.explanation_images || []) !== JSON.stringify(normalizeExplanationImages(editing))) {
          body.explanation_images = form.explanation_images || [];
        }
        if (Object.keys(body).length === 0) { closeForm(); setSaving(false); return; }
        res  = await apiCall(`${base}/${editing.id}`, { method: 'PUT', body: JSON.stringify(body) });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to save question');
        applyQs(qs => qs.map(q => q.id === editing.id ? data : q));
      } else {
        const idFields = isLevel
          ? { level_id: selected.level.id, track: qTrack }
          : { subject, boss_key: bossKeyFor(selected) };
        const body = {
          ...idFields,
          question: form.question.trim(),
          options: assembledOptions,
          correct: form.correct,
          explanation: form.explanation.trim() || null,
          why_others_wrong: form.why_others_wrong.trim() || null,
          explanation_images: form.explanation_images || [],
        };
        res  = await apiCall(base, { method: 'POST', body: JSON.stringify(body) });
        data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to add question');
        applyQs(qs => [...qs, data]);
        if (isLevel) {
          const lid = selected.level.id;
          setCounts(c => ({ ...c, levels: { ...c.levels, [lid]: (c.levels[lid] || 0) + 1 } }));
        }
      }
      // Finishing an EDIT returns you to the list; finishing an ADD leaves the
      // form open and empty, since adding questions tends to come in runs.
      if (editing) closeForm(); else resetForm();
    } catch (err) { setError(err.message); }
    setSaving(false);
  }

  // ── Render ────────────────────────────────────────────────────────────────

  const folder = JOURNEY_SUBJECTS.find(s => s.id === subject);
  const ultCount = bossQs.filter(q => q.boss_key === 'ultimate').length;

  const renderNameInput = (placeholder) => (
    <span className="ap-jtree-nameedit">
      <input
        autoFocus
        value={nameEdit.value}
        placeholder={placeholder}
        onChange={e => setNameEdit(ne => ({ ...ne, value: e.target.value }))}
        onKeyDown={e => {
          if (e.key === 'Enter') { e.preventDefault(); saveName(); }
          if (e.key === 'Escape') setNameEdit(null);
        }}
      />
      <button className="ap-btn-pri" onClick={saveName} disabled={!nameEdit.value.trim()}>✓</button>
      <button className="ap-btn-sec" onClick={() => setNameEdit(null)}>✕</button>
    </span>
  );

  const editorTitle = !selected ? '' :
    selected.kind === 'level'
      ? `${selected.chapter.name} › 📄 ${selected.level.name}`
      : selected.kind === 'boss'
        ? `⚔ ${selected.chapter.name} Boss`
        : '👑 Ultimate Boss';

  if (loading) return <div className="ap-loading"><div className="ap-spinner" /></div>;

  return (
    <div className="ap-panel ap-journey-admin">
      <div className="ap-panel-head ap-journey-head">
        <span className="ap-journey-head-icon">🚑</span>
        <h2>First Aid Journey</h2>
      </div>

      {/* Subject scope (no difficulty in the journey) — authoring works for hidden subjects too.
          Kept at the top so the dropdown + chapter tree are immediately reachable. */}
      <div className="ap-journey-scope">
        <div className="ap-field">
          <label>Subject</label>
          <select value={subject} onChange={e => setSubject(e.target.value)}>
            {JOURNEY_SUBJECTS.map(s => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.label}{activeIds.has(s.id) ? '' : ' (hidden)'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ⚙ Journey Settings: map background + active subjects, tucked away (collapsed by default) */}
      <div className="ap-journey-settings">
        <button
          type="button"
          className="ap-journey-settings-toggle"
          onClick={() => setSettingsOpen(o => !o)}
          aria-expanded={settingsOpen}
        >
          <span>⚙ Journey Settings</span>
          <span className="ap-journey-settings-chevron">{settingsOpen ? '▾' : '▸'}</span>
        </button>

        {settingsOpen && (
          <div className="ap-journey-settings-body">
            {/* Journey map background (landing-images slot 'journey_bg') */}
            <div className="li-slot ap-journey-bg" style={{ maxWidth: 440, marginBottom: 18 }}>
              <div className="li-slot-header">
                <span className="li-slot-label">Journey Map Background</span>
                <span className="li-slot-desc">Full backdrop behind the player's parchment map. JPG/PNG/WEBP, under 5MB.</span>
              </div>

              <div className="li-slot-preview">
                {bgUrl ? (
                  <img src={bgUrl} alt="Journey background" className="li-slot-img" />
                ) : (
                  <div className="li-slot-empty">
                    <span className="li-slot-empty-icon">🖼️</span>
                    <span>No image uploaded</span>
                  </div>
                )}
              </div>

              {bgError && <div className="ap-error">{bgError}</div>}

              <div className="li-slot-actions">
                <label className={`li-upload-btn ${bgBusy ? 'uploading' : ''}`}>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={e => { handleBgUpload(e.target.files?.[0]); e.target.value = ''; }}
                    disabled={bgBusy}
                    style={{ display: 'none' }}
                  />
                  {bgBusy ? 'Working…' : '📤 Upload Image'}
                </label>

                {bgUrl && (
                  <button className="li-remove-btn" onClick={handleBgRemove} disabled={bgBusy}>
                    🗑 Remove
                  </button>
                )}
              </div>
            </div>

            {/* Journey-only activate/deactivate (gameSettings.journeyActiveSubjects) */}
            <div className="ap-settings-section" style={{ maxWidth: 640 }}>
              <div className="ap-section-hd">
                <div className="ap-section-icon">🗺️</div>
                <div>
                  <h2 className="ap-section-title-lg">Active Subjects</h2>
                  <p className="ap-section-subtitle">Players only see active subjects on the Journey page. Hidden subjects can still be authored below.</p>
                </div>
              </div>
              {JOURNEY_SECTIONS.map(sec => (
                <div key={sec.id} className="ap-settings-rows">
                  <h3 className="ap-journey-section-label">{sec.label}</h3>
                  {JOURNEY_SUBJECTS.filter(s => s.section === sec.id).map(s => (
                    <ToggleRow
                      key={s.id}
                      label={`${s.icon} ${s.label}`}
                      desc={activeIds.has(s.id) ? 'Visible on the player Journey page' : 'Hidden from players'}
                      checked={activeIds.has(s.id)}
                      onChange={on => toggleSubjectActive(s.id, on)}
                    />
                  ))}
                </div>
              ))}
              <SectionSaveBtn saving={actSaving} saved={actSaved} error={actError} onSave={saveActiveSubjects} />
            </div>
          </div>
        )}
      </div>

      {error && <div className="ap-error">{error}</div>}

      {!selected ? (
        /* ── CHAPTER CARDS: chapters → levels + bosses ────────────── */
        <>
          {chapters.length === 0 && !(nameEdit?.kind === 'chapter' && !nameEdit.id) ? (
            <div className="ap-topic-empty">
              <div className="ap-topic-empty-icon">🚑</div>
              <p>No chapters yet for {folder?.label}. Create the first chapter to start building the journey.</p>
              <button className="ap-btn-pri" onClick={() => setNameEdit({ kind: 'chapter', id: null, value: '' })}>
                ➕ Add Chapter
              </button>
            </div>
          ) : (
            <div className="ap-jcards">
              {chapters.map((ch, i) => {
                const expanded   = expandedIds.has(ch.id);
                const levels     = levelsByChapter[ch.id];
                const bossCount  = bossQs.filter(q => q.boss_key === `chapter:${ch.id}`).length;
                // Loaded level array is authoritative when open; counts map covers collapsed chapters
                const levelCount = levels?.length ?? counts.chapters[ch.id] ?? 0;
                const renaming   = nameEdit?.kind === 'chapter' && nameEdit.id === ch.id;
                return (
                  <div className={`ap-jcard${expanded ? ' is-open' : ''}`} key={ch.id} data-chapter-id={ch.id}>
                    <div className="ap-jcard-head">
                      <span className="ap-jcard-icon">📖</span>
                      {renaming ? (
                        <div className="ap-jcard-rename">{renderNameInput('Chapter name')}</div>
                      ) : (
                        <button className="ap-jcard-title" onClick={() => toggleChapter(ch.id)}>
                          <span className="ap-jcard-name">Chapter {i + 1}: {ch.name}</span>
                          <span className="ap-jcard-sub">{levelCount} level{levelCount !== 1 ? 's' : ''}</span>
                        </button>
                      )}
                      {!renaming && (
                        <div className="ap-jcard-actions">
                          <button className="ap-jcard-addlevel" onClick={() => addLevelToChapter(ch.id)} title="Add a level to this chapter">
                            + Add Level
                          </button>
                          <span className="ap-jreorder">
                            <button className="ap-jicon" onClick={() => reorderChapters(i, -1)} disabled={i === 0} title="Move chapter up">↑</button>
                            <button className="ap-jicon" onClick={() => reorderChapters(i, +1)} disabled={i === chapters.length - 1} title="Move chapter down">↓</button>
                          </span>
                          <button className="ap-jicon" onClick={() => setNameEdit({ kind: 'chapter', id: ch.id, value: ch.name })} title="Rename chapter">✏️</button>
                          <button className="ap-jicon ap-jicon-del" onClick={() => setDeleteItem({ kind: 'chapter', row: ch })} title="Delete chapter">🗑️</button>
                          <button className="ap-jicon ap-jcard-chevron" onClick={() => toggleChapter(ch.id)} title={expanded ? 'Collapse' : 'Expand'}>{expanded ? '▾' : '▸'}</button>
                        </div>
                      )}
                    </div>

                    {expanded && (
                      <div className="ap-jcard-body">
                        {levels === undefined ? (
                          <div className="ap-jtree-note">Loading levels…</div>
                        ) : (
                          <>
                            {levels.map((lv, li) => {
                              const qCount = counts.levels[lv.id] ?? 0;
                              const lvRenaming = nameEdit?.kind === 'level' && nameEdit.id === lv.id;
                              return (
                              <div className="ap-jlevel" key={lv.id} data-level-id={lv.id}>
                                <span className="ap-jlevel-num">{li + 1}</span>
                                {lvRenaming ? (
                                  <div className="ap-jlevel-rename">{renderNameInput('Level name')}</div>
                                ) : (
                                  <button className="ap-jlevel-name" onClick={() => openLevel(lv, ch)}>
                                    Level {li + 1}: {lv.name}
                                  </button>
                                )}
                                {!lvRenaming && (
                                  <div className="ap-jlevel-right">
                                    {qCount > 0
                                      ? <span className="ap-jpill">{qCount} question{qCount !== 1 ? 's' : ''}</span>
                                      : <span className="ap-jpill ap-jpill--empty">needs questions</span>}
                                    <span className="ap-jreorder">
                                      <button className="ap-jicon" onClick={() => reorderLevels(ch.id, li, -1)} disabled={li === 0} title="Move level up">↑</button>
                                      <button className="ap-jicon" onClick={() => reorderLevels(ch.id, li, +1)} disabled={li === levels.length - 1} title="Move level down">↓</button>
                                    </span>
                                    <button className="ap-jicon" onClick={() => setNameEdit({ kind: 'level', id: lv.id, chapterId: ch.id, value: lv.name })} title="Rename level">✏️</button>
                                    <button className="ap-jicon ap-jicon-del" onClick={() => setDeleteItem({ kind: 'level', row: lv, chapterId: ch.id })} title="Delete level">🗑️</button>
                                  </div>
                                )}
                              </div>
                              );
                            })}
                            {levels.length === 0 && !(nameEdit?.kind === 'level' && !nameEdit.id && nameEdit.chapterId === ch.id) && (
                              <div className="ap-jtree-note">No levels yet — add the first one.</div>
                            )}
                            {nameEdit?.kind === 'level' && !nameEdit.id && nameEdit.chapterId === ch.id ? (
                              <div className="ap-jlevel ap-jlevel--new">{renderNameInput('New level name')}</div>
                            ) : (
                              <button className="ap-jadd" onClick={() => addLevelToChapter(ch.id)}>
                                + Add Level
                              </button>
                            )}

                            <button className="ap-jboss" onClick={() => openBoss(ch)}>
                              <span className="ap-jboss-label"><span className="ap-jboss-icon">⚔️</span> Chapter Boss</span>
                              {bossCount > 0
                                ? <span className="ap-jpill">{bossCount} question{bossCount !== 1 ? 's' : ''}</span>
                                : <span className="ap-jboss-skip">⚡ Auto-skips in game</span>}
                            </button>

                            <ChapterImageLibrary chapterId={ch.id} />
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {chapters.length > 0 && (
            nameEdit?.kind === 'chapter' && !nameEdit.id ? (
              <div className="ap-jcard ap-jcard--new">{renderNameInput('New chapter name')}</div>
            ) : (
              <button className="ap-jadd ap-jadd--chapter" onClick={() => setNameEdit({ kind: 'chapter', id: null, value: '' })}>
                + Add Chapter
              </button>
            )
          )}
          {chapters.length === 0 && nameEdit?.kind === 'chapter' && !nameEdit.id && (
            <div className="ap-jcard ap-jcard--new">{renderNameInput('New chapter name')}</div>
          )}

          <button className="ap-jultimate" onClick={openUltimate}>
            <span className="ap-jultimate-icon">👑</span>
            <span className="ap-jultimate-text">
              <span className="ap-jultimate-name">Ultimate Boss</span>
              {ultCount > 0
                ? <span className="ap-jultimate-meta">{ultCount} question{ultCount !== 1 ? 's' : ''}</span>
                : <span className="ap-jultimate-skip">⚡ Auto-skips in game</span>}
            </span>
            <span className="ap-jultimate-chevron">›</span>
          </button>
        </>
      ) : (
        /* ── EDITOR: shared question form + list ──────────────────── */
        <>
          <div className="ap-journey-editor-head">
            <button className="ap-btn-back" onClick={() => { setError(''); closeForm(); setSelected(null); }}>← Back</button>
            <span className="ap-journey-editor-title">
              {folder?.icon} {folder?.label} › {editorTitle}
            </span>
            <div className="ap-journey-parse-btn" style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {selected.kind === 'level' && (
                <>
                  <button className="ap-btn-sec" onClick={handleCopyLevelQuestions} title="Copy this level's questions as editable ID-tagged text (round-trip)">
                    📋 Copy Questions
                  </button>
                  <button className="ap-btn-sec" onClick={() => setUpdateParser(true)} title="Paste edited questions back — updates by ID, adds new ones to this level">
                    ♻️ Update Questions
                  </button>
                </>
              )}
              <button className="ap-btn-sec" onClick={() => setShowParser(true)}>
                📋 Paste &amp; Parse
              </button>
              {!showForm && (
                <button className="ap-btn-pri" onClick={() => { setError(''); resetForm(); setShowForm(true); }}>
                  ➕ Add Question
                </button>
              )}
            </div>
          </div>

          {/* ── Which way through this level ─────────────────────────
              Says which set this screen is working in — the TAB chose it, so
              this reports rather than switches. It scopes the list below and
              everything written from here: Add Question, Paste & Parse and
              Update Questions all land in this set. Levels, videos and
              memory aids are shared, so it governs the questions and nothing
              else.

              Bosses are absent on purpose — a chapter boss is the chapter
              boss either way, and splitting them would mean authoring every
              boss twice to keep both routes passable. */}
          {selected.kind === 'level' && (
            <div className={`ap-qtrack is-${qTrack}`} aria-label="Which question set">
              <span className="ap-qtrack-label">Question set</span>
              <span className="ap-qtrack-now">
                {qTrack === 'full' ? '📖 Thorough' : '⚡ Concise'}
              </span>
              <span className="ap-qtrack-note">
                {qTrack === 'full'
                  ? 'The long approach — everything written before the split lives here. Switch tabs above for Concise.'
                  : 'The short approach — concise questions, its own progress. Switch tabs above for Thorough.'}
              </span>
            </div>
          )}
          {selected.kind === 'level' && qUntracked && (
            <div className="ap-qtrack-warn">
              ⚠️ <strong>The two sets are not separated in this database yet.</strong> The
              list below is every question in the level, the same under both tabs, and
              anything you add is written without a set. Run{' '}
              <code>journey-tracks-migration.sql</code> in Supabase, then restart the server.
            </div>
          )}

          {selected.kind === 'level' && (
            <LevelVideosField key={selected.level.id} levelId={selected.level.id} />
          )}

          {showForm && (
          <form onSubmit={handleSave} className="ap-qform ap-video-form">
            <h3 className="ap-video-form-title">{editing ? '✏️ Edit Question' : '➕ Add Question'}</h3>

            <div className="ap-field">
              <label>Question</label>
              <textarea
                value={form.question}
                onChange={e => set('question', e.target.value)}
                placeholder="Question text…"
                rows={3}
              />
            </div>

            <div className="ap-options-grid">
              {BOSS_LETTERS.map((l, idx) => {
                const isRequired = idx < 4;
                const hasValue = form[`option${l}`].trim() !== '';
                const showField = isRequired || hasValue || (idx > 0 && form[`option${BOSS_LETTERS[idx - 1]}`].trim() !== '');
                if (!showField) return null;
                return (
                  <div key={l} className="ap-field">
                    <label>
                      <span className={`ap-letter ${l === form.correct ? 'ap-letter-correct' : 'ap-letter-plain'}`}>{l}</span>
                      {' '}Answer {l}
                      {!isRequired && <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}> (optional)</span>}
                    </label>
                    <input
                      type="text"
                      value={form[`option${l}`]}
                      onChange={e => set(`option${l}`, e.target.value)}
                      placeholder={`Answer choice ${l}`}
                      required={isRequired}
                    />
                  </div>
                );
              })}
            </div>

            <div className="ap-field">
              <label>Correct Answer</label>
              <select value={form.correct} onChange={e => set('correct', e.target.value)}>
                {offeredLetters.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <div className="ap-field">
              <label>Explanation</label>
              <textarea
                value={form.explanation}
                onChange={e => set('explanation', e.target.value)}
                placeholder="Explain why the correct answer is correct…"
                rows={3}
              />
              <LetterRefWarning text={form.explanation} />
            </div>

            <div className="ap-field">
              <label>Why Others Are Wrong <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}>(optional)</span></label>
              <textarea
                value={form.why_others_wrong}
                onChange={e => set('why_others_wrong', e.target.value)}
                placeholder="Explain why each incorrect option is wrong..."
                rows={3}
              />
              <LetterRefWarning text={form.why_others_wrong} />
              {form.why_others_wrong && (
                <div className="explanation-preview">
                  <p className="explanation-preview-label">Preview:</p>
                  <div className="explanation-rich explanation-preview-box">
                    {parseRichText(form.why_others_wrong)}
                  </div>
                </div>
              )}
            </div>

            <ExplanationImagesField value={form.explanation_images} onChange={list => set('explanation_images', list)} />

            <div className="ap-video-form-actions">
              {/* Always offered now — Cancel is how you collapse the form again,
                  not just how you abandon an edit. */}
              <button type="button" className="ap-btn-sec" onClick={() => { setError(''); closeForm(); }}>Cancel</button>
              <button type="submit" className="ap-btn-pri" disabled={!canSave}>
                {saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Question'}
              </button>
            </div>
          </form>
          )}

          {editorQuestions.length === 0 ? (
            <div className="ap-topic-empty">
              <div className="ap-topic-empty-icon">{selected.kind === 'level' ? '📄' : selected.kind === 'boss' ? '⚔' : '👑'}</div>
              <p>
                {selected.kind === 'level'
                  ? "Players can't pass a level with no questions — add some."
                  : 'No questions yet — this boss auto-skips in game until you add some.'}
              </p>
            </div>
          ) : (
            <div className="ap-journey-q-list">
              <p className="ap-journey-q-caption">
                {editorQuestions.length} question{editorQuestions.length !== 1 ? 's' : ''}
              </p>
              {/* Multi-select bar — select-all always available, delete appears
                  once something is ticked. */}
              <div className="je-qbulk">
                <label className="je-qbulk-all">
                  <input
                    type="checkbox"
                    checked={qSel.size === editorQuestions.length && editorQuestions.length > 0}
                    ref={el => { if (el) el.indeterminate = qSel.size > 0 && qSel.size < editorQuestions.length; }}
                    onChange={() => setQSel(qSel.size === editorQuestions.length
                      ? new Set()
                      : new Set(editorQuestions.map(q => q.id)))}
                  />
                  <span>Select all</span>
                </label>
                {qSel.size > 0 && (
                  <>
                    <span className="je-qbulk-count">{qSel.size} selected</span>
                    <button
                      type="button"
                      className="ap-topic-del-btn je-qbulk-del"
                      onClick={() => setDeleteItem({ kind: 'questions-bulk', ids: [...qSel] })}
                    >
                      🗑️ Delete {qSel.size}
                    </button>
                    <button type="button" className="ap-btn-sec je-qbulk-clear" onClick={() => setQSel(new Set())}>Clear</button>
                  </>
                )}
              </div>
              {editorQuestions.map((q, qi) => (
                <div className={`ap-journey-q-row${qSel.has(q.id) ? ' ap-journey-q-row--sel' : ''}${q.is_bonus ? ' ap-journey-q-row--bonus' : ''}`} key={q.id}>
                  <input
                    type="checkbox"
                    className="je-qcheck"
                    checked={qSel.has(q.id)}
                    onChange={() => toggleQSel(q.id)}
                    aria-label="Select question"
                  />
                  {/* Position in the authored order. The list is sorted by
                      sort_order then created_at — the exact sequence a player
                      gets when they pick "In order", so these numbers match. */}
                  <span className="ap-journey-q-num">{qi + 1}</span>
                  <span className="ap-journey-q-correct">{q.correct}</span>
                  <span className="ap-journey-q-text">{q.question}</span>
                  {/* Drop an image straight onto the stem or the explanation,
                      same zones the main Question Manager row has. stopPropagation
                      so a drag over the row never trips the row's own handlers. */}
                  <div className="ap-rowdrop-wrap" onClick={e => e.stopPropagation()}>
                    <RowImageDrop
                      basePath={questionBase}
                      questionId={q.id}
                      field="image_url"
                      label="Q"
                      url={q.image_url}
                      onUploaded={handleQImageUploaded}
                    />
                    <RowImageDrop
                      basePath={questionBase}
                      questionId={q.id}
                      field="explanation_image_url"
                      label="Expl"
                      url={q.explanation_image_url}
                      onUploaded={handleQImageUploaded}
                    />
                  </div>
                  <div className="ap-video-row-actions">
                    {/* Bonus is a level-only reward round — boss questions have
                        no such thing, so the toggle only appears there. */}
                    {selected.kind === 'level' && (
                      <button
                        className={`ap-bonus-toggle${q.is_bonus ? ' is-bonus' : ''}`}
                        onClick={() => toggleBonus(q)}
                        title={q.is_bonus ? 'Bonus question — click to unmark' : 'Mark as a bonus question'}
                      >⭐</button>
                    )}
                    <button className="ap-topic-edit-btn" onClick={() => startEdit(q)} title="Edit">✏️</button>
                    <button className="ap-topic-del-btn" onClick={() => setDeleteItem({ kind: 'question', row: q })} title="Delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {deleteItem && (
        <div className="ap-backdrop" onClick={() => setDeleteItem(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">{deleteItem.kind === 'chapter' ? '🗂️' : deleteItem.kind === 'level' ? '📄' : '🚑'}</div>
            <h3>
              {deleteItem.kind === 'chapter' ? `Delete chapter "${deleteItem.row.name}"?`
                : deleteItem.kind === 'level' ? `Delete level "${deleteItem.row.name}"?`
                : deleteItem.kind === 'questions-bulk'
                  ? `Delete ${deleteItem.ids.length} question${deleteItem.ids.length === 1 ? '' : 's'}?`
                  : 'Delete this question?'}
            </h3>
            <p>
              {deleteItem.kind === 'chapter'
                ? 'Deletes this chapter, all its levels and their questions, and its boss questions.'
                : deleteItem.kind === 'level'
                  ? 'Deletes this level and all its questions.'
                  : deleteItem.kind === 'questions-bulk'
                    ? 'The selected questions are removed permanently. This cannot be undone.'
                    : `"${deleteItem.row.question.slice(0, 80)}${deleteItem.row.question.length > 80 ? '…' : ''}"`}
            </p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDeleteItem(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDeleteItem}>
                {deleteItem.kind === 'questions-bulk' ? `Delete ${deleteItem.ids.length}` : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showParser && selected && (
        <QuestionParser
          activeFolder={subject}
          selectedTopic={null}
          selectedDifficulty="easy"
          customImport={importParsed}
          onImport={(result) => { if (result?.imported > 0) returnToListAt(selected); }}
          onClose={() => setShowParser(false)}
        />
      )}

      {/* Round-trip: Update Questions — reuses the parser, routes by [ID:] (per level) */}
      {updateParser && selected?.kind === 'level' && (
        <QuestionParser
          activeFolder={subject}
          selectedTopic={null}
          selectedDifficulty="easy"
          customImport={levelUpdateRoundTrip}
          onImport={(result) => { if ((result?.imported || result?.added || result?.updated) > 0) returnToListAt(selected); }}
          onClose={() => setUpdateParser(false)}
        />
      )}

      {/* Round-trip: Copy Questions — ID-tagged editable text to copy out (per level) */}
      {copyModal && (
        <div className="ap-backdrop" onClick={e => e.target === e.currentTarget && setCopyModal(false)}>
          <div className="ap-modal" style={{ maxWidth: 720, width: '90%' }}>
            <div className="ap-modal-head">
              <h2>📋 Copy Questions</h2>
              <button className="ap-modal-x" onClick={() => setCopyModal(false)}>✕</button>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <p style={{ marginTop: 0, fontSize: 13, opacity: 0.85, lineHeight: 1.5 }}>
                {copyCount} question{copyCount !== 1 ? 's' : ''} from this level, ID-tagged and editable.
                Paste into an editor, edit, then bring it back via <strong>♻️ Update Questions</strong>.
                Keep each <code>[ID: …]</code> line to <strong>update</strong> that exact question.
                To <strong>add</strong> a new one, start its block with a number (e.g. <code>1.</code>)
                and no <code>[ID:]</code> line — it&rsquo;s created in this level.
              </p>
              <textarea
                style={{ width: '100%', minHeight: 320, fontFamily: 'monospace', fontSize: 13,
                         padding: 10, borderRadius: 8, boxSizing: 'border-box' }}
                readOnly
                value={copyText}
                onFocus={e => e.target.select()}
              />
            </div>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setCopyModal(false)}>Close</button>
              <button
                className="ap-btn-pri"
                onClick={async () => {
                  try { await navigator.clipboard.writeText(copyText); }
                  catch { /* clipboard may be blocked; textarea is still selectable */ }
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
              >
                {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── First Aid Journey: clean inline editor (Question Manager sidebar) ──────────
// From-scratch, fully inline: subject -> chapters -> levels -> questions, all
// expanding in place (no view-swapping). Reuses the existing journey endpoints,
// the shared QuestionParser, and the standard question-form idioms.
function JourneyEditor() {
  const [subject,  setSubject]  = useState(JOURNEY_SUBJECTS[0].id);
  const [chapters, setChapters] = useState([]);
  const [bossQs,   setBossQs]   = useState([]);                       // all boss questions for the subject
  const [counts,   setCounts]   = useState({ levels: {}, chapters: {}, bosses: {} });
  const [levelsByChapter,   setLevelsByChapter]   = useState({});     // chapter_id -> levels[] (lazy)
  const [questionsByLevel,  setQuestionsByLevel]  = useState({});     // level_id   -> questions[] (lazy)
  const [expandedChapters,  setExpandedChapters]  = useState(() => new Set());
  const [expandedTargets,   setExpandedTargets]   = useState(() => new Set()); // 'level:ID' | 'boss:KEY'
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  // Inline create/rename: { kind:'chapter'|'level', id, chapterId?, value }
  const [nameEdit,   setNameEdit]   = useState(null);
  const [deleteItem, setDeleteItem] = useState(null); // { kind, row, chapterId?, target?, ids? }
  // Multi-select for bulk question delete. Scoped to ONE target at a time
  // (key = targetKey): several levels can be expanded at once, and a selection
  // spanning them would make "delete 12 questions" impossible to sanity-check
  // before confirming. Ticking a row in another target moves the selection there.
  const [qSel, setQSel] = useState({ key: null, ids: new Set() });

  const selCount = (key) => (qSel.key === key ? qSel.ids.size : 0);
  function toggleQSel(key, id) {
    setQSel(prev => {
      const ids = prev.key === key ? new Set(prev.ids) : new Set();
      if (ids.has(id)) ids.delete(id); else ids.add(id);
      return { key, ids };
    });
  }
  function toggleQSelAll(key, rows) {
    setQSel(prev => {
      const all = prev.key === key && prev.ids.size === rows.length;
      return { key, ids: all ? new Set() : new Set(rows.map(r => r.id)) };
    });
  }
  const clearQSel = () => setQSel({ key: null, ids: new Set() });

  // One shared question form across targets (only one open at a time)
  const [qEditor, setQEditor] = useState(null); // { targetKey, target, mode:'add'|'edit', id? }
  const [form,    setForm]    = useState(BOSS_EMPTY_FORM);
  const [qSaving, setQSaving] = useState(false);
  const [parserTarget, setParserTarget] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => { loadSubject(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [subject]);

  async function loadSubject() {
    setLoading(true); setError('');
    setExpandedChapters(new Set()); setExpandedTargets(new Set());
    setLevelsByChapter({}); setQuestionsByLevel({});
    setNameEdit(null); closeForm();
    try {
      const [chRes, bossRes, countRes] = await Promise.all([
        apiCall(`/admin/journey-chapters?subject=${encodeURIComponent(subject)}`),
        apiCall(`/admin/boss-questions?subject=${encodeURIComponent(subject)}`),
        apiCall(`/admin/journey-counts?subject=${encodeURIComponent(subject)}`),
      ]);
      const chData    = await chRes.json();
      const bossData  = await bossRes.json();
      const countData = await countRes.json();
      if (!chRes.ok) throw new Error(chData.error || 'Failed to load chapters');
      setChapters(chData.chapters || []);
      setBossQs(bossData.questions || []);
      setCounts({ levels: countData.levels || {}, chapters: countData.chapters || {}, bosses: countData.bosses || {} });
    } catch (err) {
      setError(err.message); setChapters([]); setBossQs([]); setCounts({ levels: {}, chapters: {}, bosses: {} });
    }
    setLoading(false);
  }

  // ── Target helpers (a "target" is a level or a boss that owns questions) ──────
  const targetKey       = (t) => t.kind === 'level' ? `level:${t.levelId}` : `boss:${t.bossKey}`;
  const targetBase      = (t) => t.kind === 'level' ? '/admin/journey-questions' : '/admin/boss-questions';
  const targetIdFields  = (t) => t.kind === 'level' ? { level_id: t.levelId } : { subject, boss_key: t.bossKey };
  const targetQuestions = (t) => t.kind === 'level' ? (questionsByLevel[t.levelId] || []) : bossQs.filter(q => q.boss_key === t.bossKey);

  // ── Expansion (lazy-load + cache) ─────────────────────────────────────────────
  async function toggleChapter(id) {
    const open = expandedChapters.has(id);
    setExpandedChapters(prev => { const n = new Set(prev); if (open) n.delete(id); else n.add(id); return n; });
    if (!open && !(id in levelsByChapter)) {
      try {
        const res  = await apiCall(`/admin/journey-levels?chapter_id=${id}`);
        const data = await res.json();
        setLevelsByChapter(prev => ({ ...prev, [id]: data.levels || [] }));
      } catch { setLevelsByChapter(prev => ({ ...prev, [id]: [] })); }
    }
  }

  async function toggleTarget(target) {
    const key  = targetKey(target);
    const open = expandedTargets.has(key);
    setExpandedTargets(prev => { const n = new Set(prev); if (open) n.delete(key); else n.add(key); return n; });
    if (!open && target.kind === 'level' && !(target.levelId in questionsByLevel)) {
      try {
        const res  = await apiCall(`/admin/journey-questions?level_id=${target.levelId}`);
        const data = await res.json();
        setQuestionsByLevel(prev => ({ ...prev, [target.levelId]: data.questions || [] }));
      } catch { setQuestionsByLevel(prev => ({ ...prev, [target.levelId]: [] })); }
    }
  }

  // ── Chapter / level create + rename (save-and-add-another on create) ──────────
  async function saveName() {
    const { kind, id, chapterId } = nameEdit;
    const name = nameEdit.value.trim();
    if (!name) return;
    setError('');
    const isCreate = !id;
    try {
      if (kind === 'chapter') {
        if (id) {
          const res  = await apiCall(`/admin/journey-chapters/${id}`, { method: 'PUT', body: JSON.stringify({ name }) });
          const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Rename failed');
          setChapters(cs => cs.map(c => c.id === id ? data : c));
        } else {
          const res  = await apiCall('/admin/journey-chapters', { method: 'POST', body: JSON.stringify({ subject, name, sort_order: chapters.length }) });
          const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Create failed');
          setChapters(cs => [...cs, data]);
          setCounts(c => ({ ...c, chapters: { ...c.chapters, [data.id]: 0 } }));
        }
      } else {
        if (id) {
          const res  = await apiCall(`/admin/journey-levels/${id}`, { method: 'PUT', body: JSON.stringify({ name }) });
          const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Rename failed');
          setLevelsByChapter(prev => ({ ...prev, [chapterId]: (prev[chapterId] || []).map(l => l.id === id ? data : l) }));
        } else {
          const res  = await apiCall('/admin/journey-levels', { method: 'POST', body: JSON.stringify({ chapter_id: chapterId, name, sort_order: (levelsByChapter[chapterId] || []).length }) });
          const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Create failed');
          setLevelsByChapter(prev => ({ ...prev, [chapterId]: [...(prev[chapterId] || []), data] }));
          setCounts(c => ({ ...c, levels: { ...c.levels, [data.id]: 0 }, chapters: { ...c.chapters, [chapterId]: (c.chapters[chapterId] || 0) + 1 } }));
        }
      }
      // A create keeps the inline input open + cleared (stays focused) for rapid entry; a rename closes.
      if (isCreate) setNameEdit(ne => ({ ...ne, value: '' })); else setNameEdit(null);
    } catch (err) { setError(err.message); }
  }

  // ── Deletes (chapter / level / question share one confirm modal) ──────────────
  async function handleDeleteItem() {
    const { kind, row, chapterId, target, ids } = deleteItem;
    setError('');
    try {
      if (kind === 'questions-bulk') {
        const t = target;
        await bulkDeleteQuestions(targetBase(t), ids);
        const gone = new Set(ids);
        if (t.kind === 'level') {
          setQuestionsByLevel(prev => ({ ...prev, [t.levelId]: (prev[t.levelId] || []).filter(q => !gone.has(q.id)) }));
          setCounts(c => ({ ...c, levels: { ...c.levels, [t.levelId]: Math.max(0, (c.levels[t.levelId] || 0) - ids.length) } }));
        } else {
          setBossQs(qs => qs.filter(q => !gone.has(q.id)));
        }
        // An open editor whose row just vanished would save into nothing.
        if (qEditor?.mode === 'edit' && gone.has(qEditor.id)) closeForm();
        clearQSel();
        setDeleteItem(null);
        return;
      }
      if (kind === 'chapter') {
        const res  = await apiCall(`/admin/journey-chapters/${row.id}`, { method: 'DELETE' });
        const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Delete failed');
        setChapters(cs => cs.filter(c => c.id !== row.id));
        setBossQs(qs => qs.filter(q => q.boss_key !== `chapter:${row.id}`));
        setLevelsByChapter(prev => { const n = { ...prev }; delete n[row.id]; return n; });
        setCounts(c => { const ch = { ...c.chapters }; delete ch[row.id]; return { ...c, chapters: ch }; });
        setExpandedChapters(prev => { const n = new Set(prev); n.delete(row.id); return n; });
      } else if (kind === 'level') {
        const res  = await apiCall(`/admin/journey-levels/${row.id}`, { method: 'DELETE' });
        const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Delete failed');
        setLevelsByChapter(prev => ({ ...prev, [chapterId]: (prev[chapterId] || []).filter(l => l.id !== row.id) }));
        setQuestionsByLevel(prev => { const n = { ...prev }; delete n[row.id]; return n; });
        setCounts(c => {
          const lv = { ...c.levels }; delete lv[row.id];
          return { ...c, levels: lv, chapters: { ...c.chapters, [chapterId]: Math.max(0, (c.chapters[chapterId] || 0) - 1) } };
        });
        setExpandedTargets(prev => { const n = new Set(prev); n.delete(`level:${row.id}`); return n; });
      } else { // question
        const t    = target;
        const res  = await apiCall(`${targetBase(t)}/${row.id}`, { method: 'DELETE' });
        const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Delete failed');
        if (t.kind === 'level') {
          setQuestionsByLevel(prev => ({ ...prev, [t.levelId]: (prev[t.levelId] || []).filter(q => q.id !== row.id) }));
          setCounts(c => ({ ...c, levels: { ...c.levels, [t.levelId]: Math.max(0, (c.levels[t.levelId] || 0) - 1) } }));
        } else {
          setBossQs(qs => qs.filter(q => q.id !== row.id));
        }
        if (qEditor?.mode === 'edit' && qEditor.id === row.id) closeForm();
      }
      setDeleteItem(null);
    } catch (err) { setError(err.message); setDeleteItem(null); }
  }

  // Bonus is a LEVEL-only concept — only ever called for a level target.
  async function toggleBonus(target, q) {
    try {
      const res = await apiCall(`/admin/journey-questions/${q.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_bonus: !q.is_bonus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setQuestionsByLevel(prev => ({ ...prev, [target.levelId]: (prev[target.levelId] || []).map(x => (x.id === data.id ? data : x)) }));
    } catch (err) {
      alert(`Could not update: ${err.message}`);
    }
  }

  // ── Question form ─────────────────────────────────────────────────────────────
  function closeForm() { setQEditor(null); setForm(BOSS_EMPTY_FORM); }
  function openAdd(target) { setError(''); setForm(BOSS_EMPTY_FORM); setQEditor({ targetKey: targetKey(target), target, mode: 'add' }); }
  function openEdit(target, q) {
    setError('');
    setForm({
      question: q.question,
      optionA: q.options[0] || '', optionB: q.options[1] || '', optionC: q.options[2] || '',
      optionD: q.options[3] || '', optionE: q.options[4] || '', optionF: q.options[5] || '',
      correct: q.correct || 'A',
      explanation: q.explanation || '',
      why_others_wrong: typeof q.why_others_wrong === 'string' ? q.why_others_wrong : '',
      explanation_images: normalizeExplanationImages(q),
    });
    setQEditor({ targetKey: targetKey(target), target, mode: 'edit', id: q.id });
  }

  const offeredLetters   = BOSS_LETTERS.filter((l, i) => i < 4 || form[`option${l}`].trim() !== '');
  const assembledOptions = BOSS_LETTERS.map(l => form[`option${l}`].trim()).filter(o => o !== '');
  const canSaveQ = !qSaving && form.question.trim() && assembledOptions.length >= 2 && offeredLetters.includes(form.correct);

  async function saveQuestion(e) {
    e.preventDefault();
    if (!qEditor) return;
    const t = qEditor.target;
    setError(''); setQSaving(true);
    const fields = {
      question: form.question.trim(),
      options: assembledOptions,
      correct: form.correct,
      explanation: form.explanation.trim() || null,
      why_others_wrong: form.why_others_wrong.trim() || null,
      explanation_images: form.explanation_images || [],
    };
    try {
      if (qEditor.mode === 'edit') {
        const res  = await apiCall(`${targetBase(t)}/${qEditor.id}`, { method: 'PUT', body: JSON.stringify(fields) });
        const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Save failed');
        if (t.kind === 'level') setQuestionsByLevel(prev => ({ ...prev, [t.levelId]: (prev[t.levelId] || []).map(q => q.id === data.id ? data : q) }));
        else setBossQs(qs => qs.map(q => q.id === data.id ? data : q));
      } else {
        const res  = await apiCall(targetBase(t), { method: 'POST', body: JSON.stringify({ ...targetIdFields(t), ...fields }) });
        const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Add failed');
        if (t.kind === 'level') {
          setQuestionsByLevel(prev => ({ ...prev, [t.levelId]: [...(prev[t.levelId] || []), data] }));
          setCounts(c => ({ ...c, levels: { ...c.levels, [t.levelId]: (c.levels[t.levelId] || 0) + 1 } }));
        } else {
          setBossQs(qs => [...qs, data]);
        }
      }
      closeForm();
    } catch (err) { setError(err.message); }
    setQSaving(false);
  }

  // Paste & Parse: sequential POSTs to the parser's target; honest error summary
  async function importParsed(parsed) {
    if (!parserTarget) return { imported: 0, failed: 0, errors: [] };
    const t = parserTarget;
    const existing = targetQuestions(t).length;
    let imported = 0;
    const errors = [];
    for (let i = 0; i < parsed.length; i++) {
      const q = parsed[i];
      try {
        const res = await apiCall(targetBase(t), {
          method: 'POST',
          body: JSON.stringify({
            ...targetIdFields(t),
            question: q.question,
            options: q.choices,
            correct: q.correct,
            explanation: q.explanation || null,
            why_others_wrong: q.why_others_wrong || null,
            image_url: q.image_url || null,
            sort_order: existing + i,
          }),
        });
        const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Import failed');
        if (t.kind === 'level') setQuestionsByLevel(prev => ({ ...prev, [t.levelId]: [...(prev[t.levelId] || []), data] }));
        else setBossQs(qs => [...qs, data]);
        imported++;
      } catch (err) {
        errors.push(`Q${i + 1} ("${q.question.slice(0, 40)}…"): ${err.message}`);
      }
    }
    if (t.kind === 'level' && imported > 0) {
      setCounts(c => ({ ...c, levels: { ...c.levels, [t.levelId]: (c.levels[t.levelId] || 0) + imported } }));
    }
    return { imported, failed: errors.length, errors };
  }

  // ── Render ────────────────────────────────────────────────────────────────────
  const folder = JOURNEY_SUBJECTS.find(s => s.id === subject);

  const renderNameInput = (placeholder) => (
    <span className="ap-jtree-nameedit">
      <input
        autoFocus
        value={nameEdit.value}
        placeholder={placeholder}
        onChange={e => setNameEdit(ne => ({ ...ne, value: e.target.value }))}
        onKeyDown={e => {
          if (e.key === 'Enter') { e.preventDefault(); saveName(); }
          if (e.key === 'Escape') setNameEdit(null);
        }}
      />
      <button className="ap-btn-pri" onClick={saveName} disabled={!nameEdit.value.trim()}>✓</button>
      <button className="ap-btn-sec" onClick={() => setNameEdit(null)}>✕</button>
    </span>
  );

  const renderQuestionForm = (target) => (
    <form onSubmit={saveQuestion} className="ap-qform je-qform">
      <h3 className="ap-video-form-title">{qEditor.mode === 'edit' ? '✏️ Edit Question' : '➕ Add Question'}</h3>
      <div className="ap-field">
        <label>Question</label>
        <textarea value={form.question} onChange={e => set('question', e.target.value)} placeholder="Question text…" rows={3} />
      </div>
      <div className="ap-options-grid">
        {BOSS_LETTERS.map((l, idx) => {
          const isRequired = idx < 4;
          const hasValue   = form[`option${l}`].trim() !== '';
          const showField  = isRequired || hasValue || (idx > 0 && form[`option${BOSS_LETTERS[idx - 1]}`].trim() !== '');
          if (!showField) return null;
          return (
            <div key={l} className="ap-field">
              <label>
                <span className={`ap-letter ${l === form.correct ? 'ap-letter-correct' : 'ap-letter-plain'}`}>{l}</span>
                {' '}Answer {l}
                {!isRequired && <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}> (optional)</span>}
              </label>
              <input type="text" value={form[`option${l}`]} onChange={e => set(`option${l}`, e.target.value)} placeholder={`Answer choice ${l}`} required={isRequired} />
            </div>
          );
        })}
      </div>
      <div className="ap-field">
        <label>Correct Answer</label>
        <select value={form.correct} onChange={e => set('correct', e.target.value)}>
          {offeredLetters.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <div className="ap-field">
        <label>Explanation</label>
        <textarea value={form.explanation} onChange={e => set('explanation', e.target.value)} placeholder="Explain why the correct answer is correct…" rows={3} />
        <LetterRefWarning text={form.explanation} />
      </div>
      <div className="ap-field">
        <label>Why Others Are Wrong <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}>(optional)</span></label>
        <textarea value={form.why_others_wrong} onChange={e => set('why_others_wrong', e.target.value)} placeholder="Explain why each incorrect option is wrong..." rows={3} />
        <LetterRefWarning text={form.why_others_wrong} />
        {form.why_others_wrong && (
          <div className="explanation-preview">
            <p className="explanation-preview-label">Preview:</p>
            <div className="explanation-rich explanation-preview-box">{parseRichText(form.why_others_wrong)}</div>
          </div>
        )}
      </div>
      <ExplanationImagesField value={form.explanation_images} onChange={list => set('explanation_images', list)} />
      <div className="ap-video-form-actions">
        <button type="button" className="ap-btn-sec" onClick={closeForm}>Cancel</button>
        <button type="submit" className="ap-btn-pri" disabled={!canSaveQ}>{qSaving ? 'Saving…' : qEditor.mode === 'edit' ? 'Save Changes' : 'Add Question'}</button>
      </div>
    </form>
  );

  const renderTargetBody = (target) => {
    if (target.kind === 'level' && !(target.levelId in questionsByLevel)) {
      return <div className="ap-jtree-note">Loading questions…</div>;
    }
    const key      = targetKey(target);
    const qs       = targetQuestions(target);
    const formHere = qEditor && qEditor.targetKey === key;
    return (
      <>
        {qs.length === 0 ? (
          <div className="ap-jtree-note">No questions yet{target.kind === 'level' ? ' — players cannot pass an empty level.' : ' — this boss auto-skips in game until you add some.'}</div>
        ) : (
          <div className="je-qlist">
            {/* Multi-select bar — select-all always available, delete appears
                once something is ticked. */}
            <div className="je-qbulk">
              <label className="je-qbulk-all">
                <input
                  type="checkbox"
                  checked={selCount(key) === qs.length && qs.length > 0}
                  ref={el => { if (el) el.indeterminate = selCount(key) > 0 && selCount(key) < qs.length; }}
                  onChange={() => toggleQSelAll(key, qs)}
                />
                <span>Select all</span>
              </label>
              {selCount(key) > 0 && (
                <>
                  <span className="je-qbulk-count">{selCount(key)} selected</span>
                  <button
                    type="button"
                    className="ap-topic-del-btn je-qbulk-del"
                    onClick={() => setDeleteItem({ kind: 'questions-bulk', target, ids: [...qSel.ids] })}
                  >
                    🗑️ Delete {selCount(key)}
                  </button>
                  <button type="button" className="ap-btn-sec je-qbulk-clear" onClick={clearQSel}>Clear</button>
                </>
              )}
            </div>
            {qs.map((q, qi) => (
              <div className={`ap-journey-q-row${qSel.key === key && qSel.ids.has(q.id) ? ' ap-journey-q-row--sel' : ''}${q.is_bonus ? ' ap-journey-q-row--bonus' : ''}`} key={q.id}>
                <input
                  type="checkbox"
                  className="je-qcheck"
                  checked={qSel.key === key && qSel.ids.has(q.id)}
                  onChange={() => toggleQSel(key, q.id)}
                  aria-label="Select question"
                />
                {/* Position in the authored order — matches the player's
                    "In order" sequence (sort_order, then created_at). */}
                <span className="ap-journey-q-num">{qi + 1}</span>
                <span className="ap-journey-q-correct">{q.correct}</span>
                <span className="ap-journey-q-text">{q.question}</span>
                <div className="ap-video-row-actions">
                  {/* Bonus is a level-only reward round — boss questions have
                      no such thing, so the toggle only appears there. */}
                  {target.kind === 'level' && (
                    <button
                      className={`ap-bonus-toggle${q.is_bonus ? ' is-bonus' : ''}`}
                      onClick={() => toggleBonus(target, q)}
                      title={q.is_bonus ? 'Bonus question — click to unmark' : 'Mark as a bonus question'}
                    >⭐</button>
                  )}
                  <button className="ap-topic-edit-btn" onClick={() => openEdit(target, q)} title="Edit">✏️</button>
                  <button className="ap-topic-del-btn" onClick={() => setDeleteItem({ kind: 'question', row: q, target })} title="Delete">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {formHere ? renderQuestionForm(target) : (
          <div className="je-target-actions">
            <button className="ap-btn-pri" onClick={() => openAdd(target)}>➕ Add Question</button>
            <button className="ap-btn-sec" onClick={() => setParserTarget(target)}>📋 Paste &amp; Parse</button>
          </div>
        )}
      </>
    );
  };

  const renderBossBlock = (target, label, cls) => {
    const open  = expandedTargets.has(targetKey(target));
    const count = targetQuestions(target).length;
    return (
      <div className={`je-bossblock ${cls}`}>
        <button className="je-boss-head" onClick={() => toggleTarget(target)}>
          <span className="je-caret">{open ? '▾' : '▸'}</span>
          <span className="je-boss-label">{label}</span>
          {count > 0
            ? <span className="ap-jtree-count">{count} question{count !== 1 ? 's' : ''}</span>
            : <span className="ap-journey-boss-hint">auto-skips in game</span>}
        </button>
        {open && <div className="je-target-body">{renderTargetBody(target)}</div>}
      </div>
    );
  };

  const renderLevel = (ch, lv, li) => {
    const target = { kind: 'level', levelId: lv.id, chapterId: ch.id };
    const open   = expandedTargets.has(targetKey(target));
    const qCount = counts.levels[lv.id] ?? 0;
    return (
      <div className="je-level" key={lv.id}>
        <div className="je-level-head">
          {nameEdit?.kind === 'level' && nameEdit.id === lv.id ? (
            <span className="je-level-nameedit">{renderNameInput('Level name')}</span>
          ) : (
            <button className="je-level-name" onClick={() => toggleTarget(target)}>
              <span className="je-caret">{open ? '▾' : '▸'}</span>
              📄 {li + 1}. {lv.name}
              {qCount > 0
                ? <span className="ap-jtree-count"> · {qCount} question{qCount !== 1 ? 's' : ''}</span>
                : <span className="ap-jtree-empty-badge">needs questions</span>}
            </button>
          )}
          <div className="je-row-actions">
            <button className="ap-topic-edit-btn" onClick={() => setNameEdit({ kind: 'level', id: lv.id, chapterId: ch.id, value: lv.name })} title="Rename">✏️</button>
            <button className="ap-topic-del-btn" onClick={() => setDeleteItem({ kind: 'level', row: lv, chapterId: ch.id })} title="Delete">🗑️</button>
          </div>
        </div>
        {open && <div className="je-target-body je-level-body">{renderTargetBody(target)}</div>}
      </div>
    );
  };

  const renderChapter = (ch, ci) => {
    const open       = expandedChapters.has(ch.id);
    const levels     = levelsByChapter[ch.id];
    const levelCount = levels?.length ?? counts.chapters[ch.id] ?? 0;
    return (
      <div className="je-chapter" key={ch.id}>
        <div className="je-chapter-head">
          <button className="je-expand" onClick={() => toggleChapter(ch.id)}>{open ? '▾' : '▸'}</button>
          {nameEdit?.kind === 'chapter' && nameEdit.id === ch.id ? (
            renderNameInput('Chapter name')
          ) : (
            <span className="je-chapter-name" onClick={() => toggleChapter(ch.id)}>
              Chapter {ci + 1}: {ch.name}
              <span className="ap-jtree-count"> · {levelCount} level{levelCount !== 1 ? 's' : ''}</span>
            </span>
          )}
          <div className="je-row-actions">
            <button className="ap-topic-edit-btn" onClick={() => setNameEdit({ kind: 'chapter', id: ch.id, value: ch.name })} title="Rename">✏️</button>
            <button className="ap-topic-del-btn" onClick={() => setDeleteItem({ kind: 'chapter', row: ch })} title="Delete">🗑️</button>
          </div>
        </div>
        {open && (
          <div className="je-chapter-body">
            {levels === undefined ? (
              <div className="ap-jtree-note">Loading levels…</div>
            ) : (
              <>
                {levels.map((lv, li) => renderLevel(ch, lv, li))}
                {levels.length === 0 && !(nameEdit?.kind === 'level' && !nameEdit.id && nameEdit.chapterId === ch.id) && (
                  <div className="ap-jtree-note">No levels yet — add the first one.</div>
                )}
                {nameEdit?.kind === 'level' && !nameEdit.id && nameEdit.chapterId === ch.id ? (
                  <div className="je-nameedit-row">{renderNameInput('New level name')}</div>
                ) : (
                  <button className="ap-jtree-add" onClick={() => setNameEdit({ kind: 'level', id: null, chapterId: ch.id, value: '' })}>➕ New Level</button>
                )}
                {renderBossBlock({ kind: 'boss', bossKey: `chapter:${ch.id}` }, '⚔ Chapter Boss', 'je-boss')}
              </>
            )}
          </div>
        )}
      </div>
    );
  };

  if (loading) return <div className="ap-loading"><div className="ap-spinner" /></div>;

  return (
    <div className="je-root">
      <div className="ap-panel-head">
        <h2>🚑 First Aid Journey</h2>
      </div>

      <div className="ap-journey-scope">
        <div className="ap-field">
          <label>Subject</label>
          <select value={subject} onChange={e => setSubject(e.target.value)}>
            {JOURNEY_SECTIONS.map(sec => (
              <optgroup key={sec.id} label={sec.label}>
                {JOURNEY_SUBJECTS.filter(s => s.section === sec.id).map(s => (
                  <option key={s.id} value={s.id}>{s.icon} {s.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="ap-error">{error}</div>}

      {chapters.length === 0 && !(nameEdit?.kind === 'chapter' && !nameEdit.id) ? (
        <div className="ap-topic-empty">
          <div className="ap-topic-empty-icon">🚑</div>
          <p>No chapters yet for {folder?.label}. Create the first chapter to start building the journey.</p>
          <button className="ap-btn-pri" onClick={() => setNameEdit({ kind: 'chapter', id: null, value: '' })}>➕ New Chapter</button>
        </div>
      ) : (
        <div className="je-chapters">
          {chapters.map((ch, ci) => renderChapter(ch, ci))}
        </div>
      )}

      {chapters.length > 0 && (
        nameEdit?.kind === 'chapter' && !nameEdit.id
          ? <div className="je-nameedit-row">{renderNameInput('New chapter name')}</div>
          : <button className="ap-jtree-add" onClick={() => setNameEdit({ kind: 'chapter', id: null, value: '' })}>➕ New Chapter</button>
      )}
      {chapters.length === 0 && nameEdit?.kind === 'chapter' && !nameEdit.id && (
        <div className="je-nameedit-row">{renderNameInput('New chapter name')}</div>
      )}

      {renderBossBlock({ kind: 'boss', bossKey: 'ultimate' }, '👑 Ultimate Boss', 'je-ultimate')}

      {deleteItem && (
        <div className="ap-backdrop" onClick={() => setDeleteItem(null)}>
          <div className="ap-confirm" onClick={e => e.stopPropagation()}>
            <div className="ap-confirm-icon">{deleteItem.kind === 'chapter' ? '🗂️' : deleteItem.kind === 'level' ? '📄' : '🚑'}</div>
            <h3>
              {deleteItem.kind === 'chapter' ? `Delete chapter "${deleteItem.row.name}"?`
                : deleteItem.kind === 'level' ? `Delete level "${deleteItem.row.name}"?`
                : deleteItem.kind === 'questions-bulk'
                  ? `Delete ${deleteItem.ids.length} question${deleteItem.ids.length === 1 ? '' : 's'}?`
                  : 'Delete this question?'}
            </h3>
            <p>
              {deleteItem.kind === 'chapter'
                ? 'Deletes this chapter, all its levels and their questions, and its boss questions.'
                : deleteItem.kind === 'level'
                  ? 'Deletes this level and all its questions.'
                  : deleteItem.kind === 'questions-bulk'
                    ? 'The selected questions are removed permanently. This cannot be undone.'
                    : `"${deleteItem.row.question.slice(0, 80)}${deleteItem.row.question.length > 80 ? '…' : ''}"`}
            </p>
            <div className="ap-modal-foot">
              <button className="ap-btn-sec" onClick={() => setDeleteItem(null)}>Cancel</button>
              <button className="ap-btn-danger" onClick={handleDeleteItem}>
                {deleteItem.kind === 'questions-bulk' ? `Delete ${deleteItem.ids.length}` : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {parserTarget && (
        <QuestionParser
          activeFolder={subject}
          selectedTopic={null}
          selectedDifficulty="easy"
          customImport={importParsed}
          onImport={() => {}}
          onClose={() => setParserTarget(null)}
        />
      )}
    </div>
  );
}

// ── Tower Editor ──────────────────────────────────────────────────────────────

const TE_ZONES = [
  { id: 1,  start: 1,  end: 10,  name: 'The Basement',            subject: 'biochemistry',     color: '#6c5ce7', icon: '🧱' },
  { id: 2,  start: 11, end: 20,  name: 'The Laboratory',          subject: 'microbiology',     color: '#00b894', icon: '🧫' },
  { id: 3,  start: 21, end: 30,  name: 'The Ward',                subject: 'pharmacology',     color: '#0984e3', icon: '💊' },
  { id: 4,  start: 31, end: 40,  name: 'The Clinic',              subject: 'neurology',        color: '#fd79a8', icon: '🧠' },
  { id: 5,  start: 41, end: 50,  name: 'The Cardio Unit',         subject: 'cardiology',       color: '#e17055', icon: '❤️' },
  { id: 6,  start: 51, end: 60,  name: 'The Research Floor',      subject: 'biostatistics',    color: '#00cec9', icon: '📊' },
  { id: 7,  start: 61, end: 70,  name: 'The GI Tract',            subject: 'gastroenterology', color: '#fdcb6e', icon: '🫃' },
  { id: 8,  start: 71, end: 80,  name: 'The Lungs',               subject: 'pulmonology',      color: '#74b9ff', icon: '🫁' },
  { id: 9,  start: 81, end: 90,  name: 'The Reproductive System', subject: 'reproductive',     color: '#e84393', icon: '👶' },
  { id: 10, start: 91, end: 100, name: 'The Summit',              subject: 'all',              color: '#f5c518', icon: '🏆' },
];

const TE_BOSS_NAMES = {
  10: 'The Biochemistry Titan',    20: 'The Microbiology Overlord',
  30: 'The Pharmacology Guardian', 40: 'The Neural Nexus',
  50: 'The Cardiac Colossus',      60: 'The Statistics Sage',
  70: 'The GI Guardian',           80: 'The Pulmonary Sentinel',
  90: 'The Obstetric Warden',      100: 'The Supreme Physician',
};

function teFloorType(f) {
  if (f % 10 === 0) return 'boss';
  if (f % 5 === 0) return 'challenge';
  return 'normal';
}

const TE_REQUIRED = { normal: 3, challenge: 5, boss: 10 };

function teFloorName(floor) {
  const type = teFloorType(floor);
  if (type === 'boss') return TE_BOSS_NAMES[floor] || `Boss Floor ${floor}`;
  if (type === 'challenge') return `Floor ${floor} — Challenge`;
  return `Floor ${floor}`;
}

function TowerEditorPanel() {
  const [questions, setQuestions]   = useState([]);
  const [loading,   setLoading]     = useState(true);
  const [search,    setSearch]      = useState('');
  const [floorFilter, setFloorFilter] = useState('all');
  const [collapsed, setCollapsed]   = useState({});
  const [addingTo,  setAddingTo]    = useState(null);
  const [addSearch, setAddSearch]   = useState('');
  const [updating,  setUpdating]    = useState({});
  const [busyZone,  setBusyZone]    = useState(null);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const res  = await apiCall('/admin/questions');
      const data = await res.json();
      setQuestions(data.questions || []);
    } finally {
      setLoading(false);
    }
  }

  // Build floor→questions map
  const floorMap = {};
  for (let i = 1; i <= 100; i++) floorMap[i] = [];
  for (const q of questions) {
    const f = q.tower_floor;
    if (f >= 1 && f <= 100) floorMap[f].push(q);
  }

  // Summary
  let readyFloors = 0;
  let neededTotal = 0;
  for (let i = 1; i <= 100; i++) {
    const req = TE_REQUIRED[teFloorType(i)];
    if (floorMap[i].length >= req) readyFloors++;
    else neededTotal += req - floorMap[i].length;
  }

  async function patchFloor(question, newFloor) {
    const id  = question.id;
    setUpdating(u => ({ ...u, [id]: true }));
    try {
      const modes    = Array.isArray(question.game_modes) ? question.game_modes : [];
      const newModes = newFloor != null && !modes.includes('tower') ? [...modes, 'tower'] : modes;
      const body     = { tower_floor: newFloor ?? null };
      if (newFloor != null) body.game_modes = newModes;
      const res  = await apiCall(`/admin/questions/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body:   JSON.stringify(body),
      });
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || 'Update failed');
      setQuestions(qs => qs.map(q => q.id === updated.id ? updated : q));
      return updated;
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setUpdating(u => ({ ...u, [id]: false }));
    }
  }

  async function clearFloor(floor) {
    const assigned = floorMap[floor];
    if (!assigned.length) return;
    if (!window.confirm(`Remove all ${assigned.length} question(s) from Floor ${floor}?`)) return;
    for (const q of assigned) await patchFloor(q, null);
  }

  async function autoAssignZone(zone) {
    const pool = questions.filter(q => {
      const isSubj  = zone.subject === 'all' || q.subject === zone.subject;
      const tf      = q.tower_floor;
      const inZone  = tf >= zone.start && tf <= zone.end;
      const unset   = !tf || tf < 1 || tf > 100;
      return isSubj && (inZone || unset);
    });

    if (!pool.length) {
      alert(`No questions available for ${zone.name}. Add questions for "${zone.subject === 'all' ? 'any subject' : zone.subject}" in Question Manager first.`);
      return;
    }

    const floorList  = Array.from({ length: 10 }, (_, i) => zone.start + i);
    const totalSlots = floorList.reduce((s, f) => s + TE_REQUIRED[teFloorType(f)], 0);
    if (!window.confirm(`Auto-assign ${pool.length} question(s) across floors ${zone.start}–${zone.end} (${totalSlots} slots total)? Existing zone assignments will be cleared first.`)) return;

    setBusyZone(zone.id);

    // Clear zone
    for (const f of floorList) {
      for (const q of [...floorMap[f]]) await patchFloor(q, null);
    }

    // Assign round-robin
    let pi = 0;
    for (const floor of floorList) {
      const req = TE_REQUIRED[teFloorType(floor)];
      for (let j = 0; j < req && pi < pool.length; j++, pi++) {
        await patchFloor(pool[pi], floor);
      }
    }

    setBusyZone(null);
  }

  function shouldShowFloor(floor) {
    const type  = teFloorType(floor);
    const req   = TE_REQUIRED[type];
    const count = floorMap[floor]?.length || 0;
    const ready = count >= req;
    if (search) return String(floor).includes(search.trim());
    if (floorFilter === 'ready')     return ready;
    if (floorFilter === 'incomplete') return !ready;
    if (floorFilter === 'boss')      return type === 'boss';
    if (floorFilter === 'challenge') return type === 'challenge';
    return true;
  }

  if (loading) return <div className="ap-loading">Loading Tower Editor…</div>;

  return (
    <div className="te-panel">

      {/* ── Summary bar ─────────────────────────────────────── */}
      <div className="te-summary">
        <div className="te-summary-left">
          <div className="te-summary-stat">
            <span className="te-sum-val te-sum-green">{readyFloors}</span>
            <span className="te-sum-lbl">/ 100 floors ready</span>
          </div>
          <div className="te-summary-divider" />
          <div className="te-summary-stat">
            <span className="te-sum-val te-sum-red">{neededTotal}</span>
            <span className="te-sum-lbl">questions still needed</span>
          </div>
        </div>
        <div className="te-summary-right">
          <div className="te-sum-bar-wrap">
            <div className="te-sum-bar">
              <div className="te-sum-fill" style={{ width: `${readyFloors}%` }} />
            </div>
            <span className="te-sum-pct">{readyFloors}%</span>
          </div>
          <button className="ap-btn-sec te-reload-btn" onClick={loadAll}>↺ Reload</button>
        </div>
      </div>

      {/* ── Controls ────────────────────────────────────────── */}
      <div className="te-controls">
        <div className="te-search-wrap">
          <span className="te-search-icon">🔍</span>
          <input
            type="number"
            min={1} max={100}
            className="te-search-input"
            placeholder="Jump to floor…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="te-search-clear" onClick={() => setSearch('')}>✕</button>
          )}
        </div>
        <div className="te-filter-pills">
          {[
            { id: 'all',        label: 'All Floors'   },
            { id: 'ready',      label: '✅ Ready'      },
            { id: 'incomplete', label: '⚠️ Incomplete' },
            { id: 'boss',       label: '🔴 Boss Only'  },
            { id: 'challenge',  label: '🟡 Challenge'  },
          ].map(f => (
            <button
              key={f.id}
              className={`te-filter-pill ${floorFilter === f.id ? 'active' : ''}`}
              onClick={() => setFloorFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Zone sections ───────────────────────────────────── */}
      {TE_ZONES.map(zone => {
        const visibleFloors = Array.from({ length: 10 }, (_, i) => zone.start + i).filter(shouldShowFloor);
        if (!visibleFloors.length) return null;

        const zoneReady  = visibleFloors.filter(f => floorMap[f].length >= TE_REQUIRED[teFloorType(f)]).length;
        const isCollapsed = collapsed[zone.id];
        const isBusy     = busyZone === zone.id;

        return (
          <div key={zone.id} className="te-zone" style={{ '--zc': zone.color }}>
            <div className="te-zone-head" onClick={() => setCollapsed(c => ({ ...c, [zone.id]: !c[zone.id] }))}>
              <div className="te-zone-head-l">
                <span className="te-zone-icon">{zone.icon}</span>
                <div className="te-zone-meta">
                  <span className="te-zone-title">Zone {zone.id} — {zone.name}</span>
                  <span className="te-zone-subj">{zone.subject === 'all' ? 'All Subjects' : zone.subject.charAt(0).toUpperCase() + zone.subject.slice(1)}</span>
                </div>
                <span className={`te-zone-badge ${zoneReady === visibleFloors.length ? 'all-ready' : ''}`}>
                  {zoneReady}/{visibleFloors.length} ready
                </span>
              </div>
              <div className="te-zone-head-r" onClick={e => e.stopPropagation()}>
                <button
                  className="te-auto-btn"
                  onClick={() => autoAssignZone(zone)}
                  disabled={isBusy}
                >
                  {isBusy ? '⏳ Assigning…' : '⚡ Auto Assign'}
                </button>
                <span className="te-chevron" onClick={e => { e.stopPropagation(); setCollapsed(c => ({ ...c, [zone.id]: !c[zone.id] })); }}>
                  {isCollapsed ? '▶' : '▼'}
                </span>
              </div>
            </div>

            {!isCollapsed && (
              <div className="te-floor-grid">
                {visibleFloors.map(floor => {
                  const type     = teFloorType(floor);
                  const req      = TE_REQUIRED[type];
                  const assigned = floorMap[floor] || [];
                  const count    = assigned.length;
                  const ready    = count >= req;
                  const pct      = Math.min(100, (count / req) * 100);
                  const isHere   = addingTo === floor;

                  const available = questions.filter(q => {
                    const isSubj = zone.subject === 'all' || q.subject === zone.subject;
                    return isSubj && q.tower_floor !== floor;
                  }).filter(q => {
                    if (!addSearch.trim()) return true;
                    const s = addSearch.toLowerCase();
                    return String(q.id).toLowerCase().includes(s) || q.question.toLowerCase().includes(s);
                  });

                  return (
                    <div key={floor} className={`te-floor-card te-ft-${type} ${ready ? 'te-ready' : 'te-incomplete'}`}>
                      {/* Floor header */}
                      <div className="te-fc-head">
                        <div className="te-fc-head-l">
                          <span className="te-floor-num">Floor {floor}</span>
                          <span className={`te-type-badge te-tb-${type}`}>{type.toUpperCase()}</span>
                        </div>
                        <button
                          className="te-clear-btn"
                          onClick={() => clearFloor(floor)}
                          disabled={count === 0 || isBusy}
                          title="Remove all questions from this floor"
                        >
                          Clear
                        </button>
                      </div>

                      {/* Floor name */}
                      <div className="te-floor-name">{teFloorName(floor)}</div>

                      {/* Progress */}
                      <div className="te-fc-progress">
                        <div className="te-fc-bar"><div className="te-fc-fill" style={{ width: `${pct}%` }} /></div>
                        <div className="te-fc-pinfo">
                          <span className="te-fc-count">{count}/{req} questions</span>
                          {ready
                            ? <span className="te-status-ok">✅ Ready</span>
                            : <span className="te-status-warn">⚠️ Needs {req - count} more</span>}
                        </div>
                      </div>

                      {/* Assigned questions */}
                      <div className="te-q-list">
                        {assigned.length === 0 && (
                          <div className="te-q-empty">No questions assigned yet</div>
                        )}
                        {assigned.map(q => (
                          <div key={q.id} className="te-q-row">
                            <div className="te-q-info">
                              <span className="te-q-id">{q.id}</span>
                              <span className="te-q-preview" title={q.question}>
                                {q.question.length > 60 ? q.question.slice(0, 60) + '…' : q.question}
                              </span>
                            </div>
                            <button
                              className="te-remove-btn"
                              onClick={() => patchFloor(q, null)}
                              disabled={!!updating[q.id] || isBusy}
                            >
                              {updating[q.id] ? '…' : 'Remove'}
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Add question */}
                      {isHere ? (
                        <div className="te-add-panel">
                          <div className="te-add-search-row">
                            <input
                              type="text"
                              className="te-add-search"
                              placeholder="Search by ID or question text…"
                              value={addSearch}
                              onChange={e => setAddSearch(e.target.value)}
                              autoFocus
                            />
                            <button className="te-add-cancel" onClick={() => { setAddingTo(null); setAddSearch(''); }}>✕</button>
                          </div>
                          <div className="te-add-list">
                            {available.slice(0, 25).map(q => (
                              <button
                                key={q.id}
                                className="te-add-opt"
                                onClick={() => { patchFloor(q, floor); setAddingTo(null); setAddSearch(''); }}
                                disabled={!!updating[q.id]}
                              >
                                <span className="te-add-opt-id">{q.id}</span>
                                <span className="te-add-opt-txt">{q.question.slice(0, 75)}{q.question.length > 75 ? '…' : ''}</span>
                                {q.tower_floor ? (
                                  <span className="te-add-opt-cur">Currently Floor {q.tower_floor}</span>
                                ) : null}
                              </button>
                            ))}
                            {available.length === 0 && (
                              <div className="te-add-empty">No matching questions found for this zone's subject</div>
                            )}
                            {available.length > 25 && (
                              <div className="te-add-more">Showing 25 of {available.length} — refine search to narrow</div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <button
                          className="te-add-btn"
                          onClick={() => { setAddingTo(floor); setAddSearch(''); }}
                          disabled={isBusy}
                        >
                          + Add Question
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Settings helpers ───────────────────────────────────────────────────────────

function withDefaults(raw) {
  return {
    // legacy compat
    hardModeEnabled:          raw.hardModeEnabled         ?? false,
    step2Enabled:             raw.step2Enabled            ?? false,
    timerDuration:            raw.timerDefault            ?? raw.timerDuration            ?? 20,
    startingLives:            raw.battleRoyaleLives       ?? raw.startingLives            ?? 3,
    // Easy Mode settings
    easyModeTimer:            raw.easyModeTimer           ?? 30,
    easyModeExplanationTime:  raw.easyModeExplanationTime ?? 15,
    easyModeHideExplanations: raw.easyModeHideExplanations ?? false,
    easyModeDescription:      raw.easyModeDescription     ?? 'Perfect for learning. Questions present straightforward clinical scenarios with detailed explanations to build your foundation.',
    easyModeLabel:            raw.easyModeLabel           ?? 'Easy Mode',
    // Hard Mode settings
    hardModeTimer:            raw.hardModeTimer           ?? 30,  // HARDCODED: 30s for hard mode
    hardModeExplanationTime:  raw.hardModeExplanationTime ?? 20,  // HARDCODED: 20s explanation
    hardModeHideExplanations: raw.hardModeHideExplanations ?? false,
    hardModeDescription:      raw.hardModeDescription     ?? 'For advanced students. Questions present concepts in tricky and complex clinical scenarios that challenge your deeper understanding.',
    hardModeLabel:            raw.hardModeLabel           ?? 'Hard Mode',
    // Section 1: Question settings
    timerDefault:             raw.timerDefault            ?? raw.timerDuration            ?? 20,
    timerSpeedRace:           raw.timerSpeedRace          ?? 10,
    timerTriviaPursuit:       raw.timerTriviaPursuit      ?? 25,
    timerScanMaster:          raw.timerScanMaster         ?? 25,
    explanationTime:          raw.explanationTime         ?? 5,
    speedRaceQuestions:       raw.speedRaceQuestions      ?? 20,
    battleRoyaleMaxQ:         raw.battleRoyaleMaxQ        ?? 0,
    minQuestionsPerCategory:  raw.minQuestionsPerCategory ?? 5,
    // Section 2: Lives & difficulty
    battleRoyaleLives:        raw.battleRoyaleLives       ?? raw.startingLives            ?? 3,
    suddenDeathTrigger:       raw.suddenDeathTrigger      ?? 2,
    suddenDeathTimer:         raw.suddenDeathTimer        ?? 5,
    towerFloorLives:          raw.towerFloorLives         ?? 3,
    bossTolerance:            raw.bossTolerance           ?? 0,
    journeyThreshold:         raw.journeyThreshold        ?? 50,
    // Section 3: Lobby
    maxPlayersPerLobby:       raw.maxPlayersPerLobby      ?? 10,
    minPlayersToStart:        raw.minPlayersToStart       ?? 2,
    maxBotsPerLobby:          raw.maxBotsPerLobby         ?? 3,
    lobbyAutoStart:           raw.lobbyAutoStart          ?? 0,
    allowGuests:              raw.allowGuests             ?? true,
    allowQuickJoin:           raw.allowQuickJoin          ?? true,
    // Section 4: XP & Progression
    xpFirst:                  raw.xpFirst                 ?? 100,
    xpSecond:                 raw.xpSecond                ?? 70,
    xpThird:                  raw.xpThird                 ?? 50,
    xpOther:                  raw.xpOther                 ?? 25,
    xpPerCorrect:             raw.xpPerCorrect            ?? 5,
    xpDailyChallenge:         raw.xpDailyChallenge        ?? 50,
    xpPerLevel:               raw.xpPerLevel              ?? 500,
    streakBonusMultiplier:    raw.streakBonusMultiplier   ?? 2,
    // Section 5: Game modes
    modesBattleRoyale:        raw.modesBattleRoyale       ?? true,
    modesSpeedRace:           raw.modesSpeedRace          ?? true,
    modesTriviaPursuit:       raw.modesTriviaPursuit      ?? true,
    modesScanMaster:          raw.modesScanMaster         ?? true,
    modesTower:               raw.modesTower              ?? true,
    dailyChallengeEnabled:    raw.dailyChallengeEnabled   ?? true,
    weeklyTournamentEnabled:  raw.weeklyTournamentEnabled ?? false,
    powerUpsEnabled:          raw.powerUpsEnabled         ?? true,
    // Section 6: Maintenance
    maintenanceMode:          raw.maintenanceMode         ?? false,
    maintenanceMessage:       raw.maintenanceMessage      ?? '',
    maxConcurrentLobbies:     raw.maxConcurrentLobbies    ?? 0,
    // Section 7: UI
    useNewDashboard:          raw.useNewDashboard         ?? false,
    minigamesTheme:           raw.minigamesTheme          ?? 'default',
    showStreakCounter:         raw.showStreakCounter        ?? true,
    showPlayerCount:          raw.showPlayerCount         ?? true,
    showCorrectAnswer:        raw.showCorrectAnswer       ?? true,
    showGameLeaderboard:      raw.showGameLeaderboard     ?? true,
    soundEffectsEnabled:      raw.soundEffectsEnabled     ?? true,
    backgroundMusicEnabled:   raw.backgroundMusicEnabled  ?? true,
    // Section 8: Tower / Story Mode
    towerQuestionsNormal:     raw.towerQuestionsNormal    ?? 3,
    towerQuestionsChallenge:  raw.towerQuestionsChallenge ?? 5,
    towerQuestionsBoss:       raw.towerQuestionsBoss      ?? 10,
    towerQuestionTimer:       raw.towerQuestionTimer      ?? 20,
    towerXpNormal:            raw.towerXpNormal           ?? 30,
    towerXpChallenge:         raw.towerXpChallenge        ?? 60,
    towerXpBoss:              raw.towerXpBoss             ?? 150,
    towerXpPerfectBonus:      raw.towerXpPerfectBonus     ?? 20,
    towerXpZoneBonus:         raw.towerXpZoneBonus        ?? 200,
    towerTotalFloors:         raw.towerTotalFloors        ?? 100,
    towerChallengeInterval:   raw.towerChallengeInterval  ?? 5,
    towerBossInterval:        raw.towerBossInterval       ?? 10,
    ...Object.fromEntries(
      DEFAULT_TOWER_ZONES.flatMap((z, i) => [
        [`towerZone${i + 1}Name`, raw[`towerZone${i + 1}Name`] ?? z.name],
        [`towerZone${i + 1}Desc`, raw[`towerZone${i + 1}Desc`] ?? z.desc],
      ])
    ),
  };
}

function SliderRow({ label, desc, min, max, step, unit, value, onChange }) {
  return (
    <div className="ap-srow">
      <div className="ap-srow-info">
        <div className="ap-srow-label">{label}</div>
        <div className="ap-srow-desc">{desc}</div>
      </div>
      <div className="ap-srow-ctrl">
        <div className="ap-slider-ctrl">
          <input
            type="range"
            min={min} max={max} step={step} value={value}
            onChange={e => onChange(Number(e.target.value))}
            className="ap-range"
          />
          <div className="ap-range-val">
            <input
              type="number"
              min={min} max={max} value={value}
              onChange={e => {
                const v = Math.max(min, Math.min(max, Number(e.target.value)));
                if (!isNaN(v)) onChange(v);
              }}
              className="ap-range-num"
            />
            <span className="ap-range-unit">{unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// A row that picks one of a few named options, for settings that are not a
// yes/no. Same shape as ToggleRow so the rows still line up.
function ChoiceRow({ label, desc, value, options, onChange }) {
  return (
    <div className="ap-srow">
      <div className="ap-srow-info">
        <div className="ap-srow-label">{label}</div>
        <div className="ap-srow-desc">{desc}</div>
      </div>
      <div className="ap-srow-ctrl">
        <div className="ap-choice">
          {options.map(o => (
            <button
              key={o.value}
              type="button"
              className={`ap-choice-btn${value === o.value ? ' is-on' : ''}`}
              aria-pressed={value === o.value}
              onClick={() => onChange(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, checked, onChange }) {
  return (
    <div className="ap-srow">
      <div className="ap-srow-info">
        <div className="ap-srow-label">{label}</div>
        <div className="ap-srow-desc">{desc}</div>
      </div>
      <div className="ap-srow-ctrl">
        <label className="ap-toggle">
          <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
          <span className="ap-slider" />
        </label>
      </div>
    </div>
  );
}

function SectionSaveBtn({ saving, saved, error, onSave }) {
  const cls = saved ? 'saved' : error ? 'error' : '';
  const label = saving ? 'Saving…' : saved ? '✓ Saved!' : error ? '✗ Failed — try again' : 'Save Settings';
  return (
    <div className="ap-section-footer">
      {error && <span className="ap-section-save-err">{error}</span>}
      <button className={`ap-section-save-btn ${cls}`} onClick={onSave} disabled={saving}>
        {label}
      </button>
    </div>
  );
}

function TextareaRow({ label, desc, value, onChange, placeholder }) {
  return (
    <div className="ap-srow ap-srow-tall">
      <div className="ap-srow-info">
        <div className="ap-srow-label">{label}</div>
        <div className="ap-srow-desc">{desc}</div>
      </div>
      <div className="ap-srow-ctrl ap-srow-ctrl-wide">
        <textarea
          className="ap-settings-textarea"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={2}
        />
      </div>
    </div>
  );
}

function ZoneRow({ zoneNum, name, desc, onNameChange, onDescChange }) {
  return (
    <div className="ap-zone-row">
      <div className="ap-zone-header">
        <span className="ap-zone-badge">Zone {zoneNum}</span>
      </div>
      <div className="ap-zone-fields">
        <input
          type="text"
          className="ap-input-plain"
          value={name}
          onChange={e => onNameChange(e.target.value)}
          placeholder={`Zone ${zoneNum} name`}
          maxLength={100}
        />
        <textarea
          className="ap-settings-textarea"
          value={desc}
          onChange={e => onDescChange(e.target.value)}
          placeholder="Zone description…"
          rows={2}
          maxLength={500}
        />
      </div>
    </div>
  );
}

// ── Landing Images Panel ─────────────────────────────────────────────────────────

const LANDING_IMAGE_SLOTS = [
  { id: 'hero_bg',       label: 'Hero Background Image',      desc: 'Full-bleed background image for the hero section' },
  { id: 'battle_royale', label: 'Battle Royale Card Image',   desc: 'Image for the Battle Royale game mode card' },
  { id: 'speed_race',    label: 'Speed Race Card Image',      desc: 'Image for the Speed Race game mode card' },
  { id: 'tower',         label: 'The Tower Card Image',       desc: 'Image for The Tower game mode card' },
  { id: 'more_to_come',  label: 'More to Come Card Image',    desc: 'Image for the More to Come placeholder card' },
  { id: 'uwa_hero',      label: 'Medworld Hero',      desc: 'Wide banner behind the title on the Medworld / Saudi MLE page' },
];

function LandingImagesPanel() {
  const [images, setImages]     = useState({});
  const [loading, setLoading]   = useState(true);
  const [uploading, setUploading] = useState({});
  const [error, setError]       = useState('');
  const [navbarBlur, setNavbarBlur] = useState(true);
  const [savingNav, setSavingNav] = useState(false);
  const [navSaveMsg, setNavSaveMsg] = useState('');

  // Hero background dimming settings
  const [heroBgDimEnabled, setHeroBgDimEnabled] = useState(false);  // OFF by default
  const [heroBgDimOpacity, setHeroBgDimOpacity] = useState(40);
  const [savingDim, setSavingDim] = useState(false);
  const [dimSaveMsg, setDimSaveMsg] = useState('');

  useEffect(() => {
    loadImages();
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const res = await apiCall('/admin/settings');
      if (res.ok) {
        const data = await res.json();
        setNavbarBlur(data.navbarBlurEnabled !== false);
        setHeroBgDimEnabled(data.hero_bg_dim_enabled !== false);
        setHeroBgDimOpacity(data.hero_bg_dim_opacity || 40);
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  }

  async function saveNavbarSettings() {
    setSavingNav(true);
    setNavSaveMsg('');
    try {
      await apiCall('/admin/settings', {
        method: 'POST',
        body: JSON.stringify({ navbarBlurEnabled: navbarBlur }),
      });
      setNavSaveMsg('success');
      setTimeout(() => setNavSaveMsg(''), 3000);
    } catch (err) {
      setNavSaveMsg('error');
      setTimeout(() => setNavSaveMsg(''), 3000);
    }
    setSavingNav(false);
  }


  async function saveDimSettings() {
    setSavingDim(true);
    setDimSaveMsg('');
    try {
      await apiCall('/admin/settings', {
        method: 'POST',
        body: JSON.stringify({
          hero_bg_dim_enabled: heroBgDimEnabled,
          hero_bg_dim_opacity: heroBgDimOpacity,
        }),
      });
      setDimSaveMsg('success');
      setTimeout(() => setDimSaveMsg(''), 3000);
    } catch (err) {
      setDimSaveMsg('error');
      setTimeout(() => setDimSaveMsg(''), 3000);
    }
    setSavingDim(false);
  }

  async function loadImages() {
    setLoading(true);
    try {
      const res = await apiCall('/admin/landing-images');
      if (!res.ok) throw new Error('Failed to load images');
      const data = await res.json();
      const map = {};
      (data.images || []).forEach(img => { map[img.slot_name] = img.image_url; });
      setImages(map);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  async function handleUpload(slot, file) {
    if (!file) return;
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('Image must be under 5MB');
      return;
    }

    setUploading(u => ({ ...u, [slot]: true }));
    setError('');

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await apiCall('/admin/landing-images', {
        method: 'POST',
        body: JSON.stringify({
          slot_name: slot,
          base64,
          filename: file.name,
          mimeType: file.type,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setImages(prev => ({ ...prev, [slot]: data.image_url }));
    } catch (err) {
      setError(err.message);
    }

    setUploading(u => ({ ...u, [slot]: false }));
  }

  async function handleRemove(slot) {
    if (!window.confirm('Remove this image? It will be deleted from storage.')) return;

    setUploading(u => ({ ...u, [slot]: true }));
    setError('');

    try {
      const res = await apiCall(`/admin/landing-images/${slot}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');

      setImages(prev => {
        const copy = { ...prev };
        delete copy[slot];
        return copy;
      });
    } catch (err) {
      setError(err.message);
    }

    setUploading(u => ({ ...u, [slot]: false }));
  }

  if (loading) return <div className="ap-loading">Loading Landing Images…</div>;

  return (
    <div className="li-panel">
      <div className="li-header">
        <div className="li-header-icon">🖼️</div>
        <div>
          <h2 className="li-header-title">Landing Page</h2>
          <p className="li-header-desc">Manage images and settings for the public landing page.</p>
        </div>
      </div>

      {error && <div className="li-error">{error}</div>}

      {/* Navigation Bar Settings Section */}
      <div className="li-settings-section">
        <h3 className="li-settings-title">🔲 Navigation Bar Settings</h3>
        <div className="li-setting-row">
          <div className="li-setting-info">
            <span className="li-setting-label">Navigation Bar Overlay</span>
            <span className="li-setting-desc">When enabled, the navbar has a dark semi-transparent background with blur effect. When disabled, links float directly over the background image.</span>
          </div>
          <button
            className={`li-toggle ${navbarBlur ? 'on' : 'off'}`}
            onClick={() => setNavbarBlur(!navbarBlur)}
            disabled={savingNav}
          >
            <span className="li-toggle-slider"></span>
            <span className="li-toggle-label">{navbarBlur ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <div className="li-save-row">
          <button
            className="li-save-btn"
            onClick={saveNavbarSettings}
            disabled={savingNav}
          >
            {savingNav ? '⏳ Saving...' : '💾 Save Navigation Settings'}
          </button>
          {navSaveMsg === 'success' && <span className="li-save-success">✓ Saved successfully</span>}
          {navSaveMsg === 'error' && <span className="li-save-error">✗ Failed to save</span>}
        </div>
      </div>

      {/* Hero Background Dimming Settings Section */}
      <div className="li-settings-section">
        <h3 className="li-settings-title">🌙 Hero Background Dimming</h3>

        <div className="li-setting-row">
          <div className="li-setting-info">
            <span className="li-setting-label">Dim Background Image</span>
            <span className="li-setting-desc">Apply a dark overlay on the hero background image to improve text readability</span>
          </div>
          <button
            className={`li-toggle ${heroBgDimEnabled ? 'on' : 'off'}`}
            onClick={() => setHeroBgDimEnabled(!heroBgDimEnabled)}
            disabled={savingDim}
          >
            <span className="li-toggle-slider"></span>
            <span className="li-toggle-label">{heroBgDimEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {heroBgDimEnabled && (
          <div className="li-setting-row li-setting-slider-row">
            <div className="li-setting-info">
              <span className="li-setting-label">Dim Intensity</span>
              <span className="li-setting-desc">Adjust how dark the overlay appears (0% = no dimming, 80% = very dark)</span>
            </div>
            <div className="li-slider-control">
              <input
                type="range"
                min="0"
                max="80"
                value={heroBgDimOpacity}
                onChange={(e) => setHeroBgDimOpacity(parseInt(e.target.value))}
                className="li-slider"
              />
              <span className="li-slider-value">{heroBgDimOpacity}%</span>
            </div>
          </div>
        )}

        <div className="li-save-row">
          <button
            className="li-save-btn"
            onClick={saveDimSettings}
            disabled={savingDim}
          >
            {savingDim ? '⏳ Saving...' : '💾 Save Dimming Settings'}
          </button>
          {dimSaveMsg === 'success' && <span className="li-save-success">✓ Saved successfully</span>}
          {dimSaveMsg === 'error' && <span className="li-save-error">✗ Failed to save</span>}
        </div>
      </div>

      {/* Images Section */}
      <h3 className="li-images-title">🖼️ Landing Page Images</h3>

      <div className="li-grid">
        {LANDING_IMAGE_SLOTS.map(slot => (
          <div key={slot.id} className="li-slot">
            <div className="li-slot-header">
              <span className="li-slot-label">{slot.label}</span>
              <span className="li-slot-desc">{slot.desc}</span>
            </div>

            <div className="li-slot-preview">
              {images[slot.id] ? (
                <img src={images[slot.id]} alt={slot.label} className="li-slot-img" />
              ) : (
                <div className="li-slot-empty">
                  <span className="li-slot-empty-icon">🖼️</span>
                  <span>No image uploaded</span>
                </div>
              )}
            </div>

            <div className="li-slot-actions">
              <label className={`li-upload-btn ${uploading[slot.id] ? 'uploading' : ''}`}>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={e => handleUpload(slot.id, e.target.files?.[0])}
                  disabled={uploading[slot.id]}
                  style={{ display: 'none' }}
                />
                {uploading[slot.id] ? 'Uploading…' : '📤 Upload Image'}
              </label>

              {images[slot.id] && (
                <button
                  className="li-remove-btn"
                  onClick={() => handleRemove(slot.id)}
                  disabled={uploading[slot.id]}
                >
                  🗑️ Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Settings Panel ─────────────────────────────────────────────────────────────

function SettingsPanel() {
  const SECTIONS = ['questions', 'lives', 'lobby', 'xp', 'modes', 'easyMode', 'hardMode', 'maintenance', 'ui', 'tower'];
  const sectionInit = () => Object.fromEntries(SECTIONS.map(k => [k, false]));
  const sectionErrInit = () => Object.fromEntries(SECTIONS.map(k => [k, '']));

  const [settings,    setSettings]    = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [saving,      setSaving]      = useState(sectionInit);
  const [saved,       setSaved]       = useState(sectionInit);
  const [saveErr,     setSaveErr]     = useState(sectionErrInit);
  const [savingAll,   setSavingAll]   = useState(false);
  const [savedAll,    setSavedAll]    = useState(false);
  const [saveErrAll,  setSaveErrAll]  = useState('');
  const [resetMsg,    setResetMsg]    = useState('');
  const [loadErr,     setLoadErr]     = useState('');

  useEffect(() => {
    apiCall('/admin/settings')
      .then(r => r.json())
      .then(raw => setSettings(withDefaults(raw)))
      .catch(() => setLoadErr('Failed to load settings.'))
      .finally(() => setLoading(false));
  }, []);

  async function doSave() {
    const res  = await apiCall('/admin/settings', { method: 'POST', body: JSON.stringify(settings) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Save failed');
    setSettings(withDefaults(data));
  }

  async function saveSection(section) {
    setSaving(s  => ({ ...s, [section]: true }));
    setSaved(s   => ({ ...s, [section]: false }));
    setSaveErr(s => ({ ...s, [section]: '' }));
    try {
      await doSave();
      setSaved(s => ({ ...s, [section]: true }));
      setTimeout(() => setSaved(s => ({ ...s, [section]: false })), 3000);
    } catch (err) {
      setSaveErr(s => ({ ...s, [section]: err.message }));
      setTimeout(() => setSaveErr(s => ({ ...s, [section]: '' })), 5000);
    }
    setSaving(s => ({ ...s, [section]: false }));
  }

  async function saveAll() {
    setSavingAll(true);
    setSavedAll(false);
    setSaveErrAll('');
    try {
      await doSave();
      setSavedAll(true);
      setTimeout(() => setSavedAll(false), 3000);
    } catch (err) {
      setSaveErrAll(err.message);
      setTimeout(() => setSaveErrAll(''), 5000);
    }
    setSavingAll(false);
  }

  async function handleReset(endpoint, confirmMsg, successMsg) {
    if (!window.confirm(confirmMsg)) return;
    setResetMsg('');
    try {
      const res  = await apiCall(endpoint, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed');
      setResetMsg(`✓ ${successMsg}`);
    } catch (err) {
      setResetMsg(`✗ ${err.message}`);
    }
    setTimeout(() => setResetMsg(''), 4000);
  }

  function upd(key, val) { setSettings(s => ({ ...s, [key]: val })); }

  if (loading)   return <div className="ap-loading">Loading settings…</div>;
  if (!settings) return <div className="ap-error">{loadErr || 'Failed to load settings.'}</div>;

  return (
    <div className="ap-settings-v2">

      {/* ── SAVE ALL BANNER ───────────────────────────────────────────── */}
      <div className="ap-save-all-bar">
        <div className="ap-save-all-info">
          <span className="ap-save-all-title">Game Settings</span>
          <span className="ap-save-all-sub">Changes are applied live — each section has its own save button, or save everything at once below.</span>
        </div>
        <div className="ap-save-all-actions">
          {saveErrAll && <span className="ap-section-save-err">{saveErrAll}</span>}
          {savedAll   && <span className="ap-save-all-ok">✓ All settings saved!</span>}
          <button
            className={`ap-section-save-btn ap-save-all-btn ${savedAll ? 'saved' : ''} ${saveErrAll ? 'error' : ''}`}
            onClick={saveAll}
            disabled={savingAll}
          >
            {savingAll ? 'Saving…' : savedAll ? '✓ Saved!' : saveErrAll ? '✗ Failed — try again' : '💾 Save All Settings'}
          </button>
        </div>
      </div>

      {/* ── 1. QUESTION SETTINGS ──────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">❓</div>
          <div>
            <h2 className="ap-section-title-lg">Question Settings</h2>
            <p className="ap-section-subtitle">Timer durations and question counts per game mode</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <SliderRow label="Default Question Timer"
            desc="Fallback timer for modes without a specific setting"
            min={5} max={60} step={1} unit="sec"
            value={settings.timerDefault}
            onChange={v => upd('timerDefault', v)} />

          <SliderRow label="Speed Race Timer"
            desc="Seconds per question in Speed Race mode"
            min={5} max={30} step={1} unit="sec"
            value={settings.timerSpeedRace}
            onChange={v => upd('timerSpeedRace', v)} />

          <SliderRow label="Trivia Pursuit Timer"
            desc="Seconds per question in Trivia Pursuit"
            min={10} max={60} step={1} unit="sec"
            value={settings.timerTriviaPursuit}
            onChange={v => upd('timerTriviaPursuit', v)} />

          <SliderRow label="Scan Master Timer"
            desc="Seconds per question in Scan Master mode"
            min={15} max={60} step={1} unit="sec"
            value={settings.timerScanMaster}
            onChange={v => upd('timerScanMaster', v)} />

          <SliderRow label="Explanation Display Time"
            desc="How long to show the answer explanation before moving on"
            min={3} max={30} step={1} unit="sec"
            value={settings.explanationTime}
            onChange={v => upd('explanationTime', v)} />

          <SliderRow label="Speed Race Question Count"
            desc="Number of correct answers needed to win a Speed Race game"
            min={5} max={50} step={5} unit="questions"
            value={settings.speedRaceQuestions}
            onChange={v => upd('speedRaceQuestions', v)} />

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Battle Royale Max Questions</div>
              <div className="ap-srow-desc">Cap the total questions per game, or leave unlimited (game ends when 1 player remains)</div>
            </div>
            <div className="ap-srow-ctrl">
              <div className="ap-chip-group">
                {[
                  { label: 'Unlimited', value: 0 },
                  { label: '50',  value: 50  },
                  { label: '100', value: 100 },
                  { label: '150', value: 150 },
                  { label: '200', value: 200 },
                ].map(opt => (
                  <button
                    key={opt.value}
                    className={`ap-chip ${settings.battleRoyaleMaxQ === opt.value ? 'active' : ''}`}
                    onClick={() => upd('battleRoyaleMaxQ', opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <SliderRow label="Minimum Questions per Category"
            desc="A category is hidden in mode select if it has fewer questions than this threshold"
            min={1} max={20} step={1} unit="questions"
            value={settings.minQuestionsPerCategory}
            onChange={v => upd('minQuestionsPerCategory', v)} />
        </div>

        <SectionSaveBtn saving={saving.questions} saved={saved.questions} error={saveErr.questions} onSave={() => saveSection('questions')} />
      </div>

      {/* ── 2. LIVES & DIFFICULTY ─────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">❤️</div>
          <div>
            <h2 className="ap-section-title-lg">Lives &amp; Difficulty</h2>
            <p className="ap-section-subtitle">Lives, sudden death, and boss floor mechanics</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Battle Royale Starting Lives</div>
              <div className="ap-srow-desc">How many lives each player starts with in Battle Royale</div>
            </div>
            <div className="ap-srow-ctrl">
              <div className="ap-chip-group">
                {[1, 2, 3, 5].map(n => (
                  <button
                    key={n}
                    className={`ap-chip ap-chip-lg ${settings.battleRoyaleLives === n ? 'active' : ''}`}
                    onClick={() => upd('battleRoyaleLives', n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <SliderRow label="Sudden Death Trigger"
            desc="Sudden death activates when this many players remain"
            min={2} max={10} step={1} unit="players"
            value={settings.suddenDeathTrigger}
            onChange={v => upd('suddenDeathTrigger', v)} />

          <SliderRow label="Sudden Death Timer"
            desc="Seconds per question during sudden death phase"
            min={3} max={10} step={1} unit="sec"
            value={settings.suddenDeathTimer}
            onChange={v => upd('suddenDeathTimer', v)} />

          {/* The Tower's lives and boss tolerance and the Journey's pass mark
              have moved to those modes' own tabs under Games. They were in
              this section AND in "Tower / Story Mode" below, so whichever was
              saved last silently won. */}
          <p className="ap-srow-desc" style={{ padding: '6px 2px 0' }}>
            The Tower&apos;s lives and boss tolerance, and the Journey&apos;s pass mark,
            are now under Games → that mode.
          </p>
        </div>

        <SectionSaveBtn saving={saving.lives} saved={saved.lives} error={saveErr.lives} onSave={() => saveSection('lives')} />
      </div>

      {/* ── 3. LOBBY SETTINGS ─────────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">🏠</div>
          <div>
            <h2 className="ap-section-title-lg">Lobby Settings</h2>
            <p className="ap-section-subtitle">Player limits, bots, and join behaviour</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <SliderRow label="Maximum Players per Lobby"
            desc="Hard cap on how many players can join a single lobby"
            min={2} max={20} step={1} unit="players"
            value={settings.maxPlayersPerLobby}
            onChange={v => upd('maxPlayersPerLobby', v)} />

          <SliderRow label="Minimum Players to Start"
            desc="A game cannot start until at least this many players are ready"
            min={1} max={5} step={1} unit="players"
            value={settings.minPlayersToStart}
            onChange={v => upd('minPlayersToStart', v)} />

          <SliderRow label="Maximum Bots per Lobby"
            desc="Bots fill empty slots automatically — set to 0 to disable bots entirely"
            min={0} max={5} step={1} unit="bots"
            value={settings.maxBotsPerLobby}
            onChange={v => upd('maxBotsPerLobby', v)} />

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Lobby Auto-Start Timer</div>
              <div className="ap-srow-desc">Automatically start the game after this delay once minimum players have joined</div>
            </div>
            <div className="ap-srow-ctrl">
              <div className="ap-chip-group">
                {[
                  { label: 'Off',   value: 0   },
                  { label: '30s',   value: 30  },
                  { label: '1 min', value: 60  },
                  { label: '2 min', value: 120 },
                  { label: '5 min', value: 300 },
                ].map(opt => (
                  <button
                    key={opt.value}
                    className={`ap-chip ${settings.lobbyAutoStart === opt.value ? 'active' : ''}`}
                    onClick={() => upd('lobbyAutoStart', opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ToggleRow label="Allow Guests"
            desc="Let players join without creating an account"
            checked={settings.allowGuests}
            onChange={v => upd('allowGuests', v)} />

          <ToggleRow label="Allow Quick Join"
            desc="Enable the Quick Join button globally — players can jump into any open lobby"
            checked={settings.allowQuickJoin}
            onChange={v => upd('allowQuickJoin', v)} />
        </div>

        <SectionSaveBtn saving={saving.lobby} saved={saved.lobby} error={saveErr.lobby} onSave={() => saveSection('lobby')} />
      </div>

      {/* ── 4. XP & PROGRESSION ───────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">⚡</div>
          <div>
            <h2 className="ap-section-title-lg">XP &amp; Progression</h2>
            <p className="ap-section-subtitle">Experience points awarded per game outcome and level thresholds</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <SliderRow label="XP for 1st Place"
            desc="XP awarded to the winner of a multiplayer game"
            min={10} max={500} step={5} unit="XP"
            value={settings.xpFirst}
            onChange={v => upd('xpFirst', v)} />

          <SliderRow label="XP for 2nd Place"
            desc="XP awarded to the runner-up"
            min={5} max={400} step={5} unit="XP"
            value={settings.xpSecond}
            onChange={v => upd('xpSecond', v)} />

          <SliderRow label="XP for 3rd Place"
            desc="XP awarded to the third-place player"
            min={5} max={300} step={5} unit="XP"
            value={settings.xpThird}
            onChange={v => upd('xpThird', v)} />

          <SliderRow label="XP for 4th Place and Below"
            desc="XP awarded to all other players who participated"
            min={0} max={200} step={5} unit="XP"
            value={settings.xpOther}
            onChange={v => upd('xpOther', v)} />

          <SliderRow label="XP per Correct Answer Bonus"
            desc="Bonus XP added for each correct answer during a game"
            min={0} max={50} step={1} unit="XP"
            value={settings.xpPerCorrect}
            onChange={v => upd('xpPerCorrect', v)} />

          <SliderRow label="XP per Daily Challenge"
            desc="XP awarded for completing the daily challenge"
            min={10} max={500} step={10} unit="XP"
            value={settings.xpDailyChallenge}
            onChange={v => upd('xpDailyChallenge', v)} />

          <SliderRow label="XP Required per Level"
            desc="Total XP needed to advance from one level to the next"
            min={100} max={5000} step={100} unit="XP"
            value={settings.xpPerLevel}
            onChange={v => upd('xpPerLevel', v)} />

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Streak Bonus Multiplier</div>
              <div className="ap-srow-desc">XP multiplier applied when a player answers 3+ correct in a row</div>
            </div>
            <div className="ap-srow-ctrl">
              <div className="ap-chip-group">
                {[2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    className={`ap-chip ap-chip-lg ${settings.streakBonusMultiplier === n ? 'active' : ''}`}
                    onClick={() => upd('streakBonusMultiplier', n)}
                  >
                    {n}×
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SectionSaveBtn saving={saving.xp} saved={saved.xp} error={saveErr.xp} onSave={() => saveSection('xp')} />
      </div>

      {/* ── 5. GAME MODE SETTINGS ─────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">🎮</div>
          <div>
            <h2 className="ap-section-title-lg">Game Mode Settings</h2>
            <p className="ap-section-subtitle">Enable or disable individual game modes and features globally</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <div className="ap-srow-divider">Game Modes</div>
          <ToggleRow label="⚔️ Battle Royale"
            desc="Last doctor standing elimination mode"
            checked={settings.modesBattleRoyale}
            onChange={v => upd('modesBattleRoyale', v)} />
          <ToggleRow label="⚡ Speed Race"
            desc="First to 20 correct answers wins"
            checked={settings.modesSpeedRace}
            onChange={v => upd('modesSpeedRace', v)} />
          <ToggleRow label="🎯 Trivia Pursuit"
            desc="Collect all 6 subject wedges to win"
            checked={settings.modesTriviaPursuit}
            onChange={v => upd('modesTriviaPursuit', v)} />
          <ToggleRow label="🔬 Scan Master"
            desc="Identify conditions from medical images"
            checked={settings.modesScanMaster}
            onChange={v => upd('modesScanMaster', v)} />
          <ToggleRow label="🏰 The Tower"
            desc="Solo 100-floor climbing challenge"
            checked={settings.modesTower}
            onChange={v => upd('modesTower', v)} />

          <div className="ap-srow-divider">Features</div>
          <ToggleRow label="Hard Mode"
            desc="Enable Hard Mode for players (shorter timer, no explanations, harder presentation - uses all questions)"
            checked={settings.hardModeEnabled}
            onChange={v => upd('hardModeEnabled', v)} />
          <ToggleRow label="Step 2 Questions"
            desc="Include Step 2 level questions in the question pool"
            checked={settings.step2Enabled}
            onChange={v => upd('step2Enabled', v)} />
          <ToggleRow label="Daily Challenge"
            desc="Enable the daily challenge mode for all players"
            checked={settings.dailyChallengeEnabled}
            onChange={v => upd('dailyChallengeEnabled', v)} />
          <ToggleRow label="Weekly Tournament"
            desc="Enable weekly ranked tournament events"
            checked={settings.weeklyTournamentEnabled}
            onChange={v => upd('weeklyTournamentEnabled', v)} />
          <ToggleRow label="Power-Ups"
            desc="Enable the power-up system globally across all game modes"
            checked={settings.powerUpsEnabled}
            onChange={v => upd('powerUpsEnabled', v)} />
        </div>

        <SectionSaveBtn saving={saving.modes} saved={saved.modes} error={saveErr.modes} onSave={() => saveSection('modes')} />
      </div>

      {/* ── 5.5 HARD MODE SETTINGS ────────────────────────────────────── */}
      {/* ══════════════ EASY MODE SETTINGS ══════════════ */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">😊</div>
          <div>
            <h2 className="ap-section-title-lg">Easy Mode Settings</h2>
            <p className="ap-section-subtitle">Configure Easy Mode timer, explanations, and presentation</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <SliderRow label="Question Timer (Easy Mode)"
            desc="Seconds per question when Easy Mode is selected"
            min={10} max={60} step={1} unit="sec"
            value={settings.easyModeTimer}
            onChange={v => upd('easyModeTimer', v)} />

          <ToggleRow label="Hide Explanations Completely"
            desc="When ON, no explanations are shown in Easy Mode (not recommended for learning)"
            checked={settings.easyModeHideExplanations}
            onChange={v => upd('easyModeHideExplanations', v)} />

          {!settings.easyModeHideExplanations && (
            <SliderRow label="Explanation Display Time (Easy Mode)"
              desc="How long to show the answer explanation in Easy Mode (0 to skip)"
              min={0} max={45} step={1} unit="sec"
              value={settings.easyModeExplanationTime}
              onChange={v => upd('easyModeExplanationTime', v)} />
          )}

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Easy Mode Label</div>
              <div className="ap-srow-desc">The name displayed to players (e.g., "Easy Mode", "Learning Mode", "Beginner Mode")</div>
            </div>
            <div className="ap-srow-ctrl">
              <input
                type="text"
                className="ap-text-input"
                value={settings.easyModeLabel}
                onChange={e => upd('easyModeLabel', e.target.value)}
                placeholder="Easy Mode"
                maxLength={30}
              />
            </div>
          </div>

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Easy Mode Description</div>
              <div className="ap-srow-desc">Description shown on difficulty selection screen (200 char limit)</div>
            </div>
            <div className="ap-srow-ctrl">
              <textarea
                className="ap-textarea"
                value={settings.easyModeDescription}
                onChange={e => upd('easyModeDescription', e.target.value.slice(0, 200))}
                placeholder="Perfect for learning..."
                rows={3}
                maxLength={200}
              />
            </div>
          </div>
        </div>

        <button
          className="ap-save-btn"
          onClick={() => saveSection('easyMode')}
          disabled={saving.easyMode}
        >
          {saving.easyMode ? '💾 Saving…' : saved.easyMode ? '✓ Saved' : '💾 Save Easy Mode Settings'}
        </button>
        {saveErr.easyMode && <div className="ap-save-error">{saveErr.easyMode}</div>}
      </div>

      {/* ══════════════ HARD MODE SETTINGS ══════════════ */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">💀</div>
          <div>
            <h2 className="ap-section-title-lg">Hard Mode Settings</h2>
            <p className="ap-section-subtitle">Configure Hard Mode timer, explanations, and presentation</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <ToggleRow label="Hard Mode Active"
            desc="Enable Hard Mode for players — when OFF, shows 'Coming Soon' to players"
            checked={settings.hardModeEnabled}
            onChange={v => upd('hardModeEnabled', v)} />

          <SliderRow label="Question Timer (Hard Mode)"
            desc="Seconds per question when Hard Mode is selected"
            min={5} max={120} step={1} unit="sec"
            value={settings.hardModeTimer}
            onChange={v => upd('hardModeTimer', v)} />

          <ToggleRow label="Hide Explanations Completely"
            desc="When ON, no explanations are shown in Hard Mode (overrides timer below)"
            checked={settings.hardModeHideExplanations}
            onChange={v => upd('hardModeHideExplanations', v)} />

          {!settings.hardModeHideExplanations && (
            <SliderRow label="Explanation Display Time (Hard Mode)"
              desc="How long to show the answer explanation in Hard Mode (set to 0 to skip)"
              min={0} max={60} step={1} unit="sec"
              value={settings.hardModeExplanationTime}
              onChange={v => upd('hardModeExplanationTime', v)} />
          )}

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Hard Mode Label</div>
              <div className="ap-srow-desc">The name displayed to players (e.g., "Hard Mode", "Expert Mode", "Challenge Mode")</div>
            </div>
            <div className="ap-srow-ctrl">
              <input
                type="text"
                className="ap-text-input"
                value={settings.hardModeLabel}
                onChange={e => upd('hardModeLabel', e.target.value)}
                placeholder="Hard Mode"
                maxLength={30}
              />
            </div>
          </div>

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Hard Mode Description</div>
              <div className="ap-srow-desc">Description shown on difficulty selection screen (200 char limit)</div>
            </div>
            <div className="ap-srow-ctrl">
              <textarea
                className="ap-textarea"
                value={settings.hardModeDescription}
                onChange={e => upd('hardModeDescription', e.target.value.substring(0, 200))}
                placeholder="For advanced students. Questions present concepts in tricky and complex clinical scenarios that challenge your deeper understanding."
                rows={3}
                maxLength={200}
                style={{ width: '100%', resize: 'vertical' }}
              />
              <div style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>
                {settings.hardModeDescription?.length || 0}/200 characters
              </div>
            </div>
          </div>

          <div className="ap-srow" style={{ background: '#f8f9fa', padding: '12px', borderRadius: '6px', border: '1px solid #e0e0e0' }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
              Preview (as shown to players):
            </div>
            <div style={{ padding: '12px', background: 'white', borderRadius: '4px', border: '2px solid #d32f2f' }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#d32f2f', marginBottom: '4px' }}>
                💀 {settings.hardModeLabel || 'Hard Mode'}
              </div>
              <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.4' }}>
                {settings.hardModeDescription || 'For advanced students. Questions present concepts in tricky and complex clinical scenarios that challenge your deeper understanding.'}
              </div>
            </div>
          </div>
        </div>

        <SectionSaveBtn saving={saving.hardMode} saved={saved.hardMode} error={saveErr.hardMode} onSave={() => saveSection('hardMode')} />
      </div>

      {/* ── 6. MAINTENANCE ────────────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">🔧</div>
          <div>
            <h2 className="ap-section-title-lg">Maintenance</h2>
            <p className="ap-section-subtitle">Maintenance mode, lobby limits, and data resets</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <ToggleRow label="Maintenance Mode"
            desc="When on, all users see a maintenance page instead of the game"
            checked={settings.maintenanceMode}
            onChange={v => upd('maintenanceMode', v)} />

          <TextareaRow label="Maintenance Message"
            desc="Custom message shown to users during maintenance"
            value={settings.maintenanceMessage}
            onChange={v => upd('maintenanceMessage', v)}
            placeholder="We'll be back shortly. Thank you for your patience." />

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Max Concurrent Lobbies</div>
              <div className="ap-srow-desc">Cap on how many active lobbies can run simultaneously (0 = unlimited)</div>
            </div>
            <div className="ap-srow-ctrl">
              <div className="ap-chip-group">
                {[
                  { label: 'Unlimited', value: 0   },
                  { label: '10',        value: 10  },
                  { label: '25',        value: 25  },
                  { label: '50',        value: 50  },
                  { label: '100',       value: 100 },
                ].map(opt => (
                  <button
                    key={opt.value}
                    className={`ap-chip ${settings.maxConcurrentLobbies === opt.value ? 'active' : ''}`}
                    onClick={() => upd('maxConcurrentLobbies', opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SectionSaveBtn saving={saving.maintenance} saved={saved.maintenance} error={saveErr.maintenance} onSave={() => saveSection('maintenance')} />

        <div className="ap-danger-zone">
          <div className="ap-danger-zone-title">⚠️ Danger Zone</div>
          <p className="ap-danger-zone-desc">These actions are irreversible. They will affect all players immediately.</p>
          <div className="ap-danger-actions">
            <button
              className="ap-btn-danger"
              onClick={() => handleReset(
                '/admin/reset-leaderboards',
                'Reset ALL player XP and levels to zero? This cannot be undone.',
                'All leaderboards reset successfully.',
              )}
            >
              🗑️ Reset All Leaderboards
            </button>
            <button
              className="ap-btn-danger"
              onClick={() => handleReset(
                '/admin/reset-tower-progress',
                'Reset ALL player Tower progress to Floor 1? This cannot be undone.',
                'All Tower progress reset successfully.',
              )}
            >
              🏰 Reset All Tower Progress
            </button>
          </div>
          {resetMsg && (
            <div className={`ap-reset-msg ${resetMsg.startsWith('✓') ? 'ok' : 'err'}`}>
              {resetMsg}
            </div>
          )}
        </div>
      </div>

      {/* ── Murmurs minigame sounds ─────────────────────────────────────── */}
      <div className="ap-settings-section">
        <ErrorBoundary>
          <MurmurAudioAdmin />
        </ErrorBoundary>
      </div>

      {/* ── Psychosis image mode pictures ─────────────────────────────────── */}
      <div className="ap-settings-section">
        <ErrorBoundary>
          <PsychosisImagesAdmin />
        </ErrorBoundary>
      </div>

      {/* ── 7. UI SETTINGS ────────────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">🎨</div>
          <div>
            <h2 className="ap-section-title-lg">UI Settings</h2>
            <p className="ap-section-subtitle">Control what players see and hear during gameplay</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <ChoiceRow label="Minigames Theme"
            desc="How the Minigames shelf looks. Default is the plain violet page; Arcade is the same shelf dressed as a cabinet — scanlines, neon and hard edges. Each minigame keeps its own subject colour either way."
            value={settings.minigamesTheme}
            options={[{ value: 'default', label: 'Default' }, { value: 'arcade', label: 'Arcade' }]}
            onChange={v => upd('minigamesTheme', v)} />
          <ToggleRow label="New Dashboard UI (Beta)"
            desc="Switch players to the new dashboard shell: bottom nav Home / Stats / Shorts / Play, with Leaderboards, Clans and News inside Home. Off = current dashboard. Flip back anytime."
            checked={settings.useNewDashboard}
            onChange={v => upd('useNewDashboard', v)} />
          <ToggleRow label="Show Streak Counter"
            desc="Display the consecutive correct answer streak counter during games"
            checked={settings.showStreakCounter}
            onChange={v => upd('showStreakCounter', v)} />
          <ToggleRow label="Show Player Count in Lobby"
            desc="Show how many players are in a lobby before the game starts"
            checked={settings.showPlayerCount}
            onChange={v => upd('showPlayerCount', v)} />
          <ToggleRow label="Show Correct Answer After Question"
            desc="Reveal the correct answer and explanation after each question"
            checked={settings.showCorrectAnswer}
            onChange={v => upd('showCorrectAnswer', v)} />
          <ToggleRow label="Show Leaderboard During Game"
            desc="Display the live player ranking panel during gameplay"
            checked={settings.showGameLeaderboard}
            onChange={v => upd('showGameLeaderboard', v)} />
          <ToggleRow label="Sound Effects"
            desc="Enable in-game sound effects globally (correct, wrong, tick, etc.)"
            checked={settings.soundEffectsEnabled}
            onChange={v => upd('soundEffectsEnabled', v)} />
          <ToggleRow label="Background Music"
            desc="Enable background music globally across all screens"
            checked={settings.backgroundMusicEnabled}
            onChange={v => upd('backgroundMusicEnabled', v)} />
        </div>

        <SectionSaveBtn saving={saving.ui} saved={saved.ui} error={saveErr.ui} onSave={() => saveSection('ui')} />
      </div>

      {/* ── 8. TOWER / STORY MODE ─────────────────────────────────────── */}
      <div className="ap-settings-section">
        <div className="ap-section-hd">
          <div className="ap-section-icon">🏰</div>
          <div>
            <h2 className="ap-section-title-lg">Tower / Story Mode</h2>
            <p className="ap-section-subtitle">Floor structure, XP rewards, zone customisation, and floor type intervals</p>
          </div>
        </div>

        <div className="ap-settings-rows">
          <div className="ap-srow-divider">Mode Toggle</div>
          <ToggleRow label="🏰 Enable The Tower"
            desc="Allow players to access The Tower solo climbing mode"
            checked={settings.modesTower}
            onChange={v => upd('modesTower', v)} />

          <div className="ap-srow-divider">Floor Structure</div>
          {/* Floors, lives, tolerance and the clock are set in Games → Tower,
              beside the floor editor they are always edited with. What is left
              here is the Tower's XP, its floor count, its intervals and its
              zones, which nothing else carries yet. */}
          <p className="ap-srow-desc" style={{ padding: '6px 2px 0' }}>
            Questions per floor, lives, boss tolerance and the question timer are
            under Games → Tower.
          </p>

          <div className="ap-srow">
            <div className="ap-srow-info">
              <div className="ap-srow-label">Total Number of Floors</div>
              <div className="ap-srow-desc">Total floors in The Tower — changing this resets any existing progress thresholds</div>
            </div>
            <div className="ap-srow-ctrl">
              <div className="ap-chip-group">
                {[50, 100, 200].map(n => (
                  <button
                    key={n}
                    className={`ap-chip ap-chip-lg ${settings.towerTotalFloors === n ? 'active' : ''}`}
                    onClick={() => upd('towerTotalFloors', n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ap-srow-divider">Floor Type Intervals</div>
          <SliderRow label="Challenge Floor Every X Floors"
            desc="A challenge floor appears every X floors (e.g. 5 = floors 5, 10, 15…)"
            min={3} max={10} step={1} unit="floors"
            value={settings.towerChallengeInterval}
            onChange={v => upd('towerChallengeInterval', v)} />

          <SliderRow label="Boss Floor Every Y Floors"
            desc="A boss floor appears every Y floors (e.g. 10 = floors 10, 20, 30…)"
            min={5} max={20} step={5} unit="floors"
            value={settings.towerBossInterval}
            onChange={v => upd('towerBossInterval', v)} />

          <div className="ap-srow-divider">XP Rewards</div>
          <SliderRow label="XP for Normal Floor"
            desc="Base XP awarded when a standard floor is cleared"
            min={10} max={200} step={5} unit="XP"
            value={settings.towerXpNormal}
            onChange={v => upd('towerXpNormal', v)} />

          <SliderRow label="XP for Challenge Floor"
            desc="Base XP awarded when a challenge floor is cleared"
            min={20} max={300} step={10} unit="XP"
            value={settings.towerXpChallenge}
            onChange={v => upd('towerXpChallenge', v)} />

          <SliderRow label="XP for Boss Floor"
            desc="Base XP awarded when a boss floor is defeated"
            min={50} max={500} step={10} unit="XP"
            value={settings.towerXpBoss}
            onChange={v => upd('towerXpBoss', v)} />

          <SliderRow label="Perfect Run Bonus XP"
            desc="Extra XP added when a floor is cleared without losing any lives"
            min={0} max={100} step={5} unit="XP"
            value={settings.towerXpPerfectBonus}
            onChange={v => upd('towerXpPerfectBonus', v)} />

          <SliderRow label="Zone Completion Bonus XP"
            desc="Extra XP awarded on boss floors for completing an entire zone"
            min={0} max={500} step={25} unit="XP"
            value={settings.towerXpZoneBonus}
            onChange={v => upd('towerXpZoneBonus', v)} />
        </div>

        <SectionSaveBtn saving={saving.tower} saved={saved.tower} error={saveErr.tower} onSave={() => saveSection('tower')} />

        {/* Zone customisation */}
        <div className="ap-zone-editor">
          <div className="ap-zone-editor-title">Zone Names &amp; Descriptions</div>
          <p className="ap-zone-editor-desc">Customise the name and flavour text shown to players as they enter each zone.</p>
          <div className="ap-zone-list">
            {DEFAULT_TOWER_ZONES.map((_, i) => (
              <ZoneRow
                key={i}
                zoneNum={i + 1}
                name={settings[`towerZone${i + 1}Name`]}
                desc={settings[`towerZone${i + 1}Desc`]}
                onNameChange={v => upd(`towerZone${i + 1}Name`, v)}
                onDescChange={v => upd(`towerZone${i + 1}Desc`, v)}
              />
            ))}
          </div>
          <div className="ap-section-footer">
            {saveErr.tower && <span className="ap-section-save-err">{saveErr.tower}</span>}
            <button
              className={`ap-section-save-btn ${saved.tower ? 'saved' : ''} ${saveErr.tower ? 'error' : ''}`}
              onClick={() => saveSection('tower')}
              disabled={saving.tower}
            >
              {saving.tower ? 'Saving…' : saved.tower ? '✓ Saved!' : saveErr.tower ? '✗ Failed — try again' : 'Save Zone Names'}
            </button>
          </div>
        </div>

        {/* Reset danger action */}
        <div className="ap-danger-zone" style={{ margin: '0 24px 24px' }}>
          <div className="ap-danger-zone-title">⚠️ Danger Zone</div>
          <p className="ap-danger-zone-desc">Resets all player Tower progress to Floor 1. This cannot be undone.</p>
          <div className="ap-danger-actions">
            <button
              className="ap-btn-danger"
              onClick={() => handleReset(
                '/admin/reset-tower-progress',
                'Reset ALL player Tower progress to Floor 1? This cannot be undone.',
                'All Tower progress reset successfully.',
              )}
            >
              🏰 Reset All Tower Progress
            </button>
          </div>
          {resetMsg && (
            <div className={`ap-reset-msg ${resetMsg.startsWith('✓') ? 'ok' : 'err'}`}>
              {resetMsg}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

// ── Home Page Panel ────────────────────────────────────────────────────────────

// `section="path"` renders only the Choose Your Path card images (its own
// entry under Pages); the default renders the Home Page slots. Same upload
// endpoint and storage either way.
function HomePagePanel({ section = 'home' }) {
  const [homeImages, setHomeImages] = useState({
    dashboard_bg: '',
    home_play_art: '',
    home_leaderboards_art: '',
    home_clans_art: '',
    home_reels_art: '',
    home_event_art: '',
    friends_banner_art: '',
    path_story_art: '',
    path_online_art: '',
    path_training_art: '',
    path_minigames_art: '',
    icon_home: '',
    icon_leaderboards: '',
    icon_clans: '',
    icon_news: '',
    icon_reels: '',
    icon_play: '',
    icon_coins: '',
    icon_gems: '',
    icon_notification: '',
    icon_settings: '',
    icon_friends: '',
    profile_panel_bg: '',
    stats_panel_bg: '',
    quests_panel_bg: '',
    recent_games_panel_bg: '',
    chest_image: '',
  });
  const [uploading, setUploading] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    loadHomeImages();
  }, []);

  async function loadHomeImages() {
    try {
      const res = await apiCall('/admin/home-images');
      if (res.ok) {
        const data = await res.json();
        setHomeImages(data.images || homeImages);
      }
    } catch (err) {
      console.error('Failed to load home images:', err);
    }
    setLoading(false);
  }

  async function handleUpload(slot, file) {
    if (!file) return;
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('Image must be under 5MB');
      return;
    }

    setUploading(u => ({ ...u, [slot]: true }));

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await apiCall('/admin/home-images', {
        method: 'POST',
        body: JSON.stringify({
          slot_name: slot,
          base64,
          filename: file.name,
          mimeType: file.type,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setHomeImages(prev => ({ ...prev, [slot]: data.image_url }));
    } catch (err) {
      alert(`Upload failed: ${err.message}`);
    }

    setUploading(u => ({ ...u, [slot]: false }));
  }

  async function handleRemove(slot) {
    if (!window.confirm('Remove this image?')) return;

    setUploading(u => ({ ...u, [slot]: true }));

    try {
      const res = await apiCall(`/admin/home-images/${slot}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');

      setHomeImages(prev => ({ ...prev, [slot]: '' }));
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }

    setUploading(u => ({ ...u, [slot]: false }));
  }

  async function handleSave() {
    setSaving(true);
    setSaveMsg('');
    try {
      const res = await apiCall('/admin/home-images/save', {
        method: 'POST',
        body: JSON.stringify({ images: homeImages }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSaveMsg('success');
      setTimeout(() => setSaveMsg(''), 3000);
    } catch (err) {
      setSaveMsg('error');
      setTimeout(() => setSaveMsg(''), 3000);
    }
    setSaving(false);
  }

  if (loading) return <div className="ap-loading">Loading...</div>;

  const imageSlots = [
    { id: 'dashboard_bg', label: 'Dashboard Background', desc: 'Background image for home page dashboard' },
    // Phone home layout card art (shown at 600px wide and below; event art shows on desktop too).
    { id: 'home_play_art', label: 'PLAY Card Art (mobile)', desc: 'Wide art behind the PLAY hero card. Keep the left side dark: the text sits there' },
    { id: 'home_leaderboards_art', label: 'Leaderboards Tile Art (mobile)', desc: 'Portrait art behind the Leaderboards tile' },
    { id: 'home_clans_art', label: 'Clans Tile Art (mobile)', desc: 'Portrait art behind the Clans tile' },
    { id: 'home_reels_art', label: 'Reels Tile Art (mobile)', desc: 'Portrait art behind the Reels tile' },
    { id: 'friends_banner_art', label: 'Friends Page Banner Art', desc: 'Wide art behind the "Friends make stronger warriors" banner' },
    { id: 'home_event_art', label: 'Event Card Art', desc: 'Tall art for the New Event card. Keep the top-left calm: the title sits there' },
    /* footer_bg removed: it uploaded fine but nothing has rendered it since the
       .bottom-nav pill was retired. The Supabase row is left in place. */
  ];

  // "Choose Your Path" card backgrounds (the screen after Play). The card text
  // sits on the left and that side is darkened, so detail belongs on the right.
  const pathSlots = [
    { id: 'path_story_art', label: 'Story Mode', desc: 'Wide art behind the Story Mode card (green border). Keep the detail on the right' },
    { id: 'path_online_art', label: 'Online', desc: 'Wide art behind the Online card (red border). Keep the detail on the right' },
    { id: 'path_training_art', label: 'Training Grounds', desc: 'Wide art behind the Training Grounds card (blue border). Keep the detail on the right' },
    { id: 'path_minigames_art', label: 'Minigames', desc: 'Art behind the Minigames card (violet border). Keep the detail on the right' },
  ];
  if (section === 'path') {
    return (
      <div className="li-panel">
        <div className="li-header">
          <div className="li-header-icon">🧭</div>
          <div>
            <h2 className="li-header-title">Choose Your Path</h2>
            <p className="li-header-desc">Background images for the four cards shown after pressing Play (Story Mode, Online, Training Grounds, Minigames). Wide images (about 3:1) work best.</p>
          </div>
        </div>
        <div className="li-grid">
          {pathSlots.map(slot => (
            <div key={slot.id} className="li-slot">
              <div className="li-slot-header">
                <span className="li-slot-label">{slot.label}</span>
                <span className="li-slot-desc">{slot.desc}</span>
              </div>
              <div className="li-slot-preview">
                {homeImages[slot.id] ? (
                  <img src={homeImages[slot.id]} alt={slot.label} className="li-slot-img" />
                ) : (
                  <div className="li-slot-empty">
                    <span className="li-slot-empty-icon">🖼️</span>
                    <span>No image uploaded</span>
                  </div>
                )}
              </div>
              <div className="li-slot-actions">
                <label className={`li-upload-btn ${uploading[slot.id] ? 'uploading' : ''}`}>
                  {uploading[slot.id] ? 'Uploading...' : homeImages[slot.id] ? 'Replace' : 'Upload'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(slot.id, e.target.files[0])}
                    disabled={uploading[slot.id]}
                    style={{ display: 'none' }}
                  />
                </label>
                {homeImages[slot.id] && (
                  <button className="li-remove-btn" onClick={() => handleRemove(slot.id)} disabled={uploading[slot.id]}>
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const iconSlots = [
    { id: 'icon_home', label: 'HOME Icon', desc: 'Navigation icon for Home tab' },
    { id: 'icon_leaderboards', label: 'LEADERBOARDS Icon', desc: 'Navigation icon for Leaderboards' },
    { id: 'icon_clans', label: 'CLANS Icon', desc: 'Navigation icon for Clans' },
    { id: 'icon_news', label: 'NEWS Icon', desc: 'Navigation icon for News' },
    { id: 'icon_reels', label: 'REELS Icon', desc: 'Navigation icon for Reels' },
    { id: 'icon_play', label: 'PLAY Icon', desc: 'Navigation icon for Play button' },
    { id: 'icon_coins', label: 'Coins Icon', desc: 'Icon for coin currency display' },
    { id: 'icon_gems', label: 'Gems Icon', desc: 'Icon for gem currency display' },
    { id: 'icon_notification', label: 'Notification Icon', desc: 'Icon for notification button in header' },
    { id: 'icon_friends', label: 'Friends Icon', desc: 'Icon for friends button in header (between notifications and settings)' },
    { id: 'icon_settings', label: 'Settings Icon', desc: 'Icon for settings button in header' },
  ];

  return (
    <div className="li-panel">
      <div className="li-header">
        <div className="li-header-icon">🏠</div>
        <div>
          <h2 className="li-header-title">Home Page</h2>
          <p className="li-header-desc">Customize dashboard background and navigation icons.</p>
        </div>
      </div>

      {/* Background Images */}
      <h3 className="li-images-title">🖼️ Background Images</h3>
      <div className="li-grid">
        {imageSlots.map(slot => (
          <div key={slot.id} className="li-slot">
            <div className="li-slot-header">
              <span className="li-slot-label">{slot.label}</span>
              <span className="li-slot-desc">{slot.desc}</span>
            </div>

            <div className="li-slot-preview">
              {homeImages[slot.id] ? (
                <img src={homeImages[slot.id]} alt={slot.label} className="li-slot-img" />
              ) : (
                <div className="li-slot-empty">
                  <span className="li-slot-empty-icon">🖼️</span>
                  <span>No image uploaded</span>
                </div>
              )}
            </div>

            <div className="li-slot-actions">
              <label className={`li-upload-btn ${uploading[slot.id] ? 'uploading' : ''}`}>
                {uploading[slot.id] ? 'Uploading...' : homeImages[slot.id] ? 'Replace' : 'Upload'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(slot.id, e.target.files[0])}
                  disabled={uploading[slot.id]}
                  style={{ display: 'none' }}
                />
              </label>
              {homeImages[slot.id] && (
                <button
                  className="li-remove-btn"
                  onClick={() => handleRemove(slot.id)}
                  disabled={uploading[slot.id]}
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Icons */}
      <h3 className="li-images-title">🎨 Navigation Icons</h3>
      <div className="li-grid">
        {iconSlots.map(slot => (
          <div key={slot.id} className="li-slot">
            <div className="li-slot-header">
              <span className="li-slot-label">{slot.label}</span>
              <span className="li-slot-desc">{slot.desc}</span>
            </div>

            <div className="li-slot-preview" style={{ height: '80px' }}>
              {homeImages[slot.id] ? (
                <img src={homeImages[slot.id]} alt={slot.label} className="li-slot-img" style={{ objectFit: 'contain' }} />
              ) : (
                <div className="li-slot-empty">
                  <span className="li-slot-empty-icon">🎨</span>
                  <span>No icon uploaded</span>
                </div>
              )}
            </div>

            <div className="li-slot-actions">
              <label className={`li-upload-btn ${uploading[slot.id] ? 'uploading' : ''}`}>
                {uploading[slot.id] ? 'Uploading...' : homeImages[slot.id] ? 'Replace' : 'Upload'}
                <input
                  type="file"
                  accept="image/png,image/svg+xml"
                  onChange={(e) => handleUpload(slot.id, e.target.files[0])}
                  disabled={uploading[slot.id]}
                  style={{ display: 'none' }}
                />
              </label>
              {homeImages[slot.id] && (
                <button
                  className="li-remove-btn"
                  onClick={() => handleRemove(slot.id)}
                  disabled={uploading[slot.id]}
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Panel Backgrounds */}
      <h3 className="li-images-title">📋 Panel Backgrounds</h3>
      <div className="li-grid">
        {[
          { id: 'profile_panel_bg', label: 'Player Profile Panel', desc: 'Background for player profile panel' },
          { id: 'stats_panel_bg', label: 'Stats Overview Panel', desc: 'Background for stats overview panel' },
          { id: 'quests_panel_bg', label: 'Daily Quests Panel', desc: 'Background for daily quests panel' },
          { id: 'recent_games_panel_bg', label: 'Recent Games Panel', desc: 'Background for recent games panel' },
        ].map(slot => (
          <div key={slot.id} className="li-slot">
            <div className="li-slot-header">
              <span className="li-slot-label">{slot.label}</span>
              <span className="li-slot-desc">{slot.desc}</span>
            </div>

            <div className="li-slot-preview">
              {homeImages[slot.id] ? (
                <img src={homeImages[slot.id]} alt={slot.label} className="li-slot-img" />
              ) : (
                <div className="li-slot-empty">
                  <span className="li-slot-empty-icon">🖼️</span>
                  <span>No image uploaded</span>
                </div>
              )}
            </div>

            <div className="li-slot-actions">
              <label className={`li-upload-btn ${uploading[slot.id] ? 'uploading' : ''}`}>
                {uploading[slot.id] ? 'Uploading...' : homeImages[slot.id] ? 'Replace' : 'Upload'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(slot.id, e.target.files[0])}
                  disabled={uploading[slot.id]}
                  style={{ display: 'none' }}
                />
              </label>
              {homeImages[slot.id] && (
                <button
                  className="li-remove-btn"
                  onClick={() => handleRemove(slot.id)}
                  disabled={uploading[slot.id]}
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Widget Images */}
      <h3 className="li-images-title">🎁 Widget Images</h3>
      <div className="li-grid">
        <div className="li-slot">
          <div className="li-slot-header">
            <span className="li-slot-label">Reward Chest Image</span>
            <span className="li-slot-desc">Image shown in the Rewards widget on the homepage</span>
          </div>

          <div className="li-slot-preview" style={{ height: '80px' }}>
            {homeImages.chest_image ? (
              <img src={homeImages.chest_image} alt="Reward Chest" className="li-slot-img" style={{ objectFit: 'contain' }} />
            ) : (
              <div className="li-slot-empty">
                <span className="li-slot-empty-icon">🎁</span>
                <span>No chest image uploaded</span>
              </div>
            )}
          </div>

          <div className="li-slot-actions">
            <label className={`li-upload-btn ${uploading.chest_image ? 'uploading' : ''}`}>
              {uploading.chest_image ? 'Uploading...' : homeImages.chest_image ? 'Replace' : 'Upload'}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleUpload('chest_image', e.target.files[0])}
                disabled={uploading.chest_image}
                style={{ display: 'none' }}
              />
            </label>
            {homeImages.chest_image && (
              <button
                className="li-remove-btn"
                onClick={() => handleRemove('chest_image')}
                disabled={uploading.chest_image}
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="li-save-row" style={{ marginTop: '32px' }}>
        <button
          className="li-save-btn"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? '⏳ Saving...' : '💾 Save All Changes'}
        </button>
        {saveMsg === 'success' && <span className="li-save-success">✓ Saved successfully</span>}
        {saveMsg === 'error' && <span className="li-save-error">✗ Failed to save</span>}
      </div>
    </div>
  );
}

// ── Error Boundary ─────────────────────────────────────────────────────────────

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('QuestionsPanel crashed:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{padding:'40px', color:'white', background:'#1a1a1a', minHeight:'400px'}}>
          <h2 style={{color:'red'}}>Question Manager Error</h2>
          <pre style={{color:'orange', fontSize:'12px', whiteSpace:'pre-wrap'}}>
            {this.state.error?.toString()}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{marginTop:'20px', padding:'10px 20px', cursor:'pointer'}}
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Root Admin App ─────────────────────────────────────────────────────────────

// ── Journey Page Editor: live preview of the player's Journey page ────────────
// Two modes:
//  • Page Text — click-to-edit UI text + chapter/level names (saves immediately).
//  • Elements  — visual builder: add/drag/edit/delete free-placed text panels in a
//    local DRAFT; nothing reaches players until Save. UI text saves to
//    ui_text_overrides, names reuse the journey endpoints, panels use
//    journey_custom_elements. See JourneyMode.jsx for the editor wiring.

const ELEMENT_SCOPES = [
  { id: 'all', label: 'All subjects (shown everywhere)' },
  ...JOURNEY_SUBJECTS.map(s => ({ id: s.id, label: `${s.icon} ${s.label}` })),
];

// Identity-independent fingerprint of the draft, for the "unsaved changes" flag.
function fingerprintElements(arr) {
  return JSON.stringify(
    (arr || []).map(e => ({ id: e.id || null, text: e.text, x: Number(e.pos_x), y: Number(e.pos_y) }))
  );
}

function JourneyPageEditor() {
  const [mode, setMode] = useState('text'); // 'text' | 'elements'

  // Elements-mode state
  const [scope,    setScope]    = useState('all');   // subject id or 'all' (→ global/null)
  const [draft,    setDraft]    = useState([]);      // working copy
  const [snapshot, setSnapshot] = useState([]);      // last-saved baseline
  const [loading,  setLoading]  = useState(false);
  const [saving,   setSaving]   = useState(false);
  const [saveMsg,  setSaveMsg]  = useState('');

  const dirty = fingerprintElements(draft) !== fingerprintElements(snapshot);
  // First active journey subject — the map shown as backdrop when editing global panels.
  const previewSubjectId = mode === 'elements'
    ? (scope === 'all' ? JOURNEY_SUBJECTS[0]?.id : scope)
    : null;

  async function loadElements(forScope) {
    setLoading(true);
    setSaveMsg('');
    try {
      const res  = await apiCall(`/admin/journey-elements?subject=${encodeURIComponent(forScope)}`);
      const data = await res.json();
      const els  = (data.elements || []).map(e => ({ ...e }));
      setDraft(els.map(e => ({ ...e })));
      setSnapshot(els.map(e => ({ ...e })));
    } catch {
      setDraft([]); setSnapshot([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (mode === 'elements') loadElements(scope);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, scope]);

  function addPanel() {
    setDraft(d => [
      ...d,
      {
        _localId: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        subject: scope === 'all' ? null : scope,
        text: 'New panel',
        pos_x: 40,
        pos_y: 40,
      },
    ]);
  }
  const matchId = (e, id) => (e.id ?? e._localId) === id;
  const moveElement = (id, x, y) => setDraft(d => d.map(e => matchId(e, id) ? { ...e, pos_x: x, pos_y: y } : e));
  const editElement = (id, text) => setDraft(d => d.map(e => matchId(e, id) ? { ...e, text } : e));
  const deleteElement = (id) => setDraft(d => d.filter(e => !matchId(e, id)));

  async function save() {
    setSaving(true);
    setSaveMsg('');
    try {
      const draftIds = new Set(draft.filter(e => e.id).map(e => e.id));
      const snapById = new Map(snapshot.map(e => [e.id, e]));
      // Deletions: rows in the snapshot the draft no longer contains.
      for (const e of snapshot) {
        if (!draftIds.has(e.id)) {
          const res = await apiCall(`/admin/journey-elements/${e.id}`, { method: 'DELETE' });
          if (!res.ok) throw new Error('delete failed');
        }
      }
      // Creates + updates.
      for (const e of draft) {
        const body = {
          subject: scope === 'all' ? 'all' : scope,
          text: e.text,
          pos_x: e.pos_x,
          pos_y: e.pos_y,
        };
        if (e.id) {
          const orig = snapById.get(e.id);
          const changed = !orig
            || orig.text !== e.text
            || Number(orig.pos_x) !== Number(e.pos_x)
            || Number(orig.pos_y) !== Number(e.pos_y);
          if (changed) {
            const res = await apiCall(`/admin/journey-elements/${e.id}`, { method: 'PUT', body: JSON.stringify(body) });
            if (!res.ok) throw new Error('update failed');
          }
        } else {
          const res = await apiCall('/admin/journey-elements', { method: 'POST', body: JSON.stringify(body) });
          if (!res.ok) throw new Error('create failed');
        }
      }
      await loadElements(scope); // re-sync ids + baseline
      setSaveMsg('success');
      setTimeout(() => setSaveMsg(''), 3000);
    } catch {
      setSaveMsg('error');
    }
    setSaving(false);
  }

  return (
    <div className="jpe-panel">
      <div className="jpe-head">
        <h2 className="jpe-title">🗺️ Journey Page Editor</h2>
        <div className="jpe-modes">
          <button
            className={`jpe-modebtn ${mode === 'text' ? 'active' : ''}`}
            onClick={() => setMode('text')}
          >✏️ Page Text</button>
          <button
            className={`jpe-modebtn ${mode === 'elements' ? 'active' : ''}`}
            onClick={() => setMode('elements')}
          >🧩 Elements</button>
        </div>
        {mode === 'text' ? (
          <p className="jpe-desc">
            Click any <strong>highlighted</strong> text to edit it — UI labels save instantly,
            chapter/level names update the journey content. Open a subject to edit its map names.
          </p>
        ) : (
          <p className="jpe-desc">
            Add free-placed text panels over the map. Drag by the top bar, click the text to edit,
            × to delete. Changes are a <strong>draft</strong> — players only see them after you press
            Save.
          </p>
        )}
      </div>

      {mode === 'elements' && (
        <div className="jpe-toolbar">
          <label className="jpe-tool-label">
            Subject:
            <select className="jpe-select" value={scope} onChange={e => setScope(e.target.value)}>
              {ELEMENT_SCOPES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
          <button className="jpe-btn" onClick={addPanel} disabled={loading}>+ Add Panel</button>
          <span className="jpe-spacer" />
          {dirty && <span className="jpe-unsaved">● Unsaved changes</span>}
          {saveMsg === 'success' && <span className="jpe-saved">✓ Saved — live for players</span>}
          {saveMsg === 'error' && <span className="jpe-error">✗ Save failed</span>}
          <button className="jpe-btn jpe-btn-primary" onClick={save} disabled={saving || !dirty}>
            {saving ? 'Saving…' : '💾 Save'}
          </button>
        </div>
      )}

      <div className="jpe-frame">
        <JourneyMode
          editorMode
          username=""
          onBack={() => {}}
          onPlayLevel={() => {}}
          journeyReentry={null}
          onReentryConsumed={() => {}}
          {...(mode === 'elements' ? {
            editorElements: draft,
            onElementMove: moveElement,
            onElementText: editElement,
            onElementDelete: deleteElement,
            previewSubjectId,
          } : {})}
        />
      </div>
    </div>
  );
}

/**
 * A game mode's OWN settings, shown in its own tab under Games.
 *
 * The general ones — default timers, lobby sizes, XP, maintenance — stay in
 * Game Settings. What moves here is anything that only means something for
 * one mode: the Journey's pass mark, the Tower's floors, a question bank's
 * clocks. Several of these were in Game Settings twice over (the Tower's
 * lives and the Journey's threshold appeared in both "Lives & Difficulty" and
 * "Tower / Story Mode"), which is its own argument for one home each.
 *
 * Loads and saves /admin/settings like the Settings tab does, but POSTs ONLY
 * the keys it owns. The endpoint merges per key, so two admins on two tabs
 * cannot overwrite each other's unrelated changes — which a whole-object POST
 * from a stale load would do.
 */
// What a bank's clocks are when nobody has overridden them, so the control can
// show the real number rather than an empty slider. Read from the modes config
// itself; the +10 is Medworld's own bonus in SoloGame, mirrored here.
const QUESTION_BANK_FALLBACK = Object.fromEntries(QUESTION_BANK_MODES.map(m => {
  const bonus = m.id === 'medworld' ? 10 : 0;
  return [m.id, {
    question: m.questionSeconds ?? (70 + bonus),
    explanation: m.explanationSeconds ?? (75 + bonus),
  }];
}));

const GAME_MODE_SETTINGS = {
  journey: {
    title: 'First Aid Journey',
    icon: '\u{1f6d1}',
    subtitle: 'How a level is passed. Chapter and level content is below.',
    fields: [
      { key: 'journeyThreshold', label: 'Level Pass Mark',
        desc: 'Percentage a player must score to complete a level (>= passes)',
        min: 0, max: 100, step: 5, unit: '%' },
    ],
  },
  medathon: {
    title: 'Medathon',
    icon: '\u{1f3c1}',
    subtitle: 'The marathon\u2019s own clock.',
    fields: [
      { key: 'timerMedathon', label: 'Question Timer',
        desc: 'Seconds per question in the Medathon',
        min: 5, max: 60, step: 1, unit: 'sec' },
    ],
  },
  tower: {
    title: 'The Tower',
    icon: '\u{1f3f0}',
    subtitle: 'Floors, lives and the clock. These used to live in two places in Game Settings.',
    fields: [
      { key: 'towerQuestionsNormal', label: 'Questions per Normal Floor',
        desc: 'Correct answers required to clear a standard floor',
        min: 1, max: 10, step: 1, unit: 'questions' },
      { key: 'towerQuestionsChallenge', label: 'Questions per Challenge Floor',
        desc: 'Correct answers required on every 5th floor',
        min: 3, max: 15, step: 1, unit: 'questions' },
      { key: 'towerQuestionsBoss', label: 'Questions per Boss Floor',
        desc: 'Correct answers required on every 10th floor',
        min: 5, max: 20, step: 1, unit: 'questions' },
      { key: 'towerFloorLives', label: 'Lives per Floor',
        desc: 'Lives a player starts each normal and challenge floor with',
        min: 1, max: 5, step: 1, unit: 'lives' },
      { key: 'towerQuestionTimer', label: 'Question Timer',
        desc: 'Seconds allowed per question inside the Tower',
        min: 10, max: 60, step: 5, unit: 'sec' },
      { key: 'bossTolerance', label: 'Boss Floor Tolerance',
        desc: 'How many wrong answers are allowed before failing a boss floor',
        type: 'choice',
        options: [{ value: 0, label: 'Zero mistakes' }, { value: 1, label: 'Allow 1 mistake' }] },
    ],
  },
  hyflashcards: {
    title: 'HY Flashcards',
    icon: '\u{1f3b4}',
    subtitle: 'Nothing to configure yet \u2014 the deck is its content, below.',
    fields: [],
  },
  anking: {
    title: 'AnKing',
    icon: '\u{1f0cf}',
    subtitle: 'Nothing to configure yet \u2014 the deck is its content, below.',
    fields: [],
  },
};

// A slider for a value that may simply not be set, where "not set" is a real
// state rather than a number. Shows what the player actually gets while no
// override exists, and gives it back when Default is clicked.
function OverrideSliderRow({ label, desc, min, max, step, unit, fallback, value, onChange, onClear }) {
  const isSet = Number.isFinite(value) && value > 0;
  const shown = isSet ? value : fallback;
  return (
    <div className="ap-srow">
      <div className="ap-srow-info">
        <div className="ap-srow-label">{label}</div>
        <div className="ap-srow-desc">
          {desc}
          {!isSet && <span className="ap-srow-note"> · using the default ({fallback}s)</span>}
        </div>
      </div>
      <div className="ap-srow-ctrl">
        <div className="ap-slider-ctrl">
          <input
            type="range"
            min={min} max={max} step={step} value={shown}
            onChange={e => onChange(Number(e.target.value))}
            className="ap-range"
          />
          <div className="ap-range-val">
            <input
              type="number"
              min={min} max={max} value={shown}
              onChange={e => {
                const v = Math.max(min, Math.min(max, Number(e.target.value)));
                if (!isNaN(v)) onChange(v);
              }}
              className="ap-range-num"
            />
            <span className="ap-range-unit">{unit}</span>
          </div>
          <button
            type="button"
            className={`ap-chip${isSet ? '' : ' active'}`}
            onClick={onClear}
            title="Go back to this bank's built-in timing"
          >
            Default
          </button>
        </div>
      </div>
    </div>
  );
}

function GameModeSettingsPanel({ gameId, bankModeId, bankLabel }) {
  const spec = GAME_MODE_SETTINGS[gameId];
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    let alive = true;
    apiCall('/admin/settings')
      .then(r => r.json())
      .then(raw => { if (alive) setSettings(raw || {}); })
      .catch(() => { if (alive) setErr('Could not load settings.'); });
    return () => { alive = false; };
  }, []);

  if (!spec && !bankModeId) return null;

  const upd = (k, v) => setSettings(s => ({ ...s, [k]: v }));

  // The bank's two clocks live inside one object, keyed by mode.
  const timers = (settings && settings.questionBankTimers) || {};
  const bankRow = (bankModeId && timers[bankModeId]) || {};
  const setBank = (field, v) => setSettings(s => {
    const next = { ...((s && s.questionBankTimers) || {}) };
    const row = { ...(next[bankModeId] || {}) };
    if (v === null) delete row[field];
    else row[field] = v;
    if (Object.keys(row).length) next[bankModeId] = row;
    else delete next[bankModeId];
    return { ...s, questionBankTimers: next };
  });

  async function save() {
    setSaving(true); setErr(''); setSaved(false);
    try {
      // ONLY this panel's keys — see the note above GAME_MODE_SETTINGS.
      const body = {};
      for (const f of (spec?.fields || [])) body[f.key] = settings[f.key];
      if (bankModeId) body.questionBankTimers = settings.questionBankTimers || {};
      const res = await apiCall('/admin/settings', { method: 'POST', body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setSettings(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      setErr(e.message || 'Save failed');
      setTimeout(() => setErr(''), 5000);
    }
    setSaving(false);
  }

  const title = spec?.title || bankLabel;
  const icon = spec?.icon || '\u23f1\ufe0f';
  const subtitle = spec?.subtitle
    || 'This bank\u2019s own clocks. Leave either on Default and it uses the built-in timing.';

  return (
    <div className="ap-settings-section">
      <div className="ap-section-hd">
        <div className="ap-section-icon">{icon}</div>
        <div>
          <h2 className="ap-section-title-lg">{title} Settings</h2>
          <p className="ap-section-subtitle">{subtitle}</p>
        </div>
      </div>

      {!settings ? (
        <p className="ap-section-subtitle" style={{ padding: '8px 0' }}>
          {err || 'Loading…'}
        </p>
      ) : (
        <>
          <div className="ap-settings-rows">
            {(spec?.fields || []).map(f => (
              f.type === 'choice' ? (
                <div className="ap-srow" key={f.key}>
                  <div className="ap-srow-info">
                    <div className="ap-srow-label">{f.label}</div>
                    <div className="ap-srow-desc">{f.desc}</div>
                  </div>
                  <div className="ap-srow-ctrl">
                    <div className="ap-chip-group">
                      {f.options.map(o => (
                        <button
                          key={o.value}
                          type="button"
                          className={`ap-chip ${settings[f.key] === o.value ? 'active' : ''}`}
                          onClick={() => upd(f.key, o.value)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <SliderRow key={f.key} label={f.label} desc={f.desc}
                  min={f.min} max={f.max} step={f.step} unit={f.unit}
                  value={settings[f.key] ?? f.min}
                  onChange={v => upd(f.key, v)} />
              )
            ))}

            {bankModeId && (
              <>
                <OverrideSliderRow
                  label="Question Timer"
                  desc={`Seconds per question in ${bankLabel}`}
                  min={5} max={300} step={5} unit="sec"
                  fallback={QUESTION_BANK_FALLBACK[bankModeId]?.question ?? 70}
                  value={bankRow.questionSeconds}
                  onChange={v => setBank('questionSeconds', v)}
                  onClear={() => setBank('questionSeconds', null)} />
                <OverrideSliderRow
                  label="Explanation Timer"
                  desc={`Seconds on the explanation before the question closes`}
                  min={5} max={300} step={5} unit="sec"
                  fallback={QUESTION_BANK_FALLBACK[bankModeId]?.explanation ?? 75}
                  value={bankRow.explanationSeconds}
                  onChange={v => setBank('explanationSeconds', v)}
                  onClear={() => setBank('explanationSeconds', null)} />
              </>
            )}

            {!bankModeId && !(spec?.fields || []).length && (
              <p className="ap-section-subtitle" style={{ padding: '4px 0' }}>
                This mode has no settings of its own yet.
              </p>
            )}
          </div>

          {(bankModeId || (spec?.fields || []).length > 0) && (
            <SectionSaveBtn saving={saving} saved={saved} error={err} onSave={save} />
          )}
        </>
      )}
    </div>
  );
}

// ── Games ─────────────────────────────────────────────────────────────────────
// One nav entry for every game mode's admin. Each option renders the same panel
// its old top-level tab did — nothing about the panels themselves changed. The
// last game opened is remembered on this browser.
// Grouped: the solo campaigns and banks first, then the live multiplayer
// modes. They are the same surface either way — a Question Manager scoped to
// that mode's tag, where tagging an existing question is "show this one here"
// and the Add button is "write a new one".
const ADMIN_GAMES = [
  // The Journey's two routes are separate tabs, because they are separate
  // banks of questions: picking the tab is picking which one you author.
  // Chapters, levels, videos and memory aids are SHARED, so both tabs show
  // the same tree — only the questions inside a level differ.
  { id: 'journey',       icon: '🚑', label: 'First Aid Journey', sub: 'Thorough', track: 'full' },
  { id: 'journey_rapid', icon: '⚡', label: 'First Aid Journey', sub: 'Concise',  track: 'rapid' },
  { id: 'saudi_mle',    icon: '📗', label: 'SMLE' },
  { id: 'hyflashcards', icon: '🎴', label: 'HY Flashcards' },
  { id: 'medworld',       icon: '🌍', label: 'Medworld' },
  { id: 'medathon',     icon: '🏁', label: 'Medathon' },
  { id: 'anking',       icon: '🃏', label: 'AnKing' },
  { id: 'anki_decks',   icon: '🧠', label: 'Anki Decks', sub: 'Step 2 CK' },
  { id: 'tower',        icon: '🏰', label: 'Tower' },
  { id: 'ore_lds',      icon: '🦷', label: 'ORE / LDS' },
  { id: 'mehlman',      icon: '⚡', label: 'Mehlman Rapid Fire' },
  { id: 'oet',          icon: '🇬🇧', label: 'OET' },
  { id: 'clinical',     icon: '🩺', label: 'Clinical' },
  { id: 'amboss_200',   icon: '🧭', label: 'Amboss 200 Concepts' },
  { id: 'medrx',        icon: '℞', label: 'MedRx' },
  { id: 'amboss_qbank', icon: '🗂️', label: 'Amboss Qbank' },
  // ── Online ──
  { id: 'battle_royale',  icon: '⚔️', label: 'Battle Royale',  online: true },
  { id: 'speed_race',     icon: '⚡', label: 'Speed Race',     online: true },
  { id: 'trivia_pursuit', icon: '🎯', label: 'Trivia Pursuit', online: true },
  { id: 'scan_master',    icon: '🔬', label: 'Scan Master',    online: true },
  { id: 'buzz_fun',       icon: '🎉', label: 'Buzz Fun',       online: true },
  { id: 'pvp_duel',       icon: '🤺', label: 'PvP Arenas',     online: true },
];
const ADMIN_GAME_KEY = 'mr_admin_game';

// The online tabs whose whole content is a tag-scoped Question Manager. The
// key is the tab id and the value is the game_modes tag — they happen to be
// the same string for every one of these, but the two are different things
// and a mode whose tab id ever differs should not silently break.
const ONLINE_GAME_TAGS = Object.fromEntries(
  ADMIN_GAMES.filter(g => g.online).map(g => [g.id, g.id]),
);

/**
 * Question bank picture libraries: one per subject/system, not tied to any
 * question. Pick a subject, drop/paste pictures in, then choose them mid-game
 * for a question's stem or explanation (Developer Mode).
 */
function QuestionBankImagesPanel({ modeId, modeLabel, subjects }) {
  const rows = withOwnSubjects(modeId, (Array.isArray(subjects) && subjects.length)
    ? subjects.map(s => ({ id: s.id, label: s.name || s.id }))
    : SUBJECT_OPTIONS.map(o => ({ id: o.id, label: o.label })));
  const storeKey = `mr_admin_banklib_${modeId}`;
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState(() => {
    try { return localStorage.getItem(storeKey) || ''; } catch { return ''; }
  });
  const current = rows.some(r => r.id === subject) ? subject : (rows[0]?.id || '');
  const choose = (id) => {
    setSubject(id);
    try { localStorage.setItem(storeKey, id); } catch { /* private mode */ }
  };

  return (
    <div className="ap-bank-subjects">
      <button className="ap-bank-subjects-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="ap-bank-subjects-title">🖼 Subject image libraries</span>
        <span className="ap-bank-subjects-count">pictures to pick mid-game</span>
        <span className="ap-bank-subjects-chevron">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <div className="ap-bank-subjects-body">
          <p className="ap-bank-subjects-note">
            Add pictures to a subject/system here without attaching them to a question. In a
            {' '}{modeLabel} game with Developer Mode on, click the Stem or Explanation picture
            slot and choose one from this subject&apos;s library.
          </p>
          <label className="ap-banklib-pick">
            <span>Subject / system</span>
            <select value={current} onChange={e => choose(e.target.value)}>
              {rows.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </label>
          {current && <ChapterImageLibrary key={current} bank={{ mode: modeId, subject: current }} />}
        </div>
      )}
    </div>
  );
}


/**
 * Medathon — the fifteen systems, and what each one can field.
 *
 * The counts come from /admin/medathon/systems, which reads the same bank and
 * applies the same filters the run itself does, so what this panel says is
 * what the next race will do. A system with fewer than five questions makes a
 * SHORT stage: the run never pads one system with another's questions, so the
 * honest thing to show is the shortfall and where to fix it.
 */
function MedathonSystemsPanel() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(true);

  const load = useCallback(() => {
    apiCall('/admin/medathon/systems')
      .then(async r => {
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Could not read the systems.');
        return r.json();
      })
      .then(setData)
      .catch(e => setError(e.message));
  }, []);
  useEffect(() => { load(); }, [load]);

  if (error) return <p className="ap-error">{error}</p>;
  if (!data) return <div className="ap-loading">Reading the question bank…</div>;

  const short = data.systems.filter(x => x.picks < data.perSystem);

  return (
    <div className="ap-bank-subjects">
      <button className="ap-bank-subjects-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="ap-bank-subjects-title">🏁 Medathon systems</span>
        <span className="ap-bank-subjects-count">
          a run is {data.runLength} of {data.fullLength} questions
        </span>
        <span className="ap-bank-subjects-chevron">{open ? '▾' : '▸'}</span>
      </button>

      {open && (
        <div className="ap-bank-subjects-body">
          <p className="ap-bank-subjects-note">
            Every race takes {data.perSystem} questions at random from each system, in this order.
            A system with fewer than {data.perSystem} makes a shorter stage — the run never fills a
            system with another one&apos;s questions, so a Cardio slot is always a Cardio question.
            Add questions under any of the subjects listed against a system and they join its pool;
            tag one <code>medathon</code> to keep it to this mode alone.
          </p>

          {short.length > 0 && (
            <p className="perm-hint mdn-short-note">
              {short.length} system{short.length === 1 ? '' : 's'} short of {data.perSystem}:
              {' '}{short.map(x => x.short).join(', ')}
            </p>
          )}

          <div className="mdn-systems">
            {data.systems.map(sys => {
              const full = sys.picks >= data.perSystem;
              const empty = sys.pool === 0;
              return (
                <div key={sys.id} className={`mdn-system${full ? ' is-full' : ''}${empty ? ' is-empty' : ''}`}>
                  <span className="mdn-system-icon" aria-hidden="true">{sys.icon}</span>
                  <div className="mdn-system-main">
                    <span className="mdn-system-name">{sys.name}</span>
                    <span className="mdn-system-subs">
                      {Object.keys(sys.bySubject).length > 0
                        ? Object.entries(sys.bySubject).map(([k, n]) => `${k} (${n})`).join(' · ')
                        : `no questions under: ${sys.subjects.join(', ')}`}
                    </span>
                  </div>
                  <span className="mdn-system-count">
                    <strong>{sys.pool}</strong> in pool
                    {sys.tagged > 0 && <em>{sys.tagged} tagged</em>}
                  </span>
                  <span className={`mdn-system-state${full ? ' is-ok' : ''}`}>
                    {empty ? 'skipped' : full ? `${data.perSystem} / ${data.perSystem}` : `${sys.picks} / ${data.perSystem}`}
                  </span>
                </div>
              );
            })}
          </div>

          <button type="button" className="ap-btn-sec" onClick={load}>↻ Recount</button>
        </div>
      )}
    </div>
  );
}

function GamesPanel({ subjects }) {
  const [game, setGame] = useState(() => {
    try {
      const saved = localStorage.getItem(ADMIN_GAME_KEY);
      return ADMIN_GAMES.some(g => g.id === saved) ? saved : 'journey';
    } catch { return 'journey'; }
  });
  const choose = (id) => {
    setGame(id);
    try { localStorage.setItem(ADMIN_GAME_KEY, id); } catch { /* private mode */ }
  };

  return (
    <div className="ap-games">
      <div className="ap-games-picker" role="tablist" aria-label="Game">
        {ADMIN_GAMES.map(g => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={game === g.id}
            className={`ap-games-option${game === g.id ? ' active' : ''}`}
            onClick={() => choose(g.id)}
          >
            <span className="ap-games-icon" aria-hidden="true">{g.icon}</span>
            <span>
              {g.label}
              {g.sub && <span className="ap-games-sub">{g.sub}</span>}
            </span>
          </button>
        ))}
      </div>

      <div className="ap-games-body">
        {(game === 'journey' || game === 'journey_rapid') && (
          <>
            <ErrorBoundary>
              {/* Mode settings belong to the Journey as a whole, not to one
                  route, so they are the same panel under both tabs. */}
              <GameModeSettingsPanel gameId="journey" />
            </ErrorBoundary>
            <ErrorBoundary>
            {/* Which route this tab authors is declared on the tab itself
                (ADMIN_GAMES), so the mapping lives in one place.
                Remounted per track: a tab switch starts the editor fresh on
                the other bank rather than leaving a level open with the old
                route's questions still listed. */}
            <JourneyPanel key={game} track={ADMIN_GAMES.find(g => g.id === game)?.track || 'full'} />
          </ErrorBoundary>
          </>
        )}
        {/* Medathon: the systems summary over the same scoped Question
            Manager the other banks use, so adding and editing questions is
            the one surface everywhere. */}
        {game === 'medathon'     && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel gameId="medathon" />
            </ErrorBoundary>
            <ErrorBoundary>
            <MedathonSystemsPanel />
            <QuestionsPanel subjects={subjects} scopeTag="medathon" />
          </ErrorBoundary>
          </>
        )}
        {/* Same panel as Question Manager, scoped to the bank's tag: its sidebar
            becomes one folder per SUBJECT holding that subject's tagged
            questions, so the whole question CRUD surface comes along. */}
        {game === 'saudi_mle'    && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={SAUDI_MLE_MODE} bankLabel="Saudi MLE" />
            </ErrorBoundary>
            <ErrorBoundary>
            <QuestionBankSubjectsPanel modeId={SAUDI_MLE_MODE} modeLabel="Saudi MLE" subjects={subjects} />
            <QuestionBankImagesPanel modeId={SAUDI_MLE_MODE} modeLabel="Saudi MLE" subjects={subjects} />
            <QuestionsPanel subjects={subjects} scopeTag={SAUDI_MLE_MODE} />
          </ErrorBoundary>
          </>
        )}
        {game === 'hyflashcards' && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel gameId="hyflashcards" />
            </ErrorBoundary>
            <ErrorBoundary>
            <HYFlashcardsAdmin subjects={subjects} />
          </ErrorBoundary>
          </>
        )}
        {game === 'medworld'       && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={MEDWORLD_MODE} bankLabel="Medworld" />
            </ErrorBoundary>
            <ErrorBoundary>
            <QuestionBankPackImport modeId={MEDWORLD_MODE} modeLabel="Medworld" />
            <QuestionPicturePackImport modeLabel="Medworld" />
            <QuestionBankSubjectsPanel modeId={MEDWORLD_MODE} modeLabel="Medworld" subjects={subjects} />
            <QuestionBankImagesPanel modeId={MEDWORLD_MODE} modeLabel="Medworld" subjects={subjects} />
            <QuestionsPanel subjects={subjects} scopeTag={MEDWORLD_MODE} />
          </ErrorBoundary>
          </>
        )}
        {/* The dental bank: the same question-bank machine as Medworld and SMLE,
            pointed at its own tag. Shown to students whose course is Dentistry. */}
        {game === 'ore_lds'      && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={ORE_LDS_MODE} bankLabel="ORE / LDS" />
            </ErrorBoundary>
            <ErrorBoundary>
            <QuestionBankSubjectsPanel modeId={ORE_LDS_MODE} modeLabel="ORE / LDS" subjects={subjects} />
            <QuestionBankImagesPanel modeId={ORE_LDS_MODE} modeLabel="ORE / LDS" subjects={subjects} />
            <QuestionsPanel subjects={subjects} scopeTag={ORE_LDS_MODE} />
          </ErrorBoundary>
          </>
        )}
        {/* Mehlman Rapid Fire: the same three panels as the other banks,
            pointed at its own tag. */}
        {game === 'mehlman'      && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={MEHLMAN_MODE} bankLabel="Mehlman Rapid Fire" />
            </ErrorBoundary>
            <ErrorBoundary>
            <QuestionBankSubjectsPanel modeId={MEHLMAN_MODE} modeLabel="Mehlman Rapid Fire" subjects={subjects} />
            <QuestionBankImagesPanel modeId={MEHLMAN_MODE} modeLabel="Mehlman Rapid Fire" subjects={subjects} />
            <QuestionsPanel subjects={subjects} scopeTag={MEHLMAN_MODE} />
          </ErrorBoundary>
          </>
        )}
        {/* The live multiplayer modes. Each one is the Question Manager
            scoped to its own game_modes tag: the list shows exactly what that
            mode will serve, tagging an existing question adds it, untagging
            takes it out, and Add writes a new one straight into the mode.
            Nothing mode-specific is needed beyond the tag. */}
        {ONLINE_GAME_TAGS[game] && (
          <ErrorBoundary>
            <QuestionsPanel subjects={subjects} scopeTag={ONLINE_GAME_TAGS[game]} />
          </ErrorBoundary>
        )}
        {/* OET: the same bank machinery as the others, on its own tag. */}
        {game === 'oet'          && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={OET_MODE} bankLabel="OET" />
            </ErrorBoundary>
            <ErrorBoundary>
              <QuestionBankSubjectsPanel modeId={OET_MODE} modeLabel="OET" subjects={subjects} />
              <QuestionBankImagesPanel modeId={OET_MODE} modeLabel="OET" subjects={subjects} />
              <QuestionsPanel subjects={subjects} scopeTag={OET_MODE} />
            </ErrorBoundary>
          </>
        )}
        {/* Clinical: the same bank machinery as the others, on its own tag. */}
        {game === 'clinical'     && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={CLINICAL_MODE} bankLabel="Clinical" />
            </ErrorBoundary>
            <ErrorBoundary>
              <QuestionBankSubjectsPanel modeId={CLINICAL_MODE} modeLabel="Clinical" subjects={subjects} />
              <QuestionBankImagesPanel modeId={CLINICAL_MODE} modeLabel="Clinical" subjects={subjects} />
              <QuestionsPanel subjects={subjects} scopeTag={CLINICAL_MODE} />
            </ErrorBoundary>
          </>
        )}
        {/* Amboss Quest → 200 Concepts: the same bank machinery, on its own tag. */}
        {game === 'amboss_200'   && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={AMBOSS_200_MODE} bankLabel="Amboss 200 Concepts" />
            </ErrorBoundary>
            <ErrorBoundary>
              <QuestionBankPackImport modeId={AMBOSS_200_MODE} modeLabel="Amboss 200 Concepts" />
              <QuestionBankSubjectsPanel modeId={AMBOSS_200_MODE} modeLabel="Amboss 200 Concepts" subjects={subjects} />
              <QuestionBankImagesPanel modeId={AMBOSS_200_MODE} modeLabel="Amboss 200 Concepts" subjects={subjects} />
              <QuestionsPanel subjects={subjects} scopeTag={AMBOSS_200_MODE} />
            </ErrorBoundary>
          </>
        )}
        {/* MedRx: the same bank machinery, on its own tag; content arrives as a
            pack built by tools/medrx. */}
        {game === 'medrx'        && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel bankModeId={MEDRX_MODE} bankLabel="MedRx" />
            </ErrorBoundary>
            <ErrorBoundary>
              <QuestionBankPackImport modeId={MEDRX_MODE} modeLabel="MedRx" />
              <QuestionBankSubjectsPanel modeId={MEDRX_MODE} modeLabel="MedRx" subjects={subjects} />
              <QuestionBankImagesPanel modeId={MEDRX_MODE} modeLabel="MedRx" subjects={subjects} />
              <QuestionsPanel subjects={subjects} scopeTag={MEDRX_MODE} />
            </ErrorBoundary>
          </>
        )}
        {/* Amboss Quest → Qbank: its own tables; content arrives as a pack. */}
        {game === 'amboss_qbank' && (
          <ErrorBoundary>
            <AmbossQbankImport />
          </ErrorBoundary>
        )}
        {game === 'anki_decks' && (
          <ErrorBoundary>
            <AnkiDecksAdmin />
          </ErrorBoundary>
        )}
        {game === 'anking'       && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel gameId="anking" />
            </ErrorBoundary>
            <ErrorBoundary>
            <AnKingAdmin />
          </ErrorBoundary>
          </>
        )}
        {game === 'tower'        && (
          <>
            <ErrorBoundary>
              <GameModeSettingsPanel gameId="tower" />
            </ErrorBoundary>
            <ErrorBoundary>
            <TowerEditorPanel />
          </ErrorBoundary>
          </>
        )}
      </div>
    </div>
  );
}

// ── Pages ─────────────────────────────────────────────────────────────────────
// Landing / Play / Home page editors under one nav entry, same picker pattern
// as Games. Each option renders the panel its old top-level tab did.
const ADMIN_PAGES = [
  { id: 'landing',  icon: '🖼️', label: 'Landing Page' },
  { id: 'playpage', icon: '🎮', label: 'Play Page' },
  { id: 'homepage', icon: '🏠', label: 'Home Page' },
  { id: 'path',     icon: '🧭', label: 'Choose Your Path' },
];
const ADMIN_PAGE_KEY = 'mr_admin_page';

function PagesPanel() {
  const [page, setPage] = useState(() => {
    try {
      const saved = localStorage.getItem(ADMIN_PAGE_KEY);
      return ADMIN_PAGES.some(x => x.id === saved) ? saved : 'landing';
    } catch { return 'landing'; }
  });
  const choose = (id) => {
    setPage(id);
    try { localStorage.setItem(ADMIN_PAGE_KEY, id); } catch { /* private mode */ }
  };

  return (
    <div className="ap-games">
      <div className="ap-games-picker" role="tablist" aria-label="Page">
        {ADMIN_PAGES.map(x => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={page === x.id}
            className={`ap-games-option${page === x.id ? ' active' : ''}`}
            onClick={() => choose(x.id)}
          >
            <span className="ap-games-icon" aria-hidden="true">{x.icon}</span>
            <span>{x.label}</span>
          </button>
        ))}
      </div>
      <div className="ap-games-body">
        {page === 'landing'  && <LandingImagesPanel />}
        {page === 'playpage' && <PlayPageAdmin />}
        {page === 'homepage' && <HomePagePanel />}
        {page === 'path'     && <HomePagePanel section="path" />}
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [authed, setAuthed] = useState(() => !!localStorage.getItem(AUTH_KEY));
  const [tab, setTab] = useState('stats');
  const [sharedSubjects, setSharedSubjects] = useState([]);
  // Admin-only light/dark theme. Defaults to 'dark' so the current look is
  // unchanged until the user toggles. Persisted in localStorage.
  const [adminTheme, setAdminTheme] = useState(() => {
    try { return localStorage.getItem('mr_admin_theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  useEffect(() => {
    try { localStorage.setItem('mr_admin_theme', adminTheme); } catch {}
  }, [adminTheme]);

  useEffect(() => {
    if (authed) {
      apiCall('/api/subjects')
        .then(r => r.json())
        .then(data => setSharedSubjects(data.subjects || []))
        .catch(e => console.error('Failed to load subjects:', e));
    }
  }, [authed]);

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    setAuthed(false);
  }

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  return (
    <div className="ap-root" data-admin-theme={adminTheme}>
      <header className="ap-header">
        <div className="ap-header-left">
          <span className="ap-header-logo">⚕️</span>
          <span className="ap-header-title">Medvale</span>
          <span className="ap-header-badge">Admin Panel</span>
        </div>
        <div className="ap-header-right">
          <button
            className="ap-dev-mode"
            onClick={() => {
              // Admin session already set from login → no password re-entry. Flag dev
              // mode active and open the live site; the persistent banner takes over.
              try { localStorage.setItem('mr_dev_mode_active', '1'); } catch {}
              window.location.href = '/';
            }}
            title="Open the live site in Developer Mode to author official highlights"
          >
            🛠️ Enter Developer Mode
          </button>
          <button
            className="ap-theme-toggle"
            onClick={() => setAdminTheme(t => (t === 'light' ? 'dark' : 'light'))}
            title={`Switch to ${adminTheme === 'light' ? 'dark' : 'light'} theme`}
          >
            {adminTheme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <button className="ap-logout" onClick={logout}>Logout</button>
        </div>
      </header>

      <nav className="ap-nav">
        <button className={`ap-nav-btn ${tab === 'stats'         ? 'active' : ''}`} onClick={() => setTab('stats')}>
          📊 Stats Dashboard
        </button>
        <button className={`ap-nav-btn ${tab === 'questions'     ? 'active' : ''}`} onClick={() => setTab('questions')}>
          📋 Question Manager
        </button>
        <button className={`ap-nav-btn ${tab === 'subjects'        ? 'active' : ''}`} onClick={() => setTab('subjects')}>
          📚 Subjects
        </button>
        <button className={`ap-nav-btn ${tab === 'quests'        ? 'active' : ''}`} onClick={() => setTab('quests')}>
          📅 Daily Quests
        </button>
        <button className={`ap-nav-btn ${tab === 'videos'        ? 'active' : ''}`} onClick={() => setTab('videos')}>
          🎬 Videos
        </button>
        <button className={`ap-nav-btn ${tab === 'shorts'        ? 'active' : ''}`} onClick={() => setTab('shorts')}>
          📱 Shorts
        </button>
        <button className={`ap-nav-btn ${tab === 'games'         ? 'active' : ''}`} onClick={() => setTab('games')}>
          🕹️ Games
        </button>
        <button className={`ap-nav-btn ${tab === 'medjinx'       ? 'active' : ''}`} onClick={() => setTab('medjinx')}>
          🧪 MedJinx
        </button>
        <button className={`ap-nav-btn ${tab === 'scanmaster'    ? 'active' : ''}`} onClick={() => setTab('scanmaster')}>
          🔬 Scan Master
        </button>
        <button className={`ap-nav-btn ${tab === 'faimages'      ? 'active' : ''}`} onClick={() => setTab('faimages')}>
          📕 FA Images
        </button>
        <button className={`ap-nav-btn ${tab === 'onlinegames'   ? 'active' : ''}`} onClick={() => setTab('onlinegames')}>
          🌐 Online Games
        </button>
        <button className={`ap-nav-btn ${tab === 'reports'       ? 'active' : ''}`} onClick={() => setTab('reports')}>
          🔍 Game Reports
        </button>
        <button className={`ap-nav-btn ${tab === 'hybflags'      ? 'active' : ''}`} onClick={() => setTab('hybflags')}>
          🚩 HY Blitz flags
        </button>
        <button className={`ap-nav-btn ${tab === 'journeyeditor' ? 'active' : ''}`} onClick={() => setTab('journeyeditor')}>
          🗺️ Journey Page Editor
        </button>
        <button className={`ap-nav-btn ${tab === 'announcements' ? 'active' : ''}`} onClick={() => setTab('announcements')}>
          📣 Announcements
        </button>
        <button className={`ap-nav-btn ${tab === 'guide'         ? 'active' : ''}`} onClick={() => setTab('guide')}>
          📖 Guide
        </button>
        <button className={`ap-nav-btn ${tab === 'pages'         ? 'active' : ''}`} onClick={() => setTab('pages')}>
          🖼️ Pages
        </button>
        <button className={`ap-nav-btn ${tab === 'settings'      ? 'active' : ''}`} onClick={() => setTab('settings')}>
          ⚙️ Game Settings
        </button>
      </nav>

      <main className="ap-main">
        {tab === 'stats'         && <StatsPanel />}
        {tab === 'questions'     && (
          <ErrorBoundary>
            <QuestionsPanel subjects={sharedSubjects} />
          </ErrorBoundary>
        )}
        {tab === 'subjects'      && <SubjectsPanel subjects={sharedSubjects} setSubjects={setSharedSubjects} />}
        {tab === 'quests'        && <QuestsPanel />}
        {tab === 'videos'        && <VideosPanel />}
        {tab === 'shorts'        && <ShortsPanel />}
        {tab === 'games'         && <GamesPanel subjects={sharedSubjects} />}
        {tab === 'journeyeditor' && <JourneyPageEditor />}
        {tab === 'announcements' && <AnnouncementsPanel />}
        {tab === 'guide'         && <GuidePanel />}
        {tab === 'onlinegames'   && <OnlineGamesPanel />}
        {tab === 'reports'       && <GameReportsPanel />}
        {tab === 'hybflags'      && <HyBlitzFlagsPanel />}
        {tab === 'medjinx'       && <MedJinxAdmin />}
        {tab === 'scanmaster'    && <ScanMasterAdmin key="scan" />}
        {tab === 'faimages'      && <ScanMasterAdmin key="fa" bank="fa" />}
        {tab === 'pages'         && <PagesPanel />}
        {tab === 'settings'      && (
          <>
            <SettingsPanel />
            {/* Permissions live with the other game settings. */}
            <div className="ap-settings-permissions">
              <PermissionsPanel />
            </div>
          </>
        )}

      </main>
    </div>
  );
}

/**
 * Game Reports — what happened in a finished Medathon.
 *
 * Two levels: a list of matches, and the full report for one of them. The
 * report holds every question with every player's answer and time, and the
 * attention events the browser was able to see during the match.
 *
 * A word on those events, because the wording matters: a browser CANNOT
 * detect a screenshot. The operating system takes it, outside anything a
 * page can observe. What is recorded is the SHORTCUT being pressed in the
 * tab, and the screen-capture API being called by the page. A phone camera
 * or a capture started elsewhere leaves nothing behind. The panel says so on
 * screen so nobody reads these rows as proof of something they are not.
 */
const REPORT_EVENTS = {
  tab_hidden:         { label: 'Left the tab',            icon: '🚪', weight: 'warn' },
  tab_visible:        { label: 'Came back',               icon: '↩️', weight: 'calm' },
  window_blur:        { label: 'Clicked away',            icon: '👁️', weight: 'warn' },
  window_focus:       { label: 'Back on the window',      icon: '↩️', weight: 'calm' },
  screenshot_key:     { label: 'Screenshot shortcut',     icon: '📸', weight: 'flag' },
  screen_capture_api: { label: 'Screen capture started',  icon: '🎥', weight: 'flag' },
  print_key:          { label: 'Print shortcut',          icon: '🖨️', weight: 'warn' },
  copy_key:           { label: 'Copy shortcut',           icon: '⌨️', weight: 'warn' },
  copy:               { label: 'Copied text',             icon: '📋', weight: 'warn' },
  highlight:          { label: 'Selected text',           icon: '🖍️', weight: 'calm' },
  context_menu:       { label: 'Right-click menu',        icon: '🖱️', weight: 'calm' },
};

/**
 * HY Blitz flags: cards players reported during a game (🚩), open ones first.
 * From hy_blitz_flags (hy-blitz-flags-migration.sql); before that table exists
 * the server lists the flags made since it last restarted.
 */
function HyBlitzFlagsPanel() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [show, setShow] = useState('open');
  const load = () => apiCall('/admin/hy-blitz/flags')
    .then(async r => { if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Could not load the flags.'); return r.json(); })
    .then(setData)
    .catch(e => { setData({ flags: [], reasons: {}, decks: {} }); setError(e.message); });
  useEffect(() => { load(); }, []);
  const resolve = async (f, resolved) => {
    const r = await apiCall(`/admin/hy-blitz/flags/${encodeURIComponent(f.id)}/resolve`, { method: 'POST', body: JSON.stringify({ resolved }) });
    if (!r.ok) { setError((await r.json().catch(() => ({}))).error || 'Could not update the flag.'); return; }
    setData(d => ({ ...d, flags: d.flags.map(x => (x.id === f.id ? { ...x, resolved } : x)) }));
  };
  if (!data) return <div className="ap-loading">Loading flags…</div>;
  const list = data.flags.filter(f => (show === 'all' ? true : show === 'open' ? !f.resolved : f.resolved));
  const open = data.flags.filter(f => !f.resolved).length;
  // Cards flagged more than once rise to the eye: count per deck + card.
  const per = {};
  for (const f of data.flags) if (!f.resolved) per[`${f.deck}:${f.card_id}`] = (per[`${f.deck}:${f.card_id}`] || 0) + 1;
  return (
    <div className="ap-panel">
      <div className="rep-head">
        <h2 className="ap-ann-title">🚩 HY Blitz flags</h2>
        <span className="perm-hint">{open} open · {data.flags.length} total{data.stored === false ? ' · not saved yet: run hy-blitz-flags-migration.sql (showing flags since the last server restart)' : ''}</span>
      </div>
      <div style={{ display: 'flex', gap: 8, margin: '10px 0 14px' }}>
        {[['open', 'Open'], ['done', 'Fixed'], ['all', 'All']].map(([id, label]) => (
          <button key={id} className={show === id ? 'ap-btn-pri' : 'ap-btn-sec'} onClick={() => setShow(id)}>{label}</button>
        ))}
        <button className="ap-btn-sec" onClick={load}>↻ Refresh</button>
      </div>
      {error && <p className="ap-error">{error}</p>}
      {!list.length && <p className="perm-hint">{show === 'open' ? 'No open flags. 🎉' : 'Nothing here.'}</p>}
      <div style={{ display: 'grid', gap: 10 }}>
        {list.map(f => (
          <div key={f.id} style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 14px', opacity: f.resolved ? 0.6 : 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'baseline' }}>
              <strong>{data.reasons?.[f.reason] || f.reason}</strong>
              <span className="perm-hint">
                {data.decks?.[f.deck] || f.deck} · {f.card_id}
                {per[`${f.deck}:${f.card_id}`] > 1 && <> · <b style={{ color: '#f87171' }}>{per[`${f.deck}:${f.card_id}`]} open flags</b></>}
                {' · '}{f.user_name || 'someone'} ({f.role}) · {new Date(f.created_at).toLocaleString()}
              </span>
            </div>
            {f.topic && <div className="perm-hint" style={{ marginTop: 4 }}>{f.topic}</div>}
            <p style={{ margin: '6px 0 2px' }}><b>Q:</b> {f.question}</p>
            <p style={{ margin: 0, color: '#fcd34d' }}><b>A:</b> {f.answer}</p>
            {f.note && <p style={{ margin: '6px 0 0', fontStyle: 'italic' }}>“{f.note}”</p>}
            <div style={{ marginTop: 8 }}>
              {f.resolved
                ? <button className="ap-btn-sec" onClick={() => resolve(f, false)}>Reopen</button>
                : <button className="ap-btn-pri" onClick={() => resolve(f, true)}>✓ Mark fixed</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Online Games: every live lobby / match on the server ─────────────────────

const ONLINE_MODE_LABELS = {
  battle_royale: '⚔️ Battle Royale', speed_race: '⚡ Speed Race', trivia_pursuit: '🎯 Trivia Pursuit',
  buzz_fun: '⚡ Buzz Fun', scan_master: '🔬 Scan Master', pvp_duel: '🤺 PvP Duel', medjinx: '🧪 MedJinx',
  clue_ladder: '🪜 Clue Ladder', system_sprint: '🏁 System Sprint', medathon: '🏁 Medathon', hy_blitz: '🔥 HY Blitz',
};
const ONLINE_STATE = {
  in_progress: { label: 'In progress', cls: 'og-state--live' },
  waiting:     { label: 'Waiting',     cls: 'og-state--wait' },
  finished:    { label: 'Finished',    cls: 'og-state--done' },
};

function ogAge(iso) {
  const t = new Date(iso).getTime();
  if (!iso || !Number.isFinite(t)) return '—';
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  return `${Math.floor(m / 60)}h ${m % 60}m ago`;
}

function OnlineGamesPanel() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [stateFilter, setStateFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');
  const [auto, setAuto] = useState(true);
  const [busyMode, setBusyMode] = useState(null);
  const [modeMsg, setModeMsg] = useState('');

  const load = useCallback(() => {
    apiCall('/admin/online-games')
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => { setData(d); setError(''); })
      .catch(() => setError('Failed to load online games.'));
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!auto) return undefined;
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [auto, load]);

  if (!data && error) return <div className="ap-error">{error}</div>;
  if (!data) return <div className="ap-loading">Loading online games…</div>;

  const toggleMode = async (mode, enabled) => {
    const live = (data.games || []).filter(g => g.gameMode === mode.id && g.state !== 'finished').length;
    if (!enabled && !window.confirm(`Turn off ${mode.name}?\n\nPlayers won't be able to start or join a new ${mode.name} game.${live ? ` The ${live} game${live === 1 ? '' : 's'} already open will carry on, but nobody new can join.` : ''}`)) return;
    setBusyMode(mode.id);
    setModeMsg('');
    try {
      const r = await apiCall(`/admin/game-modes/${mode.id}`, { method: 'POST', body: JSON.stringify({ enabled }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Could not change that game.');
      setData(prev => ({ ...prev, modes: { ...(prev.modes || {}), [mode.id]: d.enabled } }));
      setModeMsg(`${mode.name} is now ${d.enabled ? 'active' : 'turned off'}.`);
    } catch (e) {
      setModeMsg(e.message || 'Could not change that game.');
    }
    setBusyMode(null);
  };

  const games = data.games || [];
  const modes = [...new Set(games.map(g => g.gameMode))].sort();
  const shown = games.filter(g => (stateFilter === 'all' || g.state === stateFilter) && (modeFilter === 'all' || g.gameMode === modeFilter));
  const count = (st) => games.filter(g => g.state === st).length;
  const humans = games.reduce((n, g) => n + g.players.filter(p => !p.isBot).length, 0);

  return (
    <div className="ap-stats og">
      <div className="og-head">
        <h2 className="ap-section-title og-title">🌐 Online Games</h2>
        <div className="og-controls">
          <label className="og-auto"><input type="checkbox" checked={auto} onChange={e => setAuto(e.target.checked)} /> Auto-refresh (5s)</label>
          <button type="button" className="og-chip" onClick={load}>↻ Refresh</button>
        </div>
      </div>
      {error && <div className="ap-error">{error}</div>}

      <div className="ap-hero-cards og-hero">
        <div className="ap-hero-card"><div className="ap-hero-val">{games.length}</div><div className="ap-hero-lbl">Total games</div></div>
        <div className="ap-hero-card"><div className="ap-hero-val">{count('in_progress')}</div><div className="ap-hero-lbl">In progress</div></div>
        <div className="ap-hero-card"><div className="ap-hero-val">{count('waiting')}</div><div className="ap-hero-lbl">Waiting</div></div>
        <div className="ap-hero-card"><div className="ap-hero-val">{humans}</div><div className="ap-hero-lbl">Players in games</div></div>
        <div className="ap-hero-card"><div className="ap-hero-val">{data.onlineUsers}</div><div className="ap-hero-lbl">Users online</div></div>
      </div>

      <div className="og-modes-head">
        <h3 className="ap-section-title og-subtitle">Games on the Online page</h3>
        <span className="og-updated">{Object.values(data.modes || {}).filter(Boolean).length} of {ONLINE_MODES.length} active</span>
      </div>
      {modeMsg && <div className="og-mode-msg" role="status">{modeMsg}</div>}
      <div className="og-modes">
        {ONLINE_MODES.map(m => {
          const on = Boolean(data.modes?.[m.id]);
          const live = games.filter(g => g.gameMode === m.id && g.state !== 'finished').length;
          return (
            <div className={`og-mode-card${on ? '' : ' is-off'}`} key={m.id}>
              <span className="og-mode-icon" aria-hidden="true">{m.icon}</span>
              <span className="og-mode-text">
                <span className="og-mode-name">{m.name}</span>
                <span className="og-mode-sub">
                  <span className={`og-dot${on ? ' is-on' : ''}`} />{on ? 'Active' : 'Turned off'}
                  {live > 0 && <> · {live} live game{live === 1 ? '' : 's'}</>}
                </span>
              </span>
              <button type="button" role="switch" aria-checked={on}
                aria-label={`${m.name} ${on ? 'active' : 'turned off'}`}
                className={`og-switch${on ? ' is-on' : ''}`}
                disabled={busyMode === m.id}
                onClick={() => toggleMode(m, !on)}>
                <span className="og-switch-knob" />
              </button>
            </div>
          );
        })}
      </div>

      <h3 className="ap-section-title og-subtitle">Live games</h3>
      <div className="og-filters">
        {['all', 'in_progress', 'waiting', 'finished'].map(st => (
          <button type="button" key={st} className={`og-chip${stateFilter === st ? ' is-on' : ''}`} onClick={() => setStateFilter(st)}>
            {st === 'all' ? `All (${games.length})` : `${ONLINE_STATE[st].label} (${count(st)})`}
          </button>
        ))}
        <select className="og-select" value={modeFilter} onChange={e => setModeFilter(e.target.value)} aria-label="Filter by mode">
          <option value="all">All modes</option>
          {modes.map(m => <option key={m} value={m}>{ONLINE_MODE_LABELS[m] || m}</option>)}
        </select>
        <span className="og-updated">Updated {new Date(data.generatedAt).toLocaleTimeString()}</span>
      </div>

      {shown.length === 0 ? (
        <div className="og-empty">{games.length === 0 ? 'No online games right now.' : 'No games match these filters.'}</div>
      ) : (
        <div className="og-grid">
          {shown.map(g => {
            const st = ONLINE_STATE[g.state] || ONLINE_STATE.in_progress;
            return (
              <div className="og-card" key={`${g.kind}:${g.code}`}>
                <div className="og-card-top">
                  <span className="og-mode">{ONLINE_MODE_LABELS[g.gameMode] || g.gameMode}</span>
                  <span className={`og-state ${st.cls}`}>{st.label}</span>
                </div>
                <div className="og-meta">
                  <span>Code <b className="og-code">{g.code}</b></span>
                  <span>{g.players.length}{g.capacity ? ` / ${g.capacity}` : ''} {g.players.length === 1 && !g.capacity ? 'player' : 'players'}</span>
                  {g.state === 'in_progress' && g.totalQuestions > 0 && <span>Q {Math.min(g.round || 0, g.totalQuestions)} / {g.totalQuestions}</span>}
                  {g.subject && g.subject !== 'all' && <span>{g.subject}</span>}
                  {g.difficulty && <span>{g.difficulty}</span>}
                  {g.kind === 'lobby' && g.state === 'waiting' && <span>{g.openToQuickJoin ? 'Quick join on' : 'Private'}</span>}
                  <span title={g.createdAt || ''}>{g.kind === 'hy_blitz' ? 'Started' : 'Created'} {ogAge(g.createdAt)}</span>
                  <span className="og-phase">phase: {g.phase}</span>
                </div>
                <ul className="og-players">
                  {g.players.map((p, i) => (
                    <li key={i} className={`og-player${p.connected === false ? ' is-gone' : ''}${p.alive === false ? ' is-out' : ''}`}>
                      <span className="og-pname">{p.username}</span>
                      {p.isHost && <span className="og-tag og-tag--host">HOST</span>}
                      {p.isBot && <span className="og-tag">BOT</span>}
                      {p.isGuest && !p.isBot && <span className="og-tag">GUEST</span>}
                      {p.connected === false && <span className="og-tag og-tag--warn">DISCONNECTED</span>}
                      {p.alive === false && <span className="og-tag og-tag--warn">OUT</span>}
                      {g.state !== 'waiting' && p.score != null && <span className="og-score">{p.score} pts{p.lives != null && g.gameMode === 'battle_royale' ? ` · ${p.lives}❤️` : ''}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function GameReportsPanel() {
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState(null);
  const [report, setReport] = useState(null);
  const [reportError, setReportError] = useState('');
  const [who, setWho] = useState(null);

  useEffect(() => {
    apiCall('/admin/medathon/matches?limit=50')
      .then(async r => {
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Could not load matches.');
        return r.json();
      })
      .then(d => setMatches(d.matches || []))
      .catch(e => { setMatches([]); setError(e.message); });
  }, []);

  function openMatch(matchId) {
    setOpenId(matchId);
    setReport(null);
    setReportError('');
    setWho(null);
    apiCall(`/api/medathon/match/${encodeURIComponent(matchId)}`)
      .then(async r => {
        if (!r.ok) throw new Error('That match is no longer saved.');
        return r.json();
      })
      .then(d => { setReport(d); setWho(d.players?.[0]?.id || null); })
      .catch(e => setReportError(e.message));
  }

  if (matches === null) return <div className="ap-loading">Loading matches…</div>;

  // ── One match, in full ────────────────────────────────────────────────
  if (openId) {
    const player = report?.players?.find(x => x.id === who) || report?.players?.[0] || null;
    const answersByIndex = new Map((player?.answers || []).map(a => [a.i, a]));

    return (
      <div className="ap-panel">
        <div className="rep-head">
          <button className="ap-btn-sec" onClick={() => { setOpenId(null); setReport(null); }}>← All matches</button>
          <h2 className="ap-ann-title">Match {openId}</h2>
          {report && <span className="perm-hint">{new Date(report.playedAt).toLocaleString()} · {report.total} questions</span>}
        </div>

        {reportError && <p className="ap-error">{reportError}</p>}
        {!report && !reportError && <div className="ap-loading">Opening the match…</div>}

        {report && (
          <>
            <table className="lb-table rep-table">
              <thead>
                <tr><th>#</th><th>Player</th><th>Points</th><th>Correct</th><th>Answered</th><th>Avg time</th><th>Flags</th></tr>
              </thead>
              <tbody>
                {report.players.map(pl => {
                  const flags = (pl.events || []).filter(e => REPORT_EVENTS[e.type]?.weight === 'flag').length;
                  const away = (pl.events || []).filter(e => e.type === 'tab_hidden' || e.type === 'window_blur').length;
                  return (
                    <tr
                      key={pl.id}
                      className={pl.id === who ? 'me' : ''}
                      onClick={() => setWho(pl.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>{pl.rank}</td>
                      <td>{pl.username}{pl.isBot ? ' (bot)' : ''}{pl.isGuest ? ' (guest)' : ''}</td>
                      <td>{(pl.score || 0).toLocaleString()}</td>
                      <td>{pl.correct} / {report.total}</td>
                      <td>{pl.answered}</td>
                      <td>{pl.answered ? ((pl.totalMs / pl.answered) / 1000).toFixed(1) + 's' : '—'}</td>
                      <td>
                        {flags > 0 && <span className="rep-chip rep-chip--flag">{flags} capture</span>}
                        {away > 0 && <span className="rep-chip rep-chip--warn">{away} away</span>}
                        {flags === 0 && away === 0 && <span className="perm-hint">clean</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {player && (
              <>
                <h3 className="ap-ann-title rep-sub">Attention log — {player.username}</h3>
                <p className="perm-hint rep-caveat">
                  A browser cannot detect a screenshot — the operating system takes it, out of reach of any web page.
                  What is below is the shortcut being pressed in the tab, the screen-capture API being called, and the tab
                  or window losing focus. A phone pointed at the screen leaves no trace at all, so read these as signals,
                  never as proof.
                </p>
                {(player.events || []).length === 0 ? (
                  <p className="perm-hint">Nothing recorded — they stayed on the tab and selected nothing.</p>
                ) : (
                  <div className="rep-events">
                    {player.events.map((e, i) => {
                      const def = REPORT_EVENTS[e.type] || { label: e.type, icon: '•', weight: 'calm' };
                      return (
                        <div key={i} className={`rep-event rep-event--${def.weight}`}>
                          <span className="rep-event-icon" aria-hidden="true">{def.icon}</span>
                          <span className="rep-event-label">{def.label}</span>
                          {e.combo && <span className="rep-event-meta">{e.combo}</span>}
                          {e.ms > 0 && <span className="rep-event-meta">away {(e.ms / 1000).toFixed(1)}s</span>}
                          {e.chars > 0 && <span className="rep-event-meta">{e.chars} chars</span>}
                          <span className="rep-event-q">Q{e.q}</span>
                          <span className="rep-event-time">{new Date(e.at).toLocaleTimeString()}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                <h3 className="ap-ann-title rep-sub">Every question — {player.username}</h3>
                <table className="lb-table rep-table">
                  <thead>
                    <tr><th>#</th><th>System</th><th>Question</th><th>Their answer</th><th>Correct answer</th><th>Time</th><th>Points</th></tr>
                  </thead>
                  <tbody>
                    {report.questions.map(q => {
                      const a = answersByIndex.get(q.i);
                      const state = !a || a.picked == null ? 'missed' : a.correct ? 'right' : 'wrong';
                      return (
                        <tr key={q.i} className={`rep-row rep-row--${state}`}>
                          <td>{q.i + 1}</td>
                          <td>{q.systemIcon} {q.systemShort}</td>
                          <td className="rep-q">{q.question}</td>
                          <td>{a && a.picked != null ? a.picked : <span className="perm-hint">no answer</span>}</td>
                          <td>{q.correctAnswer}</td>
                          <td>{a ? (a.ms / 1000).toFixed(1) + 's' : '—'}</td>
                          <td>{a?.points || 0}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            )}
          </>
        )}
      </div>
    );
  }

  // ── The list ──────────────────────────────────────────────────────────
  return (
    <div className="ap-panel">
      <h2 className="ap-ann-title">🔍 Game Reports</h2>
      <p className="perm-hint">
        Finished Medathon races, newest first. Open one for every question, every answer and the
        attention log for each racer.
      </p>
      {error && <p className="ap-error">{error}</p>}
      {matches.length === 0 && !error && <p className="perm-hint">No finished races yet.</p>}
      {matches.length > 0 && (
        <table className="lb-table rep-table">
          <thead>
            <tr><th>Played</th><th>Match</th><th>Racers</th><th>Winner</th><th>Top score</th><th>Questions</th><th>Flags</th><th /></tr>
          </thead>
          <tbody>
            {matches.map(m => (
              <tr key={m.matchId}>
                <td>{new Date(m.playedAt).toLocaleString()}</td>
                <td><code>{m.matchId}</code></td>
                <td>{m.playerCount}</td>
                <td>{m.winner || '—'}</td>
                <td>{(m.topScore || 0).toLocaleString()}</td>
                <td>{m.total}</td>
                <td>{m.flags > 0 ? <span className="rep-chip rep-chip--warn">{m.flags}</span> : <span className="perm-hint">0</span>}</td>
                <td><button className="ap-btn-sec" onClick={() => openMatch(m.matchId)}>Open report</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
