import type { Taste } from './taste.ts';

// The pictures the cards are drawn from, by their address.
export type Pictures = Map<string, HTMLImageElement>;

export const ICON = '/icon-180.png';
export const posterUrl = (path: string) => image('w342', path);
export const pickUrl = (path: string) => image('w500', path);
export const faceUrl = (path: string) => image('w235_and_h235_face', path);
export const stillUrl = (path: string) => image('w780', path);
export const genreUrl = (genre: Taste['genres'][number]) => (genre.still ? stillUrl(genre.still) : posterUrl(genre.poster));

function image(size: string, path: string): string {
  return `https://image.tmdb.org/t/p/${size}/${path}.jpg`;
}

const LOAD_LIMIT_MS = 12_000;

/** Every picture the cards can need, once. One that fails is left out. */
export async function loadPictures(taste: Taste, onEach: (done: number, all: number) => void): Promise<Pictures> {
  const urls = new Set([
    ICON,
    ...taste.top.slice(0, 1).map(({ poster }) => pickUrl(poster)),
    ...taste.top.map(({ poster }) => posterUrl(poster)),
    ...taste.genres.filter(({ still, poster }) => still || poster).map(genreUrl),
    ...taste.directors.filter(({ photo }) => photo).map(({ photo }) => faceUrl(photo)),
    ...(taste.directors[0]?.posters ?? []).map(posterUrl),
    ...taste.posters.map(posterUrl),
  ]);
  const pictures: Pictures = new Map();
  let done = 0;
  await Promise.all(
    [...urls].map(async (url) => {
      const picture = await loadPicture(url);
      if (picture) pictures.set(url, picture);
      onEach(++done, urls.size);
    }),
  );
  return pictures;
}

function loadPicture(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const picture = new Image();
    // Without this the canvas counts as tainted and gives no picture back.
    picture.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), LOAD_LIMIT_MS);
    const settle = (result: HTMLImageElement | null) => {
      clearTimeout(timer);
      resolve(result);
    };
    picture.onload = () => settle(picture);
    picture.onerror = () => settle(null);
    picture.src = url;
  });
}
