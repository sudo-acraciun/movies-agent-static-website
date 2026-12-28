// Writes the data of the keep or cancel tool (/keep-or-cancel):
//   public/keep-or-cancel/titles.json   well-known films and series
//   public/keep-or-cancel/<cc>.json     per country, which subscription
//                                       services have each of them
// The shapes are TitleIndex and CountryIndex in src/scripts/keepOrCancel/data.ts.
//
// Run with TMDB_READ_TOKEN or TMDB_API_KEY in the environment:
//   node scripts/keep-or-cancel-data.mjs [--cache <file>]
// The files are committed, so this does not run in CI. It takes about three
// minutes. Streaming catalogs change every week, and the page says on which day
// they were read: run it again at least once a month. The streaming data is
// JustWatch's, through TMDB, and the page has to credit both.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COUNTRIES, NOT_COUNTED, serviceName } from '../src/data/keepOrCancel.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const at = process.argv.indexOf('--cache');
const cache = at < 0 ? null : process.argv[at + 1];
const token = process.env.TMDB_READ_TOKEN;
const key = process.env.TMDB_API_KEY;

// Half of what TMDB allows from one address, as the app's backend does.
const PER_SECOND = 20;
// A service with fewer of the titles than this is left out of a country.
const FEWEST_TITLES = 50;
const MOST_SERVICES = 12;

let next = Date.now();
async function api(path, params = {}) {
  if (!token && !key) throw new Error('Set TMDB_READ_TOKEN or TMDB_API_KEY.');
  const url = new URL(`https://api.themoviedb.org/3${path}`);
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, value);
  if (!token) url.searchParams.set('api_key', key);
  for (let attempt = 1; ; attempt++) {
    next = Math.max(next + 1000 / PER_SECOND, Date.now());
    await new Promise((resolve) => setTimeout(resolve, next - Date.now()));
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(20_000),
    }).catch(() => null);
    if (response?.ok) return response.json();
    if (response?.status === 404) return null;
    if (attempt === 6) throw new Error(`TMDB ${response?.status ?? 'did not answer'} for ${path}`);
    await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
  }
}

async function eachOf(list, atOnce, work) {
  let i = 0;
  await Promise.all(Array.from({ length: atOnce }, async () => {
    while (i < list.length) await work(list[i++]);
  }));
}

// The best-known titles of all time, and what people talk about now.
const RECENT = `${new Date().getFullYear() - 2}-01-01`;
// News, talk shows and soaps are not what anyone keeps a service list for.
const NOT_SERIES = '10763,10767,10766';
const LISTS = [
  ['movie', 60, { sort_by: 'vote_count.desc' }],
  ['movie', 25, { sort_by: 'popularity.desc', 'vote_count.gte': 150, 'primary_release_date.gte': RECENT }],
  ['tv', 40, { sort_by: 'vote_count.desc', without_genres: NOT_SERIES }],
  ['tv', 20, { sort_by: 'popularity.desc', 'vote_count.gte': 60, 'first_air_date.gte': RECENT, without_genres: NOT_SERIES }],
];

async function read() {
  const found = new Map();
  const pages = LISTS.flatMap(([kind, count, params]) =>
    Array.from({ length: count }, (_, i) => [kind, { ...params, include_adult: 'false', page: i + 1 }]));
  await eachOf(pages, 20, async ([kind, params]) => {
    for (const title of (await api(`/discover/${kind}`, params)).results ?? []) {
      found.set(`${kind}/${title.id}`, {
        kind,
        id: title.id,
        name: title.title ?? title.name,
        year: Number((title.release_date ?? title.first_air_date ?? '').slice(0, 4)) || 0,
        poster: title.poster_path ?? '',
        popularity: title.popularity,
      });
    }
  });
  const titles = [...found.values()].filter((title) => title.name && title.year && title.poster);
  console.log(`${titles.length} titles listed`);
  let done = 0;
  await eachOf(titles, 30, async (title) => {
    const answer = await api(`/${title.kind}/${title.id}/watch/providers`);
    title.on = Object.fromEntries(COUNTRIES.map(({ code }) => [
      code,
      (answer?.results?.[code]?.flatrate ?? []).map((service) => [service.provider_name.trim(), service.logo_path]),
    ]));
    if (++done % 500 === 0) console.log(`${done} read`);
  });
  return { asOf: new Date().toISOString().slice(0, 10), titles };
}

const raw = cache && existsSync(cache) ? JSON.parse(await readFile(cache, 'utf8')) : await read();
if (cache && !existsSync(cache)) await writeFile(cache, JSON.stringify(raw));

const bare = (path) => (/^\/[A-Za-z0-9]+\.jpg$/.test(path) ? path.slice(1, -4) : '');
const titles = raw.titles.filter((title) => bare(title.poster)).sort((a, b) => b.popularity - a.popularity);

// The posters the page opens with: new and well-known, films and series, in turn.
const recent = Number(raw.asOf.slice(0, 4)) - 2;
const kinds = [['movie', true], ['tv', true], ['movie', false], ['tv', false]].map(([kind, isNew]) =>
  titles.flatMap((title, i) => (title.kind === kind && title.year >= recent === isNew ? [i] : [])));
const wall = Array.from({ length: 100 }, (_, i) => kinds.flatMap((list) => list[i] ?? [])).flat();

const folder = join(root, 'public/keep-or-cancel');
await mkdir(folder, { recursive: true });
await writeFile(join(folder, 'titles.json'), JSON.stringify({
  asOf: raw.asOf,
  names: titles.map((title) => title.name),
  years: titles.map((title) => title.year),
  series: titles.map((title) => (title.kind === 'tv' ? 1 : 0)),
  posters: titles.map((title) => bare(title.poster)),
  wall,
}));

for (const { code, name } of COUNTRIES) {
  const count = new Map();
  const on = titles.map((title) => [...new Set(title.on[code].map(([service]) => serviceName(service)))].filter((service) => !NOT_COUNTED.has(service)));
  for (const service of on.flat()) count.set(service, (count.get(service) ?? 0) + 1);
  const services = [...count]
    .filter(([, titlesOnIt]) => titlesOnIt >= FEWEST_TITLES)
    .sort((a, b) => b[1] - a[1])
    .slice(0, MOST_SERVICES)
    .map(([service]) => service);
  await writeFile(join(folder, `${code.toLowerCase()}.json`), JSON.stringify({
    services,
    on: on.map((names) => names.map((service) => services.indexOf(service)).filter((i) => i >= 0)),
  }));
  console.log(name, services.map((service) => `${service} ${count.get(service)}`).join(', '));
}
