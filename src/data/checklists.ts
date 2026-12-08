// Copy for the /list/ checklist pages: one entry per /list/<slug> page,
// rendered by ChecklistPage.astro via src/pages/list/[slug].astro (which also
// routes LISTICLES and refuses a slug the two share), and listed on /list and
// /guides.
//
// Each checklist mirrors one curated set in the app (cmd/seed_categories in
// the backend): items are the production rows of that set, in its order, with
// the title and year the app shows, so the page and the app never disagree.
// Refresh after a seed run: re-export the set and regenerate the items
// (plans/checklists-583). Posters are TMDB's; IMDb ratings come from IMDb's
// own daily ratings file, shown only with 1,000+ votes, and the intro states
// the as-of date.
//
// Same contract as listicles.ts: FAQs render twice (visible markup + FAQPage
// JSON-LD) and must never drift, and the visible order IS the ItemList order.
// No ranks: these are records, not rankings. Facts only, no em dashes.
import type { PageDates } from './schema';

export type ChecklistItem = {
  title: string;
  year: number;
  /** TMDB id: the tick's storage key, so an added film never shifts a tick. */
  tmdbId: number;
  /** Baked TMDB poster URL (w185). */
  posterPath?: string;
  /** IMDb rating (one decimal) at the intro's as-of date. Display only. */
  imdbRating?: number;
  /** Heading for a run of consecutive items (e.g. a list's later additions). */
  group?: string;
};

export type Checklist = PageDates & {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  /** One paragraph on keeping the same list in the app (it names the set as
   *  Discover shows it under Curated), rendered before the FAQ. */
  appNote: string;
  listHeading: string;
  items: ChecklistItem[];
  /** TMDB backdrop (w1280), rendered as the page hero. */
  heroBackdrop?: string;
  /** CSS object-position for the hero crop, judged per image. */
  heroPosition?: string;
  faqs: { q: string; a: string[] }[];
};

