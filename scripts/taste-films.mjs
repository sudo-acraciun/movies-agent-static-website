// Writes the film index of the taste card (/film-taste-card):
//   public/taste-card/films.json   the best-known films, most TMDB votes first
//   src/data/usualGenres.json      how often each genre occurs among the first
//                                  5,000 of them, for the card's "soft spot"
// The shape is FilmIndex in src/scripts/tasteCard/films.ts.
//
// Run with TMDB_READ_TOKEN or TMDB_API_KEY in the environment:
//   node scripts/taste-films.mjs [--films 12000] [--cache <folder>]
// Both files are committed, so this does not run in CI. It takes about ten
// minutes. Run it again at least twice a year: TMDB replaces posters, and new
// films are missing until then.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const option = (name, otherwise) => {
  const at = process.argv.indexOf(`--${name}`);
  return at < 0 ? otherwise : process.argv[at + 1];
};
const most = Number(option('films', '12000'));
const cache = option('cache', null);
const token = process.env.TMDB_READ_TOKEN;
const key = process.env.TMDB_API_KEY;
if (!token && !key) throw new Error('Set TMDB_READ_TOKEN or TMDB_API_KEY.');

// TMDB refuses more than about 40 requests a second from one address. Half of
// that, as the app's backend does.
const PER_SECOND = 20;
// TMDB answers no page above this one, so a longer list is read in stretches,
// each from the vote count the last one ended on.
const LAST_PAGE = 500;
const USUAL_FILMS = 5000;

let next = Date.now();
async function api(path, params = {}) {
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
  let at = 0;
  await Promise.all(Array.from({ length: atOnce }, async () => {
    while (at < list.length) await work(list[at++]);
  }));
}

async function knownFilms() {
  const films = new Map();
  for (let ceiling = null; ; ) {
    const params = { sort_by: 'vote_count.desc', include_adult: 'false' };
    if (ceiling != null) params['vote_count.lte'] = ceiling;
    const first = await api('/discover/movie', { ...params, page: 1 });
    // A page holds 20. Two more, for the films the last stretch already gave.
    const pages = Math.min(first.total_pages, LAST_PAGE, Math.ceil((most - films.size) / 20) + 2);
    const results = [...first.results];
    await eachOf(Array.from({ length: pages - 1 }, (_, i) => i + 2), 20, async (page) => {
      results.push(...(await api('/discover/movie', { ...params, page })).results);
    });
    for (const film of results) films.set(film.id, film.vote_count);
    if (films.size >= most || first.total_pages <= LAST_PAGE) break;
    ceiling = Math.min(...results.map((film) => film.vote_count));
  }
  return [...films].sort((a, b) => b[1] - a[1]).slice(0, most).map(([id]) => id);
}

async function details(id) {
  const file = cache && join(cache, `${id}.json`);
  if (file && existsSync(file)) return JSON.parse(await readFile(file, 'utf8'));
  const film = await api(`/movie/${id}`, { append_to_response: 'credits' });
  if (!film) return null;
  const kept = {
    title: film.title,
    year: Number(film.release_date?.slice(0, 4)) || 0,
    imdb: Number(/^tt(\d+)$/.exec(film.imdb_id ?? '')?.[1] ?? 0),
    poster: film.poster_path ?? '',
    genres: film.genres.map((genre) => genre.name),
    directors: film.credits.crew
      .filter((person) => person.job === 'Director')
      .map((person) => ({ id: person.id, name: person.name, photo: person.profile_path ?? '' })),
  };
  if (file) await writeFile(file, JSON.stringify(kept));
  return kept;
}

if (cache) await mkdir(cache, { recursive: true });
const ids = await knownFilms();
console.log(`${ids.length} films listed`);
const found = new Map();
let failed = 0;
await eachOf(ids, 40, async (id) => {
  try {
    const film = await details(id);
    if (film?.title && film.year) found.set(id, film);
  } catch (error) {
    failed++;
    console.log(String(error.message));
  }
  if (found.size % 2000 === 0) console.log(`${found.size} read`);
});
if (failed > 0) throw new Error(`${failed} films failed. Run again: the cache keeps the rest.`);

const films = ids.flatMap((id) => found.get(id) ?? []);
const bare = (path) => (/^\/[A-Za-z0-9]+\.jpg$/.test(path) ? path.slice(1, -4) : '');
const genres = [...new Set(films.flatMap((film) => film.genres))].sort();
const people = new Map();
for (const { id, name, photo } of films.flatMap((film) => film.directors)) {
  if (!people.has(id)) people.set(id, { at: people.size, entry: [name, bare(photo)] });
}
const index = {
  asOf: new Date().toISOString().slice(0, 10),
  genres,
  people: [...people.values()].map(({ entry }) => entry),
  titles: films.map((film) => film.title),
  years: films.map((film) => film.year),
  imdb: films.map((film) => film.imdb),
  posters: films.map((film) => bare(film.poster)),
  filmGenres: films.map((film) => film.genres.map((name) => genres.indexOf(name))),
  filmDirectors: films.map((film) => film.directors.map(({ id }) => people.get(id).at)),
};
const usual = Object.fromEntries(
  genres.map((name) => [name, films.slice(0, USUAL_FILMS).filter((film) => film.genres.includes(name)).length]),
);

await mkdir(join(root, 'public/taste-card'), { recursive: true });
await writeFile(join(root, 'public/taste-card/films.json'), JSON.stringify(index));
await writeFile(join(root, 'src/data/usualGenres.json'), `${JSON.stringify(usual, null, 2)}\n`);
console.log(`Wrote ${films.length} films, ${people.size} directors, ${genres.length} genres.`);
