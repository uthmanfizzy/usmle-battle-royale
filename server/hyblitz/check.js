'use strict';
// Sanity check for HY Blitz decks.   node server/hyblitz/check.js
// Every Medworld (mw_*) and MedRx (mrx_*) card must have a question line (server/hyblitz/asks)
// that ends with "?", and no question may be keyed to a card that is gone.
const { DECKS } = require('./index');
const asks = { ...require('./asks/pulmonology'), ...require('./asks/cardiology1'), ...require('./asks/cardiology2'), ...require('./asks/immunology') };
const problems = [];
const ids = new Set();
for (const [deck, d] of Object.entries(DECKS)) {
  if (!/^(mw|mrx)_/.test(deck)) continue;
  for (const r of d.rows) {
    ids.add(r.id);
    if (!r.ask) problems.push(`${deck} ${r.id}: no question`);
    else if (!/\?$/.test(r.ask)) problems.push(`${deck} ${r.id}: question must end with "?"`);
  }
  console.log(`${deck}: ${d.rows.length} cards, ${d.rows.filter(r => r.ask).length} with a question`);
}
for (const id of Object.keys(asks)) if (!ids.has(id)) problems.push(`${id}: question for an unknown card`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('ok');
