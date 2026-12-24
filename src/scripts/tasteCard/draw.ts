import type { Taste } from './taste.ts';

// Draws the card. The look is the app's own film taste picture (app repo,
// src/components/share/StatsShareCard.tsx): a wall of posters, the top genre as
// the headline on a panel, the directors as faces, the average, the domain at
// the foot. Every measure is in design units on a canvas 360 wide.
export type Size = 'story' | 'feed';
export type Background = 'posters' | 'plain';
export type Colour = 'gold' | 'crimson' | 'green' | 'violet';

export interface Look {
  size: Size;
  background: Background;
  colour: Colour;
  name: string;
}

export const PIXELS: Record<Size, { width: number; height: number }> = {
  story: { width: 1080, height: 1920 },
  feed: { width: 1080, height: 1350 },
};

const WIDTH = 360;
const SCALE = PIXELS.story.width / WIDTH;
const FONT = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const WHITE = '#ffffff';
const GREY = '#a3b1c6';

// `ink` is the ground, `accent` the small marks, `lights` the two glows of a
// plain card. Gold is the app's own look.
const COLOURS: Record<Colour, { ink: string; accent: string; lights: [string, string] }> = {
  gold: { ink: '#0a0d14', accent: '#f5c518', lights: ['#e8833a', '#c8372d'] },
  crimson: { ink: '#1d070a', accent: '#ff9d8a', lights: ['#ff5a4a', '#8f1420'] },
  green: { ink: '#04140f', accent: '#6fe3b0', lights: ['#1fae78', '#0b6b5c'] },
  violet: { ink: '#110a24', accent: '#c6adff', lights: ['#8a5cf6', '#4b2bb0'] },
};

// Below this many different posters the repeats are what you see.
export const MIN_WALL_POSTERS = 8;

// Room kept clear at the top and the foot. A Story's own buttons cover the top
// and bottom of the picture; nothing covers a feed post.
const FRAME: Record<Size, { top: number; foot: number }> = {
  story: { top: 56, foot: 56 },
  feed: { top: 24, foot: 22 },
};
const LABEL = 20;
const FOOTER = 22;

const PANEL = { width: 296, padX: 20, padTop: 16, padBottom: 18, radius: 18 };
const PARTS: Record<Size, { headline: number; gap: number; lead: number; face: number; rule: number; lines: number }> = {
  story: { headline: 44, gap: 22, lead: 80, face: 60, rule: 12, lines: 2 },
  feed: { headline: 38, gap: 13, lead: 62, face: 50, rule: 8, lines: 1 },
};
const PERSON_WIDTH = 100;
const NAME_LINE = 17;

const image = (size: string, path: string) => `https://image.tmdb.org/t/p/${size}/${path}.jpg`;
const posterUrl = (path: string) => image('w342', path);
const faceUrl = (path: string) => image('w235_and_h235_face', path);

export type Pictures = Map<string, HTMLImageElement>;

const LOAD_LIMIT_MS = 12_000;

