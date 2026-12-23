import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bankPreview, bankSignature } from '../../server/nbmeOverlap.mjs';
import { localReview, evidenceFor } from '../src/data/nbme/bankReview.mjs';
import { questPrompt } from '../src/data/nbme/quest.mjs';

const read = name => JSON.parse(readFileSync(new URL('../src/data/nbme/' + name + '.json', import.meta.url)));
const index = read('stepOneOverlap');

function checkEvidence(item, q) {
  assert.equal(item.id, q.id);
  for (const field of ['topics', 'extra']) {
    for (const name of item[field]) {
      const hit = evidenceFor(q, name, field);
      assert.ok(hit?.term, item.id + ' ' + field + ' ' + name);
      assert.equal(hit.location === 'Explanation', field === 'extra');
    }
  }
}

test('all local bank and form matches have traceable text on the indicated side', async () => {
  for (const mode of ['concise', 'ethics', 'rapid']) {
    for (const item of index[mode]) {
      const q = await localReview(mode, item.id);
      assert.ok(q.stem && q.options[q.answer]?.t && q.explain.every(line => typeof line === 'string'));
      checkEvidence(item, q);
    }
  }
  for (const [id, items] of Object.entries(index.forms)) {
    const suffix = id === '1' ? '' : id.startsWith('free') ? 'Free120' + (id.endsWith('new') ? 'New' : 'Old') : 'Form' + id;
    const questions = read('step1' + suffix).flatMap(b => b.practice || b.questions);
    items.forEach((item, i) => checkEvidence(item, questions[i]));
  }
});

test('Amboss review links an explanation-only term to its choice without exposing unrelated fields', () => {
  const source = { id: 'AQ-1', stem: 'Which diagnosis?', correct: 'B', stem_images: ['figure'],
    last: { rating: 'private' }, choices: [
      { letter: 'A', text: 'First', explanation: [{ type: 'why', text: 'Gout can cause joint pain.' }] },
      { letter: 'B', text: 'Asthma' },
    ] };
  const q = bankPreview(source);
  assert.equal(q.options[q.answer].t, 'Asthma');
  assert.deepEqual(q.images, ['figure']);
  assert.equal(q.last, undefined);
  assert.equal(evidenceFor(q, 'Gout', 'extra').location, 'Explanation');
  assert.equal(evidenceFor(q, 'Gout', 'topics'), null);
  assert.equal(evidenceFor(q, 'Asthma', 'topics').location, 'Keyed choice');
  checkEvidence(bankSignature(source), q);
});

test('original bank preview keeps images and source order, omitting moderator notes', () => {
  const source = { id: 'MW-1', question: 'Gout is associated with which finding?', correct: 'A',
    options: ['Crystals', 'Other'], option_images: ['picture'], why_others_wrong: 'Asthma affects the airways.',
    needs_update_note: 'private' };
  const q = bankPreview(source);
  assert.equal(q.answer, 0);
  assert.equal(q.options[0].image, 'picture');
  assert.equal(q.needs_update_note, undefined);
  assert.equal(evidenceFor(q, 'Gout', 'topics').location, 'Question');
  checkEvidence(bankSignature(source), q);
});

test('Step 1 tutoring asks for six sections and does not invent a student response', () => {
  const q = read('step1')[0].questions[0];
  const prompt = questPrompt({ name: 'NBME 1' }, { name: 'Block 1' }, q, 0, null, '', '');
  assert.equal(prompt.match(/^[1-6]\. /gm).length, 6);
  assert.match(prompt, /different vignette/);
  assert.match(prompt, /when each alternative would be correct/);
  assert.doesNotMatch(prompt, /My choice:|My reasoning:|undefined/);
});
