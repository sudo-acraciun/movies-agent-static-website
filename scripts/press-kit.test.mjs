// A journalist who downloads the kit gets the pictures the press page shows.
// Run with `node --test "scripts/*.test.mjs"`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { inflateRawSync } from 'node:zlib';
import { KIT, kitFiles } from './press-kit.mjs';

function unzip(zip) {
  const files = new Map();
  const end = zip.lastIndexOf('PK\x05\x06', undefined, 'latin1');
  let at = zip.readUInt32LE(end + 16);
  for (let left = zip.readUInt16LE(end + 10); left > 0; left--) {
    const nameLength = zip.readUInt16LE(at + 28);
    const local = zip.readUInt32LE(at + 42);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    files.set(
      zip.toString('utf8', at + 46, at + 46 + nameLength),
      inflateRawSync(zip.subarray(start, start + zip.readUInt32LE(at + 20))),
    );
    at += 46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  }
  return files;
}

test('the press kit holds the files the site has now', () => {
  const inKit = unzip(readFileSync(KIT));
  const wanted = kitFiles();
  assert.deepEqual([...inKit.keys()], wanted.map(([name]) => name));
  for (const [name, bytes] of wanted) {
    assert.ok(bytes.equals(inKit.get(name)), `${name} is out of date: run node scripts/press-kit.mjs`);
  }
});

test('every screenshot of the press page is in the kit', () => {
  const page = readFileSync(new URL('../src/pages/press.astro', import.meta.url), 'utf8');
  const shown = [...page.matchAll(/assets\/screenshots\/[\w-]+\.png/g)].map(([path]) => path);
  assert.ok(shown.length > 0);
  const inKit = kitFiles().map(([, bytes]) => bytes);
  for (const path of shown) {
    const bytes = readFileSync(new URL(`../src/${path}`, import.meta.url));
    assert.ok(inKit.some((file) => file.equals(bytes)), `${path} is not in the kit`);
  }
});
