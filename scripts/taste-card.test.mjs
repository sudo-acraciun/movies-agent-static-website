// Tests of the taste card's reading, matching and counting. Run with
// `node --test "scripts/*.test.mjs"` (Node 22.18 or newer reads the .ts files as they are).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deflateRawSync } from 'node:zlib';
import { readAppLink } from '../src/scripts/tasteCard/appLink.ts';
import { parseCsv } from '../src/scripts/tasteCard/csv.ts';
import { filmFinder, titleKey } from '../src/scripts/tasteCard/films.ts';
import { readHistory } from '../src/scripts/tasteCard/history.ts';
import { genreOrbit } from '../src/scripts/tasteCard/orbit.ts';
import { pagesFor } from '../src/scripts/tasteCard/pages.ts';
import { softSpotOf, tasteOf } from '../src/scripts/tasteCard/taste.ts';

const file = (name, content) => ({
  name,
  bytes: async () => new Uint8Array(typeof content === 'string' ? Buffer.from(content) : content).buffer,
});

function zip(entries, { flags = 0 } = {}) {
  const locals = [];
  const directory = [];
  let at = 0;
  for (const [name, content] of Object.entries(entries)) {
    const raw = Buffer.from(content);
    const packed = deflateRawSync(raw);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(Buffer.byteLength(name), 26);
    locals.push(local, Buffer.from(name), packed);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(flags, 8);
    entry.writeUInt16LE(8, 10);
    entry.writeUInt32LE(packed.length, 20);
    entry.writeUInt32LE(raw.length, 24);
    entry.writeUInt16LE(Buffer.byteLength(name), 28);
    entry.writeUInt32LE(at, 42);
    directory.push(entry, Buffer.from(name));
    at += 30 + Buffer.byteLength(name) + packed.length;
  }
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(entries).length, 10);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...locals, ...directory, end]);
}

const RATINGS = 'Date,Name,Year,Letterboxd URI,Rating\n';
const WATCHED = 'Date,Name,Year,Letterboxd URI\n';
const DIARY = 'Date,Name,Year,Letterboxd URI,Rating,Rewatch,Tags,Watched Date\n';
const IMDB = 'Const,Your Rating,Date Rated,Title,Title Type,Year,Genres,Directors\n';

test('a CSV keeps commas, quotes and line breaks inside quotes, and drops a byte order mark', () => {
  const { header, rows } = parseCsv('\ufeffName,Review\r\n"Hello, ""World""","one\ntwo"\r\nLast,x');
  assert.deepEqual(header, ['Name', 'Review']);
  assert.deepEqual(rows, [{ Name: 'Hello, "World"', Review: 'one\ntwo' }, { Name: 'Last', Review: 'x' }]);
});

test('a Letterboxd zip gives one film per name and year across its files', async () => {
  const history = await readHistory([
    file('letterboxd.zip', zip({
      'ratings.csv': `${RATINGS}2024-01-01,Alien,1979,u1,4.5\n`,
      'watched.csv': `${WATCHED}2024-01-01,Alien,1979,u1\n2024-02-01,"Me, Myself",2001,u2\n`,
      'diary.csv': `${DIARY}2025-01-02,ALIEN,1979,d1,3,Yes,,2025-01-01\n2023-01-02,Heat,1995,d2,2,,,2023-01-01\n2024-01-02,Heat,1995,d3,5,Yes,,2024-01-01\n`,
      'watchlist.csv': `${WATCHED}2024-01-01,Not Seen,2020,w\n`,
      'likes/ratings.csv': `${RATINGS}2024-01-01,Not Mine,2020,l,5\n`,
      '__MACOSX/ratings.csv': 'junk',
    })),
  ]);
  assert.equal(history.source, 'letterboxd');
  assert.deepEqual(history.films, [
    { title: 'Alien', year: 1979, rating: 9, day: '2025-01-01' },
    { title: 'Me, Myself', year: 2001, rating: null, day: '2024-02-01' },
    { title: 'Heat', year: 1995, rating: 10, day: '2024-01-01' },
  ]);
});

