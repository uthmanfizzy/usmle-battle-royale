import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { uniqueQuestions, loadBlock } from '../src/hyd/pastStep1/unique.js';
import { bankRatings, studyPools, subjectOf } from '../src/hyd/pastStep1/study.js';
import systems from '../src/hyd/pastStep1/systems.json' with { type:'json' };

test('Step 1 subject totals, block IDs and rendered rating filters agree', async t => {
  const vite = await createServer({configFile:false,esbuild:{jsx:'automatic'},server:{middlewareMode:true,ws:false,watch:null}});
  t.after(()=>vite.close());
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  for (const p of PAPERS.filter(p=>p.step===1)) assert.equal(systems.codes[p.id]?.length,p.count,p.id);
  const bank = uniqueQuestions(PAPERS);
  const [one,two] = bank.filter(q=>subjectOf(q)==='Cardiology');
  const other = bank.find(q=>subjectOf(q)!=='Cardiology');
  const ratings = {[one.key]:'knowledge_gap',[two.key]:'lucky_guess',[other.key]:'knowledge_gap'};
  const results = {[one.key]:0,[two.key]:1};
  const {groups,pools} = studyPools(bank, results, ratings, 'Cardiology');
  assert.equal(groups.reduce((n,g)=>n+g.total,0),bank.length);
  assert.equal(groups.some(g=>g.name==='Other'),false);
  assert.equal(pools.all.length,pools.unrated.length+2);
  assert.deepEqual(pools.missed,[one]);
  assert.deepEqual(pools.knowledge_gap,[one]);
  const [question] = await loadBlock(pools.knowledge_gap);
  assert.equal(question.originalId,one.key);
  assert.deepEqual(question.o,(await one.paper.load())[one.index].o);
  const { default: Screen } = await vite.ssrLoadModule('/src/components/StepOneStudy.jsx');
  const html = renderToStaticMarkup(createElement(Screen,{bank,results,ratings,mine:{signedIn:true},system:'Cardiology',filter:'knowledge_gap',size:20}));
  assert.match(html,/Start 1 question →/);
  assert.match(html,/Cardiology · Knowledge Gap · 1 available/);
});

test('Step 2 CK Qbank groups every unique question under a subject', async t => {
  const vite = await createServer({configFile:false,esbuild:{jsx:'automatic'},server:{middlewareMode:true,ws:false,watch:null}});
  t.after(()=>vite.close());
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  for (const p of PAPERS.filter(p=>p.step===2)) assert.equal(systems.codes[p.id]?.length,p.count,p.id);
  const bank = uniqueQuestions(PAPERS, undefined, 2);
  assert.ok(bank.length && bank.every(r=>r.paper.step===2));
  const {groups} = studyPools(bank, {}, {}, '');
  assert.equal(groups.reduce((n,g)=>n+g.total,0),bank.length);
  assert.equal(groups.some(g=>g.name==='Other'),false);
  const { default: Screen } = await vite.ssrLoadModule('/src/components/StepOneStudy.jsx');
  const html = renderToStaticMarkup(createElement(Screen,{exam:'Step 2 CK',bank,results:{},ratings:{},mine:{signedIn:true},system:'',filter:'unseen',size:20}));
  assert.match(html,/Step 2 CK <span>QBank/);
  assert.match(html,new RegExp(bank.length.toLocaleString('en-GB')+' unique questions'));
});

test('ratings on duplicate papers fill gaps without replacing direct ratings',()=>{
  const aliases={copy:'original'};
  assert.equal(bankRatings({copy:'knowledge_gap'},aliases).original,'knowledge_gap');
  assert.equal(bankRatings({copy:'knowledge_gap',original:'fully_understood'},aliases).original,'fully_understood');
});
