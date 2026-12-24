import { averageOf, MOST, softSpotOf, type Taste } from './taste.ts';

// The app hands a person's own numbers over in the link's fragment, the part
// after "#": a browser never sends it to a server, so there is nothing to
// store and nothing to sign in to. The app writes it in
// src/utils/tasteCardLink.ts; change the two together.
//
// Base64url of a JSON object:
//   n  name on the card
//   t  how many titles they have watched
//   y  favorite decade, as its first year
//   g  genres, most watched first: [name, titles, poster, still]
//   d  directors, most watched first: [name, films, photo, [posters]]
//   r  how many got each rating, ten counts from half a star to five
//   f  favorites, best first: [title, rating from 1 to 10, poster]
//   p  posters, best loved first
// Posters, photos and stills are TMDB paths without "/" and ".jpg".
const PATH = /^[A-Za-z0-9]{10,40}$/;
const MAX_GENRES = 20;
const MAX_WORDS = 120;

/** Null for a fragment that is not the app's, or holds nothing to draw. */
export function readAppLink(fragment: string, usual: Record<string, number>): { name: string; taste: Taste } | null {
  let data: Record<string, unknown>;
  try {
    const packed = fragment.replace(/^#/, '').replaceAll('-', '+').replaceAll('_', '/');
    const bytes = Uint8Array.from(atob(packed), (letter) => letter.charCodeAt(0));
    data = Object(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }

  const genres = list(data.g, MAX_GENRES).flatMap((entry) => {
    const [name, count, poster, still] = list(entry, 4);
    return isWords(name) && isCount(count) ? { name, count, poster: path(poster), still: path(still) } : [];
  });
  if (genres.length === 0 || !isCount(data.t)) return null;
  const directors = list(data.d, MOST.directors).flatMap((entry) => {
    const [name, count, photo, posters] = list(entry, 4);
    return isWords(name) && isCount(count)
      ? { name, count, photo: path(photo), posters: list(posters, MOST.directorPosters).filter(isPath) }
      : [];
  });
  const counts = list(data.r, 10);
  const spread = Array.from({ length: 10 }, (_, i) => (isCount(counts[i]) ? counts[i] : 0));
  return {
    name: isWords(data.n) ? data.n : '',
    taste: {
      unit: 'title',
      seen: data.t,
      decade: isCount(data.y) && data.y >= 1870 && data.y < 2100 && data.y % 10 === 0 ? data.y : null,
      genres: genres.slice(0, MOST.genres),
      softSpot: softSpotOf(genres, usual),
      directors,
      outOf: 5,
      average: averageOf(spread, 5),
      spread,
      top: list(data.f, MOST.top).flatMap((entry) => {
        const [title, rating, poster] = list(entry, 3);
        return isWords(title) && isCount(rating) && rating <= 10 && isPath(poster) ? { title, rating, poster } : [];
      }),
      posters: list(data.p, MOST.posters).filter(isPath),
    },
  };
}

function list(value: unknown, most: number): unknown[] {
  return Array.isArray(value) ? value.slice(0, most) : [];
}

function isWords(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '' && value.length <= MAX_WORDS;
}

function isCount(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) > 0;
}

function isPath(value: unknown): value is string {
  return typeof value === 'string' && PATH.test(value);
}

function path(value: unknown): string {
  return isPath(value) ? value : '';
}
