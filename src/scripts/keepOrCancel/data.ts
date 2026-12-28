// The two files scripts/keep-or-cancel-data.mjs writes. Column by column, like
// the taste card's film index, because that packs smaller.

export interface TitleIndex {
  /** The day TMDB was read, YYYY-MM-DD. */
  asOf: string;
  names: string[];
  years: number[];
  /** 1 for a series, 0 for a film. */
  series: number[];
  /** Poster path without "/" and ".jpg". */
  posters: string[];
  /** The titles to show before a search, in order. */
  wall: number[];
}

export interface CountryIndex {
  /** The one with the most titles first. */
  services: string[];
  /** For each title, positions in `services`. */
  on: number[][];
}
