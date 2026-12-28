// Cards of the pages whose copy lives in their own frontmatter rather than in
// a data module. A new one is added here by hand; /best, /list and /guides
// read these lists.

export type PageCard = { href: string; name: string; blurb: string };

/** Under Compare apps. */
export const GUIDES: PageCard[] = [
  {
    href: '/from-letterboxd',
    name: 'Moving from Letterboxd',
    blurb:
      'How to export your diary, what each app takes from the file, and what stays behind. Letterboxd is not closing, and the page says who should stay.',
  },
  {
    href: '/from-tv-time',
    name: 'TV Time alternatives after the shutdown',
    blurb:
      'TV Time closed in July 2026. Where the tracking habit goes next, including the apps that fit better than this one.',
  },
  {
    href: '/how-to-track-movies-on-iphone',
    name: 'How to track movies and TV on iPhone',
    blurb:
      'A practical guide to keeping a record of what you watch on iPhone: marking episodes, ratings, streaming availability, syncing across devices and importing an existing library.',
  },
  {
    href: '/what-to-watch-together',
    name: 'How to decide what to watch together',
    blurb:
      'Ways for two people to pick a film without losing the evening. Most of them need no app at all.',
  },
];

/** Under Compare apps, beside the guides. */
export const KEEP_OR_CANCEL_PAGE: PageCard = {
  href: '/keep-or-cancel',
  name: 'Which streaming services should you keep?',
  blurb:
    'Tick the services you pay for and pick about ten titles you want to watch. The page says which services to keep, which to cancel and which are worth one month.',
};

/** Under Compare apps, beside the guides on moving a film history. */
export const TASTE_CARD_PAGE: PageCard = {
  href: '/film-taste-card',
  name: 'Film taste card',
  blurb:
    'Drop in your I Like Movies, Letterboxd, IMDb, Trakt or TV Time export and get your film taste as one picture, for Stories, TikTok or the feed. The file stays on your device.',
};

/** Under Film lists: counted from real numbers in the app. */
export const DATA_PAGES: PageCard[] = [
  {
    href: '/data/most-watched-movies-2026',
    name: 'The most-watched and most-rated films of 2026',
    blurb:
      'What members actually watched and rated this year, counted from the app: nearly 20,000 film logs and more than 12,500 ratings.',
  },
  {
    href: '/data/most-watchlisted-2026',
    name: 'The most-watchlisted films of 2026',
    blurb:
      'What more than 1,000 film fans were queuing up in 2026, ranked by how many watchlists each film was on. Counted in November 2026.',
  },
];
