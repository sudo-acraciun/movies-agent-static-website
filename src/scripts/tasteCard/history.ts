import { parseCsv, type Table } from './csv.ts';
import { fromILikeMovies, isOwnName, isOwnTable } from './ilikemovies.ts';
import { fromImdb } from './imdb.ts';
import { fromLetterboxd, letterboxdName } from './letterboxd.ts';
import { FileProblem } from './problem.ts';
import { fromTrakt, traktFile, type TraktFile } from './trakt.ts';
import { fromTvTime, isTvTimeName, isTvTimeTable } from './tvtime.ts';
import { readZip } from './zip.ts';

// A person's film history, read from their export in the browser. The rules of
// each source follow the app's own importer (backend repo,
// internal/dataimport): one row per film.
export interface Film {
  title: string;
  /** The same film's name in another language or spelling. */
  alias?: string;
  year: number | null;
  /** 1 to 10; half stars out of five are doubled. */
  rating: number | null;
  /** The latest day it was seen or rated, as YYYY-MM-DD; '' when unknown. */
  day: string;
  /** The digits of the IMDb id, where the export has it. */
  imdb?: number;
  /** IMDb only, like the directors. */
  genres?: string[];
  directors?: string[];
}

export interface History {
  source: 'ilikemovies' | 'letterboxd' | 'imdb' | 'trakt' | 'tvtime';
  films: Film[];
}

export interface NamedFile {
  name: string;
  bytes: () => Promise<ArrayBuffer>;
}

const NOT_AN_EXPORT =
  "That doesn't look like an export this page can read. Choose the .zip from I Like Movies, Letterboxd, Trakt or TV Time, or the ratings .csv from IMDb.";
const NO_FILMS = 'There are no watched films in that export, and the card is about films.';
const TWO_SOURCES = 'Those files come from two different apps. Choose the export of one at a time.';

export async function readHistory(files: NamedFile[]): Promise<History> {
  const tables: { name: string; table: Table }[] = [];
  const trakt: TraktFile[] = [];
  const add = (name: string, content: Uint8Array) => {
    const list = traktFile(name);
    if (list) trakt.push({ ...list, text: decode(content) });
    else if (!/\.json$/i.test(name)) tables.push({ name: letterboxdName(name) ?? name, table: parseCsv(decode(content)) });
  };
  for (const file of files) {
    const bytes = await file.bytes();
    if (isZip(bytes)) {
      const entries = await readZip(
        bytes,
        (name) => isOwnName(name) || letterboxdName(name) != null || traktFile(name) != null || isTvTimeName(name),
      );
      for (const [name, content] of entries) add(name, content);
    } else {
      add(file.name.toLowerCase(), new Uint8Array(bytes));
    }
  }

  const imdb = tables.filter(({ table }) => table.header.includes('Const')).map(({ table }) => table);
  const letterboxd = tables.filter(({ table }) => table.header.includes('Letterboxd URI'));
  const tvTime = tables.map(({ table }) => table).filter(isTvTimeTable);
  const found: { source: History['source']; read: () => Film[] }[] = [];
  if (tables.some(({ table }) => isOwnTable(table))) {
    found.push({ source: 'ilikemovies', read: () => fromILikeMovies(tables.map(({ table }) => table)) });
  }
  if (letterboxd.length > 0) found.push({ source: 'letterboxd', read: () => fromLetterboxd(letterboxd) });
  if (imdb.length > 0) found.push({ source: 'imdb', read: () => fromImdb(imdb) });
  if (trakt.length > 0) found.push({ source: 'trakt', read: () => fromTrakt(trakt) });
  if (tvTime.length > 0) found.push({ source: 'tvtime', read: () => fromTvTime(tvTime) });
  if (found.length === 0) throw new FileProblem(NOT_AN_EXPORT);
  if (found.length > 1) throw new FileProblem(TWO_SOURCES);

  const [{ source, read }] = found;
  const films = read();
  if (films.length === 0) throw new FileProblem(NO_FILMS);
  return { source, films };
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
