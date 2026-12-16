# Divine Intervention bank

Step 2 CK Story Mode game at `/divine-intervention`. Content is written only from the
Divine Intervention Step 2 podcast notes; nothing is added from other sources. Where the notes
contain a slip, the card says so openly with a `!` "source check" line instead of silently fixing it.

Each `bank/*.js` file exports an array of cards:

```js
{ id: 'kebab-id', sub: 'Subsection', title: 'Title', ep: 29,
  s: [ ['present', "line with **bold**", "> nested line", {t: [[hdr...],[row...]]}, {f: ["step 1","step 2"]}],
       ['dx:Custom heading', ...] ],
  q: [ ["stem", ["correct", "wrong", "wrong", "wrong", "wrong"], "short why"] ] }
```

Section keys and colours: `present` blue, `risk` teal, `patho` purple, `dx` orange, `tx` green,
`comp` / `contra` red, `pearls` yellow. `key:Title` keeps the colour but renames the heading.

- `> text` nested bullet, `! text` source-check callout, `**bold**` key term
- `{t: rows}` table (first row is the header), `{f: steps}` flowchart
- Option 0 is the correct answer (shuffled at runtime); 5 unique options per question
- Question ids are `di_<folder>_<cardId>_<n>`: only append questions, never reorder

Folders live in `folders.js`. Run `node tools/divine-check.mjs` after any edit.