/** Every picture the taste can need, once. One that fails is left out. */
export async function loadPictures(taste: Taste, onEach: (done: number, all: number) => void): Promise<Pictures> {
  const urls = [
    '/icon-180.png',
    ...taste.directors.filter(({ photo }) => photo).map(({ photo }) => faceUrl(photo)),
    ...taste.posters.map(posterUrl),
  ];
  const pictures: Pictures = new Map();
  let done = 0;
  await Promise.all(
    urls.map(async (url) => {
      const picture = await loadPicture(url);
      if (picture) pictures.set(url, picture);
      onEach(++done, urls.length);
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
    picture.onload = () => {
      clearTimeout(timer);
      resolve(picture);
    };
    picture.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    picture.src = url;
  });
}

/** The posters that arrived, in the taste's order. */
export function wallOf(taste: Taste, pictures: Pictures): HTMLImageElement[] {
  return taste.posters.flatMap((path) => pictures.get(posterUrl(path)) ?? []);
}

export function drawCard(canvas: HTMLCanvasElement, taste: Taste, look: Look, pictures: Pictures): void {
  const { width, height } = PIXELS[look.size];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(SCALE, SCALE);
  const tall = height / SCALE;
  const colour = COLOURS[look.colour];
  const frame = FRAME[look.size];
  const measure = PARTS[look.size];

  const top = frame.top + LABEL;
  const foot = tall - frame.foot - FOOTER;
  const parts = [
    taste.genres.length > 0 ? genrePanel(ctx, taste, look.size, colour) : null,
    taste.directors.length > 0 ? directorRow(ctx, taste, pictures, look.size, colour) : null,
    taste.average ? averageLine(ctx, taste.average, colour) : null,
  ].filter((part) => part != null);
  const block = parts.reduce((sum, part) => sum + part.height, 0) + measure.gap * Math.max(0, parts.length - 1);
  const first = top + Math.max(0, (foot - top - block) / 2);

  ctx.fillStyle = colour.ink;
  ctx.fillRect(0, 0, WIDTH, tall);
  const wall = look.background === 'posters' ? wallOf(taste, pictures) : [];
  if (wall.length >= MIN_WALL_POSTERS) {
    drawWall(ctx, wall, tall);
    const panelEnd = first + (taste.genres.length > 0 ? parts[0].height : 0);
    drawShade(ctx, colour.ink, tall, top, panelEnd, measure.gap);
  } else {
    drawLight(ctx, WIDTH, tall * 0.23, colour.lights[0]);
    drawLight(ctx, 0, tall * 0.77, colour.lights[1]);
    drawRings(ctx, tall);
  }

  const label = look.name ? `${look.name}’s film taste` : 'My film taste';
  text(ctx, label, WIDTH / 2, frame.top, { size: 16, line: LABEL, weight: 600, colour: GREY, width: PANEL.width });
  let y = first;
  for (const part of parts) {
    part.draw(y);
    y += part.height + measure.gap;
  }
  drawFooter(ctx, foot, pictures.get('/icon-180.png'));
}

interface Part {
  height: number;
  draw: (y: number) => void;
}

type Paint = CanvasRenderingContext2D;
type Palette = (typeof COLOURS)[Colour];

// "Mostly Drama, 412 films, then Thriller and Comedy, with a soft spot for
// Horror", on ink of its own so the wall around it can stay bright.
function genrePanel(ctx: Paint, taste: Taste, size: Size, colour: Palette): Part {
  const { headline, rule, lines } = PARTS[size];
  const [first, ...others] = taste.genres;
  const room = PANEL.width - 2 * PANEL.padX;
  const rest = others.filter(({ name }) => name !== taste.softSpot).slice(0, lines === 1 ? 2 : 3);
  const then = rest.length > 0 ? wrap(ctx, `then ${joined(rest.map(({ name }) => name))}`, 14, 600, room, lines) : [];
  const small = [...then.map((line) => ({ line, colour: GREY }))];
  if (taste.softSpot) small.push({ line: `with a soft spot for ${taste.softSpot}`, colour: WHITE });

  const height =
    PANEL.padTop + 16 + headline + 6 + 18 + (small.length > 0 ? 2 * rule + 1 + 20 * small.length : 0) + PANEL.padBottom;
  return {
    height,
    draw(y) {
      const x = (WIDTH - PANEL.width) / 2;
      const middle = WIDTH / 2;
      ctx.fillStyle = alpha(colour.ink, 0.94);
      ctx.strokeStyle = alpha(WHITE, 0.14);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, PANEL.width, height, PANEL.radius);
      ctx.fill();
      ctx.stroke();
      let at = y + PANEL.padTop;
      text(ctx, 'MOSTLY', middle, at, { size: 12, line: 16, weight: 800, colour: colour.accent, spacing: 2 });
      at += 16;
      text(ctx, first.name, middle, at, { size: headline, line: headline + 6, weight: 800, colour: WHITE, width: room });
      at += headline + 6;
      text(ctx, plural(first.count, taste.unit), middle, at, { size: 14, line: 18, weight: 600, colour: GREY });
      at += 18 + rule;
      if (small.length === 0) return;
      ctx.fillStyle = alpha(WHITE, 0.18);
      ctx.fillRect(middle - 20, at, 40, 1);
      at += 1 + rule;
      for (const { line, colour: shade } of small) {
        text(ctx, line, middle, at, { size: 14, line: 20, weight: 600, colour: shade, width: room });
        at += 20;
      }
    },
  };
}

