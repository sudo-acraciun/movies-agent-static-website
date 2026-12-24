// Tests of the navbar's data. Run with `node --test "scripts/*.test.mjs"`.
// nav.ts imports without file endings, as Astro does, so the test reads it
// through a resolver that adds them.
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';

registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\//.test(specifier) && !/\.\w+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});
const { SPOTLIGHT, SECTIONS, sectionOf, spotlightOn } = await import('../src/data/nav.ts');

test('the spotlight wears lights to January 6, is plain to January 31, then goes', () => {
  assert.equal(SPOTLIGHT.href, '/film-taste-card');
  assert.equal(spotlightOn('2026-12-25'), 'festive');
  assert.equal(spotlightOn('2027-01-06'), 'festive');
  assert.equal(spotlightOn('2027-01-07'), 'plain');
  assert.equal(spotlightOn('2027-01-31'), 'plain');
  assert.equal(spotlightOn('2027-02-01'), null);
});

test('every page is marked under its own section', () => {
  const under = (section, paths) => paths.forEach((p) => assert.equal(sectionOf(p), section, p));
  under(SECTIONS.watchOrders, ['/watch-orders', '/marvel-watch-order']);
  under(SECTIONS.lists, ['/list', '/list/best-dutch-films', '/themes', '/themes/film-noir', '/data/most-watched-movies-2026']);
  under(SECTIONS.apps, ['/best', '/best/movie-apps-for-couples', '/vs', '/vs/trakt', '/from-letterboxd', '/what-to-watch-together']);
  under(null, ['/', '/guides', '/film-taste-card', '/privacy', '/blog', '/listing']);
});