// Newest first.
export const CHECKLISTS: Checklist[] = [
  {
    slug: 'oscar-best-picture-winners',
    title: 'Every Oscar Best Picture winner since 1990: a checklist | I Like Movies',
    metaDescription:
      'All 36 Academy Award Best Picture winners since 1990, from Dances with Wolves to One Battle After Another, with a box to tick for each film you have seen.',
    h1: 'Every Oscar Best Picture winner since 1990, as a checklist',
    intro: [
      'Best Picture is the Academy Award each film year is remembered by. This checklist holds every winner since Dances with Wolves, 36 films up to One Battle After Another, which won at the 98th Academy Awards in March 2026.',
      'Tick the films you have seen and the page keeps the count. Your ticks are kept in this browser on this device and are never sent to us. IMDb ratings are from IMDb’s own data as of December 8, 2026.',
    ],
    appNote:
      'The same list is a set in the I Like Movies app, called Oscar Best Picture: open the Discover tab and look under Curated. Every film you mark as watched or rate in the app counts toward it, and your progress follows your account to every device you sign in on.',
    listHeading: 'The winners, 1990 to 2025',
    // One Battle After Another, the latest winner; 25% keeps both faces whole
    // at 1440 and 1920.
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/hiazLNa1UXuX35OTnMQRKOx3eTk.jpg',
    heroPosition: 'center 25%',
    published: '2026-12-08',
    modified: '2026-12-08',
    items: [
      { title: 'Dances with Wolves', year: 1990, tmdbId: 581, posterPath: 'https://image.tmdb.org/t/p/w185/hw0ZEHAaTqTxSXGVwUFX7uvanSA.jpg', imdbRating: 8.0 },
      { title: 'The Silence of the Lambs', year: 1991, tmdbId: 274, posterPath: 'https://image.tmdb.org/t/p/w185/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg', imdbRating: 8.6 },
      { title: 'Unforgiven', year: 1992, tmdbId: 33, posterPath: 'https://image.tmdb.org/t/p/w185/54roTwbX9fltg85zjsmrooXAs12.jpg', imdbRating: 8.2 },
      { title: 'Schindler\'s List', year: 1993, tmdbId: 424, posterPath: 'https://image.tmdb.org/t/p/w185/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg', imdbRating: 9.0 },
      { title: 'Forrest Gump', year: 1994, tmdbId: 13, posterPath: 'https://image.tmdb.org/t/p/w185/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg', imdbRating: 8.8 },
      { title: 'Braveheart', year: 1995, tmdbId: 197, posterPath: 'https://image.tmdb.org/t/p/w185/or1gBugydmjToAEq7OZY0owwFk.jpg', imdbRating: 8.3 },
      { title: 'The English Patient', year: 1996, tmdbId: 409, posterPath: 'https://image.tmdb.org/t/p/w185/8eHHqMg8qEYtVw8LQLygsHXSR2q.jpg', imdbRating: 7.4 },
      { title: 'Titanic', year: 1997, tmdbId: 597, posterPath: 'https://image.tmdb.org/t/p/w185/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg', imdbRating: 8.0 },
      { title: 'Shakespeare in Love', year: 1998, tmdbId: 1934, posterPath: 'https://image.tmdb.org/t/p/w185/zdW7jdzPi4J9KZR3TyY2jn3Xh5e.jpg', imdbRating: 7.1 },
      { title: 'American Beauty', year: 1999, tmdbId: 14, posterPath: 'https://image.tmdb.org/t/p/w185/wby9315QzVKdW9BonAefg8jGTTb.jpg', imdbRating: 8.3 },
      { title: 'Gladiator', year: 2000, tmdbId: 98, posterPath: 'https://image.tmdb.org/t/p/w185/aDb548BOkFfI4nFm0kx8A3Ezh7H.jpg', imdbRating: 8.5 },
      { title: 'A Beautiful Mind', year: 2001, tmdbId: 453, posterPath: 'https://image.tmdb.org/t/p/w185/rEIg5yJdNOt9fmX4P8gU9LeNoTQ.jpg', imdbRating: 8.2 },
      { title: 'Chicago', year: 2002, tmdbId: 1574, posterPath: 'https://image.tmdb.org/t/p/w185/3ED8cWCXY9zkx77Sd0N5qMbsdDP.jpg', imdbRating: 7.2 },
      { title: 'The Lord of the Rings: The Return of the King', year: 2003, tmdbId: 122, posterPath: 'https://image.tmdb.org/t/p/w185/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', imdbRating: 9.0 },
      { title: 'Million Dollar Baby', year: 2004, tmdbId: 70, posterPath: 'https://image.tmdb.org/t/p/w185/jcfEqKdWF1zeyvECPqp3mkWLct2.jpg', imdbRating: 8.1 },
      { title: 'Crash', year: 2004, tmdbId: 1640, posterPath: 'https://image.tmdb.org/t/p/w185/86BdPC6RDX88NC880pLidKn2LCj.jpg', imdbRating: 7.7 },
      { title: 'The Departed', year: 2006, tmdbId: 1422, posterPath: 'https://image.tmdb.org/t/p/w185/nT97ifVT2J1yMQmeq20Qblg61T.jpg', imdbRating: 8.5 },
      { title: 'No Country for Old Men', year: 2007, tmdbId: 6977, posterPath: 'https://image.tmdb.org/t/p/w185/6d5XOczc226jECq0LIX0siKtgHR.jpg', imdbRating: 8.2 },
      { title: 'Slumdog Millionaire', year: 2008, tmdbId: 12405, posterPath: 'https://image.tmdb.org/t/p/w185/5leCCi7ZF0CawAfM5Qo2ECKPprc.jpg', imdbRating: 8.0 },
      { title: 'The Hurt Locker', year: 2008, tmdbId: 12162, posterPath: 'https://image.tmdb.org/t/p/w185/io2dfBJhasvGbgkCX9cCGVOiA99.jpg', imdbRating: 7.5 },
      { title: 'The King\'s Speech', year: 2010, tmdbId: 45269, posterPath: 'https://image.tmdb.org/t/p/w185/pVNKXVQFukBaCz6ML7GH3kiPlQP.jpg', imdbRating: 8.0 },
      { title: 'The Artist', year: 2011, tmdbId: 74643, posterPath: 'https://image.tmdb.org/t/p/w185/xYMYV8lMIeQMymuNPBvq3hOnqXw.jpg', imdbRating: 7.8 },
      { title: 'Argo', year: 2012, tmdbId: 68734, posterPath: 'https://image.tmdb.org/t/p/w185/m5gPWFZFIp4UJFABgWyLkbXv8GX.jpg', imdbRating: 7.7 },
      { title: '12 Years a Slave', year: 2013, tmdbId: 76203, posterPath: 'https://image.tmdb.org/t/p/w185/xdANQijuNrJaw1HA61rDccME4Tm.jpg', imdbRating: 8.1 },
      { title: 'Birdman or (The Unexpected Virtue of Ignorance)', year: 2014, tmdbId: 194662, posterPath: 'https://image.tmdb.org/t/p/w185/rHUg2AuIuLSIYMYFgavVwqt1jtc.jpg', imdbRating: 7.7 },
      { title: 'Spotlight', year: 2015, tmdbId: 314365, posterPath: 'https://image.tmdb.org/t/p/w185/8DPGG400FgaFWaqcv11n8mRd2NG.jpg', imdbRating: 8.1 },
      { title: 'Moonlight', year: 2016, tmdbId: 376867, posterPath: 'https://image.tmdb.org/t/p/w185/qLnfEmPrDjJfPyyddLJPkXmshkp.jpg', imdbRating: 7.4 },
      { title: 'The Shape of Water', year: 2017, tmdbId: 399055, posterPath: 'https://image.tmdb.org/t/p/w185/9zfwPffUXpBrEP26yp0q1ckXDcj.jpg', imdbRating: 7.3 },
      { title: 'Green Book', year: 2018, tmdbId: 490132, posterPath: 'https://image.tmdb.org/t/p/w185/7BsvSuDQuoqhWmU2fL7W2GOcZHU.jpg', imdbRating: 8.2 },
      { title: 'Parasite', year: 2019, tmdbId: 496243, posterPath: 'https://image.tmdb.org/t/p/w185/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', imdbRating: 8.5 },
      { title: 'Nomadland', year: 2020, tmdbId: 581734, posterPath: 'https://image.tmdb.org/t/p/w185/8Vc5EOUEIF1EUXuX9eLFf7BvN3P.jpg', imdbRating: 7.3 },
      { title: 'CODA', year: 2021, tmdbId: 776503, posterPath: 'https://image.tmdb.org/t/p/w185/BzVjmm8l23rPsijLiNLUzuQtyd.jpg', imdbRating: 8.0 },
      { title: 'Everything Everywhere All at Once', year: 2022, tmdbId: 545611, posterPath: 'https://image.tmdb.org/t/p/w185/u68AjlvlutfEIcpmbYpKcdi09ut.jpg', imdbRating: 7.7 },
      { title: 'Oppenheimer', year: 2023, tmdbId: 872585, posterPath: 'https://image.tmdb.org/t/p/w185/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', imdbRating: 8.2 },
      { title: 'Anora', year: 2024, tmdbId: 1064213, posterPath: 'https://image.tmdb.org/t/p/w185/cgXk2tNYhJZLXdBDO5DidAVzQ82.jpg', imdbRating: 7.4 },
      { title: 'One Battle After Another', year: 2025, tmdbId: 1054867, posterPath: 'https://image.tmdb.org/t/p/w185/lbBWwxBht4JFP5PsuJ5onpMqugW.jpg', imdbRating: 7.6 },
    ],
    faqs: [
      {
        q: 'Which film won Best Picture most recently?',
        a: [
          'One Battle After Another, directed by Paul Thomas Anderson, won Best Picture at the 98th Academy Awards in March 2026. The next winner will be named at the 99th Academy Awards in 2027.',
        ],
      },
      {
        q: 'How many films are on this checklist?',
        a: [
          'Thirty-six: one winner for each Academy Awards ceremony from the 63rd, where Dances with Wolves won, to the 98th. The checklist starts there, as the set in the app does.',
        ],
      },
      {
        q: 'Why do some years appear twice?',
        a: [
          'The year beside each film is the year it first premiered, which is how the app lists it. The Academy honours the films of the year before each ceremony, and some winners premiered at a festival a year before their awards season: Million Dollar Baby and Crash both show 2004, Slumdog Millionaire and The Hurt Locker both show 2008, so no film shows 2005 or 2009.',
        ],
      },
    ],
  },
];
