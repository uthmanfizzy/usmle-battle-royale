// Run alongside step1Duplicates.mjs after adding papers. Only compact subject
// codes ship with the picker, so opening it doesn't load every question.
import { createServer } from 'vite';
import { writeFile } from 'node:fs/promises';
import { buildExamples } from '../src/hyd/pastStep1/examples.js';
import aliases from '../src/hyd/pastStep1/duplicates.json' with { type: 'json' };
const vite = await createServer({configFile:false,server:{middlewareMode:true,ws:false,watch:null}});
try {
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  const names = [], codes = {}, rows = {};
  for (const p of PAPERS) {
    const questions = await p.load();
    if (questions.length !== p.count) throw Error(p.id);
    questions.forEach((q, i) => { rows[p.id + '-' + i] = q; });
    if (p.step !== 1) continue;
    codes[p.id] = questions.map(q => {
      const name = q.s;
      if (!names.includes(name)) names.push(name);
      return String.fromCharCode(65 + names.indexOf(name));
    }).join('');
  }
  await writeFile('src/hyd/pastStep1/systems.json',JSON.stringify({names,codes},null,2)+'\n');
  await writeFile('src/hyd/pastStep1/examples.json', JSON.stringify(buildExamples(rows, aliases))+'\n');
} finally { await vite.close(); }
