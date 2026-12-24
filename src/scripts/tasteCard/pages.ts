import { alpha, circle, cover, mix, rounded, text, widthOf, wrap, type Paint } from './canvas.ts';
import { genreOrbit } from './orbit.ts';
import { faceUrl, genreUrl, pickUrl, posterUrl, type Pictures } from './pictures.ts';
import type { Taste } from './taste.ts';

// The cards, one per page of the app's yearly Reel that a film history can
// fill, with that page's own measures (app repo, src/components/yearReel).
export type PageKey = 'summary' | 'taste' | 'top' | 'genres' | 'directors' | 'ratings';

export interface Palette {
  ink: string;
  /** Headings, stars and the ring around whoever leads. */
  accent: string;
  /** The logo's light as a scale, low to high. */
  scale: [string, string, string];
}

export interface PageContext {
  ctx: Paint;
  taste: Taste;
  pictures: Pictures;
  palette: Palette;
  /** The grey of captions and labels. */
  quiet: string;
}

export interface Page {
  /** The heading in capitals; the taste page opens on its posters instead. */
  kicker: string | null;
  height: number;
  /** Draws the page from `top`, around the canvas's middle. */
  draw: (top: number) => void;
}

export const WIDTH = 360;
export const CONTENT = 296;
const MIDDLE = WIDTH / 2;
const LEFT = (WIDTH - CONTENT) / 2;
const WHITE = '#ffffff';
export const GREY = '#94a3b8';
const CARD = '#141822';

const HERO = { size: 56, line: 64, weight: 800 };
const BODY = { size: 18, line: 24, weight: 600 };
const CAPTION = { size: 16, line: 22, weight: 600 };
const SMALL = { size: 14, line: 18, weight: 400 };
const VALUE = { size: 28, line: 34, weight: 800 };
const GAP = 8;

/** The pages this taste can fill, in the order they are offered. */
export function pagesFor(taste: Taste): PageKey[] {
  const pages: [PageKey, boolean][] = [
    ['summary', true],
    ['taste', true],
    ['top', taste.top.length > 0],
    ['genres', taste.genres.length > 1],
    ['directors', taste.directors.length > 0],
    ['ratings', taste.average != null],
  ];
  return pages.filter(([, shown]) => shown).map(([key]) => key);
}

/** `wallRoom` is the height the taste page leaves for the posters above it. */
export function pageOf(key: PageKey, context: PageContext, wallRoom: number, wall: boolean): Page {
  switch (key) {
    case 'summary':
      return summary(context);
    case 'taste':
      return tasteLine(context, wallRoom, wall);
    case 'top':
      return top(context);
    case 'genres':
      return genres(context);
    case 'directors':
      return directors(context);
    case 'ratings':
      return ratings(context);
  }
}

// Best first: how wide each poster of the fan is, and how far its middle is
// from the first one's. The smaller ones reach under the larger.
const FAN = [
  { width: 84, at: 0 },
  { width: 64, at: -62 },
  { width: 64, at: 62 },
  { width: 50, at: -112 },
  { width: 50, at: 112 },
];
const FAN_EDGE = 2;
const CREDIT = { label: 108, gap: 12, row: 28 };

