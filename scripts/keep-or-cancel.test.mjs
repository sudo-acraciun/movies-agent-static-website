import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { COUNTRIES, serviceName } from '../src/data/keepOrCancel.ts';
import { adviceFor } from '../src/scripts/keepOrCancel/advice.ts';
import { headline, underHeadline } from '../src/scripts/keepOrCancel/words.ts';

const NETFLIX = 0, HBO = 1, HULU = 2, APPLE = 3;
const short = ({ services }) => Object.fromEntries(services.map(({ service, verdict }) => [service, verdict]));

test('a service whose titles are all on another one can go', () => {
  const on = [[NETFLIX], [NETFLIX, HULU], [NETFLIX, HULU], [HBO], [HBO]];
  const advice = adviceFor(on, [NETFLIX, HBO, HULU], 4);
  assert.deepEqual(short(advice), { [NETFLIX]: 'keep', [HBO]: 'keep', [HULU]: 'cancel' });
  assert.deepEqual(advice.services.map(({ service }) => service), [NETFLIX, HBO, HULU]);
  assert.deepEqual(advice.services[0].only, [0]);
  assert.equal(advice.covered.length, 5);
});

test('one title that nothing else has is worth a month, not a year', () => {
  const advice = adviceFor([[NETFLIX], [NETFLIX], [APPLE]], [NETFLIX, APPLE], 4);
  assert.deepEqual(short(advice), { [NETFLIX]: 'keep', [APPLE]: 'month' });
});

test('of two services with the same titles, only one stays', () => {
  const advice = adviceFor([[HBO, HULU], [HBO, HULU], [HBO, HULU]], [HBO, HULU], 4);
  assert.deepEqual(short(advice), { [HBO]: 'keep', [HULU]: 'cancel' });
  assert.deepEqual(advice.services[0].only, [], 'nothing is only there while both are paid for');
});

test('the smallest set wins over the service with the most titles', () => {
  // Netflix has four of the six, but the other two cover all six by themselves.
  const on = [[NETFLIX, HBO], [NETFLIX, HBO], [HBO], [NETFLIX, HULU], [NETFLIX, HULU], [HULU]];
  assert.deepEqual(short(adviceFor(on, [NETFLIX, HBO, HULU], 4)), { [HBO]: 'keep', [HULU]: 'keep', [NETFLIX]: 'cancel' });
});

test('what a missing service would add, and what is nowhere', () => {
  const advice = adviceFor([[NETFLIX], [APPLE], [APPLE, HBO], []], [NETFLIX], 4);
  assert.deepEqual(advice.adds, [{ service: APPLE, titles: [1, 2] }, { service: HBO, titles: [2] }]);
  assert.deepEqual(advice.nowhere, [3]);
});

test('with no service chosen it names the fewest to take', () => {
  const advice = adviceFor([[NETFLIX, HULU], [NETFLIX], [HBO], [HBO]], [], 4);
  assert.deepEqual(short(advice), { [NETFLIX]: 'keep', [HBO]: 'keep' });
  assert.deepEqual(advice.adds, []);
});

test('nothing picked is on any service that is paid for', () => {
  const advice = adviceFor([[APPLE], []], [NETFLIX], 4);
  assert.deepEqual(short(advice), { [NETFLIX]: 'cancel' });
  assert.deepEqual(advice.covered, []);
});

test('the answer in words', () => {
  const names = ['Netflix', 'HBO Max', 'Hulu', 'Apple TV'];
  const say = (on, mine) => {
    const advice = adviceFor(on, mine, 4);
    return [headline(advice, mine.length), underHeadline(advice, mine.length, on.length, (i) => names[i])];
  };
  assert.deepEqual(say([[NETFLIX], [NETFLIX, HULU], [APPLE], [HBO]], [NETFLIX, HULU, APPLE]), [
    'Keep 1 of 3.',
    'Your 3 services have 3 of the 4 titles you picked. Apple TV is worth one month. Cancel Hulu and you still have all 3.',
  ]);
  assert.deepEqual(say([[HBO], [HBO]], [HBO]), ['Keep it.', 'Your service has both titles you picked.']);
  assert.deepEqual(say([[HBO], [HBO]], [HULU, APPLE]), ['You can cancel both.', 'None of your services has a title you picked.']);
  assert.deepEqual(say([[NETFLIX], [HBO]], []), ['You need 2.', 'Netflix and HBO Max have both titles you picked.']);
});

test('ad tiers and channel resales are the service itself', () => {
  assert.equal(serviceName('Netflix Standard with Ads'), 'Netflix');
  assert.equal(serviceName('Amazon Prime Video with Ads'), 'Prime Video');
  assert.equal(serviceName('HBO Max  Amazon Channel'), 'HBO Max');
  assert.equal(serviceName('Peacock Premium Plus'), 'Peacock');
  assert.equal(serviceName('Paramount Plus Essential'), 'Paramount+');
  assert.equal(serviceName('Paramount Plus'), 'Paramount+');
  assert.equal(serviceName('Disney Plus'), 'Disney+');
});

test('every country has its file, in step with the titles', () => {
  const folder = 'public/keep-or-cancel';
  const read = (file) => JSON.parse(readFileSync(`${folder}/${file}`, 'utf8'));
  const { names, years, series, posters } = read('titles.json');
  for (const column of [years, series, posters]) assert.equal(column.length, names.length);
  const files = COUNTRIES.map(({ code }) => `${code.toLowerCase()}.json`);
  assert.deepEqual(readdirSync(folder).filter((file) => /^[a-z]{2}\.json$/.test(file)).sort(), files.sort());
  for (const file of files) {
    const { services, on } = read(file);
    assert.equal(on.length, names.length, file);
    assert.ok(services.length >= 3, file);
    assert.ok(on.flat().every((service) => service < services.length), file);
  }
});
