import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// The standalone forest runs as a classic script inside a srcdoc document.
const source = readFileSync(new URL('../public/forest/menu.js', import.meta.url), 'utf8');
const start = source.indexOf('  function videoId');
const end = source.indexOf('  const trackName', start);
const id = 'aB3-4_67890';

test('YouTube links normalize to a single video, never an arbitrary URL', () => {
  const parse = runInNewContext(source.slice(start, end) + '\nvideoId', { URL });
  for (const link of [
    'youtu.be/' + id + '?t=90', 'https://music.youtube.com/watch?v=' + id,
    'https://www.youtube.com/watch?list=foo&v=' + id,
    'm.youtube.com/shorts/' + id, 'youtube.com/live/' + id, 'youtube.com/embed/' + id,
  ]) assert.equal(parse(link), id);
  for (const link of [
    'youtube.com.example.org/watch?v=' + id, 'youtube.com/playlist?list=' + id,
    'youtube.com/watch?v=bad', 'https://example.org@youtube.com/watch?v=' + id, '',
  ]) assert.equal(parse(link), null);
});

test('switching away while the player loads prevents stale video playback', async () => {
  const nodes = new Map();
  const context = {
    window: { YT: { Player: class { constructor() { assert.fail('Unexpected player'); } } } },
    $(name) {
      if (!nodes.has(name)) nodes.set(name, { replaceChildren() {} });
      return nodes.get(name);
    },
    audio: { pause() {}, removeAttribute() {}, load() {} },
    closeLibrary() {}, srcURL: null, transport() { assert.fail('Unexpected playback'); },
  };
  const { playVideo, stopMedia } = runInNewContext(source.slice(start, end) + '\n({playVideo, stopMedia})', context);
  const pending = playVideo(id);
  stopMedia();
  await pending;
  assert.equal(nodes.get('videoPanel').hidden, true);
});
