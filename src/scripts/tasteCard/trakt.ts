import type { Film } from './history.ts';
import { FileProblem } from './problem.ts';
import { dayOf, latest, wholeRating } from './values.ts';

// Trakt's .zip: one JSON list per kind of record, split into <name>-<page>.json
// when it is long. A film is {title, year, ids: {trakt, tmdb, imdb}}.
//
//   watched-movies   {last_watched_at, movie}
//   watched-history  {watched_at, type: "movie" or "episode", movie}
//   ratings-movies   {rating from 1 to 10, movie}
const NAME = /^(watched-movies|watched-history|ratings-movies)(?:-(\d+))?\.json$/;
const DAMAGED = "That Trakt export can't be read. Download it again and try the new file.";

export interface TraktFile {
  page: number;
  text: string;
}

/** Which page a file of the films' history is, or null for any other file. */
export function traktFile(name: string): { page: number } | null {
  const base = name.toLowerCase().replaceAll('\\', '/').split('/').pop()!;
  const match = NAME.exec(base);
  return match && { page: Number(match[2] ?? 0) };
}

export function fromTrakt(files: TraktFile[]): Film[] {
  const films = new Map<string, Film>();
  // Of a film rated on two pages the later page counts: Trakt wrote it later.
  for (const { text } of [...files].sort((a, b) => a.page - b.page)) {
    for (const record of records(text)) {
      const movie = fields(record.movie);
      const ids = fields(movie.ids);
      const title = typeof movie.title === 'string' ? movie.title.trim() : '';
      if (!title) continue;
      const year = Number.isInteger(movie.year) ? (movie.year as number) : null;
      const key = String(ids.trakt ?? ids.imdb ?? `${title.toLowerCase()}|${year}`);
      const film = films.get(key) ?? { title, year, rating: null, day: '' };
      const imdb = /^tt(\d+)$/.exec(String(ids.imdb ?? ''));
      if (imdb) film.imdb = Number(imdb[1]);
      film.rating = wholeRating(record.rating) ?? film.rating;
      film.day = latest(film.day, dayOf(String(record.watched_at ?? record.last_watched_at ?? '')));
      films.set(key, film);
    }
  }
  return [...films.values()];
}

function records(text: string): Record<string, unknown>[] {
  let list: unknown;
  try {
    list = JSON.parse(text);
  } catch {
    throw new FileProblem(DAMAGED);
  }
  if (!Array.isArray(list)) throw new FileProblem(DAMAGED);
  return list.map(fields);
}

function fields(value: unknown): Record<string, unknown> {
  return Object(value);
}