// Three stand with the first in the middle, larger and ringed.
function directorRow(ctx: Paint, taste: Taste, pictures: Pictures, size: Size, colour: Palette): Part {
  const { lead, face } = PARTS[size];
  const people = taste.directors.map((person) => ({
    ...person,
    lines: wrap(ctx, person.name, 14, 700, PERSON_WIDTH - 4, 2),
  }));
  const nameLines = Math.max(...people.map(({ lines }) => lines.length));
  const height = lead + 8 + (nameLines + 1) * NAME_LINE;
  const standing = people.length === 3 ? [people[1], people[0], people[2]] : people;
  return {
    height,
    draw(y) {
      const left = WIDTH / 2 - ((standing.length - 1) * PERSON_WIDTH) / 2;
      standing.forEach((person, i) => {
        const x = left + i * PERSON_WIDTH;
        const isLead = person === people[0];
        const across = isLead ? lead : face;
        drawFace(ctx, person.name, pictures.get(faceUrl(person.photo)), x, y + lead - across / 2, across, isLead, colour);
        let at = y + lead + 8 + (nameLines - person.lines.length) * NAME_LINE;
        for (const line of person.lines) {
          text(ctx, line, x, at, { size: 14, line: NAME_LINE, weight: 700, colour: WHITE, width: PERSON_WIDTH - 4 });
          at += NAME_LINE;
        }
        text(ctx, plural(person.count, 'film'), x, at, { size: 13, line: NAME_LINE, weight: 500, colour: GREY });
      });
    },
  };
}

function averageLine(ctx: Paint, average: { rating: number; ratings: number }, colour: Palette): Part {
  const pieces: [string, number, string][] = [
    ['★ ', 700, colour.accent],
    [average.rating.toFixed(1), 800, WHITE],
    [` average over ${plural(average.ratings, 'rating')}`, 600, GREY],
  ];
  return {
    height: 22,
    draw(y) {
      ctx.textAlign = 'left';
      const widths = pieces.map(([piece, weight]) => {
        ctx.font = `${weight} 16px ${FONT}`;
        return ctx.measureText(piece).width;
      });
      let x = (WIDTH - widths.reduce((sum, w) => sum + w, 0)) / 2;
      pieces.forEach(([piece, weight, shade], i) => {
        ctx.font = `${weight} 16px ${FONT}`;
        ctx.fillStyle = shade;
        ctx.fillText(piece, x, y + 11);
        x += widths[i];
      });
    },
  };
}

function drawFace(
  ctx: Paint,
  name: string,
  photo: HTMLImageElement | undefined,
  x: number,
  y: number,
  across: number,
  isLead: boolean,
  colour: Palette,
): void {
  const radius = across / 2 - (isLead ? 5 : 0);
  if (isLead) {
    ctx.strokeStyle = colour.accent;
    ctx.lineWidth = 2;
    circle(ctx, x, y, across / 2 - 1);
    ctx.stroke();
  }
  ctx.save();
  circle(ctx, x, y, radius);
  ctx.fillStyle = mix(colour.ink, WHITE, 0.16);
  ctx.fill();
  ctx.clip();
  if (photo) cover(ctx, photo, x - radius, y - radius, 2 * radius, 2 * radius);
  ctx.restore();
  if (!photo) {
    const size = radius * 0.62;
    text(ctx, initials(name), x, y - size / 2, { size, line: size, weight: 700, colour: WHITE });
  }
}

// Five columns of posters, turned a little, on a sheet large enough that no
// corner of the card shows past it.
const WALL = { columns: 5, gap: 8, turn: (-8 * Math.PI) / 180, shifts: [0, -46, -14, -62, -24], over: 1.3 };

function drawWall(ctx: Paint, posters: HTMLImageElement[], tall: number): void {
  const turn = Math.abs(WALL.turn);
  const lower = 31;
  const halfHeight = tall / 2 + lower;
  const sheet = Math.max(WIDTH * WALL.over, 2 * ((WIDTH / 2) * Math.cos(turn) + halfHeight * Math.sin(turn)));
  const tile = (sheet - WALL.gap * (WALL.columns - 1)) / WALL.columns;
  const step = tile * 1.5 + WALL.gap;
  const rows = Math.ceil((2 * ((WIDTH / 2) * Math.sin(turn) + halfHeight * Math.cos(turn) + lower) + WALL.gap) / step);
  ctx.save();
  ctx.translate(WIDTH / 2, tall / 2);
  ctx.rotate(WALL.turn);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < WALL.columns; column++) {
      const x = -sheet / 2 + column * (tile + WALL.gap);
      const y = lower - (rows * step) / 2 + row * step + WALL.shifts[column];
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, tile, tile * 1.5, 6);
      ctx.clip();
      cover(ctx, posters[(row * WALL.columns + column) % posters.length], x, y, tile, tile * 1.5);
      ctx.restore();
    }
  }
  ctx.restore();
}

// Ink over the wall: dark behind every line of text, light around the panel.
function drawShade(ctx: Paint, ink: string, tall: number, top: number, panelEnd: number, gap: number): void {
  const shade = ctx.createLinearGradient(0, 0, 0, tall);
  const stops: [number, number][] = [
    [0, 0.88],
    [top + 4, 0.82],
    [top + 24, 0.22],
    [panelEnd, 0.22],
    [panelEnd + gap, 0.86],
    [tall, 0.95],
  ];
  for (const [y, strength] of stops) shade.addColorStop(Math.min(1, y / tall), alpha(ink, strength));
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, WIDTH, tall);
}

