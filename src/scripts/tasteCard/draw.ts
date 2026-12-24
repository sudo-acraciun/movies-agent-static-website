import { alpha, circle, cover, rounded, text, widthOf, type Paint } from './canvas.ts';
import { GREY, heading, pageOf, WIDTH, type PageKey, type Palette } from './pages.ts';
import { ICON, posterUrl, type Pictures } from './pictures.ts';
import type { Taste } from './taste.ts';

// Draws one card in the look of the app's yearly Reel (app repo,
// src/components/yearReel and src/components/share/StoryFrame.tsx): whose it is
// on top, a gold heading, the page in the middle of the room that is left, the
// address of this website's page at the foot, and behind it all a dim wall of
// posters or a light with faint lines.
export type Size = 'story' | 'feed';
export type Background = 'posters' | 'plain';
export type Colour = 'gold' | 'crimson' | 'green' | 'violet';

export interface Look {
  page: PageKey;
  size: Size;
  background: Background;
  colour: Colour;
  name: string;
}

const PIXELS: Record<Size, { width: number; height: number }> = {
  story: { width: 1080, height: 1920 },
  feed: { width: 1080, height: 1350 },
};
const SCALE = PIXELS.story.width / WIDTH;
const STORY_TALL = PIXELS.story.height / SCALE;

// Gold is the Reel's own look.
const COLOURS: Record<Colour, Palette & { lights: [string, string] }> = {
  gold: { ink: '#0a0d14', accent: '#f5c518', scale: ['#c8372d', '#e8833a', '#f5c518'], lights: ['#e8833a', '#c8372d'] },
  crimson: { ink: '#16070b', accent: '#ff9d8a', scale: ['#a3172a', '#f0523f', '#ffb8a3'], lights: ['#ff5a4a', '#b3182c'] },
  green: { ink: '#04120e', accent: '#6fe3b0', scale: ['#0f7a63', '#27b981', '#b4f5d4'], lights: ['#1fae78', '#0e7f6c'] },
  violet: { ink: '#0d0820', accent: '#c6adff', scale: ['#5b34d6', '#9a6ff8', '#e2d4ff'], lights: ['#8a5cf6', '#5a35cf'] },
};

// Room kept clear at the top and the foot. A Story's own buttons cover the top
// and bottom of the picture; nothing covers a feed post.
const FRAME: Record<Size, { top: number; foot: number; aboveKicker: number; underKicker: number; aboveFoot: number }> = {
  story: { top: 56, foot: 56, aboveKicker: 22, underKicker: 16, aboveFoot: 16 },
  feed: { top: 22, foot: 20, aboveKicker: 10, underKicker: 12, aboveFoot: 12 },
};
const LABEL = 20;
const KICKER = 24;
const FOOTER = 22;
const WALL_ROOM: Record<Size, number> = { story: 190, feed: 96 };

// Below this many different posters the repeats are what you see.
export const MIN_WALL_POSTERS = 8;

type Lines = 'rings' | 'diamonds' | 'frames';
const PAGE_LOOK: Record<PageKey, { lines: Lines; mirrored: boolean; light: { of: 0 | 1; x: number; y: number; radius: number; strength: number } }> = {
  summary: { lines: 'frames', mirrored: true, light: { of: 1, x: 346, y: 486, radius: 280, strength: 0.34 } },
  taste: { lines: 'rings', mirrored: false, light: { of: 0, x: 180, y: 250, radius: 260, strength: 0.3 } },
  top: { lines: 'diamonds', mirrored: true, light: { of: 0, x: 14, y: 486, radius: 260, strength: 0.3 } },
  genres: { lines: 'frames', mirrored: true, light: { of: 1, x: 180, y: 300, radius: 300, strength: 0.3 } },
  directors: { lines: 'rings', mirrored: false, light: { of: 0, x: 346, y: 156, radius: 280, strength: 0.32 } },
  ratings: { lines: 'frames', mirrored: false, light: { of: 0, x: 346, y: 156, radius: 280, strength: 0.34 } },
};

