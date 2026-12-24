import type { Table } from './csv.ts';
import type { Film } from './history.ts';
import { FileProblem } from './problem.ts';
import { dayOf, wholeRating, yearOf } from './values.ts';

// IMDb's ratings .csv: one row per title, with its id, genres and directors.
const IMDB_LIST =
  'That is an IMDb list or Watchlist, not your ratings. Open Your Ratings on IMDb and export the .csv from there.';

// IMDb's Title Type, spelled "Movie" in newer files and "movie" in older ones.
const FILM_TYPES = ['movie', 'tvmovie', 'short', 'tvshort', 'video'];

export function fromImdb(tables: Table[]): Film[] {
  const ratings = tables.filter(({ header }) => header.includes('Your Rating') && !header.includes('Position'));
  if (ratings.length === 0) throw new FileProblem(IMDB_LIST);
  const films = new Map<string, Film>();
  for (const row of ratings.flatMap(({ rows }) => rows)) {
    const type = (row['Title Type'] ?? '').toLowerCase().replace(/[\s-]/g, '');
    const id = /^tt(\d+)$/.exec(row['Const'] ?? '');
    if (id == null || !row['Title'] || (type !== '' && !FILM_TYPES.includes(type))) continue;
    films.set(id[1], {
      title: row['Title'],
      year: yearOf(row['Year']),
      rating: wholeRating(row['Your Rating']),
      day: dayOf(row['Date Rated']),
      imdb: Number(id[1]),
      genres: names(row['Genres']),
      directors: names(row['Directors']),
    });
  }
  return [...films.values()];
}

function names(value: string | undefined): string[] {
  return (value ?? '').split(',').map((name) => name.trim()).filter(Boolean);
}
