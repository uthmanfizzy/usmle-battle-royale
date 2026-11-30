'use strict';
// node --test server/anki
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const zlib = require('zlib');
const AdmZip = require('adm-zip');
const initSqlJs = require('sql.js');
const { readApkg, buildCards, mediaInUse, renderTemplate, scrub } = require('./parse');
const { schedule } = require('./schedule');

const PNG = Buffer.from('89504e470d0a1a0a0000000d4948445200000001000000010806000000', 'hex');

async function legacyCollection() {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.run('CREATE TABLE col (decks TEXT, models TEXT)');
  db.run('CREATE TABLE notes (id INTEGER, mid INTEGER, flds TEXT, tags TEXT)');
  db.run('CREATE TABLE cards (id INTEGER, nid INTEGER, did INTEGER, ord INTEGER, type INTEGER, due INTEGER)');
  const decks = { 1: { id: 1, name: 'Default' }, 10: { id: 10, name: 'Step 2::Cardio' }, 11: { id: 11, name: 'Step 2::Renal' } };
  const models = {
    100: { id: 100, name: 'Basic (and reversed)', type: 0,
      flds: [{ name: 'Front', ord: 0 }, { name: 'Back', ord: 1 }, { name: 'Extra', ord: 2 }],
      tmpls: [
        { name: 'Card 1', ord: 0, qfmt: '{{Front}}', afmt: '{{FrontSide}}<hr id=answer>{{Back}}{{#Extra}}<div class="x">{{Extra}}</div>{{/Extra}}' },
        { name: 'Card 2', ord: 1, qfmt: '{{Back}}', afmt: '{{FrontSide}}<hr id=answer>{{Front}}' },
      ] },
    200: { id: 200, name: 'Cloze', type: 1,
      flds: [{ name: 'Text', ord: 0 }, { name: 'Back Extra', ord: 1 }],
      tmpls: [{ name: 'Cloze', ord: 0, qfmt: '{{cloze:Text}}', afmt: '{{cloze:Text}}<br>{{Back Extra}}' }] },
  };
  db.run('INSERT INTO col VALUES (?, ?)', [JSON.stringify(decks), JSON.stringify(models)]);
  db.run('INSERT INTO notes VALUES (1, 100, ?, ?)', [['Most common cause of <b>MI</b>?', 'Atherosclerosis <img src="heart%201.png">', ''].join('\x1f'), ' cardio hy ']);
  db.run('INSERT INTO notes VALUES (2, 200, ?, ?)', [['{{c1::Furosemide}} acts on the {{c2::thick ascending limb::segment}}<script>alert(1)</script>', 'Loop diuretic [sound:say.mp3]'].join('\x1f'), '']);
  db.run('INSERT INTO cards VALUES (1, 1, 10, 0, 0, 1), (2, 1, 10, 1, 0, 2), (3, 2, 11, 0, 0, 3), (4, 2, 11, 1, 0, 4), (5, 2, 11, 2, 0, 5)');
  return Buffer.from(db.export());
}

function writeZip(entries) {
  const zip = new AdmZip();
  for (const [name, buf] of Object.entries(entries)) zip.addFile(name, buf);
  const p = path.join(os.tmpdir(), `anki-test-${process.pid}-${Math.random().toString(36).slice(2)}.apkg`);
  zip.writeZip(p);
  return p;
}

test('legacy package: cards, subdecks, cloze and media', async () => {
  const file = writeZip({
    'collection.anki21': await legacyCollection(),
    media: Buffer.from(JSON.stringify({ 0: 'heart 1.png', 1: 'say.mp3', 2: 'unused.png' })),
    0: PNG, 1: Buffer.from('ID3'), 2: PNG,
  });
  const pkg = await readApkg(file);
  assert.deepStrictEqual(mediaInUse(pkg).sort(), ['heart 1.png', 'say.mp3']);

  const { cards, skipped, rootName } = buildCards(pkg, { urlFor: (n) => `https://cdn/${encodeURIComponent(n)}` });
  assert.strictEqual(rootName, 'Step 2');
  // Basic+reversed = 2 cards; cloze has c1 and c2 only, so ord 2 is skipped.
  assert.strictEqual(cards.length, 4);
  assert.strictEqual(skipped.empty, 1);

  const [fwd, rev, c1, c2] = cards;
  assert.strictEqual(fwd.subdeck, 'Cardio');
  assert.match(fwd.front_html, /Most common cause/);
  assert.doesNotMatch(fwd.back_html, /Most common cause/, 'FrontSide is not repeated on the back');
  assert.doesNotMatch(fwd.back_html, /<hr/);
  assert.match(fwd.back_html, /src="https:\/\/cdn\/heart%201\.png"/);
  assert.doesNotMatch(fwd.back_html, /class="x"/, 'empty conditional section is dropped');
  assert.match(rev.front_html, /Atherosclerosis/);
  assert.deepStrictEqual(fwd.tags, ['cardio', 'hy']);

  assert.strictEqual(c1.subdeck, 'Renal');
  assert.match(c1.front_html, /<span class="cloze">\[…\]<\/span> acts on the thick ascending limb/);
  assert.match(c1.back_html, /<span class="cloze">Furosemide<\/span>/);
  assert.match(c1.back_html, /<audio class="anki-audio"[^>]+src="https:\/\/cdn\/say\.mp3"/);
  assert.doesNotMatch(c1.front_html, /script/);
  assert.match(c2.front_html, /\[segment\]/);
  fs.unlinkSync(file);
});

