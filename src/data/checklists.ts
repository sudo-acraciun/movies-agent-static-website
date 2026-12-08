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
    // The Return of the King's Mordor backdrop, the owner's pick; the default
    // centred crop holds both landmarks at every width.
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/ctiw6FZK4N36LmkjSklWEbuvlq9.jpg',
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
  {
    slug: 'palme-dor-winners',
    title: 'Every Palme d\'Or winner since 1990: a checklist | I Like Movies',
    metaDescription:
      'All 38 Palme d\'Or winners since 1990, from Wild at Heart to Fjord, with a box to tick for each film you have seen.',
    h1: 'Every Palme d\'Or winner since 1990, as a checklist',
    intro: [
      'The Palme d\'Or is the top prize of the Cannes Film Festival. This checklist holds every winner since Wild at Heart in 1990, 38 films up to Fjord, which won at the 79th festival in May 2026.',
      'Tick the films you have seen and the page keeps the count. Your ticks are kept in this browser on this device and are never sent to us. IMDb ratings are from IMDb’s own data as of December 8, 2026.',
    ],
    appNote:
      'The same list is a set in the I Like Movies app, called Palme d\'Or: open the Discover tab and look under Curated. Every film you mark as watched or rate in the app counts toward it, and your progress follows your account to every device you sign in on.',
    listHeading: 'The winners, 1990 to 2026',
    // Pulp Fiction's Vincent and Jules; 12% keeps both faces whole at 1920.
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
    heroPosition: 'center 12%',
    published: '2026-12-08',
    modified: '2026-12-08',
    items: [
      { title: 'Wild at Heart', year: 1990, tmdbId: 483, posterPath: 'https://image.tmdb.org/t/p/w185/uLUFI5sJIfWrBUWB2Y1dEuyvvVy.jpg', imdbRating: 7.2 },
      { title: 'Barton Fink', year: 1991, tmdbId: 290, posterPath: 'https://image.tmdb.org/t/p/w185/oDkp5iClJ9WKJGtKHz8BydodHC3.jpg', imdbRating: 7.6 },
      { title: 'The Best Intentions', year: 1992, tmdbId: 41764, posterPath: 'https://image.tmdb.org/t/p/w185/kkwKpqYac8zUNNMkRTfAQfbMQWl.jpg', imdbRating: 7.7 },
      { title: 'Farewell My Concubine', year: 1993, tmdbId: 10997, posterPath: 'https://image.tmdb.org/t/p/w185/f54hNIiHNINw3JiUJB2XaQl5wCN.jpg', imdbRating: 8.1 },
      { title: 'The Piano', year: 1993, tmdbId: 713, posterPath: 'https://image.tmdb.org/t/p/w185/rx8RKXn8OtuS6lqloYsjyrGOUp4.jpg', imdbRating: 7.5 },
      { title: 'Pulp Fiction', year: 1994, tmdbId: 680, posterPath: 'https://image.tmdb.org/t/p/w185/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg', imdbRating: 8.8 },
      { title: 'Underground', year: 1995, tmdbId: 11902, posterPath: 'https://image.tmdb.org/t/p/w185/h8N6y13t4VusrDdH5PzTkwvBvgN.jpg', imdbRating: 8.0 },
      { title: 'Secrets & Lies', year: 1996, tmdbId: 11159, posterPath: 'https://image.tmdb.org/t/p/w185/zQBuRQ3hrLhkEsXcxteUxuxLrvs.jpg', imdbRating: 8.0 },
      { title: 'The Eel', year: 1997, tmdbId: 20506, posterPath: 'https://image.tmdb.org/t/p/w185/3TEzcwdF3DPeO8uSPmCfBBUhgNp.jpg', imdbRating: 7.3 },
      { title: 'Taste of Cherry', year: 1997, tmdbId: 30020, posterPath: 'https://image.tmdb.org/t/p/w185/vgPwjgbSdbYWrS1ty8TIZtmi6Tn.jpg', imdbRating: 7.7 },
      { title: 'Eternity and a Day', year: 1998, tmdbId: 24858, posterPath: 'https://image.tmdb.org/t/p/w185/wH8sfLJCqNjsIw8zkXpvxdSzj60.jpg', imdbRating: 7.8 },
      { title: 'Rosetta', year: 1999, tmdbId: 11489, posterPath: 'https://image.tmdb.org/t/p/w185/buwLjQPPA9FaATvKzeAppLXiGMB.jpg', imdbRating: 7.4 },
      { title: 'Dancer in the Dark', year: 2000, tmdbId: 16, posterPath: 'https://image.tmdb.org/t/p/w185/pWzOfTJRZHPNO1VNrMnNFqRcJwg.jpg', imdbRating: 7.9 },
      { title: 'The Son\'s Room', year: 2001, tmdbId: 11447, posterPath: 'https://image.tmdb.org/t/p/w185/e9s1Hvw9TcVZspbkq2V8Bmvhky1.jpg', imdbRating: 7.3 },
      { title: 'The Pianist', year: 2002, tmdbId: 423, posterPath: 'https://image.tmdb.org/t/p/w185/2hFvxCCWrTmCYwfy7yum0GKRi3Y.jpg', imdbRating: 8.5 },
      { title: 'Elephant', year: 2003, tmdbId: 1807, posterPath: 'https://image.tmdb.org/t/p/w185/1a4VU9z2hxEvugHMK7VsobB9xTX.jpg', imdbRating: 7.1 },
      { title: 'Fahrenheit 9/11', year: 2004, tmdbId: 1777, posterPath: 'https://image.tmdb.org/t/p/w185/9Fha6OFqFBL9bPRLJPhJFmAwib6.jpg', imdbRating: 7.5 },
      { title: 'The Child', year: 2005, tmdbId: 11490, posterPath: 'https://image.tmdb.org/t/p/w185/dk7ZpsVKLt2nwjQZZIde0WP4oQV.jpg', imdbRating: 7.4 },
      { title: 'The Wind That Shakes the Barley', year: 2006, tmdbId: 1116, posterPath: 'https://image.tmdb.org/t/p/w185/yCb4LweL6U7KTgSda3Wb7vHiA9J.jpg', imdbRating: 7.5 },
      { title: '4 Months, 3 Weeks and 2 Days', year: 2007, tmdbId: 2009, posterPath: 'https://image.tmdb.org/t/p/w185/x0WKyEQD5GHnczhkKACAaWtPjFr.jpg', imdbRating: 7.9 },
      { title: 'The Class', year: 2008, tmdbId: 8841, posterPath: 'https://image.tmdb.org/t/p/w185/8yFgK1YgfrnbsRXTg4Hko98nIUt.jpg', imdbRating: 7.5 },
      { title: 'The White Ribbon', year: 2009, tmdbId: 37903, posterPath: 'https://image.tmdb.org/t/p/w185/rb9FNjaJ2mtDJQD3CtPHrTpT8yO.jpg', imdbRating: 7.8 },
      { title: 'Uncle Boonmee Who Can Recall His Past Lives', year: 2010, tmdbId: 38368, posterPath: 'https://image.tmdb.org/t/p/w185/kPFkC9EBvllCIuDTR7A0DSEK6gJ.jpg', imdbRating: 6.7 },
      { title: 'The Tree of Life', year: 2011, tmdbId: 8967, posterPath: 'https://image.tmdb.org/t/p/w185/l8cwuB5WJSoj4uMAsnzuHBOMaSJ.jpg', imdbRating: 6.8 },
      { title: 'Amour', year: 2012, tmdbId: 86837, posterPath: 'https://image.tmdb.org/t/p/w185/19hyCudualHxCD0GrEngqsi0wBF.jpg', imdbRating: 7.9 },
      { title: 'Blue Is the Warmest Color', year: 2013, tmdbId: 152584, posterPath: 'https://image.tmdb.org/t/p/w185/kgUk1wti2cvrptIgUz0VTAtSF6w.jpg', imdbRating: 7.6 },
      { title: 'Winter Sleep', year: 2014, tmdbId: 265169, posterPath: 'https://image.tmdb.org/t/p/w185/95j83qOqH3Ivz4RYkaSjGT0VSNr.jpg', imdbRating: 8.0 },
      { title: 'Dheepan', year: 2015, tmdbId: 314402, posterPath: 'https://image.tmdb.org/t/p/w185/80wJKQZYa9FHrxfaTVxXePmXni7.jpg', imdbRating: 7.2 },
      { title: 'I, Daniel Blake', year: 2016, tmdbId: 374473, posterPath: 'https://image.tmdb.org/t/p/w185/nu3WVABXz2W85N6JXTZOT1aWS3b.jpg', imdbRating: 7.8 },
      { title: 'The Square', year: 2017, tmdbId: 401246, posterPath: 'https://image.tmdb.org/t/p/w185/pefcv5VNspSK4Dt8doei5bJmmln.jpg', imdbRating: 7.1 },
      { title: 'Shoplifters', year: 2018, tmdbId: 505192, posterPath: 'https://image.tmdb.org/t/p/w185/4nfRUOv3LX5zLn98WS1WqVBk9E9.jpg', imdbRating: 7.9 },
      { title: 'Parasite', year: 2019, tmdbId: 496243, posterPath: 'https://image.tmdb.org/t/p/w185/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', imdbRating: 8.5 },
      { title: 'Titane', year: 2021, tmdbId: 630240, posterPath: 'https://image.tmdb.org/t/p/w185/mBlpouG3gqB8WLdP65LCOXb3jFb.jpg', imdbRating: 6.4 },
      { title: 'Triangle of Sadness', year: 2022, tmdbId: 497828, posterPath: 'https://image.tmdb.org/t/p/w185/k9eLozCgCed5FGTSdHu0bBElAV8.jpg', imdbRating: 7.2 },
      { title: 'Anatomy of a Fall', year: 2023, tmdbId: 915935, posterPath: 'https://image.tmdb.org/t/p/w185/1ho0d4LNZw3Y0voeKmSvPSgJOJ2.jpg', imdbRating: 7.6 },
      { title: 'Anora', year: 2024, tmdbId: 1064213, posterPath: 'https://image.tmdb.org/t/p/w185/cgXk2tNYhJZLXdBDO5DidAVzQ82.jpg', imdbRating: 7.4 },
      { title: 'It Was Just an Accident', year: 2025, tmdbId: 1456349, posterPath: 'https://image.tmdb.org/t/p/w185/eNYGj2DG3n8OrVPTfYunpPW9uas.jpg', imdbRating: 7.4 },
      { title: 'Fjord', year: 2026, tmdbId: 1401459, posterPath: 'https://image.tmdb.org/t/p/w185/3PPPIeSdeivjUn3O9RahGiaJ9b8.jpg', imdbRating: 7.5 },
    ],
    faqs: [
      {
        q: 'Which film won the Palme d\'Or most recently?',
        a: [
          'Fjord, directed by Cristian Mungiu, won the Palme d\'Or at the 79th Cannes Film Festival in May 2026. It is his second: he also won in 2007 with 4 Months, 3 Weeks and 2 Days, which is on this list too. The next winner will be named at the 80th festival in 2027.',
        ],
      },
      {
        q: 'How many films are on this checklist?',
        a: [
          'Thirty-eight. The jury shared the prize twice in these years, in 1993 (Farewell My Concubine and The Piano) and in 1997 (The Eel and Taste of Cherry), and no Palme d\'Or was awarded in 2020, when the festival was cancelled because of the pandemic.',
        ],
      },
      {
        q: 'Which directors won the Palme d\'Or twice in these years?',
        a: [
          'Five: Jean-Pierre and Luc Dardenne (Rosetta and The Child), Ken Loach (The Wind That Shakes the Barley and I, Daniel Blake), Michael Haneke (The White Ribbon and Amour), Ruben Östlund (The Square and Triangle of Sadness) and Cristian Mungiu (4 Months, 3 Weeks and 2 Days and Fjord).',
        ],
      },
    ],
  },
  {
    slug: 'golden-lion-winners',
    title: 'Every Venice Golden Lion winner since 1990: a checklist | I Like Movies',
    metaDescription:
      'All 39 Golden Lion winners of the Venice Film Festival since 1990, from Rosencrantz & Guildenstern Are Dead to Woman Unknown, with a box to tick for each film you have seen.',
    h1: 'Every Golden Lion winner since 1990, as a checklist',
    intro: [
      'The Golden Lion is the top prize of the Venice Film Festival, the oldest film festival in the world. This checklist holds every winner since Rosencrantz & Guildenstern Are Dead in 1990, 39 films up to Woman Unknown, which won at the 83rd festival in September 2026.',
      'Tick the films you have seen and the page keeps the count. Your ticks are kept in this browser on this device and are never sent to us. IMDb ratings are from IMDb’s own data as of December 8, 2026.',
    ],
    appNote:
      'The same list is a set in the I Like Movies app, called Venice Golden Lion: open the Discover tab and look under Curated. Every film you mark as watched or rate in the app counts toward it, and your progress follows your account to every device you sign in on.',
    listHeading: 'The winners, 1990 to 2026',
    // Brokeback Mountain's Ennis and Jack by the truck; 15% keeps both faces
    // and hats whole at 1920.
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/vXzqV2RtJlT9WhNEM4NYWCEC6ZI.jpg',
    heroPosition: 'center 15%',
    published: '2026-12-08',
    modified: '2026-12-08',
    items: [
      { title: 'Rosencrantz & Guildenstern Are Dead', year: 1990, tmdbId: 18971, posterPath: 'https://image.tmdb.org/t/p/w185/6RI9sYpRxIdqlmsF6kBOiF7Bxug.jpg', imdbRating: 7.3 },
      { title: 'Close to Eden', year: 1991, tmdbId: 36346, posterPath: 'https://image.tmdb.org/t/p/w185/zYenMsWvXEfjm95kkKmnBspylqc.jpg', imdbRating: 7.5 },
      { title: 'The Story of Qiu Ju', year: 1992, tmdbId: 38143, posterPath: 'https://image.tmdb.org/t/p/w185/5yYnTVXuLBjFQ91k2FnSWcwNn3x.jpg', imdbRating: 7.5 },
      { title: 'Short Cuts', year: 1993, tmdbId: 695, posterPath: 'https://image.tmdb.org/t/p/w185/mbNTvbtWfV4soyErimDTdX67OAr.jpg', imdbRating: 7.6 },
      { title: 'Three Colors: Blue', year: 1993, tmdbId: 108, posterPath: 'https://image.tmdb.org/t/p/w185/33wsWxzsNstI8N7dvuwzFmj1qBd.jpg', imdbRating: 7.8 },
      { title: 'Before the Rain', year: 1994, tmdbId: 19155, posterPath: 'https://image.tmdb.org/t/p/w185/e3oPylXb2nnoE5fVLaehi1Jaxsa.jpg', imdbRating: 7.8 },
      { title: 'Vive L\'Amour', year: 1994, tmdbId: 11985, posterPath: 'https://image.tmdb.org/t/p/w185/w5fAXsJaguGtLYLNAE2imEJnQxS.jpg', imdbRating: 7.3 },
      { title: 'Cyclo', year: 1995, tmdbId: 36266, posterPath: 'https://image.tmdb.org/t/p/w185/mdOsnSVTLwHMEH1juOLMiwXcO5o.jpg', imdbRating: 7.1 },
      { title: 'Michael Collins', year: 1996, tmdbId: 1770, posterPath: 'https://image.tmdb.org/t/p/w185/brIBbU6t9glEGAKRTJ4PMj9OiDC.jpg', imdbRating: 7.1 },
      { title: 'Fireworks', year: 1997, tmdbId: 5910, posterPath: 'https://image.tmdb.org/t/p/w185/bWIo1nDJnSyGJvVt8bRw8PHBqo4.jpg', imdbRating: 7.7 },
      { title: 'The Way We Laughed', year: 1998, tmdbId: 58098, posterPath: 'https://image.tmdb.org/t/p/w185/axL1q2ctgUaRG2ek2lZijRqb9Vw.jpg' },
      { title: 'Not One Less', year: 1999, tmdbId: 36210, posterPath: 'https://image.tmdb.org/t/p/w185/eERKaWCIRh3a8rPjUu1z34OYZD8.jpg', imdbRating: 7.7 },
      { title: 'The Circle', year: 2000, tmdbId: 13898, posterPath: 'https://image.tmdb.org/t/p/w185/dUsPp5vacr3zZqsiquu5TTaApDr.jpg', imdbRating: 7.4 },
      { title: 'Monsoon Wedding', year: 2001, tmdbId: 480, posterPath: 'https://image.tmdb.org/t/p/w185/vCwkv7tYFem0tQ9Duoq2MX7T7Zd.jpg', imdbRating: 7.3 },
      { title: 'The Magdalene Sisters', year: 2002, tmdbId: 8094, posterPath: 'https://image.tmdb.org/t/p/w185/akOnyPsfzcDvCwP3lzY35i2NIha.jpg', imdbRating: 7.7 },
      { title: 'The Return', year: 2003, tmdbId: 11190, posterPath: 'https://image.tmdb.org/t/p/w185/7V8iHBs34cPYw7ohpLqliF9x8Gv.jpg', imdbRating: 7.9 },
      { title: 'Vera Drake', year: 2004, tmdbId: 11109, posterPath: 'https://image.tmdb.org/t/p/w185/556fElboCLlEmP8UULaYosU45Bc.jpg', imdbRating: 7.6 },
      { title: 'Brokeback Mountain', year: 2005, tmdbId: 142, posterPath: 'https://image.tmdb.org/t/p/w185/aByfQOQBNa4CMFwIgq3QrqY2ZHh.jpg', imdbRating: 7.7 },
      { title: 'Still Life', year: 2006, tmdbId: 2346, posterPath: 'https://image.tmdb.org/t/p/w185/pJYBqUk9zZ3lotYo4711HqWh8QE.jpg', imdbRating: 7.3 },
      { title: 'Lust, Caution', year: 2007, tmdbId: 4588, posterPath: 'https://image.tmdb.org/t/p/w185/6c1tqfJEBuIyhQC19SLlLQAUAvJ.jpg', imdbRating: 7.5 },
      { title: 'The Wrestler', year: 2008, tmdbId: 12163, posterPath: 'https://image.tmdb.org/t/p/w185/7QH5p5BF582k6qHufCKjftfkqWH.jpg', imdbRating: 7.9 },
      { title: 'Lebanon', year: 2009, tmdbId: 32084, posterPath: 'https://image.tmdb.org/t/p/w185/ulWjW1KhMLHwWJ97593reBhnXlv.jpg', imdbRating: 6.9 },
      { title: 'Somewhere', year: 2010, tmdbId: 39210, posterPath: 'https://image.tmdb.org/t/p/w185/zOf1sdfF4eH3CVRCpmRO5ugVGdo.jpg', imdbRating: 6.3 },
      { title: 'Faust', year: 2011, tmdbId: 77560, posterPath: 'https://image.tmdb.org/t/p/w185/8jH8wVLNZ24QVxm5IEByWpsmHXJ.jpg', imdbRating: 6.5 },
      { title: 'Pieta', year: 2012, tmdbId: 123377, posterPath: 'https://image.tmdb.org/t/p/w185/cI9SXHxBsEF0cgUTZKDDaPC0ozT.jpg', imdbRating: 7.1 },
      { title: 'Sacro GRA', year: 2013, tmdbId: 216790, posterPath: 'https://image.tmdb.org/t/p/w185/7vsmiudJxiYYQWlnv6OmMT3tH9E.jpg', imdbRating: 6.3 },
      { title: 'A Pigeon Sat on a Branch Reflecting on Existence', year: 2014, tmdbId: 110390, posterPath: 'https://image.tmdb.org/t/p/w185/h2uRIr0fNpZbTGH5youi7MDRL2T.jpg', imdbRating: 6.9 },
      { title: 'From Afar', year: 2015, tmdbId: 352162, posterPath: 'https://image.tmdb.org/t/p/w185/6oiFKfj7cwRV5MYtyQUiPEseaXm.jpg', imdbRating: 6.6 },
      { title: 'The Woman Who Left', year: 2016, tmdbId: 408542, posterPath: 'https://image.tmdb.org/t/p/w185/vKBkoUW62DLZjo7ctJRflRTXe67.jpg', imdbRating: 7.1 },
      { title: 'The Shape of Water', year: 2017, tmdbId: 399055, posterPath: 'https://image.tmdb.org/t/p/w185/9zfwPffUXpBrEP26yp0q1ckXDcj.jpg', imdbRating: 7.3 },
      { title: 'Roma', year: 2018, tmdbId: 426426, posterPath: 'https://image.tmdb.org/t/p/w185/dtIIyQyALk57ko5bjac7hi01YQ.jpg', imdbRating: 7.6 },
      { title: 'Joker', year: 2019, tmdbId: 475557, posterPath: 'https://image.tmdb.org/t/p/w185/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', imdbRating: 8.3 },
      { title: 'Nomadland', year: 2020, tmdbId: 581734, posterPath: 'https://image.tmdb.org/t/p/w185/8Vc5EOUEIF1EUXuX9eLFf7BvN3P.jpg', imdbRating: 7.3 },
      { title: 'Happening', year: 2021, tmdbId: 793998, posterPath: 'https://image.tmdb.org/t/p/w185/f2lTAmLYpWpd8JxtJrMXFFGV9gZ.jpg', imdbRating: 7.4 },
      { title: 'All the Beauty and the Bloodshed', year: 2022, tmdbId: 1004663, posterPath: 'https://image.tmdb.org/t/p/w185/cvO51xxtIUHc5w5ZgFsigiFaUaO.jpg', imdbRating: 7.5 },
      { title: 'Poor Things', year: 2023, tmdbId: 792307, posterPath: 'https://image.tmdb.org/t/p/w185/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg', imdbRating: 7.7 },
      { title: 'The Room Next Door', year: 2024, tmdbId: 1088514, posterPath: 'https://image.tmdb.org/t/p/w185/qMibLyArrlBJ87AoqQBeVaFeRXp.jpg', imdbRating: 6.7 },
      { title: 'Father Mother Sister Brother', year: 2025, tmdbId: 1159206, posterPath: 'https://image.tmdb.org/t/p/w185/96O3Ol3f2veMxAxYqsML8rOumB9.jpg', imdbRating: 6.5 },
      { title: 'Woman Unknown', year: 2026, tmdbId: 1511780, posterPath: 'https://image.tmdb.org/t/p/w185/ly8Zf4McOMane0caBwnmuft6TTM.jpg' },
    ],
    faqs: [
      {
        q: 'Which film won the Golden Lion most recently?',
        a: [
          'Woman Unknown, directed by May el-Toukhy, won the Golden Lion at the 83rd Venice Film Festival in September 2026. The next winner will be named at the 84th festival in 2027.',
        ],
      },
      {
        q: 'How many films are on this checklist?',
        a: [
          'Thirty-nine: one winner for each festival from 1990 to 2026, plus two years when the jury shared the prize, 1993 (Short Cuts and Three Colors: Blue) and 1994 (Before the Rain and Vive L\'Amour).',
        ],
      },
      {
        q: 'Which Golden Lion winners also won Best Picture at the Oscars?',
        a: [
          'Two films on this list won both: The Shape of Water (2017) and Nomadland (2020). Both are also on our checklist of every Oscar Best Picture winner.',
        ],
      },
    ],
  },
  {
    slug: 'golden-bear-winners',
    title: 'Every Berlin Golden Bear winner since 1990: a checklist | I Like Movies',
    metaDescription:
      'All 40 Golden Bear winners of the Berlin International Film Festival since 1990, from Music Box to Yellow Letters, with a box to tick for each film you have seen.',
    h1: 'Every Golden Bear winner since 1990, as a checklist',
    intro: [
      'The Golden Bear is the top prize of the Berlin International Film Festival, the Berlinale, held every February. This checklist holds every winner since 1990, when Music Box and Larks on a String shared the prize, 40 films up to Yellow Letters, which won at the 76th festival in February 2026.',
      'Tick the films you have seen and the page keeps the count. Your ticks are kept in this browser on this device and are never sent to us. IMDb ratings are from IMDb’s own data as of December 8, 2026.',
    ],
    appNote:
      'The same list is a set in the I Like Movies app, called Berlin Golden Bear: open the Discover tab and look under Curated. Every film you mark as watched or rate in the app counts toward it, and your progress follows your account to every device you sign in on.',
    listHeading: 'The winners, 1990 to 2026',
    // Spirited Away's Chihiro and Haku; the default centred crop keeps both
    // faces whole at every width.
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/mSDsSDwaP3E7dEfUPWy4J0djt4O.jpg',
    published: '2026-12-08',
    modified: '2026-12-08',
    items: [
      { title: 'Music Box', year: 1989, tmdbId: 2263, posterPath: 'https://image.tmdb.org/t/p/w185/iHumUQOIJWWx6x77fOcB2PVBu53.jpg', imdbRating: 7.4 },
      { title: 'Larks on a String', year: 1990, tmdbId: 12078, posterPath: 'https://image.tmdb.org/t/p/w185/iyM7dduKJFIH8Ybydp7HYCbd5lI.jpg', imdbRating: 7.3 },
      { title: 'The House of Smiles', year: 1991, tmdbId: 148757, posterPath: 'https://image.tmdb.org/t/p/w185/cBhYGT6qFEDZAtB8hEjPb1hzJAC.jpg' },
      { title: 'Grand Canyon', year: 1991, tmdbId: 13697, posterPath: 'https://image.tmdb.org/t/p/w185/gpqLukoUXAXkyMZ0jPSuAbWf5Nx.jpg', imdbRating: 6.8 },
      { title: 'Women from the Lake of Scented Souls', year: 1993, tmdbId: 162841, posterPath: 'https://image.tmdb.org/t/p/w185/ia8HCqjRhto8lvtRY7pVFsJVjOO.jpg' },
      { title: 'The Wedding Banquet', year: 1993, tmdbId: 9261, posterPath: 'https://image.tmdb.org/t/p/w185/arWCA8lg0rbdlwHUMvI46LNDhnL.jpg', imdbRating: 7.6 },
      { title: 'In the Name of the Father', year: 1993, tmdbId: 7984, posterPath: 'https://image.tmdb.org/t/p/w185/5HaQacOMOjA2wX1XnwnDd2VaXCf.jpg', imdbRating: 8.1 },
      { title: 'Fresh Bait', year: 1995, tmdbId: 38414, posterPath: 'https://image.tmdb.org/t/p/w185/86hFBxrciPyuhCcZis5gBndKWJB.jpg', imdbRating: 6.8 },
      { title: 'Sense and Sensibility', year: 1995, tmdbId: 4584, posterPath: 'https://image.tmdb.org/t/p/w185/cBK2yL3HqhFvIVd7lLtazWlRZPR.jpg', imdbRating: 7.7 },
      { title: 'The People vs. Larry Flynt', year: 1996, tmdbId: 1630, posterPath: 'https://image.tmdb.org/t/p/w185/sAgHn7ys6TiVXBDTZ0UBEjinIUk.jpg', imdbRating: 7.3 },
      { title: 'Central Station', year: 1998, tmdbId: 666, posterPath: 'https://image.tmdb.org/t/p/w185/zJvp7XjQ2LhPbDVYhFXyucs40vR.jpg', imdbRating: 8.0 },
      { title: 'The Thin Red Line', year: 1998, tmdbId: 8741, posterPath: 'https://image.tmdb.org/t/p/w185/seMydAaoxQP6F0xbE1jOcTmn5Jr.jpg', imdbRating: 7.6 },
      { title: 'Magnolia', year: 1999, tmdbId: 334, posterPath: 'https://image.tmdb.org/t/p/w185/tpfC325Jk6S38VTe5dDWjWtoyxr.jpg', imdbRating: 8.0 },
      { title: 'Intimacy', year: 2001, tmdbId: 11845, posterPath: 'https://image.tmdb.org/t/p/w185/aiPhBVo2eNhuPw5Pezx4BHagvUx.jpg', imdbRating: 6.0 },
      { title: 'Spirited Away', year: 2001, tmdbId: 129, posterPath: 'https://image.tmdb.org/t/p/w185/jUo8cNmU400WtZiJss45HNXlQ2e.jpg', imdbRating: 8.6 },
      { title: 'Bloody Sunday', year: 2002, tmdbId: 4107, posterPath: 'https://image.tmdb.org/t/p/w185/oqdQMDJucR7R0ol0LFvzmqcDyEb.jpg', imdbRating: 7.6 },
      { title: 'In This World', year: 2003, tmdbId: 36791, posterPath: 'https://image.tmdb.org/t/p/w185/denzE2tZc3TZ95vQNK3rKo0iDHn.jpg', imdbRating: 7.3 },
      { title: 'Head-On', year: 2004, tmdbId: 363, posterPath: 'https://image.tmdb.org/t/p/w185/9L5BBJiXZss58EBcbw0l4holdzZ.jpg', imdbRating: 7.8 },
      { title: 'U-Carmen eKhayelitsha', year: 2005, tmdbId: 79706, posterPath: 'https://image.tmdb.org/t/p/w185/iqF0rpEqVefmQYV0qXLUvYns0Yw.jpg' },
      { title: 'Grbavica: The Land of My Dreams', year: 2006, tmdbId: 317, posterPath: 'https://image.tmdb.org/t/p/w185/hzLRMGaQ9v3QDMSimCE12aBtJzG.jpg', imdbRating: 7.2 },
      { title: 'Tuya\'s Marriage', year: 2006, tmdbId: 2694, posterPath: 'https://image.tmdb.org/t/p/w185/5IB4S4ybJfZscB9GZQfyJA6eW4U.jpg', imdbRating: 7.2 },
      { title: 'Elite Squad', year: 2007, tmdbId: 7347, posterPath: 'https://image.tmdb.org/t/p/w185/lwIXz785N2fXi8hsBr1IXciFlkM.jpg', imdbRating: 8.0 },
      { title: 'The Milk of Sorrow', year: 2009, tmdbId: 28644, posterPath: 'https://image.tmdb.org/t/p/w185/bdg1wZ76HSVEtEKh7FUXYGqW9nW.jpg', imdbRating: 6.7 },
      { title: 'Honey', year: 2010, tmdbId: 44160, posterPath: 'https://image.tmdb.org/t/p/w185/1zeG8HGIJI4ae9SI7SGHhHc7pzG.jpg', imdbRating: 7.1 },
      { title: 'A Separation', year: 2011, tmdbId: 60243, posterPath: 'https://image.tmdb.org/t/p/w185/xQadpnoLokxzN3hRpCPbBGpxsiz.jpg', imdbRating: 8.3 },
      { title: 'Caesar Must Die', year: 2012, tmdbId: 96821, posterPath: 'https://image.tmdb.org/t/p/w185/jrtCezCf08Kuk1I9D14vy3ZmfA4.jpg', imdbRating: 7.2 },
      { title: 'Child\'s Pose', year: 2013, tmdbId: 160118, posterPath: 'https://image.tmdb.org/t/p/w185/eS7eDNgdk9UHbY8ZY3A5w4aI824.jpg', imdbRating: 7.3 },
      { title: 'Black Coal, Thin Ice', year: 2014, tmdbId: 255756, posterPath: 'https://image.tmdb.org/t/p/w185/3vVcDI8r2KOcsBFwu6Kyx6ntmqp.jpg', imdbRating: 6.7 },
      { title: 'Taxi', year: 2015, tmdbId: 320006, posterPath: 'https://image.tmdb.org/t/p/w185/lY2RW6pxRYyPmrgUF0rjqbeAnTu.jpg', imdbRating: 7.3 },
      { title: 'Fire at Sea', year: 2016, tmdbId: 377151, posterPath: 'https://image.tmdb.org/t/p/w185/fKZCS6IBTyGX7Sl67eMLSGHFsQn.jpg', imdbRating: 6.7 },
      { title: 'On Body and Soul', year: 2017, tmdbId: 436343, posterPath: 'https://image.tmdb.org/t/p/w185/uguWEoZelSSckxgiQctlkZ6gpfU.jpg', imdbRating: 7.5 },
      { title: 'Touch Me Not', year: 2018, tmdbId: 499155, posterPath: 'https://image.tmdb.org/t/p/w185/tcz5rD4ChAqNiYDwmoa8yVyRsOY.jpg', imdbRating: 5.5 },
      { title: 'Synonyms', year: 2019, tmdbId: 501590, posterPath: 'https://image.tmdb.org/t/p/w185/4Jh2h0XsUBFxxeRgDUdfrDjVgFz.jpg', imdbRating: 6.3 },
      { title: 'There Is No Evil', year: 2020, tmdbId: 667935, posterPath: 'https://image.tmdb.org/t/p/w185/AmMUP11ZWRqR08DmyigNmbG8Sit.jpg', imdbRating: 7.5 },
      { title: 'Bad Luck Banging or Loony Porn', year: 2021, tmdbId: 790496, posterPath: 'https://image.tmdb.org/t/p/w185/zUTkjET8VUwvbvSHtn0Lou7xwyZ.jpg', imdbRating: 6.5 },
      { title: 'Alcarràs', year: 2022, tmdbId: 804251, posterPath: 'https://image.tmdb.org/t/p/w185/3nqXPBmlxbX5BC4FNWixpiKOebp.jpg', imdbRating: 7.0 },
      { title: 'On the Adamant', year: 2023, tmdbId: 1070449, posterPath: 'https://image.tmdb.org/t/p/w185/g4j8NiY6JZ6zHdWktCbPHaCG1HJ.jpg', imdbRating: 6.8 },
      { title: 'Dahomey', year: 2024, tmdbId: 1101256, posterPath: 'https://image.tmdb.org/t/p/w185/9d8KvJ3OjUq9rwuM743QPQO48aL.jpg', imdbRating: 6.7 },
      { title: 'Dreams', year: 2024, tmdbId: 1228682, posterPath: 'https://image.tmdb.org/t/p/w185/ctBhKsd2AGlubApDf7VogbFKRlG.jpg', imdbRating: 7.2 },
      { title: 'Yellow Letters', year: 2026, tmdbId: 1315657, posterPath: 'https://image.tmdb.org/t/p/w185/8Sxp3QIdamyoAfgLsUaGCQ1Z1ID.jpg', imdbRating: 7.2 },
    ],
    faqs: [
      {
        q: 'Which film won the Golden Bear most recently?',
        a: [
          'Yellow Letters, directed by İlker Çatak, won the Golden Bear at the 76th Berlinale in February 2026. The next winner will be named at the 77th festival in 2027.',
        ],
      },
      {
        q: 'How many films are on this checklist?',
        a: [
          'Forty: one winner for each festival from 1990 to 2026, plus three years when the jury shared the prize, 1990 (Music Box and Larks on a String), 1993 (Women from the Lake of Scented Souls and The Wedding Banquet) and 2002 (Spirited Away and Bloody Sunday).',
        ],
      },
      {
        q: 'Why do some films show the year before their festival?',
        a: [
          'The year beside each film is the year it was first released, which is how the app lists it. The Berlinale takes place in February, so a film released late the year before can still win there: Spirited Away, released in Japan in 2001, won in 2002, and Dreams, from 2024, won in 2025. That is why some years show more than one film and others none.',
        ],
      },
    ],
  },
];
