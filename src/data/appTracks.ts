// The app's own track behind a page here, for the "Open this track in
// I Like Movies" button (OpenTrackButton.astro) and its page under /open.
//
// The key is the page's slug. `name` is the track's name in the app, which the
// app shows as the screen's title. The link uses the app's custom scheme, not
// an https link the app claims: iOS never hands a link to the app from a page
// on the same domain, and builds already installed route any
// moviesagentapp://movies/ link (app repo, src/utils/deepLinkAllowlist.ts).
import { CHECKLISTS } from './checklists';
import { WATCH_ORDERS } from './watchOrders';

export interface AppTrack {
  /** Slug of the page here, and of its page under /open. */
  slug: string;
  /** The track's name in the app. */
  name: string;
  /** The page's own path, for the way back from /open. */
  pagePath: string;
  /** The link without its scheme, e.g. movies/category/palme-dor?name=... */
  appPath: string;
}

// Checklists are curated sets in the app, opened by the set's slug
// (backend repo, cmd/seed_categories).
const CHECKLIST_SETS: Record<string, { set: string; name: string }> = {
  'oscar-best-picture-winners': { set: 'oscar-best-picture', name: 'Oscar Best Picture' },
  'palme-dor-winners': { set: 'palme-dor', name: "Palme d'Or" },
  'golden-lion-winners': { set: 'venice-golden-lion', name: 'Venice Golden Lion' },
  'golden-bear-winners': { set: 'berlin-golden-bear', name: 'Berlin Golden Bear' },
  'sight-and-sound-greatest-films': { set: 'sight-and-sound-100', name: 'Sight & Sound Top 100' },
  'roger-ebert-great-movies': { set: 'ebert-great-movies', name: "Roger Ebert's Great Movies" },
};

// Watch orders are franchise tracks, opened by the track's number in the app's
// production database (table franchises, read 2026-12-24). The seeder updates a
// track in place by its slug, so a number stays the same.
const FRANCHISE_TRACKS: Record<string, { id: number; name: string }> = {
  'marvel-watch-order': { id: 1, name: 'Marvel Cinematic Universe' },
  'x-men-watch-order': { id: 326, name: 'X-Men' },
  'star-wars-watch-order': { id: 2, name: 'Star Wars Universe' },
  'lord-of-the-rings-watch-order': { id: 13, name: 'Middle-earth' },
  'dune-watch-order': { id: 179, name: 'Dune' },
  'harry-potter-watch-order': { id: 3, name: 'Wizarding World' },
  'fast-and-furious-watch-order': { id: 17, name: 'Fast & Furious' },
  'alien-watch-order': { id: 28, name: 'Alien' },
  'dragon-ball-watch-order': { id: 76, name: 'Dragon Ball' },
  'naruto-watch-order': { id: 77, name: 'Naruto' },
  'evangelion-watch-order': { id: 85, name: 'Neon Genesis Evangelion' },
  'james-bond-watch-order': { id: 15, name: 'James Bond' },
  'mission-impossible-watch-order': { id: 16, name: 'Mission: Impossible' },
  'john-wick-watch-order': { id: 27, name: 'John Wick' },
  'one-piece-watch-order': { id: 78, name: 'One Piece' },
  'jujutsu-kaisen-watch-order': { id: 82, name: 'Jujutsu Kaisen' },
  'demon-slayer-watch-order': { id: 75, name: 'Demon Slayer' },
  'attack-on-titan-watch-order': { id: 79, name: 'Attack on Titan' },
  'star-trek-watch-order': { id: 4, name: 'Star Trek' },
  'jurassic-park-watch-order': { id: 20, name: 'Jurassic Park / World' },
  'indiana-jones-watch-order': { id: 18, name: 'Indiana Jones' },
  'pirates-of-the-caribbean-watch-order': { id: 19, name: 'Pirates of the Caribbean' },
  'bourne-watch-order': { id: 21, name: 'Bourne' },
  'rocky-and-creed-watch-order': { id: 22, name: 'Rocky / Creed' },
  'terminator-watch-order': { id: 23, name: 'Terminator' },
  'back-to-the-future-watch-order': { id: 24, name: 'Back to the Future' },
  'matrix-watch-order': { id: 25, name: 'The Matrix' },
  'mad-max-watch-order': { id: 26, name: 'Mad Max' },
  'dceu-watch-order': { id: 5, name: 'DC Extended Universe' },
  'predator-watch-order': { id: 72, name: 'Predator' },
  'game-of-thrones-watch-order': { id: 252, name: 'Game of Thrones' },
  'breaking-bad-watch-order': { id: 254, name: 'Breaking Bad' },
  'conjuring-universe-watch-order': { id: 259, name: 'The Conjuring Universe' },
  'walking-dead-watch-order': { id: 263, name: 'The Walking Dead' },
  'hannibal-lecter-watch-order': { id: 253, name: 'Hannibal Lecter' },
  'dcu-watch-order': { id: 73, name: 'DC Universe' },
  'stranger-things-watch-order': { id: 255, name: 'Stranger Things' },
  'the-boys-watch-order': { id: 260, name: 'The Boys' },
  'peaky-blinders-watch-order': { id: 256, name: 'Peaky Blinders' },
  'dexter-watch-order': { id: 257, name: 'Dexter' },
  'avatar-the-last-airbender-watch-order': { id: 258, name: 'Avatar: The Last Airbender' },
  'money-heist-watch-order': { id: 261, name: 'Money Heist' },
  'narcos-watch-order': { id: 262, name: 'Narcos' },
  'hajime-no-ippo-watch-order': { id: 74, name: 'Hajime no Ippo' },
  'fullmetal-alchemist-watch-order': { id: 83, name: 'Fullmetal Alchemist' },
  'jojos-bizarre-adventure-watch-order': { id: 80, name: "JoJo's Bizarre Adventure" },
  'my-hero-academia-watch-order': { id: 81, name: 'My Hero Academia' },
  'bleach-watch-order': { id: 84, name: 'Bleach' },
  'haikyu-watch-order': { id: 86, name: 'Haikyu!!' },
};

const tracks = new Map<string, AppTrack>();

for (const c of CHECKLISTS) {
  const t = CHECKLIST_SETS[c.slug];
  if (!t) throw new Error(`appTracks.ts: checklist "${c.slug}" has no set in the app`);
  tracks.set(c.slug, {
    slug: c.slug,
    name: t.name,
    pagePath: `/list/${c.slug}`,
    appPath: `movies/category/${t.set}?name=${encodeURIComponent(t.name)}`,
  });
}

for (const o of WATCH_ORDERS) {
  const t = FRANCHISE_TRACKS[o.slug];
  if (o.hasAppTrack !== Boolean(t)) {
    throw new Error(`appTracks.ts: hasAppTrack and FRANCHISE_TRACKS disagree on "${o.slug}"`);
  }
  if (!t) continue;
  tracks.set(o.slug, {
    slug: o.slug,
    name: t.name,
    pagePath: `/${o.slug}`,
    appPath: `movies/progress/${t.id}?type=franchise&name=${encodeURIComponent(t.name)}`,
  });
}

export const APP_TRACKS: AppTrack[] = [...tracks.values()];

export const appTrack = (slug: string): AppTrack | undefined => tracks.get(slug);
