import { softSpotOf, type Taste } from './taste.ts';

// The app hands a person's own numbers over in the link's fragment, the part
// after "#": a browser never sends it to a server, so there is nothing to
// store and nothing to sign in to. The app writes it in
// src/utils/tasteCardLink.ts; change the two together.
//
// Base64url of a JSON object:
//   n  name on the card
//   g  genres, most watched first: [name, titles]
//   d  directors, most watched first: [name, films, photo]
//   a  [average out of 5, number of ratings]
//   p  posters, best loved first
// Photos and posters are TMDB paths without "/" and ".jpg".
const PATH = /^[A-Za-z0-9]{10,40}$/;
const MAX_GENRES = 20;
const MAX_DIRECTORS = 3;
const MAX_POSTERS = 30;
const MAX_NAME = 40;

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
    const [name, count] = list(entry, 2);
    return isWords(name) && isCount(count) ? { name, count } : [];
  });
  const directors = list(data.d, MAX_DIRECTORS).flatMap((entry) => {
    const [name, count, photo] = list(entry, 3);
    return isWords(name) && isCount(count) ? { name, count, photo: isPath(photo) ? photo : '' } : [];
  });
  const [rating, ratings] = list(data.a, 2);
  if (genres.length === 0) return null;
  return {
    name: isWords(data.n) ? data.n : '',
    taste: {
      unit: 'title',
      genres,
      softSpot: softSpotOf(genres, usual),
      directors,
      average: typeof rating === 'number' && rating > 0 && rating <= 5 && isCount(ratings) ? { rating, ratings } : null,
      posters: list(data.p, MAX_POSTERS).filter(isPath),
    },
  };
}

function list(value: unknown, most: number): unknown[] {
  return Array.isArray(value) ? value.slice(0, most) : [];
}

function isWords(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '' && value.length <= MAX_NAME;
}

function isCount(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) > 0;
}

function isPath(value: unknown): value is string {
  return typeof value === 'string' && PATH.test(value);
}