function summary({ ctx, taste, pictures, palette, quiet }: PageContext): Page {
  const posters = (taste.top.length > 0 ? taste.top.map(({ poster }) => poster) : taste.posters)
    .flatMap((path) => pictures.get(posterUrl(path)) ?? [])
    .slice(0, FAN.length);
  const fan = posters.length > 0 ? FAN[0].width * 1.5 + 2 * FAN_EDGE + 18 : 0;
  const numbers = [
    { value: grouped(taste.seen), label: plural(taste.seen, taste.unit) },
    ...(taste.average ? [{ value: `★ ${taste.average.rating.toFixed(1)}`, label: 'average' }] : []),
    ...(taste.decade != null ? [{ value: `${taste.decade}s`, label: 'favorite decade' }] : []),
  ];
  const credits = [
    { label: 'Top genre', value: taste.genres[0].name },
    ...(taste.softSpot ? [{ label: 'Soft spot', value: taste.softSpot }] : []),
    ...(taste.directors.length > 0 ? [{ label: 'Top director', value: taste.directors[0].name }] : []),
    ...(taste.top.length > 0 ? [{ label: 'Top pick', value: taste.top[0].title }] : []),
  ];
  return {
    kicker: 'IN SHORT',
    height: fan + VALUE.line + SMALL.line + 24 + credits.length * CREDIT.row - 6,
    draw(y) {
      // One missing its pair on the other side is moved to the middle.
      const shift = posters.length % 2 === 0 && posters.length > 0 ? -FAN[posters.length - 1].at / 2 : 0;
      const middle = y + (FAN[0].width * 1.5) / 2 + FAN_EDGE;
      [...posters.entries()].reverse().forEach(([i, picture]) => {
        const { width, at } = FAN[i];
        const x = MIDDLE + at + shift - width / 2;
        // The ink that keeps one poster apart from the one under it.
        ctx.fillStyle = palette.ink;
        rounded(ctx, x - FAN_EDGE, middle - width * 0.75 - FAN_EDGE, width + 2 * FAN_EDGE, width * 1.5 + 2 * FAN_EDGE, 8);
        ctx.fill();
        poster(ctx, picture, x, middle - width * 0.75, width, i === 0 ? palette.accent : null);
      });
      let at = y + fan;
      const cell = CONTENT / numbers.length;
      numbers.forEach(({ value, label }, i) => {
        const x = LEFT + cell * (i + 0.5);
        text(ctx, value, x, at, { ...VALUE, colour: WHITE, width: cell - 8 });
        text(ctx, label, x, at + VALUE.line, { ...SMALL, colour: quiet, width: cell - 4 });
      });
      at += VALUE.line + SMALL.line + 24;
      for (const { label, value } of credits) {
        text(ctx, label, LEFT + CREDIT.label, at, { ...SMALL, line: 22, colour: quiet, align: 'right' });
        text(ctx, value, LEFT + CREDIT.label + CREDIT.gap, at, {
          ...CAPTION,
          colour: WHITE,
          align: 'left',
          width: CONTENT - CREDIT.label - CREDIT.gap,
        });
        at += CREDIT.row;
      }
    },
  };
}

// The Reel's first page, with the top genre in the place of the year.
function tasteLine({ ctx, taste, pictures, palette, quiet }: PageContext, wallRoom: number, wall: boolean): Page {
  const [first, ...others] = taste.genres;
  const rest = others.slice(0, 2).map(({ name }) => name);
  const line = taste.softSpot ? `with a soft spot for ${taste.softSpot}` : rest.length > 0 ? `then ${rest.join(' and ')}` : null;
  return {
    kicker: null,
    height: wallRoom + 24 + 80 + 4 + HERO.line + CAPTION.line + (line ? 20 + 26 : 0),
    draw(y) {
      if (!wall) {
        const row = taste.posters.flatMap((path) => pictures.get(posterUrl(path)) ?? []).slice(0, 4);
        posterRow(ctx, row, y + (wallRoom - 96) / 2, 64);
      }
      let at = y + wallRoom;
      heading(ctx, 'MOSTLY', at, palette);
      at += 24;
      const words = Math.min(CONTENT, widthOf(ctx, first.name, 800, 72));
      const light = ctx.createLinearGradient(MIDDLE - words / 2, 0, MIDDLE + words / 2, 0);
      palette.scale.forEach((colour, i) => light.addColorStop(i / 2, colour));
      text(ctx, first.name, MIDDLE, at, { size: 72, line: 80, weight: 800, colour: light, width: CONTENT, smallest: 0.42 });
      at += 84;
      text(ctx, grouped(first.count), MIDDLE, at, { ...HERO, colour: WHITE });
      at += HERO.line;
      text(ctx, `of ${grouped(taste.seen)} ${plural(taste.seen, taste.unit)}`, MIDDLE, at, { ...CAPTION, colour: quiet });
      at += CAPTION.line + 20;
      if (line) text(ctx, line, MIDDLE, at, { size: 18, line: 26, weight: 600, colour: palette.accent, width: CONTENT });
    },
  };
}

