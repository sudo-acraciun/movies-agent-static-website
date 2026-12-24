import type { Table } from './csv.ts';
import type { Film } from './history.ts';
import { FileProblem } from './problem.ts';
import { dayOf, latest, yearOf } from './values.ts';

// The data export TV Time sent before it closed in July 2026. Films are in
// tracking-prod-records.csv, one row per event, and their ratings in
// ratings-live-votes.csv, joined by uuid. The other files hold series.
const SERIES_ONLY =
  'That TV Time file holds only series, and the card is about films. Choose the whole .zip, or tracking-prod-records.csv from inside it.';

// The last part of vote_key, from "bad" to "wow", as stars out of five doubled.
const VOTES: Record<string, number> = { 1: 2, 27: 4, 28: 6, 29: 8, 3: 10 };

export function isTvTimeName(name: string): boolean {
  const base = name.toLowerCase().replaceAll('\\', '/').split('/').pop()!;
  return /^(tracking-prod-records.*|ratings-live-votes|seen_episode)\.csv$/.test(base);
}

// Known by its columns: the names of the files say less than they seem to.
export function isTvTimeTable({ header }: Table): boolean {
  const has = (...names: string[]) => names.every((name) => header.includes(name));
  return has('entity_type') || has('vote_key') || has('key', 's_id') || has('tv_show_name');
}

export function fromTvTime(tables: Table[]): Film[] {
  const tracking = tables.filter(({ header }) => header.includes('entity_type'));
  if (tracking.length === 0) throw new FileProblem(SERIES_ONLY);

  const known = new Map<string, Film & { seen: boolean }>();
  for (const row of tracking.flatMap(({ rows }) => rows)) {
    if (row['entity_type'] !== 'movie') continue;
    const type = row['type'];
    // The name is in the person's own language; this one is in English, without
    // its punctuation.
    const english = (row['alpha_range_key'] ?? '').replace(`${type}-alpha-`, '').replaceAll('-', ' ').trim();
    const title = row['movie_name'] || english;
    if (!title) continue;
    const year = yearOf(row['release_date']);
    const key = row['uuid'] || `${title.toLowerCase()}|${year}`;
    const film = known.get(key) ?? { title, year, rating: null, day: '', seen: false };
    film.year ??= year;
    film.alias ||= english;
    // The other rows are a follow or a mark to watch later.
    if (type === 'watch') {
      film.seen = true;
      film.day = latest(film.day, watchDay(row['watch_date_range_key']) || dayOf(row['created_at']));
    }
    known.set(key, film);
  }

  for (const row of tables.filter(({ header }) => header.includes('vote_key')).flatMap(({ rows }) => rows)) {
    const film = known.get(row['uuid']);
    // Any other episode_id marks the rating of an episode.
    if (film && ['', '0', undefined].includes(row['episode_id'])) {
      film.rating = VOTES[row['vote_key'].split('-').pop()!] ?? film.rating;
    }
  }

  // One film can carry two uuids.
  const films = new Map<string, Film>();
  for (const { seen, ...film } of known.values()) {
    if (!seen && film.rating == null) continue;
    const key = `${film.title.toLowerCase()}|${film.year}`;
    const same = films.get(key);
    films.set(key, same ? { ...same, rating: same.rating ?? film.rating, day: latest(same.day, film.day) } : film);
  }
  return [...films.values()];
}

// "watch-date-<seconds>"; a count in milliseconds is no date and is skipped.
function watchDay(key: string | undefined): string {
  const at = Number(/watch-date-(\d+)/.exec(key ?? '')?.[1]) * 1000;
  return at > 0 && at < Date.now() + 86_400_000 ? new Date(at).toISOString().slice(0, 10) : '';
}
