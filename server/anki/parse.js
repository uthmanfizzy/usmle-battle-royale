'use strict';
/**
 * Anki .apkg → MedVale cards. Pure (no Supabase): open the package, read the
 * collection whatever its age, and render every card from its own note type's
 * templates, the way Anki itself would show it.
 *
 * Package formats handled:
 *   • legacy  — collection.anki2 / collection.anki21 (SQLite), `media` is JSON
 *               {"0":"image.jpg"} and the zip entries "0", "1"… are the files.
 *   • modern  — collection.anki21b (zstd-compressed SQLite, Anki 2.1.50+),
 *               `media` is a zstd-compressed protobuf list and every media
 *               entry is zstd-compressed too. Needs a Node with zlib zstd
 *               (22.15+); on an older Node the admin is told to export with
 *               "Support older Anki versions" ticked.
 *
 * Collection schemas handled: v11 (decks/models as JSON in `col`) and v15+
 * (decks, notetypes, fields and templates as tables, configs as protobuf).
 */

const zlib = require('zlib');
const AdmZip = require('adm-zip');
const initSqlJs = require('sql.js');

const ZSTD_MAGIC = [0x28, 0xb5, 0x2f, 0xfd];
const isZstd = (buf) => buf && buf.length >= 4 && ZSTD_MAGIC.every((b, i) => buf[i] === b);

function unzstd(buf) {
  if (!isZstd(buf)) return buf;
  if (typeof zlib.zstdDecompressSync !== 'function') {
    const err = new Error('This deck was exported in the new Anki format, which this server cannot unpack. In Anki, export again with "Support older Anki versions" ticked.');
    err.userFacing = true;
    throw err;
  }
  return zlib.zstdDecompressSync(buf);
}

// ── Minimal protobuf reader (only what Anki's configs need) ────────────────
function readVarint(buf, pos) {
  let result = 0, shift = 0, b;
  do {
    b = buf[pos++];
    result += (b & 0x7f) * 2 ** shift;
    shift += 7;
  } while (b & 0x80 && pos < buf.length);
  return [result, pos];
}

/** Every field of one message: [{ field, wire, value }] (value: number or Buffer). */
function pbFields(buf) {
  const out = [];
  let pos = 0;
  while (pos < buf.length) {
    let key;
    [key, pos] = readVarint(buf, pos);
    const field = Math.floor(key / 8), wire = key & 7;
    if (wire === 0) { let v; [v, pos] = readVarint(buf, pos); out.push({ field, wire, value: v }); }
    else if (wire === 2) {
      let len; [len, pos] = readVarint(buf, pos);
      out.push({ field, wire, value: buf.subarray(pos, pos + len) });
      pos += len;
    } else if (wire === 1) { pos += 8; }
    else if (wire === 5) { pos += 4; }
    else break; // groups (3/4) are not used by Anki
  }
  return out;
}
const pbString = (fields, n) => {
  const f = fields.find(x => x.field === n && x.wire === 2);
  return f ? f.value.toString('utf8') : '';
};
const pbVarint = (fields, n) => {
  const f = fields.find(x => x.field === n && x.wire === 0);
  return f ? f.value : 0;
};

// ── Opening the package ─────────────────────────────────────────────────────

/**
 * Read an .apkg from disk. Returns { decks, notetypes, notes, cards, media }
 * where media is a Map(filename → () => Buffer), read lazily so a deck of
 * thousands of images is never all in memory at once.
 */
async function readApkg(filePath) {
  let zip;
  try { zip = new AdmZip(filePath); }
  catch { const e = new Error('That file is not an Anki package (.apkg).'); e.userFacing = true; throw e; }
  const entry = (name) => zip.getEntry(name);

  const colEntry = entry('collection.anki21b') || entry('collection.anki21') || entry('collection.anki2');
  if (!colEntry) {
    const e = new Error('No Anki collection inside this file. Export the deck from Anki as "Anki Deck Package (.apkg)".');
    e.userFacing = true;
    throw e;
  }
  const dbBuf = unzstd(colEntry.getData());

  const SQL = await initSqlJs();
  const db = new SQL.Database(dbBuf);
  try {
    const tables = new Set(rows(db, "SELECT name FROM sqlite_master WHERE type='table'").map(r => r.name));
    const { decks, notetypes } = tables.has('notetypes') ? readModernMeta(db) : readLegacyMeta(db);
    const notes = rows(db, 'SELECT id, mid, flds, tags FROM notes ORDER BY id');
    const cards = rows(db, 'SELECT id, nid, did, ord, type, due FROM cards ORDER BY nid, ord');

    // A modern package also carries a stub collection.anki2 that says "please
    // update Anki"; if that is all we could read, say so plainly.
    if (colEntry.entryName === 'collection.anki2' && entry('collection.anki21b') == null && notes.length === 1
        && /update to the latest anki/i.test(notes[0].flds)) {
      const e = new Error('This deck needs a newer importer. In Anki, export again with "Support older Anki versions" ticked.');
      e.userFacing = true;
      throw e;
    }

    return { decks, notetypes, notes, cards, media: readMediaIndex(zip) };
  } finally {
    db.close();
  }
}