/** The posters that arrived, in the taste's order. */
export function wallOf(taste: Taste, pictures: Pictures): HTMLImageElement[] {
  return taste.posters.flatMap((path) => pictures.get(posterUrl(path)) ?? []);
}

export function drawCard(canvas: HTMLCanvasElement, taste: Taste, look: Look, pictures: Pictures): void {
  const { width, height } = PIXELS[look.size];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no canvas');
  ctx.scale(SCALE, SCALE);
  const tall = height / SCALE;
  const palette = COLOURS[look.colour];
  const frame = FRAME[look.size];
  const { lines, mirrored, light } = PAGE_LOOK[look.page];

  ctx.fillStyle = palette.ink;
  ctx.fillRect(0, 0, WIDTH, tall);
  const posters = look.background === 'posters' ? wallOf(taste, pictures) : [];
  const wall = posters.length >= MIN_WALL_POSTERS;
  const underLabel = frame.top + LABEL;
  if (wall) {
    drawWall(ctx, posters, tall);
    drawShade(ctx, palette.ink, tall, look.page === 'taste' ? wallInk(underLabel, WALL_ROOM[look.size], tall) : stillInk(tall));
  }
  if (!wall || look.page !== 'taste') {
    const down = tall / STORY_TALL;
    drawLight(ctx, light.x, light.y * down, light.radius, palette.lights[light.of], light.strength, tall);
  }
  drawLines(ctx, lines, mirrored, tall);

  const quiet = wall ? '#cbd5e1' : GREY;
  const label = look.name ? `${look.name}’s film taste` : 'My film taste';
  text(ctx, label, WIDTH / 2, frame.top, { size: 16, line: LABEL, weight: 600, colour: quiet, width: 296 });

  const page = pageOf(look.page, { ctx, taste, pictures, palette, quiet }, WALL_ROOM[look.size], wall);
  let from = underLabel;
  if (page.kicker != null) {
    heading(ctx, page.kicker, from + frame.aboveKicker, palette);
    from += frame.aboveKicker + KICKER + frame.underKicker;
  }
  // The page keeps the Reel's own measures; where the room is lower than it,
  // all of it is drawn smaller.
  const foot = tall - frame.foot - FOOTER;
  const room = foot - frame.aboveFoot - from;
  const scale = Math.min(1, room / page.height);
  ctx.save();
  ctx.translate(WIDTH / 2, from + (room - page.height * scale) / 2);
  ctx.scale(scale, scale);
  ctx.translate(-WIDTH / 2, 0);
  page.draw(0);
  ctx.restore();

  drawFooter(ctx, foot, pictures.get(ICON));
}

// Five columns of posters, turned a little, on a sheet large enough that no
// corner of the card shows past it.
const WALL = { columns: 5, gap: 8, turn: (-8 * Math.PI) / 180, shifts: [0, -46, -14, -62, -24], over: 1.3, lower: 31 };

function drawWall(ctx: Paint, posters: HTMLImageElement[], tall: number): void {
  const turn = Math.abs(WALL.turn);
  const halfHeight = tall / 2 + WALL.lower;
  const sheet = Math.max(WIDTH * WALL.over, 2 * ((WIDTH / 2) * Math.cos(turn) + halfHeight * Math.sin(turn)));
  const tile = (sheet - WALL.gap * (WALL.columns - 1)) / WALL.columns;
  const step = tile * 1.5 + WALL.gap;
  const reach = (WIDTH / 2) * Math.sin(turn) + halfHeight * Math.cos(turn) + WALL.lower;
  const rows = Math.ceil((2 * reach + WALL.gap) / step);
  ctx.save();
  ctx.translate(WIDTH / 2, tall / 2);
  ctx.rotate(WALL.turn);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < WALL.columns; column++) {
      const x = -sheet / 2 + column * (tile + WALL.gap);
      const y = WALL.lower - (rows * step) / 2 + row * step + WALL.shifts[column];
      ctx.save();
      rounded(ctx, x, y, tile, tile * 1.5, 8);
      ctx.clip();
      cover(ctx, posters[(row * WALL.columns + column) % posters.length], x, y, tile, tile * 1.5);
      ctx.restore();
    }
  }
  ctx.restore();
}

