// Pages that share films. A theme and a checklist can hold the same ten films
// without either saying so; this finds them at build time by the film's number
// at TMDB, so a new page links and is linked with no edit here.

import { CHECKLISTS } from './checklists';
import { LISTICLES } from './listicles';
import { shortName } from './nav';
import { WEEKLY_THEMES } from './themes';
import { WATCH_ORDERS } from './watchOrders';

type Film = { tmdbId?: number; year: number };
type FilmPage = { kind: string; href: string; label: string; films: Set<string> };

// TMDB numbers films and series apart, so the year keeps a series from passing
// for the film with its number.
const filmsOf = (items: Film[]) => new Set(items.filter((i) => i.tmdbId).map((i) => `${i.tmdbId}/${i.year}`));

const PAGES: FilmPage[] = [
  ...LISTICLES.map((l) => ({ kind: 'list', href: `/list/${l.slug}`, label: shortName(l.h1), films: filmsOf(l.items) })),
  ...CHECKLISTS.map((c) => ({ kind: 'checklist', href: `/list/${c.slug}`, label: shortName(c.h1), films: filmsOf(c.items) })),
  ...WEEKLY_THEMES.map((t) => ({ kind: 'theme', href: `/themes/${t.slug}`, label: shortName(t.h1), films: filmsOf(t.items) })),
  ...WATCH_ORDERS.map((w) => ({
    kind: 'watch order',
    href: `/${w.slug}`,
    label: `${w.franchise} watch order`,
    films: filmsOf(w.sections.flatMap((s) => s.items).filter((i) => i.kind === 'film')),
  })),
];

const AT_LEAST = 2;
const SHOWN = 3;

/**
 * The pages of another kind that share the most films with this one. Its own
 * kind is left out: lists, checklists and themes already link their siblings.
 */
export function sharedFilmPages(href: string, alreadyLinked: string[] = []) {
  const page = PAGES.find((p) => p.href === href);
  if (!page) throw new Error(`sharedFilmPages: no film page at "${href}"`);
  return PAGES.filter((p) => p.kind !== page.kind && !alreadyLinked.includes(p.href))
    .map((p) => ({ href: p.href, label: p.label, count: [...page.films].filter((f) => p.films.has(f)).length }))
    .filter((p) => p.count >= AT_LEAST)
    .sort((a, b) => b.count - a.count)
    .slice(0, SHOWN);
}