test('the export may sit in a folder inside the zip', async () => {
  const { films } = await readHistory([file('x.zip', zip({ 'letterboxd-sam/ratings.csv': `${RATINGS}2024-01-01,Heat,1995,u,5\n` }))]);
  assert.equal(films.length, 1);
});

test('loose Letterboxd files are read together', async () => {
  const { films } = await readHistory([
    file('watched.csv', `${WATCHED}2024-01-01,Heat,1995,u\n2024-01-01,Alien,1979,u\n`),
    file('ratings.csv', `${RATINGS}2024-01-01,Heat,1995,u,0.5\n`),
  ]);
  assert.deepEqual(films.map(({ title, rating }) => [title, rating]), [['Heat', 1], ['Alien', null]]);
});

test('an IMDb file keeps films and skips series, in UTF-8 or Windows-1252', async () => {
  const { source, films } = await readHistory([
    file('ratings.csv', Buffer.from(
      `${IMDB}tt0211915,9,2024-01-01,Am\xe9lie,Movie,2001,"Comedy, Romance",Jean-Pierre Jeunet\ntt0903747,10,2024-01-01,Breaking Bad,TV Series,2008,Drama,\n`,
      'latin1',
    )),
  ]);
  assert.equal(source, 'imdb');
  assert.deepEqual(films, [{
    title: 'Amélie', year: 2001, rating: 9, day: '2024-01-01', imdb: 211915,
    genres: ['Comedy', 'Romance'], directors: ['Jean-Pierre Jeunet'],
  }]);
});

test("the app's own export gives its films, not its series, and is no Letterboxd file", async () => {
  const watched = [
    'title,year,media_type,tmdb_id,imdb_id,rating,rating_10,rated_date,watched_year',
    'Heat,1995,movie,949,tt0113277,4.5,9,2026-05-06,2026',
    'Severance,2022,tv,95396,,5,10,2026-05-06,2026',
    "'-30-,1959,movie,82485,,,,,2025",
  ].join('\n');
  const history = [
    'title,year,media_type,tmdb_id,imdb_id,season,rating,rating_10,watched_year,logged_date,rewatch_date,note',
    'Heat,1995,movie,949,tt0113277,,2,4,2026,2026-05-06,2026-07-08,"long, and good"',
    "'-30-,1959,movie,82485,,,,,2025,2025-02-03,,",
  ].join('\n');
  const { source, films } = await readHistory([file('i-like-movies-data-2026-12-24-200000.zip', zip({
    'watched.csv': watched, 'watch_history.csv': history, 'watchlist.csv': 'title,year\nNot Seen,2020\n', 'profile.csv': 'field,value\nemail,not-read\n',
  }))]);
  assert.equal(source, 'ilikemovies');
  assert.deepEqual(films, [
    { title: 'Heat', year: 1995, rating: 9, day: '2026-07-08', imdb: 113277 },
    { title: "'-30-", year: 1959, rating: null, day: '2025-02-03' },
  ]);
  assert.equal((await readHistory([file('watched.csv', watched)])).films.length, 2, 'watched.csv alone');
});

