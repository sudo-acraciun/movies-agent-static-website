// llms.txt is what an AI engine reads about this site. A page it does not name
// is one it may never find, and a dead line sends it nowhere. Weekly themes
// stay a hand-picked few, so only their dead lines count.
// Run with `node --test "scripts/*.test.mjs"`.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\//.test(specifier) && !/\.\w+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});
const { WATCH_ORDERS } = await import('../src/data/watchOrders.ts');
const { LISTICLES } = await import('../src/data/listicles.ts');
const { CHECKLISTS } = await import('../src/data/checklists.ts');
const { ROUNDUPS } = await import('../src/data/roundups.ts');
const { COMPARISON_PATHS } = await import('../src/data/comparisons.ts');
const { DATA_PAGES, GUIDES, TASTE_CARD_PAGE } = await import('../src/data/guides.ts');
const { POSTS } = await import('../src/data/blog.ts');
const { WEEKLY_THEMES } = await import('../src/data/themes.ts');

const at = (folder) => (page) => `${folder}/${page.slug}`;
const MUST_NAME = [
  ...WATCH_ORDERS.map(at('')),
  ...LISTICLES.map(at('/list')),
  ...CHECKLISTS.map(at('/list')),
  ...ROUNDUPS.map(at('/best')),
  ...COMPARISON_PATHS,
  ...[...GUIDES, ...DATA_PAGES, TASTE_CARD_PAGE].map((page) => page.href),
  ...POSTS.map((post) => post.path),
];

const text = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
const named = [...text.matchAll(/https:\/\/ilikemovies\.app([\w/.-]*)/g)].map(([, path]) => path.replace(/[/.]+$/, ''));

test('llms.txt names every watch order, list, checklist, comparison, guide and post', () => {
  assert.deepEqual(MUST_NAME.filter((path) => !named.includes(path)), []);
});

test('llms.txt names no page that is gone', () => {
  const pages = fileURLToPath(new URL('../src/pages', import.meta.url));
  const files = globSync('**/*.astro', { cwd: pages }).map(
    (file) => `/${file.replaceAll('\\', '/').replace(/\.astro$/, '')}`.replace(/\/index$/, ''),
  );
  const real = new Set([...files, ...MUST_NAME, ...WEEKLY_THEMES.map(at('/themes'))]);
  assert.ok(named.length > 100);
  assert.deepEqual(named.filter((path) => !real.has(path)), []);
});
