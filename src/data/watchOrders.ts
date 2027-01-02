// Copy for the watch-order pages: one entry per /<slug> page, each rendered
// by WatchOrderPage.astro from a tiny src/pages/<slug>.astro stub, and all of
// them listed automatically on /guides.
//
// Same contract as comparisons.ts: one source of truth, FAQs render twice
// (visible markup + FAQPage JSON-LD) and must never drift.
//
// Provenance: a page with hasAppTrack mirrors the app's curated franchise track
// (movies-agent-be cmd/seed_franchises, every TMDB id verified there), so the
// site and the app answer with the same catalogue, including the curatorial
// exclusions (anime recap films, non-canon crossovers). A page without a track
// carries TMDB ids checked against TMDB directly.
// A run-up list to a release (Before Avengers: Doomsday) is someone else's list,
// named as such in its blurb, and may hold titles outside the page's track.
//
// Editorial rules on top of the site-wide ones (no em dashes, only true
// claims): series sit in release order at their FIRST season's date, stated
// once; alternate-universe and anthology entries carry a note rather than a
// forced timeline slot; upcoming titles carry their year and no promise.

import type { PageDates } from './schema';

export type OrderItem = {
  title: string;
  year: number;
  /** 'film' | 'series' | 'special' — rendered as a small tag. */
  kind: 'film' | 'series' | 'special';
  /** Optional caveat: anthology, alternate universe, spans eras, etc. */
  note?: string;
  /** TMDB id, provenance for the baked poster (resolved out-of-band). */
  tmdbId?: number;
  /** Baked TMDB poster URL (w342); TV entries carry their series poster. */
  posterPath?: string;
};

export type OrderSection = {
  heading: string;
  /** One short paragraph under the heading: what this order is FOR. */
  blurb: string;
  items: OrderItem[];
};

/**
 * The groups of /watch-orders, in the order that page shows them. `more` heads
 * the list of siblings on each page of the group.
 */
export const WATCH_ORDER_GROUPS = [
  { key: 'superhero', name: 'Superheroes', more: 'More superhero watch orders' },
  { key: 'scifi', name: 'Science fiction', more: 'More science fiction watch orders' },
  { key: 'action', name: 'Action and adventure', more: 'More action and adventure watch orders' },
  { key: 'fantasy', name: 'Fantasy', more: 'More fantasy watch orders' },
  { key: 'horror', name: 'Horror', more: 'More horror watch orders' },
  { key: 'family', name: 'Family and animation', more: 'More family watch orders' },
  { key: 'tv', name: 'TV series', more: 'More TV series watch orders' },
  { key: 'anime', name: 'Anime and animated series', more: 'More anime and animated series' },
] as const;

export type WatchOrderGroup = (typeof WATCH_ORDER_GROUPS)[number]['key'];

export type WatchOrder = PageDates & {
  slug: string;
  franchise: string;
  /** The group on /watch-orders; its other pages are linked from this one. */
  group: WatchOrderGroup;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  sections: OrderSection[];
  /** Flagship film's TMDB backdrop (w1280), rendered as the page hero. */
  heroBackdrop?: string;
  /** CSS object-position for the hero crop (e.g. 'center 30%'). */
  heroPosition?: string;
  /** True only where the app actually ships a curated track. */
  hasAppTrack: boolean;
  /** Optional links to related pages (e.g. a release-week list), above "More watch orders". */
  related?: { href: string; label: string }[];
  faqs: { q: string; a: string[] }[];
};

export const WATCH_ORDERS: WatchOrder[] = [
  {
    slug: 'marvel-watch-order',
    published: '2026-08-18',
    modified: '2026-12-24',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/9BBTo63ANSmhC4e6r62OJFuK2GL.jpg',
    heroPosition: 'center 35%',
    franchise: 'Marvel Cinematic Universe',
    group: 'superhero',
    title: 'Marvel watch order: MCU films and series, release and story order',
    metaDescription:
      'The full MCU watch order: every film and Disney+ series in release order, plus the films in story (chronological) order. Updated as new titles arrive.',
    h1: 'Marvel watch order',
    intro: [
      'Two orders matter for the Marvel Cinematic Universe. Release order is how the saga was written to be seen: jokes, reveals and post-credit scenes assume it, and it is the right choice for a first watch. Story order rearranges the films by their in-universe timeline, which suits a rewatch.',
      'The lists below carry every MCU film and Disney+ series, updated as new titles arrive. Series appear at the date their first season aired.',
    ],
    sections: [
      {
        heading: 'Release order, films and series',
        blurb: 'The default. Watch top to bottom and every reveal lands the way it was built to.',
        items: [
          { title: 'Iron Man', year: 2008, tmdbId: 1726, posterPath: 'https://image.tmdb.org/t/p/w342/78lPtwv72eTNqFW9COBYI0dWDJa.jpg', kind: 'film' },
          { title: 'The Incredible Hulk', year: 2008, tmdbId: 1724, posterPath: 'https://image.tmdb.org/t/p/w342/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg', kind: 'film' },
          { title: 'Iron Man 2', year: 2010, tmdbId: 10138, posterPath: 'https://image.tmdb.org/t/p/w342/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg', kind: 'film' },
          { title: 'Thor', year: 2011, tmdbId: 10195, posterPath: 'https://image.tmdb.org/t/p/w342/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg', kind: 'film' },
          { title: 'Captain America: The First Avenger', year: 2011, tmdbId: 1771, posterPath: 'https://image.tmdb.org/t/p/w342/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg', kind: 'film' },
          { title: 'The Avengers', year: 2012, tmdbId: 24428, posterPath: 'https://image.tmdb.org/t/p/w342/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', kind: 'film' },
          { title: 'Iron Man 3', year: 2013, tmdbId: 68721, posterPath: 'https://image.tmdb.org/t/p/w342/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg', kind: 'film' },
          { title: 'Thor: The Dark World', year: 2013, tmdbId: 76338, posterPath: 'https://image.tmdb.org/t/p/w342/wp6OxE4poJ4G7c0U2ZIXasTSMR7.jpg', kind: 'film' },
          { title: 'Captain America: The Winter Soldier', year: 2014, tmdbId: 100402, posterPath: 'https://image.tmdb.org/t/p/w342/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg', kind: 'film' },
          { title: 'Guardians of the Galaxy', year: 2014, tmdbId: 118340, posterPath: 'https://image.tmdb.org/t/p/w342/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg', kind: 'film' },
          { title: 'Avengers: Age of Ultron', year: 2015, tmdbId: 99861, posterPath: 'https://image.tmdb.org/t/p/w342/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg', kind: 'film' },
          { title: 'Ant-Man', year: 2015, tmdbId: 102899, posterPath: 'https://image.tmdb.org/t/p/w342/rQRnQfUl3kfp78nCWq8Ks04vnq1.jpg', kind: 'film' },
          { title: 'Captain America: Civil War', year: 2016, tmdbId: 271110, posterPath: 'https://image.tmdb.org/t/p/w342/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg', kind: 'film' },
          { title: 'Doctor Strange', year: 2016, tmdbId: 284052, posterPath: 'https://image.tmdb.org/t/p/w342/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg', kind: 'film' },
          { title: 'Guardians of the Galaxy Vol. 2', year: 2017, tmdbId: 283995, posterPath: 'https://image.tmdb.org/t/p/w342/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg', kind: 'film' },
          { title: 'Spider-Man: Homecoming', year: 2017, tmdbId: 315635, posterPath: 'https://image.tmdb.org/t/p/w342/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg', kind: 'film' },
          { title: 'Thor: Ragnarok', year: 2017, tmdbId: 284053, posterPath: 'https://image.tmdb.org/t/p/w342/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg', kind: 'film' },
          { title: 'Black Panther', year: 2018, tmdbId: 284054, posterPath: 'https://image.tmdb.org/t/p/w342/uxzzxijgPIY7slzFvMotPv8wjKA.jpg', kind: 'film' },
          { title: 'Avengers: Infinity War', year: 2018, tmdbId: 299536, posterPath: 'https://image.tmdb.org/t/p/w342/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', kind: 'film' },
          { title: 'Ant-Man and the Wasp', year: 2018, tmdbId: 363088, posterPath: 'https://image.tmdb.org/t/p/w342/cFQEO687n1K6umXbInzocxcnAQz.jpg', kind: 'film' },
          { title: 'Captain Marvel', year: 2019, tmdbId: 299537, posterPath: 'https://image.tmdb.org/t/p/w342/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg', kind: 'film' },
          { title: 'Avengers: Endgame', year: 2019, tmdbId: 299534, posterPath: 'https://image.tmdb.org/t/p/w342/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg', kind: 'film' },
          { title: 'Spider-Man: Far From Home', year: 2019, tmdbId: 429617, posterPath: 'https://image.tmdb.org/t/p/w342/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg', kind: 'film' },
          { title: 'WandaVision', year: 2021, tmdbId: 85271, posterPath: 'https://image.tmdb.org/t/p/w342/ijWWwINc8h71NQ8j1LTJMFSj5wr.jpg', kind: 'series' },
          { title: 'The Falcon and the Winter Soldier', year: 2021, tmdbId: 88396, posterPath: 'https://image.tmdb.org/t/p/w342/6kbAMLteGO8yyewYau6bJ683sw7.jpg', kind: 'series' },
          { title: 'Loki', year: 2021, tmdbId: 84958, posterPath: 'https://image.tmdb.org/t/p/w342/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg', kind: 'series' },
          { title: 'Black Widow', year: 2021, tmdbId: 497698, posterPath: 'https://image.tmdb.org/t/p/w342/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg', kind: 'film' },
          { title: 'What If...?', year: 2021, tmdbId: 91363, posterPath: 'https://image.tmdb.org/t/p/w342/lztz5XBMG1x6Y5ubz7CxfPFsAcW.jpg', kind: 'series', note: 'animated anthology, alternate universes' },
          { title: 'Shang-Chi and the Legend of the Ten Rings', year: 2021, tmdbId: 566525, posterPath: 'https://image.tmdb.org/t/p/w342/9f2Q0U3IOsLgrI2HkvldwSABZy5.jpg', kind: 'film' },
          { title: 'Eternals', year: 2021, tmdbId: 524434, posterPath: 'https://image.tmdb.org/t/p/w342/lFByFSLV5WDJEv3KabbdAF959F2.jpg', kind: 'film' },
          { title: 'Hawkeye', year: 2021, tmdbId: 88329, posterPath: 'https://image.tmdb.org/t/p/w342/ct5pNE5dDHryHLDnxyZPYcqO1sz.jpg', kind: 'series' },
          { title: 'Spider-Man: No Way Home', year: 2021, tmdbId: 634649, posterPath: 'https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', kind: 'film' },
          { title: 'Moon Knight', year: 2022, tmdbId: 92749, posterPath: 'https://image.tmdb.org/t/p/w342/x6FsYvt33846IQnDSFxla9j0RX8.jpg', kind: 'series' },
          { title: 'Doctor Strange in the Multiverse of Madness', year: 2022, tmdbId: 453395, posterPath: 'https://image.tmdb.org/t/p/w342/ddJcSKbcp4rKZTmuyWaMhuwcfMz.jpg', kind: 'film' },
          { title: 'Ms. Marvel', year: 2022, tmdbId: 92782, posterPath: 'https://image.tmdb.org/t/p/w342/3HWWh92kZbD7odwJX7nKmXNZsYo.jpg', kind: 'series' },
          { title: 'Thor: Love and Thunder', year: 2022, tmdbId: 616037, posterPath: 'https://image.tmdb.org/t/p/w342/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg', kind: 'film' },
          { title: 'She-Hulk: Attorney at Law', year: 2022, tmdbId: 92783, posterPath: 'https://image.tmdb.org/t/p/w342/5xz2orV8f0usyrfGNshcoXHmiaV.jpg', kind: 'series' },
          { title: 'Werewolf by Night', year: 2022, tmdbId: 894205, posterPath: 'https://image.tmdb.org/t/p/w342/mvIvNKRIJPPS7WSFarFhOAGIVnU.jpg', kind: 'special' },
          { title: 'Black Panther: Wakanda Forever', year: 2022, tmdbId: 505642, posterPath: 'https://image.tmdb.org/t/p/w342/sv1xJUazXeYqALzczSZ3O6nkH75.jpg', kind: 'film' },
          { title: 'The Guardians of the Galaxy Holiday Special', year: 2022, tmdbId: 774752, posterPath: 'https://image.tmdb.org/t/p/w342/8dqXyslZ2hv49Oiob9UjlGSHSTR.jpg', kind: 'special' },
          { title: 'Ant-Man and the Wasp: Quantumania', year: 2023, tmdbId: 640146, posterPath: 'https://image.tmdb.org/t/p/w342/qnqGbB22YJ7dSs4o6M7exTpNxPz.jpg', kind: 'film' },
          { title: 'Guardians of the Galaxy Vol. 3', year: 2023, tmdbId: 447365, posterPath: 'https://image.tmdb.org/t/p/w342/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg', kind: 'film' },
          { title: 'Secret Invasion', year: 2023, tmdbId: 114472, posterPath: 'https://image.tmdb.org/t/p/w342/3rINdUPSy9AklJg74jWHOyUXuZd.jpg', kind: 'series' },
          { title: 'The Marvels', year: 2023, tmdbId: 609681, posterPath: 'https://image.tmdb.org/t/p/w342/9GBhzXMFjgcZ3FdR9w3bUMMTps5.jpg', kind: 'film' },
          { title: 'Echo', year: 2024, tmdbId: 122226, posterPath: 'https://image.tmdb.org/t/p/w342/vFyJH630cF68LohVYjQW49074Sy.jpg', kind: 'series' },
          { title: 'Deadpool & Wolverine', year: 2024, tmdbId: 533535, posterPath: 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', kind: 'film' },
          { title: 'Agatha All Along', year: 2024, tmdbId: 138501, posterPath: 'https://image.tmdb.org/t/p/w342/mGsxKwXUjojitRv2E9qMTbxbBRd.jpg', kind: 'series' },
          { title: 'Captain America: Brave New World', year: 2025, tmdbId: 822119, posterPath: 'https://image.tmdb.org/t/p/w342/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg', kind: 'film' },
          { title: 'Daredevil: Born Again', year: 2025, tmdbId: 202555, posterPath: 'https://image.tmdb.org/t/p/w342/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg', kind: 'series' },
          { title: 'Thunderbolts*', year: 2025, tmdbId: 986056, posterPath: 'https://image.tmdb.org/t/p/w342/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg', kind: 'film' },
          { title: 'Ironheart', year: 2025, tmdbId: 114471, posterPath: 'https://image.tmdb.org/t/p/w342/dOh6MJpdlQhYpLBhzhNQeYGKTZ5.jpg', kind: 'series' },
          { title: 'The Fantastic Four: First Steps', year: 2025, tmdbId: 617126, posterPath: 'https://image.tmdb.org/t/p/w342/nf5qaSEvyYSNeFH0YhSs5EsBLX9.jpg', kind: 'film', note: 'set on a separate Earth' },
          { title: 'Eyes of Wakanda', year: 2025, tmdbId: 241388, posterPath: 'https://image.tmdb.org/t/p/w342/yuOfb1MgnaGPa4guzV0n1IFYVGN.jpg', kind: 'series' },
          { title: 'Marvel Zombies', year: 2025, tmdbId: 138505, posterPath: 'https://image.tmdb.org/t/p/w342/mwKj9ERGFXsWot0nXgQ5yMQf9I7.jpg', kind: 'series', note: 'animated, alternate universe' },
          { title: 'Wonder Man', year: 2026, tmdbId: 198178, posterPath: 'https://image.tmdb.org/t/p/w342/6yy9nQlFt2l6UVWzrfhszFCaZ5C.jpg', kind: 'series' },
          { title: 'The Punisher: One Last Kill', year: 2026, tmdbId: 1439930, posterPath: 'https://image.tmdb.org/t/p/w342/qQclTgLMDvGBuUBFGHRipxkEwWR.jpg', kind: 'special' },
          { title: 'Spider-Man: Brand New Day', year: 2026, tmdbId: 969681, posterPath: 'https://image.tmdb.org/t/p/w342/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg', kind: 'film' },
          { title: 'VisionQuest', year: 2026, tmdbId: 213375, posterPath: 'https://image.tmdb.org/t/p/w342/WGyAyBPncfuu8MZhLY9RtfZPM0.jpg', kind: 'series', note: 'follows WandaVision' },
          { title: 'Avengers: Doomsday', year: 2026, tmdbId: 1003596, posterPath: 'https://image.tmdb.org/t/p/w342/sLYCyO58UvBuBtbHTQjPCCgJ4dG.jpg', kind: 'film', note: 'in cinemas since December 2026' },
        ],
      },
      {
        heading: 'Story order, films',
        blurb:
          'The films arranged by their in-universe timeline, for a rewatch. Alternate-universe entries and anthology series sit outside a single timeline, so this list keeps to the mainline films and specials.',
        items: [
          { title: 'Captain America: The First Avenger', year: 2011, tmdbId: 1771, posterPath: 'https://image.tmdb.org/t/p/w342/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg', kind: 'film', note: 'set in the 1940s' },
          { title: 'Captain Marvel', year: 2019, tmdbId: 299537, posterPath: 'https://image.tmdb.org/t/p/w342/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg', kind: 'film', note: 'set in 1995' },
          { title: 'Iron Man', year: 2008, tmdbId: 1726, posterPath: 'https://image.tmdb.org/t/p/w342/78lPtwv72eTNqFW9COBYI0dWDJa.jpg', kind: 'film' },
          { title: 'Iron Man 2', year: 2010, tmdbId: 10138, posterPath: 'https://image.tmdb.org/t/p/w342/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg', kind: 'film' },
          { title: 'The Incredible Hulk', year: 2008, tmdbId: 1724, posterPath: 'https://image.tmdb.org/t/p/w342/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg', kind: 'film' },
          { title: 'Thor', year: 2011, tmdbId: 10195, posterPath: 'https://image.tmdb.org/t/p/w342/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg', kind: 'film' },
          { title: 'The Avengers', year: 2012, tmdbId: 24428, posterPath: 'https://image.tmdb.org/t/p/w342/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', kind: 'film' },
          { title: 'Iron Man 3', year: 2013, tmdbId: 68721, posterPath: 'https://image.tmdb.org/t/p/w342/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg', kind: 'film' },
          { title: 'Thor: The Dark World', year: 2013, tmdbId: 76338, posterPath: 'https://image.tmdb.org/t/p/w342/wp6OxE4poJ4G7c0U2ZIXasTSMR7.jpg', kind: 'film' },
          { title: 'Captain America: The Winter Soldier', year: 2014, tmdbId: 100402, posterPath: 'https://image.tmdb.org/t/p/w342/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg', kind: 'film' },
          { title: 'Guardians of the Galaxy', year: 2014, tmdbId: 118340, posterPath: 'https://image.tmdb.org/t/p/w342/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg', kind: 'film' },
          { title: 'Guardians of the Galaxy Vol. 2', year: 2017, tmdbId: 283995, posterPath: 'https://image.tmdb.org/t/p/w342/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg', kind: 'film' },
          { title: 'Avengers: Age of Ultron', year: 2015, tmdbId: 99861, posterPath: 'https://image.tmdb.org/t/p/w342/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg', kind: 'film' },
          { title: 'Ant-Man', year: 2015, tmdbId: 102899, posterPath: 'https://image.tmdb.org/t/p/w342/rQRnQfUl3kfp78nCWq8Ks04vnq1.jpg', kind: 'film' },
          { title: 'Captain America: Civil War', year: 2016, tmdbId: 271110, posterPath: 'https://image.tmdb.org/t/p/w342/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg', kind: 'film' },
          { title: 'Black Widow', year: 2021, tmdbId: 497698, posterPath: 'https://image.tmdb.org/t/p/w342/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg', kind: 'film' },
          { title: 'Black Panther', year: 2018, tmdbId: 284054, posterPath: 'https://image.tmdb.org/t/p/w342/uxzzxijgPIY7slzFvMotPv8wjKA.jpg', kind: 'film' },
          { title: 'Spider-Man: Homecoming', year: 2017, tmdbId: 315635, posterPath: 'https://image.tmdb.org/t/p/w342/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg', kind: 'film' },
          { title: 'Doctor Strange', year: 2016, tmdbId: 284052, posterPath: 'https://image.tmdb.org/t/p/w342/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg', kind: 'film' },
          { title: 'Thor: Ragnarok', year: 2017, tmdbId: 284053, posterPath: 'https://image.tmdb.org/t/p/w342/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg', kind: 'film' },
          { title: 'Ant-Man and the Wasp', year: 2018, tmdbId: 363088, posterPath: 'https://image.tmdb.org/t/p/w342/cFQEO687n1K6umXbInzocxcnAQz.jpg', kind: 'film' },
          { title: 'Avengers: Infinity War', year: 2018, tmdbId: 299536, posterPath: 'https://image.tmdb.org/t/p/w342/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', kind: 'film' },
          { title: 'Avengers: Endgame', year: 2019, tmdbId: 299534, posterPath: 'https://image.tmdb.org/t/p/w342/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg', kind: 'film' },
          { title: 'Spider-Man: Far From Home', year: 2019, tmdbId: 429617, posterPath: 'https://image.tmdb.org/t/p/w342/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg', kind: 'film' },
          { title: 'Eternals', year: 2021, tmdbId: 524434, posterPath: 'https://image.tmdb.org/t/p/w342/lFByFSLV5WDJEv3KabbdAF959F2.jpg', kind: 'film' },
          { title: 'Shang-Chi and the Legend of the Ten Rings', year: 2021, tmdbId: 566525, posterPath: 'https://image.tmdb.org/t/p/w342/9f2Q0U3IOsLgrI2HkvldwSABZy5.jpg', kind: 'film' },
          { title: 'Spider-Man: No Way Home', year: 2021, tmdbId: 634649, posterPath: 'https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', kind: 'film' },
          { title: 'Doctor Strange in the Multiverse of Madness', year: 2022, tmdbId: 453395, posterPath: 'https://image.tmdb.org/t/p/w342/ddJcSKbcp4rKZTmuyWaMhuwcfMz.jpg', kind: 'film' },
          { title: 'Thor: Love and Thunder', year: 2022, tmdbId: 616037, posterPath: 'https://image.tmdb.org/t/p/w342/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg', kind: 'film' },
          { title: 'Werewolf by Night', year: 2022, tmdbId: 894205, posterPath: 'https://image.tmdb.org/t/p/w342/mvIvNKRIJPPS7WSFarFhOAGIVnU.jpg', kind: 'special' },
          { title: 'Black Panther: Wakanda Forever', year: 2022, tmdbId: 505642, posterPath: 'https://image.tmdb.org/t/p/w342/sv1xJUazXeYqALzczSZ3O6nkH75.jpg', kind: 'film' },
          { title: 'The Guardians of the Galaxy Holiday Special', year: 2022, tmdbId: 774752, posterPath: 'https://image.tmdb.org/t/p/w342/8dqXyslZ2hv49Oiob9UjlGSHSTR.jpg', kind: 'special' },
          { title: 'Ant-Man and the Wasp: Quantumania', year: 2023, tmdbId: 640146, posterPath: 'https://image.tmdb.org/t/p/w342/qnqGbB22YJ7dSs4o6M7exTpNxPz.jpg', kind: 'film' },
          { title: 'Guardians of the Galaxy Vol. 3', year: 2023, tmdbId: 447365, posterPath: 'https://image.tmdb.org/t/p/w342/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg', kind: 'film' },
          { title: 'The Marvels', year: 2023, tmdbId: 609681, posterPath: 'https://image.tmdb.org/t/p/w342/9GBhzXMFjgcZ3FdR9w3bUMMTps5.jpg', kind: 'film' },
          { title: 'Deadpool & Wolverine', year: 2024, tmdbId: 533535, posterPath: 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', kind: 'film' },
          { title: 'Captain America: Brave New World', year: 2025, tmdbId: 822119, posterPath: 'https://image.tmdb.org/t/p/w342/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg', kind: 'film' },
          { title: 'Thunderbolts*', year: 2025, tmdbId: 986056, posterPath: 'https://image.tmdb.org/t/p/w342/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg', kind: 'film' },
          { title: 'Spider-Man: Brand New Day', year: 2026, tmdbId: 969681, posterPath: 'https://image.tmdb.org/t/p/w342/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Before Avengers: Doomsday',
        blurb: 'Disney+ runs a Countdown to Avengers: Doomsday collection. These are the titles it opened with, in release order. X-Men and X2 are Fox films and sit outside the orders above.',
        items: [
          { title: 'X-Men', year: 2000, tmdbId: 36657, posterPath: 'https://image.tmdb.org/t/p/w342/bRDAc4GogyS9ci3ow7UnInOcriN.jpg', kind: 'film', note: 'Fox film, outside the MCU' },
          { title: 'X2', year: 2003, tmdbId: 36658, posterPath: 'https://image.tmdb.org/t/p/w342/bst4alFUXCxISwdRUKSMhhkrX1M.jpg', kind: 'film', note: 'Fox film, outside the MCU' },
          { title: 'Captain America: The First Avenger', year: 2011, tmdbId: 1771, posterPath: 'https://image.tmdb.org/t/p/w342/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg', kind: 'film' },
          { title: 'The Avengers', year: 2012, tmdbId: 24428, posterPath: 'https://image.tmdb.org/t/p/w342/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', kind: 'film' },
          { title: 'Avengers: Infinity War', year: 2018, tmdbId: 299536, posterPath: 'https://image.tmdb.org/t/p/w342/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', kind: 'film' },
          { title: 'Avengers: Endgame', year: 2019, tmdbId: 299534, posterPath: 'https://image.tmdb.org/t/p/w342/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg', kind: 'film' },
          { title: 'Loki', year: 2021, tmdbId: 84958, posterPath: 'https://image.tmdb.org/t/p/w342/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg', kind: 'series', note: 'both seasons' },
          { title: 'Shang-Chi and the Legend of the Ten Rings', year: 2021, tmdbId: 566525, posterPath: 'https://image.tmdb.org/t/p/w342/9f2Q0U3IOsLgrI2HkvldwSABZy5.jpg', kind: 'film' },
          { title: 'Spider-Man: No Way Home', year: 2021, tmdbId: 634649, posterPath: 'https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', kind: 'film' },
          { title: 'Doctor Strange in the Multiverse of Madness', year: 2022, tmdbId: 453395, posterPath: 'https://image.tmdb.org/t/p/w342/ddJcSKbcp4rKZTmuyWaMhuwcfMz.jpg', kind: 'film' },
          { title: 'Black Panther: Wakanda Forever', year: 2022, tmdbId: 505642, posterPath: 'https://image.tmdb.org/t/p/w342/sv1xJUazXeYqALzczSZ3O6nkH75.jpg', kind: 'film' },
          { title: 'Deadpool & Wolverine', year: 2024, tmdbId: 533535, posterPath: 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', kind: 'film' },
          { title: 'Captain America: Brave New World', year: 2025, tmdbId: 822119, posterPath: 'https://image.tmdb.org/t/p/w342/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg', kind: 'film' },
          { title: 'Thunderbolts*', year: 2025, tmdbId: 986056, posterPath: 'https://image.tmdb.org/t/p/w342/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg', kind: 'film' },
          { title: 'The Fantastic Four: First Steps', year: 2025, tmdbId: 617126, posterPath: 'https://image.tmdb.org/t/p/w342/nf5qaSEvyYSNeFH0YhSs5EsBLX9.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    related: [
      {
        href: '/list/dune-or-avengers-what-to-rewatch',
        label: 'Dune or Avengers: what to rewatch first',
      },
    ],
    faqs: [
      {
        q: 'What should I watch before Avengers: Doomsday?',
        a: [
          'Disney+ has its own run-up, the Countdown to Avengers: Doomsday collection. Its opening titles are listed on this page: X-Men and X2, The First Avenger, The Avengers, Infinity War, Endgame, both seasons of Loki, and the recent films from Shang-Chi to The Fantastic Four: First Steps.',
        ],
      },
      {
        q: 'When did Avengers: Doomsday come out?',
        a: [
          'It is out now. It opened on December 18, 2026 in the US and Canada, and on December 16 in many countries, among them the UK, France, Germany, Italy, the Netherlands, Australia, Brazil and Mexico. The next one, Avengers: Secret Wars, is dated December 17, 2027 in the US.',
        ],
      },
      {
        q: 'What is the best order to watch the Marvel movies?',
        a: [
          'Release order, starting with Iron Man (2008). The saga was written to be seen in the order it came out: reveals, running jokes and post-credit scenes all assume it. Story order, which rearranges the films by their in-universe timeline, is better saved for a rewatch.',
        ],
      },
      {
        q: 'Do I need to watch the Disney+ series to follow the MCU films?',
        a: [
          'Mostly no, with exceptions. WandaVision sets up Doctor Strange in the Multiverse of Madness, Loki underpins the multiverse arc, and Ms. Marvel leads into The Marvels. The other series enrich the films rather than gate them, so a films-first watch works fine.',
        ],
      },
      {
        q: 'How many MCU movies and series are there?',
        a: [
          'As of 2026 the list above carries around forty films and specials and close to twenty Disney+ series, and it keeps growing. The count is exactly what renders on this page, which is updated as new titles arrive.',
        ],
      },
      {
        q: 'How long does it take to watch every Marvel movie?',
        a: [
          'The 38 MCU films before Avengers: Doomsday, from Iron Man to Spider-Man: Brand New Day, run 83 hours 14 minutes in total. Doomsday adds about two and a half hours, and the Disney+ series on this page about 106 hours more.',
        ],
      },
    ],
  },
  {
    slug: 'x-men-watch-order',
    published: '2026-11-25',
    modified: '2026-12-26',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/s8ftvFvafWWEhApISamHx32bx6h.jpg',
    heroPosition: 'center 12%',
    franchise: 'X-Men',
    group: 'superhero',
    title: 'X-Men movies in order, before Avengers: Doomsday',
    metaDescription:
      'All 14 X-Men films and X-Men \'97 in release order, and the ones to watch before Avengers: Doomsday, in cinemas since December 18.',
    h1: 'X-Men movies in order',
    intro: [
      'Fourteen films and one animated series make up the X-Men story on screen. Release order is the one to follow: later films lean on faces and endings from earlier ones, and the dates in the story jump back and forth.',
      'The team films run from X-Men to Dark Phoenix. Wolverine and Deadpool have films of their own and The New Mutants follows a younger group, so the notes mark those as side stories you can skip.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'Every film and the animated series, in the order they came out.',
        items: [
          { title: 'X-Men', year: 2000, tmdbId: 36657, posterPath: 'https://image.tmdb.org/t/p/w342/bRDAc4GogyS9ci3ow7UnInOcriN.jpg', kind: 'film' },
          { title: 'X2', year: 2003, tmdbId: 36658, posterPath: 'https://image.tmdb.org/t/p/w342/bst4alFUXCxISwdRUKSMhhkrX1M.jpg', kind: 'film' },
          { title: 'X-Men: The Last Stand', year: 2006, tmdbId: 36668, posterPath: 'https://image.tmdb.org/t/p/w342/a2xicU8DpKtRizOHjQLC1JyCSRS.jpg', kind: 'film' },
          { title: 'X-Men Origins: Wolverine', year: 2009, tmdbId: 2080, posterPath: 'https://image.tmdb.org/t/p/w342/yj8LbTju1p7CUJg7US2unSBk33s.jpg', kind: 'film', note: 'side story' },
          { title: 'X-Men: First Class', year: 2011, tmdbId: 49538, posterPath: 'https://image.tmdb.org/t/p/w342/hNEokmUke0dazoBhttFN0o3L7Xv.jpg', kind: 'film', note: 'set in the 1960s, with a younger cast' },
          { title: 'The Wolverine', year: 2013, tmdbId: 76170, posterPath: 'https://image.tmdb.org/t/p/w342/t2wVAcoRlKvEIVSbiYDb8d0QqqS.jpg', kind: 'film', note: 'side story' },
          { title: 'X-Men: Days of Future Past', year: 2014, tmdbId: 127585, posterPath: 'https://image.tmdb.org/t/p/w342/tYfijzolzgoMOtegh1Y7j2Enorg.jpg', kind: 'film', note: 'joins the original and the younger cast' },
          { title: 'Deadpool', year: 2016, tmdbId: 293660, posterPath: 'https://image.tmdb.org/t/p/w342/3E53WEZJqP6aM84D8CckXx4pIHw.jpg', kind: 'film', note: 'side story, comedy' },
          { title: 'X-Men: Apocalypse', year: 2016, tmdbId: 246655, posterPath: 'https://image.tmdb.org/t/p/w342/ikA8UhYdTGpqbatFa93nIf6noSr.jpg', kind: 'film', note: 'set in the 1980s' },
          { title: 'Logan', year: 2017, tmdbId: 263115, posterPath: 'https://image.tmdb.org/t/p/w342/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg', kind: 'film', note: 'side story' },
          { title: 'Deadpool 2', year: 2018, tmdbId: 383498, posterPath: 'https://image.tmdb.org/t/p/w342/gyfPKfFYcVW54MoqhYlwwDDIfJR.jpg', kind: 'film', note: 'side story, comedy' },
          { title: 'Dark Phoenix', year: 2019, tmdbId: 320288, posterPath: 'https://image.tmdb.org/t/p/w342/cCTJPelKGLhALq3r51A9uMonxKj.jpg', kind: 'film', note: 'set in the 1990s' },
          { title: 'The New Mutants', year: 2020, tmdbId: 340102, posterPath: 'https://image.tmdb.org/t/p/w342/xiDGcXJTvu1lazFRYip6g1eLt9c.jpg', kind: 'film', note: 'side story' },
          { title: 'X-Men \'97', year: 2024, tmdbId: 138502, posterPath: 'https://image.tmdb.org/t/p/w342/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg', kind: 'series', note: 'animated, continues the 1990s series' },
          { title: 'Deadpool & Wolverine', year: 2024, tmdbId: 533535, posterPath: 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', kind: 'film', note: 'side story, also part of the MCU' },
        ],
      },
      {
        heading: 'Before Avengers: Doomsday',
        blurb: 'Disney+ runs a Countdown to Avengers: Doomsday collection. These are the titles from this page that it opened with, in release order.',
        items: [
          { title: 'X-Men', year: 2000, tmdbId: 36657, posterPath: 'https://image.tmdb.org/t/p/w342/bRDAc4GogyS9ci3ow7UnInOcriN.jpg', kind: 'film' },
          { title: 'X2', year: 2003, tmdbId: 36658, posterPath: 'https://image.tmdb.org/t/p/w342/bst4alFUXCxISwdRUKSMhhkrX1M.jpg', kind: 'film' },
          { title: 'Deadpool & Wolverine', year: 2024, tmdbId: 533535, posterPath: 'https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Is there a chronological order for the X-Men movies?',
        a: [
          'Only loosely. First Class goes back to the 1960s and Days of Future Past joins the two casts, so the films jump in time. Release order avoids the tangle.',
        ],
      },
      {
        q: 'Which X-Men movies should I watch before Avengers: Doomsday?',
        a: [
          'Start with X-Men and X2. They open the Countdown to Avengers: Doomsday collection on Disney+, and several actors from the original films are in the cast of Avengers: Doomsday. The collection also opened with Deadpool & Wolverine.',
        ],
      },
      {
        q: 'Is X-Men \'97 connected to the X-Men movies?',
        a: [
          'No. It continues X-Men, the animated series that ran from 1992 to 1997. You do not need the films to follow it.',
        ],
      },
      {
        q: 'How long are the X-Men movies?',
        a: [
          'The 14 films run 28 hours 3 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'star-wars-watch-order',
    published: '2026-08-18',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/8BTsTfln4jlQrLXUBquXJ0ASQy9.jpg',
    heroPosition: 'center 40%',
    franchise: 'Star Wars',
    group: 'scifi',
    title: 'Star Wars watch order: films and series, release and timeline order',
    metaDescription:
      'The full Star Wars watch order: every film and series in release order, plus the complete in-universe timeline order from The Acolyte to The Rise of Skywalker.',
    h1: 'Star Wars watch order',
    intro: [
      'Star Wars is the franchise where the watch-order argument started: the films came out in a different order than the story happens. Release order preserves the big reveals and is the right first watch. Timeline order tells the story front to back and is the better rewatch, especially with the series woven in.',
      'Both complete orders are below, films and series together, updated as new titles arrive. Series appear at the date their first season aired.',
    ],
    sections: [
      {
        heading: 'Release order, films and series',
        blurb: 'How the world met Star Wars. The Empire reveal stays a reveal this way.',
        items: [
          { title: 'Star Wars: A New Hope', year: 1977, tmdbId: 11, posterPath: 'https://image.tmdb.org/t/p/w342/fai0rspsNeJCS69wHNjOdWxcI7P.jpg', kind: 'film' },
          { title: 'The Empire Strikes Back', year: 1980, tmdbId: 1891, posterPath: 'https://image.tmdb.org/t/p/w342/nNAeTmF4CtdSgMDplXTDPOpYzsX.jpg', kind: 'film' },
          { title: 'Return of the Jedi', year: 1983, tmdbId: 1892, posterPath: 'https://image.tmdb.org/t/p/w342/jQYlydvHm3kUix1f8prMucrplhm.jpg', kind: 'film' },
          { title: 'The Phantom Menace', year: 1999, tmdbId: 1893, posterPath: 'https://image.tmdb.org/t/p/w342/6wkfovpn7Eq8dYNKaG5PY3q2oq6.jpg', kind: 'film' },
          { title: 'Attack of the Clones', year: 2002, tmdbId: 1894, posterPath: 'https://image.tmdb.org/t/p/w342/oZNPzxqM2s5DyVWab09NTQScDQt.jpg', kind: 'film' },
          { title: 'Revenge of the Sith', year: 2005, tmdbId: 1895, posterPath: 'https://image.tmdb.org/t/p/w342/xfSAoBEm9MNBjmlNcDYLvLSMlnq.jpg', kind: 'film' },
          { title: 'The Clone Wars', year: 2008, tmdbId: 4194, posterPath: 'https://image.tmdb.org/t/p/w342/e1nWfnnCVqxS2LeTO3dwGyAsG2V.jpg', kind: 'series' },
          { title: 'Rebels', year: 2014, tmdbId: 60554, posterPath: 'https://image.tmdb.org/t/p/w342/eLrScs6Bs26JMcS8hiZhf7YRROr.jpg', kind: 'series' },
          { title: 'The Force Awakens', year: 2015, tmdbId: 140607, posterPath: 'https://image.tmdb.org/t/p/w342/wqnLdwVXoBjKibFRR5U3y0aDUhs.jpg', kind: 'film' },
          { title: 'Rogue One', year: 2016, tmdbId: 330459, posterPath: 'https://image.tmdb.org/t/p/w342/i0yw1mFbB7sNGHCs7EXZPzFkdA1.jpg', kind: 'film' },
          { title: 'The Last Jedi', year: 2017, tmdbId: 181808, posterPath: 'https://image.tmdb.org/t/p/w342/kOVEVeg59E0wsnXmF9nrh6OmWII.jpg', kind: 'film' },
          { title: 'Solo: A Star Wars Story', year: 2018, tmdbId: 348350, posterPath: 'https://image.tmdb.org/t/p/w342/4oD6VEccFkorEBTEDXtpLAaz0Rl.jpg', kind: 'film' },
          { title: 'Star Wars Resistance', year: 2018, tmdbId: 79093, posterPath: 'https://image.tmdb.org/t/p/w342/xul6SG8rar3wkHPY8YusUtxcdlZ.jpg', kind: 'series' },
          { title: 'The Rise of Skywalker', year: 2019, tmdbId: 181812, posterPath: 'https://image.tmdb.org/t/p/w342/db32LaOibwEliAmSL2jjDF6oDdj.jpg', kind: 'film' },
          { title: 'The Mandalorian', year: 2019, tmdbId: 82856, posterPath: 'https://image.tmdb.org/t/p/w342/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg', kind: 'series' },
          { title: 'The Bad Batch', year: 2021, tmdbId: 105971, posterPath: 'https://image.tmdb.org/t/p/w342/5mHus672nuinyaE0FtqvD0AddcY.jpg', kind: 'series' },
          { title: 'Star Wars: Visions', year: 2021, tmdbId: 114478, posterPath: 'https://image.tmdb.org/t/p/w342/lG9ltUP4FwvsQBcwOJYceDbP48E.jpg', kind: 'series', note: 'anthology, outside the timeline' },
          { title: 'The Book of Boba Fett', year: 2021, tmdbId: 115036, posterPath: 'https://image.tmdb.org/t/p/w342/gNbdjDi1HamTCrfvM9JeA94bNi2.jpg', kind: 'series' },
          { title: 'Obi-Wan Kenobi', year: 2022, tmdbId: 92830, posterPath: 'https://image.tmdb.org/t/p/w342/qJRB789ceLryrLvOKrZqLKr2CGf.jpg', kind: 'series' },
          { title: 'Andor', year: 2022, tmdbId: 83867, posterPath: 'https://image.tmdb.org/t/p/w342/khZqmwHQicTYoS7Flreb9EddFZC.jpg', kind: 'series' },
          { title: 'Star Wars: Tales of the Jedi', year: 2022, tmdbId: 203085, posterPath: 'https://image.tmdb.org/t/p/w342/k3nWQb0E8mLSR8acSkJP78VRVMv.jpg', kind: 'series', note: 'anthology, spans eras' },
          { title: 'Star Wars: Young Jedi Adventures', year: 2023, tmdbId: 202998, posterPath: 'https://image.tmdb.org/t/p/w342/bC2Mix1WPUiY6pldh77oiFl1MvI.jpg', kind: 'series' },
          { title: 'Ahsoka', year: 2023, tmdbId: 114461, posterPath: 'https://image.tmdb.org/t/p/w342/eiJeWeCAEZAmRppnXHiTWDcCd3Q.jpg', kind: 'series' },
          { title: 'The Acolyte', year: 2024, tmdbId: 114479, posterPath: 'https://image.tmdb.org/t/p/w342/mztdt3y6GBsJR69zHtszFezTCLT.jpg', kind: 'series' },
          { title: 'Star Wars: Tales of the Empire', year: 2024, tmdbId: 251091, posterPath: 'https://image.tmdb.org/t/p/w342/qA28nLteurVboSSzltuyYt1lvlC.jpg', kind: 'series', note: 'anthology, spans eras' },
          { title: 'Skeleton Crew', year: 2024, tmdbId: 202879, posterPath: 'https://image.tmdb.org/t/p/w342/srQbJhLRKoAwRrNN5ga7webPHbC.jpg', kind: 'series' },
          { title: 'Star Wars: Tales of the Underworld', year: 2025, tmdbId: 288055, posterPath: 'https://image.tmdb.org/t/p/w342/qv1hagzp08cDJF6C04LyJVhcI1x.jpg', kind: 'series', note: 'anthology, spans eras' },
          { title: 'The Mandalorian and Grogu', year: 2026, tmdbId: 1228710, posterPath: 'https://image.tmdb.org/t/p/w342/uwMKWjcNID0D9jjplsjkQS2OrB4.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Timeline order, films and series',
        blurb:
          'The story front to back. Anthology collections (Visions and the Tales entries) sit outside a single timeline and are listed in the release order above instead.',
        items: [
          { title: 'Star Wars: Young Jedi Adventures', year: 2023, tmdbId: 202998, posterPath: 'https://image.tmdb.org/t/p/w342/bC2Mix1WPUiY6pldh77oiFl1MvI.jpg', kind: 'series', note: 'High Republic era' },
          { title: 'The Acolyte', year: 2024, tmdbId: 114479, posterPath: 'https://image.tmdb.org/t/p/w342/mztdt3y6GBsJR69zHtszFezTCLT.jpg', kind: 'series' },
          { title: 'The Phantom Menace', year: 1999, tmdbId: 1893, posterPath: 'https://image.tmdb.org/t/p/w342/6wkfovpn7Eq8dYNKaG5PY3q2oq6.jpg', kind: 'film' },
          { title: 'Attack of the Clones', year: 2002, tmdbId: 1894, posterPath: 'https://image.tmdb.org/t/p/w342/oZNPzxqM2s5DyVWab09NTQScDQt.jpg', kind: 'film' },
          { title: 'The Clone Wars', year: 2008, tmdbId: 4194, posterPath: 'https://image.tmdb.org/t/p/w342/e1nWfnnCVqxS2LeTO3dwGyAsG2V.jpg', kind: 'series', note: 'runs between Episodes II and III' },
          { title: 'Revenge of the Sith', year: 2005, tmdbId: 1895, posterPath: 'https://image.tmdb.org/t/p/w342/xfSAoBEm9MNBjmlNcDYLvLSMlnq.jpg', kind: 'film' },
          { title: 'The Bad Batch', year: 2021, tmdbId: 105971, posterPath: 'https://image.tmdb.org/t/p/w342/5mHus672nuinyaE0FtqvD0AddcY.jpg', kind: 'series' },
          { title: 'Solo: A Star Wars Story', year: 2018, tmdbId: 348350, posterPath: 'https://image.tmdb.org/t/p/w342/4oD6VEccFkorEBTEDXtpLAaz0Rl.jpg', kind: 'film' },
          { title: 'Obi-Wan Kenobi', year: 2022, tmdbId: 92830, posterPath: 'https://image.tmdb.org/t/p/w342/qJRB789ceLryrLvOKrZqLKr2CGf.jpg', kind: 'series' },
          { title: 'Andor', year: 2022, tmdbId: 83867, posterPath: 'https://image.tmdb.org/t/p/w342/khZqmwHQicTYoS7Flreb9EddFZC.jpg', kind: 'series' },
          { title: 'Rebels', year: 2014, tmdbId: 60554, posterPath: 'https://image.tmdb.org/t/p/w342/eLrScs6Bs26JMcS8hiZhf7YRROr.jpg', kind: 'series' },
          { title: 'Rogue One', year: 2016, tmdbId: 330459, posterPath: 'https://image.tmdb.org/t/p/w342/i0yw1mFbB7sNGHCs7EXZPzFkdA1.jpg', kind: 'film' },
          { title: 'Star Wars: A New Hope', year: 1977, tmdbId: 11, posterPath: 'https://image.tmdb.org/t/p/w342/fai0rspsNeJCS69wHNjOdWxcI7P.jpg', kind: 'film' },
          { title: 'The Empire Strikes Back', year: 1980, tmdbId: 1891, posterPath: 'https://image.tmdb.org/t/p/w342/nNAeTmF4CtdSgMDplXTDPOpYzsX.jpg', kind: 'film' },
          { title: 'Return of the Jedi', year: 1983, tmdbId: 1892, posterPath: 'https://image.tmdb.org/t/p/w342/jQYlydvHm3kUix1f8prMucrplhm.jpg', kind: 'film' },
          { title: 'The Mandalorian', year: 2019, tmdbId: 82856, posterPath: 'https://image.tmdb.org/t/p/w342/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg', kind: 'series' },
          { title: 'The Book of Boba Fett', year: 2021, tmdbId: 115036, posterPath: 'https://image.tmdb.org/t/p/w342/gNbdjDi1HamTCrfvM9JeA94bNi2.jpg', kind: 'series' },
          { title: 'Ahsoka', year: 2023, tmdbId: 114461, posterPath: 'https://image.tmdb.org/t/p/w342/eiJeWeCAEZAmRppnXHiTWDcCd3Q.jpg', kind: 'series' },
          { title: 'Skeleton Crew', year: 2024, tmdbId: 202879, posterPath: 'https://image.tmdb.org/t/p/w342/srQbJhLRKoAwRrNN5ga7webPHbC.jpg', kind: 'series' },
          { title: 'The Mandalorian and Grogu', year: 2026, tmdbId: 1228710, posterPath: 'https://image.tmdb.org/t/p/w342/uwMKWjcNID0D9jjplsjkQS2OrB4.jpg', kind: 'film' },
          { title: 'Star Wars Resistance', year: 2018, tmdbId: 79093, posterPath: 'https://image.tmdb.org/t/p/w342/xul6SG8rar3wkHPY8YusUtxcdlZ.jpg', kind: 'series', note: 'leads into the sequel films' },
          { title: 'The Force Awakens', year: 2015, tmdbId: 140607, posterPath: 'https://image.tmdb.org/t/p/w342/wqnLdwVXoBjKibFRR5U3y0aDUhs.jpg', kind: 'film' },
          { title: 'The Last Jedi', year: 2017, tmdbId: 181808, posterPath: 'https://image.tmdb.org/t/p/w342/kOVEVeg59E0wsnXmF9nrh6OmWII.jpg', kind: 'film' },
          { title: 'The Rise of Skywalker', year: 2019, tmdbId: 181812, posterPath: 'https://image.tmdb.org/t/p/w342/db32LaOibwEliAmSL2jjDF6oDdj.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Star Wars in for the first time?',
        a: [
          'Release order: the original trilogy, then the prequels, then the sequels, with Rogue One and Solo slotted where they came out. It preserves the reveals the saga is famous for. The full timeline order is the better second pass, when spoilers no longer matter and the series can be woven in where they belong.',
        ],
      },
      {
        q: 'Where does Andor fit in the Star Wars timeline?',
        a: [
          'Before Rogue One, which it leads directly into, and both sit just before A New Hope. In the timeline list above the stretch runs Obi-Wan Kenobi, Andor, Rebels, Rogue One, A New Hope.',
        ],
      },
      {
        q: 'Do I need to watch The Clone Wars before the newer series?',
        a: [
          'It helps more than any other single series. Ahsoka, the Mandalorian era and The Bad Batch all draw characters and history from it. It is long, so a first watch survives skipping it, but the rewatch with it included is a different and richer story.',
        ],
      },
      {
        q: 'What is the next Star Wars movie?',
        a: [
          'Star Wars: Starfighter, in US cinemas on May 28, 2027. Shawn Levy directs and Ryan Gosling stars in a standalone story set about five years after The Rise of Skywalker.',
        ],
      },
      {
        q: 'How long does it take to watch all of Star Wars?',
        a: [
          'The nine saga films, Episodes I to IX, run 20 hours 25 minutes, and all 12 live-action films on this page run 27 hours 5 minutes. The series add about 221 hours as of December 2026.',
        ],
      },
    ],
  },
  {
    slug: 'lord-of-the-rings-watch-order',
    published: '2026-08-18',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/oiwc338EoBgS4sEI2ixAny4KQKg.jpg',
    heroPosition: 'center 60%',
    franchise: 'Middle-earth',
    group: 'fantasy',
    title: 'Lord of the Rings watch order: films and series in the right order',
    metaDescription:
      'The Lord of the Rings watch order: both trilogies, The War of the Rohirrim and The Rings of Power, in release order and in Middle-earth timeline order.',
    h1: 'Lord of the Rings watch order',
    intro: [
      'The Middle-earth question is really one choice: The Lord of the Rings first, or The Hobbit first because it happens earlier. The answer for a first watch is The Lord of the Rings trilogy, in order. It is the stronger work, it was made first, and The Hobbit films lean on it rather than the other way around.',
      'Both complete orders are below: release order for a first watch, timeline order for a rewatch of the whole saga from the Second Age forward.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The default, and the order the films were built to be seen in.',
        items: [
          { title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, tmdbId: 120, posterPath: 'https://image.tmdb.org/t/p/w342/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', kind: 'film' },
          { title: 'The Lord of the Rings: The Two Towers', year: 2002, tmdbId: 121, posterPath: 'https://image.tmdb.org/t/p/w342/5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg', kind: 'film' },
          { title: 'The Lord of the Rings: The Return of the King', year: 2003, tmdbId: 122, posterPath: 'https://image.tmdb.org/t/p/w342/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', kind: 'film' },
          { title: 'The Hobbit: An Unexpected Journey', year: 2012, tmdbId: 49051, posterPath: 'https://image.tmdb.org/t/p/w342/yHA9Fc37VmpUA5UncTxxo3rTGVA.jpg', kind: 'film' },
          { title: 'The Hobbit: The Desolation of Smaug', year: 2013, tmdbId: 57158, posterPath: 'https://image.tmdb.org/t/p/w342/xQYiXsheRCDBA39DOrmaw1aSpbk.jpg', kind: 'film' },
          { title: 'The Hobbit: The Battle of the Five Armies', year: 2014, tmdbId: 122917, posterPath: 'https://image.tmdb.org/t/p/w342/xT98tLqatZPQApyRmlPL12LtiWp.jpg', kind: 'film' },
          { title: 'The Lord of the Rings: The Rings of Power', year: 2022, tmdbId: 84773, posterPath: 'https://image.tmdb.org/t/p/w342/kf5Hz70tjNAHg4swGDzOr9BfoZ1.jpg', kind: 'series' },
          { title: 'The Lord of the Rings: The War of the Rohirrim', year: 2024, tmdbId: 839033, posterPath: 'https://image.tmdb.org/t/p/w342/23WCoDo6wzBfzbX7BGTNwVUqZfi.jpg', kind: 'film', note: 'animated' },
        ],
      },
      {
        heading: 'Timeline order',
        blurb: 'Middle-earth history front to back, for a rewatch.',
        items: [
          {
            title: 'The Lord of the Rings: The Rings of Power',
            year: 2022, tmdbId: 84773, posterPath: 'https://image.tmdb.org/t/p/w342/kf5Hz70tjNAHg4swGDzOr9BfoZ1.jpg',
            kind: 'series',
            note: 'the Second Age, thousands of years before the films',
          },
          {
            title: 'The Lord of the Rings: The War of the Rohirrim',
            year: 2024, tmdbId: 839033, posterPath: 'https://image.tmdb.org/t/p/w342/23WCoDo6wzBfzbX7BGTNwVUqZfi.jpg',
            kind: 'film',
            note: 'animated, about two centuries before The Hobbit',
          },
          { title: 'The Hobbit: An Unexpected Journey', year: 2012, tmdbId: 49051, posterPath: 'https://image.tmdb.org/t/p/w342/yHA9Fc37VmpUA5UncTxxo3rTGVA.jpg', kind: 'film' },
          { title: 'The Hobbit: The Desolation of Smaug', year: 2013, tmdbId: 57158, posterPath: 'https://image.tmdb.org/t/p/w342/xQYiXsheRCDBA39DOrmaw1aSpbk.jpg', kind: 'film' },
          { title: 'The Hobbit: The Battle of the Five Armies', year: 2014, tmdbId: 122917, posterPath: 'https://image.tmdb.org/t/p/w342/xT98tLqatZPQApyRmlPL12LtiWp.jpg', kind: 'film' },
          { title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, tmdbId: 120, posterPath: 'https://image.tmdb.org/t/p/w342/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', kind: 'film' },
          { title: 'The Lord of the Rings: The Two Towers', year: 2002, tmdbId: 121, posterPath: 'https://image.tmdb.org/t/p/w342/5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg', kind: 'film' },
          { title: 'The Lord of the Rings: The Return of the King', year: 2003, tmdbId: 122, posterPath: 'https://image.tmdb.org/t/p/w342/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Should I watch The Hobbit or The Lord of the Rings first?',
        a: [
          'The Lord of the Rings first, even though The Hobbit happens earlier in the story. The trilogy stands entirely on its own and is the saga at its best; The Hobbit films work better afterwards, as a return to a world you already care about.',
        ],
      },
      {
        q: 'Do I need to watch The Rings of Power before the films?',
        a: [
          'No. It is set thousands of years before the films and assumes you already know them. Watch it after the trilogies, or alongside a timeline rewatch as the opening chapter.',
        ],
      },
      {
        q: 'Are the extended editions worth it?',
        a: [
          'For The Lord of the Rings, yes, and many consider them the definitive versions once you know the films. For a first watch the theatrical cuts are tighter. Either way the order above does not change.',
        ],
      },
      {
        q: 'Are more Middle-earth films coming?',
        a: [
          'The Hunt for Gollum, a live-action film with Andy Serkis, has been announced for December 2027. This page will pick it up when it arrives.',
        ],
      },
      {
        q: 'How long are the Lord of the Rings and Hobbit movies?',
        a: [
          'In their cinema versions, The Lord of the Rings trilogy runs 9 hours 19 minutes and the three Hobbit films run 7 hours 54 minutes. The extended editions are longer. The first three seasons of The Rings of Power add about 27 hours.',
        ],
      },
    ],
  },
  {
    slug: 'dune-watch-order',
    published: '2026-08-18',
    modified: '2026-12-24',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/zRKQW58MBEY078AxkHxEJzUskCl.jpg',
    heroPosition: 'center 30%',
    franchise: 'Dune',
    group: 'scifi',
    title: 'Dune watch order: the films and series in the right order',
    metaDescription:
      'The Dune watch order: Denis Villeneuve\'s films, the Dune: Prophecy series, the earlier adaptations, and where each one fits. Now with Dune: Part Three.',
    h1: 'Dune watch order',
    intro: [
      'Dune is short enough to order in one paragraph and confusing enough that people still ask. The answer: watch Denis Villeneuve\'s three films in order, add the Dune: Prophecy series when you want more of the universe, and treat the earlier adaptations as optional history.',
      'The list below is the recommended path, with the older adaptations at the end for completists.',
    ],
    sections: [
      {
        heading: 'Recommended order',
        blurb: 'The modern saga, in the order it rewards.',
        items: [
          { title: 'Dune', year: 2021, tmdbId: 438631, posterPath: 'https://image.tmdb.org/t/p/w342/v1tRXZ4JtD2Iv6fjkPvT4GiwslV.jpg', kind: 'film', note: 'Part One, covers the first half of the novel' },
          { title: 'Dune: Part Two', year: 2024, tmdbId: 693134, posterPath: 'https://image.tmdb.org/t/p/w342/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg', kind: 'film' },
          {
            title: 'Dune: Prophecy',
            year: 2024, tmdbId: 90228, posterPath: 'https://image.tmdb.org/t/p/w342/oWVohNsxkxA3u92EzRo8fTuXIS0.jpg',
            kind: 'series',
            note: 'set around ten thousand years earlier; standalone, best enjoyed after the films',
          },
          { title: 'Dune: Part Three', year: 2026, tmdbId: 1170608, posterPath: 'https://image.tmdb.org/t/p/w342/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg', kind: 'film', note: 'in cinemas since December 2026' },
        ],
      },
      {
        heading: 'The earlier adaptations, optional',
        blurb: 'Not required for the Villeneuve films. Listed for the curious and the completist.',
        items: [
          { title: 'Dune', year: 1984, tmdbId: 841, posterPath: 'https://image.tmdb.org/t/p/w342/4kJmUCE7mkVJjXa7A0g2rY4IGTm.jpg', kind: 'film', note: 'David Lynch\'s adaptation of the full novel' },
          { title: 'Frank Herbert\'s Dune', year: 2000, tmdbId: 19566, posterPath: 'https://image.tmdb.org/t/p/w342/iIf5XeuuBKPtG6H7MfWLirbJGrQ.jpg', kind: 'series', note: 'three-part miniseries' },
          {
            title: 'Frank Herbert\'s Children of Dune',
            year: 2003, tmdbId: 9156, posterPath: 'https://image.tmdb.org/t/p/w342/yCP8lKXBMtcG1CU9K3NsWlu1RgF.jpg',
            kind: 'series',
            note: 'miniseries sequel, adapts the second and third novels',
          },
        ],
      },
    ],
    hasAppTrack: true,
    related: [
      {
        href: '/list/dune-or-avengers-what-to-rewatch',
        label: 'Dune or Avengers: what to rewatch first',
      },
    ],
    faqs: [
      {
        q: 'Do I need to watch the 1984 Dune before the new movies?',
        a: [
          'No. Denis Villeneuve\'s Dune (2021) starts the story from the beginning and assumes nothing. The 1984 film and the 2000s miniseries are alternative tellings of the same novel, not prequels.',
        ],
      },
      {
        q: 'Should I watch Dune: Prophecy before or after the films?',
        a: [
          'After. It is set around ten thousand years before the films and stands alone, but it explains orders and institutions whose weight lands better once you have seen the films. Watching it first spoils nothing; it is simply more rewarding second.',
        ],
      },
      {
        q: 'When did Dune: Part Three come out?',
        a: [
          'It is out now. It opened on December 18, 2026 in the US, Canada and the UK, on December 16 in Australia, France, Italy and the Netherlands, among others, and on December 17 in Germany, Brazil, Mexico and much of Latin America. It is based on Frank Herbert\'s second novel, Dune Messiah, and is set years after Part Two, so watch the first two films before it.',
        ],
      },
      {
        q: 'How long are the Dune movies?',
        a: [
          'Dune (2021) runs 2 hours 35 minutes and Dune: Part Two 2 hours 47 minutes. Dune: Part Three runs 2 hours 30 minutes, so the trilogy comes to 7 hours 52 minutes. The first season of Dune: Prophecy adds about six and a half hours.',
        ],
      },
    ],
  },
  {
    slug: 'harry-potter-watch-order',
    published: '2026-08-26',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/cbcpDn6XJaIGoOil1bKuskU8ds4.jpg',
    heroPosition: 'center 30%',
    franchise: 'Wizarding World',
    group: 'fantasy',
    title: 'Harry Potter watch order: all 11 films in release and story order',
    metaDescription:
      'The full Harry Potter watch order: all eight Harry Potter films plus the three Fantastic Beasts prequels, in release order and in story (chronological) order.',
    h1: 'Harry Potter watch order',
    intro: [
      'The Wizarding World is eleven films: eight Harry Potter films and three Fantastic Beasts prequels. Release order starts with Harry and is the right choice for a first watch; the prequels assume you already know the world they are foreshadowing. Story order puts the Fantastic Beasts films first, which suits a rewatch.',
      'Both orders are below, complete.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The default. Start where the world starts working.',
        items: [
          {
            title: "Harry Potter and the Sorcerer's Stone",
            year: 2001, tmdbId: 671, posterPath: 'https://image.tmdb.org/t/p/w342/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg',
            kind: 'film',
            note: "released as Philosopher's Stone outside the US",
          },
          { title: 'Harry Potter and the Chamber of Secrets', year: 2002, tmdbId: 672, posterPath: 'https://image.tmdb.org/t/p/w342/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg', kind: 'film' },
          { title: 'Harry Potter and the Prisoner of Azkaban', year: 2004, tmdbId: 673, posterPath: 'https://image.tmdb.org/t/p/w342/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg', kind: 'film' },
          { title: 'Harry Potter and the Goblet of Fire', year: 2005, tmdbId: 674, posterPath: 'https://image.tmdb.org/t/p/w342/fECBtHlr0RB3foNHDiCBXeg9Bv9.jpg', kind: 'film' },
          { title: 'Harry Potter and the Order of the Phoenix', year: 2007, tmdbId: 675, posterPath: 'https://image.tmdb.org/t/p/w342/5aOyriWkPec0zUDxmHFP9qMmBaj.jpg', kind: 'film' },
          { title: 'Harry Potter and the Half-Blood Prince', year: 2009, tmdbId: 767, posterPath: 'https://image.tmdb.org/t/p/w342/z7uo9zmQdQwU5ZJHFpv2Upl30i1.jpg', kind: 'film' },
          { title: 'Harry Potter and the Deathly Hallows: Part 1', year: 2010, tmdbId: 12444, posterPath: 'https://image.tmdb.org/t/p/w342/iGoXIpQb7Pot00EEdwpwPajheZ5.jpg', kind: 'film' },
          { title: 'Harry Potter and the Deathly Hallows: Part 2', year: 2011, tmdbId: 12445, posterPath: 'https://image.tmdb.org/t/p/w342/c54HpQmuwXjHq2C9wmoACjxoom3.jpg', kind: 'film' },
          { title: 'Fantastic Beasts and Where to Find Them', year: 2016, tmdbId: 259316, posterPath: 'https://image.tmdb.org/t/p/w342/h6NYfVUyM6CDURtZSnBpz647Ldd.jpg', kind: 'film' },
          { title: 'Fantastic Beasts: The Crimes of Grindelwald', year: 2018, tmdbId: 338952, posterPath: 'https://image.tmdb.org/t/p/w342/fMMrl8fD9gRCFJvsx0SuFwkEOop.jpg', kind: 'film' },
          { title: 'Fantastic Beasts: The Secrets of Dumbledore', year: 2022, tmdbId: 338953, posterPath: 'https://image.tmdb.org/t/p/w342/3c5GNLB4yRSLBby0trHoA1DSQxQ.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Story (chronological) order',
        blurb: 'The in-universe timeline, from the 1920s to the 1990s. For a rewatch.',
        items: [
          {
            title: 'Fantastic Beasts and Where to Find Them',
            year: 2016, tmdbId: 259316, posterPath: 'https://image.tmdb.org/t/p/w342/h6NYfVUyM6CDURtZSnBpz647Ldd.jpg',
            kind: 'film',
            note: 'set in 1926',
          },
          {
            title: 'Fantastic Beasts: The Crimes of Grindelwald',
            year: 2018, tmdbId: 338952, posterPath: 'https://image.tmdb.org/t/p/w342/fMMrl8fD9gRCFJvsx0SuFwkEOop.jpg',
            kind: 'film',
            note: 'set in 1927',
          },
          {
            title: 'Fantastic Beasts: The Secrets of Dumbledore',
            year: 2022, tmdbId: 338953, posterPath: 'https://image.tmdb.org/t/p/w342/3c5GNLB4yRSLBby0trHoA1DSQxQ.jpg',
            kind: 'film',
            note: 'set in the early 1930s',
          },
          {
            title: "Harry Potter and the Sorcerer's Stone",
            year: 2001, tmdbId: 671, posterPath: 'https://image.tmdb.org/t/p/w342/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg',
            kind: 'film',
            note: 'the main story runs 1991 to 1998 from here',
          },
          { title: 'Harry Potter and the Chamber of Secrets', year: 2002, tmdbId: 672, posterPath: 'https://image.tmdb.org/t/p/w342/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg', kind: 'film' },
          { title: 'Harry Potter and the Prisoner of Azkaban', year: 2004, tmdbId: 673, posterPath: 'https://image.tmdb.org/t/p/w342/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg', kind: 'film' },
          { title: 'Harry Potter and the Goblet of Fire', year: 2005, tmdbId: 674, posterPath: 'https://image.tmdb.org/t/p/w342/fECBtHlr0RB3foNHDiCBXeg9Bv9.jpg', kind: 'film' },
          { title: 'Harry Potter and the Order of the Phoenix', year: 2007, tmdbId: 675, posterPath: 'https://image.tmdb.org/t/p/w342/5aOyriWkPec0zUDxmHFP9qMmBaj.jpg', kind: 'film' },
          { title: 'Harry Potter and the Half-Blood Prince', year: 2009, tmdbId: 767, posterPath: 'https://image.tmdb.org/t/p/w342/z7uo9zmQdQwU5ZJHFpv2Upl30i1.jpg', kind: 'film' },
          { title: 'Harry Potter and the Deathly Hallows: Part 1', year: 2010, tmdbId: 12444, posterPath: 'https://image.tmdb.org/t/p/w342/iGoXIpQb7Pot00EEdwpwPajheZ5.jpg', kind: 'film' },
          { title: 'Harry Potter and the Deathly Hallows: Part 2', year: 2011, tmdbId: 12445, posterPath: 'https://image.tmdb.org/t/p/w342/c54HpQmuwXjHq2C9wmoACjxoom3.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Should I watch Fantastic Beasts before Harry Potter?',
        a: [
          'No. The Fantastic Beasts films are prequels made for people who already know the Harry Potter story; their reveals only land if you recognise what they are setting up. Watch the eight Harry Potter films first, then the prequels.',
        ],
      },
      {
        q: 'Is Harry Potter and the Cursed Child a film?',
        a: [
          'No. The Cursed Child is a stage play, published as a script book. There is no film of it, so it does not appear in any watch order.',
        ],
      },
      {
        q: 'Will there be a fourth Fantastic Beasts film?',
        a: [
          'A fourth and fifth film were once planned, but nothing is in production and the series is on hold. The three released films tell a story that pauses rather than ends; The Secrets of Dumbledore closes its main conflict.',
        ],
      },
      {
        q: 'Is there a Harry Potter TV series?',
        a: [
          'HBO has a television adaptation of the novels in production, planned as one season per book. It is a retelling of the same story rather than a continuation, so it will not change the film order above. This page will pick it up when it airs.',
        ],
      },
      {
        q: 'How long are the Harry Potter movies?',
        a: [
          'The eight Harry Potter films run 19 hours 38 minutes in total. The three Fantastic Beasts films run 6 hours 49 minutes, which makes 26 hours 27 minutes for all 11.',
        ],
      },
    ],
  },
  {
    slug: 'fast-and-furious-watch-order',
    published: '2026-08-26',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/c1Q8jLoaruQ9m5lCrVlXOaJJtu7.jpg',
    heroPosition: 'center 25%',
    franchise: 'Fast & Furious',
    group: 'action',
    title: 'Fast and Furious movies in order: where Tokyo Drift fits',
    metaDescription:
      'All 11 Fast and Furious movies in release order and story order. Tokyo Drift came out third but happens sixth, between Fast & Furious 6 and Furious 7.',
    h1: 'Fast & Furious movies in order',
    intro: [
      'Eleven films: ten mainline entries plus the Hobbs & Shaw spinoff. The only real question in this franchise is Tokyo Drift, which was released third but happens sixth; its story catches up with the main saga at the end of Fast & Furious 6.',
      'Release order works fine for a first watch, because the saga itself circles back and explains Tokyo Drift when the timelines merge. The chronological order below is for anyone who wants the story straight.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films came out. The saga explains the Tokyo Drift detour itself when it gets there.',
        items: [
          { title: 'The Fast and the Furious', year: 2001, tmdbId: 9799, posterPath: 'https://image.tmdb.org/t/p/w342/gqY0ITBgT7A82poL9jv851qdnIb.jpg', kind: 'film' },
          { title: '2 Fast 2 Furious', year: 2003, tmdbId: 584, posterPath: 'https://image.tmdb.org/t/p/w342/6nDZExrDKIXvSAghsFKVFRVJuSf.jpg', kind: 'film' },
          {
            title: 'The Fast and the Furious: Tokyo Drift',
            year: 2006, tmdbId: 9615, posterPath: 'https://image.tmdb.org/t/p/w342/46xqGOwHbh2TH2avWSw3SMXph4E.jpg',
            kind: 'film',
            note: 'chronologically sixth; see the timeline order below',
          },
          { title: 'Fast & Furious', year: 2009, tmdbId: 13804, posterPath: 'https://image.tmdb.org/t/p/w342/lUtVoRukW7WNtUySwd8hWlByBds.jpg', kind: 'film' },
          { title: 'Fast Five', year: 2011, tmdbId: 51497, posterPath: 'https://image.tmdb.org/t/p/w342/gEfQjjQwY7fh5bI4GlG0RrBu7Pz.jpg', kind: 'film' },
          { title: 'Fast & Furious 6', year: 2013, tmdbId: 82992, posterPath: 'https://image.tmdb.org/t/p/w342/thSmnRdrzPBBospIOJjLZBReqzo.jpg', kind: 'film' },
          { title: 'Furious 7', year: 2015, tmdbId: 168259, posterPath: 'https://image.tmdb.org/t/p/w342/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg', kind: 'film' },
          { title: 'The Fate of the Furious', year: 2017, tmdbId: 337339, posterPath: 'https://image.tmdb.org/t/p/w342/dImWM7GJqryWJO9LHa3XQ8DD5NH.jpg', kind: 'film' },
          {
            title: 'Fast & Furious Presents: Hobbs & Shaw',
            year: 2019, tmdbId: 384018, posterPath: 'https://image.tmdb.org/t/p/w342/qRyy2UmjC5ur9bDi3kpNNRCc5nc.jpg',
            kind: 'film',
            note: 'spinoff; skippable for the main story',
          },
          { title: 'F9', year: 2021, tmdbId: 385128, posterPath: 'https://image.tmdb.org/t/p/w342/deEmLILTPejEb6OGsXRJ5MCvyDW.jpg', kind: 'film' },
          { title: 'Fast X', year: 2023, tmdbId: 385687, posterPath: 'https://image.tmdb.org/t/p/w342/fiVW06jE7z9YnO4trhaMEdclSiC.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'The in-universe timeline. Tokyo Drift slots in after Fast & Furious 6, whose ending overlaps it.',
        items: [
          { title: 'The Fast and the Furious', year: 2001, tmdbId: 9799, posterPath: 'https://image.tmdb.org/t/p/w342/gqY0ITBgT7A82poL9jv851qdnIb.jpg', kind: 'film' },
          { title: '2 Fast 2 Furious', year: 2003, tmdbId: 584, posterPath: 'https://image.tmdb.org/t/p/w342/6nDZExrDKIXvSAghsFKVFRVJuSf.jpg', kind: 'film' },
          { title: 'Fast & Furious', year: 2009, tmdbId: 13804, posterPath: 'https://image.tmdb.org/t/p/w342/lUtVoRukW7WNtUySwd8hWlByBds.jpg', kind: 'film' },
          { title: 'Fast Five', year: 2011, tmdbId: 51497, posterPath: 'https://image.tmdb.org/t/p/w342/gEfQjjQwY7fh5bI4GlG0RrBu7Pz.jpg', kind: 'film' },
          {
            title: 'Fast & Furious 6',
            year: 2013, tmdbId: 82992, posterPath: 'https://image.tmdb.org/t/p/w342/thSmnRdrzPBBospIOJjLZBReqzo.jpg',
            kind: 'film',
            note: 'its final scene replays a moment from Tokyo Drift',
          },
          {
            title: 'The Fast and the Furious: Tokyo Drift',
            year: 2006, tmdbId: 9615, posterPath: 'https://image.tmdb.org/t/p/w342/46xqGOwHbh2TH2avWSw3SMXph4E.jpg',
            kind: 'film',
            note: "Han's Tokyo story, now in its right place",
          },
          { title: 'Furious 7', year: 2015, tmdbId: 168259, posterPath: 'https://image.tmdb.org/t/p/w342/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg', kind: 'film' },
          { title: 'The Fate of the Furious', year: 2017, tmdbId: 337339, posterPath: 'https://image.tmdb.org/t/p/w342/dImWM7GJqryWJO9LHa3XQ8DD5NH.jpg', kind: 'film' },
          { title: 'Fast & Furious Presents: Hobbs & Shaw', year: 2019, tmdbId: 384018, posterPath: 'https://image.tmdb.org/t/p/w342/qRyy2UmjC5ur9bDi3kpNNRCc5nc.jpg', kind: 'film' },
          { title: 'F9', year: 2021, tmdbId: 385128, posterPath: 'https://image.tmdb.org/t/p/w342/deEmLILTPejEb6OGsXRJ5MCvyDW.jpg', kind: 'film' },
          { title: 'Fast X', year: 2023, tmdbId: 385687, posterPath: 'https://image.tmdb.org/t/p/w342/fiVW06jE7z9YnO4trhaMEdclSiC.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Fast and Furious movies?',
        a: [
          'In release order: The Fast and the Furious (2001), 2 Fast 2 Furious (2003), Tokyo Drift (2006), Fast & Furious (2009), Fast Five (2011), Fast & Furious 6 (2013), Furious 7 (2015), The Fate of the Furious (2017), Hobbs & Shaw (2019), F9 (2021) and Fast X (2023). That is the order to watch for a first time. The chronological timeline runs the same, except Tokyo Drift moves to sixth, after Fast & Furious 6, whose ending overlaps it.',
        ],
      },
      {
        q: 'Where does Tokyo Drift fit in the Fast and Furious timeline?',
        a: [
          'Sixth: after Fast & Furious 6 and before Furious 7. It was released third, but its story happens years later, and the ending of Fast & Furious 6 replays a scene from it to stitch the timelines together. If you watch chronologically, slot it between those two films.',
        ],
      },
      {
        q: 'Do I need to watch Hobbs & Shaw?',
        a: [
          'No. It is a spinoff about two supporting characters and the main saga does not depend on it. Watch it if you like the pair; skip it and you miss nothing the numbered films need.',
        ],
      },
      {
        q: 'What order should a first-timer watch Fast and Furious in?',
        a: [
          'Release order. The saga was written knowing Tokyo Drift sat out of sequence, and it lands the explanation itself in Fast & Furious 6. Chronological order is best saved for a rewatch.',
        ],
      },
      {
        q: 'Is Fast X the last film?',
        a: [
          'No. Fast X ends on a cliffhanger, and the next film, Fast Forever, is set for US cinemas on March 17, 2028. It is billed as the end of the main saga.',
        ],
      },
      {
        q: 'How long are the Fast and Furious movies?',
        a: [
          'The 11 films run 23 hours 2 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'alien-watch-order',
    published: '2026-08-26',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/AmR3JG1VQVxU8TfAvljUhfSFUOx.jpg',
    heroPosition: 'center 35%',
    franchise: 'Alien',
    group: 'scifi',
    title: 'Alien movies in order: release order and timeline order',
    metaDescription:
      'Every Alien film and series in order: the four original films, the Prometheus prequels, Alien: Romulus and the Alien: Earth series, in release and timeline order.',
    h1: 'Alien movies in order',
    intro: [
      'The Alien saga is seven films and one series, and the two sensible orders disagree completely. Release order starts with Alien (1979), which is the right first experience: the prequels answer questions the original works hard to keep mysterious. Timeline order starts eighty years earlier with Prometheus, and is the rewatch route.',
      'The Alien vs. Predator crossovers are not part of this timeline and are left out, matching the app\'s curated track.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The order the saga was made in, and the right first watch.',
        items: [
          { title: 'Alien', year: 1979, tmdbId: 348, posterPath: 'https://image.tmdb.org/t/p/w342/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg', kind: 'film' },
          { title: 'Aliens', year: 1986, tmdbId: 679, posterPath: 'https://image.tmdb.org/t/p/w342/r1x5JGpyqZU8PYhbs4UcrO1Xb6x.jpg', kind: 'film' },
          { title: 'Alien 3', year: 1992, tmdbId: 8077, posterPath: 'https://image.tmdb.org/t/p/w342/xh5wI0UoW7DfS1IyLy3d2CgrCEP.jpg', kind: 'film' },
          { title: 'Alien Resurrection', year: 1997, tmdbId: 8078, posterPath: 'https://image.tmdb.org/t/p/w342/9aRDMlU5Zwpysilm0WCWzU2PCFv.jpg', kind: 'film' },
          {
            title: 'Prometheus',
            year: 2012, tmdbId: 70981, posterPath: 'https://image.tmdb.org/t/p/w342/qsYQflQhOuhDpQ0W2aOcwqgDAeI.jpg',
            kind: 'film',
            note: 'prequel era starts here',
          },
          { title: 'Alien: Covenant', year: 2017, tmdbId: 126889, posterPath: 'https://image.tmdb.org/t/p/w342/zecMELPbU5YMQpC81Z8ImaaXuf9.jpg', kind: 'film' },
          { title: 'Alien: Romulus', year: 2024, tmdbId: 945961, posterPath: 'https://image.tmdb.org/t/p/w342/2uSWRTtCG336nuBiG8jOTEUKSy8.jpg', kind: 'film' },
          { title: 'Alien: Earth', year: 2025, tmdbId: 157239, posterPath: 'https://image.tmdb.org/t/p/w342/yueXS3q8BtoWekcHOATFHicLl3e.jpg', kind: 'series' },
        ],
      },
      {
        heading: 'Timeline (chronological) order',
        blurb: 'The in-universe order, from the Prometheus expedition to the far future.',
        items: [
          { title: 'Prometheus', year: 2012, tmdbId: 70981, posterPath: 'https://image.tmdb.org/t/p/w342/qsYQflQhOuhDpQ0W2aOcwqgDAeI.jpg', kind: 'film', note: 'set in 2089 to 2093' },
          { title: 'Alien: Covenant', year: 2017, tmdbId: 126889, posterPath: 'https://image.tmdb.org/t/p/w342/zecMELPbU5YMQpC81Z8ImaaXuf9.jpg', kind: 'film', note: 'set in 2104' },
          {
            title: 'Alien: Earth',
            year: 2025, tmdbId: 157239, posterPath: 'https://image.tmdb.org/t/p/w342/yueXS3q8BtoWekcHOATFHicLl3e.jpg',
            kind: 'series',
            note: 'set in 2120, two years before Alien',
          },
          { title: 'Alien', year: 1979, tmdbId: 348, posterPath: 'https://image.tmdb.org/t/p/w342/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg', kind: 'film', note: 'set in 2122' },
          {
            title: 'Alien: Romulus',
            year: 2024, tmdbId: 945961, posterPath: 'https://image.tmdb.org/t/p/w342/2uSWRTtCG336nuBiG8jOTEUKSy8.jpg',
            kind: 'film',
            note: 'set in 2142, between Alien and Aliens',
          },
          { title: 'Aliens', year: 1986, tmdbId: 679, posterPath: 'https://image.tmdb.org/t/p/w342/r1x5JGpyqZU8PYhbs4UcrO1Xb6x.jpg', kind: 'film', note: 'set in 2179' },
          { title: 'Alien 3', year: 1992, tmdbId: 8077, posterPath: 'https://image.tmdb.org/t/p/w342/xh5wI0UoW7DfS1IyLy3d2CgrCEP.jpg', kind: 'film', note: 'follows Aliens directly' },
          { title: 'Alien Resurrection', year: 1997, tmdbId: 8078, posterPath: 'https://image.tmdb.org/t/p/w342/9aRDMlU5Zwpysilm0WCWzU2PCFv.jpg', kind: 'film', note: 'set around 2381' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Should I watch Alien or Prometheus first?',
        a: [
          'Alien first. Prometheus is a prequel that explains things Alien deliberately leaves unexplained, and the original film is stronger when the mystery is intact. Timeline order, with Prometheus first, is a rewatch order.',
        ],
      },
      {
        q: 'Where does Alien: Romulus fit in the timeline?',
        a: [
          'Between Alien and Aliens: it is set in 2142, twenty years after the Nostromo and decades before Ripley is found. It was made as a standalone, so it also works with only Alien behind you.',
        ],
      },
      {
        q: 'Where does the Alien: Earth series fit?',
        a: [
          'Two years before Alien, in 2120, and on Earth rather than deep space. It stands alone as an entry point, but it plays best knowing the original film.',
        ],
      },
      {
        q: 'Do the Alien vs. Predator films count?',
        a: [
          'They sit outside this continuity: the prequel films and Alien: Earth tell a history the crossovers contradict. They are omitted here, and from the app\'s Alien track, for that reason.',
        ],
      },
      {
        q: 'How long are the Alien movies?',
        a: [
          'The seven films run 14 hours 2 minutes in total. The first season of Alien: Earth adds about 8 hours.',
        ],
      },
    ],
  },
  {
    slug: 'dragon-ball-watch-order',
    published: '2026-08-26',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/felXFRjJXF40NPzK1IPib8ojF2X.jpg',
    heroPosition: 'center 30%',
    franchise: 'Dragon Ball',
    group: 'anime',
    title: 'Dragon Ball watch order: every series and movie in order, canon explained',
    metaDescription:
      'The full Dragon Ball watch order: Dragon Ball, Z, Super, Daima and GT in order, the four canon films, and where the classic movies fit as side stories.',
    h1: 'Dragon Ball watch order',
    intro: [
      'Dragon Ball is five TV series and around twenty films, and the order is simpler than it looks: the story is Dragon Ball, then Z, then Super, with Daima as a late side chapter and GT as an alternate ending that Super quietly replaced. Only four films are part of the story; the rest are self-contained side stories.',
      'Both lists below are complete, and the film list marks what is canon and what is a detour.',
    ],
    sections: [
      {
        heading: 'The series, in watch order',
        blurb: 'The spine of the saga. Watch top to bottom; the notes explain the two odd ones out.',
        items: [
          { title: 'Dragon Ball', year: 1986, tmdbId: 12609, posterPath: 'https://image.tmdb.org/t/p/w342/onCLyCOgszTIyyVs2XKYSkKPOPG.jpg', kind: 'series', note: "Goku's childhood; 153 episodes" },
          { title: 'Dragon Ball Z', year: 1989, tmdbId: 12971, posterPath: 'https://image.tmdb.org/t/p/w342/oQ5CnVj3TRifXl2bIOri6H6rfNe.jpg', kind: 'series' },
          {
            title: 'Dragon Ball Super',
            year: 2015, tmdbId: 62715, posterPath: 'https://image.tmdb.org/t/p/w342/qEUrbXJ2qt4Rg84Btlx4STOhgte.jpg',
            kind: 'series',
            note: "set in the gap before Z's ten-years-later epilogue",
          },
          {
            title: 'Dragon Ball DAIMA',
            year: 2024, tmdbId: 236994, posterPath: 'https://image.tmdb.org/t/p/w342/lMULbSFZNXUC87MqOZQ4SSV9DXI.jpg',
            kind: 'series',
            note: 'a side story set just after the Buu arc; made after Super, best watched after it',
          },
          {
            title: 'Dragon Ball GT',
            year: 1996, tmdbId: 12697, posterPath: 'https://image.tmdb.org/t/p/w342/rLHhDpv6rrhuzBjNzaMRNv2fng.jpg',
            kind: 'series',
            note: 'alternate continuation of Z, not based on the manga; skippable',
          },
        ],
      },
      {
        heading: 'The films: four canon, the rest side stories',
        blurb:
          'Battle of Gods onward is part of the story. Everything earlier is a self-contained side story, listed by era for completists.',
        items: [
          {
            title: 'Dragon Ball Z: Battle of Gods',
            year: 2013, tmdbId: 126963, posterPath: 'https://image.tmdb.org/t/p/w342/nxZEdYcHMuD8SSuwusDnK9CD2H1.jpg',
            kind: 'film',
            note: 'canon; retold as the opening arc of Super',
          },
          {
            title: "Dragon Ball Z: Resurrection 'F'",
            year: 2015, tmdbId: 303857, posterPath: 'https://image.tmdb.org/t/p/w342/soq3AxjALdBfdPAm8H7yuMmNL5Y.jpg',
            kind: 'film',
            note: 'canon; also retold in Super',
          },
          { title: 'Dragon Ball Super: Broly', year: 2018, tmdbId: 503314, posterPath: 'https://image.tmdb.org/t/p/w342/uMEgkyiPznZP5AiMSWAk2jsj5gC.jpg', kind: 'film', note: 'canon, after the Super series' },
          { title: 'Dragon Ball Super: Super Hero', year: 2022, tmdbId: 610150, posterPath: 'https://image.tmdb.org/t/p/w342/pi0iZOEHeA3ih4p1IwAG4x2DZNH.jpg', kind: 'film', note: 'canon, the latest chapter' },
          {
            title: 'Curse of the Blood Rubies',
            year: 1986, tmdbId: 39144, posterPath: 'https://image.tmdb.org/t/p/w342/dZCWRFJnwyxYOhzAhf7Xyru4moB.jpg',
            kind: 'film',
            note: 'original Dragon Ball era side stories start here',
          },
          { title: 'Sleeping Princess in Devil\'s Castle', year: 1987, tmdbId: 39145, posterPath: 'https://image.tmdb.org/t/p/w342/9BMFoAqU4DadJajmL3BX0CgJXfe.jpg', kind: 'film' },
          { title: 'Mystical Adventure', year: 1988, tmdbId: 116776, posterPath: 'https://image.tmdb.org/t/p/w342/4uPs9rjKkGWOmc5QO4VV08YdLpV.jpg', kind: 'film' },
          { title: 'The Path to Power', year: 1996, tmdbId: 39148, posterPath: 'https://image.tmdb.org/t/p/w342/wPkoqtFhDoIbzt61oOYwmLOZdAg.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Dead Zone', year: 1989, tmdbId: 28609, posterPath: 'https://image.tmdb.org/t/p/w342/ywtyEDTM2YO7qod7USNNwhrAfvA.jpg', kind: 'film', note: 'Z era side stories start here' },
          { title: "Dragon Ball Z: The World's Strongest", year: 1990, tmdbId: 39100, posterPath: 'https://image.tmdb.org/t/p/w342/5elbm3iLgGQ6nA5vqUmi9vIojbF.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: The Tree of Might', year: 1990, tmdbId: 39101, posterPath: 'https://image.tmdb.org/t/p/w342/fDX4Dp8IKvjBAaEb5MOJrGkxWX0.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Lord Slug', year: 1991, tmdbId: 39102, posterPath: 'https://image.tmdb.org/t/p/w342/1lmwZTsqwTtvd3m60pyQfhGM2Ut.jpg', kind: 'film' },
          { title: "Dragon Ball Z: Cooler's Revenge", year: 1991, tmdbId: 24752, posterPath: 'https://image.tmdb.org/t/p/w342/uqTSXqjaSgSAT2lCv3GyZeodQPG.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: The Return of Cooler', year: 1992, tmdbId: 39103, posterPath: 'https://image.tmdb.org/t/p/w342/ipfeRIqcBj5NfCLkTtg39enfJV2.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Super Android 13!', year: 1992, tmdbId: 39104, posterPath: 'https://image.tmdb.org/t/p/w342/uVJqC187rKxQ1sJsWlKjNfAzeTk.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Broly, the Legendary Super Saiyan', year: 1993, tmdbId: 34433, posterPath: 'https://image.tmdb.org/t/p/w342/6iO8TJCyLI4BiPYOvdwzPV2bhoV.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Bojack Unbound', year: 1993, tmdbId: 39105, posterPath: 'https://image.tmdb.org/t/p/w342/iihTK9Af8G1ZzBjkIIAV4qQMkzF.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Broly, Second Coming', year: 1994, tmdbId: 44251, posterPath: 'https://image.tmdb.org/t/p/w342/Apnw8FWoPOIsu14d5dvaNZzFSJE.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Bio-Broly', year: 1994, tmdbId: 39106, posterPath: 'https://image.tmdb.org/t/p/w342/A0VKJ6eRIubW6wH4eAwcpQfjoRD.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Fusion Reborn', year: 1995, tmdbId: 39107, posterPath: 'https://image.tmdb.org/t/p/w342/rCU5ddP3FVSDJy81UldUsBuf3ag.jpg', kind: 'film' },
          { title: 'Dragon Ball Z: Wrath of the Dragon', year: 1995, tmdbId: 39108, posterPath: 'https://image.tmdb.org/t/p/w342/7uRu9EA3nie0n2mlVDDLlTI3IzC.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Can I skip Dragon Ball and start with Z?',
        a: [
          'Yes, and many people did: Z reintroduces enough that starting there works. The original series is still worth it, because the adult cast of Z lands harder when you knew them as kids, but it is a richer-experience choice rather than a requirement.',
        ],
      },
      {
        q: 'Is Dragon Ball GT canon?',
        a: [
          'No. GT is an anime-only continuation made after Z with no manga behind it, and Super, which came later, tells a different continuation of the same period. Treat GT as an optional alternate ending.',
        ],
      },
      {
        q: 'Which Dragon Ball movies are canon?',
        a: [
          "Four: Battle of Gods, Resurrection 'F', Broly (2018) and Super Hero (2022). The first two are retold within Super, so you can watch either version. Every earlier film is a self-contained side story that no series arc depends on.",
        ],
      },
      {
        q: 'What about Dragon Ball Z Kai?',
        a: [
          'Kai is a recut of Z: the same story trimmed of filler and repaced. It is a valid substitute if the length of Z puts you off. This page lists the original, which is what the app\'s track carries.',
        ],
      },
      {
        q: 'Should I watch DAIMA before Super?',
        a: [
          'No, watch it after. DAIMA is set earlier on the timeline, but it was made a decade after Super and leans on ideas Super established. Release order is the intended experience.',
        ],
      },
      {
        q: 'How long does it take to watch all of Dragon Ball?',
        a: [
          'Dragon Ball takes about 64 hours (153 episodes), Dragon Ball Z about 122 hours (291 episodes), Dragon Ball Super about 52 hours (131 episodes), Dragon Ball DAIMA about 8 hours (20 episodes) and Dragon Ball GT about 27 hours (64 episodes). The films on this page add about 21 hours.',
        ],
      },
    ],
  },
  {
    slug: 'naruto-watch-order',
    published: '2026-08-26',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/z0YhJvomqedHF85bplUJEotkN5l.jpg',
    heroPosition: 'center 25%',
    franchise: 'Naruto',
    group: 'anime',
    title: 'Naruto watch order: Naruto, Shippuden, Boruto and all 11 movies',
    metaDescription:
      'The full Naruto watch order: the original series, Shippuden and Boruto in order, all eleven films with where each one fits, and which two movies are canon.',
    h1: 'Naruto watch order',
    intro: [
      'The series order is simple: Naruto, then Naruto: Shippuden, then Boruto. The films are where people get lost, so the list below places each of the eleven where it belongs, and marks the only two that are canon: The Last and Boruto: Naruto the Movie.',
      'Everything here mirrors the curated Naruto track in the app, so the two answer with the same catalogue.',
    ],
    sections: [
      {
        heading: 'The series, in watch order',
        blurb: 'The whole story runs through these three, in this order.',
        items: [
          { title: 'Naruto', year: 2002, tmdbId: 46260, posterPath: 'https://image.tmdb.org/t/p/w342/xppeysfvDKVx775MFuH8Z9BlpMk.jpg', kind: 'series' },
          { title: 'Naruto: Shippuden', year: 2007, tmdbId: 31910, posterPath: 'https://image.tmdb.org/t/p/w342/kV27j3Nz4d5z8u6mN3EJw9RiLg2.jpg', kind: 'series' },
          { title: 'Boruto: Naruto Next Generations', year: 2017, tmdbId: 70881, posterPath: 'https://image.tmdb.org/t/p/w342/e0B6i48kxdRkMcK4tR4YNfXGWOc.jpg', kind: 'series' },
        ],
      },
      {
        heading: 'The films, in order, with placement',
        blurb:
          'The first nine are self-contained side stories: watch them near their place in the series, or skip them freely. The last two are canon.',
        items: [
          {
            title: 'Ninja Clash in the Land of Snow',
            year: 2004, tmdbId: 16907, posterPath: 'https://image.tmdb.org/t/p/w342/eUNRUeSNzm8LktH4HRaYiAReB6R.jpg',
            kind: 'film',
            note: 'original series era',
          },
          { title: 'Legend of the Stone of Gelel', year: 2005, tmdbId: 16910, posterPath: 'https://image.tmdb.org/t/p/w342/itKMldwL6uhUZYO3X78NOFU4zzO.jpg', kind: 'film', note: 'original series era' },
          {
            title: 'Guardians of the Crescent Moon Kingdom',
            year: 2006, tmdbId: 18861, posterPath: 'https://image.tmdb.org/t/p/w342/mmKiJ93x6uhTwJlrxCoY38R4qo6.jpg',
            kind: 'film',
            note: 'original series era',
          },
          { title: 'Naruto Shippuden the Movie', year: 2007, tmdbId: 20982, posterPath: 'https://image.tmdb.org/t/p/w342/vDkct38sSFSWJIATlfJw0l3QOIR.jpg', kind: 'film', note: 'Shippuden era' },
          { title: 'Bonds', year: 2008, tmdbId: 17581, posterPath: 'https://image.tmdb.org/t/p/w342/bBqEiQbbfyt4MWR3NhDZMbS4Wp8.jpg', kind: 'film', note: 'Shippuden era' },
          { title: 'The Will of Fire', year: 2009, tmdbId: 36728, posterPath: 'https://image.tmdb.org/t/p/w342/pZzdFmztwmg0FUOVCMa7vReHhQN.jpg', kind: 'film', note: 'Shippuden era' },
          { title: 'The Lost Tower', year: 2010, tmdbId: 50723, posterPath: 'https://image.tmdb.org/t/p/w342/6e2YvN1tQK4xQHlmy7GJTuXOt2u.jpg', kind: 'film', note: 'Shippuden era' },
          { title: 'Blood Prison', year: 2011, tmdbId: 75624, posterPath: 'https://image.tmdb.org/t/p/w342/4WT7zYFpe0fsbg6TitppiHddWAh.jpg', kind: 'film', note: 'Shippuden era' },
          { title: 'Road to Ninja', year: 2012, tmdbId: 118406, posterPath: 'https://image.tmdb.org/t/p/w342/xLal6fXNtiJN6Zw6qk21xAtdOeN.jpg', kind: 'film', note: 'Shippuden era' },
          {
            title: 'The Last: Naruto the Movie',
            year: 2014, tmdbId: 317442, posterPath: 'https://image.tmdb.org/t/p/w342/bAQ8O5Uw6FedtlCbJTutenzPVKd.jpg',
            kind: 'film',
            note: 'canon; after the war arc, before the Shippuden finale',
          },
          {
            title: 'Boruto: Naruto the Movie',
            year: 2015, tmdbId: 347201, posterPath: 'https://image.tmdb.org/t/p/w342/1k6iwC4KaPvTBt1JuaqXy3noZRY.jpg',
            kind: 'film',
            note: 'canon; its story is retold early in the Boruto series',
          },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Which Naruto movies are canon?',
        a: [
          'Two: The Last: Naruto the Movie, which sits between the end of the war arc and the Shippuden finale, and Boruto: Naruto the Movie, which starts the next generation\'s story. The other nine films are side stories no series arc depends on.',
        ],
      },
      {
        q: 'Can I skip the Naruto filler episodes?',
        a: [
          'Yes. Both series carry long stretches of anime-only filler, and skipping it changes nothing in the main story. Filler guides listing the exact episode ranges are easy to find; the honest summary is that the manga-canon episodes are the spine and everything else is optional.',
        ],
      },
      {
        q: 'Should I watch Boruto the movie or the Boruto series first?',
        a: [
          'Either works. The series retells the film\'s story in its early arcs with more detail, so pick one telling and do not feel obliged to watch both. The film is the tighter version.',
        ],
      },
      {
        q: 'When should I watch The Last?',
        a: [
          'After the Fourth Great Ninja War arc and before the final episodes of Shippuden: it is the bridge between the war and the epilogue, and the finale assumes it happened.',
        ],
      },
      {
        q: 'How long does it take to watch all of Naruto?',
        a: [
          'Naruto takes about 88 hours (220 episodes), Naruto: Shippuden about 192 hours (500 episodes) and Boruto about 117 hours (293 episodes). The 11 films add 17 hours 44 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'evangelion-watch-order',
    published: '2026-08-26',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/1EAxNqdkVnp48a7NUuNBHGflowM.jpg',
    heroPosition: 'center 35%',
    franchise: 'Neon Genesis Evangelion',
    group: 'anime',
    title: 'Evangelion watch order: the series, The End of Evangelion and the Rebuild films',
    metaDescription:
      'The Evangelion watch order explained: the 1995 series, The End of Evangelion, and the four Rebuild films, with the two valid routes through them.',
    h1: 'Evangelion watch order',
    intro: [
      'Evangelion is one series, its theatrical ending, and a four-film remake, and the confusion comes from the remake being also, arguably, a sequel. There are two honest routes. The classic route: the 1995 series, then The End of Evangelion, then the Rebuild films. The fast route: the four Rebuild films alone.',
      'The classic route is the recommendation. The Rebuild films quote, invert and answer the original; every one of their choices lands harder when you know what they are choosing against.',
    ],
    sections: [
      {
        heading: 'The classic route, recommended',
        blurb: 'The original work first, then the ending it was always missing, then the remake that talks back to it.',
        items: [
          {
            title: 'Neon Genesis Evangelion',
            year: 1995, tmdbId: 890, posterPath: 'https://image.tmdb.org/t/p/w342/y2ah9t0navXyIvoHg1uIbIHO3tt.jpg',
            kind: 'series',
            note: '26 episodes',
          },
          {
            title: 'Neon Genesis Evangelion: The End of Evangelion',
            year: 1997, tmdbId: 18491, posterPath: 'https://image.tmdb.org/t/p/w342/j6G24dqI4WgUtChhWjfnI4lnmiK.jpg',
            kind: 'film',
            note: 'the theatrical ending, replacing episodes 25 and 26',
          },
          { title: 'Evangelion: 1.0 You Are (Not) Alone', year: 2007, tmdbId: 15137, posterPath: 'https://image.tmdb.org/t/p/w342/pETU4GurpeEjBOM8oytMH0yNBHx.jpg', kind: 'film' },
          { title: 'Evangelion: 2.0 You Can (Not) Advance', year: 2009, tmdbId: 22843, posterPath: 'https://image.tmdb.org/t/p/w342/7VLYN2CfJpB6PrcuzDKKqdGSUi6.jpg', kind: 'film' },
          { title: 'Evangelion: 3.0 You Can (Not) Redo', year: 2012, tmdbId: 75629, posterPath: 'https://image.tmdb.org/t/p/w342/d0s1xvykzl0kz7fP5S2ROYqphdz.jpg', kind: 'film' },
          {
            title: 'Evangelion: 3.0+1.0 Thrice Upon a Time',
            year: 2021, tmdbId: 283566, posterPath: 'https://image.tmdb.org/t/p/w342/md5wZRRj8biHrGtyitgBZo7674t.jpg',
            kind: 'film',
            note: 'the conclusion',
          },
        ],
      },
      {
        heading: 'The Rebuild-only route',
        blurb: 'A complete story in four films for someone who will not commit to the series. It works; it just carries less weight.',
        items: [
          { title: 'Evangelion: 1.0 You Are (Not) Alone', year: 2007, tmdbId: 15137, posterPath: 'https://image.tmdb.org/t/p/w342/pETU4GurpeEjBOM8oytMH0yNBHx.jpg', kind: 'film' },
          { title: 'Evangelion: 2.0 You Can (Not) Advance', year: 2009, tmdbId: 22843, posterPath: 'https://image.tmdb.org/t/p/w342/7VLYN2CfJpB6PrcuzDKKqdGSUi6.jpg', kind: 'film' },
          { title: 'Evangelion: 3.0 You Can (Not) Redo', year: 2012, tmdbId: 75629, posterPath: 'https://image.tmdb.org/t/p/w342/d0s1xvykzl0kz7fP5S2ROYqphdz.jpg', kind: 'film' },
          { title: 'Evangelion: 3.0+1.0 Thrice Upon a Time', year: 2021, tmdbId: 283566, posterPath: 'https://image.tmdb.org/t/p/w342/md5wZRRj8biHrGtyitgBZo7674t.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Should I watch the Evangelion series or the Rebuild movies first?',
        a: [
          'The series first, if you can. The Rebuild films begin as a retelling and become something that comments on the original; watched first, they play as a stylish story, and watched second, they play as an answer. The Rebuild-only route is legitimate when 26 episodes is a dealbreaker.',
        ],
      },
      {
        q: 'Is The End of Evangelion a sequel or a replacement ending?',
        a: [
          'A replacement, and watch it as one: it retells episodes 25 and 26 as the theatrical ending the TV production could not deliver. Watch the full series first, including the original two final episodes, then The End of Evangelion. The two endings are meant to be held together.',
        ],
      },
      {
        q: 'Do I need Evangelion: Death and Rebirth?',
        a: [
          'No. It is a recap compilation of the series with an early cut of End of Evangelion material attached, made for 1997 cinema audiences. It adds nothing today and is left out here, and out of the app\'s track, for that reason.',
        ],
      },
      {
        q: 'Is 3.0+1.0 really the end?',
        a: [
          'Yes. Thrice Upon a Time concludes the Rebuild story, and its creator has called the Evangelion story finished. Nothing further is in production.',
        ],
      },
      {
        q: 'How long is Evangelion?',
        a: [
          'The 26-episode series takes about 10 hours and The End of Evangelion 1 hour 27 minutes. The four Rebuild films run 7 hours 44 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'james-bond-watch-order',
    published: '2026-10-18',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/wkA622CCN2X0uwpgqYEOnUYEDf5.jpg',
    heroPosition: 'center 20%',
    franchise: 'James Bond',
    group: 'action',
    title: 'James Bond movies in order: all 25 films, 1962 to 2021',
    metaDescription:
      'All 25 official James Bond movies in order, with the film where each actor takes over, where the Daniel Craig story starts and who plays 007 next.',
    h1: 'James Bond movies in order',
    intro: [
      "Twenty-five official films across six decades, made by Eon Productions and led by six actors: Sean Connery, George Lazenby, Roger Moore, Timothy Dalton, Pierce Brosnan and Daniel Craig. Release order is the only order: the films swap actors without restarting the story, until Casino Royale (2006) begins again with Bond's first mission as 007.",
      'From Casino Royale to No Time to Die, the five Craig films tell one connected story, so watch those in sequence. The earlier films mostly stand alone, and skipping around them costs very little.',
      'The next Bond is Robert Pattinson, announced by Amazon MGM Studios on November 16, 2026, with Denis Villeneuve directing. The film has no title or release date yet.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films came out, which is also the order the story follows. The notes mark where each actor takes over.',
        items: [
          {
            title: 'Dr. No',
            year: 1962, tmdbId: 646, posterPath: 'https://image.tmdb.org/t/p/w342/9zCOLJmLNst0sCPZlkW1IRoH65E.jpg',
            kind: 'film',
            note: "Sean Connery's first of six",
          },
          { title: 'From Russia with Love', year: 1963, tmdbId: 657, posterPath: 'https://image.tmdb.org/t/p/w342/zx4V17FP8oclNvOpTgs2iCCtiYk.jpg', kind: 'film' },
          { title: 'Goldfinger', year: 1964, tmdbId: 658, posterPath: 'https://image.tmdb.org/t/p/w342/aKNFzaqQgPzsGXnsMc4kJH5hFIV.jpg', kind: 'film' },
          { title: 'Thunderball', year: 1965, tmdbId: 660, posterPath: 'https://image.tmdb.org/t/p/w342/wCc4qllaTDsQN8zgGkAgQrKO6N9.jpg', kind: 'film' },
          { title: 'You Only Live Twice', year: 1967, tmdbId: 667, posterPath: 'https://image.tmdb.org/t/p/w342/gIhS0VC7YzI8pj6zfS3KxsxV0dS.jpg', kind: 'film' },
          {
            title: "On Her Majesty's Secret Service",
            year: 1969, tmdbId: 668, posterPath: 'https://image.tmdb.org/t/p/w342/yVzJLLhBwuWJBR9BYEMurShu2WT.jpg',
            kind: 'film',
            note: "George Lazenby's only film",
          },
          {
            title: 'Diamonds Are Forever',
            year: 1971, tmdbId: 681, posterPath: 'https://image.tmdb.org/t/p/w342/ooDT0eKrWCxJCsn9JehPkD0QYNj.jpg',
            kind: 'film',
            note: 'Connery returns once more',
          },
          {
            title: 'Live and Let Die',
            year: 1973, tmdbId: 253, posterPath: 'https://image.tmdb.org/t/p/w342/39qkrjqMZs6utwNmihVImC3ghas.jpg',
            kind: 'film',
            note: "Roger Moore's first of seven",
          },
          { title: 'The Man with the Golden Gun', year: 1974, tmdbId: 682, posterPath: 'https://image.tmdb.org/t/p/w342/xVkbKwGnBVNQ122GN5bCTMyPbWz.jpg', kind: 'film' },
          { title: 'The Spy Who Loved Me', year: 1977, tmdbId: 691, posterPath: 'https://image.tmdb.org/t/p/w342/3ZxHKFxMYvAko680DsRgAZKWcLi.jpg', kind: 'film' },
          { title: 'Moonraker', year: 1979, tmdbId: 698, posterPath: 'https://image.tmdb.org/t/p/w342/6LrJdXNmu5uHOVALZxVYd44Lva0.jpg', kind: 'film' },
          { title: 'For Your Eyes Only', year: 1981, tmdbId: 699, posterPath: 'https://image.tmdb.org/t/p/w342/xV4Nnr6DjjERlqNikqDQX8LUgua.jpg', kind: 'film' },
          { title: 'Octopussy', year: 1983, tmdbId: 700, posterPath: 'https://image.tmdb.org/t/p/w342/yoosZitM9igSk3Sd0sBXIhKlAh1.jpg', kind: 'film' },
          { title: 'A View to a Kill', year: 1985, tmdbId: 707, posterPath: 'https://image.tmdb.org/t/p/w342/arJF829RP9cYvh0NU70dC5TtXSa.jpg', kind: 'film' },
          {
            title: 'The Living Daylights',
            year: 1987, tmdbId: 708, posterPath: 'https://image.tmdb.org/t/p/w342/1oRlmWX9hewpn2B44wawBjHd7dx.jpg',
            kind: 'film',
            note: "Timothy Dalton's first of two",
          },
          { title: 'Licence to Kill', year: 1989, tmdbId: 709, posterPath: 'https://image.tmdb.org/t/p/w342/8nzJve63EXA79HGAyidZwivZrQ2.jpg', kind: 'film' },
          {
            title: 'GoldenEye',
            year: 1995, tmdbId: 710, posterPath: 'https://image.tmdb.org/t/p/w342/z0ljRnNxIO7CRBhLEO0DvLgAFPR.jpg',
            kind: 'film',
            note: "Pierce Brosnan's first of four",
          },
          { title: 'Tomorrow Never Dies', year: 1997, tmdbId: 714, posterPath: 'https://image.tmdb.org/t/p/w342/gZm002w7q9yLOkltxT76TWGfdZX.jpg', kind: 'film' },
          { title: 'The World Is Not Enough', year: 1999, tmdbId: 36643, posterPath: 'https://image.tmdb.org/t/p/w342/wCb2msgoZPK01WIqry24M4xsM73.jpg', kind: 'film' },
          { title: 'Die Another Day', year: 2002, tmdbId: 36669, posterPath: 'https://image.tmdb.org/t/p/w342/bZmGqOhMhaLn8AoFMvFDct4tbrL.jpg', kind: 'film' },
          {
            title: 'Casino Royale',
            year: 2006, tmdbId: 36557, posterPath: 'https://image.tmdb.org/t/p/w342/lMrxYKKhd4lqRzwUHAy5gcx9PSO.jpg',
            kind: 'film',
            note: "Daniel Craig's first of five; the story starts over",
          },
          {
            title: 'Quantum of Solace',
            year: 2008, tmdbId: 10764, posterPath: 'https://image.tmdb.org/t/p/w342/e3DXXLJHGqMx9yYpXsql1XNljmM.jpg',
            kind: 'film',
            note: 'picks up straight after Casino Royale',
          },
          { title: 'Skyfall', year: 2012, tmdbId: 37724, posterPath: 'https://image.tmdb.org/t/p/w342/d0IVecFQvsGdSbnMAHqiYsNYaJT.jpg', kind: 'film' },
          { title: 'Spectre', year: 2015, tmdbId: 206647, posterPath: 'https://image.tmdb.org/t/p/w342/zj8ongFhtWNsVlfjOGo8pSr7PQg.jpg', kind: 'film' },
          { title: 'No Time to Die', year: 2021, tmdbId: 370172, posterPath: 'https://image.tmdb.org/t/p/w342/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    related: [
      {
        href: '/list/robert-pattinson-movies',
        label: 'Robert Pattinson, the next Bond: where to start with his films',
      },
    ],
    faqs: [
      {
        q: 'What is the order of the James Bond movies?',
        a: [
          "In release order: Dr. No (1962), From Russia with Love (1963), Goldfinger (1964), Thunderball (1965), You Only Live Twice (1967), On Her Majesty's Secret Service (1969), Diamonds Are Forever (1971), Live and Let Die (1973), The Man with the Golden Gun (1974), The Spy Who Loved Me (1977), Moonraker (1979), For Your Eyes Only (1981), Octopussy (1983), A View to a Kill (1985), The Living Daylights (1987), Licence to Kill (1989), GoldenEye (1995), Tomorrow Never Dies (1997), The World Is Not Enough (1999), Die Another Day (2002), Casino Royale (2006), Quantum of Solace (2008), Skyfall (2012), Spectre (2015) and No Time to Die (2021).",
        ],
      },
      {
        q: 'Do I need to watch the Daniel Craig Bond films in order?',
        a: [
          "Yes. Casino Royale (2006) restarts the series with Bond's first mission as 007, and the five Craig films then follow one story: Quantum of Solace picks up straight after Casino Royale, and Spectre and No Time to Die pull the threads together. The earlier films mostly stand alone.",
        ],
      },
      {
        q: 'Why are Casino Royale (1967) and Never Say Never Again not on the list?',
        a: [
          "They were not made by Eon Productions, which produces the official series. Casino Royale (1967) is a spoof with David Niven as Bond, and Never Say Never Again (1983) is a remake of Thunderball with Sean Connery returning to the role. Neither belongs to the 25-film run, and the app's Bond track leaves them out too.",
        ],
      },
      {
        q: 'How many actors have played James Bond?',
        a: [
          'Six so far in the official films: Sean Connery (six films), George Lazenby (one), Roger Moore (seven), Timothy Dalton (two), Pierce Brosnan (four) and Daniel Craig (five). Robert Pattinson, announced on November 16, 2026, will be the seventh. David Niven played him in the unofficial 1967 Casino Royale.',
        ],
      },
      {
        q: 'Who is the next James Bond?',
        a: [
          'Robert Pattinson. Amazon MGM Studios announced him on November 16, 2026, succeeding Daniel Craig, with Denis Villeneuve directing. He is best known for The Batman, Tenet, Good Time and the Twilight films.',
        ],
      },
      {
        q: 'When is the next James Bond movie?',
        a: [
          'There is no date yet. Robert Pattinson plays Bond and Denis Villeneuve directs, but the film has no title or confirmed release date. This page will add it when it has one.',
        ],
      },
      {
        q: 'How long are all the James Bond movies?',
        a: [
          'The 25 official films run 53 hours 28 minutes in total. The five Daniel Craig films alone run 11 hours 44 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'mission-impossible-watch-order',
    published: '2026-10-18',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/hqyjzDRCs1N5gEsh2gklzPdsEFD.jpg',
    heroPosition: 'center 25%',
    franchise: 'Mission: Impossible',
    group: 'action',
    title: 'Mission: Impossible movies in order: all 8 films, from 1996 to The Final Reckoning',
    metaDescription:
      "All 8 Mission: Impossible films in order, from Brian De Palma's 1996 original to The Final Reckoning (2025), and which ones tell a two-part story.",
    h1: 'Mission: Impossible movies in order',
    intro: [
      'Eight films, all starring Tom Cruise as Ethan Hunt, released from 1996 to 2025. Release order is also story order, so there is no timeline puzzle here, only a change of style: the first four films each have a different director, and from Rogue Nation on, Christopher McQuarrie directs every one and the stories start to connect.',
      'Dead Reckoning Part One and The Final Reckoning are one story told in two films, and Fallout follows straight on from Rogue Nation, so those pairs are best watched together.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films came out, which is also the order of the story.',
        items: [
          { title: 'Mission: Impossible', year: 1996, tmdbId: 954, posterPath: 'https://image.tmdb.org/t/p/w342/l5uxY5m5OInWpcExIpKG6AR3rgL.jpg', kind: 'film' },
          { title: 'Mission: Impossible II', year: 2000, tmdbId: 955, posterPath: 'https://image.tmdb.org/t/p/w342/hfnrual76gPeNFduhD4xzHWpfTw.jpg', kind: 'film' },
          { title: 'Mission: Impossible III', year: 2006, tmdbId: 956, posterPath: 'https://image.tmdb.org/t/p/w342/vKGYCpmQyV9uHybWDzXuII8Los5.jpg', kind: 'film' },
          { title: 'Mission: Impossible Ghost Protocol', year: 2011, tmdbId: 56292, posterPath: 'https://image.tmdb.org/t/p/w342/eRZTGx7GsiKqPch96k27LK005ZL.jpg', kind: 'film' },
          {
            title: 'Mission: Impossible Rogue Nation',
            year: 2015, tmdbId: 177677, posterPath: 'https://image.tmdb.org/t/p/w342/fRJLXQBHK2wyznK5yZbO7vmsuVK.jpg',
            kind: 'film',
            note: 'Christopher McQuarrie directs from here on',
          },
          {
            title: 'Mission: Impossible Fallout',
            year: 2018, tmdbId: 353081, posterPath: 'https://image.tmdb.org/t/p/w342/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg',
            kind: 'film',
            note: 'continues straight from Rogue Nation',
          },
          {
            title: 'Mission: Impossible Dead Reckoning Part One',
            year: 2023, tmdbId: 575264, posterPath: 'https://image.tmdb.org/t/p/w342/NNxYkU70HPurnNCSiCjYAmacwm.jpg',
            kind: 'film',
            note: 'first half of a two-film story',
          },
          {
            title: 'Mission: Impossible The Final Reckoning',
            year: 2025, tmdbId: 575265, posterPath: 'https://image.tmdb.org/t/p/w342/iKPsC9EFUafRP9SrUznI61getVP.jpg',
            kind: 'film',
            note: 'concludes Dead Reckoning',
          },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Mission: Impossible movies?',
        a: [
          'In release order: Mission: Impossible (1996), Mission: Impossible II (2000), Mission: Impossible III (2006), Ghost Protocol (2011), Rogue Nation (2015), Fallout (2018), Dead Reckoning Part One (2023) and The Final Reckoning (2025). Release order is also the story order.',
        ],
      },
      {
        q: 'Do you need to watch Mission: Impossible in order?',
        a: [
          'Not strictly for the first four, which mostly stand alone. From Rogue Nation on, the films build on each other: Fallout continues its story, and Dead Reckoning Part One and The Final Reckoning are a single two-part story, so watch those in sequence.',
        ],
      },
      {
        q: 'Is The Final Reckoning the last Mission: Impossible movie?',
        a: [
          'It concludes the two-part story that began with Dead Reckoning Part One, and no further film has been announced. This page will add one if it arrives.',
        ],
      },
      {
        q: 'Do I need to see the TV series first?',
        a: [
          'No. The films take the title, the theme music and the Impossible Missions Force from the 1966 TV series, but they tell their own story from the first film on.',
        ],
      },
      {
        q: 'How long are the Mission: Impossible movies?',
        a: [
          'The eight films run 18 hours 25 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'john-wick-watch-order',
    published: '2026-10-18',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg',
    heroPosition: 'center 30%',
    franchise: 'John Wick',
    group: 'action',
    title: 'John Wick watch order, and where Ballerina fits',
    metaDescription:
      'The John Wick movies in order, by release and by story: four films, Ballerina between Chapters 3 and 4, and The Continental. The films run 10 hours 49 min.',
    h1: 'John Wick movies in order',
    intro: [
      'Four films starring Keanu Reeves, released from 2014 to 2023, plus two spinoffs: The Continental, a three-episode series about a young Winston in 1970s New York, and Ballerina, a 2025 film with Ana de Armas set during and after Chapter 3.',
      'Release order is the natural first watch, since the spinoffs assume you know the films. Story order moves The Continental to the start and slots Ballerina between Chapter 3 and Chapter 4.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out. The spinoffs make more sense after the main films.',
        items: [
          { title: 'John Wick', year: 2014, tmdbId: 245891, posterPath: 'https://image.tmdb.org/t/p/w342/wXqWR7dHncNRbxoEGybEy7QTe9h.jpg', kind: 'film' },
          { title: 'John Wick: Chapter 2', year: 2017, tmdbId: 324552, posterPath: 'https://image.tmdb.org/t/p/w342/hXWBc0ioZP3cN4zCu6SN3YHXZVO.jpg', kind: 'film' },
          { title: 'John Wick: Chapter 3 Parabellum', year: 2019, tmdbId: 458156, posterPath: 'https://image.tmdb.org/t/p/w342/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', kind: 'film' },
          { title: 'John Wick: Chapter 4', year: 2023, tmdbId: 603692, posterPath: 'https://image.tmdb.org/t/p/w342/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', kind: 'film' },
          {
            title: 'The Continental: From the World of John Wick',
            year: 2023, tmdbId: 72710, posterPath: 'https://image.tmdb.org/t/p/w342/2urdwqEL9FRkGMKAkhfvWTALG00.jpg',
            kind: 'series',
            note: 'three-episode prequel series set in the 1970s',
          },
          {
            title: 'Ballerina',
            year: 2025, tmdbId: 541671, posterPath: 'https://image.tmdb.org/t/p/w342/2VUmvqsHb6cEtdfscEA6fqqVzLg.jpg',
            kind: 'film',
            note: 'set during and after Chapter 3',
          },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: "The in-universe timeline: the young Winston first, then John's story, with Ballerina in its place.",
        items: [
          {
            title: 'The Continental: From the World of John Wick',
            year: 2023, tmdbId: 72710, posterPath: 'https://image.tmdb.org/t/p/w342/2urdwqEL9FRkGMKAkhfvWTALG00.jpg',
            kind: 'series',
            note: 'a young Winston in 1970s New York',
          },
          { title: 'John Wick', year: 2014, tmdbId: 245891, posterPath: 'https://image.tmdb.org/t/p/w342/wXqWR7dHncNRbxoEGybEy7QTe9h.jpg', kind: 'film' },
          { title: 'John Wick: Chapter 2', year: 2017, tmdbId: 324552, posterPath: 'https://image.tmdb.org/t/p/w342/hXWBc0ioZP3cN4zCu6SN3YHXZVO.jpg', kind: 'film' },
          { title: 'John Wick: Chapter 3 Parabellum', year: 2019, tmdbId: 458156, posterPath: 'https://image.tmdb.org/t/p/w342/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg', kind: 'film' },
          {
            title: 'Ballerina',
            year: 2025, tmdbId: 541671, posterPath: 'https://image.tmdb.org/t/p/w342/2VUmvqsHb6cEtdfscEA6fqqVzLg.jpg',
            kind: 'film',
            note: 'runs alongside the end of Chapter 3',
          },
          { title: 'John Wick: Chapter 4', year: 2023, tmdbId: 603692, posterPath: 'https://image.tmdb.org/t/p/w342/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the John Wick movies?',
        a: [
          'In release order: John Wick (2014), John Wick: Chapter 2 (2017), John Wick: Chapter 3 Parabellum (2019), John Wick: Chapter 4 (2023), the series The Continental (2023) and Ballerina (2025). In story order, The Continental comes first and Ballerina sits between Chapter 3 and Chapter 4.',
        ],
      },
      {
        q: 'Where does Ballerina fit in the John Wick timeline?',
        a: [
          'Between Chapter 3 and Chapter 4. Its story takes place during and after the events of Chapter 3, and John Wick himself appears in it, so watch it once you have seen Chapter 3.',
        ],
      },
      {
        q: 'Do I need to watch The Continental?',
        a: [
          'No. It is a three-episode prequel series about how a young Winston came to run the New York Continental hotel, and none of the films depend on it. Watch it if you want more of the hotel and its rules.',
        ],
      },
      {
        q: 'Will there be a John Wick: Chapter 5?',
        a: [
          'A fifth film and more spinoffs have been reported, but none has a confirmed release date. This page will add them when they arrive.',
        ],
      },
      {
        q: 'How long are the John Wick movies?',
        a: [
          'The four John Wick films run 8 hours 44 minutes in total, or 10 hours 49 minutes with Ballerina. The three episodes of The Continental add another 4 hours 25 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'one-piece-watch-order',
    published: '2026-11-11',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/2rmK7mnchw9Xr3XdiTFSxTTLXqv.jpg',
    heroPosition: 'center 30%',
    franchise: 'One Piece',
    group: 'anime',
    title: 'One Piece watch order: where every movie fits',
    metaDescription:
      'Start One Piece at episode 1, then add the movies: where each of the 13 fits in the series, which crew is aboard, and the two recap films you can skip.',
    h1: 'One Piece watch order',
    intro: [
      "One Piece is one long TV series, more than 1,100 episodes since 1999, so the main order needs no puzzling out: start at episode 1 and keep going. The films are where the questions are. None of them is part of the manga's story, and each slots in at a point in the series where the right crew is aboard.",
      "The list below places all 13 original films. Two more, Episode of Alabasta (2007) and Episode of Chopper Plus (2008), retell arcs the series already covers and are left out, as they are in the app's track.",
    ],
    sections: [
      {
        heading: 'Release order, the series and the films',
        blurb: "The series first; each film's note says where it sits in the series.",
        items: [
          { title: 'One Piece', year: 1999, tmdbId: 37854, posterPath: 'https://image.tmdb.org/t/p/w342/dB4EDhre2dsC2kxYDavyKWqLQwi.jpg', kind: 'series', note: 'the main story, from episode 1' },
          { title: 'One Piece: The Movie', year: 2000, tmdbId: 19576, posterPath: 'https://image.tmdb.org/t/p/w342/6QOrTYafoqzXPWLnR2K8129jTHH.jpg', kind: 'film', note: 'East Blue, before Sanji joins' },
          { title: 'One Piece: Clockwork Island Adventure', year: 2001, tmdbId: 23446, posterPath: 'https://image.tmdb.org/t/p/w342/phrVSY5cpUkybc0gU41crWi2XIP.jpg', kind: 'film', note: 'after the Loguetown arc' },
          {
            title: "One Piece: Chopper's Kingdom on the Island of Strange Animals",
            year: 2002, tmdbId: 44725, posterPath: 'https://image.tmdb.org/t/p/w342/9YFUMvTV4zOkpUsPAiPgjaMKWYd.jpg',
            kind: 'film',
            note: 'after the Drum Island arc',
          },
          { title: 'One Piece: Dead End Adventure', year: 2003, tmdbId: 44727, posterPath: 'https://image.tmdb.org/t/p/w342/tEJBIHzaW1IoOVHtgblXy76kj4G.jpg', kind: 'film', note: 'between the Alabasta and Jaya arcs' },
          { title: 'One Piece: Curse of the Sacred Sword', year: 2004, tmdbId: 44728, posterPath: 'https://image.tmdb.org/t/p/w342/fSqxVnjHE7zGAdWkhnQNYLJ2FUj.jpg', kind: 'film', note: 'after the Skypiea arc' },
          { title: 'One Piece: Baron Omatsuri and the Secret Island', year: 2005, tmdbId: 44729, posterPath: 'https://image.tmdb.org/t/p/w342/ueIR4LM4k8eKhSB8gGT9NMhCwGW.jpg', kind: 'film', note: 'after the Davy Back Fight' },
          { title: 'One Piece: Giant Mecha Soldier of Karakuri Castle', year: 2006, tmdbId: 44730, posterPath: 'https://image.tmdb.org/t/p/w342/4Pu26TQNiyl8kjNe1sI3NMG2OQG.jpg', kind: 'film', note: 'before the Water 7 arc' },
          {
            title: 'One Piece Film: Strong World',
            year: 2009, tmdbId: 41498, posterPath: 'https://image.tmdb.org/t/p/w342/z9S39hH4IOX9Hmtn3zho3Wdqem8.jpg',
            kind: 'film',
            note: 'between Thriller Bark and Sabaody; story by Oda',
          },
          { title: 'One Piece 3D: Straw Hat Chase', year: 2011, tmdbId: 79082, posterPath: 'https://image.tmdb.org/t/p/w342/eYm3oEPiQJ9RV5QdyudwUplb9cD.jpg', kind: 'film', note: 'a 30-minute 3D short, before the time skip' },
          {
            title: 'One Piece Film: Z',
            year: 2012, tmdbId: 176983, posterPath: 'https://image.tmdb.org/t/p/w342/dd0HwfxstffjRgbBcQvtw3uqS6O.jpg',
            kind: 'film',
            note: 'after the time skip; lead-in episodes 575 to 578',
          },
          {
            title: 'One Piece Film: Gold',
            year: 2016, tmdbId: 374205, posterPath: 'https://image.tmdb.org/t/p/w342/9PgiOFTLZXP7emlwcIt0yRasJ9h.jpg',
            kind: 'film',
            note: 'after Dressrosa; lead-in episodes 747 to 750',
          },
          { title: 'One Piece: Stampede', year: 2019, tmdbId: 568012, posterPath: 'https://image.tmdb.org/t/p/w342/4E2lyUGLEr3yH4q6kJxPkQUhX7n.jpg', kind: 'film', note: 'between the Levely and Wano arcs' },
          { title: 'One Piece Film: Red', year: 2022, tmdbId: 900667, posterPath: 'https://image.tmdb.org/t/p/w342/8ibfhe4P7rhmn3lrPhOZzIJHA2B.jpg', kind: 'film', note: 'after the time skip, around the Wano arc' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Do I need to watch the One Piece movies?',
        a: [
          'No. None of the films is part of the main story and no episode depends on them, so all 13 are optional. Eiichiro Oda, who writes the manga, wrote the story of Strong World and was involved in making Film Z, Film Gold, Stampede and Film Red.',
        ],
      },
      {
        q: 'When should I watch each One Piece movie?',
        a: [
          'At the point noted under each poster, where the right crew is aboard. The short version: the first nine films, up to Straw Hat Chase, sit before the time skip, and Film Z, Film Gold, Stampede and Film Red sit after it. Three of the later films have lead-in episodes in the series: 575 to 578 for Film Z, 747 to 750 for Film Gold, and 895 and 896 for Stampede.',
        ],
      },
      {
        q: 'Which One Piece movies are canon?',
        a: [
          'None, strictly. Eiichiro Oda does not count the films as part of the main story, including the ones he worked on: each borrows the crew and the world for a self-contained adventure.',
        ],
      },
      {
        q: 'What about Episode of Alabasta and Episode of Chopper Plus?',
        a: [
          "Skip them on a first watch. Both are shortened retellings of arcs the series already covers, Alabasta (2007) and Drum Island (2008), which is why they are not in this list or in the app's track.",
        ],
      },
      {
        q: 'Is the Netflix live-action One Piece part of the watch order?',
        a: [
          "No. It is a separate adaptation that retells the story from the start with a live cast: its first season covers the East Blue saga, and its second, released in March 2026, enters the Grand Line. It is not part of the anime's order or the app's track.",
        ],
      },
      {
        q: 'How long does it take to watch One Piece?',
        a: [
          'About 473 hours for the more than 1,100 episodes out by December 2026, at roughly 24 minutes each. The 13 films add 18 hours 52 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'jujutsu-kaisen-watch-order',
    published: '2026-11-11',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/3US5UXJSStOVozc6EwhGSMDguol.jpg',
    heroPosition: 'center 30%',
    franchise: 'Jujutsu Kaisen',
    group: 'anime',
    title: 'Jujutsu Kaisen watch order: the series, JJK 0 and where the film fits',
    metaDescription:
      'The Jujutsu Kaisen watch order: Season 1, then the prequel film Jujutsu Kaisen 0, then Seasons 2 and 3, plus the story order and which cinema releases are recaps.',
    h1: 'Jujutsu Kaisen watch order',
    intro: [
      "Jujutsu Kaisen is one TV series and one film. The series has run three seasons since 2020; the film, Jujutsu Kaisen 0, is a prequel that came out between Seasons 1 and 2, and that is the place to watch it: Season 2's final episode brings back the film's lead, Yuta Okkotsu.",
      "Two later cinema releases, Hidden Inventory / Premature Death and Execution, are compilations of the series and are left out, as they are in the app's track.",
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How it came out, which is the best first watch.',
        items: [
          {
            title: 'Jujutsu Kaisen',
            year: 2020, tmdbId: 95479, posterPath: 'https://image.tmdb.org/t/p/w342/6qQzMJG27XOJsyAEEIisoJB45j2.jpg',
            kind: 'series',
            note: 'Season 1 first, then the film; three seasons so far',
          },
          {
            title: 'Jujutsu Kaisen 0',
            year: 2021, tmdbId: 810693, posterPath: 'https://image.tmdb.org/t/p/w342/23oJaeBh0FDk2mQ2P240PU9Xxfh.jpg',
            kind: 'film',
            note: 'prequel; watch between Seasons 1 and 2',
          },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'When should I watch Jujutsu Kaisen 0?',
        a: [
          "After Season 1 and before Season 2, the order it came out in. Season 2's final episode brings back the film's lead, Yuta Okkotsu, so the film is best seen by then.",
        ],
      },
      {
        q: 'Is Jujutsu Kaisen 0 canon?',
        a: [
          "Yes. It adapts Jujutsu Kaisen 0, Gege Akutami's prologue to the manga, and its lead returns in the series.",
        ],
      },
      {
        q: 'Is there a chronological order?',
        a: [
          'Yes, but it splits Season 2. Its first five episodes, the Hidden Inventory / Premature Death arc, are set years before everything else; then comes Jujutsu Kaisen 0, then Season 1, then the rest of Season 2 and Season 3. Release order is the better first watch.',
        ],
      },
      {
        q: 'Do I need the Hidden Inventory and Execution movies?',
        a: [
          'No. Both are cinema compilations of the series. Hidden Inventory / Premature Death (2025) re-cuts the first five episodes of Season 2, and Execution (2025) re-cuts the Shibuya Incident and premiered the first two episodes of Season 3 in cinemas. Watching the series covers both.',
        ],
      },
      {
        q: 'How many seasons of Jujutsu Kaisen are there?',
        a: [
          'Three so far: Season 1 (2020 to 2021, 24 episodes), Season 2 (2023, 23 episodes covering Hidden Inventory / Premature Death and the Shibuya Incident) and Season 3, The Culling Game Part 1 (2026, 12 episodes). The Culling Game continues in Part 2, announced without a date.',
        ],
      },
      {
        q: 'How long does it take to watch Jujutsu Kaisen?',
        a: [
          'About 24 hours for the 59 episodes of the first three seasons, plus 1 hour 45 minutes for Jujutsu Kaisen 0.',
        ],
      },
    ],
  },
  {
    slug: 'demon-slayer-watch-order',
    published: '2026-11-11',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/nTvM4mhqNlHIvUkI1gVnW6XP7GG.jpg',
    heroPosition: 'center 30%',
    franchise: 'Demon Slayer',
    group: 'anime',
    title: 'Demon Slayer watch order: every arc, Mugen Train and Infinity Castle',
    metaDescription:
      'The Demon Slayer watch order: Season 1, the Mugen Train film, the Entertainment District, Swordsmith Village and Hashira Training arcs, then Infinity Castle, and which films are recaps.',
    h1: 'Demon Slayer watch order',
    intro: [
      'Demon Slayer: Kimetsu no Yaiba is one TV series told in five arcs from 2019 to 2024, plus the films that carry the story on from it. Mugen Train (2020) follows Season 1 directly, and Infinity Castle (2025), the first film of a trilogy, follows the Hashira Training arc.',
      "Two other cinema releases, To the Swordsmith Village (2023) and To the Hashira Training (2024), are compilations of TV episodes and are left out, as they are in the app's track.",
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The series, then the films in the order they continue it.',
        items: [
          {
            title: 'Demon Slayer: Kimetsu no Yaiba',
            year: 2019, tmdbId: 85937, posterPath: 'https://image.tmdb.org/t/p/w342/xUfRZu2mi8jH6SzQEJGP6tjBuYj.jpg',
            kind: 'series',
            note: 'Season 1 first, then the film; five arcs',
          },
          {
            title: 'Demon Slayer: Kimetsu no Yaiba The Movie: Mugen Train',
            year: 2020, tmdbId: 635302, posterPath: 'https://image.tmdb.org/t/p/w342/h8Rb9gBr48ODIwYUttZNYeMWeUU.jpg',
            kind: 'film',
            note: 'straight after Season 1',
          },
          {
            title: 'Demon Slayer: Kimetsu no Yaiba Infinity Castle',
            year: 2025, tmdbId: 1311031, posterPath: 'https://image.tmdb.org/t/p/w342/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg',
            kind: 'film',
            note: 'after Hashira Training; part 1 of 3',
          },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Should I watch the Mugen Train movie or the Mugen Train TV arc?',
        a: [
          'Either. The TV arc (2021, seven episodes) is a recut of the film with one new opening episode, so it tells the same story. The film is the shorter way through; the TV arc adds that first episode.',
        ],
      },
      {
        q: 'What order are the Demon Slayer arcs in?',
        a: [
          'Season 1, Unwavering Resolve (2019, 26 episodes); Mugen Train, as the film (2020) or its TV version (2021); Entertainment District (2021 to 2022, 11 episodes); Swordsmith Village (2023, 11 episodes); Hashira Training (2024, 8 episodes); then the film Infinity Castle (2025).',
        ],
      },
      {
        q: 'Do I need To the Swordsmith Village and To the Hashira Training?',
        a: [
          'No. They were cinema events built from TV episodes: the last two episodes of Entertainment District with the first of Swordsmith Village, and the last episode of Swordsmith Village with the first of Hashira Training. The series has all of it.',
        ],
      },
      {
        q: 'When do Infinity Castle Parts 2 and 3 come out?',
        a: [
          'No release date has been announced for either. Part 1 opened in Japan in July 2025, and this page will add the next parts when they are dated.',
        ],
      },
      {
        q: 'How long does it take to watch Demon Slayer?',
        a: [
          'The series takes about 27 hours (63 episodes), and the two films, Mugen Train and Infinity Castle, run 4 hours 33 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'attack-on-titan-watch-order',
    published: '2026-11-11',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg',
    heroPosition: 'center 30%',
    franchise: 'Attack on Titan',
    group: 'anime',
    title: 'Attack on Titan watch order: all four seasons, The Last Attack, the OVAs and the recaps',
    metaDescription:
      'The Attack on Titan watch order: Seasons 1 to 4 including The Final Chapters, The Last Attack, where the OVAs fit, and which films are recaps to skip.',
    h1: 'Attack on Titan watch order',
    intro: [
      'Attack on Titan is one TV series in four seasons, from 2013 to 2023: watch the seasons in order. It ended with two specials, The Final Chapters (2023), which the cinema release The Last Attack (2024) joins into one film.',
      'Everything else is optional: eight OVA episodes with side stories, and four recap films that re-cut the series. The live-action films are a separate adaptation.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The series, then its ending as one film.',
        items: [
          { title: 'Attack on Titan', year: 2013, tmdbId: 1429, posterPath: 'https://image.tmdb.org/t/p/w342/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg', kind: 'series', note: 'Seasons 1 to 4' },
          {
            title: 'Attack on Titan: The Last Attack',
            year: 2024, tmdbId: 1333100, posterPath: 'https://image.tmdb.org/t/p/w342/wgwldDDlTDDMrluOMkpSA8lyKjv.jpg',
            kind: 'film',
            note: 'The Final Chapters specials as one film',
          },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the Attack on Titan watch order?',
        a: [
          'Season 1 (2013), Season 2 (2017), Season 3 (2018 to 2019), then The Final Season, which aired in two parts (2020 to 2022) and ended with The Final Chapters specials (2023).',
        ],
      },
      {
        q: 'Do I need The Last Attack if I watched The Final Chapters?',
        a: [
          'Not unless you want the ending on a big screen. It is the two Final Chapters specials joined into one 145-minute film, with a new post-credits scene as its only new footage.',
        ],
      },
      {
        q: 'Where do the Attack on Titan OVAs fit?',
        a: [
          'They are optional and were released between seasons. A common placement: the three early OVAs and No Regrets, the two-part story of Levi\'s past, after Season 1; Lost Girls\' "Wall Sina, Goodbye" after Season 2, and "Lost in the Cruel World" after the first part of Season 3. Guides differ, and some put No Regrets first because it is a prequel.',
        ],
      },
      {
        q: 'Do I need the Attack on Titan recap films?',
        a: [
          'No. Crimson Bow and Arrow (2014) and Wings of Freedom (2015) re-cut Season 1, Roar of Awakening (2018) re-cuts Season 2, and Chronicle (2020) recaps the first three seasons. The series covers all of it.',
        ],
      },
      {
        q: 'Is the live-action Attack on Titan part of the story?',
        a: [
          "No. The two live-action films from 2015 are a separate adaptation of the manga, not part of this order or the app's track.",
        ],
      },
      {
        q: 'How long does it take to watch Attack on Titan?',
        a: [
          'About 35 hours for the 87 regular episodes, plus 2 hours 25 minutes for the ending in its film version, The Last Attack.',
        ],
      },
    ],
  },
  {
    slug: 'star-trek-watch-order',
    published: '2026-11-11',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/ywK4VrR7vL56mDGXDLMtFypwqA8.jpg',
    heroPosition: 'center 30%',
    franchise: 'Star Trek',
    group: 'scifi',
    title: 'Star Trek watch order: every series and movie, in release order',
    metaDescription:
      'The Star Trek watch order: all 11 series and 14 movies from 1966 to 2026 in release order, the movies on their own, and how the timeline fits together.',
    h1: 'Star Trek watch order',
    intro: [
      'Star Trek is 60 years of television and film: 11 series and 14 movies in the list below, from The Original Series in 1966 to Starfleet Academy in 2026. Release order is the simplest way through, and it is the order the list uses.',
      'The series overlap and jump around the timeline, so the notes say when each one is set. The three films from 2009 to 2016 take place in an alternate timeline, the Kelvin timeline, and stand apart from the rest.',
    ],
    sections: [
      {
        heading: 'Release order, series and films',
        blurb: 'Everything, in the order it came out.',
        items: [
          { title: 'Star Trek: The Original Series', year: 1966, tmdbId: 253, posterPath: 'https://image.tmdb.org/t/p/w342/9byecLwsbbkAqGdxcKuuTI5kEzZ.jpg', kind: 'series', note: 'Kirk and Spock, set in the 2260s' },
          { title: 'Star Trek: The Motion Picture', year: 1979, tmdbId: 152, posterPath: 'https://image.tmdb.org/t/p/w342/wfiAfNwH6CMKxz4vRaW8CPTabtk.jpg', kind: 'film' },
          { title: 'Star Trek II: The Wrath of Khan', year: 1982, tmdbId: 154, posterPath: 'https://image.tmdb.org/t/p/w342/uPyLsKl8Z0LOoxeaFXsY5MxhR5s.jpg', kind: 'film' },
          { title: 'Star Trek III: The Search for Spock', year: 1984, tmdbId: 157, posterPath: 'https://image.tmdb.org/t/p/w342/yqEj0oPfKBMCz7YcCARHDgH7VFm.jpg', kind: 'film' },
          { title: 'Star Trek IV: The Voyage Home', year: 1986, tmdbId: 168, posterPath: 'https://image.tmdb.org/t/p/w342/xY5TzGXJOB3L9rhZ1MbbPyVlW5J.jpg', kind: 'film' },
          { title: 'Star Trek: The Next Generation', year: 1987, tmdbId: 655, posterPath: 'https://image.tmdb.org/t/p/w342/vkLzXddgUKH5VcpnYiRzpJFrZhz.jpg', kind: 'series', note: 'Picard, set in the 2360s' },
          { title: 'Star Trek V: The Final Frontier', year: 1989, tmdbId: 172, posterPath: 'https://image.tmdb.org/t/p/w342/uiXr41VLYsuug3CZbFrKLSNahuZ.jpg', kind: 'film' },
          { title: 'Star Trek VI: The Undiscovered Country', year: 1991, tmdbId: 174, posterPath: 'https://image.tmdb.org/t/p/w342/tvTOJD7Gz668GLy2nNdLRQvpPsv.jpg', kind: 'film' },
          { title: 'Star Trek: Deep Space Nine', year: 1993, tmdbId: 580, posterPath: 'https://image.tmdb.org/t/p/w342/vE6138ykaEXQkCSEHyuBIgfGlUZ.jpg', kind: 'series', note: 'runs alongside The Next Generation' },
          { title: 'Star Trek: Generations', year: 1994, tmdbId: 193, posterPath: 'https://image.tmdb.org/t/p/w342/wqU1XiJgvgJVrFCWjZEqat3icMT.jpg', kind: 'film' },
          { title: 'Star Trek: Voyager', year: 1995, tmdbId: 1855, posterPath: 'https://image.tmdb.org/t/p/w342/gNS5tRSG3UlXodCxznKKOKweqxh.jpg', kind: 'series', note: 'set 2371 to 2378' },
          { title: 'Star Trek: First Contact', year: 1996, tmdbId: 199, posterPath: 'https://image.tmdb.org/t/p/w342/kYsoZC7BWVYOs2B7P1l6yck7hEG.jpg', kind: 'film' },
          { title: 'Star Trek: Insurrection', year: 1998, tmdbId: 200, posterPath: 'https://image.tmdb.org/t/p/w342/xQCMAHeg5M9HpDIqanYbWdr4brB.jpg', kind: 'film' },
          { title: 'Star Trek: Enterprise', year: 2001, tmdbId: 314, posterPath: 'https://image.tmdb.org/t/p/w342/tsbBTABtNgu0ycsFpnIhiQ5woOM.jpg', kind: 'series', note: 'a prequel, set in the 2150s' },
          { title: 'Star Trek: Nemesis', year: 2002, tmdbId: 201, posterPath: 'https://image.tmdb.org/t/p/w342/cldAwhvBmOv9jrd3bXWuqRHoXyq.jpg', kind: 'film' },
          { title: 'Star Trek', year: 2009, tmdbId: 13475, posterPath: 'https://image.tmdb.org/t/p/w342/lV5OpzAss1z06YNagOVap1I35mH.jpg', kind: 'film', note: 'Kelvin timeline' },
          { title: 'Star Trek Into Darkness', year: 2013, tmdbId: 54138, posterPath: 'https://image.tmdb.org/t/p/w342/Aim3kVNh1MPIxPEFeJrl9e9Uf1a.jpg', kind: 'film', note: 'Kelvin timeline' },
          { title: 'Star Trek Beyond', year: 2016, tmdbId: 188927, posterPath: 'https://image.tmdb.org/t/p/w342/wI5VghYNYLktDRPUa5rrVcVA1h7.jpg', kind: 'film', note: 'Kelvin timeline' },
          { title: 'Star Trek: Discovery', year: 2017, tmdbId: 67198, posterPath: 'https://image.tmdb.org/t/p/w342/xwpOHgym48Ftz7fbJq5te5xoiwu.jpg', kind: 'series', note: 'starts a decade before The Original Series' },
          { title: 'Star Trek: Picard', year: 2020, tmdbId: 85949, posterPath: 'https://image.tmdb.org/t/p/w342/nIlAKIrLKxOeoEnc0Urb65yNCp.jpg', kind: 'series', note: 'set 2399 to 2402' },
          { title: 'Star Trek: Lower Decks', year: 2020, tmdbId: 85948, posterPath: 'https://image.tmdb.org/t/p/w342/i7Em3r7KCyNfkOwMkyqN8UMvK8S.jpg', kind: 'series', note: 'animated; set from 2380' },
          { title: 'Star Trek: Prodigy', year: 2021, tmdbId: 106393, posterPath: 'https://image.tmdb.org/t/p/w342/Aqub3PSzLm2F398vitkbkxjopjO.jpg', kind: 'series', note: 'animated; set 2383 to 2385' },
          { title: 'Star Trek: Strange New Worlds', year: 2022, tmdbId: 103516, posterPath: 'https://image.tmdb.org/t/p/w342/97TTJuqiSMfU0DuXx1B4NG5QNP7.jpg', kind: 'series', note: 'Captain Pike, before The Original Series' },
          { title: 'Star Trek: Section 31', year: 2025, tmdbId: 1114894, posterPath: 'https://image.tmdb.org/t/p/w342/fNu6P4jYU55Cb3CC2SndtAKvois.jpg', kind: 'film', note: 'streaming film, set in the 2320s' },
          { title: 'Star Trek: Starfleet Academy', year: 2026, tmdbId: 223530, posterPath: 'https://image.tmdb.org/t/p/w342/m4JnADIJkF5ck6jq7GUEcPBKxd0.jpg', kind: 'series', note: 'set in the 32nd century' },
        ],
      },
      {
        heading: 'The movies, in order',
        blurb: 'Only the films, for a movie marathon.',
        items: [
          { title: 'Star Trek: The Motion Picture', year: 1979, tmdbId: 152, posterPath: 'https://image.tmdb.org/t/p/w342/wfiAfNwH6CMKxz4vRaW8CPTabtk.jpg', kind: 'film' },
          { title: 'Star Trek II: The Wrath of Khan', year: 1982, tmdbId: 154, posterPath: 'https://image.tmdb.org/t/p/w342/uPyLsKl8Z0LOoxeaFXsY5MxhR5s.jpg', kind: 'film' },
          { title: 'Star Trek III: The Search for Spock', year: 1984, tmdbId: 157, posterPath: 'https://image.tmdb.org/t/p/w342/yqEj0oPfKBMCz7YcCARHDgH7VFm.jpg', kind: 'film' },
          { title: 'Star Trek IV: The Voyage Home', year: 1986, tmdbId: 168, posterPath: 'https://image.tmdb.org/t/p/w342/xY5TzGXJOB3L9rhZ1MbbPyVlW5J.jpg', kind: 'film' },
          { title: 'Star Trek V: The Final Frontier', year: 1989, tmdbId: 172, posterPath: 'https://image.tmdb.org/t/p/w342/uiXr41VLYsuug3CZbFrKLSNahuZ.jpg', kind: 'film' },
          { title: 'Star Trek VI: The Undiscovered Country', year: 1991, tmdbId: 174, posterPath: 'https://image.tmdb.org/t/p/w342/tvTOJD7Gz668GLy2nNdLRQvpPsv.jpg', kind: 'film' },
          { title: 'Star Trek: Generations', year: 1994, tmdbId: 193, posterPath: 'https://image.tmdb.org/t/p/w342/wqU1XiJgvgJVrFCWjZEqat3icMT.jpg', kind: 'film' },
          { title: 'Star Trek: First Contact', year: 1996, tmdbId: 199, posterPath: 'https://image.tmdb.org/t/p/w342/kYsoZC7BWVYOs2B7P1l6yck7hEG.jpg', kind: 'film' },
          { title: 'Star Trek: Insurrection', year: 1998, tmdbId: 200, posterPath: 'https://image.tmdb.org/t/p/w342/xQCMAHeg5M9HpDIqanYbWdr4brB.jpg', kind: 'film' },
          { title: 'Star Trek: Nemesis', year: 2002, tmdbId: 201, posterPath: 'https://image.tmdb.org/t/p/w342/cldAwhvBmOv9jrd3bXWuqRHoXyq.jpg', kind: 'film' },
          { title: 'Star Trek', year: 2009, tmdbId: 13475, posterPath: 'https://image.tmdb.org/t/p/w342/lV5OpzAss1z06YNagOVap1I35mH.jpg', kind: 'film', note: 'Kelvin timeline' },
          { title: 'Star Trek Into Darkness', year: 2013, tmdbId: 54138, posterPath: 'https://image.tmdb.org/t/p/w342/Aim3kVNh1MPIxPEFeJrl9e9Uf1a.jpg', kind: 'film', note: 'Kelvin timeline' },
          { title: 'Star Trek Beyond', year: 2016, tmdbId: 188927, posterPath: 'https://image.tmdb.org/t/p/w342/wI5VghYNYLktDRPUa5rrVcVA1h7.jpg', kind: 'film', note: 'Kelvin timeline' },
          { title: 'Star Trek: Section 31', year: 2025, tmdbId: 1114894, posterPath: 'https://image.tmdb.org/t/p/w342/fNu6P4jYU55Cb3CC2SndtAKvois.jpg', kind: 'film', note: 'streaming film, set in the 2320s' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Star Trek in?',
        a: [
          'In release order, as listed above, starting with The Original Series (1966). If you would rather start with a newer show, Strange New Worlds (2022) is often recommended as a way in, and it is set just before The Original Series.',
        ],
      },
      {
        q: 'What is the order of the Star Trek movies?',
        a: [
          'The Motion Picture (1979), The Wrath of Khan (1982), The Search for Spock (1984), The Voyage Home (1986), The Final Frontier (1989), The Undiscovered Country (1991), Generations (1994), First Contact (1996), Insurrection (1998), Nemesis (2002), Star Trek (2009), Into Darkness (2013), Beyond (2016) and Section 31 (2025).',
        ],
      },
      {
        q: 'Is there a chronological order for Star Trek?',
        a: [
          'Yes, by when each is set: Enterprise (2150s); Discovery Seasons 1 and 2 (2250s); Strange New Worlds (from 2259); The Original Series and its six films (2265 to 2293); Section 31 (2320s); The Next Generation, Deep Space Nine and Voyager with their four films (2360s and 2370s); Lower Decks and Prodigy (2380s); Picard (from 2399); and finally Discovery from Season 3 and Starfleet Academy, in the 32nd century. The three Kelvin films sit outside it, in their own timeline.',
        ],
      },
      {
        q: 'Is Star Trek: The Animated Series part of the order?',
        a: [
          "It aired from 1973 and is set between The Original Series and The Motion Picture, so that is where to watch it if you want it. It is not in this list because the app's track does not include it.",
        ],
      },
      {
        q: 'Are the 2009 Star Trek movies a reboot?',
        a: [
          'In a way. Star Trek (2009), Into Darkness (2013) and Beyond (2016) follow the original crew, with a new cast, in an alternate timeline, the Kelvin timeline, so they do not change the events of the other series and films.',
        ],
      },
      {
        q: 'How long does it take to watch all of Star Trek?',
        a: [
          'The 14 films run 26 hours 49 minutes in total. The 11 series take about 700 hours as of December 2026.',
        ],
      },
    ],
  },
  {
    slug: 'jurassic-park-watch-order',
    published: '2026-11-11',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/f082quUW2kAtZXFZVGEfhwacZoG.jpg',
    heroPosition: 'center 30%',
    franchise: 'Jurassic Park',
    group: 'scifi',
    title: 'Jurassic Park movies in order: all 7 films and the two animated series',
    metaDescription:
      'All 7 Jurassic Park and Jurassic World films in order, from 1993 to Rebirth (2025), plus where the animated series Camp Cretaceous and Chaos Theory fit.',
    h1: 'Jurassic Park movies in order',
    intro: [
      'Seven films from 1993 to 2025: the Jurassic Park trilogy, the Jurassic World trilogy, and Jurassic World Rebirth, set five years after Dominion. The films came out in story order, so release order is also the timeline.',
      'Two Netflix animated series fill in the gaps: Camp Cretaceous, which begins during the events of Jurassic World (2015), and its sequel Chaos Theory, set six years later and running into the events of Dominion.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out.',
        items: [
          { title: 'Jurassic Park', year: 1993, tmdbId: 329, posterPath: 'https://image.tmdb.org/t/p/w342/d9mtMGQDLANKieb9PbD3yK7xxzo.jpg', kind: 'film' },
          { title: 'The Lost World: Jurassic Park', year: 1997, tmdbId: 330, posterPath: 'https://image.tmdb.org/t/p/w342/s4RkAQWI9hgzctXgNFos8sJUnXJ.jpg', kind: 'film' },
          { title: 'Jurassic Park III', year: 2001, tmdbId: 331, posterPath: 'https://image.tmdb.org/t/p/w342/oQXj4NUfS3r3gHXtDOzcJgj1lLc.jpg', kind: 'film' },
          { title: 'Jurassic World', year: 2015, tmdbId: 135397, posterPath: 'https://image.tmdb.org/t/p/w342/rhr4y79GpxQF9IsfJItRXVaoGs4.jpg', kind: 'film' },
          { title: 'Jurassic World: Fallen Kingdom', year: 2018, tmdbId: 351286, posterPath: 'https://image.tmdb.org/t/p/w342/x2Us3jR6ToMJjbcPbLimYoxf6xr.jpg', kind: 'film' },
          {
            title: 'Jurassic World: Camp Cretaceous',
            year: 2020, tmdbId: 93741, posterPath: 'https://image.tmdb.org/t/p/w342/pwte1p4ZySI1qAVSVdSTRKjuIAa.jpg',
            kind: 'series',
            note: 'animated; begins during Jurassic World',
          },
          { title: 'Jurassic World Dominion', year: 2022, tmdbId: 507086, posterPath: 'https://image.tmdb.org/t/p/w342/jbAvCACjLf1ZG0unB2tdmx5HAf1.jpg', kind: 'film' },
          {
            title: 'Jurassic World: Chaos Theory',
            year: 2024, tmdbId: 237512, posterPath: 'https://image.tmdb.org/t/p/w342/c2Od0cY2IeayDj5osUxZSAD1QK.jpg',
            kind: 'series',
            note: 'animated; runs into Dominion',
          },
          { title: 'Jurassic World Rebirth', year: 2025, tmdbId: 1234821, posterPath: 'https://image.tmdb.org/t/p/w342/1RICxzeoNCAO5NpcRMIgg1XT6fm.jpg', kind: 'film', note: 'five years after Dominion' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The same titles on one timeline, with the two series in their place.',
        items: [
          { title: 'Jurassic Park', year: 1993, tmdbId: 329, posterPath: 'https://image.tmdb.org/t/p/w342/d9mtMGQDLANKieb9PbD3yK7xxzo.jpg', kind: 'film' },
          { title: 'The Lost World: Jurassic Park', year: 1997, tmdbId: 330, posterPath: 'https://image.tmdb.org/t/p/w342/s4RkAQWI9hgzctXgNFos8sJUnXJ.jpg', kind: 'film' },
          { title: 'Jurassic Park III', year: 2001, tmdbId: 331, posterPath: 'https://image.tmdb.org/t/p/w342/oQXj4NUfS3r3gHXtDOzcJgj1lLc.jpg', kind: 'film' },
          { title: 'Jurassic World', year: 2015, tmdbId: 135397, posterPath: 'https://image.tmdb.org/t/p/w342/rhr4y79GpxQF9IsfJItRXVaoGs4.jpg', kind: 'film' },
          {
            title: 'Jurassic World: Camp Cretaceous',
            year: 2020, tmdbId: 93741, posterPath: 'https://image.tmdb.org/t/p/w342/pwte1p4ZySI1qAVSVdSTRKjuIAa.jpg',
            kind: 'series',
            note: "starts during Jurassic World; later seasons reach Fallen Kingdom's opening",
          },
          { title: 'Jurassic World: Fallen Kingdom', year: 2018, tmdbId: 351286, posterPath: 'https://image.tmdb.org/t/p/w342/x2Us3jR6ToMJjbcPbLimYoxf6xr.jpg', kind: 'film' },
          {
            title: 'Jurassic World: Chaos Theory',
            year: 2024, tmdbId: 237512, posterPath: 'https://image.tmdb.org/t/p/w342/c2Od0cY2IeayDj5osUxZSAD1QK.jpg',
            kind: 'series',
            note: 'three years after Fallen Kingdom, into Dominion',
          },
          { title: 'Jurassic World Dominion', year: 2022, tmdbId: 507086, posterPath: 'https://image.tmdb.org/t/p/w342/jbAvCACjLf1ZG0unB2tdmx5HAf1.jpg', kind: 'film' },
          { title: 'Jurassic World Rebirth', year: 2025, tmdbId: 1234821, posterPath: 'https://image.tmdb.org/t/p/w342/1RICxzeoNCAO5NpcRMIgg1XT6fm.jpg', kind: 'film', note: 'five years after Dominion' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order are the Jurassic Park movies in?',
        a: [
          'Jurassic Park (1993), The Lost World: Jurassic Park (1997), Jurassic Park III (2001), Jurassic World (2015), Jurassic World: Fallen Kingdom (2018), Jurassic World Dominion (2022) and Jurassic World Rebirth (2025). Release order is also story order.',
        ],
      },
      {
        q: 'Is Jurassic World Rebirth a sequel to Dominion?',
        a: ['Yes. It is set five years after Dominion, in the same timeline.'],
      },
      {
        q: 'Do I need to watch Camp Cretaceous and Chaos Theory?',
        a: [
          'No, the films never depend on them. Camp Cretaceous follows a group of campers stranded on the island during Jurassic World (2015), and Chaos Theory, its sequel series, is set six years later.',
        ],
      },
      {
        q: 'Where does Camp Cretaceous fit in the timeline?',
        a: [
          'It starts during Jurassic World (2015): Season 1 runs alongside the film, Season 2 is set six months before the opening of Fallen Kingdom, and Season 3 reaches that opening. Chaos Theory then starts three years after Fallen Kingdom and runs into the events of Dominion.',
        ],
      },
      {
        q: 'How long are the Jurassic Park movies?',
        a: [
          'The seven films run 14 hours 42 minutes in total. The two animated series add about 35 hours.',
        ],
      },
    ],
  },
  {
    slug: 'indiana-jones-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/f3XrGXd34Ru7o39LUwWvk5igEV7.jpg',
    heroPosition: 'center 18%',
    franchise: 'Indiana Jones',
    group: 'action',
    title: 'Indiana Jones movies in order: release order, story order and The Young Indiana Jones Chronicles',
    metaDescription:
      'Every Indiana Jones film in order, from Raiders of the Lost Ark to Dial of Destiny, plus The Young Indiana Jones Chronicles, in release order and in story order.',
    h1: 'Indiana Jones movies in order',
    intro: [
      'Five films with Harrison Ford as the archaeologist Indiana Jones, released from 1981 to 2023: four directed by Steven Spielberg, and the fifth, Dial of Destiny, by James Mangold. The Young Indiana Jones Chronicles, a two-season TV series from 1992, follows Indy as a boy and a young man.',
      'Release order is the way most people meet him, starting with Raiders of the Lost Ark. Story order starts with the series, set from 1908 to 1920, then moves Temple of Doom, set in 1935, ahead of Raiders, set in 1936.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out, with the series at the year it first aired. The natural first watch.',
        items: [
          { title: 'Raiders of the Lost Ark', year: 1981, tmdbId: 85, posterPath: 'https://image.tmdb.org/t/p/w342/ceG9VzoRAVGwivFU403Wc3AHRys.jpg', kind: 'film' },
          { title: 'Indiana Jones and the Temple of Doom', year: 1984, tmdbId: 87, posterPath: 'https://image.tmdb.org/t/p/w342/gpdVNUaa4LhRMLfJOPj1AZdhAZ3.jpg', kind: 'film' },
          { title: 'Indiana Jones and the Last Crusade', year: 1989, tmdbId: 89, posterPath: 'https://image.tmdb.org/t/p/w342/sizg1AU8f8JDZX4QIgE4pjUMBvx.jpg', kind: 'film' },
          { title: 'The Young Indiana Jones Chronicles', year: 1992, tmdbId: 661, posterPath: 'https://image.tmdb.org/t/p/w342/a0LIkSfhqSNtWKOH4aTRGuEJB7C.jpg', kind: 'series', note: 'two seasons: Indy as a boy and a young man' },
          { title: 'Indiana Jones and the Kingdom of the Crystal Skull', year: 2008, tmdbId: 217, posterPath: 'https://image.tmdb.org/t/p/w342/56As6XEM1flWvprX4LgkPl8ii4K.jpg', kind: 'film' },
          { title: 'Indiana Jones and the Dial of Destiny', year: 2023, tmdbId: 335977, posterPath: 'https://image.tmdb.org/t/p/w342/Af4bXE63pVsb2FtbW8uYIyPBadD.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'Indy\'s own timeline, by the year each story is set.',
        items: [
          { title: 'The Young Indiana Jones Chronicles', year: 1992, tmdbId: 661, posterPath: 'https://image.tmdb.org/t/p/w342/a0LIkSfhqSNtWKOH4aTRGuEJB7C.jpg', kind: 'series', note: 'set from 1908 to 1920' },
          { title: 'Indiana Jones and the Temple of Doom', year: 1984, tmdbId: 87, posterPath: 'https://image.tmdb.org/t/p/w342/gpdVNUaa4LhRMLfJOPj1AZdhAZ3.jpg', kind: 'film', note: 'set in 1935' },
          { title: 'Raiders of the Lost Ark', year: 1981, tmdbId: 85, posterPath: 'https://image.tmdb.org/t/p/w342/ceG9VzoRAVGwivFU403Wc3AHRys.jpg', kind: 'film', note: 'set in 1936' },
          { title: 'Indiana Jones and the Last Crusade', year: 1989, tmdbId: 89, posterPath: 'https://image.tmdb.org/t/p/w342/sizg1AU8f8JDZX4QIgE4pjUMBvx.jpg', kind: 'film', note: 'set in 1938, opens in 1912' },
          { title: 'Indiana Jones and the Kingdom of the Crystal Skull', year: 2008, tmdbId: 217, posterPath: 'https://image.tmdb.org/t/p/w342/56As6XEM1flWvprX4LgkPl8ii4K.jpg', kind: 'film', note: 'set in 1957' },
          { title: 'Indiana Jones and the Dial of Destiny', year: 2023, tmdbId: 335977, posterPath: 'https://image.tmdb.org/t/p/w342/Af4bXE63pVsb2FtbW8uYIyPBadD.jpg', kind: 'film', note: 'set in 1969, opens in 1944' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Indiana Jones movies?',
        a: [
          'In release order: Raiders of the Lost Ark (1981), Indiana Jones and the Temple of Doom (1984), Indiana Jones and the Last Crusade (1989), Indiana Jones and the Kingdom of the Crystal Skull (2008) and Indiana Jones and the Dial of Destiny (2023). In story order, Temple of Doom comes first, because it is set in 1935, a year before Raiders.',
        ],
      },
      {
        q: 'Is Temple of Doom a prequel?',
        a: [
          'Yes. It came out three years after Raiders of the Lost Ark but is set in 1935, a year earlier, and Marion Ravenwood from Raiders is not in it. You can still watch it second: nothing in it depends on Raiders.',
        ],
      },
      {
        q: 'Do I need to watch The Young Indiana Jones Chronicles?',
        a: [
          'No. None of the films depend on it. It is a two-season series from 1992 and 1993 about Indy as a boy and a young man, meeting figures from history between 1908 and 1920, and it suits viewers who want more of the character rather than more adventure.',
        ],
      },
      {
        q: 'Will there be an Indiana Jones 6?',
        a: [
          'No sixth film has been announced. Indiana Jones and the Dial of Destiny (2023) is the most recent, and this page will add a new film when one is confirmed.',
        ],
      },
      {
        q: 'How long are the Indiana Jones movies?',
        a: [
          'The five films run 10 hours 37 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'pirates-of-the-caribbean-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/uRNgkJSkNBFbbn9fPsEjDIy8Sh3.jpg',
    heroPosition: 'center 22%',
    franchise: 'Pirates of the Caribbean',
    group: 'action',
    title: 'Pirates of the Caribbean movies in order: all five films, from The Curse of the Black Pearl',
    metaDescription:
      'All five Pirates of the Caribbean films in order, from The Curse of the Black Pearl (2003) to Dead Men Tell No Tales (2017), with where the story breaks and picks up again.',
    h1: 'Pirates of the Caribbean movies in order',
    intro: [
      'Five Disney films starring Johnny Depp as Captain Jack Sparrow, released from 2003 to 2017 and inspired by the Disneyland ride. Release order and story order are the same, so there is one order to follow.',
      'The first three tell one story with Orlando Bloom as Will Turner and Keira Knightley as Elizabeth Swann; Dead Man\'s Chest and At World\'s End were filmed back to back as one continuous story. On Stranger Tides starts a new adventure without them, and Dead Men Tell No Tales brings them back through their son.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'Release order is also story order. Stay for the scene after At World\'s End\'s credits: the fifth film picks up from it.',
        items: [
          { title: 'Pirates of the Caribbean: The Curse of the Black Pearl', year: 2003, tmdbId: 22, posterPath: 'https://image.tmdb.org/t/p/w342/poHwCZeWzJCShH7tOjg8RIoyjcw.jpg', kind: 'film' },
          { title: 'Pirates of the Caribbean: Dead Man\'s Chest', year: 2006, tmdbId: 58, posterPath: 'https://image.tmdb.org/t/p/w342/uXEqmloGyP7UXAiphJUu2v2pcuE.jpg', kind: 'film' },
          { title: 'Pirates of the Caribbean: At World\'s End', year: 2007, tmdbId: 285, posterPath: 'https://image.tmdb.org/t/p/w342/jGWpG4YhpQwVmjyHEGkxEkeRf0S.jpg', kind: 'film' },
          { title: 'Pirates of the Caribbean: On Stranger Tides', year: 2011, tmdbId: 1865, posterPath: 'https://image.tmdb.org/t/p/w342/keGfSvCmYj7CvdRx36OdVrAEibE.jpg', kind: 'film', note: 'a new adventure, without Will and Elizabeth' },
          { title: 'Pirates of the Caribbean: Dead Men Tell No Tales', year: 2017, tmdbId: 166426, posterPath: 'https://image.tmdb.org/t/p/w342/6lAPOAFYFWIO3SQRemEY2wInQMC.jpg', kind: 'film', note: 'Will and Elizabeth\'s son joins Jack' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Pirates of the Caribbean movies?',
        a: [
          'The Curse of the Black Pearl (2003), Dead Man\'s Chest (2006), At World\'s End (2007), On Stranger Tides (2011) and Dead Men Tell No Tales (2017). Release order and story order are the same.',
        ],
      },
      {
        q: 'Do I need to watch On Stranger Tides?',
        a: [
          'Not for the main story. It is a standalone adventure, with Jack Sparrow, Blackbeard and Barbossa racing to the Fountain of Youth, and Will and Elizabeth are not in it. Barbossa\'s story in Dead Men Tell No Tales does follow on from it.',
        ],
      },
      {
        q: 'Is Pirates of the Caribbean based on a ride?',
        a: [
          'Yes. The films are inspired by the Pirates of the Caribbean ride, which opened at Disneyland in 1967.',
        ],
      },
      {
        q: 'Will there be a Pirates of the Caribbean 6?',
        a: [
          'A sixth film is in development at Disney, but it has no title or release date yet. This page will add it when one is confirmed.',
        ],
      },
      {
        q: 'How long are the Pirates of the Caribbean movies?',
        a: [
          'The five films run 12 hours 8 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'bourne-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/993GuvsSHR1vgE7ihX4m5stL7cO.jpg',
    heroPosition: 'center 15%',
    franchise: 'Bourne',
    group: 'action',
    title: 'Bourne movies in order: the five films and the Treadstone series',
    metaDescription:
      'Every Bourne film in order, from The Bourne Identity (2002) to Jason Bourne (2016), with The Bourne Legacy and the Treadstone series placed, plus the four Matt Damon films on their own.',
    h1: 'Bourne movies in order',
    intro: [
      'Four films with Matt Damon as Jason Bourne, an agent who wakes up with no memory of who he is, released from 2002 to 2016 and loosely based on Robert Ludlum\'s novels. The Bourne Legacy (2012) follows a different agent, Jeremy Renner\'s Aaron Cross, and Treadstone is a 2019 TV series about the program behind them both.',
      'Release order works as story order too, with one wrinkle: The Bourne Legacy happens at the same time as The Bourne Ultimatum.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out, which is also the story order. The natural first watch.',
        items: [
          { title: 'The Bourne Identity', year: 2002, tmdbId: 2501, posterPath: 'https://image.tmdb.org/t/p/w342/aP8swke3gmowbkfZ6lmNidu0y9p.jpg', kind: 'film' },
          { title: 'The Bourne Supremacy', year: 2004, tmdbId: 2502, posterPath: 'https://image.tmdb.org/t/p/w342/jupG9sFT64YwM8PSkwkUD2wHcYD.jpg', kind: 'film' },
          { title: 'The Bourne Ultimatum', year: 2007, tmdbId: 2503, posterPath: 'https://image.tmdb.org/t/p/w342/15rMz5MRXFp7CP4VxhjYw4y0FUn.jpg', kind: 'film' },
          { title: 'The Bourne Legacy', year: 2012, tmdbId: 49040, posterPath: 'https://image.tmdb.org/t/p/w342/1aExL5DTGHj25ZfIC3dDwS84RWi.jpg', kind: 'film', note: 'Aaron Cross; runs alongside Ultimatum' },
          { title: 'Jason Bourne', year: 2016, tmdbId: 324668, posterPath: 'https://image.tmdb.org/t/p/w342/xA7N41glw17MBQtcWSm2eBlBRuG.jpg', kind: 'film' },
          { title: 'Treadstone', year: 2019, tmdbId: 83949, posterPath: 'https://image.tmdb.org/t/p/w342/tzoxJjPSgsPCepWgpl4LWjCKise.jpg', kind: 'series', note: 'one-season series about the program' },
        ],
      },
      {
        heading: 'Just Jason Bourne',
        blurb: 'The four Matt Damon films, the shortest route through his story.',
        items: [
          { title: 'The Bourne Identity', year: 2002, tmdbId: 2501, posterPath: 'https://image.tmdb.org/t/p/w342/aP8swke3gmowbkfZ6lmNidu0y9p.jpg', kind: 'film' },
          { title: 'The Bourne Supremacy', year: 2004, tmdbId: 2502, posterPath: 'https://image.tmdb.org/t/p/w342/jupG9sFT64YwM8PSkwkUD2wHcYD.jpg', kind: 'film' },
          { title: 'The Bourne Ultimatum', year: 2007, tmdbId: 2503, posterPath: 'https://image.tmdb.org/t/p/w342/15rMz5MRXFp7CP4VxhjYw4y0FUn.jpg', kind: 'film' },
          { title: 'Jason Bourne', year: 2016, tmdbId: 324668, posterPath: 'https://image.tmdb.org/t/p/w342/xA7N41glw17MBQtcWSm2eBlBRuG.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Bourne movies?',
        a: [
          'The Bourne Identity (2002), The Bourne Supremacy (2004), The Bourne Ultimatum (2007), The Bourne Legacy (2012) and Jason Bourne (2016). The Bourne Legacy takes place at the same time as The Bourne Ultimatum, and the series Treadstone (2019) sits beside them.',
        ],
      },
      {
        q: 'Do I need to watch The Bourne Legacy?',
        a: [
          'No. It follows a different agent, Aaron Cross, played by Jeremy Renner, while the events of The Bourne Ultimatum unfold, and Jason Bourne (2016) does not depend on it. Watch it if you want more of the world around the program.',
        ],
      },
      {
        q: 'Is Treadstone connected to the Bourne movies?',
        a: [
          'Yes. It is a 2019 series about Treadstone, the secret program that made Jason Bourne, following other agents in stories set in 1973 and in the present day. It ran for one season, and none of the films depend on it.',
        ],
      },
      {
        q: 'Will there be another Bourne movie?',
        a: [
          'A new Bourne film has been in development at Universal since 2023, with Edward Berger reported as director, but it has no release date. This page will add it when it is confirmed.',
        ],
      },
      {
        q: 'How long are the Bourne movies?',
        a: [
          'The five films run 10 hours in total. The ten episodes of Treadstone add about 7 hours.',
        ],
      },
    ],
  },
  {
    slug: 'rocky-and-creed-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/7CMEq379F9gQYOYxQOz4SWax5WW.jpg',
    heroPosition: 'center 6%',
    franchise: 'Rocky and Creed',
    group: 'action',
    title: 'Rocky and Creed movies in order: all nine films, from Rocky to Creed III',
    metaDescription:
      'All nine Rocky and Creed films in order, from Rocky (1976) to Creed III (2023), with which earlier films to watch before Creed and Creed II.',
    h1: 'Rocky and Creed movies in order',
    intro: [
      'Six Rocky films starring Sylvester Stallone as the Philadelphia boxer Rocky Balboa, from 1976 to 2006, and three Creed films starring Michael B. Jordan as Adonis Creed, the son of Rocky\'s rival and friend Apollo Creed, from 2015 to 2023. The first Rocky won the Oscar for Best Picture.',
      'Release order is also story order. Rocky trains Adonis in Creed and Creed II, and Creed III, directed by Jordan, is the first film in the series without Rocky.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'Release order is story order: six films follow Rocky, then three follow Adonis, with Rocky in his corner for the first two.',
        items: [
          { title: 'Rocky', year: 1976, tmdbId: 1366, posterPath: 'https://image.tmdb.org/t/p/w342/raayaQ9WTUGolsYHPWc2bGonu58.jpg', kind: 'film' },
          { title: 'Rocky II', year: 1979, tmdbId: 1367, posterPath: 'https://image.tmdb.org/t/p/w342/nMaiiu0CzT77U4JZkUYV7KqdAjK.jpg', kind: 'film' },
          { title: 'Rocky III', year: 1982, tmdbId: 1371, posterPath: 'https://image.tmdb.org/t/p/w342/uqw16i2kmwVqkJHzjzbDU4xZ0Pl.jpg', kind: 'film' },
          { title: 'Rocky IV', year: 1985, tmdbId: 1374, posterPath: 'https://image.tmdb.org/t/p/w342/2MHUit4H6OK5adcOjnCN6suCKOl.jpg', kind: 'film', note: 'sets up Creed II' },
          { title: 'Rocky V', year: 1990, tmdbId: 1375, posterPath: 'https://image.tmdb.org/t/p/w342/qCARerjCFZOEeLiVdomhwRYlDSn.jpg', kind: 'film' },
          { title: 'Rocky Balboa', year: 2006, tmdbId: 1246, posterPath: 'https://image.tmdb.org/t/p/w342/byBlJvZwCqgtIwrZNv0pyE974jC.jpg', kind: 'film' },
          { title: 'Creed', year: 2015, tmdbId: 312221, posterPath: 'https://image.tmdb.org/t/p/w342/1BfTsk5VWuw8FCocAhCyqnRbEzq.jpg', kind: 'film', note: 'Adonis Creed\'s story begins' },
          { title: 'Creed II', year: 2018, tmdbId: 480530, posterPath: 'https://image.tmdb.org/t/p/w342/v3QyboWRoA4O9RbcsqH8tJMe8EB.jpg', kind: 'film' },
          { title: 'Creed III', year: 2023, tmdbId: 677179, posterPath: 'https://image.tmdb.org/t/p/w342/cvsXj3I9Q2iyyIo95AecSd1tad7.jpg', kind: 'film', note: 'the first film without Rocky' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Rocky and Creed movies?',
        a: [
          'Rocky (1976), Rocky II (1979), Rocky III (1982), Rocky IV (1985), Rocky V (1990), Rocky Balboa (2006), Creed (2015), Creed II (2018) and Creed III (2023). Release order and story order are the same.',
        ],
      },
      {
        q: 'Do I need to watch Rocky before Creed?',
        a: [
          'No, Creed stands on its own. Rocky (1976) and Rocky IV (1985) make it richer: the first introduces Apollo Creed, Adonis\'s father, and the fourth shows Apollo\'s fight with Ivan Drago, which Creed II builds on.',
        ],
      },
      {
        q: 'Is Rocky in Creed III?',
        a: [
          'No. Sylvester Stallone does not appear in Creed III (2023), the first film in the series without Rocky Balboa. Michael B. Jordan directed it as well as starring.',
        ],
      },
      {
        q: 'Will there be a Creed IV?',
        a: [
          'A fourth Creed film was announced in 2023, with Michael B. Jordan set to direct again, but it has no release date. This page will add it when it is confirmed.',
        ],
      },
      {
        q: 'How long are the Rocky and Creed movies?',
        a: [
          'The nine films run 16 hours 53 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'terminator-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/xKb6mtdfI5Qsggc44Hr9CCUDvaj.jpg',
    heroPosition: 'center 12%',
    franchise: 'Terminator',
    group: 'scifi',
    title: 'Terminator movies in order: release order and the three timelines',
    metaDescription:
      'Every Terminator film and series in order, from The Terminator (1984) to Terminator Zero (2024), plus the three timelines that split after Terminator 2.',
    h1: 'Terminator movies in order',
    intro: [
      'Six Terminator films, from James Cameron\'s The Terminator (1984) to Terminator: Dark Fate (2019), plus two series: Terminator: The Sarah Connor Chronicles (2008) and the Netflix anime Terminator Zero (2024).',
      'Every story after Terminator 2: Judgment Day picks a different future. Terminator 3 and Salvation continue one way, The Sarah Connor Chronicles another and Dark Fate a third, while Genisys rewrites the first film and Terminator Zero tells its own story in Japan. Release order is the easy first watch; the timelines below are for choosing a path.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out, with the series at the year they first aired.',
        items: [
          { title: 'The Terminator', year: 1984, tmdbId: 218, posterPath: 'https://image.tmdb.org/t/p/w342/qvktm0BHcnmDpul4Hz01GIazWPr.jpg', kind: 'film' },
          { title: 'Terminator 2: Judgment Day', year: 1991, tmdbId: 280, posterPath: 'https://image.tmdb.org/t/p/w342/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg', kind: 'film' },
          { title: 'Terminator 3: Rise of the Machines', year: 2003, tmdbId: 296, posterPath: 'https://image.tmdb.org/t/p/w342/vvevzdYIrk2636maNW4qeWmlPFG.jpg', kind: 'film' },
          { title: 'Terminator: The Sarah Connor Chronicles', year: 2008, tmdbId: 433, posterPath: 'https://image.tmdb.org/t/p/w342/vkMRWrVrNeX42ruRV5Q15mlBACG.jpg', kind: 'series', note: 'two seasons; follows Terminator 2' },
          { title: 'Terminator Salvation', year: 2009, tmdbId: 534, posterPath: 'https://image.tmdb.org/t/p/w342/gw6JhlekZgtKUFlDTezq3j5JEPK.jpg', kind: 'film', note: 'set in 2018, during the war' },
          { title: 'Terminator Genisys', year: 2015, tmdbId: 87101, posterPath: 'https://image.tmdb.org/t/p/w342/oZRVDpNtmHk8M1VYy1aeOWUXgbC.jpg', kind: 'film', note: 'alternate timeline; revisits 1984' },
          { title: 'Terminator: Dark Fate', year: 2019, tmdbId: 290859, posterPath: 'https://image.tmdb.org/t/p/w342/vqzNJRH4YyquRiWxCCOH0aXggHI.jpg', kind: 'film', note: 'direct sequel to Terminator 2' },
          { title: 'Terminator Zero', year: 2024, tmdbId: 239287, posterPath: 'https://image.tmdb.org/t/p/w342/v4sbn6IsJGAIZNHjdB4CprvS7zo.jpg', kind: 'series', note: 'anime series set in Japan in 1997' },
        ],
      },
      {
        heading: 'James Cameron\'s timeline',
        blurb: 'The two Cameron films and the sequel he produced, which sets aside everything made in between.',
        items: [
          { title: 'The Terminator', year: 1984, tmdbId: 218, posterPath: 'https://image.tmdb.org/t/p/w342/qvktm0BHcnmDpul4Hz01GIazWPr.jpg', kind: 'film' },
          { title: 'Terminator 2: Judgment Day', year: 1991, tmdbId: 280, posterPath: 'https://image.tmdb.org/t/p/w342/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg', kind: 'film' },
          { title: 'Terminator: Dark Fate', year: 2019, tmdbId: 290859, posterPath: 'https://image.tmdb.org/t/p/w342/vqzNJRH4YyquRiWxCCOH0aXggHI.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The Terminator 3 timeline',
        blurb: 'The path where Judgment Day still comes, through to the war itself.',
        items: [
          { title: 'The Terminator', year: 1984, tmdbId: 218, posterPath: 'https://image.tmdb.org/t/p/w342/qvktm0BHcnmDpul4Hz01GIazWPr.jpg', kind: 'film' },
          { title: 'Terminator 2: Judgment Day', year: 1991, tmdbId: 280, posterPath: 'https://image.tmdb.org/t/p/w342/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg', kind: 'film' },
          { title: 'Terminator 3: Rise of the Machines', year: 2003, tmdbId: 296, posterPath: 'https://image.tmdb.org/t/p/w342/vvevzdYIrk2636maNW4qeWmlPFG.jpg', kind: 'film' },
          { title: 'Terminator Salvation', year: 2009, tmdbId: 534, posterPath: 'https://image.tmdb.org/t/p/w342/gw6JhlekZgtKUFlDTezq3j5JEPK.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The TV timeline',
        blurb: 'Sarah and John Connor on the run after Terminator 2, in a series that sets Terminator 3 aside.',
        items: [
          { title: 'The Terminator', year: 1984, tmdbId: 218, posterPath: 'https://image.tmdb.org/t/p/w342/qvktm0BHcnmDpul4Hz01GIazWPr.jpg', kind: 'film' },
          { title: 'Terminator 2: Judgment Day', year: 1991, tmdbId: 280, posterPath: 'https://image.tmdb.org/t/p/w342/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg', kind: 'film' },
          { title: 'Terminator: The Sarah Connor Chronicles', year: 2008, tmdbId: 433, posterPath: 'https://image.tmdb.org/t/p/w342/vkMRWrVrNeX42ruRV5Q15mlBACG.jpg', kind: 'series' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Terminator movies?',
        a: [
          'The Terminator (1984), Terminator 2: Judgment Day (1991), Terminator 3: Rise of the Machines (2003), Terminator Salvation (2009), Terminator Genisys (2015) and Terminator: Dark Fate (2019), with the series Terminator: The Sarah Connor Chronicles (2008) and Terminator Zero (2024).',
        ],
      },
      {
        q: 'Which Terminator movies should I watch?',
        a: [
          'The Terminator and Terminator 2: Judgment Day are the two everyone agrees on. After that, pick a timeline: Terminator: Dark Fate is the direct sequel James Cameron produced, while Terminator 3 and Terminator Salvation follow a different future.',
        ],
      },
      {
        q: 'Is Terminator Zero connected to the movies?',
        a: [
          'Only loosely. It is an eight-episode Netflix anime from 2024, set in Japan in 1997, with a soldier sent back from a future war and a new Terminator, and it does not follow on from any film.',
        ],
      },
      {
        q: 'Will there be a new Terminator movie?',
        a: [
          'James Cameron has said he is writing a new Terminator film, but it has no release date. This page will add it when it is confirmed.',
        ],
      },
      {
        q: 'How long are the Terminator movies?',
        a: [
          'The six films run 12 hours 3 minutes in total. The Sarah Connor Chronicles adds about 23 hours and Terminator Zero about 4 hours.',
        ],
      },
    ],
  },
  {
    slug: 'back-to-the-future-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/qskzmLTbarKnXDbo2HRj4NJ3vcW.jpg',
    heroPosition: 'center 25%',
    franchise: 'Back to the Future',
    group: 'scifi',
    title: 'Back to the Future movies in order: the trilogy, and where each film travels',
    metaDescription:
      'The three Back to the Future films in order, from 1985 to 1990, with the years Marty and Doc travel to in each one.',
    h1: 'Back to the Future movies in order',
    intro: [
      'Three films directed by Robert Zemeckis and written with Bob Gale, released from 1985 to 1990, with Michael J. Fox as Marty McFly and Christopher Lloyd as Doc Brown.',
      'Release order is the only order: each film picks up where the last one ends. Part II, which jumps to 2015, and Part III, set in 1885, were filmed back to back.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'Release order is story order, and each film starts the moment the one before it stops.',
        items: [
          { title: 'Back to the Future', year: 1985, tmdbId: 105, posterPath: 'https://image.tmdb.org/t/p/w342/vN5B5WgYscRGcQpVhHl6p9DDTP0.jpg', kind: 'film', note: 'from 1985 back to 1955' },
          { title: 'Back to the Future Part II', year: 1989, tmdbId: 165, posterPath: 'https://image.tmdb.org/t/p/w342/hQq8xZe5uLjFzSBt4LanNP7SQjl.jpg', kind: 'film', note: 'to 2015, then back to 1955' },
          { title: 'Back to the Future Part III', year: 1990, tmdbId: 196, posterPath: 'https://image.tmdb.org/t/p/w342/crzoVQnMzIrRfHtQw0tLBirNfVg.jpg', kind: 'film', note: 'to 1885' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Back to the Future movies?',
        a: [
          'Back to the Future (1985), Back to the Future Part II (1989) and Back to the Future Part III (1990). Each film continues straight from the end of the one before.',
        ],
      },
      {
        q: 'Are Back to the Future Part II and Part III one story?',
        a: [
          'In effect, yes. They were filmed back to back and released six months apart, in November 1989 and May 1990, and Part II ends on a cliffhanger that Part III picks up.',
        ],
      },
      {
        q: 'What date does Marty travel to in Back to the Future Part II?',
        a: [
          'October 21, 2015. Doc takes Marty and Jennifer thirty years into the future to deal with their children, and the trip changes 1985 in ways that send them back to 1955.',
        ],
      },
      {
        q: 'Will there be a Back to the Future 4?',
        a: [
          'No fourth film has been made or announced, and the films\' creators, Robert Zemeckis and Bob Gale, have long said they do not want one.',
        ],
      },
      {
        q: 'How long are the Back to the Future movies?',
        a: [
          'The three films run 5 hours 43 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'matrix-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/ncEsesgOJDNrTUED89hYbA117wo.jpg',
    heroPosition: 'center 5%',
    franchise: 'The Matrix',
    group: 'scifi',
    title: 'The Matrix movies in order: all four films, from The Matrix to Resurrections',
    metaDescription:
      'The four Matrix films in order, from The Matrix (1999) to The Matrix Resurrections (2021), with where The Animatrix fits and what is known about a fifth film.',
    h1: 'The Matrix movies in order',
    intro: [
      'Four films starring Keanu Reeves as Neo, from The Matrix (1999) to The Matrix Resurrections (2021). Lana and Lilly Wachowski wrote and directed the first three; Lana Wachowski directed Resurrections on her own.',
      'Release order is story order. Reloaded and Revolutions came out six months apart in 2003 and tell one story, and Resurrections returns to Neo and Trinity years later.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'Release order is story order. Watch Reloaded and Revolutions together: they are two halves of one story.',
        items: [
          { title: 'The Matrix', year: 1999, tmdbId: 603, posterPath: 'https://image.tmdb.org/t/p/w342/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg', kind: 'film' },
          { title: 'The Matrix Reloaded', year: 2003, tmdbId: 604, posterPath: 'https://image.tmdb.org/t/p/w342/8xEVAe84zlL9rkfYT6dZXero4KK.jpg', kind: 'film', note: 'first half of one story with Revolutions' },
          { title: 'The Matrix Revolutions', year: 2003, tmdbId: 605, posterPath: 'https://image.tmdb.org/t/p/w342/qEWiBXJGXK28jGBAm8oFKKTB0WD.jpg', kind: 'film', note: 'ends the original trilogy' },
          { title: 'The Matrix Resurrections', year: 2021, tmdbId: 624860, posterPath: 'https://image.tmdb.org/t/p/w342/8c4a8kE7PizaGQQnditMmI1xbRp.jpg', kind: 'film', note: 'returns to Neo and Trinity years later' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Matrix movies?',
        a: [
          'The Matrix (1999), The Matrix Reloaded (2003), The Matrix Revolutions (2003) and The Matrix Resurrections (2021). Release order and story order are the same.',
        ],
      },
      {
        q: 'Do I need to watch The Animatrix?',
        a: [
          'No, but it fills in the world. It is a 2003 collection of nine animated short films: one of them, Final Flight of the Osiris, leads straight into The Matrix Reloaded, and the two parts of The Second Renaissance tell how the war with the machines began.',
        ],
      },
      {
        q: 'Is The Matrix Resurrections a sequel or a reboot?',
        a: [
          'A sequel. It continues the story of Neo and Trinity after The Matrix Revolutions, with Keanu Reeves and Carrie-Anne Moss returning.',
        ],
      },
      {
        q: 'Will there be a Matrix 5?',
        a: [
          'A fifth film was announced in 2024, with Drew Goddard writing and directing, but it has no release date. This page will add it when it is confirmed.',
        ],
      },
      {
        q: 'How long are the Matrix movies?',
        a: [
          'The four films run 9 hours 11 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'mad-max-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/gqrnQA6Xppdl8vIb2eJc58VC1tW.jpg',
    heroPosition: 'center 22%',
    franchise: 'Mad Max',
    group: 'scifi',
    title: 'Mad Max movies in order: release order and story order, from Mad Max to Furiosa',
    metaDescription:
      'The five Mad Max films in order, from Mad Max (1979) to Furiosa: A Mad Max Saga (2024), in release order and in story order, with Furiosa placed before Fury Road.',
    h1: 'Mad Max movies in order',
    intro: [
      'Five films by George Miller, from Mad Max (1979) to Furiosa: A Mad Max Saga (2024). Mel Gibson plays Max in the first three and Tom Hardy in Fury Road; Furiosa follows Anya Taylor-Joy as the young Furiosa, the character Charlize Theron plays in Fury Road.',
      'Miller treats the films as loosely connected legends rather than one strict timeline. Release order is the natural first watch; story order moves Furiosa, which covers the years before Fury Road, just ahead of it.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films came out. The natural first watch.',
        items: [
          { title: 'Mad Max', year: 1979, tmdbId: 9659, posterPath: 'https://image.tmdb.org/t/p/w342/5LrI4GiCSrChgkdskVZiwv643Kg.jpg', kind: 'film' },
          { title: 'Mad Max 2', year: 1981, tmdbId: 8810, posterPath: 'https://image.tmdb.org/t/p/w342/l1KVEhkGDpWRzQ0VqIhZqDDuOim.jpg', kind: 'film', note: 'known as The Road Warrior in the US' },
          { title: 'Mad Max Beyond Thunderdome', year: 1985, tmdbId: 9355, posterPath: 'https://image.tmdb.org/t/p/w342/jJlxcEVVUHnrUeEkQ0077VeHQpb.jpg', kind: 'film' },
          { title: 'Mad Max: Fury Road', year: 2015, tmdbId: 76341, posterPath: 'https://image.tmdb.org/t/p/w342/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg', kind: 'film', note: 'Tom Hardy takes over as Max' },
          { title: 'Furiosa: A Mad Max Saga', year: 2024, tmdbId: 786892, posterPath: 'https://image.tmdb.org/t/p/w342/iADOJ8Zymht2JPMoy3R7xceZprc.jpg', kind: 'film', note: 'prequel to Fury Road' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'The same five films with Furiosa moved ahead of the film it leads into.',
        items: [
          { title: 'Mad Max', year: 1979, tmdbId: 9659, posterPath: 'https://image.tmdb.org/t/p/w342/5LrI4GiCSrChgkdskVZiwv643Kg.jpg', kind: 'film' },
          { title: 'Mad Max 2', year: 1981, tmdbId: 8810, posterPath: 'https://image.tmdb.org/t/p/w342/l1KVEhkGDpWRzQ0VqIhZqDDuOim.jpg', kind: 'film' },
          { title: 'Mad Max Beyond Thunderdome', year: 1985, tmdbId: 9355, posterPath: 'https://image.tmdb.org/t/p/w342/jJlxcEVVUHnrUeEkQ0077VeHQpb.jpg', kind: 'film' },
          { title: 'Furiosa: A Mad Max Saga', year: 2024, tmdbId: 786892, posterPath: 'https://image.tmdb.org/t/p/w342/iADOJ8Zymht2JPMoy3R7xceZprc.jpg', kind: 'film', note: 'the years before Fury Road' },
          { title: 'Mad Max: Fury Road', year: 2015, tmdbId: 76341, posterPath: 'https://image.tmdb.org/t/p/w342/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Mad Max movies?',
        a: [
          'In release order: Mad Max (1979), Mad Max 2 (1981), Mad Max Beyond Thunderdome (1985), Mad Max: Fury Road (2015) and Furiosa: A Mad Max Saga (2024). In story order, Furiosa comes just before Fury Road.',
        ],
      },
      {
        q: 'Is Mad Max 2 the same film as The Road Warrior?',
        a: [
          'Yes. Mad Max 2 was released in the United States as The Road Warrior, because the first film was little known there at the time. It is the same film.',
        ],
      },
      {
        q: 'Do I need to watch the old Mad Max films before Fury Road?',
        a: [
          'No. Fury Road stands on its own, with Tom Hardy as Max, and Furiosa is its direct prequel. The Mel Gibson films show where the character began.',
        ],
      },
      {
        q: 'Will there be another Mad Max movie?',
        a: [
          'George Miller has developed another film, Mad Max: The Wasteland, but it has no release date. This page will add it when it is confirmed.',
        ],
      },
      {
        q: 'How long are the Mad Max movies?',
        a: [
          'The five films run 9 hours 24 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'dceu-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/mX3WOJPBzzl4kj4xU5lL7qfD6C3.jpg',
    heroPosition: 'center 15%',
    franchise: 'DCEU',
    group: 'superhero',
    title: 'DCEU movies in order: every DC Extended Universe film, by release and by story',
    metaDescription:
      'Every DC Extended Universe film in order, from Man of Steel (2013) to Aquaman and the Lost Kingdom (2023), with Peacemaker, Zack Snyder\'s Justice League and where The Batman fits.',
    h1: 'DCEU movies in order',
    intro: [
      'Fifteen films from Man of Steel (2013) to Aquaman and the Lost Kingdom (2023), plus Zack Snyder\'s Justice League (2021) and the series Peacemaker (2022). This shared universe began with Henry Cavill\'s Superman and ended in 2023, when DC Studios started a new DC Universe under James Gunn and Peter Safran.',
      'The Batman (2022) is in the app\'s DC track but is not part of this universe: Matt Reeves made it as a separate story, with Robert Pattinson. Story order moves the two Wonder Woman films, set in 1918 and 1984, to the front.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out, The Batman included, marked as the separate story it is.',
        items: [
          { title: 'Man of Steel', year: 2013, tmdbId: 49521, posterPath: 'https://image.tmdb.org/t/p/w342/8GFtkImmK0K1VaUChR0n9O61CFU.jpg', kind: 'film' },
          { title: 'Batman v Superman: Dawn of Justice', year: 2016, tmdbId: 209112, posterPath: 'https://image.tmdb.org/t/p/w342/5UsK3grJvtQrtzEgqNlDljJW96w.jpg', kind: 'film' },
          { title: 'Suicide Squad', year: 2016, tmdbId: 297761, posterPath: 'https://image.tmdb.org/t/p/w342/sk3FZgh3sRrmr8vyhaitNobMcfh.jpg', kind: 'film' },
          { title: 'Wonder Woman', year: 2017, tmdbId: 297762, posterPath: 'https://image.tmdb.org/t/p/w342/lTAmu88GzRysbbA85ib2KB1jLGg.jpg', kind: 'film' },
          { title: 'Justice League', year: 2017, tmdbId: 141052, posterPath: 'https://image.tmdb.org/t/p/w342/eifGNCSDuxJeS1loAXil5bIGgvC.jpg', kind: 'film', note: 'the 2017 cinema version' },
          { title: 'Aquaman', year: 2018, tmdbId: 297802, posterPath: 'https://image.tmdb.org/t/p/w342/ufl63EFcc5XpByEV2Ecdw6WJZAI.jpg', kind: 'film' },
          { title: 'Shazam!', year: 2019, tmdbId: 287947, posterPath: 'https://image.tmdb.org/t/p/w342/xnopI5Xtky18MPhK40cZAGAOVeV.jpg', kind: 'film' },
          { title: 'Birds of Prey (and the Fantabulous Emancipation of One Harley Quinn)', year: 2020, tmdbId: 495764, posterPath: 'https://image.tmdb.org/t/p/w342/h4VB6m0RwcicVEZvzftYZyKXs6K.jpg', kind: 'film' },
          { title: 'Wonder Woman 1984', year: 2020, tmdbId: 464052, posterPath: 'https://image.tmdb.org/t/p/w342/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg', kind: 'film' },
          { title: 'Zack Snyder\'s Justice League', year: 2021, tmdbId: 791373, posterPath: 'https://image.tmdb.org/t/p/w342/tnAuB8q5vv7Ax9UAEje5Xi4BXik.jpg', kind: 'film', note: 'the director\'s four-hour version' },
          { title: 'The Suicide Squad', year: 2021, tmdbId: 436969, posterPath: 'https://image.tmdb.org/t/p/w342/q61qEyssk2ku3okWICKArlAdhBn.jpg', kind: 'film' },
          { title: 'Peacemaker', year: 2022, tmdbId: 110492, posterPath: 'https://image.tmdb.org/t/p/w342/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg', kind: 'series', note: 'series; follows The Suicide Squad' },
          { title: 'The Batman', year: 2022, tmdbId: 414906, posterPath: 'https://image.tmdb.org/t/p/w342/74xTEgt7R36Fpooo50r9T25onhq.jpg', kind: 'film', note: 'separate story, not part of the DCEU' },
          { title: 'Black Adam', year: 2022, tmdbId: 436270, posterPath: 'https://image.tmdb.org/t/p/w342/rCtreCr4xiYEWDQTebybolIh6Xe.jpg', kind: 'film' },
          { title: 'Shazam! Fury of the Gods', year: 2023, tmdbId: 594767, posterPath: 'https://image.tmdb.org/t/p/w342/3GrRgt6CiLIUXUtoktcv1g2iwT5.jpg', kind: 'film' },
          { title: 'The Flash', year: 2023, tmdbId: 298618, posterPath: 'https://image.tmdb.org/t/p/w342/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg', kind: 'film' },
          { title: 'Blue Beetle', year: 2023, tmdbId: 565770, posterPath: 'https://image.tmdb.org/t/p/w342/mXLOHHc1Zeuwsl4xYKjKh2280oL.jpg', kind: 'film' },
          { title: 'Aquaman and the Lost Kingdom', year: 2023, tmdbId: 572802, posterPath: 'https://image.tmdb.org/t/p/w342/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'The in-universe timeline: Diana first, then the modern films. Pick one of the two Justice League versions.',
        items: [
          { title: 'Wonder Woman', year: 2017, tmdbId: 297762, posterPath: 'https://image.tmdb.org/t/p/w342/lTAmu88GzRysbbA85ib2KB1jLGg.jpg', kind: 'film', note: 'set in 1918' },
          { title: 'Wonder Woman 1984', year: 2020, tmdbId: 464052, posterPath: 'https://image.tmdb.org/t/p/w342/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg', kind: 'film', note: 'set in 1984' },
          { title: 'Man of Steel', year: 2013, tmdbId: 49521, posterPath: 'https://image.tmdb.org/t/p/w342/8GFtkImmK0K1VaUChR0n9O61CFU.jpg', kind: 'film' },
          { title: 'Batman v Superman: Dawn of Justice', year: 2016, tmdbId: 209112, posterPath: 'https://image.tmdb.org/t/p/w342/5UsK3grJvtQrtzEgqNlDljJW96w.jpg', kind: 'film' },
          { title: 'Suicide Squad', year: 2016, tmdbId: 297761, posterPath: 'https://image.tmdb.org/t/p/w342/sk3FZgh3sRrmr8vyhaitNobMcfh.jpg', kind: 'film' },
          { title: 'Justice League', year: 2017, tmdbId: 141052, posterPath: 'https://image.tmdb.org/t/p/w342/eifGNCSDuxJeS1loAXil5bIGgvC.jpg', kind: 'film', note: 'the 2017 cinema version' },
          { title: 'Zack Snyder\'s Justice League', year: 2021, tmdbId: 791373, posterPath: 'https://image.tmdb.org/t/p/w342/tnAuB8q5vv7Ax9UAEje5Xi4BXik.jpg', kind: 'film', note: 'Snyder\'s version of the same story' },
          { title: 'Aquaman', year: 2018, tmdbId: 297802, posterPath: 'https://image.tmdb.org/t/p/w342/ufl63EFcc5XpByEV2Ecdw6WJZAI.jpg', kind: 'film' },
          { title: 'Shazam!', year: 2019, tmdbId: 287947, posterPath: 'https://image.tmdb.org/t/p/w342/xnopI5Xtky18MPhK40cZAGAOVeV.jpg', kind: 'film' },
          { title: 'Birds of Prey (and the Fantabulous Emancipation of One Harley Quinn)', year: 2020, tmdbId: 495764, posterPath: 'https://image.tmdb.org/t/p/w342/h4VB6m0RwcicVEZvzftYZyKXs6K.jpg', kind: 'film' },
          { title: 'The Suicide Squad', year: 2021, tmdbId: 436969, posterPath: 'https://image.tmdb.org/t/p/w342/q61qEyssk2ku3okWICKArlAdhBn.jpg', kind: 'film' },
          { title: 'Peacemaker', year: 2022, tmdbId: 110492, posterPath: 'https://image.tmdb.org/t/p/w342/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg', kind: 'series', note: 'season 2 belongs to the new DCU' },
          { title: 'Black Adam', year: 2022, tmdbId: 436270, posterPath: 'https://image.tmdb.org/t/p/w342/rCtreCr4xiYEWDQTebybolIh6Xe.jpg', kind: 'film' },
          { title: 'Shazam! Fury of the Gods', year: 2023, tmdbId: 594767, posterPath: 'https://image.tmdb.org/t/p/w342/3GrRgt6CiLIUXUtoktcv1g2iwT5.jpg', kind: 'film' },
          { title: 'The Flash', year: 2023, tmdbId: 298618, posterPath: 'https://image.tmdb.org/t/p/w342/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg', kind: 'film' },
          { title: 'Blue Beetle', year: 2023, tmdbId: 565770, posterPath: 'https://image.tmdb.org/t/p/w342/mXLOHHc1Zeuwsl4xYKjKh2280oL.jpg', kind: 'film' },
          { title: 'Aquaman and the Lost Kingdom', year: 2023, tmdbId: 572802, posterPath: 'https://image.tmdb.org/t/p/w342/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The Snyder saga',
        blurb: 'Zack Snyder\'s three films, the shortest route through Superman\'s story in this universe.',
        items: [
          { title: 'Man of Steel', year: 2013, tmdbId: 49521, posterPath: 'https://image.tmdb.org/t/p/w342/8GFtkImmK0K1VaUChR0n9O61CFU.jpg', kind: 'film' },
          { title: 'Batman v Superman: Dawn of Justice', year: 2016, tmdbId: 209112, posterPath: 'https://image.tmdb.org/t/p/w342/5UsK3grJvtQrtzEgqNlDljJW96w.jpg', kind: 'film' },
          { title: 'Zack Snyder\'s Justice League', year: 2021, tmdbId: 791373, posterPath: 'https://image.tmdb.org/t/p/w342/tnAuB8q5vv7Ax9UAEje5Xi4BXik.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    related: [
      { href: '/dcu-watch-order', label: 'DCU watch order, the universe that replaced it' },
      { href: '/list/robert-pattinson-movies', label: 'Robert Pattinson, the next Bond: where to start with his films' },
    ],
    faqs: [
      {
        q: 'What is the order of the DCEU movies?',
        a: [
          'In release order: Man of Steel (2013), Batman v Superman: Dawn of Justice (2016), Suicide Squad (2016), Wonder Woman (2017), Justice League (2017), Aquaman (2018), Shazam! (2019), Birds of Prey (2020), Wonder Woman 1984 (2020), Zack Snyder\'s Justice League (2021), The Suicide Squad (2021), Black Adam (2022), Shazam! Fury of the Gods (2023), The Flash (2023), Blue Beetle (2023) and Aquaman and the Lost Kingdom (2023), with the series Peacemaker (2022).',
        ],
      },
      {
        q: 'What is the difference between Justice League and Zack Snyder\'s Justice League?',
        a: [
          'They are two versions of the same story. Justice League (2017) was finished by Joss Whedon after Zack Snyder left the production; Zack Snyder\'s Justice League (2021) is Snyder\'s own four-hour version, released on HBO Max. Watch one of them.',
        ],
      },
      {
        q: 'Is The Batman part of the DCEU?',
        a: [
          'No. Matt Reeves\'s The Batman (2022), with Robert Pattinson, is a standalone story outside the DC Extended Universe, and its sequel, The Batman: Part II, is in production.',
        ],
      },
      {
        q: 'Is the DCEU over?',
        a: [
          'Yes. Aquaman and the Lost Kingdom (2023) was its last film. DC Studios, then led by James Gunn and Peter Safran, started a new DC Universe with Creature Commandos (2024) and Superman (2025).',
        ],
      },
      {
        q: 'How long are the DCEU movies?',
        a: [
          'The 15 films run 33 hours 16 minutes in total. Zack Snyder\'s Justice League adds another 4 hours 2 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'predator-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/YL3GPOiDcNraIJOVDCZsoOBoDy.jpg',
    heroPosition: 'center 25%',
    franchise: 'Predator',
    group: 'scifi',
    title: 'Predator movies in order: release order and story order, from Predator to Badlands',
    metaDescription:
      'Every Predator film in order, from Predator (1987) to Predator: Badlands (2025), with Prey and the animated Killer of Killers, in release order and in story order.',
    h1: 'Predator movies in order',
    intro: [
      'Seven films about the alien hunters, from John McTiernan\'s Predator (1987) with Arnold Schwarzenegger to Dan Trachtenberg\'s Predator: Badlands (2025). Trachtenberg also made Prey (2022), set in 1719, and co-directed the animated anthology Predator: Killer of Killers (2025).',
      'Story order runs from Killer of Killers, whose stories span the Viking age to the Second World War, through Prey and the modern films, to Badlands, set far in the future on another planet.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films came out. Prey, Killer of Killers and Badlands each work on their own.',
        items: [
          { title: 'Predator', year: 1987, tmdbId: 106, posterPath: 'https://image.tmdb.org/t/p/w342/k3mW4qfJo6SKqe6laRyNGnbB9n5.jpg', kind: 'film' },
          { title: 'Predator 2', year: 1990, tmdbId: 169, posterPath: 'https://image.tmdb.org/t/p/w342/83X4VwY9sdSJykskmsplIVG0a4h.jpg', kind: 'film' },
          { title: 'Predators', year: 2010, tmdbId: 34851, posterPath: 'https://image.tmdb.org/t/p/w342/wdniP8NDaJIydi1hMxhpbJMUfr6.jpg', kind: 'film' },
          { title: 'The Predator', year: 2018, tmdbId: 346910, posterPath: 'https://image.tmdb.org/t/p/w342/a3eWGF6YPF7No5Rbtjc8QpDvz7l.jpg', kind: 'film' },
          { title: 'Prey', year: 2022, tmdbId: 766507, posterPath: 'https://image.tmdb.org/t/p/w342/2FKjLRt7oK1bRRIrxgWmthbBdFh.jpg', kind: 'film', note: 'set in 1719' },
          { title: 'Predator: Killer of Killers', year: 2025, tmdbId: 1376434, posterPath: 'https://image.tmdb.org/t/p/w342/2XDQa6EmFHSA37j1t0w88vpWqj9.jpg', kind: 'film', note: 'animated anthology' },
          { title: 'Predator: Badlands', year: 2025, tmdbId: 1242898, posterPath: 'https://image.tmdb.org/t/p/w342/pHpq9yNUIo6aDoCXEBzjSolywgz.jpg', kind: 'film', note: 'set far in the future' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'By when each story is set, from the Vikings to the far future.',
        items: [
          { title: 'Predator: Killer of Killers', year: 2025, tmdbId: 1376434, posterPath: 'https://image.tmdb.org/t/p/w342/2XDQa6EmFHSA37j1t0w88vpWqj9.jpg', kind: 'film', note: 'Vikings in 841, feudal Japan, 1942' },
          { title: 'Prey', year: 2022, tmdbId: 766507, posterPath: 'https://image.tmdb.org/t/p/w342/2FKjLRt7oK1bRRIrxgWmthbBdFh.jpg', kind: 'film', note: 'set in 1719' },
          { title: 'Predator', year: 1987, tmdbId: 106, posterPath: 'https://image.tmdb.org/t/p/w342/k3mW4qfJo6SKqe6laRyNGnbB9n5.jpg', kind: 'film' },
          { title: 'Predator 2', year: 1990, tmdbId: 169, posterPath: 'https://image.tmdb.org/t/p/w342/83X4VwY9sdSJykskmsplIVG0a4h.jpg', kind: 'film', note: 'Los Angeles, 1997' },
          { title: 'Predators', year: 2010, tmdbId: 34851, posterPath: 'https://image.tmdb.org/t/p/w342/wdniP8NDaJIydi1hMxhpbJMUfr6.jpg', kind: 'film', note: 'on an alien game preserve' },
          { title: 'The Predator', year: 2018, tmdbId: 346910, posterPath: 'https://image.tmdb.org/t/p/w342/a3eWGF6YPF7No5Rbtjc8QpDvz7l.jpg', kind: 'film' },
          { title: 'Predator: Badlands', year: 2025, tmdbId: 1242898, posterPath: 'https://image.tmdb.org/t/p/w342/pHpq9yNUIo6aDoCXEBzjSolywgz.jpg', kind: 'film', note: 'far future, on the planet Genna' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Predator movies?',
        a: [
          'In release order: Predator (1987), Predator 2 (1990), Predators (2010), The Predator (2018), Prey (2022), Predator: Killer of Killers (2025) and Predator: Badlands (2025). In story order, Killer of Killers and Prey come first and Badlands last.',
        ],
      },
      {
        q: 'Where does Prey fit in the Predator timeline?',
        a: [
          'First among the live-action films: it is set in 1719, among the Comanche, almost 270 years before Predator, and it works on its own.',
        ],
      },
      {
        q: 'Do I need to watch Predator before Badlands?',
        a: [
          'No. Badlands is set far in the future, on another planet, with a young Predator as its hero, and it needs no earlier film.',
        ],
      },
      {
        q: 'Where do the Alien vs. Predator movies fit?',
        a: [
          'They sit outside the Predator films\' own order. Alien vs. Predator (2004) and Aliens vs. Predator: Requiem (2007) are crossovers, and the app\'s Predator track leaves them out, as its Alien track does.',
        ],
      },
      {
        q: 'How long are the Predator movies?',
        a: [
          'The seven films run 12 hours 1 minute in total.',
        ],
      },
    ],
  },
  {
    slug: 'game-of-thrones-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/jJojoFmsuLPQz8AOdkeV0b686RN.jpg',
    heroPosition: 'center 12%',
    franchise: 'Game of Thrones',
    group: 'tv',
    title: 'Game of Thrones watch order: Game of Thrones, House of the Dragon and A Knight of the Seven Kingdoms',
    metaDescription:
      'How to watch the Game of Thrones shows in order: Game of Thrones, House of the Dragon and A Knight of the Seven Kingdoms, in release order and in Westeros story order.',
    h1: 'Game of Thrones watch order',
    intro: [
      'Three HBO series set in George R. R. Martin\'s Westeros: Game of Thrones (2011 to 2019, eight seasons), House of the Dragon (from 2022), about the Targaryen civil war, and A Knight of the Seven Kingdoms (from 2026), about the hedge knight Dunk and his squire Egg.',
      'Release order starts with Game of Thrones, which is how most people come to the others. Story order runs the other way: House of the Dragon is set nearly two centuries before Game of Thrones, and A Knight of the Seven Kingdoms about 90 years before it.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the shows came out. The natural first watch.',
        items: [
          { title: 'Game of Thrones', year: 2011, tmdbId: 1399, posterPath: 'https://image.tmdb.org/t/p/w342/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg', kind: 'series', note: 'eight seasons' },
          { title: 'House of the Dragon', year: 2022, tmdbId: 94997, posterPath: 'https://image.tmdb.org/t/p/w342/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg', kind: 'series', note: 'the Targaryen civil war' },
          { title: 'A Knight of the Seven Kingdoms', year: 2026, tmdbId: 224372, posterPath: 'https://image.tmdb.org/t/p/w342/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg', kind: 'series', note: 'Dunk and Egg' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'Westeros in its own order, from the Targaryens at their height to the War of the Five Kings.',
        items: [
          { title: 'House of the Dragon', year: 2022, tmdbId: 94997, posterPath: 'https://image.tmdb.org/t/p/w342/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg', kind: 'series', note: 'nearly two centuries before Game of Thrones' },
          { title: 'A Knight of the Seven Kingdoms', year: 2026, tmdbId: 224372, posterPath: 'https://image.tmdb.org/t/p/w342/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg', kind: 'series', note: 'about 90 years before Game of Thrones' },
          { title: 'Game of Thrones', year: 2011, tmdbId: 1399, posterPath: 'https://image.tmdb.org/t/p/w342/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg', kind: 'series' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Game of Thrones shows?',
        a: [
          'In release order: Game of Thrones (2011), House of the Dragon (2022) and A Knight of the Seven Kingdoms (2026). In story order, House of the Dragon comes first, then A Knight of the Seven Kingdoms, then Game of Thrones.',
        ],
      },
      {
        q: 'Should I watch House of the Dragon before Game of Thrones?',
        a: [
          'You can: it is set first and tells a complete story of its own. Game of Thrones first is the order the shows were made in, and it introduces the world and the Targaryen name before House of the Dragon goes back in time.',
        ],
      },
      {
        q: 'Where does A Knight of the Seven Kingdoms fit?',
        a: [
          'Between the other two, about 90 years before Game of Thrones. It needs no other show: its six-episode first season follows the hedge knight Ser Duncan the Tall and his young squire, Egg.',
        ],
      },
      {
        q: 'Will there be more seasons?',
        a: [
          'House of the Dragon will end with its fourth season, expected in 2028, and a second season of A Knight of the Seven Kingdoms is planned for 2027. Neither has a release date yet.',
        ],
      },
      {
        q: 'How long does it take to watch Game of Thrones?',
        a: [
          'About 71 hours for the 73 episodes. The first three seasons of House of the Dragon take about 27 hours, and the first season of A Knight of the Seven Kingdoms about three and a half hours.',
        ],
      },
    ],
  },
  {
    slug: 'breaking-bad-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    heroPosition: 'center 30%',
    franchise: 'Breaking Bad',
    group: 'tv',
    title: 'Breaking Bad watch order: Breaking Bad, El Camino and Better Call Saul',
    metaDescription:
      'How to watch Breaking Bad, Better Call Saul and El Camino in order, in release order and in story order, and which one to start with.',
    h1: 'Breaking Bad watch order',
    intro: [
      'Vince Gilligan\'s Albuquerque: Breaking Bad (2008 to 2013, five seasons), its prequel Better Call Saul (2015 to 2022, six seasons) and the film El Camino (2019), which follows Jesse Pinkman after the finale.',
      'Release order, with Breaking Bad first, is the usual way in: Better Call Saul\'s best moments land harder when you know where its characters end up. Story order puts most of Better Call Saul first, though its final season catches up with Breaking Bad and goes past it.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out, and the order to watch it in the first time.',
        items: [
          { title: 'Breaking Bad', year: 2008, tmdbId: 1396, posterPath: 'https://image.tmdb.org/t/p/w342/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg', kind: 'series', note: 'five seasons' },
          { title: 'Better Call Saul', year: 2015, tmdbId: 60059, posterPath: 'https://image.tmdb.org/t/p/w342/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg', kind: 'series', note: 'six seasons; a prequel that ends after Breaking Bad' },
          { title: 'El Camino: A Breaking Bad Movie', year: 2019, tmdbId: 559969, posterPath: 'https://image.tmdb.org/t/p/w342/ePXuKdXZuJx8hHMNr2yM4jY2L7Z.jpg', kind: 'film', note: 'Jesse, right after the finale' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'By when each story is set. Better Call Saul\'s last season jumps past Breaking Bad, so this order is for a rewatch.',
        items: [
          { title: 'Better Call Saul', year: 2015, tmdbId: 60059, posterPath: 'https://image.tmdb.org/t/p/w342/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg', kind: 'series', note: 'mostly set before Breaking Bad' },
          { title: 'Breaking Bad', year: 2008, tmdbId: 1396, posterPath: 'https://image.tmdb.org/t/p/w342/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg', kind: 'series' },
          { title: 'El Camino: A Breaking Bad Movie', year: 2019, tmdbId: 559969, posterPath: 'https://image.tmdb.org/t/p/w342/ePXuKdXZuJx8hHMNr2yM4jY2L7Z.jpg', kind: 'film', note: 'starts where the finale ends' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Breaking Bad and Better Call Saul in?',
        a: [
          'Breaking Bad (2008) first, then Better Call Saul (2015) and El Camino (2019). Better Call Saul is a prequel, but much of its weight comes from knowing how Breaking Bad ends, and its last season continues past it.',
        ],
      },
      {
        q: 'Can I watch Better Call Saul without Breaking Bad?',
        a: [
          'Yes. It works as its own story of Jimmy McGill becoming Saul Goodman, and some viewers start there. You meet characters from Breaking Bad earlier in their lives, and the last season continues after Breaking Bad ends.',
        ],
      },
      {
        q: 'Do I need to watch El Camino?',
        a: [
          'Not for Walter White\'s story, which ends with Breaking Bad. El Camino is a two-hour epilogue for Jesse Pinkman, starting where the finale leaves him, and it fits any time after Breaking Bad.',
        ],
      },
      {
        q: 'When is Better Call Saul set?',
        a: [
          'Mostly in 2002 to 2004, six years before Breaking Bad, with glimpses of Saul\'s life after Breaking Bad ends, a story its final season brings to a close.',
        ],
      },
      {
        q: 'How long does it take to watch Breaking Bad and Better Call Saul?',
        a: [
          'Breaking Bad takes about 50 hours (62 episodes), Better Call Saul about 53 hours (63 episodes) and El Camino 2 hours 3 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'conjuring-universe-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/6HkIkXERJHl2Eab1zLrof8EYsBR.jpg',
    heroPosition: 'center 20%',
    franchise: 'The Conjuring Universe',
    group: 'horror',
    title: 'The Conjuring movies in order: all ten films, by release and by the year they are set',
    metaDescription:
      'All ten Conjuring Universe films in order, from The Nun to The Conjuring: Last Rites, in release order and story order, with the four main Conjuring films on their own.',
    h1: 'The Conjuring movies in order',
    intro: [
      'Ten horror films from 2013 to 2025 built around the case files of the paranormal investigators Ed and Lorraine Warren, played by Patrick Wilson and Vera Farmiga: four Conjuring films, three Annabelle films, two Nun films and The Curse of La Llorona.',
      'Release order starts with The Conjuring (2013), the way the series was built. Story order begins in 1952 with The Nun and runs through the Warrens\' later cases.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films came out, starting with the one that introduced the Warrens.',
        items: [
          { title: 'The Conjuring', year: 2013, tmdbId: 138843, posterPath: 'https://image.tmdb.org/t/p/w342/wVYREutTvI2tmxr6ujrHT704wGF.jpg', kind: 'film' },
          { title: 'Annabelle', year: 2014, tmdbId: 250546, posterPath: 'https://image.tmdb.org/t/p/w342/uXygZAPNsnCkzpZAa0UpRjgK5Mg.jpg', kind: 'film' },
          { title: 'The Conjuring 2', year: 2016, tmdbId: 259693, posterPath: 'https://image.tmdb.org/t/p/w342/zEqyD0SBt6HL7W9JQoWwtd5Do1T.jpg', kind: 'film' },
          { title: 'Annabelle: Creation', year: 2017, tmdbId: 396422, posterPath: 'https://image.tmdb.org/t/p/w342/tb86j8jVCVsdZnzf8I6cIi65IeM.jpg', kind: 'film' },
          { title: 'The Nun', year: 2018, tmdbId: 439079, posterPath: 'https://image.tmdb.org/t/p/w342/sFC1ElvoKGdHJIWRpNB3xWJ9lJA.jpg', kind: 'film' },
          { title: 'The Curse of La Llorona', year: 2019, tmdbId: 480414, posterPath: 'https://image.tmdb.org/t/p/w342/hETrPpoKs6BwoilK64YJ7Z5GcRT.jpg', kind: 'film', note: 'loosely connected, through Father Perez' },
          { title: 'Annabelle Comes Home', year: 2019, tmdbId: 521029, posterPath: 'https://image.tmdb.org/t/p/w342/qFjtLOeVl4jpzPUhp4cl4ieANHY.jpg', kind: 'film' },
          { title: 'The Conjuring: The Devil Made Me Do It', year: 2021, tmdbId: 423108, posterPath: 'https://image.tmdb.org/t/p/w342/xbSuFiJbbBWCkyCCKIMfuDCA4yV.jpg', kind: 'film' },
          { title: 'The Nun II', year: 2023, tmdbId: 968051, posterPath: 'https://image.tmdb.org/t/p/w342/5gzzkR7y3hnY8AD1wXjCnVlHba5.jpg', kind: 'film' },
          { title: 'The Conjuring: Last Rites', year: 2025, tmdbId: 1038392, posterPath: 'https://image.tmdb.org/t/p/w342/umvkcIb0XAk486TEmx1V5aVzhbm.jpg', kind: 'film', note: 'billed as the final Conjuring film' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'By the year each film is set.',
        items: [
          { title: 'The Nun', year: 2018, tmdbId: 439079, posterPath: 'https://image.tmdb.org/t/p/w342/sFC1ElvoKGdHJIWRpNB3xWJ9lJA.jpg', kind: 'film', note: 'set in 1952' },
          { title: 'Annabelle: Creation', year: 2017, tmdbId: 396422, posterPath: 'https://image.tmdb.org/t/p/w342/tb86j8jVCVsdZnzf8I6cIi65IeM.jpg', kind: 'film', note: 'set in 1955' },
          { title: 'The Nun II', year: 2023, tmdbId: 968051, posterPath: 'https://image.tmdb.org/t/p/w342/5gzzkR7y3hnY8AD1wXjCnVlHba5.jpg', kind: 'film', note: 'set in 1956' },
          { title: 'Annabelle', year: 2014, tmdbId: 250546, posterPath: 'https://image.tmdb.org/t/p/w342/uXygZAPNsnCkzpZAa0UpRjgK5Mg.jpg', kind: 'film', note: 'set in 1967' },
          { title: 'The Conjuring', year: 2013, tmdbId: 138843, posterPath: 'https://image.tmdb.org/t/p/w342/wVYREutTvI2tmxr6ujrHT704wGF.jpg', kind: 'film', note: 'set in 1971' },
          { title: 'Annabelle Comes Home', year: 2019, tmdbId: 521029, posterPath: 'https://image.tmdb.org/t/p/w342/qFjtLOeVl4jpzPUhp4cl4ieANHY.jpg', kind: 'film', note: 'the early 1970s' },
          { title: 'The Curse of La Llorona', year: 2019, tmdbId: 480414, posterPath: 'https://image.tmdb.org/t/p/w342/hETrPpoKs6BwoilK64YJ7Z5GcRT.jpg', kind: 'film', note: 'set in 1973' },
          { title: 'The Conjuring 2', year: 2016, tmdbId: 259693, posterPath: 'https://image.tmdb.org/t/p/w342/zEqyD0SBt6HL7W9JQoWwtd5Do1T.jpg', kind: 'film', note: 'set in 1977' },
          { title: 'The Conjuring: The Devil Made Me Do It', year: 2021, tmdbId: 423108, posterPath: 'https://image.tmdb.org/t/p/w342/xbSuFiJbbBWCkyCCKIMfuDCA4yV.jpg', kind: 'film', note: 'set in 1981' },
          { title: 'The Conjuring: Last Rites', year: 2025, tmdbId: 1038392, posterPath: 'https://image.tmdb.org/t/p/w342/umvkcIb0XAk486TEmx1V5aVzhbm.jpg', kind: 'film', note: 'the 1980s' },
        ],
      },
      {
        heading: 'Just the Warrens',
        blurb: 'The four Conjuring films, the main story without the spinoffs.',
        items: [
          { title: 'The Conjuring', year: 2013, tmdbId: 138843, posterPath: 'https://image.tmdb.org/t/p/w342/wVYREutTvI2tmxr6ujrHT704wGF.jpg', kind: 'film' },
          { title: 'The Conjuring 2', year: 2016, tmdbId: 259693, posterPath: 'https://image.tmdb.org/t/p/w342/zEqyD0SBt6HL7W9JQoWwtd5Do1T.jpg', kind: 'film' },
          { title: 'The Conjuring: The Devil Made Me Do It', year: 2021, tmdbId: 423108, posterPath: 'https://image.tmdb.org/t/p/w342/xbSuFiJbbBWCkyCCKIMfuDCA4yV.jpg', kind: 'film' },
          { title: 'The Conjuring: Last Rites', year: 2025, tmdbId: 1038392, posterPath: 'https://image.tmdb.org/t/p/w342/umvkcIb0XAk486TEmx1V5aVzhbm.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of the Conjuring movies?',
        a: [
          'In release order: The Conjuring (2013), Annabelle (2014), The Conjuring 2 (2016), Annabelle: Creation (2017), The Nun (2018), The Curse of La Llorona (2019), Annabelle Comes Home (2019), The Conjuring: The Devil Made Me Do It (2021), The Nun II (2023) and The Conjuring: Last Rites (2025). In story order, The Nun comes first.',
        ],
      },
      {
        q: 'Which Conjuring movie should I watch first?',
        a: [
          'The Conjuring (2013), the film that started the series and introduces Ed and Lorraine Warren. The spinoffs set earlier, such as The Nun, play best once you know where they lead.',
        ],
      },
      {
        q: 'Are the Conjuring movies based on true stories?',
        a: [
          'They are based on cases the real Ed and Lorraine Warren said they investigated, such as the Perron family haunting in The Conjuring and the Enfield case in The Conjuring 2, with a great deal invented for the screen.',
        ],
      },
      {
        q: 'Is The Conjuring: Last Rites the last film?',
        a: [
          'It was billed as the final Conjuring film for Patrick Wilson and Vera Farmiga as the Warrens. A prequel, The Conjuring: First Communion, with Garrett Wareing and Amanda Fix as the young Ed and Lorraine, opens in US cinemas on September 10, 2027. A Conjuring TV series is also in development at HBO Max, with no release date yet.',
        ],
      },
      {
        q: 'How long are the Conjuring movies?',
        a: [
          'The ten films run 18 hours 27 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'walking-dead-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/j0WWIhJzMazd876qG7hf8adwc4s.jpg',
    heroPosition: 'center 25%',
    franchise: 'The Walking Dead',
    group: 'tv',
    title: 'The Walking Dead watch order: the main series and every spinoff',
    metaDescription:
      'How to watch The Walking Dead and its six spinoff series in order, from The Walking Dead (2010) to The Ones Who Live (2024), and which spinoffs follow the finale.',
    h1: 'The Walking Dead watch order',
    intro: [
      'Seven AMC series: The Walking Dead (2010 to 2022, eleven seasons), based on Robert Kirkman\'s comic, and six spinoffs, from Fear the Walking Dead (2015) to The Walking Dead: The Ones Who Live (2024).',
      'Start with The Walking Dead. Fear the Walking Dead begins at the start of the outbreak, on the other side of the country, and later crosses over with the main show; three spinoffs pick up after The Walking Dead ends.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the shows came out, with each at the year it first aired.',
        items: [
          { title: 'The Walking Dead', year: 2010, tmdbId: 1402, posterPath: 'https://image.tmdb.org/t/p/w342/ng3cMtxYKt1OSQYqFlnKWnVsqNO.jpg', kind: 'series', note: 'eleven seasons' },
          { title: 'Fear the Walking Dead', year: 2015, tmdbId: 62286, posterPath: 'https://image.tmdb.org/t/p/w342/eKt4ELpQZUKGZCKIDobEbwHwk3I.jpg', kind: 'series', note: 'starts at the outbreak, in Los Angeles' },
          { title: 'The Walking Dead: World Beyond', year: 2020, tmdbId: 94305, posterPath: 'https://image.tmdb.org/t/p/w342/6HanIV2hTLE2w7A5bI1KJb3bTL7.jpg', kind: 'series', note: 'a decade into the outbreak' },
          { title: 'Tales of the Walking Dead', year: 2022, tmdbId: 136248, posterPath: 'https://image.tmdb.org/t/p/w342/zRMUHvTgQ79zteQafNI46Nd9XFm.jpg', kind: 'series', note: 'anthology of one-off stories' },
          { title: 'The Walking Dead: Dead City', year: 2023, tmdbId: 194583, posterPath: 'https://image.tmdb.org/t/p/w342/wq3vuQzQgbS83zX3malAFWMsSwX.jpg', kind: 'series', note: 'Maggie and Negan in Manhattan' },
          { title: 'The Walking Dead: Daryl Dixon', year: 2023, tmdbId: 211684, posterPath: 'https://image.tmdb.org/t/p/w342/sP5QdW9FN18XWcA4ROz3MPAQBTx.jpg', kind: 'series', note: 'Daryl in France' },
          { title: 'The Walking Dead: The Ones Who Live', year: 2024, tmdbId: 206586, posterPath: 'https://image.tmdb.org/t/p/w342/ywbacot78IuNhGW4uVZPxxxVTkm.jpg', kind: 'series', note: 'Rick and Michonne' },
        ],
      },
      {
        heading: 'After The Walking Dead ends',
        blurb: 'Three spinoffs that pick up after the main show\'s finale. Each stands on its own, so watch them in any order.',
        items: [
          { title: 'The Walking Dead: Dead City', year: 2023, tmdbId: 194583, posterPath: 'https://image.tmdb.org/t/p/w342/wq3vuQzQgbS83zX3malAFWMsSwX.jpg', kind: 'series' },
          { title: 'The Walking Dead: Daryl Dixon', year: 2023, tmdbId: 211684, posterPath: 'https://image.tmdb.org/t/p/w342/sP5QdW9FN18XWcA4ROz3MPAQBTx.jpg', kind: 'series' },
          { title: 'The Walking Dead: The Ones Who Live', year: 2024, tmdbId: 206586, posterPath: 'https://image.tmdb.org/t/p/w342/ywbacot78IuNhGW4uVZPxxxVTkm.jpg', kind: 'series' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What is the order of The Walking Dead shows?',
        a: [
          'In release order: The Walking Dead (2010), Fear the Walking Dead (2015), The Walking Dead: World Beyond (2020), Tales of the Walking Dead (2022), The Walking Dead: Dead City (2023), The Walking Dead: Daryl Dixon (2023) and The Walking Dead: The Ones Who Live (2024).',
        ],
      },
      {
        q: 'Should I watch Fear the Walking Dead?',
        a: [
          'It is optional. Its early seasons show the outbreak beginning in Los Angeles, before the main show\'s story, and Morgan moves over from The Walking Dead in its fourth season. You can skip it and still follow every other spinoff.',
        ],
      },
      {
        q: 'Which spinoffs come after The Walking Dead finale?',
        a: [
          'Dead City, Daryl Dixon and The Ones Who Live all pick up after the series finale, following Maggie and Negan, Daryl and Carol, and Rick and Michonne.',
        ],
      },
      {
        q: 'Is there more to come?',
        a: [
          'The Walking Dead: Daryl Dixon will end with its fourth season, due in 2027. This page will add any new series once it has a date.',
        ],
      },
      {
        q: 'How long does it take to watch The Walking Dead?',
        a: [
          'The main series takes about 137 hours (177 episodes). All seven series together come to about 287 hours as of December 2026.',
        ],
      },
    ],
  },
  {
    slug: 'hannibal-lecter-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/lDJx0ZKbfYbGoe8mwWmVKSQr0ub.jpg',
    heroPosition: 'center 20%',
    franchise: 'Hannibal Lecter',
    group: 'horror',
    title: 'Hannibal Lecter movies in order: the films and both TV series, by release and by story',
    metaDescription:
      'Every Hannibal Lecter film and series in order, from Manhunter (1986) to Clarice (2021), with The Silence of the Lambs and Red Dragon placed in story order.',
    h1: 'Hannibal Lecter movies in order',
    intro: [
      'Five films and two TV series from Thomas Harris\'s novels: Manhunter (1986), The Silence of the Lambs (1991), Hannibal (2001), Red Dragon (2002) and Hannibal Rising (2007), plus the series Hannibal (2013) and Clarice (2021). Anthony Hopkins plays Lecter in three films, Brian Cox in Manhunter, Gaspard Ulliel in Hannibal Rising and Mads Mikkelsen in the series.',
      'Manhunter and Red Dragon are two films of the same novel; watch either. Story order starts with the young Hannibal and moves Red Dragon ahead of The Silence of the Lambs.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the films and series came out.',
        items: [
          { title: 'Manhunter', year: 1986, tmdbId: 11454, posterPath: 'https://image.tmdb.org/t/p/w342/6rb24x39vV8n5301IelC8rCPJTH.jpg', kind: 'film', note: 'Brian Cox; the same story as Red Dragon' },
          { title: 'The Silence of the Lambs', year: 1991, tmdbId: 274, posterPath: 'https://image.tmdb.org/t/p/w342/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg', kind: 'film' },
          { title: 'Hannibal', year: 2001, tmdbId: 9740, posterPath: 'https://image.tmdb.org/t/p/w342/v5wAZwRqpGWmyAaaJ8BBHYuNXnj.jpg', kind: 'film', note: 'set years after Silence' },
          { title: 'Red Dragon', year: 2002, tmdbId: 9533, posterPath: 'https://image.tmdb.org/t/p/w342/S8ozwficrsdBF1V8glQyCMzGg5.jpg', kind: 'film', note: 'a prequel to Silence' },
          { title: 'Hannibal Rising', year: 2007, tmdbId: 1248, posterPath: 'https://image.tmdb.org/t/p/w342/7FTDMQoac0uqJUquZk4KenDzLMZ.jpg', kind: 'film', note: 'his youth' },
          { title: 'Hannibal', year: 2013, tmdbId: 40008, posterPath: 'https://image.tmdb.org/t/p/w342/pbV2eLnKSIm1epSZt473UYfqaeZ.jpg', kind: 'series', note: 'Mads Mikkelsen; three seasons' },
          { title: 'Clarice', year: 2021, tmdbId: 103302, posterPath: 'https://image.tmdb.org/t/p/w342/7OFxU0bBO0HDL4klXmM1ahJPbv8.jpg', kind: 'series', note: 'one season, set a year after Silence' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'Lecter\'s own timeline. Pick one of Red Dragon and Manhunter.',
        items: [
          { title: 'Hannibal Rising', year: 2007, tmdbId: 1248, posterPath: 'https://image.tmdb.org/t/p/w342/7FTDMQoac0uqJUquZk4KenDzLMZ.jpg', kind: 'film', note: 'his youth, from the 1940s' },
          { title: 'Hannibal', year: 2013, tmdbId: 40008, posterPath: 'https://image.tmdb.org/t/p/w342/pbV2eLnKSIm1epSZt473UYfqaeZ.jpg', kind: 'series', note: 'before his capture' },
          { title: 'Red Dragon', year: 2002, tmdbId: 9533, posterPath: 'https://image.tmdb.org/t/p/w342/S8ozwficrsdBF1V8glQyCMzGg5.jpg', kind: 'film', note: 'or Manhunter, the same story' },
          { title: 'The Silence of the Lambs', year: 1991, tmdbId: 274, posterPath: 'https://image.tmdb.org/t/p/w342/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg', kind: 'film' },
          { title: 'Clarice', year: 2021, tmdbId: 103302, posterPath: 'https://image.tmdb.org/t/p/w342/7OFxU0bBO0HDL4klXmM1ahJPbv8.jpg', kind: 'series', note: 'a year after Silence' },
          { title: 'Hannibal', year: 2001, tmdbId: 9740, posterPath: 'https://image.tmdb.org/t/p/w342/v5wAZwRqpGWmyAaaJ8BBHYuNXnj.jpg', kind: 'film', note: 'years after Silence' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch the Hannibal Lecter movies in?',
        a: [
          'In release order: Manhunter (1986), The Silence of the Lambs (1991), Hannibal (2001), Red Dragon (2002) and Hannibal Rising (2007). In story order: Hannibal Rising, Red Dragon (or Manhunter), The Silence of the Lambs, then Hannibal.',
        ],
      },
      {
        q: 'What is the difference between Manhunter and Red Dragon?',
        a: [
          'Both adapt Thomas Harris\'s 1981 novel Red Dragon. Michael Mann\'s Manhunter (1986) has Brian Cox as Lecter, spelled Lecktor; Brett Ratner\'s Red Dragon (2002) brings back Anthony Hopkins as a prequel to The Silence of the Lambs. Watch either.',
        ],
      },
      {
        q: 'Where does the Hannibal TV series fit?',
        a: [
          'Before Red Dragon. The NBC series (2013 to 2015) shows Hannibal as a psychiatrist working beside the FBI\'s Will Graham before his capture, and its third season adapts Red Dragon itself.',
        ],
      },
      {
        q: 'Is Clarice connected to The Silence of the Lambs?',
        a: [
          'Yes. The 2021 CBS series follows Clarice Starling a year after The Silence of the Lambs. Hannibal Lecter does not appear, because the rights to the character sat elsewhere, and it ran for one season.',
        ],
      },
      {
        q: 'How long are the Hannibal Lecter movies?',
        a: [
          'The five films run 10 hours 15 minutes in total. The series Hannibal takes about 28 hours (39 episodes) and Clarice about 9 hours (13 episodes).',
        ],
      },
    ],
  },
  {
    slug: 'dcu-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/g62G6aBcAcJv3ClCKmJgmHarHvq.jpg',
    heroPosition: 'center 8%',
    franchise: 'DCU',
    group: 'superhero',
    title: 'DCU watch order: every DC Universe film and series in order, from Creature Commandos to Clayface',
    metaDescription:
      'Every film and series in the new DC Universe in order, from Creature Commandos and Superman to Supergirl, Lanterns and Clayface, with where Peacemaker fits.',
    h1: 'DCU watch order',
    intro: [
      'The new DC Universe, a fresh continuity separate from the DCEU: three films so far, Superman (2025), Supergirl (2026) and Clayface (2026), and three series, Creature Commandos (2024), Peacemaker and Lanterns (2026). DC Studios began it under James Gunn and Peter Safran; Jeremy Latcham has led the studio since December 2026.',
      'Release order is the way to watch. Peacemaker started in 2022 in the old DCEU, and its second season (2025) belongs to the new universe, picking up after Superman.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How everything came out, with Peacemaker at the year its first season aired.',
        items: [
          { title: 'Peacemaker', year: 2022, tmdbId: 110492, posterPath: 'https://image.tmdb.org/t/p/w342/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg', kind: 'series', note: 'season 2 (2025) is the DCU season' },
          { title: 'Creature Commandos', year: 2024, tmdbId: 219543, posterPath: 'https://image.tmdb.org/t/p/w342/bB3G6Ug1jfsOUptb0RJsqrgMVta.jpg', kind: 'series', note: 'animated; the first DCU story' },
          { title: 'Superman', year: 2025, tmdbId: 1061474, posterPath: 'https://image.tmdb.org/t/p/w342/ombsmhYUqR4qqOLOxAyr5V8hbyv.jpg', kind: 'film' },
          { title: 'Supergirl', year: 2026, tmdbId: 1081003, posterPath: 'https://image.tmdb.org/t/p/w342/uhzRnTW4DM13UQBvZP3eVNzQTuz.jpg', kind: 'film' },
          { title: 'Lanterns', year: 2026, tmdbId: 95350, posterPath: 'https://image.tmdb.org/t/p/w342/rb94rKVIzLyfWufIN7WqLvadBDH.jpg', kind: 'series', note: 'Green Lantern series' },
          { title: 'Clayface', year: 2026, tmdbId: 1400940, posterPath: 'https://image.tmdb.org/t/p/w342/9l1NuFjel2j89hiuiJbsxfblqjy.jpg', kind: 'film', note: 'made as DCU; a later report says DC may file it as Elseworlds' },
        ],
      },
    ],
    hasAppTrack: true,
    related: [
      { href: '/dceu-watch-order', label: 'DCEU movies in order, the universe before this one' },
    ],
    faqs: [
      {
        q: 'What is the DCU watch order?',
        a: [
          'In release order: Creature Commandos (2024), Superman (2025), Peacemaker season 2 (2025), Supergirl (2026), Lanterns (2026) and Clayface (2026).',
        ],
      },
      {
        q: 'Do I need to watch the DCEU before the DCU?',
        a: [
          'No. The DC Universe is a new continuity with its own Superman, and Superman (2025) is the natural place to start. Only Peacemaker carries over from the old DCEU, and its second season catches you up.',
        ],
      },
      {
        q: 'Is Clayface part of the DCU?',
        a: [
          'It was made as part of the DCU, and James Gunn said it is set in the same universe. After the leadership change at DC Studios in late 2026, a report said the studio may now file it as Elseworlds; DC has not confirmed that.',
        ],
      },
      {
        q: 'What is the next DCU movie?',
        a: [
          'Man of Tomorrow, the sequel to Superman, written and directed by James Gunn, is due in cinemas on July 9, 2027.',
        ],
      },
      {
        q: 'How long are the DCU movies?',
        a: [
          'The three films so far, Superman, Supergirl and Clayface, run 5 hours 47 minutes in total. The first season of Creature Commandos adds about 3 hours and Lanterns about 7 hours.',
        ],
      },
    ],
  },
  {
    slug: 'stranger-things-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/kiFJZHRyTV207BhLRtUu3sAsJKh.jpg',
    heroPosition: 'center 14%',
    franchise: 'Stranger Things',
    group: 'tv',
    title: 'Stranger Things watch order: the series and Tales from \'85, with every season\'s year',
    metaDescription:
      'How to watch Stranger Things in order: all five seasons, set from 1983 to 1987, and where the animated Tales from \'85 fits between seasons 2 and 3.',
    h1: 'Stranger Things watch order',
    intro: [
      'Stranger Things ran for five seasons on Netflix, from 2016 to 2025, following a group of friends in Hawkins, Indiana, from 1983 to 1987. Stranger Things: Tales from \'85 (2026) is an animated series with the same characters.',
      'Watch the main series in order. Tales from \'85 is set in the winter between seasons 2 and 3, so it fits after season 2, though it is just as easy to save for the end.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'The series first. Tales from \'85 slots in after season 2 if you want it in story order.',
        items: [
          { title: 'Stranger Things', year: 2016, tmdbId: 66732, posterPath: 'https://image.tmdb.org/t/p/w342/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg', kind: 'series', note: 'five seasons, set from 1983 to 1987' },
          { title: 'Stranger Things: Tales from \'85', year: 2026, tmdbId: 224263, posterPath: 'https://image.tmdb.org/t/p/w342/xyVpiSZNA2fYJUuuagkqiSHJqjr.jpg', kind: 'series', note: 'animated; set between seasons 2 and 3' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Stranger Things in?',
        a: [
          'All five seasons of Stranger Things in order, from 2016 to 2025. The animated Tales from \'85 is set between seasons 2 and 3, so watch it after season 2 or once the series is done.',
        ],
      },
      {
        q: 'What year is each season of Stranger Things set in?',
        a: [
          'Season 1 in 1983, season 2 in 1984, season 3 in the summer of 1985, season 4 in 1986 and season 5 in the fall of 1987.',
        ],
      },
      {
        q: 'Is Stranger Things over?',
        a: [
          'Yes. The fifth and final season ended on December 31, 2025. The animated Tales from \'85 continues with the same characters, and its second season premiered in September 2026.',
        ],
      },
      {
        q: 'Do I need to watch Tales from \'85?',
        a: [
          'No. It is an animated side story with the same kids, set in the winter of 1985, and the main series does not depend on it.',
        ],
      },
      {
        q: 'How long does it take to watch Stranger Things?',
        a: [
          'About 45 hours for the five seasons (42 episodes). Tales from \'85 adds about 9 hours.',
        ],
      },
    ],
  },
  {
    slug: 'the-boys-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/bI37vIHSH7o4IVkq37P8cfxQGMx.jpg',
    heroPosition: 'center 4%',
    franchise: 'The Boys',
    group: 'tv',
    title: 'The Boys watch order: The Boys, Gen V and Diabolical, and when to watch each',
    metaDescription:
      'How to watch The Boys and its spinoffs in order: all five seasons of The Boys, when to fit in the two seasons of Gen V, and where the animated Diabolical belongs.',
    h1: 'The Boys watch order',
    intro: [
      'Three Prime Video series in the world of Vought, the company that turns superheroes into a business: The Boys (2019 to 2026, five seasons), the college spinoff Gen V (2023 to 2025, two seasons) and the animated anthology The Boys Presents: Diabolical (2022).',
      'Gen V runs alongside The Boys: its first season fits between The Boys seasons 3 and 4, and its second season between seasons 4 and 5. Diabolical is mostly separate, but its finale is canon.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the three shows came out, each at the year it first aired.',
        items: [
          { title: 'The Boys', year: 2019, tmdbId: 76479, posterPath: 'https://image.tmdb.org/t/p/w342/in1R2dDc421JxsoRWaIIAqVI2KE.jpg', kind: 'series', note: 'five seasons' },
          { title: 'The Boys Presents: Diabolical', year: 2022, tmdbId: 152483, posterPath: 'https://image.tmdb.org/t/p/w342/kZKfZWwFOAicgoKS2IO7oM1GuHZ.jpg', kind: 'series', note: 'animated anthology; the finale is canon' },
          { title: 'Gen V', year: 2023, tmdbId: 205715, posterPath: 'https://image.tmdb.org/t/p/w342/tEv842Nd5uMSavURG4aQO1pNtst.jpg', kind: 'series', note: 'two seasons; runs alongside The Boys' },
        ],
      },
      {
        heading: 'Watch order',
        blurb: 'The Boys first, with Gen V slotted in by season and Diabolical whenever you like.',
        items: [
          { title: 'The Boys', year: 2019, tmdbId: 76479, posterPath: 'https://image.tmdb.org/t/p/w342/in1R2dDc421JxsoRWaIIAqVI2KE.jpg', kind: 'series', note: 'seasons 1 to 3, then Gen V season 1' },
          { title: 'Gen V', year: 2023, tmdbId: 205715, posterPath: 'https://image.tmdb.org/t/p/w342/tEv842Nd5uMSavURG4aQO1pNtst.jpg', kind: 'series', note: 'season 1 after The Boys season 3, season 2 after season 4' },
          { title: 'The Boys Presents: Diabolical', year: 2022, tmdbId: 152483, posterPath: 'https://image.tmdb.org/t/p/w342/kZKfZWwFOAicgoKS2IO7oM1GuHZ.jpg', kind: 'series', note: 'any time; the finale is Homelander\'s first mission' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch The Boys and Gen V in?',
        a: [
          'The Boys seasons 1 to 3, then Gen V season 1, then The Boys season 4, then Gen V season 2, then The Boys season 5. Diabolical can go anywhere.',
        ],
      },
      {
        q: 'Do I need to watch Gen V?',
        a: [
          'Not to follow The Boys, but it helps: characters and events from Gen V carry into The Boys\' later seasons.',
        ],
      },
      {
        q: 'Is Diabolical canon?',
        a: [
          'Mostly not: it is an anthology of animated shorts, several of them outside the show\'s continuity. Showrunner Eric Kripke has confirmed that the finale, One Plus One Equals Two, about Homelander\'s first mission, is canon.',
        ],
      },
      {
        q: 'Is there more of The Boys coming?',
        a: [
          'The Boys ended with its fifth season in 2026. The prequel Vought Rising, set in the 1950s with Jensen Ackles and Aya Cash, is due on Prime Video in 2027.',
        ],
      },
      {
        q: 'How long does it take to watch The Boys?',
        a: [
          'About 42 hours for the five seasons (40 episodes). Gen V adds about 13 hours and Diabolical about 2 hours.',
        ],
      },
    ],
  },
  {
    slug: 'peaky-blinders-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/wiE9doxiLwq3WCGamDIOb2PqBqc.jpg',
    heroPosition: 'center 20%',
    franchise: 'Peaky Blinders',
    group: 'tv',
    title: 'Peaky Blinders watch order: the six seasons and The Immortal Man',
    metaDescription:
      'How to watch Peaky Blinders in order: the six seasons, set from 1919 to the early 1930s, then the film Peaky Blinders: The Immortal Man, set during the Second World War.',
    h1: 'Peaky Blinders watch order',
    intro: [
      'Steven Knight\'s Birmingham crime saga: Peaky Blinders (2013 to 2022, six seasons), with Cillian Murphy as Tommy Shelby, followed by the Netflix film Peaky Blinders: The Immortal Man (2026), which returns to the Shelbys during the Second World War.',
      'There is one order: the six seasons, then the film. A sequel series set in 1950s Birmingham, ten years after the film, has been ordered.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'The series, then the film that follows it.',
        items: [
          { title: 'Peaky Blinders', year: 2013, tmdbId: 60574, posterPath: 'https://image.tmdb.org/t/p/w342/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg', kind: 'series', note: 'six seasons, set from 1919 to the early 1930s' },
          { title: 'Peaky Blinders: The Immortal Man', year: 2026, tmdbId: 875828, posterPath: 'https://image.tmdb.org/t/p/w342/gRMalasZEzsZi4w2VFuYusfSfqf.jpg', kind: 'film', note: 'set during the Second World War' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Peaky Blinders in?',
        a: [
          'The six seasons of Peaky Blinders (2013 to 2022), then the film Peaky Blinders: The Immortal Man (2026). The film picks up the story years after the last season.',
        ],
      },
      {
        q: 'Do I need to watch the series before The Immortal Man?',
        a: [
          'Ideally, yes. The film continues Tommy Shelby\'s story from the end of season 6 and assumes you know the family.',
        ],
      },
      {
        q: 'When is The Immortal Man set?',
        a: [
          'During the Second World War, in the 1940s, when Tommy Shelby is drawn back to Birmingham.',
        ],
      },
      {
        q: 'Will there be more Peaky Blinders?',
        a: [
          'Yes. Netflix and the BBC have ordered a sequel series of two six-episode seasons, set in Birmingham in 1953, ten years after the film. It has no release date yet.',
        ],
      },
      {
        q: 'How long does it take to watch Peaky Blinders?',
        a: [
          'About 35 hours for the six seasons (36 episodes), plus 1 hour 52 minutes for The Immortal Man.',
        ],
      },
    ],
  },
  {
    slug: 'dexter-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/aSGSxGMTP893DPMCvMl9AdnEICE.jpg',
    heroPosition: 'center 28%',
    franchise: 'Dexter',
    group: 'tv',
    title: 'Dexter watch order: Dexter, New Blood, Original Sin and Resurrection, by release and by story',
    metaDescription:
      'How to watch every Dexter series in order, from Dexter (2006) to Dexter: Resurrection, with the prequel Original Sin placed in story order.',
    h1: 'Dexter watch order',
    intro: [
      'Four series about Dexter Morgan, the Miami forensics expert who is secretly a serial killer: Dexter (2006 to 2013, eight seasons), Dexter: New Blood (2021), the prequel Dexter: Original Sin (2024) and Dexter: Resurrection (from 2025). Michael C. Hall plays Dexter throughout, and voices the young Dexter\'s inner thoughts in the prequel.',
      'Release order is the usual first watch. Story order moves Original Sin, set in 1991, to the start.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the four series came out. The natural first watch.',
        items: [
          { title: 'Dexter', year: 2006, tmdbId: 1405, posterPath: 'https://image.tmdb.org/t/p/w342/i8ORB1biusVy703lGxUi5Rle6zA.jpg', kind: 'series', note: 'eight seasons' },
          { title: 'Dexter: New Blood', year: 2021, tmdbId: 131927, posterPath: 'https://image.tmdb.org/t/p/w342/9EBKgrFIsCFSV1RZKWhYUdbtGiv.jpg', kind: 'series', note: 'ten years later' },
          { title: 'Dexter: Original Sin', year: 2024, tmdbId: 219937, posterPath: 'https://image.tmdb.org/t/p/w342/jmbtI8hhNkw5Hpksr34x3gCCmjS.jpg', kind: 'series', note: 'prequel set in 1991' },
          { title: 'Dexter: Resurrection', year: 2025, tmdbId: 259909, posterPath: 'https://image.tmdb.org/t/p/w342/o2Oyi3boT100bY5kCP4MBiTeetO.jpg', kind: 'series', note: 'picks up after New Blood' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'Dexter\'s own timeline, starting with the young Dexter in 1991.',
        items: [
          { title: 'Dexter: Original Sin', year: 2024, tmdbId: 219937, posterPath: 'https://image.tmdb.org/t/p/w342/jmbtI8hhNkw5Hpksr34x3gCCmjS.jpg', kind: 'series', note: 'set in 1991' },
          { title: 'Dexter', year: 2006, tmdbId: 1405, posterPath: 'https://image.tmdb.org/t/p/w342/i8ORB1biusVy703lGxUi5Rle6zA.jpg', kind: 'series' },
          { title: 'Dexter: New Blood', year: 2021, tmdbId: 131927, posterPath: 'https://image.tmdb.org/t/p/w342/9EBKgrFIsCFSV1RZKWhYUdbtGiv.jpg', kind: 'series' },
          { title: 'Dexter: Resurrection', year: 2025, tmdbId: 259909, posterPath: 'https://image.tmdb.org/t/p/w342/o2Oyi3boT100bY5kCP4MBiTeetO.jpg', kind: 'series' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Dexter in?',
        a: [
          'In release order: Dexter (2006), Dexter: New Blood (2021), Dexter: Original Sin (2024) and Dexter: Resurrection (2025). In story order, Original Sin comes first.',
        ],
      },
      {
        q: 'Should I watch Dexter: Original Sin first?',
        a: [
          'You can, but it was made for viewers who know Dexter: it shows how the young Dexter became the killer of the original series, and much of it plays on what you already know.',
        ],
      },
      {
        q: 'Do I need to watch New Blood before Resurrection?',
        a: [
          'Yes. Dexter: Resurrection picks up from the end of New Blood, so watch it first.',
        ],
      },
      {
        q: 'Is there more Dexter coming?',
        a: [
          'Dexter: Resurrection\'s second season premiered on Paramount+ on October 30, 2026. Original Sin was canceled after one season.',
        ],
      },
      {
        q: 'How long does it take to watch Dexter?',
        a: [
          'The original series takes about 84 hours (96 episodes). New Blood and Original Sin, ten episodes each, take about 9 hours apiece. Dexter: Resurrection is still adding episodes.',
        ],
      },
    ],
  },
  {
    slug: 'avatar-the-last-airbender-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/kU98MbVVgi72wzceyrEbClZmMFe.jpg',
    heroPosition: 'center 16%',
    franchise: 'Avatar: The Last Airbender',
    group: 'anime',
    title: 'Avatar: The Last Airbender watch order: Aang, Korra, the Avatar Aang film and Seven Havens',
    metaDescription:
      'How to watch the animated Avatar saga in order: Avatar: The Last Airbender, the Avatar Aang film, The Legend of Korra and Avatar: Seven Havens, by release and by story.',
    h1: 'Avatar: The Last Airbender watch order',
    intro: [
      'The animated Avatar saga from Michael Dante DiMartino and Bryan Konietzko: Avatar: The Last Airbender (2005 to 2008, three seasons), The Legend of Korra (2012 to 2014, four seasons), the film Avatar Aang: The Last Airbender (2026), with an older Aang and his friends, and the series Avatar: Seven Havens (2026), about the next Avatar after Korra.',
      'Release order puts the film after Korra. Story order moves it between the two series, where it is set, and ends with Seven Havens.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the animated saga came out.',
        items: [
          { title: 'Avatar: The Last Airbender', year: 2005, tmdbId: 246, posterPath: 'https://image.tmdb.org/t/p/w342/yaGt4GIutpbXHsv48tWceWg6s56.jpg', kind: 'series', note: 'three seasons' },
          { title: 'The Legend of Korra', year: 2012, tmdbId: 33880, posterPath: 'https://image.tmdb.org/t/p/w342/dZgYvSfuh1YHDrJuILlVQ5oA2hF.jpg', kind: 'series', note: 'four seasons, 70 years later' },
          { title: 'Avatar Aang: The Last Airbender', year: 2026, tmdbId: 980431, posterPath: 'https://image.tmdb.org/t/p/w342/3sgnSfNT27Bx5O5ukr7B26mhEQq.jpg', kind: 'film', note: 'an older Aang and his friends' },
          { title: 'Avatar: Seven Havens', year: 2026, tmdbId: 284833, posterPath: 'https://image.tmdb.org/t/p/w342/u62d0BPqsdv2TUDifcMmoePbHPL.jpg', kind: 'series', note: 'the next Avatar after Korra' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'The world in its own order, from Aang to the Avatar who follows Korra.',
        items: [
          { title: 'Avatar: The Last Airbender', year: 2005, tmdbId: 246, posterPath: 'https://image.tmdb.org/t/p/w342/yaGt4GIutpbXHsv48tWceWg6s56.jpg', kind: 'series' },
          { title: 'Avatar Aang: The Last Airbender', year: 2026, tmdbId: 980431, posterPath: 'https://image.tmdb.org/t/p/w342/3sgnSfNT27Bx5O5ukr7B26mhEQq.jpg', kind: 'film', note: 'set after the series, before Korra' },
          { title: 'The Legend of Korra', year: 2012, tmdbId: 33880, posterPath: 'https://image.tmdb.org/t/p/w342/dZgYvSfuh1YHDrJuILlVQ5oA2hF.jpg', kind: 'series', note: '70 years after Aang' },
          { title: 'Avatar: Seven Havens', year: 2026, tmdbId: 284833, posterPath: 'https://image.tmdb.org/t/p/w342/u62d0BPqsdv2TUDifcMmoePbHPL.jpg', kind: 'series', note: 'a new Earth Avatar, Pavi' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Avatar in?',
        a: [
          'Avatar: The Last Airbender first, then The Legend of Korra. The film Avatar Aang: The Last Airbender (2026) is set between the two series, and Avatar: Seven Havens (2026) comes after Korra.',
        ],
      },
      {
        q: 'Where does the Avatar Aang movie fit?',
        a: [
          'Between Avatar: The Last Airbender and The Legend of Korra. It follows Aang and his friends as young adults, after the war in the original series, and it premiered on Paramount+ in July 2026.',
        ],
      },
      {
        q: 'What is Avatar: Seven Havens?',
        a: [
          'An animated series from the original creators, set after The Legend of Korra. It follows Pavi, a young Earthbender who is the new Avatar, in a world broken by a cataclysm, and it began on Paramount+ in October 2026.',
        ],
      },
      {
        q: 'What about the live-action Avatar?',
        a: [
          'M. Night Shyamalan\'s 2010 film and Netflix\'s live-action series (from 2024) retell the original story. They are not part of this order, which follows the animated saga only.',
        ],
      },
      {
        q: 'How long does it take to watch Avatar: The Last Airbender?',
        a: [
          'About 25 hours for the three seasons (61 episodes). The Legend of Korra takes about 20 hours, Avatar Aang: The Last Airbender 1 hour 39 minutes, and the first 13 episodes of Seven Havens about 5 hours.',
        ],
      },
    ],
  },
  {
    slug: 'money-heist-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/uneEmfKFbyOZsN77JAHXK1cIAmX.jpg',
    heroPosition: 'center 20%',
    franchise: 'Money Heist',
    group: 'tv',
    title: 'Money Heist watch order: La casa de papel, Berlin and the Korean remake',
    metaDescription:
      'How to watch Money Heist in order: the Spanish original, the prequel Berlin and Money Heist: Korea, with where each one fits in the story.',
    h1: 'Money Heist watch order',
    intro: [
      'Money Heist (La casa de papel, 2017 to 2021) follows the Professor and a crew in red jumpsuits and Dalí masks through two heists, the Royal Mint of Spain and then the Bank of Spain. Berlin (from 2023) is a prequel about the crew member of that name, and Money Heist: Korea - Joint Economic Area (2022) retells the first heist on a unified Korean peninsula.',
      'Start with the original. Berlin is set before the Royal Mint heist but works best once you know him, and the Korean version is a separate retelling you can watch any time.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the three series came out, each at the year it first aired.',
        items: [
          { title: 'Money Heist', year: 2017, tmdbId: 71446, posterPath: 'https://image.tmdb.org/t/p/w342/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg', kind: 'series', note: 'the Spanish original; five parts on Netflix' },
          { title: 'Money Heist: Korea - Joint Economic Area', year: 2022, tmdbId: 112836, posterPath: 'https://image.tmdb.org/t/p/w342/mbsRGqJtdKcVbjQxkrfzKCAkYoU.jpg', kind: 'series', note: 'a remake set in a unified Korea' },
          { title: 'Berlin', year: 2023, tmdbId: 146176, posterPath: 'https://image.tmdb.org/t/p/w342/69YuvoiWTtK6oyYH2Jl4Q6SgZ59.jpg', kind: 'series', note: 'prequel, set before the Royal Mint heist' },
        ],
      },
      {
        heading: 'Chronological (story) order',
        blurb: 'The Spanish story in its own order. The Korean remake stands apart.',
        items: [
          { title: 'Berlin', year: 2023, tmdbId: 146176, posterPath: 'https://image.tmdb.org/t/p/w342/69YuvoiWTtK6oyYH2Jl4Q6SgZ59.jpg', kind: 'series', note: 'Berlin before the Royal Mint heist' },
          { title: 'Money Heist', year: 2017, tmdbId: 71446, posterPath: 'https://image.tmdb.org/t/p/w342/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg', kind: 'series' },
          { title: 'Money Heist: Korea - Joint Economic Area', year: 2022, tmdbId: 112836, posterPath: 'https://image.tmdb.org/t/p/w342/mbsRGqJtdKcVbjQxkrfzKCAkYoU.jpg', kind: 'series', note: 'a separate retelling, any time' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Money Heist in?',
        a: [
          'The Spanish Money Heist (2017) first, then the prequel Berlin (2023). Money Heist: Korea - Joint Economic Area (2022) is a remake of the first heist and can be watched any time.',
        ],
      },
      {
        q: 'Is Berlin a prequel?',
        a: [
          'Yes. It follows Berlin and a new crew on heists set before the Royal Mint robbery in Money Heist, so it plays best once you have met him in the original.',
        ],
      },
      {
        q: 'Is Money Heist: Korea a remake?',
        a: [
          'Yes. It retells the Royal Mint story with a new cast, moved to a Korean peninsula on the way to reunification. You do not need it to follow the Spanish series.',
        ],
      },
      {
        q: 'How many parts does Money Heist have?',
        a: [
          'Netflix released the Spanish series in five parts from 2017 to 2021. Parts 1 and 2 cover the Royal Mint of Spain heist, and parts 3 to 5 cover the Bank of Spain.',
        ],
      },
      {
        q: 'How long does it take to watch Money Heist?',
        a: [
          'About 40 hours for the 41 episodes of the original series. Money Heist: Korea adds about 14 hours.',
        ],
      },
    ],
  },
  {
    slug: 'narcos-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/y9ekzkPFmWSqUU3Kj0wHmYUM8qu.jpg',
    heroPosition: 'center 15%',
    franchise: 'Narcos',
    group: 'tv',
    title: 'Narcos watch order: Narcos and Narcos: Mexico',
    metaDescription:
      'How to watch Narcos in order: the three seasons of Narcos, from Pablo Escobar to the Cali Cartel, then the three seasons of Narcos: Mexico.',
    h1: 'Narcos watch order',
    intro: [
      'Two Netflix series about the drug war: Narcos (2015 to 2017, three seasons), with Wagner Moura as Pablo Escobar in its first two seasons and the Cali Cartel in its third, and Narcos: Mexico (2018 to 2021, three seasons), which begins with Diego Luna as Miguel Ángel Félix Gallardo in 1980s Guadalajara.',
      'Watch Narcos first, then Narcos: Mexico. Mexico was first planned as a fourth season of Narcos, and its story overlaps the Colombian one in time rather than following it.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'Release order is the order to watch them in.',
        items: [
          { title: 'Narcos', year: 2015, tmdbId: 63351, posterPath: 'https://image.tmdb.org/t/p/w342/rTmal9fDbwh5F0waol2hq35U4ah.jpg', kind: 'series', note: 'Escobar in seasons 1 and 2, Cali in season 3' },
          { title: 'Narcos: Mexico', year: 2018, tmdbId: 80968, posterPath: 'https://image.tmdb.org/t/p/w342/aXwMx8OvRFMfI1RmkbJm6Bq1jVg.jpg', kind: 'series', note: 'Guadalajara in the 1980s' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Narcos in?',
        a: [
          'Narcos (2015) first, then Narcos: Mexico (2018). Each runs for three seasons.',
        ],
      },
      {
        q: 'Do I need to watch Narcos before Narcos: Mexico?',
        a: [
          'Not strictly: Narcos: Mexico tells its own story about the Guadalajara cartel and the DEA. Watching Narcos first is the order the shows were made in, and both tell the drug war through the eyes of the DEA.',
        ],
      },
      {
        q: 'Which seasons of Narcos are about Pablo Escobar?',
        a: [
          'Seasons 1 and 2, with Wagner Moura as Escobar. Season 3 follows the Cali Cartel after his death.',
        ],
      },
      {
        q: 'When is Narcos: Mexico set?',
        a: [
          'It begins in the early 1980s in Guadalajara, with the rise of Miguel Ángel Félix Gallardo and the DEA agent Kiki Camarena, so it overlaps the years of the Colombian story.',
        ],
      },
      {
        q: 'How long does it take to watch Narcos?',
        a: [
          'Narcos takes about 26 hours and Narcos: Mexico about 29 hours, with 30 episodes each.',
        ],
      },
    ],
  },
  {
    slug: 'hajime-no-ippo-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/uvCkSZwCTKnBtBOvDpcOvQA6xBg.jpg',
    heroPosition: 'center 5%',
    franchise: 'Hajime no Ippo',
    group: 'anime',
    title: 'Hajime no Ippo watch order: The Fighting!, Champion Road, Mashiba vs. Kimura, New Challenger and Rising',
    metaDescription:
      'How to watch Hajime no Ippo in order: the three parts of the TV anime, The Fighting!, New Challenger and Rising, with the specials Champion Road and Mashiba vs. Kimura in place.',
    h1: 'Hajime no Ippo watch order',
    intro: [
      'George Morikawa\'s boxing saga: a TV anime in three parts, The Fighting! (2000 to 2002, 76 episodes), New Challenger (2009) and Rising (2013 to 2014), plus two specials from 2003, Champion Road and Mashiba vs. Kimura.',
      'The specials sit between the first and second parts of the TV anime. Champion Road covers the fight that New Challenger picks up after.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the anime and the two specials came out. The TV anime sits at the year its first part aired.',
        items: [
          { title: 'Hajime no Ippo (Fighting Spirit)', year: 2000, tmdbId: 42705, posterPath: 'https://image.tmdb.org/t/p/w342/fEYVJu08En9A7n0e5TTpeoSjtIm.jpg', kind: 'series', note: 'The Fighting!, New Challenger and Rising' },
          { title: 'Hajime no Ippo: Champion Road', year: 2003, tmdbId: 45287, posterPath: 'https://image.tmdb.org/t/p/w342/8OEX6C9h85Hg7rtsCBKIwyrpoRh.jpg', kind: 'special', note: 'TV special' },
          { title: 'Hajime no Ippo: Mashiba vs. Kimura', year: 2003, tmdbId: 45288, posterPath: 'https://image.tmdb.org/t/p/w342/9UNq2kogJ0fNA6TfFJdJt0PXOwV.jpg', kind: 'special', note: 'OVA' },
        ],
      },
      {
        heading: 'Watch order',
        blurb: 'The specials slot in between the first and second parts of the TV anime.',
        items: [
          { title: 'Hajime no Ippo (Fighting Spirit)', year: 2000, tmdbId: 42705, posterPath: 'https://image.tmdb.org/t/p/w342/fEYVJu08En9A7n0e5TTpeoSjtIm.jpg', kind: 'series', note: 'start with The Fighting!, the first 76 episodes' },
          { title: 'Hajime no Ippo: Champion Road', year: 2003, tmdbId: 45287, posterPath: 'https://image.tmdb.org/t/p/w342/8OEX6C9h85Hg7rtsCBKIwyrpoRh.jpg', kind: 'special', note: 'after The Fighting!' },
          { title: 'Hajime no Ippo: Mashiba vs. Kimura', year: 2003, tmdbId: 45288, posterPath: 'https://image.tmdb.org/t/p/w342/9UNq2kogJ0fNA6TfFJdJt0PXOwV.jpg', kind: 'special', note: 'before New Challenger' },
          { title: 'Hajime no Ippo (Fighting Spirit)', year: 2000, tmdbId: 42705, posterPath: 'https://image.tmdb.org/t/p/w342/fEYVJu08En9A7n0e5TTpeoSjtIm.jpg', kind: 'series', note: 'then New Challenger and Rising' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Hajime no Ippo in?',
        a: [
          'The Fighting! (the first 76 episodes), then Champion Road, then Mashiba vs. Kimura, then New Challenger and Rising.',
        ],
      },
      {
        q: 'Do I need to watch Champion Road?',
        a: [
          'Yes. It covers a title fight between The Fighting! and New Challenger, and New Challenger picks up after it.',
        ],
      },
      {
        q: 'Where does Mashiba vs. Kimura fit?',
        a: [
          'Between the first and second parts of the TV anime, usually after Champion Road. Guides differ on whether it comes just before or after Champion Road, but both orders work.',
        ],
      },
      {
        q: 'Is there more Hajime no Ippo after Rising?',
        a: [
          'Not in anime form. Rising (2013 to 2014) is the last part adapted so far, and the manga continues well beyond it.',
        ],
      },
      {
        q: 'How long does it take to watch Hajime no Ippo?',
        a: [
          'About 50 hours for the three parts of the TV anime. The two specials from 2003 add 2 hours 30 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'fullmetal-alchemist-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/qwUfeSLA7sjPfAWnyMZEFyDHDhl.jpg',
    heroPosition: 'center 18%',
    franchise: 'Fullmetal Alchemist',
    group: 'anime',
    title: 'Fullmetal Alchemist watch order: the 2003 anime, Brotherhood and both films',
    metaDescription:
      'How to watch Fullmetal Alchemist in order: the 2003 anime and Conqueror of Shamballa, then Brotherhood and The Sacred Star of Milos, and which series to start with.',
    h1: 'Fullmetal Alchemist watch order',
    intro: [
      'Two anime adaptations of Hiromu Arakawa\'s manga about the Elric brothers: Fullmetal Alchemist (2003, 51 episodes), which leaves the manga behind for its own ending, and Fullmetal Alchemist: Brotherhood (2009, 64 episodes), which follows the manga to its end. Each has a film: Conqueror of Shamballa (2005) continues the 2003 series, and The Sacred Star of Milos (2011) is a side story set during Brotherhood.',
      'They are two separate stories, not one timeline. Most people start with Brotherhood; the 2003 series and its film make a good second watch.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the two series and their films came out.',
        items: [
          { title: 'Fullmetal Alchemist', year: 2003, tmdbId: 37863, posterPath: 'https://image.tmdb.org/t/p/w342/kKOQbCKbGB75h1d3Jlx9Gy4ZTfv.jpg', kind: 'series', note: 'the 2003 adaptation, with its own ending' },
          { title: 'Fullmetal Alchemist the Movie: Conqueror of Shamballa', year: 2005, tmdbId: 14003, posterPath: 'https://image.tmdb.org/t/p/w342/kdovrjrKighUFEh9ZRQul0Evx6L.jpg', kind: 'film', note: 'sequel to the 2003 series' },
          { title: 'Fullmetal Alchemist: Brotherhood', year: 2009, tmdbId: 31911, posterPath: 'https://image.tmdb.org/t/p/w342/5ZFUEOULaVml7pQuXxhpR2SmVUw.jpg', kind: 'series', note: 'the faithful adaptation of the manga' },
          { title: 'Fullmetal Alchemist: The Sacred Star of Milos', year: 2011, tmdbId: 80518, posterPath: 'https://image.tmdb.org/t/p/w342/7RvBQOTZGhCoPvLiF3Ugp2Q94Ux.jpg', kind: 'film', note: 'side story set during Brotherhood' },
        ],
      },
      {
        heading: 'The 2003 series and its film',
        blurb: 'One complete story: the series, then the film that ends it.',
        items: [
          { title: 'Fullmetal Alchemist', year: 2003, tmdbId: 37863, posterPath: 'https://image.tmdb.org/t/p/w342/kKOQbCKbGB75h1d3Jlx9Gy4ZTfv.jpg', kind: 'series' },
          { title: 'Fullmetal Alchemist the Movie: Conqueror of Shamballa', year: 2005, tmdbId: 14003, posterPath: 'https://image.tmdb.org/t/p/w342/kdovrjrKighUFEh9ZRQul0Evx6L.jpg', kind: 'film', note: 'watch after the series' },
        ],
      },
      {
        heading: 'Brotherhood and its film',
        blurb: 'The manga story, with the film as an optional side trip.',
        items: [
          { title: 'Fullmetal Alchemist: Brotherhood', year: 2009, tmdbId: 31911, posterPath: 'https://image.tmdb.org/t/p/w342/5ZFUEOULaVml7pQuXxhpR2SmVUw.jpg', kind: 'series' },
          { title: 'Fullmetal Alchemist: The Sacred Star of Milos', year: 2011, tmdbId: 80518, posterPath: 'https://image.tmdb.org/t/p/w342/7RvBQOTZGhCoPvLiF3Ugp2Q94Ux.jpg', kind: 'film', note: 'optional; set during the series' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'Should I watch Fullmetal Alchemist or Brotherhood first?',
        a: [
          'Most people start with Brotherhood (2009), which follows the manga from start to finish. The 2003 series tells a different story after its first half, and it is a rewarding second watch.',
        ],
      },
      {
        q: 'Is Brotherhood a sequel to the 2003 series?',
        a: [
          'No. Brotherhood is a second, separate adaptation of the same manga, starting the story again from the beginning.',
        ],
      },
      {
        q: 'Where do the Fullmetal Alchemist movies fit?',
        a: [
          'Conqueror of Shamballa (2005) is the ending of the 2003 series, so watch it right after that show. The Sacred Star of Milos (2011) is a side story set during Brotherhood, and it is optional.',
        ],
      },
      {
        q: 'Are the live-action Fullmetal Alchemist films part of this order?',
        a: [
          'No. The Japanese live-action films (2017 and 2022) retell the manga separately and are not part of either anime story.',
        ],
      },
      {
        q: 'How long does it take to watch Fullmetal Alchemist?',
        a: [
          'The 2003 series takes about 20 hours (51 episodes) and Brotherhood about 27 hours (64 episodes). The two films run 3 hours 35 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'jojos-bizarre-adventure-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/3fU68HROXn03dj8mBQyYSwiefq2.jpg',
    heroPosition: 'center 5%',
    franchise: 'JoJo\'s Bizarre Adventure',
    group: 'anime',
    title: 'JoJo\'s Bizarre Adventure watch order: every part in order, from Phantom Blood to Steel Ball Run',
    metaDescription:
      'How to watch JoJo\'s Bizarre Adventure in order: the anime\'s seven parts, from Phantom Blood (2012) to Steel Ball Run (2026), plus the 2007 Phantom Blood film.',
    h1: 'JoJo\'s Bizarre Adventure watch order',
    intro: [
      'Hirohiko Araki\'s saga follows a new JoJo in each part. David Production\'s anime has adapted seven: Phantom Blood and Battle Tendency (2012), Stardust Crusaders (2014), Diamond Is Unbreakable (2016), Golden Wind (2018), Stone Ocean (2022) and Steel Ball Run (2026). A 2007 film retold Phantom Blood.',
      'Watch the parts in order: each passes the story to the next generation of the Joestar family. Steel Ball Run starts again in a new universe, after the ending of Stone Ocean.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'The anime part by part, with the older film as an extra.',
        items: [
          { title: 'JoJo\'s Bizarre Adventure', year: 2012, tmdbId: 45790, posterPath: 'https://image.tmdb.org/t/p/w342/ogAWwbh3frWtiTyyXrZaVFtqCgp.jpg', kind: 'series', note: 'Parts 1 to 7, from Phantom Blood to Steel Ball Run' },
          { title: 'JoJo\'s Bizarre Adventure: Phantom Blood', year: 2007, tmdbId: 387470, posterPath: 'https://image.tmdb.org/t/p/w342/hgnnUSkKuEpXfs0IpTu5uCsdcKx.jpg', kind: 'film', note: 'a separate retelling of Part 1' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch JoJo\'s Bizarre Adventure in?',
        a: [
          'Part by part: Phantom Blood, Battle Tendency, Stardust Crusaders, Diamond Is Unbreakable, Golden Wind, Stone Ocean, then Steel Ball Run. Each part follows a new member of the Joestar family.',
        ],
      },
      {
        q: 'Can I start JoJo\'s Bizarre Adventure with Stardust Crusaders?',
        a: [
          'You can, since it is the best-known part, but Phantom Blood and Battle Tendency set up the Joestar family and its rivalry with Dio, which Stardust Crusaders builds on.',
        ],
      },
      {
        q: 'Where does Steel Ball Run fit?',
        a: [
          'After Stone Ocean. It is Part 7, set in a new universe after the events of Part 6, with a cross-country horse race across America in 1890. The anime began in 2026.',
        ],
      },
      {
        q: 'Do I need to watch the 2007 Phantom Blood movie?',
        a: [
          'No. It is a separate, little-seen film version of Part 1 that was never released on home video. The 2012 anime covers the same story.',
        ],
      },
      {
        q: 'How long does it take to watch JoJo\'s Bizarre Adventure?',
        a: [
          'About 81 hours for the 202 episodes out by December 2026. Steel Ball Run is still adding episodes.',
        ],
      },
    ],
  },
  {
    slug: 'my-hero-academia-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/3ILMlmC30QUnYkY3XEBOyJ82Dqu.jpg',
    heroPosition: 'center 10%',
    franchise: 'My Hero Academia',
    group: 'anime',
    title: 'My Hero Academia watch order: all eight seasons, the four movies and Vigilantes',
    metaDescription:
      'How to watch My Hero Academia in order: the eight seasons from 2016 to 2025, where each of the four movies fits, and the spin-off My Hero Academia: Vigilantes.',
    h1: 'My Hero Academia watch order',
    intro: [
      'Kohei Horikoshi\'s story of Izuku Midoriya, a boy born without powers in a world of heroes: the anime ran for eight seasons from 2016 to 2025, with four films along the way and the spin-off My Hero Academia: Vigilantes (2025).',
      'The films are side stories that fit between seasons. Vigilantes is set before the main story, about heroes working outside the law in the same world.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'How the series, the films and the spin-off came out.',
        items: [
          { title: 'My Hero Academia', year: 2016, tmdbId: 65930, posterPath: 'https://image.tmdb.org/t/p/w342/phuYuzqWW9ru8EA3HVjE9W2Rr3M.jpg', kind: 'series', note: 'eight seasons' },
          { title: 'My Hero Academia: Two Heroes', year: 2018, tmdbId: 505262, posterPath: 'https://image.tmdb.org/t/p/w342/hC4nTxdhXqFWzgqynGvvXVMiMNp.jpg', kind: 'film' },
          { title: 'My Hero Academia: Heroes Rising', year: 2019, tmdbId: 592350, posterPath: 'https://image.tmdb.org/t/p/w342/kpWsIkfXrnQ1pmR79qAHHq7DPxc.jpg', kind: 'film' },
          { title: 'My Hero Academia: World Heroes\' Mission', year: 2021, tmdbId: 768744, posterPath: 'https://image.tmdb.org/t/p/w342/jzP5rPwwNqUGERlrUzKKljfyulf.jpg', kind: 'film' },
          { title: 'My Hero Academia: You\'re Next', year: 2024, tmdbId: 1159311, posterPath: 'https://image.tmdb.org/t/p/w342/1B38Y9KEkxImsZdTAAMKkABNGQE.jpg', kind: 'film' },
          { title: 'My Hero Academia: Vigilantes', year: 2025, tmdbId: 280110, posterPath: 'https://image.tmdb.org/t/p/w342/iv0cXt6uJGlTryWZNQMGyum4Pme.jpg', kind: 'series', note: 'spin-off set before the main story' },
        ],
      },
      {
        heading: 'Watch order',
        blurb: 'The series with each film placed where it fits.',
        items: [
          { title: 'My Hero Academia', year: 2016, tmdbId: 65930, posterPath: 'https://image.tmdb.org/t/p/w342/phuYuzqWW9ru8EA3HVjE9W2Rr3M.jpg', kind: 'series', note: 'seasons 1 and 2 first' },
          { title: 'My Hero Academia: Two Heroes', year: 2018, tmdbId: 505262, posterPath: 'https://image.tmdb.org/t/p/w342/hC4nTxdhXqFWzgqynGvvXVMiMNp.jpg', kind: 'film', note: 'after season 2' },
          { title: 'My Hero Academia: Heroes Rising', year: 2019, tmdbId: 592350, posterPath: 'https://image.tmdb.org/t/p/w342/kpWsIkfXrnQ1pmR79qAHHq7DPxc.jpg', kind: 'film', note: 'during season 5' },
          { title: 'My Hero Academia: World Heroes\' Mission', year: 2021, tmdbId: 768744, posterPath: 'https://image.tmdb.org/t/p/w342/jzP5rPwwNqUGERlrUzKKljfyulf.jpg', kind: 'film', note: 'during season 5, before season 6' },
          { title: 'My Hero Academia: You\'re Next', year: 2024, tmdbId: 1159311, posterPath: 'https://image.tmdb.org/t/p/w342/1B38Y9KEkxImsZdTAAMKkABNGQE.jpg', kind: 'film', note: 'during season 7' },
          { title: 'My Hero Academia: Vigilantes', year: 2025, tmdbId: 280110, posterPath: 'https://image.tmdb.org/t/p/w342/iv0cXt6uJGlTryWZNQMGyum4Pme.jpg', kind: 'series', note: 'any time; set before the main story' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch My Hero Academia in?',
        a: [
          'The eight seasons in order, with the films as side stories: Two Heroes after season 2, Heroes Rising and World Heroes\' Mission during season 5, and You\'re Next during season 7. Vigilantes can be watched any time.',
        ],
      },
      {
        q: 'Are the My Hero Academia movies canon?',
        a: [
          'They are side stories rather than adaptations of the manga, with Kohei Horikoshi involved, and the series does not depend on them. They fit between seasons and can be skipped.',
        ],
      },
      {
        q: 'What is My Hero Academia: Vigilantes?',
        a: [
          'A spin-off series from 2025, set before the main story, about unlicensed heroes in the same world. It has its own cast and works on its own.',
        ],
      },
      {
        q: 'Is My Hero Academia over?',
        a: [
          'Yes. The eighth and final season ended in December 2025.',
        ],
      },
      {
        q: 'How long does it take to watch My Hero Academia?',
        a: [
          'About 68 hours for the eight seasons (170 episodes). The four films run 6 hours 55 minutes in total, and Vigilantes adds about 10 hours.',
        ],
      },
    ],
  },
  {
    slug: 'bleach-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/aXO5vBpGEl2xUfhJtZyLWeLY5ZJ.jpg',
    heroPosition: 'center 15%',
    franchise: 'Bleach',
    group: 'anime',
    title: 'Bleach watch order: the original series, Thousand-Year Blood War and the four movies',
    metaDescription:
      'How to watch Bleach in order: the original anime from 2004 to 2012, the Thousand-Year Blood War finale from 2022, and where the four movies fit.',
    h1: 'Bleach watch order',
    intro: [
      'Tite Kubo\'s story of Ichigo Kurosaki, a teenager who becomes a Soul Reaper: the original anime ran for 366 episodes from 2004 to 2012, and Thousand-Year Blood War (2022 to 2026) adapted the manga\'s final arc in four parts. Four films came out between 2006 and 2010.',
      'Watch the original series, then Thousand-Year Blood War. The films are side stories outside the main plot.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'The series includes Thousand-Year Blood War, which TMDB lists as its second season.',
        items: [
          { title: 'Bleach', year: 2004, tmdbId: 30984, posterPath: 'https://image.tmdb.org/t/p/w342/2EewmxXe72ogD0EaWM8gqa0ccIw.jpg', kind: 'series', note: 'the 2004 series, then Thousand-Year Blood War' },
        ],
      },
      {
        heading: 'The movies',
        blurb: 'Four side stories from the years of the original series. Optional, and in release order.',
        items: [
          { title: 'Bleach the Movie: Memories of Nobody', year: 2006, tmdbId: 15575, posterPath: 'https://image.tmdb.org/t/p/w342/1QXGWJ0bsmbMUDBXXfS1RnFadkS.jpg', kind: 'film' },
          { title: 'Bleach the Movie: The DiamondDust Rebellion', year: 2007, tmdbId: 17101, posterPath: 'https://image.tmdb.org/t/p/w342/1PV8OKvHSYvgmdVnU2wcuzQGthP.jpg', kind: 'film' },
          { title: 'Bleach the Movie: Fade to Black', year: 2008, tmdbId: 17165, posterPath: 'https://image.tmdb.org/t/p/w342/IfR2DrWLb26AAdQFwGkhvPTflX.jpg', kind: 'film' },
          { title: 'Bleach the Movie: Hell Verse', year: 2010, tmdbId: 73245, posterPath: 'https://image.tmdb.org/t/p/w342/pd7V5iCB19VBPJkihxFXFwSRW2M.jpg', kind: 'film' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Bleach in?',
        a: [
          'The original series (2004 to 2012), then Thousand-Year Blood War (2022 to 2026). The four movies are optional side stories you can watch along the way.',
        ],
      },
      {
        q: 'Do I need to watch the original Bleach before Thousand-Year Blood War?',
        a: [
          'Yes. Thousand-Year Blood War picks up where the original series ended, with the same characters, and adapts the final arc of the manga.',
        ],
      },
      {
        q: 'Are the Bleach movies canon?',
        a: [
          'No. All four are original side stories that sit outside the main plot, and nothing in the series depends on them.',
        ],
      },
      {
        q: 'Is Bleach finished?',
        a: [
          'The anime has adapted the whole manga. Thousand-Year Blood War ended with its fourth part, The Calamity, which began in July 2026.',
        ],
      },
      {
        q: 'How long does it take to watch Bleach?',
        a: [
          'About 165 hours for the original anime and Thousand-Year Blood War together (416 episodes). The four films run 6 hours 10 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'haikyu-watch-order',
    published: '2026-12-03',
    modified: '2026-12-16',
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/qI2O6WusL0PVHxb8DneKMynX22J.jpg',
    heroPosition: 'center 20%',
    franchise: 'Haikyu!!',
    group: 'anime',
    title: 'Haikyu!! watch order: the four seasons and The Dumpster Battle',
    metaDescription:
      'How to watch Haikyu!! in order: the four seasons from 2014 to 2020, then the film The Dumpster Battle (2024), with what comes next.',
    h1: 'Haikyu!! watch order',
    intro: [
      'Haruichi Furudate\'s volleyball story of Shoyo Hinata and the Karasuno High team: four seasons from 2014 to 2020, then the film Haikyu!! The Dumpster Battle (2024), the first of two films that finish the story.',
      'There is one order: the four seasons, then the film, which picks up after season 4.',
    ],
    sections: [
      {
        heading: 'In order',
        blurb: 'The series, then the film that continues it.',
        items: [
          { title: 'Haikyu!!', year: 2014, tmdbId: 60863, posterPath: 'https://image.tmdb.org/t/p/w342/8WEr48swcqe89Zsy5sdrGCASlIg.jpg', kind: 'series', note: 'four seasons' },
          { title: 'Haikyu!! The Dumpster Battle', year: 2024, tmdbId: 1012201, posterPath: 'https://image.tmdb.org/t/p/w342/ntRU0OA4etGGiMMmH1Yw0bnaMdW.jpg', kind: 'film', note: 'Karasuno against Nekoma; after season 4' },
        ],
      },
    ],
    hasAppTrack: true,
    faqs: [
      {
        q: 'What order should I watch Haikyu!! in?',
        a: [
          'The four seasons of Haikyu!! (2014 to 2020), then the film Haikyu!! The Dumpster Battle (2024).',
        ],
      },
      {
        q: 'Do I need to watch Haikyu!! before The Dumpster Battle?',
        a: [
          'Yes. The film continues straight from season 4, with the match between Karasuno and Nekoma that the series builds up to.',
        ],
      },
      {
        q: 'Are the other Haikyu!! movies worth watching?',
        a: [
          'The earlier Haikyu!! films are recaps of the TV seasons, so this order leaves them out. The Dumpster Battle is the one with new story.',
        ],
      },
      {
        q: 'Is there another Haikyu!! movie?',
        a: [
          'Yes. A second film, the end of the final arc, has been announced for 2027.',
        ],
      },
      {
        q: 'How long does it take to watch Haikyu!!?',
        a: [
          'About 34 hours for the four seasons (85 episodes), plus 1 hour 24 minutes for The Dumpster Battle.',
        ],
      },
    ],
  },
  {
    slug: 'narnia-watch-order',
    published: '2026-12-13',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/tuDhEdza074bA497bO9WFEPs6O6.jpg',
    heroPosition: 'center 30%',
    franchise: 'Narnia',
    group: 'fantasy',
    title: 'Narnia movies in order, before The Magician\'s Nephew',
    metaDescription: 'The Narnia movies in order: the three films, where The Magician\'s Nephew (2027) fits, the earlier TV versions and the order of the seven books.',
    h1: 'Narnia movies in order',
    intro: [
      'There are three Narnia films so far, from 2005 to 2010, and a fourth, The Magician\'s Nephew, arrives in 2027. Watch the three in release order: each one follows on from the one before.',
      'The Magician\'s Nephew goes back to the beginning of Narnia, before the wardrobe. You do not need the earlier films to start it.',
    ],
    sections: [
      {
        heading: 'The films, in release order',
        blurb: 'The three films from 2005 to 2010, then the new one.',
        items: [
          { title: 'The Lion, the Witch and the Wardrobe', year: 2005, tmdbId: 411, posterPath: 'https://image.tmdb.org/t/p/w342/iREd0rNCjYdf5Ar0vfaW32yrkm.jpg', kind: 'film' },
          { title: 'Prince Caspian', year: 2008, tmdbId: 2454, posterPath: 'https://image.tmdb.org/t/p/w342/qxz3WIyjZiSKUhaTIEJ3c1GcC9z.jpg', kind: 'film' },
          { title: 'The Voyage of the Dawn Treader', year: 2010, tmdbId: 10140, posterPath: 'https://image.tmdb.org/t/p/w342/pP27zlm9yeKrCeDZLFLP2HKELot.jpg', kind: 'film' },
          { title: 'The Magician\'s Nephew', year: 2027, tmdbId: 1147572, posterPath: 'https://image.tmdb.org/t/p/w342/yrqR0qquy4JOfqZCsFJV7vJoOSh.jpg', kind: 'film', note: 'set before the other films; in cinemas February 2027' },
        ],
      },
      {
        heading: 'The earlier TV versions, optional',
        blurb: 'Older tellings of the same books, separate from the films.',
        items: [
          { title: 'The Lion, the Witch and the Wardrobe', year: 1979, tmdbId: 40611, posterPath: 'https://image.tmdb.org/t/p/w342/5ebzw3VOkceR4gq9w3ZQ5nptOS4.jpg', kind: 'special', note: 'animated' },
          { title: 'The Chronicles of Narnia', year: 1988, tmdbId: 13793, posterPath: 'https://image.tmdb.org/t/p/w342/pfAFIkQd9MD4KDxlElCVSNKwnaR.jpg', kind: 'series', note: 'BBC, adapts four of the books' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does Narnia: The Magician\'s Nephew come out?',
        a: [
          'In cinemas on February 12, 2027 in the US and the UK, and on Netflix on April 2, 2027.',
        ],
      },
      {
        q: 'What order are the Narnia books in?',
        a: [
          'By publication: The Lion, the Witch and the Wardrobe; Prince Caspian; The Voyage of the Dawn Treader; The Silver Chair; The Horse and His Boy; The Magician\'s Nephew; The Last Battle.',
          'By story: The Magician\'s Nephew; The Lion, the Witch and the Wardrobe; The Horse and His Boy; Prince Caspian; The Voyage of the Dawn Treader; The Silver Chair; The Last Battle.',
        ],
      },
      {
        q: 'Should I watch The Magician\'s Nephew first?',
        a: [
          'You can, since its story comes first. If you already plan to watch the older films, they stand on their own and can be watched before or after it.',
        ],
      },
      {
        q: 'How long are the Narnia movies?',
        a: [
          'The three films out so far run 6 hours 46 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'monsterverse-watch-order',
    published: '2026-12-13',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/gvLG3Fnznkxl4SmYfcK8gUuqxM8.jpg',
    heroPosition: 'center 8%',
    franchise: 'MonsterVerse',
    group: 'scifi',
    title: 'Godzilla x Kong movies in order: the MonsterVerse',
    metaDescription: 'The MonsterVerse in release and story order: every Godzilla and Kong film, Monarch and Skull Island, up to Godzilla x Kong: Supernova (2027).',
    h1: 'MonsterVerse movies in order',
    intro: [
      'The MonsterVerse is the American Godzilla and Kong story that began in 2014. Release order is the easiest way in.',
      'Story order moves Kong: Skull Island, set in 1973, to the front. The Japanese Godzilla films are a separate continuity and are not listed here.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'Films and series in the order they came out.',
        items: [
          { title: 'Godzilla', year: 2014, tmdbId: 124905, posterPath: 'https://image.tmdb.org/t/p/w342/tphkjmQq8WebuVwNXelmjLUXuPJ.jpg', kind: 'film' },
          { title: 'Kong: Skull Island', year: 2017, tmdbId: 293167, posterPath: 'https://image.tmdb.org/t/p/w342/r2517Vz9EhDhj88qwbDVj8DCRZN.jpg', kind: 'film' },
          { title: 'Godzilla: King of the Monsters', year: 2019, tmdbId: 373571, posterPath: 'https://image.tmdb.org/t/p/w342/mzOHg7Q5q9yUmY0b9Esu8Qe6Nnm.jpg', kind: 'film' },
          { title: 'Godzilla vs. Kong', year: 2021, tmdbId: 399566, posterPath: 'https://image.tmdb.org/t/p/w342/pgqgaUx1cJb5oZQQ5v0tNARCeBp.jpg', kind: 'film' },
          { title: 'Skull Island', year: 2023, tmdbId: 117678, posterPath: 'https://image.tmdb.org/t/p/w342/8XApFlqookjHKWuScJgUoWnpFt8.jpg', kind: 'series', note: 'animated' },
          { title: 'Monarch: Legacy of Monsters', year: 2023, tmdbId: 202411, posterPath: 'https://image.tmdb.org/t/p/w342/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg', kind: 'series' },
          { title: 'Godzilla x Kong: The New Empire', year: 2024, tmdbId: 823464, posterPath: 'https://image.tmdb.org/t/p/w342/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg', kind: 'film' },
          { title: 'Godzilla x Kong: Supernova', year: 2027, tmdbId: 1288438, posterPath: 'https://image.tmdb.org/t/p/w342/te3tfcwTadbDU3sCo72fBbOgbtH.jpg', kind: 'film', note: 'in cinemas March 2027' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The same titles, arranged by when they take place.',
        items: [
          { title: 'Kong: Skull Island', year: 2017, tmdbId: 293167, posterPath: 'https://image.tmdb.org/t/p/w342/r2517Vz9EhDhj88qwbDVj8DCRZN.jpg', kind: 'film', note: 'set in 1973' },
          { title: 'Skull Island', year: 2023, tmdbId: 117678, posterPath: 'https://image.tmdb.org/t/p/w342/8XApFlqookjHKWuScJgUoWnpFt8.jpg', kind: 'series', note: 'animated, after Kong: Skull Island' },
          { title: 'Godzilla', year: 2014, tmdbId: 124905, posterPath: 'https://image.tmdb.org/t/p/w342/tphkjmQq8WebuVwNXelmjLUXuPJ.jpg', kind: 'film' },
          { title: 'Monarch: Legacy of Monsters', year: 2023, tmdbId: 202411, posterPath: 'https://image.tmdb.org/t/p/w342/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg', kind: 'series', note: 'after Godzilla, with flashbacks to the 1950s' },
          { title: 'Godzilla: King of the Monsters', year: 2019, tmdbId: 373571, posterPath: 'https://image.tmdb.org/t/p/w342/mzOHg7Q5q9yUmY0b9Esu8Qe6Nnm.jpg', kind: 'film' },
          { title: 'Godzilla vs. Kong', year: 2021, tmdbId: 399566, posterPath: 'https://image.tmdb.org/t/p/w342/pgqgaUx1cJb5oZQQ5v0tNARCeBp.jpg', kind: 'film' },
          { title: 'Godzilla x Kong: The New Empire', year: 2024, tmdbId: 823464, posterPath: 'https://image.tmdb.org/t/p/w342/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg', kind: 'film' },
          { title: 'Godzilla x Kong: Supernova', year: 2027, tmdbId: 1288438, posterPath: 'https://image.tmdb.org/t/p/w342/te3tfcwTadbDU3sCo72fBbOgbtH.jpg', kind: 'film', note: 'in cinemas March 2027' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to watch Monarch: Legacy of Monsters?',
        a: [
          'Not to follow the films. The series fills in the history of Monarch, the organisation that appears in them.',
        ],
      },
      {
        q: 'When does Godzilla x Kong: Supernova come out?',
        a: [
          'March 26, 2027 in the US and the UK.',
        ],
      },
      {
        q: 'Are the Japanese Godzilla films part of the MonsterVerse?',
        a: [
          'No. Films such as Shin Godzilla and Godzilla Minus One are made in Japan and tell their own stories.',
        ],
      },
      {
        q: 'How long are the MonsterVerse movies?',
        a: [
          'The five films out so far run 10 hours 2 minutes in total. The first two seasons of Monarch: Legacy of Monsters add about 16 hours and Skull Island about 3 hours.',
        ],
      },
    ],
  },
  {
    slug: 'shrek-watch-order',
    published: '2026-12-13',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/b33E34IywGC4NWYY3G1ck7uehNF.jpg',
    heroPosition: 'center 30%',
    franchise: 'Shrek',
    group: 'family',
    title: 'Shrek movies in order, with Puss in Boots and Shrek 5',
    metaDescription: 'The Shrek movies in order: the four films, both Puss in Boots films, the TV specials and series, and where Shrek 5 (2027) fits.',
    h1: 'Shrek movies in order',
    intro: [
      'Four Shrek films, two Puss in Boots films and a fifth Shrek on the way in 2027. Release order works for all of them.',
      'For the main story, watch the four Shrek films. The Puss in Boots films follow the cat on his own and can be watched as side stories.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'Every film, in the order they came out.',
        items: [
          { title: 'Shrek', year: 2001, tmdbId: 808, posterPath: 'https://image.tmdb.org/t/p/w342/zscUsmzDJFZjUY8f8BQqMSWlmNQ.jpg', kind: 'film' },
          { title: 'Shrek 2', year: 2004, tmdbId: 809, posterPath: 'https://image.tmdb.org/t/p/w342/2yYP0PQjG8zVqturh1BAqu2Tixl.jpg', kind: 'film' },
          { title: 'Shrek the Third', year: 2007, tmdbId: 810, posterPath: 'https://image.tmdb.org/t/p/w342/n4SexGGQzI26E269tfpa80MZaGV.jpg', kind: 'film' },
          { title: 'Shrek Forever After', year: 2010, tmdbId: 10192, posterPath: 'https://image.tmdb.org/t/p/w342/6HrfPZtKcGmX2tUWW3cnciZTaSD.jpg', kind: 'film' },
          { title: 'Puss in Boots', year: 2011, tmdbId: 417859, posterPath: 'https://image.tmdb.org/t/p/w342/7a5Jzjr9TmffGy76y1SZhn3sCiz.jpg', kind: 'film', note: 'side story, before Puss meets Shrek' },
          { title: 'Puss in Boots: The Last Wish', year: 2022, tmdbId: 315162, posterPath: 'https://image.tmdb.org/t/p/w342/kuf6dutpsT0vSVehic3EZIqkOBt.jpg', kind: 'film', note: 'side story, after the four Shrek films' },
          { title: 'Shrek 5', year: 2027, tmdbId: 421892, posterPath: 'https://image.tmdb.org/t/p/w342/8XwmMjwiQ91Rm0eU4AcxyFA3XUZ.jpg', kind: 'film', note: 'in cinemas June 2027' },
        ],
      },
      {
        heading: 'Specials and series, optional',
        blurb: 'Extras for after the films.',
        items: [
          { title: 'Shrek the Halls', year: 2007, tmdbId: 13394, posterPath: 'https://image.tmdb.org/t/p/w342/nBfeTZ5ftAbkZXCnGMaCsiA3vOa.jpg', kind: 'special', note: 'Christmas' },
          { title: 'Scared Shrekless', year: 2010, tmdbId: 48466, posterPath: 'https://image.tmdb.org/t/p/w342/aAQQJhX8NqKZ7ZNDUPQQKi1wK8h.jpg', kind: 'special', note: 'Halloween' },
          { title: 'The Adventures of Puss in Boots', year: 2015, tmdbId: 61886, posterPath: 'https://image.tmdb.org/t/p/w342/uHpUlyWCqXXUDY7zekQdJmf6QkP.jpg', kind: 'series' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does Shrek 5 come out?',
        a: [
          'June 30, 2027 in the US and the UK.',
        ],
      },
      {
        q: 'Where does Puss in Boots fit with Shrek?',
        a: [
          'Puss in Boots (2011) tells his life before he meets Shrek in Shrek 2. The Last Wish (2022) takes place after the four Shrek films.',
        ],
      },
      {
        q: 'What should I watch before Shrek 5?',
        a: [
          'The four Shrek films, in release order. The two Puss in Boots films are optional.',
        ],
      },
      {
        q: 'How long are the Shrek movies?',
        a: [
          'The four Shrek films run 6 hours 8 minutes in total, or 9 hours 21 minutes with the two Puss in Boots films.',
        ],
      },
    ],
  },
  {
    slug: 'hunger-games-watch-order',
    published: '2026-12-13',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/aqFZcr2dxSZ2UwWSo1WC6C0rwDf.jpg',
    heroPosition: 'center 30%',
    franchise: 'The Hunger Games',
    group: 'fantasy',
    title: 'Hunger Games movies in order, with Sunrise on the Reaping',
    metaDescription: 'The Hunger Games movies in release order and story order, including The Ballad of Songbirds & Snakes and Sunrise on the Reaping.',
    h1: 'Hunger Games movies in order',
    intro: [
      'There are six Hunger Games films. The first four follow Katniss Everdeen; the two made after them go back in time.',
      'Watch in release order the first time: the prequels are richer once you know how Katniss’s story ends.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The recommended way through.',
        items: [
          { title: 'The Hunger Games', year: 2012, tmdbId: 70160, posterPath: 'https://image.tmdb.org/t/p/w342/apa5G43Hha7kH7wJG0gkkHT7FA9.jpg', kind: 'film' },
          { title: 'Catching Fire', year: 2013, tmdbId: 101299, posterPath: 'https://image.tmdb.org/t/p/w342/vrQHDXjVmbYzadOXQ0UaObunoy2.jpg', kind: 'film' },
          { title: 'Mockingjay, Part 1', year: 2014, tmdbId: 131631, posterPath: 'https://image.tmdb.org/t/p/w342/4FAA18ZIja70d1Tu5hr5cj2q1sB.jpg', kind: 'film' },
          { title: 'Mockingjay, Part 2', year: 2015, tmdbId: 131634, posterPath: 'https://image.tmdb.org/t/p/w342/lImKHDfExAulp16grYm8zD5eONE.jpg', kind: 'film' },
          { title: 'The Ballad of Songbirds & Snakes', year: 2023, tmdbId: 695721, posterPath: 'https://image.tmdb.org/t/p/w342/mBaXZ95R2OxueZhvQbcEWy2DqyO.jpg', kind: 'film' },
          { title: 'Sunrise on the Reaping', year: 2026, tmdbId: 1300968, posterPath: 'https://image.tmdb.org/t/p/w342/5ffVOGY3x3Sn3jovzvycJeizpks.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'For a rewatch: the films arranged by when they take place.',
        items: [
          { title: 'The Ballad of Songbirds & Snakes', year: 2023, tmdbId: 695721, posterPath: 'https://image.tmdb.org/t/p/w342/mBaXZ95R2OxueZhvQbcEWy2DqyO.jpg', kind: 'film', note: '64 years before the first film' },
          { title: 'Sunrise on the Reaping', year: 2026, tmdbId: 1300968, posterPath: 'https://image.tmdb.org/t/p/w342/5ffVOGY3x3Sn3jovzvycJeizpks.jpg', kind: 'film', note: '24 years before the first film, follows Haymitch' },
          { title: 'The Hunger Games', year: 2012, tmdbId: 70160, posterPath: 'https://image.tmdb.org/t/p/w342/apa5G43Hha7kH7wJG0gkkHT7FA9.jpg', kind: 'film' },
          { title: 'Catching Fire', year: 2013, tmdbId: 101299, posterPath: 'https://image.tmdb.org/t/p/w342/vrQHDXjVmbYzadOXQ0UaObunoy2.jpg', kind: 'film' },
          { title: 'Mockingjay, Part 1', year: 2014, tmdbId: 131631, posterPath: 'https://image.tmdb.org/t/p/w342/4FAA18ZIja70d1Tu5hr5cj2q1sB.jpg', kind: 'film' },
          { title: 'Mockingjay, Part 2', year: 2015, tmdbId: 131634, posterPath: 'https://image.tmdb.org/t/p/w342/lImKHDfExAulp16grYm8zD5eONE.jpg', kind: 'film' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I watch the prequels first?',
        a: [
          'It is better not to on a first watch. They were made for people who know the original films, and meeting those characters young means more afterwards.',
        ],
      },
      {
        q: 'What is Sunrise on the Reaping about?',
        a: [
          'It follows a young Haymitch Abernathy in the 50th Hunger Games, 24 years before the first film.',
        ],
      },
      {
        q: 'When did Sunrise on the Reaping come out?',
        a: [
          'It opened in US cinemas on November 20, 2026.',
        ],
      },
      {
        q: 'How long are the Hunger Games movies?',
        a: [
          'The six films run 14 hours 24 minutes in total. The four Katniss films alone run 9 hours 8 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'ice-age-watch-order',
    published: '2026-12-13',
    modified: '2026-12-13',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/rBEH34dgPMy1WuqZ0AFXR2ThmNo.jpg',
    heroPosition: 'center 22%',
    franchise: 'Ice Age',
    group: 'family',
    title: 'Ice Age movies in order, before Ice Age: Boiling Point',
    metaDescription: 'The Ice Age movies in order: the five films, the Buck Wild spin-off, the TV specials and Scrat Tales, and where Ice Age: Boiling Point (2027) fits.',
    h1: 'Ice Age movies in order',
    intro: [
      'Five Ice Age films from 2002 to 2016, a spin-off in 2022 and a sixth film, Ice Age: Boiling Point, in 2027. Release order is the way to watch them.',
      'The Ice Age Adventures of Buck Wild is a side story about Buck, Crash and Eddie, and it is optional.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'Every film in the order it came out, then the new one.',
        items: [
          { title: 'Ice Age', year: 2002, tmdbId: 425, posterPath: 'https://image.tmdb.org/t/p/w342/gLhHHZUzeseRXShoDyC4VqLgsNv.jpg', kind: 'film' },
          { title: 'Ice Age: The Meltdown', year: 2006, tmdbId: 950, posterPath: 'https://image.tmdb.org/t/p/w342/zDduhCHasKQ9YOTvlOreHem7Wbi.jpg', kind: 'film' },
          { title: 'Ice Age: Dawn of the Dinosaurs', year: 2009, tmdbId: 8355, posterPath: 'https://image.tmdb.org/t/p/w342/cXOLaxcNjNAYmEx1trZxOTKhK3Q.jpg', kind: 'film' },
          { title: 'Ice Age: Continental Drift', year: 2012, tmdbId: 57800, posterPath: 'https://image.tmdb.org/t/p/w342/dfp1BZF7FxbBUyzHvMOI9t8NWDD.jpg', kind: 'film' },
          { title: 'Ice Age: Collision Course', year: 2016, tmdbId: 278154, posterPath: 'https://image.tmdb.org/t/p/w342/tFzUkdhPOForVrEfvxydXfPLrZR.jpg', kind: 'film' },
          { title: 'The Ice Age Adventures of Buck Wild', year: 2022, tmdbId: 774825, posterPath: 'https://image.tmdb.org/t/p/w342/9ginbMWmt9y7PIHW1c9hnbIVWPm.jpg', kind: 'film', note: 'side story with Buck, Crash and Eddie' },
          { title: 'Ice Age: Boiling Point', year: 2027, tmdbId: 1384758, posterPath: 'https://image.tmdb.org/t/p/w342/h90ZGL00jrbCIwRoQJ86xN8Wdov.jpg', kind: 'film', note: 'in cinemas February 2027' },
        ],
      },
      {
        heading: 'Specials and series, optional',
        blurb: 'Short extras for after the films.',
        items: [
          { title: 'Ice Age: A Mammoth Christmas', year: 2011, tmdbId: 79218, posterPath: 'https://image.tmdb.org/t/p/w342/ue5417HaDcvgMDusryenwwwZARq.jpg', kind: 'special', note: 'Christmas' },
          { title: 'Ice Age: The Great Egg-Scapade', year: 2016, tmdbId: 387893, posterPath: 'https://image.tmdb.org/t/p/w342/ysQqYp9G37Q114Nc6uvCHbDmaj6.jpg', kind: 'special', note: 'Easter' },
          { title: 'Ice Age: Scrat Tales', year: 2022, tmdbId: 158307, posterPath: 'https://image.tmdb.org/t/p/w342/mTfYwY7DELH08SeO8LyUMe9Tvfr.jpg', kind: 'series', note: 'Scrat and Baby Scrat' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does Ice Age: Boiling Point come out?',
        a: [
          'In cinemas on February 5, 2027 in the US and the UK.',
        ],
      },
      {
        q: 'Do I need to watch Buck Wild?',
        a: [
          'No. It is a side story about Buck, Crash and Eddie, released in 2022 after the five main films.',
        ],
      },
      {
        q: 'How long are the Ice Age movies?',
        a: [
          'The five main films run 7 hours 29 minutes in total, or 8 hours 51 minutes with Buck Wild.',
        ],
      },
    ],
  },
  {
    slug: 'sonic-watch-order',
    published: '2026-12-13',
    modified: '2026-12-13',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg',
    heroPosition: 'center 30%',
    franchise: 'Sonic the Hedgehog',
    group: 'family',
    title: 'Sonic movies in order, with Knuckles and Sonic 4',
    metaDescription: 'The Sonic the Hedgehog movies in order: the three films, where the Knuckles series fits, and when Sonic the Hedgehog 4 (2027) comes out.',
    h1: 'Sonic movies in order',
    intro: [
      'Three Sonic the Hedgehog films from 2020 to 2024, a six-episode Knuckles series and a fourth film in 2027. Release order is also story order.',
      'Knuckles is optional: it follows Knuckles and Wade between Sonic the Hedgehog 2 and Sonic the Hedgehog 3.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films and the series in the order they came out.',
        items: [
          { title: 'Sonic the Hedgehog', year: 2020, tmdbId: 454626, posterPath: 'https://image.tmdb.org/t/p/w342/aQvJ5WPzZgYVDrxLX4R6cLJCEaQ.jpg', kind: 'film' },
          { title: 'Sonic the Hedgehog 2', year: 2022, tmdbId: 675353, posterPath: 'https://image.tmdb.org/t/p/w342/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg', kind: 'film' },
          { title: 'Knuckles', year: 2024, tmdbId: 158300, posterPath: 'https://image.tmdb.org/t/p/w342/sK6Nr6KNUA4WlAHyNBTioz9FK87.jpg', kind: 'series', note: 'set between Sonic 2 and Sonic 3' },
          { title: 'Sonic the Hedgehog 3', year: 2024, tmdbId: 939243, posterPath: 'https://image.tmdb.org/t/p/w342/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg', kind: 'film' },
          { title: 'Sonic the Hedgehog 4', year: 2027, tmdbId: 1401586, posterPath: 'https://image.tmdb.org/t/p/w342/fszzCq8FHAw0Z5aTu9EuRtcpDuP.jpg', kind: 'film', note: 'in cinemas March 2027' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does Sonic the Hedgehog 4 come out?',
        a: [
          'In cinemas on March 19, 2027 in the US and the UK.',
        ],
      },
      {
        q: 'Do I need to watch Knuckles before Sonic 3?',
        a: [
          'It is optional: a six-episode spin-off that follows Knuckles and Wade between Sonic the Hedgehog 2 and Sonic the Hedgehog 3.',
        ],
      },
      {
        q: 'How long are the Sonic movies?',
        a: [
          'The three films run 5 hours 32 minutes in total, plus the six episodes of Knuckles.',
        ],
      },
    ],
  },
  {
    slug: 'spider-man-watch-order',
    published: '2026-12-13',
    modified: '2026-12-13',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/jHxCeXnSchAuwHnmVatTgqMYdX8.jpg',
    heroPosition: 'center 15%',
    franchise: 'Spider-Man',
    group: 'superhero',
    title: 'Spider-Man movies in order, before Beyond the Spider-Verse',
    metaDescription: 'The Spider-Man movies in release order, from Tobey Maguire to Tom Holland and the animated Spider-Verse films, plus Tom Holland\'s Marvel appearances in order.',
    h1: 'Spider-Man movies in order',
    intro: [
      'The films on this page follow three live-action Spider-Men, Tobey Maguire from 2002, Andrew Garfield from 2012 and Tom Holland from 2016, plus Miles Morales in the animated Spider-Verse films.',
      'Release order works best. Each actor\'s films tell their own story until No Way Home brings the three Spider-Men together.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The live-action and Spider-Verse films in the order they came out.',
        items: [
          { title: 'Spider-Man', year: 2002, tmdbId: 557, posterPath: 'https://image.tmdb.org/t/p/w342/or6XJBVpcEbIkma0V9zshnbEtx4.jpg', kind: 'film', note: 'Tobey Maguire' },
          { title: 'Spider-Man 2', year: 2004, tmdbId: 558, posterPath: 'https://image.tmdb.org/t/p/w342/aGuvNAaaZuWXYQQ6N2v7DeuP6mB.jpg', kind: 'film' },
          { title: 'Spider-Man 3', year: 2007, tmdbId: 559, posterPath: 'https://image.tmdb.org/t/p/w342/qFmwhVUoUSXjkKRmca5yGDEXBIj.jpg', kind: 'film' },
          { title: 'The Amazing Spider-Man', year: 2012, tmdbId: 1930, posterPath: 'https://image.tmdb.org/t/p/w342/3zbb5XD0hEA8IpAcUmv1J9Rej3B.jpg', kind: 'film', note: 'Andrew Garfield' },
          { title: 'The Amazing Spider-Man 2', year: 2014, tmdbId: 102382, posterPath: 'https://image.tmdb.org/t/p/w342/bU7nTmvmy0h3VUP01v1T2imgH6N.jpg', kind: 'film' },
          { title: 'Spider-Man: Homecoming', year: 2017, tmdbId: 315635, posterPath: 'https://image.tmdb.org/t/p/w342/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg', kind: 'film', note: 'Tom Holland' },
          { title: 'Spider-Man: Into the Spider-Verse', year: 2018, tmdbId: 324857, posterPath: 'https://image.tmdb.org/t/p/w342/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg', kind: 'film', note: 'animated, Miles Morales' },
          { title: 'Spider-Man: Far From Home', year: 2019, tmdbId: 429617, posterPath: 'https://image.tmdb.org/t/p/w342/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg', kind: 'film' },
          { title: 'Spider-Man: No Way Home', year: 2021, tmdbId: 634649, posterPath: 'https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', kind: 'film' },
          { title: 'Spider-Man: Across the Spider-Verse', year: 2023, tmdbId: 569094, posterPath: 'https://image.tmdb.org/t/p/w342/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', kind: 'film', note: 'animated, Miles Morales' },
          { title: 'Spider-Man: Brand New Day', year: 2026, tmdbId: 969681, posterPath: 'https://image.tmdb.org/t/p/w342/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg', kind: 'film' },
          { title: 'Spider-Man: Beyond the Spider-Verse', year: 2027, tmdbId: 911916, posterPath: 'https://image.tmdb.org/t/p/w342/p5vmsLS98qZXWzsHt18O1nDFWxQ.jpg', kind: 'film', note: 'animated; in cinemas June 2027' },
        ],
      },
      {
        heading: 'Tom Holland\'s Spider-Man, with his Marvel appearances',
        blurb: 'His films as Spider-Man so far, in release order.',
        items: [
          { title: 'Captain America: Civil War', year: 2016, tmdbId: 271110, posterPath: 'https://image.tmdb.org/t/p/w342/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg', kind: 'film' },
          { title: 'Spider-Man: Homecoming', year: 2017, tmdbId: 315635, posterPath: 'https://image.tmdb.org/t/p/w342/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg', kind: 'film' },
          { title: 'Avengers: Infinity War', year: 2018, tmdbId: 299536, posterPath: 'https://image.tmdb.org/t/p/w342/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', kind: 'film' },
          { title: 'Avengers: Endgame', year: 2019, tmdbId: 299534, posterPath: 'https://image.tmdb.org/t/p/w342/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg', kind: 'film' },
          { title: 'Spider-Man: Far From Home', year: 2019, tmdbId: 429617, posterPath: 'https://image.tmdb.org/t/p/w342/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg', kind: 'film' },
          { title: 'Spider-Man: No Way Home', year: 2021, tmdbId: 634649, posterPath: 'https://image.tmdb.org/t/p/w342/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', kind: 'film' },
          { title: 'Spider-Man: Brand New Day', year: 2026, tmdbId: 969681, posterPath: 'https://image.tmdb.org/t/p/w342/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg', kind: 'film' },
        ],
      },
    ],
    related: [
      { href: '/marvel-watch-order', label: 'Marvel watch order, where Tom Holland\'s Spider-Man belongs' },
    ],
    faqs: [
      {
        q: 'What order should I watch the Spider-Man movies in?',
        a: [
          'Release order: the three Tobey Maguire films, the two Andrew Garfield films, then Tom Holland\'s, with the animated Spider-Verse films where they came out.',
        ],
      },
      {
        q: 'Should I watch the older Spider-Man movies before No Way Home?',
        a: [
          'Yes, if you can. No Way Home brings back Tobey Maguire\'s and Andrew Garfield\'s Spider-Men, along with villains from their films such as Willem Dafoe\'s Green Goblin, Alfred Molina\'s Doc Ock and Jamie Foxx\'s Electro.',
        ],
      },
      {
        q: 'Are the Venom movies part of the Spider-Man movies?',
        a: [
          'They are separate Sony Pictures films built around Spider-Man villains and side characters: Venom (2018), Venom: Let There Be Carnage (2021), Morbius (2022), Madame Web (2024), Venom: The Last Dance (2024) and Kraven the Hunter (2024). They are not on this list.',
        ],
      },
      {
        q: 'When does Spider-Man: Beyond the Spider-Verse come out?',
        a: [
          'In cinemas on June 18, 2027 in the US and the UK.',
        ],
      },
      {
        q: 'How long are the Spider-Man movies?',
        a: [
          'The 11 films out so far run 24 hours 36 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'a-quiet-place-watch-order',
    published: '2026-12-13',
    modified: '2026-12-13',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/nHRUtBwFNnNN70vcQ7lAsjc2T6S.jpg',
    heroPosition: 'center 38%',
    franchise: 'A Quiet Place',
    group: 'horror',
    title: 'A Quiet Place movies in order, before Part III',
    metaDescription: 'The A Quiet Place movies in release order and story order, from A Quiet Place to the Day One prequel, and when A Quiet Place Part III (2027) comes out.',
    h1: 'A Quiet Place movies in order',
    intro: [
      'Three A Quiet Place films so far, from 2018 to 2024, and a fourth, A Quiet Place Part III, in 2027. The first two follow the Abbott family; Day One is a prequel with new characters.',
      'Watch in release order the first time. Story order puts Day One first.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'A Quiet Place', year: 2018, tmdbId: 447332, posterPath: 'https://image.tmdb.org/t/p/w342/nAU74GmpUk7t5iklEp3bufwDq4n.jpg', kind: 'film' },
          { title: 'A Quiet Place Part II', year: 2021, tmdbId: 520763, posterPath: 'https://image.tmdb.org/t/p/w342/4q2hz2m8hubgvijz8Ez0T2Os2Yv.jpg', kind: 'film' },
          { title: 'A Quiet Place: Day One', year: 2024, tmdbId: 762441, posterPath: 'https://image.tmdb.org/t/p/w342/hU42CRk14JuPEdqZG3AWmagiPAP.jpg', kind: 'film', note: 'prequel, the day the invasion begins' },
          { title: 'A Quiet Place Part III', year: 2027, tmdbId: 1324923, posterPath: 'https://image.tmdb.org/t/p/w342/rRlvqMSEymPOAyaadI0QBwzAGXk.jpg', kind: 'film', note: 'in cinemas July 2027' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The released films by when they take place. Where Part III fits has not been announced.',
        items: [
          { title: 'A Quiet Place: Day One', year: 2024, tmdbId: 762441, posterPath: 'https://image.tmdb.org/t/p/w342/hU42CRk14JuPEdqZG3AWmagiPAP.jpg', kind: 'film', note: 'the day the invasion begins' },
          { title: 'A Quiet Place', year: 2018, tmdbId: 447332, posterPath: 'https://image.tmdb.org/t/p/w342/nAU74GmpUk7t5iklEp3bufwDq4n.jpg', kind: 'film' },
          { title: 'A Quiet Place Part II', year: 2021, tmdbId: 520763, posterPath: 'https://image.tmdb.org/t/p/w342/4q2hz2m8hubgvijz8Ez0T2Os2Yv.jpg', kind: 'film', note: 'follows straight on from the first film' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I watch A Quiet Place: Day One first?',
        a: [
          'Not on a first watch. It was made after the first two films and follows new characters, so release order works best. For a rewatch, story order puts it first.',
        ],
      },
      {
        q: 'When does A Quiet Place Part III come out?',
        a: [
          'In US cinemas on July 30, 2027.',
        ],
      },
      {
        q: 'How long are the A Quiet Place movies?',
        a: [
          'The three films out so far run 4 hours 48 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'jumanji-watch-order',
    published: '2026-12-16',
    modified: '2026-12-26',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/vaYfhMuwFwsMqyMnu9amtS9hUHE.jpg',
    heroPosition: 'center 8%',
    franchise: 'Jumanji',
    group: 'action',
    title: 'Jumanji movies in order: all four films',
    metaDescription: 'The Jumanji movies in order, from the 1995 original with Robin Williams to Jumanji: Open World, in cinemas since December 2026, and which ones to watch before it.',
    h1: 'Jumanji movies in order',
    intro: [
      'Four Jumanji films from 1995 to 2026. Release order is also story order.',
      'The 1995 film, with Robin Williams, is about a board game that lets the jungle into a house. From Welcome to the Jungle on, it is a video game, and the same four players return in each film.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'Jumanji', year: 1995, tmdbId: 8844, posterPath: 'https://image.tmdb.org/t/p/w342/bdHG5Mo83VPobeZZdlSz0Y7HQHB.jpg', kind: 'film', note: 'Robin Williams; the board game' },
          { title: 'Jumanji: Welcome to the Jungle', year: 2017, tmdbId: 353486, posterPath: 'https://image.tmdb.org/t/p/w342/pSgXKPU5h6U89ipF7HBYajvYt7j.jpg', kind: 'film', note: 'the video game; new players' },
          { title: 'Jumanji: The Next Level', year: 2019, tmdbId: 512200, posterPath: 'https://image.tmdb.org/t/p/w342/2RyMYPKmlUcT4BkVmPIOUV4X2iC.jpg', kind: 'film', note: 'follows straight on from Welcome to the Jungle' },
          { title: 'Jumanji: Open World', year: 2026, tmdbId: 1260649, posterPath: 'https://image.tmdb.org/t/p/w342/ntjF2gemedf3ZcWzARGt6cuZlnJ.jpg', kind: 'film', note: 'in cinemas since December 2026' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What should I watch before Jumanji: Open World?',
        a: [
          'Welcome to the Jungle (2017) and The Next Level (2019). Open World brings back the same players and the same game characters. The 1995 film is optional.',
        ],
      },
      {
        q: 'When did Jumanji: Open World come out?',
        a: [
          'It is out now. It opened in the UK on December 23, 2026, and in the US on December 25.',
        ],
      },
      {
        q: 'Is the 1995 Jumanji connected to the newer films?',
        a: [
          'Yes, loosely. It is the same game, which turns itself from a board game into a video game at the start of Welcome to the Jungle. The main characters are different, so you can start with either film.',
        ],
      },
      {
        q: 'Is Zathura a Jumanji movie?',
        a: [
          'Not by name. Zathura: A Space Adventure (2005) is based on a picture book by Chris Van Allsburg, who also wrote Jumanji, and has the same idea with a space board game. None of the Jumanji films depend on it.',
        ],
      },
      {
        q: 'How long are the Jumanji movies?',
        a: [
          'The three films from 1995 to 2019 run 5 hours 46 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'toy-story-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/wE5JGzujfvDPMIfFjJyrhXFjZLc.jpg',
    heroPosition: 'center 72%',
    franchise: 'Toy Story',
    group: 'family',
    title: 'Toy Story movies in order, with Lightyear and the specials',
    metaDescription: 'The Toy Story movies in order, from 1995 to Toy Story 5 (2026), where the two TV specials fit, and whether Lightyear is part of the story.',
    h1: 'Toy Story movies in order',
    intro: [
      'Five Toy Story films from 1995 to 2026. Release order is also story order: the toys belong to Andy in the first three and to Bonnie after that.',
      'Two short TV specials fit between Toy Story 3 and Toy Story 4. Lightyear is a separate story and can be watched at any point.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The five films in the order they came out.',
        items: [
          { title: 'Toy Story', year: 1995, tmdbId: 862, posterPath: 'https://image.tmdb.org/t/p/w342/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg', kind: 'film' },
          { title: 'Toy Story 2', year: 1999, tmdbId: 863, posterPath: 'https://image.tmdb.org/t/p/w342/4rbcp3ng8n1MKHjpeqW0L7Fnpzz.jpg', kind: 'film' },
          { title: 'Toy Story 3', year: 2010, tmdbId: 10193, posterPath: 'https://image.tmdb.org/t/p/w342/AbbXspMOwdvwWZgVN0nabZq03Ec.jpg', kind: 'film' },
          { title: 'Toy Story 4', year: 2019, tmdbId: 301528, posterPath: 'https://image.tmdb.org/t/p/w342/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg', kind: 'film' },
          { title: 'Toy Story 5', year: 2026, tmdbId: 1084244, posterPath: 'https://image.tmdb.org/t/p/w342/sfQtVlIHljToOwYjhe21KPGzZWK.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Specials and spin-off, optional',
        blurb: 'Two 22-minute specials set after Toy Story 3, then the Buzz Lightyear film.',
        items: [
          { title: 'Toy Story of Terror!', year: 2013, tmdbId: 213121, posterPath: 'https://image.tmdb.org/t/p/w342/oPBEnNP4Fg4gv9c0KBhchmtoG4H.jpg', kind: 'special', note: 'between Toy Story 3 and 4' },
          { title: 'Toy Story That Time Forgot', year: 2014, tmdbId: 256835, posterPath: 'https://image.tmdb.org/t/p/w342/kVOaFo8RaYQceHfTqbZGmV9R80q.jpg', kind: 'special', note: 'between Toy Story 3 and 4' },
          { title: 'Lightyear', year: 2022, tmdbId: 718789, posterPath: 'https://image.tmdb.org/t/p/w342/ox4goZd956BxqJH6iLwhWPL9ct4.jpg', kind: 'film', note: 'separate story' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Lightyear part of the Toy Story story?',
        a: [
          'Not directly. Lightyear (2022) opens by saying it is the film Andy saw in 1995, the one that made him want a Buzz Lightyear toy. Chris Evans voices Buzz instead of Tim Allen, and none of the Toy Story films depend on it.',
        ],
      },
      {
        q: 'Do I need to watch the Toy Story specials?',
        a: [
          'No. Toy Story of Terror! (2013) and Toy Story That Time Forgot (2014) are short side stories with Bonnie\'s toys. If you want them, watch them after Toy Story 3.',
        ],
      },
      {
        q: 'Will there be a Toy Story 6?',
        a: [
          'Pixar has not announced one.',
        ],
      },
      {
        q: 'How long are the Toy Story movies?',
        a: [
          'The five films run 7 hours 58 minutes in total. Lightyear is another 1 hour 45 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'despicable-me-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/fDmuPREB3yTrelyYugguEine5Y1.jpg',
    heroPosition: 'center 50%',
    franchise: 'Despicable Me',
    group: 'family',
    title: 'Despicable Me and Minions movies in order',
    metaDescription: 'All seven Despicable Me and Minions movies in release order and story order, from Despicable Me (2010) to Minions & Monsters (2026).',
    h1: 'Despicable Me and Minions movies in order',
    intro: [
      'Seven films: four Despicable Me films about Gru and his family, and three Minions films set before them.',
      'Release order is the easiest first watch. Story order puts the three Minions films first, starting with Minions & Monsters in 1920s Hollywood.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'Despicable Me', year: 2010, tmdbId: 20352, posterPath: 'https://image.tmdb.org/t/p/w342/b1BT309QWjtFUlJPLmXmrcHOWEL.jpg', kind: 'film' },
          { title: 'Despicable Me 2', year: 2013, tmdbId: 93456, posterPath: 'https://image.tmdb.org/t/p/w342/5Fh4NdoEnCjCK9wLjdJ9DJNFl2b.jpg', kind: 'film' },
          { title: 'Minions', year: 2015, tmdbId: 211672, posterPath: 'https://image.tmdb.org/t/p/w342/dr02BdCNAUPVU07aOodwPYv6HCf.jpg', kind: 'film', note: 'prequel' },
          { title: 'Despicable Me 3', year: 2017, tmdbId: 324852, posterPath: 'https://image.tmdb.org/t/p/w342/e72KCMHNkbZ6USRJmABeqwmaJ5n.jpg', kind: 'film' },
          { title: 'Minions: The Rise of Gru', year: 2022, tmdbId: 438148, posterPath: 'https://image.tmdb.org/t/p/w342/4dBDk1LPdvdhcZdjQBmdXwiVKUA.jpg', kind: 'film', note: 'prequel' },
          { title: 'Despicable Me 4', year: 2024, tmdbId: 519182, posterPath: 'https://image.tmdb.org/t/p/w342/wWba3TaojhK7NdycRhoQpsG0FaH.jpg', kind: 'film' },
          { title: 'Minions & Monsters', year: 2026, tmdbId: 1315772, posterPath: 'https://image.tmdb.org/t/p/w342/4LwvU9SZc8QQzW1X1FAPhNbXnEU.jpg', kind: 'film', note: 'prequel' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The prequels first, then Gru\'s story.',
        items: [
          { title: 'Minions & Monsters', year: 2026, tmdbId: 1315772, posterPath: 'https://image.tmdb.org/t/p/w342/4LwvU9SZc8QQzW1X1FAPhNbXnEU.jpg', kind: 'film', note: 'set in 1920s Hollywood' },
          { title: 'Minions', year: 2015, tmdbId: 211672, posterPath: 'https://image.tmdb.org/t/p/w342/dr02BdCNAUPVU07aOodwPYv6HCf.jpg', kind: 'film', note: 'set in 1968' },
          { title: 'Minions: The Rise of Gru', year: 2022, tmdbId: 438148, posterPath: 'https://image.tmdb.org/t/p/w342/4dBDk1LPdvdhcZdjQBmdXwiVKUA.jpg', kind: 'film', note: 'set in the 1970s, with a young Gru' },
          { title: 'Despicable Me', year: 2010, tmdbId: 20352, posterPath: 'https://image.tmdb.org/t/p/w342/b1BT309QWjtFUlJPLmXmrcHOWEL.jpg', kind: 'film' },
          { title: 'Despicable Me 2', year: 2013, tmdbId: 93456, posterPath: 'https://image.tmdb.org/t/p/w342/5Fh4NdoEnCjCK9wLjdJ9DJNFl2b.jpg', kind: 'film' },
          { title: 'Despicable Me 3', year: 2017, tmdbId: 324852, posterPath: 'https://image.tmdb.org/t/p/w342/e72KCMHNkbZ6USRJmABeqwmaJ5n.jpg', kind: 'film' },
          { title: 'Despicable Me 4', year: 2024, tmdbId: 519182, posterPath: 'https://image.tmdb.org/t/p/w342/wWba3TaojhK7NdycRhoQpsG0FaH.jpg', kind: 'film' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I watch Minions or Despicable Me first?',
        a: [
          'Despicable Me. It introduces Gru, the girls and the Minions, and the Minions films were made for people who already know them. Story order works well for a rewatch.',
        ],
      },
      {
        q: 'Where does Minions & Monsters fit?',
        a: [
          'First in story order. It is set in 1920s Hollywood, decades before the Minions meet Gru. It came out in July 2026, as the seventh film in the series.',
        ],
      },
      {
        q: 'Do I need to watch the Minions movies?',
        a: [
          'No. The four Despicable Me films tell Gru\'s story on their own. The Minions films show what the Minions did before Despicable Me, and how they met him.',
        ],
      },
      {
        q: 'How long are the Despicable Me and Minions movies?',
        a: [
          'The four Despicable Me films run 6 hours 17 minutes and the three Minions films 4 hours 28 minutes, which makes 10 hours 45 minutes for all seven.',
        ],
      },
    ],
  },
  {
    slug: 'twilight-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/oguoQWtQJcqIkmmUNbe3CmLx6AP.jpg',
    heroPosition: 'center 14%',
    franchise: 'Twilight',
    group: 'fantasy',
    title: 'Twilight movies in order: all five films',
    metaDescription: 'The Twilight movies in order: Twilight, New Moon, Eclipse and the two parts of Breaking Dawn, with the total runtime and how they match the books.',
    h1: 'Twilight movies in order',
    intro: [
      'Five films from 2008 to 2012, with Kristen Stewart as Bella Swan, Robert Pattinson as Edward Cullen and Taylor Lautner as Jacob Black.',
      'There is one order, and it is the order they came out. Each film carries on from the one before.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out, which is also the order of the story.',
        items: [
          { title: 'Twilight', year: 2008, tmdbId: 8966, posterPath: 'https://image.tmdb.org/t/p/w342/3Gkb6jm6962ADUPaCBqzz9CTbn9.jpg', kind: 'film' },
          { title: 'The Twilight Saga: New Moon', year: 2009, tmdbId: 18239, posterPath: 'https://image.tmdb.org/t/p/w342/k2qTooPlHffgNABNWxeJdGMglPK.jpg', kind: 'film' },
          { title: 'The Twilight Saga: Eclipse', year: 2010, tmdbId: 24021, posterPath: 'https://image.tmdb.org/t/p/w342/dK4Gi1UdMiHzHc7r7CZQG4IQ9Sr.jpg', kind: 'film' },
          { title: 'The Twilight Saga: Breaking Dawn, Part 1', year: 2011, tmdbId: 50619, posterPath: 'https://image.tmdb.org/t/p/w342/qs8LsHKYlVRmJbFUiSUhhRAygwj.jpg', kind: 'film' },
          { title: 'The Twilight Saga: Breaking Dawn, Part 2', year: 2012, tmdbId: 50620, posterPath: 'https://image.tmdb.org/t/p/w342/7IGdPaKujv0BjI0Zd0m0a4CzEjJ.jpg', kind: 'film' },
        ],
      },
    ],
    related: [
      { href: '/list/robert-pattinson-movies', label: 'Robert Pattinson movies: what to watch after Twilight' },
    ],
    faqs: [
      {
        q: 'What is the order of the Twilight movies?',
        a: [
          'Twilight (2008), New Moon (2009), Eclipse (2010), Breaking Dawn Part 1 (2011) and Breaking Dawn Part 2 (2012).',
        ],
      },
      {
        q: 'Do the Twilight movies follow the books?',
        a: [
          'Yes, in the same order. Stephenie Meyer wrote four main novels, and the last one, Breaking Dawn, was split into two films.',
        ],
      },
      {
        q: 'Is there a new Twilight series?',
        a: [
          'Netflix has ordered an animated series based on Midnight Sun, the book that retells Twilight from Edward\'s side. It has no release date yet.',
        ],
      },
      {
        q: 'How long are the Twilight movies?',
        a: [
          'The five films run 10 hours 9 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-train-your-dragon-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/kxklJL1v8MYEU5xdU6W5VvmBwVz.jpg',
    heroPosition: 'center 30%',
    franchise: 'How to Train Your Dragon',
    group: 'family',
    title: 'How to Train Your Dragon movies and shows in order',
    metaDescription: 'The How to Train Your Dragon movies in order, where the series and specials fit between them, and when the live-action How to Train Your Dragon 2 comes out.',
    h1: 'How to Train Your Dragon movies and shows in order',
    intro: [
      'Three animated films tell the whole story of Hiccup and Toothless: 2010, 2014 and 2019. The live-action films are a separate retelling that started in 2025, with the second one due in May 2027.',
      'For the story, the three animated films in release order are enough. The specials and series fill the years around them.',
    ],
    sections: [
      {
        heading: 'The animated films',
        blurb: 'Release order, which is also story order.',
        items: [
          { title: 'How to Train Your Dragon', year: 2010, tmdbId: 10191, posterPath: 'https://image.tmdb.org/t/p/w342/ygGmAO60t8GyqUo9xYeYxSZAR3b.jpg', kind: 'film' },
          { title: 'How to Train Your Dragon 2', year: 2014, tmdbId: 82702, posterPath: 'https://image.tmdb.org/t/p/w342/d13Uj86LdbDLrfDoHR5aDOFYyJC.jpg', kind: 'film' },
          { title: 'How to Train Your Dragon: The Hidden World', year: 2019, tmdbId: 166428, posterPath: 'https://image.tmdb.org/t/p/w342/xvx4Yhf0DVH8G4LzNISpMfFBDy2.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The live-action films',
        blurb: 'A new telling of the same story, with Mason Thames as Hiccup. Watch it on its own or after the animated films.',
        items: [
          { title: 'How to Train Your Dragon', year: 2025, tmdbId: 1087192, posterPath: 'https://image.tmdb.org/t/p/w342/53dsJ3oEnBhTBVMigWJ9tkA5bzJ.jpg', kind: 'film' },
          { title: 'How to Train Your Dragon 2', year: 2027, tmdbId: 1458319, posterPath: 'https://image.tmdb.org/t/p/w342/cCWu39xB8P5SFRCaCxgkzmxy9jE.jpg', kind: 'film', note: 'in cinemas May 2027' },
        ],
      },
      {
        heading: 'Everything animated, in story order',
        blurb: 'The films with the specials and series where they belong.',
        items: [
          { title: 'How to Train Your Dragon', year: 2010, tmdbId: 10191, posterPath: 'https://image.tmdb.org/t/p/w342/ygGmAO60t8GyqUo9xYeYxSZAR3b.jpg', kind: 'film' },
          { title: 'Legend of the BoneKnapper Dragon', year: 2010, tmdbId: 47626, posterPath: 'https://image.tmdb.org/t/p/w342/74OqO31AaubZGgreiHIomFyOXUx.jpg', kind: 'special', note: 'short' },
          { title: 'Dragons: Gift of the Night Fury', year: 2011, tmdbId: 91417, posterPath: 'https://image.tmdb.org/t/p/w342/tieHyFlHwnU4gdKY9vBNCW7U5iw.jpg', kind: 'special', note: 'holiday special' },
          { title: 'DreamWorks Dragons', year: 2012, tmdbId: 44305, posterPath: 'https://image.tmdb.org/t/p/w342/gFhBIF8oXjpdVk1NbI4kP4l8LAe.jpg', kind: 'series', note: 'Riders of Berk, then Defenders of Berk' },
          { title: 'Dragons: Dawn of the Dragon Racers', year: 2014, tmdbId: 298115, posterPath: 'https://image.tmdb.org/t/p/w342/sgOXOQyPIjeMi1bnWu1r0CzLsZD.jpg', kind: 'special', note: 'short' },
          { title: 'Dragons: Race to the Edge', year: 2015, tmdbId: 78173, posterPath: 'https://image.tmdb.org/t/p/w342/y5sNfaTvWR3ObILyf9uV6deAcKT.jpg', kind: 'series', note: 'leads up to the second film' },
          { title: 'How to Train Your Dragon 2', year: 2014, tmdbId: 82702, posterPath: 'https://image.tmdb.org/t/p/w342/d13Uj86LdbDLrfDoHR5aDOFYyJC.jpg', kind: 'film' },
          { title: 'How to Train Your Dragon: The Hidden World', year: 2019, tmdbId: 166428, posterPath: 'https://image.tmdb.org/t/p/w342/xvx4Yhf0DVH8G4LzNISpMfFBDy2.jpg', kind: 'film' },
          { title: 'How to Train Your Dragon: Homecoming', year: 2019, tmdbId: 638507, posterPath: 'https://image.tmdb.org/t/p/w342/kXj2Qrfm994yLeuADqbOieU1mUH.jpg', kind: 'special', note: 'holiday special, ten years on' },
          { title: 'Dragons: The Nine Realms', year: 2021, tmdbId: 136322, posterPath: 'https://image.tmdb.org/t/p/w342/4iVAFGq8KhFdvsP5dHVvVqs5ALu.jpg', kind: 'series', note: 'set 1,300 years later, new characters' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to watch the How to Train Your Dragon series?',
        a: [
          'No. The films make sense without them. Race to the Edge is the one to pick if you want more: it runs up to How to Train Your Dragon 2.',
        ],
      },
      {
        q: 'Should I watch the animated or the live-action film first?',
        a: [
          'The animated one. The 2025 film retells the same story with the same director, Dean DeBlois, and the animated trilogy is complete, while the live-action one is not.',
        ],
      },
      {
        q: 'When does the live-action How to Train Your Dragon 2 come out?',
        a: [
          'In US cinemas on May 21, 2027. Universal moved it forward from June 11.',
        ],
      },
      {
        q: 'Will there be a How to Train Your Dragon 4?',
        a: [
          'An animated fourth film has not been announced. The Hidden World was made as the end of the trilogy.',
        ],
      },
      {
        q: 'How long are the How to Train Your Dragon movies?',
        a: [
          'The three animated films run 5 hours 4 minutes in total. The 2025 live-action film is another 2 hours 5 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'planet-of-the-apes-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/wMPb9uQjeE6CJ2fJQlYzyhvA1HN.jpg',
    heroPosition: 'center 30%',
    franchise: 'Planet of the Apes',
    group: 'scifi',
    title: 'Planet of the Apes movies in order: release and story',
    metaDescription: 'All ten Planet of the Apes movies in order: the Caesar films from Rise to Kingdom, the five originals from 1968 to 1973, and the separate 2001 film.',
    h1: 'Planet of the Apes movies in order',
    intro: [
      'Ten films in three separate runs: five originals from 1968 to 1973, one remake in 2001, and the modern series that started with Rise of the Planet of the Apes in 2011.',
      'New to it? Start with Rise and watch the four modern films in order. You do not need the older films first.',
    ],
    sections: [
      {
        heading: 'The modern films, the best place to start',
        blurb: 'Release order is also story order. The first three follow Caesar.',
        items: [
          { title: 'Rise of the Planet of the Apes', year: 2011, tmdbId: 61791, posterPath: 'https://image.tmdb.org/t/p/w342/oqA45qMyyo1TtrnVEBKxqmTPhbN.jpg', kind: 'film' },
          { title: 'Dawn of the Planet of the Apes', year: 2014, tmdbId: 119450, posterPath: 'https://image.tmdb.org/t/p/w342/mSmAc9G25fhOHH45SLEeagR0qi7.jpg', kind: 'film' },
          { title: 'War for the Planet of the Apes', year: 2017, tmdbId: 281338, posterPath: 'https://image.tmdb.org/t/p/w342/3vYhLLxrTtZLysXtIWktmd57Snv.jpg', kind: 'film' },
          { title: 'Kingdom of the Planet of the Apes', year: 2024, tmdbId: 653346, posterPath: 'https://image.tmdb.org/t/p/w342/gKkl37BQuKTanygYQG1pyYgLVgf.jpg', kind: 'film', note: 'set generations after Caesar' },
        ],
      },
      {
        heading: 'The original films, in release order',
        blurb: 'The order to watch them in. The third film sends the story back in time.',
        items: [
          { title: 'Planet of the Apes', year: 1968, tmdbId: 871, posterPath: 'https://image.tmdb.org/t/p/w342/2r9iKnlSYEk4daQadsXfcjHfIjQ.jpg', kind: 'film' },
          { title: 'Beneath the Planet of the Apes', year: 1970, tmdbId: 1685, posterPath: 'https://image.tmdb.org/t/p/w342/szHCeYwi4ubewuYnlnz0YGqWnQC.jpg', kind: 'film' },
          { title: 'Escape from the Planet of the Apes', year: 1971, tmdbId: 1687, posterPath: 'https://image.tmdb.org/t/p/w342/vqD7qjBRizY7sPVIHbFRUZwgEXL.jpg', kind: 'film' },
          { title: 'Conquest of the Planet of the Apes', year: 1972, tmdbId: 1688, posterPath: 'https://image.tmdb.org/t/p/w342/tzKZRY2opw5MruSkevffgT5ocun.jpg', kind: 'film' },
          { title: 'Battle for the Planet of the Apes', year: 1973, tmdbId: 1705, posterPath: 'https://image.tmdb.org/t/p/w342/dP5dYjLp5p2CG103cJMio4Nj29d.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The original films, in story order',
        blurb: 'For a rewatch only: this order gives away the ending of the 1968 film.',
        items: [
          { title: 'Escape from the Planet of the Apes', year: 1971, tmdbId: 1687, posterPath: 'https://image.tmdb.org/t/p/w342/vqD7qjBRizY7sPVIHbFRUZwgEXL.jpg', kind: 'film' },
          { title: 'Conquest of the Planet of the Apes', year: 1972, tmdbId: 1688, posterPath: 'https://image.tmdb.org/t/p/w342/tzKZRY2opw5MruSkevffgT5ocun.jpg', kind: 'film' },
          { title: 'Battle for the Planet of the Apes', year: 1973, tmdbId: 1705, posterPath: 'https://image.tmdb.org/t/p/w342/dP5dYjLp5p2CG103cJMio4Nj29d.jpg', kind: 'film' },
          { title: 'Planet of the Apes', year: 1968, tmdbId: 871, posterPath: 'https://image.tmdb.org/t/p/w342/2r9iKnlSYEk4daQadsXfcjHfIjQ.jpg', kind: 'film' },
          { title: 'Beneath the Planet of the Apes', year: 1970, tmdbId: 1685, posterPath: 'https://image.tmdb.org/t/p/w342/szHCeYwi4ubewuYnlnz0YGqWnQC.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The 2001 remake',
        blurb: 'Tim Burton\'s film stands alone and connects to none of the others.',
        items: [
          { title: 'Planet of the Apes', year: 2001, tmdbId: 869, posterPath: 'https://image.tmdb.org/t/p/w342/3ZWsuP5rExMSji7erxnb1P5SK6F.jpg', kind: 'film' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Which Planet of the Apes movie should I watch first?',
        a: [
          'Rise of the Planet of the Apes (2011). It starts the modern story from the beginning. If you would rather start with the classic, watch Planet of the Apes (1968).',
        ],
      },
      {
        q: 'Are the new Planet of the Apes movies connected to the old ones?',
        a: [
          'Not directly. Rise of the Planet of the Apes starts its own story. It borrows names and nods from the originals, such as Caesar, and it makes sense without them.',
        ],
      },
      {
        q: 'Do I need to watch the Caesar films before Kingdom?',
        a: [
          'It helps, though you can follow Kingdom without them. It is set generations later with new characters, in a world that remembers Caesar.',
        ],
      },
      {
        q: 'Is there another Planet of the Apes movie coming?',
        a: [
          'One is in development, with Matt Shakman set to direct. It has no title and no release date yet.',
        ],
      },
      {
        q: 'How long are the Planet of the Apes movies?',
        a: [
          'The four modern films run 8 hours 40 minutes in total, and the five originals 8 hours 6 minutes. The 2001 film is another 2 hours.',
        ],
      },
    ],
  },
  {
    slug: 'insidious-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/i2GVEvltEu3BXn5crBSxgKuTaca.jpg',
    heroPosition: 'center 35%',
    franchise: 'Insidious',
    group: 'horror',
    title: 'Insidious movies in order: release and story order',
    metaDescription: 'All six Insidious movies in release order and story order, from Insidious (2011) to Out of the Further (2026), and which ones follow the Lambert family.',
    h1: 'Insidious movies in order',
    intro: [
      'Six films from 2011 to 2026. The order they came out in is not the order they happen in: Chapter 3 and The Last Key are both set before the first film.',
      'Watch in release order the first time. Story order is better kept for a rewatch.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'Insidious', year: 2011, tmdbId: 49018, posterPath: 'https://image.tmdb.org/t/p/w342/tmlDFIUpGRKiuWm9Ixc6CYDk4y0.jpg', kind: 'film' },
          { title: 'Insidious: Chapter 2', year: 2013, tmdbId: 91586, posterPath: 'https://image.tmdb.org/t/p/w342/w5JjiB3O1CLDXbTJe1QpU5RHmlU.jpg', kind: 'film', note: 'follows straight on from the first film' },
          { title: 'Insidious: Chapter 3', year: 2015, tmdbId: 280092, posterPath: 'https://image.tmdb.org/t/p/w342/iDdGfdNvY1EX0uDdA4Ru77fwMfc.jpg', kind: 'film', note: 'prequel' },
          { title: 'Insidious: The Last Key', year: 2018, tmdbId: 406563, posterPath: 'https://image.tmdb.org/t/p/w342/6c9ti2JcR3dHyR3qFXoZqVMx0SH.jpg', kind: 'film', note: 'prequel' },
          { title: 'Insidious: The Red Door', year: 2023, tmdbId: 614479, posterPath: 'https://image.tmdb.org/t/p/w342/d07phJqCx6z5wILDYqkyraorDPi.jpg', kind: 'film' },
          { title: 'Insidious: Out of the Further', year: 2026, tmdbId: 1291595, posterPath: 'https://image.tmdb.org/t/p/w342/8cT4UySP5VmojUyntoBhkQlfxVw.jpg', kind: 'film', note: 'new lead characters' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The two prequels first, then the Lambert family, then Gemma Hall.',
        items: [
          { title: 'Insidious: Chapter 3', year: 2015, tmdbId: 280092, posterPath: 'https://image.tmdb.org/t/p/w342/iDdGfdNvY1EX0uDdA4Ru77fwMfc.jpg', kind: 'film', note: 'before the Lamberts' },
          { title: 'Insidious: The Last Key', year: 2018, tmdbId: 406563, posterPath: 'https://image.tmdb.org/t/p/w342/6c9ti2JcR3dHyR3qFXoZqVMx0SH.jpg', kind: 'film', note: 'before the Lamberts' },
          { title: 'Insidious', year: 2011, tmdbId: 49018, posterPath: 'https://image.tmdb.org/t/p/w342/tmlDFIUpGRKiuWm9Ixc6CYDk4y0.jpg', kind: 'film' },
          { title: 'Insidious: Chapter 2', year: 2013, tmdbId: 91586, posterPath: 'https://image.tmdb.org/t/p/w342/w5JjiB3O1CLDXbTJe1QpU5RHmlU.jpg', kind: 'film' },
          { title: 'Insidious: The Red Door', year: 2023, tmdbId: 614479, posterPath: 'https://image.tmdb.org/t/p/w342/d07phJqCx6z5wILDYqkyraorDPi.jpg', kind: 'film', note: 'years later, with Dalton at college' },
          { title: 'Insidious: Out of the Further', year: 2026, tmdbId: 1291595, posterPath: 'https://image.tmdb.org/t/p/w342/8cT4UySP5VmojUyntoBhkQlfxVw.jpg', kind: 'film', note: 'after The Red Door' },
        ],
      },
      {
        heading: 'Only the Lambert family',
        blurb: 'The short version: the three films about Josh, Renai and Dalton Lambert.',
        items: [
          { title: 'Insidious', year: 2011, tmdbId: 49018, posterPath: 'https://image.tmdb.org/t/p/w342/tmlDFIUpGRKiuWm9Ixc6CYDk4y0.jpg', kind: 'film' },
          { title: 'Insidious: Chapter 2', year: 2013, tmdbId: 91586, posterPath: 'https://image.tmdb.org/t/p/w342/w5JjiB3O1CLDXbTJe1QpU5RHmlU.jpg', kind: 'film' },
          { title: 'Insidious: The Red Door', year: 2023, tmdbId: 614479, posterPath: 'https://image.tmdb.org/t/p/w342/d07phJqCx6z5wILDYqkyraorDPi.jpg', kind: 'film' },
        ],
      },
    ],
    related: [
      { href: '/conjuring-universe-watch-order', label: 'The Conjuring movies in order, also with Patrick Wilson' },
    ],
    faqs: [
      {
        q: 'Should I watch Insidious: Chapter 3 first?',
        a: [
          'Not on a first watch. It is a prequel, made for people who already know Elise Rainier from the first two films.',
        ],
      },
      {
        q: 'Where does Insidious: Out of the Further fit?',
        a: [
          'Last in both orders. It came out in August 2026 and is set after The Red Door, with a new family and Lin Shaye back as Elise.',
        ],
      },
      {
        q: 'Can I skip Chapter 3 and The Last Key?',
        a: [
          'Yes, if you are here for the Lambert family. Both prequels are about Elise, and The Red Door picks up from Chapter 2.',
        ],
      },
      {
        q: 'Are Insidious and The Conjuring connected?',
        a: [
          'No. James Wan directed the first films of both, and Patrick Wilson stars in both, but as different characters in separate stories.',
        ],
      },
      {
        q: 'How long are the Insidious movies?',
        a: [
          'The six films run 10 hours 21 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'the-mummy-watch-order',
    published: '2026-12-16',
    modified: '2026-12-16',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/gmHaeFsDrsi4xj2nPsPrI23eaPt.jpg',
    heroPosition: 'center 38%',
    franchise: 'The Mummy',
    group: 'action',
    title: 'The Mummy movies in order, before Book of the Dead',
    metaDescription: 'The Brendan Fraser Mummy movies in order, where the Scorpion King films fit, which Mummy films are separate, and when Book of the Dead (2027) comes out.',
    h1: 'The Mummy movies in order',
    intro: [
      'Three Brendan Fraser films from 1999 to 2008, and a fourth, The Mummy: Book of the Dead, in October 2027. Release order is also story order.',
      'Five Scorpion King films branch off from The Mummy Returns. Other films called The Mummy, from 1932, 2017 and 2026, are separate stories.',
    ],
    sections: [
      {
        heading: 'The Brendan Fraser films',
        blurb: 'The main series, in release order and story order.',
        items: [
          { title: 'The Mummy', year: 1999, tmdbId: 564, posterPath: 'https://image.tmdb.org/t/p/w342/yhIsVvcUm7QxzLfT6HW2wLf5ajY.jpg', kind: 'film' },
          { title: 'The Mummy Returns', year: 2001, tmdbId: 1734, posterPath: 'https://image.tmdb.org/t/p/w342/kdJsW7hcy1lrj7tdMPycTAQPAiR.jpg', kind: 'film' },
          { title: 'The Mummy: Tomb of the Dragon Emperor', year: 2008, tmdbId: 1735, posterPath: 'https://image.tmdb.org/t/p/w342/A3acM1lX5PNWQa6r5qeMAJOxbnT.jpg', kind: 'film', note: 'Maria Bello plays Evelyn' },
          { title: 'The Mummy: Book of the Dead', year: 2027, tmdbId: 1574840, posterPath: 'https://image.tmdb.org/t/p/w342/pTr2Y0uGQeNEUdCgffbXeWk7fNk.jpg', kind: 'film', note: 'in cinemas October 2027' },
        ],
      },
      {
        heading: 'The Scorpion King films, optional',
        blurb: 'In story order, set thousands of years before the main films. Of the five, only the 2002 film stars Dwayne Johnson.',
        items: [
          { title: 'The Scorpion King 2: Rise of a Warrior', year: 2008, tmdbId: 13486, posterPath: 'https://image.tmdb.org/t/p/w342/osZ6HJJBPwptZLTXFYbGQ0Jc7WB.jpg', kind: 'film', note: 'prequel' },
          { title: 'The Scorpion King', year: 2002, tmdbId: 9334, posterPath: 'https://image.tmdb.org/t/p/w342/aITIsX20tACn6jgtyDcCYpRT216.jpg', kind: 'film' },
          { title: 'The Scorpion King 3: Battle for Redemption', year: 2012, tmdbId: 78049, posterPath: 'https://image.tmdb.org/t/p/w342/mFckPp0eU02Rqix62sqZDkIxFXd.jpg', kind: 'film' },
          { title: 'The Scorpion King 4: Quest for Power', year: 2015, tmdbId: 297291, posterPath: 'https://image.tmdb.org/t/p/w342/yIvSKp0zM9AwmEdCataPogrBp31.jpg', kind: 'film' },
          { title: 'Scorpion King: Book of Souls', year: 2018, tmdbId: 522417, posterPath: 'https://image.tmdb.org/t/p/w342/mSviUMejPmerwoQxdj7wR4Ky1Fd.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Other films called The Mummy',
        blurb: 'Three separate stories. None of them connects to the Brendan Fraser films.',
        items: [
          { title: 'The Mummy', year: 1932, tmdbId: 15849, posterPath: 'https://image.tmdb.org/t/p/w342/vSKpbZVvzqQcw6htiyEinbCY9vq.jpg', kind: 'film', note: 'Boris Karloff; the original' },
          { title: 'The Mummy', year: 2017, tmdbId: 282035, posterPath: 'https://image.tmdb.org/t/p/w342/zxkY8byBnCsXodEYpK8tmwEGXBI.jpg', kind: 'film', note: 'Tom Cruise' },
          { title: 'Lee Cronin\'s The Mummy', year: 2026, tmdbId: 1304313, posterPath: 'https://image.tmdb.org/t/p/w342/lTQoEczVEnkuxHFEGgWYfJB98tL.jpg', kind: 'film', note: 'horror' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What should I watch before The Mummy: Book of the Dead?',
        a: [
          'The Mummy (1999) and The Mummy Returns (2001). Brendan Fraser, Rachel Weisz, John Hannah, Oded Fehr and Arnold Vosloo are all back from those two. The story of the new film has not been revealed.',
        ],
      },
      {
        q: 'When does The Mummy: Book of the Dead come out?',
        a: [
          'In US cinemas on October 15, 2027.',
        ],
      },
      {
        q: 'Is the Tom Cruise Mummy part of the same series?',
        a: [
          'No. The Mummy (2017) is a reboot with a new story and a new mummy, played by Sofia Boutella.',
        ],
      },
      {
        q: 'Is Lee Cronin\'s The Mummy connected to the Brendan Fraser films?',
        a: [
          'No. It is a horror film from April 2026 about a family whose missing daughter comes back. You can watch it on its own.',
        ],
      },
      {
        q: 'How long are the Mummy movies?',
        a: [
          'The three Brendan Fraser films out so far run 6 hours 6 minutes in total. The five Scorpion King films are another 8 hours 34 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'frozen-watch-order',
    published: '2026-12-23',
    modified: '2026-12-23',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/xJWPZIYOEFIjZpBL7SVBGnzRYXp.jpg',
    heroPosition: 'center 78%',
    franchise: 'Frozen',
    group: 'family',
    title: 'Frozen movies in order, with the shorts and Frozen 3',
    metaDescription: 'The Frozen movies in order, where Frozen Fever, Olaf\'s Frozen Adventure and Once Upon a Snowman fit, and when Frozen 3 (2027) comes out.',
    h1: 'Frozen movies in order',
    intro: [
      'Two Frozen films so far, from 2013 and 2019, and a third in November 2027. Release order is also story order.',
      'For the story, the films are enough. Three shorts take place during or after the first film and before Frozen II. Olaf Presents can be watched at any point.',
    ],
    sections: [
      {
        heading: 'The films',
        blurb: 'Release order, which is also story order.',
        items: [
          { title: 'Frozen', year: 2013, tmdbId: 109445, posterPath: 'https://image.tmdb.org/t/p/w342/itAKcobTYGpYT8Phwjd8c9hleTo.jpg', kind: 'film' },
          { title: 'Frozen II', year: 2019, tmdbId: 330457, posterPath: 'https://image.tmdb.org/t/p/w342/mINJaa34MtknCYl5AjtNJzWj8cD.jpg', kind: 'film' },
          { title: 'Frozen III', year: 2027, tmdbId: 1024604, posterPath: 'https://image.tmdb.org/t/p/w342/g0TIDHZoVNtMIRYVHPncMxqSlOR.jpg', kind: 'film', note: 'in cinemas November 2027' },
        ],
      },
      {
        heading: 'With the shorts, in story order',
        blurb: 'The two films out so far, with three shorts where they belong.',
        items: [
          { title: 'Frozen', year: 2013, tmdbId: 109445, posterPath: 'https://image.tmdb.org/t/p/w342/itAKcobTYGpYT8Phwjd8c9hleTo.jpg', kind: 'film' },
          { title: 'Once Upon a Snowman', year: 2020, tmdbId: 741074, posterPath: 'https://image.tmdb.org/t/p/w342/hddzYJtfYYeMDOQVcH58n8m1W3A.jpg', kind: 'special', note: 'short; Olaf\'s side of the first film' },
          { title: 'Olaf\'s Frozen Adventure', year: 2017, tmdbId: 460793, posterPath: 'https://image.tmdb.org/t/p/w342/As8WTtxXs9e3cBit3ztTf7zoRmm.jpg', kind: 'special', note: 'short; the first Christmas after Frozen' },
          { title: 'Frozen Fever', year: 2015, tmdbId: 326359, posterPath: 'https://image.tmdb.org/t/p/w342/mPrDJ7puYzPLG5kPM96iNszF2sM.jpg', kind: 'special', note: 'short; one year after Frozen' },
          { title: 'Frozen II', year: 2019, tmdbId: 330457, posterPath: 'https://image.tmdb.org/t/p/w342/mINJaa34MtknCYl5AjtNJzWj8cD.jpg', kind: 'film', note: 'three years after Frozen' },
        ],
      },
      {
        heading: 'Olaf Presents, optional',
        blurb: 'Five shorts of about 90 seconds each, in which Olaf retells other Disney films. They can be watched at any point.',
        items: [
          { title: 'Olaf Presents', year: 2021, tmdbId: 134297, posterPath: 'https://image.tmdb.org/t/p/w342/bO3KHoznXTiptzW9Ur5FmqWvYKc.jpg', kind: 'series' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to watch the shorts before Frozen 2?',
        a: [
          'No. Frozen II picks up three years after the first film, and the three shorts listed before it are side stories of 7 to 22 minutes.',
        ],
      },
      {
        q: 'Where do the Frozen shorts fit?',
        a: [
          'Once Upon a Snowman takes place during the first film. Olaf\'s Frozen Adventure is set at the first Christmas after it, and Frozen Fever one year after it. All three come before Frozen II.',
        ],
      },
      {
        q: 'When does Frozen 3 come out?',
        a: [
          'In US cinemas on November 24, 2027.',
        ],
      },
      {
        q: 'How long are the Frozen movies?',
        a: [
          'The two films out so far run 3 hours 25 minutes in total. Frozen Fever, Olaf\'s Frozen Adventure and Once Upon a Snowman add 37 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'scream-watch-order',
    published: '2026-12-23',
    modified: '2026-12-23',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/g3UTK29RMThW0OIvWTLDfSPCHSV.jpg',
    heroPosition: 'center 25%',
    franchise: 'Scream',
    group: 'horror',
    title: 'Scream movies in order: all seven films and the series',
    metaDescription: 'All seven Scream movies in order, from Scream (1996) to Scream 7 (2026), which two of them share a name, and whether the TV series is connected.',
    h1: 'Scream movies in order',
    intro: [
      'Seven films from 1996 to 2026. Release order is also story order.',
      'Two of them are called just Scream: the 1996 original and the fifth film, from 2022. The TV series tells its own story and can be watched at any point.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out, which is also the order of the story.',
        items: [
          { title: 'Scream', year: 1996, tmdbId: 4232, posterPath: 'https://image.tmdb.org/t/p/w342/lr9ZIrmuwVmZhpZuTCW8D9g0ZJe.jpg', kind: 'film', note: 'the original' },
          { title: 'Scream 2', year: 1997, tmdbId: 4233, posterPath: 'https://image.tmdb.org/t/p/w342/dORlVasiaDkJXTqt9bdH7nFNs6C.jpg', kind: 'film' },
          { title: 'Scream 3', year: 2000, tmdbId: 4234, posterPath: 'https://image.tmdb.org/t/p/w342/iFrDIex06Jpgs3dTI8vXlVB1jd.jpg', kind: 'film' },
          { title: 'Scream 4', year: 2011, tmdbId: 41446, posterPath: 'https://image.tmdb.org/t/p/w342/3cf8p2qw9qnsaaFWc64AG6U05eT.jpg', kind: 'film', note: '15 years after the first film' },
          { title: 'Scream', year: 2022, tmdbId: 646385, posterPath: 'https://image.tmdb.org/t/p/w342/nD4M4Bx457ryLuKYpxFwQ2IBJ5w.jpg', kind: 'film', note: 'the fifth film' },
          { title: 'Scream VI', year: 2023, tmdbId: 934433, posterPath: 'https://image.tmdb.org/t/p/w342/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg', kind: 'film', note: 'set in New York City' },
          { title: 'Scream 7', year: 2026, tmdbId: 1159559, posterPath: 'https://image.tmdb.org/t/p/w342/jjyuk0edLiW8vOSnlfwWCCLpbh5.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The TV series, a separate story',
        blurb: 'Three seasons, from 2015 to 2019. The first two follow Emma Duval in the town of Lakewood; the third starts over with a new cast.',
        items: [
          { title: 'Scream: The TV Series', year: 2015, tmdbId: 62823, posterPath: 'https://image.tmdb.org/t/p/w342/cb2WD75HjajBmFtPzfU5ukGqfeo.jpg', kind: 'series', note: 'new characters' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Scream (2022) a remake?',
        a: [
          'No. It is the fifth film, a sequel to Scream 4, and it takes place 25 years after the murders in the first film.',
        ],
      },
      {
        q: 'Which Scream movie does not have Sidney Prescott?',
        a: [
          'Scream VI (2023). Neve Campbell plays Sidney in the other six.',
        ],
      },
      {
        q: 'Is the Scream TV series connected to the movies?',
        a: [
          'Not in its story. It is based on the films, with its own characters. The first two seasons use a different mask; the third, Scream: Resurrection (2019), uses the Ghostface mask from the films.',
        ],
      },
      {
        q: 'How long are the Scream movies?',
        a: [
          'The seven films run 13 hours 30 minutes in total. The three seasons of the TV series add about 20 hours.',
        ],
      },
    ],
  },
  {
    slug: 'final-destination-watch-order',
    published: '2026-12-23',
    modified: '2026-12-23',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/pTAdrojhDiO3EGI2HF08Dw2Qgh2.jpg',
    heroPosition: 'center 25%',
    franchise: 'Final Destination',
    group: 'horror',
    title: 'Final Destination movies in order: release and story order',
    metaDescription: 'All six Final Destination movies in release order and story order, from Final Destination (2000) to Bloodlines (2025), and which ones are connected.',
    h1: 'Final Destination movies in order',
    intro: [
      'Six films from 2000 to 2025. A premonition saves a group of people from a disaster, and Death then comes for them one by one.',
      'Watch in release order the first time. Story order is different, and it is better kept for a rewatch.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'Final Destination', year: 2000, tmdbId: 9532, posterPath: 'https://image.tmdb.org/t/p/w342/1mXhlQMnlfvJ2frxTjZSQNnA9Vp.jpg', kind: 'film', note: 'the first film' },
          { title: 'Final Destination 2', year: 2003, tmdbId: 9358, posterPath: 'https://image.tmdb.org/t/p/w342/dg6Tf98InieJSClSKQJTQevYWmB.jpg', kind: 'film', note: 'the second film; continues the first' },
          { title: 'Final Destination 3', year: 2006, tmdbId: 9286, posterPath: 'https://image.tmdb.org/t/p/w342/p7ARuNKUGPGvkBiDtIDvAzYzonX.jpg', kind: 'film', note: 'the third film; new characters' },
          { title: 'The Final Destination', year: 2009, tmdbId: 19912, posterPath: 'https://image.tmdb.org/t/p/w342/5vxXrr1MqGsT4NNeRITpfDnl4Rq.jpg', kind: 'film', note: 'the fourth film; new characters' },
          { title: 'Final Destination 5', year: 2011, tmdbId: 55779, posterPath: 'https://image.tmdb.org/t/p/w342/5zH9Qe6zaWW4LgtEA8aiTJVUSt4.jpg', kind: 'film', note: 'the fifth film; new characters' },
          { title: 'Final Destination Bloodlines', year: 2025, tmdbId: 574475, posterPath: 'https://image.tmdb.org/t/p/w342/6WxhEvFsauuACfv8HyoVX6mZKFj.jpg', kind: 'film', note: 'the sixth film; one family' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'For a rewatch only: this order gives away the ending of Final Destination 5.',
        items: [
          { title: 'Final Destination 5', year: 2011, tmdbId: 55779, posterPath: 'https://image.tmdb.org/t/p/w342/5zH9Qe6zaWW4LgtEA8aiTJVUSt4.jpg', kind: 'film', note: 'the fifth film; set before the first' },
          { title: 'Final Destination', year: 2000, tmdbId: 9532, posterPath: 'https://image.tmdb.org/t/p/w342/1mXhlQMnlfvJ2frxTjZSQNnA9Vp.jpg', kind: 'film', note: 'the first film' },
          { title: 'Final Destination 2', year: 2003, tmdbId: 9358, posterPath: 'https://image.tmdb.org/t/p/w342/dg6Tf98InieJSClSKQJTQevYWmB.jpg', kind: 'film', note: 'the second film; one year after the first' },
          { title: 'Final Destination 3', year: 2006, tmdbId: 9286, posterPath: 'https://image.tmdb.org/t/p/w342/p7ARuNKUGPGvkBiDtIDvAzYzonX.jpg', kind: 'film', note: 'the third film; six years after the first' },
          { title: 'The Final Destination', year: 2009, tmdbId: 19912, posterPath: 'https://image.tmdb.org/t/p/w342/5vxXrr1MqGsT4NNeRITpfDnl4Rq.jpg', kind: 'film', note: 'the fourth film' },
          { title: 'Final Destination Bloodlines', year: 2025, tmdbId: 574475, posterPath: 'https://image.tmdb.org/t/p/w342/6WxhEvFsauuACfv8HyoVX6mZKFj.jpg', kind: 'film', note: 'the sixth film; 55 years after a premonition in 1969' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Which Final Destination movie should I watch first?',
        a: [
          'Final Destination (2000), then Final Destination 2, which continues its story with Ali Larter back as Clear Rivers.',
        ],
      },
      {
        q: 'Are the Final Destination movies connected?',
        a: [
          'Loosely. Final Destination 2 continues the first film, and each of the others is about new people. Tony Todd plays William Bludworth in the first two films, Final Destination 5 and Bloodlines.',
        ],
      },
      {
        q: 'Do I need to watch the other films before Bloodlines?',
        a: [
          'No. Bloodlines is about a new family. For some background, watch the first two films: Bludworth is in both, and Bloodlines tells more about his past.',
        ],
      },
      {
        q: 'How long are the Final Destination movies?',
        a: [
          'The six films run 9 hours 23 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'hotel-transylvania-watch-order',
    published: '2026-12-23',
    modified: '2026-12-23',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/5rARlA8beRAVXPYzSaF2NoS8Ry5.jpg',
    heroPosition: 'center 40%',
    franchise: 'Hotel Transylvania',
    group: 'family',
    title: 'Hotel Transylvania movies in order, with the series',
    metaDescription: 'The Hotel Transylvania movies in order: the four films, where the TV series fits, and when The Haunting of Hotel Transylvania (2027) comes out.',
    h1: 'Hotel Transylvania movies in order',
    intro: [
      'Four films from 2012 to 2022, and a fifth, The Haunting of Hotel Transylvania, in October 2027. Release order is the way to watch them.',
      'The TV series is a prequel, set four years before the first film. It is optional.',
    ],
    sections: [
      {
        heading: 'The films',
        blurb: 'Release order, which is also story order for the four films out so far.',
        items: [
          { title: 'Hotel Transylvania', year: 2012, tmdbId: 76492, posterPath: 'https://image.tmdb.org/t/p/w342/eJGvzGrsfe2sqTUPv5IwLWXjVuR.jpg', kind: 'film', note: 'the first film' },
          { title: 'Hotel Transylvania 2', year: 2015, tmdbId: 159824, posterPath: 'https://image.tmdb.org/t/p/w342/3nFnrivNgipSKZ8LZJJbRSlAcTR.jpg', kind: 'film', note: 'the second film; Mavis and Johnny have a son' },
          { title: 'Hotel Transylvania 3: Summer Vacation', year: 2018, tmdbId: 400155, posterPath: 'https://image.tmdb.org/t/p/w342/lzE5BwGQea1nek7TPXUuC5AZ6rq.jpg', kind: 'film', note: 'the third film; on a cruise ship' },
          { title: 'Hotel Transylvania: Transformania', year: 2022, tmdbId: 585083, posterPath: 'https://image.tmdb.org/t/p/w342/teCy1egGQa0y8ULJvlrDHQKnxBL.jpg', kind: 'film', note: 'the fourth film; Dracula turns human' },
          { title: 'The Haunting of Hotel Transylvania', year: 2027, tmdbId: 1615938, posterPath: 'https://image.tmdb.org/t/p/w342/iuMLcyJFhWscYPSF8XplQp2bGJo.jpg', kind: 'film', note: 'the fifth film; in cinemas October 2027' },
        ],
      },
      {
        heading: 'The series, optional',
        blurb: 'Two seasons, about Mavis and her friends while Dracula is away.',
        items: [
          { title: 'Hotel Transylvania: The Series', year: 2017, tmdbId: 72442, posterPath: 'https://image.tmdb.org/t/p/w342/mdPDFNqO7NWUtZIt66nMOmji7hg.jpg', kind: 'series', note: 'the TV series; four years before the first film' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does the fifth Hotel Transylvania movie come out?',
        a: [
          'The Haunting of Hotel Transylvania is due in cinemas in October 2027.',
        ],
      },
      {
        q: 'Should I watch the series before the first film?',
        a: [
          'Start with the film. The series is a side story set four years before it, and it came out later, in 2017.',
        ],
      },
      {
        q: 'Does Adam Sandler voice Dracula in every film?',
        a: [
          'In the first three. Brian Hull voices him in Hotel Transylvania: Transformania.',
        ],
      },
      {
        q: 'How long are the Hotel Transylvania movies?',
        a: [
          'The four films out so far run 6 hours 9 minutes in total. The two seasons of the series add about 19 hours.',
        ],
      },
    ],
  },
  {
    slug: 'resident-evil-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/1CIaRYKf3zg2Xyce1CSfCMg2Vfw.jpg',
    heroPosition: 'center 4%',
    franchise: 'Resident Evil',
    group: 'horror',
    title: 'Resident Evil movies in order: live-action and animated',
    metaDescription: 'All eight live-action Resident Evil movies in order, from 2002 to the 2026 reboot, plus the animated films in story order and how they connect.',
    h1: 'Resident Evil movies in order',
    intro: [
      'Eight live-action films from 2002 to 2026, in three separate stories. The first six follow Alice and belong together; the films of 2021 and 2026 each start over.',
      'The animated films are a line of their own, set in the world of the games.',
    ],
    sections: [
      {
        heading: 'Live-action films, release order',
        blurb: 'Watch the first six in this order. The last two are new starts and need nothing before them.',
        items: [
          { title: 'Resident Evil', year: 2002, tmdbId: 1576, posterPath: 'https://image.tmdb.org/t/p/w342/lYz5UzMJX6pNtu8yAOBxQ32L9Nm.jpg', kind: 'film', note: 'the first film with Alice' },
          { title: 'Resident Evil: Apocalypse', year: 2004, tmdbId: 1577, posterPath: 'https://image.tmdb.org/t/p/w342/qZkjglcHFEy58KZeFRMXtTLGeWd.jpg', kind: 'film' },
          { title: 'Resident Evil: Extinction', year: 2007, tmdbId: 7737, posterPath: 'https://image.tmdb.org/t/p/w342/AjZl19aWAE9zb14uCmxfnFDcxgE.jpg', kind: 'film' },
          { title: 'Resident Evil: Afterlife', year: 2010, tmdbId: 35791, posterPath: 'https://image.tmdb.org/t/p/w342/qZHDnt8bnsD2cSJfIbjWbCkIq3G.jpg', kind: 'film' },
          { title: 'Resident Evil: Retribution', year: 2012, tmdbId: 71679, posterPath: 'https://image.tmdb.org/t/p/w342/kGUkaJIybr1tLJa1UYaREACWJS3.jpg', kind: 'film' },
          { title: 'Resident Evil: The Final Chapter', year: 2016, tmdbId: 173897, posterPath: 'https://image.tmdb.org/t/p/w342/xPGDyzKROsyPtrky9U6OwUP5k5n.jpg', kind: 'film', note: 'the last film with Alice' },
          { title: 'Resident Evil: Welcome to Raccoon City', year: 2021, tmdbId: 460458, posterPath: 'https://image.tmdb.org/t/p/w342/7uRbWOXxpWDMtnsd2PF3clu65jc.jpg', kind: 'film', note: 'first reboot' },
          { title: 'Resident Evil', year: 2026, tmdbId: 1423191, posterPath: 'https://image.tmdb.org/t/p/w342/gAgWJhUSQWCgtKR8170nMkYlBda.jpg', kind: 'film', note: 'second reboot' },
        ],
      },
      {
        heading: 'Animated, in story order',
        blurb: 'Set in the world of the games, with Leon S. Kennedy in all of them. The story runs from 2005 to 2015.',
        items: [
          { title: 'Resident Evil: Degeneration', year: 2008, tmdbId: 13648, posterPath: 'https://image.tmdb.org/t/p/w342/1x5OaFOo38JAwR5yXxeuvQg3VWH.jpg', kind: 'film', note: 'set in 2005' },
          { title: 'Resident Evil: Infinite Darkness', year: 2021, tmdbId: 110642, posterPath: 'https://image.tmdb.org/t/p/w342/wWwTjKER5a8LRUGHrw86VU0gUy1.jpg', kind: 'series', note: 'four episodes, set in 2006' },
          { title: 'Resident Evil: Damnation', year: 2012, tmdbId: 133121, posterPath: 'https://image.tmdb.org/t/p/w342/zkHSURVCrt7rpvDDgUXO75CV1v4.jpg', kind: 'film', note: 'set in 2011' },
          { title: 'Resident Evil: Vendetta', year: 2017, tmdbId: 400136, posterPath: 'https://image.tmdb.org/t/p/w342/kdiMtgjWXEH9QZ85hgmWaSwshjf.jpg', kind: 'film', note: 'set in 2014' },
          { title: 'Resident Evil: Death Island', year: 2023, tmdbId: 1083862, posterPath: 'https://image.tmdb.org/t/p/w342/qayga07ICNDswm0cMJ8P3VwklFZ.jpg', kind: 'film', note: 'set in 2015' },
        ],
      },
      {
        heading: 'The Netflix series, a separate story',
        blurb: 'One season of eight episodes, with its own main characters. It takes the story of the games as its past.',
        items: [
          { title: 'Resident Evil', year: 2022, tmdbId: 108296, posterPath: 'https://image.tmdb.org/t/p/w342/rmLvn4w4HMdxobPkjmIqrhJiXDO.jpg', kind: 'series', note: 'one season' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to see the older films before Resident Evil (2026)?',
        a: [
          'No. It is a reboot with a new main character, a medical courier caught in an outbreak in Raccoon City.',
        ],
      },
      {
        q: 'Is Welcome to Raccoon City connected to the Milla Jovovich films?',
        a: [
          'No. It starts the story again, based on the first two games, with Claire and Chris Redfield, Jill Valentine and Leon S. Kennedy.',
        ],
      },
      {
        q: 'Are the animated films connected to the live-action ones?',
        a: [
          'No. The animated films take place in the same world as the video games. The live-action films tell their own stories.',
        ],
      },
      {
        q: 'How long are the Resident Evil movies?',
        a: [
          'The six films with Alice run 9 hours 47 minutes in total, and all eight live-action films 13 hours 8 minutes. The four animated films add 6 hours 25 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'transformers-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/iCDMBi6WLjUBnt24dNwHqqF81UL.jpg',
    heroPosition: 'center 40%',
    franchise: 'Transformers',
    group: 'scifi',
    title: 'Transformers movies in order: release and story order',
    metaDescription: 'All seven live-action Transformers movies in release order and story order, where Bumblebee and Rise of the Beasts fit, and the two animated films.',
    h1: 'Transformers movies in order',
    intro: [
      'Seven live-action films from 2007 to 2023, plus two animated ones. Release order is the simple choice for a first watch.',
      'Story order starts with Bumblebee, set in 1987, and Rise of the Beasts, set in 1994. Both take place before the 2007 film.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The live-action films in the order they came out.',
        items: [
          { title: 'Transformers', year: 2007, tmdbId: 1858, posterPath: 'https://image.tmdb.org/t/p/w342/lkZ9gqCEjzX85lKR6Jjd1uGAXNp.jpg', kind: 'film', note: 'the first film' },
          { title: 'Transformers: Revenge of the Fallen', year: 2009, tmdbId: 8373, posterPath: 'https://image.tmdb.org/t/p/w342/pLBb0whOzVDtJvyD4DPeQyQNOqp.jpg', kind: 'film' },
          { title: 'Transformers: Dark of the Moon', year: 2011, tmdbId: 38356, posterPath: 'https://image.tmdb.org/t/p/w342/28YlCLrFhONteYSs9hKjD1Km0Cj.jpg', kind: 'film' },
          { title: 'Transformers: Age of Extinction', year: 2014, tmdbId: 91314, posterPath: 'https://image.tmdb.org/t/p/w342/jyzrfx2WaeY60kYZpPYepSjGz4S.jpg', kind: 'film', note: 'new lead, Mark Wahlberg' },
          { title: 'Transformers: The Last Knight', year: 2017, tmdbId: 335988, posterPath: 'https://image.tmdb.org/t/p/w342/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg', kind: 'film' },
          { title: 'Bumblebee', year: 2018, tmdbId: 424783, posterPath: 'https://image.tmdb.org/t/p/w342/fw02ONlDhrYjTSZV8XO6hhU3ds3.jpg', kind: 'film', note: 'set in 1987' },
          { title: 'Transformers: Rise of the Beasts', year: 2023, tmdbId: 667538, posterPath: 'https://image.tmdb.org/t/p/w342/gPbM0MK8CP8A174rmUwGsADNYKD.jpg', kind: 'film', note: 'set in 1994' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The same seven films, by the year they are set in.',
        items: [
          { title: 'Bumblebee', year: 2018, tmdbId: 424783, posterPath: 'https://image.tmdb.org/t/p/w342/fw02ONlDhrYjTSZV8XO6hhU3ds3.jpg', kind: 'film', note: 'set in 1987' },
          { title: 'Transformers: Rise of the Beasts', year: 2023, tmdbId: 667538, posterPath: 'https://image.tmdb.org/t/p/w342/gPbM0MK8CP8A174rmUwGsADNYKD.jpg', kind: 'film', note: 'set in 1994, follows Bumblebee' },
          { title: 'Transformers', year: 2007, tmdbId: 1858, posterPath: 'https://image.tmdb.org/t/p/w342/lkZ9gqCEjzX85lKR6Jjd1uGAXNp.jpg', kind: 'film' },
          { title: 'Transformers: Revenge of the Fallen', year: 2009, tmdbId: 8373, posterPath: 'https://image.tmdb.org/t/p/w342/pLBb0whOzVDtJvyD4DPeQyQNOqp.jpg', kind: 'film' },
          { title: 'Transformers: Dark of the Moon', year: 2011, tmdbId: 38356, posterPath: 'https://image.tmdb.org/t/p/w342/28YlCLrFhONteYSs9hKjD1Km0Cj.jpg', kind: 'film' },
          { title: 'Transformers: Age of Extinction', year: 2014, tmdbId: 91314, posterPath: 'https://image.tmdb.org/t/p/w342/jyzrfx2WaeY60kYZpPYepSjGz4S.jpg', kind: 'film', note: 'five years after Dark of the Moon' },
          { title: 'Transformers: The Last Knight', year: 2017, tmdbId: 335988, posterPath: 'https://image.tmdb.org/t/p/w342/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Animated films',
        blurb: 'The 1986 film belongs to the TV series of the 1980s. Transformers One tells how Optimus Prime and Megatron began, on Cybertron.',
        items: [
          { title: 'The Transformers: The Movie', year: 1986, tmdbId: 1857, posterPath: 'https://image.tmdb.org/t/p/w342/xJ5W0mOAWCVaXmU0pBZh4NjSRv2.jpg', kind: 'film', note: 'follows the 1980s TV series' },
          { title: 'Transformers One', year: 2024, tmdbId: 698687, posterPath: 'https://image.tmdb.org/t/p/w342/iRCgqpdVE4wyLQvGYU3ZP7pAtUc.jpg', kind: 'film', note: 'an origin story' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I watch Bumblebee first?',
        a: [
          'Yes. It is set 20 years before the 2007 film and needs nothing before it. Rise of the Beasts is its sequel, so keep those two in order.',
        ],
      },
      {
        q: 'Where does Transformers One fit?',
        a: [
          'Before all the others. It is an animated origin story about Optimus Prime and Megatron, set on their home planet, and it can be watched at any point.',
        ],
      },
      {
        q: 'Which Transformers movies did Michael Bay direct?',
        a: [
          'The first five, from Transformers (2007) to The Last Knight (2017). Travis Knight directed Bumblebee, and Steven Caple Jr. directed Rise of the Beasts.',
        ],
      },
      {
        q: 'How long are the Transformers movies?',
        a: [
          'The seven live-action films run 16 hours 48 minutes in total. Transformers One adds 1 hour 44 minutes, and the 1986 film 1 hour 25 minutes.',
        ],
      },
    ],
  },
  {
    slug: '28-days-later-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/x085XrfEmU31QeXgMFttmuoGr0Y.jpg',
    heroPosition: 'center 60%',
    franchise: '28 Days Later',
    group: 'horror',
    title: '28 Days Later movies in order, up to The Bone Temple',
    metaDescription: 'The four 28 Days Later movies in order: 28 Days Later, 28 Weeks Later, 28 Years Later and The Bone Temple, which ones you need, and what comes next.',
    h1: '28 Days Later movies in order',
    intro: [
      'Four films from 2002 to 2026, set in a Britain hit by the Rage Virus. Release order is also story order.',
      'For the shortest route, watch 28 Days Later, then 28 Years Later and The Bone Temple. 28 Weeks Later tells a story of its own.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out, which is also the order of the story.',
        items: [
          { title: '28 Days Later', year: 2002, tmdbId: 170, posterPath: 'https://image.tmdb.org/t/p/w342/sQckQRt17VaWbo39GIu0TMOiszq.jpg', kind: 'film', note: 'the first outbreak' },
          { title: '28 Weeks Later', year: 2007, tmdbId: 1562, posterPath: 'https://image.tmdb.org/t/p/w342/oix0aNv1lvW3nUGspUyvSIBlpbs.jpg', kind: 'film', note: 'seven months later, new characters' },
          { title: '28 Years Later', year: 2025, tmdbId: 1100988, posterPath: 'https://image.tmdb.org/t/p/w342/n5FygjEppOvac6yEaowi26nTyw3.jpg', kind: 'film', note: '28 years after the outbreak' },
          { title: '28 Years Later: The Bone Temple', year: 2026, tmdbId: 1272837, posterPath: 'https://image.tmdb.org/t/p/w342/kK1BGkG3KAvWB0WMV1DfOx9yTMZ.jpg', kind: 'film', note: 'continues 28 Years Later' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to watch 28 Weeks Later?',
        a: [
          'Not to follow the later films. It is a standalone sequel with its own characters. 28 Years Later only mentions that the virus had reached mainland Europe and was driven back.',
        ],
      },
      {
        q: 'Can I start with 28 Years Later?',
        a: [
          'Yes. It has new characters and is set 28 years after the outbreak, which 28 Days Later shows from the start. The Bone Temple is its direct sequel, so keep those two in order.',
        ],
      },
      {
        q: 'Will there be another film after The Bone Temple?',
        a: [
          'Yes. Sony approved a third film of the new trilogy in December 2025, with Danny Boyle directing and Alex Garland writing. It has no release date yet.',
        ],
      },
      {
        q: 'How long are the 28 Days Later movies?',
        a: [
          'The four films run 7 hours 16 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'halloween-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/aRka9neADW1M0Zf9lF8kW2jEgXe.jpg',
    heroPosition: 'center 25%',
    franchise: 'Halloween',
    group: 'horror',
    title: 'Halloween movies in order: 13 films and their timelines',
    metaDescription: 'All 13 Halloween movies in release order, then each timeline on its own, so you know which films belong together and which ones you can skip.',
    h1: 'Halloween movies in order',
    intro: [
      'Thirteen films from 1978 to 2022, and the later ones often ignore the earlier ones. After the release order, this page lists each timeline on its own.',
      'The shortest route is four films: Halloween (1978), Halloween (2018), Halloween Kills and Halloween Ends.',
    ],
    sections: [
      {
        heading: 'Release order, all 13 films',
        blurb: 'Every film in the order it came out.',
        items: [
          { title: 'Halloween', year: 1978, tmdbId: 948, posterPath: 'https://image.tmdb.org/t/p/w342/wijlZ3HaYMvlDTPqJoTCWKFkCPU.jpg', kind: 'film', note: 'the original' },
          { title: 'Halloween II', year: 1981, tmdbId: 11281, posterPath: 'https://image.tmdb.org/t/p/w342/3nX5HHGgOKaVMxXwMLT9DHO1Ne6.jpg', kind: 'film' },
          { title: 'Halloween III: Season of the Witch', year: 1982, tmdbId: 10676, posterPath: 'https://image.tmdb.org/t/p/w342/WABfdeaThFYXCySGIOvRNv2sSW.jpg', kind: 'film', note: 'a separate story' },
          { title: 'Halloween 4: The Return of Michael Myers', year: 1988, tmdbId: 11357, posterPath: 'https://image.tmdb.org/t/p/w342/eFSOkXF9n9hsfGv45MDsPixiOyx.jpg', kind: 'film' },
          { title: 'Halloween 5: The Revenge of Michael Myers', year: 1989, tmdbId: 11361, posterPath: 'https://image.tmdb.org/t/p/w342/rYvP6yMXCIVHnkVtwGaAXFmpzkB.jpg', kind: 'film' },
          { title: 'Halloween: The Curse of Michael Myers', year: 1995, tmdbId: 10987, posterPath: 'https://image.tmdb.org/t/p/w342/noCnM8nEI2bEDSdKHh0RKbwBwbC.jpg', kind: 'film' },
          { title: 'Halloween H20: 20 Years Later', year: 1998, tmdbId: 11675, posterPath: 'https://image.tmdb.org/t/p/w342/lqLXUm3oK59sGJKRH2Zjj2m3iMg.jpg', kind: 'film' },
          { title: 'Halloween: Resurrection', year: 2002, tmdbId: 11442, posterPath: 'https://image.tmdb.org/t/p/w342/1mlKwbNzJCGzqe4i0ZEJtUUL290.jpg', kind: 'film' },
          { title: 'Halloween', year: 2007, tmdbId: 2082, posterPath: 'https://image.tmdb.org/t/p/w342/cD8JrfSEI4j7WVnKM1GdiYzMoUh.jpg', kind: 'film', note: 'remake' },
          { title: 'Halloween II', year: 2009, tmdbId: 24150, posterPath: 'https://image.tmdb.org/t/p/w342/vSHPM4LQDpWdQrD5KZWK6wNqSOD.jpg', kind: 'film', note: 'sequel to the remake' },
          { title: 'Halloween', year: 2018, tmdbId: 424139, posterPath: 'https://image.tmdb.org/t/p/w342/f7JAX5EGk4GgsEnus6OxyzwpFp7.jpg', kind: 'film', note: 'sequel to the 1978 film' },
          { title: 'Halloween Kills', year: 2021, tmdbId: 610253, posterPath: 'https://image.tmdb.org/t/p/w342/4CclCDyQXBBgz62Qtp3CoflQE5g.jpg', kind: 'film' },
          { title: 'Halloween Ends', year: 2022, tmdbId: 616820, posterPath: 'https://image.tmdb.org/t/p/w342/q06saepaXeBdkMibuN4R2fXmgIw.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The 2018 timeline',
        blurb: 'Four films. The 2018 film continues the original and ignores everything in between.',
        items: [
          { title: 'Halloween', year: 1978, tmdbId: 948, posterPath: 'https://image.tmdb.org/t/p/w342/wijlZ3HaYMvlDTPqJoTCWKFkCPU.jpg', kind: 'film' },
          { title: 'Halloween', year: 2018, tmdbId: 424139, posterPath: 'https://image.tmdb.org/t/p/w342/f7JAX5EGk4GgsEnus6OxyzwpFp7.jpg', kind: 'film', note: '40 years later' },
          { title: 'Halloween Kills', year: 2021, tmdbId: 610253, posterPath: 'https://image.tmdb.org/t/p/w342/4CclCDyQXBBgz62Qtp3CoflQE5g.jpg', kind: 'film' },
          { title: 'Halloween Ends', year: 2022, tmdbId: 616820, posterPath: 'https://image.tmdb.org/t/p/w342/q06saepaXeBdkMibuN4R2fXmgIw.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The first timeline',
        blurb: 'Five films, from the original to The Curse of Michael Myers.',
        items: [
          { title: 'Halloween', year: 1978, tmdbId: 948, posterPath: 'https://image.tmdb.org/t/p/w342/wijlZ3HaYMvlDTPqJoTCWKFkCPU.jpg', kind: 'film' },
          { title: 'Halloween II', year: 1981, tmdbId: 11281, posterPath: 'https://image.tmdb.org/t/p/w342/3nX5HHGgOKaVMxXwMLT9DHO1Ne6.jpg', kind: 'film' },
          { title: 'Halloween 4: The Return of Michael Myers', year: 1988, tmdbId: 11357, posterPath: 'https://image.tmdb.org/t/p/w342/eFSOkXF9n9hsfGv45MDsPixiOyx.jpg', kind: 'film' },
          { title: 'Halloween 5: The Revenge of Michael Myers', year: 1989, tmdbId: 11361, posterPath: 'https://image.tmdb.org/t/p/w342/rYvP6yMXCIVHnkVtwGaAXFmpzkB.jpg', kind: 'film' },
          { title: 'Halloween: The Curse of Michael Myers', year: 1995, tmdbId: 10987, posterPath: 'https://image.tmdb.org/t/p/w342/noCnM8nEI2bEDSdKHh0RKbwBwbC.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The H20 timeline',
        blurb: 'Four films. H20 continues Halloween II and leaves out the fourth, fifth and sixth film.',
        items: [
          { title: 'Halloween', year: 1978, tmdbId: 948, posterPath: 'https://image.tmdb.org/t/p/w342/wijlZ3HaYMvlDTPqJoTCWKFkCPU.jpg', kind: 'film' },
          { title: 'Halloween II', year: 1981, tmdbId: 11281, posterPath: 'https://image.tmdb.org/t/p/w342/3nX5HHGgOKaVMxXwMLT9DHO1Ne6.jpg', kind: 'film' },
          { title: 'Halloween H20: 20 Years Later', year: 1998, tmdbId: 11675, posterPath: 'https://image.tmdb.org/t/p/w342/lqLXUm3oK59sGJKRH2Zjj2m3iMg.jpg', kind: 'film', note: '20 years later' },
          { title: 'Halloween: Resurrection', year: 2002, tmdbId: 11442, posterPath: 'https://image.tmdb.org/t/p/w342/1mlKwbNzJCGzqe4i0ZEJtUUL290.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The remakes',
        blurb: 'Two films by Rob Zombie that start the story again.',
        items: [
          { title: 'Halloween', year: 2007, tmdbId: 2082, posterPath: 'https://image.tmdb.org/t/p/w342/cD8JrfSEI4j7WVnKM1GdiYzMoUh.jpg', kind: 'film' },
          { title: 'Halloween II', year: 2009, tmdbId: 24150, posterPath: 'https://image.tmdb.org/t/p/w342/vSHPM4LQDpWdQrD5KZWK6wNqSOD.jpg', kind: 'film' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Which films do I need before Halloween (2018)?',
        a: [
          'Only the 1978 original. The 2018 film is a sequel to it and ignores all the others.',
        ],
      },
      {
        q: 'Why is Michael Myers not in Halloween III?',
        a: [
          'John Carpenter and Debra Hill agreed to a third film only if it was not a sequel to Halloween II. Season of the Witch tells a separate story, and Michael Myers came back in the fourth film.',
        ],
      },
      {
        q: 'Will there be another Halloween movie?',
        a: [
          'A new film was reported in June 2026, planned for 2028, fifty years after the first one.',
        ],
      },
      {
        q: 'How long are the Halloween movies?',
        a: [
          'All 13 films run 21 hours 7 minutes in total. The four films of the 2018 timeline take 6 hours 53 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'yellowstone-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/ynSOcgDLZfdLCZfRSYZGiTgYJVo.jpg',
    heroPosition: 'center 20%',
    franchise: 'Yellowstone',
    group: 'tv',
    title: 'Yellowstone in order: 1883, 1923 and the sequels',
    metaDescription: 'Yellowstone, 1883, 1923, Marshals and Dutton Ranch in release order and story order, where to start, and why The Madison is not on the list.',
    h1: 'Yellowstone shows in order',
    intro: [
      'Five series about the Dutton family. Yellowstone came first, in 2018; two prequels and two sequels followed.',
      'Start with Yellowstone or with 1883. Marshals and Dutton Ranch take place after Yellowstone ends, so keep those two for last.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The series in the order they started.',
        items: [
          { title: 'Yellowstone', year: 2018, tmdbId: 73586, posterPath: 'https://image.tmdb.org/t/p/w342/peNC0eyc3TQJa6x4TdKcBPNP4t0.jpg', kind: 'series', note: 'the main series, five seasons' },
          { title: '1883', year: 2021, tmdbId: 118357, posterPath: 'https://image.tmdb.org/t/p/w342/waLbm384SQDwLTCn6ttPqQS5kfV.jpg', kind: 'series', note: 'prequel, one season' },
          { title: '1923', year: 2022, tmdbId: 157744, posterPath: 'https://image.tmdb.org/t/p/w342/zgZRJZvZn5cpsWAB0zMUdad3iZd.jpg', kind: 'series', note: 'prequel, two seasons' },
          { title: 'Marshals', year: 2026, tmdbId: 290856, posterPath: 'https://image.tmdb.org/t/p/w342/zV1MRb6eqx6Uj3NSXquZFfz75pa.jpg', kind: 'series', note: 'sequel, with Kayce Dutton' },
          { title: 'Dutton Ranch', year: 2026, tmdbId: 299167, posterPath: 'https://image.tmdb.org/t/p/w342/xsiecCxd8lkcAluw0wWwbW5CwSv.jpg', kind: 'series', note: 'sequel, with Beth and Rip' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The prequels first. Marshals and Dutton Ranch both take place after Yellowstone and follow different members of the family.',
        items: [
          { title: '1883', year: 2021, tmdbId: 118357, posterPath: 'https://image.tmdb.org/t/p/w342/waLbm384SQDwLTCn6ttPqQS5kfV.jpg', kind: 'series', note: 'set in 1883' },
          { title: '1923', year: 2022, tmdbId: 157744, posterPath: 'https://image.tmdb.org/t/p/w342/zgZRJZvZn5cpsWAB0zMUdad3iZd.jpg', kind: 'series', note: 'set in 1923' },
          { title: 'Yellowstone', year: 2018, tmdbId: 73586, posterPath: 'https://image.tmdb.org/t/p/w342/peNC0eyc3TQJa6x4TdKcBPNP4t0.jpg', kind: 'series', note: 'present day' },
          { title: 'Marshals', year: 2026, tmdbId: 290856, posterPath: 'https://image.tmdb.org/t/p/w342/zV1MRb6eqx6Uj3NSXquZFfz75pa.jpg', kind: 'series', note: 'after Yellowstone' },
          { title: 'Dutton Ranch', year: 2026, tmdbId: 299167, posterPath: 'https://image.tmdb.org/t/p/w342/xsiecCxd8lkcAluw0wWwbW5CwSv.jpg', kind: 'series', note: 'after Yellowstone' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I watch 1883 before Yellowstone?',
        a: [
          'You do not have to. It tells how the Duttons came to Montana, with other characters, and it is complete in ten episodes. James and Margaret Dutton from 1883 appear in flashbacks in the fourth season of Yellowstone, so it also fits in before that season.',
        ],
      },
      {
        q: 'Is The Madison part of Yellowstone?',
        a: [
          'No. It was first announced as a sequel to Yellowstone and became a series of its own, about another family, the Clyburns.',
        ],
      },
      {
        q: 'Are Marshals and Dutton Ranch finished?',
        a: [
          'No. The second season of Marshals started in October 2026, and Dutton Ranch has been renewed for a second season.',
        ],
      },
      {
        q: 'How long is Yellowstone?',
        a: [
          'Its five seasons are 53 episodes, about 45 hours. 1883 adds about 9 hours in 10 episodes, and 1923 about 15 hours in 15 episodes.',
        ],
      },
    ],
  },
  {
    slug: 'friday-the-13th-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/j1PzqAMU4LzUnz60q9EEqmeX24n.jpg',
    heroPosition: 'center 18%',
    franchise: 'Friday the 13th',
    group: 'horror',
    title: 'Friday the 13th movies in order, with Crystal Lake',
    metaDescription: 'All 12 Friday the 13th movies in release order and story order, where Freddy vs. Jason and Jason X fit, and the prequel series Crystal Lake.',
    h1: 'Friday the 13th movies in order',
    intro: [
      'Twelve films from 1980 to 2009, and Crystal Lake, a prequel series that started in October 2026. A new film, Jason, is due in 2027.',
      'Release order works for a first watch. Story order changes three things: Crystal Lake goes first, Freddy vs. Jason moves before Jason X, and the 2009 film stands alone.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'Friday the 13th', year: 1980, tmdbId: 4488, posterPath: 'https://image.tmdb.org/t/p/w342/uGGpnWHOmWTARVN9wbC1nPxNgps.jpg', kind: 'film', note: 'the first film' },
          { title: 'Friday the 13th Part 2', year: 1981, tmdbId: 9725, posterPath: 'https://image.tmdb.org/t/p/w342/92rGctBMTv4uaSlIBVnhz01kRWL.jpg', kind: 'film' },
          { title: 'Friday the 13th Part III', year: 1982, tmdbId: 9728, posterPath: 'https://image.tmdb.org/t/p/w342/9kukTSlgFgXnQGdpcHvHcpTDiUc.jpg', kind: 'film', note: 'the hockey mask appears' },
          { title: 'Friday the 13th: The Final Chapter', year: 1984, tmdbId: 9730, posterPath: 'https://image.tmdb.org/t/p/w342/1J7zudfR3VLPwAf9lK5YPfSu0n6.jpg', kind: 'film' },
          { title: 'Friday the 13th: A New Beginning', year: 1985, tmdbId: 9731, posterPath: 'https://image.tmdb.org/t/p/w342/ewnIs4aCuWnKQ13Eaj8f3ybrQc8.jpg', kind: 'film' },
          { title: 'Friday the 13th Part VI: Jason Lives', year: 1986, tmdbId: 10225, posterPath: 'https://image.tmdb.org/t/p/w342/6vdUpHvkspQonXBdWcLWW5ciEPJ.jpg', kind: 'film' },
          { title: 'Friday the 13th Part VII: The New Blood', year: 1988, tmdbId: 10281, posterPath: 'https://image.tmdb.org/t/p/w342/rUzk9Qnyz2FZGxHMBrq6DYIQZkO.jpg', kind: 'film' },
          { title: 'Friday the 13th Part VIII: Jason Takes Manhattan', year: 1989, tmdbId: 10283, posterPath: 'https://image.tmdb.org/t/p/w342/6ezOsZ9UzqGnbDokaatxdOWP6e9.jpg', kind: 'film' },
          { title: 'Jason Goes to Hell: The Final Friday', year: 1993, tmdbId: 10285, posterPath: 'https://image.tmdb.org/t/p/w342/Aacq05foqiWdXqetFv02HBvMoJy.jpg', kind: 'film' },
          { title: 'Jason X', year: 2001, tmdbId: 11470, posterPath: 'https://image.tmdb.org/t/p/w342/ggOND0hfoE0f3K857joSzEeIchb.jpg', kind: 'film', note: 'set in the future' },
          { title: 'Freddy vs. Jason', year: 2003, tmdbId: 6466, posterPath: 'https://image.tmdb.org/t/p/w342/ffoBCQ7y63Tvo48HsJqr1XOiqiV.jpg', kind: 'film', note: 'crossover with A Nightmare on Elm Street' },
          { title: 'Friday the 13th', year: 2009, tmdbId: 13207, posterPath: 'https://image.tmdb.org/t/p/w342/3Ppxf9tQEkDgVS2JmdQ47LD56jG.jpg', kind: 'film', note: 'a new start' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'The prequel series and the first eleven films. The 2009 film is not part of this story.',
        items: [
          { title: 'Crystal Lake', year: 2026, tmdbId: 213562, posterPath: 'https://image.tmdb.org/t/p/w342/3ENhExiD2fcjk5FX0AcAXcvLu9N.jpg', kind: 'series', note: 'one season so far, set in 1972' },
          { title: 'Friday the 13th', year: 1980, tmdbId: 4488, posterPath: 'https://image.tmdb.org/t/p/w342/uGGpnWHOmWTARVN9wbC1nPxNgps.jpg', kind: 'film' },
          { title: 'Friday the 13th Part 2', year: 1981, tmdbId: 9725, posterPath: 'https://image.tmdb.org/t/p/w342/92rGctBMTv4uaSlIBVnhz01kRWL.jpg', kind: 'film' },
          { title: 'Friday the 13th Part III', year: 1982, tmdbId: 9728, posterPath: 'https://image.tmdb.org/t/p/w342/9kukTSlgFgXnQGdpcHvHcpTDiUc.jpg', kind: 'film' },
          { title: 'Friday the 13th: The Final Chapter', year: 1984, tmdbId: 9730, posterPath: 'https://image.tmdb.org/t/p/w342/1J7zudfR3VLPwAf9lK5YPfSu0n6.jpg', kind: 'film' },
          { title: 'Friday the 13th: A New Beginning', year: 1985, tmdbId: 9731, posterPath: 'https://image.tmdb.org/t/p/w342/ewnIs4aCuWnKQ13Eaj8f3ybrQc8.jpg', kind: 'film' },
          { title: 'Friday the 13th Part VI: Jason Lives', year: 1986, tmdbId: 10225, posterPath: 'https://image.tmdb.org/t/p/w342/6vdUpHvkspQonXBdWcLWW5ciEPJ.jpg', kind: 'film' },
          { title: 'Friday the 13th Part VII: The New Blood', year: 1988, tmdbId: 10281, posterPath: 'https://image.tmdb.org/t/p/w342/rUzk9Qnyz2FZGxHMBrq6DYIQZkO.jpg', kind: 'film' },
          { title: 'Friday the 13th Part VIII: Jason Takes Manhattan', year: 1989, tmdbId: 10283, posterPath: 'https://image.tmdb.org/t/p/w342/6ezOsZ9UzqGnbDokaatxdOWP6e9.jpg', kind: 'film' },
          { title: 'Jason Goes to Hell: The Final Friday', year: 1993, tmdbId: 10285, posterPath: 'https://image.tmdb.org/t/p/w342/Aacq05foqiWdXqetFv02HBvMoJy.jpg', kind: 'film' },
          { title: 'Freddy vs. Jason', year: 2003, tmdbId: 6466, posterPath: 'https://image.tmdb.org/t/p/w342/ffoBCQ7y63Tvo48HsJqr1XOiqiV.jpg', kind: 'film', note: 'set before Jason X' },
          { title: 'Jason X', year: 2001, tmdbId: 11470, posterPath: 'https://image.tmdb.org/t/p/w342/ggOND0hfoE0f3K857joSzEeIchb.jpg', kind: 'film', note: 'most of it set around the year 2455' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does Jason get his hockey mask?',
        a: [
          'In Friday the 13th Part III (1982). He takes it from one of his victims and wears it from then on.',
        ],
      },
      {
        q: 'Should I watch Crystal Lake first?',
        a: [
          'Not on a first watch. The 1980 film keeps a secret, and a prequel about Pamela Voorhees, Jason\'s mother, can spoil it. The series has one season of eight episodes, and a second was ordered in December 2026.',
        ],
      },
      {
        q: 'Is there a new Friday the 13th movie?',
        a: [
          'Yes. It is called Jason, Steve Miner directs, and its release date is August 13, 2027. Miner also directed Part 2 and Part III.',
        ],
      },
      {
        q: 'Do I need the Nightmare on Elm Street films for Freddy vs. Jason?',
        a: [
          'It helps to know who Freddy Krueger is, and the first A Nightmare on Elm Street (1984) is enough for that. The film explains the rest.',
        ],
      },
      {
        q: 'How long are the Friday the 13th movies?',
        a: [
          'The twelve films run 18 hours 26 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'batman-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/IYUD7rAIXzBM91TT3Z5fILUS7n.jpg',
    heroPosition: 'center 45%',
    franchise: 'Batman',
    group: 'superhero',
    title: 'Batman movies in order: which ones belong together',
    metaDescription: 'The Batman movies in order, sorted by the story they belong to: The Dark Knight trilogy, The Batman and The Penguin, and the films of 1989 to 1997.',
    h1: 'Batman movies in order',
    intro: [
      'The Batman films are several separate stories, not one long series. Pick one, watch it in order, and skip the rest if you like.',
      'New to all of them? Start with The Dark Knight trilogy, or with The Batman (2022) if you want to be ready for its sequel in 2028.',
    ],
    sections: [
      {
        heading: 'The Dark Knight trilogy',
        blurb: 'Christopher Nolan\'s three films with Christian Bale. One story with a beginning and an end.',
        items: [
          { title: 'Batman Begins', year: 2005, tmdbId: 272, posterPath: 'https://image.tmdb.org/t/p/w342/sPX89Td70IDDjVr85jdSBb4rWGr.jpg', kind: 'film', note: 'how Bruce Wayne becomes Batman' },
          { title: 'The Dark Knight', year: 2008, tmdbId: 155, posterPath: 'https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg', kind: 'film', note: 'with Heath Ledger as the Joker' },
          { title: 'The Dark Knight Rises', year: 2012, tmdbId: 49026, posterPath: 'https://image.tmdb.org/t/p/w342/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg', kind: 'film', note: 'the ending' },
        ],
      },
      {
        heading: 'The Batman and The Penguin',
        blurb: 'Matt Reeves\'s films with Robert Pattinson. The Penguin follows the events of the film and leads into the sequel.',
        items: [
          { title: 'The Batman', year: 2022, tmdbId: 414906, posterPath: 'https://image.tmdb.org/t/p/w342/74xTEgt7R36Fpooo50r9T25onhq.jpg', kind: 'film' },
          { title: 'The Penguin', year: 2024, tmdbId: 194764, posterPath: 'https://image.tmdb.org/t/p/w342/vOWcqC4oDQws1doDWLO7d3dh5qc.jpg', kind: 'series', note: 'one season of eight episodes' },
        ],
      },
      {
        heading: 'The films of 1989 to 1997',
        blurb: 'Four films with three Batmen: Michael Keaton in the first two, then Val Kilmer, then George Clooney.',
        items: [
          { title: 'Batman', year: 1989, tmdbId: 268, posterPath: 'https://image.tmdb.org/t/p/w342/cij4dd21v2Rk2YtUQbV5kW69WB2.jpg', kind: 'film', note: 'with Jack Nicholson as the Joker' },
          { title: 'Batman Returns', year: 1992, tmdbId: 364, posterPath: 'https://image.tmdb.org/t/p/w342/jKBjeXM7iBBV9UkUcOXx3m7FSHY.jpg', kind: 'film', note: 'with Catwoman and the Penguin' },
          { title: 'Batman Forever', year: 1995, tmdbId: 414, posterPath: 'https://image.tmdb.org/t/p/w342/i0fJS8M5UKoETjjJ0zwUiKaR8tr.jpg', kind: 'film', note: 'with Val Kilmer' },
          { title: 'Batman & Robin', year: 1997, tmdbId: 415, posterPath: 'https://image.tmdb.org/t/p/w342/i7hEUpDuMN2LOrCEifFyGSHZQSY.jpg', kind: 'film', note: 'with George Clooney' },
        ],
      },
      {
        heading: 'Films that stand alone',
        blurb: 'Each of these can be watched without any other.',
        items: [
          { title: 'Batman', year: 1966, tmdbId: 2661, posterPath: 'https://image.tmdb.org/t/p/w342/zzoPxWHnPa0eyfkMLgwbNvdEcVF.jpg', kind: 'film', note: 'with Adam West, from the 1960s TV series' },
          { title: 'Batman: Mask of the Phantasm', year: 1993, tmdbId: 14919, posterPath: 'https://image.tmdb.org/t/p/w342/hT4ehUteagUrhUOHAtmYiY7mp5l.jpg', kind: 'film', note: 'animated, from Batman: The Animated Series' },
          { title: 'The Lego Batman Movie', year: 2017, tmdbId: 324849, posterPath: 'https://image.tmdb.org/t/p/w342/e1TliRWOdXQ73pRunbpFiGst6Kd.jpg', kind: 'film', note: 'animated comedy, a spin-off of The Lego Movie' },
        ],
      },
    ],
    related: [
      { href: '/dceu-watch-order', label: 'DCEU movies in order, with Ben Affleck\'s Batman' },
      { href: '/dcu-watch-order', label: 'DC Universe watch order, the current one' },
    ],
    faqs: [
      {
        q: 'Which Batman movie should I watch first?',
        a: [
          'Batman Begins (2005). It tells how Bruce Wayne becomes Batman, and The Dark Knight and The Dark Knight Rises continue it.',
        ],
      },
      {
        q: 'Is The Batman (2022) connected to The Dark Knight?',
        a: [
          'No. It is a new start with Robert Pattinson. It also stands apart from the films with Ben Affleck.',
        ],
      },
      {
        q: 'When does The Batman: Part II come out?',
        a: [
          'In US cinemas on February 18, 2028. The Penguin sets up its story, so watch the series between the two films.',
        ],
      },
      {
        q: 'Where are the Ben Affleck films?',
        a: [
          'They belong to the DC Extended Universe, next to Superman and Wonder Woman, and start with Batman v Superman: Dawn of Justice (2016). Our DCEU page has them in order.',
        ],
      },
      {
        q: 'How long is The Dark Knight trilogy?',
        a: [
          'The three films run 7 hours 37 minutes in total. The four films of 1989 to 1997 run 8 hours 18 minutes.',
        ],
      },
    ],
  },
  {
    slug: 'avatar-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/cd8YDn7M0lfaHhZdU6MvCDxPalP.jpg',
    heroPosition: 'center 40%',
    franchise: 'Avatar',
    group: 'scifi',
    title: 'Avatar movies in order, up to Fire and Ash',
    metaDescription: 'James Cameron\'s Avatar movies in order: Avatar, The Way of Water and Fire and Ash, how long they are, and when Avatar 4 and Avatar 5 come out.',
    h1: 'Avatar movies in order',
    intro: [
      'Three films from 2009 to 2025, all directed by James Cameron and set on the moon Pandora. Release order is also story order.',
      'Two more are planned, for 2029 and 2031.',
    ],
    sections: [
      {
        heading: 'Release and story order',
        blurb: 'One order for both.',
        items: [
          { title: 'Avatar', year: 2009, tmdbId: 19995, posterPath: 'https://image.tmdb.org/t/p/w342/gKY6q7SjCkAU6FqvqWybDYgUKIF.jpg', kind: 'film', note: 'set in 2154' },
          { title: 'Avatar: The Way of Water', year: 2022, tmdbId: 76600, posterPath: 'https://image.tmdb.org/t/p/w342/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', kind: 'film', note: 'set 16 years after the first film' },
          { title: 'Avatar: Fire and Ash', year: 2025, tmdbId: 83533, posterPath: 'https://image.tmdb.org/t/p/w342/bRBeSHfGHwkEpImlhxPmOcUsaeg.jpg', kind: 'film', note: 'starts shortly after The Way of Water' },
        ],
      },
    ],
    related: [
      { href: '/avatar-the-last-airbender-watch-order', label: 'Avatar: The Last Airbender in order, the animated series' },
    ],
    faqs: [
      {
        q: 'Do I need to watch The Way of Water before Fire and Ash?',
        a: [
          'Yes. Fire and Ash starts shortly after it ends and continues the story of the same family, the Sullys.',
        ],
      },
      {
        q: 'When does Avatar 4 come out?',
        a: [
          'It is planned for December 21, 2029, and Avatar 5 for December 19, 2031. About a third of Avatar 4 is already filmed.',
        ],
      },
      {
        q: 'Is Avatar connected to Avatar: The Last Airbender?',
        a: [
          'No. They only share a word in the title. The Last Airbender is an animated series from Nickelodeon, and it has its own page here.',
        ],
      },
      {
        q: 'How long are the Avatar movies?',
        a: [
          'Avatar runs 2 hours 42 minutes, The Way of Water 3 hours 12 minutes and Fire and Ash 3 hours 18 minutes. That is 9 hours 12 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'saw-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/nUxj07TNO7BqWNo4breBreN5QdR.jpg',
    heroPosition: 'center 40%',
    franchise: 'Saw',
    group: 'horror',
    title: 'Saw movies in order: release and story order',
    metaDescription: 'All ten Saw movies in release order and story order, from Saw (2004) to Saw X, where Saw X, Jigsaw and Spiral fit, and what is known about the next film.',
    h1: 'Saw movies in order',
    intro: [
      'Ten films from 2004 to 2023 about John Kramer, the killer known as Jigsaw, and the people who carry on his work.',
      'Watch in release order the first time. The films jump back and forth in time, and the later ones give away the endings of the earlier ones. Story order moves only one film, Saw X, and is for a rewatch.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The films in the order they came out.',
        items: [
          { title: 'Saw', year: 2004, tmdbId: 176, posterPath: 'https://image.tmdb.org/t/p/w342/4da0TS3iQ1IzuyhDS8elgkmOfrN.jpg', kind: 'film', note: 'the first film' },
          { title: 'Saw II', year: 2005, tmdbId: 215, posterPath: 'https://image.tmdb.org/t/p/w342/gTnaTysN8HsvVQqTRUh8m35mmUA.jpg', kind: 'film' },
          { title: 'Saw III', year: 2006, tmdbId: 214, posterPath: 'https://image.tmdb.org/t/p/w342/4iO9n24Rb10peXV0JH2EldIOrAp.jpg', kind: 'film' },
          { title: 'Saw IV', year: 2007, tmdbId: 663, posterPath: 'https://image.tmdb.org/t/p/w342/ku1QdCXOU4ckz3zxLLlis8MIJVm.jpg', kind: 'film' },
          { title: 'Saw V', year: 2008, tmdbId: 11917, posterPath: 'https://image.tmdb.org/t/p/w342/rKl79KqLXg60KFyKsLe4wSSjQ08.jpg', kind: 'film' },
          { title: 'Saw VI', year: 2009, tmdbId: 22804, posterPath: 'https://image.tmdb.org/t/p/w342/aitPLjQ47emKTsYZ6Jdar1yw6X1.jpg', kind: 'film' },
          { title: 'Saw 3D', year: 2010, tmdbId: 41439, posterPath: 'https://image.tmdb.org/t/p/w342/qHCZ6LjtmqWDfXXN28TlIC9OppK.jpg', kind: 'film' },
          { title: 'Jigsaw', year: 2017, tmdbId: 298250, posterPath: 'https://image.tmdb.org/t/p/w342/7RwHxhdUNS996JPFNB9a7CJtlwR.jpg', kind: 'film', note: 'set about ten years after Saw III' },
          { title: 'Spiral: From the Book of Saw', year: 2021, tmdbId: 602734, posterPath: 'https://image.tmdb.org/t/p/w342/cTvSDfBuXTZTdRCNduGMANd7VEP.jpg', kind: 'film', note: 'spin-off with Chris Rock' },
          { title: 'Saw X', year: 2023, tmdbId: 951491, posterPath: 'https://image.tmdb.org/t/p/w342/u7Lp1Hi8aBS73jv4KRMIv5aK4ax.jpg', kind: 'film', note: 'set between Saw and Saw II' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'For a rewatch. Several films also hold scenes from earlier years, so this goes by the main story of each.',
        items: [
          { title: 'Saw', year: 2004, tmdbId: 176, posterPath: 'https://image.tmdb.org/t/p/w342/4da0TS3iQ1IzuyhDS8elgkmOfrN.jpg', kind: 'film' },
          { title: 'Saw X', year: 2023, tmdbId: 951491, posterPath: 'https://image.tmdb.org/t/p/w342/u7Lp1Hi8aBS73jv4KRMIv5aK4ax.jpg', kind: 'film', note: 'between the first two films' },
          { title: 'Saw II', year: 2005, tmdbId: 215, posterPath: 'https://image.tmdb.org/t/p/w342/gTnaTysN8HsvVQqTRUh8m35mmUA.jpg', kind: 'film' },
          { title: 'Saw III', year: 2006, tmdbId: 214, posterPath: 'https://image.tmdb.org/t/p/w342/4iO9n24Rb10peXV0JH2EldIOrAp.jpg', kind: 'film' },
          { title: 'Saw IV', year: 2007, tmdbId: 663, posterPath: 'https://image.tmdb.org/t/p/w342/ku1QdCXOU4ckz3zxLLlis8MIJVm.jpg', kind: 'film', note: 'at the same time as Saw III' },
          { title: 'Saw V', year: 2008, tmdbId: 11917, posterPath: 'https://image.tmdb.org/t/p/w342/rKl79KqLXg60KFyKsLe4wSSjQ08.jpg', kind: 'film' },
          { title: 'Saw VI', year: 2009, tmdbId: 22804, posterPath: 'https://image.tmdb.org/t/p/w342/aitPLjQ47emKTsYZ6Jdar1yw6X1.jpg', kind: 'film' },
          { title: 'Saw 3D', year: 2010, tmdbId: 41439, posterPath: 'https://image.tmdb.org/t/p/w342/qHCZ6LjtmqWDfXXN28TlIC9OppK.jpg', kind: 'film' },
          { title: 'Jigsaw', year: 2017, tmdbId: 298250, posterPath: 'https://image.tmdb.org/t/p/w342/7RwHxhdUNS996JPFNB9a7CJtlwR.jpg', kind: 'film', note: 'about ten years after Saw III' },
          { title: 'Spiral: From the Book of Saw', year: 2021, tmdbId: 602734, posterPath: 'https://image.tmdb.org/t/p/w342/cTvSDfBuXTZTdRCNduGMANd7VEP.jpg', kind: 'film', note: 'after John Kramer\'s death, no year given' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I watch Saw X without the others?',
        a: [
          'See the first two films before it. Saw X takes place between them, but it gives away the ending of Saw II. The story is its own: John Kramer goes to Mexico for a cancer treatment that turns out to be a fraud.',
        ],
      },
      {
        q: 'Do I need the other films for Spiral?',
        a: [
          'No. It is a spin-off about a new detective and a copycat killer. It helps to know who Jigsaw was, and the first film tells you that.',
        ],
      },
      {
        q: 'Will there be a Saw XI?',
        a: [
          'Yes, a new film is in development. Mike P. Nelson directs, and James Wan and Leigh Whannell, who created the series, produce it. It has no release date yet.',
        ],
      },
      {
        q: 'How long are the Saw movies?',
        a: [
          'The ten films run 16 hours 14 minutes in total.',
        ],
      },
    ],
  },
  {
    slug: 'kung-fu-panda-watch-order',
    published: '2026-12-24',
    modified: '2026-12-24',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/qdthf9WrRDSaIkGVQGhhJ9pz1hn.jpg',
    heroPosition: 'center 12%',
    franchise: 'Kung Fu Panda',
    group: 'family',
    title: 'Kung Fu Panda movies in order, with the series',
    metaDescription: 'The four Kung Fu Panda movies in order, and where the three animated series and the holiday special fit between them.',
    h1: 'Kung Fu Panda movies in order',
    intro: [
      'Four films from 2008 to 2024, three animated series and a few short films. The films tell one story, so watch them in release order.',
      'You can skip the series and still follow every film.',
    ],
    sections: [
      {
        heading: 'The films',
        blurb: 'Release order is also story order.',
        items: [
          { title: 'Kung Fu Panda', year: 2008, tmdbId: 9502, posterPath: 'https://image.tmdb.org/t/p/w342/wWt4JYXTg5Wr3xBW2phBrMKgp3x.jpg', kind: 'film', note: 'Po becomes the Dragon Warrior' },
          { title: 'Kung Fu Panda 2', year: 2011, tmdbId: 49444, posterPath: 'https://image.tmdb.org/t/p/w342/mtqqD00vB4PGRt20gWtGqFhrkd0.jpg', kind: 'film' },
          { title: 'Kung Fu Panda 3', year: 2016, tmdbId: 140300, posterPath: 'https://image.tmdb.org/t/p/w342/oajNi4Su39WAByHI6EONu8G8HYn.jpg', kind: 'film' },
          { title: 'Kung Fu Panda 4', year: 2024, tmdbId: 1011985, posterPath: 'https://image.tmdb.org/t/p/w342/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'The films and series, in story order',
        blurb: 'For fans who want everything. The series fill the time between the films.',
        items: [
          { title: 'Kung Fu Panda', year: 2008, tmdbId: 9502, posterPath: 'https://image.tmdb.org/t/p/w342/wWt4JYXTg5Wr3xBW2phBrMKgp3x.jpg', kind: 'film' },
          { title: 'Kung Fu Panda: Legends of Awesomeness', year: 2011, tmdbId: 39898, posterPath: 'https://image.tmdb.org/t/p/w342/rkq5Jt7boR5v65bDbELHz3DW7sv.jpg', kind: 'series', note: 'three seasons, between the first two films' },
          { title: 'Kung Fu Panda 2', year: 2011, tmdbId: 49444, posterPath: 'https://image.tmdb.org/t/p/w342/mtqqD00vB4PGRt20gWtGqFhrkd0.jpg', kind: 'film' },
          { title: 'Kung Fu Panda 3', year: 2016, tmdbId: 140300, posterPath: 'https://image.tmdb.org/t/p/w342/oajNi4Su39WAByHI6EONu8G8HYn.jpg', kind: 'film' },
          { title: 'Kung Fu Panda: The Paws of Destiny', year: 2018, tmdbId: 82747, posterPath: 'https://image.tmdb.org/t/p/w342/x4yvmIVuXxYKfTlgRtSJnGC1Izs.jpg', kind: 'series', note: '26 episodes, Po teaches four young pandas' },
          { title: 'Kung Fu Panda: The Dragon Knight', year: 2022, tmdbId: 129959, posterPath: 'https://image.tmdb.org/t/p/w342/7C9TKvU5dNyhvoG9kQvRFsg6vlA.jpg', kind: 'series', note: 'three seasons, between the third and fourth films' },
          { title: 'Kung Fu Panda 4', year: 2024, tmdbId: 1011985, posterPath: 'https://image.tmdb.org/t/p/w342/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'A special',
        blurb: 'Short, and fine at any point after the first film.',
        items: [
          { title: 'Kung Fu Panda Holiday', year: 2010, tmdbId: 50393, posterPath: 'https://image.tmdb.org/t/p/w342/vJv3pI8pyS13rLjy0ok7a3BiE0a.jpg', kind: 'film', note: '21 minutes, for the winter holidays' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to watch the Kung Fu Panda series?',
        a: [
          'No. The films do not depend on them. The Dragon Knight is the closest to the films: Jack Black is the voice of Po in it, as he is in the films.',
        ],
      },
      {
        q: 'Do I need the first three films before Kung Fu Panda 4?',
        a: [
          'Not strictly. It has a new villain and a new partner for Po. The first film is worth seeing before it, because its villain Tai Lung returns.',
        ],
      },
      {
        q: 'How long are the Kung Fu Panda movies?',
        a: [
          'The four films run 6 hours 10 minutes in total, each about an hour and a half.',
        ],
      },
    ],
  },
  {
    slug: 'rambo-watch-order',
    published: '2027-01-02',
    modified: '2027-01-02',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/dJrYUXjgYAD95Ho67t7Utdqv8At.jpg',
    heroPosition: 'center 32%',
    franchise: 'Rambo',
    group: 'action',
    title: 'Rambo movies in order, and which title is which',
    metaDescription: 'All five Rambo movies in order, from First Blood (1982) to Last Blood (2019), which title is which, and where the prequel John Rambo fits in 2027.',
    h1: 'Rambo movies in order',
    intro: [
      'Five films from 1982 to 2019 follow John Rambo, a Vietnam veteran played by Sylvester Stallone. Release order is also story order, so there is only one way to watch them.',
      'The titles are the hard part. The first film has no Rambo in its name, the second has both names, and the fourth is simply called Rambo. A prequel, John Rambo, is due in June 2027.',
    ],
    sections: [
      {
        heading: 'Release and story order',
        blurb: 'One order for both.',
        items: [
          { title: 'First Blood', year: 1982, tmdbId: 1368, posterPath: 'https://image.tmdb.org/t/p/w342/a9sa6ERZCpplbPEO7OMWE763CLD.jpg', kind: 'film', note: 'the first film, without Rambo in its name' },
          { title: 'Rambo: First Blood Part II', year: 1985, tmdbId: 1369, posterPath: 'https://image.tmdb.org/t/p/w342/fVwRtWqEPdsCH21BVDGqgkAQcff.jpg', kind: 'film', note: 'the second film, back in Vietnam' },
          { title: 'Rambo III', year: 1988, tmdbId: 1370, posterPath: 'https://image.tmdb.org/t/p/w342/pTVm2HrqV5kOt8tG4ZURNuhrmAq.jpg', kind: 'film', note: 'the third film, in Afghanistan' },
          { title: 'Rambo', year: 2008, tmdbId: 7555, posterPath: 'https://image.tmdb.org/t/p/w342/3mInub5c8o00H7EJ1TrjAqOzIuc.jpg', kind: 'film', note: 'the fourth film, in Burma' },
          { title: 'Rambo: Last Blood', year: 2019, tmdbId: 522938, posterPath: 'https://image.tmdb.org/t/p/w342/kTQ3J8oTTKofAVLYnds2cHUz9KO.jpg', kind: 'film', note: 'the fifth film, in Arizona and Mexico' },
        ],
      },
      {
        heading: 'The prequel',
        blurb: 'Set before First Blood, with a new actor as Rambo.',
        items: [
          { title: 'John Rambo', year: 2027, tmdbId: 1150369, posterPath: 'https://image.tmdb.org/t/p/w342/mTwztXEVTs4WbI3Felv7nUb8MWp.jpg', kind: 'film', note: 'set during the Vietnam War' },
        ],
      },
      {
        heading: 'A cartoon',
        blurb: 'Separate from the films, made for children.',
        items: [
          { title: 'Rambo: The Force of Freedom', year: 1986, tmdbId: 2762, posterPath: 'https://image.tmdb.org/t/p/w342/6VxKeCxPZBQhfzy4FyixKtxhlbU.jpg', kind: 'series', note: '65 episodes' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the first Rambo movie called?',
        a: [
          'First Blood, from 1982, after the novel by David Morrell. The name Rambo came into the title with the second film, Rambo: First Blood Part II.',
        ],
      },
      {
        q: 'Do I need to watch the Rambo movies in order?',
        a: [
          'Start with First Blood, because the second film opens with what happened to him after it. Every later film is a mission of its own, and Last Blood goes best after the fourth film.',
        ],
      },
      {
        q: 'When does John Rambo come out?',
        a: [
          'It is planned for June 4, 2027 in the United States. Noah Centineo plays the young Rambo and Jalmari Helander, who made Sisu, is the director.',
        ],
      },
      {
        q: 'How long are the Rambo movies?',
        a: [
          'The five films run 7 hours 52 minutes in total, each about an hour and a half.',
        ],
      },
    ],
  },
  {
    slug: 'evil-dead-watch-order',
    published: '2027-01-02',
    modified: '2027-01-02',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/dOvEJK2u0slAGTfhdZOjnNgCQet.jpg',
    heroPosition: 'center 28%',
    franchise: 'Evil Dead',
    group: 'horror',
    title: 'Evil Dead movies in order, with Ash vs Evil Dead',
    metaDescription: 'All six Evil Dead movies and the series in order: which ones follow Ash, which ones you can watch alone, where Evil Dead Burn fits, and what comes next.',
    h1: 'Evil Dead movies in order',
    intro: [
      'Six films from 1981 to 2026 and one series, all started by Sam Raimi. Three of the films and the series follow Ash, played by Bruce Campbell. The other three films have new people in them.',
      'So there are two ways in: The Evil Dead if you want the story of Ash, or the 2013 film or Evil Dead Rise if you want a newer film that needs nothing before it.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'Everything, in the order it came out.',
        items: [
          { title: 'The Evil Dead', year: 1981, tmdbId: 764, posterPath: 'https://image.tmdb.org/t/p/w342/54C1qdaiSijIU5NeNb4WsPJdNkG.jpg', kind: 'film', note: 'the first film' },
          { title: 'Evil Dead II', year: 1987, tmdbId: 765, posterPath: 'https://image.tmdb.org/t/p/w342/4zqCKJVHUolGs6C5AZwAZqLWixW.jpg', kind: 'film', note: 'opens with a short retelling of the first film' },
          { title: 'Army of Darkness', year: 1992, tmdbId: 766, posterPath: 'https://image.tmdb.org/t/p/w342/xsgTuAtR2zSH8Umg3jWZcZjlDpe.jpg', kind: 'film', note: 'the third film, without Evil Dead in its name' },
          { title: 'Evil Dead', year: 2013, tmdbId: 109428, posterPath: 'https://image.tmdb.org/t/p/w342/1gDV0Lm9y8ufIKzyf0h0GBgb9Zj.jpg', kind: 'film', note: 'new characters' },
          { title: 'Ash vs Evil Dead', year: 2015, tmdbId: 62264, posterPath: 'https://image.tmdb.org/t/p/w342/9tNtSk46s3f1ePr59p0JG6uacc8.jpg', kind: 'series', note: 'three seasons' },
          { title: 'Evil Dead Rise', year: 2023, tmdbId: 713704, posterPath: 'https://image.tmdb.org/t/p/w342/5ik4ATKmNtmJU6AYD0bLm56BCVM.jpg', kind: 'film', note: 'new characters' },
          { title: 'Evil Dead Burn', year: 2026, tmdbId: 1212763, posterPath: 'https://image.tmdb.org/t/p/w342/uRxrNXQWkHoENm3nwVOZDYSCx2F.jpg', kind: 'film', note: 'follows Evil Dead Rise, new characters' },
        ],
      },
      {
        heading: 'Only the story of Ash',
        blurb: 'Three films and the series, one character from start to end.',
        items: [
          { title: 'The Evil Dead', year: 1981, tmdbId: 764, posterPath: 'https://image.tmdb.org/t/p/w342/54C1qdaiSijIU5NeNb4WsPJdNkG.jpg', kind: 'film' },
          { title: 'Evil Dead II', year: 1987, tmdbId: 765, posterPath: 'https://image.tmdb.org/t/p/w342/4zqCKJVHUolGs6C5AZwAZqLWixW.jpg', kind: 'film' },
          { title: 'Army of Darkness', year: 1992, tmdbId: 766, posterPath: 'https://image.tmdb.org/t/p/w342/xsgTuAtR2zSH8Umg3jWZcZjlDpe.jpg', kind: 'film', note: 'set in the year 1300' },
          { title: 'Ash vs Evil Dead', year: 2015, tmdbId: 62264, posterPath: 'https://image.tmdb.org/t/p/w342/9tNtSk46s3f1ePr59p0JG6uacc8.jpg', kind: 'series', note: 'about 30 years later' },
        ],
      },
      {
        heading: 'The next film',
        blurb: 'A prequel to all of them.',
        items: [
          { title: 'Evil Dead Wrath', year: 2028, tmdbId: 1280608, posterPath: 'https://image.tmdb.org/t/p/w342/r10fSbmxDipJG6VOyt9nkX3zEbx.jpg', kind: 'film', note: 'set in 1972' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Evil Dead (2013) a remake?',
        a: [
          'It starts like the first film, with a group of friends in a cabin, but it has its own characters and counts as a separate sequel. You can watch it without the others.',
        ],
      },
      {
        q: 'Do I need Evil Dead Rise before Evil Dead Burn?',
        a: [
          'It helps. Burn has a new family and a story of its own, but a character from Evil Dead Rise sets it in motion. The Ash films are not needed for either.',
        ],
      },
      {
        q: 'Is Army of Darkness an Evil Dead movie?',
        a: [
          'Yes, it is the third one. It picks up where Evil Dead II ends and sends Ash to the Middle Ages, with more comedy than horror.',
        ],
      },
      {
        q: 'What is the next Evil Dead movie?',
        a: [
          'Evil Dead Wrath, planned for April 7, 2028. It takes place in 1972, before the first film, and Francis Galluppi directs it.',
        ],
      },
      {
        q: 'How long are the Evil Dead movies?',
        a: [
          'The six films run 9 hours 15 minutes in total. Ash vs Evil Dead adds 30 episodes.',
        ],
      },
    ],
  },
  {
    slug: 'kingsman-watch-order',
    published: '2027-01-02',
    modified: '2027-01-02',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/nFpP9OxR4PKFUGyjpXCdNXDNV5q.jpg',
    heroPosition: 'center 14%',
    franchise: 'Kingsman',
    group: 'action',
    title: 'Kingsman movies in order: release and story order',
    metaDescription: 'The three Kingsman movies in release order and story order, when to watch the prequel The King\'s Man, how Argylle is connected, and if a new one is coming.',
    h1: 'Kingsman movies in order',
    intro: [
      'Three films from 2015 to 2021 about a secret service that hides behind a tailor shop in London, all directed by Matthew Vaughn. Two of them follow Eggsy, played by Taron Egerton.',
      'The third, The King\'s Man, goes back about a hundred years to show how the service began. Watch it last the first time: it means more once you know what the service became.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The best order for a first watch.',
        items: [
          { title: 'Kingsman: The Secret Service', year: 2015, tmdbId: 207703, posterPath: 'https://image.tmdb.org/t/p/w342/r6q9wZK5a2K51KFj4LWVID6Ja1r.jpg', kind: 'film', note: 'Eggsy is recruited' },
          { title: 'Kingsman: The Golden Circle', year: 2017, tmdbId: 343668, posterPath: 'https://image.tmdb.org/t/p/w342/34xBL6BXNYFqtHO9zhcgoakS4aP.jpg', kind: 'film' },
          { title: 'The King\'s Man', year: 2021, tmdbId: 476669, posterPath: 'https://image.tmdb.org/t/p/w342/iMjSfMUuCkCE7z5fzGtjeDusPD3.jpg', kind: 'film', note: 'the prequel' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'For a rewatch. Only the prequel moves.',
        items: [
          { title: 'The King\'s Man', year: 2021, tmdbId: 476669, posterPath: 'https://image.tmdb.org/t/p/w342/iMjSfMUuCkCE7z5fzGtjeDusPD3.jpg', kind: 'film', note: 'set around the First World War' },
          { title: 'Kingsman: The Secret Service', year: 2015, tmdbId: 207703, posterPath: 'https://image.tmdb.org/t/p/w342/r6q9wZK5a2K51KFj4LWVID6Ja1r.jpg', kind: 'film' },
          { title: 'Kingsman: The Golden Circle', year: 2017, tmdbId: 343668, posterPath: 'https://image.tmdb.org/t/p/w342/34xBL6BXNYFqtHO9zhcgoakS4aP.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'A spin-off',
        blurb: 'A story of its own, by the same director.',
        items: [
          { title: 'Argylle', year: 2024, tmdbId: 848538, posterPath: 'https://image.tmdb.org/t/p/w342/siduVKgOnABO4WH4lOwPQwaGwJp.jpg', kind: 'film', note: 'linked to Kingsman in a scene during the credits' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I watch The King\'s Man first?',
        a: [
          'Yes. It has its own characters and a complete story, and it spoils nothing in the other two. Its tone is more serious than theirs.',
        ],
      },
      {
        q: 'Is Argylle a Kingsman movie?',
        a: [
          'It is a spin-off. The story stands alone, and a scene during the credits connects it to the Kingsman service.',
        ],
      },
      {
        q: 'Will there be another Kingsman movie?',
        a: [
          'There is no date for one. Matthew Vaughn planned a last film about Eggsy and Harry, called Kingsman: The Blue Blood, but in October 2024 the studio said it had no plans for more Kingsman films.',
        ],
      },
      {
        q: 'How long are the Kingsman movies?',
        a: [
          'The three films run 6 hours 41 minutes in total, each a little over two hours.',
        ],
      },
    ],
  },
  {
    slug: 'the-purge-watch-order',
    published: '2027-01-02',
    modified: '2027-01-02',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/2nTg2mph9C96ClCtiQCALaWZWwI.jpg',
    heroPosition: 'center 38%',
    franchise: 'The Purge',
    group: 'horror',
    title: 'The Purge movies in order, with the series',
    metaDescription: 'The five Purge movies and the series in release order and story order, with the year each one is set in, where to start, and if a sixth film is coming.',
    h1: 'The Purge movies in order',
    intro: [
      'Five films from 2013 to 2021 and a series in two seasons share one idea: in a future America, all crime is legal for 12 hours, once a year.',
      'The fourth film, The First Purge, comes first in the story, and the series sits in the middle. Most of them have new characters, so the order matters little, with one exception: see Anarchy before Election Year, because both follow Leo Barnes.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The best order for a first watch.',
        items: [
          { title: 'The Purge', year: 2013, tmdbId: 158015, posterPath: 'https://image.tmdb.org/t/p/w342/x6hwbnR2nGacSzljqYaXY25w1Me.jpg', kind: 'film', note: 'one family, one house' },
          { title: 'The Purge: Anarchy', year: 2014, tmdbId: 238636, posterPath: 'https://image.tmdb.org/t/p/w342/kFQFUBujj2XZxyOFJ1cEL13O9Ao.jpg', kind: 'film', note: 'out on the streets' },
          { title: 'The Purge: Election Year', year: 2016, tmdbId: 316727, posterPath: 'https://image.tmdb.org/t/p/w342/gg7tlp45xqGWMra0sqQVPvybje2.jpg', kind: 'film' },
          { title: 'The First Purge', year: 2018, tmdbId: 442249, posterPath: 'https://image.tmdb.org/t/p/w342/2slvblTroiT1lY9bYLK7Amigo1k.jpg', kind: 'film', note: 'the prequel' },
          { title: 'The Purge', year: 2018, tmdbId: 80213, posterPath: 'https://image.tmdb.org/t/p/w342/9CaS2XFd0Db42grzzVBnWcSkrbg.jpg', kind: 'series', note: 'two seasons' },
          { title: 'The Forever Purge', year: 2021, tmdbId: 602223, posterPath: 'https://image.tmdb.org/t/p/w342/lB068qa6bQ0QKYKyC2xnYGvYjl7.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'By the year each one is set in.',
        items: [
          { title: 'The First Purge', year: 2018, tmdbId: 442249, posterPath: 'https://image.tmdb.org/t/p/w342/2slvblTroiT1lY9bYLK7Amigo1k.jpg', kind: 'film', note: 'set in 2016, on Staten Island' },
          { title: 'The Purge', year: 2013, tmdbId: 158015, posterPath: 'https://image.tmdb.org/t/p/w342/x6hwbnR2nGacSzljqYaXY25w1Me.jpg', kind: 'film', note: 'set in 2022' },
          { title: 'The Purge: Anarchy', year: 2014, tmdbId: 238636, posterPath: 'https://image.tmdb.org/t/p/w342/kFQFUBujj2XZxyOFJ1cEL13O9Ao.jpg', kind: 'film', note: 'set in 2023' },
          { title: 'The Purge', year: 2018, tmdbId: 80213, posterPath: 'https://image.tmdb.org/t/p/w342/9CaS2XFd0Db42grzzVBnWcSkrbg.jpg', kind: 'series', note: 'first season set in 2027, second in 2036 and 2037' },
          { title: 'The Purge: Election Year', year: 2016, tmdbId: 316727, posterPath: 'https://image.tmdb.org/t/p/w342/gg7tlp45xqGWMra0sqQVPvybje2.jpg', kind: 'film', note: 'set in 2040' },
          { title: 'The Forever Purge', year: 2021, tmdbId: 602223, posterPath: 'https://image.tmdb.org/t/p/w342/lB068qa6bQ0QKYKyC2xnYGvYjl7.jpg', kind: 'film', note: 'set eight years after Election Year' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Where should I start with The Purge?',
        a: [
          'With the first film from 2013, or with Anarchy if you want to see the whole city and not one house. The prequel works as a start too, because it explains how the Purge began.',
        ],
      },
      {
        q: 'What date is the Purge in the movies?',
        a: [
          'It starts at 7 in the evening on March 21 and ends at 7 in the morning on March 22, every year. The first season of the series is set on the Purge night of 2027.',
        ],
      },
      {
        q: 'Do I need to watch the Purge series?',
        a: [
          'No. It has its own characters, and no film depends on it.',
        ],
      },
      {
        q: 'Will there be another Purge movie?',
        a: [
          'There is no date for one. James DeMonaco, who created The Purge, has written a sixth film that brings back Frank Grillo as Leo Barnes.',
        ],
      },
      {
        q: 'How long are the Purge movies?',
        a: [
          'The five films run 8 hours 17 minutes in total. The series adds 20 episodes.',
        ],
      },
    ],
  },
  {
    slug: 'underworld-watch-order',
    published: '2027-01-02',
    modified: '2027-01-02',
    hasAppTrack: false,
    heroBackdrop: 'https://image.tmdb.org/t/p/w1280/pvVkWJZYsUoCgnvpkd62pgnet7r.jpg',
    heroPosition: 'center 0%',
    franchise: 'Underworld',
    group: 'horror',
    title: 'Underworld movies in order: release and story order',
    metaDescription: 'The five Underworld movies in release order and story order, when to watch the prequel Rise of the Lycans, and where the animated Endless War fits.',
    h1: 'Underworld movies in order',
    intro: [
      'Five films from 2003 to 2016 about a war between vampires and werewolves, called lycans, that has gone on for centuries. Kate Beckinsale leads four of them as Selene, a vampire who hunts lycans.',
      'Watch in release order the first time. The third film, Rise of the Lycans, is a prequel, and it shows the past that the first film keeps as a surprise.',
    ],
    sections: [
      {
        heading: 'Release order',
        blurb: 'The best order for a first watch.',
        items: [
          { title: 'Underworld', year: 2003, tmdbId: 277, posterPath: 'https://image.tmdb.org/t/p/w342/zsnQ41UZ3jo1wEeemF0eA9cAIU0.jpg', kind: 'film', note: 'the first film' },
          { title: 'Underworld: Evolution', year: 2006, tmdbId: 834, posterPath: 'https://image.tmdb.org/t/p/w342/4yoynvNuQtK3g5RfCuaQMvujSoL.jpg', kind: 'film', note: 'continues straight from the first' },
          { title: 'Underworld: Rise of the Lycans', year: 2009, tmdbId: 12437, posterPath: 'https://image.tmdb.org/t/p/w342/yW9gF7rGn8EoV8B8rxOx1xjxVZf.jpg', kind: 'film', note: 'the prequel' },
          { title: 'Underworld: Awakening', year: 2012, tmdbId: 52520, posterPath: 'https://image.tmdb.org/t/p/w342/jN0uuc8U6M3sTg9zEaliJV60Stf.jpg', kind: 'film' },
          { title: 'Underworld: Blood Wars', year: 2016, tmdbId: 346672, posterPath: 'https://image.tmdb.org/t/p/w342/v1ciDCWMG47gdT4kMyjyQbnLQQn.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'Story order',
        blurb: 'For a rewatch. Only the prequel moves.',
        items: [
          { title: 'Underworld: Rise of the Lycans', year: 2009, tmdbId: 12437, posterPath: 'https://image.tmdb.org/t/p/w342/yW9gF7rGn8EoV8B8rxOx1xjxVZf.jpg', kind: 'film', note: 'how the war began' },
          { title: 'Underworld', year: 2003, tmdbId: 277, posterPath: 'https://image.tmdb.org/t/p/w342/zsnQ41UZ3jo1wEeemF0eA9cAIU0.jpg', kind: 'film' },
          { title: 'Underworld: Evolution', year: 2006, tmdbId: 834, posterPath: 'https://image.tmdb.org/t/p/w342/4yoynvNuQtK3g5RfCuaQMvujSoL.jpg', kind: 'film' },
          { title: 'Underworld: Awakening', year: 2012, tmdbId: 52520, posterPath: 'https://image.tmdb.org/t/p/w342/jN0uuc8U6M3sTg9zEaliJV60Stf.jpg', kind: 'film' },
          { title: 'Underworld: Blood Wars', year: 2016, tmdbId: 346672, posterPath: 'https://image.tmdb.org/t/p/w342/v1ciDCWMG47gdT4kMyjyQbnLQQn.jpg', kind: 'film' },
        ],
      },
      {
        heading: 'An animated extra',
        blurb: 'Three short films in one, and not needed for the rest.',
        items: [
          { title: 'Underworld: Endless War', year: 2011, tmdbId: 161337, posterPath: 'https://image.tmdb.org/t/p/w342/4yNXdOfieIw4ZNdvOuHr1iuLGV.jpg', kind: 'special', note: '18 minutes, starts in 1890 and leads up to Awakening' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I watch Rise of the Lycans first?',
        a: [
          'Not the first time. It tells in full what the first film only reveals near its end. On a rewatch it makes a good start.',
        ],
      },
      {
        q: 'Is Selene in Rise of the Lycans?',
        a: [
          'The prequel is not her story. It is about Lucian, the first of the lycans, and Sonja, the daughter of the vampire Viktor.',
        ],
      },
      {
        q: 'Will there be another Underworld movie?',
        a: [
          'None has been announced with a date. Len Wiseman, one of its creators, said in 2023 that the series would return in some form.',
        ],
      },
      {
        q: 'How long are the Underworld movies?',
        a: [
          'The five films run 8 hours 19 minutes in total. The first is the longest, at just over two hours.',
        ],
      },
    ],
  },
];

/**
 * The watch orders every watch-order page links under "More watch orders", in
 * this order; the other pages are one click away on /watch-orders. Each page
 * shows the first MORE_ORDERS_SHOWN (WatchOrderPage.astro) entries that are
 * neither itself nor already in its `related` links, so a list one longer than
 * that shows its last slug only on pages that are themselves in the list.
 * The pages with the most Search Console impressions near page one lead, since
 * links from every sibling help them most; the biggest franchises and series
 * fill the rest.
 */
export const MAIN_WATCH_ORDERS: string[] = [
  'james-bond-watch-order',
  'x-men-watch-order',
  'fast-and-furious-watch-order',
  'john-wick-watch-order',
  'one-piece-watch-order',
  'marvel-watch-order',
  'star-wars-watch-order',
  'harry-potter-watch-order',
  'lord-of-the-rings-watch-order',
  'dune-watch-order',
  'game-of-thrones-watch-order',
  'stranger-things-watch-order',
  'mission-impossible-watch-order',
];
