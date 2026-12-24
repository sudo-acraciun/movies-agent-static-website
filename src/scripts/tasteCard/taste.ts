import type { KnownFilm } from './films.ts';
import type { Film, History } from './history.ts';

// What the card says about a person's films. A part with nothing behind it is
// empty, and the card leaves it out.
export interface Taste {
  /** What the genre counts count: the app's own history holds series too. */
  unit: 'film' | 'title';
  /** Most watched first. */
  genres: { name: string; count: number }[];
  /** The genre they watch far more of than most people would. */
  softSpot: string | null;
  directors: { name: string; count: number; photo: string }[];
  /** In the scale the person rated in: out of 10 on IMDb, else out of 5. */
  average: { rating: number; ratings: number } | null;
  /** TMDB poster paths without "/" and ".jpg", best loved first. */
  posters: string[];
}

// IMDb's names for genres TMDB names differently.
const GENRE_NAMES: Record<string, string> = {
  'Sci-Fi': 'Science Fiction',
  Musical: 'Music',
};
// IMDb genres with no TMDB twin. Left out, so that a film the index lacks is
// counted the way the others are.
const NOT_GENRES = ['Biography', 'Film-Noir', 'Sport', 'News', 'Short', 'Adult', 'Reality-TV', 'Talk-Show', 'Game-Show'];

// A director seen once is a name that sorts first, not a taste.
const MIN_FILMS = 2;
const MAX_DIRECTORS = 3;
const MAX_POSTERS = 30;

export function tasteOf(
  { source, films }: History,
  find: (film: Film) => KnownFilm | null,
  usual: Record<string, number>,
): Taste & { matched: number } {
  const genres = new Map<string, number>();
  const directors = new Map<string, { count: number; photo: string }>();
  const posters: string[] = [];
  // Films the index knows, or whose genres the export itself carries.
  let matched = 0;

  // Best rated first, then the most recent, so the wall opens on favourites.
  const loved = [...films].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || b.day.localeCompare(a.day));
  for (const film of loved) {
    const known = find(film);
    const filmGenres = known?.genres ?? ownGenres(film);
    if (filmGenres.length > 0) matched++;
    for (const name of filmGenres) genres.set(name, (genres.get(name) ?? 0) + 1);
    for (const { name, photo } of known?.directors ?? (film.directors ?? []).map((n) => ({ name: n, photo: '' }))) {
      const person = directors.get(name) ?? { count: 0, photo: '' };
      directors.set(name, { count: person.count + 1, photo: person.photo || photo });
    }
    if (known?.poster && posters.length < MAX_POSTERS && !posters.includes(known.poster)) posters.push(known.poster);
  }

  const rated = films.flatMap((film) => film.rating ?? []);
  const ranked = byCount([...genres].map(([name, count]) => ({ name, count })));
  const mean = rated.reduce((sum, rating) => sum + rating, 0) / rated.length;
  return {
    unit: 'film',
    matched,
    genres: ranked,
    softSpot: softSpotOf(ranked, usual),
    directors: byCount([...directors].map(([name, person]) => ({ name, ...person })))
      .filter(({ count }) => count >= MIN_FILMS)
      .slice(0, MAX_DIRECTORS),
    average: rated.length > 0 ? { rating: source === 'imdb' ? mean : mean / 2, ratings: rated.length } : null,
    posters,
  };
}

function ownGenres(film: Film): string[] {
  return (film.genres ?? []).filter((name) => !NOT_GENRES.includes(name)).map((name) => GENRE_NAMES[name] ?? name);
}

function byCount<T extends { name: string; count: number }>(list: T[]): T[] {
  return list.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

// Nearly everyone's top genre is Drama, because most films carry it. The soft
// spot is the genre whose share of a person's films is furthest above its share
// of the best-known films (`usual`, src/data/usualGenres.json).
const MIN_SOFT_FILMS = 5;
const MIN_TIMES_USUAL = 1.4;

export function softSpotOf(genres: { name: string; count: number }[], usual: Record<string, number>): string | null {
  const total = genres.reduce((sum, { count }) => sum + count, 0);
  const usualTotal = Object.values(usual).reduce((sum, count) => sum + count, 0);
  let best: { name: string; times: number } | null = null;
  // The first is already the card's headline.
  for (const { name, count } of genres.slice(1)) {
    if (count < MIN_SOFT_FILMS || !usual[name]) continue;
    const times = count / total / (usual[name] / usualTotal);
    if (times >= MIN_TIMES_USUAL && times > (best?.times ?? 0)) best = { name, times };
  }
  return best?.name ?? null;
}