function drawLight(ctx: Paint, x: number, y: number, colour: string): void {
  const light = ctx.createRadialGradient(x, y, 0, x, y, 300);
  light.addColorStop(0, alpha(colour, 0.5));
  light.addColorStop(1, alpha(colour, 0));
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, WIDTH, PIXELS.story.height / SCALE);
}

function drawRings(ctx: Paint, tall: number): void {
  ctx.strokeStyle = alpha(GREY, 0.16);
  ctx.lineWidth = 1;
  for (const [x, y] of [[346, tall * 0.24], [14, tall * 0.76]]) {
    for (const across of [84, 156, 228, 300]) {
      circle(ctx, x, y, across / 2);
      ctx.stroke();
    }
  }
}

function drawFooter(ctx: Paint, y: number, icon: HTMLImageElement | undefined): void {
  ctx.font = `600 15px ${FONT}`;
  const words = ctx.measureText('ilikemovies.app').width;
  const left = (WIDTH - words - FOOTER - 8) / 2;
  if (icon) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(left, y, FOOTER, FOOTER, 5);
    ctx.clip();
    ctx.drawImage(icon, left, y, FOOTER, FOOTER);
    ctx.restore();
  }
  text(ctx, 'ilikemovies.app', left + FOOTER + 8, y, { size: 15, line: FOOTER, weight: 600, colour: WHITE, align: 'left' });
}

interface TextLook {
  size: number;
  line: number;
  weight: number;
  colour: string;
  align?: CanvasTextAlign;
  spacing?: number;
  /** Room for the line: longer text is set smaller, then cut. */
  width?: number;
}

const SMALLEST = 0.6;

function text(ctx: Paint, words: string, x: number, y: number, look: TextLook): void {
  let size = look.size;
  ctx.font = `${look.weight} ${size}px ${FONT}`;
  if (look.width) {
    const natural = ctx.measureText(words).width;
    if (natural > look.width) {
      size = Math.max(size * SMALLEST, (size * look.width) / natural);
      ctx.font = `${look.weight} ${size}px ${FONT}`;
      words = cut(ctx, words, look.width);
    }
  }
  ctx.textAlign = look.align ?? 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = look.colour;
  // Not in every browser; the letters then stand at their usual distance.
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${look.spacing ?? 0}px`;
  ctx.fillText(words, x + (look.spacing ?? 0) / 2, y + look.line / 2);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
}

function cut(ctx: Paint, words: string, width: number): string {
  if (ctx.measureText(words).width <= width + 0.5) return words;
  const letters = Array.from(words);
  while (letters.length > 1 && ctx.measureText(`${letters.join('')}…`).width > width) letters.pop();
  return `${letters.join('').trimEnd()}…`;
}

/** Breaks at spaces; what does not fit in `most` lines stays on the last one. */
function wrap(ctx: Paint, words: string, size: number, weight: number, width: number, most: number): string[] {
  ctx.font = `${weight} ${size}px ${FONT}`;
  const lines = [''];
  for (const word of words.split(' ')) {
    const longer = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
    if (ctx.measureText(longer).width <= width || lines.length === most || !lines[lines.length - 1]) {
      lines[lines.length - 1] = longer;
    } else lines.push(word);
  }
  return lines;
}

function cover(ctx: Paint, picture: HTMLImageElement, x: number, y: number, width: number, height: number): void {
  const scale = Math.max(width / picture.naturalWidth, height / picture.naturalHeight);
  const w = width / scale;
  const h = height / scale;
  ctx.drawImage(picture, (picture.naturalWidth - w) / 2, (picture.naturalHeight - h) / 2, w, h, x, y, width, height);
}

function circle(ctx: Paint, x: number, y: number, radius: number): void {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
}

function joined(names: string[]): string {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function plural(count: number, word: string): string {
  return `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`;
}

function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  const ends = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return ends.map((word) => Array.from(word)[0].toUpperCase()).join('');
}

function channels(hex: string): number[] {
  return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
}

function alpha(hex: string, strength: number): string {
  return `rgba(${channels(hex).join(', ')}, ${strength})`;
}

function mix(hex: string, other: string, share: number): string {
  const b = channels(other);
  return `rgb(${channels(hex).map((value, i) => Math.round(value + (b[i] - value) * share)).join(', ')})`;
}
