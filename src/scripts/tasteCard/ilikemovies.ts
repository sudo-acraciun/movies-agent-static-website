import type { Table } from './csv.ts';
import type { Film } from './history.ts';
import { dayOf, latest, wholeRating, yearOf } from './values.ts';

// The app's own data export, a .zip (backend repo, internal/dataexport).
// watched.csv holds every title once, with the rating it has now;
// watch_history.csv every watch, which gives the day of the last one.
export function isOwnName(name: string): boolean {
  const base = name.toLowerCase().replaceAll('\\', '/').split('/').pop()!;
  return base === 'watched.csv' || base === 'watch_history.csv';
}

// Letterboxd has a watched.csv too; only the columns tell them apart.
export function isOwnTable({ header }: Table): boolean {
  return header.includes('rated_date');
}

function isOwnHistory({ header }: Table): boolean {
  return header.includes('rewatch_date');
}

export function fromILikeMovies(tables: Table[]): Film[] {
  const films = new Map<string, Film>();
  const key = (row: Record<string, string>) => row['tmdb_id'] || `${row['title']}|${row['year']}`;
  const moviesOf = (wanted: (table: Table) => boolean) =>
    tables.filter(wanted).flatMap(({ rows }) => rows.filter((row) => row['media_type'] === 'movie' && row['title']));
  for (const row of moviesOf(isOwnTable)) {
    const film: Film = {
      title: row['title'],
      year: yearOf(row['year']),
      rating: wholeRating(row['rating_10']),
      day: dayOf(row['rated_date']),
    };
    const imdb = /^tt(\d+)$/.exec(row['imdb_id'] ?? '');
    if (imdb) film.imdb = Number(imdb[1]);
    films.set(key(row), film);
  }
  for (const row of moviesOf(isOwnHistory)) {
    const film = films.get(key(row));
    if (film) film.day = latest(film.day, latest(dayOf(row['logged_date']), dayOf(row['rewatch_date'])));
  }
  return [...films.values()];
}
