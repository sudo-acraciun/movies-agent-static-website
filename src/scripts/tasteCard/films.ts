import type { Film } from './history.ts';

// The film index: the best-known films by number of TMDB votes, most voted
// first, written by scripts/taste-films.mjs. Letterboxd's export names a film
// by title and year only, so genres, directors and posters come from here. The
// whole index is downloaded once a file is chosen: asking a server about each
// film would tell it what the person has seen.
//
// Column by column, because that packs smaller than one object per film.
export interface FilmIndex {
  genres: string[];
  /** Name, then the photo's TMDB path without "/" and ".jpg", or ''. */
  people: [string, string][];
  titles: string[];
  years: number[];
  /** Digits of the IMDb id, 0 when TMDB has none. */
  imdb: number[];
  /** Poster path without "/" and ".jpg", or ''. */
  posters: string[];
  /** Positions in `genres`. */
  filmGenres: number[][];
  /** Positions in `people`. */
  filmDirectors: number[][];
}

export interface KnownFilm {
  title: string;
  genres: string[];
  directors: { name: string; photo: string }[];
  poster: string;
}

// "WALL·E" and "Wall-E", "Amélie" and "Amelie" are one title.
export function titleKey(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('&', 'and')
    .replace(/[^\p{L}\p{N}]/gu, '');
}

export function filmFinder(index: FilmIndex): (film: Film) => KnownFilm | null {
  const byImdb = new Map<number, number>();
  const byTitle = new Map<string, number>();
  index.titles.forEach((title, i) => {
    if (index.imdb[i] > 0) byImdb.set(index.imdb[i], i);
    // Of two films with one title and year, the better known one is meant.
    const key = `${titleKey(title)}|${index.years[i]}`;
    if (!byTitle.has(key)) byTitle.set(key, i);
  });

  return (film) => {
    let i = film.imdb != null ? byImdb.get(film.imdb) : undefined;
    if (i == null && film.year != null) {
      const keys = [film.title, film.alias ?? ''].map(titleKey).filter(Boolean);
      // A film shown at a festival in December opens the year after.
      for (const year of [film.year, film.year - 1, film.year + 1]) {
        for (const key of keys) i ??= byTitle.get(`${key}|${year}`);
      }
    }
    if (i == null) return null;
    return {
      title: index.titles[i],
      genres: index.filmGenres[i].map((g) => index.genres[g]),
      directors: index.filmDirectors[i].map((p) => ({ name: index.people[p][0], photo: index.people[p][1] })),
      poster: index.posters[i],
    };
  };
}
