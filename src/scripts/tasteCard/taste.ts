import type { KnownFilm } from './films.ts';
import type { Film, History } from './history.ts';

// What the cards say about a person's films. A part with nothing behind it is
// empty, and a card without its part is not offered. Posters, photos and
// stills are TMDB paths without "/" and ".jpg", '' when there is none.
export interface Taste {
  /** What the counts count: the app's own history holds series too. */
  unit: 'film' | 'title';
  /** Everything in the history. */
  seen: number;
  decade: number | null;
  /** Most watched first, each with a picture from one of the person's own. */
  genres: { name: string; count: number; poster: string; still: string }[];
  /** The genre they watch far more of than most people would. */
  softSpot: string | null;
  directors: { name: string; count: number; photo: string; posters: string[] }[];
  /** The scale the person rated in: 10 on IMDb and Trakt, or 5 stars. */
  outOf: 5 | 10;
  /** In that scale. */
  average: { rating: number; ratings: number } | null;
  /** How many got each rating, from 1 to 10 (half a star to five). */
  spread: number[];
  /** Best rated first; `rating` runs from 1 to 10. */
  top: { title: string; rating: number; poster: string }[];
  /** Best loved first. */
  posters: string[];
}

// IMDb's names for genres TMDB names differently.
const GENRE_NAMES: Record<string, string> = {
  'Sci-Fi': 'Science Fiction',
  Musical: 'Music',
};
// IMDb genres with no TMDB twin, left out so that a film the index lacks is
// counted the way the others are, and TMDB's "TV Movie", which is no taste.
const NOT_GENRES = ['TV Movie', 'Biography', 'Film-Noir', 'Sport', 'News', 'Short', 'Adult', 'Reality-TV', 'Talk-Show', 'Game-Show'];

// A director seen once is a name that sorts first, not a taste.
const MIN_FILMS = 2;
export const MOST = { genres: 6, directors: 3, directorPosters: 3, top: 5, posters: 24 } as const;

export function tasteOf(
  { source, films }: History,
  find: (film: Film) => KnownFilm | null,
  usual: Record<string, number>,
): Taste & { matched: number } {
  // Best rated first, then the most recent, so every poster row opens on favorites.
  const loved = [...films]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || b.day.localeCompare(a.day))
    .map((film) => {
      const known = find(film);
      return {
        ...film,
        title: known?.title ?? film.title,
        genres: (known?.genres ?? film.genres ?? []).filter((name) => !NOT_GENRES.includes(name)).map((name) => GENRE_NAMES[name] ?? name),
        directors: known?.directors ?? (film.directors ?? []).map((name) => ({ name, photo: '' })),
        poster: known?.poster ?? '',
      };
    });
  const withPoster = loved.filter(({ poster }) => poster !== '');

  const genres = tally(loved.flatMap((film) => film.genres));
  const directors = tally(loved.flatMap((film) => film.directors.map(({ name }) => name)))
    .filter(({ count }) => count >= MIN_FILMS)
    .slice(0, MOST.directors)
    .map(({ name, count }) => {
      const theirs = loved.filter((film) => film.directors.some((person) => person.name === name));
      return {
        name,
        count,
        photo: theirs.flatMap((film) => film.directors).find((person) => person.name === name && person.photo)?.photo ?? '',
        posters: theirs.flatMap(({ poster }) => poster || []).slice(0, MOST.directorPosters),
      };
    });

  const spread = Array.from({ length: 10 }, (_, i) => films.filter(({ rating }) => rating === i + 1).length);
  const outOf = source === 'imdb' || source === 'trakt' ? 10 : 5;
  const decades = tally(films.flatMap(({ year }) => (year == null ? [] : String(year - (year % 10)))));

  return {
    unit: 'film',
    seen: films.length,
    // Films the index knows, or whose genres the export itself carries.
    matched: loved.filter((film) => film.genres.length > 0).length,
    decade: decades.length > 0 ? Number(decades[0].name) : null,
    genres: withPictures(genres.slice(0, MOST.genres), withPoster),
    softSpot: softSpotOf(genres, usual),
    directors,
    outOf,
    average: averageOf(spread, outOf),
    spread,
    top: withPoster
      .flatMap(({ title, rating, poster }) => (rating == null ? [] : { title, rating, poster }))
      .slice(0, MOST.top),
    posters: [...new Set(withPoster.map(({ poster }) => poster))].slice(0, MOST.posters),
  };
}

export function averageOf(spread: number[], outOf: 5 | 10): Taste['average'] {
  const ratings = spread.reduce((sum, count) => sum + count, 0);
  if (ratings === 0) return null;
  const mean = spread.reduce((sum, count, i) => sum + count * (i + 1), 0) / ratings;
  return { rating: outOf === 10 ? mean : mean / 2, ratings };
}

// Each genre shows the best loved film no genre before it shows.
function withPictures(genres: { name: string; count: number }[], films: { genres: string[]; poster: string }[]) {
  const used = new Set<string>();
  return genres.map((genre) => {
    const own = films.filter((film) => film.genres.includes(genre.name));
    const poster = (own.find((film) => !used.has(film.poster)) ?? own[0])?.poster ?? '';
    used.add(poster);
    return { ...genre, poster, still: '' };
  });
}

function tally(names: string[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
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
  // The first is already the headline.
  for (const { name, count } of genres.slice(1)) {
    if (count < MIN_SOFT_FILMS || !usual[name]) continue;
    const times = count / total / (usual[name] / usualTotal);
    if (times >= MIN_TIMES_USUAL && times > (best?.times ?? 0)) best = { name, times };
  }
  return best?.name ?? null;
}
