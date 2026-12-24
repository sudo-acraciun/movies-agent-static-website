import { parseCsv, type Row, type Table } from './csv.ts';
import { FileProblem } from './problem.ts';
import { readZip } from './zip.ts';

// A person's film history, read from their export in the browser. The rules
// follow the app's own importer (backend repo, internal/dataimport): one row
// per film, matched across Letterboxd's files by name and year.
export interface Film {
  title: string;
  year: number | null;
  /** 1 to 10, as IMDb writes it; Letterboxd's half stars are doubled. */
  rating: number | null;
  /** The latest day it was seen or rated, as YYYY-MM-DD; '' when unknown. */
  day: string;
  /** The digits of the IMDb id. IMDb exports only, like the two below. */
  imdb?: number;
  genres?: string[];
  directors?: string[];
}

export interface History {
  source: 'letterboxd' | 'imdb';
  films: Film[];
}

export interface NamedFile {
  name: string;
  bytes: () => Promise<ArrayBuffer>;
}

const NOT_AN_EXPORT =
  "That doesn't look like a Letterboxd or IMDb export. Choose Letterboxd's .zip, or the ratings .csv from IMDb.";
const NO_FILMS = 'There are no films in that file yet.';
const IMDB_LIST =
  "That is an IMDb list or Watchlist, not your ratings. Open Your Ratings on IMDb and export the .csv from there.";
const WATCHLIST =
  'That is your watchlist, so nothing in it has been seen yet. Choose the whole .zip, or ratings.csv.';
const TWO_SOURCES = 'Choose one export at a time: Letterboxd or IMDb.';

const LETTERBOXD_FILES = ['ratings.csv', 'watched.csv', 'diary.csv'];

export async function readHistory(files: NamedFile[]): Promise<History> {
  const tables: { name: string; table: Table }[] = [];
  for (const file of files) {
    const bytes = await file.bytes();
    if (isZip(bytes)) {
      const entries = await readZip(bytes, (name) => LETTERBOXD_FILES.includes(entryKey(name)));
      if (entries.size === 0) throw new FileProblem(NOT_AN_EXPORT);
      for (const [name, content] of entries) tables.push({ name: entryKey(name), table: parseCsv(decode(content)) });
    } else {
      tables.push({ name: file.name.toLowerCase(), table: parseCsv(decode(new Uint8Array(bytes))) });
    }
  }

  const imdb = tables.filter(({ table }) => table.header.includes('Const'));
  const letterboxd = tables.filter(({ table }) => table.header.includes('Letterboxd URI'));
  if (imdb.length > 0 && letterboxd.length > 0) throw new FileProblem(TWO_SOURCES);
  if (imdb.length === 0 && letterboxd.length === 0) throw new FileProblem(NOT_AN_EXPORT);

  const films = imdb.length > 0 ? fromImdb(imdb.map(({ table }) => table)) : fromLetterboxd(letterboxd);
  if (films.length === 0) throw new FileProblem(NO_FILMS);
  return { source: imdb.length > 0 ? 'imdb' : 'letterboxd', films };
}

function isZip(bytes: ArrayBuffer): boolean {
  return bytes.byteLength > 4 && new DataView(bytes).getUint32(0, true) === 0x04034b50;
}

// IMDb has written its files as Windows-1252 as well as UTF-8.
function decode(bytes: Uint8Array): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1252').decode(bytes);
  }
}

// The export may sit in a folder of its own inside the .zip. likes/, deleted/
// and orphaned/ hold files with the same names that are not the person's own
// history, and a Mac adds a __MACOSX folder: their names stay whole, so they
// match nothing.
const OTHER_FOLDERS = ['likes', 'deleted', 'orphaned', 'lists', '__macosx'];

function entryKey(name: string): string {
  const parts = name.toLowerCase().replaceAll('\\', '/').split('/');
  if (parts.some((part) => OTHER_FOLDERS.includes(part))) return name;
  return parts.length <= 2 ? parts[parts.length - 1] : name;
}

function fromLetterboxd(files: { name: string; table: Table }[]): Film[] {
  // A watchlist has the columns of watched.csv; only its name tells them apart.
  const own = files.filter(({ name, table }) => table.header.includes('Rating') || !name.includes('watchlist'));
  if (own.length === 0) throw new FileProblem(WATCHLIST);

  const films = new Map<string, Film>();
  const isDiary = (table: Table) => table.header.includes('Watched Date');
  // ratings.csv holds each film's current rating, so it is read before the
  // diary, whose ratings only fill what is missing.
  const inOrder = [...own].sort((a, b) => Number(isDiary(a.table)) - Number(isDiary(b.table)));
  for (const { table } of inOrder) {
    // Within the diary the latest viewing speaks first.
    const rows = isDiary(table)
      ? [...table.rows].sort((a, b) => b['Watched Date'].localeCompare(a['Watched Date']))
      : table.rows;
    for (const row of rows) {
      const title = row['Name'];
      if (!title) continue;
      const year = wholeNumber(row['Year']);
      const key = `${title.toLowerCase()}|${year ?? ''}`;
      const film = films.get(key) ?? { title, year, rating: null, day: '' };
      film.rating ??= letterboxdRating(row['Rating']);
      film.day = latest(film.day, row['Watched Date'] || row['Date']);
      films.set(key, film);
    }
  }
  return [...films.values()];
}

// IMDb's Title Type, spelled "Movie" in newer files and "movie" in older ones.
const FILM_TYPES = ['movie', 'tvmovie', 'short', 'tvshort', 'video'];

function fromImdb(tables: Table[]): Film[] {
  const ratings = tables.filter(({ header }) => header.includes('Your Rating') && !header.includes('Position'));
  if (ratings.length === 0) throw new FileProblem(IMDB_LIST);
  const films = new Map<string, Film>();
  for (const row of ratings.flatMap(({ rows }) => rows)) {
    const type = (row['Title Type'] ?? '').toLowerCase().replace(/[\s-]/g, '');
    const id = /^tt(\d+)$/.exec(row['Const'] ?? '');
    if (id == null || !row['Title'] || (type !== '' && !FILM_TYPES.includes(type))) continue;
    films.set(id[1], {
      title: row['Title'],
      year: wholeNumber(row['Year']),
      rating: imdbRating(row),
      day: isoDay(row['Date Rated']),
      imdb: Number(id[1]),
      genres: names(row['Genres']),
      directors: names(row['Directors']),
    });
  }
  return [...films.values()];
}

function imdbRating(row: Row): number | null {
  const rating = Math.round(Number(row['Your Rating']));
  return rating >= 1 && rating <= 10 ? rating : null;
}

function letterboxdRating(value: string | undefined): number | null {
  const rating = Math.round(Number(value) * 2);
  return value && rating >= 1 && rating <= 10 ? rating : null;
}

function wholeNumber(value: string | undefined): number | null {
  return value && /^\d{4}$/.test(value) ? Number(value) : null;
}

function names(value: string | undefined): string[] {
  return (value ?? '').split(',').map((name) => name.trim()).filter(Boolean);
}

function isoDay(value: string | undefined): string {
  return /^\d{4}-\d{2}-\d{2}/.exec(value ?? '')?.[0] ?? '';
}

function latest(a: string, b: string | undefined): string {
  const day = isoDay(b);
  return day > a ? day : a;
}