test('modern package (zstd + protobuf schema)', { skip: typeof zlib.zstdCompressSync !== 'function' }, async () => {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.run('CREATE TABLE col (id INTEGER)');
  db.run('CREATE TABLE decks (id INTEGER, name TEXT)');
  db.run('CREATE TABLE notetypes (id INTEGER, name TEXT, config BLOB)');
  db.run('CREATE TABLE fields (ntid INTEGER, ord INTEGER, name TEXT)');
  db.run('CREATE TABLE templates (ntid INTEGER, ord INTEGER, name TEXT, config BLOB)');
  db.run('CREATE TABLE notes (id INTEGER, mid INTEGER, flds TEXT, tags TEXT)');
  db.run('CREATE TABLE cards (id INTEGER, nid INTEGER, did INTEGER, ord INTEGER, type INTEGER, due INTEGER)');
  db.run("INSERT INTO decks VALUES (5, 'Mine\x1fNeuro')");
  db.run('INSERT INTO notetypes VALUES (7, ?, ?)', ['Basic', new Uint8Array([0x08, 0x00])]);
  db.run("INSERT INTO fields VALUES (7, 0, 'Front'), (7, 1, 'Back')");
  const str = (n, s) => { const b = Buffer.from(s); return Buffer.concat([Buffer.from([(n << 3) | 2, b.length]), b]); };
  db.run('INSERT INTO templates VALUES (7, 0, ?, ?)', ['Card 1', new Uint8Array(Buffer.concat([str(1, '{{Front}}'), str(2, '{{Back}}')]))]);
  db.run('INSERT INTO notes VALUES (9, 7, ?, ?)', [['Q <img src="a.png">', 'A'].join('\x1f'), '']);
  db.run('INSERT INTO cards VALUES (1, 9, 5, 0, 0, 0)');
  const entry = Buffer.concat([str(1, 'a.png')]);
  const mediaPb = Buffer.concat([Buffer.from([0x0a, entry.length]), entry]);
  const file = writeZip({
    'collection.anki21b': zlib.zstdCompressSync(Buffer.from(db.export())),
    media: zlib.zstdCompressSync(mediaPb),
    0: zlib.zstdCompressSync(PNG),
  });
  const pkg = await readApkg(file);
  assert.deepStrictEqual(mediaInUse(pkg), ['a.png']);
  assert.deepStrictEqual(pkg.media.get('a.png')(), PNG);
  const { cards } = buildCards(pkg, { urlFor: () => 'https://x/a.png' });
  assert.strictEqual(cards.length, 1);
  assert.strictEqual(cards[0].back_html, 'A');
  assert.match(cards[0].front_html, /src="https:\/\/x\/a\.png"/);
  fs.unlinkSync(file);
});

test('templates: nested sections, negative sections, filters', () => {
  const ctx = { cloze: 0, side: 'q', specials: { Tags: 't', FrontSide: '' } };
  const html = renderTemplate('{{#A}}a{{#B}}b{{/B}}{{^B}}!b{{/B}}{{/A}}|{{text:A}}|{{hint:B}}', { A: '<i>x</i>', B: '' }, ctx);
  assert.strictEqual(html, 'a!b|x|<details class="anki-hint"><summary>B</summary></details>');
});

test('scrub removes scripts, handlers and javascript urls', () => {
  const out = scrub('<a href="javascript:evil()" onclick="x()">k</a><style>body{}</style><iframe src=x></iframe>ok');
  assert.strictEqual(out, '<a href="#">k</a>ok');
});

test('schedule: missed cards come back soon, known cards grow', () => {
  const now = Date.UTC(2026, 0, 1);
  const gap = schedule(null, 'knowledge_gap', now);
  assert.ok(new Date(gap.due_at) - now <= 61 * 1000);
  const good = schedule(null, 'fully_understood', now);
  assert.strictEqual(good.interval_days >= 2.8 && good.interval_days <= 3.2, true);
  const later = schedule(good, 'long_term_memory', now);
  assert.ok(later.interval_days > good.interval_days * 2);
  const lapse = schedule(later, 'careless_miss', now);
  assert.strictEqual(lapse.lapses, 1);
  assert.ok(lapse.ease < later.ease);
  assert.throws(() => schedule(null, 'nope'));
});