function top({ ctx, taste, pictures, palette }: PageContext): Page {
  const [pick, ...rest] = taste.top;
  const wide = 132;
  return {
    kicker: rest.length > 0 ? `TOP ${taste.top.length}` : 'TOP PICK',
    height: wide * 1.5 + 10 + BODY.line + CAPTION.line + (rest.length > 0 ? 30 + 96 + 4 + SMALL.line : 0),
    draw(y) {
      const large = pictures.get(pickUrl(pick.poster)) ?? pictures.get(posterUrl(pick.poster));
      poster(ctx, large, MIDDLE - wide / 2, y, wide, palette.accent);
      let at = y + wide * 1.5 + 10;
      text(ctx, pick.title, MIDDLE, at, { ...BODY, colour: WHITE, width: CONTENT });
      at += BODY.line;
      text(ctx, stars(pick.rating, taste), MIDDLE, at, { ...CAPTION, weight: 700, colour: palette.accent });
      at += CAPTION.line + 30;
      const left = MIDDLE - (rest.length * 64 + (rest.length - 1) * GAP) / 2;
      rest.forEach((film, i) => {
        const x = left + i * (64 + GAP);
        poster(ctx, pictures.get(posterUrl(film.poster)), x, at, 64, null);
        text(ctx, stars(film.rating, taste), x + 32, at + 100, { ...SMALL, weight: 700, colour: palette.accent });
      });
    },
  };
}

// The shade over a genre's picture, from the edge in.
const LENS_SHADE: [number, number][] = [[0, 0.36], [0.1, 0.58], [0.25, 0.62], [0.9, 0.62], [1, 0.42]];

function genres({ ctx, taste, pictures, palette }: PageContext): Page {
  // The least radius that holds a name over its count.
  const needs = taste.genres.map(({ name }) => {
    const lines = wrap(ctx, name, 700, 14, 60, 2);
    return Math.max(...lines.map((line) => widthOf(ctx, line, 700, 14) / 2 - 2), ((lines.length + 1) * 18) / 1.6);
  });
  const orbit = genreOrbit(taste.genres.map(({ count }) => count), CONTENT, 310, needs);
  const decade = taste.decade != null ? `Favorite decade: ${taste.decade}s` : null;
  return {
    kicker: 'TOP GENRES',
    height: orbit.height + (decade ? 22 + BODY.line : 0),
    draw(y) {
      taste.genres.forEach((genre, i) => {
        const { x, y: at, r } = orbit.circles[i];
        const lead = i === 0;
        lens(ctx, pictures.get(genreUrl(genre)), LEFT + x, y + at, r);
        ctx.strokeStyle = alpha(palette.accent, lead ? 1 : 0.45);
        ctx.lineWidth = 1.5;
        circle(ctx, LEFT + x, y + at, r - 0.75);
        ctx.stroke();
        const name = lead ? BODY : SMALL;
        const count = lead ? VALUE : { ...SMALL, weight: 500 };
        const lines = wrap(ctx, genre.name, 700, name.size, 2 * r - 8, 2);
        let from = y + at - (lines.length * name.line + count.line) / 2;
        for (const line of lines) {
          text(ctx, line, LEFT + x, from, { ...name, weight: 700, colour: WHITE, width: 2 * r + 10, shadow: alpha(palette.ink, 0.95) });
          from += name.line;
        }
        text(ctx, grouped(genre.count), LEFT + x, from, { ...count, colour: WHITE, shadow: alpha(palette.ink, 0.95) });
      });
      if (decade) text(ctx, decade, MIDDLE, y + orbit.height + 22, { ...BODY, colour: WHITE });
    },
  };
}