// How dark the ink over the posters is, down the card: dark behind words, clear
// between them. On the taste page the wall has a room of its own; on the others
// it stands dimly behind the page, as the Reel's stills do.
type Ink = [number, number][];

function wallInk(top: number, room: number, tall: number): Ink {
  const end = top + room;
  return [[0, 0.9], [top + 2, 0.82], [top + 24, 0.32], [(top + end) / 2, 0.2], [end - 22, 0.4], [end + 14, 0.92], [end + 254, 1], [tall, 1]];
}

function stillInk(tall: number): Ink {
  const down = tall / STORY_TALL;
  return [[0, 0.93], [80 * down, 0.86], [100 * down, 0.8], [150 * down, 0.74], [260 * down, 0.8], [360 * down, 0.95], [440 * down, 1], [tall, 1]];
}

function drawShade(ctx: Paint, ink: string, tall: number, stops: Ink): void {
  const shade = ctx.createLinearGradient(0, 0, 0, tall);
  for (const [y, strength] of stops) shade.addColorStop(Math.min(1, y / tall), alpha(ink, strength));
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, WIDTH, tall);
}

function drawLight(ctx: Paint, x: number, y: number, radius: number, colour: string, strength: number, tall: number): void {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  for (const [at, share] of [[0, 1], [0.35, 0.55], [0.7, 0.14], [1, 0]]) light.addColorStop(at, alpha(colour, strength * share));
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, WIDTH, tall);
}

// Two nests of one shape, one on each side, that run off the sides.
const SHAPES: Record<Lines, { sizes: number[]; radius: (size: number) => number; turn: number }> = {
  rings: { sizes: [84, 156, 228, 300], radius: (size) => size / 2, turn: 0 },
  diamonds: { sizes: [60, 110, 160, 210], radius: () => 2, turn: 45 },
  frames: { sizes: [70, 125, 180, 235], radius: (size) => size / 6, turn: 18 },
};

function drawLines(ctx: Paint, name: Lines, mirrored: boolean, tall: number): void {
  const { sizes, radius, turn } = SHAPES[name];
  ctx.strokeStyle = alpha(GREY, 0.16);
  ctx.lineWidth = 1;
  for (const [x, y] of [[346, (156 * tall) / STORY_TALL], [14, (486 * tall) / STORY_TALL]]) {
    ctx.save();
    ctx.translate(mirrored ? WIDTH - x : x, y);
    ctx.rotate(((mirrored ? -turn : turn) * Math.PI) / 180);
    for (const size of sizes) {
      if (name === 'rings') circle(ctx, 0, 0, size / 2);
      else rounded(ctx, -size / 2, -size / 2, size, size, radius(size));
      ctx.stroke();
    }
    ctx.restore();
  }
}

// The page itself, not the bare domain: whoever sees a card can make their own.
const ADDRESS = 'ilikemovies.app/film-taste-card';

function drawFooter(ctx: Paint, y: number, icon: HTMLImageElement | undefined): void {
  const left = (WIDTH - widthOf(ctx, ADDRESS, 600, 14) - FOOTER - 8) / 2;
  if (icon) {
    ctx.save();
    rounded(ctx, left, y, FOOTER, FOOTER, 5);
    ctx.clip();
    ctx.drawImage(icon, left, y, FOOTER, FOOTER);
    ctx.restore();
  }
  text(ctx, ADDRESS, left + FOOTER + 8, y, { size: 14, line: FOOTER, weight: 600, colour: '#cbd5e1', align: 'left' });
}
