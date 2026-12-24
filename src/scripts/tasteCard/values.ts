// Values as the exports write them.
export function wholeRating(value: unknown): number | null {
  const rating = Math.round(Number(value));
  return rating >= 1 && rating <= 10 ? rating : null;
}

// No film is older; TV Time writes an unknown date as the year 1.
const FIRST_YEAR = 1870;

/** The year a date or a bare year starts with. */
export function yearOf(value: string | undefined): number | null {
  const year = Number(/^\d{4}(?!\d)/.exec(value ?? '')?.[0]);
  return year >= FIRST_YEAR ? year : null;
}

export function dayOf(value: string | undefined): string {
  return /^\d{4}-\d{2}-\d{2}/.exec(value ?? '')?.[0] ?? '';
}

export function latest(a: string, b: string): string {
  return b > a ? b : a;
}
