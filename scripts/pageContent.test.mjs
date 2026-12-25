// Tests of the comparison behind the IndexNow notice. Run with
// `node --test "scripts/*.test.mjs"`.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { distFile, inParallel, modifiedDate, ownContent } from './pageContent.mjs';

const page = ({ title = 'Horror films', nav = 'Guides', main = '<h1>Horror</h1><a href="/list">Lists</a>', css = 'a{}', data = '{"name":"Horror"}', cid = 'abc123' } = {}) =>
  `<!DOCTYPE html><html><head><title>${title}</title><meta name="description" content="Twenty films."><link rel="stylesheet" href="/_astro/x.${cid}.css"><script type="application/ld+json">${data}</script><style>${css}</style></head>` +
  `<body><header data-astro-cid-${cid}>${nav}</header><main id="main" data-astro-cid-${cid}>${main}<script>let a = 1;</script></main><footer>${nav}</footer></body></html>`;

test('a new navbar, footer or style is not a change of the page', () => {
  assert.equal(ownContent(page()), ownContent(page({ nav: 'Watch orders', css: 'a{color:red}', cid: 'zzz999' })));
});

test('a new title, text, link or structured data is a change', () => {
  const before = ownContent(page());
  assert.notEqual(before, ownContent(page({ title: 'Best horror films' })));
  assert.notEqual(before, ownContent(page({ main: '<h1>Horror</h1><a href="/themes">Lists</a>' })));
  assert.notEqual(before, ownContent(page({ data: '{"name":"Horror films"}' })));
});

test('a page without a main part counts as a whole', () => {
  assert.equal(ownContent('<p>Only this</p>'), '<p>Only this</p>');
});

test('the sitemap date is the one the page states, and none when it states none', () => {
  assert.equal(modifiedDate(page({ data: '{"datePublished":"2026-08-18","dateModified":"2026-12-16"}' })), '2026-12-16');
  assert.equal(modifiedDate(page({ data: '{"datePublished":"2026-08-18"}' })), undefined);
});

test('a page address leads to its built file', () => {
  assert.equal(distFile('https://ilikemovies.app'), 'dist/index.html');
  assert.equal(distFile('https://ilikemovies.app/best/movie-stats-apps'), 'dist/best/movie-stats-apps.html');
});

test('never more than the limit at once, results in order', async () => {
  let running = 0;
  let most = 0;
  const results = await inParallel([1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
    most = Math.max(most, ++running);
    await new Promise((resolve) => setTimeout(resolve, 8 - n));
    running--;
    return n * 2;
  });
  assert.deepEqual(results, [2, 4, 6, 8, 10, 12, 14]);
  assert.equal(most, 3);
});
