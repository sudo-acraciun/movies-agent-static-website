// Copy for the /list/ pages: one entry per /list/<slug> page, rendered by
// ListiclePage.astro via src/pages/list/[slug].astro, and listed
// automatically on /guides.
//
// Same contract as watchOrders.ts: one source of truth, FAQs render twice
// (visible markup + FAQPage JSON-LD) and must never drift, and the visible
// list order IS the ItemList order.
//
// Editorial rules on top of the site-wide ones (no em dashes, only true
// claims): rankings are data, not taste. A ranked list sorts by TMDB user
// score (the database the app itself runs on, already attributed in the
// footer), states its as-of date in the intro, and breaks ties by release
// year, older first. Scores are fetched from the TMDB API, never guessed.
// No streaming-availability claims (region-dependent and they rot); blurbs
// are one specific descriptive sentence, never filler praise.

import type { PageDates } from './schema';

export type ListEntry = {
  title: string;
  year: number;
  /**
   * TMDB user score (one decimal) at the as-of date stated in the intro.
   * Present on every item of a score-ranked list; the sort controls only
   * render when the whole list carries it.
   */
  tmdbScore?: number;
  /**
   * IMDb rating (one decimal) from IMDb's own daily `title.ratings.tsv.gz`, at
   * the as-of date stated in the intro. Display only: it never ranks or sorts.
   */
  imdbRating?: number;
  /**
   * Heading of the group this film belongs to on an unranked, scoreless list
   * (e.g. who you watch with). Consecutive items sharing a group render as one
   * headed grid; the sort controls handle a single grid, so never on a scored list.
   */
  group?: string;
  /** TMDB-verified runtime, rendered as a chip where the length IS the point. */
  runtimeMin?: number;
  /** One specific sentence. What this film is, not that it is good. */
  blurb: string;
  /** TMDB id, provenance for the baked poster (resolved out-of-band, never guessed). */
  tmdbId?: number;
  /** Baked TMDB poster URL (w342). */
  posterPath?: string;
};

export type Listicle = PageDates & {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  /** True renders a numbered ranking; false renders an unranked list. */
  ranked: boolean;
  /** Heading over the list itself. */
  listHeading: string;
  items: ListEntry[];
  /** Top-ranked film's TMDB backdrop (w1280), rendered as the page hero. */
  heroBackdrop?: string;
  /** CSS object-position for the hero crop (e.g. 'center 20%'), judged per
   *  image: one film's backdrop frames its subject differently from another's. */
  heroPosition?: string;
  /** Taller hero band on wide screens, for portrait-shaped stills (ArticleLayout heroTall). */
  heroTall?: boolean;
  /** One paragraph on where the app genuinely helps, rendered before the FAQ. */
  appNote: string;
  /**
   * Optional cross-type links. One renders inline on the browse line under
   * "More lists"; two or more render as a labelled bullet list.
   */
  related?: { href: string; label: string }[];
  faqs: { q: string; a: string[] }[];
};