function lens(ctx: Paint, picture: HTMLImageElement | undefined, x: number, y: number, r: number): void {
  ctx.save();
  circle(ctx, x, y, r);
  ctx.clip();
  ctx.fillStyle = CARD;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  if (picture) cover(ctx, picture, x - r, y - r, 2 * r, 2 * r);
  const shade = ctx.createLinearGradient(0, y - r, 0, y + r);
  for (const [at, strength] of LENS_SHADE) shade.addColorStop(at, alpha('#0a0d14', strength));
  ctx.fillStyle = shade;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}

const FACE = { lead: 86, other: 64, cell: 98 };

function directors({ ctx, taste, pictures, palette, quiet }: PageContext): Page {
  const people = taste.directors.map((person) => ({ ...person, lines: wrap(ctx, person.name, 700, 14, FACE.cell - 4, 2) }));
  const nameLines = Math.max(...people.map(({ lines }) => lines.length));
  const faces = FACE.lead + 8 + (nameLines + 1) * SMALL.line;
  const [lead] = people;
  const films = lead.posters.flatMap((path) => pictures.get(posterUrl(path)) ?? []);
  // Three stand with the first in the middle.
  const standing = people.length === 3 ? [people[1], people[0], people[2]] : people;
  return {
    kicker: people.length === 1 ? 'TOP DIRECTOR' : 'DIRECTORS',
    height: faces + (films.length > 0 ? 28 + CAPTION.line + 14 + 108 : 0),
    draw(y) {
      const left = MIDDLE - ((standing.length - 1) * FACE.cell) / 2;
      standing.forEach((person, i) => {
        const x = left + i * FACE.cell;
        const across = person === lead ? FACE.lead : FACE.other;
        face(ctx, person, pictures, x, y + FACE.lead - across / 2, across, person === lead ? palette.accent : null);
        let at = y + FACE.lead + 8 + (nameLines - person.lines.length) * SMALL.line;
        for (const line of person.lines) {
          text(ctx, line, x, at, { ...SMALL, weight: 700, colour: WHITE, width: FACE.cell - 4 });
          at += SMALL.line;
        }
        text(ctx, `${person.count} films`, x, at, { ...SMALL, colour: quiet });
      });
      if (films.length === 0) return;
      const at = y + faces + 28;
      text(ctx, `Most films: ${lead.name}`, MIDDLE, at, { ...CAPTION, colour: WHITE, width: CONTENT });
      posterRow(ctx, films, at + CAPTION.line + 14, 72);
    },
  };
}

// Where a face is cut out of a whole photo is TMDB's work (faceUrl).
function face(
  ctx: Paint,
  person: { name: string; photo: string },
  pictures: Pictures,
  x: number,
  y: number,
  across: number,
  ring: string | null,
): void {
  const radius = across / 2 - (ring ? 5 : 0);
  if (ring) {
    ctx.strokeStyle = ring;
    ctx.lineWidth = 2;
    circle(ctx, x, y, across / 2 - 1);
    ctx.stroke();
  }
  const photo = person.photo ? pictures.get(faceUrl(person.photo)) : undefined;
  ctx.save();
  circle(ctx, x, y, radius);
  ctx.clip();
  ctx.fillStyle = '#252d3d';
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  if (photo) cover(ctx, photo, x - radius, y - radius, 2 * radius, 2 * radius);
  ctx.restore();
  if (!photo) text(ctx, initials(person.name), x, y - radius, { size: across * 0.3, line: 2 * radius, weight: 700, colour: WHITE });
}

const BAR = { most: 140, stub: 3, width: 24, wholeWidth: 40, gap: 6 };

