// Drawing helpers for the card. Every measure is in design units on a canvas
// 360 wide, as in the app's Story pictures.
export type Paint = CanvasRenderingContext2D;

export const FONT = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

export interface TextLook {
  size: number;
  /** Height the line takes; the words stand in the middle of it. */
  line: number;
  weight: number;
  colour: string | CanvasGradient;
  align?: CanvasTextAlign;
  spacing?: number;
  /** Room for the line: longer text is set smaller, then cut. */
  width?: number;
  /** How far down it may be set smaller, against its size. */
  smallest?: number;
  shadow?: string;
}

export function text(ctx: Paint, words: string, x: number, y: number, look: TextLook): void {
  ctx.save();
  const spacing = look.spacing ?? 0;
  // Not in every browser; the letters then stand at their usual distance.
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`;
  ctx.font = font(look.weight, look.size);
  if (look.width != null) {
    const natural = ctx.measureText(words).width;
    if (natural > look.width) {
      ctx.font = font(look.weight, look.size * Math.max(look.smallest ?? 0.7, look.width / natural));
      words = cut(ctx, words, look.width);
    }
  }
  ctx.textAlign = look.align ?? 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = look.colour;
  if (look.shadow) {
    ctx.shadowColor = look.shadow;
    ctx.shadowBlur = 24;
  }
  ctx.fillText(words, x + spacing / 2, y + look.line / 2);
  ctx.restore();
}

export function widthOf(ctx: Paint, words: string, weight: number, size: number): number {
  ctx.font = font(weight, size);
  return ctx.measureText(words).width;
}

function font(weight: number, size: number): string {
  return `${weight} ${size}px ${FONT}`;
}

function cut(ctx: Paint, words: string, width: number): string {
  if (ctx.measureText(words).width <= width + 0.5) return words;
  const letters = Array.from(words);
  while (letters.length > 1 && ctx.measureText(`${letters.join('')}…`).width > width) letters.pop();
  return `${letters.join('').trimEnd()}…`;
}

/** Breaks at spaces; what does not fit in `most` lines stays on the last one. */
export function wrap(ctx: Paint, words: string, weight: number, size: number, width: number, most: number): string[] {
  const lines = [''];
  for (const word of words.split(' ')) {
    const last = lines[lines.length - 1];
    const longer = last ? `${last} ${word}` : word;
    if (!last || lines.length === most || widthOf(ctx, longer, weight, size) <= width) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

/** A picture that fills its box, cut evenly on both sides. */
export function cover(ctx: Paint, picture: HTMLImageElement, x: number, y: number, width: number, height: number): void {
  const scale = Math.max(width / picture.naturalWidth, height / picture.naturalHeight);
  const w = width / scale;
  const h = height / scale;
  ctx.drawImage(picture, (picture.naturalWidth - w) / 2, (picture.naturalHeight - h) / 2, w, h, x, y, width, height);
}

export function rounded(ctx: Paint, x: number, y: number, width: number, height: number, radius: number): void {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

export function circle(ctx: Paint, x: number, y: number, radius: number): void {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
}

function channels(hex: string): number[] {
  return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
}

export function alpha(hex: string, strength: number): string {
  return `rgba(${channels(hex).join(', ')}, ${strength})`;
}

export function mix(from: string, to: string, share: number): string {
  const end = channels(to);
  const parts = channels(from).map((value, i) => Math.round(value + (end[i] - value) * share));
  return `#${parts.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}