export const LISTICLES: Listicle[] = [
  {
    // Event page for New Year's Eve: only films where the night drives the
    // story. Hero: Jack Lemmon and Shirley MacLaine in The Apartment (owner pick).
    slug: 'new-years-eve-movies',
    published: '2026-12-03',
    modified: '2026-12-03',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/vRTKNKNWLZ22fAgPa5kY8wT2b1F.jpg',
    heroPosition: 'center 4%',
    title: 'New Year\'s Eve movies: 18 films set on the last night of the year',
    metaDescription:
      'Eighteen New Year\'s Eve movies for romance, a party with friends or a darker countdown, from When Harry Met Sally and The Apartment to Strange Days and The Godfather Part II.',
    h1: 'New Year\'s Eve movies to watch before midnight',
    intro: [
      'New Year\'s Eve is the one night of the year built around a deadline. Films love it for that: a countdown, a kiss that has to happen by midnight, a party where everything left unsaid all year finally comes out.',
      'These 18 films all turn on that night, in three groups of six: romance, a party with friends, and the darker side of the countdown. Inside each group they run oldest first. The IMDb rating beside each title is as of December 3, 2026.',
    ],
    ranked: false,
    listHeading: 'The films, by the kind of night',
    items: [
      {
        group: 'Romance at midnight',
        title: 'Holiday',
        year: 1938,
        tmdbId: 16274,
        imdbRating: 7.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/vTswoixIge9o84NLlWGaWl5lrHO.jpg',
        blurb: 'Cary Grant is engaged into a rich family and falls for the wrong sister, Katharine Hepburn, at her New Year\'s Eve party; George Cukor\'s screwball romance.',
      },
      {
        group: 'Romance at midnight',
        title: 'The Apartment',
        year: 1960,
        tmdbId: 284,
        imdbRating: 8.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/hhSRt1KKfRT0yEhEtRW3qp31JFU.jpg',
        blurb: 'An insurance clerk and the elevator operator his boss is seeing; Billy Wilder runs it from Christmas to New Year\'s Eve, when she leaves a party and runs to his door.',
      },
      {
        group: 'Romance at midnight',
        title: 'When Harry Met Sally...',
        year: 1989,
        tmdbId: 639,
        imdbRating: 7.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/rFOiFUhTMtDetqCGClC9PIgnC1P.jpg',
        blurb: 'Twelve years of friendship and arguing end at a New Year\'s Eve party, with Billy Crystal\'s speech about why he loves Meg Ryan\'s Sally.',
      },
      {
        group: 'Romance at midnight',
        title: 'Bridget Jones\'s Diary',
        year: 2001,
        tmdbId: 634,
        imdbRating: 6.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/olMTi7uCaec9Yr3Ar07D2SIja1G.jpg',
        blurb: 'Opens at a New Year\'s Day turkey curry buffet and a list of resolutions, then follows a year of her diary; Renée Zellweger, Colin Firth and Hugh Grant.',
      },
      {
        group: 'Romance at midnight',
        title: 'In Search of a Midnight Kiss',
        year: 2007,
        tmdbId: 13120,
        imdbRating: 7.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/8CXdyfDOrYo9rQAL21OfSlOKVpC.jpg',
        blurb: 'A heartbroken writer finds a stranger to kiss at midnight through an online ad and walks Los Angeles with her all night; small, black-and-white and much loved by the few who found it.',
      },
      {
        group: 'Romance at midnight',
        title: 'About Time',
        year: 2013,
        tmdbId: 122906,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/ls6zswrOZVhCXQBh96DlbnLBajM.jpg',
        blurb: 'A young man learns he can travel back in time, and the first thing he redoes is a botched New Year\'s Eve kiss; Richard Curtis, with Rachel McAdams and Bill Nighy.',
      },
      {
        group: 'A party with friends',
        title: 'Diner',
        year: 1982,
        tmdbId: 13776,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/2vKIdZ6JkFIzcQeaHg3xtdvOyRO.jpg',
        blurb: 'Friends in Baltimore in the last week of 1959, talking all night at their diner on the way to a New Year\'s Eve wedding; Barry Levinson\'s first film.',
      },
      {
        group: 'A party with friends',
        title: 'Ghostbusters II',
        year: 1989,
        tmdbId: 2978,
        imdbRating: 6.6,
        posterPath: 'https://image.tmdb.org/t/p/w342/iUZPi31KDP0n5ycpycEsvl51BdV.jpg',
        blurb: 'The team gets back together to stop a river of slime and a tyrant in a painting from taking over New York on New Year\'s Eve.',
      },
      {
        group: 'A party with friends',
        title: 'Peter\'s Friends',
        year: 1992,
        tmdbId: 11790,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/8ly4EB83JlOkjBD6wOTU0ReXMQN.jpg',
        blurb: 'University friends reunite at a country house over New Year, ten years after graduation; Kenneth Branagh, Stephen Fry and Emma Thompson.',
      },
      {
        group: 'A party with friends',
        title: 'The Hudsucker Proxy',
        year: 1994,
        tmdbId: 11934,
        imdbRating: 7.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/bp5Kg9iT9oSXsECgDkNJVqvIrxX.jpg',
        blurb: 'A mailroom clerk is made company president as a stock scam and invents the hula hoop; the Coen brothers\' screwball comedy ends at midnight on New Year\'s Eve 1958.',
      },
      {
        group: 'A party with friends',
        title: 'Four Rooms',
        year: 1995,
        tmdbId: 5,
        imdbRating: 6.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/75aHn1NOYXh4M7L5shoeQ6NGykP.jpg',
        blurb: 'Tim Roth as a bellhop on his first New Year\'s Eve shift in a Los Angeles hotel, in four stories from four directors, Quentin Tarantino and Robert Rodriguez among them.',
      },
      {
        group: 'A party with friends',
        title: '200 Cigarettes',
        year: 1999,
        tmdbId: 15256,
        imdbRating: 6.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/ssbx2Mk5ZCJWpXALuP2AdG0GFIT.jpg',
        blurb: 'Twenty-somethings cross New York\'s East Village on New Year\'s Eve 1981 on the way to the same party, Paul Rudd, Kate Hudson and Christina Ricci among them.',
      },
      {
        group: 'When the night turns dark',
        title: 'The Phantom Carriage',
        year: 1921,
        tmdbId: 58129,
        imdbRating: 8.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/yGNekNFaI4SeyDO8C0BkRXM6Byu.jpg',
        blurb: 'A Swedish silent classic built on a legend: the last person to die on New Year\'s Eve must drive Death\'s carriage for the coming year.',
      },
      {
        group: 'When the night turns dark',
        title: 'The Poseidon Adventure',
        year: 1972,
        tmdbId: 551,
        imdbRating: 7.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/rKLuf43xJyLZ0eg57yKKXomMEr1.jpg',
        blurb: 'A tidal wave turns an ocean liner upside down during its New Year\'s Eve party, and a handful of passengers climb up through the hull to escape.',
      },
      {
        group: 'When the night turns dark',
        title: 'The Godfather Part II',
        year: 1974,
        tmdbId: 240,
        imdbRating: 9.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/8a1lJs7mFyGhGhZZDT1azJUoQiZ.jpg',
        blurb: 'Coppola\'s sequel turns on a New Year\'s Eve party in Havana in 1958, the night the government falls and Michael learns who betrayed him.',
      },
      {
        group: 'When the night turns dark',
        title: 'Strange Days',
        year: 1995,
        tmdbId: 281,
        imdbRating: 7.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/rY5BrDRcYAKE0BYmmT66YG6Uy5Q.jpg',
        blurb: 'Kathryn Bigelow\'s thriller about a dealer in recorded memories, set in Los Angeles over the last two days of 1999.',
      },
      {
        group: 'When the night turns dark',
        title: 'Boogie Nights',
        year: 1997,
        tmdbId: 4995,
        imdbRating: 7.9,
        posterPath: 'https://image.tmdb.org/t/p/w342/wnE24UPCPQsQnbBOu4zVE2qaDNm.jpg',
        blurb: 'Paul Thomas Anderson\'s story of the 1970s adult film business, which turns at a New Year\'s Eve party as 1979 becomes 1980.',
      },
      {
        group: 'When the night turns dark',
        title: 'Happy New Year, Colin Burstead',
        year: 2018,
        tmdbId: 497863,
        imdbRating: 6.4,
        posterPath: 'https://image.tmdb.org/t/p/w342/l1RtxOgL3AKb6NY61nWlewmyqpP.jpg',
        blurb: 'Ben Wheatley\'s family drama about a New Year\'s Eve party in a rented country house, and the estranged brother who turns up.',
      },
    ],
    appNote:
      'Hosting on the night? In I Like Movies, the free iPhone and Android app behind this page, put the shortlist on your watch group\'s Watch next list and ask the assistant to pick one for the whole room.',
    related: [
      {
        href: '/list/christmas-movies-to-watch-together',
        label: 'Christmas movies to watch together',
      },
      {
        href: '/what-to-watch-together',
        label: 'How to decide what to watch together without losing the evening',
      },
    ],
    faqs: [
      {
        q: 'What is the best New Year\'s Eve movie?',
        a: [
          'By IMDb rating, The Godfather Part II (9.0) has the most famous New Year\'s Eve scene. Of the films set almost entirely on that night, The Phantom Carriage (8.0) is the highest rated.',
        ],
      },
      {
        q: 'What is the most romantic New Year\'s Eve movie?',
        a: [
          'When Harry Met Sally..., for the speech at the party. The Apartment and Holiday are the classics that end on the same night, and In Search of a Midnight Kiss is the small one people keep discovering.',
        ],
      },
      {
        q: 'What movie should I put on at a New Year\'s Eve party?',
        a: [
          'Something that survives being talked over: Ghostbusters II, Four Rooms or The Hudsucker Proxy. If the room wants a classic, The Poseidon Adventure is a New Year\'s Eve party that goes very wrong.',
        ],
      },
      {
        q: 'Which movies take place entirely on New Year\'s Eve?',
        a: [
          'Of the films here, In Search of a Midnight Kiss, 200 Cigarettes, Four Rooms and Happy New Year, Colin Burstead all happen on that one night, and The Phantom Carriage is told on it through flashbacks. Strange Days covers the last two days of 1999.',
        ],
      },
      {
        q: 'Does I Like Movies have a New Year theme?',
        a: [
          'Yes. The app\'s weekly theme on December 31 is Coming-of-Age, a fresh start told through 21 films about growing up, led by Boyhood.',
        ],
      },
    ],
  },
  {
    // Event page for the Bond casting (Nov 16, 2026). Three groups, release
    // order inside each. Hero: the announcement still from TMDB's Untitled
    // James Bond Film (owner pick); portrait-shaped, so it needs heroTall.
    slug: 'robert-pattinson-movies',
    published: '2026-12-03',
    modified: '2026-12-03',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/sqhvdEsWHrTcO5XURlCJcSBMMBZ.jpg',
    heroPosition: 'center 10%',
    heroTall: true,
    title: 'Robert Pattinson movies: where to start with the next James Bond',
    metaDescription:
      'Robert Pattinson is the next James Bond. Eighteen of his films to watch first, from Twilight and The Batman to Good Time and The Lighthouse, plus Dune: Part Three.',
    h1: 'Robert Pattinson, the next Bond: where to start with his films',
    intro: [
      'On November 16, 2026, Amazon MGM Studios named Robert Pattinson as the new James Bond, succeeding Daniel Craig, with Denis Villeneuve directing. The film has no title or release date yet. You can see him sooner: he plays Scytale in Dune: Part Three, in cinemas from December 18.',
      'He has had two careers in one. The first was the big franchises, from Harry Potter to Twilight. The second, after Twilight, was a run of one-of-a-kind films with directors such as the Safdie brothers, Claire Denis and Robert Eggers. Six of each are here, plus six hidden gems most people missed, in release order inside each group. The IMDb rating beside each title is as of December 3, 2026.',
    ],
    ranked: false,
    listHeading: 'His films, in three groups',
    items: [
      {
        group: 'The big films',
        title: 'Harry Potter and the Goblet of Fire',
        year: 2005,
        tmdbId: 674,
        imdbRating: 7.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/fECBtHlr0RB3foNHDiCBXeg9Bv9.jpg',
        blurb: 'As Cedric Diggory, the Hogwarts champion in the Triwizard Tournament; the first time most of the world saw him.',
      },
      {
        group: 'The big films',
        title: 'Twilight',
        year: 2008,
        tmdbId: 8966,
        imdbRating: 5.4,
        posterPath: 'https://image.tmdb.org/t/p/w342/3Gkb6jm6962ADUPaCBqzz9CTbn9.jpg',
        blurb: 'As Edward Cullen, a 108-year-old vampire in a small Pacific Northwest town; the role that made him famous overnight, and the one the second group answers.',
      },
      {
        group: 'The big films',
        title: 'Tenet',
        year: 2020,
        tmdbId: 577922,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/rrKH3VhHssGTCfPuaEQkxvEoElv.jpg',
        blurb: 'As Neil, the calm, well-dressed partner in Christopher Nolan\'s time-inverting spy film; the closest thing here to a Bond audition.',
      },
      {
        group: 'The big films',
        title: 'The Batman',
        year: 2022,
        tmdbId: 414906,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/74xTEgt7R36Fpooo50r9T25onhq.jpg',
        blurb: 'Matt Reeves\'s detective story, with Pattinson as a young, brooding Bruce Wayne in his second year as Batman.',
      },
      {
        group: 'The big films',
        title: 'Mickey 17',
        year: 2025,
        tmdbId: 696506,
        imdbRating: 6.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/edKpE9B5qN3e559OuMCLZdW1iBZ.jpg',
        blurb: 'Bong Joon Ho\'s satire about a worker who is printed again each time he dies on the job; Pattinson plays two Mickeys at once.',
      },
      {
        group: 'The big films',
        title: 'The Odyssey',
        year: 2026,
        tmdbId: 1368337,
        imdbRating: 8.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg',
        blurb: 'Christopher Nolan\'s Homer epic, with Pattinson as Antinous, the leader of the suitors waiting in Odysseus\'s house.',
      },
      {
        group: 'The one-of-a-kind films',
        title: 'The Lost City of Z',
        year: 2017,
        tmdbId: 314095,
        imdbRating: 6.6,
        posterPath: 'https://image.tmdb.org/t/p/w342/8SxHVNk6tqXYwygmDzz1YuJEm2J.jpg',
        blurb: 'James Gray\'s true story of an explorer searching the Amazon in the 1920s, with Pattinson under a heavy beard as his aide, Henry Costin.',
      },
      {
        group: 'The one-of-a-kind films',
        title: 'Good Time',
        year: 2017,
        tmdbId: 429200,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/yE1c9hj5Hf8a9KplAdRdhADqUro.jpg',
        blurb: 'The Safdie brothers\' all-night chase through New York, with Pattinson as a small-time crook trying to get his brother out of jail.',
      },
      {
        group: 'The one-of-a-kind films',
        title: 'High Life',
        year: 2018,
        tmdbId: 376865,
        imdbRating: 5.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/wElOvH7H6sLElsTOLu1MY6oWRUx.jpg',
        blurb: 'Claire Denis\'s quiet, unsettling space film about death-row inmates on a mission with no return, with Pattinson as a father raising a baby on board.',
      },
      {
        group: 'The one-of-a-kind films',
        title: 'The King',
        year: 2019,
        tmdbId: 504949,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/8u0QBGUbZcBW59VEAdmeFl9g98N.jpg',
        blurb: 'David Michôd\'s Henry V, with Timothée Chalamet as the king and Pattinson as the mocking French Dauphin.',
      },
      {
        group: 'The one-of-a-kind films',
        title: 'The Lighthouse',
        year: 2019,
        tmdbId: 503919,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/dwXmOYJVM1VIkkSXHY5zYSaLJLC.jpg',
        blurb: 'Robert Eggers\'s black-and-white two-hander about two lighthouse keepers losing their minds on a New England island in the 1890s, opposite Willem Dafoe.',
      },
      {
        group: 'The one-of-a-kind films',
        title: 'The Devil All the Time',
        year: 2020,
        tmdbId: 499932,
        imdbRating: 7.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/bVL7LGq528h3KzeNI90HOVbV5uW.jpg',
        blurb: 'A Southern Gothic story of violence in backwoods Ohio and West Virginia, with Pattinson as a predatory preacher.',
      },
      {
        group: 'Hidden gems',
        title: 'Little Ashes',
        year: 2008,
        tmdbId: 31299,
        imdbRating: 6.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/kXl85gEU0Cs4MrSBbcyZkJQgdGT.jpg',
        blurb: 'As a young Salvador Dalí in 1920s Madrid, in a story of his friendship with the poet Federico García Lorca; made the same year as Twilight.',
      },
      {
        group: 'Hidden gems',
        title: 'Remember Me',
        year: 2010,
        tmdbId: 23169,
        imdbRating: 7.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/j7umuMiLCHvWT7wYhFKJOTFSokF.jpg',
        blurb: 'A New York love story about a grieving young man and a woman he first asks out on a dare, with an ending people still argue about.',
      },
      {
        group: 'Hidden gems',
        title: 'Cosmopolis',
        year: 2012,
        tmdbId: 49014,
        imdbRating: 5.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/kXoaAmh0kkcAqW0ikafWEvqVezJ.jpg',
        blurb: 'David Cronenberg\'s day in the life of a 28-year-old billionaire crossing Manhattan by limousine for a haircut while his fortune collapses.',
      },
      {
        group: 'Hidden gems',
        title: 'The Rover',
        year: 2014,
        tmdbId: 157845,
        imdbRating: 6.4,
        posterPath: 'https://image.tmdb.org/t/p/w342/734OOkr69mt8lyPk8iw3TwgQ90R.jpg',
        blurb: 'David Michôd\'s bleak outback thriller set after an economic collapse, with Pattinson as a wounded young American his brother\'s gang left behind.',
      },
      {
        group: 'Hidden gems',
        title: 'Life',
        year: 2015,
        tmdbId: 300153,
        imdbRating: 6.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/aT6joQI1aOHDFvQst7gFJkIhN6N.jpg',
        blurb: 'As Dennis Stock, the Magnum photographer who took the famous 1955 pictures of James Dean (Dane DeHaan); Anton Corbijn directs.',
      },
      {
        group: 'Hidden gems',
        title: 'Damsel',
        year: 2018,
        tmdbId: 414018,
        imdbRating: 5.5,
        posterPath: 'https://image.tmdb.org/t/p/w342/dNZxjsJwmKorpPvd0kquJffYROr.jpg',
        blurb: 'The Zellner brothers\' comic western about a pioneer crossing the frontier to rescue the woman he plans to marry, with Mia Wasikowska.',
      },
    ],
    appNote:
      'Follow Robert Pattinson in I Like Movies, the free iPhone and Android app behind this page: his whole filmography is on his page in the app, so you can tick what you have seen and put the rest, Dune: Part Three included, on your watchlist.',
    related: [
      {
        href: '/james-bond-watch-order',
        label: 'Every James Bond film in order',
      },
      {
        href: '/list/dune-or-avengers-what-to-rewatch',
        label: 'Dune or Avengers: what to rewatch before December 18',
      },
    ],
    faqs: [
      {
        q: 'Where should I start with Robert Pattinson\'s movies?',
        a: [
          'With The Batman for the big screen and Good Time for what he does in a small film. If you want something unlike anything else, The Lighthouse is the one people remember.',
        ],
      },
      {
        q: 'What is Robert Pattinson\'s best movie?',
        a: [
          'By IMDb rating, The Odyssey (8.3) leads the films here, followed by The Batman (7.8) and Harry Potter and the Goblet of Fire (7.7). Among the films he leads, The Batman is the highest rated.',
        ],
      },
      {
        q: 'What are the underrated Robert Pattinson movies?',
        a: [
          'The six hidden gems here: Little Ashes, where he plays a young Salvador Dalí; Remember Me; Cosmopolis; The Rover; Life, as the photographer Dennis Stock; and the western Damsel. None was a hit, and each shows a side of him the big films do not.',
        ],
      },
      {
        q: 'Is Robert Pattinson in Dune: Part Three?',
        a: [
          'Yes. He plays Scytale, a shape-shifting Face Dancer from the novel Dune Messiah, and the film opens on December 18, 2026.',
        ],
      },
      {
        q: 'When is Robert Pattinson\'s James Bond film coming out?',
        a: [
          'There is no date yet. Amazon MGM Studios announced him as Bond on November 16, 2026, with Denis Villeneuve directing, and the film has no title so far.',
        ],
      },
      {
        q: 'Will Robert Pattinson play Batman again?',
        a: [
          'Yes. Matt Reeves is making a sequel, The Batman: Part II, with Pattinson back as Bruce Wayne.',
        ],
      },
    ],
  },
  {
    // Release-week list for December 18. The run-up lists proper live on the
    // Dune and Marvel watch-order pages; this one answers "which, and the
    // shortest rewatch". Hero: Avengers: Doomsday key art (owner pick).
    slug: 'dune-or-avengers-what-to-rewatch',
    published: '2026-12-03',
    modified: '2026-12-03',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/6KDDoTq8Vq3HuQHULzuvPiCJbMI.jpg',
    heroPosition: 'center 18%',
    title: 'Dune: Part Three or Avengers: Doomsday? What to rewatch first',
    metaDescription:
      'Dune: Part Three and Avengers: Doomsday both open on December 18. What each one is, which has the IMAX screens, and the six titles to rewatch before each.',
    h1: 'Dune or Avengers: what to rewatch before December 18',
    intro: [
      'December 18 brings two of the most awaited films of the year on the same day. Dune: Part Three is Denis Villeneuve adapting Frank Herbert\'s Dune Messiah, set years after Part Two, with Timothée Chalamet, Zendaya, Florence Pugh and Anya Taylor-Joy. Avengers: Doomsday is the Russo brothers\' return to Marvel, with Robert Downey Jr. as Doctor Doom and heroes from the Avengers, the Fantastic Four and the X-Men.',
      'If the screen decides it for you: in the United States, Dune: Part Three has the IMAX screens, and Avengers: Doomsday plays in IMAX only outside the US. If time decides it: the Dune rewatch is two films, about five and a half hours, and the Doomsday one is a long weekend. Below are six titles for each in release order; for Dune, the first two are the essentials. The IMDb rating beside each title is as of December 3, 2026.',
    ],
    ranked: false,
    listHeading: 'The rewatch, title by title',
    items: [
      {
        group: 'Before Dune: Part Three',
        title: 'Dune',
        year: 2021,
        tmdbId: 438631,
        imdbRating: 8.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/v1tRXZ4JtD2Iv6fjkPvT4GiwslV.jpg',
        blurb: 'Essential. House Atreides takes over the desert planet Arrakis and is betrayed; Villeneuve\'s first half of the novel, 155 minutes.',
      },
      {
        group: 'Before Dune: Part Three',
        title: 'Dune: Part Two',
        year: 2024,
        tmdbId: 693134,
        imdbRating: 8.4,
        posterPath: 'https://image.tmdb.org/t/p/w342/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg',
        blurb: 'Essential. Paul joins the Fremen, takes his revenge and claims the throne, and Part Three deals with the cost of that ending. 167 minutes.',
      },
      {
        group: 'Before Dune: Part Three',
        title: 'Dune: Prophecy',
        year: 2024,
        tmdbId: 90228,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/oWVohNsxkxA3u92EzRo8fTuXIS0.jpg',
        blurb: 'For more time. An HBO series set 10,000 years before Paul, on how the Bene Gesserit sisterhood began; background, not required.',
      },
      {
        group: 'Before Dune: Part Three',
        title: 'Dune',
        year: 1984,
        tmdbId: 841,
        imdbRating: 6.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/4kJmUCE7mkVJjXa7A0g2rY4IGTm.jpg',
        blurb: 'For more time. David Lynch\'s adaptation of the whole first novel in one strange, compressed film; history rather than homework.',
      },
      {
        group: 'Before Dune: Part Three',
        title: 'Frank Herbert\'s Dune',
        year: 2000,
        tmdbId: 19566,
        imdbRating: 6.9,
        posterPath: 'https://image.tmdb.org/t/p/w342/iIf5XeuuBKPtG6H7MfWLirbJGrQ.jpg',
        blurb: 'For more time. The three-part Syfy miniseries that tells the first novel at its own pace.',
      },
      {
        group: 'Before Dune: Part Three',
        title: 'Jodorowsky\'s Dune',
        year: 2013,
        tmdbId: 191720,
        imdbRating: 8.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/maxjevZcGbfrp55XRk4gcZGeJVd.jpg',
        blurb: 'For the curious. Frank Pavich\'s documentary about Alejandro Jodorowsky\'s Dune, the 1970s adaptation planned in detail and never made.',
      },
      {
        group: 'Before Avengers: Doomsday',
        title: 'Avengers: Endgame',
        year: 2019,
        tmdbId: 299534,
        imdbRating: 8.4,
        posterPath: 'https://image.tmdb.org/t/p/w342/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg',
        blurb: 'Where the original Avengers story ends, and the last Avengers film Robert Downey Jr. made before returning as Doctor Doom.',
      },
      {
        group: 'Before Avengers: Doomsday',
        title: 'Loki',
        year: 2021,
        tmdbId: 84958,
        imdbRating: 8.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg',
        blurb: 'Both seasons. The series that sets out how the multiverse works, and Doomsday brings heroes from three universes together.',
      },
      {
        group: 'Before Avengers: Doomsday',
        title: 'Spider-Man: No Way Home',
        year: 2021,
        tmdbId: 634649,
        imdbRating: 8.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
        blurb: 'A spell goes wrong and visitors from other universes reach Peter Parker\'s; the clearest picture of what crossing universes does in the MCU.',
      },
      {
        group: 'Before Avengers: Doomsday',
        title: 'Deadpool & Wolverine',
        year: 2024,
        tmdbId: 533535,
        imdbRating: 7.5,
        posterPath: 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
        blurb: 'Deadpool drags a Wolverine from another universe into a rescue mission; the film that brings Channing Tatum\'s Gambit into the MCU.',
      },
      {
        group: 'Before Avengers: Doomsday',
        title: 'Thunderbolts*',
        year: 2025,
        tmdbId: 986056,
        imdbRating: 7.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg',
        blurb: 'Florence Pugh\'s Yelena Belova leads a team of misfit antiheroes; she and Wyatt Russell\'s John Walker are both in the Doomsday cast.',
      },
      {
        group: 'Before Avengers: Doomsday',
        title: 'The Fantastic Four: First Steps',
        year: 2025,
        tmdbId: 617126,
        imdbRating: 6.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/nf5qaSEvyYSNeFH0YhSs5EsBLX9.jpg',
        blurb: 'Marvel\'s first family on their own retro-future Earth; Pedro Pascal, Vanessa Kirby and Ebon Moss-Bachrach are all back in Doomsday.',
      },
    ],
    appNote:
      'Both films are in I Like Movies, the free iPhone and Android app behind this page: put them on your watchlist and the app can tell you the day they open in cinemas in your country, while the Dune and Marvel tracks keep your place through the rewatch.',
    related: [
      {
        href: '/dune-watch-order',
        label: 'The full Dune watch order',
      },
      {
        href: '/marvel-watch-order',
        label: 'The full Marvel watch order, with the Disney+ countdown list',
      },
    ],
    faqs: [
      {
        q: 'Should I see Dune: Part Three or Avengers: Doomsday first?',
        a: [
          'If you only have time to rewatch one story, Dune asks less: two films, about five and a half hours. If you want IMAX in the United States, Dune: Part Three has those screens. If you have kept up with Marvel since Endgame, Doomsday is where those threads meet.',
        ],
      },
      {
        q: 'How long does it take to rewatch the Dune films?',
        a: [
          'Dune (2021) runs 155 minutes and Dune: Part Two 167, so 5 hours 22 minutes for both, easy over one weekend.',
        ],
      },
      {
        q: 'Do I need to watch Dune: Prophecy before Dune: Part Three?',
        a: [
          'No. It is set thousands of years before Paul\'s story and adds background on the Bene Gesserit, but Part Three follows on from Part Two.',
        ],
      },
      {
        q: 'Should I watch Children of Dune before Part Three?',
        a: [
          'Not if you want to avoid spoilers. The 2003 miniseries adapts Dune Messiah, the novel Part Three is based on, so it tells you the story in advance.',
        ],
      },
      {
        q: 'Which X-Men films should I watch before Avengers: Doomsday?',
        a: [
          'X-Men (2000) and X2 (2003) are the two in the Disney+ countdown collection, and Patrick Stewart, Ian McKellen, James Marsden, Rebecca Romijn, Alan Cumming and Kelsey Grammer are all in the Doomsday cast. The full countdown list is on our Marvel watch order page.',
        ],
      },
      {
        q: 'Which one is showing in IMAX?',
        a: [
          'In the United States, Dune: Part Three has the IMAX screens. Avengers: Doomsday plays in IMAX outside the US.',
        ],
      },
    ],
  },
  {
    // Grouped by who is watching (unranked, no TMDB scores, so no sort
    // controls); the hero is Home Alone's key art (owner pick).
    slug: 'christmas-movies-to-watch-together',
    published: '2026-12-03',
    modified: '2026-12-03',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/en9bAOhdPXZJfx2xTf1WL5d1T5v.jpg',
    heroPosition: 'center 20%',
    title: 'Christmas movies to watch together: 18 picks for family, couples and friends',
    metaDescription:
      'Eighteen Christmas movies to watch together, six for the family, six for two and six for friends, from Home Alone and Klaus to Love Actually and Die Hard.',
    h1: 'Christmas movies to watch together',
    intro: [
      'The hardest part of a Christmas film night is rarely the film. It is the choosing: the scrolling, the vetoes, the one person who has seen everything. This list does some of that work by asking first who is on the sofa.',
      'There are 18 films in three groups of six: for the family, all ages included; for two; and for a room of friends. Inside each group they run oldest first. The IMDb rating beside each title is as of December 3, 2026, a guide rather than a verdict.',
    ],
    ranked: false,
    listHeading: 'The films, by who is watching',
    items: [
      {
        group: 'With the family',
        title: 'It\'s a Wonderful Life',
        year: 1946,
        tmdbId: 1585,
        imdbRating: 8.6,
        posterPath: 'https://image.tmdb.org/t/p/w342/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg',
        blurb: 'On Christmas Eve a despairing small-town banker is shown by an angel what his town would have been without him; Frank Capra and James Stewart.',
      },
      {
        group: 'With the family',
        title: 'Home Alone',
        year: 1990,
        tmdbId: 771,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg',
        blurb: 'An eight-year-old left behind when his family flies to Paris for Christmas defends the house against two burglars with paint cans, a blowtorch and an iron.',
      },
      {
        group: 'With the family',
        title: 'The Muppet Christmas Carol',
        year: 1992,
        tmdbId: 10437,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/ssrV29QSVVJuemBHho0Qx7pFYak.jpg',
        blurb: 'Dickens with Kermit as Bob Cratchit and Gonzo as the narrator, and Michael Caine playing Scrooge completely straight.',
      },
      {
        group: 'With the family',
        title: 'The Nightmare Before Christmas',
        year: 1993,
        tmdbId: 9479,
        imdbRating: 7.9,
        posterPath: 'https://image.tmdb.org/t/p/w342/oQffRNjK8e19rF7xVYEN8ew0j7b.jpg',
        blurb: 'The king of Halloween Town discovers Christmas and decides to run it himself; stop-motion with Danny Elfman\'s songs, a film for both holidays.',
      },
      {
        group: 'With the family',
        title: 'Elf',
        year: 2003,
        tmdbId: 10719,
        imdbRating: 7.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/oOleziEempUPu96jkGs0Pj6tKxj.jpg',
        blurb: 'A human raised by elves at the North Pole goes to New York to find his father; Will Ferrell at full sincerity.',
      },
      {
        group: 'With the family',
        title: 'Klaus',
        year: 2019,
        tmdbId: 508965,
        imdbRating: 8.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/q125RHUDgR4gjwh1QkfYuJLYkL.jpg',
        blurb: 'A spoiled postman sent to a frozen island town befriends a reclusive toymaker, and the Santa story begins; hand-drawn animation lit like a painting.',
      },
      {
        group: 'With a partner',
        title: 'The Shop Around the Corner',
        year: 1940,
        tmdbId: 20334,
        imdbRating: 8.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/dZ1aEzGYRiqJwPfjS6VL7wUkHmF.jpg',
        blurb: 'Two clerks in a Budapest gift shop cannot stand each other, not knowing they are each other\'s anonymous pen pals; the Lubitsch film You\'ve Got Mail remade.',
      },
      {
        group: 'With a partner',
        title: 'The Apartment',
        year: 1960,
        tmdbId: 284,
        imdbRating: 8.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/hhSRt1KKfRT0yEhEtRW3qp31JFU.jpg',
        blurb: 'An insurance clerk lends his flat to his bosses for their affairs and falls for the elevator operator one of them is seeing; Billy Wilder between Christmas and New Year.',
      },
      {
        group: 'With a partner',
        title: 'While You Were Sleeping',
        year: 1995,
        tmdbId: 2064,
        imdbRating: 6.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/qNGO3ETcNwlWqK2kNRpbJSJRlos.jpg',
        blurb: 'A lonely Chicago transit worker saves a stranger at Christmas and, while he lies in a coma, his family mistakes her for his fiancée.',
      },
      {
        group: 'With a partner',
        title: 'Love Actually',
        year: 2003,
        tmdbId: 508,
        imdbRating: 7.5,
        posterPath: 'https://image.tmdb.org/t/p/w342/7QPeVsr9rcFU9Gl90yg0gTOTpVv.jpg',
        blurb: 'A run of linked London love stories in the five weeks before Christmas, from a new prime minister to a widower and his stepson.',
      },
      {
        group: 'With a partner',
        title: 'The Holiday',
        year: 2006,
        tmdbId: 1581,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/h1ITOpvJN3Tw4Sy60w2QTfYMvdd.jpg',
        blurb: 'Two women, one in Surrey and one in Los Angeles, swap houses for Christmas to escape their love lives and walk into new ones.',
      },
      {
        group: 'With a partner',
        title: 'Carol',
        year: 2015,
        tmdbId: 258480,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/cJeled7EyPdur6TnCA5GYg0UVna.jpg',
        blurb: 'A young shop clerk and an elegant older woman meet over a Christmas toy counter in 1950s New York; Todd Haynes, from Patricia Highsmith.',
      },
      {
        group: 'With friends',
        title: 'Trading Places',
        year: 1983,
        tmdbId: 1621,
        imdbRating: 7.5,
        posterPath: 'https://image.tmdb.org/t/p/w342/8mBuLCOcpWnmYtZc4aqtvDXslv6.jpg',
        blurb: 'Two rich brothers swap a commodities broker and a street hustler on a one-dollar bet over Christmas; Eddie Murphy and Dan Aykroyd.',
      },
      {
        group: 'With friends',
        title: 'Gremlins',
        year: 1984,
        tmdbId: 927,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/6m0F7fsXjQvUbCZrPWcJNrjvIui.jpg',
        blurb: 'A boy\'s Christmas present comes with three rules, and breaking them sets a horde loose on his small town; Joe Dante\'s horror comedy.',
      },
      {
        group: 'With friends',
        title: 'Die Hard',
        year: 1988,
        tmdbId: 562,
        imdbRating: 8.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/7Bjd8kfmDSOzpmhySpEhkUyK2oH.jpg',
        blurb: 'A New York cop visiting his estranged wife on Christmas Eve is all that stands between a gang of thieves and the hostages in a Los Angeles tower.',
      },
      {
        group: 'With friends',
        title: 'National Lampoon\'s Christmas Vacation',
        year: 1989,
        tmdbId: 5825,
        imdbRating: 7.5,
        posterPath: 'https://image.tmdb.org/t/p/w342/oat42hUw8XzKYUmfy0YLAxYd484.jpg',
        blurb: 'Clark Griswold wants the perfect family Christmas, and the lights, the relatives and the turkey have other plans.',
      },
      {
        group: 'With friends',
        title: 'Tokyo Godfathers',
        year: 2003,
        tmdbId: 13398,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/sPC66btzQlzuRdPKiSDYZ5Hvxgc.jpg',
        blurb: 'Three homeless friends find an abandoned baby on Christmas Eve in Tokyo and set out to return her; Satoshi Kon\'s anime of chance meetings.',
      },
      {
        group: 'With friends',
        title: 'The Holdovers',
        year: 2023,
        tmdbId: 840430,
        imdbRating: 7.9,
        posterPath: 'https://image.tmdb.org/t/p/w342/VHSzNBTwxV8vh7wylo7O9CLdac.jpg',
        blurb: 'A grumpy teacher, a student nobody came for and the school cook are stuck together at a New England boarding school over Christmas 1970.',
      },
    ],
    appNote:
      'If the room still cannot agree, that is what I Like Movies, the free iPhone and Android app behind this page, is built for: start a watch group with the people you are watching with, put the candidates on the group\'s Watch next list, and ask the assistant to pick one for the whole group.',
    related: [
      {
        href: '/what-to-watch-together',
        label: 'how to decide what to watch together without losing the evening',
      },
    ],
    faqs: [
      {
        q: 'What is the best Christmas movie to watch with the family?',
        a: [
          'By IMDb rating, It\'s a Wonderful Life (8.6) leads the family picks here, and Klaus (8.2) is the highest of the recent ones. For younger children, Klaus, Elf and The Muppet Christmas Carol are the gentlest places to start.',
        ],
      },
      {
        q: 'What are good Christmas movies for couples?',
        a: [
          'The Shop Around the Corner and The Apartment for the classics, Love Actually and The Holiday for something lighter, and Carol for a love story that takes Christmas more seriously.',
        ],
      },
      {
        q: 'Is Die Hard a Christmas movie?',
        a: [
          'It takes place on Christmas Eve, at an office Christmas party, and ends to Let It Snow, which is enough for most people who watch it every December. It sits in the friends group here because it settles that argument by being watched.',
        ],
      },
      {
        q: 'How do you choose a Christmas movie when everyone wants something different?',
        a: [
          'Decide who is watching first, then shortlist three and let one person choose. In the I Like Movies app, a watch group keeps that shortlist on its Watch next list and the assistant can pick one for the whole group.',
        ],
      },
      {
        q: 'Does I Like Movies have Christmas themes?',
        a: [
          'Yes. The app\'s weekly theme on December 17 is Non-Hollywood Christmas, from Tokyo Godfathers to In Bruges, and on December 24 it is Christmas Classics, led by It\'s a Wonderful Life. Each is 21 films you can track in the app.',
        ],
      },
    ],
  },
  {
    // A tribute, so career order and no TMDB scores: they would switch on the
    // sort buttons, whose default "By score" would mislabel this order. The
    // hero is Alfred at the cafe in The Dark Knight Rises' ending (owner pick),
    // a film outside the 21; The Dark Knight's entry covers the trilogy.
    slug: 'michael-caine-movies',
    published: '2026-12-03',
    modified: '2026-12-03',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/nnxAVMyrmofIYLaFL6OtnzBRons.jpg',
    heroPosition: 'center 28%',
    title: 'Michael Caine movies: 21 films to remember him by',
    metaDescription:
      'Michael Caine died on December 1, 2026, aged 93. Twenty-one of his films in the order he made them, from Zulu and Get Carter to Alfred and his last film.',
    h1: 'Michael Caine: 21 films to remember him by',
    intro: [
      'Michael Caine died in London on December 1, 2026, at the age of 93. Born Maurice Micklewhite in Rotherhithe, south London, in 1933, he made around 160 films between the 1950s and 2023, won two Academy Awards, for Hannah and Her Sisters and The Cider House Rules, and retired after The Great Escaper.',
      'This is not a ranking. It is 21 of his films in the order he made them, chosen to show the range of one working life: the spy in heavy glasses and the London gangster of the 1960s and 1970s, the two Oscar roles, a Scrooge played straight among the Muppets, and the quiet conscience he brought to Christopher Nolan\'s films. If you are new to him, The Italian Job and Get Carter show the two sides of his early fame. The IMDb rating beside each title is as of December 3, 2026.',
    ],
    ranked: false,
    listHeading: 'His films, in the order he made them',
    items: [
      {
        title: 'Zulu',
        year: 1964,
        tmdbId: 14433,
        imdbRating: 7.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/9V7tl1kIb67ZPRRNlUdy3JvqEiA.jpg',
        blurb: 'His breakthrough, as Lieutenant Bromhead, a stiff upper-class officer defending the mission station at Rorke\'s Drift in 1879.',
      },
      {
        title: 'The Ipcress File',
        year: 1965,
        tmdbId: 15247,
        imdbRating: 7.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/iCNRK7NVhBvNpiyMRmCpTBFNoLO.jpg',
        blurb: 'As Harry Palmer, a bespectacled working-class spy who cooks for himself and talks back to his superiors; the anti-Bond of the 1960s.',
      },
      {
        title: 'Alfie',
        year: 1966,
        tmdbId: 15598,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/tPUqgfGMkZazRZ1UO41j2Fiib5C.jpg',
        blurb: 'A London womaniser talks straight to the camera about his conquests until their cost catches up with him.',
      },
      {
        title: 'The Italian Job',
        year: 1969,
        tmdbId: 10536,
        imdbRating: 7.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/8NOw3HPHkcBndJW2K6ofbcSb7WD.jpg',
        blurb: 'Charlie Croker plans a gold robbery in Turin built around three Mini Coopers, and the film ends on a cliff edge, literally.',
      },
      {
        title: 'Get Carter',
        year: 1971,
        tmdbId: 1485,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/3AytAYzJuPmS4Wo8X3jcsaN4oM3.jpg',
        blurb: 'A London gangster goes home to Newcastle to find out who killed his brother; cold, grey and unforgiving British crime.',
      },
      {
        title: 'Sleuth',
        year: 1972,
        tmdbId: 993,
        imdbRating: 7.9,
        posterPath: 'https://image.tmdb.org/t/p/w342/jAREYLUnYGwPjbQr0vs1s38QLkH.jpg',
        blurb: 'A two-hander with Laurence Olivier: a writer of detective stories invites his wife\'s lover to his country house, and the games begin.',
      },
      {
        title: 'The Man Who Would Be King',
        year: 1975,
        tmdbId: 983,
        imdbRating: 7.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/1FCpHiZSez9iaLpDmvyrNt9lBua.jpg',
        blurb: 'Caine and Sean Connery as two former British soldiers who set out to make themselves kings in remote Kafiristan; John Huston\'s adventure from Kipling.',
      },
      {
        title: 'Escape to Victory',
        year: 1981,
        tmdbId: 17360,
        imdbRating: 6.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/3j6H0dnbvjNXLK1l9nKguXw5vvO.jpg',
        blurb: 'Allied prisoners of war agree to play a propaganda football match in occupied Paris, with Pelé on their side and an escape planned for half time.',
      },
      {
        title: 'Educating Rita',
        year: 1983,
        tmdbId: 38291,
        imdbRating: 7.2,
        posterPath: 'https://image.tmdb.org/t/p/w342/xwxgiRzw2zxzWNIYp98faJ0rUy5.jpg',
        blurb: 'A worn-out, hard-drinking literature tutor takes on a hairdresser (Julie Walters) who wants an education, and both are changed by it.',
      },
      {
        title: 'Hannah and Her Sisters',
        year: 1986,
        tmdbId: 5143,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/gARgIRb2QFRFVrsziwWE389u1pK.jpg',
        blurb: 'Woody Allen\'s family portrait between three Thanksgivings; Caine plays a husband in love with his wife\'s sister, the role of his first Oscar.',
      },
      {
        title: 'The Muppet Christmas Carol',
        year: 1992,
        tmdbId: 10437,
        imdbRating: 7.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/ssrV29QSVVJuemBHho0Qx7pFYak.jpg',
        blurb: 'Caine plays Ebenezer Scrooge with complete seriousness opposite Kermit as Bob Cratchit and Gonzo as Dickens himself; a family Christmas staple.',
      },
      {
        title: 'Little Voice',
        year: 1998,
        tmdbId: 8545,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/7VxdMxSa3BEAvGl5nLvsgpBwrZH.jpg',
        blurb: 'As Ray Say, a seedy small-time agent who hears a shy young woman (Jane Horrocks) sing like Judy Garland and sees his last chance.',
      },
      {
        title: 'The Cider House Rules',
        year: 1999,
        tmdbId: 1715,
        imdbRating: 7.4,
        posterPath: 'https://image.tmdb.org/t/p/w342/qAECAgqjSFRVZzEEGbFAZqZNiDh.jpg',
        blurb: 'As Dr. Wilbur Larch, the head of a Maine orphanage who raises Tobey Maguire\'s Homer as his successor; the role of his second Oscar.',
      },
      {
        title: 'The Quiet American',
        year: 2002,
        tmdbId: 8198,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/nLooNNrvzpf49G7HsB9siQT4036.jpg',
        blurb: 'A weary British reporter in 1950s Saigon, caught between his Vietnamese lover and a young American with plans for the country; from Graham Greene.',
      },
      {
        title: 'Children of Men',
        year: 2006,
        tmdbId: 9693,
        imdbRating: 7.9,
        posterPath: 'https://image.tmdb.org/t/p/w342/k9IAS4TehZFcKi4HVByxZNPfqex.jpg',
        blurb: 'Jasper, an old idealist hiding in the woods, keeps his friend (Clive Owen) laughing in a world where no child has been born for 18 years.',
      },
      {
        title: 'The Prestige',
        year: 2006,
        tmdbId: 1124,
        imdbRating: 8.5,
        posterPath: 'https://image.tmdb.org/t/p/w342/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg',
        blurb: 'As Cutter, the stage engineer who explains that every magic trick has three acts, in Nolan\'s story of two rival magicians.',
      },
      {
        title: 'The Dark Knight',
        year: 2008,
        tmdbId: 155,
        imdbRating: 9.1,
        posterPath: 'https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        blurb: 'Alfred, the butler who is also Bruce Wayne\'s conscience across Nolan\'s three Batman films; this middle one holds his story of the bandit in Burma.',
      },
      {
        title: 'Inception',
        year: 2010,
        tmdbId: 27205,
        imdbRating: 8.8,
        posterPath: 'https://image.tmdb.org/t/p/w342/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg',
        blurb: 'A short role as the architecture professor who sends a new dream builder (Elliot Page) to his son-in-law\'s team.',
      },
      {
        title: 'Interstellar',
        year: 2014,
        tmdbId: 157336,
        imdbRating: 8.7,
        posterPath: 'https://image.tmdb.org/t/p/w342/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg',
        blurb: 'Professor Brand, the NASA scientist whose plan sends the crew through the wormhole, reciting Dylan Thomas as they go.',
      },
      {
        title: 'Youth',
        year: 2015,
        tmdbId: 310593,
        imdbRating: 7.3,
        posterPath: 'https://image.tmdb.org/t/p/w342/ceRN51oeadmccAvqvDxpnnNRcLU.jpg',
        blurb: 'A retired composer on holiday in a Swiss spa hotel with his oldest friend (Harvey Keitel), refusing every request to conduct one last time.',
      },
      {
        title: 'The Great Escaper',
        year: 2023,
        tmdbId: 944194,
        imdbRating: 7.0,
        posterPath: 'https://image.tmdb.org/t/p/w342/50rOFWgFUsCw3zfwSKXcdglh3Ji.jpg',
        blurb: 'His last film: the true story of a D-Day veteran who slipped out of his care home to reach the D-Day anniversary in Normandy, opposite Glenda Jackson.',
      },
    ],
    appNote:
      'His whole filmography is one search away in I Like Movies, the free iPhone and Android app behind this page: tick the films you have already seen, put the rest on your watchlist, and if you choose films with someone, add one to your watch group\'s Watch next list.',
    related: [
      {
        href: '/list/christopher-nolan-films-ranked',
        label: 'every Christopher Nolan film, ranked; Caine is in seven of them',
      },
    ],
    faqs: [
      {
        q: 'When did Michael Caine die?',
        a: [
          'Michael Caine died in London on December 1, 2026, at the age of 93. His family announced his death; no cause was given in the announcement.',
        ],
      },
      {
        q: 'How many Oscars did Michael Caine win?',
        a: [
          'Two, both for Best Supporting Actor: for Hannah and Her Sisters (1986) and for The Cider House Rules (1999).',
        ],
      },
      {
        q: 'What was Michael Caine\'s last film?',
        a: [
          'The Great Escaper (2023), in which he played Bernard Jordan, a D-Day veteran who left his care home to go back to Normandy. He announced his retirement from acting the same year, at 90.',
        ],
      },
      {
        q: 'Where should I start with Michael Caine\'s movies?',
        a: [
          'With the two sides of his early fame: The Italian Job for the charm and Get Carter for the menace. After those, Educating Rita shows what he did with a quieter part, and The Dark Knight is the role a younger audience knows him for.',
        ],
      },
      {
        q: 'Who did Michael Caine play in the Batman films?',
        a: [
          'Alfred Pennyworth, Bruce Wayne\'s butler, in all three of Christopher Nolan\'s Batman films: Batman Begins (2005), The Dark Knight (2008) and The Dark Knight Rises (2012).',
        ],
      },
      {
        q: 'How many films did Michael Caine make with Christopher Nolan?',
        a: [
          'Seven on screen: Batman Begins, The Prestige, The Dark Knight, Inception, The Dark Knight Rises, Interstellar and Tenet. He is also an uncredited voice on the radio in Dunkirk.',
        ],
      },
    ],
  },
  {
    slug: 'best-horror-movies-hooptober',
    published: '2026-09-07',
    modified: '2026-10-06',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/kJMLPj5enrZti8udTVeULlM70mz.jpg',
    heroPosition: 'center 40%',
    title: 'The best horror films to watch this Hooptober, ranked by viewer score',
    metaDescription:
      'Twenty-one horror films to marathon this Hooptober, ranked by TMDB user score from Alien at 8.2 down to Lake Mungo at 6.1, each with one plain sentence on what it is.',
    h1: 'The best horror films to watch this Hooptober, ranked',
    intro: [
      'This list ranks 21 horror films to marathon through October by their TMDB user score, the community rating on The Movie Database, as of September 2026. TMDB is the same database the I Like Movies app runs on, every score is checkable on a film\'s TMDB page, and ties are broken by release year, older first. Treat a 0.1 gap as a coin flip and anything wider as a real signal.',
      'Hooptober is the informal October challenge that spread through film communities: watch a run of horror films across the month, with many people aiming for 31. This is a curated cross-section rather than a complete catalogue, so the selection is the editorial act, a spread of eras and subgenres from a 1935 Universal classic to 2024 body horror, from Japanese ghost stories to found-footage dread. The buttons above the list re-sort it by date if you would rather browse chronologically.',
    ],
    ranked: true,
    listHeading: 'The ranking',
    items: [
      {
        title: 'Alien',
        year: 1979,
        tmdbId: 348,
        posterPath: 'https://image.tmdb.org/t/p/w342/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg',
        tmdbScore: 8.2,
        blurb: 'A commercial towing crew answers a distress call and brings something aboard; Ridley Scott\'s haunted-house film set in deep space.',
      },
      {
        title: 'Jaws',
        year: 1975,
        tmdbId: 578,
        posterPath: 'https://image.tmdb.org/t/p/w342/lxM6kqilAdpdhqUl2biYp5frUxE.jpg',
        tmdbScore: 7.7,
        blurb: 'A great white shark shuts down a beach town over a holiday weekend; the film that invented the summer blockbuster and a fear of open water.',
      },
      {
        title: 'Bride of Frankenstein',
        year: 1935,
        tmdbId: 229,
        posterPath: 'https://image.tmdb.org/t/p/w342/5241zUwe7rC17MNc2QpCBKKdp1N.jpg',
        tmdbScore: 7.5,
        blurb: 'James Whale gives the monster a mate and a heart; the rare sequel often held to surpass the original.',
      },
      {
        title: 'Dawn of the Dead',
        year: 1978,
        tmdbId: 923,
        posterPath: 'https://image.tmdb.org/t/p/w342/70MY8H0bLMvXf8ED2SgVMPhDVVM.jpg',
        tmdbScore: 7.5,
        blurb: 'Survivors barricade themselves inside a shopping mall as the dead rise; Romero\'s zombie satire of American consumption.',
      },
      {
        title: 'A Nightmare on Elm Street',
        year: 1984,
        tmdbId: 377,
        posterPath: 'https://image.tmdb.org/t/p/w342/tI0RQFYevX97NSdDSYmn0Z19i3r.jpg',
        tmdbScore: 7.4,
        blurb: 'A burned killer hunts teenagers inside their dreams, where dying asleep means dying for real; Wes Craven\'s sharpest premise.',
      },
      {
        title: 'The Fly',
        year: 1986,
        tmdbId: 9426,
        posterPath: 'https://image.tmdb.org/t/p/w342/8gZWMhJHRvaXdXsNhERtqNHYpH3.jpg',
        tmdbScore: 7.4,
        blurb: 'A scientist tests a teleporter on himself and slowly turns into something else; Cronenberg\'s body horror told as a love story.',
      },
      {
        title: 'The Evil Dead',
        year: 1981,
        tmdbId: 764,
        posterPath: 'https://image.tmdb.org/t/p/w342/54C1qdaiSijIU5NeNb4WsPJdNkG.jpg',
        tmdbScore: 7.3,
        blurb: 'Five friends read aloud from a book of the dead in a remote cabin; Sam Raimi\'s ferocious low-budget debut.',
      },
      {
        title: '28 Days Later',
        year: 2002,
        tmdbId: 170,
        posterPath: 'https://image.tmdb.org/t/p/w342/sQckQRt17VaWbo39GIu0TMOiszq.jpg',
        tmdbScore: 7.2,
        blurb: 'A man wakes from a coma into a London emptied by a rage virus; the film that taught zombies to run.',
      },
      {
        title: 'Ringu',
        year: 1998,
        tmdbId: 2671,
        posterPath: 'https://image.tmdb.org/t/p/w342/1YINof6kN5yRdePEbcU5360ejoq.jpg',
        tmdbScore: 7.1,
        blurb: 'A cursed videotape kills whoever watches it within seven days; the Japanese film that launched the J-horror wave.',
      },
      {
        title: 'The Substance',
        year: 2024,
        tmdbId: 933260,
        posterPath: 'https://image.tmdb.org/t/p/w342/lqoMzCcZYEFK729d6qzt349fB4o.jpg',
        tmdbScore: 7.1,
        blurb: 'A fading star injects a black-market drug that spawns a younger version of herself; Coralie Fargeat\'s satire of the beauty industry.',
      },
      {
        title: 'The Descent',
        year: 2005,
        tmdbId: 9392,
        posterPath: 'https://image.tmdb.org/t/p/w342/mxFPI4KYBk5ri9cPteIS8jiDFgj.jpg',
        tmdbScore: 7.0,
        blurb: 'Six women on a caving trip get lost underground and find they are not alone; a survival horror that bites well before the creatures appear.',
      },
      {
        title: 'The Host',
        year: 2006,
        tmdbId: 1255,
        posterPath: 'https://image.tmdb.org/t/p/w342/dEDLY3KeghKFzks5nTDWdigVikr.jpg',
        tmdbScore: 7.0,
        blurb: 'A river creature drags a girl into the sewers and her chaotic family sets out to get her back; Bong Joon-ho\'s Korean monster movie.',
      },
      {
        title: 'Hellraiser',
        year: 1987,
        tmdbId: 9003,
        posterPath: 'https://image.tmdb.org/t/p/w342/3Z0oPHyLnk3Vx6ZMC1MiVwIrKhO.jpg',
        tmdbScore: 6.9,
        blurb: 'A puzzle box summons beings who cannot separate pleasure from pain; Clive Barker filming his own novella.',
      },
      {
        title: 'A Girl Walks Home Alone at Night',
        year: 2014,
        tmdbId: 252171,
        posterPath: 'https://image.tmdb.org/t/p/w342/cd2rCE1nun7CESjBI8PGNEof1tb.jpg',
        tmdbScore: 6.8,
        blurb: 'A skateboarding vampire drifts through an Iranian ghost town; Ana Lily Amirpour\'s black-and-white debut, in Persian.',
      },
      {
        title: 'It Follows',
        year: 2015,
        tmdbId: 270303,
        posterPath: 'https://image.tmdb.org/t/p/w342/iwnQ1JH1wdWrGYkgWySptJ5284A.jpg',
        tmdbScore: 6.6,
        blurb: 'A curse passed on through sex takes the form of someone walking slowly toward you; David Robert Mitchell\'s suburban nightmare.',
      },
      {
        title: 'The Babadook',
        year: 2014,
        tmdbId: 242224,
        posterPath: 'https://image.tmdb.org/t/p/w342/qt3fqapeo94TfvMyld8P7gkpXLz.jpg',
        tmdbScore: 6.5,
        blurb: 'A grieving mother and her son are stalked by a figure from a pop-up book; Jennifer Kent\'s debut about grief in monster form.',
      },
      {
        title: 'Under the Shadow',
        year: 2016,
        tmdbId: 375012,
        posterPath: 'https://image.tmdb.org/t/p/w342/bsHpzc7mVbJfZBaD0EISJkm3f3H.jpg',
        tmdbScore: 6.5,
        blurb: 'A mother and daughter are haunted during the missile strikes of the Iran-Iraq war; Babak Anvari\'s horror set in 1980s Tehran, in Persian.',
      },
      {
        title: 'Saint Maud',
        year: 2020,
        tmdbId: 575776,
        posterPath: 'https://image.tmdb.org/t/p/w342/ArNYeeDFLVye7JpqLElYdbE6fOa.jpg',
        tmdbScore: 6.5,
        blurb: 'A live-in nurse becomes convinced God has charged her with saving her patient\'s soul; Rose Glass\'s debut on faith and isolation.',
      },
      {
        title: 'His House',
        year: 2020,
        tmdbId: 575774,
        posterPath: 'https://image.tmdb.org/t/p/w342/s6XxJEe4ovVTMgmGmKeO87OFANU.jpg',
        tmdbScore: 6.4,
        blurb: 'A refugee couple is housed in a crumbling English home that will not let their past rest; Remi Weekes\'s debut.',
      },
      {
        title: 'Kill List',
        year: 2011,
        tmdbId: 74725,
        posterPath: 'https://image.tmdb.org/t/p/w342/qwT2I3ons0oD58jIppKmd4qLtvB.jpg',
        tmdbScore: 6.2,
        blurb: 'A former soldier takes a contract-killing job that curdles into something far stranger; Ben Wheatley\'s genre-shifting descent.',
      },
      {
        title: 'Lake Mungo',
        year: 2009,
        tmdbId: 27374,
        posterPath: 'https://image.tmdb.org/t/p/w342/g0zCELYfBfSv8TOGC13buABVN53.jpg',
        tmdbScore: 6.1,
        blurb: 'An Australian family probes their drowned daughter\'s afterlife in a faux documentary; a patient, aching ghost story.',
      },
    ],
    appNote:
      'Turning a list like this into an October project is exactly what I Like Movies, the free iPhone and Android app behind this page, is built for: keep the ones you have not seen on your watchlist, rate each film as you go, and see where it is streaming in your country before you press play.',
    related: [
      {
        href: '/themes/horror-movie-marathon',
        label: 'the Horror Marathon weekly theme, the same 21 films with cast and directors',
      },
    ],
    faqs: [
      {
        q: 'How is this list ranked?',
        a: [
          'By TMDB user score as of September 2026, the community rating on The Movie Database, with ties broken by release year, older first. The films are chosen editorially for a spread of eras and subgenres, then ordered by score; the numbers are printed next to each title and checkable on TMDB.',
        ],
      },
      {
        q: 'What is Hooptober?',
        a: [
          'Hooptober is an informal horror-movie challenge that runs through October: watch a set run of horror films across the month, with many people aiming for 31. There is no official rulebook, so this list works as a starting shelf whether you are going for one film a night or just a few good scares.',
        ],
      },
      {
        q: 'What is the best horror movie to watch this October?',
        a: [
          'By viewer score on this list it is Alien at 8.2, then Jaws at 7.7. If you want the older canon, Bride of Frankenstein and Dawn of the Dead sit at 7.5, and A Nightmare on Elm Street and The Fly at 7.4.',
        ],
      },
      {
        q: 'Which of these are good for someone new to horror?',
        a: [
          'The canonical older entries like Alien and Jaws, and the slow-burn films like The Babadook and It Follows, are gentler starting points than the harsher entries such as Kill List or the claustrophobia of The Descent. Check a content guide where it matters.',
        ],
      },
      {
        q: 'Where can I stream these films?',
        a: [
          'Availability changes constantly and depends on where you live, so this list makes no streaming claims. The I Like Movies app shows where each title is streaming in your own country, which is the fastest way to turn the list into a plan.',
        ],
      },
    ],
  },
  {
    slug: 'studio-ghibli-films-ranked',
    published: '2026-08-26',
    modified: '2026-09-21',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/6oaL4DP75yABrd5EbC4H2zq5ghc.jpg',
    heroPosition: 'center 30%',
    title: 'Every Studio Ghibli film ranked by viewer score, from Spirited Away down',
    metaDescription:
      'All 24 Studio Ghibli films ranked by TMDB user score, from Spirited Away at 8.5 to Earwig and the Witch, each with one honest sentence on what it is.',
    h1: 'Every Studio Ghibli film, ranked by viewer score',
    intro: [
      'This list ranks all 24 Studio Ghibli feature films by their TMDB user score, the community rating on The Movie Database, as of August 2026. TMDB is the same database the I Like Movies app runs on, the scores are checkable on any film\'s TMDB page, and ties are broken by release year, older first. Scores drift slowly as people keep rating, so treat a 0.1 gap as a coin flip and anything bigger as a real signal.',
      'Two housekeeping notes. Nausicaa of the Valley of the Wind predates the studio\'s founding but is counted here, as it is almost everywhere, because the same team made it and Ghibli exists because of it. And there is no watch order to worry about: every Ghibli film stands alone. The buttons above the list re-sort it if you would rather browse by date.',
    ],
    ranked: true,
    listHeading: 'The ranking',
    items: [
      {
        title: 'Spirited Away',
        year: 2001,
        tmdbId: 129,
        posterPath: 'https://image.tmdb.org/t/p/w342/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
        tmdbScore: 8.5,
        blurb: 'A girl works in a bathhouse for gods to free her parents; the Academy Award winner and the highest-rated film the studio has made.',
      },
      {
        title: 'Grave of the Fireflies',
        year: 1988,
        tmdbId: 12477,
        posterPath: 'https://image.tmdb.org/t/p/w342/k9tv1rXZbOhH7eiCk378x61kNQ1.jpg',
        tmdbScore: 8.4,
        blurb: 'Two children starve in wartime Japan. The film on this list you will only ever watch once.',
      },
      {
        title: "Howl's Moving Castle",
        year: 2004,
        tmdbId: 4935,
        posterPath: 'https://image.tmdb.org/t/p/w342/13kOl2v0nD2OLbVSHnHk8GUFEhO.jpg',
        tmdbScore: 8.4,
        blurb: 'A cursed hatmaker and a vain wizard in a walking house; the most romantic thing the studio made.',
      },
      {
        title: 'Princess Mononoke',
        year: 1997,
        tmdbId: 128,
        posterPath: 'https://image.tmdb.org/t/p/w342/cMYCDADoLKLbB83g4WnJegaZimC.jpg',
        tmdbScore: 8.3,
        blurb: "Miyazaki's hardest and angriest film, a war between industry and forest where nobody is the villain.",
      },
      {
        title: 'My Neighbor Totoro',
        year: 1988,
        tmdbId: 8392,
        posterPath: 'https://image.tmdb.org/t/p/w342/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg',
        tmdbScore: 8.1,
        blurb: 'Two sisters, a house in the country, a sick mother, and the gentlest film ever made about waiting.',
      },
      {
        title: 'The Tale of the Princess Kaguya',
        year: 2013,
        tmdbId: 149871,
        posterPath: 'https://image.tmdb.org/t/p/w342/cQidJuA546OSSXKWXoiCeINDxuj.jpg',
        tmdbScore: 8.1,
        blurb: "Takahata's folk tale drawn like moving charcoal sketches; no other Ghibli film looks like it.",
      },
      {
        title: 'Castle in the Sky',
        year: 1986,
        tmdbId: 10515,
        posterPath: 'https://image.tmdb.org/t/p/w342/41XxSsJc5OrulP0m7TrrUeO2hoz.jpg',
        tmdbScore: 8.0,
        blurb: "The studio's first official film: sky pirates, a floating city, and pure adventure-serial momentum.",
      },
      {
        title: 'Nausicaa of the Valley of the Wind',
        year: 1984,
        tmdbId: 81,
        posterPath: 'https://image.tmdb.org/t/p/w342/tcrkfB8SRPQCgwI88hQScua6nxh.jpg',
        tmdbScore: 7.9,
        blurb: "The pre-Ghibli origin: a princess in a poisoned world, and half the studio's later ideas in first draft.",
      },
      {
        title: 'Whisper of the Heart',
        year: 1995,
        tmdbId: 37797,
        posterPath: 'https://image.tmdb.org/t/p/w342/5FROLD8zpWFs9ja7aYho1uOMJHg.jpg',
        tmdbScore: 7.9,
        blurb: 'A junior-high writer chases a boy and a calling; the most down-to-earth film in the catalogue.',
      },
      {
        title: 'When Marnie Was There',
        year: 2014,
        tmdbId: 242828,
        posterPath: 'https://image.tmdb.org/t/p/w342/vug1dvDI1tSa60Z8qjCuUE7ntkO.jpg',
        tmdbScore: 7.9,
        blurb: "A lonely girl and a ghostly friendship in a seaside marsh; the studio's quietest late film.",
      },
      {
        title: "Kiki's Delivery Service",
        year: 1989,
        tmdbId: 16859,
        posterPath: 'https://image.tmdb.org/t/p/w342/Aufa4YdZIv4AXpR9rznwVA5SEfd.jpg',
        tmdbScore: 7.8,
        blurb: 'A young witch opens a delivery business and burns out; the truest film about work in the catalogue.',
      },
      {
        title: 'Porco Rosso',
        year: 1992,
        tmdbId: 11621,
        posterPath: 'https://image.tmdb.org/t/p/w342/8mIvSvnVBApfORL9N6S38Q7wD6A.jpg',
        tmdbScore: 7.8,
        blurb: "A World War I ace cursed with a pig's face flies the Adriatic; melancholy wearing a comedy's clothes.",
      },
      {
        title: 'Ponyo',
        year: 2008,
        tmdbId: 12429,
        posterPath: 'https://image.tmdb.org/t/p/w342/yp8vEZflGynlEylxEesbYasc06i.jpg',
        tmdbScore: 7.8,
        blurb: 'A goldfish decides to become a girl; pure preschool joy animated with absurd, hand-drawn extravagance.',
      },
      {
        title: 'The Wind Rises',
        year: 2013,
        tmdbId: 149870,
        posterPath: 'https://image.tmdb.org/t/p/w342/jfwSexzlIzaOgxP9A8bTA6t8YYb.jpg',
        tmdbScore: 7.8,
        blurb: 'A biography of a wartime aircraft designer, and Miyazaki arguing with himself about beauty and complicity.',
      },
      {
        title: 'Arrietty',
        year: 2010,
        tmdbId: 51739,
        posterPath: 'https://image.tmdb.org/t/p/w342/3lSRaSjDp2nkXMQkzzjpRi3035O.jpg',
        tmdbScore: 7.7,
        blurb: 'Borrowers living under the floorboards; small-scale in every sense and lovely within it.',
      },
      {
        title: 'From Up on Poppy Hill',
        year: 2011,
        tmdbId: 83389,
        posterPath: 'https://image.tmdb.org/t/p/w342/rRLYX4RZIyloHSJwvZKAhphAjiB.jpg',
        tmdbScore: 7.5,
        blurb: 'A 1963 schoolgirl romance around a condemned clubhouse; modest, warm, and better than its reputation.',
      },
      {
        title: 'Only Yesterday',
        year: 1991,
        tmdbId: 15080,
        posterPath: 'https://image.tmdb.org/t/p/w342/tOSnFE9e82iH3ZAzSTtuOkBsabJ.jpg',
        tmdbScore: 7.4,
        blurb: "A Tokyo office worker revisits her childhood on a farm trip; Takahata's adult drama, decades ahead of its time.",
      },
      {
        title: 'The Boy and the Heron',
        year: 2023,
        tmdbId: 508883,
        posterPath: 'https://image.tmdb.org/t/p/w342/f4oZTcfGrVTXKTWg157AwikXqmP.jpg',
        tmdbScore: 7.4,
        blurb: "Miyazaki's late, strange self-portrait; more haunted and less tidy than anything before it.",
      },
      {
        title: 'Pom Poko',
        year: 1994,
        tmdbId: 15283,
        posterPath: 'https://image.tmdb.org/t/p/w342/gyoJmFf24MOUc4TTu97sd0cHIQF.jpg',
        tmdbScore: 7.2,
        blurb: "Shape-shifting raccoon dogs fight suburban development; the studio's oddest film and its most direct eco-fable.",
      },
      {
        title: 'The Cat Returns',
        year: 2002,
        tmdbId: 15370,
        posterPath: 'https://image.tmdb.org/t/p/w342/pqyY7IEWkCWNZ7EuRStQaJITEta.jpg',
        tmdbScore: 7.1,
        blurb: 'A girl is abducted into a kingdom of cats; a light 75-minute lark, and knowingly so.',
      },
      {
        title: 'My Neighbors the Yamadas',
        year: 1999,
        tmdbId: 16198,
        posterPath: 'https://image.tmdb.org/t/p/w342/nj0ijnOozQtu52r0ncut769G1FX.jpg',
        tmdbScore: 7.0,
        blurb: 'A family told in comic-strip vignettes; Takahata experimenting, charming in pieces rather than as a whole.',
      },
      {
        title: 'Tales from Earthsea',
        year: 2006,
        tmdbId: 37933,
        posterPath: 'https://image.tmdb.org/t/p/w342/y0VnJt4eRPMjA1hpJ8f1EFoVaSf.jpg',
        tmdbScore: 6.5,
        blurb: "Goro Miyazaki's debut, adapting Le Guin without her blessing; handsome and hollow.",
      },
      {
        title: 'Ocean Waves',
        year: 1993,
        tmdbId: 21057,
        posterPath: 'https://image.tmdb.org/t/p/w342/fSR1LLMIJZ6WcQEkM82yKy4F9vQ.jpg',
        tmdbScore: 6.4,
        blurb: "A made-for-TV teen love triangle by the studio's younger staff; slight, but honest about adolescence.",
      },
      {
        title: 'Earwig and the Witch',
        year: 2020,
        tmdbId: 683127,
        posterPath: 'https://image.tmdb.org/t/p/w342/9oK820JieICOcfUhI6mkpFrcA9m.jpg',
        tmdbScore: 5.9,
        blurb: "The studio's first CG feature, and by some distance its lowest-rated film.",
      },
    ],
    appNote:
      'If a list like this turns into a watching project, I Like Movies, the free iPhone and Android app behind this page, is built for exactly that: keep the films you have not seen on your watchlist, rate them as you go, and see where each one is streaming in your country before you press play.',
    faqs: [
      {
        q: 'How is this list ranked?',
        a: [
          'By TMDB user score as of August 2026, the community rating on The Movie Database, with ties broken by release year, older first. The scores are printed next to each film and checkable on TMDB; nothing here is the author\'s personal ordering.',
        ],
      },
      {
        q: 'What is the best Studio Ghibli movie?',
        a: [
          'By viewer score, Spirited Away at 8.5: it also won the Academy Award and remains the studio\'s biggest film. Grave of the Fireflies and Howl\'s Moving Castle sit just behind at 8.4.',
        ],
      },
      {
        q: 'Which Studio Ghibli film should I watch first?',
        a: [
          'My Neighbor Totoro for children or a family evening, Spirited Away for everyone else. Every Ghibli film stands alone, so nothing stops you starting anywhere; these two are simply the surest first impressions.',
        ],
      },
      {
        q: 'Do I need to watch Studio Ghibli films in order?',
        a: [
          'No. There are no sequels and no shared story anywhere in the catalogue, so release order carries no advantage. Pick by mood, not by date.',
        ],
      },
      {
        q: 'Is Nausicaa a Studio Ghibli film?',
        a: [
          'Technically no: it premiered in 1984, a year before the studio existed. In practice yes: Miyazaki directed it, the core team made it, its success funded the studio\'s founding, and it is distributed alongside the rest of the catalogue. It is counted here.',
        ],
      },
      {
        q: 'Is Grave of the Fireflies on the streaming services with the other Ghibli films?',
        a: [
          'Often not: its rights sit with a different company than the rest of the catalogue, so it is frequently missing from the platforms that carry everything else. Where it streams varies by country, so check availability where you live.',
        ],
      },
    ],
  },
  {
    slug: 'christopher-nolan-films-ranked',
    published: '2026-08-26',
    modified: '2026-09-21',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/9FE5eD92WfVCiivM9Pq9GVSrlWk.jpg',
    heroPosition: 'center 15%',
    title: 'Every Christopher Nolan film ranked by viewer score',
    metaDescription:
      'All 13 Christopher Nolan films ranked by TMDB user score, from The Dark Knight and Interstellar at 8.5 through The Odyssey to Insomnia, with one honest sentence each.',
    h1: 'Every Christopher Nolan film, ranked by viewer score',
    intro: [
      'This list ranks all 13 Christopher Nolan feature films by their TMDB user score, the community rating on The Movie Database, as of August 2026. TMDB is the same database the I Like Movies app runs on, the scores are checkable on any film\'s TMDB page, and ties are broken by release year, older first. A 0.1 gap is a coin flip; a bigger one is a real signal.',
      'Nearly everything here stands alone. The one internal order that matters: the three Batman films (Batman Begins, The Dark Knight, The Dark Knight Rises) are a trilogy and should be watched in that order, wherever they sit in the ranking.',
    ],
    ranked: true,
    listHeading: 'The ranking',
    items: [
      {
        title: 'The Dark Knight',
        year: 2008,
        tmdbId: 155,
        posterPath: 'https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        tmdbScore: 8.5,
        blurb: 'The middle Batman film and the reason superhero films get compared to crime epics; Heath Ledger\'s Joker is the pull, the ferry dilemma is the keeper.',
      },
      {
        title: 'Interstellar',
        year: 2014,
        tmdbId: 157336,
        posterPath: 'https://image.tmdb.org/t/p/w342/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg',
        tmdbScore: 8.5,
        blurb: 'A father flies through a wormhole to outrun a dying Earth; the most emotional film Nolan has made, scored by Zimmer\'s church organ.',
      },
      {
        title: 'Inception',
        year: 2010,
        tmdbId: 27205,
        posterPath: 'https://image.tmdb.org/t/p/w342/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg',
        tmdbScore: 8.4,
        blurb: 'A heist inside layered dreams, and the rare blockbuster whose structure is the spectacle.',
      },
      {
        title: 'Memento',
        year: 2000,
        tmdbId: 77,
        posterPath: 'https://image.tmdb.org/t/p/w342/nzlv62aC0octS5AklAiWpXLX9Z0.jpg',
        tmdbScore: 8.2,
        blurb: 'A man with no short-term memory hunts his wife\'s killer, told backwards; the breakthrough, still the tightest script.',
      },
      {
        title: 'The Prestige',
        year: 2006,
        tmdbId: 1124,
        posterPath: 'https://image.tmdb.org/t/p/w342/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg',
        tmdbScore: 8.2,
        blurb: 'Two rival magicians destroy themselves over one trick; the Nolan film that rewards a second watch most.',
      },
      {
        title: 'Oppenheimer',
        year: 2023,
        tmdbId: 872585,
        posterPath: 'https://image.tmdb.org/t/p/w342/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
        tmdbScore: 8.0,
        blurb: 'Three hours inside the head of the man who built the bomb; Best Picture winner and the biggest biopic ever made.',
      },
      {
        title: 'The Odyssey',
        year: 2026,
        tmdbId: 1368337,
        posterPath: 'https://image.tmdb.org/t/p/w342/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg',
        tmdbScore: 8.0,
        blurb: 'Homer\'s epic shot on IMAX film with Matt Damon as Odysseus; the newest entry, and its score is still settling.',
      },
      {
        title: 'The Dark Knight Rises',
        year: 2012,
        tmdbId: 49026,
        posterPath: 'https://image.tmdb.org/t/p/w342/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg',
        tmdbScore: 7.8,
        blurb: 'The trilogy\'s heaviest and most operatic chapter; closes the Batman story properly, which almost no trilogy manages.',
      },
      {
        title: 'Batman Begins',
        year: 2005,
        tmdbId: 272,
        posterPath: 'https://image.tmdb.org/t/p/w342/sPX89Td70IDDjVr85jdSBb4rWGr.jpg',
        tmdbScore: 7.7,
        blurb: 'The film that rebuilt Batman as crime drama; the origin story later films are still measured against.',
      },
      {
        title: 'Dunkirk',
        year: 2017,
        tmdbId: 374720,
        posterPath: 'https://image.tmdb.org/t/p/w342/b4Oe15CGLL61Ped0RAS9JpqdmCt.jpg',
        tmdbScore: 7.4,
        blurb: 'The evacuation told on three interlocking clocks: an hour, a day, a week; war as pure suspense engineering, almost wordless.',
      },
      {
        title: 'Tenet',
        year: 2020,
        tmdbId: 577922,
        posterPath: 'https://image.tmdb.org/t/p/w342/aCIFMriQh8rvhxpN1IWGgvH0Tlg.jpg',
        tmdbScore: 7.2,
        blurb: 'Espionage with time flowing both ways; the most demanding watch here, and it knows it.',
      },
      {
        title: 'Following',
        year: 1998,
        tmdbId: 11660,
        posterPath: 'https://image.tmdb.org/t/p/w342/3bX6VVSMf0dvzk5pMT4ALG5A92d.jpg',
        tmdbScore: 7.1,
        blurb: 'A no-budget black-and-white debut about a writer who follows strangers; 69 minutes, and the obsessions are already all there.',
      },
      {
        title: 'Insomnia',
        year: 2002,
        tmdbId: 320,
        posterPath: 'https://image.tmdb.org/t/p/w342/riVXh3EimGO0y5dgQxEWPRy5Itg.jpg',
        tmdbScore: 7.0,
        blurb: 'A sleepless detective unravels under the midnight sun; the only Nolan film from someone else\'s script, and Pacino\'s last great lead.',
      },
    ],
    appNote:
      'Working through a filmography is exactly what I Like Movies, the free iPhone and Android app behind this page, is for: put the ones you have not seen on your watchlist, rate as you go, and see where each film streams in your country before you press play.',
    faqs: [
      {
        q: 'How is this list ranked?',
        a: [
          'By TMDB user score as of August 2026, the community rating on The Movie Database, with ties broken by release year, older first. The scores are printed next to each film and checkable on TMDB; nothing here is the author\'s personal ordering.',
        ],
      },
      {
        q: 'What is Christopher Nolan\'s best film?',
        a: [
          'By viewer score it is a tie at 8.5 between The Dark Knight and Interstellar, with Inception just behind at 8.4. Which of the three someone names usually says more about them than about the films.',
        ],
      },
      {
        q: 'Do Christopher Nolan\'s films need to be watched in order?',
        a: [
          'No, with one exception: Batman Begins, The Dark Knight and The Dark Knight Rises are a trilogy and belong in that order. Everything else is standalone, so a score-order or mood-order run works fine.',
        ],
      },
      {
        q: 'What is Christopher Nolan\'s newest film?',
        a: [
          'The Odyssey, released in July 2026: Homer\'s epic shot on IMAX cameras, with Matt Damon as Odysseus. Its score is newer than the rest and may drift more than the others as ratings accumulate.',
        ],
      },
    ],
  },
  {
    slug: 'great-films-under-100-minutes',
    published: '2026-08-26',
    modified: '2026-09-21',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/qqHQsStV6exghCM7zbObuYBiYxw.jpg',
    heroPosition: 'center 20%',
    title: 'Great films under 100 minutes for a tired weeknight',
    metaDescription:
      'Twenty-one genuinely great films under 100 minutes, ranked by TMDB user score, from 12 Angry Men to Paddington, with the runtime printed next to every one.',
    h1: 'Great films under 100 minutes, ranked',
    intro: [
      'The tired-weeknight problem: it is 21:30, a three-hour epic is off the table, and everything short in the menus looks disposable. This list is the counter-evidence: twenty-one films under 100 minutes, every runtime checked against TMDB, ranked by TMDB user score as of August 2026, ties broken by release year, older first.',
      'This one is a curated shortlist rather than a complete catalogue of anything, so the selection is the editorial act: a spread of moods from courtroom drama to zombie comedy, each one genuinely finishable before midnight. The buttons above the list re-sort it by date if you prefer.',
    ],
    ranked: true,
    listHeading: 'The list',
    items: [
      {
        title: '12 Angry Men',
        year: 1957,
        tmdbId: 389,
        posterPath: 'https://image.tmdb.org/t/p/w342/zhG3vKWyDRaZYoaww1UVAi29T9h.jpg',
        tmdbScore: 8.6,
        runtimeMin: 97,
        blurb: 'One jury room, one holdout, ninety-seven minutes; still the model for how much cinema fits in one room.',
      },
      {
        title: 'Modern Times',
        year: 1936,
        tmdbId: 3082,
        posterPath: 'https://image.tmdb.org/t/p/w342/AthaPakkuCLROdKxtRbKWclkDBK.jpg',
        tmdbScore: 8.3,
        runtimeMin: 87,
        blurb: 'A factory worker cracks under the machine age and drifts through the Depression with a homeless young woman; Chaplin\'s last outing as the Tramp, and his last silent film.',
      },
      {
        title: 'My Neighbor Totoro',
        year: 1988,
        tmdbId: 8392,
        posterPath: 'https://image.tmdb.org/t/p/w342/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg',
        tmdbScore: 8.1,
        runtimeMin: 86,
        blurb: 'Two sisters and a forest spirit; the gentlest possible landing for a frayed evening.',
      },
      {
        title: 'La Haine',
        year: 1995,
        tmdbId: 406,
        posterPath: 'https://image.tmdb.org/t/p/w342/hY4exng4s29RzDbtQInjx9MA3PZ.jpg',
        tmdbScore: 8.1,
        runtimeMin: 98,
        blurb: 'Twenty-four hours in the Paris banlieues after a riot; furious, funny, and shot in timeless black and white.',
      },
      {
        title: 'WALL-E',
        year: 2008,
        tmdbId: 10681,
        posterPath: 'https://image.tmdb.org/t/p/w342/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg',
        tmdbScore: 8.1,
        runtimeMin: 98,
        blurb: 'A lone waste-compacting robot left to tidy an abandoned Earth falls for a sleek visiting probe and follows her across the galaxy; Pixar\'s near-wordless first act is its boldest.',
      },
      {
        title: 'Rashomon',
        year: 1950,
        tmdbId: 548,
        posterPath: 'https://image.tmdb.org/t/p/w342/ijWibsAU1iBcCD8tuIZfTmDzMVE.jpg',
        tmdbScore: 8.0,
        runtimeMin: 88,
        blurb: 'One crime, four contradictory tellings; the film that gave unreliable narration its name.',
      },
      {
        title: 'Toy Story',
        year: 1995,
        tmdbId: 862,
        posterPath: 'https://image.tmdb.org/t/p/w342/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg',
        tmdbScore: 8.0,
        runtimeMin: 81,
        blurb: 'The first all-CG feature and still one of the tightest scripts in animation.',
      },
      {
        title: 'The Iron Giant',
        year: 1999,
        tmdbId: 10386,
        posterPath: 'https://image.tmdb.org/t/p/w342/k1Cv5CHJvqGWK1xJDUJz8DojFEy.jpg',
        tmdbScore: 8.0,
        runtimeMin: 86,
        blurb: 'A boy hides a giant robot from the Cold War; Brad Bird\'s debut, and a guaranteed lump in the throat.',
      },
      {
        title: 'Persepolis',
        year: 2007,
        tmdbId: 2011,
        posterPath: 'https://image.tmdb.org/t/p/w342/aU8i2QAdTyRR1nYb36Gq51xXP8p.jpg',
        tmdbScore: 7.9,
        runtimeMin: 95,
        blurb: 'Growing up through the Iranian revolution, drawn in stark animated ink; a memoir that moves like a thriller.',
      },
      {
        title: 'Stand by Me',
        year: 1986,
        tmdbId: 235,
        posterPath: 'https://image.tmdb.org/t/p/w342/vz0w9BSehcqjDcJOjRaCk7fgJe7.jpg',
        tmdbScore: 7.8,
        runtimeMin: 89,
        blurb: 'Four boys walk the train tracks to find a body; the definitive film about being twelve.',
      },
      {
        title: 'Before Sunset',
        year: 2004,
        tmdbId: 80,
        posterPath: 'https://image.tmdb.org/t/p/w342/4sW5XH9ZfYXpvFzev00S1IGAEbg.jpg',
        tmdbScore: 7.8,
        runtimeMin: 80,
        blurb: 'Two people talk through Paris in real time, nine years after their one night; eighty minutes, perfect ending.',
      },
      {
        title: 'Fantastic Mr. Fox',
        year: 2009,
        tmdbId: 10315,
        posterPath: 'https://image.tmdb.org/t/p/w342/bOVr292mwn3jxr1e0NmUPM1rcjo.jpg',
        tmdbScore: 7.8,
        runtimeMin: 87,
        blurb: 'Wes Anderson does Roald Dahl in stop motion; dry, handsome, and over before the kettle cools.',
      },
      {
        title: 'One Cut of the Dead',
        year: 2017,
        tmdbId: 513434,
        posterPath: 'https://image.tmdb.org/t/p/w342/rws34k2bqYVo2B5MkhKAbV8925j.jpg',
        tmdbScore: 7.6,
        runtimeMin: 96,
        blurb: 'A zombie film that appears terrible for half an hour and then becomes the most joyful film about filmmaking in years; go in blind.',
      },
      {
        title: 'Shaun of the Dead',
        year: 2004,
        tmdbId: 747,
        posterPath: 'https://image.tmdb.org/t/p/w342/dgXPhzNJH8HFTBjXPB177yNx6RI.jpg',
        tmdbScore: 7.5,
        runtimeMin: 99,
        blurb: 'A slacker fights the apocalypse with a cricket bat; the romzomcom that made Edgar Wright\'s name.',
      },
      {
        title: 'What We Do in the Shadows',
        year: 2014,
        tmdbId: 246741,
        posterPath: 'https://image.tmdb.org/t/p/w342/a2rD3i3DBMeYbA34rBv6z3B9S3a.jpg',
        tmdbScore: 7.5,
        runtimeMin: 86,
        blurb: 'A documentary crew follows vampire flatmates in Wellington; the highest joke-per-minute rate on this list.',
      },
      {
        title: 'This Is Spinal Tap',
        year: 1984,
        tmdbId: 11031,
        posterPath: 'https://image.tmdb.org/t/p/w342/b3lllDltoBws5uKZzBYVSjpjjJx.jpg',
        tmdbScore: 7.4,
        runtimeMin: 82,
        blurb: 'The fake rock documentary every real one now gets compared to; these go to eleven.',
      },
      {
        title: 'Airplane!',
        year: 1980,
        tmdbId: 813,
        posterPath: 'https://image.tmdb.org/t/p/w342/7Q3efxd3AF1vQjlSxnlerSA7RzN.jpg',
        tmdbScore: 7.3,
        runtimeMin: 88,
        blurb: 'A gag every ten seconds for eighty-eight minutes; surely the densest comedy ever made, and stop calling me Shirley.',
      },
      {
        title: 'Run Lola Run',
        year: 1998,
        tmdbId: 104,
        posterPath: 'https://image.tmdb.org/t/p/w342/v0giIi4bTILVhNhJajet3WWY3FA.jpg',
        tmdbScore: 7.3,
        runtimeMin: 80,
        blurb: 'Lola has twenty minutes to find 100,000 marks, told three times; pure kinetic energy at eighty minutes.',
      },
      {
        title: 'Frances Ha',
        year: 2013,
        tmdbId: 121986,
        posterPath: 'https://image.tmdb.org/t/p/w342/jrq1NoKvsxWCcffVOjegiYwloFN.jpg',
        tmdbScore: 7.3,
        runtimeMin: 86,
        blurb: 'A dancer in New York fails upward with style; Greta Gerwig\'s calling card, light on plot and full of life.',
      },
      {
        title: 'Coherence',
        year: 2014,
        tmdbId: 220289,
        posterPath: 'https://image.tmdb.org/t/p/w342/ezUtb9m5DeLwL2gxi4gktzNCvQv.jpg',
        tmdbScore: 7.2,
        runtimeMin: 89,
        blurb: 'A dinner party fractures as a comet passes; micro-budget sci-fi that runs entirely on ideas.',
      },
      {
        title: 'Paddington',
        year: 2014,
        tmdbId: 116149,
        posterPath: 'https://image.tmdb.org/t/p/w342/wpchRGhRhvhtU083PfX2yixXtiw.jpg',
        tmdbScore: 7.1,
        runtimeMin: 95,
        blurb: 'A polite bear looks for a home in London; the safest possible pick for any mixed room.',
      },
    ],
    appNote:
      'Nights like this are what the watchlist in I Like Movies, the free iPhone and Android app behind this page, is for: save the ones that appeal now, and when the tired evening arrives the shortlist is already made, with streaming availability for your country shown per title.',
    related: [
      {
        href: '/what-to-watch-together',
        label: 'how to decide what to watch together',
      },
    ],
    faqs: [
      {
        q: 'How is this list ranked?',
        a: [
          'The films are picked editorially, then ranked by TMDB user score as of August 2026, ties broken by release year, older first. Every runtime is taken from TMDB, and every film here runs under 100 minutes.',
        ],
      },
      {
        q: 'What is a good movie under 90 minutes?',
        a: [
          'From this list: Before Sunset and Run Lola Run at 80 minutes, Toy Story at 81, This Is Spinal Tap at 82, and My Neighbor Totoro, The Iron Giant, Frances Ha and What We Do in the Shadows all at 86. All of them are complete films, not padded shorts.',
        ],
      },
      {
        q: 'Which of these films are fine for kids?',
        a: [
          'My Neighbor Totoro, Toy Story, The Iron Giant, Fantastic Mr. Fox and Paddington. The rest range from teen-fine (Stand by Me) to firmly not (La Haine); check a parental guide where it matters.',
        ],
      },
      {
        q: 'Why under 100 minutes?',
        a: [
          'Because the runtime is the constraint on a weeknight: starting a 100-minute film at 21:30 still ends the evening before midnight. The cut-off is arbitrary but honest, and every runtime here is verified rather than rounded down.',
        ],
      },
    ],
  },
  {
    slug: 'best-dutch-films',
    published: '2026-09-09',
    modified: '2026-09-21',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/gcXbxHjkUwLV4HrE2oJcbP7UGTA.jpg',
    heroPosition: 'center 45%',
    title: 'The best Dutch films to watch, ranked by viewer score',
    metaDescription:
      'Fifteen notable Dutch films ranked by TMDB user score, from The Vanishing and Black Book at 7.4 down to Riphagen at 6.5, each with one plain sentence on what it is.',
    h1: 'The best Dutch films, ranked',
    intro: [
      "This list ranks 15 notable Dutch films by their TMDB user score, the community rating on The Movie Database, as of September 2026. TMDB is the same database the I Like Movies app runs on, every score is checkable on a film's TMDB page, and ties are broken by release year, older first. Treat a 0.1 gap as a coin flip and anything wider as a real signal. TMDB scores run a little below IMDb, so read them against each other, not against IMDb.",
      'Dutch cinema is small and travels less than it should, so this is a curated cross-section of the films that did travel: three winners of the Academy Award for Best Foreign Language Film, the Dutch period of Paul Verhoeven before he left for Hollywood, and the wartime dramas the country keeps returning to. It is a starting shelf rather than a full history. The buttons above the list re-sort it by date if you would rather browse chronologically.',
    ],
    ranked: true,
    listHeading: 'The ranking',
    items: [
      {
        title: 'The Vanishing',
        year: 1988,
        tmdbId: 8740,
        posterPath: 'https://image.tmdb.org/t/p/w342/eE5bbuRJluooG2MjEAsLEYyuJoa.jpg',
        tmdbScore: 7.4,
        blurb: "A man whose girlfriend vanished at a motorway rest stop accepts a meeting with her abductor to find out what happened; George Sluizer's original, made before his own Hollywood remake.",
      },
      {
        title: 'Simon',
        year: 2004,
        tmdbId: 33440,
        posterPath: 'https://image.tmdb.org/t/p/w342/3zRr8prAWZ0mp2nBLrnd8IlB0Bl.jpg',
        tmdbScore: 7.4,
        blurb: "A gay dentist recalls his long friendship with Simon, a straight, terminally ill soft-drug dealer; Eddy Terstall's warm, matter-of-fact Amsterdam drama.",
      },
      {
        title: 'Black Book',
        year: 2006,
        tmdbId: 9075,
        posterPath: 'https://image.tmdb.org/t/p/w342/vZaYDWa3IqTNKsHCsUr72J4zTJ6.jpg',
        tmdbScore: 7.4,
        blurb: "A Jewish singer infiltrates the regional Gestapo for the resistance in the last months of the war; Paul Verhoeven's return to the Netherlands after two decades in Hollywood.",
      },
      {
        title: 'Character',
        year: 1997,
        tmdbId: 17139,
        posterPath: 'https://image.tmdb.org/t/p/w342/v7TWGTZ6fNkY72IyoiVIcnlwniU.jpg',
        tmdbScore: 7.3,
        blurb: "A young lawyer is questioned over the death of the ruthless bailiff who was his estranged father; Mike van Diem's period drama, winner of the Academy Award for Best Foreign Language Film.",
      },
      {
        title: 'Soldier of Orange',
        year: 1977,
        tmdbId: 633,
        posterPath: 'https://image.tmdb.org/t/p/w342/kdlk0cz97i8Fyb1ZFpp9tokHxGD.jpg',
        tmdbScore: 7.1,
        blurb: "Dutch students take diverging paths through the occupation, from resistance to collaboration; Verhoeven's breakthrough, drawn from Erik Hazelhoff Roelfzema's wartime memoir.",
      },
      {
        title: 'Suskind',
        year: 2012,
        tmdbId: 84057,
        posterPath: 'https://image.tmdb.org/t/p/w342/gUTHRtIkXpRbQb6dCVCGnd81I5g.jpg',
        tmdbScore: 7.0,
        blurb: "A Jewish administrator running Amsterdam's deportation theatre smuggles children to safety while trying to shield his own family; a wartime drama based on the real Walter Suskind.",
      },
      {
        title: 'The Northerners',
        year: 1992,
        tmdbId: 5899,
        posterPath: 'https://image.tmdb.org/t/p/w342/urIKSwOoTez21y0kIkRRu0oSrgJ.jpg',
        tmdbScore: 6.9,
        blurb: "Life curdles among the residents of a single unfinished street on the edge of a forest in 1960; Alex van Warmerdam's deadpan comedy of Dutch suburbia.",
      },
      {
        title: "Antonia's Line",
        year: 1995,
        tmdbId: 880,
        posterPath: 'https://image.tmdb.org/t/p/w342/nUCVi6bBIL7LGC61nYaCqikAhIA.jpg',
        tmdbScore: 6.9,
        blurb: "A matriarch returns to her village after the war and raises four generations of women on her own terms; Marleen Gorris's film, winner of the Academy Award for Best Foreign Language Film.",
      },
      {
        title: 'Turkish Delight',
        year: 1973,
        tmdbId: 21035,
        posterPath: 'https://image.tmdb.org/t/p/w342/eqnlXShKgQbF3prxU6XYrC53z6F.jpg',
        tmdbScore: 6.8,
        blurb: "A sculptor looks back on his consuming, doomed affair with a free-spirited young woman; Verhoeven's explicit early hit, once voted the best Dutch film of the century.",
      },
      {
        title: 'The Assault',
        year: 1986,
        tmdbId: 2753,
        posterPath: 'https://image.tmdb.org/t/p/w342/wvklfVmpr4i5BexkvytKtpfu7DM.jpg',
        tmdbScore: 6.8,
        blurb: "A man spends forty years trying to understand the wartime night a collaborator was shot outside his family's house and the Germans razed it; Fons Rademakers's film, winner of the Academy Award for Best Foreign Language Film.",
      },
      {
        title: 'The Fourth Man',
        year: 1983,
        tmdbId: 29140,
        posterPath: 'https://image.tmdb.org/t/p/w342/iO7pYvGHcxekOqmQKsY4qeSygAi.jpg',
        tmdbScore: 6.7,
        blurb: "A bisexual writer suspects the glamorous woman he has taken up with has already buried three husbands; Verhoeven's Hitchcockian thriller of premonition and desire.",
      },
      {
        title: 'Winter in Wartime',
        year: 2008,
        tmdbId: 16564,
        posterPath: 'https://image.tmdb.org/t/p/w342/xwPAQjLoIqqAAGRZ5ke5j7OpKSH.jpg',
        tmdbScore: 6.7,
        blurb: "A boy in the occupied countryside hides a wounded British airman and learns how little he understands the adults around him; Martin Koolhoven's coming-of-age war film.",
      },
      {
        title: 'The Resistance Banker',
        year: 2018,
        tmdbId: 497916,
        posterPath: 'https://image.tmdb.org/t/p/w342/sqAJF2muVamUQfmGmrRK9w8s1KS.jpg',
        tmdbScore: 6.7,
        blurb: "Two brothers secretly bankroll the Dutch resistance by running a fraudulent bank under the occupation's nose; Joram Lursen's fact-based wartime thriller.",
      },
      {
        title: 'Borgman',
        year: 2013,
        tmdbId: 186929,
        posterPath: 'https://image.tmdb.org/t/p/w342/kasPhXDk4BI4FUS3ku5Y4GrgBJY.jpg',
        tmdbScore: 6.5,
        blurb: "A vagrant talks his way into a wealthy family's home and quietly dismantles their lives; Alex van Warmerdam's unexplained home-invasion parable, in competition at Cannes.",
      },
      {
        title: 'Riphagen',
        year: 2016,
        tmdbId: 400387,
        posterPath: 'https://image.tmdb.org/t/p/w342/u8OWkOvW6p31QsmQ4j32ZphPL24.jpg',
        tmdbScore: 6.5,
        blurb: 'A Dutch con man poses as a resistance ally to rob and betray the Jews he claims to be hiding; a fact-based occupation thriller built around one real collaborator.',
      },
    ],
    appNote:
      'The I Like Movies app is where a list like this becomes a plan: add any of these to a watchlist, mark the ones you have already seen, and rate them on a five star scale so the app learns which corner of Dutch cinema is yours. It shows where each title is streaming in your own country, and it tracks films and series in one place.',
    faqs: [
      {
        q: 'How is this list ranked?',
        a: [
          "By TMDB user score as of September 2026, the community rating on The Movie Database, with ties broken by release year, older first. The films are chosen editorially for a spread of eras and directors, then ordered by score, and every number is checkable on the film's TMDB page. Dutch films collect far fewer votes than Hollywood ones, so treat close scores as roughly equal.",
        ],
      },
      {
        q: 'What is the best Dutch film?',
        a: [
          "By viewer score on this list three titles sit together at the top on 7.4: The Vanishing, Simon and Black Book. Three other entries won the Academy Award for Best Foreign Language Film: Character, Antonia's Line and The Assault. Which is best depends on what you want from an evening.",
        ],
      },
      {
        q: 'Where should someone start with Dutch cinema?',
        a: [
          'The Vanishing for a quiet dread thriller, Black Book for a wartime epic, and Turkish Delight or Soldier of Orange for Paul Verhoeven before he left for Hollywood. Borgman is the way into the stranger, arthouse side.',
        ],
      },
      {
        q: 'Are these films in Dutch?',
        a: [
          'Most are in Dutch, with a few partly in German or English where the story crosses a border. Subtitle availability depends on where you watch, so this list makes no subtitle or streaming claims.',
        ],
      },
      {
        q: 'Where can I stream these films?',
        a: [
          'Availability changes constantly and depends on where you live, so this list makes no streaming claims. The I Like Movies app shows where each title is streaming in your own country, which is the fastest way to turn the list into a plan.',
        ],
      },
    ],
  },
];