function rows(db, sql) {
  const res = db.exec(sql);
  if (!res.length) return [];
  const { columns, values } = res[0];
  return values.map(v => Object.fromEntries(columns.map((c, i) => [c, v[i]])));
}

function readLegacyMeta(db) {
  const col = rows(db, 'SELECT decks, models FROM col')[0] || {};
  const rawDecks = safeJson(col.decks) || {};
  const rawModels = safeJson(col.models) || {};
  const decks = new Map(Object.values(rawDecks).map(d => [Number(d.id), String(d.name || 'Default')]));
  const notetypes = new Map(Object.values(rawModels).map(m => [Number(m.id), {
    name: m.name || '',
    cloze: Number(m.type) === 1,
    fields: (m.flds || []).sort((a, b) => a.ord - b.ord).map(f => f.name),
    templates: (m.tmpls || []).sort((a, b) => a.ord - b.ord).map(t => ({ name: t.name, q: t.qfmt || '', a: t.afmt || '' })),
  }]));
  return { decks, notetypes };
}

function readModernMeta(db) {
  const decks = new Map(rows(db, 'SELECT id, name FROM decks').map(d => [Number(d.id), String(d.name).split('\x1f').join('::')]));
  const notetypes = new Map();
  for (const nt of rows(db, 'SELECT id, name, config FROM notetypes')) {
    const cfg = pbFields(Buffer.from(nt.config || []));
    notetypes.set(Number(nt.id), { name: nt.name, cloze: pbVarint(cfg, 1) === 1, fields: [], templates: [] });
  }
  for (const f of rows(db, 'SELECT ntid, ord, name FROM fields ORDER BY ntid, ord')) {
    notetypes.get(Number(f.ntid))?.fields.push(f.name);
  }
  for (const t of rows(db, 'SELECT ntid, ord, name, config FROM templates ORDER BY ntid, ord')) {
    const cfg = pbFields(Buffer.from(t.config || []));
    notetypes.get(Number(t.ntid))?.templates.push({ name: t.name, q: pbString(cfg, 1), a: pbString(cfg, 2) });
  }
  return { decks, notetypes };
}

function safeJson(s) { try { return JSON.parse(s); } catch { return null; } }

/** Map(filename → () => Buffer) from the package's media index. */
function readMediaIndex(zip) {
  const media = new Map();
  const idx = zip.getEntry('media');
  if (!idx) return media;
  const raw = idx.getData();
  const add = (zipName, fileName) => {
    const e = zip.getEntry(String(zipName));
    if (e && fileName) media.set(fileName, () => unzstd(e.getData()));
  };
  const asJson = safeJson(raw.toString('utf8'));
  if (asJson && typeof asJson === 'object') {
    for (const [zipName, fileName] of Object.entries(asJson)) add(zipName, fileName);
    return media;
  }
  // Modern: MediaEntries { repeated MediaEntry entries = 1 }, MediaEntry
  // { string name = 1; uint32 size = 2; bytes sha1 = 3; optional uint32
  // legacy_zip_filename = 255 }. The zip name is the entry's index unless
  // legacy_zip_filename says otherwise.
  let list;
  try { list = pbFields(unzstd(raw)); } catch { return media; }
  let i = 0;
  for (const f of list) {
    if (f.field !== 1 || f.wire !== 2) continue;
    const ef = pbFields(f.value);
    const legacy = ef.find(x => x.field === 255 && x.wire === 0);
    add(legacy ? legacy.value : i, pbString(ef, 1));
    i++;
  }
  return media;
}

// ── Rendering ───────────────────────────────────────────────────────────────

const CLOZE_RE = /\{\{c(\d+)::([\s\S]*?)(?:::([\s\S]*?))?\}\}/g;

/** The cloze numbers present in a text. */
function clozeNumbers(text) {
  const out = new Set();
  for (const m of String(text).matchAll(CLOZE_RE)) out.add(Number(m[1]));
  return out;
}

