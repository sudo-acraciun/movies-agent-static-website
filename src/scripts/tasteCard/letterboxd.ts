import type { Table } from './csv.ts';
import type { Film } from './history.ts';
import { FileProblem } from './problem.ts';
import { dayOf, latest, wholeRating, yearOf } from './values.ts';

// Letterboxd's .zip: watched.csv, ratings.csv and diary.csv, with a title and a
// year but no id, so its films are matched across the files by name and year.
const FILES = ['ratings.csv', 'watched.csv', 'diary.csv'];
const WATCHLIST =
  'That is your watchlist, so nothing in it has been seen yet. Choose the whole .zip, or ratings.csv.';

// likes/, deleted/ and orphaned/ hold files with the same names that are not
// the person's own history, and a Mac adds a __MACOSX folder.
const OTHER_FOLDERS = ['likes', 'deleted', 'orphaned', 'lists', '__macosx'];

/** The bare name of a history file, or null. The export may sit in one folder of its own. */
export function letterboxdName(name: string): string | null {
  const parts = name.toLowerCase().replaceAll('\\', '/').split('/');
  const base = parts[parts.length - 1];
  return parts.length <= 2 && !OTHER_FOLDERS.includes(parts[0]) && FILES.includes(base) ? base : null;
}

export function fromLetterboxd(files: { name: string; table: Table }[]): Film[] {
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
      const year = yearOf(row['Year']);
      const key = `${title.toLowerCase()}|${year ?? ''}`;
      const film = films.get(key) ?? { title, year, rating: null, day: '' };
      film.rating ??= wholeRating(Number(row['Rating']) * 2);
      film.day = latest(film.day, dayOf(row['Watched Date'] || row['Date']));
      films.set(key, film);
    }
  }
  return [...films.values()];
}
