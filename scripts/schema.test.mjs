// One record of who publishes the site: every page points to organizationNode
// and carries it, so a search engine finds the target on the page itself.
// Run with `node --test "scripts/*.test.mjs"`.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src', import.meta.url));
const pages = globSync('**/*.astro', { cwd: src }).map((file) => [file, readFileSync(`${src}/${file}`, 'utf8')]);
const without = (needs, has) => pages.filter(([, text]) => needs.test(text) && !has.test(text)).map(([file]) => file);

test('no page writes an organisation of its own', () => {
  assert.deepEqual(without(/'@type': 'Organization'/, /^(?!)/), []);
});

test('a page that points to the organisation or the app carries its record', () => {
  assert.ok(pages.some(([, text]) => /articleNode\(/.test(text)));
  assert.deepEqual(without(/articleNode\(|: organizationRef/, /^  organizationNode,$/m), []);
  assert.deepEqual(without(/aboutApp: true/, /^  appStubNode,$/m), []);
});
