import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const keys = {
  14: 'CECEBCDCBCEDEEDEDCEDCEECDEAABACECFAEAEBABEAEAECABAFBAFACABACABEBACBBACECAECECEACEECCEBADCBDDEDEABECCDEEAEDDEAEDDCDAADACEAEBAACEDEADBDBFEACABDBAFEDEFBACABABBDBBFBBACADBCADEBBDDBAAEDCAECAADBCBDEABEADAEC',
  15: 'BCDBDBABDACDBEBEBFEEBCADEDDCAADACEAACEDBDCCBCEAAABCBEADEBCABAEAABCCACAEDDBCEABAAAEDAABDEFBCCEACEBABAEAADAACCAEHBDEFAAADCCCAEBAECABAABDDEBBCEAEBEBEDDBBEDECCAACACBABCABEDABCEDAADAGCCBBDFDAFCABDEDFCCCDCB',
};

for (const form of [14, 15]) {
  const blocks = json('../src/data/nbme/step2Form' + form + '.json');
  const all = blocks.flatMap(b => b.questions);

  test('Step 2 CK Form ' + form + ' preserves section order, keys and analysis topics', () => {
    assert.deepEqual(blocks.map(b => b.questions.length), Array(10).fill(20));
    assert.equal(new Set(all.map(q => q.stem)).size, 200);
    assert.equal(all.map(q => String.fromCharCode(q.answer + 65)).join(''), keys[form]);
    all.forEach((q, i) => {
      assert.equal(q.id, 'sec' + (1 + Math.floor(i / 50)) + '-q' + String(i % 50 + 1).padStart(2, '0'));
      assert.match(q.topic, /^.+ \/ Section [1-4], question \d+$/);
      assert.ok(q.takeaway && q.stem && q.options.length >= 4 && q.options.every(o => o.t.trim()));
      assert.equal(q.explain[0], 'Correct Answer: ' + keys[form][i] + '. ' + q.options[q.answer].t);
      if (form === 14) assert.ok(q.explain.length >= 3);
    });
    const text = questionText({name: 'NBME ' + form}, blocks);
    assert.equal(text.match(/^NBME \d+ · Block /gm).length, 200);
    assert.doesNotMatch(text, /Correct Answer:|Educational Objective:|Score Report|\/answers\//i);
  });

  test('Step 2 CK Form ' + form + ' links every scan to a unique WebP of the expected size', () => {
    for (const answer of (form === 15 ? [false, true] : [false])) {
      const size = answer ? 10 : 25;
      const folder = '../public/nbme-step2/form' + form + (answer ? '/answers/' : '/');
      const seen = new Set();
      for (let i = 0; i < all.length; i += size) {
        const bundle = json(folder + (i / size) + '.json');
        assert.equal(bundle.length, size);
        bundle.forEach((data, j) => {
          const scan = all[i + j].scan;
          const page = answer ? scan.explanation : scan;
          assert.deepEqual([page.step, page.form, page.n, !!page.answer], [2, form, i + j + 1, answer]);
          const bytes = Buffer.from(data, 'base64');
          assert.equal(bytes.toString('ascii', 8, 16), 'WEBPVP8 ');
          assert.equal(bytes.readUInt16LE(26), page.width);
          assert.equal(bytes.readUInt16LE(28), page.height);
          seen.add(data);
        });
      }
      assert.equal(seen.size, 200);
    }
  });
}