test('a Trakt zip gives its films, by their latest watch and rating', async () => {
  const heat = { title: 'Heat', year: 1995, ids: { trakt: 1, tmdb: 949, imdb: 'tt0113277' } };
  const alien = { title: 'Alien', year: 1979, ids: { trakt: 2, imdb: 'tt0078748' } };
  const { source, films } = await readHistory([file('export.zip', zip({
    'trakt/watched-movies.json': JSON.stringify([{ last_watched_at: '2024-01-01T20:00:00.000Z', movie: heat }]),
    'trakt/watched-history-2.json': JSON.stringify([
      { watched_at: '2025-03-04T20:00:00.000Z', type: 'movie', movie: heat },
      { watched_at: '2025-03-05T20:00:00.000Z', type: 'episode', episode: { season: 1, number: 1 }, show: { title: 'Dark' } },
    ]),
    'trakt/ratings-movies-10.json': `\ufeff${JSON.stringify([{ rating: 9, movie: heat }])}`,
    'trakt/ratings-movies-2.json': JSON.stringify([{ rating: 6, movie: heat }, { rating: 11, movie: alien }, null, { rating: 5 }]),
    'trakt/lists-watchlist.json': JSON.stringify([{ type: 'movie', movie: { title: 'Not Seen', year: 2020, ids: {} } }]),
    'trakt/user-profile.json': 'not read',
  }))]);
  assert.equal(source, 'trakt');
  assert.deepEqual(films, [
    { title: 'Heat', year: 1995, rating: 9, day: '2025-03-04', imdb: 113277 },
    { title: 'Alien', year: 1979, rating: null, day: '', imdb: 78748 },
  ]);
});

test('a TV Time export gives the films seen or rated, with their votes as stars', async () => {
  const tracking = [
    'uuid,type,entity_type,alpha_range_key,movie_name,release_date,watch_date_range_key,created_at',
    'u1,follow,movie,follow-alpha-space-sweepers,승리호,2021-02-05,,2022-01-01 10:00:00',
    'u1,watch,movie,watch-alpha-space-sweepers,승리호,2021-02-05,watch-date-1649590015,2022-05-01 10:00:00',
    'u2,watch,movie,watch-alpha-the-thing,The Thing,0001-01-01,watch-date-1649590015000,2022-01-02 20:00:00',
    'u3,towatch,movie,towatch-alpha-heretic,Heretic,2024-11-01,,2024-01-01 10:00:00',
    'u4,follow,movie,follow-alpha-heat,Heat,1995-12-15,,2022-01-01 10:00:00',
    'u5,watch,episode,,,,,2022-01-01 10:00:00',
  ].join('\n');
  const votes = 'uuid,episode_id,vote_key\nu1,0,u1-7-29\nu4,,u4-7-3\nu2,55,u2-7-1\nu2,0,u2-7-999\n';
  const { source, films } = await readHistory([file('gdpr.zip', zip({
    'gdpr-data/tracking-prod-records.csv': tracking,
    'gdpr-data/tracking-prod-records-v2.csv': 'key,s_id,series_name\nwatch-episode-1,5,Dark\n',
    'gdpr-data/ratings-live-votes.csv': votes,
    'gdpr-data/user.csv': 'email\nnot-read',
  }))]);
  assert.equal(source, 'tvtime');
  assert.deepEqual(films, [
    { title: '승리호', alias: 'space sweepers', year: 2021, rating: 8, day: '2022-04-10' },
    { title: 'The Thing', alias: 'the thing', year: null, rating: null, day: '2022-01-02' },
    { title: 'Heat', alias: 'heat', year: 1995, rating: 10, day: '' },
  ]);
});