function renderCloze(text, n, side) {
  return String(text).replace(CLOZE_RE, (_m, num, body, hint) => {
    if (Number(num) !== n) return body;
    if (side === 'q') return `<span class="cloze">[${hint ? escapeHtml(hint) : '…'}]</span>`;
    return `<span class="cloze">${body}</span>`;
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}
const stripTags = (s) => String(s).replace(/<[^>]*>/g, '');

/**
 * Render one Anki template. `fields` is { name: html }; `ctx` carries the
 * cloze number (cloze note types), the side and the specials (FrontSide,
 * Tags, Deck, Subdeck, Card, Type).
 */
function renderTemplate(tpl, fields, ctx) {
  const has = (name) => {
    const v = lookup(name);
    return v != null && stripTags(v).replace(/&nbsp;/g, ' ').trim() !== '' || /<img|\[sound:/i.test(v || '');
  };
  const lookup = (name) => {
    if (name in ctx.specials) return ctx.specials[name];
    if (Object.prototype.hasOwnProperty.call(fields, name)) return fields[name];
    return null;
  };

  // Sections first, innermost out, until none remain: {{#F}}…{{/F}}, {{^F}}…{{/F}}.
  let out = String(tpl);
  const SECTION = /\{\{([#^])\s*([^}]+?)\s*\}\}((?:(?!\{\{[#^])[\s\S])*?)\{\{\/\s*\2\s*\}\}/;
  for (let guard = 0; guard < 500; guard++) {
    const m = out.match(SECTION);
    if (!m) break;
    const name = m[2].includes(':') ? m[2].split(':').pop() : m[2];
    const show = m[1] === '#' ? has(name) : !has(name);
    out = out.slice(0, m.index) + (show ? m[3] : '') + out.slice(m.index + m[0].length);
  }

  // Then replacements, with filters: {{text:F}}, {{cloze:F}}, {{hint:F}}, {{type:F}}…
  return out.replace(/\{\{\s*([^#^/{}][^{}]*?)\s*\}\}/g, (_m, expr) => {
    const parts = expr.split(':').map(s => s.trim());
    const name = parts.pop();
    const filters = parts;
    let v = lookup(name);
    if (v == null) return '';
    for (const f of filters.reverse()) {
      const fl = f.toLowerCase();
      if (fl === 'cloze' || fl === 'cloze-only') v = ctx.cloze ? renderCloze(v, ctx.cloze, ctx.side) : v;
      else if (fl === 'text') v = stripTags(v);
      else if (fl === 'hint') v = `<details class="anki-hint"><summary>${escapeHtml(name)}</summary>${v}</details>`;
      else if (fl === 'type' || fl.startsWith('tts')) v = '';
      // edit, furigana, kana, kanji and unknown filters: leave the text as is.
    }
    return v;
  });
}

/**
 * Basic server-side clean-up. The client sanitises again with a real DOM
 * before display; this keeps the stored HTML free of anything executable.
 */
function scrub(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<script[^>]*>/gi, '')
    .replace(/<style[\s\S]*?<\/style\s*>/gi, '')
    .replace(/<(iframe|object|embed|form)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<\/?(iframe|object|embed|link|meta|base|form)\b[^>]*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')
    .trim();
}

/** Every media filename a piece of note HTML refers to. */
function referencedMedia(html) {
  const out = new Set();
  const s = String(html);
  for (const m of s.matchAll(/\bsrc\s*=\s*(["'])([^"']+)\1/gi)) out.add(decodeName(m[2]));
  for (const m of s.matchAll(/\bsrc\s*=\s*([^\s"'>]+)/gi)) out.add(decodeName(m[1]));
  for (const m of s.matchAll(/\[sound:([^\]]+)\]/g)) out.add(m[1]);
  return [...out].filter(n => n && !/^(https?:|data:|\/\/)/i.test(n));
}
function decodeName(n) {
  let s = n.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  try { s = decodeURIComponent(s); } catch { /* not encoded */ }
  return s;
}

/** Point media references at uploaded URLs; [sound:x] becomes an <audio>. */
function relinkMedia(html, urlFor) {
  const fix = (name) => urlFor(decodeName(name));
  return String(html)
    .replace(/\bsrc\s*=\s*(["'])([^"']+)\1/gi, (m, q, name) => {
      const u = fix(name);
      return u ? `src="${u}"` : m;
    })
    .replace(/\bsrc\s*=\s*([^\s"'>]+)/gi, (m, name) => {
      const u = fix(name);
      return u ? `src="${u}"` : m;
    })
    .replace(/\[sound:([^\]]+)\]/g, (_m, name) => {
      const u = urlFor(name);
      return u ? `<audio class="anki-audio" controls preload="none" src="${u}"></audio>` : '';
    });
}

/**
 * Turn a parsed package into card rows. `rootName` decides how deck paths
 * are trimmed: subdeck is the path below the package's top deck.
 */
function buildCards(pkg, { urlFor = () => null } = {}) {
  const notesById = new Map(pkg.notes.map(n => [Number(n.id), n]));
  const deckNames = [...new Set(pkg.cards.map(c => pkg.decks.get(Number(c.did)) || 'Default'))];
  const root = commonRoot(deckNames);

  const out = [];
  const skipped = { noTemplate: 0, empty: 0, missingNote: 0 };
  for (const card of pkg.cards) {
    const note = notesById.get(Number(card.nid));
    if (!note) { skipped.missingNote++; continue; }
    const nt = pkg.notetypes.get(Number(note.mid));
    if (!nt) { skipped.noTemplate++; continue; }
    const values = String(note.flds).split('\x1f');
    const fields = Object.fromEntries(nt.fields.map((name, i) => [name, values[i] || '']));
    const deckName = pkg.decks.get(Number(card.did)) || 'Default';
    const subdeck = deckName.split('::').slice(root.length).join('::');
    const tags = String(note.tags || '').trim().split(/\s+/).filter(Boolean);

    let tpl, cloze = 0;
    if (nt.cloze) {
      tpl = nt.templates[0];
      cloze = Number(card.ord) + 1;
      const all = Object.values(fields).join(' ');
      if (!clozeNumbers(all).has(cloze)) { skipped.empty++; continue; }
    } else {
      tpl = nt.templates[Number(card.ord)];
    }
    if (!tpl) { skipped.noTemplate++; continue; }

    const specials = {
      Tags: tags.join(' '), Deck: deckName, Subdeck: deckName.split('::').pop(),
      Card: tpl.name || '', Type: nt.name || '', FrontSide: '',
    };
    const front = renderTemplate(tpl.q, fields, { cloze, side: 'q', specials });
    // The answer side without the question repeated: the flip card shows the
    // two faces separately, so {{FrontSide}} is left empty and a leading
    // <hr id=answer> is dropped.
    const back = renderTemplate(tpl.a, fields, { cloze, side: 'a', specials })
      .replace(/^\s*(<br\s*\/?>\s*)*<hr[^>]*id\s*=\s*["']?answer["']?[^>]*>/i, '');

    const frontHtml = scrub(relinkMedia(front, urlFor));
    const backHtml = scrub(relinkMedia(back, urlFor));
    if (!stripTags(frontHtml).trim() && !/<img|<audio/i.test(frontHtml)) { skipped.empty++; continue; }

    out.push({
      note_id: Number(note.id),
      ord: Number(card.ord),
      subdeck: subdeck || null,
      front_html: frontHtml,
      back_html: backHtml,
      tags,
      position: out.length,
    });
  }
  return { cards: out, skipped, rootName: root.join('::') || deckNames[0] || 'Anki deck' };
}

/** The deck path every card shares, e.g. ['AnKing', 'Step 2'] . */
function commonRoot(names) {
  const split = names.filter(n => n && n !== 'Default').map(n => n.split('::'));
  if (!split.length) return [];
  const root = [];
  for (let i = 0; ; i++) {
    const seg = split[0][i];
    if (seg == null || !split.every(p => p[i] === seg)) break;
    root.push(seg);
  }
  // Keep at least the top level as the deck's own name, and never swallow
  // the whole path of a single-deck package (its cards then have no subdeck).
  return root;
}

/** All media referenced by the notes that will become cards. */
function mediaInUse(pkg) {
  const out = new Set();
  for (const n of pkg.notes) for (const name of referencedMedia(n.flds)) out.add(name);
  // Static template images (logos in a note type) are referenced too.
  for (const nt of pkg.notetypes.values()) {
    for (const t of nt.templates) for (const name of referencedMedia(t.q + t.a)) out.add(name);
  }
  return [...out].filter(n => pkg.media.has(n));
}

module.exports = {
  readApkg, buildCards, mediaInUse, renderTemplate, renderCloze, clozeNumbers,
  referencedMedia, relinkMedia, scrub, commonRoot, pbFields,
};