function ratings({ ctx, taste, palette, quiet }: PageContext): Page {
  const { rating, ratings: rated } = taste.average!;
  const most = Math.max(...taste.spread);
  // Whoever never gave half a star gets one bar per star, not a gap between each.
  const whole = taste.outOf === 5 && taste.spread.every((count, i) => i % 2 === 1 || count === 0);
  const bars = taste.spread
    .map((count, i) => ({ count, at: i / 9, label: taste.outOf === 10 ? String(i + 1) : i % 2 === 1 ? String((i + 1) / 2) : '' }))
    .filter(({ label }) => !whole || label !== '');
  const wide = whole ? BAR.wholeWidth : BAR.width;
  return {
    kicker: 'RATINGS',
    height: HERO.line + CAPTION.line + 12 + 28 + 24 + BAR.most + 6 + SMALL.line,
    draw(y) {
      text(ctx, grouped(rated), MIDDLE, y, { ...HERO, colour: WHITE });
      let at = y + HERO.line;
      text(ctx, `${plural(rated, taste.unit)} rated`, MIDDLE, at, { ...CAPTION, colour: quiet });
      at += CAPTION.line + 12;
      text(ctx, `★ ${rating.toFixed(1)} average`, MIDDLE, at, { size: 20, line: 28, weight: 700, colour: palette.accent });
      at += 28 + 24;
      const left = MIDDLE - (bars.length * (wide + BAR.gap) - BAR.gap) / 2;
      bars.forEach(({ count, at: share, label }, i) => {
        const x = left + i * (wide + BAR.gap);
        const height = count > 0 ? Math.max(BAR.stub, (BAR.most * count) / most) : BAR.stub;
        const colour = scaleColour(palette.scale, share);
        const fill = ctx.createLinearGradient(0, at + BAR.most - height, 0, at + BAR.most);
        fill.addColorStop(0, colour);
        fill.addColorStop(1, alpha(colour, 0.45));
        // A rating nobody got keeps a stub, so the chart has its full width.
        ctx.fillStyle = count > 0 ? fill : alpha(GREY, 0.24);
        ctx.beginPath();
        ctx.roundRect(x, at + BAR.most - height, wide, height, [Math.min(6, height), Math.min(6, height), 0, 0]);
        ctx.fill();
        text(ctx, label, x + wide / 2, at + BAR.most + 6, { ...SMALL, colour: quiet });
      });
    },
  };
}

export function heading(ctx: Paint, words: string, y: number, palette: Palette): void {
  text(ctx, words, MIDDLE, y, { size: 18, line: 24, weight: 700, colour: palette.accent, spacing: 1.5 });
}

function poster(
  ctx: Paint,
  picture: HTMLImageElement | undefined,
  x: number,
  y: number,
  width: number,
  ring: string | null,
): void {
  const height = width * 1.5;
  const radius = width >= 90 ? 8 : 6;
  ctx.save();
  rounded(ctx, x, y, width, height, radius);
  ctx.clip();
  ctx.fillStyle = CARD;
  ctx.fillRect(x, y, width, height);
  if (picture) cover(ctx, picture, x, y, width, height);
  ctx.restore();
  if (!ring) return;
  ctx.strokeStyle = ring;
  ctx.lineWidth = 1.5;
  rounded(ctx, x + 0.75, y + 0.75, width - 1.5, height - 1.5, radius - 0.75);
  ctx.stroke();
}

function posterRow(ctx: Paint, pictures: HTMLImageElement[], y: number, width: number): void {
  const left = MIDDLE - (pictures.length * width + (pictures.length - 1) * GAP) / 2;
  pictures.forEach((picture, i) => poster(ctx, picture, left + i * (width + GAP), y, width, null));
}

function scaleColour([low, middle, high]: Palette['scale'], at: number): string {
  return at < 0.5 ? mix(low, middle, at * 2) : mix(middle, high, at * 2 - 1);
}

function stars(rating: number, taste: Taste): string {
  return `★ ${taste.outOf === 10 ? rating : (rating / 2).toFixed(1)}`;
}

function grouped(count: number): string {
  return count.toLocaleString('en-US');
}

function plural(count: number, word: string): string {
  return count === 1 ? word : `${word}s`;
}

function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  const ends = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return ends.map((word) => Array.from(word)[0].toUpperCase()).join('');
}