test('a file the card cannot use is refused with the reason', async () => {
  const refused = (files, reason) => assert.rejects(readHistory(files), { message: reason });
  await refused([file('a.csv', 'one,two\n1,2\n')], /doesn't look like/);
  await refused([file('a.csv', '')], /doesn't look like/);
  await refused([file('a.zip', zip({ 'notes.txt': 'hello' }))], /doesn't look like/);
  await refused([file('a.zip', Buffer.from('PK\x03\x04 cut short'))], /can't be read/);
  await refused([file('a.zip', zip({ 'ratings.csv': RATINGS }, { flags: 1 }))], /password/);
  await refused([file('watchlist.csv', `${WATCHED}2024-01-01,Heat,1995,u\n`)], /watchlist/);
  await refused([file('list.csv', 'Position,Const,Title,Your Rating\n1,tt1,Heat,\n')], /list or Watchlist/);
  await refused([file('ratings.csv', RATINGS)], /no watched films/);
  await refused([file('ratings-movies.json', '{"cut": ')], /Trakt export can't be read/);
  await refused([file('ratings-movies.json', '{}')], /Trakt export can't be read/);
  await refused([file('trakt.zip', zip({ 'watched-history.json': '[{"type":"episode","show":{"title":"Dark"}}]' }))], /no watched films/);
  await refused([file('tracking-prod-records-v2.csv', 'key,s_id,series_name\nwatch-episode-1,5,Dark\n')], /only series/);
  await refused([file('a.csv', `${RATINGS}2024-01-01,Heat,1995,u,5\n`), file('b.csv', `${IMDB}tt1,9,,Heat,Movie,1995,,\n`)], /two different apps/);
});

const INDEX = {
  genres: ['Crime', 'Drama', 'Horror', 'TV Movie'],
  people: [['Michael Mann', 'mannPhoto1'], ['Ridley Scott', '']],
  titles: ['Heat', 'Heat', 'Alien', 'WALL·E'],
  years: [1995, 1995, 1979, 2008],
  imdb: [113277, 5, 78748, 910970],
  posters: ['heat', 'other', 'alien', 'walle'],
  filmGenres: [[0, 1], [1], [2, 3], []],
  filmDirectors: [[0], [], [1], []],
};
const film = (title, year, more = {}) => ({ title, year, rating: null, day: '', ...more });

test('a film is found by IMDb id, else by title and year with a year to spare', () => {
  const find = filmFinder(INDEX);
  assert.equal(find(film('Anything', 1900, { imdb: 78748 })).poster, 'alien');
  assert.equal(find(film('heat', 1995)).poster, 'heat', 'the better known of two');
  assert.equal(find(film('Heat', 1996)).poster, 'heat');
  assert.equal(find(film('Heat', 1998)), null);
  assert.equal(find(film('Heat', null)), null);
  assert.equal(find(film('Wall-E', 2008)).poster, 'walle');
  assert.equal(find(film('異形', 1979, { alias: 'alien' })).title, 'Alien', 'by its other name');
  assert.equal(titleKey('Amélie & Me!'), 'amelieandme');
});

test('the taste counts genres and directors and puts the best rated posters first', () => {
  const films = [film('Heat', 1995, { rating: 6 }), film('Alien', 1979, { rating: 10 }), film('Lost', 2000)];
  const taste = tasteOf({ source: 'letterboxd', films }, filmFinder(INDEX), {});
  assert.equal(taste.matched, 2);
  assert.deepEqual(taste.posters, ['alien', 'heat']);
  assert.deepEqual(taste.average, { rating: 4, ratings: 2 });
  assert.deepEqual(taste.spread, [0, 0, 0, 0, 0, 1, 0, 0, 0, 1]);
  assert.deepEqual(taste.top.map(({ title }) => title), ['Alien', 'Heat'], 'only what they rated');
  assert.deepEqual(taste.genres.map(({ name }) => name), ['Crime', 'Drama', 'Horror'], 'no TV Movie');
  assert.equal(taste.seen, 3);
  assert.equal(taste.decade, 1970, 'the earlier of decades seen equally often');
  assert.deepEqual(taste.directors, [], 'one film is not a taste');
  assert.equal(tasteOf({ source: 'imdb', films }, filmFinder(INDEX), {}).average.rating, 8);
});

test('an IMDb film outside the index brings its own genres and directors', () => {
  const own = { genres: ['Sci-Fi', 'Biography'], directors: ['Someone'] };
  const films = [film('A', 2001, { imdb: 1, ...own }), film('B', 2002, { imdb: 2, ...own })];
  const taste = tasteOf({ source: 'imdb', films }, filmFinder(INDEX), {});
  assert.deepEqual(taste.genres, [{ name: 'Science Fiction', count: 2, poster: '', still: '' }]);
  assert.deepEqual(taste.directors, [{ name: 'Someone', count: 2, photo: '', posters: [] }]);
  assert.equal(taste.average, null);
});

test('each genre shows a film of its own while there are enough', () => {
  const index = { ...INDEX, filmGenres: [[0, 1], [1], [1, 2], [2]] };
  const films = [film('Heat', 1995, { rating: 10 }), film('Alien', 1979, { rating: 8 }), film('WALL·E', 2008, { rating: 9 })];
  const { genres } = tasteOf({ source: 'letterboxd', films }, filmFinder(index), {});
  assert.deepEqual(genres.map(({ name, poster }) => [name, poster]), [['Drama', 'heat'], ['Horror', 'walle'], ['Crime', 'heat']]);
});

test('the genre circles never touch and stay inside their room', () => {
  for (const counts of [[9], [9, 8], [310, 120, 90], [40, 39, 38, 37, 36, 35], [900, 3, 2, 1, 1, 1]]) {
    const { circles, height } = genreOrbit(counts, 296, 310, counts.map(() => 30));
    assert.ok(height <= 310.01);
    circles.forEach((a, i) => {
      assert.ok(a.x - a.r >= -0.01 && a.x + a.r <= 296.01 && a.y - a.r >= -0.01 && a.y + a.r <= height + 0.01);
      for (const b of circles.slice(i + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > a.r + b.r);
    });
  }
});

test('a page with nothing behind it is not offered', () => {
  const only = (more) => pagesFor({ genres: [{}], directors: [], top: [], average: null, ...more });
  assert.deepEqual(only({}), ['summary', 'taste']);
  assert.deepEqual(only({ genres: [{}, {}], directors: [{}], top: [{}], average: {} }), ['summary', 'taste', 'top', 'genres', 'directors', 'ratings']);
});

test('the soft spot is the genre furthest above its usual share, never the top one', () => {
  const usual = { Drama: 50, Comedy: 30, Horror: 10, Western: 10 };
  const of = (...counts) => softSpotOf(['Drama', 'Comedy', 'Horror', 'Western'].map((name, i) => ({ name, count: counts[i] })), usual);
  assert.equal(of(50, 20, 25, 5), 'Horror');
  assert.equal(of(50, 30, 10, 10), null);
  assert.equal(of(10, 2, 4, 1), null, 'too few films');
  assert.equal(softSpotOf([], usual), null);
});

const pack = (data) => `#${Buffer.from(JSON.stringify(data)).toString('base64url')}`;

test("the app's link is read back, and anything malformed in it is dropped", () => {
  const poster = 'bSqt9rhDZx1Q7UZ86dBPKdNomp2';
  const { name, taste } = readAppLink(pack({
    n: 'Zoë', t: 60, y: 1990, g: [['Drama', 12, poster, '../evil'], ['Horror', 'x'], 'no'],
    d: [['Agnès Varda', 3, poster, [poster, 'no/path']], ['Bad', 2, '../evil']],
    r: [0, 0, 0, 0, 0, 1, 'x', 0, 0, 1], f: [['Heat', 10, poster], ['Alien', 11, poster], ['Jaws', 9, '']],
    p: [poster, 'https://elsewhere.example/x', 7],
  }), {});
  assert.equal(name, 'Zoë');
  assert.deepEqual(taste, {
    unit: 'title', seen: 60, decade: 1990, genres: [{ name: 'Drama', count: 12, poster, still: '' }], softSpot: null,
    directors: [{ name: 'Agnès Varda', count: 3, photo: poster, posters: [poster] }, { name: 'Bad', count: 2, photo: '', posters: [] }],
    outOf: 5, average: { rating: 4, ratings: 2 }, spread: [0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    top: [{ title: 'Heat', rating: 10, poster }], posters: [poster],
  });
  const g = [['Drama', 12]];
  assert.equal(readAppLink(pack({ t: 9, y: 1995, g }), {}).taste.decade, null);
  for (const bad of ['#what-is-this', '#', pack(null), pack({}), pack([1]), pack({ t: 9, g: [] }), pack({ g })]) assert.equal(readAppLink(bad, {}), null);
});
